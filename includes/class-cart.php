<?php
/**
 * Cart integration: verified pricing only.
 *
 * On add-to-cart the customer's selections are POSTed (with the product's
 * blueprint inline) to the verify-price API, which recomputes the total with
 * the shared pricing engine. The browser price is never used. If verification
 * fails or the API is unreachable, the add is refused.
 *
 * Line semantics match the Shopify adapter: quantity 1 per configured job,
 * copies live inside the verified total and are shown as item meta.
 */

if (!defined('ABSPATH')) {
    exit;
}

class PAPO_Cart
{
    private const VERIFY_TIMEOUT_SECONDS = 5;

    /**
     * Guard against a hostile payload nesting itself into a stack overflow.
     *
     * 32, not lower: a real blueprint legitimately reaches depth 13 through
     * the admin bridge — {params} > config > sections > section > fields >
     * field > options > choice > priceModifiers > modifier > tiers > rows >
     * row > upTo — and inline Filecheck workflows and nested visibleWhen
     * groups go deeper still. A cap of 12 silently nulled the tier rows of
     * any option set with per-choice quantity tiers, and the backend then
     * refused the save ("Expected number, received null"). Hostile inputs
     * are still bounded; legitimate documents never come near 32.
     */
    private const MAX_JSON_DEPTH = 32;

    /**
     * Clean a json_decode()'d structure, key by key and leaf by leaf.
     *
     * json_decode() converts; it does not sanitize. Everything below arrives
     * from the browser and ends up in cart item data, order item meta and the
     * admin's order screen, so each scalar goes through the same treatment a
     * single posted field would get, and keys are reduced to the identifier
     * shape the blueprint actually uses.
     */
    public static function clean($value, int $depth = 0)
    {
        if ($depth > self::MAX_JSON_DEPTH) {
            return null;
        }
        if (is_array($value)) {
            $clean = [];
            foreach ($value as $key => $item) {
                /* Not sanitize_key(): it lowercases, and these keys are
                   blueprint field ids that must still match the option set
                   afterwards. Restrict the character set, keep the case.
                   "." joins an order table's row and option ids
                   ("black.m"); no blueprint id contains one. */
                $key = is_int($key)
                    ? $key
                    : preg_replace('/[^A-Za-z0-9_\-.]/', '', (string) $key);
                $clean[$key] = self::clean($item, $depth + 1);
            }
            return $clean;
        }
        if (is_bool($value) || is_int($value) || is_float($value) || null === $value) {
            return $value;
        }
        return sanitize_text_field((string) $value);
    }

    public static function init(): void
    {
        add_filter('woocommerce_add_cart_item_data', [self::class, 'capture'], 10, 2);
        add_filter('woocommerce_add_to_cart_quantity', [self::class, 'force_single_line'], 10, 2);
        add_filter('woocommerce_get_item_data', [self::class, 'display'], 10, 2);
        add_action('woocommerce_before_calculate_totals', [self::class, 'apply_price'], 20);
        add_action('woocommerce_cart_loaded_from_session', [self::class, 'apply_weight'], 20);
        // Real-quantity lines: the quantity is the verified copy count, not an input.
        add_filter('woocommerce_cart_item_quantity', [self::class, 'lock_quantity'], 10, 3);
        add_filter('woocommerce_store_api_product_quantity_editable', [self::class, 'lock_quantity_editable'], 10, 3);
        add_filter('woocommerce_store_api_product_quantity_minimum', [self::class, 'lock_quantity_limit'], 10, 3);
        add_filter('woocommerce_store_api_product_quantity_maximum', [self::class, 'lock_quantity_limit'], 10, 3);
        add_action('woocommerce_checkout_create_order_line_item', [self::class, 'persist'], 10, 4);
        add_action('woocommerce_after_order_itemmeta', [self::class, 'file_download_link'], 10, 3);
    }

