<?php
/**
 * The option set's own `translations`, applied server-side.
 *
 * The widget shows the customer the option set in the storefront language
 * (localizeProductOptions in packages/schema). The cart line, though, is
 * built here from the TRUSTED blueprint (PAPO_Cart::display_pairs), so it
 * must pick the same language the same way, or the cart would name in one
 * language what the customer chose in another. Mirrors translations.ts:
 *
 *   - language: the exact locale, else its language alone (fr for fr_CA),
 *     else another region of the language (pt-PT for pt-BR);
 *   - every text the translation gives replaces the original; a blank one
 *     leaves the original; ids, prices and rules are never touched.
 */

if (!defined('ABSPATH')) {
    exit;
}

class PAPO_Translations
{
    private const CHOICE_TEXTS = ['label', 'description', 'tooltip'];

    /** "pt_BR" / "PT-br" -> "pt-br". */
    private static function key(string $locale): string
    {
        return strtolower(str_replace('_', '-', trim($locale)));
    }

    private static function base(string $locale): string
    {
        return explode('-', self::key($locale))[0];
    }

    /**
     * Which of the set's languages serves `$locale`, or null.
     *
     * @param mixed $translations The option set's `translations`.
     */
    public static function resolve($translations, string $locale): ?string
    {
        if (!is_array($translations) || '' === trim($locale)) {
            return null;
        }
        $keys   = array_map('strval', array_keys($translations));
        $wanted = self::key($locale);
        $base   = self::base($locale);
        foreach ($keys as $key) {
            if (self::key($key) === $wanted) {
                return $key;
            }
        }
        foreach ($keys as $key) {
            if (self::key($key) === $base) {
                return $key;
            }
        }
        foreach ($keys as $key) {
            if (self::base($key) === $base) {
                return $key;
            }
        }
        return null;
    }

    /**
     * The option set as a customer in `$locale` reads it.
     *
     * @param array<string, mixed> $config
     * @return array<string, mixed>
     */
    public static function localize(array $config, string $locale): array
    {
        $key = self::resolve($config['translations'] ?? null, $locale);
        if (null === $key || !is_array($config['translations'][$key] ?? null)) {
            return $config;
        }
        $language = $config['translations'][$key];
        $sections = is_array($language['sections'] ?? null) ? $language['sections'] : [];
        $fields   = is_array($language['fields'] ?? null) ? $language['fields'] : [];

        foreach ($config['sections'] ?? [] as $s => $section) {
            if (!is_array($section)) {
                continue;
            }
            $own = $sections[$section['id'] ?? ''] ?? null;
            if (is_array($own) && array_key_exists('title', $section)) {
                $config['sections'][$s]['title'] = self::pick($section['title'], $own['title'] ?? null);
            }
            foreach ($section['fields'] ?? [] as $f => $field) {
                $t = is_array($field) ? ($fields[$field['id'] ?? ''] ?? null) : null;
                if (!is_array($t)) {
                    continue;
                }
                $config['sections'][$s]['fields'][$f] = self::field($field, $t);
            }
        }
        return $config;
    }

    /**
     * @param array<string, mixed> $field
     * @param array<string, mixed> $t
     * @return array<string, mixed>
     */
    private static function field(array $field, array $t): array
    {
        $type  = (string) ($field['type'] ?? '');
        $texts = ['label', 'helpText', 'tooltip'];
        if ('text' === $type) {
            $texts[] = 'placeholder';
        } elseif ('quantity' === $type) {
            $texts[] = 'unit';
        } elseif ('quantities' === $type) {
            $texts[] = 'unit';
            $texts[] = 'rowsLabel';
        } elseif ('info' === $type) {
            $texts[] = 'body';
        }
        foreach ($texts as $text) {
            $value = self::pick($field[$text] ?? null, $t[$text] ?? null);
            if (null !== $value) {
                $field[$text] = $value;
            }
        }
        $lists = in_array($type, ['select-one', 'select-many'], true) ? ['options'] : ('quantities' === $type ? ['options', 'rows'] : []);
        foreach ($lists as $list) {
            if (!is_array($field[$list] ?? null) || !is_array($t[$list] ?? null)) {
                continue;
            }
            foreach ($field[$list] as $c => $choice) {
                $ct = is_array($choice) ? ($t[$list][$choice['id'] ?? ''] ?? null) : null;
                if (!is_array($ct)) {
                    continue;
                }
                foreach (self::CHOICE_TEXTS as $text) {
                    $value = self::pick($choice[$text] ?? null, $ct[$text] ?? null);
                    if (null !== $value) {
                        $field[$list][$c][$text] = $value;
                    }
                }
            }
        }
        return $field;
    }

    /** @param mixed $value */
    private static function has_text($value): bool
    {
        return is_string($value) && '' !== trim($value);
    }

    /**
     * @param mixed $original
     * @param mixed $translated
     * @return mixed
     */
    private static function pick($original, $translated)
    {
        return self::has_text($translated) ? (string) $translated : $original;
    }
}
