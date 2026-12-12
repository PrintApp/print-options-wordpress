var ec = Object.defineProperty;
var tc = (e, t, n) => t in e ? ec(e, t, { enumerable: !0, configurable: !0, writable: !0, value: n }) : e[t] = n;
var rn = (e, t, n) => tc(e, typeof t != "symbol" ? t + "" : t, n);
/**
* @vue/shared v3.5.35
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
// @__NO_SIDE_EFFECTS__
function hs(e) {
  const t = /* @__PURE__ */ Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const Ne = {}, Tn = [], Ct = () => {
}, co = () => !1, rr = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // uppercase letter
(e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97), sr = (e) => e.startsWith("onUpdate:"), Fe = Object.assign, ms = (e, t) => {
  const n = e.indexOf(t);
  n > -1 && e.splice(n, 1);
}, nc = Object.prototype.hasOwnProperty, Te = (e, t) => nc.call(e, t), se = Array.isArray, $n = (e) => hi(e) === "[object Map]", uo = (e) => hi(e) === "[object Set]", Xs = (e) => hi(e) === "[object Date]", de = (e) => typeof e == "function", Oe = (e) => typeof e == "string", ot = (e) => typeof e == "symbol", $e = (e) => e !== null && typeof e == "object", fo = (e) => ($e(e) || de(e)) && de(e.then) && de(e.catch), po = Object.prototype.toString, hi = (e) => po.call(e), ic = (e) => hi(e).slice(8, -1), ar = (e) => hi(e) === "[object Object]", or = (e) => Oe(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e, Yn = /* @__PURE__ */ hs(
  // the leading comma is intentional so empty string "" is also included
  ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted"
), lr = (e) => {
  const t = /* @__PURE__ */ Object.create(null);
  return (n) => t[n] || (t[n] = e(n));
}, rc = /-\w/g, Ue = lr(
  (e) => e.replace(rc, (t) => t.slice(1).toUpperCase())
), sc = /\B([A-Z])/g, it = lr(
  (e) => e.replace(sc, "-$1").toLowerCase()
), cr = lr((e) => e.charAt(0).toUpperCase() + e.slice(1)), wr = lr(
  (e) => e ? `on${cr(e)}` : ""
), At = (e, t) => !Object.is(e, t), _r = (e, ...t) => {
  for (let n = 0; n < e.length; n++)
    e[n](...t);
}, ho = (e, t, n, i = !1) => {
  Object.defineProperty(e, t, {
    configurable: !0,
    enumerable: !1,
    writable: i,
    value: n
  });
}, ac = (e) => {
  const t = parseFloat(e);
  return isNaN(t) ? e : t;
}, ea = (e) => {
  const t = Oe(e) ? Number(e) : NaN;
  return isNaN(t) ? e : t;
};
let ta;
const ur = () => ta || (ta = typeof globalThis < "u" ? globalThis : typeof self < "u" ? self : typeof window < "u" ? window : typeof global < "u" ? global : {});
function fn(e) {
  if (se(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const i = e[n], r = Oe(i) ? uc(i) : fn(i);
      if (r)
        for (const s in r)
          t[s] = r[s];
    }
    return t;
  } else if (Oe(e) || $e(e))
    return e;
}
const oc = /;(?![^(]*\))/g, lc = /:([^]+)/, cc = /\/\*[^]*?\*\//g;
function uc(e) {
  const t = {};
  return e.replace(cc, "").split(oc).forEach((n) => {
    if (n) {
      const i = n.split(lc);
      i.length > 1 && (t[i[0].trim()] = i[1].trim());
    }
  }), t;
}
function De(e) {
  let t = "";
  if (Oe(e))
    t = e;
  else if (se(e))
    for (let n = 0; n < e.length; n++) {
      const i = De(e[n]);
      i && (t += i + " ");
    }
  else if ($e(e))
    for (const n in e)
      e[n] && (t += n + " ");
  return t.trim();
}
const dc = "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly", fc = /* @__PURE__ */ hs(dc);
function mo(e) {
  return !!e || e === "";
}
function pc(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let i = 0; n && i < e.length; i++)
    n = vs(e[i], t[i]);
  return n;
}
function vs(e, t) {
  if (e === t) return !0;
  let n = Xs(e), i = Xs(t);
  if (n || i)
    return n && i ? e.getTime() === t.getTime() : !1;
  if (n = ot(e), i = ot(t), n || i)
    return e === t;
  if (n = se(e), i = se(t), n || i)
    return n && i ? pc(e, t) : !1;
  if (n = $e(e), i = $e(t), n || i) {
    if (!n || !i)
      return !1;
    const r = Object.keys(e).length, s = Object.keys(t).length;
    if (r !== s)
      return !1;
    for (const a in e) {
      const o = e.hasOwnProperty(a), l = t.hasOwnProperty(a);
      if (o && !l || !o && l || !vs(e[a], t[a]))
        return !1;
    }
  }
  return String(e) === String(t);
}
const vo = (e) => !!(e && e.__v_isRef === !0), V = (e) => Oe(e) ? e : e == null ? "" : se(e) || $e(e) && (e.toString === po || !de(e.toString)) ? vo(e) ? V(e.value) : JSON.stringify(e, go, 2) : String(e), go = (e, t) => vo(t) ? go(e, t.value) : $n(t) ? {
  [`Map(${t.size})`]: [...t.entries()].reduce(
    (n, [i, r], s) => (n[kr(i, s) + " =>"] = r, n),
    {}
  )
} : uo(t) ? {
  [`Set(${t.size})`]: [...t.values()].map((n) => kr(n))
} : ot(t) ? kr(t) : $e(t) && !se(t) && !ar(t) ? String(t) : t, kr = (e, t = "") => {
  var n;
  return (
    // Symbol.description in es2019+ so we need to cast here to pass
    // the lib: es2016 check
    ot(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e
  );
};
/**
* @vue/reactivity v3.5.35
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Be;
class hc {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t = !1) {
    this.detached = t, this._active = !0, this._on = 0, this.effects = [], this.cleanups = [], this._isPaused = !1, this._warnOnRun = !0, this.__v_skip = !0, !t && Be && (Be.active ? (this.parent = Be, this.index = (Be.scopes || (Be.scopes = [])).push(
      this
    ) - 1) : (this._active = !1, this._warnOnRun = !1));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++)
          this.scopes[t].pause();
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].pause();
    }
  }
  /**
   * Resumes the effect scope, including all child scopes and effects.
   */
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++)
          this.scopes[t].resume();
      for (t = 0, n = this.effects.length; t < n; t++)
        this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = Be;
      try {
        return Be = this, t();
      } finally {
        Be = n;
      }
    }
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  on() {
    ++this._on === 1 && (this.prevScope = Be, Be = this);
  }
  /**
   * This should only be called on non-detached scopes
   * @internal
   */
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (Be === this)
        Be = this.prevScope;
      else {
        let t = Be;
        for (; t; ) {
          if (t.prevScope === this) {
            t.prevScope = this.prevScope;
            break;
          }
          t = t.prevScope;
        }
      }
      this.prevScope = void 0;
    }
  }
  stop(t) {
    if (this._active) {
      this._active = !1;
      let n, i;
      for (n = 0, i = this.effects.length; n < i; n++)
        this.effects[n].stop();
      for (this.effects.length = 0, n = 0, i = this.cleanups.length; n < i; n++)
        this.cleanups[n]();
      if (this.cleanups.length = 0, this.scopes) {
        for (n = 0, i = this.scopes.length; n < i; n++)
          this.scopes[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const r = this.parent.scopes.pop();
        r && r !== this && (this.parent.scopes[this.index] = r, r.index = this.index);
      }
      this.parent = void 0;
    }
  }
}
function mc() {
  return Be;
}
let Ee;
const Sr = /* @__PURE__ */ new WeakSet();
class yo {
  constructor(t) {
    this.fn = t, this.deps = void 0, this.depsTail = void 0, this.flags = 5, this.next = void 0, this.cleanup = void 0, this.scheduler = void 0, Be && (Be.active ? Be.effects.push(this) : this.flags &= -2);
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 && (this.flags &= -65, Sr.has(this) && (Sr.delete(this), this.trigger()));
  }
  /**
   * @internal
   */
  notify() {
    this.flags & 2 && !(this.flags & 32) || this.flags & 8 || xo(this);
  }
  run() {
    if (!(this.flags & 1))
      return this.fn();
    this.flags |= 2, na(this), wo(this);
    const t = Ee, n = gt;
    Ee = this, gt = !0;
    try {
      return this.fn();
    } finally {
      _o(this), Ee = t, gt = n, this.flags &= -3;
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep)
        bs(t);
      this.deps = this.depsTail = void 0, na(this), this.onStop && this.onStop(), this.flags &= -2;
    }
  }
  trigger() {
    this.flags & 64 ? Sr.add(this) : this.scheduler ? this.scheduler() : this.runIfDirty();
  }
  /**
   * @internal
   */
  runIfDirty() {
    Lr(this) && this.run();
  }
  get dirty() {
    return Lr(this);
  }
}
let bo = 0, Qn, Jn;
function xo(e, t = !1) {
  if (e.flags |= 8, t) {
    e.next = Jn, Jn = e;
    return;
  }
  e.next = Qn, Qn = e;
}
function gs() {
  bo++;
}
function ys() {
  if (--bo > 0)
    return;
  if (Jn) {
    let t = Jn;
    for (Jn = void 0; t; ) {
      const n = t.next;
      t.next = void 0, t.flags &= -9, t = n;
    }
  }
  let e;
  for (; Qn; ) {
    let t = Qn;
    for (Qn = void 0; t; ) {
      const n = t.next;
      if (t.next = void 0, t.flags &= -9, t.flags & 1)
        try {
          t.trigger();
        } catch (i) {
          e || (e = i);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function wo(e) {
  for (let t = e.deps; t; t = t.nextDep)
    t.version = -1, t.prevActiveLink = t.dep.activeLink, t.dep.activeLink = t;
}
function _o(e) {
  let t, n = e.depsTail, i = n;
  for (; i; ) {
    const r = i.prevDep;
    i.version === -1 ? (i === n && (n = r), bs(i), vc(i)) : t = i, i.dep.activeLink = i.prevActiveLink, i.prevActiveLink = void 0, i = r;
  }
  e.deps = t, e.depsTail = n;
}
function Lr(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (t.dep.version !== t.version || t.dep.computed && (ko(t.dep.computed) || t.dep.version !== t.version))
      return !0;
  return !!e._dirty;
}
function ko(e) {
  if (e.flags & 4 && !(e.flags & 16) || (e.flags &= -17, e.globalVersion === ri) || (e.globalVersion = ri, !e.isSSR && e.flags & 128 && (!e.deps && !e._dirty || !Lr(e))))
    return;
  e.flags |= 2;
  const t = e.dep, n = Ee, i = gt;
  Ee = e, gt = !0;
  try {
    wo(e);
    const r = e.fn(e._value);
    (t.version === 0 || At(r, e._value)) && (e.flags |= 128, e._value = r, t.version++);
  } catch (r) {
    throw t.version++, r;
  } finally {
    Ee = n, gt = i, _o(e), e.flags &= -3;
  }
}
function bs(e, t = !1) {
  const { dep: n, prevSub: i, nextSub: r } = e;
  if (i && (i.nextSub = r, e.prevSub = void 0), r && (r.prevSub = i, e.nextSub = void 0), n.subs === e && (n.subs = i, !i && n.computed)) {
    n.computed.flags &= -5;
    for (let s = n.computed.deps; s; s = s.nextDep)
      bs(s, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function vc(e) {
  const { prevDep: t, nextDep: n } = e;
  t && (t.nextDep = n, e.prevDep = void 0), n && (n.prevDep = t, e.nextDep = void 0);
}
let gt = !0;
const So = [];
function Vt() {
  So.push(gt), gt = !1;
}
function Bt() {
  const e = So.pop();
  gt = e === void 0 ? !0 : e;
}
function na(e) {
  const { cleanup: t } = e;
  if (e.cleanup = void 0, t) {
    const n = Ee;
    Ee = void 0;
    try {
      t();
    } finally {
      Ee = n;
    }
  }
}
let ri = 0;
class gc {
  constructor(t, n) {
    this.sub = t, this.dep = n, this.version = n.version, this.nextDep = this.prevDep = this.nextSub = this.prevSub = this.prevActiveLink = void 0;
  }
}
class xs {
  // TODO isolatedDeclarations "__v_skip"
  constructor(t) {
    this.computed = t, this.version = 0, this.activeLink = void 0, this.subs = void 0, this.map = void 0, this.key = void 0, this.sc = 0, this.__v_skip = !0;
  }
  track(t) {
    if (!Ee || !gt || Ee === this.computed)
      return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== Ee)
      n = this.activeLink = new gc(Ee, this), Ee.deps ? (n.prevDep = Ee.depsTail, Ee.depsTail.nextDep = n, Ee.depsTail = n) : Ee.deps = Ee.depsTail = n, To(n);
    else if (n.version === -1 && (n.version = this.version, n.nextDep)) {
      const i = n.nextDep;
      i.prevDep = n.prevDep, n.prevDep && (n.prevDep.nextDep = i), n.prevDep = Ee.depsTail, n.nextDep = void 0, Ee.depsTail.nextDep = n, Ee.depsTail = n, Ee.deps === n && (Ee.deps = i);
    }
    return n;
  }
  trigger(t) {
    this.version++, ri++, this.notify(t);
  }
  notify(t) {
    gs();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      ys();
    }
  }
}
function To(e) {
  if (e.dep.sc++, e.sub.flags & 4) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let i = t.deps; i; i = i.nextDep)
        To(i);
    }
    const n = e.dep.subs;
    n !== e && (e.prevSub = n, n && (n.nextSub = e)), e.dep.subs = e;
  }
}
const Ii = /* @__PURE__ */ new WeakMap(), un = /* @__PURE__ */ Symbol(
  ""
), zr = /* @__PURE__ */ Symbol(
  ""
), si = /* @__PURE__ */ Symbol(
  ""
);
function Ke(e, t, n) {
  if (gt && Ee) {
    let i = Ii.get(e);
    i || Ii.set(e, i = /* @__PURE__ */ new Map());
    let r = i.get(n);
    r || (i.set(n, r = new xs()), r.map = i, r.key = n), r.track();
  }
}
function qt(e, t, n, i, r, s) {
  const a = Ii.get(e);
  if (!a) {
    ri++;
    return;
  }
  const o = (l) => {
    l && l.trigger();
  };
  if (gs(), t === "clear")
    a.forEach(o);
  else {
    const l = se(e), c = l && or(n);
    if (l && n === "length") {
      const u = Number(i);
      a.forEach((f, d) => {
        (d === "length" || d === si || !ot(d) && d >= u) && o(f);
      });
    } else
      switch ((n !== void 0 || a.has(void 0)) && o(a.get(n)), c && o(a.get(si)), t) {
        case "add":
          l ? c && o(a.get("length")) : (o(a.get(un)), $n(e) && o(a.get(zr)));
          break;
        case "delete":
          l || (o(a.get(un)), $n(e) && o(a.get(zr)));
          break;
        case "set":
          $n(e) && o(a.get(un));
          break;
      }
  }
  ys();
}
function yc(e, t) {
  const n = Ii.get(e);
  return n && n.get(t);
}
function bn(e) {
  const t = /* @__PURE__ */ _e(e);
  return t === e ? t : (Ke(t, "iterate", si), /* @__PURE__ */ st(e) ? t : t.map(yt));
}
function dr(e) {
  return Ke(e = /* @__PURE__ */ _e(e), "iterate", si), e;
}
function Tt(e, t) {
  return /* @__PURE__ */ Ht(e) ? Nn(/* @__PURE__ */ dn(e) ? yt(t) : t) : yt(t);
}
const bc = {
  __proto__: null,
  [Symbol.iterator]() {
    return Tr(this, Symbol.iterator, (e) => Tt(this, e));
  },
  concat(...e) {
    return bn(this).concat(
      ...e.map((t) => se(t) ? bn(t) : t)
    );
  },
  entries() {
    return Tr(this, "entries", (e) => (e[1] = Tt(this, e[1]), e));
  },
  every(e, t) {
    return Pt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return Pt(
      this,
      "filter",
      e,
      t,
      (n) => n.map((i) => Tt(this, i)),
      arguments
    );
  },
  find(e, t) {
    return Pt(
      this,
      "find",
      e,
      t,
      (n) => Tt(this, n),
      arguments
    );
  },
  findIndex(e, t) {
    return Pt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return Pt(
      this,
      "findLast",
      e,
      t,
      (n) => Tt(this, n),
      arguments
    );
  },
  findLastIndex(e, t) {
    return Pt(this, "findLastIndex", e, t, void 0, arguments);
  },
  // flat, flatMap could benefit from ARRAY_ITERATE but are not straight-forward to implement
  forEach(e, t) {
    return Pt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return $r(this, "includes", e);
  },
  indexOf(...e) {
    return $r(this, "indexOf", e);
  },
  join(e) {
    return bn(this).join(e);
  },
  // keys() iterator only reads `length`, no optimization required
  lastIndexOf(...e) {
    return $r(this, "lastIndexOf", e);
  },
  map(e, t) {
    return Pt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return Un(this, "pop");
  },
  push(...e) {
    return Un(this, "push", e);
  },
  reduce(e, ...t) {
    return ia(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return ia(this, "reduceRight", e, t);
  },
  shift() {
    return Un(this, "shift");
  },
  // slice could use ARRAY_ITERATE but also seems to beg for range tracking
  some(e, t) {
    return Pt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return Un(this, "splice", e);
  },
  toReversed() {
    return bn(this).toReversed();
  },
  toSorted(e) {
    return bn(this).toSorted(e);
  },
  toSpliced(...e) {
    return bn(this).toSpliced(...e);
  },
  unshift(...e) {
    return Un(this, "unshift", e);
  },
  values() {
    return Tr(this, "values", (e) => Tt(this, e));
  }
};
function Tr(e, t, n) {
  const i = dr(e), r = i[t]();
  return i !== e && !/* @__PURE__ */ st(e) && (r._next = r.next, r.next = () => {
    const s = r._next();
    return s.done || (s.value = n(s.value)), s;
  }), r;
}
const xc = Array.prototype;
function Pt(e, t, n, i, r, s) {
  const a = dr(e), o = a !== e && !/* @__PURE__ */ st(e), l = a[t];
  if (l !== xc[t]) {
    const f = l.apply(e, s);
    return o ? yt(f) : f;
  }
  let c = n;
  a !== e && (o ? c = function(f, d) {
    return n.call(this, Tt(e, f), d, e);
  } : n.length > 2 && (c = function(f, d) {
    return n.call(this, f, d, e);
  }));
  const u = l.call(a, c, i);
  return o && r ? r(u) : u;
}
function ia(e, t, n, i) {
  const r = dr(e), s = r !== e && !/* @__PURE__ */ st(e);
  let a = n, o = !1;
  r !== e && (s ? (o = i.length === 0, a = function(c, u, f) {
    return o && (o = !1, c = Tt(e, c)), n.call(this, c, Tt(e, u), f, e);
  }) : n.length > 3 && (a = function(c, u, f) {
    return n.call(this, c, u, f, e);
  }));
  const l = r[t](a, ...i);
  return o ? Tt(e, l) : l;
}
function $r(e, t, n) {
  const i = /* @__PURE__ */ _e(e);
  Ke(i, "iterate", si);
  const r = i[t](...n);
  return (r === -1 || r === !1) && /* @__PURE__ */ fr(n[0]) ? (n[0] = /* @__PURE__ */ _e(n[0]), i[t](...n)) : r;
}
function Un(e, t, n = []) {
  Vt(), gs();
  const i = (/* @__PURE__ */ _e(e))[t].apply(e, n);
  return ys(), Bt(), i;
}
const wc = /* @__PURE__ */ hs("__proto__,__v_isRef,__isVue"), $o = new Set(
  /* @__PURE__ */ Object.getOwnPropertyNames(Symbol).filter((e) => e !== "arguments" && e !== "caller").map((e) => Symbol[e]).filter(ot)
);
function _c(e) {
  ot(e) || (e = String(e));
  const t = /* @__PURE__ */ _e(this);
  return Ke(t, "has", e), t.hasOwnProperty(e);
}
class Ao {
  constructor(t = !1, n = !1) {
    this._isReadonly = t, this._isShallow = n;
  }
  get(t, n, i) {
    if (n === "__v_skip") return t.__v_skip;
    const r = this._isReadonly, s = this._isShallow;
    if (n === "__v_isReactive")
      return !r;
    if (n === "__v_isReadonly")
      return r;
    if (n === "__v_isShallow")
      return s;
    if (n === "__v_raw")
      return i === (r ? s ? Oc : No : s ? Eo : Io).get(t) || // receiver is not the reactive proxy, but has the same prototype
      // this means the receiver is a user proxy of the reactive proxy
      Object.getPrototypeOf(t) === Object.getPrototypeOf(i) ? t : void 0;
    const a = se(t);
    if (!r) {
      let l;
      if (a && (l = bc[n]))
        return l;
      if (n === "hasOwnProperty")
        return _c;
    }
    const o = Reflect.get(
      t,
      n,
      // if this is a proxy wrapping a ref, return methods using the raw ref
      // as receiver so that we don't have to call `toRaw` on the ref in all
      // its class methods
      /* @__PURE__ */ ze(t) ? t : i
    );
    if ((ot(n) ? $o.has(n) : wc(n)) || (r || Ke(t, "get", n), s))
      return o;
    if (/* @__PURE__ */ ze(o)) {
      const l = a && or(n) ? o : o.value;
      return r && $e(l) ? /* @__PURE__ */ Ur(l) : l;
    }
    return $e(o) ? r ? /* @__PURE__ */ Ur(o) : /* @__PURE__ */ ut(o) : o;
  }
}
class Co extends Ao {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, i, r) {
    let s = t[n];
    const a = se(t) && or(n);
    if (!this._isShallow) {
      const c = /* @__PURE__ */ Ht(s);
      if (!/* @__PURE__ */ st(i) && !/* @__PURE__ */ Ht(i) && (s = /* @__PURE__ */ _e(s), i = /* @__PURE__ */ _e(i)), !a && /* @__PURE__ */ ze(s) && !/* @__PURE__ */ ze(i))
        return c || (s.value = i), !0;
    }
    const o = a ? Number(n) < t.length : Te(t, n), l = Reflect.set(
      t,
      n,
      i,
      /* @__PURE__ */ ze(t) ? t : r
    );
    return t === /* @__PURE__ */ _e(r) && (o ? At(i, s) && qt(t, "set", n, i) : qt(t, "add", n, i)), l;
  }
  deleteProperty(t, n) {
    const i = Te(t, n);
    t[n];
    const r = Reflect.deleteProperty(t, n);
    return r && i && qt(t, "delete", n, void 0), r;
  }
  has(t, n) {
    const i = Reflect.has(t, n);
    return (!ot(n) || !$o.has(n)) && Ke(t, "has", n), i;
  }
  ownKeys(t) {
    return Ke(
      t,
      "iterate",
      se(t) ? "length" : un
    ), Reflect.ownKeys(t);
  }
}
class kc extends Ao {
  constructor(t = !1) {
    super(!0, t);
  }
  set(t, n) {
    return !0;
  }
  deleteProperty(t, n) {
    return !0;
  }
}
const Sc = /* @__PURE__ */ new Co(), Tc = /* @__PURE__ */ new kc(), $c = /* @__PURE__ */ new Co(!0);
const Dr = (e) => e, xi = (e) => Reflect.getPrototypeOf(e);
function Ac(e, t, n) {
  return function(...i) {
    const r = this.__v_raw, s = /* @__PURE__ */ _e(r), a = $n(s), o = e === "entries" || e === Symbol.iterator && a, l = e === "keys" && a, c = r[e](...i), u = n ? Dr : t ? Nn : yt;
    return !t && Ke(
      s,
      "iterate",
      l ? zr : un
    ), Fe(
      // inheriting all iterator properties
      Object.create(c),
      {
        // iterator protocol
        next() {
          const { value: f, done: d } = c.next();
          return d ? { value: f, done: d } : {
            value: o ? [u(f[0]), u(f[1])] : u(f),
            done: d
          };
        }
      }
    );
  };
}
function wi(e) {
  return function(...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function Cc(e, t) {
  const n = {
    get(r) {
      const s = this.__v_raw, a = /* @__PURE__ */ _e(s), o = /* @__PURE__ */ _e(r);
      e || (At(r, o) && Ke(a, "get", r), Ke(a, "get", o));
      const { has: l } = xi(a), c = t ? Dr : e ? Nn : yt;
      if (l.call(a, r))
        return c(s.get(r));
      if (l.call(a, o))
        return c(s.get(o));
      s !== a && s.get(r);
    },
    get size() {
      const r = this.__v_raw;
      return !e && Ke(/* @__PURE__ */ _e(r), "iterate", un), r.size;
    },
    has(r) {
      const s = this.__v_raw, a = /* @__PURE__ */ _e(s), o = /* @__PURE__ */ _e(r);
      return e || (At(r, o) && Ke(a, "has", r), Ke(a, "has", o)), r === o ? s.has(r) : s.has(r) || s.has(o);
    },
    forEach(r, s) {
      const a = this, o = a.__v_raw, l = /* @__PURE__ */ _e(o), c = t ? Dr : e ? Nn : yt;
      return !e && Ke(l, "iterate", un), o.forEach((u, f) => r.call(s, c(u), c(f), a));
    }
  };
  return Fe(
    n,
    e ? {
      add: wi("add"),
      set: wi("set"),
      delete: wi("delete"),
      clear: wi("clear")
    } : {
      add(r) {
        const s = /* @__PURE__ */ _e(this), a = xi(s), o = /* @__PURE__ */ _e(r), l = !t && !/* @__PURE__ */ st(r) && !/* @__PURE__ */ Ht(r) ? o : r;
        return a.has.call(s, l) || At(r, l) && a.has.call(s, r) || At(o, l) && a.has.call(s, o) || (s.add(l), qt(s, "add", l, l)), this;
      },
      set(r, s) {
        !t && !/* @__PURE__ */ st(s) && !/* @__PURE__ */ Ht(s) && (s = /* @__PURE__ */ _e(s));
        const a = /* @__PURE__ */ _e(this), { has: o, get: l } = xi(a);
        let c = o.call(a, r);
        c || (r = /* @__PURE__ */ _e(r), c = o.call(a, r));
        const u = l.call(a, r);
        return a.set(r, s), c ? At(s, u) && qt(a, "set", r, s) : qt(a, "add", r, s), this;
      },
      delete(r) {
        const s = /* @__PURE__ */ _e(this), { has: a, get: o } = xi(s);
        let l = a.call(s, r);
        l || (r = /* @__PURE__ */ _e(r), l = a.call(s, r)), o && o.call(s, r);
        const c = s.delete(r);
        return l && qt(s, "delete", r, void 0), c;
      },
      clear() {
        const r = /* @__PURE__ */ _e(this), s = r.size !== 0, a = r.clear();
        return s && qt(
          r,
          "clear",
          void 0,
          void 0
        ), a;
      }
    }
  ), [
    "keys",
    "values",
    "entries",
    Symbol.iterator
  ].forEach((r) => {
    n[r] = Ac(r, e, t);
  }), n;
}
function ws(e, t) {
  const n = Cc(e, t);
  return (i, r, s) => r === "__v_isReactive" ? !e : r === "__v_isReadonly" ? e : r === "__v_raw" ? i : Reflect.get(
    Te(n, r) && r in i ? n : i,
    r,
    s
  );
}
const Ic = {
  get: /* @__PURE__ */ ws(!1, !1)
}, Ec = {
  get: /* @__PURE__ */ ws(!1, !0)
}, Nc = {
  get: /* @__PURE__ */ ws(!0, !1)
};
const Io = /* @__PURE__ */ new WeakMap(), Eo = /* @__PURE__ */ new WeakMap(), No = /* @__PURE__ */ new WeakMap(), Oc = /* @__PURE__ */ new WeakMap();
function Pc(e) {
  switch (e) {
    case "Object":
    case "Array":
      return 1;
    case "Map":
    case "Set":
    case "WeakMap":
    case "WeakSet":
      return 2;
    default:
      return 0;
  }
}
// @__NO_SIDE_EFFECTS__
function ut(e) {
  return /* @__PURE__ */ Ht(e) ? e : _s(
    e,
    !1,
    Sc,
    Ic,
    Io
  );
}
// @__NO_SIDE_EFFECTS__
function Mc(e) {
  return _s(
    e,
    !1,
    $c,
    Ec,
    Eo
  );
}
// @__NO_SIDE_EFFECTS__
function Ur(e) {
  return _s(
    e,
    !0,
    Tc,
    Nc,
    No
  );
}
function _s(e, t, n, i, r) {
  if (!$e(e) || e.__v_raw && !(t && e.__v_isReactive) || e.__v_skip || !Object.isExtensible(e))
    return e;
  const s = r.get(e);
  if (s)
    return s;
  const a = Pc(ic(e));
  if (a === 0)
    return e;
  const o = new Proxy(
    e,
    a === 2 ? i : n
  );
  return r.set(e, o), o;
}
// @__NO_SIDE_EFFECTS__
function dn(e) {
  return /* @__PURE__ */ Ht(e) ? /* @__PURE__ */ dn(e.__v_raw) : !!(e && e.__v_isReactive);
}
// @__NO_SIDE_EFFECTS__
function Ht(e) {
  return !!(e && e.__v_isReadonly);
}
// @__NO_SIDE_EFFECTS__
function st(e) {
  return !!(e && e.__v_isShallow);
}
// @__NO_SIDE_EFFECTS__
function fr(e) {
  return e ? !!e.__v_raw : !1;
}
// @__NO_SIDE_EFFECTS__
function _e(e) {
  const t = e && e.__v_raw;
  return t ? /* @__PURE__ */ _e(t) : e;
}
function Rc(e) {
  return !Te(e, "__v_skip") && Object.isExtensible(e) && ho(e, "__v_skip", !0), e;
}
const yt = (e) => $e(e) ? /* @__PURE__ */ ut(e) : e, Nn = (e) => $e(e) ? /* @__PURE__ */ Ur(e) : e;
// @__NO_SIDE_EFFECTS__
function ze(e) {
  return e ? e.__v_isRef === !0 : !1;
}
// @__NO_SIDE_EFFECTS__
function Re(e) {
  return Fc(e, !1);
}
function Fc(e, t) {
  return /* @__PURE__ */ ze(e) ? e : new jc(e, t);
}
class jc {
  constructor(t, n) {
    this.dep = new xs(), this.__v_isRef = !0, this.__v_isShallow = !1, this._rawValue = n ? t : /* @__PURE__ */ _e(t), this._value = n ? t : yt(t), this.__v_isShallow = n;
  }
  get value() {
    return this.dep.track(), this._value;
  }
  set value(t) {
    const n = this._rawValue, i = this.__v_isShallow || /* @__PURE__ */ st(t) || /* @__PURE__ */ Ht(t);
    t = i ? t : /* @__PURE__ */ _e(t), At(t, n) && (this._rawValue = t, this._value = i ? t : yt(t), this.dep.trigger());
  }
}
function w(e) {
  return /* @__PURE__ */ ze(e) ? e.value : e;
}
const qc = {
  get: (e, t, n) => t === "__v_raw" ? e : w(Reflect.get(e, t, n)),
  set: (e, t, n, i) => {
    const r = e[t];
    return /* @__PURE__ */ ze(r) && !/* @__PURE__ */ ze(n) ? (r.value = n, !0) : Reflect.set(e, t, n, i);
  }
};
function Oo(e) {
  return /* @__PURE__ */ dn(e) ? e : new Proxy(e, qc);
}
class Lc {
  constructor(t, n, i) {
    this._object = t, this._defaultValue = i, this.__v_isRef = !0, this._value = void 0, this._key = ot(n) ? n : String(n), this._raw = /* @__PURE__ */ _e(t);
    let r = !0, s = t;
    if (!se(t) || ot(this._key) || !or(this._key))
      do
        r = !/* @__PURE__ */ fr(s) || /* @__PURE__ */ st(s);
      while (r && (s = s.__v_raw));
    this._shallow = r;
  }
  get value() {
    let t = this._object[this._key];
    return this._shallow && (t = w(t)), this._value = t === void 0 ? this._defaultValue : t;
  }
  set value(t) {
    if (this._shallow && /* @__PURE__ */ ze(this._raw[this._key])) {
      const n = this._object[this._key];
      if (/* @__PURE__ */ ze(n)) {
        n.value = t;
        return;
      }
    }
    this._object[this._key] = t;
  }
  get dep() {
    return yc(this._raw, this._key);
  }
}
class zc {
  constructor(t) {
    this._getter = t, this.__v_isRef = !0, this.__v_isReadonly = !0, this._value = void 0;
  }
  get value() {
    return this._value = this._getter();
  }
}
// @__NO_SIDE_EFFECTS__
function Dc(e, t, n) {
  return /* @__PURE__ */ ze(e) ? e : de(e) ? new zc(e) : $e(e) && arguments.length > 1 ? Uc(e, t, n) : /* @__PURE__ */ Re(e);
}
function Uc(e, t, n) {
  return new Lc(e, t, n);
}
class Vc {
  constructor(t, n, i) {
    this.fn = t, this.setter = n, this._value = void 0, this.dep = new xs(this), this.__v_isRef = !0, this.deps = void 0, this.depsTail = void 0, this.flags = 16, this.globalVersion = ri - 1, this.next = void 0, this.effect = this, this.__v_isReadonly = !n, this.isSSR = i;
  }
  /**
   * @internal
   */
  notify() {
    if (this.flags |= 16, !(this.flags & 8) && // avoid infinite self recursion
    Ee !== this)
      return xo(this, !0), !0;
  }
  get value() {
    const t = this.dep.track();
    return ko(this), t && (t.version = this.dep.version), this._value;
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
// @__NO_SIDE_EFFECTS__
function Bc(e, t, n = !1) {
  let i, r;
  return de(e) ? i = e : (i = e.get, r = e.set), new Vc(i, r, n);
}
const _i = {}, Ei = /* @__PURE__ */ new WeakMap();
let on;
function Hc(e, t = !1, n = on) {
  if (n) {
    let i = Ei.get(n);
    i || Ei.set(n, i = []), i.push(e);
  }
}
function Zc(e, t, n = Ne) {
  const { immediate: i, deep: r, once: s, scheduler: a, augmentJob: o, call: l } = n, c = (j) => r ? j : /* @__PURE__ */ st(j) || r === !1 || r === 0 ? Xt(j, 1) : Xt(j);
  let u, f, d, h, m = !1, g = !1;
  if (/* @__PURE__ */ ze(e) ? (f = () => e.value, m = /* @__PURE__ */ st(e)) : /* @__PURE__ */ dn(e) ? (f = () => c(e), m = !0) : se(e) ? (g = !0, m = e.some((j) => /* @__PURE__ */ dn(j) || /* @__PURE__ */ st(j)), f = () => e.map((j) => {
    if (/* @__PURE__ */ ze(j))
      return j.value;
    if (/* @__PURE__ */ dn(j))
      return c(j);
    if (de(j))
      return l ? l(j, 2) : j();
  })) : de(e) ? t ? f = l ? () => l(e, 2) : e : f = () => {
    if (d) {
      Vt();
      try {
        d();
      } finally {
        Bt();
      }
    }
    const j = on;
    on = u;
    try {
      return l ? l(e, 3, [h]) : e(h);
    } finally {
      on = j;
    }
  } : f = Ct, t && r) {
    const j = f, C = r === !0 ? 1 / 0 : r;
    f = () => Xt(j(), C);
  }
  const k = mc(), T = () => {
    u.stop(), k && k.active && ms(k.effects, u);
  };
  if (s && t) {
    const j = t;
    t = (...C) => {
      j(...C), T();
    };
  }
  let A = g ? new Array(e.length).fill(_i) : _i;
  const U = (j) => {
    if (!(!(u.flags & 1) || !u.dirty && !j))
      if (t) {
        const C = u.run();
        if (r || m || (g ? C.some((I, b) => At(I, A[b])) : At(C, A))) {
          d && d();
          const I = on;
          on = u;
          try {
            const b = [
              C,
              // pass undefined as the old value when it's changed for the first time
              A === _i ? void 0 : g && A[0] === _i ? [] : A,
              h
            ];
            A = C, l ? l(t, 3, b) : (
              // @ts-expect-error
              t(...b)
            );
          } finally {
            on = I;
          }
        }
      } else
        u.run();
  };
  return o && o(U), u = new yo(f), u.scheduler = a ? () => a(U, !1) : U, h = (j) => Hc(j, !1, u), d = u.onStop = () => {
    const j = Ei.get(u);
    if (j) {
      if (l)
        l(j, 4);
      else
        for (const C of j) C();
      Ei.delete(u);
    }
  }, t ? i ? U(!0) : A = u.run() : a ? a(U.bind(null, !0), !0) : u.run(), T.pause = u.pause.bind(u), T.resume = u.resume.bind(u), T.stop = T, T;
}
function Xt(e, t = 1 / 0, n) {
  if (t <= 0 || !$e(e) || e.__v_skip || (n = n || /* @__PURE__ */ new Map(), (n.get(e) || 0) >= t))
    return e;
  if (n.set(e, t), t--, /* @__PURE__ */ ze(e))
    Xt(e.value, t, n);
  else if (se(e))
    for (let i = 0; i < e.length; i++)
      Xt(e[i], t, n);
  else if (uo(e) || $n(e))
    e.forEach((i) => {
      Xt(i, t, n);
    });
  else if (ar(e)) {
    for (const i in e)
      Xt(e[i], t, n);
    for (const i of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, i) && Xt(e[i], t, n);
  }
  return e;
}
/**
* @vue/runtime-core v3.5.35
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
function mi(e, t, n, i) {
  try {
    return i ? e(...i) : e();
  } catch (r) {
    pr(r, t, n);
  }
}
function bt(e, t, n, i) {
  if (de(e)) {
    const r = mi(e, t, n, i);
    return r && fo(r) && r.catch((s) => {
      pr(s, t, n);
    }), r;
  }
  if (se(e)) {
    const r = [];
    for (let s = 0; s < e.length; s++)
      r.push(bt(e[s], t, n, i));
    return r;
  }
}
function pr(e, t, n, i = !0) {
  const r = t ? t.vnode : null, { errorHandler: s, throwUnhandledErrorInProduction: a } = t && t.appContext.config || Ne;
  if (t) {
    let o = t.parent;
    const l = t.proxy, c = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; o; ) {
      const u = o.ec;
      if (u) {
        for (let f = 0; f < u.length; f++)
          if (u[f](e, l, c) === !1)
            return;
      }
      o = o.parent;
    }
    if (s) {
      Vt(), mi(s, null, 10, [
        e,
        l,
        c
      ]), Bt();
      return;
    }
  }
  Wc(e, n, r, i, a);
}
function Wc(e, t, n, i = !0, r = !1) {
  if (r)
    throw e;
  console.error(e);
}
const Je = [];
let St = -1;
const An = [];
let Qt = null, _n = 0;
const Po = /* @__PURE__ */ Promise.resolve();
let Ni = null;
function qn(e) {
  const t = Ni || Po;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Kc(e) {
  let t = St + 1, n = Je.length;
  for (; t < n; ) {
    const i = t + n >>> 1, r = Je[i], s = ai(r);
    s < e || s === e && r.flags & 2 ? t = i + 1 : n = i;
  }
  return t;
}
function ks(e) {
  if (!(e.flags & 1)) {
    const t = ai(e), n = Je[Je.length - 1];
    !n || // fast path when the job id is larger than the tail
    !(e.flags & 2) && t >= ai(n) ? Je.push(e) : Je.splice(Kc(t), 0, e), e.flags |= 1, Mo();
  }
}
function Mo() {
  Ni || (Ni = Po.then(Fo));
}
function Gc(e) {
  se(e) ? An.push(...e) : Qt && e.id === -1 ? Qt.splice(_n + 1, 0, e) : e.flags & 1 || (An.push(e), e.flags |= 1), Mo();
}
function ra(e, t, n = St + 1) {
  for (; n < Je.length; n++) {
    const i = Je[n];
    if (i && i.flags & 2) {
      if (e && i.id !== e.uid)
        continue;
      Je.splice(n, 1), n--, i.flags & 4 && (i.flags &= -2), i(), i.flags & 4 || (i.flags &= -2);
    }
  }
}
function Ro(e) {
  if (An.length) {
    const t = [...new Set(An)].sort(
      (n, i) => ai(n) - ai(i)
    );
    if (An.length = 0, Qt) {
      Qt.push(...t);
      return;
    }
    for (Qt = t, _n = 0; _n < Qt.length; _n++) {
      const n = Qt[_n];
      n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), n.flags &= -2;
    }
    Qt = null, _n = 0;
  }
}
const ai = (e) => e.id == null ? e.flags & 2 ? -1 : 1 / 0 : e.id;
function Fo(e) {
  try {
    for (St = 0; St < Je.length; St++) {
      const t = Je[St];
      t && !(t.flags & 8) && (t.flags & 4 && (t.flags &= -2), mi(
        t,
        t.i,
        t.i ? 15 : 14
      ), t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; St < Je.length; St++) {
      const t = Je[St];
      t && (t.flags &= -2);
    }
    St = -1, Je.length = 0, Ro(), Ni = null, (Je.length || An.length) && Fo();
  }
}
let Xe = null, jo = null;
function Oi(e) {
  const t = Xe;
  return Xe = e, jo = e && e.type.__scopeId || null, t;
}
function qo(e, t = Xe, n) {
  if (!t || e._n)
    return e;
  const i = (...r) => {
    i._d && Ri(-1);
    const s = Oi(t);
    let a;
    try {
      a = e(...r);
    } finally {
      Oi(s), i._d && Ri(1);
    }
    return a;
  };
  return i._n = !0, i._c = !0, i._d = !0, i;
}
function sn(e, t, n, i) {
  const r = e.dirs, s = t && t.dirs;
  for (let a = 0; a < r.length; a++) {
    const o = r[a];
    s && (o.oldValue = s[a].value);
    let l = o.dir[i];
    l && (Vt(), bt(l, n, 8, [
      e.el,
      o,
      e,
      t
    ]), Bt());
  }
}
function Vr(e, t) {
  if (Ge) {
    let n = Ge.provides;
    const i = Ge.parent && Ge.parent.provides;
    i === n && (n = Ge.provides = Object.create(i)), n[e] = t;
  }
}
function en(e, t, n = !1) {
  const i = fl();
  if (i || In) {
    let r = In ? In._context.provides : i ? i.parent == null || i.ce ? i.vnode.appContext && i.vnode.appContext.provides : i.parent.provides : void 0;
    if (r && e in r)
      return r[e];
    if (arguments.length > 1)
      return n && de(t) ? t.call(i && i.proxy) : t;
  }
}
const Yc = /* @__PURE__ */ Symbol.for("v-scx"), Qc = () => en(Yc);
function at(e, t, n) {
  return Lo(e, t, n);
}
function Lo(e, t, n = Ne) {
  const { immediate: i, deep: r, flush: s, once: a } = n, o = Fe({}, n), l = t && i || !t && s !== "post";
  let c;
  if (ci) {
    if (s === "sync") {
      const h = Qc();
      c = h.__watcherHandles || (h.__watcherHandles = []);
    } else if (!l) {
      const h = () => {
      };
      return h.stop = Ct, h.resume = Ct, h.pause = Ct, h;
    }
  }
  const u = Ge;
  o.call = (h, m, g) => bt(h, u, m, g);
  let f = !1;
  s === "post" ? o.scheduler = (h) => {
    tt(h, u && u.suspense);
  } : s !== "sync" && (f = !0, o.scheduler = (h, m) => {
    m ? h() : ks(h);
  }), o.augmentJob = (h) => {
    t && (h.flags |= 4), f && (h.flags |= 2, u && (h.id = u.uid, h.i = u));
  };
  const d = Zc(e, t, o);
  return ci && (c ? c.push(d) : l && d()), d;
}
function Jc(e, t, n) {
  const i = this.proxy, r = Oe(e) ? e.includes(".") ? zo(i, e) : () => i[e] : e.bind(i, i);
  let s;
  de(t) ? s = t : (s = t.handler, n = t);
  const a = vi(this), o = Lo(r, s.bind(i), n);
  return a(), o;
}
function zo(e, t) {
  const n = t.split(".");
  return () => {
    let i = e;
    for (let r = 0; r < n.length && i; r++)
      i = i[n[r]];
    return i;
  };
}
const Xc = /* @__PURE__ */ Symbol("_vte"), eu = (e) => e.__isTeleport, Ar = /* @__PURE__ */ Symbol("_leaveCb");
function Ss(e, t) {
  e.shapeFlag & 6 && e.component ? (e.transition = t, Ss(e.component.subTree, t)) : e.shapeFlag & 128 ? (e.ssContent.transition = t.clone(e.ssContent), e.ssFallback.transition = t.clone(e.ssFallback)) : e.transition = t;
}
// @__NO_SIDE_EFFECTS__
function Pe(e, t) {
  return de(e) ? (
    // #8236: extend call and options.name access are considered side-effects
    // by Rollup, so we have to wrap it in a pure-annotated IIFE.
    Fe({ name: e.name }, t, { setup: e })
  ) : e;
}
function Do(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function sa(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Pi = /* @__PURE__ */ new WeakMap();
function Xn(e, t, n, i, r = !1) {
  if (se(e)) {
    e.forEach(
      (g, k) => Xn(
        g,
        t && (se(t) ? t[k] : t),
        n,
        i,
        r
      )
    );
    return;
  }
  if (Cn(i) && !r) {
    i.shapeFlag & 512 && i.type.__asyncResolved && i.component.subTree.component && Xn(e, t, n, i.component.subTree);
    return;
  }
  const s = i.shapeFlag & 4 ? Ns(i.component) : i.el, a = r ? null : s, { i: o, r: l } = e, c = t && t.r, u = o.refs === Ne ? o.refs = {} : o.refs, f = o.setupState, d = /* @__PURE__ */ _e(f), h = f === Ne ? co : (g) => sa(u, g) ? !1 : Te(d, g), m = (g, k) => !(k && sa(u, k));
  if (c != null && c !== l) {
    if (aa(t), Oe(c))
      u[c] = null, h(c) && (f[c] = null);
    else if (/* @__PURE__ */ ze(c)) {
      const g = t;
      m(c, g.k) && (c.value = null), g.k && (u[g.k] = null);
    }
  }
  if (de(l))
    mi(l, o, 12, [a, u]);
  else {
    const g = Oe(l), k = /* @__PURE__ */ ze(l);
    if (g || k) {
      const T = () => {
        if (e.f) {
          const A = g ? h(l) ? f[l] : u[l] : m() || !e.k ? l.value : u[e.k];
          if (r)
            se(A) && ms(A, s);
          else if (se(A))
            A.includes(s) || A.push(s);
          else if (g)
            u[l] = [s], h(l) && (f[l] = u[l]);
          else {
            const U = [s];
            m(l, e.k) && (l.value = U), e.k && (u[e.k] = U);
          }
        } else g ? (u[l] = a, h(l) && (f[l] = a)) : k && (m(l, e.k) && (l.value = a), e.k && (u[e.k] = a));
      };
      if (a) {
        const A = () => {
          T(), Pi.delete(e);
        };
        A.id = -1, Pi.set(e, A), tt(A, n);
      } else
        aa(e), T();
    }
  }
}
function aa(e) {
  const t = Pi.get(e);
  t && (t.flags |= 8, Pi.delete(e));
}
ur().requestIdleCallback;
ur().cancelIdleCallback;
const Cn = (e) => !!e.type.__asyncLoader, Uo = (e) => e.type.__isKeepAlive;
function tu(e, t) {
  Vo(e, "a", t);
}
function nu(e, t) {
  Vo(e, "da", t);
}
function Vo(e, t, n = Ge) {
  const i = e.__wdc || (e.__wdc = () => {
    let r = n;
    for (; r; ) {
      if (r.isDeactivated)
        return;
      r = r.parent;
    }
    return e();
  });
  if (hr(t, i, n), n) {
    let r = n.parent;
    for (; r && r.parent; )
      Uo(r.parent.vnode) && iu(i, t, n, r), r = r.parent;
  }
}
function iu(e, t, n, i) {
  const r = hr(
    t,
    e,
    i,
    !0
    /* prepend */
  );
  Bo(() => {
    ms(i[t], r);
  }, n);
}
function hr(e, t, n = Ge, i = !1) {
  if (n) {
    const r = n[e] || (n[e] = []), s = t.__weh || (t.__weh = (...a) => {
      Vt();
      const o = vi(n), l = bt(t, n, e, a);
      return o(), Bt(), l;
    });
    return i ? r.unshift(s) : r.push(s), s;
  }
}
const Kt = (e) => (t, n = Ge) => {
  (!ci || e === "sp") && hr(e, (...i) => t(...i), n);
}, ru = Kt("bm"), Ts = Kt("m"), su = Kt(
  "bu"
), au = Kt("u"), $s = Kt(
  "bum"
), Bo = Kt("um"), ou = Kt(
  "sp"
), lu = Kt("rtg"), cu = Kt("rtc");
function uu(e, t = Ge) {
  hr("ec", e, t);
}
const du = "components", Ho = /* @__PURE__ */ Symbol.for("v-ndc");
function fu(e) {
  return Oe(e) ? pu(du, e, !1) || e : e || Ho;
}
function pu(e, t, n = !0, i = !1) {
  const r = Xe || Ge;
  if (r) {
    const s = r.type;
    {
      const o = Ju(
        s,
        !1
      );
      if (o && (o === t || o === Ue(t) || o === cr(Ue(t))))
        return s;
    }
    const a = (
      // local registration
      // check instance[type] first which is resolved for options API
      oa(r[e] || s[e], t) || // global registration
      oa(r.appContext[e], t)
    );
    return !a && i ? s : a;
  }
}
function oa(e, t) {
  return e && (e[t] || e[Ue(t)] || e[cr(Ue(t))]);
}
function Me(e, t, n, i) {
  let r;
  const s = n, a = se(e);
  if (a || Oe(e)) {
    const o = a && /* @__PURE__ */ dn(e);
    let l = !1, c = !1;
    o && (l = !/* @__PURE__ */ st(e), c = /* @__PURE__ */ Ht(e), e = dr(e)), r = new Array(e.length);
    for (let u = 0, f = e.length; u < f; u++)
      r[u] = t(
        l ? c ? Nn(yt(e[u])) : yt(e[u]) : e[u],
        u,
        void 0,
        s
      );
  } else if (typeof e == "number") {
    r = new Array(e);
    for (let o = 0; o < e; o++)
      r[o] = t(o + 1, o, void 0, s);
  } else if ($e(e))
    if (e[Symbol.iterator])
      r = Array.from(
        e,
        (o, l) => t(o, l, void 0, s)
      );
    else {
      const o = Object.keys(e);
      r = new Array(o.length);
      for (let l = 0, c = o.length; l < c; l++) {
        const u = o[l];
        r[l] = t(e[u], u, l, s);
      }
    }
  else
    r = [];
  return r;
}
function hu(e, t, n = {}, i, r) {
  if (Xe.ce || Xe.parent && Cn(Xe.parent) && Xe.parent.ce) {
    const c = Object.keys(n).length > 0;
    return y(), ke(
      ue,
      null,
      [Ze("slot", n, i)],
      c ? -2 : 64
    );
  }
  let s = e[t];
  s && s._c && (s._d = !1), y();
  const a = s && Zo(s(n)), o = n.key || // slot content array of a dynamic conditional slot may have a branch
  // key attached in the `createSlots` helper, respect that
  a && a.key, l = ke(
    ue,
    {
      key: (o && !ot(o) ? o : `_${t}`) + // #7256 force differentiate fallback content from actual content
      (!a && i ? "_fb" : "")
    },
    a || [],
    a && e._ === 1 ? 64 : -2
  );
  return l.scopeId && (l.slotScopeIds = [l.scopeId + "-s"]), s && s._c && (s._d = !0), l;
}
function Zo(e) {
  return e.some((t) => li(t) ? !(t.type === Zt || t.type === ue && !Zo(t.children)) : !0) ? e : null;
}
const Br = (e) => e ? pl(e) ? Ns(e) : Br(e.parent) : null, ei = (
  // Move PURE marker to new line to workaround compiler discarding it
  // due to type annotation
  /* @__PURE__ */ Fe(/* @__PURE__ */ Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Br(e.parent),
    $root: (e) => Br(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => Ko(e),
    $forceUpdate: (e) => e.f || (e.f = () => {
      ks(e.update);
    }),
    $nextTick: (e) => e.n || (e.n = qn.bind(e.proxy)),
    $watch: (e) => Jc.bind(e)
  })
), Cr = (e, t) => e !== Ne && !e.__isScriptSetup && Te(e, t), mu = {
  get({ _: e }, t) {
    if (t === "__v_skip")
      return !0;
    const { ctx: n, setupState: i, data: r, props: s, accessCache: a, type: o, appContext: l } = e;
    if (t[0] !== "$") {
      const d = a[t];
      if (d !== void 0)
        switch (d) {
          case 1:
            return i[t];
          case 2:
            return r[t];
          case 4:
            return n[t];
          case 3:
            return s[t];
        }
      else {
        if (Cr(i, t))
          return a[t] = 1, i[t];
        if (r !== Ne && Te(r, t))
          return a[t] = 2, r[t];
        if (Te(s, t))
          return a[t] = 3, s[t];
        if (n !== Ne && Te(n, t))
          return a[t] = 4, n[t];
        Hr && (a[t] = 0);
      }
    }
    const c = ei[t];
    let u, f;
    if (c)
      return t === "$attrs" && Ke(e.attrs, "get", ""), c(e);
    if (
      // css module (injected by vue-loader)
      (u = o.__cssModules) && (u = u[t])
    )
      return u;
    if (n !== Ne && Te(n, t))
      return a[t] = 4, n[t];
    if (
      // global properties
      f = l.config.globalProperties, Te(f, t)
    )
      return f[t];
  },
  set({ _: e }, t, n) {
    const { data: i, setupState: r, ctx: s } = e;
    return Cr(r, t) ? (r[t] = n, !0) : i !== Ne && Te(i, t) ? (i[t] = n, !0) : Te(e.props, t) || t[0] === "$" && t.slice(1) in e ? !1 : (s[t] = n, !0);
  },
  has({
    _: { data: e, setupState: t, accessCache: n, ctx: i, appContext: r, props: s, type: a }
  }, o) {
    let l;
    return !!(n[o] || e !== Ne && o[0] !== "$" && Te(e, o) || Cr(t, o) || Te(s, o) || Te(i, o) || Te(ei, o) || Te(r.config.globalProperties, o) || (l = a.__cssModules) && l[o]);
  },
  defineProperty(e, t, n) {
    return n.get != null ? e._.accessCache[t] = 0 : Te(n, "value") && this.set(e, t, n.value, null), Reflect.defineProperty(e, t, n);
  }
};
function la(e) {
  return se(e) ? e.reduce(
    (t, n) => (t[n] = null, t),
    {}
  ) : e;
}
let Hr = !0;
function vu(e) {
  const t = Ko(e), n = e.proxy, i = e.ctx;
  Hr = !1, t.beforeCreate && ca(t.beforeCreate, e, "bc");
  const {
    // state
    data: r,
    computed: s,
    methods: a,
    watch: o,
    provide: l,
    inject: c,
    // lifecycle
    created: u,
    beforeMount: f,
    mounted: d,
    beforeUpdate: h,
    updated: m,
    activated: g,
    deactivated: k,
    beforeDestroy: T,
    beforeUnmount: A,
    destroyed: U,
    unmounted: j,
    render: C,
    renderTracked: I,
    renderTriggered: b,
    errorCaptured: S,
    serverPrefetch: q,
    // public API
    expose: B,
    inheritAttrs: me,
    // assets
    components: we,
    directives: $,
    filters: L
  } = t;
  if (c && gu(c, i, null), a)
    for (const he in a) {
      const ge = a[he];
      de(ge) && (i[he] = ge.bind(n));
    }
  if (r) {
    const he = r.call(n, n);
    $e(he) && (e.data = /* @__PURE__ */ ut(he));
  }
  if (Hr = !0, s)
    for (const he in s) {
      const ge = s[he], M = de(ge) ? ge.bind(n, n) : de(ge.get) ? ge.get.bind(n, n) : Ct, X = !de(ge) && de(ge.set) ? ge.set.bind(n) : Ct, fe = K({
        get: M,
        set: X
      });
      Object.defineProperty(i, he, {
        enumerable: !0,
        configurable: !0,
        get: () => fe.value,
        set: (ye) => fe.value = ye
      });
    }
  if (o)
    for (const he in o)
      Wo(o[he], i, n, he);
  if (l) {
    const he = de(l) ? l.call(n) : l;
    Reflect.ownKeys(he).forEach((ge) => {
      Vr(ge, he[ge]);
    });
  }
  u && ca(u, e, "c");
  function J(he, ge) {
    se(ge) ? ge.forEach((M) => he(M.bind(n))) : ge && he(ge.bind(n));
  }
  if (J(ru, f), J(Ts, d), J(su, h), J(au, m), J(tu, g), J(nu, k), J(uu, S), J(cu, I), J(lu, b), J($s, A), J(Bo, j), J(ou, q), se(B))
    if (B.length) {
      const he = e.exposed || (e.exposed = {});
      B.forEach((ge) => {
        Object.defineProperty(he, ge, {
          get: () => n[ge],
          set: (M) => n[ge] = M,
          enumerable: !0
        });
      });
    } else e.exposed || (e.exposed = {});
  C && e.render === Ct && (e.render = C), me != null && (e.inheritAttrs = me), we && (e.components = we), $ && (e.directives = $), q && Do(e);
}
function gu(e, t, n = Ct) {
  se(e) && (e = Zr(e));
  for (const i in e) {
    const r = e[i];
    let s;
    $e(r) ? "default" in r ? s = en(
      r.from || i,
      r.default,
      !0
    ) : s = en(r.from || i) : s = en(r), /* @__PURE__ */ ze(s) ? Object.defineProperty(t, i, {
      enumerable: !0,
      configurable: !0,
      get: () => s.value,
      set: (a) => s.value = a
    }) : t[i] = s;
  }
}
function ca(e, t, n) {
  bt(
    se(e) ? e.map((i) => i.bind(t.proxy)) : e.bind(t.proxy),
    t,
    n
  );
}
function Wo(e, t, n, i) {
  let r = i.includes(".") ? zo(n, i) : () => n[i];
  if (Oe(e)) {
    const s = t[e];
    de(s) && at(r, s);
  } else if (de(e))
    at(r, e.bind(n));
  else if ($e(e))
    if (se(e))
      e.forEach((s) => Wo(s, t, n, i));
    else {
      const s = de(e.handler) ? e.handler.bind(n) : t[e.handler];
      de(s) && at(r, s, e);
    }
}
function Ko(e) {
  const t = e.type, { mixins: n, extends: i } = t, {
    mixins: r,
    optionsCache: s,
    config: { optionMergeStrategies: a }
  } = e.appContext, o = s.get(t);
  let l;
  return o ? l = o : !r.length && !n && !i ? l = t : (l = {}, r.length && r.forEach(
    (c) => Mi(l, c, a, !0)
  ), Mi(l, t, a)), $e(t) && s.set(t, l), l;
}
function Mi(e, t, n, i = !1) {
  const { mixins: r, extends: s } = t;
  s && Mi(e, s, n, !0), r && r.forEach(
    (a) => Mi(e, a, n, !0)
  );
  for (const a in t)
    if (!(i && a === "expose")) {
      const o = yu[a] || n && n[a];
      e[a] = o ? o(e[a], t[a]) : t[a];
    }
  return e;
}
const yu = {
  data: ua,
  props: da,
  emits: da,
  // objects
  methods: Wn,
  computed: Wn,
  // lifecycle
  beforeCreate: Qe,
  created: Qe,
  beforeMount: Qe,
  mounted: Qe,
  beforeUpdate: Qe,
  updated: Qe,
  beforeDestroy: Qe,
  beforeUnmount: Qe,
  destroyed: Qe,
  unmounted: Qe,
  activated: Qe,
  deactivated: Qe,
  errorCaptured: Qe,
  serverPrefetch: Qe,
  // assets
  components: Wn,
  directives: Wn,
  // watch
  watch: xu,
  // provide / inject
  provide: ua,
  inject: bu
};
function ua(e, t) {
  return t ? e ? function() {
    return Fe(
      de(e) ? e.call(this, this) : e,
      de(t) ? t.call(this, this) : t
    );
  } : t : e;
}
function bu(e, t) {
  return Wn(Zr(e), Zr(t));
}
function Zr(e) {
  if (se(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++)
      t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Qe(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function Wn(e, t) {
  return e ? Fe(/* @__PURE__ */ Object.create(null), e, t) : t;
}
function da(e, t) {
  return e ? se(e) && se(t) ? [.../* @__PURE__ */ new Set([...e, ...t])] : Fe(
    /* @__PURE__ */ Object.create(null),
    la(e),
    la(t ?? {})
  ) : t;
}
function xu(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Fe(/* @__PURE__ */ Object.create(null), e);
  for (const i in t)
    n[i] = Qe(e[i], t[i]);
  return n;
}
function Go() {
  return {
    app: null,
    config: {
      isNativeTag: co,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {}
    },
    mixins: [],
    components: {},
    directives: {},
    provides: /* @__PURE__ */ Object.create(null),
    optionsCache: /* @__PURE__ */ new WeakMap(),
    propsCache: /* @__PURE__ */ new WeakMap(),
    emitsCache: /* @__PURE__ */ new WeakMap()
  };
}
let wu = 0;
function _u(e, t) {
  return function(i, r = null) {
    de(i) || (i = Fe({}, i)), r != null && !$e(r) && (r = null);
    const s = Go(), a = /* @__PURE__ */ new WeakSet(), o = [];
    let l = !1;
    const c = s.app = {
      _uid: wu++,
      _component: i,
      _props: r,
      _container: null,
      _context: s,
      _instance: null,
      version: ed,
      get config() {
        return s.config;
      },
      set config(u) {
      },
      use(u, ...f) {
        return a.has(u) || (u && de(u.install) ? (a.add(u), u.install(c, ...f)) : de(u) && (a.add(u), u(c, ...f))), c;
      },
      mixin(u) {
        return s.mixins.includes(u) || s.mixins.push(u), c;
      },
      component(u, f) {
        return f ? (s.components[u] = f, c) : s.components[u];
      },
      directive(u, f) {
        return f ? (s.directives[u] = f, c) : s.directives[u];
      },
      mount(u, f, d) {
        if (!l) {
          const h = c._ceVNode || Ze(i, r);
          return h.appContext = s, d === !0 ? d = "svg" : d === !1 && (d = void 0), e(h, u, d), l = !0, c._container = u, u.__vue_app__ = c, Ns(h.component);
        }
      },
      onUnmount(u) {
        o.push(u);
      },
      unmount() {
        l && (bt(
          o,
          c._instance,
          16
        ), e(null, c._container), delete c._container.__vue_app__);
      },
      provide(u, f) {
        return s.provides[u] = f, c;
      },
      runWithContext(u) {
        const f = In;
        In = c;
        try {
          return u();
        } finally {
          In = f;
        }
      }
    };
    return c;
  };
}
let In = null;
const ku = (e, t) => t === "modelValue" || t === "model-value" ? e.modelModifiers : e[`${t}Modifiers`] || e[`${Ue(t)}Modifiers`] || e[`${it(t)}Modifiers`];
function Su(e, t, ...n) {
  if (e.isUnmounted) return;
  const i = e.vnode.props || Ne;
  let r = n;
  const s = t.startsWith("update:"), a = s && ku(i, t.slice(7));
  a && (a.trim && (r = n.map((u) => Oe(u) ? u.trim() : u)), a.number && (r = n.map(ac)));
  let o, l = i[o = wr(t)] || // also try camelCase event handler (#2249)
  i[o = wr(Ue(t))];
  !l && s && (l = i[o = wr(it(t))]), l && bt(
    l,
    e,
    6,
    r
  );
  const c = i[o + "Once"];
  if (c) {
    if (!e.emitted)
      e.emitted = {};
    else if (e.emitted[o])
      return;
    e.emitted[o] = !0, bt(
      c,
      e,
      6,
      r
    );
  }
}
const Tu = /* @__PURE__ */ new WeakMap();
function Yo(e, t, n = !1) {
  const i = n ? Tu : t.emitsCache, r = i.get(e);
  if (r !== void 0)
    return r;
  const s = e.emits;
  let a = {}, o = !1;
  if (!de(e)) {
    const l = (c) => {
      const u = Yo(c, t, !0);
      u && (o = !0, Fe(a, u));
    };
    !n && t.mixins.length && t.mixins.forEach(l), e.extends && l(e.extends), e.mixins && e.mixins.forEach(l);
  }
  return !s && !o ? ($e(e) && i.set(e, null), null) : (se(s) ? s.forEach((l) => a[l] = null) : Fe(a, s), $e(e) && i.set(e, a), a);
}
function mr(e, t) {
  return !e || !rr(t) ? !1 : (t = t.slice(2).replace(/Once$/, ""), Te(e, t[0].toLowerCase() + t.slice(1)) || Te(e, it(t)) || Te(e, t));
}
function fa(e) {
  const {
    type: t,
    vnode: n,
    proxy: i,
    withProxy: r,
    propsOptions: [s],
    slots: a,
    attrs: o,
    emit: l,
    render: c,
    renderCache: u,
    props: f,
    data: d,
    setupState: h,
    ctx: m,
    inheritAttrs: g
  } = e, k = Oi(e);
  let T, A;
  try {
    if (n.shapeFlag & 4) {
      const j = r || i, C = j;
      T = $t(
        c.call(
          C,
          j,
          u,
          f,
          h,
          d,
          m
        )
      ), A = o;
    } else {
      const j = t;
      T = $t(
        j.length > 1 ? j(
          f,
          { attrs: o, slots: a, emit: l }
        ) : j(
          f,
          null
        )
      ), A = t.props ? o : $u(o);
    }
  } catch (j) {
    ti.length = 0, pr(j, e, 1), T = Ze(Zt);
  }
  let U = T;
  if (A && g !== !1) {
    const j = Object.keys(A), { shapeFlag: C } = U;
    j.length && C & 7 && (s && j.some(sr) && (A = Au(
      A,
      s
    )), U = On(U, A, !1, !0));
  }
  return n.dirs && (U = On(U, null, !1, !0), U.dirs = U.dirs ? U.dirs.concat(n.dirs) : n.dirs), n.transition && Ss(U, n.transition), T = U, Oi(k), T;
}
const $u = (e) => {
  let t;
  for (const n in e)
    (n === "class" || n === "style" || rr(n)) && ((t || (t = {}))[n] = e[n]);
  return t;
}, Au = (e, t) => {
  const n = {};
  for (const i in e)
    (!sr(i) || !(i.slice(9) in t)) && (n[i] = e[i]);
  return n;
};
function Cu(e, t, n) {
  const { props: i, children: r, component: s } = e, { props: a, children: o, patchFlag: l } = t, c = s.emitsOptions;
  if (t.dirs || t.transition)
    return !0;
  if (n && l >= 0) {
    if (l & 1024)
      return !0;
    if (l & 16)
      return i ? pa(i, a, c) : !!a;
    if (l & 8) {
      const u = t.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        const d = u[f];
        if (Qo(a, i, d) && !mr(c, d))
          return !0;
      }
    }
  } else
    return (r || o) && (!o || !o.$stable) ? !0 : i === a ? !1 : i ? a ? pa(i, a, c) : !0 : !!a;
  return !1;
}
function pa(e, t, n) {
  const i = Object.keys(t);
  if (i.length !== Object.keys(e).length)
    return !0;
  for (let r = 0; r < i.length; r++) {
    const s = i[r];
    if (Qo(t, e, s) && !mr(n, s))
      return !0;
  }
  return !1;
}
function Qo(e, t, n) {
  const i = e[n], r = t[n];
  return n === "style" && $e(i) && $e(r) ? !vs(i, r) : i !== r;
}
function Iu({ vnode: e, parent: t, suspense: n }, i) {
  for (; t; ) {
    const r = t.subTree;
    if (r.suspense && r.suspense.activeBranch === e && (r.suspense.vnode.el = r.el = i, e = r), r === e)
      (e = t.vnode).el = i, t = t.parent;
    else
      break;
  }
  n && n.activeBranch === e && (n.vnode.el = i);
}
const Jo = {}, Xo = () => Object.create(Jo), el = (e) => Object.getPrototypeOf(e) === Jo;
function Eu(e, t, n, i = !1) {
  const r = {}, s = Xo();
  e.propsDefaults = /* @__PURE__ */ Object.create(null), tl(e, t, r, s);
  for (const a in e.propsOptions[0])
    a in r || (r[a] = void 0);
  n ? e.props = i ? r : /* @__PURE__ */ Mc(r) : e.type.props ? e.props = r : e.props = s, e.attrs = s;
}
function Nu(e, t, n, i) {
  const {
    props: r,
    attrs: s,
    vnode: { patchFlag: a }
  } = e, o = /* @__PURE__ */ _e(r), [l] = e.propsOptions;
  let c = !1;
  if (
    // always force full diff in dev
    // - #1942 if hmr is enabled with sfc component
    // - vite#872 non-sfc component used by sfc component
    (i || a > 0) && !(a & 16)
  ) {
    if (a & 8) {
      const u = e.vnode.dynamicProps;
      for (let f = 0; f < u.length; f++) {
        let d = u[f];
        if (mr(e.emitsOptions, d))
          continue;
        const h = t[d];
        if (l)
          if (Te(s, d))
            h !== s[d] && (s[d] = h, c = !0);
          else {
            const m = Ue(d);
            r[m] = Wr(
              l,
              o,
              m,
              h,
              e,
              !1
            );
          }
        else
          h !== s[d] && (s[d] = h, c = !0);
      }
    }
  } else {
    tl(e, t, r, s) && (c = !0);
    let u;
    for (const f in o)
      (!t || // for camelCase
      !Te(t, f) && // it's possible the original props was passed in as kebab-case
      // and converted to camelCase (#955)
      ((u = it(f)) === f || !Te(t, u))) && (l ? n && // for camelCase
      (n[f] !== void 0 || // for kebab-case
      n[u] !== void 0) && (r[f] = Wr(
        l,
        o,
        f,
        void 0,
        e,
        !0
      )) : delete r[f]);
    if (s !== o)
      for (const f in s)
        (!t || !Te(t, f)) && (delete s[f], c = !0);
  }
  c && qt(e.attrs, "set", "");
}
function tl(e, t, n, i) {
  const [r, s] = e.propsOptions;
  let a = !1, o;
  if (t)
    for (let l in t) {
      if (Yn(l))
        continue;
      const c = t[l];
      let u;
      r && Te(r, u = Ue(l)) ? !s || !s.includes(u) ? n[u] = c : (o || (o = {}))[u] = c : mr(e.emitsOptions, l) || (!(l in i) || c !== i[l]) && (i[l] = c, a = !0);
    }
  if (s) {
    const l = /* @__PURE__ */ _e(n), c = o || Ne;
    for (let u = 0; u < s.length; u++) {
      const f = s[u];
      n[f] = Wr(
        r,
        l,
        f,
        c[f],
        e,
        !Te(c, f)
      );
    }
  }
  return a;
}
function Wr(e, t, n, i, r, s) {
  const a = e[n];
  if (a != null) {
    const o = Te(a, "default");
    if (o && i === void 0) {
      const l = a.default;
      if (a.type !== Function && !a.skipFactory && de(l)) {
        const { propsDefaults: c } = r;
        if (n in c)
          i = c[n];
        else {
          const u = vi(r);
          i = c[n] = l.call(
            null,
            t
          ), u();
        }
      } else
        i = l;
      r.ce && r.ce._setProp(n, i);
    }
    a[
      0
      /* shouldCast */
    ] && (s && !o ? i = !1 : a[
      1
      /* shouldCastTrue */
    ] && (i === "" || i === it(n)) && (i = !0));
  }
  return i;
}
const Ou = /* @__PURE__ */ new WeakMap();
function nl(e, t, n = !1) {
  const i = n ? Ou : t.propsCache, r = i.get(e);
  if (r)
    return r;
  const s = e.props, a = {}, o = [];
  let l = !1;
  if (!de(e)) {
    const u = (f) => {
      l = !0;
      const [d, h] = nl(f, t, !0);
      Fe(a, d), h && o.push(...h);
    };
    !n && t.mixins.length && t.mixins.forEach(u), e.extends && u(e.extends), e.mixins && e.mixins.forEach(u);
  }
  if (!s && !l)
    return $e(e) && i.set(e, Tn), Tn;
  if (se(s))
    for (let u = 0; u < s.length; u++) {
      const f = Ue(s[u]);
      ha(f) && (a[f] = Ne);
    }
  else if (s)
    for (const u in s) {
      const f = Ue(u);
      if (ha(f)) {
        const d = s[u], h = a[f] = se(d) || de(d) ? { type: d } : Fe({}, d), m = h.type;
        let g = !1, k = !0;
        if (se(m))
          for (let T = 0; T < m.length; ++T) {
            const A = m[T], U = de(A) && A.name;
            if (U === "Boolean") {
              g = !0;
              break;
            } else U === "String" && (k = !1);
          }
        else
          g = de(m) && m.name === "Boolean";
        h[
          0
          /* shouldCast */
        ] = g, h[
          1
          /* shouldCastTrue */
        ] = k, (g || Te(h, "default")) && o.push(f);
      }
    }
  const c = [a, o];
  return $e(e) && i.set(e, c), c;
}
function ha(e) {
  return e[0] !== "$" && !Yn(e);
}
const As = (e) => e === "_" || e === "_ctx" || e === "$stable", Cs = (e) => se(e) ? e.map($t) : [$t(e)], Pu = (e, t, n) => {
  if (t._n)
    return t;
  const i = qo((...r) => Cs(t(...r)), n);
  return i._c = !1, i;
}, il = (e, t, n) => {
  const i = e._ctx;
  for (const r in e) {
    if (As(r)) continue;
    const s = e[r];
    if (de(s))
      t[r] = Pu(r, s, i);
    else if (s != null) {
      const a = Cs(s);
      t[r] = () => a;
    }
  }
}, rl = (e, t) => {
  const n = Cs(t);
  e.slots.default = () => n;
}, sl = (e, t, n) => {
  for (const i in t)
    (n || !As(i)) && (e[i] = t[i]);
}, Mu = (e, t, n) => {
  const i = e.slots = Xo();
  if (e.vnode.shapeFlag & 32) {
    const r = t._;
    r ? (sl(i, t, n), n && ho(i, "_", r, !0)) : il(t, i);
  } else t && rl(e, t);
}, Ru = (e, t, n) => {
  const { vnode: i, slots: r } = e;
  let s = !0, a = Ne;
  if (i.shapeFlag & 32) {
    const o = t._;
    o ? n && o === 1 ? s = !1 : sl(r, t, n) : (s = !t.$stable, il(t, r)), a = t;
  } else t && (rl(e, t), a = { default: 1 });
  if (s)
    for (const o in r)
      !As(o) && a[o] == null && delete r[o];
}, tt = zu;
function Fu(e) {
  return ju(e);
}
function ju(e, t) {
  const n = ur();
  n.__VUE__ = !0;
  const {
    insert: i,
    remove: r,
    patchProp: s,
    createElement: a,
    createText: o,
    createComment: l,
    setText: c,
    setElementText: u,
    parentNode: f,
    nextSibling: d,
    setScopeId: h = Ct,
    insertStaticContent: m
  } = e, g = (p, v, x, R = null, O = null, N = null, H = void 0, D = null, z = !!v.dynamicChildren) => {
    if (p === v)
      return;
    p && !Vn(p, v) && (R = Ye(p), ye(p, O, N, !0), p = null), v.patchFlag === -2 && (z = !1, v.dynamicChildren = null);
    const { type: P, ref: re, shapeFlag: G } = v;
    switch (P) {
      case vr:
        k(p, v, x, R);
        break;
      case Zt:
        T(p, v, x, R);
        break;
      case Er:
        p == null && A(v, x, R, H);
        break;
      case ue:
        we(
          p,
          v,
          x,
          R,
          O,
          N,
          H,
          D,
          z
        );
        break;
      default:
        G & 1 ? C(
          p,
          v,
          x,
          R,
          O,
          N,
          H,
          D,
          z
        ) : G & 6 ? $(
          p,
          v,
          x,
          R,
          O,
          N,
          H,
          D,
          z
        ) : (G & 64 || G & 128) && P.process(
          p,
          v,
          x,
          R,
          O,
          N,
          H,
          D,
          z,
          zn
        );
    }
    re != null && O ? Xn(re, p && p.ref, N, v || p, !v) : re == null && p && p.ref != null && Xn(p.ref, null, N, p, !0);
  }, k = (p, v, x, R) => {
    if (p == null)
      i(
        v.el = o(v.children),
        x,
        R
      );
    else {
      const O = v.el = p.el;
      v.children !== p.children && c(O, v.children);
    }
  }, T = (p, v, x, R) => {
    p == null ? i(
      v.el = l(v.children || ""),
      x,
      R
    ) : v.el = p.el;
  }, A = (p, v, x, R) => {
    [p.el, p.anchor] = m(
      p.children,
      v,
      x,
      R,
      p.el,
      p.anchor
    );
  }, U = ({ el: p, anchor: v }, x, R) => {
    let O;
    for (; p && p !== v; )
      O = d(p), i(p, x, R), p = O;
    i(v, x, R);
  }, j = ({ el: p, anchor: v }) => {
    let x;
    for (; p && p !== v; )
      x = d(p), r(p), p = x;
    r(v);
  }, C = (p, v, x, R, O, N, H, D, z) => {
    if (v.type === "svg" ? H = "svg" : v.type === "math" && (H = "mathml"), p == null)
      I(
        v,
        x,
        R,
        O,
        N,
        H,
        D,
        z
      );
    else {
      const P = p.el && p.el._isVueCE ? p.el : null;
      try {
        P && P._beginPatch(), q(
          p,
          v,
          O,
          N,
          H,
          D,
          z
        );
      } finally {
        P && P._endPatch();
      }
    }
  }, I = (p, v, x, R, O, N, H, D) => {
    let z, P;
    const { props: re, shapeFlag: G, transition: ne, dirs: le } = p;
    if (z = p.el = a(
      p.type,
      N,
      re && re.is,
      re
    ), G & 8 ? u(z, p.children) : G & 16 && S(
      p.children,
      z,
      null,
      R,
      O,
      Ir(p, N),
      H,
      D
    ), le && sn(p, null, R, "created"), b(z, p, p.scopeId, H, R), re) {
      for (const Ie in re)
        Ie !== "value" && !Yn(Ie) && s(z, Ie, null, re[Ie], N, R);
      "value" in re && s(z, "value", null, re.value, N), (P = re.onVnodeBeforeMount) && kt(P, R, p);
    }
    le && sn(p, null, R, "beforeMount");
    const be = qu(O, ne);
    be && ne.beforeEnter(z), i(z, v, x), ((P = re && re.onVnodeMounted) || be || le) && tt(() => {
      try {
        P && kt(P, R, p), be && ne.enter(z), le && sn(p, null, R, "mounted");
      } finally {
      }
    }, O);
  }, b = (p, v, x, R, O) => {
    if (x && h(p, x), R)
      for (let N = 0; N < R.length; N++)
        h(p, R[N]);
    if (O) {
      let N = O.subTree;
      if (v === N || cl(N.type) && (N.ssContent === v || N.ssFallback === v)) {
        const H = O.vnode;
        b(
          p,
          H,
          H.scopeId,
          H.slotScopeIds,
          O.parent
        );
      }
    }
  }, S = (p, v, x, R, O, N, H, D, z = 0) => {
    for (let P = z; P < p.length; P++) {
      const re = p[P] = D ? jt(p[P]) : $t(p[P]);
      g(
        null,
        re,
        v,
        x,
        R,
        O,
        N,
        H,
        D
      );
    }
  }, q = (p, v, x, R, O, N, H) => {
    const D = v.el = p.el;
    let { patchFlag: z, dynamicChildren: P, dirs: re } = v;
    z |= p.patchFlag & 16;
    const G = p.props || Ne, ne = v.props || Ne;
    let le;
    if (x && an(x, !1), (le = ne.onVnodeBeforeUpdate) && kt(le, x, v, p), re && sn(v, p, x, "beforeUpdate"), x && an(x, !0), (G.innerHTML && ne.innerHTML == null || G.textContent && ne.textContent == null) && u(D, ""), P ? B(
      p.dynamicChildren,
      P,
      D,
      x,
      R,
      Ir(v, O),
      N
    ) : H || ge(
      p,
      v,
      D,
      null,
      x,
      R,
      Ir(v, O),
      N,
      !1
    ), z > 0) {
      if (z & 16)
        me(D, G, ne, x, O);
      else if (z & 2 && G.class !== ne.class && s(D, "class", null, ne.class, O), z & 4 && s(D, "style", G.style, ne.style, O), z & 8) {
        const be = v.dynamicProps;
        for (let Ie = 0; Ie < be.length; Ie++) {
          const Ae = be[Ie], je = G[Ae], Ve = ne[Ae];
          (Ve !== je || Ae === "value") && s(D, Ae, je, Ve, O, x);
        }
      }
      z & 1 && p.children !== v.children && u(D, v.children);
    } else !H && P == null && me(D, G, ne, x, O);
    ((le = ne.onVnodeUpdated) || re) && tt(() => {
      le && kt(le, x, v, p), re && sn(v, p, x, "updated");
    }, R);
  }, B = (p, v, x, R, O, N, H) => {
    for (let D = 0; D < v.length; D++) {
      const z = p[D], P = v[D], re = (
        // oldVNode may be an errored async setup() component inside Suspense
        // which will not have a mounted element
        z.el && // - In the case of a Fragment, we need to provide the actual parent
        // of the Fragment itself so it can move its children.
        (z.type === ue || // - In the case of different nodes, there is going to be a replacement
        // which also requires the correct parent container
        !Vn(z, P) || // - In the case of a component, it could contain anything.
        z.shapeFlag & 198) ? f(z.el) : (
          // In other cases, the parent container is not actually used so we
          // just pass the block element here to avoid a DOM parentNode call.
          x
        )
      );
      g(
        z,
        P,
        re,
        null,
        R,
        O,
        N,
        H,
        !0
      );
    }
  }, me = (p, v, x, R, O) => {
    if (v !== x) {
      if (v !== Ne)
        for (const N in v)
          !Yn(N) && !(N in x) && s(
            p,
            N,
            v[N],
            null,
            O,
            R
          );
      for (const N in x) {
        if (Yn(N)) continue;
        const H = x[N], D = v[N];
        H !== D && N !== "value" && s(p, N, D, H, O, R);
      }
      "value" in x && s(p, "value", v.value, x.value, O);
    }
  }, we = (p, v, x, R, O, N, H, D, z) => {
    const P = v.el = p ? p.el : o(""), re = v.anchor = p ? p.anchor : o("");
    let { patchFlag: G, dynamicChildren: ne, slotScopeIds: le } = v;
    le && (D = D ? D.concat(le) : le), p == null ? (i(P, x, R), i(re, x, R), S(
      // #10007
      // such fragment like `<></>` will be compiled into
      // a fragment which doesn't have a children.
      // In this case fallback to an empty array
      v.children || [],
      x,
      re,
      O,
      N,
      H,
      D,
      z
    )) : G > 0 && G & 64 && ne && // #2715 the previous fragment could've been a BAILed one as a result
    // of renderSlot() with no valid children
    p.dynamicChildren && p.dynamicChildren.length === ne.length ? (B(
      p.dynamicChildren,
      ne,
      x,
      O,
      N,
      H,
      D
    ), // #2080 if the stable fragment has a key, it's a <template v-for> that may
    //  get moved around. Make sure all root level vnodes inherit el.
    // #2134 or if it's a component root, it may also get moved around
    // as the component is being moved.
    (v.key != null || O && v === O.subTree) && al(
      p,
      v,
      !0
      /* shallow */
    )) : ge(
      p,
      v,
      x,
      re,
      O,
      N,
      H,
      D,
      z
    );
  }, $ = (p, v, x, R, O, N, H, D, z) => {
    v.slotScopeIds = D, p == null ? v.shapeFlag & 512 ? O.ctx.activate(
      v,
      x,
      R,
      H,
      z
    ) : L(
      v,
      x,
      R,
      O,
      N,
      H,
      z
    ) : te(p, v, z);
  }, L = (p, v, x, R, O, N, H) => {
    const D = p.component = Wu(
      p,
      R,
      O
    );
    if (Uo(p) && (D.ctx.renderer = zn), Ku(D, !1, H), D.asyncDep) {
      if (O && O.registerDep(D, J, H), !p.el) {
        const z = D.subTree = Ze(Zt);
        T(null, z, v, x), p.placeholder = z.el;
      }
    } else
      J(
        D,
        p,
        v,
        x,
        O,
        N,
        H
      );
  }, te = (p, v, x) => {
    const R = v.component = p.component;
    if (Cu(p, v, x))
      if (R.asyncDep && !R.asyncResolved) {
        he(R, v, x);
        return;
      } else
        R.next = v, R.update();
    else
      v.el = p.el, R.vnode = v;
  }, J = (p, v, x, R, O, N, H) => {
    const D = () => {
      if (p.isMounted) {
        let { next: G, bu: ne, u: le, parent: be, vnode: Ie } = p;
        {
          const wt = ol(p);
          if (wt) {
            G && (G.el = Ie.el, he(p, G, H)), wt.asyncDep.then(() => {
              tt(() => {
                p.isUnmounted || P();
              }, O);
            });
            return;
          }
        }
        let Ae = G, je;
        an(p, !1), G ? (G.el = Ie.el, he(p, G, H)) : G = Ie, ne && _r(ne), (je = G.props && G.props.onVnodeBeforeUpdate) && kt(je, be, G, Ie), an(p, !0);
        const Ve = fa(p), xt = p.subTree;
        p.subTree = Ve, g(
          xt,
          Ve,
          // parent may have changed if it's in a teleport
          f(xt.el),
          // anchor may have changed if it's in a fragment
          Ye(xt),
          p,
          O,
          N
        ), G.el = Ve.el, Ae === null && Iu(p, Ve.el), le && tt(le, O), (je = G.props && G.props.onVnodeUpdated) && tt(
          () => kt(je, be, G, Ie),
          O
        );
      } else {
        let G;
        const { el: ne, props: le } = v, { bm: be, m: Ie, parent: Ae, root: je, type: Ve } = p, xt = Cn(v);
        an(p, !1), be && _r(be), !xt && (G = le && le.onVnodeBeforeMount) && kt(G, Ae, v), an(p, !0);
        {
          je.ce && je.ce._hasShadowRoot() && je.ce._injectChildStyle(
            Ve,
            p.parent ? p.parent.type : void 0
          );
          const wt = p.subTree = fa(p);
          g(
            null,
            wt,
            x,
            R,
            p,
            O,
            N
          ), v.el = wt.el;
        }
        if (Ie && tt(Ie, O), !xt && (G = le && le.onVnodeMounted)) {
          const wt = v;
          tt(
            () => kt(G, Ae, wt),
            O
          );
        }
        (v.shapeFlag & 256 || Ae && Cn(Ae.vnode) && Ae.vnode.shapeFlag & 256) && p.a && tt(p.a, O), p.isMounted = !0, v = x = R = null;
      }
    };
    p.scope.on();
    const z = p.effect = new yo(D);
    p.scope.off();
    const P = p.update = z.run.bind(z), re = p.job = z.runIfDirty.bind(z);
    re.i = p, re.id = p.uid, z.scheduler = () => ks(re), an(p, !0), P();
  }, he = (p, v, x) => {
    v.component = p;
    const R = p.vnode.props;
    p.vnode = v, p.next = null, Nu(p, v.props, R, x), Ru(p, v.children, x), Vt(), ra(p), Bt();
  }, ge = (p, v, x, R, O, N, H, D, z = !1) => {
    const P = p && p.children, re = p ? p.shapeFlag : 0, G = v.children, { patchFlag: ne, shapeFlag: le } = v;
    if (ne > 0) {
      if (ne & 128) {
        X(
          P,
          G,
          x,
          R,
          O,
          N,
          H,
          D,
          z
        );
        return;
      } else if (ne & 256) {
        M(
          P,
          G,
          x,
          R,
          O,
          N,
          H,
          D,
          z
        );
        return;
      }
    }
    le & 8 ? (re & 16 && Ot(P, O, N), G !== P && u(x, G)) : re & 16 ? le & 16 ? X(
      P,
      G,
      x,
      R,
      O,
      N,
      H,
      D,
      z
    ) : Ot(P, O, N, !0) : (re & 8 && u(x, ""), le & 16 && S(
      G,
      x,
      R,
      O,
      N,
      H,
      D,
      z
    ));
  }, M = (p, v, x, R, O, N, H, D, z) => {
    p = p || Tn, v = v || Tn;
    const P = p.length, re = v.length, G = Math.min(P, re);
    let ne;
    for (ne = 0; ne < G; ne++) {
      const le = v[ne] = z ? jt(v[ne]) : $t(v[ne]);
      g(
        p[ne],
        le,
        x,
        null,
        O,
        N,
        H,
        D,
        z
      );
    }
    P > re ? Ot(
      p,
      O,
      N,
      !0,
      !1,
      G
    ) : S(
      v,
      x,
      R,
      O,
      N,
      H,
      D,
      z,
      G
    );
  }, X = (p, v, x, R, O, N, H, D, z) => {
    let P = 0;
    const re = v.length;
    let G = p.length - 1, ne = re - 1;
    for (; P <= G && P <= ne; ) {
      const le = p[P], be = v[P] = z ? jt(v[P]) : $t(v[P]);
      if (Vn(le, be))
        g(
          le,
          be,
          x,
          null,
          O,
          N,
          H,
          D,
          z
        );
      else
        break;
      P++;
    }
    for (; P <= G && P <= ne; ) {
      const le = p[G], be = v[ne] = z ? jt(v[ne]) : $t(v[ne]);
      if (Vn(le, be))
        g(
          le,
          be,
          x,
          null,
          O,
          N,
          H,
          D,
          z
        );
      else
        break;
      G--, ne--;
    }
    if (P > G) {
      if (P <= ne) {
        const le = ne + 1, be = le < re ? v[le].el : R;
        for (; P <= ne; )
          g(
            null,
            v[P] = z ? jt(v[P]) : $t(v[P]),
            x,
            be,
            O,
            N,
            H,
            D,
            z
          ), P++;
      }
    } else if (P > ne)
      for (; P <= G; )
        ye(p[P], O, N, !0), P++;
    else {
      const le = P, be = P, Ie = /* @__PURE__ */ new Map();
      for (P = be; P <= ne; P++) {
        const nt = v[P] = z ? jt(v[P]) : $t(v[P]);
        nt.key != null && Ie.set(nt.key, P);
      }
      let Ae, je = 0;
      const Ve = ne - be + 1;
      let xt = !1, wt = 0;
      const Dn = new Array(Ve);
      for (P = 0; P < Ve; P++) Dn[P] = 0;
      for (P = le; P <= G; P++) {
        const nt = p[P];
        if (je >= Ve) {
          ye(nt, O, N, !0);
          continue;
        }
        let _t;
        if (nt.key != null)
          _t = Ie.get(nt.key);
        else
          for (Ae = be; Ae <= ne; Ae++)
            if (Dn[Ae - be] === 0 && Vn(nt, v[Ae])) {
              _t = Ae;
              break;
            }
        _t === void 0 ? ye(nt, O, N, !0) : (Dn[_t - be] = P + 1, _t >= wt ? wt = _t : xt = !0, g(
          nt,
          v[_t],
          x,
          null,
          O,
          N,
          H,
          D,
          z
        ), je++);
      }
      const Ys = xt ? Lu(Dn) : Tn;
      for (Ae = Ys.length - 1, P = Ve - 1; P >= 0; P--) {
        const nt = be + P, _t = v[nt], Qs = v[nt + 1], Js = nt + 1 < re ? (
          // #13559, #14173 fallback to el placeholder for unresolved async component
          Qs.el || ll(Qs)
        ) : R;
        Dn[P] === 0 ? g(
          null,
          _t,
          x,
          Js,
          O,
          N,
          H,
          D,
          z
        ) : xt && (Ae < 0 || P !== Ys[Ae] ? fe(_t, x, Js, 2) : Ae--);
      }
    }
  }, fe = (p, v, x, R, O = null) => {
    const { el: N, type: H, transition: D, children: z, shapeFlag: P } = p;
    if (P & 6) {
      fe(p.component.subTree, v, x, R);
      return;
    }
    if (P & 128) {
      p.suspense.move(v, x, R);
      return;
    }
    if (P & 64) {
      H.move(p, v, x, zn);
      return;
    }
    if (H === ue) {
      i(N, v, x);
      for (let G = 0; G < z.length; G++)
        fe(z[G], v, x, R);
      i(p.anchor, v, x);
      return;
    }
    if (H === Er) {
      U(p, v, x);
      return;
    }
    if (R !== 2 && P & 1 && D)
      if (R === 0)
        D.persisted && !N[Ar] ? i(N, v, x) : (D.beforeEnter(N), i(N, v, x), tt(() => D.enter(N), O));
      else {
        const { leave: G, delayLeave: ne, afterLeave: le } = D, be = () => {
          p.ctx.isUnmounted ? r(N) : i(N, v, x);
        }, Ie = () => {
          const Ae = N._isLeaving || !!N[Ar];
          N._isLeaving && N[Ar](
            !0
            /* cancelled */
          ), D.persisted && !Ae ? be() : G(N, () => {
            be(), le && le();
          });
        };
        ne ? ne(N, be, Ie) : Ie();
      }
    else
      i(N, v, x);
  }, ye = (p, v, x, R = !1, O = !1) => {
    const {
      type: N,
      props: H,
      ref: D,
      children: z,
      dynamicChildren: P,
      shapeFlag: re,
      patchFlag: G,
      dirs: ne,
      cacheIndex: le,
      memo: be
    } = p;
    if (G === -2 && (O = !1), D != null && (Vt(), Xn(D, null, x, p, !0), Bt()), le != null && (v.renderCache[le] = void 0), re & 256) {
      v.ctx.deactivate(p);
      return;
    }
    const Ie = re & 1 && ne, Ae = !Cn(p);
    let je;
    if (Ae && (je = H && H.onVnodeBeforeUnmount) && kt(je, v, p), re & 6)
      yn(p.component, x, R);
    else {
      if (re & 128) {
        p.suspense.unmount(x, R);
        return;
      }
      Ie && sn(p, null, v, "beforeUnmount"), re & 64 ? p.type.remove(
        p,
        v,
        x,
        zn,
        R
      ) : P && // #5154
      // when v-once is used inside a block, setBlockTracking(-1) marks the
      // parent block with hasOnce: true
      // so that it doesn't take the fast path during unmount - otherwise
      // components nested in v-once are never unmounted.
      !P.hasOnce && // #1153: fast path should not be taken for non-stable (v-for) fragments
      (N !== ue || G > 0 && G & 64) ? Ot(
        P,
        v,
        x,
        !1,
        !0
      ) : (N === ue && G & 384 || !O && re & 16) && Ot(z, v, x), R && We(p);
    }
    const Ve = be != null && le == null;
    (Ae && (je = H && H.onVnodeUnmounted) || Ie || Ve) && tt(() => {
      je && kt(je, v, p), Ie && sn(p, null, v, "unmounted"), Ve && (p.el = null);
    }, x);
  }, We = (p) => {
    const { type: v, el: x, anchor: R, transition: O } = p;
    if (v === ue) {
      pt(x, R);
      return;
    }
    if (v === Er) {
      j(p);
      return;
    }
    const N = () => {
      r(x), O && !O.persisted && O.afterLeave && O.afterLeave();
    };
    if (p.shapeFlag & 1 && O && !O.persisted) {
      const { leave: H, delayLeave: D } = O, z = () => H(x, N);
      D ? D(p.el, N, z) : z();
    } else
      N();
  }, pt = (p, v) => {
    let x;
    for (; p !== v; )
      x = d(p), r(p), p = x;
    r(v);
  }, yn = (p, v, x) => {
    const { bum: R, scope: O, job: N, subTree: H, um: D, m: z, a: P } = p;
    ma(z), ma(P), R && _r(R), O.stop(), N && (N.flags |= 8, ye(H, p, v, x)), D && tt(D, v), tt(() => {
      p.isUnmounted = !0;
    }, v);
  }, Ot = (p, v, x, R = !1, O = !1, N = 0) => {
    for (let H = N; H < p.length; H++)
      ye(p[H], v, x, R, O);
  }, Ye = (p) => {
    if (p.shapeFlag & 6)
      return Ye(p.component.subTree);
    if (p.shapeFlag & 128)
      return p.suspense.next();
    const v = d(p.anchor || p.el), x = v && v[Xc];
    return x ? d(x) : v;
  };
  let Ln = !1;
  const Gs = (p, v, x) => {
    let R;
    p == null ? v._vnode && (ye(v._vnode, null, null, !0), R = v._vnode.component) : g(
      v._vnode || null,
      p,
      v,
      null,
      null,
      null,
      x
    ), v._vnode = p, Ln || (Ln = !0, ra(R), Ro(), Ln = !1);
  }, zn = {
    p: g,
    um: ye,
    m: fe,
    r: We,
    mt: L,
    mc: S,
    pc: ge,
    pbc: B,
    n: Ye,
    o: e
  };
  return {
    render: Gs,
    hydrate: void 0,
    createApp: _u(Gs)
  };
}
function Ir({ type: e, props: t }, n) {
  return n === "svg" && e === "foreignObject" || n === "mathml" && e === "annotation-xml" && t && t.encoding && t.encoding.includes("html") ? void 0 : n;
}
function an({ effect: e, job: t }, n) {
  n ? (e.flags |= 32, t.flags |= 4) : (e.flags &= -33, t.flags &= -5);
}
function qu(e, t) {
  return (!e || e && !e.pendingBranch) && t && !t.persisted;
}
function al(e, t, n = !1) {
  const i = e.children, r = t.children;
  if (se(i) && se(r))
    for (let s = 0; s < i.length; s++) {
      const a = i[s];
      let o = r[s];
      o.shapeFlag & 1 && !o.dynamicChildren && ((o.patchFlag <= 0 || o.patchFlag === 32) && (o = r[s] = jt(r[s]), o.el = a.el), !n && o.patchFlag !== -2 && al(a, o)), o.type === vr && (o.patchFlag === -1 && (o = r[s] = jt(o)), o.el = a.el), o.type === Zt && !o.el && (o.el = a.el);
    }
}
function Lu(e) {
  const t = e.slice(), n = [0];
  let i, r, s, a, o;
  const l = e.length;
  for (i = 0; i < l; i++) {
    const c = e[i];
    if (c !== 0) {
      if (r = n[n.length - 1], e[r] < c) {
        t[i] = r, n.push(i);
        continue;
      }
      for (s = 0, a = n.length - 1; s < a; )
        o = s + a >> 1, e[n[o]] < c ? s = o + 1 : a = o;
      c < e[n[s]] && (s > 0 && (t[i] = n[s - 1]), n[s] = i);
    }
  }
  for (s = n.length, a = n[s - 1]; s-- > 0; )
    n[s] = a, a = t[a];
  return n;
}
function ol(e) {
  const t = e.subTree.component;
  if (t)
    return t.asyncDep && !t.asyncResolved ? t : ol(t);
}
function ma(e) {
  if (e)
    for (let t = 0; t < e.length; t++)
      e[t].flags |= 8;
}
function ll(e) {
  if (e.placeholder)
    return e.placeholder;
  const t = e.component;
  return t ? ll(t.subTree) : null;
}
const cl = (e) => e.__isSuspense;
function zu(e, t) {
  t && t.pendingBranch ? se(e) ? t.effects.push(...e) : t.effects.push(e) : Gc(e);
}
const ue = /* @__PURE__ */ Symbol.for("v-fgt"), vr = /* @__PURE__ */ Symbol.for("v-txt"), Zt = /* @__PURE__ */ Symbol.for("v-cmt"), Er = /* @__PURE__ */ Symbol.for("v-stc"), ti = [];
let rt = null;
function y(e = !1) {
  ti.push(rt = e ? null : []);
}
function Du() {
  ti.pop(), rt = ti[ti.length - 1] || null;
}
let oi = 1;
function Ri(e, t = !1) {
  oi += e, e < 0 && rt && t && (rt.hasOnce = !0);
}
function ul(e) {
  return e.dynamicChildren = oi > 0 ? rt || Tn : null, Du(), oi > 0 && rt && rt.push(e), e;
}
function _(e, t, n, i, r, s) {
  return ul(
    E(
      e,
      t,
      n,
      i,
      r,
      s,
      !0
    )
  );
}
function ke(e, t, n, i, r) {
  return ul(
    Ze(
      e,
      t,
      n,
      i,
      r,
      !0
    )
  );
}
function li(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function Vn(e, t) {
  return e.type === t.type && e.key === t.key;
}
const dl = ({ key: e }) => e ?? null, $i = ({
  ref: e,
  ref_key: t,
  ref_for: n
}) => (typeof e == "number" && (e = "" + e), e != null ? Oe(e) || /* @__PURE__ */ ze(e) || de(e) ? { i: Xe, r: e, k: t, f: !!n } : e : null);
function E(e, t = null, n = null, i = 0, r = null, s = e === ue ? 0 : 1, a = !1, o = !1) {
  const l = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && dl(t),
    ref: t && $i(t),
    scopeId: jo,
    slotScopeIds: null,
    children: n,
    component: null,
    suspense: null,
    ssContent: null,
    ssFallback: null,
    dirs: null,
    transition: null,
    el: null,
    anchor: null,
    target: null,
    targetStart: null,
    targetAnchor: null,
    staticCount: 0,
    shapeFlag: s,
    patchFlag: i,
    dynamicProps: r,
    dynamicChildren: null,
    appContext: null,
    ctx: Xe
  };
  return o ? (Es(l, n), s & 128 && e.normalize(l)) : n && (l.shapeFlag |= Oe(n) ? 8 : 16), oi > 0 && // avoid a block node from tracking itself
  !a && // has current parent block
  rt && // presence of a patch flag indicates this node needs patching on updates.
  // component nodes also should always be patched, because even if the
  // component doesn't need to update, it needs to persist the instance on to
  // the next vnode so that it can be properly unmounted later.
  (l.patchFlag > 0 || s & 6) && // the EVENTS flag is only for hydration and if it is the only flag, the
  // vnode should not be considered dynamic due to handler caching.
  l.patchFlag !== 32 && rt.push(l), l;
}
const Ze = Uu;
function Uu(e, t = null, n = null, i = 0, r = null, s = !1) {
  if ((!e || e === Ho) && (e = Zt), li(e)) {
    const o = On(
      e,
      t,
      !0
      /* mergeRef: true */
    );
    return n && Es(o, n), oi > 0 && !s && rt && (o.shapeFlag & 6 ? rt[rt.indexOf(e)] = o : rt.push(o)), o.patchFlag = -2, o;
  }
  if (Xu(e) && (e = e.__vccOpts), t) {
    t = Vu(t);
    let { class: o, style: l } = t;
    o && !Oe(o) && (t.class = De(o)), $e(l) && (/* @__PURE__ */ fr(l) && !se(l) && (l = Fe({}, l)), t.style = fn(l));
  }
  const a = Oe(e) ? 1 : cl(e) ? 128 : eu(e) ? 64 : $e(e) ? 4 : de(e) ? 2 : 0;
  return E(
    e,
    t,
    n,
    i,
    r,
    a,
    s,
    !0
  );
}
function Vu(e) {
  return e ? /* @__PURE__ */ fr(e) || el(e) ? Fe({}, e) : e : null;
}
function On(e, t, n = !1, i = !1) {
  const { props: r, ref: s, patchFlag: a, children: o, transition: l } = e, c = t ? Bu(r || {}, t) : r, u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e.type,
    props: c,
    key: c && dl(c),
    ref: t && t.ref ? (
      // #2078 in the case of <component :is="vnode" ref="extra"/>
      // if the vnode itself already has a ref, cloneVNode will need to merge
      // the refs so the single vnode can be set on multiple refs
      n && s ? se(s) ? s.concat($i(t)) : [s, $i(t)] : $i(t)
    ) : s,
    scopeId: e.scopeId,
    slotScopeIds: e.slotScopeIds,
    children: o,
    target: e.target,
    targetStart: e.targetStart,
    targetAnchor: e.targetAnchor,
    staticCount: e.staticCount,
    shapeFlag: e.shapeFlag,
    // if the vnode is cloned with extra props, we can no longer assume its
    // existing patch flag to be reliable and need to add the FULL_PROPS flag.
    // note: preserve flag for fragments since they use the flag for children
    // fast paths only.
    patchFlag: t && e.type !== ue ? a === -1 ? 16 : a | 16 : a,
    dynamicProps: e.dynamicProps,
    dynamicChildren: e.dynamicChildren,
    appContext: e.appContext,
    dirs: e.dirs,
    transition: l,
    // These should technically only be non-null on mounted VNodes. However,
    // they *should* be copied for kept-alive vnodes. So we just always copy
    // them since them being non-null during a mount doesn't affect the logic as
    // they will simply be overwritten.
    component: e.component,
    suspense: e.suspense,
    ssContent: e.ssContent && On(e.ssContent),
    ssFallback: e.ssFallback && On(e.ssFallback),
    placeholder: e.placeholder,
    el: e.el,
    anchor: e.anchor,
    ctx: e.ctx,
    ce: e.ce
  };
  return l && i && Ss(
    u,
    l.clone(u)
  ), u;
}
function Is(e = " ", t = 0) {
  return Ze(vr, null, e, t);
}
function ie(e = "", t = !1) {
  return t ? (y(), ke(Zt, null, e)) : Ze(Zt, null, e);
}
function $t(e) {
  return e == null || typeof e == "boolean" ? Ze(Zt) : se(e) ? Ze(
    ue,
    null,
    // #3666, avoid reference pollution when reusing vnode
    e.slice()
  ) : li(e) ? jt(e) : Ze(vr, null, String(e));
}
function jt(e) {
  return e.el === null && e.patchFlag !== -1 || e.memo ? e : On(e);
}
function Es(e, t) {
  let n = 0;
  const { shapeFlag: i } = e;
  if (t == null)
    t = null;
  else if (se(t))
    n = 16;
  else if (typeof t == "object")
    if (i & 65) {
      const r = t.default;
      r && (r._c && (r._d = !1), Es(e, r()), r._c && (r._d = !0));
      return;
    } else {
      n = 32;
      const r = t._;
      !r && !el(t) ? t._ctx = Xe : r === 3 && Xe && (Xe.slots._ === 1 ? t._ = 1 : (t._ = 2, e.patchFlag |= 1024));
    }
  else de(t) ? (t = { default: t, _ctx: Xe }, n = 32) : (t = String(t), i & 64 ? (n = 16, t = [Is(t)]) : n = 8);
  e.children = t, e.shapeFlag |= n;
}
function Bu(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const i = e[n];
    for (const r in i)
      if (r === "class")
        t.class !== i.class && (t.class = De([t.class, i.class]));
      else if (r === "style")
        t.style = fn([t.style, i.style]);
      else if (rr(r)) {
        const s = t[r], a = i[r];
        a && s !== a && !(se(s) && s.includes(a)) ? t[r] = s ? [].concat(s, a) : a : a == null && s == null && // mergeProps({ 'onUpdate:modelValue': undefined }) should not retain
        // the model listener.
        !sr(r) && (t[r] = a);
      } else r !== "" && (t[r] = i[r]);
  }
  return t;
}
function kt(e, t, n, i = null) {
  bt(e, t, 7, [
    n,
    i
  ]);
}
const Hu = Go();
let Zu = 0;
function Wu(e, t, n) {
  const i = e.type, r = (t ? t.appContext : e.appContext) || Hu, s = {
    uid: Zu++,
    vnode: e,
    type: i,
    parent: t,
    appContext: r,
    root: null,
    // to be immediately set
    next: null,
    subTree: null,
    // will be set synchronously right after creation
    effect: null,
    update: null,
    // will be set synchronously right after creation
    job: null,
    scope: new hc(
      !0
      /* detached */
    ),
    render: null,
    proxy: null,
    exposed: null,
    exposeProxy: null,
    withProxy: null,
    provides: t ? t.provides : Object.create(r.provides),
    ids: t ? t.ids : ["", 0, 0],
    accessCache: null,
    renderCache: [],
    // local resolved assets
    components: null,
    directives: null,
    // resolved props and emits options
    propsOptions: nl(i, r),
    emitsOptions: Yo(i, r),
    // emit
    emit: null,
    // to be set immediately
    emitted: null,
    // props default value
    propsDefaults: Ne,
    // inheritAttrs
    inheritAttrs: i.inheritAttrs,
    // state
    ctx: Ne,
    data: Ne,
    props: Ne,
    attrs: Ne,
    slots: Ne,
    refs: Ne,
    setupState: Ne,
    setupContext: null,
    // suspense related
    suspense: n,
    suspenseId: n ? n.pendingId : 0,
    asyncDep: null,
    asyncResolved: !1,
    // lifecycle hooks
    // not using enums here because it results in computed properties
    isMounted: !1,
    isUnmounted: !1,
    isDeactivated: !1,
    bc: null,
    c: null,
    bm: null,
    m: null,
    bu: null,
    u: null,
    um: null,
    bum: null,
    da: null,
    a: null,
    rtg: null,
    rtc: null,
    ec: null,
    sp: null
  };
  return s.ctx = { _: s }, s.root = t ? t.root : s, s.emit = Su.bind(null, s), e.ce && e.ce(s), s;
}
let Ge = null;
const fl = () => Ge || Xe;
let Fi, Kr;
{
  const e = ur(), t = (n, i) => {
    let r;
    return (r = e[n]) || (r = e[n] = []), r.push(i), (s) => {
      r.length > 1 ? r.forEach((a) => a(s)) : r[0](s);
    };
  };
  Fi = t(
    "__VUE_INSTANCE_SETTERS__",
    (n) => Ge = n
  ), Kr = t(
    "__VUE_SSR_SETTERS__",
    (n) => ci = n
  );
}
const vi = (e) => {
  const t = Ge;
  return Fi(e), e.scope.on(), () => {
    e.scope.off(), Fi(t);
  };
}, va = () => {
  Ge && Ge.scope.off(), Fi(null);
};
function pl(e) {
  return e.vnode.shapeFlag & 4;
}
let ci = !1;
function Ku(e, t = !1, n = !1) {
  t && Kr(t);
  const { props: i, children: r } = e.vnode, s = pl(e);
  Eu(e, i, s, t), Mu(e, r, n || t);
  const a = s ? Gu(e, t) : void 0;
  return t && Kr(!1), a;
}
function Gu(e, t) {
  const n = e.type;
  e.accessCache = /* @__PURE__ */ Object.create(null), e.proxy = new Proxy(e.ctx, mu);
  const { setup: i } = n;
  if (i) {
    Vt();
    const r = e.setupContext = i.length > 1 ? Qu(e) : null, s = vi(e), a = mi(
      i,
      e,
      0,
      [
        e.props,
        r
      ]
    ), o = fo(a);
    if (Bt(), s(), (o || e.sp) && !Cn(e) && Do(e), o) {
      if (a.then(va, va), t)
        return a.then((l) => {
          ga(e, l);
        }).catch((l) => {
          pr(l, e, 0);
        });
      e.asyncDep = a;
    } else
      ga(e, a);
  } else
    hl(e);
}
function ga(e, t, n) {
  de(t) ? e.type.__ssrInlineRender ? e.ssrRender = t : e.render = t : $e(t) && (e.setupState = Oo(t)), hl(e);
}
function hl(e, t, n) {
  const i = e.type;
  e.render || (e.render = i.render || Ct);
  {
    const r = vi(e);
    Vt();
    try {
      vu(e);
    } finally {
      Bt(), r();
    }
  }
}
const Yu = {
  get(e, t) {
    return Ke(e, "get", ""), e[t];
  }
};
function Qu(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Yu),
    slots: e.slots,
    emit: e.emit,
    expose: t
  };
}
function Ns(e) {
  return e.exposed ? e.exposeProxy || (e.exposeProxy = new Proxy(Oo(Rc(e.exposed)), {
    get(t, n) {
      if (n in t)
        return t[n];
      if (n in ei)
        return ei[n](e);
    },
    has(t, n) {
      return n in t || n in ei;
    }
  })) : e.proxy;
}
function Ju(e, t = !0) {
  return de(e) ? e.displayName || e.name : e.name || t && e.__name;
}
function Xu(e) {
  return de(e) && "__vccOpts" in e;
}
const K = (e, t) => /* @__PURE__ */ Bc(e, t, ci);
function ji(e, t, n) {
  try {
    Ri(-1);
    const i = arguments.length;
    return i === 2 ? $e(t) && !se(t) ? li(t) ? Ze(e, null, [t]) : Ze(e, t) : Ze(e, null, t) : (i > 3 ? n = Array.prototype.slice.call(arguments, 2) : i === 3 && li(n) && (n = [n]), Ze(e, t, n));
  } finally {
    Ri(1);
  }
}
const ed = "3.5.35";
/**
* @vue/runtime-dom v3.5.35
* (c) 2018-present Yuxi (Evan) You and Vue contributors
* @license MIT
**/
let Gr;
const ya = typeof window < "u" && window.trustedTypes;
if (ya)
  try {
    Gr = /* @__PURE__ */ ya.createPolicy("vue", {
      createHTML: (e) => e
    });
  } catch {
  }
const ml = Gr ? (e) => Gr.createHTML(e) : (e) => e, td = "http://www.w3.org/2000/svg", nd = "http://www.w3.org/1998/Math/MathML", Ft = typeof document < "u" ? document : null, ba = Ft && /* @__PURE__ */ Ft.createElement("template"), id = {
  insert: (e, t, n) => {
    t.insertBefore(e, n || null);
  },
  remove: (e) => {
    const t = e.parentNode;
    t && t.removeChild(e);
  },
  createElement: (e, t, n, i) => {
    const r = t === "svg" ? Ft.createElementNS(td, e) : t === "mathml" ? Ft.createElementNS(nd, e) : n ? Ft.createElement(e, { is: n }) : Ft.createElement(e);
    return e === "select" && i && i.multiple != null && r.setAttribute("multiple", i.multiple), r;
  },
  createText: (e) => Ft.createTextNode(e),
  createComment: (e) => Ft.createComment(e),
  setText: (e, t) => {
    e.nodeValue = t;
  },
  setElementText: (e, t) => {
    e.textContent = t;
  },
  parentNode: (e) => e.parentNode,
  nextSibling: (e) => e.nextSibling,
  querySelector: (e) => Ft.querySelector(e),
  setScopeId(e, t) {
    e.setAttribute(t, "");
  },
  // __UNSAFE__
  // Reason: innerHTML.
  // Static content here can only come from compiled templates.
  // As long as the user only uses trusted templates, this is safe.
  insertStaticContent(e, t, n, i, r, s) {
    const a = n ? n.previousSibling : t.lastChild;
    if (r && (r === s || r.nextSibling))
      for (; t.insertBefore(r.cloneNode(!0), n), !(r === s || !(r = r.nextSibling)); )
        ;
    else {
      ba.innerHTML = ml(
        i === "svg" ? `<svg>${e}</svg>` : i === "mathml" ? `<math>${e}</math>` : e
      );
      const o = ba.content;
      if (i === "svg" || i === "mathml") {
        const l = o.firstChild;
        for (; l.firstChild; )
          o.appendChild(l.firstChild);
        o.removeChild(l);
      }
      t.insertBefore(o, n);
    }
    return [
      // first
      a ? a.nextSibling : t.firstChild,
      // last
      n ? n.previousSibling : t.lastChild
    ];
  }
}, rd = /* @__PURE__ */ Symbol("_vtc");
function sd(e, t, n) {
  const i = e[rd];
  i && (t = (t ? [t, ...i] : [...i]).join(" ")), t == null ? e.removeAttribute("class") : n ? e.setAttribute("class", t) : e.className = t;
}
const xa = /* @__PURE__ */ Symbol("_vod"), ad = /* @__PURE__ */ Symbol("_vsh"), od = /* @__PURE__ */ Symbol(""), ld = /(?:^|;)\s*display\s*:/;
function cd(e, t, n) {
  const i = e.style, r = Oe(n);
  let s = !1;
  if (n && !r) {
    if (t)
      if (Oe(t))
        for (const a of t.split(";")) {
          const o = a.slice(0, a.indexOf(":")).trim();
          n[o] == null && Kn(i, o, "");
        }
      else
        for (const a in t)
          n[a] == null && Kn(i, a, "");
    for (const a in n) {
      a === "display" && (s = !0);
      const o = n[a];
      o != null ? dd(
        e,
        a,
        !Oe(t) && t ? t[a] : void 0,
        o
      ) || Kn(i, a, o) : Kn(i, a, "");
    }
  } else if (r) {
    if (t !== n) {
      const a = i[od];
      a && (n += ";" + a), i.cssText = n, s = ld.test(n);
    }
  } else t && e.removeAttribute("style");
  xa in e && (e[xa] = s ? i.display : "", e[ad] && (i.display = "none"));
}
const wa = /\s*!important$/;
function Kn(e, t, n) {
  if (se(n))
    n.forEach((i) => Kn(e, t, i));
  else if (n == null && (n = ""), t.startsWith("--"))
    e.setProperty(t, n);
  else {
    const i = ud(e, t);
    wa.test(n) ? e.setProperty(
      it(i),
      n.replace(wa, ""),
      "important"
    ) : e[i] = n;
  }
}
const _a = ["Webkit", "Moz", "ms"], Nr = {};
function ud(e, t) {
  const n = Nr[t];
  if (n)
    return n;
  let i = Ue(t);
  if (i !== "filter" && i in e)
    return Nr[t] = i;
  i = cr(i);
  for (let r = 0; r < _a.length; r++) {
    const s = _a[r] + i;
    if (s in e)
      return Nr[t] = s;
  }
  return t;
}
function dd(e, t, n, i) {
  return e.tagName === "TEXTAREA" && (t === "width" || t === "height") && Oe(i) && n === i;
}
const ka = "http://www.w3.org/1999/xlink";
function Sa(e, t, n, i, r, s = fc(t)) {
  i && t.startsWith("xlink:") ? n == null ? e.removeAttributeNS(ka, t.slice(6, t.length)) : e.setAttributeNS(ka, t, n) : n == null || s && !mo(n) ? e.removeAttribute(t) : e.setAttribute(
    t,
    s ? "" : ot(n) ? String(n) : n
  );
}
function Ta(e, t, n, i, r) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? ml(n) : n);
    return;
  }
  const s = e.tagName;
  if (t === "value" && s !== "PROGRESS" && // custom elements may use _value internally
  !s.includes("-")) {
    const o = s === "OPTION" ? e.getAttribute("value") || "" : e.value, l = n == null ? (
      // #11647: value should be set as empty string for null and undefined,
      // but <input type="checkbox"> should be set as 'on'.
      e.type === "checkbox" ? "on" : ""
    ) : String(n);
    (o !== l || !("_value" in e)) && (e.value = l), n == null && e.removeAttribute(t), e._value = n;
    return;
  }
  let a = !1;
  if (n === "" || n == null) {
    const o = typeof e[t];
    o === "boolean" ? n = mo(n) : n == null && o === "string" ? (n = "", a = !0) : o === "number" && (n = 0, a = !0);
  }
  try {
    e[t] = n;
  } catch {
  }
  a && e.removeAttribute(r || t);
}
function fd(e, t, n, i) {
  e.addEventListener(t, n, i);
}
function pd(e, t, n, i) {
  e.removeEventListener(t, n, i);
}
const $a = /* @__PURE__ */ Symbol("_vei");
function hd(e, t, n, i, r = null) {
  const s = e[$a] || (e[$a] = {}), a = s[t];
  if (i && a)
    a.value = i;
  else {
    const [o, l] = md(t);
    if (i) {
      const c = s[t] = yd(
        i,
        r
      );
      fd(e, o, c, l);
    } else a && (pd(e, o, a, l), s[t] = void 0);
  }
}
const Aa = /(?:Once|Passive|Capture)$/;
function md(e) {
  let t;
  if (Aa.test(e)) {
    t = {};
    let i;
    for (; i = e.match(Aa); )
      e = e.slice(0, e.length - i[0].length), t[i[0].toLowerCase()] = !0;
  }
  return [e[2] === ":" ? e.slice(3) : it(e.slice(2)), t];
}
let Or = 0;
const vd = /* @__PURE__ */ Promise.resolve(), gd = () => Or || (vd.then(() => Or = 0), Or = Date.now());
function yd(e, t) {
  const n = (i) => {
    if (!i._vts)
      i._vts = Date.now();
    else if (i._vts <= n.attached)
      return;
    const r = n.value;
    if (se(r)) {
      const s = i.stopImmediatePropagation;
      i.stopImmediatePropagation = () => {
        s.call(i), i._stopped = !0;
      };
      const a = r.slice(), o = [i];
      for (let l = 0; l < a.length && !i._stopped; l++) {
        const c = a[l];
        c && bt(
          c,
          t,
          5,
          o
        );
      }
    } else
      bt(
        r,
        t,
        5,
        [i]
      );
  };
  return n.value = e, n.attached = gd(), n;
}
const Ca = (e) => e.charCodeAt(0) === 111 && e.charCodeAt(1) === 110 && // lowercase letter
e.charCodeAt(2) > 96 && e.charCodeAt(2) < 123, bd = (e, t, n, i, r, s) => {
  const a = r === "svg";
  t === "class" ? sd(e, i, a) : t === "style" ? cd(e, n, i) : rr(t) ? sr(t) || hd(e, t, n, i, s) : (t[0] === "." ? (t = t.slice(1), !0) : t[0] === "^" ? (t = t.slice(1), !1) : xd(e, t, i, a)) ? (Ta(e, t, i), !e.tagName.includes("-") && (t === "value" || t === "checked" || t === "selected") && Sa(e, t, i, a, s, t !== "value")) : /* #11081 force set props for possible async custom element */ e._isVueCE && // #12408 check if it's declared prop or it's async custom element
  (wd(e, t) || // @ts-expect-error _def is private
  e._def.__asyncLoader && (/[A-Z]/.test(t) || !Oe(i))) ? Ta(e, Ue(t), i, s, t) : (t === "true-value" ? e._trueValue = i : t === "false-value" && (e._falseValue = i), Sa(e, t, i, a));
};
function xd(e, t, n, i) {
  if (i)
    return !!(t === "innerHTML" || t === "textContent" || t in e && Ca(t) && de(n));
  if (t === "spellcheck" || t === "draggable" || t === "translate" || t === "autocorrect" || t === "sandbox" && e.tagName === "IFRAME" || t === "form" || t === "list" && e.tagName === "INPUT" || t === "type" && e.tagName === "TEXTAREA")
    return !1;
  if (t === "width" || t === "height") {
    const r = e.tagName;
    if (r === "IMG" || r === "VIDEO" || r === "CANVAS" || r === "SOURCE")
      return !1;
  }
  return Ca(t) && Oe(n) ? !1 : t in e;
}
function wd(e, t) {
  const n = (
    // @ts-expect-error _def is private
    e._def.props
  );
  if (!n)
    return !1;
  const i = Ue(t);
  return Array.isArray(n) ? n.some((r) => Ue(r) === i) : Object.keys(n).some((r) => Ue(r) === i);
}
const Ia = {};
// @__NO_SIDE_EFFECTS__
function _d(e, t, n) {
  let i = /* @__PURE__ */ Pe(e, t);
  ar(i) && (i = Fe({}, i, t));
  class r extends Os {
    constructor(a) {
      super(i, a, n);
    }
  }
  return r.def = i, r;
}
const kd = typeof HTMLElement < "u" ? HTMLElement : class {
};
class Os extends kd {
  constructor(t, n = {}, i = Na) {
    super(), this._def = t, this._props = n, this._createApp = i, this._isVueCE = !0, this._instance = null, this._app = null, this._nonce = this._def.nonce, this._connected = !1, this._resolved = !1, this._patching = !1, this._dirty = !1, this._numberProps = null, this._styleChildren = /* @__PURE__ */ new WeakSet(), this._styleAnchors = /* @__PURE__ */ new WeakMap(), this._ob = null, this.shadowRoot && i !== Na ? this._root = this.shadowRoot : t.shadowRoot !== !1 ? (this.attachShadow(
      Fe({}, t.shadowRootOptions, {
        mode: "open"
      })
    ), this._root = this.shadowRoot) : this._root = this;
  }
  connectedCallback() {
    if (!this.isConnected) return;
    !this.shadowRoot && !this._resolved && this._parseSlots(), this._connected = !0;
    let t = this;
    for (; t = t && // #12479 should check assignedSlot first to get correct parent
    (t.assignedSlot || t.parentNode || t.host); )
      if (t instanceof Os) {
        this._parent = t;
        break;
      }
    this._instance || (this._resolved ? this._mount(this._def) : t && t._pendingResolve ? this._pendingResolve = t._pendingResolve.then(() => {
      this._pendingResolve = void 0, this._resolveDef();
    }) : this._resolveDef());
  }
  _setParent(t = this._parent) {
    t && (this._instance.parent = t._instance, this._inheritParentContext(t));
  }
  _inheritParentContext(t = this._parent) {
    t && this._app && Object.setPrototypeOf(
      this._app._context.provides,
      t._instance.provides
    );
  }
  disconnectedCallback() {
    this._connected = !1, qn(() => {
      this._connected || (this._ob && (this._ob.disconnect(), this._ob = null), this._app && this._app.unmount(), this._instance && (this._instance.ce = void 0), this._app = this._instance = null, this._teleportTargets && (this._teleportTargets.clear(), this._teleportTargets = void 0));
    });
  }
  _processMutations(t) {
    for (const n of t)
      this._setAttr(n.attributeName);
  }
  /**
   * resolve inner component definition (handle possible async component)
   */
  _resolveDef() {
    if (this._pendingResolve)
      return;
    for (let i = 0; i < this.attributes.length; i++)
      this._setAttr(this.attributes[i].name);
    this._ob = new MutationObserver(this._processMutations.bind(this)), this._ob.observe(this, { attributes: !0 });
    const t = (i, r = !1) => {
      this._resolved = !0, this._pendingResolve = void 0;
      const { props: s, styles: a } = i;
      let o;
      if (s && !se(s))
        for (const l in s) {
          const c = s[l];
          (c === Number || c && c.type === Number) && (l in this._props && (this._props[l] = ea(this._props[l])), (o || (o = /* @__PURE__ */ Object.create(null)))[Ue(l)] = !0);
        }
      this._numberProps = o, this._resolveProps(i), this.shadowRoot && this._applyStyles(a), this._mount(i);
    }, n = this._def.__asyncLoader;
    n ? this._pendingResolve = n().then((i) => {
      i.configureApp = this._def.configureApp, t(this._def = i, !0);
    }) : t(this._def);
  }
  _mount(t) {
    this._app = this._createApp(t), this._inheritParentContext(), t.configureApp && t.configureApp(this._app), this._app._ceVNode = this._createVNode(), this._app.mount(this._root);
    const n = this._instance && this._instance.exposed;
    if (n)
      for (const i in n)
        Te(this, i) || Object.defineProperty(this, i, {
          // unwrap ref to be consistent with public instance behavior
          get: () => w(n[i])
        });
  }
  _resolveProps(t) {
    const { props: n } = t, i = se(n) ? n : Object.keys(n || {});
    for (const r of Object.keys(this))
      r[0] !== "_" && i.includes(r) && this._setProp(r, this[r]);
    for (const r of i.map(Ue))
      Object.defineProperty(this, r, {
        get() {
          return this._getProp(r);
        },
        set(s) {
          this._setProp(r, s, !0, !this._patching);
        }
      });
  }
  _setAttr(t) {
    if (t.startsWith("data-v-")) return;
    const n = this.hasAttribute(t);
    let i = n ? this.getAttribute(t) : Ia;
    const r = Ue(t);
    n && this._numberProps && this._numberProps[r] && (i = ea(i)), this._setProp(r, i, !1, !0);
  }
  /**
   * @internal
   */
  _getProp(t) {
    return this._props[t];
  }
  /**
   * @internal
   */
  _setProp(t, n, i = !0, r = !1) {
    if (n !== this._props[t] && (this._dirty = !0, n === Ia ? delete this._props[t] : (this._props[t] = n, t === "key" && this._app && (this._app._ceVNode.key = n)), r && this._instance && this._update(), i)) {
      const s = this._ob;
      s && (this._processMutations(s.takeRecords()), s.disconnect()), n === !0 ? this.setAttribute(it(t), "") : typeof n == "string" || typeof n == "number" ? this.setAttribute(it(t), n + "") : n || this.removeAttribute(it(t)), s && s.observe(this, { attributes: !0 });
    }
  }
  _update() {
    const t = this._createVNode();
    this._app && (t.appContext = this._app._context), Id(t, this._root);
  }
  _createVNode() {
    const t = {};
    this.shadowRoot || (t.onVnodeMounted = t.onVnodeUpdated = this._renderSlots.bind(this));
    const n = Ze(this._def, Fe(t, this._props));
    return this._instance || (n.ce = (i) => {
      this._instance = i, i.ce = this, i.isCE = !0;
      const r = (s, a) => {
        this.dispatchEvent(
          new CustomEvent(
            s,
            ar(a[0]) ? Fe({ detail: a }, a[0]) : { detail: a }
          )
        );
      };
      i.emit = (s, ...a) => {
        r(s, a), it(s) !== s && r(it(s), a);
      }, this._setParent();
    }), n;
  }
  _applyStyles(t, n, i) {
    if (!t) return;
    if (n) {
      if (n === this._def || this._styleChildren.has(n))
        return;
      this._styleChildren.add(n);
    }
    const r = this._nonce, s = this.shadowRoot, a = i ? this._getStyleAnchor(i) || this._getStyleAnchor(this._def) : this._getRootStyleInsertionAnchor(s);
    let o = null;
    for (let l = t.length - 1; l >= 0; l--) {
      const c = document.createElement("style");
      r && c.setAttribute("nonce", r), c.textContent = t[l], s.insertBefore(c, o || a), o = c, l === 0 && (i || this._styleAnchors.set(this._def, c), n && this._styleAnchors.set(n, c));
    }
  }
  _getStyleAnchor(t) {
    if (!t)
      return null;
    const n = this._styleAnchors.get(t);
    return n && n.parentNode === this.shadowRoot ? n : (n && this._styleAnchors.delete(t), null);
  }
  _getRootStyleInsertionAnchor(t) {
    for (let n = 0; n < t.childNodes.length; n++) {
      const i = t.childNodes[n];
      if (!(i instanceof HTMLStyleElement))
        return i;
    }
    return null;
  }
  /**
   * Only called when shadowRoot is false
   */
  _parseSlots() {
    const t = this._slots = {};
    let n;
    for (; n = this.firstChild; ) {
      const i = n.nodeType === 1 && n.getAttribute("slot") || "default";
      (t[i] || (t[i] = [])).push(n), this.removeChild(n);
    }
  }
  /**
   * Only called when shadowRoot is false
   */
  _renderSlots() {
    const t = this._getSlots(), n = this._instance.type.__scopeId;
    for (let i = 0; i < t.length; i++) {
      const r = t[i], s = r.getAttribute("name") || "default", a = this._slots[s], o = r.parentNode;
      if (a)
        for (const l of a) {
          if (n && l.nodeType === 1) {
            const c = n + "-s", u = document.createTreeWalker(l, 1);
            l.setAttribute(c, "");
            let f;
            for (; f = u.nextNode(); )
              f.setAttribute(c, "");
          }
          o.insertBefore(l, r);
        }
      else
        for (; r.firstChild; ) o.insertBefore(r.firstChild, r);
      o.removeChild(r);
    }
  }
  /**
   * @internal
   */
  _getSlots() {
    const t = [this];
    this._teleportTargets && t.push(...this._teleportTargets);
    const n = /* @__PURE__ */ new Set();
    for (const i of t) {
      const r = i.querySelectorAll("slot");
      for (let s = 0; s < r.length; s++)
        n.add(r[s]);
    }
    return Array.from(n);
  }
  /**
   * @internal
   */
  _injectChildStyle(t, n) {
    this._applyStyles(t.styles, t, n);
  }
  /**
   * @internal
   */
  _beginPatch() {
    this._patching = !0, this._dirty = !1;
  }
  /**
   * @internal
   */
  _endPatch() {
    this._patching = !1, this._dirty && this._instance && this._update();
  }
  /**
   * @internal
   */
  _hasShadowRoot() {
    return this._def.shadowRoot !== !1;
  }
  /**
   * @internal
   */
  _removeChildStyle(t) {
  }
}
function Sd(e) {
  const t = fl(), n = t && t.ce;
  return n || null;
}
const Td = ["ctrl", "shift", "alt", "meta"], $d = {
  stop: (e) => e.stopPropagation(),
  prevent: (e) => e.preventDefault(),
  self: (e) => e.target !== e.currentTarget,
  ctrl: (e) => !e.ctrlKey,
  shift: (e) => !e.shiftKey,
  alt: (e) => !e.altKey,
  meta: (e) => !e.metaKey,
  left: (e) => "button" in e && e.button !== 0,
  middle: (e) => "button" in e && e.button !== 1,
  right: (e) => "button" in e && e.button !== 2,
  exact: (e, t) => Td.some((n) => e[`${n}Key`] && !t.includes(n))
}, Pn = (e, t) => {
  if (!e) return e;
  const n = e._withMods || (e._withMods = {}), i = t.join(".");
  return n[i] || (n[i] = (r, ...s) => {
    for (let a = 0; a < t.length; a++) {
      const o = $d[t[a]];
      if (o && o(r, t)) return;
    }
    return e(r, ...s);
  });
}, Ad = {
  esc: "escape",
  space: " ",
  up: "arrow-up",
  left: "arrow-left",
  right: "arrow-right",
  down: "arrow-down",
  delete: "backspace"
}, qi = (e, t) => {
  const n = e._withKeys || (e._withKeys = {}), i = t.join(".");
  return n[i] || (n[i] = (r) => {
    if (!("key" in r))
      return;
    const s = it(r.key);
    if (t.some(
      (a) => a === s || Ad[a] === s
    ))
      return e(r);
  });
}, Cd = /* @__PURE__ */ Fe({ patchProp: bd }, id);
let Ea;
function vl() {
  return Ea || (Ea = Fu(Cd));
}
const Id = (...e) => {
  vl().render(...e);
}, Na = (...e) => {
  const t = vl().createApp(...e), { mount: n } = t;
  return t.mount = (i) => {
    const r = Nd(i);
    if (!r) return;
    const s = t._component;
    !de(s) && !s.render && !s.template && (s.template = r.innerHTML), r.nodeType === 1 && (r.textContent = "");
    const a = n(r, !1, Ed(r));
    return r instanceof Element && (r.removeAttribute("v-cloak"), r.setAttribute("data-v-app", "")), a;
  }, t;
};
function Ed(e) {
  if (e instanceof SVGElement)
    return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Nd(e) {
  return Oe(e) ? document.querySelector(e) : e;
}
var xe;
(function(e) {
  e.assertEqual = (r) => {
  };
  function t(r) {
  }
  e.assertIs = t;
  function n(r) {
    throw new Error();
  }
  e.assertNever = n, e.arrayToEnum = (r) => {
    const s = {};
    for (const a of r)
      s[a] = a;
    return s;
  }, e.getValidEnumValues = (r) => {
    const s = e.objectKeys(r).filter((o) => typeof r[r[o]] != "number"), a = {};
    for (const o of s)
      a[o] = r[o];
    return e.objectValues(a);
  }, e.objectValues = (r) => e.objectKeys(r).map(function(s) {
    return r[s];
  }), e.objectKeys = typeof Object.keys == "function" ? (r) => Object.keys(r) : (r) => {
    const s = [];
    for (const a in r)
      Object.prototype.hasOwnProperty.call(r, a) && s.push(a);
    return s;
  }, e.find = (r, s) => {
    for (const a of r)
      if (s(a))
        return a;
  }, e.isInteger = typeof Number.isInteger == "function" ? (r) => Number.isInteger(r) : (r) => typeof r == "number" && Number.isFinite(r) && Math.floor(r) === r;
  function i(r, s = " | ") {
    return r.map((a) => typeof a == "string" ? `'${a}'` : a).join(s);
  }
  e.joinValues = i, e.jsonStringifyReplacer = (r, s) => typeof s == "bigint" ? s.toString() : s;
})(xe || (xe = {}));
var Oa;
(function(e) {
  e.mergeShapes = (t, n) => ({
    ...t,
    ...n
    // second overwrites first
  });
})(Oa || (Oa = {}));
const Q = xe.arrayToEnum([
  "string",
  "nan",
  "number",
  "integer",
  "float",
  "boolean",
  "date",
  "bigint",
  "symbol",
  "function",
  "undefined",
  "null",
  "array",
  "object",
  "unknown",
  "promise",
  "void",
  "never",
  "map",
  "set"
]), Jt = (e) => {
  switch (typeof e) {
    case "undefined":
      return Q.undefined;
    case "string":
      return Q.string;
    case "number":
      return Number.isNaN(e) ? Q.nan : Q.number;
    case "boolean":
      return Q.boolean;
    case "function":
      return Q.function;
    case "bigint":
      return Q.bigint;
    case "symbol":
      return Q.symbol;
    case "object":
      return Array.isArray(e) ? Q.array : e === null ? Q.null : e.then && typeof e.then == "function" && e.catch && typeof e.catch == "function" ? Q.promise : typeof Map < "u" && e instanceof Map ? Q.map : typeof Set < "u" && e instanceof Set ? Q.set : typeof Date < "u" && e instanceof Date ? Q.date : Q.object;
    default:
      return Q.unknown;
  }
}, F = xe.arrayToEnum([
  "invalid_type",
  "invalid_literal",
  "custom",
  "invalid_union",
  "invalid_union_discriminator",
  "invalid_enum_value",
  "unrecognized_keys",
  "invalid_arguments",
  "invalid_return_type",
  "invalid_date",
  "invalid_string",
  "too_small",
  "too_big",
  "invalid_intersection_types",
  "not_multiple_of",
  "not_finite"
]);
class Wt extends Error {
  get errors() {
    return this.issues;
  }
  constructor(t) {
    super(), this.issues = [], this.addIssue = (i) => {
      this.issues = [...this.issues, i];
    }, this.addIssues = (i = []) => {
      this.issues = [...this.issues, ...i];
    };
    const n = new.target.prototype;
    Object.setPrototypeOf ? Object.setPrototypeOf(this, n) : this.__proto__ = n, this.name = "ZodError", this.issues = t;
  }
  format(t) {
    const n = t || function(s) {
      return s.message;
    }, i = { _errors: [] }, r = (s) => {
      for (const a of s.issues)
        if (a.code === "invalid_union")
          a.unionErrors.map(r);
        else if (a.code === "invalid_return_type")
          r(a.returnTypeError);
        else if (a.code === "invalid_arguments")
          r(a.argumentsError);
        else if (a.path.length === 0)
          i._errors.push(n(a));
        else {
          let o = i, l = 0;
          for (; l < a.path.length; ) {
            const c = a.path[l];
            l === a.path.length - 1 ? (o[c] = o[c] || { _errors: [] }, o[c]._errors.push(n(a))) : o[c] = o[c] || { _errors: [] }, o = o[c], l++;
          }
        }
    };
    return r(this), i;
  }
  static assert(t) {
    if (!(t instanceof Wt))
      throw new Error(`Not a ZodError: ${t}`);
  }
  toString() {
    return this.message;
  }
  get message() {
    return JSON.stringify(this.issues, xe.jsonStringifyReplacer, 2);
  }
  get isEmpty() {
    return this.issues.length === 0;
  }
  flatten(t = (n) => n.message) {
    const n = {}, i = [];
    for (const r of this.issues)
      if (r.path.length > 0) {
        const s = r.path[0];
        n[s] = n[s] || [], n[s].push(t(r));
      } else
        i.push(t(r));
    return { formErrors: i, fieldErrors: n };
  }
  get formErrors() {
    return this.flatten();
  }
}
Wt.create = (e) => new Wt(e);
const Yr = (e, t) => {
  let n;
  switch (e.code) {
    case F.invalid_type:
      e.received === Q.undefined ? n = "Required" : n = `Expected ${e.expected}, received ${e.received}`;
      break;
    case F.invalid_literal:
      n = `Invalid literal value, expected ${JSON.stringify(e.expected, xe.jsonStringifyReplacer)}`;
      break;
    case F.unrecognized_keys:
      n = `Unrecognized key(s) in object: ${xe.joinValues(e.keys, ", ")}`;
      break;
    case F.invalid_union:
      n = "Invalid input";
      break;
    case F.invalid_union_discriminator:
      n = `Invalid discriminator value. Expected ${xe.joinValues(e.options)}`;
      break;
    case F.invalid_enum_value:
      n = `Invalid enum value. Expected ${xe.joinValues(e.options)}, received '${e.received}'`;
      break;
    case F.invalid_arguments:
      n = "Invalid function arguments";
      break;
    case F.invalid_return_type:
      n = "Invalid function return type";
      break;
    case F.invalid_date:
      n = "Invalid date";
      break;
    case F.invalid_string:
      typeof e.validation == "object" ? "includes" in e.validation ? (n = `Invalid input: must include "${e.validation.includes}"`, typeof e.validation.position == "number" && (n = `${n} at one or more positions greater than or equal to ${e.validation.position}`)) : "startsWith" in e.validation ? n = `Invalid input: must start with "${e.validation.startsWith}"` : "endsWith" in e.validation ? n = `Invalid input: must end with "${e.validation.endsWith}"` : xe.assertNever(e.validation) : e.validation !== "regex" ? n = `Invalid ${e.validation}` : n = "Invalid";
      break;
    case F.too_small:
      e.type === "array" ? n = `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "more than"} ${e.minimum} element(s)` : e.type === "string" ? n = `String must contain ${e.exact ? "exactly" : e.inclusive ? "at least" : "over"} ${e.minimum} character(s)` : e.type === "number" ? n = `Number must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${e.minimum}` : e.type === "bigint" ? n = `Number must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${e.minimum}` : e.type === "date" ? n = `Date must be ${e.exact ? "exactly equal to " : e.inclusive ? "greater than or equal to " : "greater than "}${new Date(Number(e.minimum))}` : n = "Invalid input";
      break;
    case F.too_big:
      e.type === "array" ? n = `Array must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "less than"} ${e.maximum} element(s)` : e.type === "string" ? n = `String must contain ${e.exact ? "exactly" : e.inclusive ? "at most" : "under"} ${e.maximum} character(s)` : e.type === "number" ? n = `Number must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : e.type === "bigint" ? n = `BigInt must be ${e.exact ? "exactly" : e.inclusive ? "less than or equal to" : "less than"} ${e.maximum}` : e.type === "date" ? n = `Date must be ${e.exact ? "exactly" : e.inclusive ? "smaller than or equal to" : "smaller than"} ${new Date(Number(e.maximum))}` : n = "Invalid input";
      break;
    case F.custom:
      n = "Invalid input";
      break;
    case F.invalid_intersection_types:
      n = "Intersection results could not be merged";
      break;
    case F.not_multiple_of:
      n = `Number must be a multiple of ${e.multipleOf}`;
      break;
    case F.not_finite:
      n = "Number must be finite";
      break;
    default:
      n = t.defaultError, xe.assertNever(e);
  }
  return { message: n };
};
let Od = Yr;
function Pd() {
  return Od;
}
const Md = (e) => {
  const { data: t, path: n, errorMaps: i, issueData: r } = e, s = [...n, ...r.path || []], a = {
    ...r,
    path: s
  };
  if (r.message !== void 0)
    return {
      ...r,
      path: s,
      message: r.message
    };
  let o = "";
  const l = i.filter((c) => !!c).slice().reverse();
  for (const c of l)
    o = c(a, { data: t, defaultError: o }).message;
  return {
    ...r,
    path: s,
    message: o
  };
};
function Z(e, t) {
  const n = Pd(), i = Md({
    issueData: t,
    data: e.data,
    path: e.path,
    errorMaps: [
      e.common.contextualErrorMap,
      // contextual error map is first priority
      e.schemaErrorMap,
      // then schema-bound map if available
      n,
      // then global override map
      n === Yr ? void 0 : Yr
      // then global default map
    ].filter((r) => !!r)
  });
  e.common.issues.push(i);
}
class et {
  constructor() {
    this.value = "valid";
  }
  dirty() {
    this.value === "valid" && (this.value = "dirty");
  }
  abort() {
    this.value !== "aborted" && (this.value = "aborted");
  }
  static mergeArray(t, n) {
    const i = [];
    for (const r of n) {
      if (r.status === "aborted")
        return ae;
      r.status === "dirty" && t.dirty(), i.push(r.value);
    }
    return { status: t.value, value: i };
  }
  static async mergeObjectAsync(t, n) {
    const i = [];
    for (const r of n) {
      const s = await r.key, a = await r.value;
      i.push({
        key: s,
        value: a
      });
    }
    return et.mergeObjectSync(t, i);
  }
  static mergeObjectSync(t, n) {
    const i = {};
    for (const r of n) {
      const { key: s, value: a } = r;
      if (s.status === "aborted" || a.status === "aborted")
        return ae;
      s.status === "dirty" && t.dirty(), a.status === "dirty" && t.dirty(), s.value !== "__proto__" && (typeof a.value < "u" || r.alwaysSet) && (i[s.value] = a.value);
    }
    return { status: t.value, value: i };
  }
}
const ae = Object.freeze({
  status: "aborted"
}), Gn = (e) => ({ status: "dirty", value: e }), dt = (e) => ({ status: "valid", value: e }), Pa = (e) => e.status === "aborted", Ma = (e) => e.status === "dirty", Mn = (e) => e.status === "valid", Li = (e) => typeof Promise < "u" && e instanceof Promise;
var ee;
(function(e) {
  e.errToObj = (t) => typeof t == "string" ? { message: t } : t || {}, e.toString = (t) => typeof t == "string" ? t : t == null ? void 0 : t.message;
})(ee || (ee = {}));
class Nt {
  constructor(t, n, i, r) {
    this._cachedPath = [], this.parent = t, this.data = n, this._path = i, this._key = r;
  }
  get path() {
    return this._cachedPath.length || (Array.isArray(this._key) ? this._cachedPath.push(...this._path, ...this._key) : this._cachedPath.push(...this._path, this._key)), this._cachedPath;
  }
}
const Ra = (e, t) => {
  if (Mn(t))
    return { success: !0, data: t.value };
  if (!e.common.issues.length)
    throw new Error("Validation failed but no issues detected.");
  return {
    success: !1,
    get error() {
      if (this._error)
        return this._error;
      const n = new Wt(e.common.issues);
      return this._error = n, this._error;
    }
  };
};
function pe(e) {
  if (!e)
    return {};
  const { errorMap: t, invalid_type_error: n, required_error: i, description: r } = e;
  if (t && (n || i))
    throw new Error(`Can't use "invalid_type_error" or "required_error" in conjunction with custom error map.`);
  return t ? { errorMap: t, description: r } : { errorMap: (a, o) => {
    const { message: l } = e;
    return a.code === "invalid_enum_value" ? { message: l ?? o.defaultError } : typeof o.data > "u" ? { message: l ?? i ?? o.defaultError } : a.code !== "invalid_type" ? { message: o.defaultError } : { message: l ?? n ?? o.defaultError };
  }, description: r };
}
class ve {
  get description() {
    return this._def.description;
  }
  _getType(t) {
    return Jt(t.data);
  }
  _getOrReturnCtx(t, n) {
    return n || {
      common: t.parent.common,
      data: t.data,
      parsedType: Jt(t.data),
      schemaErrorMap: this._def.errorMap,
      path: t.path,
      parent: t.parent
    };
  }
  _processInputParams(t) {
    return {
      status: new et(),
      ctx: {
        common: t.parent.common,
        data: t.data,
        parsedType: Jt(t.data),
        schemaErrorMap: this._def.errorMap,
        path: t.path,
        parent: t.parent
      }
    };
  }
  _parseSync(t) {
    const n = this._parse(t);
    if (Li(n))
      throw new Error("Synchronous parse encountered promise.");
    return n;
  }
  _parseAsync(t) {
    const n = this._parse(t);
    return Promise.resolve(n);
  }
  parse(t, n) {
    const i = this.safeParse(t, n);
    if (i.success)
      return i.data;
    throw i.error;
  }
  safeParse(t, n) {
    const i = {
      common: {
        issues: [],
        async: (n == null ? void 0 : n.async) ?? !1,
        contextualErrorMap: n == null ? void 0 : n.errorMap
      },
      path: (n == null ? void 0 : n.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: t,
      parsedType: Jt(t)
    }, r = this._parseSync({ data: t, path: i.path, parent: i });
    return Ra(i, r);
  }
  "~validate"(t) {
    var i, r;
    const n = {
      common: {
        issues: [],
        async: !!this["~standard"].async
      },
      path: [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: t,
      parsedType: Jt(t)
    };
    if (!this["~standard"].async)
      try {
        const s = this._parseSync({ data: t, path: [], parent: n });
        return Mn(s) ? {
          value: s.value
        } : {
          issues: n.common.issues
        };
      } catch (s) {
        (r = (i = s == null ? void 0 : s.message) == null ? void 0 : i.toLowerCase()) != null && r.includes("encountered") && (this["~standard"].async = !0), n.common = {
          issues: [],
          async: !0
        };
      }
    return this._parseAsync({ data: t, path: [], parent: n }).then((s) => Mn(s) ? {
      value: s.value
    } : {
      issues: n.common.issues
    });
  }
  async parseAsync(t, n) {
    const i = await this.safeParseAsync(t, n);
    if (i.success)
      return i.data;
    throw i.error;
  }
  async safeParseAsync(t, n) {
    const i = {
      common: {
        issues: [],
        contextualErrorMap: n == null ? void 0 : n.errorMap,
        async: !0
      },
      path: (n == null ? void 0 : n.path) || [],
      schemaErrorMap: this._def.errorMap,
      parent: null,
      data: t,
      parsedType: Jt(t)
    }, r = this._parse({ data: t, path: i.path, parent: i }), s = await (Li(r) ? r : Promise.resolve(r));
    return Ra(i, s);
  }
  refine(t, n) {
    const i = (r) => typeof n == "string" || typeof n > "u" ? { message: n } : typeof n == "function" ? n(r) : n;
    return this._refinement((r, s) => {
      const a = t(r), o = () => s.addIssue({
        code: F.custom,
        ...i(r)
      });
      return typeof Promise < "u" && a instanceof Promise ? a.then((l) => l ? !0 : (o(), !1)) : a ? !0 : (o(), !1);
    });
  }
  refinement(t, n) {
    return this._refinement((i, r) => t(i) ? !0 : (r.addIssue(typeof n == "function" ? n(i, r) : n), !1));
  }
  _refinement(t) {
    return new mn({
      schema: this,
      typeName: oe.ZodEffects,
      effect: { type: "refinement", refinement: t }
    });
  }
  superRefine(t) {
    return this._refinement(t);
  }
  constructor(t) {
    this.spa = this.safeParseAsync, this._def = t, this.parse = this.parse.bind(this), this.safeParse = this.safeParse.bind(this), this.parseAsync = this.parseAsync.bind(this), this.safeParseAsync = this.safeParseAsync.bind(this), this.spa = this.spa.bind(this), this.refine = this.refine.bind(this), this.refinement = this.refinement.bind(this), this.superRefine = this.superRefine.bind(this), this.optional = this.optional.bind(this), this.nullable = this.nullable.bind(this), this.nullish = this.nullish.bind(this), this.array = this.array.bind(this), this.promise = this.promise.bind(this), this.or = this.or.bind(this), this.and = this.and.bind(this), this.transform = this.transform.bind(this), this.brand = this.brand.bind(this), this.default = this.default.bind(this), this.catch = this.catch.bind(this), this.describe = this.describe.bind(this), this.pipe = this.pipe.bind(this), this.readonly = this.readonly.bind(this), this.isNullable = this.isNullable.bind(this), this.isOptional = this.isOptional.bind(this), this["~standard"] = {
      version: 1,
      vendor: "zod",
      validate: (n) => this["~validate"](n)
    };
  }
  optional() {
    return Dt.create(this, this._def);
  }
  nullable() {
    return vn.create(this, this._def);
  }
  nullish() {
    return this.nullable().optional();
  }
  array() {
    return It.create(this);
  }
  promise() {
    return Zi.create(this, this._def);
  }
  or(t) {
    return Di.create([this, t], this._def);
  }
  and(t) {
    return Ui.create(this, t, this._def);
  }
  transform(t) {
    return new mn({
      ...pe(this._def),
      schema: this,
      typeName: oe.ZodEffects,
      effect: { type: "transform", transform: t }
    });
  }
  default(t) {
    const n = typeof t == "function" ? t : () => t;
    return new Wi({
      ...pe(this._def),
      innerType: this,
      defaultValue: n,
      typeName: oe.ZodDefault
    });
  }
  brand() {
    return new xl({
      typeName: oe.ZodBranded,
      type: this,
      ...pe(this._def)
    });
  }
  catch(t) {
    const n = typeof t == "function" ? t : () => t;
    return new Ki({
      ...pe(this._def),
      innerType: this,
      catchValue: n,
      typeName: oe.ZodCatch
    });
  }
  describe(t) {
    const n = this.constructor;
    return new n({
      ...this._def,
      description: t
    });
  }
  pipe(t) {
    return Ms.create(this, t);
  }
  readonly() {
    return Gi.create(this);
  }
  isOptional() {
    return this.safeParse(void 0).success;
  }
  isNullable() {
    return this.safeParse(null).success;
  }
}
const Rd = /^c[^\s-]{8,}$/i, Fd = /^[0-9a-z]+$/, jd = /^[0-9A-HJKMNP-TV-Z]{26}$/i, qd = /^[0-9a-fA-F]{8}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{4}\b-[0-9a-fA-F]{12}$/i, Ld = /^[a-z0-9_-]{21}$/i, zd = /^[A-Za-z0-9-_]+\.[A-Za-z0-9-_]+\.[A-Za-z0-9-_]*$/, Dd = /^[-+]?P(?!$)(?:(?:[-+]?\d+Y)|(?:[-+]?\d+[.,]\d+Y$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:(?:[-+]?\d+W)|(?:[-+]?\d+[.,]\d+W$))?(?:(?:[-+]?\d+D)|(?:[-+]?\d+[.,]\d+D$))?(?:T(?=[\d+-])(?:(?:[-+]?\d+H)|(?:[-+]?\d+[.,]\d+H$))?(?:(?:[-+]?\d+M)|(?:[-+]?\d+[.,]\d+M$))?(?:[-+]?\d+(?:[.,]\d+)?S)?)??$/, Ud = /^(?!\.)(?!.*\.\.)([A-Z0-9_'+\-\.]*)[A-Z0-9_+-]@([A-Z0-9][A-Z0-9\-]*\.)+[A-Z]{2,}$/i, Vd = "^(\\p{Extended_Pictographic}|\\p{Emoji_Component})+$";
let Pr;
const Bd = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])$/, Hd = /^(?:(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\.){3}(?:25[0-5]|2[0-4][0-9]|1[0-9][0-9]|[1-9][0-9]|[0-9])\/(3[0-2]|[12]?[0-9])$/, Zd = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))$/, Wd = /^(([0-9a-fA-F]{1,4}:){7,7}[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,7}:|([0-9a-fA-F]{1,4}:){1,6}:[0-9a-fA-F]{1,4}|([0-9a-fA-F]{1,4}:){1,5}(:[0-9a-fA-F]{1,4}){1,2}|([0-9a-fA-F]{1,4}:){1,4}(:[0-9a-fA-F]{1,4}){1,3}|([0-9a-fA-F]{1,4}:){1,3}(:[0-9a-fA-F]{1,4}){1,4}|([0-9a-fA-F]{1,4}:){1,2}(:[0-9a-fA-F]{1,4}){1,5}|[0-9a-fA-F]{1,4}:((:[0-9a-fA-F]{1,4}){1,6})|:((:[0-9a-fA-F]{1,4}){1,7}|:)|fe80:(:[0-9a-fA-F]{0,4}){0,4}%[0-9a-zA-Z]{1,}|::(ffff(:0{1,4}){0,1}:){0,1}((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])|([0-9a-fA-F]{1,4}:){1,4}:((25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9])\.){3,3}(25[0-5]|(2[0-4]|1{0,1}[0-9]){0,1}[0-9]))\/(12[0-8]|1[01][0-9]|[1-9]?[0-9])$/, Kd = /^([0-9a-zA-Z+/]{4})*(([0-9a-zA-Z+/]{2}==)|([0-9a-zA-Z+/]{3}=))?$/, Gd = /^([0-9a-zA-Z-_]{4})*(([0-9a-zA-Z-_]{2}(==)?)|([0-9a-zA-Z-_]{3}(=)?))?$/, gl = "((\\d\\d[2468][048]|\\d\\d[13579][26]|\\d\\d0[48]|[02468][048]00|[13579][26]00)-02-29|\\d{4}-((0[13578]|1[02])-(0[1-9]|[12]\\d|3[01])|(0[469]|11)-(0[1-9]|[12]\\d|30)|(02)-(0[1-9]|1\\d|2[0-8])))", Yd = new RegExp(`^${gl}$`);
function yl(e) {
  let t = "[0-5]\\d";
  e.precision ? t = `${t}\\.\\d{${e.precision}}` : e.precision == null && (t = `${t}(\\.\\d+)?`);
  const n = e.precision ? "+" : "?";
  return `([01]\\d|2[0-3]):[0-5]\\d(:${t})${n}`;
}
function Qd(e) {
  return new RegExp(`^${yl(e)}$`);
}
function Jd(e) {
  let t = `${gl}T${yl(e)}`;
  const n = [];
  return n.push(e.local ? "Z?" : "Z"), e.offset && n.push("([+-]\\d{2}:?\\d{2})"), t = `${t}(${n.join("|")})`, new RegExp(`^${t}$`);
}
function Xd(e, t) {
  return !!((t === "v4" || !t) && Bd.test(e) || (t === "v6" || !t) && Zd.test(e));
}
function ef(e, t) {
  if (!zd.test(e))
    return !1;
  try {
    const [n] = e.split(".");
    if (!n)
      return !1;
    const i = n.replace(/-/g, "+").replace(/_/g, "/").padEnd(n.length + (4 - n.length % 4) % 4, "="), r = JSON.parse(atob(i));
    return !(typeof r != "object" || r === null || "typ" in r && (r == null ? void 0 : r.typ) !== "JWT" || !r.alg || t && r.alg !== t);
  } catch {
    return !1;
  }
}
function tf(e, t) {
  return !!((t === "v4" || !t) && Hd.test(e) || (t === "v6" || !t) && Wd.test(e));
}
class zt extends ve {
  _parse(t) {
    if (this._def.coerce && (t.data = String(t.data)), this._getType(t) !== Q.string) {
      const s = this._getOrReturnCtx(t);
      return Z(s, {
        code: F.invalid_type,
        expected: Q.string,
        received: s.parsedType
      }), ae;
    }
    const i = new et();
    let r;
    for (const s of this._def.checks)
      if (s.kind === "min")
        t.data.length < s.value && (r = this._getOrReturnCtx(t, r), Z(r, {
          code: F.too_small,
          minimum: s.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: s.message
        }), i.dirty());
      else if (s.kind === "max")
        t.data.length > s.value && (r = this._getOrReturnCtx(t, r), Z(r, {
          code: F.too_big,
          maximum: s.value,
          type: "string",
          inclusive: !0,
          exact: !1,
          message: s.message
        }), i.dirty());
      else if (s.kind === "length") {
        const a = t.data.length > s.value, o = t.data.length < s.value;
        (a || o) && (r = this._getOrReturnCtx(t, r), a ? Z(r, {
          code: F.too_big,
          maximum: s.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: s.message
        }) : o && Z(r, {
          code: F.too_small,
          minimum: s.value,
          type: "string",
          inclusive: !0,
          exact: !0,
          message: s.message
        }), i.dirty());
      } else if (s.kind === "email")
        Ud.test(t.data) || (r = this._getOrReturnCtx(t, r), Z(r, {
          validation: "email",
          code: F.invalid_string,
          message: s.message
        }), i.dirty());
      else if (s.kind === "emoji")
        Pr || (Pr = new RegExp(Vd, "u")), Pr.test(t.data) || (r = this._getOrReturnCtx(t, r), Z(r, {
          validation: "emoji",
          code: F.invalid_string,
          message: s.message
        }), i.dirty());
      else if (s.kind === "uuid")
        qd.test(t.data) || (r = this._getOrReturnCtx(t, r), Z(r, {
          validation: "uuid",
          code: F.invalid_string,
          message: s.message
        }), i.dirty());
      else if (s.kind === "nanoid")
        Ld.test(t.data) || (r = this._getOrReturnCtx(t, r), Z(r, {
          validation: "nanoid",
          code: F.invalid_string,
          message: s.message
        }), i.dirty());
      else if (s.kind === "cuid")
        Rd.test(t.data) || (r = this._getOrReturnCtx(t, r), Z(r, {
          validation: "cuid",
          code: F.invalid_string,
          message: s.message
        }), i.dirty());
      else if (s.kind === "cuid2")
        Fd.test(t.data) || (r = this._getOrReturnCtx(t, r), Z(r, {
          validation: "cuid2",
          code: F.invalid_string,
          message: s.message
        }), i.dirty());
      else if (s.kind === "ulid")
        jd.test(t.data) || (r = this._getOrReturnCtx(t, r), Z(r, {
          validation: "ulid",
          code: F.invalid_string,
          message: s.message
        }), i.dirty());
      else if (s.kind === "url")
        try {
          new URL(t.data);
        } catch {
          r = this._getOrReturnCtx(t, r), Z(r, {
            validation: "url",
            code: F.invalid_string,
            message: s.message
          }), i.dirty();
        }
      else s.kind === "regex" ? (s.regex.lastIndex = 0, s.regex.test(t.data) || (r = this._getOrReturnCtx(t, r), Z(r, {
        validation: "regex",
        code: F.invalid_string,
        message: s.message
      }), i.dirty())) : s.kind === "trim" ? t.data = t.data.trim() : s.kind === "includes" ? t.data.includes(s.value, s.position) || (r = this._getOrReturnCtx(t, r), Z(r, {
        code: F.invalid_string,
        validation: { includes: s.value, position: s.position },
        message: s.message
      }), i.dirty()) : s.kind === "toLowerCase" ? t.data = t.data.toLowerCase() : s.kind === "toUpperCase" ? t.data = t.data.toUpperCase() : s.kind === "startsWith" ? t.data.startsWith(s.value) || (r = this._getOrReturnCtx(t, r), Z(r, {
        code: F.invalid_string,
        validation: { startsWith: s.value },
        message: s.message
      }), i.dirty()) : s.kind === "endsWith" ? t.data.endsWith(s.value) || (r = this._getOrReturnCtx(t, r), Z(r, {
        code: F.invalid_string,
        validation: { endsWith: s.value },
        message: s.message
      }), i.dirty()) : s.kind === "datetime" ? Jd(s).test(t.data) || (r = this._getOrReturnCtx(t, r), Z(r, {
        code: F.invalid_string,
        validation: "datetime",
        message: s.message
      }), i.dirty()) : s.kind === "date" ? Yd.test(t.data) || (r = this._getOrReturnCtx(t, r), Z(r, {
        code: F.invalid_string,
        validation: "date",
        message: s.message
      }), i.dirty()) : s.kind === "time" ? Qd(s).test(t.data) || (r = this._getOrReturnCtx(t, r), Z(r, {
        code: F.invalid_string,
        validation: "time",
        message: s.message
      }), i.dirty()) : s.kind === "duration" ? Dd.test(t.data) || (r = this._getOrReturnCtx(t, r), Z(r, {
        validation: "duration",
        code: F.invalid_string,
        message: s.message
      }), i.dirty()) : s.kind === "ip" ? Xd(t.data, s.version) || (r = this._getOrReturnCtx(t, r), Z(r, {
        validation: "ip",
        code: F.invalid_string,
        message: s.message
      }), i.dirty()) : s.kind === "jwt" ? ef(t.data, s.alg) || (r = this._getOrReturnCtx(t, r), Z(r, {
        validation: "jwt",
        code: F.invalid_string,
        message: s.message
      }), i.dirty()) : s.kind === "cidr" ? tf(t.data, s.version) || (r = this._getOrReturnCtx(t, r), Z(r, {
        validation: "cidr",
        code: F.invalid_string,
        message: s.message
      }), i.dirty()) : s.kind === "base64" ? Kd.test(t.data) || (r = this._getOrReturnCtx(t, r), Z(r, {
        validation: "base64",
        code: F.invalid_string,
        message: s.message
      }), i.dirty()) : s.kind === "base64url" ? Gd.test(t.data) || (r = this._getOrReturnCtx(t, r), Z(r, {
        validation: "base64url",
        code: F.invalid_string,
        message: s.message
      }), i.dirty()) : xe.assertNever(s);
    return { status: i.value, value: t.data };
  }
  _regex(t, n, i) {
    return this.refinement((r) => t.test(r), {
      validation: n,
      code: F.invalid_string,
      ...ee.errToObj(i)
    });
  }
  _addCheck(t) {
    return new zt({
      ...this._def,
      checks: [...this._def.checks, t]
    });
  }
  email(t) {
    return this._addCheck({ kind: "email", ...ee.errToObj(t) });
  }
  url(t) {
    return this._addCheck({ kind: "url", ...ee.errToObj(t) });
  }
  emoji(t) {
    return this._addCheck({ kind: "emoji", ...ee.errToObj(t) });
  }
  uuid(t) {
    return this._addCheck({ kind: "uuid", ...ee.errToObj(t) });
  }
  nanoid(t) {
    return this._addCheck({ kind: "nanoid", ...ee.errToObj(t) });
  }
  cuid(t) {
    return this._addCheck({ kind: "cuid", ...ee.errToObj(t) });
  }
  cuid2(t) {
    return this._addCheck({ kind: "cuid2", ...ee.errToObj(t) });
  }
  ulid(t) {
    return this._addCheck({ kind: "ulid", ...ee.errToObj(t) });
  }
  base64(t) {
    return this._addCheck({ kind: "base64", ...ee.errToObj(t) });
  }
  base64url(t) {
    return this._addCheck({
      kind: "base64url",
      ...ee.errToObj(t)
    });
  }
  jwt(t) {
    return this._addCheck({ kind: "jwt", ...ee.errToObj(t) });
  }
  ip(t) {
    return this._addCheck({ kind: "ip", ...ee.errToObj(t) });
  }
  cidr(t) {
    return this._addCheck({ kind: "cidr", ...ee.errToObj(t) });
  }
  datetime(t) {
    return typeof t == "string" ? this._addCheck({
      kind: "datetime",
      precision: null,
      offset: !1,
      local: !1,
      message: t
    }) : this._addCheck({
      kind: "datetime",
      precision: typeof (t == null ? void 0 : t.precision) > "u" ? null : t == null ? void 0 : t.precision,
      offset: (t == null ? void 0 : t.offset) ?? !1,
      local: (t == null ? void 0 : t.local) ?? !1,
      ...ee.errToObj(t == null ? void 0 : t.message)
    });
  }
  date(t) {
    return this._addCheck({ kind: "date", message: t });
  }
  time(t) {
    return typeof t == "string" ? this._addCheck({
      kind: "time",
      precision: null,
      message: t
    }) : this._addCheck({
      kind: "time",
      precision: typeof (t == null ? void 0 : t.precision) > "u" ? null : t == null ? void 0 : t.precision,
      ...ee.errToObj(t == null ? void 0 : t.message)
    });
  }
  duration(t) {
    return this._addCheck({ kind: "duration", ...ee.errToObj(t) });
  }
  regex(t, n) {
    return this._addCheck({
      kind: "regex",
      regex: t,
      ...ee.errToObj(n)
    });
  }
  includes(t, n) {
    return this._addCheck({
      kind: "includes",
      value: t,
      position: n == null ? void 0 : n.position,
      ...ee.errToObj(n == null ? void 0 : n.message)
    });
  }
  startsWith(t, n) {
    return this._addCheck({
      kind: "startsWith",
      value: t,
      ...ee.errToObj(n)
    });
  }
  endsWith(t, n) {
    return this._addCheck({
      kind: "endsWith",
      value: t,
      ...ee.errToObj(n)
    });
  }
  min(t, n) {
    return this._addCheck({
      kind: "min",
      value: t,
      ...ee.errToObj(n)
    });
  }
  max(t, n) {
    return this._addCheck({
      kind: "max",
      value: t,
      ...ee.errToObj(n)
    });
  }
  length(t, n) {
    return this._addCheck({
      kind: "length",
      value: t,
      ...ee.errToObj(n)
    });
  }
  /**
   * Equivalent to `.min(1)`
   */
  nonempty(t) {
    return this.min(1, ee.errToObj(t));
  }
  trim() {
    return new zt({
      ...this._def,
      checks: [...this._def.checks, { kind: "trim" }]
    });
  }
  toLowerCase() {
    return new zt({
      ...this._def,
      checks: [...this._def.checks, { kind: "toLowerCase" }]
    });
  }
  toUpperCase() {
    return new zt({
      ...this._def,
      checks: [...this._def.checks, { kind: "toUpperCase" }]
    });
  }
  get isDatetime() {
    return !!this._def.checks.find((t) => t.kind === "datetime");
  }
  get isDate() {
    return !!this._def.checks.find((t) => t.kind === "date");
  }
  get isTime() {
    return !!this._def.checks.find((t) => t.kind === "time");
  }
  get isDuration() {
    return !!this._def.checks.find((t) => t.kind === "duration");
  }
  get isEmail() {
    return !!this._def.checks.find((t) => t.kind === "email");
  }
  get isURL() {
    return !!this._def.checks.find((t) => t.kind === "url");
  }
  get isEmoji() {
    return !!this._def.checks.find((t) => t.kind === "emoji");
  }
  get isUUID() {
    return !!this._def.checks.find((t) => t.kind === "uuid");
  }
  get isNANOID() {
    return !!this._def.checks.find((t) => t.kind === "nanoid");
  }
  get isCUID() {
    return !!this._def.checks.find((t) => t.kind === "cuid");
  }
  get isCUID2() {
    return !!this._def.checks.find((t) => t.kind === "cuid2");
  }
  get isULID() {
    return !!this._def.checks.find((t) => t.kind === "ulid");
  }
  get isIP() {
    return !!this._def.checks.find((t) => t.kind === "ip");
  }
  get isCIDR() {
    return !!this._def.checks.find((t) => t.kind === "cidr");
  }
  get isBase64() {
    return !!this._def.checks.find((t) => t.kind === "base64");
  }
  get isBase64url() {
    return !!this._def.checks.find((t) => t.kind === "base64url");
  }
  get minLength() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "min" && (t === null || n.value > t) && (t = n.value);
    return t;
  }
  get maxLength() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "max" && (t === null || n.value < t) && (t = n.value);
    return t;
  }
}
zt.create = (e) => new zt({
  checks: [],
  typeName: oe.ZodString,
  coerce: (e == null ? void 0 : e.coerce) ?? !1,
  ...pe(e)
});
function nf(e, t) {
  const n = (e.toString().split(".")[1] || "").length, i = (t.toString().split(".")[1] || "").length, r = n > i ? n : i, s = Number.parseInt(e.toFixed(r).replace(".", "")), a = Number.parseInt(t.toFixed(r).replace(".", ""));
  return s % a / 10 ** r;
}
class Rn extends ve {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte, this.step = this.multipleOf;
  }
  _parse(t) {
    if (this._def.coerce && (t.data = Number(t.data)), this._getType(t) !== Q.number) {
      const s = this._getOrReturnCtx(t);
      return Z(s, {
        code: F.invalid_type,
        expected: Q.number,
        received: s.parsedType
      }), ae;
    }
    let i;
    const r = new et();
    for (const s of this._def.checks)
      s.kind === "int" ? xe.isInteger(t.data) || (i = this._getOrReturnCtx(t, i), Z(i, {
        code: F.invalid_type,
        expected: "integer",
        received: "float",
        message: s.message
      }), r.dirty()) : s.kind === "min" ? (s.inclusive ? t.data < s.value : t.data <= s.value) && (i = this._getOrReturnCtx(t, i), Z(i, {
        code: F.too_small,
        minimum: s.value,
        type: "number",
        inclusive: s.inclusive,
        exact: !1,
        message: s.message
      }), r.dirty()) : s.kind === "max" ? (s.inclusive ? t.data > s.value : t.data >= s.value) && (i = this._getOrReturnCtx(t, i), Z(i, {
        code: F.too_big,
        maximum: s.value,
        type: "number",
        inclusive: s.inclusive,
        exact: !1,
        message: s.message
      }), r.dirty()) : s.kind === "multipleOf" ? nf(t.data, s.value) !== 0 && (i = this._getOrReturnCtx(t, i), Z(i, {
        code: F.not_multiple_of,
        multipleOf: s.value,
        message: s.message
      }), r.dirty()) : s.kind === "finite" ? Number.isFinite(t.data) || (i = this._getOrReturnCtx(t, i), Z(i, {
        code: F.not_finite,
        message: s.message
      }), r.dirty()) : xe.assertNever(s);
    return { status: r.value, value: t.data };
  }
  gte(t, n) {
    return this.setLimit("min", t, !0, ee.toString(n));
  }
  gt(t, n) {
    return this.setLimit("min", t, !1, ee.toString(n));
  }
  lte(t, n) {
    return this.setLimit("max", t, !0, ee.toString(n));
  }
  lt(t, n) {
    return this.setLimit("max", t, !1, ee.toString(n));
  }
  setLimit(t, n, i, r) {
    return new Rn({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: t,
          value: n,
          inclusive: i,
          message: ee.toString(r)
        }
      ]
    });
  }
  _addCheck(t) {
    return new Rn({
      ...this._def,
      checks: [...this._def.checks, t]
    });
  }
  int(t) {
    return this._addCheck({
      kind: "int",
      message: ee.toString(t)
    });
  }
  positive(t) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !1,
      message: ee.toString(t)
    });
  }
  negative(t) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !1,
      message: ee.toString(t)
    });
  }
  nonpositive(t) {
    return this._addCheck({
      kind: "max",
      value: 0,
      inclusive: !0,
      message: ee.toString(t)
    });
  }
  nonnegative(t) {
    return this._addCheck({
      kind: "min",
      value: 0,
      inclusive: !0,
      message: ee.toString(t)
    });
  }
  multipleOf(t, n) {
    return this._addCheck({
      kind: "multipleOf",
      value: t,
      message: ee.toString(n)
    });
  }
  finite(t) {
    return this._addCheck({
      kind: "finite",
      message: ee.toString(t)
    });
  }
  safe(t) {
    return this._addCheck({
      kind: "min",
      inclusive: !0,
      value: Number.MIN_SAFE_INTEGER,
      message: ee.toString(t)
    })._addCheck({
      kind: "max",
      inclusive: !0,
      value: Number.MAX_SAFE_INTEGER,
      message: ee.toString(t)
    });
  }
  get minValue() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "min" && (t === null || n.value > t) && (t = n.value);
    return t;
  }
  get maxValue() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "max" && (t === null || n.value < t) && (t = n.value);
    return t;
  }
  get isInt() {
    return !!this._def.checks.find((t) => t.kind === "int" || t.kind === "multipleOf" && xe.isInteger(t.value));
  }
  get isFinite() {
    let t = null, n = null;
    for (const i of this._def.checks) {
      if (i.kind === "finite" || i.kind === "int" || i.kind === "multipleOf")
        return !0;
      i.kind === "min" ? (n === null || i.value > n) && (n = i.value) : i.kind === "max" && (t === null || i.value < t) && (t = i.value);
    }
    return Number.isFinite(n) && Number.isFinite(t);
  }
}
Rn.create = (e) => new Rn({
  checks: [],
  typeName: oe.ZodNumber,
  coerce: (e == null ? void 0 : e.coerce) || !1,
  ...pe(e)
});
class ui extends ve {
  constructor() {
    super(...arguments), this.min = this.gte, this.max = this.lte;
  }
  _parse(t) {
    if (this._def.coerce)
      try {
        t.data = BigInt(t.data);
      } catch {
        return this._getInvalidInput(t);
      }
    if (this._getType(t) !== Q.bigint)
      return this._getInvalidInput(t);
    let i;
    const r = new et();
    for (const s of this._def.checks)
      s.kind === "min" ? (s.inclusive ? t.data < s.value : t.data <= s.value) && (i = this._getOrReturnCtx(t, i), Z(i, {
        code: F.too_small,
        type: "bigint",
        minimum: s.value,
        inclusive: s.inclusive,
        message: s.message
      }), r.dirty()) : s.kind === "max" ? (s.inclusive ? t.data > s.value : t.data >= s.value) && (i = this._getOrReturnCtx(t, i), Z(i, {
        code: F.too_big,
        type: "bigint",
        maximum: s.value,
        inclusive: s.inclusive,
        message: s.message
      }), r.dirty()) : s.kind === "multipleOf" ? t.data % s.value !== BigInt(0) && (i = this._getOrReturnCtx(t, i), Z(i, {
        code: F.not_multiple_of,
        multipleOf: s.value,
        message: s.message
      }), r.dirty()) : xe.assertNever(s);
    return { status: r.value, value: t.data };
  }
  _getInvalidInput(t) {
    const n = this._getOrReturnCtx(t);
    return Z(n, {
      code: F.invalid_type,
      expected: Q.bigint,
      received: n.parsedType
    }), ae;
  }
  gte(t, n) {
    return this.setLimit("min", t, !0, ee.toString(n));
  }
  gt(t, n) {
    return this.setLimit("min", t, !1, ee.toString(n));
  }
  lte(t, n) {
    return this.setLimit("max", t, !0, ee.toString(n));
  }
  lt(t, n) {
    return this.setLimit("max", t, !1, ee.toString(n));
  }
  setLimit(t, n, i, r) {
    return new ui({
      ...this._def,
      checks: [
        ...this._def.checks,
        {
          kind: t,
          value: n,
          inclusive: i,
          message: ee.toString(r)
        }
      ]
    });
  }
  _addCheck(t) {
    return new ui({
      ...this._def,
      checks: [...this._def.checks, t]
    });
  }
  positive(t) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !1,
      message: ee.toString(t)
    });
  }
  negative(t) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !1,
      message: ee.toString(t)
    });
  }
  nonpositive(t) {
    return this._addCheck({
      kind: "max",
      value: BigInt(0),
      inclusive: !0,
      message: ee.toString(t)
    });
  }
  nonnegative(t) {
    return this._addCheck({
      kind: "min",
      value: BigInt(0),
      inclusive: !0,
      message: ee.toString(t)
    });
  }
  multipleOf(t, n) {
    return this._addCheck({
      kind: "multipleOf",
      value: t,
      message: ee.toString(n)
    });
  }
  get minValue() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "min" && (t === null || n.value > t) && (t = n.value);
    return t;
  }
  get maxValue() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "max" && (t === null || n.value < t) && (t = n.value);
    return t;
  }
}
ui.create = (e) => new ui({
  checks: [],
  typeName: oe.ZodBigInt,
  coerce: (e == null ? void 0 : e.coerce) ?? !1,
  ...pe(e)
});
class Qr extends ve {
  _parse(t) {
    if (this._def.coerce && (t.data = !!t.data), this._getType(t) !== Q.boolean) {
      const i = this._getOrReturnCtx(t);
      return Z(i, {
        code: F.invalid_type,
        expected: Q.boolean,
        received: i.parsedType
      }), ae;
    }
    return dt(t.data);
  }
}
Qr.create = (e) => new Qr({
  typeName: oe.ZodBoolean,
  coerce: (e == null ? void 0 : e.coerce) || !1,
  ...pe(e)
});
class zi extends ve {
  _parse(t) {
    if (this._def.coerce && (t.data = new Date(t.data)), this._getType(t) !== Q.date) {
      const s = this._getOrReturnCtx(t);
      return Z(s, {
        code: F.invalid_type,
        expected: Q.date,
        received: s.parsedType
      }), ae;
    }
    if (Number.isNaN(t.data.getTime())) {
      const s = this._getOrReturnCtx(t);
      return Z(s, {
        code: F.invalid_date
      }), ae;
    }
    const i = new et();
    let r;
    for (const s of this._def.checks)
      s.kind === "min" ? t.data.getTime() < s.value && (r = this._getOrReturnCtx(t, r), Z(r, {
        code: F.too_small,
        message: s.message,
        inclusive: !0,
        exact: !1,
        minimum: s.value,
        type: "date"
      }), i.dirty()) : s.kind === "max" ? t.data.getTime() > s.value && (r = this._getOrReturnCtx(t, r), Z(r, {
        code: F.too_big,
        message: s.message,
        inclusive: !0,
        exact: !1,
        maximum: s.value,
        type: "date"
      }), i.dirty()) : xe.assertNever(s);
    return {
      status: i.value,
      value: new Date(t.data.getTime())
    };
  }
  _addCheck(t) {
    return new zi({
      ...this._def,
      checks: [...this._def.checks, t]
    });
  }
  min(t, n) {
    return this._addCheck({
      kind: "min",
      value: t.getTime(),
      message: ee.toString(n)
    });
  }
  max(t, n) {
    return this._addCheck({
      kind: "max",
      value: t.getTime(),
      message: ee.toString(n)
    });
  }
  get minDate() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "min" && (t === null || n.value > t) && (t = n.value);
    return t != null ? new Date(t) : null;
  }
  get maxDate() {
    let t = null;
    for (const n of this._def.checks)
      n.kind === "max" && (t === null || n.value < t) && (t = n.value);
    return t != null ? new Date(t) : null;
  }
}
zi.create = (e) => new zi({
  checks: [],
  coerce: (e == null ? void 0 : e.coerce) || !1,
  typeName: oe.ZodDate,
  ...pe(e)
});
class Fa extends ve {
  _parse(t) {
    if (this._getType(t) !== Q.symbol) {
      const i = this._getOrReturnCtx(t);
      return Z(i, {
        code: F.invalid_type,
        expected: Q.symbol,
        received: i.parsedType
      }), ae;
    }
    return dt(t.data);
  }
}
Fa.create = (e) => new Fa({
  typeName: oe.ZodSymbol,
  ...pe(e)
});
class Jr extends ve {
  _parse(t) {
    if (this._getType(t) !== Q.undefined) {
      const i = this._getOrReturnCtx(t);
      return Z(i, {
        code: F.invalid_type,
        expected: Q.undefined,
        received: i.parsedType
      }), ae;
    }
    return dt(t.data);
  }
}
Jr.create = (e) => new Jr({
  typeName: oe.ZodUndefined,
  ...pe(e)
});
class Xr extends ve {
  _parse(t) {
    if (this._getType(t) !== Q.null) {
      const i = this._getOrReturnCtx(t);
      return Z(i, {
        code: F.invalid_type,
        expected: Q.null,
        received: i.parsedType
      }), ae;
    }
    return dt(t.data);
  }
}
Xr.create = (e) => new Xr({
  typeName: oe.ZodNull,
  ...pe(e)
});
class ja extends ve {
  constructor() {
    super(...arguments), this._any = !0;
  }
  _parse(t) {
    return dt(t.data);
  }
}
ja.create = (e) => new ja({
  typeName: oe.ZodAny,
  ...pe(e)
});
class es extends ve {
  constructor() {
    super(...arguments), this._unknown = !0;
  }
  _parse(t) {
    return dt(t.data);
  }
}
es.create = (e) => new es({
  typeName: oe.ZodUnknown,
  ...pe(e)
});
class tn extends ve {
  _parse(t) {
    const n = this._getOrReturnCtx(t);
    return Z(n, {
      code: F.invalid_type,
      expected: Q.never,
      received: n.parsedType
    }), ae;
  }
}
tn.create = (e) => new tn({
  typeName: oe.ZodNever,
  ...pe(e)
});
class qa extends ve {
  _parse(t) {
    if (this._getType(t) !== Q.undefined) {
      const i = this._getOrReturnCtx(t);
      return Z(i, {
        code: F.invalid_type,
        expected: Q.void,
        received: i.parsedType
      }), ae;
    }
    return dt(t.data);
  }
}
qa.create = (e) => new qa({
  typeName: oe.ZodVoid,
  ...pe(e)
});
class It extends ve {
  _parse(t) {
    const { ctx: n, status: i } = this._processInputParams(t), r = this._def;
    if (n.parsedType !== Q.array)
      return Z(n, {
        code: F.invalid_type,
        expected: Q.array,
        received: n.parsedType
      }), ae;
    if (r.exactLength !== null) {
      const a = n.data.length > r.exactLength.value, o = n.data.length < r.exactLength.value;
      (a || o) && (Z(n, {
        code: a ? F.too_big : F.too_small,
        minimum: o ? r.exactLength.value : void 0,
        maximum: a ? r.exactLength.value : void 0,
        type: "array",
        inclusive: !0,
        exact: !0,
        message: r.exactLength.message
      }), i.dirty());
    }
    if (r.minLength !== null && n.data.length < r.minLength.value && (Z(n, {
      code: F.too_small,
      minimum: r.minLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: r.minLength.message
    }), i.dirty()), r.maxLength !== null && n.data.length > r.maxLength.value && (Z(n, {
      code: F.too_big,
      maximum: r.maxLength.value,
      type: "array",
      inclusive: !0,
      exact: !1,
      message: r.maxLength.message
    }), i.dirty()), n.common.async)
      return Promise.all([...n.data].map((a, o) => r.type._parseAsync(new Nt(n, a, n.path, o)))).then((a) => et.mergeArray(i, a));
    const s = [...n.data].map((a, o) => r.type._parseSync(new Nt(n, a, n.path, o)));
    return et.mergeArray(i, s);
  }
  get element() {
    return this._def.type;
  }
  min(t, n) {
    return new It({
      ...this._def,
      minLength: { value: t, message: ee.toString(n) }
    });
  }
  max(t, n) {
    return new It({
      ...this._def,
      maxLength: { value: t, message: ee.toString(n) }
    });
  }
  length(t, n) {
    return new It({
      ...this._def,
      exactLength: { value: t, message: ee.toString(n) }
    });
  }
  nonempty(t) {
    return this.min(1, t);
  }
}
It.create = (e, t) => new It({
  type: e,
  minLength: null,
  maxLength: null,
  exactLength: null,
  typeName: oe.ZodArray,
  ...pe(t)
});
function kn(e) {
  if (e instanceof qe) {
    const t = {};
    for (const n in e.shape) {
      const i = e.shape[n];
      t[n] = Dt.create(kn(i));
    }
    return new qe({
      ...e._def,
      shape: () => t
    });
  } else return e instanceof It ? new It({
    ...e._def,
    type: kn(e.element)
  }) : e instanceof Dt ? Dt.create(kn(e.unwrap())) : e instanceof vn ? vn.create(kn(e.unwrap())) : e instanceof pn ? pn.create(e.items.map((t) => kn(t))) : e;
}
class qe extends ve {
  constructor() {
    super(...arguments), this._cached = null, this.nonstrict = this.passthrough, this.augment = this.extend;
  }
  _getCached() {
    if (this._cached !== null)
      return this._cached;
    const t = this._def.shape(), n = xe.objectKeys(t);
    return this._cached = { shape: t, keys: n }, this._cached;
  }
  _parse(t) {
    if (this._getType(t) !== Q.object) {
      const c = this._getOrReturnCtx(t);
      return Z(c, {
        code: F.invalid_type,
        expected: Q.object,
        received: c.parsedType
      }), ae;
    }
    const { status: i, ctx: r } = this._processInputParams(t), { shape: s, keys: a } = this._getCached(), o = [];
    if (!(this._def.catchall instanceof tn && this._def.unknownKeys === "strip"))
      for (const c in r.data)
        a.includes(c) || o.push(c);
    const l = [];
    for (const c of a) {
      const u = s[c], f = r.data[c];
      l.push({
        key: { status: "valid", value: c },
        value: u._parse(new Nt(r, f, r.path, c)),
        alwaysSet: c in r.data
      });
    }
    if (this._def.catchall instanceof tn) {
      const c = this._def.unknownKeys;
      if (c === "passthrough")
        for (const u of o)
          l.push({
            key: { status: "valid", value: u },
            value: { status: "valid", value: r.data[u] }
          });
      else if (c === "strict")
        o.length > 0 && (Z(r, {
          code: F.unrecognized_keys,
          keys: o
        }), i.dirty());
      else if (c !== "strip") throw new Error("Internal ZodObject error: invalid unknownKeys value.");
    } else {
      const c = this._def.catchall;
      for (const u of o) {
        const f = r.data[u];
        l.push({
          key: { status: "valid", value: u },
          value: c._parse(
            new Nt(r, f, r.path, u)
            //, ctx.child(key), value, getParsedType(value)
          ),
          alwaysSet: u in r.data
        });
      }
    }
    return r.common.async ? Promise.resolve().then(async () => {
      const c = [];
      for (const u of l) {
        const f = await u.key, d = await u.value;
        c.push({
          key: f,
          value: d,
          alwaysSet: u.alwaysSet
        });
      }
      return c;
    }).then((c) => et.mergeObjectSync(i, c)) : et.mergeObjectSync(i, l);
  }
  get shape() {
    return this._def.shape();
  }
  strict(t) {
    return ee.errToObj, new qe({
      ...this._def,
      unknownKeys: "strict",
      ...t !== void 0 ? {
        errorMap: (n, i) => {
          var s, a;
          const r = ((a = (s = this._def).errorMap) == null ? void 0 : a.call(s, n, i).message) ?? i.defaultError;
          return n.code === "unrecognized_keys" ? {
            message: ee.errToObj(t).message ?? r
          } : {
            message: r
          };
        }
      } : {}
    });
  }
  strip() {
    return new qe({
      ...this._def,
      unknownKeys: "strip"
    });
  }
  passthrough() {
    return new qe({
      ...this._def,
      unknownKeys: "passthrough"
    });
  }
  // const AugmentFactory =
  //   <Def extends ZodObjectDef>(def: Def) =>
  //   <Augmentation extends ZodRawShape>(
  //     augmentation: Augmentation
  //   ): ZodObject<
  //     extendShape<ReturnType<Def["shape"]>, Augmentation>,
  //     Def["unknownKeys"],
  //     Def["catchall"]
  //   > => {
  //     return new ZodObject({
  //       ...def,
  //       shape: () => ({
  //         ...def.shape(),
  //         ...augmentation,
  //       }),
  //     }) as any;
  //   };
  extend(t) {
    return new qe({
      ...this._def,
      shape: () => ({
        ...this._def.shape(),
        ...t
      })
    });
  }
  /**
   * Prior to zod@1.0.12 there was a bug in the
   * inferred type of merged objects. Please
   * upgrade if you are experiencing issues.
   */
  merge(t) {
    return new qe({
      unknownKeys: t._def.unknownKeys,
      catchall: t._def.catchall,
      shape: () => ({
        ...this._def.shape(),
        ...t._def.shape()
      }),
      typeName: oe.ZodObject
    });
  }
  // merge<
  //   Incoming extends AnyZodObject,
  //   Augmentation extends Incoming["shape"],
  //   NewOutput extends {
  //     [k in keyof Augmentation | keyof Output]: k extends keyof Augmentation
  //       ? Augmentation[k]["_output"]
  //       : k extends keyof Output
  //       ? Output[k]
  //       : never;
  //   },
  //   NewInput extends {
  //     [k in keyof Augmentation | keyof Input]: k extends keyof Augmentation
  //       ? Augmentation[k]["_input"]
  //       : k extends keyof Input
  //       ? Input[k]
  //       : never;
  //   }
  // >(
  //   merging: Incoming
  // ): ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"],
  //   NewOutput,
  //   NewInput
  // > {
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  setKey(t, n) {
    return this.augment({ [t]: n });
  }
  // merge<Incoming extends AnyZodObject>(
  //   merging: Incoming
  // ): //ZodObject<T & Incoming["_shape"], UnknownKeys, Catchall> = (merging) => {
  // ZodObject<
  //   extendShape<T, ReturnType<Incoming["_def"]["shape"]>>,
  //   Incoming["_def"]["unknownKeys"],
  //   Incoming["_def"]["catchall"]
  // > {
  //   // const mergedShape = objectUtil.mergeShapes(
  //   //   this._def.shape(),
  //   //   merging._def.shape()
  //   // );
  //   const merged: any = new ZodObject({
  //     unknownKeys: merging._def.unknownKeys,
  //     catchall: merging._def.catchall,
  //     shape: () =>
  //       objectUtil.mergeShapes(this._def.shape(), merging._def.shape()),
  //     typeName: ZodFirstPartyTypeKind.ZodObject,
  //   }) as any;
  //   return merged;
  // }
  catchall(t) {
    return new qe({
      ...this._def,
      catchall: t
    });
  }
  pick(t) {
    const n = {};
    for (const i of xe.objectKeys(t))
      t[i] && this.shape[i] && (n[i] = this.shape[i]);
    return new qe({
      ...this._def,
      shape: () => n
    });
  }
  omit(t) {
    const n = {};
    for (const i of xe.objectKeys(this.shape))
      t[i] || (n[i] = this.shape[i]);
    return new qe({
      ...this._def,
      shape: () => n
    });
  }
  /**
   * @deprecated
   */
  deepPartial() {
    return kn(this);
  }
  partial(t) {
    const n = {};
    for (const i of xe.objectKeys(this.shape)) {
      const r = this.shape[i];
      t && !t[i] ? n[i] = r : n[i] = r.optional();
    }
    return new qe({
      ...this._def,
      shape: () => n
    });
  }
  required(t) {
    const n = {};
    for (const i of xe.objectKeys(this.shape))
      if (t && !t[i])
        n[i] = this.shape[i];
      else {
        let s = this.shape[i];
        for (; s instanceof Dt; )
          s = s._def.innerType;
        n[i] = s;
      }
    return new qe({
      ...this._def,
      shape: () => n
    });
  }
  keyof() {
    return bl(xe.objectKeys(this.shape));
  }
}
qe.create = (e, t) => new qe({
  shape: () => e,
  unknownKeys: "strip",
  catchall: tn.create(),
  typeName: oe.ZodObject,
  ...pe(t)
});
qe.strictCreate = (e, t) => new qe({
  shape: () => e,
  unknownKeys: "strict",
  catchall: tn.create(),
  typeName: oe.ZodObject,
  ...pe(t)
});
qe.lazycreate = (e, t) => new qe({
  shape: e,
  unknownKeys: "strip",
  catchall: tn.create(),
  typeName: oe.ZodObject,
  ...pe(t)
});
class Di extends ve {
  _parse(t) {
    const { ctx: n } = this._processInputParams(t), i = this._def.options;
    function r(s) {
      for (const o of s)
        if (o.result.status === "valid")
          return o.result;
      for (const o of s)
        if (o.result.status === "dirty")
          return n.common.issues.push(...o.ctx.common.issues), o.result;
      const a = s.map((o) => new Wt(o.ctx.common.issues));
      return Z(n, {
        code: F.invalid_union,
        unionErrors: a
      }), ae;
    }
    if (n.common.async)
      return Promise.all(i.map(async (s) => {
        const a = {
          ...n,
          common: {
            ...n.common,
            issues: []
          },
          parent: null
        };
        return {
          result: await s._parseAsync({
            data: n.data,
            path: n.path,
            parent: a
          }),
          ctx: a
        };
      })).then(r);
    {
      let s;
      const a = [];
      for (const l of i) {
        const c = {
          ...n,
          common: {
            ...n.common,
            issues: []
          },
          parent: null
        }, u = l._parseSync({
          data: n.data,
          path: n.path,
          parent: c
        });
        if (u.status === "valid")
          return u;
        u.status === "dirty" && !s && (s = { result: u, ctx: c }), c.common.issues.length && a.push(c.common.issues);
      }
      if (s)
        return n.common.issues.push(...s.ctx.common.issues), s.result;
      const o = a.map((l) => new Wt(l));
      return Z(n, {
        code: F.invalid_union,
        unionErrors: o
      }), ae;
    }
  }
  get options() {
    return this._def.options;
  }
}
Di.create = (e, t) => new Di({
  options: e,
  typeName: oe.ZodUnion,
  ...pe(t)
});
const Mt = (e) => e instanceof Bi ? Mt(e.schema) : e instanceof mn ? Mt(e.innerType()) : e instanceof Hi ? [e.value] : e instanceof hn ? e.options : e instanceof ns ? xe.objectValues(e.enum) : e instanceof Wi ? Mt(e._def.innerType) : e instanceof Jr ? [void 0] : e instanceof Xr ? [null] : e instanceof Dt ? [void 0, ...Mt(e.unwrap())] : e instanceof vn ? [null, ...Mt(e.unwrap())] : e instanceof xl || e instanceof Gi ? Mt(e.unwrap()) : e instanceof Ki ? Mt(e._def.innerType) : [];
class Ps extends ve {
  _parse(t) {
    const { ctx: n } = this._processInputParams(t);
    if (n.parsedType !== Q.object)
      return Z(n, {
        code: F.invalid_type,
        expected: Q.object,
        received: n.parsedType
      }), ae;
    const i = this.discriminator, r = n.data[i], s = this.optionsMap.get(r);
    return s ? n.common.async ? s._parseAsync({
      data: n.data,
      path: n.path,
      parent: n
    }) : s._parseSync({
      data: n.data,
      path: n.path,
      parent: n
    }) : (Z(n, {
      code: F.invalid_union_discriminator,
      options: Array.from(this.optionsMap.keys()),
      path: [i]
    }), ae);
  }
  get discriminator() {
    return this._def.discriminator;
  }
  get options() {
    return this._def.options;
  }
  get optionsMap() {
    return this._def.optionsMap;
  }
  /**
   * The constructor of the discriminated union schema. Its behaviour is very similar to that of the normal z.union() constructor.
   * However, it only allows a union of objects, all of which need to share a discriminator property. This property must
   * have a different value for each object in the union.
   * @param discriminator the name of the discriminator property
   * @param types an array of object schemas
   * @param params
   */
  static create(t, n, i) {
    const r = /* @__PURE__ */ new Map();
    for (const s of n) {
      const a = Mt(s.shape[t]);
      if (!a.length)
        throw new Error(`A discriminator value for key \`${t}\` could not be extracted from all schema options`);
      for (const o of a) {
        if (r.has(o))
          throw new Error(`Discriminator property ${String(t)} has duplicate value ${String(o)}`);
        r.set(o, s);
      }
    }
    return new Ps({
      typeName: oe.ZodDiscriminatedUnion,
      discriminator: t,
      options: n,
      optionsMap: r,
      ...pe(i)
    });
  }
}
function ts(e, t) {
  const n = Jt(e), i = Jt(t);
  if (e === t)
    return { valid: !0, data: e };
  if (n === Q.object && i === Q.object) {
    const r = xe.objectKeys(t), s = xe.objectKeys(e).filter((o) => r.indexOf(o) !== -1), a = { ...e, ...t };
    for (const o of s) {
      const l = ts(e[o], t[o]);
      if (!l.valid)
        return { valid: !1 };
      a[o] = l.data;
    }
    return { valid: !0, data: a };
  } else if (n === Q.array && i === Q.array) {
    if (e.length !== t.length)
      return { valid: !1 };
    const r = [];
    for (let s = 0; s < e.length; s++) {
      const a = e[s], o = t[s], l = ts(a, o);
      if (!l.valid)
        return { valid: !1 };
      r.push(l.data);
    }
    return { valid: !0, data: r };
  } else return n === Q.date && i === Q.date && +e == +t ? { valid: !0, data: e } : { valid: !1 };
}
class Ui extends ve {
  _parse(t) {
    const { status: n, ctx: i } = this._processInputParams(t), r = (s, a) => {
      if (Pa(s) || Pa(a))
        return ae;
      const o = ts(s.value, a.value);
      return o.valid ? ((Ma(s) || Ma(a)) && n.dirty(), { status: n.value, value: o.data }) : (Z(i, {
        code: F.invalid_intersection_types
      }), ae);
    };
    return i.common.async ? Promise.all([
      this._def.left._parseAsync({
        data: i.data,
        path: i.path,
        parent: i
      }),
      this._def.right._parseAsync({
        data: i.data,
        path: i.path,
        parent: i
      })
    ]).then(([s, a]) => r(s, a)) : r(this._def.left._parseSync({
      data: i.data,
      path: i.path,
      parent: i
    }), this._def.right._parseSync({
      data: i.data,
      path: i.path,
      parent: i
    }));
  }
}
Ui.create = (e, t, n) => new Ui({
  left: e,
  right: t,
  typeName: oe.ZodIntersection,
  ...pe(n)
});
class pn extends ve {
  _parse(t) {
    const { status: n, ctx: i } = this._processInputParams(t);
    if (i.parsedType !== Q.array)
      return Z(i, {
        code: F.invalid_type,
        expected: Q.array,
        received: i.parsedType
      }), ae;
    if (i.data.length < this._def.items.length)
      return Z(i, {
        code: F.too_small,
        minimum: this._def.items.length,
        inclusive: !0,
        exact: !1,
        type: "array"
      }), ae;
    !this._def.rest && i.data.length > this._def.items.length && (Z(i, {
      code: F.too_big,
      maximum: this._def.items.length,
      inclusive: !0,
      exact: !1,
      type: "array"
    }), n.dirty());
    const s = [...i.data].map((a, o) => {
      const l = this._def.items[o] || this._def.rest;
      return l ? l._parse(new Nt(i, a, i.path, o)) : null;
    }).filter((a) => !!a);
    return i.common.async ? Promise.all(s).then((a) => et.mergeArray(n, a)) : et.mergeArray(n, s);
  }
  get items() {
    return this._def.items;
  }
  rest(t) {
    return new pn({
      ...this._def,
      rest: t
    });
  }
}
pn.create = (e, t) => {
  if (!Array.isArray(e))
    throw new Error("You must pass an array of schemas to z.tuple([ ... ])");
  return new pn({
    items: e,
    typeName: oe.ZodTuple,
    rest: null,
    ...pe(t)
  });
};
class Vi extends ve {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(t) {
    const { status: n, ctx: i } = this._processInputParams(t);
    if (i.parsedType !== Q.object)
      return Z(i, {
        code: F.invalid_type,
        expected: Q.object,
        received: i.parsedType
      }), ae;
    const r = [], s = this._def.keyType, a = this._def.valueType;
    for (const o in i.data)
      r.push({
        key: s._parse(new Nt(i, o, i.path, o)),
        value: a._parse(new Nt(i, i.data[o], i.path, o)),
        alwaysSet: o in i.data
      });
    return i.common.async ? et.mergeObjectAsync(n, r) : et.mergeObjectSync(n, r);
  }
  get element() {
    return this._def.valueType;
  }
  static create(t, n, i) {
    return n instanceof ve ? new Vi({
      keyType: t,
      valueType: n,
      typeName: oe.ZodRecord,
      ...pe(i)
    }) : new Vi({
      keyType: zt.create(),
      valueType: t,
      typeName: oe.ZodRecord,
      ...pe(n)
    });
  }
}
class La extends ve {
  get keySchema() {
    return this._def.keyType;
  }
  get valueSchema() {
    return this._def.valueType;
  }
  _parse(t) {
    const { status: n, ctx: i } = this._processInputParams(t);
    if (i.parsedType !== Q.map)
      return Z(i, {
        code: F.invalid_type,
        expected: Q.map,
        received: i.parsedType
      }), ae;
    const r = this._def.keyType, s = this._def.valueType, a = [...i.data.entries()].map(([o, l], c) => ({
      key: r._parse(new Nt(i, o, i.path, [c, "key"])),
      value: s._parse(new Nt(i, l, i.path, [c, "value"]))
    }));
    if (i.common.async) {
      const o = /* @__PURE__ */ new Map();
      return Promise.resolve().then(async () => {
        for (const l of a) {
          const c = await l.key, u = await l.value;
          if (c.status === "aborted" || u.status === "aborted")
            return ae;
          (c.status === "dirty" || u.status === "dirty") && n.dirty(), o.set(c.value, u.value);
        }
        return { status: n.value, value: o };
      });
    } else {
      const o = /* @__PURE__ */ new Map();
      for (const l of a) {
        const c = l.key, u = l.value;
        if (c.status === "aborted" || u.status === "aborted")
          return ae;
        (c.status === "dirty" || u.status === "dirty") && n.dirty(), o.set(c.value, u.value);
      }
      return { status: n.value, value: o };
    }
  }
}
La.create = (e, t, n) => new La({
  valueType: t,
  keyType: e,
  typeName: oe.ZodMap,
  ...pe(n)
});
class di extends ve {
  _parse(t) {
    const { status: n, ctx: i } = this._processInputParams(t);
    if (i.parsedType !== Q.set)
      return Z(i, {
        code: F.invalid_type,
        expected: Q.set,
        received: i.parsedType
      }), ae;
    const r = this._def;
    r.minSize !== null && i.data.size < r.minSize.value && (Z(i, {
      code: F.too_small,
      minimum: r.minSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: r.minSize.message
    }), n.dirty()), r.maxSize !== null && i.data.size > r.maxSize.value && (Z(i, {
      code: F.too_big,
      maximum: r.maxSize.value,
      type: "set",
      inclusive: !0,
      exact: !1,
      message: r.maxSize.message
    }), n.dirty());
    const s = this._def.valueType;
    function a(l) {
      const c = /* @__PURE__ */ new Set();
      for (const u of l) {
        if (u.status === "aborted")
          return ae;
        u.status === "dirty" && n.dirty(), c.add(u.value);
      }
      return { status: n.value, value: c };
    }
    const o = [...i.data.values()].map((l, c) => s._parse(new Nt(i, l, i.path, c)));
    return i.common.async ? Promise.all(o).then((l) => a(l)) : a(o);
  }
  min(t, n) {
    return new di({
      ...this._def,
      minSize: { value: t, message: ee.toString(n) }
    });
  }
  max(t, n) {
    return new di({
      ...this._def,
      maxSize: { value: t, message: ee.toString(n) }
    });
  }
  size(t, n) {
    return this.min(t, n).max(t, n);
  }
  nonempty(t) {
    return this.min(1, t);
  }
}
di.create = (e, t) => new di({
  valueType: e,
  minSize: null,
  maxSize: null,
  typeName: oe.ZodSet,
  ...pe(t)
});
class Bi extends ve {
  get schema() {
    return this._def.getter();
  }
  _parse(t) {
    const { ctx: n } = this._processInputParams(t);
    return this._def.getter()._parse({ data: n.data, path: n.path, parent: n });
  }
}
Bi.create = (e, t) => new Bi({
  getter: e,
  typeName: oe.ZodLazy,
  ...pe(t)
});
class Hi extends ve {
  _parse(t) {
    if (t.data !== this._def.value) {
      const n = this._getOrReturnCtx(t);
      return Z(n, {
        received: n.data,
        code: F.invalid_literal,
        expected: this._def.value
      }), ae;
    }
    return { status: "valid", value: t.data };
  }
  get value() {
    return this._def.value;
  }
}
Hi.create = (e, t) => new Hi({
  value: e,
  typeName: oe.ZodLiteral,
  ...pe(t)
});
function bl(e, t) {
  return new hn({
    values: e,
    typeName: oe.ZodEnum,
    ...pe(t)
  });
}
class hn extends ve {
  _parse(t) {
    if (typeof t.data != "string") {
      const n = this._getOrReturnCtx(t), i = this._def.values;
      return Z(n, {
        expected: xe.joinValues(i),
        received: n.parsedType,
        code: F.invalid_type
      }), ae;
    }
    if (this._cache || (this._cache = new Set(this._def.values)), !this._cache.has(t.data)) {
      const n = this._getOrReturnCtx(t), i = this._def.values;
      return Z(n, {
        received: n.data,
        code: F.invalid_enum_value,
        options: i
      }), ae;
    }
    return dt(t.data);
  }
  get options() {
    return this._def.values;
  }
  get enum() {
    const t = {};
    for (const n of this._def.values)
      t[n] = n;
    return t;
  }
  get Values() {
    const t = {};
    for (const n of this._def.values)
      t[n] = n;
    return t;
  }
  get Enum() {
    const t = {};
    for (const n of this._def.values)
      t[n] = n;
    return t;
  }
  extract(t, n = this._def) {
    return hn.create(t, {
      ...this._def,
      ...n
    });
  }
  exclude(t, n = this._def) {
    return hn.create(this.options.filter((i) => !t.includes(i)), {
      ...this._def,
      ...n
    });
  }
}
hn.create = bl;
class ns extends ve {
  _parse(t) {
    const n = xe.getValidEnumValues(this._def.values), i = this._getOrReturnCtx(t);
    if (i.parsedType !== Q.string && i.parsedType !== Q.number) {
      const r = xe.objectValues(n);
      return Z(i, {
        expected: xe.joinValues(r),
        received: i.parsedType,
        code: F.invalid_type
      }), ae;
    }
    if (this._cache || (this._cache = new Set(xe.getValidEnumValues(this._def.values))), !this._cache.has(t.data)) {
      const r = xe.objectValues(n);
      return Z(i, {
        received: i.data,
        code: F.invalid_enum_value,
        options: r
      }), ae;
    }
    return dt(t.data);
  }
  get enum() {
    return this._def.values;
  }
}
ns.create = (e, t) => new ns({
  values: e,
  typeName: oe.ZodNativeEnum,
  ...pe(t)
});
class Zi extends ve {
  unwrap() {
    return this._def.type;
  }
  _parse(t) {
    const { ctx: n } = this._processInputParams(t);
    if (n.parsedType !== Q.promise && n.common.async === !1)
      return Z(n, {
        code: F.invalid_type,
        expected: Q.promise,
        received: n.parsedType
      }), ae;
    const i = n.parsedType === Q.promise ? n.data : Promise.resolve(n.data);
    return dt(i.then((r) => this._def.type.parseAsync(r, {
      path: n.path,
      errorMap: n.common.contextualErrorMap
    })));
  }
}
Zi.create = (e, t) => new Zi({
  type: e,
  typeName: oe.ZodPromise,
  ...pe(t)
});
class mn extends ve {
  innerType() {
    return this._def.schema;
  }
  sourceType() {
    return this._def.schema._def.typeName === oe.ZodEffects ? this._def.schema.sourceType() : this._def.schema;
  }
  _parse(t) {
    const { status: n, ctx: i } = this._processInputParams(t), r = this._def.effect || null, s = {
      addIssue: (a) => {
        Z(i, a), a.fatal ? n.abort() : n.dirty();
      },
      get path() {
        return i.path;
      }
    };
    if (s.addIssue = s.addIssue.bind(s), r.type === "preprocess") {
      const a = r.transform(i.data, s);
      if (i.common.async)
        return Promise.resolve(a).then(async (o) => {
          if (n.value === "aborted")
            return ae;
          const l = await this._def.schema._parseAsync({
            data: o,
            path: i.path,
            parent: i
          });
          return l.status === "aborted" ? ae : l.status === "dirty" || n.value === "dirty" ? Gn(l.value) : l;
        });
      {
        if (n.value === "aborted")
          return ae;
        const o = this._def.schema._parseSync({
          data: a,
          path: i.path,
          parent: i
        });
        return o.status === "aborted" ? ae : o.status === "dirty" || n.value === "dirty" ? Gn(o.value) : o;
      }
    }
    if (r.type === "refinement") {
      const a = (o) => {
        const l = r.refinement(o, s);
        if (i.common.async)
          return Promise.resolve(l);
        if (l instanceof Promise)
          throw new Error("Async refinement encountered during synchronous parse operation. Use .parseAsync instead.");
        return o;
      };
      if (i.common.async === !1) {
        const o = this._def.schema._parseSync({
          data: i.data,
          path: i.path,
          parent: i
        });
        return o.status === "aborted" ? ae : (o.status === "dirty" && n.dirty(), a(o.value), { status: n.value, value: o.value });
      } else
        return this._def.schema._parseAsync({ data: i.data, path: i.path, parent: i }).then((o) => o.status === "aborted" ? ae : (o.status === "dirty" && n.dirty(), a(o.value).then(() => ({ status: n.value, value: o.value }))));
    }
    if (r.type === "transform")
      if (i.common.async === !1) {
        const a = this._def.schema._parseSync({
          data: i.data,
          path: i.path,
          parent: i
        });
        if (!Mn(a))
          return ae;
        const o = r.transform(a.value, s);
        if (o instanceof Promise)
          throw new Error("Asynchronous transform encountered during synchronous parse operation. Use .parseAsync instead.");
        return { status: n.value, value: o };
      } else
        return this._def.schema._parseAsync({ data: i.data, path: i.path, parent: i }).then((a) => Mn(a) ? Promise.resolve(r.transform(a.value, s)).then((o) => ({
          status: n.value,
          value: o
        })) : ae);
    xe.assertNever(r);
  }
}
mn.create = (e, t, n) => new mn({
  schema: e,
  typeName: oe.ZodEffects,
  effect: t,
  ...pe(n)
});
mn.createWithPreprocess = (e, t, n) => new mn({
  schema: t,
  effect: { type: "preprocess", transform: e },
  typeName: oe.ZodEffects,
  ...pe(n)
});
class Dt extends ve {
  _parse(t) {
    return this._getType(t) === Q.undefined ? dt(void 0) : this._def.innerType._parse(t);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Dt.create = (e, t) => new Dt({
  innerType: e,
  typeName: oe.ZodOptional,
  ...pe(t)
});
class vn extends ve {
  _parse(t) {
    return this._getType(t) === Q.null ? dt(null) : this._def.innerType._parse(t);
  }
  unwrap() {
    return this._def.innerType;
  }
}
vn.create = (e, t) => new vn({
  innerType: e,
  typeName: oe.ZodNullable,
  ...pe(t)
});
class Wi extends ve {
  _parse(t) {
    const { ctx: n } = this._processInputParams(t);
    let i = n.data;
    return n.parsedType === Q.undefined && (i = this._def.defaultValue()), this._def.innerType._parse({
      data: i,
      path: n.path,
      parent: n
    });
  }
  removeDefault() {
    return this._def.innerType;
  }
}
Wi.create = (e, t) => new Wi({
  innerType: e,
  typeName: oe.ZodDefault,
  defaultValue: typeof t.default == "function" ? t.default : () => t.default,
  ...pe(t)
});
class Ki extends ve {
  _parse(t) {
    const { ctx: n } = this._processInputParams(t), i = {
      ...n,
      common: {
        ...n.common,
        issues: []
      }
    }, r = this._def.innerType._parse({
      data: i.data,
      path: i.path,
      parent: {
        ...i
      }
    });
    return Li(r) ? r.then((s) => ({
      status: "valid",
      value: s.status === "valid" ? s.value : this._def.catchValue({
        get error() {
          return new Wt(i.common.issues);
        },
        input: i.data
      })
    })) : {
      status: "valid",
      value: r.status === "valid" ? r.value : this._def.catchValue({
        get error() {
          return new Wt(i.common.issues);
        },
        input: i.data
      })
    };
  }
  removeCatch() {
    return this._def.innerType;
  }
}
Ki.create = (e, t) => new Ki({
  innerType: e,
  typeName: oe.ZodCatch,
  catchValue: typeof t.catch == "function" ? t.catch : () => t.catch,
  ...pe(t)
});
class za extends ve {
  _parse(t) {
    if (this._getType(t) !== Q.nan) {
      const i = this._getOrReturnCtx(t);
      return Z(i, {
        code: F.invalid_type,
        expected: Q.nan,
        received: i.parsedType
      }), ae;
    }
    return { status: "valid", value: t.data };
  }
}
za.create = (e) => new za({
  typeName: oe.ZodNaN,
  ...pe(e)
});
class xl extends ve {
  _parse(t) {
    const { ctx: n } = this._processInputParams(t), i = n.data;
    return this._def.type._parse({
      data: i,
      path: n.path,
      parent: n
    });
  }
  unwrap() {
    return this._def.type;
  }
}
class Ms extends ve {
  _parse(t) {
    const { status: n, ctx: i } = this._processInputParams(t);
    if (i.common.async)
      return (async () => {
        const s = await this._def.in._parseAsync({
          data: i.data,
          path: i.path,
          parent: i
        });
        return s.status === "aborted" ? ae : s.status === "dirty" ? (n.dirty(), Gn(s.value)) : this._def.out._parseAsync({
          data: s.value,
          path: i.path,
          parent: i
        });
      })();
    {
      const r = this._def.in._parseSync({
        data: i.data,
        path: i.path,
        parent: i
      });
      return r.status === "aborted" ? ae : r.status === "dirty" ? (n.dirty(), {
        status: "dirty",
        value: r.value
      }) : this._def.out._parseSync({
        data: r.value,
        path: i.path,
        parent: i
      });
    }
  }
  static create(t, n) {
    return new Ms({
      in: t,
      out: n,
      typeName: oe.ZodPipeline
    });
  }
}
class Gi extends ve {
  _parse(t) {
    const n = this._def.innerType._parse(t), i = (r) => (Mn(r) && (r.value = Object.freeze(r.value)), r);
    return Li(n) ? n.then((r) => i(r)) : i(n);
  }
  unwrap() {
    return this._def.innerType;
  }
}
Gi.create = (e, t) => new Gi({
  innerType: e,
  typeName: oe.ZodReadonly,
  ...pe(t)
});
var oe;
(function(e) {
  e.ZodString = "ZodString", e.ZodNumber = "ZodNumber", e.ZodNaN = "ZodNaN", e.ZodBigInt = "ZodBigInt", e.ZodBoolean = "ZodBoolean", e.ZodDate = "ZodDate", e.ZodSymbol = "ZodSymbol", e.ZodUndefined = "ZodUndefined", e.ZodNull = "ZodNull", e.ZodAny = "ZodAny", e.ZodUnknown = "ZodUnknown", e.ZodNever = "ZodNever", e.ZodVoid = "ZodVoid", e.ZodArray = "ZodArray", e.ZodObject = "ZodObject", e.ZodUnion = "ZodUnion", e.ZodDiscriminatedUnion = "ZodDiscriminatedUnion", e.ZodIntersection = "ZodIntersection", e.ZodTuple = "ZodTuple", e.ZodRecord = "ZodRecord", e.ZodMap = "ZodMap", e.ZodSet = "ZodSet", e.ZodFunction = "ZodFunction", e.ZodLazy = "ZodLazy", e.ZodLiteral = "ZodLiteral", e.ZodEnum = "ZodEnum", e.ZodEffects = "ZodEffects", e.ZodNativeEnum = "ZodNativeEnum", e.ZodOptional = "ZodOptional", e.ZodNullable = "ZodNullable", e.ZodDefault = "ZodDefault", e.ZodCatch = "ZodCatch", e.ZodPromise = "ZodPromise", e.ZodBranded = "ZodBranded", e.ZodPipeline = "ZodPipeline", e.ZodReadonly = "ZodReadonly";
})(oe || (oe = {}));
const W = zt.create, Y = Rn.create, He = Qr.create, wl = es.create;
tn.create;
const Se = It.create, ce = qe.create, fi = Di.create, rf = Ps.create;
Ui.create;
pn.create;
const nn = Vi.create, sf = Bi.create, ft = Hi.create, Ce = hn.create;
Zi.create;
Dt.create;
vn.create;
const af = Ce([
  "eq",
  "neq",
  "in",
  "gt",
  "gte",
  "lt",
  "lte",
  "isSet",
  "notSet"
]), Da = ce({
  ref: W().min(1),
  op: af,
  value: fi([W(), Y(), Se(W()), Se(Y())]).optional()
}), is = sf(() => ce({
  all: Se(fi([Da, is])).optional(),
  any: Se(fi([Da, is])).optional()
}));
function Rs(e) {
  return "op" in e;
}
function rs(e) {
  var t, n;
  return e ? (((t = e.all) == null ? void 0 : t.length) ?? 0) > 0 || (((n = e.any) == null ? void 0 : n.length) ?? 0) > 0 : !1;
}
const of = [
  "file.pages",
  "file.colorPages",
  "file.monoPages",
  "file.status"
], _l = "quantity", lf = Ce(["quantity", "pages", "area", "length"]), cf = ce({
  /**
   * Inclusive upper bound on the basis value. MUST be omitted on the last
   * row (open-ended) and present on every other row — validate.ts enforces
   * strictly-increasing order, which makes overlap impossible by construction.
   */
  upTo: Y().positive().optional(),
  amount: Y()
}), kl = ce({
  basis: lf.default("quantity"),
  /**
   * flat:      the entire basis value is priced at the matched row's amount.
   * graduated: each band is priced at its own amount and summed
   *            (progressive-tax style).
   */
  mode: Ce(["flat", "graduated"]).default("flat"),
  rows: Se(cf).min(1)
}), uf = Ce(["sqm", "sqft", "sqin", "sqcm"]), df = Ce(["m", "ft", "in", "cm"]), ff = Ce([
  "fixed",
  //        once per order
  "perUnit",
  //      × quantity
  "perPage",
  //      × file.pages × quantity
  "perColorPage",
  // × file.colorPages × quantity
  "perMonoPage",
  //  × file.monoPages × quantity
  "perArea",
  //      × area × quantity
  "perLength",
  //    × length × quantity
  "perElement",
  //   × each printed element of the design × quantity
  "percent",
  //      % of running total (stage B)
  "multiplier",
  //   × running total (stage C)
  "setup",
  //        once per order, AFTER percent/multiplier (stage D)
  "formula"
  //       the rule's whole contribution, from `formula` (stage A)
]), pf = ce({
  name: W(),
  expression: W()
}), hf = ce({
  /** Evaluated in order; each step may use the ones before it. */
  steps: Se(pf).default([]),
  /**
   * The rule's contribution to the order total. NOT multiplied by the
   * quantity — the formula reads `qty` itself.
   */
  expression: W()
}), Sl = ce({
  type: ff,
  /** Ignored on a formula rule (written as 0). */
  amount: Y(),
  /**
   * perArea: the unit `amount` is priced in.
   * perElement: the unit of `elementArea` and of area tiers.
   * formula: the unit of `area`. Default "sqm" (engine-side).
   */
  areaUnit: uf.optional(),
  /**
   * perLength: the unit `amount` is priced in.
   * formula: the unit of `w` and `h`. Default "m" (engine-side).
   */
  lengthUnit: df.optional(),
  /**
   * perLength only: which axis of the source W×H is the billable
   * length. Default "h" (a roll's fixed width is w; the consumed
   * length is h). "max" prices the longest side.
   */
  lengthAxis: Ce(["h", "w", "max"]).optional(),
  /**
   * perArea/perLength/formula only: id of a `dimensions` field to read
   * W×H from. Fallback when omitted: FileMetadata.canvas.
   */
  dimensionsField: W().optional(),
  /**
   * Volume/size breaks. For basis "area" the basis value is in
   * `areaUnit`; for basis "length", in `lengthUnit`.
   */
  tiers: kl.optional(),
  /**
   * perElement only: which elements of the design the rule prices, by each
   * element's own area in `areaUnit` — those over `over` and up to `upTo`
   * (inclusive). Either end may be left open; absent, every element.
   * Several perElement rules with adjoining ranges make a size table
   * ("up to A5 = 15, up to A4 = 25, larger = 35"), each with its own
   * quantity breaks.
   */
  elementArea: ce({
    over: Y().nonnegative().optional(),
    upTo: Y().positive().optional()
  }).optional(),
  /** formula only: the steps and the price (formula.ts has the language). */
  formula: hf.optional()
}), mf = ce({
  amount: Y().nonnegative().default(0),
  /** "order": added once (v1 behavior). "unit": × quantity (t-shirts, cards). */
  per: Ce(["order", "unit"]).default("order"),
  /**
   * Quantity breaks on the base. basis must be "quantity"; mode "graduated"
   * requires per === "unit" (validate.ts).
   */
  tiers: kl.optional()
}), vf = ce({
  currency: W().regex(/^[A-Z]{3}$/, "ISO 4217 currency code").default("USD"),
  basePrice: mf.default({}),
  /** Flat fee added once, after percent/multiplier (stage D). */
  setupFee: Y().nonnegative().optional(),
  /** Floor applied to the final total (stage E). */
  minimumPrice: Y().nonnegative().optional(),
  /**
   * How a configured job sits in the cart.
   *
   * "job" (the default when absent): one line of quantity 1 whose price is
   * the job total; the count lives in the title and properties.
   *
   * "units": the line carries the REAL copy count at a per-unit price, so
   * the platform's own quantity column, shipping weight and stock use the
   * true number. Guarded — applied only when the verified total splits
   * EXACTLY across the copies in the currency's minor units (and, on
   * Shopify, the buyer is charged in the shop currency and the job is at
   * most 2000 copies, the platform's cap for a bundle component). Any job
   * that fails a guard is carried as "job" instead, at the same verified
   * total — the customer never pays a different amount either way.
   *
   * Opt-in because it changes what an order looks like: line quantity,
   * stock decrement and weight all follow the copies.
   */
  lineQuantity: Ce(["job", "units"]).optional()
}), mt = W().optional(), Ua = ce({
  label: mt,
  description: mt,
  tooltip: mt
}), gf = ce({
  label: mt,
  helpText: mt,
  tooltip: mt,
  /** Text fields. */
  placeholder: mt,
  /** Quantity and quantities fields: "cards", "shirts". */
  unit: mt,
  /** Order tables: the heading over the row labels. */
  rowsLabel: mt,
  /** Info notes. */
  body: mt,
  /** Choices of select fields, and a quantities field's columns, by choice id. */
  options: nn(Ua).optional(),
  /** An order table's rows, by row id. */
  rows: nn(Ua).optional()
}), yf = ce({
  title: mt
}), bf = ce({
  sections: nn(yf).optional(),
  fields: nn(gf).optional()
}), xf = nn(bf), wf = ["label", "description", "tooltip"], _f = [
  "label",
  "helpText",
  "tooltip",
  "placeholder",
  "unit",
  "rowsLabel",
  "body",
  "options",
  "rows"
], kf = ["title"], Sf = ["sections", "fields"], Tf = /^[A-Za-z]{2,3}([-_][A-Za-z0-9]{2,8})*$/;
function ni(e) {
  return e.trim().replace(/_/g, "-").toLowerCase();
}
function Va(e) {
  return ni(e).split("-")[0] ?? "";
}
function $f(e, t) {
  if (!e || !t || t.trim() === "")
    return;
  const n = Object.keys(e), i = ni(t), r = Va(t);
  return n.find((s) => ni(s) === i) ?? n.find((s) => ni(s) === r) ?? n.find((s) => Va(s) === r);
}
function ct(e, t) {
  return t !== void 0 && t.trim() !== "" ? t : e;
}
function Af(e, t) {
  return t ? {
    ...e,
    label: ct(e.label, t.label),
    description: ct(e.description, t.description),
    tooltip: ct(e.tooltip, t.tooltip)
  } : e;
}
function Mr(e, t) {
  return t ? e.map((n) => Af(n, t[n.id])) : e;
}
function Cf(e, t) {
  if (!t)
    return e;
  const n = {
    ...e,
    label: ct(e.label, t.label),
    helpText: ct(e.helpText, t.helpText),
    tooltip: ct(e.tooltip, t.tooltip)
  };
  switch (e.type) {
    case "select-one":
    case "select-many":
      n.options = Mr(e.options, t.options);
      break;
    case "quantities":
      n.options = Mr(e.options, t.options), e.rows && (n.rows = Mr(e.rows, t.rows)), n.unit = ct(e.unit, t.unit), n.rowsLabel = ct(e.rowsLabel, t.rowsLabel);
      break;
    case "quantity":
      n.unit = ct(e.unit, t.unit);
      break;
    case "text":
      n.placeholder = ct(e.placeholder, t.placeholder);
      break;
    case "info":
      n.body = ct(e.body, t.body);
      break;
  }
  for (const i of Object.keys(n))
    n[i] === void 0 && !(i in e) && delete n[i];
  return n;
}
function If(e, t) {
  var i;
  const n = (i = t.sections) == null ? void 0 : i[e.id];
  return {
    ...e,
    title: ct(e.title, n == null ? void 0 : n.title),
    fields: e.fields.map((r) => {
      var s;
      return Cf(r, (s = t.fields) == null ? void 0 : s[r.id]);
    })
  };
}
function Ef(e, t) {
  var r;
  const n = $f(e.translations, t), i = n === void 0 || (r = e.translations) == null ? void 0 : r[n];
  return i ? {
    ...e,
    sections: e.sections.map((s) => If(s, i))
  } : e;
}
function Nf(e, t) {
  const n = [], i = (c, u, f) => n.push({ path: c, code: u, message: f, severity: "warning" }), r = e.translations;
  if (!r)
    return n;
  const s = Yi(t) && Yi(t.translations) ? t.translations : void 0, a = new Map(e.sections.map((c) => [c.id, c])), o = new Map(e.sections.flatMap((c) => c.fields.map((u) => [u.id, u]))), l = /* @__PURE__ */ new Map();
  for (const [c, u] of Object.entries(r)) {
    const f = ["translations", c];
    Tf.test(c) || i(f, "translation-locale", `"${c}" is not a language code like "fr" or "pt-BR"; no storefront will use it.`);
    const d = ni(c), h = l.get(d);
    h !== void 0 && i(f, "translation-duplicate-locale", `"${c}" and "${h}" are the same language; only one of them is used.`), l.set(d, c);
    const m = s == null ? void 0 : s[c];
    ki(m, Sf, f, i);
    for (const g of Object.keys(u.sections ?? {})) {
      const k = [...f, "sections", g];
      a.has(g) || i(k, "translation-unknown-id", `There is no section "${g}".`), ki(Rr(m, "sections", g), kf, k, i);
    }
    for (const [g, k] of Object.entries(u.fields ?? {})) {
      const T = [...f, "fields", g], A = Rr(m, "fields", g);
      ki(A, _f, T, i);
      const U = o.get(g);
      if (!U) {
        i(T, "translation-unknown-id", `There is no field "${g}".`);
        continue;
      }
      for (const C of ["placeholder", "unit", "rowsLabel", "body"])
        k[C] !== void 0 && !Of(U, C) && i([...T, C], "translation-unused", `A ${U.type} field has no ${C}; this text is never shown.`);
      const j = [
        ["options", "options" in U ? U.options : void 0],
        ["rows", U.type === "quantities" ? U.rows : void 0]
      ];
      for (const [C, I] of j) {
        const b = k[C];
        if (!b)
          continue;
        if (!I) {
          i([...T, C], "translation-unused", `Field "${g}" has no ${C}; these texts are never shown.`);
          continue;
        }
        const S = new Set(I.map((q) => q.id));
        for (const q of Object.keys(b)) {
          const B = [...T, C, q];
          S.has(q) || i(B, "translation-unknown-id", `Field "${g}" has no ${C === "rows" ? "row" : "choice"} "${q}".`), ki(Rr(A, C, q), wf, B, i);
        }
      }
    }
  }
  return n;
}
function Of(e, t) {
  var n;
  switch (t) {
    case "placeholder":
      return e.type === "text";
    case "unit":
      return e.type === "quantity" || e.type === "quantities";
    case "rowsLabel":
      return e.type === "quantities" && !!((n = e.rows) != null && n.length);
    case "body":
      return e.type === "info";
  }
}
function Yi(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e);
}
function Rr(e, ...t) {
  let n = e;
  for (const i of t)
    n = Yi(n) ? n[i] : void 0;
  return n;
}
function ki(e, t, n, i) {
  if (Yi(e))
    for (const r of Object.keys(e))
      t.includes(r) || i([...n, r], "translation-unknown-key", `"${r}" is not a translatable text here (expected ${t.join(", ")}).`);
}
const Qi = "2.0", Pf = ce({
  artworkSize: ce({
    width_mm: Y().positive().optional(),
    height_mm: Y().positive().optional()
  }).optional(),
  pageCount: ce({
    min: Y().int().positive().optional(),
    max: Y().int().positive().optional()
  }).optional(),
  fileCount: ce({
    min: Y().int().positive().optional(),
    max: Y().int().positive().optional()
  }).optional(),
  bleed: ce({ required_mm: Y().nonnegative().optional() }).optional(),
  safety: ce({ min_mm: Y().nonnegative().optional() }).optional()
}).strict(), Mf = ce({
  context: Pf.optional()
}), Ji = ce({
  id: W().min(1),
  label: W(),
  /** Shown under the label on cards and list rows. Simple formatting (see formatted-text). */
  description: W().optional(),
  /**
   * Short explanation behind an ⓘ next to the choice's label, shown on
   * hover, tap or keyboard focus. Same simple formatting as description.
   */
  tooltip: W().optional(),
  /** http(s) URL or data: URI (builder can embed small images). */
  image: W().optional(),
  /** Hex color for swatch display. */
  color: W().optional(),
  /** Default selection for the parent field. */
  default: He().optional(),
  /** Merchant SKU fragment for this choice (used by resolveSku / adapters). */
  sku: W().optional(),
  /** Manually mark a choice unavailable without deleting it. */
  disabled: He().optional(),
  /** Price changes applied when this choice is selected. */
  priceModifiers: Se(Sl).default([]),
  /** What selecting this choice tells the Filecheck intake (if any). */
  filecheck: Mf.optional()
}), Gt = ce({
  id: W().min(1),
  label: W().optional(),
  /** Under the label, always visible. Simple formatting: **bold**, *italic*, line breaks. */
  helpText: W().optional(),
  /** Behind an ⓘ next to the field label (hover / tap / focus). Same formatting. */
  tooltip: W().optional(),
  required: He().default(!1),
  visibleWhen: is.optional(),
  /** Price changes applied just for having this field visible. */
  priceModifiers: Se(Sl).default([]),
  /**
   * Semantic role for the Page API (docs/page-api-v1.md): lets on-page
   * integrations find "the size field" regardless of the merchant's own
   * ids/labels. v1 vocabulary: "size" | "pages" | "material" |
   * "orientation" — deliberately an OPEN string (a role is a label, never
   * behavior; unknown roles pass through). At most one field per role per
   * document (validate.ts). Field types quantity/dimensions/file need no
   * role — they are semantic by themselves.
   */
  role: W().optional()
}), Rf = Gt.extend({
  type: ft("select-one"),
  display: Ce(["cards", "grid", "swatches", "pills", "dropdown", "list"]).default("pills"),
  options: Se(Ji).min(1),
  /**
   * Name of the store's own product option that answers this field, e.g.
   * Shopify's "Produktart". The product page passes the selected variant's
   * options to the widget (`variantOptions`), which picks the choice whose
   * label (or id) equals that option's value and hides the field: the
   * customer chose it once, in the theme's variant picker. A page that
   * passes no such option (builder preview, a platform without the bridge)
   * shows the field as usual.
   */
  variantOption: W().trim().min(1).optional()
}), Ff = Gt.extend({
  type: ft("select-many"),
  display: Ce(["cards", "grid", "swatches", "pills", "list"]).default("list"),
  options: Se(Ji).min(1),
  minSelect: Y().int().nonnegative().default(0),
  maxSelect: Y().int().positive().optional()
}), jf = Gt.extend({
  type: ft("quantity"),
  display: Ce(["stepper", "pills", "dropdown", "input"]).default("stepper"),
  min: Y().int().positive().default(1),
  max: Y().int().positive().optional(),
  step: Y().int().positive().default(1),
  defaultValue: Y().int().positive().default(1),
  /** Preset quantities for pills/dropdown display (e.g. 100/250/500/1000). */
  presets: Se(Y().int().positive()).optional(),
  /**
   * Word shown after the number wherever the answer is recapped — the cart
   * line, the order, the widget's summary: "5 banners". Storefront themes
   * differ in whether they print a property's label, and a bare "5" beside
   * a cart quantity of 1 does not say what it counts.
   */
  unit: W().max(40).optional(),
  /**
   * Show "Add 15 more to get 15% off" under the total when another
   * quantity break is in reach. Display only.
   */
  nextBreakHint: He().optional()
}), qf = Gt.extend({
  type: ft("quantities"),
  /**
   * grid: a card per option with its own stepper. list: one row per
   * option. A field with `rows` always shows as a table.
   */
  display: Ce(["grid", "list"]).default("grid"),
  options: Se(Ji).min(1),
  /** The table's rows (colours); `options` are then its columns (sizes). */
  rows: Se(Ji).min(1).optional(),
  /** Heading over the row labels: "Colour". */
  rowsLabel: W().max(80).optional(),
  /** Per option (per cell in a table): 0, or min, min+step, … up to max (the `quantity` grid rule). */
  min: Y().int().positive().default(1),
  max: Y().int().positive().optional(),
  step: Y().int().positive().default(1),
  /** The whole job — what quantity pricing, tiers and the cart see. */
  minTotal: Y().int().positive().default(1),
  maxTotal: Y().int().positive().optional(),
  /** Word after the total in the widget: "10 shirts". */
  unit: W().max(40).optional(),
  /** See QuantityField.nextBreakHint. */
  nextBreakHint: He().optional()
}), Tl = ".";
function Xi(e, t) {
  return t === void 0 ? e : `${t}${Tl}${e}`;
}
function Fs(e) {
  var t;
  return (t = e.rows) != null && t.length ? e.rows.flatMap((n) => e.options.map((i) => ({ key: Xi(i.id, n.id), option: i, row: n }))) : e.options.map((n) => ({ key: n.id, option: n }));
}
function gn(e) {
  var t;
  return e.type === "quantities" && ((t = e.rows) != null && t.length) ? [...e.rows, ...e.options] : e.options;
}
const Lf = Gt.extend({
  type: ft("number"),
  display: Ce(["stepper", "slider", "input"]).default("input"),
  min: Y().optional(),
  max: Y().optional(),
  step: Y().positive().optional(),
  defaultValue: Y().optional()
}), zf = Gt.extend({
  type: ft("text"),
  display: Ce(["input", "textarea"]).default("input"),
  placeholder: W().optional(),
  maxLength: Y().int().positive().optional()
}), ss = Ce(["mm", "cm", "in"]), Df = Gt.extend({
  type: ft("dimensions"),
  display: Ce(["inputs"]).default("inputs"),
  /** Units the customer may pick between. */
  units: Se(ss).min(1).default(["mm"]),
  defaultUnit: ss.default("mm"),
  /** Constraints, expressed in defaultUnit. */
  minW: Y().positive().optional(),
  maxW: Y().positive().optional(),
  minH: Y().positive().optional(),
  maxH: Y().positive().optional(),
  defaultValue: ce({ w: Y().positive(), h: Y().positive() }).optional()
}), Uf = ce({
  /** Saved Filecheck workflow that validates uploads for this field. */
  workflowId: W().min(1).optional(),
  /**
   * Inline (transient) workflow object, passed verbatim to the Filecheck
   * element. Preview-tagged server-side: unmetered, webhook-silent —
   * which is what lets demo blueprints run against any tenant with
   * nothing configured in the Filecheck admin. Wins over `workflowId`
   * when both are present. Rules only — a blueprint is public data and
   * must never carry keys or secrets.
   */
  workflow: nn(wl()).optional()
}).refine((e) => !!e.workflowId || !!e.workflow, {
  message: "filecheck needs a workflowId or an inline workflow"
}), Vf = Gt.extend({
  type: ft("file"),
  /**
   * dropzone: the built-in upload, with any registered producers (Print.App
   * designer, template picker) offered around it. producer: NO direct
   * upload - only the registered producers render; the merchant is
   * showcasing the designer, not file drops.
   */
  display: Ce(["dropzone", "producer"]).default("dropzone"),
  accept: Se(W()).default(["application/pdf"]),
  /** Which data-feed provider enriches the FileMetadata. */
  providerId: W().optional(),
  /**
   * Filecheck-backed upload: replaces the dropzone with the Filecheck
   * intake element when the storefront supplies an element-mode provider
   * config (publishable key lives there — NEVER in this blueprint).
   */
  filecheck: Uf.optional(),
  /**
   * Let the customer attach several files here (artwork plus fonts, a set
   * of photos, a mailing list). Attachments only: the price never depends
   * on them. Direct uploads only - a Filecheck intake or a designer fills
   * the field with ONE artwork, so `multiple` is ignored there.
   */
  multiple: He().optional(),
  /** With `multiple`: how many files at most (2-10, default 5). */
  maxFiles: Y().int().min(2).max(10).optional(),
  /**
   * This field's file sets the price: its page counts and size feed per-page
   * and per-area pricing and `file.*` conditions, and it is the file the
   * signed price names. Mark it when a product takes two files (a thesis PDF
   * and a designed cover); unmarked, the price follows whichever file the
   * customer added last.
   */
  pricing: He().optional()
}), Bf = 10, Hf = 5;
function as(e) {
  return !e.multiple || e.display === "producer" || e.providerId === "filecheck" ? 1 : Math.min(Bf, Math.max(2, e.maxFiles ?? Hf));
}
function $l(e) {
  return e.sections.flatMap((t) => t.fields.filter((n) => n.type === "file"));
}
function Zf(e) {
  return $l(e).find((t) => t.pricing === !0);
}
function Al(e) {
  const t = $l(e);
  return t.find((n) => n.display === "producer") ?? t[0];
}
const Wf = Gt.extend({
  type: ft("info"),
  /** summary: live selection recap. note: static text block. */
  display: Ce(["summary", "note"]).default("note"),
  body: W().optional()
}), Kf = rf("type", [
  Rf,
  Ff,
  jf,
  qf,
  Lf,
  zf,
  Df,
  Vf,
  Wf
]);
function gi(e) {
  return e.type === "select-one" || e.type === "select-many";
}
function Yt(e) {
  return gi(e) || e.type === "quantities";
}
function Fn(e) {
  return e.type === "quantity" || e.type === "quantities";
}
function Gf(e) {
  return e.type === "select-one" && typeof e.variantOption == "string" && e.variantOption.trim() !== "";
}
function ii(e) {
  return e.normalize("NFC").trim().replace(/\s+/g, " ").toLocaleLowerCase();
}
function Yf(e, t) {
  if (!t || !Gf(e))
    return;
  const n = ii(e.variantOption);
  for (const [i, r] of Object.entries(t))
    if (typeof r == "string" && ii(i) === n)
      return r;
}
function Ba(e, t) {
  var r;
  const n = Yf(e, t);
  if (n === void 0 || e.type !== "select-one")
    return;
  const i = ii(n);
  return (r = e.options.find((s) => ii(s.label) === i) ?? e.options.find((s) => ii(s.id) === i)) == null ? void 0 : r.id;
}
const Qf = ce({
  id: W().min(1),
  title: W(),
  fields: Se(Kf)
}), Jf = ce({
  /** axisFieldId -> choiceId, exactly one entry per axis (validate.ts). */
  select: nn(W()),
  sku: W().optional(),
  /** Absolute replacement for pricing.basePrice.amount while selected. */
  price: Y().nonnegative().optional(),
  available: He().default(!0),
  /** Platform hook (e.g. Shopify variant GID) for adapters that map to real variants. */
  platformVariantId: W().optional()
}), Xf = ce({
  /** Field ids of select-one fields forming the matrix (e.g. ["size","color"]). */
  axes: Se(W().min(1)).min(1),
  combinations: Se(Jf)
}), js = ce({
  version: ft(Qi).default(Qi),
  productId: W().min(1),
  title: W(),
  /** stacked: all sections at once. wizard: one section per step. */
  layout: Ce(["stacked", "wizard"]).default("stacked"),
  pricing: vf.default({}),
  variants: Xf.optional(),
  sections: Se(Qf),
  /**
   * The option set's texts in other languages, by locale ("fr", "pt-BR"),
   * then by section / field / choice id. Display only: see translations.ts.
   */
  translations: xf.optional()
});
ce({
  w: Y().positive(),
  h: Y().positive(),
  unit: ss
});
function vt(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e) && typeof e.w == "number" && typeof e.h == "number";
}
function ep(e) {
  return typeof e == "object" && e !== null && !Array.isArray(e) && Object.values(e).every((t) => typeof t == "number");
}
const Ai = ["qty", "w", "h", "area", "pages"], os = {
  min: [2, void 0],
  max: [2, void 0],
  round: [1, 2],
  ceil: [1, 1],
  floor: [1, 1],
  abs: [1, 1],
  sqrt: [1, 1],
  band: [4, void 0]
}, Cl = Object.keys(os), Fr = 500, Ha = 10, tp = 64, np = /^[A-Za-z][A-Za-z0-9_]{0,31}$/, ip = /^[A-Za-z0-9_.,+\-*/^()\s]$/;
class Il extends Error {
  constructor(n) {
    super(n.message);
    rn(this, "detail");
    this.detail = n;
  }
}
function Le(e, t, n) {
  throw new Il({ code: e, message: t, at: n });
}
function rp(e) {
  const t = [];
  let n = 0;
  for (; n < e.length; ) {
    const i = e[n];
    if (ip.test(i) || Le("formula-character", `"${i}" can't be used in a formula. Use + - * / ^, brackets, numbers and names.`, n), /\s/.test(i)) {
      n += 1;
      continue;
    }
    const r = /^(\d+(\.\d+)?|\.\d+)/.exec(e.slice(n));
    if (r) {
      const a = r[0];
      e[n + a.length] === "." && Le("formula-syntax", `"${a}." is not a number.`, n), t.push({ type: "number", value: Number(a), text: a, at: n }), n += a.length;
      continue;
    }
    const s = /^[A-Za-z_][A-Za-z0-9_]*/.exec(e.slice(n));
    if (s) {
      t.push({ type: "name", text: s[0], at: n }), n += s[0].length;
      continue;
    }
    i === "." && Le("formula-syntax", 'A "." must be part of a number, like 0.25.', n), t.push({ type: "op", text: i, at: n }), n += 1;
  }
  return t.push({ type: "end", text: "", at: e.length }), t;
}
class sp {
  constructor(t) {
    rn(this, "tokens");
    rn(this, "index", 0);
    rn(this, "depth", 0);
    rn(this, "names", []);
    this.tokens = t;
  }
  peek() {
    return this.tokens[this.index];
  }
  previous() {
    return this.tokens[this.index - 1];
  }
  next() {
    const t = this.peek();
    return this.index += 1, t;
  }
  isOp(t) {
    const n = this.peek();
    return n.type === "op" && n.text === t;
  }
  parse() {
    this.peek().type === "end" && Le("formula-syntax", "Enter a formula.", 0);
    const t = this.expression(), n = this.peek();
    return n.type !== "end" && this.unexpected(n), t;
  }
  expression() {
    this.depth += 1, this.depth > tp && Le("formula-too-long", "This formula is nested too deeply.", this.peek().at);
    let t = this.term();
    for (; this.isOp("+") || this.isOp("-"); )
      t = { kind: "binary", op: this.next().text, left: t, right: this.term() };
    return this.depth -= 1, t;
  }
  term() {
    let t = this.unary();
    for (; this.isOp("*") || this.isOp("/"); )
      t = { kind: "binary", op: this.next().text, left: t, right: this.unary() };
    return t;
  }
  unary() {
    if (this.isOp("-")) {
      const t = this.next(), n = this.unary();
      return n.kind === "binary" && n.op === "^" && Le("formula-ambiguous-power", "Add brackets: -(2^2) or (-2)^2.", t.at), { kind: "negate", operand: n };
    }
    return this.power();
  }
  power() {
    const t = this.primary();
    return this.isOp("^") ? (this.next(), { kind: "binary", op: "^", left: t, right: this.unary() }) : t;
  }
  primary() {
    const t = this.next();
    if (t.type === "number")
      return this.noImplicitProduct(t.text), { kind: "number", value: t.value };
    if (t.type === "name") {
      const n = t.text.toLowerCase();
      return this.isOp("(") ? this.call(t, n) : (n in os && Le("formula-syntax", `${t.text} needs brackets, like ${n}(a, b).`, t.at), this.names.push({ name: n, written: t.text, at: t.at }), this.noImplicitProduct(t.text), { kind: "name", name: n, written: t.text, at: t.at });
    }
    if (t.type === "op" && t.text === "(") {
      const n = this.expression();
      return this.expect(")", t.at), this.noImplicitProduct(")"), { kind: "group", inner: n };
    }
    return this.index -= 1, this.unexpected(t);
  }
  call(t, n) {
    const i = os[n];
    i || Le("formula-unknown-name", `There is no function "${t.text}". You can use: ${Cl.join(", ")}.`, t.at);
    const r = this.next(), s = [];
    if (!this.isOp(")"))
      for (s.push(this.expression()); this.isOp(","); )
        this.next(), s.push(this.expression());
    this.expect(")", r.at);
    const [a, o] = i;
    if ((s.length < a || o !== void 0 && s.length > o) && Le("formula-arity", El(n), t.at), n === "band" && ap(s, t.at), n === "round" && s[1] !== void 0) {
      const l = er(s[1]);
      l !== void 0 && !(Number.isInteger(l) && l >= 0 && l <= 4) && Le("formula-arity", "round(x, d) rounds to 0 to 4 decimals.", t.at);
    }
    return this.noImplicitProduct(")"), { kind: "call", fn: n, args: s };
  }
  expect(t, n) {
    const i = this.peek();
    if (i.type === "op" && i.text === t) {
      this.next();
      return;
    }
    i.type === "end" && Le("formula-syntax", "A bracket opened here is never closed.", n), this.unexpected(i);
  }
  /** "2area" or "2(…)": say what is missing instead of a bare "unexpected". */
  noImplicitProduct(t) {
    const n = this.peek();
    if (n.type === "number" || n.type === "name" || n.type === "op" && n.text === "(") {
      const i = n.type === "op" ? "(" : n.text;
      Le("formula-syntax", `Missing an operator between ${t} and ${i}: write ${t} * ${i}.`, n.at);
    }
  }
  unexpected(t) {
    if (t.type === "end" && Le("formula-syntax", "The formula ends too early.", t.at), t.text === ",") {
      const n = this.previous(), i = this.tokens[this.index + 1];
      (n == null ? void 0 : n.type) === "number" && (i == null ? void 0 : i.type) === "number" && Le("formula-syntax", `Use a dot for decimals: ${n.text}.${i.text}.`, t.at), Le("formula-syntax", 'A "," only separates the values of a function.', t.at);
    }
    t.text === ")" && Le("formula-syntax", 'This ")" has no matching "(".', t.at), Le("formula-syntax", `"${t.text}" is not expected here.`, t.at);
  }
}
function El(e) {
  switch (e) {
    case "min":
    case "max":
      return `${e}() needs at least two values, like ${e}(a, b).`;
    case "round":
      return "round() takes a value and, optionally, decimals: round(x) or round(x, 2).";
    case "band":
      return "band() takes a value, then pairs of limit and price, then a last price: band(area, 2, 30, 6, 26, 22).";
    default:
      return `${e}() takes exactly one value.`;
  }
}
function er(e) {
  if (e.kind === "number")
    return e.value;
  if (e.kind === "group")
    return er(e.inner);
  if (e.kind === "negate") {
    const t = er(e.operand);
    return t === void 0 ? void 0 : -t;
  }
}
function ap(e, t) {
  (e.length - 1) % 2 === 0 && Le("formula-arity", El("band"), t);
  let n;
  for (let i = 1; i < e.length - 1; i += 2) {
    const r = er(e[i]);
    r !== void 0 && (n !== void 0 && r <= n && Le("formula-arity", `The limits in band() must increase (${r} after ${n}).`, t), n = r);
  }
}
function qs(e) {
  if (e.length > Fr)
    return {
      ok: !1,
      error: {
        code: "formula-too-long",
        message: `A formula can be at most ${Fr} characters — split it into steps.`,
        at: Fr
      }
    };
  try {
    const t = new sp(rp(e));
    return { ok: !0, ast: t.parse(), names: t.names };
  } catch (t) {
    if (t instanceof Il)
      return { ok: !1, error: t.detail };
    throw t;
  }
}
function op(e) {
  const t = [], n = e.steps ?? [];
  n.length > Ha && t.push({
    path: ["steps"],
    code: "formula-too-long",
    message: `A formula can have at most ${Ha} steps.`
  });
  const i = /* @__PURE__ */ new Set([...Ai, ...Cl]), r = /* @__PURE__ */ new Map();
  n.forEach((a, o) => {
    const l = a.name.toLowerCase();
    np.test(a.name) ? i.has(l) ? t.push({
      path: ["steps", o, "name"],
      code: "formula-step-name",
      message: `"${a.name}" is already taken by the formula itself — choose another name.`
    }) : r.has(l) && t.push({
      path: ["steps", o, "name"],
      code: "formula-step-name",
      message: `Another step is already called "${a.name}".`
    }) : t.push({
      path: ["steps", o, "name"],
      code: "formula-step-name",
      message: a.name === "" ? "Give this step a name." : `"${a.name}" can't be a name: start with a letter, then letters, digits or "_" (up to 32).`
    }), r.has(l) || r.set(l, o);
  });
  const s = (a, o, l) => {
    const c = qs(a);
    if (!c.ok) {
      t.push({ path: o, code: c.error.code, message: c.error.message });
      return;
    }
    for (const { name: u, written: f } of c.names) {
      if (Ai.includes(u))
        continue;
      const d = r.get(u);
      if (!(d !== void 0 && d < l)) {
        if (d === l)
          t.push({
            path: o,
            code: "formula-step-name",
            message: `"${f}" can't use itself.`
          });
        else if (d !== void 0)
          t.push({
            path: o,
            code: "formula-step-name",
            message: `"${f}" is worked out in a later step — move that step up.`
          });
        else {
          const h = [
            ...Ai,
            ...n.slice(0, l).map((m) => m.name)
          ];
          t.push({
            path: o,
            code: "formula-unknown-name",
            message: `Unknown name "${f}". You can use: ${h.join(", ")}.`
          });
        }
        return;
      }
    }
  };
  return n.forEach((a, o) => s(a.expression, ["steps", o, "expression"], o)), s(e.expression, ["expression"], n.length), t;
}
function Ls(e) {
  const t = /* @__PURE__ */ new Set(), n = [...(e.steps ?? []).map((i) => i.expression), e.expression];
  for (const i of n) {
    const r = qs(i);
    if (r.ok)
      for (const { name: s } of r.names)
        Ai.includes(s) && t.add(s);
  }
  return t;
}
const Nl = /* @__PURE__ */ new Set([
  "BIF",
  "CLP",
  "DJF",
  "GNF",
  "ISK",
  "JPY",
  "KMF",
  "KRW",
  "PYG",
  "RWF",
  "UGX",
  "UYI",
  "VND",
  "VUV",
  "XAF",
  "XOF",
  "XPF"
]), Ol = /* @__PURE__ */ new Set(["BHD", "IQD", "JOD", "KWD", "LYD", "OMR", "TND"]);
function Pl(e) {
  const t = e.toUpperCase();
  return Nl.has(t) ? 0 : Ol.has(t) ? 3 : 2;
}
function lp(e) {
  return /^[A-Z]{3}$/.test(e) && (Nl.has(e) || Ol.has(e) || cp.has(e));
}
const cp = /* @__PURE__ */ new Set([
  "AED",
  "ARS",
  "AUD",
  "BGN",
  "BRL",
  "CAD",
  "CHF",
  "CNY",
  "COP",
  "CZK",
  "DKK",
  "EGP",
  "EUR",
  "GBP",
  "GHS",
  "HKD",
  "HUF",
  "IDR",
  "ILS",
  "INR",
  "KES",
  "MAD",
  "MXN",
  "MYR",
  "NGN",
  "NOK",
  "NZD",
  "PEN",
  "PHP",
  "PKR",
  "PLN",
  "QAR",
  "RON",
  "SAR",
  "SEK",
  "SGD",
  "THB",
  "TRY",
  "TWD",
  "TZS",
  "USD",
  "UYU",
  "ZAR"
]);
class xn extends Error {
}
const En = (e) => typeof e == "object" && e !== null && !Array.isArray(e);
function up(e) {
  let t = [[]];
  for (const n of e) {
    const i = [];
    for (const r of t)
      for (const s of n)
        i.push([...r, s]);
    t = i;
  }
  return t;
}
function dp(e) {
  const t = /* @__PURE__ */ new Map(), n = Array.isArray(e.sections) ? e.sections : [];
  for (const i of n) {
    const r = En(i) && Array.isArray(i.fields) ? i.fields : [];
    for (const s of r)
      En(s) && typeof s.id == "string" && Array.isArray(s.options) && t.set(s.id, new Set(s.options.flatMap((a) => En(a) && typeof a.id == "string" ? [a.id] : [])));
  }
  return t;
}
function fp(e, t, n) {
  if (!En(t))
    throw new xn("The matrix table must be an object.");
  const { choices: i, prices: r, off: s = [], skus: a = [] } = t;
  if (!Array.isArray(i) || i.length !== e.length || !i.every((d) => Array.isArray(d) && d.every((h) => typeof h == "string")))
    throw new xn("The matrix table needs one list of choice ids per axis.");
  const o = up(i);
  if (!Array.isArray(r) || r.length !== o.length)
    throw new xn(`The matrix table has ${Array.isArray(r) ? r.length : 0} prices for ${o.length} combinations.`);
  if (!r.every((d) => d === null || typeof d == "number" && Number.isFinite(d) && d >= 0))
    throw new xn("Matrix prices must be numbers of zero or more, or null.");
  const l = (d) => Number.isInteger(d) && d >= 0 && d < o.length;
  if (!Array.isArray(s) || !s.every(l))
    throw new xn("Matrix unavailable positions are out of range.");
  if (!Array.isArray(a) || !a.every((d) => Array.isArray(d) && d.length === 2 && l(d[0]) && typeof d[1] == "string"))
    throw new xn("Matrix SKUs must be [position, sku] pairs.");
  const c = new Set(s), u = new Map(a.map(([d, h]) => [d, h])), f = [];
  return o.forEach((d, h) => {
    const m = r[h], g = u.get(h);
    if (m === null && !c.has(h) && g === void 0 || d.some((T, A) => n.has(e[A]) && !n.get(e[A]).has(T)))
      return;
    const k = {
      select: Object.fromEntries(e.map((T, A) => [T, d[A]])),
      available: !c.has(h)
    };
    m !== null && (k.price = m), g !== void 0 && (k.sku = g), f.push(k);
  }), f;
}
function pp(e) {
  if (!En(e) || !En(e.variants) || e.variants.table === void 0)
    return e;
  const { table: t, ...n } = e.variants, i = Array.isArray(n.axes) ? n.axes.filter((r) => typeof r == "string") : [];
  return {
    ...e,
    variants: { ...n, axes: i, combinations: fp(i, t, dp(e)) }
  };
}
function Ml(e) {
  let t;
  try {
    t = pp(e);
  } catch (r) {
    return {
      ok: !1,
      issues: [
        {
          path: ["variants", "table"],
          code: "variant-table-invalid",
          message: r instanceof Error ? r.message : String(r),
          severity: "error"
        }
      ]
    };
  }
  const n = js.safeParse(t);
  if (!n.success)
    return {
      ok: !1,
      issues: n.error.issues.map((r) => ({
        path: r.path,
        code: `schema/${r.code}`,
        message: r.message,
        severity: "error"
      }))
    };
  const i = [...Rl(n.data), ...Nf(n.data, t)];
  return {
    ok: !i.some((r) => r.severity === "error"),
    value: n.data,
    issues: i
  };
}
js.superRefine((e, t) => {
  for (const n of Rl(e))
    n.severity === "error" && t.addIssue({
      code: F.custom,
      path: n.path,
      message: `${n.code}: ${n.message}`
    });
});
function Rl(e) {
  var c;
  const t = [], n = (u, f, d, h = "error") => t.push({ path: u, code: f, message: d, severity: h }), i = /* @__PURE__ */ new Map(), r = /* @__PURE__ */ new Set(), s = /* @__PURE__ */ new Map();
  let a = 0, o, l = !1;
  e.sections.forEach((u, f) => {
    r.has(u.id) && n(["sections", f, "id"], "duplicate-section-id", `Duplicate section id "${u.id}".`), r.add(u.id), u.fields.forEach((d, h) => {
      const m = ["sections", f, "fields", h];
      if (i.has(d.id) ? n([...m, "id"], "duplicate-field-id", `Duplicate field id "${d.id}".`) : i.set(d.id, { field: d, path: m }), (d.id === _l || d.id.startsWith("file.")) && n([...m, "id"], "reserved-field-id", `Field id "${d.id}" is reserved for condition refs.`), Fn(d) && (o ?? (o = m), rs(d.visibleWhen) || (a += 1, a > 1 && n(m, "multiple-quantity-fields", "Only one quantity field can show unconditionally. Give the others a visibility rule so a single quantity field is shown at a time."))), d.role) {
        const g = s.get(d.role);
        g ? n([...m, "role"], "duplicate-role", `Role "${d.role}" is already used by field "${g}" — only one field per role.`) : s.set(d.role, d.id);
      }
      d.type === "file" && (l = !0);
    });
  }), hp([...i.values()], n);
  for (const { field: u, path: f } of i.values()) {
    gp(u, f, n), yp(u, f, n), bp(u, f, i, n);
    const d = [
      { mods: u.priceModifiers, base: [...f, "priceModifiers"] }
    ];
    Yt(u) && u.options.forEach((h, m) => {
      d.push({
        mods: h.priceModifiers,
        base: [...f, "options", m, "priceModifiers"]
      });
    }), u.type === "quantities" && ((c = u.rows) == null || c.forEach((h, m) => {
      d.push({
        mods: h.priceModifiers,
        base: [...f, "rows", m, "priceModifiers"]
      });
    }));
    for (const { mods: h, base: m } of d)
      h.forEach((g, k) => {
        Tp(g, [...m, k], i, l, n);
      });
    u.type === "quantities" && kp(u, f, n);
  }
  return Ap(e.pricing.basePrice, ["pricing", "basePrice"], n), e.variants && Cp(e, i, n), o && !vp(e) && n(o, "quantity-has-no-effect", "Changing the quantity does not change the price: every amount in this product is added once per order. If customers can buy more than one, set the base price to per unit, or price the options per unit instead of fixed.", "warning"), lp(e.pricing.currency) || n(["pricing", "currency"], "unknown-currency", `Currency "${e.pricing.currency}" is not in the known list; totals will round to 2 decimals.`, "warning"), t;
}
function hp(e, t) {
  const n = e.filter(({ field: a }) => a.type === "file"), i = n.filter(({ field: a }) => a.type === "file" && a.pricing === !0);
  i.slice(1).forEach(({ path: a }) => {
    t([...a, "pricing"], "multiple-pricing-files", "Only one file field can set the price; the first one marked does.", "warning");
  });
  const r = n.some(({ field: a }) => a.type === "file" && (a.display === "producer" || a.providerId === "filecheck")), s = n[0];
  i.length === 0 && n.length > 1 && r && s && t([...s.path, "pricing"], "pricing-file-unmarked", "This product takes more than one file. Turn on Sets the price on the one whose pages and size are priced, or the price follows whichever file the customer added last.", "warning");
}
const mp = /* @__PURE__ */ new Set([
  "perUnit",
  "perPage",
  "perColorPage",
  "perMonoPage",
  "perArea",
  "perLength",
  "perElement"
]);
function vp(e) {
  var i;
  const t = e.pricing.basePrice;
  if (t.per === "unit" || t.tiers)
    return !0;
  const n = (r) => {
    var s;
    return mp.has(r.type) || (((s = r.tiers) == null ? void 0 : s.basis) ?? "quantity") === "quantity" && r.tiers !== void 0 || r.type === "formula" && r.formula !== void 0 && Ls(r.formula).has("qty");
  };
  for (const r of e.sections)
    for (const s of r.fields)
      if ((i = s.priceModifiers) != null && i.some(n) || Yt(s) && gn(s).some((a) => {
        var o;
        return (o = a.priceModifiers) == null ? void 0 : o.some(n);
      }))
        return !0;
  return !1;
}
function gp(e, t, n) {
  var i, r;
  if (e.type === "quantity" || e.type === "number") {
    const { min: s, max: a, defaultValue: o } = e;
    if (s !== void 0 && a !== void 0 && s > a ? n([...t, "min"], "min-gt-max", `min (${s}) exceeds max (${a}).`) : o !== void 0 && (s !== void 0 && o < s || a !== void 0 && o > a) && n([...t, "defaultValue"], "default-out-of-range", `defaultValue (${o}) is outside [min, max].`), e.type === "quantity" && e.presets) {
      for (const l of e.presets)
        if (e.min !== void 0 && l < e.min || e.max !== void 0 && l > e.max) {
          n([...t, "presets"], "default-out-of-range", `Preset ${l} is outside [min, max].`);
          break;
        }
    }
  }
  if (e.type === "quantities" && (e.max !== void 0 && e.min > e.max && n([...t, "min"], "min-gt-max", `min (${e.min}) exceeds max (${e.max}).`), e.maxTotal !== void 0 && e.minTotal > e.maxTotal && n([...t, "minTotal"], "min-gt-max", `minTotal (${e.minTotal}) exceeds maxTotal (${e.maxTotal}).`)), e.type === "select-many" && e.maxSelect !== void 0 && e.minSelect > e.maxSelect && n([...t, "minSelect"], "min-gt-max", `minSelect (${e.minSelect}) exceeds maxSelect (${e.maxSelect}).`), e.type === "dimensions") {
    e.minW !== void 0 && e.maxW !== void 0 && e.minW > e.maxW && n([...t, "minW"], "min-gt-max", `minW (${e.minW}) exceeds maxW (${e.maxW}).`), e.minH !== void 0 && e.maxH !== void 0 && e.minH > e.maxH && n([...t, "minH"], "min-gt-max", `minH (${e.minH}) exceeds maxH (${e.maxH}).`);
    const s = e.defaultValue;
    s && (e.minW !== void 0 && s.w < e.minW || e.maxW !== void 0 && s.w > e.maxW || e.minH !== void 0 && s.h < e.minH || e.maxH !== void 0 && s.h > e.maxH) && n(
      [...t, "defaultValue"],
      "default-out-of-range",
      `The preset size (${s.w} × ${s.h} ${e.defaultUnit}) is outside the min/max width or height.`,
      // A warning, never an error: parsing refuses a document with
      // errors, and live sets made from templates already carry
      // presets their changed limits exclude.
      "warning"
    );
  }
  e.type === "file" && (e.providerId === "filecheck" && !((i = e.filecheck) != null && i.workflowId) && !((r = e.filecheck) != null && r.workflow) && n([...t, "filecheck"], "filecheck-missing-workflow", "Filecheck provider selected but no workflow (id or inline) set; the default uploader will be used.", "warning"), e.multiple && e.display === "producer" ? n([...t, "multiple"], "multiple-files-ignored", "Multiple files apply to direct uploads only; a designer field produces one artwork.", "warning") : e.multiple && e.providerId === "filecheck" && n([...t, "multiple"], "multiple-files-ignored", "Allow multiple files has no effect on a Filecheck field. Set how many files to collect, or named slots like Front and Back, in the upload rule of the Filecheck workflow.", "warning"), e.filecheck && e.providerId !== "filecheck" && n([...t, "providerId"], "filecheck-missing-workflow", 'Filecheck settings are present but providerId is not "filecheck"; they will be ignored.', "warning"));
}
function yp(e, t, n) {
  var s, a;
  if (!Yt(e))
    return;
  const i = /* @__PURE__ */ new Set();
  let r = 0;
  if (e.options.forEach((o, l) => {
    i.has(o.id) && n([...t, "options", l, "id"], "duplicate-choice-id", `Duplicate choice id "${o.id}" in field "${e.id}".`), i.add(o.id), o.default && (r += 1);
  }), e.type === "quantities") {
    (s = e.rows) == null || s.forEach((l, c) => {
      i.has(l.id) && n([...t, "rows", c, "id"], "duplicate-choice-id", `Duplicate choice id "${l.id}" in field "${e.id}" (rows and options share ids).`), i.add(l.id);
    });
    const o = (((a = e.rows) == null ? void 0 : a.length) ?? 1) * e.options.length;
    o > Za && n([...t, "rows"], "quantities-table-too-large", `This table has ${o} cells; at most ${Za} fit on one order line.`);
  }
  e.type === "select-one" && r > 1 && n([...t, "options"], "too-many-defaults", `select-one field "${e.id}" has ${r} default choices.`), e.type === "select-many" && e.maxSelect !== void 0 && r > e.maxSelect && n([...t, "options"], "too-many-defaults", `Default choices (${r}) exceed maxSelect (${e.maxSelect}).`);
}
function bp(e, t, n, i) {
  if (!e.visibleWhen)
    return;
  const r = [...t, "visibleWhen"], s = (a, o) => {
    if (Rs(a)) {
      const l = of.includes(a.ref), c = a.ref === _l, u = n.get(a.ref);
      if (!l && !c && !u) {
        i(o, "dangling-condition-ref", `Condition references unknown field "${a.ref}".`);
        return;
      }
      if (a.ref === e.id && i(o, "self-condition-ref", `Field "${e.id}" references itself.`), c && Fn(e) && i(o, "quantity-ref-on-quantity-field", `Quantity field "${e.id}" cannot be shown or hidden by the quantity.`), u && Yt(u.field) && (a.op === "eq" || a.op === "neq" || a.op === "in")) {
        const f = new Set(gn(u.field).map((h) => h.id)), d = Array.isArray(a.value) ? a.value : a.value !== void 0 ? [a.value] : [];
        for (const h of d)
          typeof h == "string" && !f.has(h) && i(o, "unknown-condition-choice", `"${h}" is not a choice of field "${a.ref}".`, "warning");
      }
      return;
    }
    (a.all ?? []).forEach((l, c) => s(l, [...o, "all", c])), (a.any ?? []).forEach((l, c) => s(l, [...o, "any", c]));
  };
  s(e.visibleWhen, r);
}
function Fl(e, t, n) {
  let i = 0;
  e.rows.forEach((r, s) => {
    if (s === e.rows.length - 1) {
      r.upTo !== void 0 && n([...t, "rows", s, "upTo"], "tier-row-order", "The last tier row must be open-ended (omit upTo).");
      return;
    }
    if (r.upTo === void 0) {
      n([...t, "rows", s, "upTo"], "tier-row-order", "Only the last tier row may omit upTo.");
      return;
    }
    r.upTo <= i && n([...t, "rows", s, "upTo"], "tier-row-order", `Tier upTo values must strictly increase (${r.upTo} after ${i}).`), i = r.upTo;
  });
}
const xp = /* @__PURE__ */ new Set(["fixed", "percent", "multiplier", "setup"]), wp = /* @__PURE__ */ new Set(["percent", "multiplier", "formula"]), _p = /^[A-Za-z0-9_-]+$/, Za = 400;
function kp(e, t, n) {
  const i = [[e.options, "options"]];
  e.rows && i.push([e.rows, "rows"]);
  for (const [r, s] of i)
    Sp(r, [...t, s], n);
}
function Sp(e, t, n) {
  e.forEach((i, r) => {
    const s = [...t, r];
    _p.test(i.id) || n([...s, "id"], "quantities-choice-id", `Option id "${i.id}" may only use letters, digits, "-" and "_".`), i.priceModifiers.forEach((a, o) => {
      var c;
      const l = [...s, "priceModifiers", o];
      a.type === "formula" ? n([...l, "type"], "quantities-choice-modifier", "A formula can't price one option of a quantity per option — put it on the field.") : wp.has(a.type) ? n([...l, "type"], "quantities-choice-modifier", `A "${a.type}" price on one option would change the whole order — price this option per unit, or put the rule on the field.`) : ((c = a.tiers) == null ? void 0 : c.mode) === "graduated" && a.tiers.basis === "quantity" && n([...l, "tiers", "mode"], "quantities-choice-modifier", "Graduated quantity breaks cannot be shared out between options — use flat breaks.");
    });
  });
}
function Tp(e, t, n, i, r) {
  if (e.type === "formula" || e.formula !== void 0) {
    $p(e, t, n, i, r);
    return;
  }
  if (e.tiers && (Fl(e.tiers, [...t, "tiers"], r), e.tiers.mode === "graduated" && xp.has(e.type) && r([...t, "tiers", "mode"], "tier-basis-invalid", `Graduated tiers are meaningless on a "${e.type}" modifier.`), e.tiers.basis === "pages" && !i && r([...t, "tiers", "basis"], "pages-basis-without-file", "Pages-based tiers need a file field to supply page counts.", "warning")), (e.type === "perPage" || e.type === "perColorPage" || e.type === "perMonoPage") && !i && r([...t, "type"], "pages-basis-without-file", `"${e.type}" pricing needs a file field to supply page counts.`, "warning"), e.type === "perElement") {
    const s = e.elementArea;
    (s == null ? void 0 : s.over) !== void 0 && s.upTo !== void 0 && s.over >= s.upTo && r([...t, "elementArea"], "perelement-range", `The element size range is empty: "over ${s.over}" must be less than "up to ${s.upTo}".`), i || r([...t, "type"], "perelement-missing-source", "Per element pricing reads the elements of the customer's design: add the design or a file field.", "warning");
  }
  if (e.type === "perArea" || e.type === "perLength") {
    const s = e.type.toLowerCase();
    if (e.dimensionsField !== void 0) {
      const a = n.get(e.dimensionsField);
      (!a || a.field.type !== "dimensions") && r([...t, "dimensionsField"], `${s}-dangling-dims`, `"${e.dimensionsField}" is not a dimensions field.`);
    } else i || r([...t, "type"], `${s}-missing-source`, `${e.type} pricing has no dimensions field and no file field to read a canvas from.`, "warning");
  }
}
function $p(e, t, n, i, r) {
  if (e.type !== "formula") {
    r([...t, "formula"], "formula-missing", `Only a formula rule can carry a formula, not a "${e.type}" rule.`);
    return;
  }
  const s = e.formula;
  if (!s) {
    r([...t, "formula"], "formula-missing", "This formula rule has no formula.");
    return;
  }
  for (const l of op(s))
    r([...t, "formula", ...l.path], l.code, l.message);
  e.tiers && r([...t, "tiers"], "formula-tiers", "A formula rule can't have volume breaks — put the breaks in the formula, e.g. with band().");
  const a = Ls(s), o = a.has("w") || a.has("h") || a.has("area");
  if (e.dimensionsField !== void 0) {
    const l = n.get(e.dimensionsField);
    (!l || l.field.type !== "dimensions") && r([...t, "dimensionsField"], "formula-dangling-dims", `"${e.dimensionsField}" is not a dimensions field.`);
  } else o && !i && r([...t, "dimensionsField"], "formula-no-size", "This formula uses the size (w, h or area), but there is no size field and no file upload to read it from, so the size is always 0.", "warning");
  a.has("pages") && !i && r([...t, "formula"], "pages-basis-without-file", "This formula uses pages, but there is no file field to supply page counts.", "warning");
}
function Ap(e, t, n) {
  e.tiers && (Fl(e.tiers, [...t, "tiers"], n), e.tiers.basis !== "quantity" && n([...t, "tiers", "basis"], "tier-basis-invalid", "Base price tiers must use the quantity basis."), e.tiers.mode === "graduated" && e.per === "order" && n([...t, "tiers", "mode"], "tier-basis-invalid", 'Graduated base tiers require per: "unit".'));
}
function Cp(e, t, n) {
  const i = e.variants;
  if (!i)
    return;
  const r = /* @__PURE__ */ new Map();
  i.axes.forEach((o, l) => {
    const c = t.get(o);
    if (!c || c.field.type !== "select-one") {
      n(["variants", "axes", l], "variant-axis-invalid", `Variant axis "${o}" must reference a select-one field.`);
      return;
    }
    r.set(o, new Set(c.field.options.map((u) => u.id)));
  });
  const s = /* @__PURE__ */ new Set(), a = new Set(i.axes);
  i.combinations.forEach((o, l) => {
    const c = Object.keys(o.select);
    if (new Set(c).size !== a.size || c.some((d) => !a.has(d))) {
      n(["variants", "combinations", l, "select"], "variant-combo-invalid", "Combination keys must exactly match the variant axes.");
      return;
    }
    for (const [d, h] of Object.entries(o.select)) {
      const m = r.get(d);
      m && !m.has(h) && n(["variants", "combinations", l, "select", d], "variant-combo-invalid", `"${h}" is not a choice of axis "${d}".`);
    }
    const f = i.axes.map((d) => o.select[d]).join("\0");
    s.has(f) && n(["variants", "combinations", l], "variant-combo-duplicate", "Duplicate variant combination."), s.add(f), o.price !== void 0 && e.pricing.basePrice.tiers && n(["variants", "combinations", l, "price"], "variant-price-with-base-tiers", "Combination price overrides only the untiered base amount; base tiers still apply.", "warning");
  });
}
const ls = "1.0", Ip = ce({
  /** Minimum quantity required to trigger this tier (inclusive). */
  minQty: Y().nonnegative(),
  /** Maximum quantity for this tier (inclusive). If omitted, tier spans to infinity. */
  maxQty: Y().nonnegative().optional(),
  /** Price/amount applied for this tier. */
  amount: Y()
}), jl = ce({
  type: Ce([
    "fixed",
    "perUnit",
    "perPage",
    "perColorPage",
    "perMonoPage",
    "percent",
    "multiplier"
  ]),
  amount: Y(),
  tiers: Se(Ip).optional()
}), Ep = ce({
  /** The field id whose value gates visibility. */
  field: W(),
  /** Show when the field's selected value equals one of these. */
  equals: fi([W(), Se(W())]).optional(),
  /** Show only when a value is present (any non-empty selection). */
  isSet: He().optional()
}), Np = ce({
  id: W().min(1),
  label: W(),
  description: W().optional(),
  image: W().url().optional(),
  color: W().optional(),
  default: He().optional(),
  priceModifiers: Se(jl).default([]),
  /** Dead in v1 runtime; dropped by migration. */
  reveals: Se(W()).default([])
}), Op = Ce([
  "card-select",
  "image-grid",
  "swatch",
  "pill-toggle",
  "dropdown",
  "number-stepper",
  "file-upload",
  "summary"
]), Pp = ce({
  id: W().min(1),
  type: Op,
  label: W().optional(),
  helpText: W().optional(),
  required: He().default(!1),
  options: Se(Np).default([]),
  min: Y().optional(),
  max: Y().optional(),
  step: Y().optional(),
  defaultValue: fi([W(), Y()]).optional(),
  accept: Se(W()).optional(),
  providerId: W().optional(),
  visibleWhen: Ep.optional(),
  priceModifiers: Se(jl).default([])
}), Mp = ce({
  id: W().min(1),
  title: W(),
  layout: Ce(["stacked", "tabs"]).default("stacked"),
  fields: Se(Pp)
}), Rp = ce({
  version: ft(ls).default(ls),
  productId: W().min(1),
  title: W(),
  currency: W().default("USD"),
  basePrice: Y().nonnegative().default(0),
  sections: Se(Mp)
});
class tr extends Error {
  constructor(n) {
    const i = n.map((r) => `${r.code} at ${r.path.join(".") || "<root>"}: ${r.message}`).join("; ");
    super(`Invalid product options: ${i}`);
    rn(this, "issues");
    this.name = "ProductOptionsError", this.issues = n;
  }
}
function Fp(e) {
  const t = Rp.safeParse(e);
  if (!t.success)
    throw new tr(t.error.issues.map((c) => ({
      path: c.path,
      code: `schema-v1/${c.code}`,
      message: c.message,
      severity: "error"
    })));
  const n = t.data, i = [];
  let r = !1;
  const s = n.sections.some((c) => c.layout === "tabs");
  s && i.push('Section layout "tabs" promotes the whole document to the wizard layout.');
  const a = {
    version: Qi,
    productId: n.productId,
    title: n.title,
    layout: s ? "wizard" : "stacked",
    pricing: {
      currency: Bp(n.currency, i),
      basePrice: { amount: n.basePrice, per: "order" }
    },
    sections: n.sections.map((c) => ({
      id: c.id,
      title: c.title,
      fields: c.fields.map((u) => {
        const f = Lp(u, r, i);
        return f.type === "quantity" && (r = !0), f;
      })
    }))
  }, o = js.parse(a), l = Ml(o);
  if (!l.ok)
    throw new tr(l.issues.filter((c) => c.severity === "error"));
  return { doc: o, warnings: i };
}
function jp(e) {
  const t = typeof e == "object" && e !== null ? e.version : void 0;
  if (t === void 0 || t === Qi) {
    const n = Ml(e);
    if (!n.ok || !n.value)
      throw new tr(n.issues.filter((i) => i.severity === "error"));
    return { doc: n.value, warnings: [] };
  }
  if (t === ls)
    return Fp(e);
  throw new tr([
    {
      path: ["version"],
      code: "unknown-version",
      message: `Unsupported schema version "${String(t)}".`,
      severity: "error"
    }
  ]);
}
function Wa(e, t) {
  const { doc: n, warnings: i } = jp(e);
  return n;
}
const qp = {
  "card-select": "cards",
  "image-grid": "grid",
  swatch: "swatches",
  "pill-toggle": "pills",
  dropdown: "dropdown"
};
function Lp(e, t, n) {
  const i = {
    id: e.id,
    label: e.label,
    helpText: e.helpText,
    required: e.required,
    visibleWhen: Dp(e.visibleWhen),
    priceModifiers: e.priceModifiers.map((r) => ql(r, n))
  };
  switch (e.type) {
    case "card-select":
    case "image-grid":
    case "swatch":
    case "pill-toggle":
    case "dropdown":
      return {
        ...i,
        type: "select-one",
        display: qp[e.type],
        options: e.options.map((r) => zp(r, n))
      };
    case "number-stepper":
      return t ? (n.push(`Field "${e.id}": only the first number-stepper becomes the quantity; this one migrated to a number field.`), {
        ...i,
        type: "number",
        display: "stepper",
        min: e.min,
        max: e.max,
        step: e.step,
        defaultValue: typeof e.defaultValue == "number" ? e.defaultValue : void 0
      }) : {
        ...i,
        type: "quantity",
        display: "stepper",
        min: Bn(e.min) ?? 1,
        max: Bn(e.max),
        step: Bn(e.step) ?? 1,
        defaultValue: Bn(typeof e.defaultValue == "number" ? e.defaultValue : void 0) ?? Bn(e.min) ?? 1
      };
    case "file-upload":
      return {
        ...i,
        type: "file",
        display: "dropzone",
        accept: e.accept ?? ["application/pdf"],
        providerId: e.providerId
      };
    case "summary":
      return { ...i, type: "info", display: "summary" };
  }
}
function zp(e, t) {
  return {
    id: e.id,
    label: e.label,
    description: e.description,
    image: e.image,
    color: e.color,
    default: e.default,
    priceModifiers: e.priceModifiers.map((n) => ql(n, t))
  };
}
function Dp(e) {
  if (!e)
    return;
  let t;
  if (e.isSet !== void 0)
    t = { ref: e.field, op: e.isSet ? "isSet" : "notSet" };
  else if (e.equals !== void 0)
    t = Array.isArray(e.equals) ? { ref: e.field, op: "in", value: e.equals } : { ref: e.field, op: "eq", value: e.equals };
  else
    return;
  return { all: [t] };
}
function Bn(e) {
  if (e === void 0)
    return;
  const t = Math.round(e);
  return t >= 1 ? t : void 0;
}
function ql(e, t) {
  return !e.tiers || e.tiers.length === 0 ? { type: e.type, amount: e.amount } : {
    type: e.type,
    amount: e.amount,
    tiers: {
      basis: "quantity",
      mode: "flat",
      rows: Up(e.tiers, e.amount, t)
    }
  };
}
function Up(e, t, n) {
  Vp(e) && n.push("Overlapping v1 tiers detected; earlier tiers win in the overlap (v1 behavior preserved).");
  const i = /* @__PURE__ */ new Set([1]);
  for (const o of e)
    i.add(Math.max(1, Math.ceil(o.minQty))), o.maxQty !== void 0 && i.add(Math.floor(o.maxQty) + 1);
  const r = [...i].sort((o, l) => o - l), s = (o) => {
    const l = e.find((c) => o >= c.minQty && (c.maxQty === void 0 || o <= c.maxQty));
    return l ? l.amount : t;
  }, a = [];
  for (const o of r) {
    const l = s(o), c = a[a.length - 1];
    (!c || c.amount !== l) && a.push({ start: o, amount: l });
  }
  return a.map((o, l) => {
    const c = a[l + 1];
    return c ? { upTo: c.start - 1, amount: o.amount } : { amount: o.amount };
  });
}
function Vp(e) {
  for (let t = 0; t < e.length; t++)
    for (let n = t + 1; n < e.length; n++) {
      const i = e[t], r = e[n];
      if (!i || !r)
        continue;
      const s = i.maxQty ?? 1 / 0, a = r.maxQty ?? 1 / 0;
      if (i.minQty <= a && r.minQty <= s)
        return !0;
    }
  return !1;
}
function Bp(e, t) {
  const n = e.toUpperCase();
  return /^[A-Z]{3}$/.test(n) ? n : (t.push(`Currency "${e}" is not an ISO 4217 code; defaulting to USD.`), "USD");
}
const Ka = "1.0", Ll = Ce(["mm", "cm", "in", "pt", "px"]), Hp = Ce(["pending", "ready", "failed"]), Zp = Ce(["info", "warning", "error"]), Wp = ce({
  /** 1-based page index. */
  page: Y().int().positive(),
  w: Y().nonnegative(),
  h: Y().nonnegative(),
  unit: Ll.default("mm")
}), Kp = 500, Gp = ce({
  w: Y().nonnegative(),
  h: Y().nonnegative(),
  /** Bleed applied around the trim box, in `unit`. */
  bleed: Y().nonnegative().default(0),
  unit: Ll.default("mm"),
  /**
   * The separate prints on the canvas, each by its own printed size in
   * `unit` (a designer's texts and images, or its printed sides): what
   * perElement rules price. w × h is the element's printed area.
   */
  elements: Se(ce({
    w: Y().nonnegative(),
    h: Y().nonnegative()
  })).max(Kp).optional()
}), Yp = ce({
  /** Dominant color model detected in the file. */
  model: Ce(["RGB", "CMYK", "Gray", "Mixed", "Unknown"]).default("Unknown"),
  /** Named spot colors (e.g. Pantone) found in the file. */
  spot: Se(W()).default([])
}), Qp = ce({
  /** Machine-readable code, e.g. "low-dpi", "not-embedded-font", "out-of-gamut". */
  code: W(),
  severity: Zp.default("warning"),
  message: W().optional(),
  /** 1-based page index the issue applies to, if page-specific. */
  page: Y().int().positive().optional()
}), zs = ce({
  /** Contract version, for forward/backward compatibility. */
  version: ft(Ka).default(Ka),
  /** Stable id assigned by the basic uploader; correlates feeds to a file. */
  fileId: W().min(1),
  /** Who produced this metadata. Free-form, but reserve known sources. */
  source: W().default("custom"),
  status: Hp.default("pending"),
  /** Original file name and MIME type, if known. */
  fileName: W().optional(),
  mimeType: W().optional(),
  fileSizeBytes: Y().int().nonnegative().optional(),
  /** Total page count. Absent means "unknown" — pricing must fall back. */
  pages: Y().int().nonnegative().optional(),
  colorPages: Y().int().nonnegative().optional(),
  monoPages: Y().int().nonnegative().optional(),
  pageSizes: Se(Wp).optional(),
  canvas: Gp.optional(),
  colors: Yp.optional(),
  issues: Se(Qp).default([]),
  /** Provider-specific extras that don't fit the core contract. */
  raw: nn(wl()).optional()
}), Jp = ce({
  pages: He().default(!1),
  colorDetection: He().default(!1),
  pageSizes: He().default(!1),
  canvas: He().default(!1),
  preflightIssues: He().default(!1)
}), Xp = ce({
  id: W().min(1),
  name: W(),
  /**
   * "push" = provider POSTs metadata to us; "pull" = we fetch from `endpoint`;
   * "element" = provider renders its own embedded uploader (e.g. the
   * Filecheck intake element) in place of the basic dropzone.
   */
  mode: Ce(["push", "pull", "element"]).default("push"),
  endpoint: W().url().optional(),
  capabilities: Jp.default({}),
  /** element mode: publishable key (pk_live_/pk_test_ — browser-safe, store-level). */
  publishableKey: W().optional(),
  /** element mode: optional sub-tenant scope. */
  agentId: W().optional(),
  /** element mode: override the provider SDK script URL (staging/local dev). */
  scriptUrl: W().url().optional(),
  /** element mode: override the provider iframe URL (local dev). */
  iframeSrc: W().url().optional(),
  /** element mode: create preview sessions (unmetered, webhook-suppressed). */
  preview: He().optional()
}), nr = [
  { label: "PDF", extensions: ["pdf"], mimeTypes: ["application/pdf"], mime: "application/pdf", words: ["pdf"] },
  {
    label: "JPEG",
    extensions: ["jpg", "jpeg"],
    mimeTypes: ["image/jpeg", "image/jpg", "image/pjpeg"],
    mime: "image/jpeg",
    words: ["jpg", "jpeg"]
  },
  { label: "PNG", extensions: ["png"], mimeTypes: ["image/png"], mime: "image/png", words: ["png"] },
  {
    label: "TIFF",
    extensions: ["tif", "tiff"],
    mimeTypes: ["image/tiff", "image/tif", "image/x-tiff"],
    mime: "image/tiff",
    words: ["tif", "tiff"]
  },
  { label: "SVG", extensions: ["svg"], mimeTypes: ["image/svg+xml"], mime: "image/svg+xml", words: ["svg"] },
  {
    label: "Illustrator",
    extensions: ["ai"],
    mimeTypes: ["application/illustrator", "application/postscript", "application/pdf"],
    mime: "application/illustrator",
    words: ["ai", "illustrator"]
  },
  {
    label: "EPS",
    extensions: ["eps"],
    mimeTypes: ["application/postscript", "application/eps", "application/x-eps", "image/eps", "image/x-eps"],
    mime: "application/postscript",
    words: ["eps", "postscript"]
  },
  {
    label: "Photoshop",
    extensions: ["psd"],
    mimeTypes: [
      "image/vnd.adobe.photoshop",
      "application/x-photoshop",
      "application/photoshop",
      "application/psd",
      "image/psd",
      "image/x-photoshop"
    ],
    mime: "image/vnd.adobe.photoshop",
    words: ["psd", "photoshop"]
  },
  {
    label: "ZIP",
    extensions: ["zip"],
    mimeTypes: ["application/zip", "application/x-zip-compressed", "application/x-zip", "multipart/x-zip"],
    mime: "application/zip",
    words: ["zip"]
  },
  {
    label: "Word",
    extensions: ["doc", "docx"],
    mimeTypes: [
      "application/msword",
      "application/vnd.openxmlformats-officedocument.wordprocessingml.document"
    ],
    mime: "",
    // per extension, see storedMime()
    words: ["doc", "docx", "word"]
  },
  {
    label: "Excel",
    extensions: ["xls", "xlsx"],
    mimeTypes: [
      "application/vnd.ms-excel",
      "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
    ],
    mime: "",
    words: ["xls", "xlsx", "excel"]
  },
  {
    label: "CSV",
    extensions: ["csv"],
    // Windows registers .csv to Excel, so Chrome there reports Excel's type.
    mimeTypes: ["text/csv", "application/csv", "text/plain", "application/vnd.ms-excel"],
    mime: "text/csv",
    words: ["csv"]
  }
], eh = {
  doc: "application/msword",
  docx: "application/vnd.openxmlformats-officedocument.wordprocessingml.document",
  xls: "application/vnd.ms-excel",
  xlsx: "application/vnd.openxmlformats-officedocument.spreadsheetml.sheet"
};
function th(e) {
  const t = /\.([A-Za-z0-9]{1,16})$/.exec(e.trim());
  return t ? t[1].toLowerCase() : "";
}
function nh(e) {
  const t = e.replace(/^\./, "").toLowerCase();
  return nr.find((n) => n.extensions.includes(t));
}
function Ds(e) {
  const t = /* @__PURE__ */ new Set(), n = (i) => i.extensions.forEach((r) => t.add(r));
  for (const i of e) {
    const r = i.trim().toLowerCase();
    if (!r)
      continue;
    if (r.includes("/")) {
      for (const o of nr) {
        const l = o.mime === r || eh[o.extensions[0]] === r, c = r !== "application/pdf" && o.mimeTypes.includes(r);
        (l || c) && n(o);
      }
      continue;
    }
    const s = nh(r);
    if (s) {
      n(s);
      continue;
    }
    const a = r.split(/[^a-z0-9]+/).filter(Boolean);
    for (const o of nr)
      a.some((l) => o.words.includes(l)) && n(o);
  }
  return [...t];
}
function ih(e) {
  return Ds(e).map((t) => `.${t}`).join(",");
}
function rh(e, t) {
  const n = Ds(e);
  return n.length === 0 || n.includes(th(t));
}
function sh(e) {
  const t = Ds(e);
  return nr.filter((n) => n.extensions.some((i) => t.includes(i))).map((n) => n.label).join(", ");
}
const zl = {
  mm: 1e-3,
  cm: 0.01,
  in: 0.0254,
  pt: 0.0254 / 72,
  px: void 0
}, ah = {
  sqm: 1,
  sqft: 0.3048 * 0.3048,
  sqin: 0.0254 * 0.0254,
  sqcm: 0.01 * 0.01
};
function Us(e, t, n, i) {
  const r = zl[n];
  return r === void 0 || e <= 0 || t <= 0 ? 0 : e * r * (t * r) / ah[i];
}
function Vs(e, t) {
  var n;
  if (e.dimensionsField !== void 0) {
    const i = t.selections[e.dimensionsField];
    return vt(i) ? i : void 0;
  }
  return (n = t.file) == null ? void 0 : n.canvas;
}
function Dl(e, t) {
  const n = Vs(e, t);
  return n ? Us(n.w, n.h, n.unit, e.areaUnit ?? "sqm") : 0;
}
const oh = "sqcm";
function lh(e, t) {
  var o, l, c, u;
  const n = (o = t.file) == null ? void 0 : o.canvas;
  if (!((l = n == null ? void 0 : n.elements) != null && l.length))
    return [];
  const i = e.areaUnit ?? oh, r = (c = e.elementArea) == null ? void 0 : c.over, s = (u = e.elementArea) == null ? void 0 : u.upTo, a = [];
  for (const f of n.elements) {
    const d = Math.round(Us(f.w, f.h, n.unit, i) * 1e6) / 1e6;
    d <= 0 || r !== void 0 && !(d > r) || s !== void 0 && !(d <= s) || a.push(d);
  }
  return a;
}
function ch(e, t) {
  if (e === "quantity")
    return t.quantity;
  const n = uh(e, t);
  if (ep(n)) {
    const i = /* @__PURE__ */ new Set();
    for (const [r, s] of Object.entries(n))
      if (s > 0)
        for (const a of r.split(Tl))
          i.add(a);
    return [...i];
  }
  return n;
}
function uh(e, t) {
  var n, i, r, s;
  if (e.startsWith("file."))
    switch (e) {
      case "file.pages":
        return (n = t.file) == null ? void 0 : n.pages;
      case "file.colorPages":
        return (i = t.file) == null ? void 0 : i.colorPages;
      case "file.monoPages":
        return (r = t.file) == null ? void 0 : r.monoPages;
      case "file.status":
        return (s = t.file) == null ? void 0 : s.status;
      default:
        return;
    }
  return t.selections[e];
}
function Ga(e) {
  return e !== void 0 && e !== "" && !(Array.isArray(e) && e.length === 0);
}
function dh(e, t) {
  const n = ch(e.ref, t);
  if (e.op === "isSet")
    return Ga(n);
  if (e.op === "notSet")
    return !Ga(n);
  if (n === void 0)
    return !1;
  switch (e.op) {
    case "eq":
      return Ya(n, e.value);
    case "neq":
      return !Ya(n, e.value);
    case "in": {
      const i = Array.isArray(e.value) ? e.value.map(String) : e.value !== void 0 ? [String(e.value)] : [];
      return Array.isArray(n) ? n.some((r) => i.includes(String(r))) : vt(n) ? !1 : i.includes(String(n));
    }
    case "gt":
    case "gte":
    case "lt":
    case "lte": {
      if (Array.isArray(n) || vt(n))
        return !1;
      const i = Number(n), r = Number(e.value);
      if (Number.isNaN(i) || Number.isNaN(r))
        return !1;
      switch (e.op) {
        case "gt":
          return i > r;
        case "gte":
          return i >= r;
        case "lt":
          return i < r;
        case "lte":
          return i <= r;
      }
    }
  }
}
function Ya(e, t) {
  if (Array.isArray(e)) {
    if (Array.isArray(t)) {
      const n = t.map(String);
      return e.some((i) => n.includes(String(i)));
    }
    return t !== void 0 && e.map(String).includes(String(t));
  }
  return vt(e) ? !1 : Array.isArray(t) ? t.map(String).includes(String(e)) : t !== void 0 && String(e) === String(t);
}
function Ul(e, t) {
  if (!e)
    return !0;
  const n = (s) => Rs(s) ? dh(s, t) : Ul(s, t), i = e.all === void 0 || e.all.every(n), r = e.any === void 0 || e.any.length === 0 || e.any.some(n);
  return i && r;
}
function Qa(e, t) {
  return Ul(e.visibleWhen, t);
}
function Bs(e, t, n) {
  return Qa(t, n) ? !Fn(t) || rs(t.visibleWhen) ? !0 : !e.sections.some((i) => i.fields.some((r) => Fn(r) && rs(r.visibleWhen) && Qa(r, n))) : !1;
}
const fh = {
  m: 1,
  ft: 0.3048,
  in: 0.0254,
  cm: 0.01
};
function cs(e, t, n) {
  const i = zl[t];
  return i === void 0 || e <= 0 ? 0 : e * i / fh[n];
}
function ph(e, t, n) {
  return n === "w" ? e : n === "max" ? Math.max(e, t) : t;
}
function Vl(e, t) {
  const n = Vs(e, t);
  return n ? cs(ph(n.w, n.h, e.lengthAxis), n.unit, e.lengthUnit ?? "m") : 0;
}
const hh = 256, Si = /* @__PURE__ */ new Map();
function Ja(e) {
  const t = Si.get(e);
  if (t !== void 0)
    return t;
  const n = qs(e), i = n.ok ? n.ast : null;
  return Si.size >= hh && Si.clear(), Si.set(e, i), i;
}
function mh(e, t) {
  const n = new Map(Object.entries(t));
  for (const s of e.steps ?? []) {
    const a = Ja(s.expression);
    if (!a)
      return Number.NaN;
    n.set(s.name.toLowerCase(), ln(a, n));
  }
  const i = Ja(e.expression);
  if (!i)
    return Number.NaN;
  const r = ln(i, n);
  return Number.isFinite(r) ? r : Number.NaN;
}
function ln(e, t) {
  switch (e.kind) {
    case "number":
      return e.value;
    case "name":
      return t.get(e.name) ?? Number.NaN;
    case "group":
      return ln(e.inner, t);
    case "negate":
      return -ln(e.operand, t);
    case "binary": {
      const n = ln(e.left, t), i = ln(e.right, t);
      switch (e.op) {
        case "+":
          return n + i;
        case "-":
          return n - i;
        case "*":
          return n * i;
        case "/":
          return n / i;
        case "^":
          return vh(n, i);
      }
      break;
    }
    case "call":
      return gh(e.fn, e.args.map((n) => ln(n, t)));
  }
  return Number.NaN;
}
function vh(e, t) {
  if (!Number.isInteger(t))
    return Math.pow(e, t);
  let n = Math.abs(t), i = 1, r = e;
  for (; n > 0; )
    n % 2 === 1 && (i *= r), r *= r, n = Math.floor(n / 2);
  return t < 0 ? 1 / i : i;
}
function gh(e, t) {
  const [n = Number.NaN] = t;
  switch (e) {
    case "min":
      return Math.min(...t);
    case "max":
      return Math.max(...t);
    case "round": {
      const r = 10 ** Math.min(Math.max(Math.trunc(t[1] ?? 0), 0), 4);
      return Math.round((n + Number.EPSILON) * r) / r;
    }
    case "ceil":
      return Math.ceil(n);
    case "floor":
      return Math.floor(n);
    case "abs":
      return Math.abs(n);
    case "sqrt":
      return Math.sqrt(n);
    case "band": {
      if (Number.isNaN(n))
        return Number.NaN;
      for (let i = 1; i < t.length - 1; i += 2)
        if (n <= t[i])
          return t[i + 1];
      return t[t.length - 1];
    }
  }
  return Number.NaN;
}
function yh(e, t) {
  var r;
  const n = Vs(e, t), i = e.lengthUnit ?? "m";
  return {
    qty: t.quantity,
    w: n ? jr(cs(n.w, n.unit, i)) : 0,
    h: n ? jr(cs(n.h, n.unit, i)) : 0,
    area: n ? jr(Us(n.w, n.h, n.unit, e.areaUnit ?? "sqm")) : 0,
    pages: ((r = t.file) == null ? void 0 : r.pages) ?? 0
  };
}
function jr(e) {
  return e === 0 ? 0 : Number(e.toPrecision(12));
}
function bh(e, t) {
  return e.formula ? mh(e.formula, yh(e, t)) : Number.NaN;
}
function ht(e, t) {
  const i = 10 ** Pl(t);
  return Math.round((e + Number.EPSILON) * i) / i;
}
function xh(e) {
  const t = [];
  for (const n of e.sections)
    for (const i of n.fields)
      Fn(i) && t.push(i);
  return t;
}
function yi(e, t, n) {
  const i = xh(e);
  if (i.length <= 1)
    return i[0];
  const r = { selections: t, file: n, quantity: 1 };
  return i.find((s) => Bs(e, s, r)) ?? i[0];
}
function Bl(e, t, n) {
  const i = yi(e, t, n);
  return i ? i.type === "quantities" ? Hs(Et(i, t[i.id])) : pi(i, t[i.id]) : 1;
}
function pi(e, t) {
  const n = typeof t == "number" ? t : typeof t == "string" && t.trim() !== "" ? Number(t) : e.defaultValue;
  return Number.isNaN(n) ? us(e, e.defaultValue) : us(e, n);
}
function Et(e, t) {
  const n = {};
  if (typeof t != "object" || t === null || Array.isArray(t))
    return n;
  const i = t;
  for (const { key: r } of Fs(e)) {
    const s = i[r], a = typeof s == "number" ? s : typeof s == "string" && s.trim() !== "" ? Number(s) : Number.NaN;
    !Number.isFinite(a) || Math.round(a) <= 0 || (n[r] = us(e, a));
  }
  return n;
}
function Hl(e, t) {
  const n = /* @__PURE__ */ new Map();
  for (const i of gn(e))
    n.set(i.id, 0);
  for (const { key: i, option: r, row: s } of Fs(e)) {
    const a = t[i];
    a === void 0 || a <= 0 || (n.set(r.id, (n.get(r.id) ?? 0) + a), s && n.set(s.id, (n.get(s.id) ?? 0) + a));
  }
  for (const [i, r] of n)
    r <= 0 && n.delete(i);
  return n;
}
function Hs(e) {
  let t = 0;
  for (const n of Object.values(e))
    t += n;
  return t;
}
function us(e, t) {
  const n = e.step;
  let i = Math.round(t);
  return i = e.min + Math.round((i - e.min) / n) * n, i < e.min && (i = e.min), e.max !== void 0 && i > e.max && (i = e.min + Math.floor((e.max - e.min) / n) * n), i;
}
function jn(e, t) {
  for (const n of e)
    if (n.upTo === void 0 || t <= n.upTo)
      return n;
  return e[e.length - 1];
}
function cn(e, t) {
  let n = 0, i = 0;
  for (const r of t) {
    const a = (r.upTo === void 0 ? e : Math.min(r.upTo, e)) - i;
    if (a > 0 && (n += a * r.amount), r.upTo === void 0 || e <= r.upTo)
      break;
    i = r.upTo;
  }
  return n;
}
function gr(e, t) {
  const n = e.variants;
  if (!n)
    return;
  const i = {};
  for (const r of n.axes) {
    const s = t[r];
    if (typeof s != "string" || s === "")
      return;
    i[r] = s;
  }
  return n.combinations.find((r) => n.axes.every((s) => r.select[s] === i[s]));
}
function wh(e, t) {
  const n = gr(e, t);
  if (n != null && n.sku)
    return n.sku;
  const i = [];
  for (const r of e.sections)
    for (const s of r.fields) {
      if (!gi(s))
        continue;
      const a = t[s.id], o = Array.isArray(a) ? a : typeof a == "string" ? [a] : [];
      for (const l of s.options)
        o.includes(l.id) && l.sku && i.push(l.sku);
    }
  return i.length > 0 ? i.join("-") : void 0;
}
function _h(e, t, n, i) {
  for (const a of e.sections)
    for (const o of a.fields) {
      if (o.id !== n || !Yt(o))
        continue;
      const l = gn(o).find((c) => c.id === i);
      if (!l || l.disabled)
        return !1;
    }
  const r = e.variants;
  if (!r || !r.axes.includes(n))
    return !0;
  const s = gr(e, { ...t, [n]: i });
  return s ? s.available : !0;
}
function kh(e, t) {
  const n = gr(e, t);
  if (n && !n.available)
    return !0;
  for (const i of e.sections)
    for (const r of i.fields) {
      if (!Yt(r))
        continue;
      const s = t[r.id], a = r.type === "quantities" ? [...Hl(r, Et(r, s)).keys()] : Array.isArray(s) ? s : typeof s == "string" ? [s] : [];
      for (const o of gn(r))
        if (a.includes(o.id) && o.disabled)
          return !0;
    }
  return !1;
}
function ds(e, t) {
  const n = Bl(e, t.selections, t.file), i = t.quantity ?? n, r = yi(e, t.selections, t.file), s = (r == null ? void 0 : r.type) === "quantities" ? { fieldId: r.id, scale: n > 0 ? i / n : 0 } : void 0, a = {
    selections: t.selections,
    file: t.file,
    quantity: i
  }, o = e.pricing.currency, l = [], c = gr(e, t.selections), u = kh(e, t.selections);
  let f = !1;
  const d = wh(e, t.selections), h = Sh(e.pricing.basePrice, c == null ? void 0 : c.price, i);
  l.push({
    sourceId: "base",
    label: "Base price",
    stage: "base",
    type: "base",
    amount: ht(h, o)
  });
  let m = h;
  const g = Zl(e, a, s);
  for (const { sourceId: j, label: C, modifier: I, units: b } of g) {
    const S = $h(I, a, b);
    if (S !== void 0) {
      if (Number.isNaN(S)) {
        f = !0;
        continue;
      }
      m += S, l.push({
        sourceId: j,
        label: C,
        stage: "additive",
        type: I.type,
        amount: ht(S, o)
      });
    }
  }
  const k = m;
  for (const { sourceId: j, label: C, modifier: I } of g) {
    if (I.type !== "percent")
      continue;
    const b = Lt(I, a), S = m * (b / 100);
    m += S, l.push({
      sourceId: j,
      label: C,
      stage: "percent",
      type: "percent",
      amount: ht(S, o)
    });
  }
  for (const { sourceId: j, label: C, modifier: I } of g) {
    if (I.type !== "multiplier")
      continue;
    const b = Lt(I, a), S = m * b - m;
    m += S, l.push({
      sourceId: j,
      label: C,
      stage: "multiplier",
      type: "multiplier",
      amount: ht(S, o)
    });
  }
  e.pricing.setupFee !== void 0 && e.pricing.setupFee > 0 && (m += e.pricing.setupFee, l.push({
    sourceId: "setup-fee",
    label: "Setup fee",
    stage: "setup",
    type: "setup",
    amount: ht(e.pricing.setupFee, o)
  }));
  for (const { sourceId: j, label: C, modifier: I } of g) {
    if (I.type !== "setup")
      continue;
    const b = Lt(I, a);
    m += b, l.push({
      sourceId: j,
      label: C,
      stage: "setup",
      type: "setup",
      amount: ht(b, o)
    });
  }
  const T = Math.max(e.pricing.minimumPrice ?? 0, 0);
  if (m < T) {
    const j = T - m;
    m = T, l.push({
      sourceId: "adjustment:minimum",
      label: "Minimum order adjustment",
      stage: "adjustment",
      type: "minimum",
      amount: ht(j, o)
    });
  }
  const A = ht(m, o), U = u ? "combination" : f ? "formula" : void 0;
  return {
    currency: o,
    quantity: i,
    unavailable: U !== void 0,
    ...U ? { unavailableReason: U } : {},
    sku: d,
    base: ht(h, o),
    subtotal: ht(k, o),
    total: A,
    unitPrice: ht(m / Math.max(i, 1), o),
    lines: l
  };
}
function Sh(e, t, n) {
  const i = t ?? e.amount, r = e.tiers;
  return e.per === "order" ? r ? jn(r.rows, n).amount : i : r ? r.mode === "graduated" ? cn(n, r.rows) : jn(r.rows, n).amount * n : i * n;
}
function Zl(e, t, n) {
  const i = [];
  for (const r of e.sections)
    for (const s of r.fields) {
      if (!Bs(e, s, t))
        continue;
      for (const o of s.priceModifiers)
        i.push({
          sourceId: s.id,
          label: s.label ?? s.id,
          modifier: o
        });
      if (s.type === "quantities") {
        const o = Hl(s, Et(s, t.selections[s.id])), l = (n == null ? void 0 : n.fieldId) === s.id ? n.scale : 1;
        for (const c of gn(s)) {
          const u = o.get(c.id);
          if (u !== void 0)
            for (const f of c.priceModifiers)
              i.push({
                sourceId: `${s.id}:${c.id}`,
                label: `${c.label} × ${u}`,
                modifier: f,
                units: u * l
              });
        }
        continue;
      }
      if (!gi(s))
        continue;
      const a = Th(s.id, t.selections);
      for (const o of s.options)
        if (a.includes(o.id))
          for (const l of o.priceModifiers)
            i.push({
              sourceId: `${s.id}:${o.id}`,
              label: o.label,
              modifier: l
            });
    }
  return i;
}
function Th(e, t) {
  const n = t[e];
  return n === void 0 ? [] : Array.isArray(n) ? n : typeof n == "object" ? [] : [String(n)];
}
function Sn(e, t) {
  var n, i;
  switch (((n = e.tiers) == null ? void 0 : n.basis) ?? "quantity") {
    case "quantity":
      return t.quantity;
    case "pages":
      return ((i = t.file) == null ? void 0 : i.pages) ?? 0;
    case "area":
      return Dl(e, t);
    case "length":
      return Vl(e, t);
  }
}
function Lt(e, t) {
  return e.tiers ? jn(e.tiers.rows, Sn(e, t)).amount : e.amount;
}
function $h(e, t, n = t.quantity) {
  var r, s, a, o, l, c, u;
  const i = n;
  switch (e.type) {
    case "percent":
    case "multiplier":
    case "setup":
      return;
    case "fixed":
      return Lt(e, t);
    case "perUnit":
      return ((r = e.tiers) == null ? void 0 : r.mode) === "graduated" ? cn(Sn(e, t), e.tiers.rows) : Lt(e, t) * i;
    case "perPage":
    case "perColorPage":
    case "perMonoPage": {
      const f = e.type === "perPage" ? ((s = t.file) == null ? void 0 : s.pages) ?? 0 : e.type === "perColorPage" ? ((a = t.file) == null ? void 0 : a.colorPages) ?? 0 : ((o = t.file) == null ? void 0 : o.monoPages) ?? 0;
      return ((l = e.tiers) == null ? void 0 : l.mode) === "graduated" ? cn(Sn(e, t), e.tiers.rows) * i : Lt(e, t) * f * i;
    }
    case "perArea": {
      const f = Dl(e, t);
      return ((c = e.tiers) == null ? void 0 : c.mode) === "graduated" ? cn(Sn(e, t), e.tiers.rows) * i : Lt(e, t) * f * i;
    }
    case "perElement":
      return Ah(e, t, i);
    case "formula":
      return bh(e, t);
    case "perLength": {
      const f = Vl(e, t);
      return ((u = e.tiers) == null ? void 0 : u.mode) === "graduated" ? cn(Sn(e, t), e.tiers.rows) * i : Lt(e, t) * f * i;
    }
  }
}
function Ah(e, t, n) {
  const i = lh(e, t);
  if (i.length === 0)
    return 0;
  const r = e.tiers;
  if ((r == null ? void 0 : r.basis) === "area") {
    let s = 0;
    for (const a of i) {
      const o = r.mode === "graduated" ? cn(a, r.rows) : jn(r.rows, a).amount;
      s += o * n;
    }
    return s;
  }
  return (r == null ? void 0 : r.mode) === "graduated" ? cn(Sn(e, t), r.rows) * i.length : Lt(e, t) * n * i.length;
}
const Ch = 5;
function Ih(e, t) {
  const n = yi(e, t.selections, t.file);
  if (!n)
    return;
  const i = ds(e, t), r = i.quantity;
  if (r <= 0 || i.unavailable)
    return;
  const s = { selections: t.selections, file: t.file, quantity: r }, a = Zl(e, s).map(({ modifier: u }) => u), o = Eh(e, a), l = /* @__PURE__ */ new Set();
  for (const { table: u } of o)
    for (const f of u.rows) {
      if (f.upTo === void 0)
        continue;
      const d = Nh(n, r, Math.floor(f.upTo) + 1);
      d !== void 0 && d > r && l.add(d);
    }
  const c = [...l].sort((u, f) => u - f).slice(0, Ch);
  for (const u of c) {
    const f = ds(e, { ...t, quantity: u });
    if (!(f.unavailable || f.unitPrice >= i.unitPrice))
      return {
        add: u - r,
        quantity: u,
        unitPrice: f.unitPrice,
        percentOff: Oh(o, r, u)
      };
  }
}
function Eh(e, t) {
  const n = [], i = e.pricing.basePrice.tiers;
  i && i.basis === "quantity" && n.push({ table: i, percent: !1 });
  for (const r of t)
    r.tiers && r.tiers.basis === "quantity" && n.push({ table: r.tiers, percent: r.type === "percent" });
  return n;
}
function Nh(e, t, n) {
  if (e.type === "quantities") {
    const s = Math.ceil((n - t) / e.step), a = t + Math.max(s, 0) * e.step;
    return e.maxTotal !== void 0 && a > e.maxTotal ? void 0 : a;
  }
  const i = Math.ceil((n - e.min) / e.step), r = e.min + Math.max(i, 0) * e.step;
  return e.max !== void 0 && r > e.max ? void 0 : r;
}
function Oh(e, t, n) {
  let i = 1, r = 1;
  for (const { table: s, percent: a } of e) {
    const o = jn(s.rows, t), l = jn(s.rows, n);
    if (!a) {
      if (o !== l)
        return;
      continue;
    }
    i *= 1 + o.amount / 100, r *= 1 + l.amount / 100;
  }
  if (!(r >= i || r >= 1))
    return Math.round((1 - r) * 1e4) / 100;
}
const Ph = /* @__PURE__ */ new Set([
  "perPage",
  "perColorPage",
  "perMonoPage"
]), Mh = /* @__PURE__ */ new Set([
  "file.pages",
  "file.colorPages",
  "file.monoPages"
]);
function Wl(e) {
  return e ? [...e.all ?? [], ...e.any ?? []].some((n) => Rs(n) ? Mh.has(n.ref) : Wl(n)) : !1;
}
function Rh(e) {
  const t = (n) => {
    var i;
    return Ph.has(n.type) || ((i = n.tiers) == null ? void 0 : i.basis) === "pages" || n.formula !== void 0 && Ls(n.formula).has("pages");
  };
  for (const n of e.sections)
    for (const i of n.fields)
      if (Wl(i.visibleWhen) || i.priceModifiers.some(t) || Yt(i) && i.options.some((r) => r.priceModifiers.some(t)))
        return !0;
  return !1;
}
const ir = "__artwork", Kl = "__artwork-section";
function Fh(e) {
  return { id: Kl, title: e, fields: [{
    id: ir,
    type: "file",
    display: "producer",
    accept: [],
    required: !1,
    priceModifiers: []
  }] };
}
function jh(e, t) {
  at(
    [() => e.schema.value, () => t.list.value],
    ([n, i]) => {
      if (!n)
        return;
      const r = n.sections.some(
        (o) => o.fields.some(
          (l) => l.type === "file" && l.id !== ir
        )
      ), s = n.sections.findIndex(
        (o) => o.id === Kl
      ), a = i.length > 0 && !r;
      a && s === -1 ? n.sections.push(Fh(i[0].label)) : !a && s !== -1 && (n.sections.splice(s, 1), e.select(ir, ""));
    },
    { immediate: !0, deep: !0 }
  );
}
function Gl(e, t, n, i = {}) {
  var a, o, l;
  const r = [], s = e.flatMap(({ fields: c }) => c).filter((c) => c.type === "file").reduce((c, u) => c + qr(u.id, t[u.id], n, i).length, 0);
  for (const { section: c, fields: u } of e) {
    const d = c.fields.filter((h) => h.type !== "info").length === 1 && ((a = c.title) == null ? void 0 : a.trim()) || void 0;
    for (const h of u) {
      if (h.type === "info")
        continue;
      const m = t[h.id];
      let g;
      if (gi(h)) {
        const k = Array.isArray(m) ? m : typeof m == "string" ? [m] : [], T = h.options.filter((A) => k.includes(A.id)).map((A) => A.label);
        g = T.length ? T.join(", ") : void 0;
      } else if (h.type === "quantities" && ((o = h.rows) != null && o.length)) {
        const k = Et(h, m);
        for (const T of h.rows) {
          const A = h.options.filter((U) => k[Xi(U.id, T.id)] !== void 0).map(
            (U) => `${U.label} × ${k[Xi(U.id, T.id)]}`
          );
          A.length && r.push({ fieldId: h.id, label: T.label, value: A.join(", ") });
        }
        continue;
      } else if (h.type === "quantities") {
        const k = Et(h, m), T = h.options.filter((A) => k[A.id] !== void 0).map((A) => `${A.label} × ${k[A.id]}`);
        g = T.length ? T.join(", ") : void 0;
      } else if (h.type === "file") {
        const k = qr(h.id, m, n, i).map(
          (T) => T.fileName ?? i.designName ?? T.fileId
        );
        g = k.length ? k.join(", ") : void 0;
      } else if (vt(m))
        g = `${m.w} × ${m.h} ${m.unit}`;
      else if (h.type === "quantity" && m !== void 0 && m !== "") {
        const k = pi(h, m), T = (l = h.unit) == null ? void 0 : l.trim();
        g = T ? `${k} ${T}` : String(k);
      } else m !== void 0 && m !== "" && (g = String(m));
      if (g !== void 0 && r.push({
        fieldId: h.id,
        /* An unlabeled quantity is common (the stepper explains
           itself on the page) — never show its internal id. */
        label: h.label || /* The designer's own slot is titled with its button
        ("Design fortsetzen" once saved) — no cart label. */
        (h.id === ir ? i.artworkLabel ?? "Design" : void 0) || d || (Fn(h) ? i.quantityLabel ?? "Quantity" : h.id),
        value: g
      }), h.type === "file" && i.fileLinkLabel && g !== void 0) {
        const k = qr(h.id, m, n, i);
        for (const T of k) {
          const A = Lh(T);
          A && r.push({
            fieldId: h.id,
            label: s > 1 ? `${i.fileLinkLabel} (${T.fileName ?? T.fileId})` : i.fileLinkLabel,
            value: A
          });
        }
      }
    }
  }
  return qh(r);
}
function qr(e, t, n, i) {
  var o, l;
  const r = (o = i.uploads) == null ? void 0 : o[e];
  if (r != null && r.length)
    return r;
  const s = Array.isArray(t) ? t : typeof t == "string" && t ? [t] : [], a = (l = i.records) == null ? void 0 : l[e];
  return a && s.includes(a.fileId) ? [a] : n && s.includes(n.fileId) ? [n] : [];
}
function qh(e) {
  const t = /* @__PURE__ */ new Map();
  return e.map((n) => {
    const i = (t.get(n.label) ?? 0) + 1;
    return t.set(n.label, i), i === 1 ? n : { ...n, label: `${n.label} (${i})` };
  });
}
function Lh(e) {
  var n;
  const t = (n = e == null ? void 0 : e.raw) == null ? void 0 : n.downloadUrl;
  return typeof t == "string" && t.startsWith("https://") ? t : void 0;
}
async function zh(e) {
  const t = await e.text().catch(() => "");
  let n = "";
  try {
    const i = JSON.parse(t);
    n = typeof i.error == "string" ? i.error.trim() : "";
  } catch {
    n = "";
  }
  return n ? /[.!?]$/.test(n) ? n : `${n}.` : (console.warn("[print-configurator] upload refused:", e.status, t), "");
}
async function Dh(e, t, n) {
  const i = n ? await Uh(n) : void 0, r = await fetch(e, {
    method: "POST",
    headers: {
      "Content-Type": "application/json"
    },
    body: JSON.stringify({
      token: i,
      fileName: t.name,
      fileSize: t.size,
      contentType: t.type
    })
  });
  if (!r.ok)
    throw new Error(await zh(r));
  const { url: s, fields: a, fileId: o, downloadUrl: l } = await r.json(), c = new FormData();
  for (const [f, d] of Object.entries(a))
    c.append(f, d);
  c.append("file", t);
  const u = await fetch(s, {
    method: "POST",
    body: c
  });
  if (!u.ok)
    throw console.warn("[print-configurator] storage refused the upload:", u.status, await u.text().catch(() => "")), new Error("");
  return {
    fileId: o ?? crypto.randomUUID(),
    fileName: t.name,
    fileSizeBytes: t.size,
    // Only a real web link: it ends up as a clickable link on the order.
    ...typeof l == "string" && /^https:\/\//.test(l) ? { downloadUrl: l } : {}
  };
}
function Uh(e) {
  return new Promise((t, n) => {
    const i = new URL(e, window.location.href).origin;
    let r = document.getElementById("turnstile-challenge-iframe"), s = !1;
    r ? r.dataset.ready === "true" && (s = !0) : (r = document.createElement("iframe"), r.id = "turnstile-challenge-iframe", r.src = e, r.style.position = "fixed", r.style.top = "50%", r.style.left = "50%", r.style.transform = "translate(-50%, -50%)", r.style.width = "300px", r.style.height = "100px", r.style.border = "none", r.style.opacity = "0", r.style.zIndex = "-9999", r.style.pointerEvents = "none", document.body.appendChild(r));
    const a = (u) => {
      u.origin !== i || u.source !== (r == null ? void 0 : r.contentWindow) || u.data && typeof u.data == "object" && (u.data.type === "challenge-ready" ? (s = !0, r && (r.dataset.ready = "true"), c()) : u.data.type === "challenge-success" ? (l(), t(u.data.token)) : u.data.type === "challenge-error" && (l(), n(new Error(u.data.error || "Turnstile challenge failed"))));
    }, o = setTimeout(() => {
      l(), n(new Error("Turnstile challenge timed out"));
    }, 6e4);
    function l() {
      window.removeEventListener("message", a), clearTimeout(o), r && (r.style.opacity = "0", r.style.zIndex = "-9999", r.style.pointerEvents = "none");
    }
    window.addEventListener("message", a);
    const c = () => {
      var u;
      r && (r.style.opacity = "1", r.style.zIndex = "999999", r.style.pointerEvents = "auto"), (u = r.contentWindow) == null || u.postMessage({ type: "execute-challenge" }, i);
    };
    s && c();
  });
}
async function Vh(e, t) {
  if (!e.endpoint)
    throw new Error(`Provider "${e.id}" has no endpoint for pull mode.`);
  const n = `${e.endpoint.replace(/\/$/, "")}/${encodeURIComponent(t)}`, i = await fetch(n);
  if (!i.ok)
    throw new Error(`Metadata fetch failed: ${i.status}`);
  return zs.parse(await i.json());
}
async function Bh(e, t, n = {}) {
  const i = n.intervalMs ?? 1500, r = n.maxAttempts ?? 20;
  let s = {
    version: "1.0",
    fileId: t,
    source: e.id,
    status: "pending",
    issues: []
  };
  for (let a = 0; a < r; a++) {
    try {
      if (s = await Vh(e, t), s.status === "ready" || s.status === "failed")
        return s;
    } catch {
    }
    await Hh(i);
  }
  return s;
}
function Hh(e) {
  return new Promise((t) => setTimeout(t, e));
}
function Zh(e) {
  const t = { ...e }, n = /* @__PURE__ */ Re(null), i = K(
    () => {
      var M;
      return n.value ? Ef(n.value, (M = t.locale) == null ? void 0 : M.call(t)) : null;
    }
  ), r = /* @__PURE__ */ Re(!1), s = /* @__PURE__ */ Re(null), a = /* @__PURE__ */ Re(!1), o = /* @__PURE__ */ ut({}), l = /* @__PURE__ */ Re(!1), c = /* @__PURE__ */ ut({}), u = /* @__PURE__ */ ut({}), f = /* @__PURE__ */ Re(void 0), d = /* @__PURE__ */ ut({}), h = /* @__PURE__ */ ut({}), m = /* @__PURE__ */ new Map();
  let g = 0;
  function k(M) {
    const X = c[M];
    return u[M] ?? (X != null && X.length ? X[X.length - 1] : void 0);
  }
  const T = K({
    get: () => {
      const M = i.value ? Zf(i.value) : void 0;
      return M ? k(M.id) : f.value;
    },
    set: (M) => {
      f.value = M;
    }
  });
  function A() {
    const M = [...Object.values(c).flat(), ...Object.values(u)];
    return M[M.length - 1];
  }
  function U(M, X) {
    const fe = c[M];
    fe != null && fe.some((ye) => ye.fileId === X.fileId) && (c[M] = fe.map((ye) => ye.fileId === X.fileId ? X : ye));
  }
  const j = K(
    () => i.value ? Bl(i.value, o, T.value) : 1
  ), C = K(() => ({
    selections: o,
    file: T.value,
    quantity: j.value
  }));
  async function I() {
    r.value = !0, s.value = null, a.value = !1;
    try {
      if (t.inlineConfig)
        n.value = Wa(t.inlineConfig);
      else if (t.configUrl) {
        const M = await fetch(t.configUrl);
        if (M.status === 404 || M.status === 403) {
          a.value = !0;
          return;
        }
        if (!M.ok)
          throw new Error(`Config load failed: ${M.status}`);
        n.value = Wa(await M.json());
      } else
        throw new Error("No config-url or inline config provided.");
      Wh(n.value, o);
    } catch (M) {
      s.value = M instanceof Error ? M.message : String(M);
    } finally {
      r.value = !1;
    }
  }
  async function b(M) {
    Object.assign(t, M);
    for (const X of Object.keys(o))
      delete o[X];
    for (const X of Object.keys(c))
      delete c[X];
    for (const X of Object.keys(u))
      delete u[X];
    f.value = void 0, await I();
  }
  const S = K(() => {
    const M = i.value;
    return M ? M.sections.map((X) => ({
      section: X,
      fields: X.fields.filter(
        (fe) => Bs(M, fe, C.value)
      )
    })).filter((X) => X.fields.length > 0) : [];
  }), q = K(
    () => S.value.flatMap((M) => M.fields)
  ), B = K(() => i.value ? ds(i.value, {
    selections: o,
    file: T.value
  }) : null), me = K(() => {
    if (!i.value)
      return;
    const M = yi(i.value, o, T.value);
    if (M != null && M.nextBreakHint)
      return Ih(i.value, { selections: o, file: T.value });
  });
  function we(M, X) {
    var ye;
    const fe = (ye = i.value) == null ? void 0 : ye.sections.flatMap((We) => We.fields).find((We) => We.id === M);
    (fe == null ? void 0 : fe.type) === "quantity" && typeof X == "number" ? o[M] = pi(fe, X) : (fe == null ? void 0 : fe.type) === "quantities" ? o[M] = Et(fe, X) : o[M] = X;
  }
  function $(M, X) {
    if (M.type !== "select-many") {
      we(M.id, X);
      return;
    }
    const fe = o[M.id], ye = Array.isArray(fe) ? [...fe] : [], We = ye.indexOf(X);
    if (We >= 0)
      ye.splice(We, 1);
    else {
      if (M.maxSelect !== void 0 && ye.length >= M.maxSelect)
        return;
      ye.push(X);
    }
    o[M.id] = ye;
  }
  function L(M) {
    var ye;
    const X = c[M.id] ?? [], fe = M.type === "file" ? as(M) : 1;
    o[M.id] = fe > 1 ? X.map((We) => We.fileId) : ((ye = X[0]) == null ? void 0 : ye.fileId) ?? "";
  }
  async function te(M, X) {
    var We;
    if (delete h[M.id], !t.uploadEndpoint) {
      h[M.id] = "No upload endpoint configured.";
      return;
    }
    const fe = M.type === "file" ? as(M) : 1;
    if (fe > 1 && (((We = c[M.id]) == null ? void 0 : We.length) ?? 0) + (d[M.id] ?? 0) >= fe)
      return;
    l.value = !0, d[M.id] = (d[M.id] ?? 0) + 1;
    const ye = ++g;
    try {
      let pt;
      try {
        pt = await Dh(t.uploadEndpoint, X, t.turnstileUrl);
      } catch (Ye) {
        h[M.id] = Ye instanceof Error && !(Ye instanceof TypeError) ? Ye.message : "";
        return;
      }
      const yn = {
        version: "1.0",
        fileId: pt.fileId,
        source: "uploader",
        status: "ready",
        fileName: pt.fileName,
        fileSizeBytes: pt.fileSizeBytes,
        issues: [],
        ...pt.downloadUrl ? { raw: { downloadUrl: pt.downloadUrl } } : {}
      };
      m.set(yn.fileId, ye), c[M.id] = fe > 1 ? [...c[M.id] ?? [], yn].sort(
        (Ye, Ln) => (m.get(Ye.fileId) ?? 0) - (m.get(Ln.fileId) ?? 0)
      ) : [yn], f.value = yn, L(M);
      const Ot = t.provider;
      if (Ot && Ot.mode === "pull")
        try {
          const Ye = await Bh(Ot, pt.fileId);
          U(M.id, Ye), f.value = Ye;
        } catch (Ye) {
          console.warn("[print-configurator] file analysis failed:", Ye);
        }
    } finally {
      d[M.id] = Math.max(0, (d[M.id] ?? 1) - 1), l.value = Object.values(d).some((pt) => pt > 0);
    }
  }
  function J(M, X) {
    var ye;
    delete h[M.id];
    const fe = c[M.id] ?? [];
    c[M.id] = fe.filter((We) => We.fileId !== X), L(M), ((ye = f.value) == null ? void 0 : ye.fileId) === X && (f.value = A());
  }
  function he(M) {
    for (const X of Object.keys(c))
      U(X, M);
    for (const [X, fe] of Object.entries(u))
      fe.fileId === M.fileId && (u[X] = M);
    (!f.value || f.value.fileId === M.fileId) && (f.value = M);
  }
  function ge(M, X) {
    if (X === void 0) {
      f.value = M;
      return;
    }
    const fe = u[X];
    if (M) {
      u[X] = M, f.value = M;
      return;
    }
    delete u[X], (!f.value || fe && f.value.fileId === fe.fileId) && (f.value = A());
  }
  return {
    schema: i,
    source: n,
    loading: r,
    error: s,
    unconfigured: a,
    selections: o,
    quantity: j,
    file: T,
    fileAnalyzing: l,
    uploads: c,
    records: u,
    uploading: d,
    uploadErrors: h,
    evalCtx: C,
    visibleSections: S,
    visibleFields: q,
    price: B,
    nextBreak: me,
    /** The connected data-feed provider config, if any. */
    get provider() {
      return t.provider;
    },
    load: I,
    reload: b,
    select: we,
    toggle: $,
    handleFile: te,
    removeUpload: J,
    feedMetadata: he,
    setFile: ge,
    fieldFile: k
  };
}
function Wh(e, t) {
  for (const n of e.sections)
    for (const i of n.fields)
      if (t[i.id] === void 0)
        switch (i.type) {
          case "select-one": {
            const r = i.options.find((s) => s.default);
            r && (t[i.id] = r.id);
            break;
          }
          case "select-many": {
            const r = i.options.filter((s) => s.default).map((s) => s.id);
            r.length > 0 && (t[i.id] = r);
            break;
          }
          case "quantity":
            t[i.id] = i.defaultValue;
            break;
          case "quantities":
            t[i.id] = {};
            break;
          case "number":
            i.defaultValue !== void 0 && (t[i.id] = i.defaultValue);
            break;
          case "dimensions":
            i.defaultValue && (t[i.id] = {
              ...i.defaultValue,
              unit: i.defaultUnit
            });
            break;
        }
}
function Kh() {
  const e = /* @__PURE__ */ ut(/* @__PURE__ */ new Map()), t = K(
    () => Array.from(e, ([s, a]) => ({ key: s, message: a.message }))
  ), n = K(() => e.size > 0);
  function i(s, a) {
    const o = e.get(s);
    o && o.message === a || e.set(s, { message: a });
  }
  function r(s) {
    e.delete(s);
  }
  return { list: t, held: n, add: i, release: r };
}
const fs = 1, Hn = "[print-configurator]";
function Gh(e) {
  const { host: t, cfg: n, validation: i, holds: r, producers: s } = e;
  function a($) {
    return $ === void 0 ? $ : JSON.parse(JSON.stringify($));
  }
  const o = K(() => !n.schema.value || !n.price.value ? null : {
    apiVersion: fs,
    selections: a({ ...n.selections }),
    quantity: n.quantity.value,
    price: a(n.price.value),
    file: n.file.value ? a(n.file.value) : null,
    files: c(),
    holds: r.list.value,
    /* "Would submit() pass right now?" — holds block submit, so they
       factor in even though they do not mark any field invalid. */
    valid: i.valid.value && !r.held.value,
    hidden: l()
  });
  function l() {
    const $ = n.schema.value;
    if (!$)
      return [];
    const L = new Set(n.visibleFields.value.map((te) => te.id));
    return A($).filter((te) => !L.has(te.id)).map((te) => te.id);
  }
  function c() {
    const $ = {}, L = n.schema.value;
    if (!L)
      return $;
    for (const te of A(L)) {
      const J = te.type === "file" ? n.fieldFile(te.id) : void 0;
      J && ($[te.id] = a(J));
    }
    return $;
  }
  let u = null, f = !1;
  function d($, L) {
    if (!$)
      return ["selections", "quantity", "price", "file", "files", "holds", "valid", "hidden"];
    const te = [], J = /* @__PURE__ */ new Set([
      ...Object.keys($.selections),
      ...Object.keys(L.selections)
    ]);
    for (const he of J)
      Rt($.selections[he], L.selections[he]) || te.push(`selections.${he}`);
    return $.quantity !== L.quantity && te.push("quantity"), Rt($.price, L.price) || te.push("price"), Rt($.file, L.file) || te.push("file"), Rt($.files, L.files) || te.push("files"), Rt($.holds, L.holds) || te.push("holds"), $.valid !== L.valid && te.push("valid"), Rt($.hidden, L.hidden) || te.push("hidden"), te;
  }
  let h = null;
  function m($) {
    h = ($ == null ? void 0 : $.source) ?? "api";
  }
  function g() {
    qn(() => {
      h = null;
    });
  }
  at(o, ($) => {
    if (!f || !$)
      return;
    const L = d(u, $), te = h ?? "user";
    u = $, L.length !== 0 && k("change", { ...$, source: te, changed: L });
  });
  function k($, L) {
    t == null || t.dispatchEvent(
      new CustomEvent($, { detail: L, bubbles: !0, composed: !0 })
    );
  }
  function T() {
    u = o.value, f = !0, u && k("ready", {
      ...u,
      source: "user"
    });
  }
  function A($) {
    return $.sections.flatMap((L) => L.fields);
  }
  function U($) {
    const L = n.schema.value;
    if (!L)
      return null;
    const te = A(L);
    return te.find((J) => J.id === $) ?? te.find((J) => J.role === $) ?? /* Several quantity fields may exist (one per paper group, say);
    "the quantity field" is the one currently in play. */
    ($ === "quantity" ? yi(L, n.selections, n.file.value) : void 0) ?? te.find(
      (J) => ($ === "quantity" || $ === "dimensions" || $ === "file") && J.type === $
    ) ?? null;
  }
  function j($, L) {
    switch ($.type) {
      case "select-one":
        return typeof L == "string" && $.options.some((te) => te.id === L);
      case "select-many":
        return Array.isArray(L) && L.every(
          (te) => typeof te == "string" && $.options.some((J) => J.id === te)
        );
      case "quantity":
      case "number":
        return typeof L == "number" && Number.isFinite(L);
      case "quantities": {
        const te = new Set(Fs($).map((J) => J.key));
        return typeof L == "object" && L !== null && !Array.isArray(L) && Object.entries(L).every(
          ([J, he]) => te.has(J) && typeof he == "number" && Number.isFinite(he) && he >= 0
        );
      }
      case "text":
        return typeof L == "string";
      case "dimensions":
        return typeof L == "object" && L !== null && !Array.isArray(L) && Number.isFinite(L.w) && Number.isFinite(L.h);
      default:
        return !1;
    }
  }
  function C($, L) {
    const te = n.schema.value, J = te ? A(te).find((he) => he.id === $) : null;
    return J ? j(J, L) ? Rt(n.selections[$], L) ? !1 : (n.select($, L), i.touch($), !0) : (console.warn(
      `${Hn} setSelection: invalid value for "${$}" (${J.type})`,
      L
    ), !1) : (console.warn(`${Hn} setSelection: unknown field "${$}"`), !1);
  }
  function I($, L, te) {
    m(te), C($, L), g();
  }
  function b($, L) {
    if (typeof $ != "object" || $ === null) {
      console.warn(`${Hn} setSelections: expected an object map`);
      return;
    }
    m(L);
    for (const [te, J] of Object.entries($))
      C(te, J);
    g();
  }
  function S($) {
    const L = n.schema.value;
    if (!L)
      return null;
    const te = A(L).filter((J) => J.type === "file");
    if ($ && s.has($)) {
      const J = s.fieldOf($);
      return (J ? te.find((ge) => ge.id === J) : void 0) ?? Al(L) ?? null;
    }
    return te.find((J) => J.type === "file" && J.display !== "producer") ?? te[0] ?? null;
  }
  function q($, L) {
    !$ || n.selections[$.id] === L || (n.select($.id, L), i.touch($.id));
  }
  function B($, L) {
    if ($ === null) {
      const X = S(L == null ? void 0 : L.source), fe = X ? !Yh(n.selections[X.id]) : !1;
      if ((X ? n.fieldFile(X.id) : n.file.value) === void 0 && !fe)
        return;
      m(L), n.setFile(void 0, X == null ? void 0 : X.id), q(X, ""), g();
      return;
    }
    const te = zs.safeParse({
      version: "1.0",
      source: "custom",
      status: "ready",
      issues: [],
      ...$
    });
    if (!te.success) {
      console.warn(`${Hn} setFile: invalid file record`, te.error.issues);
      return;
    }
    const J = S(te.data.source), he = J ? n.fieldFile(J.id) : n.file.value, ge = Rt(he, te.data), M = !J || n.selections[J.id] === te.data.fileId;
    ge && M || (m(L), ge || n.setFile(te.data, J == null ? void 0 : J.id), q(J, te.data.fileId), g());
  }
  function me($, L) {
    if (typeof $ != "string" || $ === "") {
      console.warn(`${Hn} addHold: a non-empty string key is required`);
      return;
    }
    m(L), r.add($, L == null ? void 0 : L.message), g();
  }
  function we($, L) {
    m(L), r.release($), g();
  }
  return {
    notifyReady: T,
    /* Accessor properties, NOT computed refs: the element wrapper reads
               exposed[key] per property access, so a getter hands out a FRESH
               clone every time — a partner script mutating its copy can never
               corrupt the widget or a later reader. (A computed would cache one
               clone and serve the mutated object back.)
    
               CONSUMERS MUST PASS THIS OBJECT THROUGH AS-IS: spreading it
               (`{...exposed}`) evaluates the getters ONCE at spread time and
               freezes state/schema at their pre-load nulls — which is exactly
               how the first defineExpose({...}) shipped broken. */
    exposed: {
      get state() {
        return o.value ? a(o.value) : null;
      },
      get schema() {
        return n.schema.value ? a(n.schema.value) : null;
      },
      field($) {
        const L = U($);
        return L ? a(L) : null;
      },
      setSelection: I,
      setSelections: b,
      setFile: B,
      addHold: me,
      releaseHold: we,
      /* Producer registry (docs/printapp-integration-v1.md). Not part
         of `state`: a producer is an offer available on the page, not
         an answer the customer has given, and nothing about the
         configuration changes when one appears. */
      registerProducer($, L) {
        s.register($, L);
      },
      unregisterProducer($) {
        s.unregister($);
      },
      /** Push-mode provider feed (pre-Page-API method, kept). */
      feedMetadata($) {
        n.feedMetadata($);
      },
      apiVersion: fs
    }
  };
}
function Yh(e) {
  return e === void 0 || e === "";
}
function Rt(e, t) {
  if (e === t)
    return !0;
  if (typeof e != "object" || typeof t != "object" || e === null || t === null || Array.isArray(e) !== Array.isArray(t))
    return !1;
  const n = Object.keys(e), i = Object.keys(t);
  return n.length !== i.length ? !1 : n.every(
    (r) => Rt(
      e[r],
      t[r]
    )
  );
}
const Xa = "[print-configurator]", ps = 10;
function Qh(e) {
  const t = /* @__PURE__ */ ut(/* @__PURE__ */ new Map()), n = K(
    () => Array.from(t.values()).sort((c, u) => c.order - u.order)
  );
  function i(c, u) {
    if (typeof c != "string" || c === "") {
      console.warn(`${Xa} registerProducer: a non-empty string id is required`);
      return;
    }
    const f = u == null ? void 0 : u.label;
    if (typeof f != "string" || f === "") {
      console.warn(`${Xa} registerProducer: "${c}" needs a label`);
      return;
    }
    t.set(c, {
      id: c,
      label: f,
      description: u.description,
      /* Default behind the built-in upload: the merchant's own file is
         the expected answer, an alternative producer is the offer. */
      order: Number.isFinite(u.order) ? Number(u.order) : ps + 10,
      fieldId: u.fieldId
    });
  }
  function r(c) {
    t.delete(c);
  }
  function s(c) {
    return t.has(c);
  }
  function a(c) {
    var u;
    return (u = t.get(c)) == null ? void 0 : u.fieldId;
  }
  function o(c, u) {
    return n.value.filter(
      (f) => f.fieldId ? f.fieldId === c : u
    );
  }
  function l(c, u) {
    var f;
    t.has(c) && ((f = e.host) == null || f.dispatchEvent(
      new CustomEvent("producer", {
        detail: {
          apiVersion: fs,
          producer: c,
          fieldId: u,
          source: "user"
        },
        bubbles: !0,
        composed: !0
      })
    ));
  }
  return { list: n, register: i, unregister: r, has: s, fieldOf: a, forField: o, activate: l };
}
function Jh(e, t, n) {
  const i = K(() => {
    var f;
    const o = e.schema.value, l = t(), c = {};
    if (!o || !l)
      return c;
    const u = new Map(
      (((f = e.source.value) == null ? void 0 : f.sections) ?? []).flatMap((d) => d.fields.map((h) => [h.id, h]))
    );
    for (const d of o.sections)
      for (const h of d.fields) {
        const m = u.get(h.id), g = Ba(h, l) ?? (m && m !== h ? Ba(m, l) : void 0);
        g !== void 0 && (c[h.id] = g);
      }
    return c;
  }), r = K(() => new Set(Object.keys(i.value))), s = K(() => {
    const o = r.value;
    return o.size === 0 ? e.visibleSections.value : e.visibleSections.value.map((l) => ({
      section: l.section,
      fields: l.fields.filter((c) => !o.has(c.id))
    })).filter((l) => l.fields.length > 0);
  });
  function a() {
    const o = {};
    for (const [l, c] of Object.entries(i.value))
      e.selections[l] !== c && (o[l] = c);
    Object.keys(o).length > 0 && n(o);
  }
  return at(i, () => {
    e.schema.value && a();
  }), { boundIds: r, shownSections: s, apply: a };
}
function Xh(e) {
  let t = e;
  if (typeof t == "string") {
    if (t.trim() === "")
      return null;
    try {
      t = JSON.parse(t);
    } catch {
      return null;
    }
  }
  if (typeof t != "object" || t === null || Array.isArray(t))
    return null;
  const n = {};
  for (const [i, r] of Object.entries(t))
    typeof r == "string" && (n[i] = r);
  return Object.keys(n).length > 0 ? n : null;
}
const em = /* @__PURE__ */ new Set([
  "left",
  "right",
  "left_space",
  "right_space"
]);
function tm(e) {
  if (!e)
    return;
  let t = e;
  if (typeof e == "string")
    try {
      t = JSON.parse(e);
    } catch {
      return;
    }
  if (!t || typeof t != "object" || Array.isArray(t))
    return;
  const n = t;
  if (typeof n.symbol != "string")
    return;
  const i = { symbol: n.symbol };
  return typeof n.position == "string" && em.has(n.position) && (i.position = n.position), typeof n.decimals == "number" && Number.isInteger(n.decimals) && n.decimals >= 0 && n.decimals <= 8 && (i.decimals = n.decimals), typeof n.thousandSeparator == "string" && (i.thousandSeparator = n.thousandSeparator), typeof n.decimalSeparator == "string" && (i.decimalSeparator = n.decimalSeparator), i;
}
function Zs(e) {
  if (!e)
    return;
  const t = e.trim().replace(/_/g, "-");
  if (t !== "")
    try {
      return Intl.getCanonicalLocales(t)[0];
    } catch {
      return;
    }
}
function nm(e, t, n, i) {
  if (i)
    return im(e, i);
  try {
    return new Intl.NumberFormat(Zs(n) ?? "en", {
      style: "currency",
      currency: t
    }).format(e);
  } catch {
    return `${t} ${e.toFixed(2)}`;
  }
}
function im(e, t) {
  const n = t.decimals ?? 2, i = e < 0, r = Math.abs(e).toFixed(n), [s = "0", a] = r.split("."), o = s.replace(/\B(?=(\d{3})+(?!\d))/g, t.thousandSeparator ?? ","), l = a !== void 0 ? `${o}${t.decimalSeparator ?? "."}${a}` : o, c = i ? "-" : "";
  switch (t.position ?? "left") {
    case "right":
      return `${c}${l}${t.symbol}`;
    case "left_space":
      return `${c}${t.symbol} ${l}`;
    case "right_space":
      return `${c}${l} ${t.symbol}`;
    default:
      return `${c}${t.symbol}${l}`;
  }
}
function eo(e) {
  var t, n;
  return ((n = (t = Zs(e ?? void 0)) == null ? void 0 : t.split("-")[0]) == null ? void 0 : n.toLowerCase()) || void 0;
}
const Yl = {
  "state.loading": "Loading options…",
  "summary.title": "Summary",
  "summary.basePrice": "Base price",
  "summary.setupFee": "Setup fee",
  "summary.minimumAdjustment": "Minimum order adjustment",
  "summary.total": "Total",
  "summary.unitPrice": "{quantity} × {unitPrice}",
  "summary.unavailable": "This combination is currently unavailable.",
  /** A formula price rule has no price for this size or quantity. */
  "summary.unpriceable": "This size can't be priced online. Please contact us.",
  /** The next quantity break, under the total (opt-in per quantity field). */
  "summary.nextBreakPercent": "Add {count} more to get {percent}% off",
  "summary.nextBreakPrice": "Add {count} more for {unitPrice} each",
  "summary.issues": "{count} options need attention",
  "summary.addToCart": "Add to cart",
  /*
   * Tax breakdown (display only — see src/tax.ts). `{tax}` is the store's
   * tax name or "tax.name"; `{rate}` is the rate in the page locale's
   * number format. Translations may drop `{tax}` where the language has a
   * fixed term ("Total HT" / "Total TTC").
   */
  "summary.totalNet": "Total excl. {tax}",
  "summary.tax": "{tax} ({rate}%)",
  "summary.totalGross": "Total incl. {tax}",
  "summary.taxIncluded": "Includes {tax} ({rate}%): {amount}",
  /** Default tax name when the store gives none. */
  "tax.name": "VAT",
  "recap.empty": "Your choices will appear here.",
  "wizard.back": "Back",
  "wizard.continue": "Continue",
  "choice.placeholder": "Choose {label}…",
  "choice.placeholderBare": "Choose…",
  /** Accessible name of an ⓘ tooltip button; {label} is the field or option. */
  "tip.label": "More about {label}",
  "tip.labelBare": "More information",
  "quantity.label": "Quantity",
  "stepper.decrease": "Decrease {label}",
  "stepper.increase": "Increase {label}",
  /** Under a count-per-option grid; {count} may carry the unit: "10 shirts". */
  "quantities.total": "Total: {count}",
  "dimensions.width": "Width",
  "dimensions.height": "Height",
  "dimensions.unit": "Unit",
  "upload.drop": "Drop your file here or click to browse",
  "upload.replace": "Click or drop to replace",
  "upload.analyzing": "Analyzing…",
  "upload.secureLoading": "Loading secure upload…",
  "upload.unavailable": "Upload is unavailable",
  "upload.retry": "Retry",
  /** A picked or dropped file the field's "Accepted types" rule out. */
  "upload.wrongType": "Accepted file types: {formats}",
  /* A multi-file upload field: its limit under the dropzone, the zone's
     title once files are in, and what a drop past the limit hears. */
  "upload.limit": "Up to {max} files",
  "upload.addMore": "Drop more files or click to add",
  "upload.tooMany": "You can add up to {max} files.",
  /** The upload itself failed; {reason} is the server's sentence, or empty. */
  "upload.failed": "This file couldn't be uploaded. {reason}",
  /** Label of the file's download link on the cart line and order. */
  "upload.downloadLink": "Download file",
  "artwork.or": "or",
  "artwork.change": "Change",
  "artwork.remove": "Remove",
  /** Shown for a producer-made design that carries no name of its own. */
  "artwork.designName": "Your design",
  "artwork.label": "Design",
  "artwork.pageCount": "{count} pages",
  "artwork.pageCountOne": "1 page",
  "validation.design": "Please create your design.",
  "validation.file": "Please upload a file.",
  "validation.text": "Please fill this in.",
  "validation.size": "Please enter a size.",
  "validation.number": "Please enter a value.",
  "validation.choice": "Please make a selection.",
  "validation.minSelect": "Choose at least {min}.",
  "validation.maxSelect": "Choose at most {max}.",
  "validation.width": "Width must be between {min} and {max} {unit}.",
  "validation.height": "Height must be between {min} and {max} {unit}.",
  "validation.range": "Enter a value between {min} and {max}.",
  "validation.minTotal": "Choose at least {min} in total.",
  "validation.maxTotal": "Choose at most {max} in total."
}, rm = {
  base: "summary.basePrice",
  "setup-fee": "summary.setupFee",
  "adjustment:minimum": "summary.minimumAdjustment"
};
function sm(e, t) {
  const n = rm[t.sourceId];
  return n ? e(n) : t.label;
}
function am(e, t) {
  return t ? e.replace(
    /\{(\w+)\}/g,
    (n, i) => i in t ? String(t[i]) : n
  ) : e;
}
function Ql(e) {
  const t = () => typeof e == "function" ? e() : e;
  return {
    t(n, i) {
      var a;
      const r = (a = t()) == null ? void 0 : a[n], s = typeof r == "string" && r !== "" ? r : Yl[n];
      return am(s, i);
    }
  };
}
function om(e) {
  if (!e)
    return;
  let t = e;
  if (typeof e == "string")
    try {
      t = JSON.parse(e);
    } catch {
      return;
    }
  if (!t || typeof t != "object" || Array.isArray(t))
    return;
  const n = {};
  for (const [i, r] of Object.entries(t))
    i in Yl && typeof r == "string" && (n[i] = r);
  return n;
}
const Ws = Ql(), Jl = Symbol("print-configurator-strings");
function lt() {
  return en(Jl, Ws);
}
function lm(e, t, n, i = Ws.t) {
  const r = /* @__PURE__ */ ut(/* @__PURE__ */ new Set()), s = { value: !1 }, a = K(() => {
    const d = [];
    for (const h of e.value) {
      const m = cm(h, t, i);
      m && d.push({ fieldId: h.id, message: m });
    }
    return d;
  }), o = K(
    () => {
      var d;
      return a.value.length === 0 && !(((d = n.value) == null ? void 0 : d.unavailable) ?? !1);
    }
  );
  function l(d) {
    var h;
    if (!(!r.has(d) && !s.value))
      return (h = a.value.find((m) => m.fieldId === d)) == null ? void 0 : h.message;
  }
  function c(d) {
    r.add(d);
  }
  function u() {
    s.value = !0;
    for (const d of e.value)
      r.add(d.id);
    return a.value;
  }
  function f() {
    r.clear(), s.value = !1;
  }
  return { issues: a, valid: o, errorFor: l, touch: c, touchAll: u, reset: f };
}
function cm(e, t, n = Ws.t) {
  const i = t[e.id];
  if (e.type === "quantities") {
    const s = Hs(Et(e, i));
    return s < e.minTotal ? n("validation.minTotal", { min: e.minTotal }) : e.maxTotal !== void 0 && s > e.maxTotal ? n("validation.maxTotal", { max: e.maxTotal }) : void 0;
  }
  const r = i === void 0 || i === "" || Array.isArray(i) && i.length === 0;
  if (e.required && e.type !== "info" && r)
    switch (e.type) {
      case "file":
        return e.display === "producer" ? n("validation.design") : n("validation.file");
      case "text":
        return n("validation.text");
      case "dimensions":
        return n("validation.size");
      case "number":
      case "quantity":
        return n("validation.number");
      default:
        return n("validation.choice");
    }
  if (e.type === "select-many" && Array.isArray(i)) {
    if (i.length < e.minSelect)
      return n("validation.minSelect", { min: e.minSelect });
    if (e.maxSelect !== void 0 && i.length > e.maxSelect)
      return n("validation.maxSelect", { max: e.maxSelect });
  }
  if (e.type === "dimensions" && vt(i)) {
    const s = to(i.unit) / to(e.defaultUnit), a = i.w * s, o = i.h * s;
    if (e.minW !== void 0 && a < e.minW || e.maxW !== void 0 && a > e.maxW)
      return n("validation.width", {
        min: e.minW ?? 0,
        max: e.maxW ?? "∞",
        unit: e.defaultUnit
      });
    if (e.minH !== void 0 && o < e.minH || e.maxH !== void 0 && o > e.maxH)
      return n("validation.height", {
        min: e.minH ?? 0,
        max: e.maxH ?? "∞",
        unit: e.defaultUnit
      });
  }
  if (e.type === "number" && typeof i == "number" && (e.min !== void 0 && i < e.min || e.max !== void 0 && i > e.max))
    return n("validation.range", { min: e.min ?? "−∞", max: e.max ?? "∞" });
}
function to(e) {
  switch (e) {
    case "mm":
      return 1;
    case "cm":
      return 10;
    case "in":
      return 25.4;
  }
}
function um(e, t, n) {
  if (e !== "exclusive" && e !== "inclusive")
    return;
  const r = (typeof t == "number" ? String(t) : typeof t == "string" ? t : "").trim().replace(/\s*%$/, "").replace(",", ".");
  if (!/^\d+(\.\d+)?$/.test(r))
    return;
  const s = Number(r);
  if (!(s > 0 && s < 100))
    return;
  const a = typeof n == "string" ? n.trim() : "";
  return { mode: e, rate: s, ...a ? { name: a } : {} };
}
function wn(e, t) {
  const n = 10 ** t;
  return Math.round((e + Math.sign(e) * Number.EPSILON * Math.abs(e)) * n) / n;
}
function dm(e, t, n) {
  const i = Pl(t), r = n.rate / 100;
  if (n.mode === "exclusive") {
    const o = wn(e, i), l = wn(o * r, i);
    return { net: o, tax: l, gross: wn(o + l, i) };
  }
  const s = wn(e, i), a = wn(s - s / (1 + r), i);
  return { net: wn(s - a, i), tax: a, gross: s };
}
function no(e, t) {
  try {
    return new Intl.NumberFormat(Zs(t) ?? "en", {
      maximumFractionDigits: 3
    }).format(e);
  } catch {
    return String(e);
  }
}
function yr(e, t) {
  var i;
  const n = (i = e == null ? void 0 : e.closest) == null ? void 0 : i.call(e, '[role="radiogroup"], [role="group"]');
  n && qn(() => {
    for (const r of n.querySelectorAll("[data-choice-id]"))
      if (r.dataset.choiceId === t) {
        r.focus();
        return;
      }
  });
}
function br(e, t) {
  function n() {
    const i = e(), r = t(), s = i.findIndex((a) => r.includes(a.id));
    return s >= 0 ? s : 0;
  }
  return {
    tabindexFor(i, r) {
      return r === n() ? 0 : -1;
    },
    onKeydown(i, r) {
      var o;
      const s = e();
      let a;
      switch (i.key) {
        case "ArrowRight":
        case "ArrowDown":
          a = (r + 1) % s.length;
          break;
        case "ArrowLeft":
        case "ArrowUp":
          a = (r - 1 + s.length) % s.length;
          break;
        case "Home":
          a = 0;
          break;
        case "End":
          a = s.length - 1;
          break;
        default:
          return;
      }
      return i.preventDefault(), (o = s[a]) == null ? void 0 : o.id;
    }
  };
}
function Ks(e) {
  const t = /* @__PURE__ */ Re(null);
  return {
    tipId: (n) => `pc-tip-${e()}-${n}`,
    focused: t,
    onFocus(n, i) {
      const r = n.target;
      let s = !0;
      try {
        s = !!(r != null && r.matches(":focus-visible"));
      } catch {
      }
      t.value = s ? i : null;
    },
    onBlur(n) {
      t.value === n && (t.value = null);
    }
  };
}
const fm = /\*\*\*([^\s*](?:.*?[^\s*])?)\*\*\*|\*\*([^\s*](?:.*?[^\s*])?)\*\*|([*_])([^\s*_](?:.*?[^\s*_])?)\3/g, io = /[\p{L}\p{N}_*]/u;
function pm(e, t, n) {
  const i = e.charAt(t - 1), r = e.charAt(n);
  return i !== "" && io.test(i) || r !== "" && io.test(r);
}
function ro(e, t, n) {
  if (t === "")
    return;
  const i = e[e.length - 1];
  if (i && !!i.bold == !!n.bold && !!i.italic == !!n.italic) {
    i.text += t;
    return;
  }
  e.push({ text: t, ...n });
}
function Ci(e, t, n) {
  const i = new RegExp(fm.source, "g");
  let r = 0, s;
  for (; (s = i.exec(e)) !== null; ) {
    const a = s.index, o = a + s[0].length;
    if (s[4] !== void 0 && pm(e, a, o)) {
      i.lastIndex = a + 1;
      continue;
    }
    ro(n, e.slice(r, a), t), s[1] !== void 0 ? Ci(s[1], { ...t, bold: !0, italic: !0 }, n) : s[2] !== void 0 ? Ci(s[2], { ...t, bold: !0 }, n) : Ci(s[4] ?? "", { ...t, italic: !0 }, n), r = o;
  }
  ro(n, e.slice(r), t);
}
function hm(e) {
  const t = {};
  return e.bold && (t.bold = !0), e.italic && (t.italic = !0), t;
}
function mm(e) {
  return e ? e.replace(/\r\n?/g, `
`).split(`
`).map((t) => {
    const n = [];
    return Ci(t, {}, n), n.map((i) => ({ text: i.text, ...hm(i) }));
  }) : [];
}
function vm(e) {
  let t = e.text;
  return e.italic && (t = ji("em", t)), e.bold && (t = ji("strong", t)), t;
}
const bi = /* @__PURE__ */ Pe({
  name: "FormattedText",
  props: {
    text: { type: String, default: void 0 },
    tag: { type: String, default: "span" }
  },
  setup(e) {
    return () => {
      const t = [];
      return mm(e.text).forEach((n, i) => {
        i > 0 && t.push(ji("br")), t.push(...n.map(vm));
      }), ji(e.tag, t);
    };
  }
}), gm = {
  class: "tip",
  part: "tooltip"
}, ym = ["tabindex", "aria-hidden", "aria-label", "aria-describedby"], bm = ["id"], so = 8, Ti = 8, Ut = /* @__PURE__ */ Pe({
  __name: "InfoTip",
  props: {
    text: { type: String },
    id: { type: String },
    label: { default: void 0, type: String },
    focusable: { type: Boolean, default: !1 },
    open: { type: Boolean, default: !1 }
  },
  setup(e) {
    const t = e, n = /* @__PURE__ */ Re(!1), i = /* @__PURE__ */ Re(null), r = /* @__PURE__ */ Re(null), s = /* @__PURE__ */ Re({
      top: 0,
      left: 0,
      below: !1
    });
    let a = "";
    const o = typeof HTMLElement < "u" && "showPopover" in HTMLElement.prototype;
    function l() {
      const I = i.value, b = r.value;
      if (!I || !b)
        return;
      const S = I.getBoundingClientRect(), q = b.offsetWidth, B = b.offsetHeight, me = document.documentElement.clientWidth || window.innerWidth, we = Math.min(
        Math.max(Ti, S.left + S.width / 2 - q / 2),
        Math.max(Ti, me - q - Ti)
      ), $ = S.top - so - B, L = $ < Ti;
      s.value = { top: L ? S.bottom + so : $, left: we, below: L };
    }
    function c(I) {
      const b = I.composedPath();
      i.value && b.includes(i.value) || r.value && b.includes(r.value) || h();
    }
    function u(I) {
      I.key === "Escape" && h();
    }
    function f(I) {
      const b = I ? "addEventListener" : "removeEventListener";
      document[b]("pointerdown", c, !0), document[b]("keydown", u, !0), window[b]("scroll", h, !0), window[b]("resize", h);
    }
    async function d() {
      if (n.value)
        return;
      n.value = !0, f(!0), await qn();
      const I = r.value;
      if (o && I && !I.matches(":popover-open"))
        try {
          I.showPopover();
        } catch {
        }
      l();
    }
    function h() {
      if (!n.value)
        return;
      n.value = !1, f(!1);
      const I = r.value;
      if (o && (I != null && I.matches(":popover-open")))
        try {
          I.hidePopover();
        } catch {
        }
    }
    function m(I) {
      a = I.pointerType;
    }
    function g(I) {
      I.pointerType === "mouse" && d();
    }
    function k(I) {
      I.pointerType === "mouse" && !t.open && h();
    }
    function T(I) {
      I.stopPropagation(), a === "mouse" ? d() : n.value ? h() : d(), a = "";
    }
    function A(I) {
      const b = I.target;
      try {
        return !!(b != null && b.matches(":focus-visible"));
      } catch {
        return !0;
      }
    }
    function U(I) {
      t.focusable && A(I) && d();
    }
    function j() {
      t.focusable && h();
    }
    at(
      () => t.open,
      (I) => I ? void d() : h()
    ), $s(() => {
      n.value && f(!1);
    });
    const C = K(
      () => n.value ? { top: `${s.value.top}px`, left: `${s.value.left}px` } : void 0
    );
    return (I, b) => (y(), _("span", gm, [
      E("button", {
        ref_key: "icon",
        ref: i,
        type: "button",
        class: "tip-icon",
        part: "tooltip-icon",
        tabindex: e.focusable ? 0 : -1,
        "aria-hidden": e.focusable ? void 0 : "true",
        "aria-label": e.focusable ? e.label : void 0,
        "aria-describedby": e.focusable ? e.id : void 0,
        onPointerdown: m,
        onPointerenter: g,
        onPointerleave: k,
        onClick: T,
        onFocus: U,
        onBlur: j
      }, [...b[0] || (b[0] = [
        E("svg", {
          viewBox: "0 0 16 16",
          width: "16",
          height: "16",
          "aria-hidden": "true",
          focusable: "false"
        }, [
          E("circle", {
            cx: "8",
            cy: "8",
            r: "7",
            fill: "none",
            stroke: "currentColor",
            "stroke-width": "1.5"
          }),
          E("circle", {
            cx: "8",
            cy: "4.75",
            r: "1",
            fill: "currentColor"
          }),
          E("path", {
            d: "M8 7.25v4.75",
            stroke: "currentColor",
            "stroke-width": "1.6",
            "stroke-linecap": "round"
          })
        ], -1)
      ])], 40, ym),
      E("span", {
        id: e.id,
        ref_key: "bubble",
        ref: r,
        role: "tooltip",
        class: De(["tip-bubble", { open: n.value, below: s.value.below }]),
        part: "tooltip-bubble",
        popover: "manual",
        style: fn(C.value)
      }, [
        Ze(w(bi), { text: e.text }, null, 8, ["text"])
      ], 14, bm)
    ]));
  }
}), xm = ["role", "aria-labelledby", "aria-describedby", "aria-invalid"], wm = ["part", "data-choice-id", "role", "aria-checked", "aria-pressed", "aria-label", "aria-disabled", "aria-describedby", "tabindex", "onClick", "onKeydown", "onFocus", "onBlur"], _m = {
  key: 0,
  class: "check",
  "aria-hidden": "true"
}, km = ["src"], Sm = { class: "card-label" }, ao = /* @__PURE__ */ Pe({
  __name: "ChoiceCards",
  props: {
    field: { type: null },
    selectedIds: { type: Array },
    unavailableIds: { type: Array },
    error: { type: String }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = e, i = t, r = n.field.type === "select-many", s = br(
      () => n.field.options,
      () => n.selectedIds
    ), a = Ks(() => n.field.id);
    function o(u) {
      return n.selectedIds.includes(u);
    }
    function l(u) {
      return n.unavailableIds.includes(u);
    }
    function c(u, f) {
      if (r)
        return;
      const d = s.onKeydown(u, f);
      d && !l(d) && (i("pick", d), yr(u.currentTarget, d));
    }
    return (u, f) => (y(), _("div", {
      class: De(["grid", e.field.display]),
      role: r ? "group" : "radiogroup",
      "aria-labelledby": e.field.label ? `pc-label-${e.field.id}` : void 0,
      "aria-describedby": e.error ? `pc-error-${e.field.id}` : void 0,
      "aria-invalid": e.error ? "true" : void 0
    }, [
      (y(!0), _(ue, null, Me(e.field.options, (d, h) => (y(), _("span", {
        key: d.id,
        class: "choice-cell"
      }, [
        E("button", {
          type: "button",
          class: De(["card", {
            active: o(d.id),
            unavailable: l(d.id),
            "has-tip": !!d.tooltip
          }]),
          part: o(d.id) ? "choice card choice-selected" : "choice card",
          "data-choice-id": d.id,
          role: r ? void 0 : "radio",
          "aria-checked": r ? void 0 : o(d.id),
          "aria-pressed": r ? o(d.id) : void 0,
          "aria-label": d.label,
          "aria-disabled": l(d.id) || void 0,
          "aria-describedby": d.tooltip ? w(a).tipId(d.id) : void 0,
          tabindex: r ? 0 : w(s).tabindexFor(d, h),
          onClick: (m) => !l(d.id) && i("pick", d.id),
          onKeydown: (m) => c(m, h),
          onFocus: (m) => w(a).onFocus(m, d.id),
          onBlur: (m) => w(a).onBlur(d.id)
        }, [
          o(d.id) ? (y(), _("span", _m, "✓")) : ie("", !0),
          d.image ? (y(), _("img", {
            key: 1,
            src: d.image,
            alt: ""
          }, null, 8, km)) : ie("", !0),
          E("span", Sm, V(d.label), 1),
          d.description ? (y(), ke(w(bi), {
            key: 2,
            class: "card-description",
            text: d.description
          }, null, 8, ["text"])) : ie("", !0)
        ], 42, wm),
        d.tooltip ? (y(), ke(Ut, {
          key: 0,
          id: w(a).tipId(d.id),
          text: d.tooltip,
          open: w(a).focused.value === d.id
        }, null, 8, ["id", "text", "open"])) : ie("", !0)
      ]))), 128))
    ], 10, xm));
  }
}), Tm = { class: "dropdown-row" }, $m = ["id", "value", "aria-labelledby", "aria-describedby", "aria-invalid"], Am = {
  key: 0,
  value: "",
  disabled: ""
}, Cm = ["value", "disabled"], Im = /* @__PURE__ */ Pe({
  __name: "ChoiceDropdown",
  props: {
    field: { type: null },
    selectedIds: { type: Array },
    unavailableIds: { type: Array },
    error: { type: String }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = e, i = t, { t: r } = lt(), s = K(
      () => n.field.options.find((o) => o.id === n.selectedIds[0])
    );
    function a(o) {
      i("pick", o.target.value);
    }
    return (o, l) => {
      var c;
      return y(), _("div", Tm, [
        E("select", {
          id: `pc-control-${e.field.id}`,
          class: "dropdown",
          part: "dropdown",
          value: e.selectedIds[0] ?? "",
          "aria-labelledby": e.field.label ? `pc-label-${e.field.id}` : void 0,
          "aria-describedby": e.error ? `pc-error-${e.field.id}` : void 0,
          "aria-invalid": e.error ? "true" : void 0,
          onChange: a
        }, [
          e.selectedIds.length ? ie("", !0) : (y(), _("option", Am, V(e.field.label ? w(r)("choice.placeholder", { label: e.field.label.toLowerCase() }) : w(r)("choice.placeholderBare")), 1)),
          (y(!0), _(ue, null, Me(e.field.options, (u) => (y(), _("option", {
            key: u.id,
            value: u.id,
            disabled: n.unavailableIds.includes(u.id)
          }, V(u.label), 9, Cm))), 128))
        ], 40, $m),
        (c = s.value) != null && c.tooltip ? (y(), ke(Ut, {
          key: 0,
          id: `pc-tip-${e.field.id}-${s.value.id}`,
          text: s.value.tooltip,
          label: w(r)("tip.label", { label: s.value.label }),
          focusable: ""
        }, null, 8, ["id", "text", "label"])) : ie("", !0)
      ]);
    };
  }
}), Em = ["role", "aria-labelledby", "aria-describedby", "aria-invalid"], Nm = ["part", "data-choice-id", "role", "aria-checked", "aria-pressed", "aria-disabled", "aria-describedby", "tabindex", "onClick", "onKeydown", "onFocus", "onBlur"], Om = { key: 0 }, Pm = { class: "choice-body" }, Mm = { class: "choice-title" }, Rm = /* @__PURE__ */ Pe({
  __name: "ChoiceList",
  props: {
    field: { type: null },
    selectedIds: { type: Array },
    unavailableIds: { type: Array },
    error: { type: String }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = e, i = t, r = n.field.type === "select-many", s = br(
      () => n.field.options,
      () => n.selectedIds
    ), a = Ks(() => n.field.id);
    function o(u) {
      return n.selectedIds.includes(u);
    }
    function l(u) {
      return n.unavailableIds.includes(u);
    }
    function c(u, f) {
      if (r)
        return;
      const d = s.onKeydown(u, f);
      d && !l(d) && (i("pick", d), yr(u.currentTarget, d));
    }
    return (u, f) => (y(), _("div", {
      class: "choice-list",
      role: r ? "group" : "radiogroup",
      "aria-labelledby": e.field.label ? `pc-label-${e.field.id}` : void 0,
      "aria-describedby": e.error ? `pc-error-${e.field.id}` : void 0,
      "aria-invalid": e.error ? "true" : void 0
    }, [
      (y(!0), _(ue, null, Me(e.field.options, (d, h) => (y(), _("span", {
        key: d.id,
        class: "choice-cell"
      }, [
        E("button", {
          type: "button",
          class: De(["choice-row", {
            active: o(d.id),
            unavailable: l(d.id),
            "has-tip": !!d.tooltip
          }]),
          part: o(d.id) ? "choice choice-selected" : "choice",
          "data-choice-id": d.id,
          role: r ? void 0 : "radio",
          "aria-checked": r ? void 0 : o(d.id),
          "aria-pressed": r ? o(d.id) : void 0,
          "aria-disabled": l(d.id) || void 0,
          "aria-describedby": d.tooltip ? w(a).tipId(d.id) : void 0,
          tabindex: r ? 0 : w(s).tabindexFor(d, h),
          onClick: (m) => !l(d.id) && i("pick", d.id),
          onKeydown: (m) => c(m, h),
          onFocus: (m) => w(a).onFocus(m, d.id),
          onBlur: (m) => w(a).onBlur(d.id)
        }, [
          E("span", {
            class: De(["choice-indicator", { multi: r }]),
            "aria-hidden": "true"
          }, [
            o(d.id) ? (y(), _("span", Om, "✓")) : ie("", !0)
          ], 2),
          E("span", Pm, [
            E("span", Mm, V(d.label), 1),
            d.description ? (y(), ke(w(bi), {
              key: 0,
              class: "choice-description",
              text: d.description
            }, null, 8, ["text"])) : ie("", !0)
          ])
        ], 42, Nm),
        d.tooltip ? (y(), ke(Ut, {
          key: 0,
          id: w(a).tipId(d.id),
          text: d.tooltip,
          open: w(a).focused.value === d.id
        }, null, 8, ["id", "text", "open"])) : ie("", !0)
      ]))), 128))
    ], 8, Em));
  }
}), Fm = ["role", "aria-labelledby", "aria-describedby", "aria-invalid"], jm = ["part", "data-choice-id", "role", "aria-checked", "aria-pressed", "aria-disabled", "aria-describedby", "tabindex", "onClick", "onKeydown", "onFocus", "onBlur"], qm = {
  key: 0,
  "aria-hidden": "true"
}, Lm = /* @__PURE__ */ Pe({
  __name: "ChoicePills",
  props: {
    field: { type: null },
    selectedIds: { type: Array },
    unavailableIds: { type: Array },
    error: { type: String }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = e, i = t, r = n.field.type === "select-many", s = br(
      () => n.field.options,
      () => n.selectedIds
    ), a = Ks(() => n.field.id);
    function o(u) {
      return n.selectedIds.includes(u);
    }
    function l(u) {
      return n.unavailableIds.includes(u);
    }
    function c(u, f) {
      if (r)
        return;
      const d = s.onKeydown(u, f);
      d && !l(d) && (i("pick", d), yr(u.currentTarget, d));
    }
    return (u, f) => (y(), _("div", {
      class: "pills",
      role: r ? "group" : "radiogroup",
      "aria-labelledby": e.field.label ? `pc-label-${e.field.id}` : void 0,
      "aria-describedby": e.error ? `pc-error-${e.field.id}` : void 0,
      "aria-invalid": e.error ? "true" : void 0
    }, [
      (y(!0), _(ue, null, Me(e.field.options, (d, h) => (y(), _("span", {
        key: d.id,
        class: "choice-cell"
      }, [
        E("button", {
          type: "button",
          class: De(["pill", {
            active: o(d.id),
            unavailable: l(d.id),
            "has-tip": !!d.tooltip
          }]),
          part: o(d.id) ? "choice pill choice-selected" : "choice pill",
          "data-choice-id": d.id,
          role: r ? void 0 : "radio",
          "aria-checked": r ? void 0 : o(d.id),
          "aria-pressed": r ? o(d.id) : void 0,
          "aria-disabled": l(d.id) || void 0,
          "aria-describedby": d.tooltip ? w(a).tipId(d.id) : void 0,
          tabindex: r ? 0 : w(s).tabindexFor(d, h),
          onClick: (m) => !l(d.id) && i("pick", d.id),
          onKeydown: (m) => c(m, h),
          onFocus: (m) => w(a).onFocus(m, d.id),
          onBlur: (m) => w(a).onBlur(d.id)
        }, [
          Is(V(d.label) + " ", 1),
          o(d.id) ? (y(), _("span", qm, "✓")) : ie("", !0)
        ], 42, jm),
        d.tooltip ? (y(), ke(Ut, {
          key: 0,
          id: w(a).tipId(d.id),
          text: d.tooltip,
          open: w(a).focused.value === d.id
        }, null, 8, ["id", "text", "open"])) : ie("", !0)
      ]))), 128))
    ], 8, Fm));
  }
}), zm = ["role", "aria-labelledby", "aria-describedby", "aria-invalid"], Dm = ["part", "data-choice-id", "role", "aria-checked", "aria-pressed", "aria-label", "aria-disabled", "tabindex", "onClick", "onKeydown"], Um = {
  key: 0,
  class: "swatch-check",
  "aria-hidden": "true"
}, Vm = {
  key: 0,
  class: "swatch-selected-label"
}, Bm = { "aria-hidden": "true" }, Hm = /* @__PURE__ */ Pe({
  __name: "ChoiceSwatches",
  props: {
    field: { type: null },
    selectedIds: { type: Array },
    unavailableIds: { type: Array },
    error: { type: String }
  },
  emits: ["pick"],
  setup(e, { emit: t }) {
    const n = e, i = t, r = n.field.type === "select-many", s = br(
      () => n.field.options,
      () => n.selectedIds
    );
    function a(f) {
      return n.selectedIds.includes(f);
    }
    function o(f) {
      return n.unavailableIds.includes(f);
    }
    const { t: l } = lt(), c = K(
      () => n.field.options.filter((f) => n.selectedIds.includes(f.id))
    );
    function u(f, d) {
      if (r)
        return;
      const h = s.onKeydown(f, d);
      h && !o(h) && (i("pick", h), yr(f.currentTarget, h));
    }
    return (f, d) => (y(), _("div", null, [
      E("div", {
        class: "swatches",
        role: r ? "group" : "radiogroup",
        "aria-labelledby": e.field.label ? `pc-label-${e.field.id}` : void 0,
        "aria-describedby": e.error ? `pc-error-${e.field.id}` : void 0,
        "aria-invalid": e.error ? "true" : void 0
      }, [
        (y(!0), _(ue, null, Me(e.field.options, (h, m) => (y(), _("button", {
          key: h.id,
          type: "button",
          class: De(["swatch", { active: a(h.id), unavailable: o(h.id) }]),
          part: a(h.id) ? "choice swatch choice-selected" : "choice swatch",
          style: fn({ background: h.color }),
          "data-choice-id": h.id,
          role: r ? void 0 : "radio",
          "aria-checked": r ? void 0 : a(h.id),
          "aria-pressed": r ? a(h.id) : void 0,
          "aria-label": h.label,
          "aria-disabled": o(h.id) || void 0,
          tabindex: r ? 0 : w(s).tabindexFor(h, m),
          onClick: (g) => !o(h.id) && i("pick", h.id),
          onKeydown: (g) => u(g, m)
        }, [
          a(h.id) ? (y(), _("span", Um, "✓")) : ie("", !0)
        ], 46, Dm))), 128))
      ], 8, zm),
      c.value.length ? (y(), _("p", Vm, [
        (y(!0), _(ue, null, Me(c.value, (h, m) => (y(), _(ue, {
          key: h.id
        }, [
          E("span", Bm, V(m > 0 ? ", " : "") + V(h.label), 1),
          h.tooltip ? (y(), ke(Ut, {
            key: 0,
            id: `pc-tip-${e.field.id}-${h.id}`,
            text: h.tooltip,
            label: w(l)("tip.label", { label: h.label }),
            focusable: ""
          }, null, 8, ["id", "text", "label"])) : ie("", !0)
        ], 64))), 128))
      ])) : ie("", !0)
    ]));
  }
}), oo = {
  cards: ao,
  grid: ao,
  swatches: Hm,
  pills: Lm,
  dropdown: Im,
  list: Rm
}, xr = Symbol("print-configurator"), Zm = ["data-field-id", "data-type"], Wm = {
  key: 0,
  class: "field-head"
}, Km = ["id"], Gm = {
  key: 0,
  class: "req",
  "aria-hidden": "true"
}, Ym = ["id"], Qm = /* @__PURE__ */ Pe({
  __name: "FieldShell",
  props: {
    field: { type: null },
    error: { type: String }
  },
  setup(e, { expose: t }) {
    const n = e, { t: i } = lt();
    return t({ fieldId: n.field.id }), (r, s) => (y(), _("div", {
      class: "field",
      part: "field",
      "data-field-id": e.field.id,
      "data-type": e.field.type
    }, [
      e.field.label || e.field.tooltip ? (y(), _("div", Wm, [
        e.field.label ? (y(), _("span", {
          key: 0,
          id: `pc-label-${e.field.id}`,
          class: "field-label",
          part: "field-label"
        }, [
          Is(V(e.field.label) + " ", 1),
          e.field.required ? (y(), _("span", Gm, "*")) : ie("", !0)
        ], 8, Km)) : ie("", !0),
        e.field.tooltip ? (y(), ke(Ut, {
          key: 1,
          id: `pc-tip-${e.field.id}`,
          text: e.field.tooltip,
          label: e.field.label ? w(i)("tip.label", { label: e.field.label }) : w(i)("tip.labelBare"),
          focusable: ""
        }, null, 8, ["id", "text", "label"])) : ie("", !0)
      ])) : ie("", !0),
      e.field.helpText ? (y(), ke(w(bi), {
        key: 1,
        tag: "p",
        class: "help",
        part: "field-help",
        text: e.field.helpText
      }, null, 8, ["text"])) : ie("", !0),
      hu(r.$slots, "default"),
      e.error ? (y(), _("p", {
        key: 2,
        id: `pc-error-${e.field.id}`,
        class: "field-error",
        part: "field-error",
        role: "status"
      }, V(e.error), 9, Ym)) : ie("", !0)
    ], 8, Zm));
  }
}), Jm = ["aria-labelledby"], Xm = ["part", "aria-checked", "onClick"], ev = ["value", "aria-label"], tv = ["value"], nv = ["value", "min", "max", "step", "aria-label", "aria-describedby", "onKeydown"], iv = {
  key: 3,
  class: "stepper",
  part: "stepper"
}, rv = ["aria-label", "disabled"], sv = ["value", "min", "max", "step", "aria-label", "aria-describedby", "onKeydown"], av = ["aria-label", "disabled"], ov = /* @__PURE__ */ Pe({
  __name: "QuantityInput",
  props: {
    field: { type: null },
    value: { type: null },
    error: { type: String }
  },
  emits: ["select", "touch"],
  setup(e, { emit: t }) {
    const n = e, i = t, r = K(
      () => typeof n.value == "number" ? n.value : n.field.defaultValue
    ), { t: s } = lt(), a = K(() => n.field.label ?? s("quantity.label"));
    function o(d) {
      i("select", pi(n.field, d)), i("touch");
    }
    function l(d) {
      o(r.value + d * n.field.step);
    }
    function c(d) {
      const h = d.target.value;
      if (h === "")
        return;
      const m = Number(h);
      pi(n.field, m) === m && o(m);
    }
    function u(d) {
      const h = d.target;
      o(h.value === "" ? n.field.defaultValue : Number(h.value)), h.value = String(r.value);
    }
    function f(d) {
      u(d);
    }
    return (d, h) => {
      var m, g;
      return e.field.display === "pills" && ((m = e.field.presets) != null && m.length) ? (y(), _("div", {
        key: 0,
        class: "pills",
        role: "radiogroup",
        "aria-labelledby": e.field.label ? `pc-label-${e.field.id}` : void 0
      }, [
        (y(!0), _(ue, null, Me(e.field.presets, (k) => (y(), _("button", {
          key: k,
          type: "button",
          class: De(["pill", { active: r.value === k }]),
          part: r.value === k ? "choice pill choice-selected" : "choice pill",
          role: "radio",
          "aria-checked": r.value === k,
          onClick: (T) => o(k)
        }, V(k), 11, Xm))), 128))
      ], 8, Jm)) : e.field.display === "dropdown" && ((g = e.field.presets) != null && g.length) ? (y(), _("select", {
        key: 1,
        class: "dropdown",
        part: "dropdown",
        value: String(r.value),
        "aria-label": a.value,
        onChange: h[0] || (h[0] = (k) => o(Number(k.target.value)))
      }, [
        (y(!0), _(ue, null, Me(e.field.presets, (k) => (y(), _("option", {
          key: k,
          value: String(k)
        }, V(k), 9, tv))), 128))
      ], 40, ev)) : e.field.display === "input" ? (y(), _("input", {
        key: 2,
        class: "number-input",
        part: "stepper-input",
        type: "number",
        inputmode: "numeric",
        value: r.value,
        min: e.field.min,
        max: e.field.max,
        step: e.field.step,
        "aria-label": a.value,
        "aria-describedby": e.error ? `pc-error-${e.field.id}` : void 0,
        onInput: c,
        onBlur: u,
        onKeydown: qi(Pn(f, ["prevent"]), ["enter"])
      }, null, 40, nv)) : (y(), _("div", iv, [
        E("button", {
          type: "button",
          part: "stepper-decrement",
          "aria-label": w(s)("stepper.decrease", { label: a.value.toLowerCase() }),
          disabled: r.value <= e.field.min,
          onClick: h[1] || (h[1] = (k) => l(-1))
        }, " − ", 8, rv),
        E("input", {
          class: "stepper-value",
          part: "stepper-input",
          type: "number",
          inputmode: "numeric",
          value: r.value,
          min: e.field.min,
          max: e.field.max,
          step: e.field.step,
          "aria-label": a.value,
          "aria-describedby": e.error ? `pc-error-${e.field.id}` : void 0,
          onInput: c,
          onBlur: u,
          onKeydown: qi(Pn(f, ["prevent"]), ["enter"])
        }, null, 40, sv),
        E("button", {
          type: "button",
          part: "stepper-increment",
          "aria-label": w(s)("stepper.increase", { label: a.value.toLowerCase() }),
          disabled: e.field.max !== void 0 && r.value >= e.field.max,
          onClick: h[2] || (h[2] = (k) => l(1))
        }, " + ", 8, av)
      ]));
    };
  }
}), lv = ["aria-labelledby", "aria-describedby"], cv = {
  class: "quantities-table",
  part: "quantities-table"
}, uv = {
  scope: "col",
  class: "quantities-corner",
  part: "quantities-corner"
}, dv = { class: "quantities-label" }, fv = {
  scope: "row",
  class: "quantities-rowhead"
}, pv = { class: "quantities-name" }, hv = ["src"], mv = {
  class: "quantities-label",
  part: "quantities-label"
}, vv = ["part", "value", "max", "step", "disabled", "aria-label", "onInput", "onBlur", "onKeydown"], gv = ["aria-labelledby", "aria-describedby"], yv = ["part"], bv = { class: "quantities-name" }, xv = ["src"], wv = {
  class: "quantities-label",
  part: "quantities-label"
}, _v = {
  class: "stepper",
  part: "stepper"
}, kv = ["aria-label", "disabled", "onClick"], Sv = ["value", "max", "step", "disabled", "aria-label", "onInput", "onBlur", "onKeydown"], Tv = ["aria-label", "disabled", "onClick"], $v = {
  class: "quantities-total",
  part: "quantities-total",
  "aria-live": "polite"
}, Av = /* @__PURE__ */ Pe({
  __name: "QuantitiesInput",
  props: {
    field: { type: null },
    value: { type: null },
    unavailableIds: { type: Array },
    error: { type: String }
  },
  emits: ["select", "touch"],
  setup(e, { emit: t }) {
    const n = e, i = t, { t: r } = lt(), s = K(() => Et(n.field, n.value)), a = K(() => Hs(s.value)), o = K(() => {
      var I;
      const C = (I = n.field.unit) == null ? void 0 : I.trim();
      return C ? `${a.value} ${C}` : String(a.value);
    });
    function l(C) {
      return s.value[C] ?? 0;
    }
    function c(C) {
      return n.unavailableIds.includes(C);
    }
    const u = K(() => n.field.rows ?? []);
    function f(C, I) {
      return c(C.id) || c(I.id);
    }
    function d(C, I) {
      return Xi(I.id, C.id);
    }
    function h(C, I) {
      const b = l(d(C, I));
      return b > 0 ? String(b) : "";
    }
    function m(C) {
      const I = l(C);
      return I === 0 ? n.field.min : I + n.field.step;
    }
    function g(C) {
      if (c(C))
        return !1;
      const I = m(C), { max: b, maxTotal: S } = n.field;
      return b !== void 0 && I > b ? !1 : S === void 0 || a.value - l(C) + I <= S;
    }
    function k(C, I) {
      const b = { ...s.value, [C]: I };
      i("select", Et(n.field, b)), i("touch");
    }
    function T(C, I) {
      if (I === 1) {
        k(C, m(C));
        return;
      }
      const b = l(C) - n.field.step;
      k(C, b < n.field.min ? 0 : b);
    }
    function A(C, I) {
      const b = I.target.value;
      if (b === "")
        return;
      const S = Number(b);
      (Et(n.field, { [C]: S })[C] ?? 0) === S && k(C, S);
    }
    function U(C, I) {
      const b = I.target;
      k(C, b.value === "" ? 0 : Number(b.value)), b.value = String(l(C));
    }
    function j(C, I) {
      const b = I.target;
      k(C, b.value === "" ? 0 : Number(b.value));
      const S = l(C);
      b.value = S > 0 ? String(S) : "";
    }
    return (C, I) => (y(), _(ue, null, [
      u.value.length ? (y(), _("div", {
        key: 0,
        class: "quantities quantities-table-wrap",
        part: "quantities",
        role: "group",
        "aria-labelledby": e.field.label ? `pc-label-${e.field.id}` : void 0,
        "aria-describedby": e.error ? `pc-error-${e.field.id}` : void 0
      }, [
        E("table", cv, [
          E("thead", null, [
            E("tr", null, [
              E("th", uv, V(e.field.rowsLabel), 1),
              (y(!0), _(ue, null, Me(e.field.options, (b) => (y(), _("th", {
                key: b.id,
                scope: "col",
                class: De(["quantities-col", { off: c(b.id) }]),
                part: "quantities-column"
              }, [
                E("span", dv, V(b.label), 1),
                b.tooltip ? (y(), ke(Ut, {
                  key: 0,
                  id: `pc-tip-${e.field.id}-${b.id}`,
                  text: b.tooltip,
                  label: w(r)("tip.label", { label: b.label }),
                  focusable: ""
                }, null, 8, ["id", "text", "label"])) : ie("", !0)
              ], 2))), 128))
            ])
          ]),
          E("tbody", null, [
            (y(!0), _(ue, null, Me(u.value, (b) => (y(), _("tr", {
              key: b.id,
              class: De(["quantities-row", { off: c(b.id) }]),
              part: "quantities-row"
            }, [
              E("th", fv, [
                E("span", pv, [
                  b.color ? (y(), _("span", {
                    key: 0,
                    class: "quantities-swatch",
                    style: fn({ background: b.color }),
                    "aria-hidden": "true"
                  }, null, 4)) : b.image ? (y(), _("img", {
                    key: 1,
                    class: "quantities-image",
                    src: b.image,
                    alt: ""
                  }, null, 8, hv)) : ie("", !0),
                  E("span", mv, V(b.label), 1),
                  b.tooltip ? (y(), ke(Ut, {
                    key: 2,
                    id: `pc-tip-${e.field.id}-${b.id}`,
                    text: b.tooltip,
                    label: w(r)("tip.label", { label: b.label }),
                    focusable: ""
                  }, null, 8, ["id", "text", "label"])) : ie("", !0)
                ])
              ]),
              (y(!0), _(ue, null, Me(e.field.options, (S) => (y(), _("td", {
                key: S.id
              }, [
                E("input", {
                  class: De(["quantities-cell", { active: l(d(b, S)) > 0 }]),
                  part: l(d(b, S)) > 0 ? "quantities-cell quantities-cell-active" : "quantities-cell",
                  type: "number",
                  inputmode: "numeric",
                  placeholder: "0",
                  value: h(b, S),
                  min: "0",
                  max: e.field.max,
                  step: e.field.step,
                  disabled: f(b, S) && l(d(b, S)) === 0,
                  "aria-label": `${b.label}, ${S.label}`,
                  onInput: (q) => A(d(b, S), q),
                  onBlur: (q) => j(d(b, S), q),
                  onKeydown: qi(Pn((q) => j(d(b, S), q), ["prevent"]), ["enter"])
                }, null, 42, vv)
              ]))), 128))
            ], 2))), 128))
          ])
        ])
      ], 8, lv)) : (y(), _("div", {
        key: 1,
        class: De(["quantities", e.field.display === "list" ? "quantities-list" : "quantities-grid"]),
        part: "quantities",
        role: "group",
        "aria-labelledby": e.field.label ? `pc-label-${e.field.id}` : void 0,
        "aria-describedby": e.error ? `pc-error-${e.field.id}` : void 0
      }, [
        (y(!0), _(ue, null, Me(e.field.options, (b) => (y(), _("div", {
          key: b.id,
          class: De(["quantities-item", { active: l(b.id) > 0, off: c(b.id) }]),
          part: l(b.id) > 0 ? "quantities-item quantities-item-active" : "quantities-item"
        }, [
          E("span", bv, [
            b.color ? (y(), _("span", {
              key: 0,
              class: "quantities-swatch",
              style: fn({ background: b.color }),
              "aria-hidden": "true"
            }, null, 4)) : b.image ? (y(), _("img", {
              key: 1,
              class: "quantities-image",
              src: b.image,
              alt: ""
            }, null, 8, xv)) : ie("", !0),
            E("span", wv, V(b.label), 1),
            b.tooltip ? (y(), ke(Ut, {
              key: 2,
              id: `pc-tip-${e.field.id}-${b.id}`,
              text: b.tooltip,
              label: w(r)("tip.label", { label: b.label }),
              focusable: ""
            }, null, 8, ["id", "text", "label"])) : ie("", !0)
          ]),
          E("div", _v, [
            E("button", {
              type: "button",
              part: "stepper-decrement",
              "aria-label": w(r)("stepper.decrease", { label: b.label }),
              disabled: l(b.id) === 0,
              onClick: (S) => T(b.id, -1)
            }, " − ", 8, kv),
            E("input", {
              class: "stepper-value",
              part: "stepper-input",
              type: "number",
              inputmode: "numeric",
              value: l(b.id),
              min: "0",
              max: e.field.max,
              step: e.field.step,
              disabled: c(b.id) && l(b.id) === 0,
              "aria-label": b.label,
              onInput: (S) => A(b.id, S),
              onBlur: (S) => U(b.id, S),
              onKeydown: qi(Pn((S) => U(b.id, S), ["prevent"]), ["enter"])
            }, null, 40, Sv),
            E("button", {
              type: "button",
              part: "stepper-increment",
              "aria-label": w(r)("stepper.increase", { label: b.label }),
              disabled: !g(b.id),
              onClick: (S) => T(b.id, 1)
            }, " + ", 8, Tv)
          ])
        ], 10, yv))), 128))
      ], 10, gv)),
      E("p", $v, V(w(r)("quantities.total", { count: o.value })), 1)
    ], 64));
  }
}), Cv = {
  key: 0,
  class: "slider-row"
}, Iv = ["value", "min", "max", "step", "aria-label"], Ev = {
  class: "slider-value",
  "aria-hidden": "true"
}, Nv = {
  key: 1,
  class: "stepper",
  part: "stepper"
}, Ov = ["aria-label", "disabled"], Pv = ["value", "min", "max", "step", "aria-label"], Mv = ["aria-label", "disabled"], Rv = ["value", "min", "max", "step", "aria-label", "aria-describedby", "aria-invalid"], Fv = /* @__PURE__ */ Pe({
  __name: "NumberInput",
  props: {
    field: { type: null },
    value: { type: null },
    error: { type: String }
  },
  emits: ["select", "touch"],
  setup(e, { emit: t }) {
    const n = e, i = t, r = K(
      () => typeof n.value == "number" ? n.value : n.field.defaultValue ?? 0
    ), { t: s } = lt(), a = K(() => n.field.label ?? n.field.id);
    function o(l) {
      Number.isNaN(l) || (i("select", l), i("touch"));
    }
    return (l, c) => e.field.display === "slider" ? (y(), _("div", Cv, [
      E("input", {
        type: "range",
        class: "slider",
        part: "stepper-input",
        value: r.value,
        min: e.field.min,
        max: e.field.max,
        step: e.field.step,
        "aria-label": a.value,
        onInput: c[0] || (c[0] = (u) => o(Number(u.target.value)))
      }, null, 40, Iv),
      E("span", Ev, V(r.value), 1)
    ])) : e.field.display === "stepper" ? (y(), _("div", Nv, [
      E("button", {
        type: "button",
        part: "stepper-decrement",
        "aria-label": w(s)("stepper.decrease", { label: a.value.toLowerCase() }),
        disabled: e.field.min !== void 0 && r.value <= e.field.min,
        onClick: c[1] || (c[1] = (u) => o(r.value - (e.field.step ?? 1)))
      }, " − ", 8, Ov),
      E("input", {
        class: "stepper-value",
        part: "stepper-input",
        type: "number",
        value: r.value,
        min: e.field.min,
        max: e.field.max,
        step: e.field.step,
        "aria-label": a.value,
        onInput: c[2] || (c[2] = (u) => o(Number(u.target.value))),
        onBlur: c[3] || (c[3] = (u) => i("touch"))
      }, null, 40, Pv),
      E("button", {
        type: "button",
        part: "stepper-increment",
        "aria-label": w(s)("stepper.increase", { label: a.value.toLowerCase() }),
        disabled: e.field.max !== void 0 && r.value >= e.field.max,
        onClick: c[4] || (c[4] = (u) => o(r.value + (e.field.step ?? 1)))
      }, " + ", 8, Mv)
    ])) : (y(), _("input", {
      key: 2,
      class: "number-input",
      part: "stepper-input",
      type: "number",
      value: typeof e.value == "number" ? e.value : e.field.defaultValue,
      min: e.field.min,
      max: e.field.max,
      step: e.field.step,
      "aria-label": a.value,
      "aria-describedby": e.error ? `pc-error-${e.field.id}` : void 0,
      "aria-invalid": e.error ? "true" : void 0,
      onInput: c[5] || (c[5] = (u) => o(Number(u.target.value))),
      onBlur: c[6] || (c[6] = (u) => i("touch"))
    }, null, 40, Rv));
  }
}), jv = ["value", "placeholder", "maxlength", "aria-labelledby", "aria-describedby", "aria-invalid"], qv = ["value", "placeholder", "maxlength", "aria-labelledby", "aria-describedby", "aria-invalid"], Lv = /* @__PURE__ */ Pe({
  __name: "TextInput",
  props: {
    field: { type: null },
    value: { type: null },
    error: { type: String }
  },
  emits: ["select", "touch"],
  setup(e, { emit: t }) {
    const n = e, i = t;
    function r(a) {
      i("select", a.target.value);
    }
    const s = typeof n.value == "string" ? n.value : "";
    return (a, o) => e.field.display === "textarea" ? (y(), _("textarea", {
      key: 0,
      class: "text-input textarea",
      part: "text-input",
      value: typeof e.value == "string" ? e.value : w(s),
      placeholder: e.field.placeholder,
      maxlength: e.field.maxLength,
      rows: "3",
      "aria-labelledby": e.field.label ? `pc-label-${e.field.id}` : void 0,
      "aria-describedby": e.error ? `pc-error-${e.field.id}` : void 0,
      "aria-invalid": e.error ? "true" : void 0,
      onInput: r,
      onBlur: o[0] || (o[0] = (l) => i("touch"))
    }, null, 40, jv)) : (y(), _("input", {
      key: 1,
      class: "text-input",
      part: "text-input",
      type: "text",
      value: typeof e.value == "string" ? e.value : w(s),
      placeholder: e.field.placeholder,
      maxlength: e.field.maxLength,
      "aria-labelledby": e.field.label ? `pc-label-${e.field.id}` : void 0,
      "aria-describedby": e.error ? `pc-error-${e.field.id}` : void 0,
      "aria-invalid": e.error ? "true" : void 0,
      onInput: r,
      onBlur: o[1] || (o[1] = (l) => i("touch"))
    }, null, 40, qv));
  }
}), zv = {
  class: "dimensions",
  part: "dimensions"
}, Dv = { class: "dim-input" }, Uv = { class: "dim-label" }, Vv = ["value", "aria-describedby", "aria-invalid"], Bv = { class: "dim-input" }, Hv = { class: "dim-label" }, Zv = ["value", "aria-describedby", "aria-invalid"], Wv = ["value", "aria-label"], Kv = ["value"], Gv = {
  key: 1,
  class: "dim-unit-static"
}, Yv = /* @__PURE__ */ Pe({
  __name: "DimensionsInput",
  props: {
    field: { type: null },
    value: { type: null },
    error: { type: String }
  },
  emits: ["select", "touch"],
  setup(e, { emit: t }) {
    const n = e, i = t, { t: r } = lt(), s = /* @__PURE__ */ ut({
      w: vt(n.value) ? n.value.w : NaN,
      h: vt(n.value) ? n.value.h : NaN,
      unit: vt(n.value) ? n.value.unit : n.field.defaultUnit
    });
    at(
      () => n.value,
      (c) => {
        vt(c) ? (s.w = c.w, s.h = c.h, s.unit = c.unit) : (c === void 0 || c === "") && (s.w = NaN, s.h = NaN);
      }
    );
    const a = s;
    function o(c) {
      Object.assign(s, c), i("touch"), s.w > 0 && s.h > 0 && i("select", { w: s.w, h: s.h, unit: s.unit });
    }
    function l(c) {
      return Number(c.target.value);
    }
    return (c, u) => (y(), _("div", zv, [
      E("label", Dv, [
        E("span", Uv, V(w(r)("dimensions.width")), 1),
        E("input", {
          type: "number",
          inputmode: "decimal",
          part: "stepper-input",
          value: Number.isNaN(w(a).w) ? "" : w(a).w,
          min: "0",
          "aria-describedby": e.error ? `pc-error-${e.field.id}` : void 0,
          "aria-invalid": e.error ? "true" : void 0,
          onChange: u[0] || (u[0] = (f) => o({ w: l(f) }))
        }, null, 40, Vv)
      ]),
      u[3] || (u[3] = E("span", {
        class: "dim-times",
        "aria-hidden": "true"
      }, "×", -1)),
      E("label", Bv, [
        E("span", Hv, V(w(r)("dimensions.height")), 1),
        E("input", {
          type: "number",
          inputmode: "decimal",
          part: "stepper-input",
          value: Number.isNaN(w(a).h) ? "" : w(a).h,
          min: "0",
          "aria-describedby": e.error ? `pc-error-${e.field.id}` : void 0,
          "aria-invalid": e.error ? "true" : void 0,
          onChange: u[1] || (u[1] = (f) => o({ h: l(f) }))
        }, null, 40, Zv)
      ]),
      e.field.units.length > 1 ? (y(), _("select", {
        key: 0,
        class: "dropdown dim-unit",
        part: "dropdown",
        value: w(a).unit,
        "aria-label": w(r)("dimensions.unit"),
        onChange: u[2] || (u[2] = (f) => o({ unit: f.target.value }))
      }, [
        (y(!0), _(ue, null, Me(e.field.units, (f) => (y(), _("option", {
          key: f,
          value: f
        }, V(f), 9, Kv))), 128))
      ], 40, Wv)) : (y(), _("span", Gv, V(e.field.defaultUnit), 1))
    ]));
  }
});
function Qv(e) {
  if (!e.jobId)
    return;
  const t = e.facts, n = t == null ? void 0 : t.aggregate, i = e.files[0], r = [];
  for (const a of e.files)
    a.outcome === "fail" ? r.push({
      code: "filecheck-rejected",
      severity: "error",
      message: a.name
    }) : a.outcome === "warn" && r.push({
      code: "filecheck-warning",
      severity: "warning",
      message: a.name
    });
  const s = {
    version: "1.0",
    fileId: e.jobId,
    source: "filecheck",
    status: e.canProceed ? "ready" : e.status === "rejected" ? "failed" : "pending",
    fileName: i == null ? void 0 : i.name,
    pages: (n == null ? void 0 : n.pageCount) || void 0,
    colorPages: (n == null ? void 0 : n.colorPageCount) ?? void 0,
    monoPages: (n == null ? void 0 : n.monoPageCount) ?? void 0,
    canvas: (n == null ? void 0 : n.width) != null && (n == null ? void 0 : n.height) != null ? { w: n.width, h: n.height, bleed: 0, unit: "mm" } : void 0,
    issues: r,
    raw: {
      filecheck: {
        jobId: e.jobId,
        workflowId: e.workflowId,
        status: e.status,
        canProceed: e.canProceed,
        files: e.files,
        facts: e.facts
      }
    }
  };
  return zs.parse(s);
}
const Jv = ["aria-busy"], Xv = {
  key: 0,
  class: "upload-files",
  part: "upload-files"
}, eg = { class: "upload-filename" }, tg = ["onClick"], ng = ["id", "accept", "multiple", "aria-labelledby", "aria-describedby", "aria-invalid"], ig = ["for"], rg = {
  key: 0,
  class: "upload-status"
}, sg = { class: "upload-filename" }, ag = { class: "upload-hint" }, og = { class: "upload-title" }, lg = { class: "upload-hint" }, cg = {
  key: 2,
  class: "upload-wrong-type",
  part: "upload-wrong-type",
  role: "alert"
}, ug = /* @__PURE__ */ Pe({
  __name: "FileUpload",
  props: {
    field: { type: null },
    files: { type: Array },
    analyzing: { type: Boolean },
    error: { type: String },
    failure: { type: String }
  },
  emits: ["file", "remove", "touch"],
  setup(e, { emit: t }) {
    const n = e, i = t, { t: r } = lt(), s = /* @__PURE__ */ Re(!1), a = K(() => n.field.accept.join(", ")), o = K(() => ih(n.field.accept) || void 0), l = K(() => as(n.field)), c = K(() => l.value > 1), u = K(() => n.files ?? []), f = K(() => c.value ? l.value - u.value.length : 1), d = K(
      () => c.value ? [r("upload.limit", { max: l.value }), a.value].filter(Boolean).join(" · ") : a.value
    ), h = /* @__PURE__ */ Re(), m = K(
      () => h.value ?? (n.failure === void 0 ? void 0 : r("upload.failed", { reason: n.failure }).trim())
    );
    function g(U) {
      if (U.length) {
        const j = U.filter((I) => rh(n.field.accept, I.name)), C = j.slice(0, Math.max(0, f.value));
        h.value = j.length < U.length ? r("upload.wrongType", { formats: sh(n.field.accept) }) : C.length < j.length ? r("upload.tooMany", { max: l.value }) : void 0;
        for (const I of C)
          i("file", n.field, I);
      }
      i("touch");
    }
    function k(U) {
      const j = U.target;
      g(Array.from(j.files ?? [])), j.value = "";
    }
    function T(U) {
      var C;
      s.value = !1;
      const j = Array.from(((C = U.dataTransfer) == null ? void 0 : C.files) ?? []);
      g(c.value ? j : j.slice(0, 1));
    }
    function A(U) {
      h.value = void 0, i("remove", n.field, U.fileId), i("touch");
    }
    return (U, j) => (y(), _("div", {
      class: De(["upload", { dragging: s.value, done: !c.value && u.value.length > 0, multiple: c.value }]),
      part: "upload",
      "aria-busy": e.analyzing || void 0,
      onDragover: j[0] || (j[0] = Pn((C) => s.value = !0, ["prevent"])),
      onDragleave: j[1] || (j[1] = (C) => s.value = !1),
      onDrop: Pn(T, ["prevent"])
    }, [
      c.value && u.value.length ? (y(), _("ul", Xv, [
        (y(!0), _(ue, null, Me(u.value, (C) => (y(), _("li", {
          key: C.fileId,
          class: "upload-file",
          part: "upload-file"
        }, [
          E("span", eg, V(C.fileName ?? C.fileId), 1),
          E("button", {
            type: "button",
            class: "upload-remove",
            part: "upload-remove",
            onClick: (I) => A(C)
          }, V(w(r)("artwork.remove")), 9, tg)
        ]))), 128))
      ])) : ie("", !0),
      f.value > 0 || e.analyzing ? (y(), _(ue, { key: 1 }, [
        E("input", {
          id: `pc-control-${e.field.id}`,
          class: "upload-input",
          part: "upload-input",
          type: "file",
          accept: o.value,
          multiple: c.value || void 0,
          "aria-labelledby": e.field.label ? `pc-label-${e.field.id}` : void 0,
          "aria-describedby": e.error ? `pc-error-${e.field.id}` : void 0,
          "aria-invalid": e.error ? "true" : void 0,
          onChange: k
        }, null, 40, ng),
        E("label", {
          class: "upload-zone",
          for: `pc-control-${e.field.id}`
        }, [
          e.analyzing ? (y(), _("span", rg, V(w(r)("upload.analyzing")), 1)) : !c.value && u.value[0] ? (y(), _(ue, { key: 1 }, [
            E("span", sg, V(u.value[0].fileName ?? u.value[0].fileId), 1),
            E("span", ag, V(w(r)("upload.replace")), 1)
          ], 64)) : (y(), _(ue, { key: 2 }, [
            E("span", og, V(c.value && u.value.length ? w(r)("upload.addMore") : w(r)("upload.drop")), 1),
            E("span", lg, V(d.value), 1)
          ], 64))
        ], 8, ig)
      ], 64)) : ie("", !0),
      m.value ? (y(), _("p", cg, V(m.value), 1)) : ie("", !0)
    ], 42, Jv));
  }
}), dg = "https://cdn.filecheck.io/element/v1/filecheck.js", fg = 1e4;
let Zn = null;
function pg(e = dg) {
  return typeof window < "u" && window.Filecheck ? Promise.resolve(window.Filecheck) : Zn || (Zn = new Promise((t, n) => {
    const i = (a) => {
      Zn = null, r.remove(), n(new Error(a));
    }, r = document.createElement("script");
    r.src = e, r.async = !0;
    const s = setTimeout(
      () => i("Filecheck SDK load timed out."),
      fg
    );
    r.addEventListener("load", () => {
      clearTimeout(s), window.Filecheck ? t(window.Filecheck) : i("Filecheck SDK loaded but window.Filecheck is missing.");
    }), r.addEventListener("error", () => {
      clearTimeout(s), i("Filecheck SDK failed to load.");
    }), document.head.appendChild(r);
  }), Zn);
}
const hg = { mm: 1, cm: 10, in: 25.4 }, mg = [
  "artworkSize",
  "pageCount",
  "fileCount",
  "bleed",
  "safety"
];
function vg(e, t) {
  var r, s;
  const n = [];
  for (const a of e) {
    const o = t[a.id];
    if (!(o === void 0 || o === "")) {
      if (a.type === "dimensions" && vt(o)) {
        const l = hg[o.unit] ?? 1;
        n.push({
          artworkSize: {
            width_mm: lo(o.w * l),
            height_mm: lo(o.h * l)
          }
        });
        continue;
      }
      if (a.role === "pages") {
        const l = typeof o == "number" ? o : Number(o);
        Number.isFinite(l) && l > 0 && n.push({ pageCount: { min: l, max: l } });
      }
      if (gi(a)) {
        const l = Array.isArray(o) ? o : [String(o)];
        for (const c of l) {
          const u = (s = (r = a.options.find((f) => f.id === c)) == null ? void 0 : r.filecheck) == null ? void 0 : s.context;
          u && n.push(u);
        }
      }
    }
  }
  if (n.length === 0)
    return null;
  const i = {};
  for (const a of n)
    for (const o of mg) {
      const l = a[o];
      l && (i[o] = { ...i[o] ?? {}, ...l });
    }
  return i;
}
function lo(e) {
  return Math.round(e * 10) / 10;
}
const gg = {
  class: "fc-upload",
  part: "upload"
}, yg = {
  key: 0,
  class: "fc-panel fc-unconfigured"
}, bg = {
  key: 1,
  class: "fc-panel fc-error",
  role: "alert"
}, xg = { class: "fc-panel-title" }, wg = { class: "fc-panel-hint" }, _g = {
  key: 0,
  class: "fc-loading"
}, kg = {
  key: 1,
  class: "field-error",
  role: "status"
}, Sg = /* @__PURE__ */ Pe({
  __name: "FilecheckUpload",
  props: {
    field: { type: null },
    provider: { type: null }
  },
  emits: ["metadata", "touch"],
  setup(e, { emit: t }) {
    const n = e, i = t, { t: r } = lt(), s = /* @__PURE__ */ Re(null), a = /* @__PURE__ */ Re(
      n.provider.publishableKey ? "loading" : "unconfigured"
    ), o = /* @__PURE__ */ Re("");
    let l = null, c = null;
    const u = en(xr, null), f = K(() => {
      var T;
      if (!u)
        return null;
      const k = ((T = u.cfg.visibleFields) == null ? void 0 : T.value) ?? [];
      return vg(k, u.cfg.selections);
    });
    at(f, (k) => {
      var T;
      (T = l == null ? void 0 : l.setContext) == null || T.call(l, k ?? null);
    });
    function d() {
      var k;
      return eo((k = u == null ? void 0 : u.locale) == null ? void 0 : k.value) ?? (typeof document < "u" ? eo(document.documentElement.lang) : void 0);
    }
    async function h() {
      var U, j, C;
      const k = n.provider.publishableKey, T = (U = n.field.filecheck) == null ? void 0 : U.workflowId, A = (j = n.field.filecheck) != null && j.workflow ? /* @__PURE__ */ _e(n.field.filecheck.workflow) : void 0;
      if (!k || !T && !A) {
        a.value = "unconfigured";
        return;
      }
      a.value = "loading", o.value = "";
      try {
        const I = await pg(n.provider.scriptUrl);
        if (!s.value)
          return;
        const b = I(k, {
          agentId: n.provider.agentId,
          iframeSrc: n.provider.iframeSrc
        }), S = d();
        l = b.elements.create("intake", {
          // An inline workflow wins: it is the blueprint author's exact
          // intent, and demo blueprints rely on it to run against any
          // tenant with nothing saved in the Filecheck admin.
          ...A ? { workflow: A } : { workflowId: T },
          preview: n.provider.preview ?? !1,
          ...S ? { locale: S } : {}
        }), c = l.on("status", (B) => {
          i("metadata", B), i("touch");
        }), l.on("error", (B) => {
          const me = B;
          o.value = (me == null ? void 0 : me.message) ?? "Filecheck reported an error.";
        });
        const q = f.value;
        q && ((C = l.setContext) == null || C.call(l, q)), l.mount(s.value), a.value = "active";
      } catch (I) {
        a.value = "error", o.value = I instanceof Error ? I.message : "Filecheck failed to load.";
      }
    }
    function m() {
      c == null || c(), c = null;
      try {
        l == null || l.unmount();
      } catch {
      }
      l = null;
    }
    function g() {
      m(), h();
    }
    return Ts(() => {
      h();
    }), at(
      () => {
        var k, T;
        return [
          n.provider.publishableKey,
          n.provider.scriptUrl,
          n.provider.iframeSrc,
          n.provider.agentId,
          (k = n.field.filecheck) == null ? void 0 : k.workflowId,
          (T = n.field.filecheck) == null ? void 0 : T.workflow
        ];
      },
      () => {
        m(), h();
      }
    ), $s(m), (k, T) => (y(), _("div", gg, [
      a.value === "unconfigured" ? (y(), _("div", yg, [...T[0] || (T[0] = [
        E("span", { class: "fc-panel-title" }, "Filecheck upload", -1),
        E("span", { class: "fc-panel-hint" }, " Add your Filecheck publishable key in the store settings (or preview settings) to activate validated uploads for this field. ", -1)
      ])])) : a.value === "error" ? (y(), _("div", bg, [
        E("span", xg, V(w(r)("upload.unavailable")), 1),
        E("span", wg, V(o.value), 1),
        E("button", {
          type: "button",
          class: "fc-retry",
          onClick: g
        }, V(w(r)("upload.retry")), 1)
      ])) : (y(), _(ue, { key: 2 }, [
        a.value === "loading" ? (y(), _("p", _g, V(w(r)("upload.secureLoading")), 1)) : ie("", !0),
        E("div", {
          ref_key: "slot",
          ref: s,
          class: "fc-slot"
        }, null, 512),
        o.value ? (y(), _("p", kg, V(o.value), 1)) : ie("", !0)
      ], 64))
    ]));
  }
}), Tg = {
  key: 0,
  class: "artwork",
  part: "artwork"
}, $g = { class: "artwork-lead" }, Ag = ["src"], Cg = { class: "artwork-body" }, Ig = {
  class: "artwork-name",
  part: "artwork-name"
}, Eg = {
  key: 0,
  class: "artwork-meta",
  part: "artwork-meta"
}, Ng = { class: "artwork-actions" }, Og = {
  key: 1,
  class: "producers"
}, Pg = {
  key: 0,
  class: "producer-or",
  "aria-hidden": "true"
}, Mg = ["onClick"], Rg = { class: "producer-label" }, Fg = {
  key: 0,
  class: "producer-description"
}, jg = {
  key: 1,
  class: "producer-or",
  "aria-hidden": "true"
}, qg = {
  class: "producer-or",
  "aria-hidden": "true"
}, Lg = ["onClick"], zg = { class: "producer-label" }, Dg = {
  key: 0,
  class: "producer-description"
}, Ug = /* @__PURE__ */ Pe({
  __name: "ArtworkField",
  props: {
    field: { type: null },
    error: { type: String }
  },
  setup(e) {
    const t = e, n = en(xr);
    if (!n)
      throw new Error("ArtworkField must be rendered inside <print-configurator>.");
    const { cfg: i, validation: r, producers: s } = n, { t: a } = lt(), o = K(
      () => {
        var S, q, B;
        return t.field.providerId === "filecheck" && !!((S = t.field.filecheck) != null && S.workflowId || (q = t.field.filecheck) != null && q.workflow) && ((B = i.provider) == null ? void 0 : B.mode) === "element";
      }
    ), l = K(() => {
      var q;
      const S = i.schema.value;
      return !!S && ((q = Al(S)) == null ? void 0 : q.id) === t.field.id;
    }), c = K(() => i.fieldFile(t.field.id)), u = K(
      () => s.forField(t.field.id, l.value)
    ), f = K(() => {
      const S = i.selections[t.field.id];
      return Array.isArray(S) ? S.length > 0 : typeof S == "string" && S !== "";
    }), d = K(() => {
      var q;
      const S = (q = c.value) == null ? void 0 : q.source;
      return S ? u.value.find((B) => B.id === S) ?? null : null;
    }), h = K(() => f.value && !d.value), m = K(() => t.field.display === "producer"), g = K(
      () => m.value ? u.value : u.value.filter((S) => S.order < ps)
    ), k = K(
      () => m.value ? [] : u.value.filter((S) => S.order >= ps)
    ), T = K(() => {
      const S = c.value;
      return S ? S.fileName ? S.fileName : d.value ? a("artwork.designName") : S.fileId : "";
    }), A = /* @__PURE__ */ Re(!1), U = K(() => {
      var q, B;
      const S = (B = (q = c.value) == null ? void 0 : q.raw) == null ? void 0 : B.previewUrl;
      return A.value || typeof S != "string" || !/^https:\/\//.test(S) ? "" : S;
    });
    at(
      () => {
        var S, q;
        return (q = (S = c.value) == null ? void 0 : S.raw) == null ? void 0 : q.previewUrl;
      },
      () => {
        A.value = !1;
      }
    );
    const j = K(() => {
      var we;
      const S = c.value;
      if (!S)
        return "";
      const q = [], B = i.schema.value, me = ((we = i.file.value) == null ? void 0 : we.fileId) === S.fileId;
      return S.pages !== void 0 && B && me && Rh(B) && q.push(
        S.pages === 1 ? a("artwork.pageCountOne") : a("artwork.pageCount", { count: S.pages })
      ), S.canvas && q.push(`${S.canvas.w} × ${S.canvas.h} ${S.canvas.unit}`), q.join(" · ");
    });
    function C(S) {
      i.setFile(Qv(S), t.field.id), S.canProceed && S.jobId ? i.select(t.field.id, S.jobId) : i.select(t.field.id, "");
    }
    function I(S) {
      s.activate(S, t.field.id), r.touch(t.field.id);
    }
    function b() {
      i.setFile(void 0, t.field.id), i.select(t.field.id, ""), r.touch(t.field.id);
    }
    return (S, q) => d.value ? (y(), _("div", Tg, [
      E("div", $g, [
        U.value ? (y(), _("img", {
          key: 0,
          class: "artwork-thumb",
          part: "artwork-thumb",
          src: U.value,
          alt: "",
          onError: q[0] || (q[0] = (B) => A.value = !0)
        }, null, 40, Ag)) : ie("", !0),
        E("div", Cg, [
          E("span", Ig, V(T.value), 1),
          j.value ? (y(), _("span", Eg, V(j.value), 1)) : ie("", !0)
        ])
      ]),
      E("div", Ng, [
        E("button", {
          type: "button",
          class: "artwork-action",
          part: "artwork-change",
          onClick: q[1] || (q[1] = (B) => I(d.value.id))
        }, V(w(a)("artwork.change")), 1),
        E("button", {
          type: "button",
          class: "artwork-action",
          part: "artwork-remove",
          onClick: b
        }, V(w(a)("artwork.remove")), 1)
      ])
    ])) : (y(), _("div", Og, [
      h.value ? ie("", !0) : (y(!0), _(ue, { key: 0 }, Me(g.value, (B, me) => (y(), _(ue, {
        key: B.id
      }, [
        m.value && me > 0 ? (y(), _("p", Pg, [
          E("span", null, V(w(a)("artwork.or")), 1)
        ])) : ie("", !0),
        E("button", {
          type: "button",
          class: "producer",
          part: "producer",
          onClick: (we) => I(B.id)
        }, [
          E("span", Rg, V(B.label), 1),
          B.description ? (y(), _("span", Fg, V(B.description), 1)) : ie("", !0)
        ], 8, Mg),
        m.value ? ie("", !0) : (y(), _("p", jg, [
          E("span", null, V(w(a)("artwork.or")), 1)
        ]))
      ], 64))), 128)),
      !m.value && o.value && w(i).provider ? (y(), ke(Sg, {
        key: 1,
        field: e.field,
        provider: w(i).provider,
        onMetadata: C,
        onTouch: q[2] || (q[2] = (B) => w(r).touch(e.field.id))
      }, null, 8, ["field", "provider"])) : m.value ? ie("", !0) : (y(), ke(ug, {
        key: 2,
        field: e.field,
        files: w(i).uploads[e.field.id],
        analyzing: (w(i).uploading[e.field.id] ?? 0) > 0,
        error: e.error,
        failure: w(i).uploadErrors[e.field.id],
        onFile: q[3] || (q[3] = (B, me) => w(i).handleFile(B, me)),
        onRemove: q[4] || (q[4] = (B, me) => w(i).removeUpload(B, me)),
        onTouch: q[5] || (q[5] = (B) => w(r).touch(e.field.id))
      }, null, 8, ["field", "files", "analyzing", "error", "failure"])),
      h.value ? ie("", !0) : (y(!0), _(ue, { key: 3 }, Me(k.value, (B) => (y(), _(ue, {
        key: B.id
      }, [
        E("p", qg, [
          E("span", null, V(w(a)("artwork.or")), 1)
        ]),
        E("button", {
          type: "button",
          class: "producer",
          part: "producer",
          onClick: (me) => I(B.id)
        }, [
          E("span", zg, V(B.label), 1),
          B.description ? (y(), _("span", Dg, V(B.description), 1)) : ie("", !0)
        ], 8, Lg)
      ], 64))), 128))
    ]));
  }
}), Vg = {
  key: 0,
  class: "recap",
  part: "summary-recap"
}, Bg = { part: "recap-label" }, Hg = { part: "recap-value" }, Zg = {
  key: 1,
  class: "recap-empty"
}, Wg = /* @__PURE__ */ Pe({
  __name: "SummaryPanel",
  props: {
    sections: { type: Array },
    selections: { type: Object },
    file: { type: null },
    uploads: { type: Object },
    records: { type: Object }
  },
  setup(e) {
    const t = e, { t: n } = lt(), i = K(
      () => Gl(t.sections, t.selections, t.file, {
        quantityLabel: n("quantity.label"),
        artworkLabel: n("artwork.label"),
        designName: n("artwork.designName"),
        uploads: t.uploads,
        records: t.records
      })
    );
    return (r, s) => i.value.length ? (y(), _("dl", Vg, [
      (y(!0), _(ue, null, Me(i.value, (a) => (y(), _("div", {
        key: a.fieldId,
        class: "recap-row",
        part: "recap-row"
      }, [
        E("dt", Bg, V(a.label), 1),
        E("dd", Hg, V(a.value), 1)
      ]))), 128))
    ])) : (y(), _("p", Zg, V(w(n)("recap.empty")), 1));
  }
}), Kg = /* @__PURE__ */ Pe({
  __name: "InfoBlock",
  props: {
    field: { type: null }
  },
  setup(e) {
    return (t, n) => e.field.body ? (y(), ke(w(bi), {
      key: 0,
      tag: "p",
      class: "info-note",
      part: "field-help",
      text: e.field.body
    }, null, 8, ["text"])) : ie("", !0);
  }
}), Xl = /* @__PURE__ */ Pe({
  __name: "FieldHost",
  props: {
    field: { type: null }
  },
  setup(e) {
    const t = e, n = en(xr);
    if (!n)
      throw new Error("FieldHost must be rendered inside <print-configurator>.");
    const { cfg: i, validation: r } = n, s = K(() => i.selections[t.field.id]), a = K(() => r.errorFor(t.field.id)), o = K(() => {
      const u = s.value;
      return Array.isArray(u) ? u : typeof u == "string" && u !== "" ? [u] : [];
    }), l = K(() => {
      if (!Yt(t.field) || !i.schema.value)
        return [];
      const u = i.schema.value;
      return gn(t.field).filter(
        (f) => !_h(u, i.selections, t.field.id, f.id)
      ).map((f) => f.id);
    });
    function c(u) {
      t.field.type === "select-many" ? i.toggle(t.field, u) : i.select(t.field.id, u), r.touch(t.field.id);
    }
    return (u, f) => (y(), ke(Qm, {
      field: e.field,
      error: a.value
    }, {
      default: qo(() => [
        e.field.type === "select-one" || e.field.type === "select-many" ? (y(), ke(fu(w(oo)[e.field.display] ?? w(oo).pills), {
          key: 0,
          field: e.field,
          "selected-ids": o.value,
          "unavailable-ids": l.value,
          error: a.value,
          onPick: c
        }, null, 40, ["field", "selected-ids", "unavailable-ids", "error"])) : e.field.type === "quantity" ? (y(), ke(ov, {
          key: 1,
          field: e.field,
          value: s.value,
          error: a.value,
          onSelect: f[0] || (f[0] = (d) => w(i).select(e.field.id, d)),
          onTouch: f[1] || (f[1] = (d) => w(r).touch(e.field.id))
        }, null, 8, ["field", "value", "error"])) : e.field.type === "quantities" ? (y(), ke(Av, {
          key: 2,
          field: e.field,
          value: s.value,
          "unavailable-ids": l.value,
          error: a.value,
          onSelect: f[2] || (f[2] = (d) => w(i).select(e.field.id, d)),
          onTouch: f[3] || (f[3] = (d) => w(r).touch(e.field.id))
        }, null, 8, ["field", "value", "unavailable-ids", "error"])) : e.field.type === "number" ? (y(), ke(Fv, {
          key: 3,
          field: e.field,
          value: s.value,
          error: a.value,
          onSelect: f[4] || (f[4] = (d) => w(i).select(e.field.id, d)),
          onTouch: f[5] || (f[5] = (d) => w(r).touch(e.field.id))
        }, null, 8, ["field", "value", "error"])) : e.field.type === "text" ? (y(), ke(Lv, {
          key: 4,
          field: e.field,
          value: s.value,
          error: a.value,
          onSelect: f[6] || (f[6] = (d) => w(i).select(e.field.id, d)),
          onTouch: f[7] || (f[7] = (d) => w(r).touch(e.field.id))
        }, null, 8, ["field", "value", "error"])) : e.field.type === "dimensions" ? (y(), ke(Yv, {
          key: 5,
          field: e.field,
          value: s.value,
          error: a.value,
          onSelect: f[8] || (f[8] = (d) => w(i).select(e.field.id, d)),
          onTouch: f[9] || (f[9] = (d) => w(r).touch(e.field.id))
        }, null, 8, ["field", "value", "error"])) : e.field.type === "file" ? (y(), ke(Ug, {
          key: 6,
          field: e.field,
          error: a.value
        }, null, 8, ["field", "error"])) : e.field.type === "info" && e.field.display === "summary" ? (y(), ke(Wg, {
          key: 7,
          sections: w(i).visibleSections.value,
          selections: w(i).selections,
          file: w(i).file.value,
          uploads: w(i).uploads,
          records: w(i).records
        }, null, 8, ["sections", "selections", "file", "uploads", "records"])) : e.field.type === "info" ? (y(), ke(Kg, {
          key: 8,
          field: e.field
        }, null, 8, ["field"])) : ie("", !0)
      ]),
      _: 1
    }, 8, ["field", "error"]));
  }
}), Gg = {
  class: "section-title",
  part: "section-title"
}, Yg = /* @__PURE__ */ Pe({
  __name: "SectionStack",
  props: {
    sections: { type: Array }
  },
  setup(e) {
    return (t, n) => (y(!0), _(ue, null, Me(e.sections, (i) => (y(), _("section", {
      key: i.section.id,
      class: "section",
      part: "section"
    }, [
      E("h3", Gg, V(i.section.title), 1),
      (y(!0), _(ue, null, Me(i.fields, (r) => (y(), ke(Xl, {
        key: r.id,
        field: r
      }, null, 8, ["field"]))), 128))
    ]))), 128));
  }
}), Qg = { class: "wizard" }, Jg = {
  class: "wizard-nav",
  part: "wizard-nav"
}, Xg = ["part", "aria-current"], ey = ["onClick"], ty = {
  class: "wizard-step-index",
  "aria-hidden": "true"
}, ny = { class: "wizard-step-title" }, iy = {
  key: 0,
  class: "section",
  part: "section"
}, ry = { class: "wizard-actions" }, sy = /* @__PURE__ */ Pe({
  __name: "SectionWizard",
  props: {
    sections: { type: Array },
    issues: { type: Array }
  },
  emits: ["blocked"],
  setup(e, { expose: t, emit: n }) {
    const i = e, r = n, { t: s } = lt(), a = /* @__PURE__ */ Re(0), o = /* @__PURE__ */ Re(null);
    at(
      () => i.sections.length,
      (g) => {
        a.value > g - 1 && (a.value = Math.max(0, g - 1));
      }
    );
    const l = K(() => i.sections[a.value]), c = K(() => a.value >= i.sections.length - 1);
    function u(g) {
      const k = i.sections[g];
      if (!k)
        return [];
      const T = new Set(k.fields.map((A) => A.id));
      return i.issues.filter((A) => T.has(A.fieldId));
    }
    function f(g) {
      return g === a.value ? "active" : g < a.value && u(g).length === 0 ? "done" : "todo";
    }
    async function d(g) {
      var k;
      a.value = Math.max(0, Math.min(g, i.sections.length - 1)), await qn(), (k = o.value) == null || k.focus();
    }
    function h() {
      const g = u(a.value);
      if (g.length > 0) {
        r("blocked", g);
        return;
      }
      d(a.value + 1);
    }
    function m() {
      d(a.value - 1);
    }
    return t({ goTo: d, current: a }), (g, k) => (y(), _("div", Qg, [
      E("ol", Jg, [
        (y(!0), _(ue, null, Me(e.sections, (T, A) => (y(), _("li", {
          key: T.section.id,
          class: De(["wizard-step", f(A)]),
          part: `wizard-step wizard-step-${f(A)}`,
          "aria-current": A === a.value ? "step" : void 0
        }, [
          E("button", {
            type: "button",
            class: "wizard-step-button",
            onClick: (U) => d(A)
          }, [
            E("span", ty, V(f(A) === "done" ? "✓" : A + 1), 1),
            E("span", ny, V(T.section.title), 1)
          ], 8, ey)
        ], 10, Xg))), 128))
      ]),
      l.value ? (y(), _("section", iy, [
        E("h3", {
          ref_key: "heading",
          ref: o,
          class: "section-title",
          part: "section-title",
          tabindex: "-1"
        }, V(l.value.section.title), 513),
        (y(!0), _(ue, null, Me(l.value.fields, (T) => (y(), ke(Xl, {
          key: T.id,
          field: T
        }, null, 8, ["field"]))), 128))
      ])) : ie("", !0),
      E("div", ry, [
        a.value > 0 ? (y(), _("button", {
          key: 0,
          type: "button",
          class: "wizard-back",
          part: "wizard-back",
          onClick: m
        }, V(w(s)("wizard.back")), 1)) : ie("", !0),
        c.value ? ie("", !0) : (y(), _("button", {
          key: 1,
          type: "button",
          class: "wizard-next",
          part: "wizard-next",
          onClick: h
        }, V(w(s)("wizard.continue")), 1))
      ])
    ]));
  }
}), ay = {
  class: "summary",
  part: "summary"
}, oy = { part: "summary-title" }, ly = { class: "lines" }, cy = { part: "summary-line-label" }, uy = { part: "summary-line-value" }, dy = {
  class: "subtotal",
  part: "summary-net"
}, fy = { part: "summary-net-label" }, py = { part: "summary-net-value" }, hy = {
  class: "tax-line",
  part: "summary-tax"
}, my = { part: "summary-tax-label" }, vy = { part: "summary-tax-value" }, gy = {
  class: "total",
  part: "summary-total",
  "aria-live": "polite",
  "aria-atomic": "true"
}, yy = { part: "summary-total-label" }, by = { part: "price" }, xy = {
  key: 1,
  class: "tax-included",
  part: "summary-tax-included"
}, wy = {
  key: 2,
  class: "unit-price",
  part: "summary-unit"
}, _y = {
  key: 3,
  class: "next-break",
  part: "summary-hint"
}, ky = {
  key: 4,
  class: "price-note",
  part: "summary-note"
}, Sy = {
  key: 5,
  class: "unavailable",
  role: "status"
}, Ty = ["disabled"], $y = {
  class: "visually-hidden",
  role: "status"
}, Ay = /* @__PURE__ */ Pe({
  __name: "PriceSummary",
  props: {
    price: { type: [Object, null] },
    locale: { type: String },
    priceFormat: { type: Object },
    priceNote: { type: String },
    tax: { type: Object },
    nextBreak: { type: Object },
    holds: { type: Array },
    issueCount: { type: Number }
  },
  emits: ["submit"],
  setup(e, { emit: t }) {
    const n = e, i = t, { t: r } = lt();
    function s(m) {
      var g;
      return nm(
        m,
        ((g = n.price) == null ? void 0 : g.currency) ?? "USD",
        n.locale,
        n.priceFormat
      );
    }
    const a = K(
      () => {
        var m;
        return (((m = n.price) == null ? void 0 : m.lines) ?? []).filter(
          (g) => !(g.amount === 0 && (g.stage === "base" || g.stage === "percent" || g.stage === "multiplier"))
        );
      }
    ), o = K(() => {
      var g;
      const m = n.nextBreak;
      if (!(!m || (g = n.price) != null && g.unavailable))
        return m.percentOff !== void 0 ? r("summary.nextBreakPercent", {
          count: m.add,
          percent: no(m.percentOff, n.locale)
        }) : r("summary.nextBreakPrice", { count: m.add, unitPrice: s(m.unitPrice) });
    }), l = K(
      () => {
        var m, g;
        return (((m = n.price) == null ? void 0 : m.quantity) ?? 1) > 1 && !((g = n.price) != null && g.unavailable);
      }
    ), c = K(() => {
      const m = n.price;
      if (!(!n.tax || !m || m.unavailable))
        return dm(m.total, m.currency, n.tax);
    }), u = K(() => {
      var m, g;
      return {
        tax: ((m = n.tax) == null ? void 0 : m.name) ?? r("tax.name"),
        rate: no(((g = n.tax) == null ? void 0 : g.rate) ?? 0, n.locale)
      };
    }), f = K(() => {
      var m;
      return c.value !== void 0 && ((m = n.tax) == null ? void 0 : m.mode) === "exclusive";
    }), d = K(
      () => {
        var m, g;
        return f.value ? ((m = c.value) == null ? void 0 : m.gross) ?? 0 : ((g = n.price) == null ? void 0 : g.total) ?? 0;
      }
    ), h = K(() => {
      const m = n.price;
      return m ? f.value && m.quantity > 0 ? d.value / m.quantity : m.unitPrice : 0;
    });
    return (m, g) => {
      var k, T;
      return y(), _("aside", ay, [
        E("h3", oy, V(w(r)("summary.title")), 1),
        E("ul", ly, [
          (y(!0), _(ue, null, Me(a.value, (A, U) => (y(), _("li", {
            key: U,
            part: "summary-line"
          }, [
            E("span", cy, V(w(sm)(w(r), A)), 1),
            E("span", uy, V(s(A.amount)), 1)
          ]))), 128))
        ]),
        f.value && c.value ? (y(), _(ue, { key: 0 }, [
          E("div", dy, [
            E("span", fy, V(w(r)("summary.totalNet", u.value)), 1),
            E("span", py, V(s(c.value.net)), 1)
          ]),
          E("div", hy, [
            E("span", my, V(w(r)("summary.tax", u.value)), 1),
            E("span", vy, V(s(c.value.tax)), 1)
          ])
        ], 64)) : ie("", !0),
        E("div", gy, [
          E("span", yy, V(f.value ? w(r)("summary.totalGross", u.value) : w(r)("summary.total")), 1),
          E("strong", by, V(s(d.value)), 1)
        ]),
        c.value && !f.value ? (y(), _("p", xy, V(w(r)("summary.taxIncluded", { ...u.value, amount: s(c.value.tax) })), 1)) : ie("", !0),
        l.value ? (y(), _("p", wy, V(w(r)("summary.unitPrice", {
          quantity: ((k = e.price) == null ? void 0 : k.quantity) ?? 0,
          unitPrice: s(h.value)
        })), 1)) : ie("", !0),
        o.value ? (y(), _("p", _y, V(o.value), 1)) : ie("", !0),
        e.priceNote ? (y(), _("p", ky, V(e.priceNote), 1)) : ie("", !0),
        (T = e.price) != null && T.unavailable ? (y(), _("p", Sy, V(w(r)(
          e.price.unavailableReason === "formula" ? "summary.unpriceable" : "summary.unavailable"
        )), 1)) : ie("", !0),
        (y(!0), _(ue, null, Me(e.holds.filter((A) => A.message), (A) => (y(), _("p", {
          key: A.key,
          class: "hold-message",
          part: "hold-message",
          role: "status"
        }, V(A.message), 1))), 128)),
        E("button", {
          type: "button",
          class: "cta",
          part: "cta",
          disabled: e.holds.length > 0,
          onClick: g[0] || (g[0] = (A) => i("submit"))
        }, V(w(r)("summary.addToCart")), 9, Ty),
        E("span", $y, V(e.issueCount > 0 ? w(r)("summary.issues", { count: e.issueCount }) : ""), 1)
      ]);
    };
  }
}), Cy = {
  key: 0,
  class: "state"
}, Iy = {
  key: 1,
  class: "state error",
  role: "alert"
}, Ey = {
  key: 2,
  class: "layout"
}, Ny = { class: "main" }, Oy = /* @__PURE__ */ Pe({
  __name: "PrintConfigurator.ce",
  props: {
    productId: { type: String },
    configUrl: { type: String },
    uploadEndpoint: { type: String },
    turnstileUrl: { type: String },
    currency: { type: String },
    locale: { type: String },
    priceFormat: { type: [String, Object] },
    priceNote: { type: String },
    taxMode: { type: String },
    taxRate: { type: [String, Number] },
    taxName: { type: String },
    strings: { type: [String, Object] },
    provider: { type: null },
    config: { type: null },
    variantOptions: { type: [String, Object] }
  },
  emits: ["submit", "invalid", "unconfigured"],
  setup(e, { expose: t, emit: n }) {
    const i = e, r = n;
    function s(q) {
      if (q)
        try {
          const B = typeof q == "string" ? JSON.parse(q) : q;
          return Xp.parse(B);
        } catch {
          return;
        }
    }
    const a = Zh({
      configUrl: i.configUrl,
      uploadEndpoint: i.uploadEndpoint,
      turnstileUrl: i.turnstileUrl,
      provider: s(i.provider),
      inlineConfig: i.config,
      locale: () => i.locale
    }), o = K(() => om(i.strings)), l = Ql(() => o.value);
    Vr(Jl, l);
    const c = K(() => tm(i.priceFormat)), u = K(() => um(i.taxMode, i.taxRate, i.taxName)), f = lm(
      a.visibleFields,
      a.selections,
      a.price,
      l.t
    ), d = Sd(), h = Kh(), m = Qh({ host: d });
    Vr(xr, { cfg: a, validation: f, producers: m, locale: /* @__PURE__ */ Dc(i, "locale") });
    const g = Gh({ host: d, cfg: a, validation: f, holds: h, producers: m });
    jh(a, m);
    const k = Jh(
      a,
      () => Xh(i.variantOptions),
      (q) => g.exposed.setSelections(q, { source: "variant" })
    ), T = /* @__PURE__ */ Re(null), A = /* @__PURE__ */ Re(null);
    Ts(() => {
      (i.config || i.configUrl) && a.load().then(() => {
        a.unconfigured.value ? r("unconfigured", { productId: i.productId }) : a.schema.value && (k.apply(), g.notifyReady());
      });
    }), at(
      () => i.config,
      (q, B) => {
        q && q !== B && (f.reset(), a.reload({
          inlineConfig: q,
          provider: s(i.provider)
        }).then(() => {
          a.schema.value && (k.apply(), g.notifyReady());
        }));
      }
    );
    const U = K(() => {
      const q = {}, B = a.schema.value;
      if (!B)
        return q;
      for (const me of B.sections)
        for (const we of me.fields)
          if (q[we.id] = we.label ?? we.id, Yt(we))
            for (const $ of we.options)
              q[`${we.id}:${$.id}`] = $.label;
      return q;
    });
    function j() {
      return !a.schema.value || !a.price.value ? null : {
        productId: a.schema.value.productId,
        selections: { ...a.selections },
        quantity: a.price.value.quantity,
        file: a.file.value,
        price: a.price.value,
        sku: a.price.value.sku,
        labels: U.value,
        /* The cart line already names the variant ("Klappkarte / Matt"):
           a field it answered would repeat it. */
        display: Gl(
          k.shownSections.value,
          a.selections,
          a.file.value,
          {
            quantityLabel: l.t("quantity.label"),
            artworkLabel: l.t("artwork.label"),
            designName: l.t("artwork.designName"),
            fileLinkLabel: l.t("upload.downloadLink"),
            uploads: a.uploads,
            records: a.records
          }
        ),
        files: C()
      };
    }
    function C() {
      return a.visibleSections.value.flatMap(
        ({ fields: q }) => q.flatMap(
          (B) => (a.uploads[B.id] ?? []).map((me) => {
            var $;
            const we = ($ = me.raw) == null ? void 0 : $.downloadUrl;
            return {
              fieldId: B.id,
              fileId: me.fileId,
              ...me.fileName ? { fileName: me.fileName } : {},
              ...typeof we == "string" && we.startsWith("https://") ? { downloadUrl: we } : {}
            };
          })
        )
      );
    }
    function I(q) {
      var me, we;
      const B = (me = T.value) == null ? void 0 : me.querySelector(`[data-field-id="${q}"]`);
      B && (B.scrollIntoView({ behavior: "smooth", block: "center" }), (we = B.querySelector(
        "button, input, select, textarea, [tabindex]"
      )) == null || we.focus({ preventScroll: !0 }));
    }
    function b() {
      var me, we, $;
      const q = j();
      if (!q)
        return;
      if (h.held.value) {
        r("invalid", {
          productId: q.productId,
          issues: [],
          holds: h.list.value
        });
        return;
      }
      const B = f.touchAll();
      if (B.length > 0 || (me = a.price.value) != null && me.unavailable) {
        const L = B[0];
        if (L) {
          const J = k.shownSections.value.findIndex(
            (he) => he.fields.some((ge) => ge.id === L.fieldId)
          );
          ((we = a.schema.value) == null ? void 0 : we.layout) === "wizard" && J >= 0 && (($ = A.value) == null || $.goTo(J)), I(L.fieldId);
        }
        r("invalid", {
          productId: q.productId,
          issues: B
        });
        return;
      }
      r("submit", { ...q, valid: !0 });
    }
    function S(q) {
      for (const me of q)
        f.touch(me.fieldId);
      const B = q[0];
      B && I(B.fieldId);
    }
    return t(g.exposed), (q, B) => w(a).unconfigured.value ? ie("", !0) : (y(), _("div", {
      key: 0,
      ref_key: "root",
      ref: T,
      class: "configurator",
      part: "base"
    }, [
      w(a).loading.value ? (y(), _("p", Cy, V(w(l).t("state.loading")), 1)) : w(a).error.value ? (y(), _("p", Iy, V(w(a).error.value), 1)) : w(a).schema.value ? (y(), _("div", Ey, [
        E("div", Ny, [
          w(a).schema.value.layout === "wizard" ? (y(), ke(sy, {
            key: 0,
            ref_key: "wizard",
            ref: A,
            sections: w(k).shownSections.value,
            issues: w(f).issues.value,
            onBlocked: S
          }, null, 8, ["sections", "issues"])) : (y(), ke(Yg, {
            key: 1,
            sections: w(k).shownSections.value
          }, null, 8, ["sections"]))
        ]),
        Ze(Ay, {
          price: w(a).price.value,
          locale: i.locale,
          "price-format": c.value,
          "price-note": i.priceNote,
          tax: u.value,
          "next-break": w(a).nextBreak.value,
          holds: w(h).list.value,
          "issue-count": w(f).issues.value.length,
          onSubmit: b
        }, null, 8, ["price", "locale", "price-format", "price-note", "tax", "next-break", "holds", "issue-count"])
      ])) : ie("", !0)
    ], 512));
  }
}), Py = ":host{--pc-color-accent: #1a1a1a;--pc-color-accent-contrast: #ffffff;--pc-color-accent-soft: #f6f6f4;--pc-color-surface: #ffffff;--pc-color-surface-alt: #fafafa;--pc-color-border: #e0e0dc;--pc-color-text: #1a1a1a;--pc-color-text-muted: #6b7280;--pc-color-danger: #c0392b;--pc-color-focus: var(--pc-color-accent);--pc-font-family: inherit;--pc-font-size: 1em;--pc-label-weight: 600;--pc-radius-control: 8px;--pc-radius-card: 12px;--pc-space: 4px;--pc-shadow-card: none;--pc-cta-bg: var(--pc-color-accent);--pc-cta-color: var(--pc-color-accent-contrast);--pc-swatch-size: 44px;--pc-card-image-height: 90px;display:block;container:pc-root / inline-size;font-family:var(--pc-font-family);font-size:var(--pc-font-size);color:var(--pc-color-text)}", My = '*{box-sizing:border-box}.visually-hidden{position:absolute;width:1px;height:1px;margin:-1px;overflow:hidden;clip:rect(0 0 0 0);white-space:nowrap}.state{padding:calc(var(--pc-space) * 8);text-align:center;color:var(--pc-color-text-muted)}.state.error{color:var(--pc-color-danger)}.layout{display:grid;grid-template-columns:minmax(0,1fr) 300px;gap:calc(var(--pc-space) * 6);align-items:start}.section{margin-bottom:calc(var(--pc-space) * 6);padding:calc(var(--pc-space) * 5);border:1px solid var(--pc-color-border);border-radius:var(--pc-radius-card);background:var(--pc-color-surface);box-shadow:var(--pc-shadow-card)}.section-title{margin:0 0 calc(var(--pc-space) * 4);text-transform:uppercase;letter-spacing:.04em;font-size:.95em;color:var(--pc-color-text);outline:none}.field{margin-bottom:calc(var(--pc-space) * 5)}.field:last-child{margin-bottom:0}.field-head{display:flex;align-items:center;gap:calc(var(--pc-space) * 1.5);margin-bottom:calc(var(--pc-space) * 2)}.field-label{display:block;font-weight:var(--pc-label-weight)}.req{color:var(--pc-color-danger)}.help{margin:0 0 calc(var(--pc-space) * 2);font-size:.85em;color:var(--pc-color-text-muted)}.tip{display:inline-flex;vertical-align:middle}.tip-icon{display:inline-grid;place-items:center;width:24px;height:24px;margin:-4px;padding:0;border:0;border-radius:50%;background:none;color:var(--pc-color-text-muted);cursor:help;font:inherit;line-height:1}.tip-icon:hover{color:var(--pc-color-text)}.tip-bubble{display:none;position:fixed;inset:auto;z-index:2147483000;margin:0;max-width:min(280px,calc(100vw - 16px));padding:calc(var(--pc-space) * 2) calc(var(--pc-space) * 3);border:0;border-radius:var(--pc-radius-control);background:var(--pc-color-text);color:var(--pc-color-surface);box-shadow:0 4px 16px #0000002e;font-family:inherit;font-size:.85em;font-weight:400;font-style:normal;line-height:1.45;letter-spacing:normal;text-align:left;text-transform:none;text-decoration:none;white-space:normal;overflow-wrap:anywhere;overflow:visible;pointer-events:none}.tip-bubble.open{display:block}.tip-bubble strong{font-weight:700}.choice-cell{position:relative;display:flex;min-width:0}.choice-cell>.card,.choice-cell>.choice-row{flex:1;min-width:0}.choice-cell>.tip{position:absolute}.pill.has-tip{padding-right:calc(var(--pc-space) * 5 + 18px)}.pill+.tip{top:50%;right:calc(var(--pc-space) * 3);transform:translateY(-50%)}.pill.active+.tip .tip-icon{color:var(--pc-color-accent-contrast)}.card+.tip{top:calc(var(--pc-space) * 2);left:calc(var(--pc-space) * 2)}.choice-row.has-tip{padding-right:calc(var(--pc-space) * 3 + 28px)}.choice-row+.tip{top:50%;right:calc(var(--pc-space) * 3);transform:translateY(-50%)}.swatch-selected-label .tip,.quantities-name .tip{margin-left:calc(var(--pc-space) * 1.5)}.dropdown-row{display:flex;align-items:center;gap:calc(var(--pc-space) * 2)}.field-error{margin:calc(var(--pc-space) * 2) 0 0;font-size:.85em;color:var(--pc-color-danger)}button:focus-visible,input:focus-visible,select:focus-visible,textarea:focus-visible{outline:2px solid var(--pc-color-focus);outline-offset:2px}.grid{display:grid;gap:calc(var(--pc-space) * 3);grid-template-columns:repeat(auto-fill,minmax(140px,1fr))}.grid.cards{grid-template-columns:repeat(auto-fill,minmax(220px,1fr))}.card{position:relative;display:flex;flex-direction:column;align-items:center;gap:calc(var(--pc-space) * 2);padding:calc(var(--pc-space) * 4);border:2px solid var(--pc-color-border);border-radius:var(--pc-radius-card);background:var(--pc-color-surface);color:var(--pc-color-text);font:inherit;cursor:pointer;transition:border-color .15s ease}.card:hover{border-color:var(--pc-color-accent-soft)}.card.active{border-color:var(--pc-color-accent);background:var(--pc-color-accent-soft)}.card img{max-width:100%;height:var(--pc-card-image-height);object-fit:contain}.card-label{font-size:.9em}.card-description{font-size:.8em;color:var(--pc-color-text-muted)}.check{position:absolute;top:-10px;right:-10px;width:24px;height:24px;border-radius:50%;background:var(--pc-color-accent);color:var(--pc-color-accent-contrast);display:grid;place-items:center;font-size:.8em}.swatches{display:flex;gap:calc(var(--pc-space) * 3);flex-wrap:wrap}.swatch{width:var(--pc-swatch-size);height:var(--pc-swatch-size);border-radius:50%;border:3px solid transparent;cursor:pointer;display:grid;place-items:center}.swatch.active{border-color:var(--pc-color-accent);box-shadow:0 0 0 2px var(--pc-color-surface) inset}.swatch-check{color:#fff;text-shadow:0 0 3px rgb(0 0 0 / .8);font-size:.9em}.swatch-selected-label{margin:calc(var(--pc-space) * 2) 0 0;font-size:.85em;color:var(--pc-color-text-muted)}.pills{display:flex;gap:calc(var(--pc-space) * 3);flex-wrap:wrap}.pill{padding:calc(var(--pc-space) * 2.5) calc(var(--pc-space) * 5);border:2px solid var(--pc-color-border);border-radius:var(--pc-radius-control);background:var(--pc-color-surface);font:inherit;font-weight:var(--pc-label-weight);color:var(--pc-color-text);cursor:pointer}.pill.active{background:var(--pc-color-accent);border-color:var(--pc-color-accent);color:var(--pc-color-accent-contrast)}.choice-list{display:flex;flex-direction:column;gap:calc(var(--pc-space) * 2)}.choice-row{display:flex;align-items:center;gap:calc(var(--pc-space) * 3);padding:calc(var(--pc-space) * 3);border:2px solid var(--pc-color-border);border-radius:var(--pc-radius-control);background:var(--pc-color-surface);color:var(--pc-color-text);font:inherit;text-align:left;cursor:pointer}.choice-row.active{border-color:var(--pc-color-accent);background:var(--pc-color-accent-soft)}.choice-indicator{flex:none;width:20px;height:20px;border:2px solid var(--pc-color-border);border-radius:50%;display:grid;place-items:center;font-size:.7em;color:var(--pc-color-accent-contrast)}.choice-indicator.multi{border-radius:4px}.choice-row.active .choice-indicator{background:var(--pc-color-accent);border-color:var(--pc-color-accent)}.choice-body{display:flex;flex-direction:column}.choice-title{font-weight:var(--pc-label-weight)}.choice-description{font-size:.85em;color:var(--pc-color-text-muted)}.card.unavailable,.pill.unavailable,.swatch.unavailable,.choice-row.unavailable{opacity:.4;cursor:not-allowed;text-decoration:line-through}.dropdown{padding:calc(var(--pc-space) * 2.5);border:1px solid var(--pc-color-border);border-radius:var(--pc-radius-control);background:var(--pc-color-surface);color:var(--pc-color-text);font:inherit;min-width:200px}.quantities-grid{display:grid;gap:calc(var(--pc-space) * 2);grid-template-columns:repeat(auto-fill,minmax(118px,1fr))}.quantities-list{display:flex;flex-direction:column;gap:calc(var(--pc-space) * 2)}.quantities-item{display:flex;flex-direction:column;align-items:center;gap:calc(var(--pc-space) * 2);padding:calc(var(--pc-space) * 3) calc(var(--pc-space) * 2);border:1px solid var(--pc-color-border);border-radius:var(--pc-radius-card);background:var(--pc-color-surface)}.quantities-list .quantities-item{flex-direction:row;justify-content:space-between;padding:calc(var(--pc-space) * 2) calc(var(--pc-space) * 3)}.quantities-item.active{border-color:var(--pc-color-accent);background:var(--pc-color-accent-soft)}.quantities-item.off .quantities-label{text-decoration:line-through;color:var(--pc-color-text-muted)}.quantities-name{display:inline-flex;align-items:center;gap:calc(var(--pc-space) * 2);font-weight:var(--pc-label-weight)}.quantities-swatch{width:1.1em;height:1.1em;border-radius:50%;border:1px solid var(--pc-color-border)}.quantities-image{height:2em;width:auto;object-fit:contain}.quantities-item .stepper button{width:32px}.quantities-item .stepper-value{width:3em}.quantities-table-wrap{overflow-x:auto}.quantities-table{width:100%;border-collapse:collapse}.quantities-table th,.quantities-table td{padding:calc(var(--pc-space) * .75)}.quantities-table th{font-weight:400;white-space:nowrap}.quantities-table thead th{font-size:.9em;color:var(--pc-color-text-muted);text-align:center}.quantities-table .quantities-corner{position:sticky;left:0;z-index:1;background:var(--pc-color-surface);text-align:left;padding-left:0}.quantities-table thead th.off .quantities-label,.quantities-row.off .quantities-label{text-decoration:line-through;color:var(--pc-color-text-muted)}.quantities-table .quantities-rowhead{position:sticky;left:0;z-index:1;padding-left:0;padding-right:calc(var(--pc-space) * 2);background:var(--pc-color-surface);text-align:left}.quantities-table .quantities-name{font-weight:400}.quantities-table .quantities-swatch{border-radius:4px}.quantities-cell{box-sizing:border-box;width:100%;min-width:3.5em;padding:calc(var(--pc-space) * 2) calc(var(--pc-space) * 2.5);border:1px solid var(--pc-color-border);border-radius:999px;background:var(--pc-color-surface);color:var(--pc-color-text);font:inherit;-moz-appearance:textfield;-webkit-appearance:textfield;appearance:textfield}.quantities-cell::-webkit-outer-spin-button,.quantities-cell::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}.quantities-cell.active{border-color:var(--pc-color-accent);background:var(--pc-color-accent-soft)}.quantities-cell:disabled{opacity:.45;cursor:not-allowed}.quantities-total{margin:calc(var(--pc-space) * 2) 0 0;text-align:right;font-size:.9em;color:var(--pc-color-text-muted)}.stepper{display:inline-flex;align-items:stretch;border:1px solid var(--pc-color-border);border-radius:var(--pc-radius-control);overflow:hidden}.stepper button{width:40px;border:none;background:var(--pc-color-surface-alt);color:var(--pc-color-text);font-size:1.2em;cursor:pointer}.stepper button:disabled{opacity:.4;cursor:not-allowed}.stepper-value{width:4.5em;border:none;text-align:center;font:inherit;font-weight:var(--pc-label-weight);color:var(--pc-color-text);background:var(--pc-color-surface);-moz-appearance:textfield;-webkit-appearance:textfield;appearance:textfield}.stepper-value::-webkit-outer-spin-button,.stepper-value::-webkit-inner-spin-button{-webkit-appearance:none;margin:0}.number-input,.text-input{padding:calc(var(--pc-space) * 2.5);border:1px solid var(--pc-color-border);border-radius:var(--pc-radius-control);background:var(--pc-color-surface);color:var(--pc-color-text);font:inherit;min-width:200px}.textarea{width:100%;resize:vertical}.slider-row{display:flex;align-items:center;gap:calc(var(--pc-space) * 3)}.slider{flex:1;accent-color:var(--pc-color-accent)}.slider-value{min-width:3em;text-align:right;font-weight:var(--pc-label-weight)}.dimensions{display:flex;align-items:flex-end;gap:calc(var(--pc-space) * 2);flex-wrap:wrap}.dim-input{display:flex;flex-direction:column;gap:calc(var(--pc-space) * 1)}.dim-label{font-size:.8em;color:var(--pc-color-text-muted)}.dim-input input{width:6em;padding:calc(var(--pc-space) * 2.5);border:1px solid var(--pc-color-border);border-radius:var(--pc-radius-control);font:inherit;color:var(--pc-color-text);background:var(--pc-color-surface)}.dim-times{padding-bottom:calc(var(--pc-space) * 2.5);color:var(--pc-color-text-muted)}.dim-unit{min-width:5em}.dim-unit-static{padding-bottom:calc(var(--pc-space) * 2.5);color:var(--pc-color-text-muted)}.upload-input{position:absolute;width:1px;height:1px;opacity:0;overflow:hidden}.upload-zone{display:flex;flex-direction:column;align-items:center;gap:calc(var(--pc-space) * 1);padding:calc(var(--pc-space) * 6);border:2px dashed var(--pc-color-border);border-radius:var(--pc-radius-card);background:var(--pc-color-surface-alt);cursor:pointer;text-align:center}.upload.dragging .upload-zone{border-color:var(--pc-color-accent);background:var(--pc-color-accent-soft)}.upload.done .upload-zone{border-style:solid;border-color:var(--pc-color-accent)}.upload-title{font-weight:var(--pc-label-weight)}.upload-hint{font-size:.8em;color:var(--pc-color-text-muted)}.upload-wrong-type{margin:calc(var(--pc-space) * 2) 0 0;font-size:.85em;color:var(--pc-color-danger)}.upload-files{list-style:none;margin:0 0 calc(var(--pc-space) * 2);padding:0;display:flex;flex-direction:column;gap:calc(var(--pc-space) * 1.5)}.upload-file{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--pc-space) * 2);padding:calc(var(--pc-space) * 2) calc(var(--pc-space) * 3);border:1px solid var(--pc-color-accent);border-radius:var(--pc-radius-card);background:var(--pc-color-surface)}.upload-remove{flex:none;border:none;background:none;padding:0;font:inherit;font-size:.85em;color:var(--pc-color-text-muted);text-decoration:underline;cursor:pointer}.upload-remove:hover{color:var(--pc-color-danger)}.upload-filename{font-weight:var(--pc-label-weight);color:var(--pc-color-accent);word-break:break-all}.upload-status{color:var(--pc-color-accent);font-weight:var(--pc-label-weight)}.producers{display:flex;flex-direction:column}.producer{display:flex;flex-direction:column;align-items:center;gap:calc(var(--pc-space) * 1);padding:calc(var(--pc-space) * 5);border:2px solid var(--pc-color-border);border-radius:var(--pc-radius-card);background:var(--pc-color-surface);color:var(--pc-color-text);font:inherit;cursor:pointer;text-align:center;transition:border-color .15s ease}.producer:hover{border-color:var(--pc-color-accent)}.producer-label{font-weight:var(--pc-label-weight)}.producer-description{font-size:.8em;color:var(--pc-color-text-muted)}.producer-or{display:flex;align-items:center;gap:calc(var(--pc-space) * 3);margin:calc(var(--pc-space) * 3) 0;font-size:.8em;text-transform:uppercase;letter-spacing:.06em;color:var(--pc-color-text-muted)}.producer-or:before,.producer-or:after{content:"";flex:1;height:1px;background:var(--pc-color-border)}.artwork{display:flex;align-items:center;justify-content:space-between;gap:calc(var(--pc-space) * 4);flex-wrap:wrap;padding:calc(var(--pc-space) * 4) calc(var(--pc-space) * 5);border:2px solid var(--pc-color-accent);border-radius:var(--pc-radius-card);background:var(--pc-color-accent-soft)}.artwork-lead{display:flex;align-items:center;gap:calc(var(--pc-space) * 3);min-width:0}.artwork-thumb{flex:none;width:56px;height:56px;object-fit:contain;border-radius:var(--pc-radius-control);background:#fff;border:1px solid var(--pc-color-border)}.artwork-body{display:flex;flex-direction:column;min-width:0}.artwork-name{font-weight:var(--pc-label-weight);word-break:break-all}.artwork-meta{font-size:.85em;color:var(--pc-color-text-muted)}.artwork-actions{display:flex;gap:calc(var(--pc-space) * 2)}.artwork-action{padding:calc(var(--pc-space) * 2) calc(var(--pc-space) * 4);border:2px solid var(--pc-color-border);border-radius:var(--pc-radius-control);background:var(--pc-color-surface);color:var(--pc-color-text);font:inherit;font-size:.9em;cursor:pointer}.artwork-action:hover{border-color:var(--pc-color-accent)}.fc-slot{min-height:40px}.fc-loading{margin:0 0 calc(var(--pc-space) * 2);font-size:.85em;color:var(--pc-color-text-muted)}.fc-panel{display:flex;flex-direction:column;gap:calc(var(--pc-space) * 1);padding:calc(var(--pc-space) * 5);border:2px dashed var(--pc-color-border);border-radius:var(--pc-radius-card);background:var(--pc-color-surface-alt);text-align:center;align-items:center}.fc-panel.fc-error{border-color:var(--pc-color-danger)}.fc-panel-title{font-weight:var(--pc-label-weight)}.fc-panel-hint{font-size:.85em;color:var(--pc-color-text-muted)}.fc-retry{margin-top:calc(var(--pc-space) * 2);padding:calc(var(--pc-space) * 2) calc(var(--pc-space) * 5);border:2px solid var(--pc-color-border);border-radius:var(--pc-radius-control);background:var(--pc-color-surface);color:var(--pc-color-text);font:inherit;font-weight:var(--pc-label-weight);cursor:pointer}.recap{margin:0;display:flex;flex-direction:column;gap:calc(var(--pc-space) * 2)}.recap-row{display:flex;justify-content:space-between;gap:calc(var(--pc-space) * 4);font-size:.9em}.recap-row dt{color:var(--pc-color-text-muted)}.recap-row dd{margin:0;text-align:right}.recap-empty,.info-note{margin:0;font-size:.9em;color:var(--pc-color-text-muted)}.summary{position:sticky;top:calc(var(--pc-space) * 4);padding:calc(var(--pc-space) * 5);border:1px solid var(--pc-color-border);border-radius:var(--pc-radius-card);background:var(--pc-color-surface-alt)}.summary h3{margin:0 0 calc(var(--pc-space) * 4)}.lines{list-style:none;margin:0 0 calc(var(--pc-space) * 4);padding:0}.lines li{display:flex;justify-content:space-between;font-size:.9em;padding:calc(var(--pc-space) * 1) 0;color:var(--pc-color-text-muted)}.total{display:flex;justify-content:space-between;padding-top:calc(var(--pc-space) * 3);border-top:1px solid var(--pc-color-border);font-size:1.1em}.subtotal,.tax-line{display:flex;justify-content:space-between;font-size:.9em;padding:calc(var(--pc-space) * 1) 0}.subtotal{padding-top:calc(var(--pc-space) * 3);border-top:1px solid var(--pc-color-border)}.tax-line{margin-bottom:calc(var(--pc-space) * 2);color:var(--pc-color-text-muted)}.tax-included,.unit-price{margin:calc(var(--pc-space) * 1) 0 0;text-align:right;font-size:.85em;color:var(--pc-color-text-muted)}.next-break{margin:calc(var(--pc-space) * 2) 0 0;font-size:.85em;font-weight:var(--pc-label-weight);color:var(--pc-color-accent)}.price-note{margin:calc(var(--pc-space) * 2) 0 0;font-size:.85em;color:var(--pc-color-text-muted)}.unavailable{margin:calc(var(--pc-space) * 2) 0 0;font-size:.85em;color:var(--pc-color-danger)}.hold-message{margin:calc(var(--pc-space) * 2) 0 0;font-size:.85em;color:var(--pc-color-text-muted)}.cta{width:100%;margin-top:calc(var(--pc-space) * 4);padding:calc(var(--pc-space) * 3.5);border:none;border-radius:var(--pc-radius-control);background:var(--pc-cta-bg);color:var(--pc-cta-color);font:inherit;font-weight:var(--pc-label-weight);cursor:pointer}.cta:disabled{opacity:.5;cursor:not-allowed}.wizard-nav{list-style:none;display:flex;gap:calc(var(--pc-space) * 2);margin:0 0 calc(var(--pc-space) * 5);padding:0;flex-wrap:wrap}.wizard-step-button{display:flex;align-items:center;gap:calc(var(--pc-space) * 2);padding:calc(var(--pc-space) * 2) calc(var(--pc-space) * 3);border:none;border-radius:var(--pc-radius-control);background:transparent;font:inherit;color:var(--pc-color-text-muted);cursor:pointer}.wizard-step.active .wizard-step-button{background:var(--pc-color-accent-soft);color:var(--pc-color-text);font-weight:var(--pc-label-weight)}.wizard-step-index{width:22px;height:22px;border-radius:50%;display:grid;place-items:center;background:var(--pc-color-border);color:var(--pc-color-text);font-size:.75em}.wizard-step.active .wizard-step-index,.wizard-step.done .wizard-step-index{background:var(--pc-color-accent);color:var(--pc-color-accent-contrast)}.wizard-actions{display:flex;justify-content:space-between;gap:calc(var(--pc-space) * 3)}.wizard-back,.wizard-next{padding:calc(var(--pc-space) * 2.5) calc(var(--pc-space) * 6);border-radius:var(--pc-radius-control);font:inherit;font-weight:var(--pc-label-weight);cursor:pointer}.wizard-back{border:2px solid var(--pc-color-border);background:var(--pc-color-surface);color:var(--pc-color-text)}.wizard-next{border:none;background:var(--pc-color-accent);color:var(--pc-color-accent-contrast);margin-left:auto}@container pc-root (max-width: 640px){.layout{grid-template-columns:minmax(0,1fr)}.summary{position:static}}', Ry = (e, t) => {
  const n = e.__vccOpts || e;
  for (const [i, r] of t)
    n[i] = r;
  return n;
}, Fy = /* @__PURE__ */ Ry(Oy, [["styles", [Py, My]]]), jy = /* @__PURE__ */ _d(Fy);
function qy(e = "print-configurator") {
  typeof customElements < "u" && !customElements.get(e) && customElements.define(e, jy);
}
qy();
export {
  Yl as DEFAULT_STRINGS,
  fs as PAGE_API_VERSION,
  jy as PrintConfiguratorElement,
  qy as registerPrintConfigurator
};