    /**
     * Validate, verify and attach the configuration when the product form is
     * submitted. Throws to abort the add on any trust failure.
     */
    public static function capture(array $cart_item_data, int $product_id): array
    {
        if (!isset($_POST['papo_options'])) {
            return $cart_item_data;
        }

        if (
            !isset($_POST['papo_nonce']) ||
            !wp_verify_nonce(
                sanitize_text_field(wp_unslash($_POST['papo_nonce'])),
                'papo_add_to_cart'
            )
        ) {
            throw new Exception(esc_html__('Security check failed — please reload the page.', 'print-app-product-options-for-woocommerce'));
        }

        /* Decoded first because sanitize_text_field would destroy the JSON,
           then cleaned recursively — see clean(). The result is what gets
           stored and displayed; the raw string is never used again. */
        // phpcs:ignore WordPress.Security.ValidatedSanitizedInput.InputNotSanitized -- decoded, then recursively sanitized by self::clean() on the next line.
        $payload = self::clean(json_decode((string) wp_unslash($_POST['papo_options']), true));
        if (!is_array($payload) || !isset($payload['selections']) || !is_array($payload['selections'])) {
            throw new Exception(esc_html__('Invalid product configuration.', 'print-app-product-options-for-woocommerce'));
        }

        $config = PAPO_Product_Config::get_config($product_id);
        if (!$config) {
            throw new Exception(esc_html__('This product has no configurator blueprint.', 'print-app-product-options-for-woocommerce'));
        }

        $verified = self::verify_price($config, $payload);
        $files    = self::uploaded_files($payload['files'] ?? null);

        $cart_item_data['papo_options'] = [
            'selections' => $payload['selections'],
            // The order's machine-readable record, encoded the way the
            // verifier read it (see wire_selections).
            'selections_json' => (string) wp_json_encode(self::wire_selections($config, $payload['selections'])),
            'file'       => isset($payload['file']) && is_array($payload['file']) ? $payload['file'] : null,
            'files'      => $files,
            'verified'   => $verified,
            // Null unless the blueprint opted in AND the total splits exactly.
            'units'      => self::unit_split($config, $verified),
            // In the language the customer chose in: the widget shows the
            // option set's translation for the site language, so the cart
            // line does too (PAPO_Translations mirrors the widget's pick).
            'display'    => self::display_pairs(
                PAPO_Translations::localize($config, get_locale()),
                $payload['selections'],
                isset($payload['file']) && is_array($payload['file']) ? $payload['file'] : null,
                $files
            ),
            // Unique per configuration so identical products with different
            // options never merge into one cart line.
            'config_key' => md5(wp_json_encode($payload['selections']) . wp_rand()),
        ];

        return $cart_item_data;
    }

    /** Configured jobs are always one cart line; copies live in the total. */
    public static function force_single_line($quantity, int $product_id)
    {
        // phpcs:ignore WordPress.Security.NonceVerification.Missing -- presence check only; the value is consumed exclusively by capture(), which verifies the nonce.
        if (isset($_POST['papo_options'])) {
            return 1;
        }
        return $quantity;
    }

    /**
     * Server-to-server price verification with the blueprint inline. The
     * response for inline configs is unsigned by design — TLS + server-side
     * call is the trust boundary here.
     *
     * @return array{total: float, quantity: int, unitPrice: float, sku: ?string}
     */
    private static function verify_price(array $config, array $payload): array
    {
        $endpoint = PAPO_Settings::get('papo_verify_endpoint');
        if (!$endpoint) {
            throw new Exception(
                esc_html__('Price verification is not configured — item cannot be added.', 'print-app-product-options-for-woocommerce')
            );
        }

        $response = wp_remote_post($endpoint, [
            'timeout' => self::VERIFY_TIMEOUT_SECONDS,
            'headers' => ['Content-Type' => 'application/json'],
            'body'    => wp_json_encode([
                'productId'  => isset($config['productId']) ? (string) $config['productId'] : 'product',
                'selections' => self::wire_selections($config, $payload['selections']),
                'file'       => isset($payload['file']) && is_array($payload['file']) ? $payload['file'] : null,
                'config'     => $config,
                // set_price() applies the verified total in the store's
                // currency, so the blueprint must be priced in it.
                'currency'   => get_woocommerce_currency(),
                // Store namespace — activity heartbeat for future pruning.
                'shop'       => PAPO_Backend::store_id(),
            ]),
        ]);

        if (is_wp_error($response)) {
            throw new Exception(
                esc_html__('Price verification is unavailable right now — please try again.', 'print-app-product-options-for-woocommerce')
            );
        }

        $code = wp_remote_retrieve_response_code($response);
        $body = json_decode(wp_remote_retrieve_body($response), true);
        if (200 !== $code || !is_array($body) || empty($body['success'])) {
            throw new Exception(esc_html__('This configuration could not be priced.', 'print-app-product-options-for-woocommerce'));
        }
        if (!empty($body['unavailable'])) {
            throw new Exception(esc_html__('This combination is currently unavailable.', 'print-app-product-options-for-woocommerce'));
        }

        return [
            'total'     => (float) $body['verifiedPrice'],
            'quantity'  => (int) ($body['quantity'] ?? 1),
            'unitPrice' => (float) ($body['unitPrice'] ?? $body['verifiedPrice']),
            'sku'       => isset($body['sku']) ? (string) $body['sku'] : null,
        ];
    }

    /**
     * Human-readable label => value pairs derived from the TRUSTED blueprint
     * (never from client-supplied labels).
     *
     * Mirrors buildDisplayEntries() in packages/core-ui so a job reads the
     * same on a Woo order as on a Shopify one: every answered field in
     * document order under the merchant's own label, `info` fields excluded.
     * There is deliberately no synthetic "Copies" row — the quantity field
     * already carries the merchant's wording ("How many flyers?"), and adding
     * one printed the same number twice. Fulfilment reads _po_copies, which
     * persist() writes from the VERIFIED quantity regardless.
     *
     * @param array<string, mixed>|null $file Uploaded file metadata, if any.
     * @return array<array{label: string, value: string}>
     */
    /**
     * The customer's direct uploads, as the widget listed them: [{fieldId,
     * fileId, fileName}]. Only ids shaped like the upload API mints them are
     * kept (file_download_url() refuses anything else), so an order can only
     * ever link to our own download endpoint. At most 50.
     *
     * @param mixed $raw Posted `files`.
     * @return array<int, array{fieldId: string, fileId: string, fileName: string}>
     */
    private static function uploaded_files($raw): array
    {
        $files = [];
        foreach (is_array($raw) ? array_slice($raw, 0, 50) : [] as $entry) {
            if (!is_array($entry)) {
                continue;
            }
            $id = (string) ($entry['fileId'] ?? '');
            if (null === self::file_download_url($id)) {
                continue;
            }
            $files[] = [
                'fieldId'  => sanitize_text_field((string) ($entry['fieldId'] ?? '')),
                'fileId'   => $id,
                'fileName' => sanitize_text_field((string) ($entry['fileName'] ?? '')),
            ];
        }
        return $files;
    }

    /**
     * @param array<int, array{fieldId: string, fileId: string, fileName: string}> $files
     */
    private static function display_pairs(array $config, array $selections, ?array $file, array $files = []): array
    {
        $names_by_id = [];
        foreach ($files as $upload) {
            $names_by_id[$upload['fileId']] = '' !== $upload['fileName'] ? $upload['fileName'] : $upload['fileId'];
        }
        $pairs          = [];
        $fields         = [];
        $section_titles = [];
        foreach ($config['sections'] ?? [] as $section) {
            // A field alone in its section is titled by it on the page, so an
            // unlabeled one takes that title rather than its internal id.
            $answerable = array_filter(
                $section['fields'] ?? [],
                static fn($field) => 'info' !== ($field['type'] ?? '')
            );
            $title = trim((string) ($section['title'] ?? ''));
            foreach ($section['fields'] ?? [] as $field) {
                if (isset($field['id'])) {
                    $fields[$field['id']] = $field;
                    if (1 === count($answerable) && '' !== $title) {
                        $section_titles[$field['id']] = $title;
                    }
                }
            }
        }

        // Iterate the blueprint, not the posted selections: document order is
        // the order the customer answered in, and it does not depend on how a
        // client happened to serialise its JSON.
        foreach ($fields as $field_id => $field) {
            $type  = $field['type'] ?? '';
            // An unlabeled quantity never shows its internal id.
            $fallback = $section_titles[$field_id] ?? (in_array($type, ['quantity', 'quantities'], true)
                ? __('Quantity', 'print-app-product-options-for-woocommerce')
                : (string) $field_id);
            $label    = isset($field['label']) && '' !== (string) $field['label'] ? (string) $field['label'] : $fallback;

            if ('info' === $type) {
                continue;
            }

            // File fields hold opaque upload ids in the selections (one, or a
            // list for a multi-file field); show the filenames the customer
            // recognises instead, and only this field's own files. A design (a
            // designer's project) has no file name: it reads "Your design".
            if ('file' === $type) {
                $answer = $selections[$field_id] ?? null;
                $ids    = is_array($answer) ? $answer : (is_string($answer) && '' !== $answer ? [$answer] : []);
                $names  = [];
                foreach ($ids as $id) {
                    if (!is_string($id)) {
                        continue;
                    }
                    if (isset($names_by_id[$id])) {
                        $names[] = $names_by_id[$id];
                    } elseif (is_array($file) && ($file['fileId'] ?? null) === $id) {
                        $names[] = (string) ($file['fileName'] ?? __('Your design', 'print-app-product-options-for-woocommerce'));
                    }
                }
                if ($names) {
                    $pairs[] = ['label' => $label, 'value' => implode(', ', $names)];
                }
                continue;
            }

            $value = $selections[$field_id] ?? null;
            if (null === $value || '' === $value) {
                continue;
            }

            // An order table: a line per row ordered, "Black: M × 5, L × 3".
            if ('quantities' === $type && !empty($field['rows']) && is_array($field['rows'])) {
                $counts = self::normalize_counts($field, $value);
                foreach ($field['rows'] as $row) {
                    $row_id = (string) ($row['id'] ?? '');
                    $parts  = [];
                    foreach ($field['options'] ?? [] as $choice) {
                        $key = $row_id . '.' . (string) ($choice['id'] ?? '');
                        if (isset($counts[$key])) {
                            $parts[] = (string) ($choice['label'] ?? $choice['id']) . ' × ' . $counts[$key];
                        }
                    }
                    if ($parts) {
                        $pairs[] = ['label' => (string) ($row['label'] ?? $row_id), 'value' => implode(', ', $parts)];
                    }
                }
                continue;
            }

            // A count per option: "M × 5, L × 3" in option order.
            if ('quantities' === $type) {
                $counts = self::normalize_counts($field, $value);
                $parts  = [];
                foreach ($field['options'] ?? [] as $choice) {
                    $id = (string) ($choice['id'] ?? '');
                    if (isset($counts[$id])) {
                        $parts[] = (string) ($choice['label'] ?? $id) . ' × ' . $counts[$id];
                    }
                }
                if ($parts) {
                    $pairs[] = ['label' => $label, 'value' => implode(', ', $parts)];
                }
                continue;
            }

            $choice_labels = [];
            foreach ($field['options'] ?? [] as $choice) {
                if (isset($choice['id'], $choice['label'])) {
                    $choice_labels[$choice['id']] = (string) $choice['label'];
                }
            }

            if ('quantity' === $type) {
                // The quantity it prices as, never a raw off-step answer.
                $display = (string) self::normalize_quantity($field, $value);
            } elseif (is_array($value) && isset($value['w'], $value['h'])) {
                $display = $value['w'] . ' × ' . $value['h'] . ' ' . ($value['unit'] ?? '');
            } elseif (is_array($value)) {
                $display = implode(
                    ', ',
                    array_map(
                        static fn($id) => $choice_labels[$id] ?? (string) $id,
                        $value
                    )
                );
            } else {
                $display = $choice_labels[$value] ?? (string) $value;
            }

            // "5 banners": the merchant's unit word, when the quantity has one.
            if ('quantity' === $type && isset($field['unit']) && '' !== trim((string) $field['unit'])) {
                $display .= ' ' . trim((string) $field['unit']);
            }

            $pairs[] = ['label' => $label, 'value' => trim($display)];
        }

        return $pairs;
    }

    /**
     * Mirror of the pricing engine's normalizeQuantity (packages/pricing-engine
     * src/quantity.ts): snapped to the step grid anchored at min, clamped to
     * [min, max], unreadable → the field's default. A client that posts 333
     * on a step-25 field is charged for 325, so the line must say 325.
     *
     * @param array<string, mixed> $field Quantity field from the blueprint.
     * @param mixed                $raw   Posted selection.
     */
    private static function normalize_quantity(array $field, $raw): int
    {
        $min  = isset($field['min']) && is_numeric($field['min']) ? (float) $field['min'] : 1.0;
        $step = isset($field['step']) && is_numeric($field['step']) && (float) $field['step'] > 0 ? (float) $field['step'] : 1.0;
        $fallback = isset($field['defaultValue']) && is_numeric($field['defaultValue']) ? (float) $field['defaultValue'] : 1.0;

        $value = is_numeric($raw) ? (float) $raw : $fallback;
        // JS Math.round: halves round up, also for negatives.
        $quantity = floor($value + 0.5);
        $quantity = $min + floor(($quantity - $min) / $step + 0.5) * $step;
        if ($quantity < $min) {
            $quantity = $min;
        }
        if (isset($field['max']) && is_numeric($field['max']) && $quantity > (float) $field['max']) {
            $quantity = $min + floor(((float) $field['max'] - $min) / $step) * $step;
        }
        return (int) $quantity;
    }

    /**
     * Mirror of the pricing engine's normalizeCounts (packages/pricing-engine
     * src/quantity.ts): the counts a count-per-option answer prices as, keyed
     * by option id in option order. Unknown options, unreadable values and
     * counts of 0 or less are dropped; every other count snaps to the same
     * grid as a quantity (0, or min, min+step, … up to max). An order table
     * (`rows`) counts per cell, keyed "rowId.optionId", rows outer.
     *
     * @param array<string, mixed> $field `quantities` field from the blueprint.
     * @param mixed                $raw   Posted selection.
     * @return array<string, int>
     */
    private static function normalize_counts(array $field, $raw): array
    {
        if (is_object($raw)) {
            $raw = (array) $raw;
        }
        if (!is_array($raw)) {
            return [];
        }
        $min  = isset($field['min']) && is_numeric($field['min']) ? (float) $field['min'] : 1.0;
        $step = isset($field['step']) && is_numeric($field['step']) && (float) $field['step'] > 0 ? (float) $field['step'] : 1.0;

        $keys = [];
        foreach ($field['options'] ?? [] as $choice) {
            $keys[] = (string) ($choice['id'] ?? '');
        }
        if (!empty($field['rows']) && is_array($field['rows'])) {
            $cells = [];
            foreach ($field['rows'] as $row) {
                foreach ($keys as $option_id) {
                    $cells[] = (string) ($row['id'] ?? '') . '.' . $option_id;
                }
            }
            $keys = $cells;
        }

        $counts = [];
        foreach ($keys as $id) {
            if ('' === $id || !isset($raw[$id]) || !is_numeric($raw[$id])) {
                continue;
            }
            // JS Math.round: halves round up.
            $count = floor((float) $raw[$id] + 0.5);
            if ($count <= 0) {
                continue;
            }
            $count = $min + floor(($count - $min) / $step + 0.5) * $step;
            if ($count < $min) {
                $count = $min;
            }
            if (isset($field['max']) && is_numeric($field['max']) && $count > (float) $field['max']) {
                $count = $min + floor(((float) $field['max'] - $min) / $step) * $step;
            }
            $counts[$id] = (int) $count;
        }
        return $counts;
    }

    /**
     * Selections as the verifier must receive them. json_decode(…, true)
     * makes every JSON object a PHP array, and wp_json_encode() turns one
     * whose keys happen to be 0, 1, 2… back into a LIST: a count-per-option
     * answer {"0": 5, "1": 3} would leave as [5, 3] and fail verification.
     * Those answers go out as objects, whatever their option ids.
     *
     * @param array<string, mixed> $config     Blueprint.
     * @param array<string, mixed> $selections Cleaned selections.
     * @return array<string, mixed>
     */
    private static function wire_selections(array $config, array $selections): array
    {
        foreach ($config['sections'] ?? [] as $section) {
            foreach ($section['fields'] ?? [] as $field) {
                $id = (string) ($field['id'] ?? '');
                if ('quantities' === ($field['type'] ?? '') && isset($selections[$id]) && is_array($selections[$id])) {
                    $selections[$id] = (object) $selections[$id];
                }
            }
        }
        return $selections;
    }

    /**
     * A cart line's configuration.
     *
     * Lines added before the keys were prefixed are still sitting in shoppers'
     * carts and sessions after an update. Without this fallback the verified
     * total below is never found for them, the line keeps the product's own
     * price — which for a configured product is 0 — and it can be checked out
     * for nothing. Reading both keys costs nothing and closes that window.
     */
    private static function line_options(array $item): ?array
    {
        foreach (['papo_options', 'product_options'] as $key) {
            if (isset($item[$key]) && is_array($item[$key])) {
                return $item[$key];
            }
        }
        return null;
    }

    /** Show the configuration under the cart line. */
    public static function display(array $item_data, array $cart_item): array
    {
        $options = self::line_options($cart_item);
        if (empty($options['display'])) {
            return $item_data;
        }
        foreach ($options['display'] as $pair) {
            $item_data[] = [
                'key'   => wp_strip_all_tags($pair['label']),
                'value' => wp_strip_all_tags($pair['value']),
            ];
        }
        return $item_data;
    }

    /** Apply the VERIFIED total as the line price. */
    public static function apply_price(WC_Cart $cart): void
    {
        if (is_admin() && !defined('DOING_AJAX')) {
            return;
        }
        foreach ($cart->get_cart() as $key => $item) {
            $options = self::line_options($item);
            if (!isset($options['verified']['total'])) {
                continue;
            }
            $units = self::line_units($options);
            if (null === $units) {
                $item['data']->set_price((float) $options['verified']['total']);
                continue;
            }
            /* Real quantity: the line IS the copy count at the per-copy price,
               and copies x price is the verified total exactly. The quantity
               is put back on every calculation, which is also the server-side
               lock — the price was verified for this count and no other, so a
               changed quantity (a tampered form, a third-party cart widget)
               never reaches a total. To buy a different quantity the customer
               reconfigures the product, which re-verifies the price. */
            if ((int) $item['quantity'] !== $units['copies']) {
                $cart->cart_contents[$key]['quantity'] = $units['copies'];
            }
            $item['data']->set_price($units['unit']);
        }
        // Lines added in THIS request were not in the session when it loaded.
        self::apply_weight($cart);
    }

    /**
     * GUARDED real quantities (blueprint `pricing.lineQuantity: "units"`).
     *
     * Returns the copy count and per-copy price only when carrying the job
     * as its real quantity cannot change what the customer pays: the verified
     * total must be exact in the store's price decimals and divide by the
     * copies with no remainder. Otherwise null, and the job stays one line of
     * quantity 1 at the verified total, exactly as without the option.
     *
     * Decided once, at add-to-cart, from the TRUSTED blueprint and the
     * VERIFIED price — never from anything the browser sent.
     *
     * @param array<string, mixed> $config   Blueprint.
     * @param array<string, mixed> $verified verify_price() result.
     * @return array{copies: int, unit: float}|null
     */
    private static function unit_split(array $config, array $verified): ?array
    {
        if ('units' !== ($config['pricing']['lineQuantity'] ?? 'job')) {
            return null;
        }
        $copies = (int) ($verified['quantity'] ?? 1);
        if ($copies < 2) {
            return null;
        }
        $scale  = 10 ** max(0, (int) wc_get_price_decimals());
        $scaled = (float) ($verified['total'] ?? 0) * $scale;
        $minor  = (int) round($scaled);
        if ($minor <= 0 || abs($scaled - $minor) > 1e-6 || 0 !== $minor % $copies) {
            return null;
        }
        return ['copies' => $copies, 'unit' => (float) (intdiv($minor, $copies) / $scale)];
    }

    /**
     * The split stored on a cart line, re-validated on the way out (it has
     * been through the session).
     *
     * @param array<string, mixed> $options
     * @return array{copies: int, unit: float}|null
     */
    private static function line_units(array $options): ?array
    {
        $units = $options['units'] ?? null;
        if (!is_array($units) || !isset($units['copies'], $units['unit'])) {
            return null;
        }
        $copies = (int) $units['copies'];
        $unit   = (float) $units['unit'];
        return ($copies >= 2 && $unit > 0) ? ['copies' => $copies, 'unit' => $unit] : null;
    }

    /** Copies of a real-quantity cart line, or null for any other line. */
    private static function locked_copies($cart_item): ?int
    {
        if (!is_array($cart_item)) {
            return null;
        }
        $options = self::line_options($cart_item);
        $units   = $options ? self::line_units($options) : null;
        return $units ? $units['copies'] : null;
    }

    /** Classic cart: show the count as text instead of an editable input. */
    public static function lock_quantity($product_quantity, $cart_item_key, $cart_item)
    {
        $copies = self::locked_copies($cart_item);
        if (null === $copies) {
            return $product_quantity;
        }
        return '<span class="papo-fixed-quantity">' . esc_html((string) $copies) . '</span>';
    }

    /** Cart and checkout blocks: not editable. */
    public static function lock_quantity_editable($editable, $product, $cart_item)
    {
        return null === self::locked_copies($cart_item) ? $editable : false;
    }

    /** Cart and checkout blocks: minimum and maximum are both the copy count. */
    public static function lock_quantity_limit($limit, $product, $cart_item)
    {
        $copies = self::locked_copies($cart_item);
        return null === $copies ? $limit : $copies;
    }

    /**
     * A configured job is one cart line (quantity 1) with the copies inside
     * the verified total, so WooCommerce's own maths — product weight x line
     * quantity — would ship 500 business cards at the weight of one. Give the
     * line the weight of the whole job instead: the product's weight is the
     * weight of ONE copy, and every weight-based shipping method reads it
     * from this cart item.
     *
     * Idempotent by construction: the unit weight is always re-read from the
     * stored product, never from the already-scaled cart object, because this
     * runs on session load AND before every totals calculation.
     */
    public static function apply_weight(WC_Cart $cart): void
    {
        foreach ($cart->get_cart() as $item) {
            /* A real-quantity line already carries its copies as the line
               quantity, and WooCommerce multiplies the weight by that itself —
               scaling here as well would count the copies twice. */
            if (null !== self::locked_copies($item)) {
                continue;
            }
            $weight = self::line_weight($item);
            if (null !== $weight) {
                $item['data']->set_weight($weight);
            }
        }
    }

    /**
     * Total weight of a configured line (unit weight x copies), or null when
     * the line is not ours or the product has no weight. Filter
     * `papo_cart_item_weight` to adjust it — paper stock that changes the
     * weight, or a product whose weight is entered per job rather than per copy.
     */
    private static function line_weight(array $item): ?float
    {
        $options = self::line_options($item);
        if (!$options || !isset($item['data']) || !$item['data'] instanceof WC_Product) {
            return null;
        }
        $stored = wc_get_product($item['data']->get_id());
        if (!$stored || !$stored->has_weight()) {
            return null;
        }
        $unit   = (float) $stored->get_weight();
        $copies = max(1, (int) ($options['verified']['quantity'] ?? 1));
        $weight = (float) apply_filters('papo_cart_item_weight', $unit * $copies, $unit, $copies, $item);
        return $weight >= 0 ? $weight : null;
    }

    /** Persist the configuration onto the order line for fulfillment. */
    public static function persist(
        WC_Order_Item_Product $item,
        string $cart_item_key,
        array $values,
        WC_Order $order
    ): void {
        $options = self::line_options($values);
        if (!$options) {
            return;
        }

        foreach ($options['display'] ?? [] as $pair) {
            $item->add_meta_data(
                wp_strip_all_tags($pair['label']),
                wp_strip_all_tags($pair['value'])
            );
        }
        if (!empty($options['file']['fileId'])) {
            $item->add_meta_data('_papo_file_id', sanitize_text_field((string) $options['file']['fileId']));
        }
        // Every direct upload (several fields, or several files in one), for
        // the download buttons on the order screen.
        if (!empty($options['files'])) {
            $item->add_meta_data('_papo_files', wp_json_encode(array_map(
                static fn($upload) => ['id' => $upload['fileId'], 'name' => $upload['fileName']],
                $options['files']
            )));
        }
        if (!empty($options['verified']['sku'])) {
            $item->add_meta_data('_papo_sku', sanitize_text_field((string) $options['verified']['sku']));
        }
        $item->add_meta_data('_papo_selections', $options['selections_json'] ?? wp_json_encode($options['selections']));
        $item->add_meta_data('_papo_copies', (string) ($options['verified']['quantity'] ?? 1));
        /* The order line is quantity 1 as well, so label and fulfilment tools
           that multiply product weight by line quantity undercount. The real
           figure travels with the line, in the store's weight unit. */
        $weight = self::line_weight($values);
        if (null !== $weight) {
            $item->add_meta_data('_papo_weight', wc_format_decimal($weight));
        }
    }

    /**
     * Download link for a basic upload, built from the fileId alone.
     *
     * Derived server-side rather than taken from the cart payload, so a
     * customer cannot plant an arbitrary link in the merchant's order screen:
     * only ids shaped like the upload API mints them (`{uuid}.{ext}`) qualify
     * — Filecheck job ids and Print.App project ids do not. The download API
     * sits next to the upload endpoint (`…/secure-upload` → `…/file/{id}`);
     * a custom endpoint elsewhere gets no link unless the filter supplies one.
     */
    public static function file_download_url(string $file_id): ?string
    {
        if (!preg_match('/^[0-9a-f]{8}-[0-9a-f]{4}-4[0-9a-f]{3}-[89ab][0-9a-f]{3}-[0-9a-f]{12}\.[A-Za-z0-9]{1,16}$/', $file_id)) {
            return null;
        }
        $endpoint = PAPO_Settings::get('papo_upload_endpoint');
        $url      = null;
        if (preg_match('#^(https://.+)/secure-upload/?$#', $endpoint, $match)) {
            $url = $match[1] . '/file/' . $file_id;
        }
        $url = apply_filters('papo_file_download_url', $url, $file_id);
        return is_string($url) && '' !== $url ? $url : null;
    }

    /**
     * "Download file" under the line on the admin order screen. Works for
     * orders placed before this existed too: they carry `_papo_file_id`.
     *
     * @param int                $item_id Order item id.
     * @param WC_Order_Item      $item    Order item.
     * @param WC_Product|null    $product Product, unused.
     */
    public static function file_download_link($item_id, $item, $product): void
    {
        if (!$item instanceof WC_Order_Item_Product) {
            return;
        }
        // Every upload on the line; orders from before multi-file uploads
        // (or with a single file) carry only _papo_file_id.
        $uploads = json_decode((string) $item->get_meta('_papo_files'), true);
        if (!is_array($uploads) || !$uploads) {
            $uploads = [['id' => (string) $item->get_meta('_papo_file_id'), 'name' => '']];
        }
        $links = [];
        foreach ($uploads as $upload) {
            $url = self::file_download_url((string) ($upload['id'] ?? ''));
            if (null !== $url) {
                $links[] = [$url, (string) ($upload['name'] ?? '')];
            }
        }
        foreach ($links as [$url, $name]) {
            printf(
                '<p class="papo-file-download"><a class="button button-small" href="%s" target="_blank" rel="noopener noreferrer">%s</a>%s</p>',
                esc_url($url),
                esc_html__('Download file', 'print-app-product-options-for-woocommerce'),
                // With several files, each button is followed by its file's name.
                count($links) > 1 && '' !== $name ? ' ' . esc_html($name) : ''
            );
        }
    }
}
