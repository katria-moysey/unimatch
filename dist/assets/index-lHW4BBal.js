(function () {
  const t = document.createElement("link").relList;
  if (t && t.supports && t.supports("modulepreload")) return;
  for (const o of document.querySelectorAll('link[rel="modulepreload"]')) s(o);
  new MutationObserver((o) => {
    for (const i of o)
      if (i.type === "childList")
        for (const r of i.addedNodes)
          r.tagName === "LINK" && r.rel === "modulepreload" && s(r);
  }).observe(document, { childList: !0, subtree: !0 });
  function n(o) {
    const i = {};
    return (
      o.integrity && (i.integrity = o.integrity),
      o.referrerPolicy && (i.referrerPolicy = o.referrerPolicy),
      o.crossOrigin === "use-credentials"
        ? (i.credentials = "include")
        : o.crossOrigin === "anonymous"
          ? (i.credentials = "omit")
          : (i.credentials = "same-origin"),
      i
    );
  }
  function s(o) {
    if (o.ep) return;
    o.ep = !0;
    const i = n(o);
    fetch(o.href, i);
  }
})();
/**
 * @vue/shared v3.5.34
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/ function no(e) {
  const t = Object.create(null);
  for (const n of e.split(",")) t[n] = 1;
  return (n) => n in t;
}
const ye = {},
  Xt = [],
  vt = () => {},
  $i = () => !1,
  ns = (e) =>
    e.charCodeAt(0) === 111 &&
    e.charCodeAt(1) === 110 &&
    (e.charCodeAt(2) > 122 || e.charCodeAt(2) < 97),
  ss = (e) => e.startsWith("onUpdate:"),
  Ve = Object.assign,
  so = (e, t) => {
    const n = e.indexOf(t);
    n > -1 && e.splice(n, 1);
  },
  er = Object.prototype.hasOwnProperty,
  ve = (e, t) => er.call(e, t),
  te = Array.isArray,
  Zt = (e) => Mn(e) === "[object Map]",
  os = (e) => Mn(e) === "[object Set]",
  Co = (e) => Mn(e) === "[object Date]",
  ie = (e) => typeof e == "function",
  Ce = (e) => typeof e == "string",
  tt = (e) => typeof e == "symbol",
  me = (e) => e !== null && typeof e == "object",
  Ai = (e) => (me(e) || ie(e)) && ie(e.then) && ie(e.catch),
  Si = Object.prototype.toString,
  Mn = (e) => Si.call(e),
  tr = (e) => Mn(e).slice(8, -1),
  Ei = (e) => Mn(e) === "[object Object]",
  is = (e) =>
    Ce(e) && e !== "NaN" && e[0] !== "-" && "" + parseInt(e, 10) === e,
  bn = no(
    ",key,ref,ref_for,ref_key,onVnodeBeforeMount,onVnodeMounted,onVnodeBeforeUpdate,onVnodeUpdated,onVnodeBeforeUnmount,onVnodeUnmounted",
  ),
  ls = (e) => {
    const t = Object.create(null);
    return (n) => t[n] || (t[n] = e(n));
  },
  nr = /-\w/g,
  Ge = ls((e) => e.replace(nr, (t) => t.slice(1).toUpperCase())),
  sr = /\B([A-Z])/g,
  zt = ls((e) => e.replace(sr, "-$1").toLowerCase()),
  rs = ls((e) => e.charAt(0).toUpperCase() + e.slice(1)),
  _s = ls((e) => (e ? `on${rs(e)}` : "")),
  gt = (e, t) => !Object.is(e, t),
  Un = (e, ...t) => {
    for (let n = 0; n < e.length; n++) e[n](...t);
  },
  Ri = (e, t, n, s = !1) => {
    Object.defineProperty(e, t, {
      configurable: !0,
      enumerable: !1,
      writable: s,
      value: n,
    });
  },
  as = (e) => {
    const t = parseFloat(e);
    return isNaN(t) ? e : t;
  };
let $o;
const us = () =>
  $o ||
  ($o =
    typeof globalThis < "u"
      ? globalThis
      : typeof self < "u"
        ? self
        : typeof window < "u"
          ? window
          : typeof global < "u"
            ? global
            : {});
function ae(e) {
  if (te(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) {
      const s = e[n],
        o = Ce(s) ? rr(s) : ae(s);
      if (o) for (const i in o) t[i] = o[i];
    }
    return t;
  } else if (Ce(e) || me(e)) return e;
}
const or = /;(?![^(]*\))/g,
  ir = /:([^]+)/,
  lr = /\/\*[^]*?\*\//g;
function rr(e) {
  const t = {};
  return (
    e
      .replace(lr, "")
      .split(or)
      .forEach((n) => {
        if (n) {
          const s = n.split(ir);
          s.length > 1 && (t[s[0].trim()] = s[1].trim());
        }
      }),
    t
  );
}
function fe(e) {
  let t = "";
  if (Ce(e)) t = e;
  else if (te(e))
    for (let n = 0; n < e.length; n++) {
      const s = fe(e[n]);
      s && (t += s + " ");
    }
  else if (me(e)) for (const n in e) e[n] && (t += n + " ");
  return t.trim();
}
const ar =
    "itemscope,allowfullscreen,formnovalidate,ismap,nomodule,novalidate,readonly",
  ur = no(ar);
function Ti(e) {
  return !!e || e === "";
}
function cr(e, t) {
  if (e.length !== t.length) return !1;
  let n = !0;
  for (let s = 0; n && s < e.length; s++) n = In(e[s], t[s]);
  return n;
}
function In(e, t) {
  if (e === t) return !0;
  let n = Co(e),
    s = Co(t);
  if (n || s) return n && s ? e.getTime() === t.getTime() : !1;
  if (((n = tt(e)), (s = tt(t)), n || s)) return e === t;
  if (((n = te(e)), (s = te(t)), n || s)) return n && s ? cr(e, t) : !1;
  if (((n = me(e)), (s = me(t)), n || s)) {
    if (!n || !s) return !1;
    const o = Object.keys(e).length,
      i = Object.keys(t).length;
    if (o !== i) return !1;
    for (const r in e) {
      const a = e.hasOwnProperty(r),
        u = t.hasOwnProperty(r);
      if ((a && !u) || (!a && u) || !In(e[r], t[r])) return !1;
    }
  }
  return String(e) === String(t);
}
function dr(e, t) {
  return e.findIndex((n) => In(n, t));
}
const Oi = (e) => !!(e && e.__v_isRef === !0),
  b = (e) =>
    Ce(e)
      ? e
      : e == null
        ? ""
        : te(e) || (me(e) && (e.toString === Si || !ie(e.toString)))
          ? Oi(e)
            ? b(e.value)
            : JSON.stringify(e, Pi, 2)
          : String(e),
  Pi = (e, t) =>
    Oi(t)
      ? Pi(e, t.value)
      : Zt(t)
        ? {
            [`Map(${t.size})`]: [...t.entries()].reduce(
              (n, [s, o], i) => ((n[ws(s, i) + " =>"] = o), n),
              {},
            ),
          }
        : os(t)
          ? { [`Set(${t.size})`]: [...t.values()].map((n) => ws(n)) }
          : tt(t)
            ? ws(t)
            : me(t) && !te(t) && !Ei(t)
              ? String(t)
              : t,
  ws = (e, t = "") => {
    var n;
    return tt(e) ? `Symbol(${(n = e.description) != null ? n : t})` : e;
  };
/**
 * @vue/reactivity v3.5.34
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/ let je;
class Mi {
  constructor(t = !1) {
    ((this.detached = t),
      (this._active = !0),
      (this._on = 0),
      (this.effects = []),
      (this.cleanups = []),
      (this._isPaused = !1),
      (this._warnOnRun = !0),
      (this.__v_skip = !0),
      !t &&
        je &&
        (je.active
          ? ((this.parent = je),
            (this.index = (je.scopes || (je.scopes = [])).push(this) - 1))
          : ((this._active = !1), (this._warnOnRun = !1))));
  }
  get active() {
    return this._active;
  }
  pause() {
    if (this._active) {
      this._isPaused = !0;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].pause();
      for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].pause();
    }
  }
  resume() {
    if (this._active && this._isPaused) {
      this._isPaused = !1;
      let t, n;
      if (this.scopes)
        for (t = 0, n = this.scopes.length; t < n; t++) this.scopes[t].resume();
      for (t = 0, n = this.effects.length; t < n; t++) this.effects[t].resume();
    }
  }
  run(t) {
    if (this._active) {
      const n = je;
      try {
        return ((je = this), t());
      } finally {
        je = n;
      }
    }
  }
  on() {
    ++this._on === 1 && ((this.prevScope = je), (je = this));
  }
  off() {
    if (this._on > 0 && --this._on === 0) {
      if (je === this) je = this.prevScope;
      else {
        let t = je;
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
      let n, s;
      for (n = 0, s = this.effects.length; n < s; n++) this.effects[n].stop();
      for (this.effects.length = 0, n = 0, s = this.cleanups.length; n < s; n++)
        this.cleanups[n]();
      if (((this.cleanups.length = 0), this.scopes)) {
        for (n = 0, s = this.scopes.length; n < s; n++) this.scopes[n].stop(!0);
        this.scopes.length = 0;
      }
      if (!this.detached && this.parent && !t) {
        const o = this.parent.scopes.pop();
        o &&
          o !== this &&
          ((this.parent.scopes[this.index] = o), (o.index = this.index));
      }
      this.parent = void 0;
    }
  }
}
function Ii(e) {
  return new Mi(e);
}
function Ni() {
  return je;
}
function fr(e, t = !1) {
  je && je.cleanups.push(e);
}
let ke;
const ks = new WeakSet();
class ji {
  constructor(t) {
    ((this.fn = t),
      (this.deps = void 0),
      (this.depsTail = void 0),
      (this.flags = 5),
      (this.next = void 0),
      (this.cleanup = void 0),
      (this.scheduler = void 0),
      je && (je.active ? je.effects.push(this) : (this.flags &= -2)));
  }
  pause() {
    this.flags |= 64;
  }
  resume() {
    this.flags & 64 &&
      ((this.flags &= -65), ks.has(this) && (ks.delete(this), this.trigger()));
  }
  notify() {
    (this.flags & 2 && !(this.flags & 32)) || this.flags & 8 || Li(this);
  }
  run() {
    if (!(this.flags & 1)) return this.fn();
    ((this.flags |= 2), Ao(this), Di(this));
    const t = ke,
      n = ot;
    ((ke = this), (ot = !0));
    try {
      return this.fn();
    } finally {
      (Vi(this), (ke = t), (ot = n), (this.flags &= -3));
    }
  }
  stop() {
    if (this.flags & 1) {
      for (let t = this.deps; t; t = t.nextDep) lo(t);
      ((this.deps = this.depsTail = void 0),
        Ao(this),
        this.onStop && this.onStop(),
        (this.flags &= -2));
    }
  }
  trigger() {
    this.flags & 64
      ? ks.add(this)
      : this.scheduler
        ? this.scheduler()
        : this.runIfDirty();
  }
  runIfDirty() {
    js(this) && this.run();
  }
  get dirty() {
    return js(this);
  }
}
let zi = 0,
  xn,
  yn;
function Li(e, t = !1) {
  if (((e.flags |= 8), t)) {
    ((e.next = yn), (yn = e));
    return;
  }
  ((e.next = xn), (xn = e));
}
function oo() {
  zi++;
}
function io() {
  if (--zi > 0) return;
  if (yn) {
    let t = yn;
    for (yn = void 0; t; ) {
      const n = t.next;
      ((t.next = void 0), (t.flags &= -9), (t = n));
    }
  }
  let e;
  for (; xn; ) {
    let t = xn;
    for (xn = void 0; t; ) {
      const n = t.next;
      if (((t.next = void 0), (t.flags &= -9), t.flags & 1))
        try {
          t.trigger();
        } catch (s) {
          e || (e = s);
        }
      t = n;
    }
  }
  if (e) throw e;
}
function Di(e) {
  for (let t = e.deps; t; t = t.nextDep)
    ((t.version = -1),
      (t.prevActiveLink = t.dep.activeLink),
      (t.dep.activeLink = t));
}
function Vi(e) {
  let t,
    n = e.depsTail,
    s = n;
  for (; s; ) {
    const o = s.prevDep;
    (s.version === -1 ? (s === n && (n = o), lo(s), pr(s)) : (t = s),
      (s.dep.activeLink = s.prevActiveLink),
      (s.prevActiveLink = void 0),
      (s = o));
  }
  ((e.deps = t), (e.depsTail = n));
}
function js(e) {
  for (let t = e.deps; t; t = t.nextDep)
    if (
      t.dep.version !== t.version ||
      (t.dep.computed && (Ui(t.dep.computed) || t.dep.version !== t.version))
    )
      return !0;
  return !!e._dirty;
}
function Ui(e) {
  if (
    (e.flags & 4 && !(e.flags & 16)) ||
    ((e.flags &= -17), e.globalVersion === Sn) ||
    ((e.globalVersion = Sn),
    !e.isSSR && e.flags & 128 && ((!e.deps && !e._dirty) || !js(e)))
  )
    return;
  e.flags |= 2;
  const t = e.dep,
    n = ke,
    s = ot;
  ((ke = e), (ot = !0));
  try {
    Di(e);
    const o = e.fn(e._value);
    (t.version === 0 || gt(o, e._value)) &&
      ((e.flags |= 128), (e._value = o), t.version++);
  } catch (o) {
    throw (t.version++, o);
  } finally {
    ((ke = n), (ot = s), Vi(e), (e.flags &= -3));
  }
}
function lo(e, t = !1) {
  const { dep: n, prevSub: s, nextSub: o } = e;
  if (
    (s && ((s.nextSub = o), (e.prevSub = void 0)),
    o && ((o.prevSub = s), (e.nextSub = void 0)),
    n.subs === e && ((n.subs = s), !s && n.computed))
  ) {
    n.computed.flags &= -5;
    for (let i = n.computed.deps; i; i = i.nextDep) lo(i, !0);
  }
  !t && !--n.sc && n.map && n.map.delete(n.key);
}
function pr(e) {
  const { prevDep: t, nextDep: n } = e;
  (t && ((t.nextDep = n), (e.prevDep = void 0)),
    n && ((n.prevDep = t), (e.nextDep = void 0)));
}
let ot = !0;
const Fi = [];
function At() {
  (Fi.push(ot), (ot = !1));
}
function St() {
  const e = Fi.pop();
  ot = e === void 0 ? !0 : e;
}
function Ao(e) {
  const { cleanup: t } = e;
  if (((e.cleanup = void 0), t)) {
    const n = ke;
    ke = void 0;
    try {
      t();
    } finally {
      ke = n;
    }
  }
}
let Sn = 0;
class hr {
  constructor(t, n) {
    ((this.sub = t),
      (this.dep = n),
      (this.version = n.version),
      (this.nextDep =
        this.prevDep =
        this.nextSub =
        this.prevSub =
        this.prevActiveLink =
          void 0));
  }
}
class ro {
  constructor(t) {
    ((this.computed = t),
      (this.version = 0),
      (this.activeLink = void 0),
      (this.subs = void 0),
      (this.map = void 0),
      (this.key = void 0),
      (this.sc = 0),
      (this.__v_skip = !0));
  }
  track(t) {
    if (!ke || !ot || ke === this.computed) return;
    let n = this.activeLink;
    if (n === void 0 || n.sub !== ke)
      ((n = this.activeLink = new hr(ke, this)),
        ke.deps
          ? ((n.prevDep = ke.depsTail),
            (ke.depsTail.nextDep = n),
            (ke.depsTail = n))
          : (ke.deps = ke.depsTail = n),
        Bi(n));
    else if (n.version === -1 && ((n.version = this.version), n.nextDep)) {
      const s = n.nextDep;
      ((s.prevDep = n.prevDep),
        n.prevDep && (n.prevDep.nextDep = s),
        (n.prevDep = ke.depsTail),
        (n.nextDep = void 0),
        (ke.depsTail.nextDep = n),
        (ke.depsTail = n),
        ke.deps === n && (ke.deps = s));
    }
    return n;
  }
  trigger(t) {
    (this.version++, Sn++, this.notify(t));
  }
  notify(t) {
    oo();
    try {
      for (let n = this.subs; n; n = n.prevSub)
        n.sub.notify() && n.sub.dep.notify();
    } finally {
      io();
    }
  }
}
function Bi(e) {
  if ((e.dep.sc++, e.sub.flags & 4)) {
    const t = e.dep.computed;
    if (t && !e.dep.subs) {
      t.flags |= 20;
      for (let s = t.deps; s; s = s.nextDep) Bi(s);
    }
    const n = e.dep.subs;
    (n !== e && ((e.prevSub = n), n && (n.nextSub = e)), (e.dep.subs = e));
  }
}
const Kn = new WeakMap(),
  Kt = Symbol(""),
  zs = Symbol(""),
  En = Symbol("");
function Ue(e, t, n) {
  if (ot && ke) {
    let s = Kn.get(e);
    s || Kn.set(e, (s = new Map()));
    let o = s.get(n);
    (o || (s.set(n, (o = new ro())), (o.map = s), (o.key = n)), o.track());
  }
}
function kt(e, t, n, s, o, i) {
  const r = Kn.get(e);
  if (!r) {
    Sn++;
    return;
  }
  const a = (u) => {
    u && u.trigger();
  };
  if ((oo(), t === "clear")) r.forEach(a);
  else {
    const u = te(e),
      d = u && is(n);
    if (u && n === "length") {
      const c = Number(s);
      r.forEach((f, h) => {
        (h === "length" || h === En || (!tt(h) && h >= c)) && a(f);
      });
    } else
      switch (
        ((n !== void 0 || r.has(void 0)) && a(r.get(n)), d && a(r.get(En)), t)
      ) {
        case "add":
          u ? d && a(r.get("length")) : (a(r.get(Kt)), Zt(e) && a(r.get(zs)));
          break;
        case "delete":
          u || (a(r.get(Kt)), Zt(e) && a(r.get(zs)));
          break;
        case "set":
          Zt(e) && a(r.get(Kt));
          break;
      }
  }
  io();
}
function gr(e, t) {
  const n = Kn.get(e);
  return n && n.get(t);
}
function Wt(e) {
  const t = de(e);
  return t === e ? t : (Ue(t, "iterate", En), Ze(e) ? t : t.map(lt));
}
function cs(e) {
  return (Ue((e = de(e)), "iterate", En), e);
}
function pt(e, t) {
  return Et(e) ? sn($t(e) ? lt(t) : t) : lt(t);
}
const vr = {
  __proto__: null,
  [Symbol.iterator]() {
    return Cs(this, Symbol.iterator, (e) => pt(this, e));
  },
  concat(...e) {
    return Wt(this).concat(...e.map((t) => (te(t) ? Wt(t) : t)));
  },
  entries() {
    return Cs(this, "entries", (e) => ((e[1] = pt(this, e[1])), e));
  },
  every(e, t) {
    return xt(this, "every", e, t, void 0, arguments);
  },
  filter(e, t) {
    return xt(
      this,
      "filter",
      e,
      t,
      (n) => n.map((s) => pt(this, s)),
      arguments,
    );
  },
  find(e, t) {
    return xt(this, "find", e, t, (n) => pt(this, n), arguments);
  },
  findIndex(e, t) {
    return xt(this, "findIndex", e, t, void 0, arguments);
  },
  findLast(e, t) {
    return xt(this, "findLast", e, t, (n) => pt(this, n), arguments);
  },
  findLastIndex(e, t) {
    return xt(this, "findLastIndex", e, t, void 0, arguments);
  },
  forEach(e, t) {
    return xt(this, "forEach", e, t, void 0, arguments);
  },
  includes(...e) {
    return $s(this, "includes", e);
  },
  indexOf(...e) {
    return $s(this, "indexOf", e);
  },
  join(e) {
    return Wt(this).join(e);
  },
  lastIndexOf(...e) {
    return $s(this, "lastIndexOf", e);
  },
  map(e, t) {
    return xt(this, "map", e, t, void 0, arguments);
  },
  pop() {
    return dn(this, "pop");
  },
  push(...e) {
    return dn(this, "push", e);
  },
  reduce(e, ...t) {
    return So(this, "reduce", e, t);
  },
  reduceRight(e, ...t) {
    return So(this, "reduceRight", e, t);
  },
  shift() {
    return dn(this, "shift");
  },
  some(e, t) {
    return xt(this, "some", e, t, void 0, arguments);
  },
  splice(...e) {
    return dn(this, "splice", e);
  },
  toReversed() {
    return Wt(this).toReversed();
  },
  toSorted(e) {
    return Wt(this).toSorted(e);
  },
  toSpliced(...e) {
    return Wt(this).toSpliced(...e);
  },
  unshift(...e) {
    return dn(this, "unshift", e);
  },
  values() {
    return Cs(this, "values", (e) => pt(this, e));
  },
};
function Cs(e, t, n) {
  const s = cs(e),
    o = s[t]();
  return (
    s !== e &&
      !Ze(e) &&
      ((o._next = o.next),
      (o.next = () => {
        const i = o._next();
        return (i.done || (i.value = n(i.value)), i);
      })),
    o
  );
}
const mr = Array.prototype;
function xt(e, t, n, s, o, i) {
  const r = cs(e),
    a = r !== e && !Ze(e),
    u = r[t];
  if (u !== mr[t]) {
    const f = u.apply(e, i);
    return a ? lt(f) : f;
  }
  let d = n;
  r !== e &&
    (a
      ? (d = function (f, h) {
          return n.call(this, pt(e, f), h, e);
        })
      : n.length > 2 &&
        (d = function (f, h) {
          return n.call(this, f, h, e);
        }));
  const c = u.call(r, d, s);
  return a && o ? o(c) : c;
}
function So(e, t, n, s) {
  const o = cs(e),
    i = o !== e && !Ze(e);
  let r = n,
    a = !1;
  o !== e &&
    (i
      ? ((a = s.length === 0),
        (r = function (d, c, f) {
          return (
            a && ((a = !1), (d = pt(e, d))),
            n.call(this, d, pt(e, c), f, e)
          );
        }))
      : n.length > 3 &&
        (r = function (d, c, f) {
          return n.call(this, d, c, f, e);
        }));
  const u = o[t](r, ...s);
  return a ? pt(e, u) : u;
}
function $s(e, t, n) {
  const s = de(e);
  Ue(s, "iterate", En);
  const o = s[t](...n);
  return (o === -1 || o === !1) && ds(n[0])
    ? ((n[0] = de(n[0])), s[t](...n))
    : o;
}
function dn(e, t, n = []) {
  (At(), oo());
  const s = de(e)[t].apply(e, n);
  return (io(), St(), s);
}
const br = no("__proto__,__v_isRef,__isVue"),
  Hi = new Set(
    Object.getOwnPropertyNames(Symbol)
      .filter((e) => e !== "arguments" && e !== "caller")
      .map((e) => Symbol[e])
      .filter(tt),
  );
function xr(e) {
  tt(e) || (e = String(e));
  const t = de(this);
  return (Ue(t, "has", e), t.hasOwnProperty(e));
}
class Ki {
  constructor(t = !1, n = !1) {
    ((this._isReadonly = t), (this._isShallow = n));
  }
  get(t, n, s) {
    if (n === "__v_skip") return t.__v_skip;
    const o = this._isReadonly,
      i = this._isShallow;
    if (n === "__v_isReactive") return !o;
    if (n === "__v_isReadonly") return o;
    if (n === "__v_isShallow") return i;
    if (n === "__v_raw")
      return s === (o ? (i ? Rr : Ji) : i ? Wi : Gi).get(t) ||
        Object.getPrototypeOf(t) === Object.getPrototypeOf(s)
        ? t
        : void 0;
    const r = te(t);
    if (!o) {
      let u;
      if (r && (u = vr[n])) return u;
      if (n === "hasOwnProperty") return xr;
    }
    const a = Reflect.get(t, n, Se(t) ? t : s);
    if ((tt(n) ? Hi.has(n) : br(n)) || (o || Ue(t, "get", n), i)) return a;
    if (Se(a)) {
      const u = r && is(n) ? a : a.value;
      return o && me(u) ? Ds(u) : u;
    }
    return me(a) ? (o ? Ds(a) : it(a)) : a;
  }
}
class qi extends Ki {
  constructor(t = !1) {
    super(!1, t);
  }
  set(t, n, s, o) {
    let i = t[n];
    const r = te(t) && is(n);
    if (!this._isShallow) {
      const d = Et(i);
      if (
        (!Ze(s) && !Et(s) && ((i = de(i)), (s = de(s))), !r && Se(i) && !Se(s))
      )
        return (d || (i.value = s), !0);
    }
    const a = r ? Number(n) < t.length : ve(t, n),
      u = Reflect.set(t, n, s, Se(t) ? t : o);
    return (
      t === de(o) && (a ? gt(s, i) && kt(t, "set", n, s) : kt(t, "add", n, s)),
      u
    );
  }
  deleteProperty(t, n) {
    const s = ve(t, n);
    t[n];
    const o = Reflect.deleteProperty(t, n);
    return (o && s && kt(t, "delete", n, void 0), o);
  }
  has(t, n) {
    const s = Reflect.has(t, n);
    return ((!tt(n) || !Hi.has(n)) && Ue(t, "has", n), s);
  }
  ownKeys(t) {
    return (Ue(t, "iterate", te(t) ? "length" : Kt), Reflect.ownKeys(t));
  }
}
class yr extends Ki {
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
const _r = new qi(),
  wr = new yr(),
  kr = new qi(!0);
const Ls = (e) => e,
  zn = (e) => Reflect.getPrototypeOf(e);
function Cr(e, t, n) {
  return function (...s) {
    const o = this.__v_raw,
      i = de(o),
      r = Zt(i),
      a = e === "entries" || (e === Symbol.iterator && r),
      u = e === "keys" && r,
      d = o[e](...s),
      c = n ? Ls : t ? sn : lt;
    return (
      !t && Ue(i, "iterate", u ? zs : Kt),
      Ve(Object.create(d), {
        next() {
          const { value: f, done: h } = d.next();
          return h
            ? { value: f, done: h }
            : { value: a ? [c(f[0]), c(f[1])] : c(f), done: h };
        },
      })
    );
  };
}
function Ln(e) {
  return function (...t) {
    return e === "delete" ? !1 : e === "clear" ? void 0 : this;
  };
}
function $r(e, t) {
  const n = {
    get(o) {
      const i = this.__v_raw,
        r = de(i),
        a = de(o);
      e || (gt(o, a) && Ue(r, "get", o), Ue(r, "get", a));
      const { has: u } = zn(r),
        d = t ? Ls : e ? sn : lt;
      if (u.call(r, o)) return d(i.get(o));
      if (u.call(r, a)) return d(i.get(a));
      i !== r && i.get(o);
    },
    get size() {
      const o = this.__v_raw;
      return (!e && Ue(de(o), "iterate", Kt), o.size);
    },
    has(o) {
      const i = this.__v_raw,
        r = de(i),
        a = de(o);
      return (
        e || (gt(o, a) && Ue(r, "has", o), Ue(r, "has", a)),
        o === a ? i.has(o) : i.has(o) || i.has(a)
      );
    },
    forEach(o, i) {
      const r = this,
        a = r.__v_raw,
        u = de(a),
        d = t ? Ls : e ? sn : lt;
      return (
        !e && Ue(u, "iterate", Kt),
        a.forEach((c, f) => o.call(i, d(c), d(f), r))
      );
    },
  };
  return (
    Ve(
      n,
      e
        ? {
            add: Ln("add"),
            set: Ln("set"),
            delete: Ln("delete"),
            clear: Ln("clear"),
          }
        : {
            add(o) {
              const i = de(this),
                r = zn(i),
                a = de(o),
                u = !t && !Ze(o) && !Et(o) ? a : o;
              return (
                r.has.call(i, u) ||
                  (gt(o, u) && r.has.call(i, o)) ||
                  (gt(a, u) && r.has.call(i, a)) ||
                  (i.add(u), kt(i, "add", u, u)),
                this
              );
            },
            set(o, i) {
              !t && !Ze(i) && !Et(i) && (i = de(i));
              const r = de(this),
                { has: a, get: u } = zn(r);
              let d = a.call(r, o);
              d || ((o = de(o)), (d = a.call(r, o)));
              const c = u.call(r, o);
              return (
                r.set(o, i),
                d ? gt(i, c) && kt(r, "set", o, i) : kt(r, "add", o, i),
                this
              );
            },
            delete(o) {
              const i = de(this),
                { has: r, get: a } = zn(i);
              let u = r.call(i, o);
              (u || ((o = de(o)), (u = r.call(i, o))), a && a.call(i, o));
              const d = i.delete(o);
              return (u && kt(i, "delete", o, void 0), d);
            },
            clear() {
              const o = de(this),
                i = o.size !== 0,
                r = o.clear();
              return (i && kt(o, "clear", void 0, void 0), r);
            },
          },
    ),
    ["keys", "values", "entries", Symbol.iterator].forEach((o) => {
      n[o] = Cr(o, e, t);
    }),
    n
  );
}
function ao(e, t) {
  const n = $r(e, t);
  return (s, o, i) =>
    o === "__v_isReactive"
      ? !e
      : o === "__v_isReadonly"
        ? e
        : o === "__v_raw"
          ? s
          : Reflect.get(ve(n, o) && o in s ? n : s, o, i);
}
const Ar = { get: ao(!1, !1) },
  Sr = { get: ao(!1, !0) },
  Er = { get: ao(!0, !1) };
const Gi = new WeakMap(),
  Wi = new WeakMap(),
  Ji = new WeakMap(),
  Rr = new WeakMap();
function Tr(e) {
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
function Or(e) {
  return e.__v_skip || !Object.isExtensible(e) ? 0 : Tr(tr(e));
}
function it(e) {
  return Et(e) ? e : uo(e, !1, _r, Ar, Gi);
}
function Yi(e) {
  return uo(e, !1, kr, Sr, Wi);
}
function Ds(e) {
  return uo(e, !0, wr, Er, Ji);
}
function uo(e, t, n, s, o) {
  if (!me(e) || (e.__v_raw && !(t && e.__v_isReactive))) return e;
  const i = Or(e);
  if (i === 0) return e;
  const r = o.get(e);
  if (r) return r;
  const a = new Proxy(e, i === 2 ? s : n);
  return (o.set(e, a), a);
}
function $t(e) {
  return Et(e) ? $t(e.__v_raw) : !!(e && e.__v_isReactive);
}
function Et(e) {
  return !!(e && e.__v_isReadonly);
}
function Ze(e) {
  return !!(e && e.__v_isShallow);
}
function ds(e) {
  return e ? !!e.__v_raw : !1;
}
function de(e) {
  const t = e && e.__v_raw;
  return t ? de(t) : e;
}
function co(e) {
  return (
    !ve(e, "__v_skip") && Object.isExtensible(e) && Ri(e, "__v_skip", !0),
    e
  );
}
const lt = (e) => (me(e) ? it(e) : e),
  sn = (e) => (me(e) ? Ds(e) : e);
function Se(e) {
  return e ? e.__v_isRef === !0 : !1;
}
function W(e) {
  return Qi(e, !1);
}
function Pr(e) {
  return Qi(e, !0);
}
function Qi(e, t) {
  return Se(e) ? e : new Mr(e, t);
}
class Mr {
  constructor(t, n) {
    ((this.dep = new ro()),
      (this.__v_isRef = !0),
      (this.__v_isShallow = !1),
      (this._rawValue = n ? t : de(t)),
      (this._value = n ? t : lt(t)),
      (this.__v_isShallow = n));
  }
  get value() {
    return (this.dep.track(), this._value);
  }
  set value(t) {
    const n = this._rawValue,
      s = this.__v_isShallow || Ze(t) || Et(t);
    ((t = s ? t : de(t)),
      gt(t, n) &&
        ((this._rawValue = t),
        (this._value = s ? t : lt(t)),
        this.dep.trigger()));
  }
}
function G(e) {
  return Se(e) ? e.value : e;
}
const Ir = {
  get: (e, t, n) => (t === "__v_raw" ? e : G(Reflect.get(e, t, n))),
  set: (e, t, n, s) => {
    const o = e[t];
    return Se(o) && !Se(n) ? ((o.value = n), !0) : Reflect.set(e, t, n, s);
  },
};
function Xi(e) {
  return $t(e) ? e : new Proxy(e, Ir);
}
function Nr(e) {
  const t = te(e) ? new Array(e.length) : {};
  for (const n in e) t[n] = zr(e, n);
  return t;
}
class jr {
  constructor(t, n, s) {
    ((this._object = t),
      (this._defaultValue = s),
      (this.__v_isRef = !0),
      (this._value = void 0),
      (this._key = tt(n) ? n : String(n)),
      (this._raw = de(t)));
    let o = !0,
      i = t;
    if (!te(t) || tt(this._key) || !is(this._key))
      do o = !ds(i) || Ze(i);
      while (o && (i = i.__v_raw));
    this._shallow = o;
  }
  get value() {
    let t = this._object[this._key];
    return (
      this._shallow && (t = G(t)),
      (this._value = t === void 0 ? this._defaultValue : t)
    );
  }
  set value(t) {
    if (this._shallow && Se(this._raw[this._key])) {
      const n = this._object[this._key];
      if (Se(n)) {
        n.value = t;
        return;
      }
    }
    this._object[this._key] = t;
  }
  get dep() {
    return gr(this._raw, this._key);
  }
}
function zr(e, t, n) {
  return new jr(e, t, n);
}
class Lr {
  constructor(t, n, s) {
    ((this.fn = t),
      (this.setter = n),
      (this._value = void 0),
      (this.dep = new ro(this)),
      (this.__v_isRef = !0),
      (this.deps = void 0),
      (this.depsTail = void 0),
      (this.flags = 16),
      (this.globalVersion = Sn - 1),
      (this.next = void 0),
      (this.effect = this),
      (this.__v_isReadonly = !n),
      (this.isSSR = s));
  }
  notify() {
    if (((this.flags |= 16), !(this.flags & 8) && ke !== this))
      return (Li(this, !0), !0);
  }
  get value() {
    const t = this.dep.track();
    return (Ui(this), t && (t.version = this.dep.version), this._value);
  }
  set value(t) {
    this.setter && this.setter(t);
  }
}
function Dr(e, t, n = !1) {
  let s, o;
  return (ie(e) ? (s = e) : ((s = e.get), (o = e.set)), new Lr(s, o, n));
}
const Dn = {},
  qn = new WeakMap();
let Ut;
function Vr(e, t = !1, n = Ut) {
  if (n) {
    let s = qn.get(n);
    (s || qn.set(n, (s = [])), s.push(e));
  }
}
function Ur(e, t, n = ye) {
  const {
      immediate: s,
      deep: o,
      once: i,
      scheduler: r,
      augmentJob: a,
      call: u,
    } = n,
    d = ($) => (o ? $ : Ze($) || o === !1 || o === 0 ? Ct($, 1) : Ct($));
  let c,
    f,
    h,
    m,
    k = !1,
    v = !1;
  if (
    (Se(e)
      ? ((f = () => e.value), (k = Ze(e)))
      : $t(e)
        ? ((f = () => d(e)), (k = !0))
        : te(e)
          ? ((v = !0),
            (k = e.some(($) => $t($) || Ze($))),
            (f = () =>
              e.map(($) => {
                if (Se($)) return $.value;
                if ($t($)) return d($);
                if (ie($)) return u ? u($, 2) : $();
              })))
          : ie(e)
            ? t
              ? (f = u ? () => u(e, 2) : e)
              : (f = () => {
                  if (h) {
                    At();
                    try {
                      h();
                    } finally {
                      St();
                    }
                  }
                  const $ = Ut;
                  Ut = c;
                  try {
                    return u ? u(e, 3, [m]) : e(m);
                  } finally {
                    Ut = $;
                  }
                })
            : (f = vt),
    t && o)
  ) {
    const $ = f,
      z = o === !0 ? 1 / 0 : o;
    f = () => Ct($(), z);
  }
  const E = Ni(),
    S = () => {
      (c.stop(), E && E.active && so(E.effects, c));
    };
  if (i && t) {
    const $ = t;
    t = (...z) => {
      ($(...z), S());
    };
  }
  let A = v ? new Array(e.length).fill(Dn) : Dn;
  const M = ($) => {
    if (!(!(c.flags & 1) || (!c.dirty && !$)))
      if (t) {
        const z = c.run();
        if (o || k || (v ? z.some((ue, q) => gt(ue, A[q])) : gt(z, A))) {
          h && h();
          const ue = Ut;
          Ut = c;
          try {
            const q = [z, A === Dn ? void 0 : v && A[0] === Dn ? [] : A, m];
            ((A = z), u ? u(t, 3, q) : t(...q));
          } finally {
            Ut = ue;
          }
        }
      } else c.run();
  };
  return (
    a && a(M),
    (c = new ji(f)),
    (c.scheduler = r ? () => r(M, !1) : M),
    (m = ($) => Vr($, !1, c)),
    (h = c.onStop =
      () => {
        const $ = qn.get(c);
        if ($) {
          if (u) u($, 4);
          else for (const z of $) z();
          qn.delete(c);
        }
      }),
    t ? (s ? M(!0) : (A = c.run())) : r ? r(M.bind(null, !0), !0) : c.run(),
    (S.pause = c.pause.bind(c)),
    (S.resume = c.resume.bind(c)),
    (S.stop = S),
    S
  );
}
function Ct(e, t = 1 / 0, n) {
  if (
    t <= 0 ||
    !me(e) ||
    e.__v_skip ||
    ((n = n || new Map()), (n.get(e) || 0) >= t)
  )
    return e;
  if ((n.set(e, t), t--, Se(e))) Ct(e.value, t, n);
  else if (te(e)) for (let s = 0; s < e.length; s++) Ct(e[s], t, n);
  else if (os(e) || Zt(e))
    e.forEach((s) => {
      Ct(s, t, n);
    });
  else if (Ei(e)) {
    for (const s in e) Ct(e[s], t, n);
    for (const s of Object.getOwnPropertySymbols(e))
      Object.prototype.propertyIsEnumerable.call(e, s) && Ct(e[s], t, n);
  }
  return e;
}
/**
 * @vue/runtime-core v3.5.34
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/ function Nn(e, t, n, s) {
  try {
    return s ? e(...s) : e();
  } catch (o) {
    fs(o, t, n);
  }
}
function mt(e, t, n, s) {
  if (ie(e)) {
    const o = Nn(e, t, n, s);
    return (
      o &&
        Ai(o) &&
        o.catch((i) => {
          fs(i, t, n);
        }),
      o
    );
  }
  if (te(e)) {
    const o = [];
    for (let i = 0; i < e.length; i++) o.push(mt(e[i], t, n, s));
    return o;
  }
}
function fs(e, t, n, s = !0) {
  const o = t ? t.vnode : null,
    { errorHandler: i, throwUnhandledErrorInProduction: r } =
      (t && t.appContext.config) || ye;
  if (t) {
    let a = t.parent;
    const u = t.proxy,
      d = `https://vuejs.org/error-reference/#runtime-${n}`;
    for (; a; ) {
      const c = a.ec;
      if (c) {
        for (let f = 0; f < c.length; f++) if (c[f](e, u, d) === !1) return;
      }
      a = a.parent;
    }
    if (i) {
      (At(), Nn(i, null, 10, [e, u, d]), St());
      return;
    }
  }
  Fr(e, n, o, s, r);
}
function Fr(e, t, n, s = !0, o = !1) {
  if (o) throw e;
  console.error(e);
}
const qe = [];
let ft = -1;
const en = [];
let It = null,
  Yt = 0;
const Zi = Promise.resolve();
let Gn = null;
function st(e) {
  const t = Gn || Zi;
  return e ? t.then(this ? e.bind(this) : e) : t;
}
function Br(e) {
  let t = ft + 1,
    n = qe.length;
  for (; t < n; ) {
    const s = (t + n) >>> 1,
      o = qe[s],
      i = Rn(o);
    i < e || (i === e && o.flags & 2) ? (t = s + 1) : (n = s);
  }
  return t;
}
function fo(e) {
  if (!(e.flags & 1)) {
    const t = Rn(e),
      n = qe[qe.length - 1];
    (!n || (!(e.flags & 2) && t >= Rn(n)) ? qe.push(e) : qe.splice(Br(t), 0, e),
      (e.flags |= 1),
      el());
  }
}
function el() {
  Gn || (Gn = Zi.then(nl));
}
function Hr(e) {
  (te(e)
    ? en.push(...e)
    : It && e.id === -1
      ? It.splice(Yt + 1, 0, e)
      : e.flags & 1 || (en.push(e), (e.flags |= 1)),
    el());
}
function Eo(e, t, n = ft + 1) {
  for (; n < qe.length; n++) {
    const s = qe[n];
    if (s && s.flags & 2) {
      if (e && s.id !== e.uid) continue;
      (qe.splice(n, 1),
        n--,
        s.flags & 4 && (s.flags &= -2),
        s(),
        s.flags & 4 || (s.flags &= -2));
    }
  }
}
function tl(e) {
  if (en.length) {
    const t = [...new Set(en)].sort((n, s) => Rn(n) - Rn(s));
    if (((en.length = 0), It)) {
      It.push(...t);
      return;
    }
    for (It = t, Yt = 0; Yt < It.length; Yt++) {
      const n = It[Yt];
      (n.flags & 4 && (n.flags &= -2), n.flags & 8 || n(), (n.flags &= -2));
    }
    ((It = null), (Yt = 0));
  }
}
const Rn = (e) => (e.id == null ? (e.flags & 2 ? -1 : 1 / 0) : e.id);
function nl(e) {
  try {
    for (ft = 0; ft < qe.length; ft++) {
      const t = qe[ft];
      t &&
        !(t.flags & 8) &&
        (t.flags & 4 && (t.flags &= -2),
        Nn(t, t.i, t.i ? 15 : 14),
        t.flags & 4 || (t.flags &= -2));
    }
  } finally {
    for (; ft < qe.length; ft++) {
      const t = qe[ft];
      t && (t.flags &= -2);
    }
    ((ft = -1),
      (qe.length = 0),
      tl(),
      (Gn = null),
      (qe.length || en.length) && nl());
  }
}
let Qe = null,
  sl = null;
function Wn(e) {
  const t = Qe;
  return ((Qe = e), (sl = (e && e.type.__scopeId) || null), t);
}
function Kr(e, t = Qe, n) {
  if (!t || e._n) return e;
  const s = (...o) => {
    s._d && Qn(-1);
    const i = Wn(t);
    let r;
    try {
      r = e(...o);
    } finally {
      (Wn(i), s._d && Qn(1));
    }
    return r;
  };
  return ((s._n = !0), (s._c = !0), (s._d = !0), s);
}
function Te(e, t) {
  if (Qe === null) return e;
  const n = vs(Qe),
    s = e.dirs || (e.dirs = []);
  for (let o = 0; o < t.length; o++) {
    let [i, r, a, u = ye] = t[o];
    i &&
      (ie(i) && (i = { mounted: i, updated: i }),
      i.deep && Ct(r),
      s.push({
        dir: i,
        instance: n,
        value: r,
        oldValue: void 0,
        arg: a,
        modifiers: u,
      }));
  }
  return e;
}
function Dt(e, t, n, s) {
  const o = e.dirs,
    i = t && t.dirs;
  for (let r = 0; r < o.length; r++) {
    const a = o[r];
    i && (a.oldValue = i[r].value);
    let u = a.dir[s];
    u && (At(), mt(u, n, 8, [e.el, a, e, t]), St());
  }
}
function Fn(e, t) {
  if (Fe) {
    let n = Fe.provides;
    const s = Fe.parent && Fe.parent.provides;
    (s === n && (n = Fe.provides = Object.create(s)), (n[e] = t));
  }
}
function et(e, t, n = !1) {
  const s = Tl();
  if (s || qt) {
    let o = qt
      ? qt._context.provides
      : s
        ? s.parent == null || s.ce
          ? s.vnode.appContext && s.vnode.appContext.provides
          : s.parent.provides
        : void 0;
    if (o && e in o) return o[e];
    if (arguments.length > 1) return n && ie(t) ? t.call(s && s.proxy) : t;
  }
}
function qr() {
  return !!(Tl() || qt);
}
const Gr = Symbol.for("v-scx"),
  Wr = () => et(Gr);
function tn(e, t, n) {
  return ol(e, t, n);
}
function ol(e, t, n = ye) {
  const { immediate: s, deep: o, flush: i, once: r } = n,
    a = Ve({}, n),
    u = (t && s) || (!t && i !== "post");
  let d;
  if (On) {
    if (i === "sync") {
      const m = Wr();
      d = m.__watcherHandles || (m.__watcherHandles = []);
    } else if (!u) {
      const m = () => {};
      return ((m.stop = vt), (m.resume = vt), (m.pause = vt), m);
    }
  }
  const c = Fe;
  a.call = (m, k, v) => mt(m, c, k, v);
  let f = !1;
  (i === "post"
    ? (a.scheduler = (m) => {
        He(m, c && c.suspense);
      })
    : i !== "sync" &&
      ((f = !0),
      (a.scheduler = (m, k) => {
        k ? m() : fo(m);
      })),
    (a.augmentJob = (m) => {
      (t && (m.flags |= 4),
        f && ((m.flags |= 2), c && ((m.id = c.uid), (m.i = c))));
    }));
  const h = Ur(e, t, a);
  return (On && (d ? d.push(h) : u && h()), h);
}
function Jr(e, t, n) {
  const s = this.proxy,
    o = Ce(e) ? (e.includes(".") ? il(s, e) : () => s[e]) : e.bind(s, s);
  let i;
  ie(t) ? (i = t) : ((i = t.handler), (n = t));
  const r = jn(this),
    a = ol(o, i.bind(s), n);
  return (r(), a);
}
function il(e, t) {
  const n = t.split(".");
  return () => {
    let s = e;
    for (let o = 0; o < n.length && s; o++) s = s[n[o]];
    return s;
  };
}
const Pt = new WeakMap(),
  ll = Symbol("_vte"),
  Yr = (e) => e.__isTeleport,
  Ft = (e) => e && (e.disabled || e.disabled === ""),
  Qr = (e) => e && (e.defer || e.defer === ""),
  Ro = (e) => typeof SVGElement < "u" && e instanceof SVGElement,
  To = (e) => typeof MathMLElement == "function" && e instanceof MathMLElement,
  Vs = (e, t) => {
    const n = e && e.to;
    return Ce(n) ? (t ? t(n) : null) : n;
  },
  Xr = {
    name: "Teleport",
    __isTeleport: !0,
    process(e, t, n, s, o, i, r, a, u, d) {
      const {
          mc: c,
          pc: f,
          pbc: h,
          o: {
            insert: m,
            querySelector: k,
            createText: v,
            createComment: E,
            parentNode: S,
          },
        } = d,
        A = Ft(t.props);
      let { dynamicChildren: M } = t;
      const $ = (q, H, V) => {
          q.shapeFlag & 16 && c(q.children, H, V, o, i, r, a, u);
        },
        z = (q = t) => {
          const H = Ft(q.props),
            V = (q.target = Vs(q.props, k)),
            oe = Us(V, q, v, m);
          V &&
            (r !== "svg" && Ro(V)
              ? (r = "svg")
              : r !== "mathml" && To(V) && (r = "mathml"),
            o &&
              o.isCE &&
              (
                o.ce._teleportTargets || (o.ce._teleportTargets = new Set())
              ).add(V),
            H || ($(q, V, oe), gn(q, !1)));
        },
        ue = (q) => {
          const H = () => {
            if (Pt.get(q) === H) {
              if ((Pt.delete(q), Ft(q.props))) {
                const V = S(q.el) || n;
                ($(q, V, q.anchor), gn(q, !0));
              }
              z(q);
            }
          };
          (Pt.set(q, H), He(H, i));
        };
      if (e == null) {
        const q = (t.el = v("")),
          H = (t.anchor = v(""));
        if ((m(q, n, s), m(H, n, s), Qr(t.props) || (i && i.pendingBranch))) {
          ue(t);
          return;
        }
        (A && ($(t, n, H), gn(t, !0)), z());
      } else {
        t.el = e.el;
        const q = (t.anchor = e.anchor),
          H = Pt.get(e);
        if (H) {
          ((H.flags |= 8), Pt.delete(e), ue(t));
          return;
        }
        t.targetStart = e.targetStart;
        const V = (t.target = e.target),
          oe = (t.targetAnchor = e.targetAnchor),
          _e = Ft(e.props),
          $e = _e ? n : V,
          be = _e ? q : oe;
        if (
          (r === "svg" || Ro(V)
            ? (r = "svg")
            : (r === "mathml" || To(V)) && (r = "mathml"),
          M
            ? (h(e.dynamicChildren, M, $e, o, i, r, a), vo(e, t, !0))
            : u || f(e, t, $e, be, o, i, r, a, !1),
          A)
        )
          _e
            ? t.props &&
              e.props &&
              t.props.to !== e.props.to &&
              (t.props.to = e.props.to)
            : Vn(t, n, q, d, 1);
        else if ((t.props && t.props.to) !== (e.props && e.props.to)) {
          const Ee = (t.target = Vs(t.props, k));
          Ee && Vn(t, Ee, null, d, 0);
        } else _e && Vn(t, V, oe, d, 1);
        gn(t, A);
      }
    },
    remove(e, t, n, { um: s, o: { remove: o } }, i) {
      const {
        shapeFlag: r,
        children: a,
        anchor: u,
        targetStart: d,
        targetAnchor: c,
        target: f,
        props: h,
      } = e;
      let m = i || !Ft(h);
      const k = Pt.get(e);
      if (
        (k && ((k.flags |= 8), Pt.delete(e), (m = !1)),
        f && (o(d), o(c)),
        i && o(u),
        r & 16)
      )
        for (let v = 0; v < a.length; v++) {
          const E = a[v];
          s(E, t, n, m, !!E.dynamicChildren);
        }
    },
    move: Vn,
    hydrate: Zr,
  };
function Vn(e, t, n, { o: { insert: s }, m: o }, i = 2) {
  i === 0 && s(e.targetAnchor, t, n);
  const { el: r, anchor: a, shapeFlag: u, children: d, props: c } = e,
    f = i === 2;
  if ((f && s(r, t, n), !Pt.has(e) && (!f || Ft(c)) && u & 16))
    for (let h = 0; h < d.length; h++) o(d[h], t, n, 2);
  f && s(a, t, n);
}
function Zr(
  e,
  t,
  n,
  s,
  o,
  i,
  {
    o: {
      nextSibling: r,
      parentNode: a,
      querySelector: u,
      insert: d,
      createText: c,
    },
  },
  f,
) {
  function h(E, S) {
    let A = S;
    for (; A; ) {
      if (A && A.nodeType === 8) {
        if (A.data === "teleport start anchor") t.targetStart = A;
        else if (A.data === "teleport anchor") {
          ((t.targetAnchor = A),
            (E._lpa = t.targetAnchor && r(t.targetAnchor)));
          break;
        }
      }
      A = r(A);
    }
  }
  function m(E, S) {
    S.anchor = f(r(E), S, a(E), n, s, o, i);
  }
  const k = (t.target = Vs(t.props, u)),
    v = Ft(t.props);
  if (k) {
    const E = k._lpa || k.firstChild;
    (t.shapeFlag & 16 &&
      (v
        ? (m(e, t),
          h(k, E),
          t.targetAnchor || Us(k, t, c, d, a(e) === k ? e : null))
        : ((t.anchor = r(e)),
          h(k, E),
          t.targetAnchor || Us(k, t, c, d),
          f(E && r(E), t, k, n, s, o, i))),
      gn(t, v));
  } else
    v &&
      t.shapeFlag & 16 &&
      (m(e, t), (t.targetStart = e), (t.targetAnchor = r(e)));
  return t.anchor && r(t.anchor);
}
const ea = Xr;
function gn(e, t) {
  const n = e.ctx;
  if (n && n.ut) {
    let s, o;
    for (
      t
        ? ((s = e.el), (o = e.anchor))
        : ((s = e.targetStart), (o = e.targetAnchor));
      s && s !== o;
    )
      (s.nodeType === 1 && s.setAttribute("data-v-owner", n.uid),
        (s = s.nextSibling));
    n.ut();
  }
}
function Us(e, t, n, s, o = null) {
  const i = (t.targetStart = n("")),
    r = (t.targetAnchor = n(""));
  return ((i[ll] = r), e && (s(i, e, o), s(r, e, o)), r);
}
const ta = Symbol("_leaveCb");
function po(e, t) {
  e.shapeFlag & 6 && e.component
    ? ((e.transition = t), po(e.component.subTree, t))
    : e.shapeFlag & 128
      ? ((e.ssContent.transition = t.clone(e.ssContent)),
        (e.ssFallback.transition = t.clone(e.ssFallback)))
      : (e.transition = t);
}
function rl(e, t) {
  return ie(e) ? Ve({ name: e.name }, t, { setup: e }) : e;
}
function al(e) {
  e.ids = [e.ids[0] + e.ids[2]++ + "-", 0, 0];
}
function Oo(e, t) {
  let n;
  return !!((n = Object.getOwnPropertyDescriptor(e, t)) && !n.configurable);
}
const Jn = new WeakMap();
function _n(e, t, n, s, o = !1) {
  if (te(e)) {
    e.forEach((v, E) => _n(v, t && (te(t) ? t[E] : t), n, s, o));
    return;
  }
  if (wn(s) && !o) {
    s.shapeFlag & 512 &&
      s.type.__asyncResolved &&
      s.component.subTree.component &&
      _n(e, t, n, s.component.subTree);
    return;
  }
  const i = s.shapeFlag & 4 ? vs(s.component) : s.el,
    r = o ? null : i,
    { i: a, r: u } = e,
    d = t && t.r,
    c = a.refs === ye ? (a.refs = {}) : a.refs,
    f = a.setupState,
    h = de(f),
    m = f === ye ? $i : (v) => (Oo(c, v) ? !1 : ve(h, v)),
    k = (v, E) => !(E && Oo(c, E));
  if (d != null && d !== u) {
    if ((Po(t), Ce(d))) ((c[d] = null), m(d) && (f[d] = null));
    else if (Se(d)) {
      const v = t;
      (k(d, v.k) && (d.value = null), v.k && (c[v.k] = null));
    }
  }
  if (ie(u)) Nn(u, a, 12, [r, c]);
  else {
    const v = Ce(u),
      E = Se(u);
    if (v || E) {
      const S = () => {
        if (e.f) {
          const A = v ? (m(u) ? f[u] : c[u]) : k() || !e.k ? u.value : c[e.k];
          if (o) te(A) && so(A, i);
          else if (te(A)) A.includes(i) || A.push(i);
          else if (v) ((c[u] = [i]), m(u) && (f[u] = c[u]));
          else {
            const M = [i];
            (k(u, e.k) && (u.value = M), e.k && (c[e.k] = M));
          }
        } else
          v
            ? ((c[u] = r), m(u) && (f[u] = r))
            : E && (k(u, e.k) && (u.value = r), e.k && (c[e.k] = r));
      };
      if (r) {
        const A = () => {
          (S(), Jn.delete(e));
        };
        ((A.id = -1), Jn.set(e, A), He(A, n));
      } else (Po(e), S());
    }
  }
}
function Po(e) {
  const t = Jn.get(e);
  t && ((t.flags |= 8), Jn.delete(e));
}
us().requestIdleCallback;
us().cancelIdleCallback;
const wn = (e) => !!e.type.__asyncLoader,
  ul = (e) => e.type.__isKeepAlive;
function na(e, t) {
  cl(e, "a", t);
}
function sa(e, t) {
  cl(e, "da", t);
}
function cl(e, t, n = Fe) {
  const s =
    e.__wdc ||
    (e.__wdc = () => {
      let o = n;
      for (; o; ) {
        if (o.isDeactivated) return;
        o = o.parent;
      }
      return e();
    });
  if ((ps(t, s, n), n)) {
    let o = n.parent;
    for (; o && o.parent; )
      (ul(o.parent.vnode) && oa(s, t, n, o), (o = o.parent));
  }
}
function oa(e, t, n, s) {
  const o = ps(t, e, s, !0);
  dl(() => {
    so(s[t], o);
  }, n);
}
function ps(e, t, n = Fe, s = !1) {
  if (n) {
    const o = n[e] || (n[e] = []),
      i =
        t.__weh ||
        (t.__weh = (...r) => {
          At();
          const a = jn(n),
            u = mt(t, n, e, r);
          return (a(), St(), u);
        });
    return (s ? o.unshift(i) : o.push(i), i);
  }
}
const Rt =
    (e) =>
    (t, n = Fe) => {
      (!On || e === "sp") && ps(e, (...s) => t(...s), n);
    },
  ia = Rt("bm"),
  la = Rt("m"),
  ra = Rt("bu"),
  aa = Rt("u"),
  ua = Rt("bum"),
  dl = Rt("um"),
  ca = Rt("sp"),
  da = Rt("rtg"),
  fa = Rt("rtc");
function pa(e, t = Fe) {
  ps("ec", e, t);
}
const ha = "components";
function ga(e, t) {
  return ma(ha, e, !0, t) || e;
}
const va = Symbol.for("v-ndc");
function ma(e, t, n = !0, s = !1) {
  const o = Qe || Fe;
  if (o) {
    const i = o.type;
    {
      const a = tu(i, !1);
      if (a && (a === t || a === Ge(t) || a === rs(Ge(t)))) return i;
    }
    const r = Mo(o[e] || i[e], t) || Mo(o.appContext[e], t);
    return !r && s ? i : r;
  }
}
function Mo(e, t) {
  return e && (e[t] || e[Ge(t)] || e[rs(Ge(t))]);
}
function pe(e, t, n, s) {
  let o;
  const i = n,
    r = te(e);
  if (r || Ce(e)) {
    const a = r && $t(e);
    let u = !1,
      d = !1;
    (a && ((u = !Ze(e)), (d = Et(e)), (e = cs(e))), (o = new Array(e.length)));
    for (let c = 0, f = e.length; c < f; c++)
      o[c] = t(u ? (d ? sn(lt(e[c])) : lt(e[c])) : e[c], c, void 0, i);
  } else if (typeof e == "number") {
    o = new Array(e);
    for (let a = 0; a < e; a++) o[a] = t(a + 1, a, void 0, i);
  } else if (me(e))
    if (e[Symbol.iterator]) o = Array.from(e, (a, u) => t(a, u, void 0, i));
    else {
      const a = Object.keys(e);
      o = new Array(a.length);
      for (let u = 0, d = a.length; u < d; u++) {
        const c = a[u];
        o[u] = t(e[c], c, u, i);
      }
    }
  else o = [];
  return o;
}
const Fs = (e) => (e ? (Ol(e) ? vs(e) : Fs(e.parent)) : null),
  kn = Ve(Object.create(null), {
    $: (e) => e,
    $el: (e) => e.vnode.el,
    $data: (e) => e.data,
    $props: (e) => e.props,
    $attrs: (e) => e.attrs,
    $slots: (e) => e.slots,
    $refs: (e) => e.refs,
    $parent: (e) => Fs(e.parent),
    $root: (e) => Fs(e.root),
    $host: (e) => e.ce,
    $emit: (e) => e.emit,
    $options: (e) => pl(e),
    $forceUpdate: (e) =>
      e.f ||
      (e.f = () => {
        fo(e.update);
      }),
    $nextTick: (e) => e.n || (e.n = st.bind(e.proxy)),
    $watch: (e) => Jr.bind(e),
  }),
  As = (e, t) => e !== ye && !e.__isScriptSetup && ve(e, t),
  ba = {
    get({ _: e }, t) {
      if (t === "__v_skip") return !0;
      const {
        ctx: n,
        setupState: s,
        data: o,
        props: i,
        accessCache: r,
        type: a,
        appContext: u,
      } = e;
      if (t[0] !== "$") {
        const h = r[t];
        if (h !== void 0)
          switch (h) {
            case 1:
              return s[t];
            case 2:
              return o[t];
            case 4:
              return n[t];
            case 3:
              return i[t];
          }
        else {
          if (As(s, t)) return ((r[t] = 1), s[t]);
          if (o !== ye && ve(o, t)) return ((r[t] = 2), o[t]);
          if (ve(i, t)) return ((r[t] = 3), i[t]);
          if (n !== ye && ve(n, t)) return ((r[t] = 4), n[t]);
          Bs && (r[t] = 0);
        }
      }
      const d = kn[t];
      let c, f;
      if (d) return (t === "$attrs" && Ue(e.attrs, "get", ""), d(e));
      if ((c = a.__cssModules) && (c = c[t])) return c;
      if (n !== ye && ve(n, t)) return ((r[t] = 4), n[t]);
      if (((f = u.config.globalProperties), ve(f, t))) return f[t];
    },
    set({ _: e }, t, n) {
      const { data: s, setupState: o, ctx: i } = e;
      return As(o, t)
        ? ((o[t] = n), !0)
        : s !== ye && ve(s, t)
          ? ((s[t] = n), !0)
          : ve(e.props, t) || (t[0] === "$" && t.slice(1) in e)
            ? !1
            : ((i[t] = n), !0);
    },
    has(
      {
        _: {
          data: e,
          setupState: t,
          accessCache: n,
          ctx: s,
          appContext: o,
          props: i,
          type: r,
        },
      },
      a,
    ) {
      let u;
      return !!(
        n[a] ||
        (e !== ye && a[0] !== "$" && ve(e, a)) ||
        As(t, a) ||
        ve(i, a) ||
        ve(s, a) ||
        ve(kn, a) ||
        ve(o.config.globalProperties, a) ||
        ((u = r.__cssModules) && u[a])
      );
    },
    defineProperty(e, t, n) {
      return (
        n.get != null
          ? (e._.accessCache[t] = 0)
          : ve(n, "value") && this.set(e, t, n.value, null),
        Reflect.defineProperty(e, t, n)
      );
    },
  };
function Io(e) {
  return te(e) ? e.reduce((t, n) => ((t[n] = null), t), {}) : e;
}
let Bs = !0;
function xa(e) {
  const t = pl(e),
    n = e.proxy,
    s = e.ctx;
  ((Bs = !1), t.beforeCreate && No(t.beforeCreate, e, "bc"));
  const {
    data: o,
    computed: i,
    methods: r,
    watch: a,
    provide: u,
    inject: d,
    created: c,
    beforeMount: f,
    mounted: h,
    beforeUpdate: m,
    updated: k,
    activated: v,
    deactivated: E,
    beforeDestroy: S,
    beforeUnmount: A,
    destroyed: M,
    unmounted: $,
    render: z,
    renderTracked: ue,
    renderTriggered: q,
    errorCaptured: H,
    serverPrefetch: V,
    expose: oe,
    inheritAttrs: _e,
    components: $e,
    directives: be,
    filters: Ee,
  } = t;
  if ((d && ya(d, s, null), r))
    for (const _ in r) {
      const J = r[_];
      ie(J) && (s[_] = J.bind(n));
    }
  if (o) {
    const _ = o.call(n, n);
    me(_) && (e.data = it(_));
  }
  if (((Bs = !0), i))
    for (const _ in i) {
      const J = i[_],
        Re = ie(J) ? J.bind(n, n) : ie(J.get) ? J.get.bind(n, n) : vt,
        Le = !ie(J) && ie(J.set) ? J.set.bind(n) : vt,
        I = he({ get: Re, set: Le });
      Object.defineProperty(s, _, {
        enumerable: !0,
        configurable: !0,
        get: () => I.value,
        set: (le) => (I.value = le),
      });
    }
  if (a) for (const _ in a) fl(a[_], s, n, _);
  if (u) {
    const _ = ie(u) ? u.call(n) : u;
    Reflect.ownKeys(_).forEach((J) => {
      Fn(J, _[J]);
    });
  }
  c && No(c, e, "c");
  function N(_, J) {
    te(J) ? J.forEach((Re) => _(Re.bind(n))) : J && _(J.bind(n));
  }
  if (
    (N(ia, f),
    N(la, h),
    N(ra, m),
    N(aa, k),
    N(na, v),
    N(sa, E),
    N(pa, H),
    N(fa, ue),
    N(da, q),
    N(ua, A),
    N(dl, $),
    N(ca, V),
    te(oe))
  )
    if (oe.length) {
      const _ = e.exposed || (e.exposed = {});
      oe.forEach((J) => {
        Object.defineProperty(_, J, {
          get: () => n[J],
          set: (Re) => (n[J] = Re),
          enumerable: !0,
        });
      });
    } else e.exposed || (e.exposed = {});
  (z && e.render === vt && (e.render = z),
    _e != null && (e.inheritAttrs = _e),
    $e && (e.components = $e),
    be && (e.directives = be),
    V && al(e));
}
function ya(e, t, n = vt) {
  te(e) && (e = Hs(e));
  for (const s in e) {
    const o = e[s];
    let i;
    (me(o)
      ? "default" in o
        ? (i = et(o.from || s, o.default, !0))
        : (i = et(o.from || s))
      : (i = et(o)),
      Se(i)
        ? Object.defineProperty(t, s, {
            enumerable: !0,
            configurable: !0,
            get: () => i.value,
            set: (r) => (i.value = r),
          })
        : (t[s] = i));
  }
}
function No(e, t, n) {
  mt(te(e) ? e.map((s) => s.bind(t.proxy)) : e.bind(t.proxy), t, n);
}
function fl(e, t, n, s) {
  let o = s.includes(".") ? il(n, s) : () => n[s];
  if (Ce(e)) {
    const i = t[e];
    ie(i) && tn(o, i);
  } else if (ie(e)) tn(o, e.bind(n));
  else if (me(e))
    if (te(e)) e.forEach((i) => fl(i, t, n, s));
    else {
      const i = ie(e.handler) ? e.handler.bind(n) : t[e.handler];
      ie(i) && tn(o, i, e);
    }
}
function pl(e) {
  const t = e.type,
    { mixins: n, extends: s } = t,
    {
      mixins: o,
      optionsCache: i,
      config: { optionMergeStrategies: r },
    } = e.appContext,
    a = i.get(t);
  let u;
  return (
    a
      ? (u = a)
      : !o.length && !n && !s
        ? (u = t)
        : ((u = {}),
          o.length && o.forEach((d) => Yn(u, d, r, !0)),
          Yn(u, t, r)),
    me(t) && i.set(t, u),
    u
  );
}
function Yn(e, t, n, s = !1) {
  const { mixins: o, extends: i } = t;
  (i && Yn(e, i, n, !0), o && o.forEach((r) => Yn(e, r, n, !0)));
  for (const r in t)
    if (!(s && r === "expose")) {
      const a = _a[r] || (n && n[r]);
      e[r] = a ? a(e[r], t[r]) : t[r];
    }
  return e;
}
const _a = {
  data: jo,
  props: zo,
  emits: zo,
  methods: vn,
  computed: vn,
  beforeCreate: Be,
  created: Be,
  beforeMount: Be,
  mounted: Be,
  beforeUpdate: Be,
  updated: Be,
  beforeDestroy: Be,
  beforeUnmount: Be,
  destroyed: Be,
  unmounted: Be,
  activated: Be,
  deactivated: Be,
  errorCaptured: Be,
  serverPrefetch: Be,
  components: vn,
  directives: vn,
  watch: ka,
  provide: jo,
  inject: wa,
};
function jo(e, t) {
  return t
    ? e
      ? function () {
          return Ve(
            ie(e) ? e.call(this, this) : e,
            ie(t) ? t.call(this, this) : t,
          );
        }
      : t
    : e;
}
function wa(e, t) {
  return vn(Hs(e), Hs(t));
}
function Hs(e) {
  if (te(e)) {
    const t = {};
    for (let n = 0; n < e.length; n++) t[e[n]] = e[n];
    return t;
  }
  return e;
}
function Be(e, t) {
  return e ? [...new Set([].concat(e, t))] : t;
}
function vn(e, t) {
  return e ? Ve(Object.create(null), e, t) : t;
}
function zo(e, t) {
  return e
    ? te(e) && te(t)
      ? [...new Set([...e, ...t])]
      : Ve(Object.create(null), Io(e), Io(t ?? {}))
    : t;
}
function ka(e, t) {
  if (!e) return t;
  if (!t) return e;
  const n = Ve(Object.create(null), e);
  for (const s in t) n[s] = Be(e[s], t[s]);
  return n;
}
function hl() {
  return {
    app: null,
    config: {
      isNativeTag: $i,
      performance: !1,
      globalProperties: {},
      optionMergeStrategies: {},
      errorHandler: void 0,
      warnHandler: void 0,
      compilerOptions: {},
    },
    mixins: [],
    components: {},
    directives: {},
    provides: Object.create(null),
    optionsCache: new WeakMap(),
    propsCache: new WeakMap(),
    emitsCache: new WeakMap(),
  };
}
let Ca = 0;
function $a(e, t) {
  return function (s, o = null) {
    (ie(s) || (s = Ve({}, s)), o != null && !me(o) && (o = null));
    const i = hl(),
      r = new WeakSet(),
      a = [];
    let u = !1;
    const d = (i.app = {
      _uid: Ca++,
      _component: s,
      _props: o,
      _container: null,
      _context: i,
      _instance: null,
      version: su,
      get config() {
        return i.config;
      },
      set config(c) {},
      use(c, ...f) {
        return (
          r.has(c) ||
            (c && ie(c.install)
              ? (r.add(c), c.install(d, ...f))
              : ie(c) && (r.add(c), c(d, ...f))),
          d
        );
      },
      mixin(c) {
        return (i.mixins.includes(c) || i.mixins.push(c), d);
      },
      component(c, f) {
        return f ? ((i.components[c] = f), d) : i.components[c];
      },
      directive(c, f) {
        return f ? ((i.directives[c] = f), d) : i.directives[c];
      },
      mount(c, f, h) {
        if (!u) {
          const m = d._ceVNode || Pe(s, o);
          return (
            (m.appContext = i),
            h === !0 ? (h = "svg") : h === !1 && (h = void 0),
            e(m, c, h),
            (u = !0),
            (d._container = c),
            (c.__vue_app__ = d),
            vs(m.component)
          );
        }
      },
      onUnmount(c) {
        a.push(c);
      },
      unmount() {
        u &&
          (mt(a, d._instance, 16),
          e(null, d._container),
          delete d._container.__vue_app__);
      },
      provide(c, f) {
        return ((i.provides[c] = f), d);
      },
      runWithContext(c) {
        const f = qt;
        qt = d;
        try {
          return c();
        } finally {
          qt = f;
        }
      },
    });
    return d;
  };
}
let qt = null;
const Aa = (e, t) =>
  t === "modelValue" || t === "model-value"
    ? e.modelModifiers
    : e[`${t}Modifiers`] || e[`${Ge(t)}Modifiers`] || e[`${zt(t)}Modifiers`];
function Sa(e, t, ...n) {
  if (e.isUnmounted) return;
  const s = e.vnode.props || ye;
  let o = n;
  const i = t.startsWith("update:"),
    r = i && Aa(s, t.slice(7));
  r &&
    (r.trim && (o = n.map((c) => (Ce(c) ? c.trim() : c))),
    r.number && (o = n.map(as)));
  let a,
    u = s[(a = _s(t))] || s[(a = _s(Ge(t)))];
  (!u && i && (u = s[(a = _s(zt(t)))]), u && mt(u, e, 6, o));
  const d = s[a + "Once"];
  if (d) {
    if (!e.emitted) e.emitted = {};
    else if (e.emitted[a]) return;
    ((e.emitted[a] = !0), mt(d, e, 6, o));
  }
}
const Ea = new WeakMap();
function gl(e, t, n = !1) {
  const s = n ? Ea : t.emitsCache,
    o = s.get(e);
  if (o !== void 0) return o;
  const i = e.emits;
  let r = {},
    a = !1;
  if (!ie(e)) {
    const u = (d) => {
      const c = gl(d, t, !0);
      c && ((a = !0), Ve(r, c));
    };
    (!n && t.mixins.length && t.mixins.forEach(u),
      e.extends && u(e.extends),
      e.mixins && e.mixins.forEach(u));
  }
  return !i && !a
    ? (me(e) && s.set(e, null), null)
    : (te(i) ? i.forEach((u) => (r[u] = null)) : Ve(r, i),
      me(e) && s.set(e, r),
      r);
}
function hs(e, t) {
  return !e || !ns(t)
    ? !1
    : ((t = t.slice(2).replace(/Once$/, "")),
      ve(e, t[0].toLowerCase() + t.slice(1)) || ve(e, zt(t)) || ve(e, t));
}
function Lo(e) {
  const {
      type: t,
      vnode: n,
      proxy: s,
      withProxy: o,
      propsOptions: [i],
      slots: r,
      attrs: a,
      emit: u,
      render: d,
      renderCache: c,
      props: f,
      data: h,
      setupState: m,
      ctx: k,
      inheritAttrs: v,
    } = e,
    E = Wn(e);
  let S, A;
  try {
    if (n.shapeFlag & 4) {
      const $ = o || s,
        z = $;
      ((S = ht(d.call(z, $, c, f, m, h, k))), (A = a));
    } else {
      const $ = t;
      ((S = ht(
        $.length > 1 ? $(f, { attrs: a, slots: r, emit: u }) : $(f, null),
      )),
        (A = t.props ? a : Ra(a)));
    }
  } catch ($) {
    ((Cn.length = 0), fs($, e, 1), (S = Pe(jt)));
  }
  let M = S;
  if (A && v !== !1) {
    const $ = Object.keys(A),
      { shapeFlag: z } = M;
    $.length &&
      z & 7 &&
      (i && $.some(ss) && (A = Ta(A, i)), (M = on(M, A, !1, !0)));
  }
  return (
    n.dirs &&
      ((M = on(M, null, !1, !0)),
      (M.dirs = M.dirs ? M.dirs.concat(n.dirs) : n.dirs)),
    n.transition && po(M, n.transition),
    (S = M),
    Wn(E),
    S
  );
}
const Ra = (e) => {
    let t;
    for (const n in e)
      (n === "class" || n === "style" || ns(n)) && ((t || (t = {}))[n] = e[n]);
    return t;
  },
  Ta = (e, t) => {
    const n = {};
    for (const s in e) (!ss(s) || !(s.slice(9) in t)) && (n[s] = e[s]);
    return n;
  };
function Oa(e, t, n) {
  const { props: s, children: o, component: i } = e,
    { props: r, children: a, patchFlag: u } = t,
    d = i.emitsOptions;
  if (t.dirs || t.transition) return !0;
  if (n && u >= 0) {
    if (u & 1024) return !0;
    if (u & 16) return s ? Do(s, r, d) : !!r;
    if (u & 8) {
      const c = t.dynamicProps;
      for (let f = 0; f < c.length; f++) {
        const h = c[f];
        if (vl(r, s, h) && !hs(d, h)) return !0;
      }
    }
  } else
    return (o || a) && (!a || !a.$stable)
      ? !0
      : s === r
        ? !1
        : s
          ? r
            ? Do(s, r, d)
            : !0
          : !!r;
  return !1;
}
function Do(e, t, n) {
  const s = Object.keys(t);
  if (s.length !== Object.keys(e).length) return !0;
  for (let o = 0; o < s.length; o++) {
    const i = s[o];
    if (vl(t, e, i) && !hs(n, i)) return !0;
  }
  return !1;
}
function vl(e, t, n) {
  const s = e[n],
    o = t[n];
  return n === "style" && me(s) && me(o) ? !In(s, o) : s !== o;
}
function Pa({ vnode: e, parent: t, suspense: n }, s) {
  for (; t; ) {
    const o = t.subTree;
    if (
      (o.suspense &&
        o.suspense.activeBranch === e &&
        ((o.suspense.vnode.el = o.el = s), (e = o)),
      o === e)
    )
      (((e = t.vnode).el = s), (t = t.parent));
    else break;
  }
  n && n.activeBranch === e && (n.vnode.el = s);
}
const ml = {},
  bl = () => Object.create(ml),
  xl = (e) => Object.getPrototypeOf(e) === ml;
function Ma(e, t, n, s = !1) {
  const o = {},
    i = bl();
  ((e.propsDefaults = Object.create(null)), yl(e, t, o, i));
  for (const r in e.propsOptions[0]) r in o || (o[r] = void 0);
  (n ? (e.props = s ? o : Yi(o)) : e.type.props ? (e.props = o) : (e.props = i),
    (e.attrs = i));
}
function Ia(e, t, n, s) {
  const {
      props: o,
      attrs: i,
      vnode: { patchFlag: r },
    } = e,
    a = de(o),
    [u] = e.propsOptions;
  let d = !1;
  if ((s || r > 0) && !(r & 16)) {
    if (r & 8) {
      const c = e.vnode.dynamicProps;
      for (let f = 0; f < c.length; f++) {
        let h = c[f];
        if (hs(e.emitsOptions, h)) continue;
        const m = t[h];
        if (u)
          if (ve(i, h)) m !== i[h] && ((i[h] = m), (d = !0));
          else {
            const k = Ge(h);
            o[k] = Ks(u, a, k, m, e, !1);
          }
        else m !== i[h] && ((i[h] = m), (d = !0));
      }
    }
  } else {
    yl(e, t, o, i) && (d = !0);
    let c;
    for (const f in a)
      (!t || (!ve(t, f) && ((c = zt(f)) === f || !ve(t, c)))) &&
        (u
          ? n &&
            (n[f] !== void 0 || n[c] !== void 0) &&
            (o[f] = Ks(u, a, f, void 0, e, !0))
          : delete o[f]);
    if (i !== a)
      for (const f in i) (!t || !ve(t, f)) && (delete i[f], (d = !0));
  }
  d && kt(e.attrs, "set", "");
}
function yl(e, t, n, s) {
  const [o, i] = e.propsOptions;
  let r = !1,
    a;
  if (t)
    for (let u in t) {
      if (bn(u)) continue;
      const d = t[u];
      let c;
      o && ve(o, (c = Ge(u)))
        ? !i || !i.includes(c)
          ? (n[c] = d)
          : ((a || (a = {}))[c] = d)
        : hs(e.emitsOptions, u) ||
          ((!(u in s) || d !== s[u]) && ((s[u] = d), (r = !0)));
    }
  if (i) {
    const u = de(n),
      d = a || ye;
    for (let c = 0; c < i.length; c++) {
      const f = i[c];
      n[f] = Ks(o, u, f, d[f], e, !ve(d, f));
    }
  }
  return r;
}
function Ks(e, t, n, s, o, i) {
  const r = e[n];
  if (r != null) {
    const a = ve(r, "default");
    if (a && s === void 0) {
      const u = r.default;
      if (r.type !== Function && !r.skipFactory && ie(u)) {
        const { propsDefaults: d } = o;
        if (n in d) s = d[n];
        else {
          const c = jn(o);
          ((s = d[n] = u.call(null, t)), c());
        }
      } else s = u;
      o.ce && o.ce._setProp(n, s);
    }
    r[0] &&
      (i && !a ? (s = !1) : r[1] && (s === "" || s === zt(n)) && (s = !0));
  }
  return s;
}
const Na = new WeakMap();
function _l(e, t, n = !1) {
  const s = n ? Na : t.propsCache,
    o = s.get(e);
  if (o) return o;
  const i = e.props,
    r = {},
    a = [];
  let u = !1;
  if (!ie(e)) {
    const c = (f) => {
      u = !0;
      const [h, m] = _l(f, t, !0);
      (Ve(r, h), m && a.push(...m));
    };
    (!n && t.mixins.length && t.mixins.forEach(c),
      e.extends && c(e.extends),
      e.mixins && e.mixins.forEach(c));
  }
  if (!i && !u) return (me(e) && s.set(e, Xt), Xt);
  if (te(i))
    for (let c = 0; c < i.length; c++) {
      const f = Ge(i[c]);
      Vo(f) && (r[f] = ye);
    }
  else if (i)
    for (const c in i) {
      const f = Ge(c);
      if (Vo(f)) {
        const h = i[c],
          m = (r[f] = te(h) || ie(h) ? { type: h } : Ve({}, h)),
          k = m.type;
        let v = !1,
          E = !0;
        if (te(k))
          for (let S = 0; S < k.length; ++S) {
            const A = k[S],
              M = ie(A) && A.name;
            if (M === "Boolean") {
              v = !0;
              break;
            } else M === "String" && (E = !1);
          }
        else v = ie(k) && k.name === "Boolean";
        ((m[0] = v), (m[1] = E), (v || ve(m, "default")) && a.push(f));
      }
    }
  const d = [r, a];
  return (me(e) && s.set(e, d), d);
}
function Vo(e) {
  return e[0] !== "$" && !bn(e);
}
const ho = (e) => e === "_" || e === "_ctx" || e === "$stable",
  go = (e) => (te(e) ? e.map(ht) : [ht(e)]),
  ja = (e, t, n) => {
    if (t._n) return t;
    const s = Kr((...o) => go(t(...o)), n);
    return ((s._c = !1), s);
  },
  wl = (e, t, n) => {
    const s = e._ctx;
    for (const o in e) {
      if (ho(o)) continue;
      const i = e[o];
      if (ie(i)) t[o] = ja(o, i, s);
      else if (i != null) {
        const r = go(i);
        t[o] = () => r;
      }
    }
  },
  kl = (e, t) => {
    const n = go(t);
    e.slots.default = () => n;
  },
  Cl = (e, t, n) => {
    for (const s in t) (n || !ho(s)) && (e[s] = t[s]);
  },
  za = (e, t, n) => {
    const s = (e.slots = bl());
    if (e.vnode.shapeFlag & 32) {
      const o = t._;
      o ? (Cl(s, t, n), n && Ri(s, "_", o, !0)) : wl(t, s);
    } else t && kl(e, t);
  },
  La = (e, t, n) => {
    const { vnode: s, slots: o } = e;
    let i = !0,
      r = ye;
    if (s.shapeFlag & 32) {
      const a = t._;
      (a
        ? n && a === 1
          ? (i = !1)
          : Cl(o, t, n)
        : ((i = !t.$stable), wl(t, o)),
        (r = t));
    } else t && (kl(e, t), (r = { default: 1 }));
    if (i) for (const a in o) !ho(a) && r[a] == null && delete o[a];
  },
  He = Ba;
function Da(e) {
  return Va(e);
}
function Va(e, t) {
  const n = us();
  n.__VUE__ = !0;
  const {
      insert: s,
      remove: o,
      patchProp: i,
      createElement: r,
      createText: a,
      createComment: u,
      setText: d,
      setElementText: c,
      parentNode: f,
      nextSibling: h,
      setScopeId: m = vt,
      insertStaticContent: k,
    } = e,
    v = (
      p,
      g,
      x,
      R = null,
      O = null,
      T = null,
      B = void 0,
      L = null,
      j = !!g.dynamicChildren,
    ) => {
      if (p === g) return;
      (p && !fn(p, g) && ((R = w(p)), le(p, O, T, !0), (p = null)),
        g.patchFlag === -2 && ((j = !1), (g.dynamicChildren = null)));
      const { type: P, ref: Z, shapeFlag: K } = g;
      switch (P) {
        case gs:
          E(p, g, x, R);
          break;
        case jt:
          S(p, g, x, R);
          break;
        case Bn:
          p == null && A(g, x, R, B);
          break;
        case ne:
          $e(p, g, x, R, O, T, B, L, j);
          break;
        default:
          K & 1
            ? z(p, g, x, R, O, T, B, L, j)
            : K & 6
              ? be(p, g, x, R, O, T, B, L, j)
              : (K & 64 || K & 128) && P.process(p, g, x, R, O, T, B, L, j, Y);
      }
      Z != null && O
        ? _n(Z, p && p.ref, T, g || p, !g)
        : Z == null && p && p.ref != null && _n(p.ref, null, T, p, !0);
    },
    E = (p, g, x, R) => {
      if (p == null) s((g.el = a(g.children)), x, R);
      else {
        const O = (g.el = p.el);
        g.children !== p.children && d(O, g.children);
      }
    },
    S = (p, g, x, R) => {
      p == null ? s((g.el = u(g.children || "")), x, R) : (g.el = p.el);
    },
    A = (p, g, x, R) => {
      [p.el, p.anchor] = k(p.children, g, x, R, p.el, p.anchor);
    },
    M = ({ el: p, anchor: g }, x, R) => {
      let O;
      for (; p && p !== g; ) ((O = h(p)), s(p, x, R), (p = O));
      s(g, x, R);
    },
    $ = ({ el: p, anchor: g }) => {
      let x;
      for (; p && p !== g; ) ((x = h(p)), o(p), (p = x));
      o(g);
    },
    z = (p, g, x, R, O, T, B, L, j) => {
      if (
        (g.type === "svg" ? (B = "svg") : g.type === "math" && (B = "mathml"),
        p == null)
      )
        ue(g, x, R, O, T, B, L, j);
      else {
        const P = p.el && p.el._isVueCE ? p.el : null;
        try {
          (P && P._beginPatch(), V(p, g, O, T, B, L, j));
        } finally {
          P && P._endPatch();
        }
      }
    },
    ue = (p, g, x, R, O, T, B, L) => {
      let j, P;
      const { props: Z, shapeFlag: K, transition: Q, dirs: se } = p;
      if (
        ((j = p.el = r(p.type, T, Z && Z.is, Z)),
        K & 8
          ? c(j, p.children)
          : K & 16 && H(p.children, j, null, R, O, Ss(p, T), B, L),
        se && Dt(p, null, R, "created"),
        q(j, p, p.scopeId, B, R),
        Z)
      ) {
        for (const xe in Z)
          xe !== "value" && !bn(xe) && i(j, xe, null, Z[xe], T, R);
        ("value" in Z && i(j, "value", null, Z.value, T),
          (P = Z.onVnodeBeforeMount) && dt(P, R, p));
      }
      se && Dt(p, null, R, "beforeMount");
      const ce = Ua(O, Q);
      (ce && Q.beforeEnter(j),
        s(j, g, x),
        ((P = Z && Z.onVnodeMounted) || ce || se) &&
          He(() => {
            try {
              (P && dt(P, R, p),
                ce && Q.enter(j),
                se && Dt(p, null, R, "mounted"));
            } finally {
            }
          }, O));
    },
    q = (p, g, x, R, O) => {
      if ((x && m(p, x), R)) for (let T = 0; T < R.length; T++) m(p, R[T]);
      if (O) {
        let T = O.subTree;
        if (
          g === T ||
          (Sl(T.type) && (T.ssContent === g || T.ssFallback === g))
        ) {
          const B = O.vnode;
          q(p, B, B.scopeId, B.slotScopeIds, O.parent);
        }
      }
    },
    H = (p, g, x, R, O, T, B, L, j = 0) => {
      for (let P = j; P < p.length; P++) {
        const Z = (p[P] = L ? wt(p[P]) : ht(p[P]));
        v(null, Z, g, x, R, O, T, B, L);
      }
    },
    V = (p, g, x, R, O, T, B) => {
      const L = (g.el = p.el);
      let { patchFlag: j, dynamicChildren: P, dirs: Z } = g;
      j |= p.patchFlag & 16;
      const K = p.props || ye,
        Q = g.props || ye;
      let se;
      if (
        (x && Vt(x, !1),
        (se = Q.onVnodeBeforeUpdate) && dt(se, x, g, p),
        Z && Dt(g, p, x, "beforeUpdate"),
        x && Vt(x, !0),
        ((K.innerHTML && Q.innerHTML == null) ||
          (K.textContent && Q.textContent == null)) &&
          c(L, ""),
        P
          ? oe(p.dynamicChildren, P, L, x, R, Ss(g, O), T)
          : B || J(p, g, L, null, x, R, Ss(g, O), T, !1),
        j > 0)
      ) {
        if (j & 16) _e(L, K, Q, x, O);
        else if (
          (j & 2 && K.class !== Q.class && i(L, "class", null, Q.class, O),
          j & 4 && i(L, "style", K.style, Q.style, O),
          j & 8)
        ) {
          const ce = g.dynamicProps;
          for (let xe = 0; xe < ce.length; xe++) {
            const we = ce[xe],
              Ie = K[we],
              De = Q[we];
            (De !== Ie || we === "value") && i(L, we, Ie, De, O, x);
          }
        }
        j & 1 && p.children !== g.children && c(L, g.children);
      } else !B && P == null && _e(L, K, Q, x, O);
      ((se = Q.onVnodeUpdated) || Z) &&
        He(() => {
          (se && dt(se, x, g, p), Z && Dt(g, p, x, "updated"));
        }, R);
    },
    oe = (p, g, x, R, O, T, B) => {
      for (let L = 0; L < g.length; L++) {
        const j = p[L],
          P = g[L],
          Z =
            j.el && (j.type === ne || !fn(j, P) || j.shapeFlag & 198)
              ? f(j.el)
              : x;
        v(j, P, Z, null, R, O, T, B, !0);
      }
    },
    _e = (p, g, x, R, O) => {
      if (g !== x) {
        if (g !== ye)
          for (const T in g) !bn(T) && !(T in x) && i(p, T, g[T], null, O, R);
        for (const T in x) {
          if (bn(T)) continue;
          const B = x[T],
            L = g[T];
          B !== L && T !== "value" && i(p, T, L, B, O, R);
        }
        "value" in x && i(p, "value", g.value, x.value, O);
      }
    },
    $e = (p, g, x, R, O, T, B, L, j) => {
      const P = (g.el = p ? p.el : a("")),
        Z = (g.anchor = p ? p.anchor : a(""));
      let { patchFlag: K, dynamicChildren: Q, slotScopeIds: se } = g;
      (se && (L = L ? L.concat(se) : se),
        p == null
          ? (s(P, x, R), s(Z, x, R), H(g.children || [], x, Z, O, T, B, L, j))
          : K > 0 &&
              K & 64 &&
              Q &&
              p.dynamicChildren &&
              p.dynamicChildren.length === Q.length
            ? (oe(p.dynamicChildren, Q, x, O, T, B, L),
              (g.key != null || (O && g === O.subTree)) && vo(p, g, !0))
            : J(p, g, x, Z, O, T, B, L, j));
    },
    be = (p, g, x, R, O, T, B, L, j) => {
      ((g.slotScopeIds = L),
        p == null
          ? g.shapeFlag & 512
            ? O.ctx.activate(g, x, R, B, j)
            : Ee(g, x, R, O, T, B, j)
          : Je(p, g, j));
    },
    Ee = (p, g, x, R, O, T, B) => {
      const L = (p.component = Ya(p, R, O));
      if ((ul(p) && (L.ctx.renderer = Y), Qa(L, !1, B), L.asyncDep)) {
        if ((O && O.registerDep(L, N, B), !p.el)) {
          const j = (L.subTree = Pe(jt));
          (S(null, j, g, x), (p.placeholder = j.el));
        }
      } else N(L, p, g, x, O, T, B);
    },
    Je = (p, g, x) => {
      const R = (g.component = p.component);
      if (Oa(p, g, x))
        if (R.asyncDep && !R.asyncResolved) {
          _(R, g, x);
          return;
        } else ((R.next = g), R.update());
      else ((g.el = p.el), (R.vnode = g));
    },
    N = (p, g, x, R, O, T, B) => {
      const L = () => {
        if (p.isMounted) {
          let { next: K, bu: Q, u: se, parent: ce, vnode: xe } = p;
          {
            const ut = $l(p);
            if (ut) {
              (K && ((K.el = xe.el), _(p, K, B)),
                ut.asyncDep.then(() => {
                  He(() => {
                    p.isUnmounted || P();
                  }, O);
                }));
              return;
            }
          }
          let we = K,
            Ie;
          (Vt(p, !1),
            K ? ((K.el = xe.el), _(p, K, B)) : (K = xe),
            Q && Un(Q),
            (Ie = K.props && K.props.onVnodeBeforeUpdate) && dt(Ie, ce, K, xe),
            Vt(p, !0));
          const De = Lo(p),
            at = p.subTree;
          ((p.subTree = De),
            v(at, De, f(at.el), w(at), p, O, T),
            (K.el = De.el),
            we === null && Pa(p, De.el),
            se && He(se, O),
            (Ie = K.props && K.props.onVnodeUpdated) &&
              He(() => dt(Ie, ce, K, xe), O));
        } else {
          let K;
          const { el: Q, props: se } = g,
            { bm: ce, m: xe, parent: we, root: Ie, type: De } = p,
            at = wn(g);
          (Vt(p, !1),
            ce && Un(ce),
            !at && (K = se && se.onVnodeBeforeMount) && dt(K, we, g),
            Vt(p, !0));
          {
            Ie.ce &&
              Ie.ce._hasShadowRoot() &&
              Ie.ce._injectChildStyle(De, p.parent ? p.parent.type : void 0);
            const ut = (p.subTree = Lo(p));
            (v(null, ut, x, R, p, O, T), (g.el = ut.el));
          }
          if ((xe && He(xe, O), !at && (K = se && se.onVnodeMounted))) {
            const ut = g;
            He(() => dt(K, we, ut), O);
          }
          ((g.shapeFlag & 256 ||
            (we && wn(we.vnode) && we.vnode.shapeFlag & 256)) &&
            p.a &&
            He(p.a, O),
            (p.isMounted = !0),
            (g = x = R = null));
        }
      };
      p.scope.on();
      const j = (p.effect = new ji(L));
      p.scope.off();
      const P = (p.update = j.run.bind(j)),
        Z = (p.job = j.runIfDirty.bind(j));
      ((Z.i = p), (Z.id = p.uid), (j.scheduler = () => fo(Z)), Vt(p, !0), P());
    },
    _ = (p, g, x) => {
      g.component = p;
      const R = p.vnode.props;
      ((p.vnode = g),
        (p.next = null),
        Ia(p, g.props, R, x),
        La(p, g.children, x),
        At(),
        Eo(p),
        St());
    },
    J = (p, g, x, R, O, T, B, L, j = !1) => {
      const P = p && p.children,
        Z = p ? p.shapeFlag : 0,
        K = g.children,
        { patchFlag: Q, shapeFlag: se } = g;
      if (Q > 0) {
        if (Q & 128) {
          Le(P, K, x, R, O, T, B, L, j);
          return;
        } else if (Q & 256) {
          Re(P, K, x, R, O, T, B, L, j);
          return;
        }
      }
      se & 8
        ? (Z & 16 && U(P, O, T), K !== P && c(x, K))
        : Z & 16
          ? se & 16
            ? Le(P, K, x, R, O, T, B, L, j)
            : U(P, O, T, !0)
          : (Z & 8 && c(x, ""), se & 16 && H(K, x, R, O, T, B, L, j));
    },
    Re = (p, g, x, R, O, T, B, L, j) => {
      ((p = p || Xt), (g = g || Xt));
      const P = p.length,
        Z = g.length,
        K = Math.min(P, Z);
      let Q;
      for (Q = 0; Q < K; Q++) {
        const se = (g[Q] = j ? wt(g[Q]) : ht(g[Q]));
        v(p[Q], se, x, null, O, T, B, L, j);
      }
      P > Z ? U(p, O, T, !0, !1, K) : H(g, x, R, O, T, B, L, j, K);
    },
    Le = (p, g, x, R, O, T, B, L, j) => {
      let P = 0;
      const Z = g.length;
      let K = p.length - 1,
        Q = Z - 1;
      for (; P <= K && P <= Q; ) {
        const se = p[P],
          ce = (g[P] = j ? wt(g[P]) : ht(g[P]));
        if (fn(se, ce)) v(se, ce, x, null, O, T, B, L, j);
        else break;
        P++;
      }
      for (; P <= K && P <= Q; ) {
        const se = p[K],
          ce = (g[Q] = j ? wt(g[Q]) : ht(g[Q]));
        if (fn(se, ce)) v(se, ce, x, null, O, T, B, L, j);
        else break;
        (K--, Q--);
      }
      if (P > K) {
        if (P <= Q) {
          const se = Q + 1,
            ce = se < Z ? g[se].el : R;
          for (; P <= Q; )
            (v(null, (g[P] = j ? wt(g[P]) : ht(g[P])), x, ce, O, T, B, L, j),
              P++);
        }
      } else if (P > Q) for (; P <= K; ) (le(p[P], O, T, !0), P++);
      else {
        const se = P,
          ce = P,
          xe = new Map();
        for (P = ce; P <= Q; P++) {
          const Ye = (g[P] = j ? wt(g[P]) : ht(g[P]));
          Ye.key != null && xe.set(Ye.key, P);
        }
        let we,
          Ie = 0;
        const De = Q - ce + 1;
        let at = !1,
          ut = 0;
        const cn = new Array(De);
        for (P = 0; P < De; P++) cn[P] = 0;
        for (P = se; P <= K; P++) {
          const Ye = p[P];
          if (Ie >= De) {
            le(Ye, O, T, !0);
            continue;
          }
          let ct;
          if (Ye.key != null) ct = xe.get(Ye.key);
          else
            for (we = ce; we <= Q; we++)
              if (cn[we - ce] === 0 && fn(Ye, g[we])) {
                ct = we;
                break;
              }
          ct === void 0
            ? le(Ye, O, T, !0)
            : ((cn[ct - ce] = P + 1),
              ct >= ut ? (ut = ct) : (at = !0),
              v(Ye, g[ct], x, null, O, T, B, L, j),
              Ie++);
        }
        const _o = at ? Fa(cn) : Xt;
        for (we = _o.length - 1, P = De - 1; P >= 0; P--) {
          const Ye = ce + P,
            ct = g[Ye],
            wo = g[Ye + 1],
            ko = Ye + 1 < Z ? wo.el || Al(wo) : R;
          cn[P] === 0
            ? v(null, ct, x, ko, O, T, B, L, j)
            : at && (we < 0 || P !== _o[we] ? I(ct, x, ko, 2) : we--);
        }
      }
    },
    I = (p, g, x, R, O = null) => {
      const { el: T, type: B, transition: L, children: j, shapeFlag: P } = p;
      if (P & 6) {
        I(p.component.subTree, g, x, R);
        return;
      }
      if (P & 128) {
        p.suspense.move(g, x, R);
        return;
      }
      if (P & 64) {
        B.move(p, g, x, Y);
        return;
      }
      if (B === ne) {
        s(T, g, x);
        for (let K = 0; K < j.length; K++) I(j[K], g, x, R);
        s(p.anchor, g, x);
        return;
      }
      if (B === Bn) {
        M(p, g, x);
        return;
      }
      if (R !== 2 && P & 1 && L)
        if (R === 0) (L.beforeEnter(T), s(T, g, x), He(() => L.enter(T), O));
        else {
          const { leave: K, delayLeave: Q, afterLeave: se } = L,
            ce = () => {
              p.ctx.isUnmounted ? o(T) : s(T, g, x);
            },
            xe = () => {
              (T._isLeaving && T[ta](!0),
                K(T, () => {
                  (ce(), se && se());
                }));
            };
          Q ? Q(T, ce, xe) : xe();
        }
      else s(T, g, x);
    },
    le = (p, g, x, R = !1, O = !1) => {
      const {
        type: T,
        props: B,
        ref: L,
        children: j,
        dynamicChildren: P,
        shapeFlag: Z,
        patchFlag: K,
        dirs: Q,
        cacheIndex: se,
        memo: ce,
      } = p;
      if (
        (K === -2 && (O = !1),
        L != null && (At(), _n(L, null, x, p, !0), St()),
        se != null && (g.renderCache[se] = void 0),
        Z & 256)
      ) {
        g.ctx.deactivate(p);
        return;
      }
      const xe = Z & 1 && Q,
        we = !wn(p);
      let Ie;
      if ((we && (Ie = B && B.onVnodeBeforeUnmount) && dt(Ie, g, p), Z & 6))
        ee(p.component, x, R);
      else {
        if (Z & 128) {
          p.suspense.unmount(x, R);
          return;
        }
        (xe && Dt(p, null, g, "beforeUnmount"),
          Z & 64
            ? p.type.remove(p, g, x, Y, R)
            : P && !P.hasOnce && (T !== ne || (K > 0 && K & 64))
              ? U(P, g, x, !1, !0)
              : ((T === ne && K & 384) || (!O && Z & 16)) && U(j, g, x),
          R && Me(p));
      }
      const De = ce != null && se == null;
      ((we && (Ie = B && B.onVnodeUnmounted)) || xe || De) &&
        He(() => {
          (Ie && dt(Ie, g, p),
            xe && Dt(p, null, g, "unmounted"),
            De && (p.el = null));
        }, x);
    },
    Me = (p) => {
      const { type: g, el: x, anchor: R, transition: O } = p;
      if (g === ne) {
        We(x, R);
        return;
      }
      if (g === Bn) {
        $(p);
        return;
      }
      const T = () => {
        (o(x), O && !O.persisted && O.afterLeave && O.afterLeave());
      };
      if (p.shapeFlag & 1 && O && !O.persisted) {
        const { leave: B, delayLeave: L } = O,
          j = () => B(x, T);
        L ? L(p.el, T, j) : j();
      } else T();
    },
    We = (p, g) => {
      let x;
      for (; p !== g; ) ((x = h(p)), o(p), (p = x));
      o(g);
    },
    ee = (p, g, x) => {
      const { bum: R, scope: O, job: T, subTree: B, um: L, m: j, a: P } = p;
      (Uo(j),
        Uo(P),
        R && Un(R),
        O.stop(),
        T && ((T.flags |= 8), le(B, p, g, x)),
        L && He(L, g),
        He(() => {
          p.isUnmounted = !0;
        }, g));
    },
    U = (p, g, x, R = !1, O = !1, T = 0) => {
      for (let B = T; B < p.length; B++) le(p[B], g, x, R, O);
    },
    w = (p) => {
      if (p.shapeFlag & 6) return w(p.component.subTree);
      if (p.shapeFlag & 128) return p.suspense.next();
      const g = h(p.anchor || p.el),
        x = g && g[ll];
      return x ? h(x) : g;
    };
  let F = !1;
  const D = (p, g, x) => {
      let R;
      (p == null
        ? g._vnode && (le(g._vnode, null, null, !0), (R = g._vnode.component))
        : v(g._vnode || null, p, g, null, null, null, x),
        (g._vnode = p),
        F || ((F = !0), Eo(R), tl(), (F = !1)));
    },
    Y = {
      p: v,
      um: le,
      m: I,
      r: Me,
      mt: Ee,
      mc: H,
      pc: J,
      pbc: oe,
      n: w,
      o: e,
    };
  return { render: D, hydrate: void 0, createApp: $a(D) };
}
function Ss({ type: e, props: t }, n) {
  return (n === "svg" && e === "foreignObject") ||
    (n === "mathml" &&
      e === "annotation-xml" &&
      t &&
      t.encoding &&
      t.encoding.includes("html"))
    ? void 0
    : n;
}
function Vt({ effect: e, job: t }, n) {
  n ? ((e.flags |= 32), (t.flags |= 4)) : ((e.flags &= -33), (t.flags &= -5));
}
function Ua(e, t) {
  return (!e || (e && !e.pendingBranch)) && t && !t.persisted;
}
function vo(e, t, n = !1) {
  const s = e.children,
    o = t.children;
  if (te(s) && te(o))
    for (let i = 0; i < s.length; i++) {
      const r = s[i];
      let a = o[i];
      (a.shapeFlag & 1 &&
        !a.dynamicChildren &&
        ((a.patchFlag <= 0 || a.patchFlag === 32) &&
          ((a = o[i] = wt(o[i])), (a.el = r.el)),
        !n && a.patchFlag !== -2 && vo(r, a)),
        a.type === gs &&
          (a.patchFlag === -1 && (a = o[i] = wt(a)), (a.el = r.el)),
        a.type === jt && !a.el && (a.el = r.el));
    }
}
function Fa(e) {
  const t = e.slice(),
    n = [0];
  let s, o, i, r, a;
  const u = e.length;
  for (s = 0; s < u; s++) {
    const d = e[s];
    if (d !== 0) {
      if (((o = n[n.length - 1]), e[o] < d)) {
        ((t[s] = o), n.push(s));
        continue;
      }
      for (i = 0, r = n.length - 1; i < r; )
        ((a = (i + r) >> 1), e[n[a]] < d ? (i = a + 1) : (r = a));
      d < e[n[i]] && (i > 0 && (t[s] = n[i - 1]), (n[i] = s));
    }
  }
  for (i = n.length, r = n[i - 1]; i-- > 0; ) ((n[i] = r), (r = t[r]));
  return n;
}
function $l(e) {
  const t = e.subTree.component;
  if (t) return t.asyncDep && !t.asyncResolved ? t : $l(t);
}
function Uo(e) {
  if (e) for (let t = 0; t < e.length; t++) e[t].flags |= 8;
}
function Al(e) {
  if (e.placeholder) return e.placeholder;
  const t = e.component;
  return t ? Al(t.subTree) : null;
}
const Sl = (e) => e.__isSuspense;
function Ba(e, t) {
  t && t.pendingBranch
    ? te(e)
      ? t.effects.push(...e)
      : t.effects.push(e)
    : Hr(e);
}
const ne = Symbol.for("v-fgt"),
  gs = Symbol.for("v-txt"),
  jt = Symbol.for("v-cmt"),
  Bn = Symbol.for("v-stc"),
  Cn = [];
let Xe = null;
function y(e = !1) {
  Cn.push((Xe = e ? null : []));
}
function Ha() {
  (Cn.pop(), (Xe = Cn[Cn.length - 1] || null));
}
let Tn = 1;
function Qn(e, t = !1) {
  ((Tn += e), e < 0 && Xe && t && (Xe.hasOnce = !0));
}
function El(e) {
  return (
    (e.dynamicChildren = Tn > 0 ? Xe || Xt : null),
    Ha(),
    Tn > 0 && Xe && Xe.push(e),
    e
  );
}
function C(e, t, n, s, o, i) {
  return El(l(e, t, n, s, o, i, !0));
}
function nt(e, t, n, s, o) {
  return El(Pe(e, t, n, s, o, !0));
}
function Xn(e) {
  return e ? e.__v_isVNode === !0 : !1;
}
function fn(e, t) {
  return e.type === t.type && e.key === t.key;
}
const Rl = ({ key: e }) => e ?? null,
  Hn = ({ ref: e, ref_key: t, ref_for: n }) => (
    typeof e == "number" && (e = "" + e),
    e != null
      ? Ce(e) || Se(e) || ie(e)
        ? { i: Qe, r: e, k: t, f: !!n }
        : e
      : null
  );
function l(
  e,
  t = null,
  n = null,
  s = 0,
  o = null,
  i = e === ne ? 0 : 1,
  r = !1,
  a = !1,
) {
  const u = {
    __v_isVNode: !0,
    __v_skip: !0,
    type: e,
    props: t,
    key: t && Rl(t),
    ref: t && Hn(t),
    scopeId: sl,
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
    shapeFlag: i,
    patchFlag: s,
    dynamicProps: o,
    dynamicChildren: null,
    appContext: null,
    ctx: Qe,
  };
  return (
    a
      ? (mo(u, n), i & 128 && e.normalize(u))
      : n && (u.shapeFlag |= Ce(n) ? 8 : 16),
    Tn > 0 &&
      !r &&
      Xe &&
      (u.patchFlag > 0 || i & 6) &&
      u.patchFlag !== 32 &&
      Xe.push(u),
    u
  );
}
const Pe = Ka;
function Ka(e, t = null, n = null, s = 0, o = null, i = !1) {
  if (((!e || e === va) && (e = jt), Xn(e))) {
    const a = on(e, t, !0);
    return (
      n && mo(a, n),
      Tn > 0 &&
        !i &&
        Xe &&
        (a.shapeFlag & 6 ? (Xe[Xe.indexOf(e)] = a) : Xe.push(a)),
      (a.patchFlag = -2),
      a
    );
  }
  if ((nu(e) && (e = e.__vccOpts), t)) {
    t = qa(t);
    let { class: a, style: u } = t;
    (a && !Ce(a) && (t.class = fe(a)),
      me(u) && (ds(u) && !te(u) && (u = Ve({}, u)), (t.style = ae(u))));
  }
  const r = Ce(e) ? 1 : Sl(e) ? 128 : Yr(e) ? 64 : me(e) ? 4 : ie(e) ? 2 : 0;
  return l(e, t, n, s, o, r, i, !0);
}
function qa(e) {
  return e ? (ds(e) || xl(e) ? Ve({}, e) : e) : null;
}
function on(e, t, n = !1, s = !1) {
  const { props: o, ref: i, patchFlag: r, children: a, transition: u } = e,
    d = t ? Ga(o || {}, t) : o,
    c = {
      __v_isVNode: !0,
      __v_skip: !0,
      type: e.type,
      props: d,
      key: d && Rl(d),
      ref:
        t && t.ref
          ? n && i
            ? te(i)
              ? i.concat(Hn(t))
              : [i, Hn(t)]
            : Hn(t)
          : i,
      scopeId: e.scopeId,
      slotScopeIds: e.slotScopeIds,
      children: a,
      target: e.target,
      targetStart: e.targetStart,
      targetAnchor: e.targetAnchor,
      staticCount: e.staticCount,
      shapeFlag: e.shapeFlag,
      patchFlag: t && e.type !== ne ? (r === -1 ? 16 : r | 16) : r,
      dynamicProps: e.dynamicProps,
      dynamicChildren: e.dynamicChildren,
      appContext: e.appContext,
      dirs: e.dirs,
      transition: u,
      component: e.component,
      suspense: e.suspense,
      ssContent: e.ssContent && on(e.ssContent),
      ssFallback: e.ssFallback && on(e.ssFallback),
      placeholder: e.placeholder,
      el: e.el,
      anchor: e.anchor,
      ctx: e.ctx,
      ce: e.ce,
    };
  return (u && s && po(c, u.clone(c)), c);
}
function Oe(e = " ", t = 0) {
  return Pe(gs, null, e, t);
}
function qs(e, t) {
  const n = Pe(Bn, null, e);
  return ((n.staticCount = t), n);
}
function X(e = "", t = !1) {
  return t ? (y(), nt(jt, null, e)) : Pe(jt, null, e);
}
function ht(e) {
  return e == null || typeof e == "boolean"
    ? Pe(jt)
    : te(e)
      ? Pe(ne, null, e.slice())
      : Xn(e)
        ? wt(e)
        : Pe(gs, null, String(e));
}
function wt(e) {
  return (e.el === null && e.patchFlag !== -1) || e.memo ? e : on(e);
}
function mo(e, t) {
  let n = 0;
  const { shapeFlag: s } = e;
  if (t == null) t = null;
  else if (te(t)) n = 16;
  else if (typeof t == "object")
    if (s & 65) {
      const o = t.default;
      o && (o._c && (o._d = !1), mo(e, o()), o._c && (o._d = !0));
      return;
    } else {
      n = 32;
      const o = t._;
      !o && !xl(t)
        ? (t._ctx = Qe)
        : o === 3 &&
          Qe &&
          (Qe.slots._ === 1 ? (t._ = 1) : ((t._ = 2), (e.patchFlag |= 1024)));
    }
  else
    ie(t)
      ? ((t = { default: t, _ctx: Qe }), (n = 32))
      : ((t = String(t)), s & 64 ? ((n = 16), (t = [Oe(t)])) : (n = 8));
  ((e.children = t), (e.shapeFlag |= n));
}
function Ga(...e) {
  const t = {};
  for (let n = 0; n < e.length; n++) {
    const s = e[n];
    for (const o in s)
      if (o === "class")
        t.class !== s.class && (t.class = fe([t.class, s.class]));
      else if (o === "style") t.style = ae([t.style, s.style]);
      else if (ns(o)) {
        const i = t[o],
          r = s[o];
        r && i !== r && !(te(i) && i.includes(r))
          ? (t[o] = i ? [].concat(i, r) : r)
          : r == null && i == null && !ss(o) && (t[o] = r);
      } else o !== "" && (t[o] = s[o]);
  }
  return t;
}
function dt(e, t, n, s = null) {
  mt(e, t, 7, [n, s]);
}
const Wa = hl();
let Ja = 0;
function Ya(e, t, n) {
  const s = e.type,
    o = (t ? t.appContext : e.appContext) || Wa,
    i = {
      uid: Ja++,
      vnode: e,
      type: s,
      parent: t,
      appContext: o,
      root: null,
      next: null,
      subTree: null,
      effect: null,
      update: null,
      job: null,
      scope: new Mi(!0),
      render: null,
      proxy: null,
      exposed: null,
      exposeProxy: null,
      withProxy: null,
      provides: t ? t.provides : Object.create(o.provides),
      ids: t ? t.ids : ["", 0, 0],
      accessCache: null,
      renderCache: [],
      components: null,
      directives: null,
      propsOptions: _l(s, o),
      emitsOptions: gl(s, o),
      emit: null,
      emitted: null,
      propsDefaults: ye,
      inheritAttrs: s.inheritAttrs,
      ctx: ye,
      data: ye,
      props: ye,
      attrs: ye,
      slots: ye,
      refs: ye,
      setupState: ye,
      setupContext: null,
      suspense: n,
      suspenseId: n ? n.pendingId : 0,
      asyncDep: null,
      asyncResolved: !1,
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
      sp: null,
    };
  return (
    (i.ctx = { _: i }),
    (i.root = t ? t.root : i),
    (i.emit = Sa.bind(null, i)),
    e.ce && e.ce(i),
    i
  );
}
let Fe = null;
const Tl = () => Fe || Qe;
let Zn, Gs;
{
  const e = us(),
    t = (n, s) => {
      let o;
      return (
        (o = e[n]) || (o = e[n] = []),
        o.push(s),
        (i) => {
          o.length > 1 ? o.forEach((r) => r(i)) : o[0](i);
        }
      );
    };
  ((Zn = t("__VUE_INSTANCE_SETTERS__", (n) => (Fe = n))),
    (Gs = t("__VUE_SSR_SETTERS__", (n) => (On = n))));
}
const jn = (e) => {
    const t = Fe;
    return (
      Zn(e),
      e.scope.on(),
      () => {
        (e.scope.off(), Zn(t));
      }
    );
  },
  Fo = () => {
    (Fe && Fe.scope.off(), Zn(null));
  };
function Ol(e) {
  return e.vnode.shapeFlag & 4;
}
let On = !1;
function Qa(e, t = !1, n = !1) {
  t && Gs(t);
  const { props: s, children: o } = e.vnode,
    i = Ol(e);
  (Ma(e, s, i, t), za(e, o, n || t));
  const r = i ? Xa(e, t) : void 0;
  return (t && Gs(!1), r);
}
function Xa(e, t) {
  const n = e.type;
  ((e.accessCache = Object.create(null)), (e.proxy = new Proxy(e.ctx, ba)));
  const { setup: s } = n;
  if (s) {
    At();
    const o = (e.setupContext = s.length > 1 ? eu(e) : null),
      i = jn(e),
      r = Nn(s, e, 0, [e.props, o]),
      a = Ai(r);
    if ((St(), i(), (a || e.sp) && !wn(e) && al(e), a)) {
      if ((r.then(Fo, Fo), t))
        return r
          .then((u) => {
            Bo(e, u);
          })
          .catch((u) => {
            fs(u, e, 0);
          });
      e.asyncDep = r;
    } else Bo(e, r);
  } else Pl(e);
}
function Bo(e, t, n) {
  (ie(t)
    ? e.type.__ssrInlineRender
      ? (e.ssrRender = t)
      : (e.render = t)
    : me(t) && (e.setupState = Xi(t)),
    Pl(e));
}
function Pl(e, t, n) {
  const s = e.type;
  e.render || (e.render = s.render || vt);
  {
    const o = jn(e);
    At();
    try {
      xa(e);
    } finally {
      (St(), o());
    }
  }
}
const Za = {
  get(e, t) {
    return (Ue(e, "get", ""), e[t]);
  },
};
function eu(e) {
  const t = (n) => {
    e.exposed = n || {};
  };
  return {
    attrs: new Proxy(e.attrs, Za),
    slots: e.slots,
    emit: e.emit,
    expose: t,
  };
}
function vs(e) {
  return e.exposed
    ? e.exposeProxy ||
        (e.exposeProxy = new Proxy(Xi(co(e.exposed)), {
          get(t, n) {
            if (n in t) return t[n];
            if (n in kn) return kn[n](e);
          },
          has(t, n) {
            return n in t || n in kn;
          },
        }))
    : e.proxy;
}
function tu(e, t = !0) {
  return ie(e) ? e.displayName || e.name : e.name || (t && e.__name);
}
function nu(e) {
  return ie(e) && "__vccOpts" in e;
}
const he = (e, t) => Dr(e, t, On);
function Ml(e, t, n) {
  try {
    Qn(-1);
    const s = arguments.length;
    return s === 2
      ? me(t) && !te(t)
        ? Xn(t)
          ? Pe(e, null, [t])
          : Pe(e, t)
        : Pe(e, null, t)
      : (s > 3
          ? (n = Array.prototype.slice.call(arguments, 2))
          : s === 3 && Xn(n) && (n = [n]),
        Pe(e, t, n));
  } finally {
    Qn(1);
  }
}
const su = "3.5.34";
/**
 * @vue/runtime-dom v3.5.34
 * (c) 2018-present Yuxi (Evan) You and Vue contributors
 * @license MIT
 **/ let Ws;
const Ho = typeof window < "u" && window.trustedTypes;
if (Ho)
  try {
    Ws = Ho.createPolicy("vue", { createHTML: (e) => e });
  } catch {}
const Il = Ws ? (e) => Ws.createHTML(e) : (e) => e,
  ou = "http://www.w3.org/2000/svg",
  iu = "http://www.w3.org/1998/Math/MathML",
  _t = typeof document < "u" ? document : null,
  Ko = _t && _t.createElement("template"),
  lu = {
    insert: (e, t, n) => {
      t.insertBefore(e, n || null);
    },
    remove: (e) => {
      const t = e.parentNode;
      t && t.removeChild(e);
    },
    createElement: (e, t, n, s) => {
      const o =
        t === "svg"
          ? _t.createElementNS(ou, e)
          : t === "mathml"
            ? _t.createElementNS(iu, e)
            : n
              ? _t.createElement(e, { is: n })
              : _t.createElement(e);
      return (
        e === "select" &&
          s &&
          s.multiple != null &&
          o.setAttribute("multiple", s.multiple),
        o
      );
    },
    createText: (e) => _t.createTextNode(e),
    createComment: (e) => _t.createComment(e),
    setText: (e, t) => {
      e.nodeValue = t;
    },
    setElementText: (e, t) => {
      e.textContent = t;
    },
    parentNode: (e) => e.parentNode,
    nextSibling: (e) => e.nextSibling,
    querySelector: (e) => _t.querySelector(e),
    setScopeId(e, t) {
      e.setAttribute(t, "");
    },
    insertStaticContent(e, t, n, s, o, i) {
      const r = n ? n.previousSibling : t.lastChild;
      if (o && (o === i || o.nextSibling))
        for (
          ;
          t.insertBefore(o.cloneNode(!0), n),
            !(o === i || !(o = o.nextSibling));
        );
      else {
        Ko.innerHTML = Il(
          s === "svg"
            ? `<svg>${e}</svg>`
            : s === "mathml"
              ? `<math>${e}</math>`
              : e,
        );
        const a = Ko.content;
        if (s === "svg" || s === "mathml") {
          const u = a.firstChild;
          for (; u.firstChild; ) a.appendChild(u.firstChild);
          a.removeChild(u);
        }
        t.insertBefore(a, n);
      }
      return [
        r ? r.nextSibling : t.firstChild,
        n ? n.previousSibling : t.lastChild,
      ];
    },
  },
  ru = Symbol("_vtc");
function au(e, t, n) {
  const s = e[ru];
  (s && (t = (t ? [t, ...s] : [...s]).join(" ")),
    t == null
      ? e.removeAttribute("class")
      : n
        ? e.setAttribute("class", t)
        : (e.className = t));
}
const qo = Symbol("_vod"),
  uu = Symbol("_vsh"),
  cu = Symbol(""),
  du = /(?:^|;)\s*display\s*:/;
function fu(e, t, n) {
  const s = e.style,
    o = Ce(n);
  let i = !1;
  if (n && !o) {
    if (t)
      if (Ce(t))
        for (const r of t.split(";")) {
          const a = r.slice(0, r.indexOf(":")).trim();
          n[a] == null && mn(s, a, "");
        }
      else for (const r in t) n[r] == null && mn(s, r, "");
    for (const r in n) {
      r === "display" && (i = !0);
      const a = n[r];
      a != null
        ? hu(e, r, !Ce(t) && t ? t[r] : void 0, a) || mn(s, r, a)
        : mn(s, r, "");
    }
  } else if (o) {
    if (t !== n) {
      const r = s[cu];
      (r && (n += ";" + r), (s.cssText = n), (i = du.test(n)));
    }
  } else t && e.removeAttribute("style");
  qo in e && ((e[qo] = i ? s.display : ""), e[uu] && (s.display = "none"));
}
const Go = /\s*!important$/;
function mn(e, t, n) {
  if (te(n)) n.forEach((s) => mn(e, t, s));
  else if ((n == null && (n = ""), t.startsWith("--"))) e.setProperty(t, n);
  else {
    const s = pu(e, t);
    Go.test(n)
      ? e.setProperty(zt(s), n.replace(Go, ""), "important")
      : (e[s] = n);
  }
}
const Wo = ["Webkit", "Moz", "ms"],
  Es = {};
function pu(e, t) {
  const n = Es[t];
  if (n) return n;
  let s = Ge(t);
  if (s !== "filter" && s in e) return (Es[t] = s);
  s = rs(s);
  for (let o = 0; o < Wo.length; o++) {
    const i = Wo[o] + s;
    if (i in e) return (Es[t] = i);
  }
  return t;
}
function hu(e, t, n, s) {
  return (
    e.tagName === "TEXTAREA" &&
    (t === "width" || t === "height") &&
    Ce(s) &&
    n === s
  );
}
const Jo = "http://www.w3.org/1999/xlink";
function Yo(e, t, n, s, o, i = ur(t)) {
  s && t.startsWith("xlink:")
    ? n == null
      ? e.removeAttributeNS(Jo, t.slice(6, t.length))
      : e.setAttributeNS(Jo, t, n)
    : n == null || (i && !Ti(n))
      ? e.removeAttribute(t)
      : e.setAttribute(t, i ? "" : tt(n) ? String(n) : n);
}
function Qo(e, t, n, s, o) {
  if (t === "innerHTML" || t === "textContent") {
    n != null && (e[t] = t === "innerHTML" ? Il(n) : n);
    return;
  }
  const i = e.tagName;
  if (t === "value" && i !== "PROGRESS" && !i.includes("-")) {
    const a = i === "OPTION" ? e.getAttribute("value") || "" : e.value,
      u = n == null ? (e.type === "checkbox" ? "on" : "") : String(n);
    ((a !== u || !("_value" in e)) && (e.value = u),
      n == null && e.removeAttribute(t),
      (e._value = n));
    return;
  }
  let r = !1;
  if (n === "" || n == null) {
    const a = typeof e[t];
    a === "boolean"
      ? (n = Ti(n))
      : n == null && a === "string"
        ? ((n = ""), (r = !0))
        : a === "number" && ((n = 0), (r = !0));
  }
  try {
    e[t] = n;
  } catch {}
  r && e.removeAttribute(o || t);
}
function Bt(e, t, n, s) {
  e.addEventListener(t, n, s);
}
function gu(e, t, n, s) {
  e.removeEventListener(t, n, s);
}
const Xo = Symbol("_vei");
function vu(e, t, n, s, o = null) {
  const i = e[Xo] || (e[Xo] = {}),
    r = i[t];
  if (s && r) r.value = s;
  else {
    const [a, u] = mu(t);
    if (s) {
      const d = (i[t] = yu(s, o));
      Bt(e, a, d, u);
    } else r && (gu(e, a, r, u), (i[t] = void 0));
  }
}
const Zo = /(?:Once|Passive|Capture)$/;
function mu(e) {
  let t;
  if (Zo.test(e)) {
    t = {};
    let s;
    for (; (s = e.match(Zo)); )
      ((e = e.slice(0, e.length - s[0].length)), (t[s[0].toLowerCase()] = !0));
  }
  return [e[2] === ":" ? e.slice(3) : zt(e.slice(2)), t];
}
let Rs = 0;
const bu = Promise.resolve(),
  xu = () => Rs || (bu.then(() => (Rs = 0)), (Rs = Date.now()));
function yu(e, t) {
  const n = (s) => {
    if (!s._vts) s._vts = Date.now();
    else if (s._vts <= n.attached) return;
    mt(_u(s, n.value), t, 5, [s]);
  };
  return ((n.value = e), (n.attached = xu()), n);
}
function _u(e, t) {
  if (te(t)) {
    const n = e.stopImmediatePropagation;
    return (
      (e.stopImmediatePropagation = () => {
        (n.call(e), (e._stopped = !0));
      }),
      t.map((s) => (o) => !o._stopped && s && s(o))
    );
  } else return t;
}
const ei = (e) =>
    e.charCodeAt(0) === 111 &&
    e.charCodeAt(1) === 110 &&
    e.charCodeAt(2) > 96 &&
    e.charCodeAt(2) < 123,
  wu = (e, t, n, s, o, i) => {
    const r = o === "svg";
    t === "class"
      ? au(e, s, r)
      : t === "style"
        ? fu(e, n, s)
        : ns(t)
          ? ss(t) || vu(e, t, n, s, i)
          : (
                t[0] === "."
                  ? ((t = t.slice(1)), !0)
                  : t[0] === "^"
                    ? ((t = t.slice(1)), !1)
                    : ku(e, t, s, r)
              )
            ? (Qo(e, t, s),
              !e.tagName.includes("-") &&
                (t === "value" || t === "checked" || t === "selected") &&
                Yo(e, t, s, r, i, t !== "value"))
            : e._isVueCE &&
                (Cu(e, t) ||
                  (e._def.__asyncLoader && (/[A-Z]/.test(t) || !Ce(s))))
              ? Qo(e, Ge(t), s, i, t)
              : (t === "true-value"
                  ? (e._trueValue = s)
                  : t === "false-value" && (e._falseValue = s),
                Yo(e, t, s, r));
  };
function ku(e, t, n, s) {
  if (s)
    return !!(
      t === "innerHTML" ||
      t === "textContent" ||
      (t in e && ei(t) && ie(n))
    );
  if (
    t === "spellcheck" ||
    t === "draggable" ||
    t === "translate" ||
    t === "autocorrect" ||
    (t === "sandbox" && e.tagName === "IFRAME") ||
    t === "form" ||
    (t === "list" && e.tagName === "INPUT") ||
    (t === "type" && e.tagName === "TEXTAREA")
  )
    return !1;
  if (t === "width" || t === "height") {
    const o = e.tagName;
    if (o === "IMG" || o === "VIDEO" || o === "CANVAS" || o === "SOURCE")
      return !1;
  }
  return ei(t) && Ce(n) ? !1 : t in e;
}
function Cu(e, t) {
  const n = e._def.props;
  if (!n) return !1;
  const s = Ge(t);
  return Array.isArray(n)
    ? n.some((o) => Ge(o) === s)
    : Object.keys(n).some((o) => Ge(o) === s);
}
const es = (e) => {
  const t = e.props["onUpdate:modelValue"] || !1;
  return te(t) ? (n) => Un(t, n) : t;
};
function $u(e) {
  e.target.composing = !0;
}
function ti(e) {
  const t = e.target;
  t.composing && ((t.composing = !1), t.dispatchEvent(new Event("input")));
}
const nn = Symbol("_assign");
function ni(e, t, n) {
  return (t && (e = e.trim()), n && (e = as(e)), e);
}
const ze = {
    created(e, { modifiers: { lazy: t, trim: n, number: s } }, o) {
      e[nn] = es(o);
      const i = s || (o.props && o.props.type === "number");
      (Bt(e, t ? "change" : "input", (r) => {
        r.target.composing || e[nn](ni(e.value, n, i));
      }),
        (n || i) &&
          Bt(e, "change", () => {
            e.value = ni(e.value, n, i);
          }),
        t ||
          (Bt(e, "compositionstart", $u),
          Bt(e, "compositionend", ti),
          Bt(e, "change", ti)));
    },
    mounted(e, { value: t }) {
      e.value = t ?? "";
    },
    beforeUpdate(
      e,
      { value: t, oldValue: n, modifiers: { lazy: s, trim: o, number: i } },
      r,
    ) {
      if (((e[nn] = es(r)), e.composing)) return;
      const a =
          (i || e.type === "number") && !/^0\d/.test(e.value)
            ? as(e.value)
            : e.value,
        u = t ?? "";
      if (a === u) return;
      const d = e.getRootNode();
      ((d instanceof Document || d instanceof ShadowRoot) &&
        d.activeElement === e &&
        e.type !== "range" &&
        ((s && t === n) || (o && e.value.trim() === u))) ||
        (e.value = u);
    },
  },
  Js = {
    deep: !0,
    created(e, { value: t, modifiers: { number: n } }, s) {
      const o = os(t);
      (Bt(e, "change", () => {
        const i = Array.prototype.filter
          .call(e.options, (r) => r.selected)
          .map((r) => (n ? as(ts(r)) : ts(r)));
        (e[nn](e.multiple ? (o ? new Set(i) : i) : i[0]),
          (e._assigning = !0),
          st(() => {
            e._assigning = !1;
          }));
      }),
        (e[nn] = es(s)));
    },
    mounted(e, { value: t }) {
      si(e, t);
    },
    beforeUpdate(e, t, n) {
      e[nn] = es(n);
    },
    updated(e, { value: t }) {
      e._assigning || si(e, t);
    },
  };
function si(e, t) {
  const n = e.multiple,
    s = te(t);
  if (!(n && !s && !os(t))) {
    for (let o = 0, i = e.options.length; o < i; o++) {
      const r = e.options[o],
        a = ts(r);
      if (n)
        if (s) {
          const u = typeof a;
          u === "string" || u === "number"
            ? (r.selected = t.some((d) => String(d) === String(a)))
            : (r.selected = dr(t, a) > -1);
        } else r.selected = t.has(a);
      else if (In(ts(r), t)) {
        e.selectedIndex !== o && (e.selectedIndex = o);
        return;
      }
    }
    !n && e.selectedIndex !== -1 && (e.selectedIndex = -1);
  }
}
function ts(e) {
  return "_value" in e ? e._value : e.value;
}
const Au = ["ctrl", "shift", "alt", "meta"],
  Su = {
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
    exact: (e, t) => Au.some((n) => e[`${n}Key`] && !t.includes(n)),
  },
  ln = (e, t) => {
    if (!e) return e;
    const n = e._withMods || (e._withMods = {}),
      s = t.join(".");
    return (
      n[s] ||
      (n[s] = (o, ...i) => {
        for (let r = 0; r < t.length; r++) {
          const a = Su[t[r]];
          if (a && a(o, t)) return;
        }
        return e(o, ...i);
      })
    );
  },
  Eu = {
    esc: "escape",
    space: " ",
    up: "arrow-up",
    left: "arrow-left",
    right: "arrow-right",
    down: "arrow-down",
    delete: "backspace",
  },
  ms = (e, t) => {
    const n = e._withKeys || (e._withKeys = {}),
      s = t.join(".");
    return (
      n[s] ||
      (n[s] = (o) => {
        if (!("key" in o)) return;
        const i = zt(o.key);
        if (t.some((r) => r === i || Eu[r] === i)) return e(o);
      })
    );
  },
  Ru = Ve({ patchProp: wu }, lu);
let oi;
function Tu() {
  return oi || (oi = Da(Ru));
}
const Ou = (...e) => {
  const t = Tu().createApp(...e),
    { mount: n } = t;
  return (
    (t.mount = (s) => {
      const o = Mu(s);
      if (!o) return;
      const i = t._component;
      (!ie(i) && !i.render && !i.template && (i.template = o.innerHTML),
        o.nodeType === 1 && (o.textContent = ""));
      const r = n(o, !1, Pu(o));
      return (
        o instanceof Element &&
          (o.removeAttribute("v-cloak"), o.setAttribute("data-v-app", "")),
        r
      );
    }),
    t
  );
};
function Pu(e) {
  if (e instanceof SVGElement) return "svg";
  if (typeof MathMLElement == "function" && e instanceof MathMLElement)
    return "mathml";
}
function Mu(e) {
  return Ce(e) ? document.querySelector(e) : e;
}
/*!
 * pinia v2.3.1
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */ let Nl;
const bs = (e) => (Nl = e),
  jl = Symbol();
function Ys(e) {
  return (
    e &&
    typeof e == "object" &&
    Object.prototype.toString.call(e) === "[object Object]" &&
    typeof e.toJSON != "function"
  );
}
var $n;
(function (e) {
  ((e.direct = "direct"),
    (e.patchObject = "patch object"),
    (e.patchFunction = "patch function"));
})($n || ($n = {}));
function Iu() {
  const e = Ii(!0),
    t = e.run(() => W({}));
  let n = [],
    s = [];
  const o = co({
    install(i) {
      (bs(o),
        (o._a = i),
        i.provide(jl, o),
        (i.config.globalProperties.$pinia = o),
        s.forEach((r) => n.push(r)),
        (s = []));
    },
    use(i) {
      return (this._a ? n.push(i) : s.push(i), this);
    },
    _p: n,
    _a: null,
    _e: e,
    _s: new Map(),
    state: t,
  });
  return o;
}
const zl = () => {};
function ii(e, t, n, s = zl) {
  e.push(t);
  const o = () => {
    const i = e.indexOf(t);
    i > -1 && (e.splice(i, 1), s());
  };
  return (!n && Ni() && fr(o), o);
}
function Jt(e, ...t) {
  e.slice().forEach((n) => {
    n(...t);
  });
}
const Nu = (e) => e(),
  li = Symbol(),
  Ts = Symbol();
function Qs(e, t) {
  e instanceof Map && t instanceof Map
    ? t.forEach((n, s) => e.set(s, n))
    : e instanceof Set && t instanceof Set && t.forEach(e.add, e);
  for (const n in t) {
    if (!t.hasOwnProperty(n)) continue;
    const s = t[n],
      o = e[n];
    Ys(o) && Ys(s) && e.hasOwnProperty(n) && !Se(s) && !$t(s)
      ? (e[n] = Qs(o, s))
      : (e[n] = s);
  }
  return e;
}
const ju = Symbol();
function zu(e) {
  return !Ys(e) || !e.hasOwnProperty(ju);
}
const { assign: Mt } = Object;
function Lu(e) {
  return !!(Se(e) && e.effect);
}
function Du(e, t, n, s) {
  const { state: o, actions: i, getters: r } = t,
    a = n.state.value[e];
  let u;
  function d() {
    a || (n.state.value[e] = o ? o() : {});
    const c = Nr(n.state.value[e]);
    return Mt(
      c,
      i,
      Object.keys(r || {}).reduce(
        (f, h) => (
          (f[h] = co(
            he(() => {
              bs(n);
              const m = n._s.get(e);
              return r[h].call(m, m);
            }),
          )),
          f
        ),
        {},
      ),
    );
  }
  return ((u = Ll(e, d, t, n, s, !0)), u);
}
function Ll(e, t, n = {}, s, o, i) {
  let r;
  const a = Mt({ actions: {} }, n),
    u = { deep: !0 };
  let d,
    c,
    f = [],
    h = [],
    m;
  const k = s.state.value[e];
  !i && !k && (s.state.value[e] = {});
  let v;
  function E(H) {
    let V;
    ((d = c = !1),
      typeof H == "function"
        ? (H(s.state.value[e]),
          (V = { type: $n.patchFunction, storeId: e, events: m }))
        : (Qs(s.state.value[e], H),
          (V = { type: $n.patchObject, payload: H, storeId: e, events: m })));
    const oe = (v = Symbol());
    (st().then(() => {
      v === oe && (d = !0);
    }),
      (c = !0),
      Jt(f, V, s.state.value[e]));
  }
  const S = i
    ? function () {
        const { state: V } = n,
          oe = V ? V() : {};
        this.$patch((_e) => {
          Mt(_e, oe);
        });
      }
    : zl;
  function A() {
    (r.stop(), (f = []), (h = []), s._s.delete(e));
  }
  const M = (H, V = "") => {
      if (li in H) return ((H[Ts] = V), H);
      const oe = function () {
        bs(s);
        const _e = Array.from(arguments),
          $e = [],
          be = [];
        function Ee(_) {
          $e.push(_);
        }
        function Je(_) {
          be.push(_);
        }
        Jt(h, { args: _e, name: oe[Ts], store: z, after: Ee, onError: Je });
        let N;
        try {
          N = H.apply(this && this.$id === e ? this : z, _e);
        } catch (_) {
          throw (Jt(be, _), _);
        }
        return N instanceof Promise
          ? N.then((_) => (Jt($e, _), _)).catch(
              (_) => (Jt(be, _), Promise.reject(_)),
            )
          : (Jt($e, N), N);
      };
      return ((oe[li] = !0), (oe[Ts] = V), oe);
    },
    $ = {
      _p: s,
      $id: e,
      $onAction: ii.bind(null, h),
      $patch: E,
      $reset: S,
      $subscribe(H, V = {}) {
        const oe = ii(f, H, V.detached, () => _e()),
          _e = r.run(() =>
            tn(
              () => s.state.value[e],
              ($e) => {
                (V.flush === "sync" ? c : d) &&
                  H({ storeId: e, type: $n.direct, events: m }, $e);
              },
              Mt({}, u, V),
            ),
          );
        return oe;
      },
      $dispose: A,
    },
    z = it($);
  s._s.set(e, z);
  const q = ((s._a && s._a.runWithContext) || Nu)(() =>
    s._e.run(() => (r = Ii()).run(() => t({ action: M }))),
  );
  for (const H in q) {
    const V = q[H];
    if ((Se(V) && !Lu(V)) || $t(V))
      i ||
        (k && zu(V) && (Se(V) ? (V.value = k[H]) : Qs(V, k[H])),
        (s.state.value[e][H] = V));
    else if (typeof V == "function") {
      const oe = M(V, H);
      ((q[H] = oe), (a.actions[H] = V));
    }
  }
  return (
    Mt(z, q),
    Mt(de(z), q),
    Object.defineProperty(z, "$state", {
      get: () => s.state.value[e],
      set: (H) => {
        E((V) => {
          Mt(V, H);
        });
      },
    }),
    s._p.forEach((H) => {
      Mt(
        z,
        r.run(() => H({ store: z, app: s._a, pinia: s, options: a })),
      );
    }),
    k && i && n.hydrate && n.hydrate(z.$state, k),
    (d = !0),
    (c = !0),
    z
  );
}
/*! #__NO_SIDE_EFFECTS__ */ function Dl(e, t, n) {
  let s, o;
  const i = typeof t == "function";
  typeof e == "string" ? ((s = e), (o = i ? n : t)) : ((o = e), (s = e.id));
  function r(a, u) {
    const d = qr();
    return (
      (a = a || (d ? et(jl, null) : null)),
      a && bs(a),
      (a = Nl),
      a._s.has(s) || (i ? Ll(s, t, o, a) : Du(s, o, a)),
      a._s.get(s)
    );
  }
  return ((r.$id = s), r);
}
const Os = W("");
let ri = null;
function Lt() {
  function e(t, n = 2800) {
    ((Os.value = t),
      clearTimeout(ri),
      (ri = setTimeout(() => {
        Os.value = "";
      }, n)));
  }
  return { toastMsg: Os, showToast: e };
}
const Vu = { key: 0, class: "toast" },
  Uu = {
    __name: "App",
    setup(e) {
      const { toastMsg: t } = Lt();
      return (n, s) => {
        const o = ga("RouterView");
        return (
          y(),
          C(
            ne,
            null,
            [Pe(o), G(t) ? (y(), C("div", Vu, b(G(t)), 1)) : X("", !0)],
            64,
          )
        );
      };
    },
  };
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */ const Qt = typeof document < "u";
function Vl(e) {
  return (
    typeof e == "object" ||
    "displayName" in e ||
    "props" in e ||
    "__vccOpts" in e
  );
}
function Fu(e) {
  return (
    e.__esModule ||
    e[Symbol.toStringTag] === "Module" ||
    (e.default && Vl(e.default))
  );
}
const ge = Object.assign;
function Ps(e, t) {
  const n = {};
  for (const s in t) {
    const o = t[s];
    n[s] = rt(o) ? o.map(e) : e(o);
  }
  return n;
}
const An = () => {},
  rt = Array.isArray;
function ai(e, t) {
  const n = {};
  for (const s in e) n[s] = s in t ? t[s] : e[s];
  return n;
}
const Ul = /#/g,
  Bu = /&/g,
  Hu = /\//g,
  Ku = /=/g,
  qu = /\?/g,
  Fl = /\+/g,
  Gu = /%5B/g,
  Wu = /%5D/g,
  Bl = /%5E/g,
  Ju = /%60/g,
  Hl = /%7B/g,
  Yu = /%7C/g,
  Kl = /%7D/g,
  Qu = /%20/g;
function bo(e) {
  return e == null
    ? ""
    : encodeURI("" + e)
        .replace(Yu, "|")
        .replace(Gu, "[")
        .replace(Wu, "]");
}
function Xu(e) {
  return bo(e).replace(Hl, "{").replace(Kl, "}").replace(Bl, "^");
}
function Xs(e) {
  return bo(e)
    .replace(Fl, "%2B")
    .replace(Qu, "+")
    .replace(Ul, "%23")
    .replace(Bu, "%26")
    .replace(Ju, "`")
    .replace(Hl, "{")
    .replace(Kl, "}")
    .replace(Bl, "^");
}
function Zu(e) {
  return Xs(e).replace(Ku, "%3D");
}
function ec(e) {
  return bo(e).replace(Ul, "%23").replace(qu, "%3F");
}
function tc(e) {
  return ec(e).replace(Hu, "%2F");
}
function Pn(e) {
  if (e == null) return null;
  try {
    return decodeURIComponent("" + e);
  } catch {}
  return "" + e;
}
const nc = /\/$/,
  sc = (e) => e.replace(nc, "");
function Ms(e, t, n = "/") {
  let s,
    o = {},
    i = "",
    r = "";
  const a = t.indexOf("#");
  let u = t.indexOf("?");
  return (
    (u = a >= 0 && u > a ? -1 : u),
    u >= 0 &&
      ((s = t.slice(0, u)),
      (i = t.slice(u, a > 0 ? a : t.length)),
      (o = e(i.slice(1)))),
    a >= 0 && ((s = s || t.slice(0, a)), (r = t.slice(a, t.length))),
    (s = rc(s ?? t, n)),
    { fullPath: s + i + r, path: s, query: o, hash: Pn(r) }
  );
}
function oc(e, t) {
  const n = t.query ? e(t.query) : "";
  return t.path + (n && "?") + n + (t.hash || "");
}
function ui(e, t) {
  return !t || !e.toLowerCase().startsWith(t.toLowerCase())
    ? e
    : e.slice(t.length) || "/";
}
function ic(e, t, n) {
  const s = t.matched.length - 1,
    o = n.matched.length - 1;
  return (
    s > -1 &&
    s === o &&
    rn(t.matched[s], n.matched[o]) &&
    ql(t.params, n.params) &&
    e(t.query) === e(n.query) &&
    t.hash === n.hash
  );
}
function rn(e, t) {
  return (e.aliasOf || e) === (t.aliasOf || t);
}
function ql(e, t) {
  if (Object.keys(e).length !== Object.keys(t).length) return !1;
  for (var n in e) if (!lc(e[n], t[n])) return !1;
  return !0;
}
function lc(e, t) {
  return rt(e)
    ? ci(e, t)
    : rt(t)
      ? ci(t, e)
      : (e == null ? void 0 : e.valueOf()) ===
        (t == null ? void 0 : t.valueOf());
}
function ci(e, t) {
  return rt(t)
    ? e.length === t.length && e.every((n, s) => n === t[s])
    : e.length === 1 && e[0] === t;
}
function rc(e, t) {
  if (e.startsWith("/")) return e;
  if (!e) return t;
  const n = t.split("/"),
    s = e.split("/"),
    o = s[s.length - 1];
  (o === ".." || o === ".") && s.push("");
  let i = n.length - 1,
    r,
    a;
  for (r = 0; r < s.length; r++)
    if (((a = s[r]), a !== "."))
      if (a === "..") i > 1 && i--;
      else break;
  return n.slice(0, i).join("/") + "/" + s.slice(r).join("/");
}
const Ot = {
  path: "/",
  name: void 0,
  params: {},
  query: {},
  hash: "",
  fullPath: "/",
  matched: [],
  meta: {},
  redirectedFrom: void 0,
};
let Zs = (function (e) {
    return ((e.pop = "pop"), (e.push = "push"), e);
  })({}),
  Is = (function (e) {
    return ((e.back = "back"), (e.forward = "forward"), (e.unknown = ""), e);
  })({});
function ac(e) {
  if (!e)
    if (Qt) {
      const t = document.querySelector("base");
      ((e = (t && t.getAttribute("href")) || "/"),
        (e = e.replace(/^\w+:\/\/[^\/]+/, "")));
    } else e = "/";
  return (e[0] !== "/" && e[0] !== "#" && (e = "/" + e), sc(e));
}
const uc = /^[^#]+#/;
function cc(e, t) {
  return e.replace(uc, "#") + t;
}
function dc(e, t) {
  const n = document.documentElement.getBoundingClientRect(),
    s = e.getBoundingClientRect();
  return {
    behavior: t.behavior,
    left: s.left - n.left - (t.left || 0),
    top: s.top - n.top - (t.top || 0),
  };
}
const xs = () => ({ left: window.scrollX, top: window.scrollY });
function fc(e) {
  let t;
  if ("el" in e) {
    const n = e.el,
      s = typeof n == "string" && n.startsWith("#"),
      o =
        typeof n == "string"
          ? s
            ? document.getElementById(n.slice(1))
            : document.querySelector(n)
          : n;
    if (!o) return;
    t = dc(o, e);
  } else t = e;
  "scrollBehavior" in document.documentElement.style
    ? window.scrollTo(t)
    : window.scrollTo(
        t.left != null ? t.left : window.scrollX,
        t.top != null ? t.top : window.scrollY,
      );
}
function di(e, t) {
  return (history.state ? history.state.position - t : -1) + e;
}
const eo = new Map();
function pc(e, t) {
  eo.set(e, t);
}
function hc(e) {
  const t = eo.get(e);
  return (eo.delete(e), t);
}
function gc(e) {
  return typeof e == "string" || (e && typeof e == "object");
}
function Gl(e) {
  return typeof e == "string" || typeof e == "symbol";
}
let Ae = (function (e) {
  return (
    (e[(e.MATCHER_NOT_FOUND = 1)] = "MATCHER_NOT_FOUND"),
    (e[(e.NAVIGATION_GUARD_REDIRECT = 2)] = "NAVIGATION_GUARD_REDIRECT"),
    (e[(e.NAVIGATION_ABORTED = 4)] = "NAVIGATION_ABORTED"),
    (e[(e.NAVIGATION_CANCELLED = 8)] = "NAVIGATION_CANCELLED"),
    (e[(e.NAVIGATION_DUPLICATED = 16)] = "NAVIGATION_DUPLICATED"),
    e
  );
})({});
const Wl = Symbol("");
(Ae.MATCHER_NOT_FOUND + "",
  Ae.NAVIGATION_GUARD_REDIRECT + "",
  Ae.NAVIGATION_ABORTED + "",
  Ae.NAVIGATION_CANCELLED + "",
  Ae.NAVIGATION_DUPLICATED + "");
function an(e, t) {
  return ge(new Error(), { type: e, [Wl]: !0 }, t);
}
function yt(e, t) {
  return e instanceof Error && Wl in e && (t == null || !!(e.type & t));
}
const vc = ["params", "query", "hash"];
function mc(e) {
  if (typeof e == "string") return e;
  if (e.path != null) return e.path;
  const t = {};
  for (const n of vc) n in e && (t[n] = e[n]);
  return JSON.stringify(t, null, 2);
}
function bc(e) {
  const t = {};
  if (e === "" || e === "?") return t;
  const n = (e[0] === "?" ? e.slice(1) : e).split("&");
  for (let s = 0; s < n.length; ++s) {
    const o = n[s].replace(Fl, " "),
      i = o.indexOf("="),
      r = Pn(i < 0 ? o : o.slice(0, i)),
      a = i < 0 ? null : Pn(o.slice(i + 1));
    if (r in t) {
      let u = t[r];
      (rt(u) || (u = t[r] = [u]), u.push(a));
    } else t[r] = a;
  }
  return t;
}
function fi(e) {
  let t = "";
  for (let n in e) {
    const s = e[n];
    if (((n = Zu(n)), s == null)) {
      s !== void 0 && (t += (t.length ? "&" : "") + n);
      continue;
    }
    (rt(s) ? s.map((o) => o && Xs(o)) : [s && Xs(s)]).forEach((o) => {
      o !== void 0 &&
        ((t += (t.length ? "&" : "") + n), o != null && (t += "=" + o));
    });
  }
  return t;
}
function xc(e) {
  const t = {};
  for (const n in e) {
    const s = e[n];
    s !== void 0 &&
      (t[n] = rt(s)
        ? s.map((o) => (o == null ? null : "" + o))
        : s == null
          ? s
          : "" + s);
  }
  return t;
}
const yc = Symbol(""),
  pi = Symbol(""),
  ys = Symbol(""),
  xo = Symbol(""),
  to = Symbol("");
function pn() {
  let e = [];
  function t(s) {
    return (
      e.push(s),
      () => {
        const o = e.indexOf(s);
        o > -1 && e.splice(o, 1);
      }
    );
  }
  function n() {
    e = [];
  }
  return { add: t, list: () => e.slice(), reset: n };
}
function Nt(e, t, n, s, o, i = (r) => r()) {
  const r = s && (s.enterCallbacks[o] = s.enterCallbacks[o] || []);
  return () =>
    new Promise((a, u) => {
      const d = (h) => {
          h === !1
            ? u(an(Ae.NAVIGATION_ABORTED, { from: n, to: t }))
            : h instanceof Error
              ? u(h)
              : gc(h)
                ? u(an(Ae.NAVIGATION_GUARD_REDIRECT, { from: t, to: h }))
                : (r &&
                    s.enterCallbacks[o] === r &&
                    typeof h == "function" &&
                    r.push(h),
                  a());
        },
        c = i(() => e.call(s && s.instances[o], t, n, d));
      let f = Promise.resolve(c);
      (e.length < 3 && (f = f.then(d)), f.catch((h) => u(h)));
    });
}
function Ns(e, t, n, s, o = (i) => i()) {
  const i = [];
  for (const r of e)
    for (const a in r.components) {
      let u = r.components[a];
      if (!(t !== "beforeRouteEnter" && !r.instances[a]))
        if (Vl(u)) {
          const d = (u.__vccOpts || u)[t];
          d && i.push(Nt(d, n, s, r, a, o));
        } else {
          let d = u();
          i.push(() =>
            d.then((c) => {
              if (!c)
                throw new Error(
                  `Couldn't resolve component "${a}" at "${r.path}"`,
                );
              const f = Fu(c) ? c.default : c;
              ((r.mods[a] = c), (r.components[a] = f));
              const h = (f.__vccOpts || f)[t];
              return h && Nt(h, n, s, r, a, o)();
            }),
          );
        }
    }
  return i;
}
function _c(e, t) {
  const n = [],
    s = [],
    o = [],
    i = Math.max(t.matched.length, e.matched.length);
  for (let r = 0; r < i; r++) {
    const a = t.matched[r];
    a && (e.matched.find((d) => rn(d, a)) ? s.push(a) : n.push(a));
    const u = e.matched[r];
    u && (t.matched.find((d) => rn(d, u)) || o.push(u));
  }
  return [n, s, o];
}
/*!
 * vue-router v4.6.4
 * (c) 2025 Eduardo San Martin Morote
 * @license MIT
 */ let wc = () => location.protocol + "//" + location.host;
function Jl(e, t) {
  const { pathname: n, search: s, hash: o } = t,
    i = e.indexOf("#");
  if (i > -1) {
    let r = o.includes(e.slice(i)) ? e.slice(i).length : 1,
      a = o.slice(r);
    return (a[0] !== "/" && (a = "/" + a), ui(a, ""));
  }
  return ui(n, e) + s + o;
}
function kc(e, t, n, s) {
  let o = [],
    i = [],
    r = null;
  const a = ({ state: h }) => {
    const m = Jl(e, location),
      k = n.value,
      v = t.value;
    let E = 0;
    if (h) {
      if (((n.value = m), (t.value = h), r && r === k)) {
        r = null;
        return;
      }
      E = v ? h.position - v.position : 0;
    } else s(m);
    o.forEach((S) => {
      S(n.value, k, {
        delta: E,
        type: Zs.pop,
        direction: E ? (E > 0 ? Is.forward : Is.back) : Is.unknown,
      });
    });
  };
  function u() {
    r = n.value;
  }
  function d(h) {
    o.push(h);
    const m = () => {
      const k = o.indexOf(h);
      k > -1 && o.splice(k, 1);
    };
    return (i.push(m), m);
  }
  function c() {
    if (document.visibilityState === "hidden") {
      const { history: h } = window;
      if (!h.state) return;
      h.replaceState(ge({}, h.state, { scroll: xs() }), "");
    }
  }
  function f() {
    for (const h of i) h();
    ((i = []),
      window.removeEventListener("popstate", a),
      window.removeEventListener("pagehide", c),
      document.removeEventListener("visibilitychange", c));
  }
  return (
    window.addEventListener("popstate", a),
    window.addEventListener("pagehide", c),
    document.addEventListener("visibilitychange", c),
    { pauseListeners: u, listen: d, destroy: f }
  );
}
function hi(e, t, n, s = !1, o = !1) {
  return {
    back: e,
    current: t,
    forward: n,
    replaced: s,
    position: window.history.length,
    scroll: o ? xs() : null,
  };
}
function Cc(e) {
  const { history: t, location: n } = window,
    s = { value: Jl(e, n) },
    o = { value: t.state };
  o.value ||
    i(
      s.value,
      {
        back: null,
        current: s.value,
        forward: null,
        position: t.length - 1,
        replaced: !0,
        scroll: null,
      },
      !0,
    );
  function i(u, d, c) {
    const f = e.indexOf("#"),
      h =
        f > -1
          ? (n.host && document.querySelector("base") ? e : e.slice(f)) + u
          : wc() + e + u;
    try {
      (t[c ? "replaceState" : "pushState"](d, "", h), (o.value = d));
    } catch (m) {
      (console.error(m), n[c ? "replace" : "assign"](h));
    }
  }
  function r(u, d) {
    (i(
      u,
      ge({}, t.state, hi(o.value.back, u, o.value.forward, !0), d, {
        position: o.value.position,
      }),
      !0,
    ),
      (s.value = u));
  }
  function a(u, d) {
    const c = ge({}, o.value, t.state, { forward: u, scroll: xs() });
    (i(c.current, c, !0),
      i(u, ge({}, hi(s.value, u, null), { position: c.position + 1 }, d), !1),
      (s.value = u));
  }
  return { location: s, state: o, push: a, replace: r };
}
function $c(e) {
  e = ac(e);
  const t = Cc(e),
    n = kc(e, t.state, t.location, t.replace);
  function s(i, r = !0) {
    (r || n.pauseListeners(), history.go(i));
  }
  const o = ge(
    { location: "", base: e, go: s, createHref: cc.bind(null, e) },
    t,
    n,
  );
  return (
    Object.defineProperty(o, "location", {
      enumerable: !0,
      get: () => t.location.value,
    }),
    Object.defineProperty(o, "state", {
      enumerable: !0,
      get: () => t.state.value,
    }),
    o
  );
}
function Ac(e) {
  return (
    (e = location.host ? e || location.pathname + location.search : ""),
    e.includes("#") || (e += "#"),
    $c(e)
  );
}
let Ht = (function (e) {
  return (
    (e[(e.Static = 0)] = "Static"),
    (e[(e.Param = 1)] = "Param"),
    (e[(e.Group = 2)] = "Group"),
    e
  );
})({});
var Ne = (function (e) {
  return (
    (e[(e.Static = 0)] = "Static"),
    (e[(e.Param = 1)] = "Param"),
    (e[(e.ParamRegExp = 2)] = "ParamRegExp"),
    (e[(e.ParamRegExpEnd = 3)] = "ParamRegExpEnd"),
    (e[(e.EscapeNext = 4)] = "EscapeNext"),
    e
  );
})(Ne || {});
const Sc = { type: Ht.Static, value: "" },
  Ec = /[a-zA-Z0-9_]/;
function Rc(e) {
  if (!e) return [[]];
  if (e === "/") return [[Sc]];
  if (!e.startsWith("/")) throw new Error(`Invalid path "${e}"`);
  function t(m) {
    throw new Error(`ERR (${n})/"${d}": ${m}`);
  }
  let n = Ne.Static,
    s = n;
  const o = [];
  let i;
  function r() {
    (i && o.push(i), (i = []));
  }
  let a = 0,
    u,
    d = "",
    c = "";
  function f() {
    d &&
      (n === Ne.Static
        ? i.push({ type: Ht.Static, value: d })
        : n === Ne.Param || n === Ne.ParamRegExp || n === Ne.ParamRegExpEnd
          ? (i.length > 1 &&
              (u === "*" || u === "+") &&
              t(
                `A repeatable param (${d}) must be alone in its segment. eg: '/:ids+.`,
              ),
            i.push({
              type: Ht.Param,
              value: d,
              regexp: c,
              repeatable: u === "*" || u === "+",
              optional: u === "*" || u === "?",
            }))
          : t("Invalid state to consume buffer"),
      (d = ""));
  }
  function h() {
    d += u;
  }
  for (; a < e.length; ) {
    if (((u = e[a++]), u === "\\" && n !== Ne.ParamRegExp)) {
      ((s = n), (n = Ne.EscapeNext));
      continue;
    }
    switch (n) {
      case Ne.Static:
        u === "/" ? (d && f(), r()) : u === ":" ? (f(), (n = Ne.Param)) : h();
        break;
      case Ne.EscapeNext:
        (h(), (n = s));
        break;
      case Ne.Param:
        u === "("
          ? (n = Ne.ParamRegExp)
          : Ec.test(u)
            ? h()
            : (f(),
              (n = Ne.Static),
              u !== "*" && u !== "?" && u !== "+" && a--);
        break;
      case Ne.ParamRegExp:
        u === ")"
          ? c[c.length - 1] == "\\"
            ? (c = c.slice(0, -1) + u)
            : (n = Ne.ParamRegExpEnd)
          : (c += u);
        break;
      case Ne.ParamRegExpEnd:
        (f(),
          (n = Ne.Static),
          u !== "*" && u !== "?" && u !== "+" && a--,
          (c = ""));
        break;
      default:
        t("Unknown state");
        break;
    }
  }
  return (
    n === Ne.ParamRegExp && t(`Unfinished custom RegExp for param "${d}"`),
    f(),
    r(),
    o
  );
}
const gi = "[^/]+?",
  Tc = { sensitive: !1, strict: !1, start: !0, end: !0 };
var Ke = (function (e) {
  return (
    (e[(e._multiplier = 10)] = "_multiplier"),
    (e[(e.Root = 90)] = "Root"),
    (e[(e.Segment = 40)] = "Segment"),
    (e[(e.SubSegment = 30)] = "SubSegment"),
    (e[(e.Static = 40)] = "Static"),
    (e[(e.Dynamic = 20)] = "Dynamic"),
    (e[(e.BonusCustomRegExp = 10)] = "BonusCustomRegExp"),
    (e[(e.BonusWildcard = -50)] = "BonusWildcard"),
    (e[(e.BonusRepeatable = -20)] = "BonusRepeatable"),
    (e[(e.BonusOptional = -8)] = "BonusOptional"),
    (e[(e.BonusStrict = 0.7000000000000001)] = "BonusStrict"),
    (e[(e.BonusCaseSensitive = 0.25)] = "BonusCaseSensitive"),
    e
  );
})(Ke || {});
const Oc = /[.+*?^${}()[\]/\\]/g;
function Pc(e, t) {
  const n = ge({}, Tc, t),
    s = [];
  let o = n.start ? "^" : "";
  const i = [];
  for (const d of e) {
    const c = d.length ? [] : [Ke.Root];
    n.strict && !d.length && (o += "/");
    for (let f = 0; f < d.length; f++) {
      const h = d[f];
      let m = Ke.Segment + (n.sensitive ? Ke.BonusCaseSensitive : 0);
      if (h.type === Ht.Static)
        (f || (o += "/"), (o += h.value.replace(Oc, "\\$&")), (m += Ke.Static));
      else if (h.type === Ht.Param) {
        const { value: k, repeatable: v, optional: E, regexp: S } = h;
        i.push({ name: k, repeatable: v, optional: E });
        const A = S || gi;
        if (A !== gi) {
          m += Ke.BonusCustomRegExp;
          try {
            `${A}`;
          } catch ($) {
            throw new Error(
              `Invalid custom RegExp for param "${k}" (${A}): ` + $.message,
            );
          }
        }
        let M = v ? `((?:${A})(?:/(?:${A}))*)` : `(${A})`;
        (f || (M = E && d.length < 2 ? `(?:/${M})` : "/" + M),
          E && (M += "?"),
          (o += M),
          (m += Ke.Dynamic),
          E && (m += Ke.BonusOptional),
          v && (m += Ke.BonusRepeatable),
          A === ".*" && (m += Ke.BonusWildcard));
      }
      c.push(m);
    }
    s.push(c);
  }
  if (n.strict && n.end) {
    const d = s.length - 1;
    s[d][s[d].length - 1] += Ke.BonusStrict;
  }
  (n.strict || (o += "/?"),
    n.end ? (o += "$") : n.strict && !o.endsWith("/") && (o += "(?:/|$)"));
  const r = new RegExp(o, n.sensitive ? "" : "i");
  function a(d) {
    const c = d.match(r),
      f = {};
    if (!c) return null;
    for (let h = 1; h < c.length; h++) {
      const m = c[h] || "",
        k = i[h - 1];
      f[k.name] = m && k.repeatable ? m.split("/") : m;
    }
    return f;
  }
  function u(d) {
    let c = "",
      f = !1;
    for (const h of e) {
      ((!f || !c.endsWith("/")) && (c += "/"), (f = !1));
      for (const m of h)
        if (m.type === Ht.Static) c += m.value;
        else if (m.type === Ht.Param) {
          const { value: k, repeatable: v, optional: E } = m,
            S = k in d ? d[k] : "";
          if (rt(S) && !v)
            throw new Error(
              `Provided param "${k}" is an array but it is not repeatable (* or + modifiers)`,
            );
          const A = rt(S) ? S.join("/") : S;
          if (!A)
            if (E)
              h.length < 2 &&
                (c.endsWith("/") ? (c = c.slice(0, -1)) : (f = !0));
            else throw new Error(`Missing required param "${k}"`);
          c += A;
        }
    }
    return c || "/";
  }
  return { re: r, score: s, keys: i, parse: a, stringify: u };
}
function Mc(e, t) {
  let n = 0;
  for (; n < e.length && n < t.length; ) {
    const s = t[n] - e[n];
    if (s) return s;
    n++;
  }
  return e.length < t.length
    ? e.length === 1 && e[0] === Ke.Static + Ke.Segment
      ? -1
      : 1
    : e.length > t.length
      ? t.length === 1 && t[0] === Ke.Static + Ke.Segment
        ? 1
        : -1
      : 0;
}
function Yl(e, t) {
  let n = 0;
  const s = e.score,
    o = t.score;
  for (; n < s.length && n < o.length; ) {
    const i = Mc(s[n], o[n]);
    if (i) return i;
    n++;
  }
  if (Math.abs(o.length - s.length) === 1) {
    if (vi(s)) return 1;
    if (vi(o)) return -1;
  }
  return o.length - s.length;
}
function vi(e) {
  const t = e[e.length - 1];
  return e.length > 0 && t[t.length - 1] < 0;
}
const Ic = { strict: !1, end: !0, sensitive: !1 };
function Nc(e, t, n) {
  const s = Pc(Rc(e.path), n),
    o = ge(s, { record: e, parent: t, children: [], alias: [] });
  return (t && !o.record.aliasOf == !t.record.aliasOf && t.children.push(o), o);
}
function jc(e, t) {
  const n = [],
    s = new Map();
  t = ai(Ic, t);
  function o(f) {
    return s.get(f);
  }
  function i(f, h, m) {
    const k = !m,
      v = bi(f);
    v.aliasOf = m && m.record;
    const E = ai(t, f),
      S = [v];
    if ("alias" in f) {
      const $ = typeof f.alias == "string" ? [f.alias] : f.alias;
      for (const z of $)
        S.push(
          bi(
            ge({}, v, {
              components: m ? m.record.components : v.components,
              path: z,
              aliasOf: m ? m.record : v,
            }),
          ),
        );
    }
    let A, M;
    for (const $ of S) {
      const { path: z } = $;
      if (h && z[0] !== "/") {
        const ue = h.record.path,
          q = ue[ue.length - 1] === "/" ? "" : "/";
        $.path = h.record.path + (z && q + z);
      }
      if (
        ((A = Nc($, h, E)),
        m
          ? m.alias.push(A)
          : ((M = M || A),
            M !== A && M.alias.push(A),
            k && f.name && !xi(A) && r(f.name)),
        Ql(A) && u(A),
        v.children)
      ) {
        const ue = v.children;
        for (let q = 0; q < ue.length; q++) i(ue[q], A, m && m.children[q]);
      }
      m = m || A;
    }
    return M
      ? () => {
          r(M);
        }
      : An;
  }
  function r(f) {
    if (Gl(f)) {
      const h = s.get(f);
      h &&
        (s.delete(f),
        n.splice(n.indexOf(h), 1),
        h.children.forEach(r),
        h.alias.forEach(r));
    } else {
      const h = n.indexOf(f);
      h > -1 &&
        (n.splice(h, 1),
        f.record.name && s.delete(f.record.name),
        f.children.forEach(r),
        f.alias.forEach(r));
    }
  }
  function a() {
    return n;
  }
  function u(f) {
    const h = Dc(f, n);
    (n.splice(h, 0, f), f.record.name && !xi(f) && s.set(f.record.name, f));
  }
  function d(f, h) {
    let m,
      k = {},
      v,
      E;
    if ("name" in f && f.name) {
      if (((m = s.get(f.name)), !m))
        throw an(Ae.MATCHER_NOT_FOUND, { location: f });
      ((E = m.record.name),
        (k = ge(
          mi(
            h.params,
            m.keys
              .filter((M) => !M.optional)
              .concat(m.parent ? m.parent.keys.filter((M) => M.optional) : [])
              .map((M) => M.name),
          ),
          f.params &&
            mi(
              f.params,
              m.keys.map((M) => M.name),
            ),
        )),
        (v = m.stringify(k)));
    } else if (f.path != null)
      ((v = f.path),
        (m = n.find((M) => M.re.test(v))),
        m && ((k = m.parse(v)), (E = m.record.name)));
    else {
      if (((m = h.name ? s.get(h.name) : n.find((M) => M.re.test(h.path))), !m))
        throw an(Ae.MATCHER_NOT_FOUND, { location: f, currentLocation: h });
      ((E = m.record.name),
        (k = ge({}, h.params, f.params)),
        (v = m.stringify(k)));
    }
    const S = [];
    let A = m;
    for (; A; ) (S.unshift(A.record), (A = A.parent));
    return { name: E, path: v, params: k, matched: S, meta: Lc(S) };
  }
  e.forEach((f) => i(f));
  function c() {
    ((n.length = 0), s.clear());
  }
  return {
    addRoute: i,
    resolve: d,
    removeRoute: r,
    clearRoutes: c,
    getRoutes: a,
    getRecordMatcher: o,
  };
}
function mi(e, t) {
  const n = {};
  for (const s of t) s in e && (n[s] = e[s]);
  return n;
}
function bi(e) {
  const t = {
    path: e.path,
    redirect: e.redirect,
    name: e.name,
    meta: e.meta || {},
    aliasOf: e.aliasOf,
    beforeEnter: e.beforeEnter,
    props: zc(e),
    children: e.children || [],
    instances: {},
    leaveGuards: new Set(),
    updateGuards: new Set(),
    enterCallbacks: {},
    components:
      "components" in e
        ? e.components || null
        : e.component && { default: e.component },
  };
  return (Object.defineProperty(t, "mods", { value: {} }), t);
}
function zc(e) {
  const t = {},
    n = e.props || !1;
  if ("component" in e) t.default = n;
  else for (const s in e.components) t[s] = typeof n == "object" ? n[s] : n;
  return t;
}
function xi(e) {
  for (; e; ) {
    if (e.record.aliasOf) return !0;
    e = e.parent;
  }
  return !1;
}
function Lc(e) {
  return e.reduce((t, n) => ge(t, n.meta), {});
}
function Dc(e, t) {
  let n = 0,
    s = t.length;
  for (; n !== s; ) {
    const i = (n + s) >> 1;
    Yl(e, t[i]) < 0 ? (s = i) : (n = i + 1);
  }
  const o = Vc(e);
  return (o && (s = t.lastIndexOf(o, s - 1)), s);
}
function Vc(e) {
  let t = e;
  for (; (t = t.parent); ) if (Ql(t) && Yl(e, t) === 0) return t;
}
function Ql({ record: e }) {
  return !!(
    e.name ||
    (e.components && Object.keys(e.components).length) ||
    e.redirect
  );
}
function yi(e) {
  const t = et(ys),
    n = et(xo),
    s = he(() => {
      const u = G(e.to);
      return t.resolve(u);
    }),
    o = he(() => {
      const { matched: u } = s.value,
        { length: d } = u,
        c = u[d - 1],
        f = n.matched;
      if (!c || !f.length) return -1;
      const h = f.findIndex(rn.bind(null, c));
      if (h > -1) return h;
      const m = _i(u[d - 2]);
      return d > 1 && _i(c) === m && f[f.length - 1].path !== m
        ? f.findIndex(rn.bind(null, u[d - 2]))
        : h;
    }),
    i = he(() => o.value > -1 && Kc(n.params, s.value.params)),
    r = he(
      () =>
        o.value > -1 &&
        o.value === n.matched.length - 1 &&
        ql(n.params, s.value.params),
    );
  function a(u = {}) {
    if (Hc(u)) {
      const d = t[G(e.replace) ? "replace" : "push"](G(e.to)).catch(An);
      return (
        e.viewTransition &&
          typeof document < "u" &&
          "startViewTransition" in document &&
          document.startViewTransition(() => d),
        d
      );
    }
    return Promise.resolve();
  }
  return {
    route: s,
    href: he(() => s.value.href),
    isActive: i,
    isExactActive: r,
    navigate: a,
  };
}
function Uc(e) {
  return e.length === 1 ? e[0] : e;
}
const Fc = rl({
    name: "RouterLink",
    compatConfig: { MODE: 3 },
    props: {
      to: { type: [String, Object], required: !0 },
      replace: Boolean,
      activeClass: String,
      exactActiveClass: String,
      custom: Boolean,
      ariaCurrentValue: { type: String, default: "page" },
      viewTransition: Boolean,
    },
    useLink: yi,
    setup(e, { slots: t }) {
      const n = it(yi(e)),
        { options: s } = et(ys),
        o = he(() => ({
          [wi(e.activeClass, s.linkActiveClass, "router-link-active")]:
            n.isActive,
          [wi(
            e.exactActiveClass,
            s.linkExactActiveClass,
            "router-link-exact-active",
          )]: n.isExactActive,
        }));
      return () => {
        const i = t.default && Uc(t.default(n));
        return e.custom
          ? i
          : Ml(
              "a",
              {
                "aria-current": n.isExactActive ? e.ariaCurrentValue : null,
                href: n.href,
                onClick: n.navigate,
                class: o.value,
              },
              i,
            );
      };
    },
  }),
  Bc = Fc;
function Hc(e) {
  if (
    !(e.metaKey || e.altKey || e.ctrlKey || e.shiftKey) &&
    !e.defaultPrevented &&
    !(e.button !== void 0 && e.button !== 0)
  ) {
    if (e.currentTarget && e.currentTarget.getAttribute) {
      const t = e.currentTarget.getAttribute("target");
      if (/\b_blank\b/i.test(t)) return;
    }
    return (e.preventDefault && e.preventDefault(), !0);
  }
}
function Kc(e, t) {
  for (const n in t) {
    const s = t[n],
      o = e[n];
    if (typeof s == "string") {
      if (s !== o) return !1;
    } else if (
      !rt(o) ||
      o.length !== s.length ||
      s.some((i, r) => i.valueOf() !== o[r].valueOf())
    )
      return !1;
  }
  return !0;
}
function _i(e) {
  return e ? (e.aliasOf ? e.aliasOf.path : e.path) : "";
}
const wi = (e, t, n) => e ?? t ?? n,
  qc = rl({
    name: "RouterView",
    inheritAttrs: !1,
    props: { name: { type: String, default: "default" }, route: Object },
    compatConfig: { MODE: 3 },
    setup(e, { attrs: t, slots: n }) {
      const s = et(to),
        o = he(() => e.route || s.value),
        i = et(pi, 0),
        r = he(() => {
          let d = G(i);
          const { matched: c } = o.value;
          let f;
          for (; (f = c[d]) && !f.components; ) d++;
          return d;
        }),
        a = he(() => o.value.matched[r.value]);
      (Fn(
        pi,
        he(() => r.value + 1),
      ),
        Fn(yc, a),
        Fn(to, o));
      const u = W();
      return (
        tn(
          () => [u.value, a.value, e.name],
          ([d, c, f], [h, m, k]) => {
            (c &&
              ((c.instances[f] = d),
              m &&
                m !== c &&
                d &&
                d === h &&
                (c.leaveGuards.size || (c.leaveGuards = m.leaveGuards),
                c.updateGuards.size || (c.updateGuards = m.updateGuards))),
              d &&
                c &&
                (!m || !rn(c, m) || !h) &&
                (c.enterCallbacks[f] || []).forEach((v) => v(d)));
          },
          { flush: "post" },
        ),
        () => {
          const d = o.value,
            c = e.name,
            f = a.value,
            h = f && f.components[c];
          if (!h) return ki(n.default, { Component: h, route: d });
          const m = f.props[c],
            k = m
              ? m === !0
                ? d.params
                : typeof m == "function"
                  ? m(d)
                  : m
              : null,
            E = Ml(
              h,
              ge({}, k, t, {
                onVnodeUnmounted: (S) => {
                  S.component.isUnmounted && (f.instances[c] = null);
                },
                ref: u,
              }),
            );
          return ki(n.default, { Component: E, route: d }) || E;
        }
      );
    },
  });
function ki(e, t) {
  if (!e) return null;
  const n = e(t);
  return n.length === 1 ? n[0] : n;
}
const Gc = qc;
function Wc(e) {
  const t = jc(e.routes, e),
    n = e.parseQuery || bc,
    s = e.stringifyQuery || fi,
    o = e.history,
    i = pn(),
    r = pn(),
    a = pn(),
    u = Pr(Ot);
  let d = Ot;
  Qt &&
    e.scrollBehavior &&
    "scrollRestoration" in history &&
    (history.scrollRestoration = "manual");
  const c = Ps.bind(null, (w) => "" + w),
    f = Ps.bind(null, tc),
    h = Ps.bind(null, Pn);
  function m(w, F) {
    let D, Y;
    return (
      Gl(w) ? ((D = t.getRecordMatcher(w)), (Y = F)) : (Y = w),
      t.addRoute(Y, D)
    );
  }
  function k(w) {
    const F = t.getRecordMatcher(w);
    F && t.removeRoute(F);
  }
  function v() {
    return t.getRoutes().map((w) => w.record);
  }
  function E(w) {
    return !!t.getRecordMatcher(w);
  }
  function S(w, F) {
    if (((F = ge({}, F || u.value)), typeof w == "string")) {
      const x = Ms(n, w, F.path),
        R = t.resolve({ path: x.path }, F),
        O = o.createHref(x.fullPath);
      return ge(x, R, {
        params: h(R.params),
        hash: Pn(x.hash),
        redirectedFrom: void 0,
        href: O,
      });
    }
    let D;
    if (w.path != null) D = ge({}, w, { path: Ms(n, w.path, F.path).path });
    else {
      const x = ge({}, w.params);
      for (const R in x) x[R] == null && delete x[R];
      ((D = ge({}, w, { params: f(x) })), (F.params = f(F.params)));
    }
    const Y = t.resolve(D, F),
      re = w.hash || "";
    Y.params = c(h(Y.params));
    const p = oc(s, ge({}, w, { hash: Xu(re), path: Y.path })),
      g = o.createHref(p);
    return ge(
      { fullPath: p, hash: re, query: s === fi ? xc(w.query) : w.query || {} },
      Y,
      { redirectedFrom: void 0, href: g },
    );
  }
  function A(w) {
    return typeof w == "string" ? Ms(n, w, u.value.path) : ge({}, w);
  }
  function M(w, F) {
    if (d !== w) return an(Ae.NAVIGATION_CANCELLED, { from: F, to: w });
  }
  function $(w) {
    return q(w);
  }
  function z(w) {
    return $(ge(A(w), { replace: !0 }));
  }
  function ue(w, F) {
    const D = w.matched[w.matched.length - 1];
    if (D && D.redirect) {
      const { redirect: Y } = D;
      let re = typeof Y == "function" ? Y(w, F) : Y;
      return (
        typeof re == "string" &&
          ((re =
            re.includes("?") || re.includes("#") ? (re = A(re)) : { path: re }),
          (re.params = {})),
        ge(
          {
            query: w.query,
            hash: w.hash,
            params: re.path != null ? {} : w.params,
          },
          re,
        )
      );
    }
  }
  function q(w, F) {
    const D = (d = S(w)),
      Y = u.value,
      re = w.state,
      p = w.force,
      g = w.replace === !0,
      x = ue(D, Y);
    if (x)
      return q(
        ge(A(x), {
          state: typeof x == "object" ? ge({}, re, x.state) : re,
          force: p,
          replace: g,
        }),
        F || D,
      );
    const R = D;
    R.redirectedFrom = F;
    let O;
    return (
      !p &&
        ic(s, Y, D) &&
        ((O = an(Ae.NAVIGATION_DUPLICATED, { to: R, from: Y })),
        I(Y, Y, !0, !1)),
      (O ? Promise.resolve(O) : oe(R, Y))
        .catch((T) =>
          yt(T)
            ? yt(T, Ae.NAVIGATION_GUARD_REDIRECT)
              ? T
              : Le(T)
            : J(T, R, Y),
        )
        .then((T) => {
          if (T) {
            if (yt(T, Ae.NAVIGATION_GUARD_REDIRECT))
              return q(
                ge({ replace: g }, A(T.to), {
                  state: typeof T.to == "object" ? ge({}, re, T.to.state) : re,
                  force: p,
                }),
                F || R,
              );
          } else T = $e(R, Y, !0, g, re);
          return (_e(R, Y, T), T);
        })
    );
  }
  function H(w, F) {
    const D = M(w, F);
    return D ? Promise.reject(D) : Promise.resolve();
  }
  function V(w) {
    const F = We.values().next().value;
    return F && typeof F.runWithContext == "function"
      ? F.runWithContext(w)
      : w();
  }
  function oe(w, F) {
    let D;
    const [Y, re, p] = _c(w, F);
    D = Ns(Y.reverse(), "beforeRouteLeave", w, F);
    for (const x of Y)
      x.leaveGuards.forEach((R) => {
        D.push(Nt(R, w, F));
      });
    const g = H.bind(null, w, F);
    return (
      D.push(g),
      U(D)
        .then(() => {
          D = [];
          for (const x of i.list()) D.push(Nt(x, w, F));
          return (D.push(g), U(D));
        })
        .then(() => {
          D = Ns(re, "beforeRouteUpdate", w, F);
          for (const x of re)
            x.updateGuards.forEach((R) => {
              D.push(Nt(R, w, F));
            });
          return (D.push(g), U(D));
        })
        .then(() => {
          D = [];
          for (const x of p)
            if (x.beforeEnter)
              if (rt(x.beforeEnter))
                for (const R of x.beforeEnter) D.push(Nt(R, w, F));
              else D.push(Nt(x.beforeEnter, w, F));
          return (D.push(g), U(D));
        })
        .then(
          () => (
            w.matched.forEach((x) => (x.enterCallbacks = {})),
            (D = Ns(p, "beforeRouteEnter", w, F, V)),
            D.push(g),
            U(D)
          ),
        )
        .then(() => {
          D = [];
          for (const x of r.list()) D.push(Nt(x, w, F));
          return (D.push(g), U(D));
        })
        .catch((x) => (yt(x, Ae.NAVIGATION_CANCELLED) ? x : Promise.reject(x)))
    );
  }
  function _e(w, F, D) {
    a.list().forEach((Y) => V(() => Y(w, F, D)));
  }
  function $e(w, F, D, Y, re) {
    const p = M(w, F);
    if (p) return p;
    const g = F === Ot,
      x = Qt ? history.state : {};
    (D &&
      (Y || g
        ? o.replace(w.fullPath, ge({ scroll: g && x && x.scroll }, re))
        : o.push(w.fullPath, re)),
      (u.value = w),
      I(w, F, D, g),
      Le());
  }
  let be;
  function Ee() {
    be ||
      (be = o.listen((w, F, D) => {
        if (!ee.listening) return;
        const Y = S(w),
          re = ue(Y, ee.currentRoute.value);
        if (re) {
          q(ge(re, { replace: !0, force: !0 }), Y).catch(An);
          return;
        }
        d = Y;
        const p = u.value;
        (Qt && pc(di(p.fullPath, D.delta), xs()),
          oe(Y, p)
            .catch((g) =>
              yt(g, Ae.NAVIGATION_ABORTED | Ae.NAVIGATION_CANCELLED)
                ? g
                : yt(g, Ae.NAVIGATION_GUARD_REDIRECT)
                  ? (q(ge(A(g.to), { force: !0 }), Y)
                      .then((x) => {
                        yt(
                          x,
                          Ae.NAVIGATION_ABORTED | Ae.NAVIGATION_DUPLICATED,
                        ) &&
                          !D.delta &&
                          D.type === Zs.pop &&
                          o.go(-1, !1);
                      })
                      .catch(An),
                    Promise.reject())
                  : (D.delta && o.go(-D.delta, !1), J(g, Y, p)),
            )
            .then((g) => {
              ((g = g || $e(Y, p, !1)),
                g &&
                  (D.delta && !yt(g, Ae.NAVIGATION_CANCELLED)
                    ? o.go(-D.delta, !1)
                    : D.type === Zs.pop &&
                      yt(g, Ae.NAVIGATION_ABORTED | Ae.NAVIGATION_DUPLICATED) &&
                      o.go(-1, !1)),
                _e(Y, p, g));
            })
            .catch(An));
      }));
  }
  let Je = pn(),
    N = pn(),
    _;
  function J(w, F, D) {
    Le(w);
    const Y = N.list();
    return (
      Y.length ? Y.forEach((re) => re(w, F, D)) : console.error(w),
      Promise.reject(w)
    );
  }
  function Re() {
    return _ && u.value !== Ot
      ? Promise.resolve()
      : new Promise((w, F) => {
          Je.add([w, F]);
        });
  }
  function Le(w) {
    return (
      _ ||
        ((_ = !w),
        Ee(),
        Je.list().forEach(([F, D]) => (w ? D(w) : F())),
        Je.reset()),
      w
    );
  }
  function I(w, F, D, Y) {
    const { scrollBehavior: re } = e;
    if (!Qt || !re) return Promise.resolve();
    const p =
      (!D && hc(di(w.fullPath, 0))) ||
      ((Y || !D) && history.state && history.state.scroll) ||
      null;
    return st()
      .then(() => re(w, F, p))
      .then((g) => g && fc(g))
      .catch((g) => J(g, w, F));
  }
  const le = (w) => o.go(w);
  let Me;
  const We = new Set(),
    ee = {
      currentRoute: u,
      listening: !0,
      addRoute: m,
      removeRoute: k,
      clearRoutes: t.clearRoutes,
      hasRoute: E,
      getRoutes: v,
      resolve: S,
      options: e,
      push: $,
      replace: z,
      go: le,
      back: () => le(-1),
      forward: () => le(1),
      beforeEach: i.add,
      beforeResolve: r.add,
      afterEach: a.add,
      onError: N.add,
      isReady: Re,
      install(w) {
        (w.component("RouterLink", Bc),
          w.component("RouterView", Gc),
          (w.config.globalProperties.$router = ee),
          Object.defineProperty(w.config.globalProperties, "$route", {
            enumerable: !0,
            get: () => G(u),
          }),
          Qt &&
            !Me &&
            u.value === Ot &&
            ((Me = !0), $(o.location).catch((Y) => {})));
        const F = {};
        for (const Y in Ot)
          Object.defineProperty(F, Y, {
            get: () => u.value[Y],
            enumerable: !0,
          });
        (w.provide(ys, ee), w.provide(xo, Yi(F)), w.provide(to, u));
        const D = w.unmount;
        (We.add(w),
          (w.unmount = function () {
            (We.delete(w),
              We.size < 1 &&
                ((d = Ot),
                be && be(),
                (be = null),
                (u.value = Ot),
                (Me = !1),
                (_ = !1)),
              D());
          }));
      },
    };
  function U(w) {
    return w.reduce((F, D) => F.then(() => V(D)), Promise.resolve());
  }
  return ee;
}
function bt() {
  return et(ys);
}
function Jc(e) {
  return et(xo);
}
const Tt = Dl("auth", () => {
    const e = W([
        {
          id: 1,
          name: "Alex Johnson",
          email: "user@uni.edu",
          password: "password",
          role: "user",
          faculty: "Engineering",
          year: "2nd year",
          status: "waiting",
          mode: "romance",
          blocked: !1,
          blockReason: "",
          avatar: "😎",
        },
        {
          id: 2,
          name: "Sam Rivera",
          email: "user2@uni.edu",
          password: "password",
          role: "user",
          faculty: "Sciences",
          year: "3rd year",
          status: "waiting",
          mode: "friends",
          blocked: !1,
          blockReason: "",
          avatar: "🌿",
        },
        {
          id: 3,
          name: "Катря Мойсей",
          email: "matchmaker@uni.edu",
          password: "match123",
          role: "matchmaker",
          suspended: !1,
          suspendReason: "",
          matched: 12,
          declined: 2,
        },
        {
          id: 4,
          name: "Taylor Admin",
          email: "admin@uni.edu",
          password: "admin999",
          role: "admin",
        },
      ]),
      t = W([
        {
          id: 101,
          name: "Priya S.",
          email: "priya@uni.edu",
          faculty: "Psychology",
          year: "3rd year",
          motivation:
            "I love helping friends find connections and have experience as a peer counsellor.",
          status: "pending",
        },
        {
          id: 102,
          name: "Daniel W.",
          email: "daniel@uni.edu",
          faculty: "Sociology",
          year: "Masters",
          motivation:
            "Studying human relationships for my thesis, and want real-world matchmaking experience.",
          status: "pending",
        },
        {
          id: 103,
          name: "Amara J.",
          email: "amara@uni.edu",
          faculty: "Arts & Humanities",
          year: "2nd year",
          motivation:
            "Passionate about meaningful human connection and have a knack for reading people.",
          status: "approved",
        },
      ]);
    let n = 10;
    const s = W(null);
    function o(k, v, E) {
      const S = e.value.find((A) => A.email === k && A.password === v);
      return S
        ? S.role !== E
          ? { ok: !1, error: `❌ Use the ${S.role} portal` }
          : ((s.value = S), { ok: !0, user: S })
        : { ok: !1, error: "❌ Wrong credentials" };
    }
    function i({ name: k, email: v, password: E, faculty: S, year: A }) {
      if (e.value.find(($) => $.email === v))
        return { ok: !1, error: "❌ Email already registered" };
      const M = {
        id: n++,
        name: k,
        email: v,
        password: E,
        role: "user",
        faculty: S,
        year: A,
        status: "active",
        mode: "friends",
        blocked: !1,
        blockReason: "",
        avatar: "🙂",
      };
      return (e.value.push(M), (s.value = M), { ok: !0, user: M });
    }
    function r() {
      s.value = null;
    }
    function a(k) {
      const v = { id: Date.now(), ...k, status: "pending" };
      return (t.value.push(v), v);
    }
    function u(k) {
      k.status = "approved";
      const v = {
        id: n++,
        name: k.name,
        email: k.email,
        password: "match123",
        role: "matchmaker",
        suspended: !1,
        suspendReason: "",
        matched: 0,
        declined: 0,
      };
      return (e.value.push(v), v);
    }
    function d(k) {
      k.status = "rejected";
    }
    function c(k, v) {
      var E;
      ((k.blocked = !0),
        (k.blockReason = v),
        ((E = s.value) == null ? void 0 : E.id) === k.id &&
          (s.value.blocked = !0));
    }
    function f(k) {
      ((k.blocked = !1), (k.blockReason = ""));
    }
    function h(k, v) {
      var S;
      ((k.suspended = !0), (k.suspendReason = v));
      const E = e.value.find((A) => A.id === k.id);
      (E && ((E.suspended = !0), (E.suspendReason = v)),
        ((S = s.value) == null ? void 0 : S.id) === k.id &&
          ((s.value.suspended = !0), (s.value.suspendReason = v)));
    }
    function m(k) {
      ((k.suspended = !1), (k.suspendReason = ""));
      const v = e.value.find((E) => E.id === k.id);
      v && ((v.suspended = !1), (v.suspendReason = ""));
    }
    return {
      DB: e,
      mmApplications: t,
      currentUser: s,
      login: o,
      register: i,
      logout: r,
      applyMatchmaker: a,
      approveMMApp: u,
      rejectMMApp: d,
      blockUser: c,
      unblockUser: f,
      suspendMM: h,
      reinstateMM: m,
    };
  }),
  Yc = { class: "land-page" },
  Qc = { class: "land-nav" },
  Xc = { class: "land-nav-links" },
  Zc = { class: "land-nav-actions" },
  ed = {
    style: {
      background: `linear-gradient(
          145deg,
          #e6f2ff 0%,
          #99ccff 50%,
          #4da6ff 100%
        )`,
    },
  },
  td = { class: "land-hero" },
  nd = { class: "land-hero-text" },
  sd = { class: "land-hero-actions" },
  od = { style: { display: "flex", gap: "12px" } },
  id = { id: "how", style: { background: "var(--lbg)" } },
  ld = { class: "land-section" },
  rd = { class: "land-how-grid" },
  ad = { class: "land-how-icon" },
  ud = ["innerHTML"],
  cd = { class: "land-how-title" },
  dd = { class: "land-how-desc" },
  fd = { id: "portals", class: "land-portals-bg" },
  pd = { class: "land-portals-inner" },
  hd = { class: "land-portal-grid" },
  gd = { id: "faq", style: { background: "var(--lbg)" } },
  vd = { class: "land-faq-section" },
  md = { style: { "margin-top": "36px" } },
  bd = ["onClick"],
  xd = {
    __name: "LandingView",
    setup(e) {
      const t = bt();
      function n(r) {
        t.push(`/login/${r}`);
      }
      function s(r) {
        var a;
        (a = document.getElementById(r)) == null ||
          a.scrollIntoView({ behavior: "smooth" });
      }
      const o = [
          {
            title: "Реєстрація",
            icon: '<path d="M12 20h9M16.5 3.5a2.121 2.121 0 013 3L7 19l-4 1 1-4L16.5 3.5z"/>',
            desc: "Заповніть детальну анкету, щоб приєднатися до пулу.",
          },
          {
            title: "Підбір пари",
            icon: '<circle cx="9" cy="7" r="4"/><path d="M3 21v-2a4 4 0 014-4h4"/><path d="M16 11l2 2 4-4"/>',
            desc: "Наші метчмейкери вручну підбирають пари на основі сумісності та індивідуального підходу.",
          },
          {
            title: "Поступове відкриття",
            icon: '<path d="M12 22s8-4 8-10V5l-8-3-8 3v7c0 6 8 10 8 10z"/>',
            desc: "Профілі відкриваються поетапно: спочатку анонімна біографія, потім фотографії (за згодою).",
          },
          {
            title: "Зв'язок",
            icon: '<path d="M20.84 4.61a5.5 5.5 0 00-7.78 0L12 5.67l-1.06-1.06a5.5 5.5 0 00-7.78 7.78l1.06 1.06L12 21.23l7.78-7.78 1.06-1.06a5.5 5.5 0 000-7.78z"/>',
            desc: "Лише коли обидві сторони згодні, ми допомагаємо налагодити безпечний і змістовний контакт.",
          },
        ],
        i = it([
          {
            q: "Для кого цей сервіс?",
            a: "Сервіс створений для студентів університетів, які шукають справжніх зв'язків — як романтичних, так і дружніх.",
            open: !1,
          },
          {
            q: "Як це працює?",
            a: "Після заповнення анкети профілю наші метчмейкери (реальні люди) перевіряють ваші відповіді та вручну підбирають сумісні пари. Профілі відкриваються поетапно.",
            open: !1,
          },
          {
            q: "Чим відрізняється цей сервіс?",
            a: "На відміну від додатків з алгоритмами, кожен збіг тут розглядається і затверджується справжнім метчмейкером, який враховує сумісність, цінності та контекст, а не просто свайпи.",
            open: !1,
          },
        ]);
      return (r, a) => (
        y(),
        C("div", Yc, [
          l("nav", Qc, [
            a[11] ||
              (a[11] = l(
                "div",
                { class: "land-logo", style: { "font-size": "22px" } },
                [
                  Oe(" Знайди своє "),
                  l("span", { style: { color: "var(--gold)" } }, "пітятко"),
                ],
                -1,
              )),
            l("div", Xc, [
              l(
                "button",
                {
                  class: "land-nav-link",
                  onClick: a[0] || (a[0] = (u) => s("how")),
                },
                " Як це працює ",
              ),
              l(
                "button",
                {
                  class: "land-nav-link",
                  onClick: a[1] || (a[1] = (u) => s("portals")),
                },
                " Приєднатися ",
              ),
              l(
                "button",
                {
                  class: "land-nav-link",
                  onClick: a[2] || (a[2] = (u) => s("faq")),
                },
                "FAQ",
              ),
              l(
                "button",
                {
                  class: "land-nav-link",
                  onClick: a[3] || (a[3] = (u) => s("contact")),
                },
                " Контакти ",
              ),
            ]),
            l("div", Zc, [
              l(
                "button",
                {
                  class: "land-btn-outline",
                  style: { color: "#0056b3", "border-color": "#0056b3" },
                  onClick: a[4] || (a[4] = (u) => n("user")),
                },
                " Увійти ",
              ),
              l(
                "button",
                {
                  class: "land-btn-gold",
                  style: { background: "#ffd700", color: "#003366" },
                  onClick: a[5] || (a[5] = (u) => n("user")),
                },
                " Почати → ",
              ),
            ]),
          ]),
          l("div", ed, [
            l("div", td, [
              l("div", nd, [
                a[12] ||
                  (a[12] = l(
                    "h1",
                    { class: "land-h1", style: { color: "#002b5e" } },
                    [
                      Oe(" Підбір пари здійснюється "),
                      l("em", null, "людиною"),
                      Oe(", а не алгоритмом "),
                    ],
                    -1,
                  )),
                a[13] ||
                  (a[13] = l(
                    "p",
                    { class: "land-hero-sub", style: { color: "#003366" } },
                    " Профілі залишаються анонімними, а кожне знайомство має сенс. Створено для студентів, які шукають справжніх зв'язків. ",
                    -1,
                  )),
                l("div", sd, [
                  l("div", od, [
                    l(
                      "button",
                      {
                        class: "land-cta",
                        style: {
                          background: "#ffd700",
                          color: "#003366",
                          "box-shadow": "0 4px 14px rgba(255, 215, 0, 0.4)",
                        },
                        onClick: a[6] || (a[6] = (u) => n("user")),
                      },
                      " Почати → ",
                    ),
                    l(
                      "button",
                      {
                        class: "land-cta-sec",
                        style: {
                          background: "rgba(255, 255, 255, 0.8)",
                          color: "#0056b3",
                        },
                        onClick: a[7] || (a[7] = (u) => s("how")),
                      },
                      " Як це працює ",
                    ),
                  ]),
                ]),
              ]),
              a[14] ||
                (a[14] = qs(
                  '<div class="land-hero-img" style="padding:0;background:#fff8cc;border:4px solid #fff;position:relative;"><div style="font-size:130px;display:flex;justify-content:center;align-items:center;gap:10px;width:100%;height:100%;"><span style="transform:rotate(-10deg) translateY(10px);">🐥</span><span style="transform:scaleX(-1) rotate(-10deg) translateY(10px);">🐥</span></div><div style="position:absolute;top:40px;font-size:42px;">💕</div></div>',
                  1,
                )),
            ]),
          ]),
          l("div", id, [
            l("div", ld, [
              a[15] ||
                (a[15] = l(
                  "h2",
                  { class: "land-section-title" },
                  "Як працює система",
                  -1,
                )),
              a[16] ||
                (a[16] = l(
                  "p",
                  { class: "land-section-sub" },
                  " Простий процес під керівництвом людини, створений для ретельного підбору та серйозних намірів ",
                  -1,
                )),
              l("div", rd, [
                (y(),
                C(
                  ne,
                  null,
                  pe(o, (u) =>
                    l("div", { class: "land-how-card", key: u.title }, [
                      l("div", ad, [
                        (y(),
                        C(
                          "svg",
                          { viewBox: "0 0 24 24", innerHTML: u.icon },
                          null,
                          8,
                          ud,
                        )),
                      ]),
                      l("div", cd, b(u.title), 1),
                      l("p", dd, b(u.desc), 1),
                    ]),
                  ),
                  64,
                )),
              ]),
            ]),
          ]),
          l("div", fd, [
            l("div", pd, [
              a[20] ||
                (a[20] = l(
                  "h2",
                  { class: "land-section-title" },
                  "Оберіть свою роль",
                  -1,
                )),
              a[21] ||
                (a[21] = l(
                  "p",
                  { class: "land-section-sub" },
                  " Незалежно від того, чи шукаєте ви пару, хочете допомогти іншим або керувати платформою ",
                  -1,
                )),
              l("div", hd, [
                l(
                  "div",
                  {
                    class: "land-portal-card user-card",
                    onClick: a[8] || (a[8] = (u) => n("user")),
                  },
                  [
                    ...(a[17] ||
                      (a[17] = [
                        l("span", { class: "land-portal-emoji" }, "🎓", -1),
                        l("div", { class: "land-portal-name" }, "Студент", -1),
                        l(
                          "p",
                          { class: "land-portal-desc" },
                          " Знайдіть друзів або свою ідеальну пару в університеті. Заповніть профіль і дозвольте метчмейкерам зробити свою справу. ",
                          -1,
                        ),
                        l(
                          "button",
                          {
                            class: "land-portal-btn",
                            style: { background: "#0056b3" },
                          },
                          " Увійти як студент → ",
                          -1,
                        ),
                      ])),
                  ],
                ),
                l(
                  "div",
                  {
                    class: "land-portal-card mm-card",
                    onClick: a[9] || (a[9] = (u) => G(t).push("/mm-apply")),
                  },
                  [
                    ...(a[18] ||
                      (a[18] = [
                        l("span", { class: "land-portal-emoji" }, "💫", -1),
                        l(
                          "div",
                          { class: "land-portal-name" },
                          "Стати метчмейкером",
                          -1,
                        ),
                        l(
                          "p",
                          { class: "land-portal-desc" },
                          " Допоможіть створювати значущі зв'язки для студентів. Подайте заявку та дочекайтеся схвалення адміністратора. ",
                          -1,
                        ),
                        l(
                          "button",
                          {
                            class: "land-portal-btn",
                            style: { background: "#5b6fa8" },
                          },
                          " Подати заявку → ",
                          -1,
                        ),
                      ])),
                  ],
                ),
                l(
                  "div",
                  {
                    class: "land-portal-card admin-card",
                    onClick:
                      a[10] || (a[10] = (u) => G(t).push("/admin-choose")),
                  },
                  [
                    ...(a[19] ||
                      (a[19] = [
                        l("span", { class: "land-portal-emoji" }, "🛡️💕", -1),
                        l(
                          "div",
                          { class: "land-portal-name" },
                          "Адмін та Метчмейкер",
                          -1,
                        ),
                        l(
                          "p",
                          { class: "land-portal-desc" },
                          " Управління платформою та доступ для метчмейкерів. Оберіть свою роль на наступній сторінці. ",
                          -1,
                        ),
                        l(
                          "button",
                          {
                            class: "land-portal-btn",
                            style: { background: "#b05030" },
                          },
                          " Увійти → ",
                          -1,
                        ),
                      ])),
                  ],
                ),
              ]),
            ]),
          ]),
          l("div", gd, [
            l("div", vd, [
              a[23] ||
                (a[23] = l(
                  "h2",
                  { class: "land-section-title" },
                  "Часті питання (FAQ)",
                  -1,
                )),
              l("div", md, [
                (y(!0),
                C(
                  ne,
                  null,
                  pe(
                    i,
                    (u, d) => (
                      y(),
                      C("div", { class: "land-faq-item", key: d }, [
                        l(
                          "div",
                          {
                            class: "land-faq-q",
                            onClick: (c) => (u.open = !u.open),
                          },
                          [
                            Oe(b(u.q) + " ", 1),
                            (y(),
                            C(
                              "svg",
                              {
                                class: fe([
                                  "land-faq-chevron",
                                  { open: u.open },
                                ]),
                                viewBox: "0 0 24 24",
                              },
                              [
                                ...(a[22] ||
                                  (a[22] = [
                                    l("path", { d: "M6 9l6 6 6-6" }, null, -1),
                                  ])),
                              ],
                              2,
                            )),
                          ],
                          8,
                          bd,
                        ),
                        l(
                          "div",
                          { class: fe(["land-faq-a", { open: u.open }]) },
                          b(u.a),
                          3,
                        ),
                      ])
                    ),
                  ),
                  128,
                )),
              ]),
            ]),
          ]),
          a[24] ||
            (a[24] = qs(
              '<div id="contact" style="background:var(--lbg2);padding:48px;"><div style="max-width:600px;margin:0 auto;text-align:center;"><h2 style="font-family:&quot;DM Serif Display&quot;, serif;font-size:32px;color:var(--navy);letter-spacing:-0.6px;margin-bottom:10px;"> Зв&#39;язатися з нами </h2><p style="color:#4a5a7a;font-size:15px;margin-bottom:28px;"> Маєте запитання, проблему або хочете стати партнером? </p><div style="background:#fff;border-radius:14px;padding:28px 32px;border:1px solid rgba(0, 0, 0, 0.07);box-shadow:0 2px 16px rgba(26, 35, 64, 0.07);"><div style="display:flex;align-items:center;gap:14px;margin-bottom:16px;"><div style="width:42px;height:42px;border-radius:10px;background:#fff8cc;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;"> 📧 </div><div style="text-align:left;"><div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;color:#8a9ab8;margin-bottom:2px;"> Ел. пошта адміністратора </div><a href="mailto:admin@uni.edu" style="font-size:16px;font-weight:600;color:var(--navy);text-decoration:none;">admin@uni.edu</a></div></div><div style="display:flex;align-items:center;gap:14px;"><div style="width:42px;height:42px;border-radius:10px;background:#e6f2ff;display:flex;align-items:center;justify-content:center;font-size:20px;flex-shrink:0;"> 🛡️ </div><div style="text-align:left;"><div style="font-size:11px;font-weight:700;text-transform:uppercase;letter-spacing:0.5px;color:#8a9ab8;margin-bottom:2px;"> Підтримка та модерація </div><a href="mailto:support@unimatch.edu" style="font-size:16px;font-weight:600;color:var(--navy);text-decoration:none;">support@unimatch.edu</a></div></div></div></div></div><div class="land-footer"><div class="land-footer-logo" style="font-size:18px;"> Знайди своє <span style="color:var(--gold);">пітятко</span></div><div class="land-footer-sub"> Підбір пари студентам за допомогою людей · © 2026 Знайди своє пітятко </div></div>',
              2,
            )),
        ])
      );
    },
  },
  yd = {
    class: "login-screen",
    style: { background: "linear-gradient(145deg, #f0e8f5, #ddc8f0, #f7f5f0)" },
  },
  _d = {
    class: "login-box",
    style: { "max-width": "420px", "text-align": "center" },
  },
  wd = { style: { display: "flex", "flex-direction": "column", gap: "14px" } },
  kd = {
    __name: "AdminChooseView",
    setup(e) {
      const t = bt();
      return (n, s) => (
        y(),
        C("div", yd, [
          l("div", _d, [
            l(
              "div",
              {
                class: "back-link",
                style: { "justify-content": "center" },
                onClick: s[0] || (s[0] = (o) => G(t).push("/")),
              },
              " ← Назад до порталів ",
            ),
            s[9] ||
              (s[9] = l(
                "div",
                { style: { "font-size": "48px", margin: "10px 0 20px" } },
                "🛡️💕",
                -1,
              )),
            s[10] ||
              (s[10] = l(
                "div",
                { class: "login-title" },
                "Ким ви хочете увійти?",
                -1,
              )),
            s[11] ||
              (s[11] = l(
                "div",
                { class: "login-sub", style: { "margin-bottom": "32px" } },
                " Оберіть свою роль для продовження ",
                -1,
              )),
            l("div", wd, [
              l(
                "div",
                {
                  onClick: s[1] || (s[1] = (o) => G(t).push("/login/admin")),
                  style: {
                    border: "2px solid rgba(176, 80, 48, 0.25)",
                    "border-radius": "14px",
                    padding: "22px 20px",
                    cursor: "pointer",
                    transition: "all 0.25s",
                    background: "#fff",
                    "text-align": "left",
                    display: "flex",
                    "align-items": "center",
                    gap: "16px",
                  },
                  onMouseover:
                    s[2] ||
                    (s[2] = (o) => {
                      o.currentTarget.style.cssText +=
                        "border-color:#b05030;transform:translateY(-2px)";
                    }),
                  onMouseout:
                    s[3] ||
                    (s[3] = (o) => {
                      o.currentTarget.style.cssText +=
                        "border-color:rgba(176,80,48,0.25);transform:none";
                    }),
                },
                [
                  ...(s[7] ||
                    (s[7] = [
                      l(
                        "div",
                        {
                          style: {
                            width: "48px",
                            height: "48px",
                            "border-radius": "12px",
                            background: "#faeee8",
                            display: "flex",
                            "align-items": "center",
                            "justify-content": "center",
                            "font-size": "24px",
                            "flex-shrink": "0",
                          },
                        },
                        " 🛡️ ",
                        -1,
                      ),
                      l(
                        "div",
                        null,
                        [
                          l(
                            "div",
                            {
                              style: {
                                "font-weight": "700",
                                "font-size": "16px",
                                color: "var(--navy)",
                                "margin-bottom": "3px",
                              },
                            },
                            " Адміністратор ",
                          ),
                          l(
                            "div",
                            {
                              style: { "font-size": "13px", color: "#5a6a8a" },
                            },
                            " Управління платформою, користувачами та метчмейкерами ",
                          ),
                        ],
                        -1,
                      ),
                      l(
                        "div",
                        {
                          style: {
                            "margin-left": "auto",
                            color: "#b05030",
                            "font-size": "18px",
                          },
                        },
                        " → ",
                        -1,
                      ),
                    ])),
                ],
                32,
              ),
              l(
                "div",
                {
                  onClick:
                    s[4] || (s[4] = (o) => G(t).push("/login/matchmaker")),
                  style: {
                    border: "2px solid rgba(91, 111, 168, 0.25)",
                    "border-radius": "14px",
                    padding: "22px 20px",
                    cursor: "pointer",
                    transition: "all 0.25s",
                    background: "#fff",
                    "text-align": "left",
                    display: "flex",
                    "align-items": "center",
                    gap: "16px",
                  },
                  onMouseover:
                    s[5] ||
                    (s[5] = (o) => {
                      o.currentTarget.style.cssText +=
                        "border-color:#5b6fa8;transform:translateY(-2px)";
                    }),
                  onMouseout:
                    s[6] ||
                    (s[6] = (o) => {
                      o.currentTarget.style.cssText +=
                        "border-color:rgba(91,111,168,0.25);transform:none";
                    }),
                },
                [
                  ...(s[8] ||
                    (s[8] = [
                      l(
                        "div",
                        {
                          style: {
                            width: "48px",
                            height: "48px",
                            "border-radius": "12px",
                            background: "#e8edf8",
                            display: "flex",
                            "align-items": "center",
                            "justify-content": "center",
                            "font-size": "24px",
                            "flex-shrink": "0",
                          },
                        },
                        " 💕 ",
                        -1,
                      ),
                      l(
                        "div",
                        null,
                        [
                          l(
                            "div",
                            {
                              style: {
                                "font-weight": "700",
                                "font-size": "16px",
                                color: "var(--navy)",
                                "margin-bottom": "3px",
                              },
                            },
                            " Метчмейкер ",
                          ),
                          l(
                            "div",
                            {
                              style: { "font-size": "13px", color: "#5a6a8a" },
                            },
                            " Перегляд профілів та створення значущих пар ",
                          ),
                        ],
                        -1,
                      ),
                      l(
                        "div",
                        {
                          style: {
                            "margin-left": "auto",
                            color: "#5b6fa8",
                            "font-size": "18px",
                          },
                        },
                        " → ",
                        -1,
                      ),
                    ])),
                ],
                32,
              ),
            ]),
          ]),
        ])
      );
    },
  },
  Gt = Dl("match", () => {
    const e = W("friends"),
      t = W(null),
      n = W([
        {
          type: "block",
          text: "Admin blocked Luca M. for Harassment complaint",
          time: "09:14",
        },
        {
          type: "match",
          text: "Matchmaker Jordan Lee matched Alex J. & Maria K.",
          time: "08:55",
        },
        {
          type: "warn",
          text: "Admin suspended matchmaker Riley Fox: Inappropriate decline messages",
          time: "08:30",
        },
        {
          type: "reject",
          text: "Student Sam R. declined their match: Not compatible with my interests",
          time: "yesterday",
        },
      ]);
    function s(a, u) {
      n.value.unshift({
        type: a,
        text: u,
        time: new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        }),
      });
    }
    const o = [
      {
        name: "Бріла Катя",
        faculty: "Математики та цифрових технологій",
        year: "4-ий курс",
        avatar: "🥟",
        interests: ["Скелелазіння", "Шахи", "Аніме", "INFJ"],
        compat: 100,
        bio: "Моя релігія - чорні жарти.",
      },
    ];
    function i() {
      t.value = o[0];
    }
    function r() {
      t.value = null;
    }
    return {
      mode: e,
      matchedUser: t,
      activityLog: n,
      addLog: s,
      assignDemoMatch: i,
      clearMatch: r,
    };
  }),
  Cd = { class: "login-box" },
  $d = { class: "login-title" },
  Ad = { class: "login-sub" },
  Sd = { key: 0, class: "login-tabs" },
  Ed = { class: "fg" },
  Rd = ["placeholder"],
  Td = { class: "fg" },
  Od = { class: "fg" },
  Pd = { class: "fg" },
  Md = { class: "fg" },
  Id = { class: "fg" },
  Nd = { class: "fg" },
  jd = {
    __name: "LoginView",
    setup(e) {
      const t = Jc(),
        n = bt(),
        s = Tt(),
        o = Gt(),
        { showToast: i } = Lt(),
        r = he(() => t.params.role),
        a = W("reg"),
        u = it({ email: "", password: "" }),
        d = it({ name: "", email: "", password: "", faculty: "", year: "" }),
        c = [
          "Математики та цифрових технологій",
          "Інженерія",
          "Науки",
          "Мистецтво та гуманітарні науки",
          "Бізнес",
          "Медицина",
          "Право",
        ],
        f = [
          "1-й курс",
          "2-й курс",
          "3-й курс",
          "4-й курс",
          "Магістратура",
          "Аспірантура",
        ],
        h = he(() => ({ user: "🎓", matchmaker: "🔮", admin: "🛡️" })[r.value]),
        m = he(
          () =>
            ({
              user: "Портал студента",
              matchmaker: "Портал метчмейкера",
              admin: "Портал адміністратора",
            })[r.value],
        ),
        k = he(() =>
          r.value === "user"
            ? a.value === "reg"
              ? "Ласкаво просимо"
              : "З поверненням"
            : {
                matchmaker: "Вхід для метчмейкера",
                admin: "Доступ адміністратора",
              }[r.value],
        ),
        v = he(() =>
          r.value === "user"
            ? a.value === "reg"
              ? "Створіть акаунт, щоб знайти своїх людей"
              : "Увійдіть, щоб знайти своїх людей"
            : {
                matchmaker: "Створюйте зв'язки для студентів",
                admin: "Керуйте платформою та користувачами",
              }[r.value],
        );
      function E() {
        r.value === "user" ? n.push("/") : n.push("/admin-choose");
      }
      function S() {
        const M = s.login(u.email, u.password, r.value);
        if (!M.ok) {
          i(M.error);
          return;
        }
        ((o.mode = M.user.mode || "friends"),
          i(`Вітаємо, ${M.user.name.split(" ")[0]}! 👋`));
        const $ = {
          admin: "/admin",
          matchmaker: "/matchmaker",
          user: "/mode-select",
        };
        n.push($[M.user.role]);
      }
      function A() {
        if (!d.name || !d.email || !d.password || !d.faculty || !d.year) {
          i("⚠️ Заповніть усі поля");
          return;
        }
        const M = s.register(d);
        if (!M.ok) {
          i(M.error);
          return;
        }
        ((o.mode = "friends"),
          i("Акаунт створено! Вітаємо 🎉"),
          n.push("/mode-select"));
      }
      return (M, $) => (
        y(),
        C(
          "div",
          { class: fe(["login-screen", "login-bg-" + r.value]) },
          [
            l("div", Cd, [
              l("div", { class: "back-link", onClick: E }, "← Назад"),
              l(
                "div",
                { class: fe(["login-role-badge", "badge-" + r.value]) },
                [l("span", null, b(h.value), 1), Oe(" " + b(m.value), 1)],
                2,
              ),
              l("div", $d, b(k.value), 1),
              l("div", Ad, b(v.value), 1),
              r.value === "user"
                ? (y(),
                  C("div", Sd, [
                    l(
                      "button",
                      {
                        class: fe(["login-tab", { active: a.value === "in" }]),
                        onClick: $[0] || ($[0] = (z) => (a.value = "in")),
                      },
                      " Увійти ",
                      2,
                    ),
                    l(
                      "button",
                      {
                        class: fe(["login-tab", { active: a.value === "reg" }]),
                        onClick: $[1] || ($[1] = (z) => (a.value = "reg")),
                      },
                      " Реєстрація ",
                      2,
                    ),
                  ]))
                : X("", !0),
              a.value === "in" || r.value !== "user"
                ? (y(),
                  C(
                    ne,
                    { key: 1 },
                    [
                      l("div", Ed, [
                        $[9] || ($[9] = l("label", null, "Ел. пошта", -1)),
                        Te(
                          l(
                            "input",
                            {
                              "onUpdate:modelValue":
                                $[2] || ($[2] = (z) => (u.email = z)),
                              type: "email",
                              placeholder:
                                r.value === "admin"
                                  ? "admin@uni.edu"
                                  : "you@university.edu",
                            },
                            null,
                            8,
                            Rd,
                          ),
                          [[ze, u.email]],
                        ),
                      ]),
                      l("div", Td, [
                        $[10] || ($[10] = l("label", null, "Пароль", -1)),
                        Te(
                          l(
                            "input",
                            {
                              "onUpdate:modelValue":
                                $[3] || ($[3] = (z) => (u.password = z)),
                              type: "password",
                              placeholder: "••••••••",
                            },
                            null,
                            512,
                          ),
                          [[ze, u.password]],
                        ),
                      ]),
                      l(
                        "button",
                        { class: "btn btn-primary btn-full", onClick: S },
                        " Увійти → ",
                      ),
                    ],
                    64,
                  ))
                : X("", !0),
              a.value === "reg" && r.value === "user"
                ? (y(),
                  C(
                    ne,
                    { key: 2 },
                    [
                      l("div", Od, [
                        $[11] || ($[11] = l("label", null, "Повне ім'я", -1)),
                        Te(
                          l(
                            "input",
                            {
                              "onUpdate:modelValue":
                                $[4] || ($[4] = (z) => (d.name = z)),
                              placeholder: "Ваше ім'я",
                            },
                            null,
                            512,
                          ),
                          [[ze, d.name]],
                        ),
                      ]),
                      l("div", Pd, [
                        $[12] || ($[12] = l("label", null, "Ел. пошта", -1)),
                        Te(
                          l(
                            "input",
                            {
                              "onUpdate:modelValue":
                                $[5] || ($[5] = (z) => (d.email = z)),
                              type: "email",
                              placeholder: "you@university.edu",
                            },
                            null,
                            512,
                          ),
                          [[ze, d.email]],
                        ),
                      ]),
                      l("div", Md, [
                        $[13] || ($[13] = l("label", null, "Пароль", -1)),
                        Te(
                          l(
                            "input",
                            {
                              "onUpdate:modelValue":
                                $[6] || ($[6] = (z) => (d.password = z)),
                              type: "password",
                              placeholder: "Мін. 6 символів",
                            },
                            null,
                            512,
                          ),
                          [[ze, d.password]],
                        ),
                      ]),
                      l("div", Id, [
                        $[15] || ($[15] = l("label", null, "Факультет", -1)),
                        Te(
                          l(
                            "select",
                            {
                              "onUpdate:modelValue":
                                $[7] || ($[7] = (z) => (d.faculty = z)),
                            },
                            [
                              $[14] ||
                                ($[14] = l(
                                  "option",
                                  { value: "" },
                                  "Оберіть факультет",
                                  -1,
                                )),
                              (y(),
                              C(
                                ne,
                                null,
                                pe(c, (z) => l("option", { key: z }, b(z), 1)),
                                64,
                              )),
                            ],
                            512,
                          ),
                          [[Js, d.faculty]],
                        ),
                      ]),
                      l("div", Nd, [
                        $[17] || ($[17] = l("label", null, "Курс", -1)),
                        Te(
                          l(
                            "select",
                            {
                              "onUpdate:modelValue":
                                $[8] || ($[8] = (z) => (d.year = z)),
                            },
                            [
                              $[16] ||
                                ($[16] = l(
                                  "option",
                                  { value: "" },
                                  "Оберіть курс",
                                  -1,
                                )),
                              (y(),
                              C(
                                ne,
                                null,
                                pe(f, (z) => l("option", { key: z }, b(z), 1)),
                                64,
                              )),
                            ],
                            512,
                          ),
                          [[Js, d.year]],
                        ),
                      ]),
                      l(
                        "button",
                        { class: "btn btn-primary btn-full", onClick: A },
                        " Створити акаунт → ",
                      ),
                    ],
                    64,
                  ))
                : X("", !0),
            ]),
          ],
          2,
        )
      );
    },
  },
  zd = { class: "login-screen login-bg-matchmaker" },
  Ld = { class: "login-box", style: { "max-width": "460px" } },
  Dd = { key: 0, style: { "text-align": "center", padding: "20px 0" } },
  Vd = {
    style: {
      color: "var(--text2)",
      "font-size": "14px",
      "line-height": "1.65",
      "margin-bottom": "20px",
    },
  },
  Ud = { key: 1 },
  Fd = { class: "fg", style: { "margin-top": "20px" } },
  Bd = { class: "fg" },
  Hd = { class: "fg" },
  Kd = { class: "fg" },
  qd = { class: "fg" },
  Gd = ["disabled"],
  Wd = {
    __name: "MMApplyView",
    setup(e) {
      const t = bt(),
        n = Tt(),
        { showToast: s } = Lt(),
        o = W(!1),
        i = it({ name: "", email: "", faculty: "", year: "", motivation: "" });
      function r() {
        (n.applyMatchmaker({ ...i }),
          (o.value = !0),
          s("Заявку надіслано! ✅"));
      }
      return (a, u) => (
        y(),
        C("div", zd, [
          l("div", Ld, [
            l(
              "div",
              {
                class: "back-link",
                onClick: u[0] || (u[0] = (d) => G(t).push("/")),
              },
              "← Назад до порталів",
            ),
            u[20] ||
              (u[20] = l(
                "div",
                { class: "login-role-badge badge-matchmaker" },
                [l("span", null, "💫"), Oe(" Заявка на метчмейкера ")],
                -1,
              )),
            o.value
              ? (y(),
                C("div", Dd, [
                  u[8] ||
                    (u[8] = l(
                      "div",
                      {
                        style: { "font-size": "48px", "margin-bottom": "16px" },
                      },
                      "✅",
                      -1,
                    )),
                  u[9] || (u[9] = l("h2", null, "Заявку надіслано!", -1)),
                  l("p", Vd, [
                    u[6] ||
                      (u[6] = Oe(
                        " Ваша заявка розглядається нашою командою адміністраторів. Ви отримаєте електронного листа на ",
                        -1,
                      )),
                    l("strong", null, b(i.email), 1),
                    u[7] || (u[7] = Oe(" після схвалення. ", -1)),
                  ]),
                  u[10] ||
                    (u[10] = l(
                      "p",
                      { style: { "font-size": "13px", color: "var(--text3)" } },
                      [
                        Oe(" Вже схвалено? Використайте "),
                        l("strong", null, "Вхід для метчмейкера"),
                        Oe(". "),
                      ],
                      -1,
                    )),
                ]))
              : (y(),
                C("div", Ud, [
                  u[17] ||
                    (u[17] = l(
                      "div",
                      { class: "login-title" },
                      "Подати заявку на метчмейкера",
                      -1,
                    )),
                  u[18] ||
                    (u[18] = l(
                      "div",
                      { class: "login-sub" },
                      " Розкажіть про себе — адміністратори розглядають усі заявки ",
                      -1,
                    )),
                  l("div", Fd, [
                    u[11] || (u[11] = l("label", null, "Повне ім'я", -1)),
                    Te(
                      l(
                        "input",
                        {
                          "onUpdate:modelValue":
                            u[1] || (u[1] = (d) => (i.name = d)),
                          placeholder: "Ваше повне ім'я",
                        },
                        null,
                        512,
                      ),
                      [[ze, i.name]],
                    ),
                  ]),
                  l("div", Bd, [
                    u[12] ||
                      (u[12] = l(
                        "label",
                        null,
                        "Університетська ел. пошта",
                        -1,
                      )),
                    Te(
                      l(
                        "input",
                        {
                          "onUpdate:modelValue":
                            u[2] || (u[2] = (d) => (i.email = d)),
                          type: "email",
                          placeholder: "you@university.edu",
                        },
                        null,
                        512,
                      ),
                      [[ze, i.email]],
                    ),
                  ]),
                  l("div", Hd, [
                    u[13] ||
                      (u[13] = l("label", null, "Факультет / Кафедра", -1)),
                    Te(
                      l(
                        "input",
                        {
                          "onUpdate:modelValue":
                            u[3] || (u[3] = (d) => (i.faculty = d)),
                          placeholder: "напр., Психологія, Соціологія…",
                        },
                        null,
                        512,
                      ),
                      [[ze, i.faculty]],
                    ),
                  ]),
                  l("div", Kd, [
                    u[15] || (u[15] = l("label", null, "Курс навчання", -1)),
                    Te(
                      l(
                        "select",
                        {
                          "onUpdate:modelValue":
                            u[4] || (u[4] = (d) => (i.year = d)),
                        },
                        [
                          u[14] ||
                            (u[14] = l(
                              "option",
                              { value: "" },
                              "Оберіть курс",
                              -1,
                            )),
                          (y(),
                          C(
                            ne,
                            null,
                            pe(
                              [
                                "2-й курс",
                                "3-й курс",
                                "4-й курс",
                                "Магістратура",
                                "Аспірантура",
                                "Співробітник",
                              ],
                              (d) => l("option", { key: d }, b(d), 1),
                            ),
                            64,
                          )),
                        ],
                        512,
                      ),
                      [[Js, i.year]],
                    ),
                  ]),
                  l("div", qd, [
                    u[16] ||
                      (u[16] = l(
                        "label",
                        null,
                        "Чому ви хочете стати метчмейкером?",
                        -1,
                      )),
                    Te(
                      l(
                        "textarea",
                        {
                          "onUpdate:modelValue":
                            u[5] || (u[5] = (d) => (i.motivation = d)),
                          placeholder:
                            "Розкажіть про свою мотивацію, релевантний досвід або навички…",
                          style: { "min-height": "90px" },
                        },
                        null,
                        512,
                      ),
                      [[ze, i.motivation]],
                    ),
                  ]),
                  l(
                    "button",
                    {
                      class: "btn btn-primary btn-full",
                      disabled:
                        !i.name ||
                        !i.email ||
                        !i.faculty ||
                        !i.year ||
                        !i.motivation,
                      onClick: r,
                    },
                    " Надіслати заявку → ",
                    8,
                    Gd,
                  ),
                  u[19] ||
                    (u[19] = l(
                      "p",
                      {
                        style: {
                          "text-align": "center",
                          "margin-top": "14px",
                          "font-size": "13px",
                          color: "var(--text2)",
                        },
                      },
                      [
                        Oe(" Вже схвалено? Використайте "),
                        l("strong", null, "Вхід для метчмейкера"),
                        Oe(". "),
                      ],
                      -1,
                    )),
                ])),
          ]),
        ])
      );
    },
  },
  Jd = { class: "topbar" },
  Yd = { class: "tnav" },
  un = {
    __name: "AppTopbar",
    props: {
      user: { type: Object, default: null },
      route: { type: String, default: "" },
    },
    emits: ["go", "logout"],
    setup(e) {
      const t = e,
        n = he(() =>
          t.user
            ? t.user.role === "user"
              ? "🎓"
              : t.user.role === "matchmaker"
                ? "🔮"
                : "🛡️"
            : "",
        );
      return (s, o) => {
        var i, r, a, u, d, c, f;
        return (
          y(),
          C("nav", Jd, [
            o[5] ||
              (o[5] = l(
                "div",
                { class: "tlogo" },
                [
                  Oe(" Знайди своє "),
                  l("span", { style: { color: "#ffd700" } }, "пітятко"),
                ],
                -1,
              )),
            l("div", Yd, [
              l(
                "span",
                {
                  class: fe([
                    "role-chip",
                    "chip-" + ((i = e.user) == null ? void 0 : i.role),
                  ]),
                },
                b(n.value) +
                  " " +
                  b(
                    (u =
                      (a = (r = e.user) == null ? void 0 : r.name) == null
                        ? void 0
                        : a.split(" ")) == null
                      ? void 0
                      : u[0],
                  ),
                3,
              ),
              ((d = e.user) == null ? void 0 : d.role) === "user"
                ? (y(),
                  C(
                    ne,
                    { key: 0 },
                    [
                      l(
                        "button",
                        {
                          class: fe([
                            "tnav-pill",
                            { active: e.route === "matches" },
                          ]),
                          onClick:
                            o[0] || (o[0] = (h) => s.$emit("go", "matches")),
                        },
                        " Пари ",
                        2,
                      ),
                      l(
                        "button",
                        {
                          class: fe([
                            "tnav-pill",
                            { active: e.route === "waiting" },
                          ]),
                          onClick:
                            o[1] || (o[1] = (h) => s.$emit("go", "waiting")),
                        },
                        " Кімната очікування ",
                        2,
                      ),
                    ],
                    64,
                  ))
                : X("", !0),
              ((c = e.user) == null ? void 0 : c.role) === "matchmaker"
                ? (y(),
                  C(
                    "button",
                    {
                      key: 1,
                      class: fe([
                        "tnav-pill",
                        { active: e.route === "matchmaker" },
                      ]),
                      onClick:
                        o[2] || (o[2] = (h) => s.$emit("go", "matchmaker")),
                    },
                    " Панель керування ",
                    2,
                  ))
                : X("", !0),
              ((f = e.user) == null ? void 0 : f.role) === "admin"
                ? (y(),
                  C(
                    "button",
                    {
                      key: 2,
                      class: fe(["tnav-pill", { active: e.route === "admin" }]),
                      onClick: o[3] || (o[3] = (h) => s.$emit("go", "admin")),
                    },
                    " Панель адміна ",
                    2,
                  ))
                : X("", !0),
              l(
                "button",
                {
                  class: "tnav-pill",
                  style: { color: "#c0392b" },
                  onClick: o[4] || (o[4] = (h) => s.$emit("logout")),
                },
                " Вийти ",
              ),
            ]),
          ])
        );
      };
    },
  },
  Qd = ["data-mode"],
  Xd = { class: "page" },
  Zd = { class: "hero" },
  ef = { class: "card" },
  tf = { class: "mode-grid" },
  nf = ["disabled"],
  sf = {
    __name: "ModeSelectView",
    setup(e) {
      const t = bt(),
        n = Tt(),
        s = Gt(),
        o = he(() => {
          var r, a, u;
          return (
            ((u =
              (a = (r = n.currentUser) == null ? void 0 : r.name) == null
                ? void 0
                : a.split(" ")) == null
              ? void 0
              : u[0]) ?? ""
          );
        });
      function i() {
        (n.logout(), t.push("/"));
      }
      return (r, a) => (
        y(),
        C(
          "div",
          { class: "app-shell", "data-mode": G(s).mode },
          [
            Pe(
              un,
              {
                user: G(n).currentUser,
                route: "mode-select",
                onGo: a[0] || (a[0] = (u) => G(t).push("/" + u)),
                onLogout: i,
              },
              null,
              8,
              ["user"],
            ),
            l("div", Xd, [
              l("div", Zd, [
                a[4] || (a[4] = l("div", { class: "hero-em" }, "👋", -1)),
                l("h1", null, "Привіт, " + b(o.value) + "!", 1),
                a[5] ||
                  (a[5] = l("p", null, "Що ви шукаєте в університеті?", -1)),
              ]),
              l("div", ef, [
                a[8] || (a[8] = l("h2", null, "Оберіть свій шлях", -1)),
                a[9] ||
                  (a[9] = l(
                    "p",
                    null,
                    " Це змінить усю атмосферу додатку — кольори, запитання, підбір пар. ",
                    -1,
                  )),
                l("div", tf, [
                  l(
                    "div",
                    {
                      class: fe([
                        "mode-card",
                        { sel: G(s).mode === "friends" },
                      ]),
                      onClick: a[1] || (a[1] = (u) => (G(s).mode = "friends")),
                    },
                    [
                      ...(a[6] ||
                        (a[6] = [
                          l("div", { class: "micon" }, "🤝", -1),
                          l("h3", null, "Друзі", -1),
                          l(
                            "p",
                            { style: { margin: "0", "font-size": "12px" } },
                            " Партнери для навчання, компанія для відпочинку та пригод ",
                            -1,
                          ),
                        ])),
                    ],
                    2,
                  ),
                  l(
                    "div",
                    {
                      class: fe([
                        "mode-card",
                        { sel: G(s).mode === "romance" },
                      ]),
                      onClick: a[2] || (a[2] = (u) => (G(s).mode = "romance")),
                    },
                    [
                      ...(a[7] ||
                        (a[7] = [
                          l("div", { class: "micon" }, "💕", -1),
                          l("h3", null, "Романтика", -1),
                          l(
                            "p",
                            { style: { margin: "0", "font-size": "12px" } },
                            " Знайдіть особливу людину, щоб ділитися життєвими моментами ",
                            -1,
                          ),
                        ])),
                    ],
                    2,
                  ),
                ]),
                l(
                  "button",
                  {
                    class: "btn btn-primary btn-full",
                    disabled: !G(s).mode,
                    onClick: a[3] || (a[3] = (u) => G(t).push("/survey")),
                  },
                  " Продовжити → Заповнити анкету ",
                  8,
                  nf,
                ),
              ]),
            ]),
          ],
          8,
          Qd,
        )
      );
    },
  },
  of = ["data-mode"],
  lf = { class: "page" },
  rf = { class: "hero" },
  af = { class: "hero-em" },
  uf = { class: "card" },
  cf = { class: "step-ind" },
  df = { class: "prog-bar" },
  ff = { key: 0, class: "opt-grid" },
  pf = ["onClick"],
  hf = { key: 1, class: "opt-grid" },
  gf = ["onClick"],
  vf = { key: 2, class: "rating-row" },
  mf = ["onClick"],
  bf = {
    style: {
      "font-size": "12px",
      color: "var(--text2)",
      "align-self": "center",
      "margin-left": "8px",
    },
  },
  xf = { key: 3, style: { "margin-top": "10px" } },
  yf = ["placeholder"],
  _f = { class: "snav" },
  wf = ["disabled"],
  kf = ["disabled"],
  Cf = {
    __name: "SurveyView",
    setup(e) {
      const t = bt(),
        n = Tt(),
        s = Gt(),
        { showToast: o } = Lt(),
        i = W(0),
        r = it({}),
        a = [
          {
            q: "Як би ви себе описали?",
            hint: "Оберіть найбільш підходящий варіант",
            type: "choice",
            opts: [
              "Інтроверт",
              "Екстраверт",
              "Амбіверт",
              "Залежить від настрою",
            ],
          },
          {
            q: "Основні інтереси?",
            hint: "Оберіть усі відповідні",
            type: "multi",
            opts: [
              "Спорт",
              "Музика",
              "Ігри",
              "Мистецтво",
              "Програмування",
              "Кулінарія",
              "Подорожі",
              "Читання",
            ],
          },
          {
            q: "Ідеальний вільний час?",
            hint: "",
            type: "choice",
            opts: [
              "Надворі",
              "Вдома/у приміщенні",
              "Соціальні заходи",
              "Дослідження міста",
            ],
          },
          {
            q: "Наскільки ви зосереджені на навчанні?",
            hint: "",
            type: "rating",
            scale: "1 низько → 5 високо",
          },
          {
            q: "Звички до навчання?",
            hint: "",
            type: "choice",
            opts: [
              "Рання пташка",
              "Сова",
              "Гнучкий графік",
              "Вчу в останній момент",
            ],
          },
          {
            q: "Біографія одним реченням",
            hint: "Відображатиметься у вашому профілі",
            type: "text",
            ph: "напр., Люблю каву та машинне навчання...",
          },
        ],
        u = he(() => {
          const v = r[i.value],
            E = a[i.value];
          return v == null
            ? !1
            : E.type === "multi"
              ? Array.isArray(v) && v.length > 0
              : E.type === "text"
                ? typeof v == "string" && v.trim().length > 0
                : !0;
        });
      function d(v, E) {
        r[v] = E;
      }
      function c(v, E) {
        r[v] = E;
      }
      function f(v, E) {
        r[v] || (r[v] = []);
        const S = r[v],
          A = S.indexOf(E);
        A > -1 ? S.splice(A, 1) : S.push(E);
      }
      function h() {
        i.value < a.length - 1 ? i.value++ : m();
      }
      function m() {
        (n.currentUser && (n.currentUser.status = "waiting"),
          o("Анкету надіслано! 🎉"),
          t.push("/waiting"));
      }
      function k() {
        (n.logout(), t.push("/"));
      }
      return (v, E) => (
        y(),
        C(
          "div",
          { class: "app-shell", "data-mode": G(s).mode },
          [
            Pe(
              un,
              {
                user: G(n).currentUser,
                route: "survey",
                onGo: E[0] || (E[0] = (S) => G(t).push("/" + S)),
                onLogout: k,
              },
              null,
              8,
              ["user"],
            ),
            l("div", lf, [
              l("div", rf, [
                l("div", af, b(G(s).mode === "romance" ? "💕" : "🤝"), 1),
                E[3] || (E[3] = l("h1", null, "Розкажіть про себе", -1)),
                E[4] ||
                  (E[4] = l("p", null, "Чесні відповіді = кращі збіги.", -1)),
              ]),
              l("div", uf, [
                l("div", cf, "Крок " + b(i.value + 1) + " з " + b(a.length), 1),
                l("div", df, [
                  l(
                    "div",
                    {
                      class: "prog-fill",
                      style: ae({
                        width: ((i.value + 1) / a.length) * 100 + "%",
                      }),
                    },
                    null,
                    4,
                  ),
                ]),
                (y(),
                C("div", { key: i.value }, [
                  l("h3", null, b(a[i.value].q), 1),
                  l("p", null, b(a[i.value].hint), 1),
                  a[i.value].type === "choice"
                    ? (y(),
                      C("div", ff, [
                        (y(!0),
                        C(
                          ne,
                          null,
                          pe(
                            a[i.value].opts,
                            (S) => (
                              y(),
                              C(
                                "button",
                                {
                                  key: S,
                                  class: fe([
                                    "opt-btn",
                                    { sel: r[i.value] === S },
                                  ]),
                                  onClick: (A) => d(i.value, S),
                                },
                                b(S),
                                11,
                                pf,
                              )
                            ),
                          ),
                          128,
                        )),
                      ]))
                    : X("", !0),
                  a[i.value].type === "multi"
                    ? (y(),
                      C("div", hf, [
                        (y(!0),
                        C(
                          ne,
                          null,
                          pe(
                            a[i.value].opts,
                            (S) => (
                              y(),
                              C(
                                "button",
                                {
                                  key: S,
                                  class: fe([
                                    "opt-btn",
                                    { sel: (r[i.value] || []).includes(S) },
                                  ]),
                                  onClick: (A) => f(i.value, S),
                                },
                                b(S),
                                11,
                                gf,
                              )
                            ),
                          ),
                          128,
                        )),
                      ]))
                    : X("", !0),
                  a[i.value].type === "rating"
                    ? (y(),
                      C("div", vf, [
                        (y(),
                        C(
                          ne,
                          null,
                          pe(5, (S) =>
                            l(
                              "button",
                              {
                                key: S,
                                class: fe(["rb", { sel: r[i.value] === S }]),
                                onClick: (A) => c(i.value, S),
                              },
                              b(S),
                              11,
                              mf,
                            ),
                          ),
                          64,
                        )),
                        l("span", bf, b(a[i.value].scale), 1),
                      ]))
                    : X("", !0),
                  a[i.value].type === "text"
                    ? (y(),
                      C("div", xf, [
                        Te(
                          l(
                            "input",
                            {
                              type: "text",
                              "onUpdate:modelValue":
                                E[1] || (E[1] = (S) => (r[i.value] = S)),
                              placeholder: a[i.value].ph,
                            },
                            null,
                            8,
                            yf,
                          ),
                          [[ze, r[i.value]]],
                        ),
                      ]))
                    : X("", !0),
                ])),
                l("div", _f, [
                  l(
                    "button",
                    {
                      class: "btn btn-ghost",
                      disabled: i.value === 0,
                      onClick: E[2] || (E[2] = (S) => i.value--),
                    },
                    " ← Назад ",
                    8,
                    wf,
                  ),
                  l(
                    "button",
                    {
                      class: "btn btn-primary",
                      disabled: !u.value,
                      onClick: h,
                    },
                    b(i.value < a.length - 1 ? "Далі →" : "Надіслати ✓"),
                    9,
                    kf,
                  ),
                ]),
              ]),
            ]),
          ],
          8,
          of,
        )
      );
    },
  },
  $f = {
    INTJ: {
      emoji: "🏰",
      title: "Архітектор",
      desc: "Стратегічні та приховані мислителі, які планують на довгострокову перспективу.",
      traits: ["Стратегічний", "Незалежний", "Рішучий", "Закритий"],
    },
    INTP: {
      emoji: "🔬",
      title: "Логік",
      desc: "Винахідливі мислителі, які люблять теорії, системи та абстрактні ідеї.",
      traits: ["Допитливий", "Логічний", "Об'єктивний", "Стриманий"],
    },
    ENTJ: {
      emoji: "👑",
      title: "Командир",
      desc: "Сміливі природжені лідери, прямолінійні та націлені на досягнення.",
      traits: ["Сміливий", "Амбітний", "Рішучий", "Лідер"],
    },
    ENTP: {
      emoji: "🎭",
      title: "Полеміст",
      desc: "Кмітливі генератори ідей, які обожнюють інтелектуальні спаринги.",
      traits: ["Розумний", "Любить дебати", "Спонтанний", "Винахідливий"],
    },
    INFJ: {
      emoji: "🌙",
      title: "Адвокат",
      desc: "Ідеалістичні та емпатичні, з баченням кращого світу.",
      traits: ["Емпатичний", "Принциповий", "Далекоглядний", "Закритий"],
    },
    INFP: {
      emoji: "🌸",
      title: "Посередник",
      desc: "Творчі, ідеалістичні, керуються власними цінностями.",
      traits: ["Ідеаліст", "Творчий", "Турботливий", "Відкритий"],
    },
    ENFJ: {
      emoji: "🌟",
      title: "Протагоніст",
      desc: "Харизматичні лідери, які мотивують інших і глибоко співчувають.",
      traits: ["Харизматичний", "Емпатичний", "Природжений лідер", "Теплий"],
    },
    ENFP: {
      emoji: "🦋",
      title: "Борець",
      desc: "Сповнені ентузіазму, творчі та товариські вільні духи.",
      traits: ["Ентузіаст", "Творчий", "Товариський", "З багатою уявою"],
    },
    ISTJ: {
      emoji: "📚",
      title: "Логіст",
      desc: "Відповідальні особистості, що спираються на факти та цінують чесність.",
      traits: ["Надійний", "Ретельний", "Чесний", "Сумлінний"],
    },
    ISFJ: {
      emoji: "🛡️",
      title: "Захисник",
      desc: "Теплі та віддані захисники, які завжди підтримують інших.",
      traits: ["Теплий", "Лояльний", "Підтримуючий", "Терплячий"],
    },
    ESTJ: {
      emoji: "⚙️",
      title: "Керівник",
      desc: "Відмінні організатори, які ефективно керують людьми.",
      traits: ["Організований", "Лояльний", "Практичний", "Прямолінійний"],
    },
    ESFJ: {
      emoji: "🏡",
      title: "Консул",
      desc: "Турботливі та соціальні — люблять об'єднувати людей.",
      traits: ["Турботливий", "Соціальний", "Лояльний", "Практичний"],
    },
    ISTP: {
      emoji: "🔧",
      title: "Віртуоз",
      desc: "Майстри практичних інструментів, які люблять досліджувати на практиці.",
      traits: ["Аналітичний", "Практичний", "Стриманий", "Спонтанний"],
    },
    ISFP: {
      emoji: "🎨",
      title: "Мандрівник",
      desc: "Гнучкі та чарівні митці, завжди готові до досліджень.",
      traits: ["Митець", "М'який", "Допитливий", "Спонтанний"],
    },
    ESTP: {
      emoji: "⚡",
      title: "Підприємець",
      desc: "Розумні, енергійні, прямолінійні — люблять жити на повну.",
      traits: ["Сміливий", "Енергійний", "Проникливий", "Прямолінійний"],
    },
    ESFP: {
      emoji: "🎉",
      title: "Артист",
      desc: "Спонтанні та сповнені ентузіазму — з ними ніколи не буває нудно.",
      traits: ["Спонтанний", "Енергійний", "Веселий", "Сміливий"],
    },
  },
  hn = [
    {
      q: "На вечірці ви зазвичай...",
      opts: [
        {
          label: "🗣️ Спілкуєтесь з багатьма людьми, включаючи незнайомців",
          val: "E",
        },
        {
          label: "🤫 Тримаєтесь поруч із кількома добре знайомими людьми",
          val: "I",
        },
      ],
    },
    {
      q: "Вирішуючи проблему, ви віддаєте перевагу...",
      opts: [
        {
          label: "🔍 Зосереджуватися на конкретних фактах і деталях",
          val: "S",
        },
        { label: "💡 Думати про закономірності та загальну картину", val: "N" },
      ],
    },
    {
      q: "Приймаючи рішення, ви зазвичай...",
      opts: [
        {
          label: "⚖️ Керуєтесь логікою та об'єктивними міркуваннями",
          val: "T",
        },
        { label: "❤️ Враховуєте почуття та цінності людей", val: "F" },
      ],
    },
    {
      q: "Ваше повсякденне життя переважно...",
      opts: [
        { label: "📅 Заплановане та структуроване", val: "J" },
        { label: "🌊 Гнучке та спонтанне", val: "P" },
      ],
    },
    {
      q: "Після насиченого спілкуванням дня ви відчуваєте...",
      opts: [
        { label: "⚡ Приплив енергії та бажання продовжувати", val: "E" },
        { label: "😴 Виснаження та потребу в часі наодинці", val: "I" },
      ],
    },
    {
      q: "Ви більше довіряєте...",
      opts: [
        {
          label: "👁️ Тому, що можете безпосередньо побачити та відчути",
          val: "S",
        },
        { label: "🔮 Своїй інтуїції та внутрішньому чуттю", val: "N" },
      ],
    },
    {
      q: "Під час суперечки для вас головне...",
      opts: [
        { label: "📐 Бути справедливим і послідовним", val: "T" },
        { label: "🤝 Зберегти гармонію", val: "F" },
      ],
    },
    {
      q: "Ви працюєте найкраще, коли...",
      opts: [
        { label: "✅ Є чіткий дедлайн і план", val: "J" },
        { label: "🎲 Можете розбиратися по ходу справи", val: "P" },
      ],
    },
  ],
  Af = ["data-mode"],
  Sf = { class: "page" },
  Ef = { class: "tcenter", style: { padding: "28px 0" } },
  Rf = { class: "spin" },
  Tf = {
    class: "card",
    style: { "max-width": "560px", margin: "0 auto 20px" },
  },
  Of = {
    style: {
      display: "flex",
      "align-items": "center",
      gap: "10px",
      "margin-bottom": "6px",
    },
  },
  Pf = {
    key: 0,
    style: {
      background: "var(--ac2)",
      color: "var(--ac)",
      "font-weight": "700",
      "font-size": "13px",
      padding: "3px 10px",
      "border-radius": "20px",
      border: "1px solid var(--ac3)",
    },
  },
  Mf = {
    key: 0,
    style: {
      "font-size": "13px",
      color: "var(--text2)",
      "margin-bottom": "18px",
    },
  },
  If = { key: 1, style: { "text-align": "center", padding: "16px 0" } },
  Nf = { style: { "font-size": "48px", "margin-bottom": "10px" } },
  jf = {
    style: {
      "font-size": "22px",
      "font-weight": "800",
      color: "var(--navy)",
      "letter-spacing": "1px",
    },
  },
  zf = {
    style: {
      "font-size": "15px",
      "font-weight": "600",
      color: "var(--ac)",
      margin: "4px 0 8px",
    },
  },
  Lf = {
    style: {
      "font-size": "13px",
      color: "var(--text2)",
      "line-height": "1.6",
      "margin-bottom": "14px",
    },
  },
  Df = {
    style: {
      display: "flex",
      "flex-wrap": "wrap",
      gap: "6px",
      "justify-content": "center",
      "margin-bottom": "14px",
    },
  },
  Vf = { key: 2 },
  Uf = {
    style: {
      display: "flex",
      "justify-content": "space-between",
      "align-items": "center",
      "margin-bottom": "14px",
    },
  },
  Ff = { style: { "font-size": "12px", color: "var(--text2)" } },
  Bf = {
    style: {
      background: "var(--border2)",
      "border-radius": "10px",
      height: "6px",
      width: "140px",
      overflow: "hidden",
    },
  },
  Hf = {
    style: {
      "font-size": "16px",
      "font-weight": "600",
      color: "var(--navy)",
      "margin-bottom": "16px",
      "line-height": "1.4",
    },
  },
  Kf = { style: { display: "flex", "flex-direction": "column", gap: "9px" } },
  qf = ["onClick"],
  Gf = { style: { "text-align": "center", "margin-top": "14px" } },
  Wf = { class: "game-area" },
  Jf = { class: "emgrid" },
  Yf = ["onClick"],
  Qf = {
    style: {
      "font-size": "12px",
      color: "var(--text2)",
      "margin-top": "10px",
      "text-align": "center",
    },
  },
  Xf = { key: 0, class: "card tcenter" },
  Zf = {
    __name: "WaitingView",
    setup(e) {
      const t = bt(),
        n = Tt(),
        s = Gt(),
        { showToast: o } = Lt();
      function i() {
        (n.logout(), t.push("/"));
      }
      const r = W(0),
        a = W([]),
        u = W(null),
        d = he(() => (u.value ? $f[u.value] : null));
      function c(M) {
        if (((a.value[r.value] = M), r.value < hn.length - 1)) r.value++;
        else {
          const $ = (V) => a.value.filter((oe) => oe === V).length,
            z = $("E") >= $("I") ? "E" : "I",
            ue = $("S") >= $("N") ? "S" : "N",
            q = $("T") >= $("F") ? "T" : "F",
            H = $("J") >= $("P") ? "J" : "P";
          ((u.value = z + ue + q + H), o(`🧠 Ваш тип: ${u.value}!`));
        }
      }
      function f() {
        ((u.value = null), (r.value = 0), (a.value = []));
      }
      const h = ["🌟", "🦊", "🎨", "🎵", "🏄", "🍕", "🌈", "🦋"],
        m = W([]),
        k = W([]),
        v = W([]),
        E = W(0);
      function S() {
        ((m.value = [...h, ...h]
          .sort(() => Math.random() - 0.5)
          .map((M, $) => ({ e: M, i: $ }))),
          (k.value = []),
          (v.value = []),
          (E.value = 0));
      }
      S();
      function A(M) {
        if (
          !(
            k.value.includes(M) ||
            v.value.includes(M) ||
            k.value.length === 2
          ) &&
          ((k.value = [...k.value, M]), k.value.length === 2)
        ) {
          E.value++;
          const [$, z] = k.value;
          m.value[$].e === m.value[z].e
            ? ((v.value = [...v.value, $, z]),
              (k.value = []),
              v.value.length === m.value.length && o("🎉 Усі пари знайдено!"))
            : setTimeout(() => {
                k.value = [];
              }, 900);
        }
      }
      return (M, $) => {
        var z, ue, q, H;
        return (
          y(),
          C(
            "div",
            { class: "app-shell", "data-mode": G(s).mode },
            [
              Pe(
                un,
                {
                  user: G(n).currentUser,
                  route: "waiting",
                  onGo: $[0] || ($[0] = (V) => G(t).push("/" + V)),
                  onLogout: i,
                },
                null,
                8,
                ["user"],
              ),
              l("div", Sf, [
                l("div", Ef, [
                  l("div", Rf, b(G(s).mode === "romance" ? "💕" : "🔍"), 1),
                  $[3] ||
                    ($[3] = qs(
                      '<h1 style="margin-top:14px;">Шукаємо вашу пару</h1><p>Метчмейкери творять магію. Пограйте, поки чекаєте!</p><div class="dots"><div class="dot"></div><div class="dot"></div><div class="dot"></div></div>',
                      3,
                    )),
                ]),
                l("div", Tf, [
                  l("div", Of, [
                    $[4] ||
                      ($[4] = l(
                        "span",
                        { style: { "font-size": "22px" } },
                        "🧠",
                        -1,
                      )),
                    $[5] ||
                      ($[5] = l(
                        "h2",
                        { style: { margin: "0" } },
                        "Особистісний тест",
                        -1,
                      )),
                    u.value ? (y(), C("span", Pf, b(u.value), 1)) : X("", !0),
                  ]),
                  u.value
                    ? X("", !0)
                    : (y(),
                      C(
                        "p",
                        Mf,
                        " Дайте відповіді на 8 коротких запитань, щоб метчмейкери знайшли вам найкращу пару. ",
                      )),
                  u.value
                    ? (y(),
                      C("div", If, [
                        l(
                          "div",
                          Nf,
                          b((z = d.value) == null ? void 0 : z.emoji),
                          1,
                        ),
                        l("div", jf, b(u.value), 1),
                        l(
                          "div",
                          zf,
                          b((ue = d.value) == null ? void 0 : ue.title),
                          1,
                        ),
                        l(
                          "p",
                          Lf,
                          b((q = d.value) == null ? void 0 : q.desc),
                          1,
                        ),
                        l("div", Df, [
                          (y(!0),
                          C(
                            ne,
                            null,
                            pe(
                              (H = d.value) == null ? void 0 : H.traits,
                              (V) => (
                                y(),
                                C("span", { key: V, class: "tag" }, b(V), 1)
                              ),
                            ),
                            128,
                          )),
                        ]),
                        l(
                          "button",
                          { class: "btn btn-ghost btn-sm", onClick: f },
                          " Пройти знову ↺ ",
                        ),
                      ]))
                    : (y(),
                      C("div", Vf, [
                        l("div", Uf, [
                          l(
                            "div",
                            Ff,
                            " Питання " +
                              b(r.value + 1) +
                              " з " +
                              b(G(hn).length),
                            1,
                          ),
                          l("div", Bf, [
                            l(
                              "div",
                              {
                                style: ae({
                                  width:
                                    ((r.value + 1) / G(hn).length) * 100 + "%",
                                  height: "100%",
                                  background: "var(--ac)",
                                  borderRadius: "10px",
                                  transition: "width 0.3s",
                                }),
                              },
                              null,
                              4,
                            ),
                          ]),
                        ]),
                        l("div", Hf, b(G(hn)[r.value].q), 1),
                        l("div", Kf, [
                          (y(!0),
                          C(
                            ne,
                            null,
                            pe(
                              G(hn)[r.value].opts,
                              (V) => (
                                y(),
                                C(
                                  "button",
                                  {
                                    key: V.label,
                                    onClick: (oe) => c(V.val),
                                    class: "opt-btn",
                                    style: {
                                      "text-align": "left",
                                      padding: "12px 16px",
                                    },
                                  },
                                  b(V.label),
                                  9,
                                  qf,
                                )
                              ),
                            ),
                            128,
                          )),
                        ]),
                        l("div", Gf, [
                          r.value > 0
                            ? (y(),
                              C(
                                "button",
                                {
                                  key: 0,
                                  class: "btn btn-ghost btn-sm",
                                  onClick: $[1] || ($[1] = (V) => r.value--),
                                },
                                " ← Назад ",
                              ))
                            : X("", !0),
                        ]),
                      ])),
                ]),
                l("div", Wf, [
                  $[6] ||
                    ($[6] = l(
                      "div",
                      { class: "game-label" },
                      "🃏 Гра на пам'ять — знайдіть усі пари!",
                      -1,
                    )),
                  l("div", Jf, [
                    (y(!0),
                    C(
                      ne,
                      null,
                      pe(
                        m.value,
                        (V, oe) => (
                          y(),
                          C(
                            "div",
                            {
                              key: oe,
                              class: fe([
                                "emcell",
                                {
                                  flip:
                                    k.value.includes(oe) ||
                                    v.value.includes(oe),
                                  done: v.value.includes(oe),
                                },
                              ]),
                              onClick: (_e) => A(oe),
                            },
                            b(
                              k.value.includes(oe) || v.value.includes(oe)
                                ? V.e
                                : "❓",
                            ),
                            11,
                            Yf,
                          )
                        ),
                      ),
                      128,
                    )),
                  ]),
                  l(
                    "div",
                    Qf,
                    " Пари: " +
                      b(v.value.length / 2) +
                      " / " +
                      b(m.value.length / 2) +
                      " · Ходи: " +
                      b(E.value),
                    1,
                  ),
                  v.value.length === m.value.length
                    ? (y(),
                      C(
                        "button",
                        {
                          key: 0,
                          class: "btn btn-secondary btn-sm mt16",
                          style: { display: "block", margin: "10px auto 0" },
                          onClick: S,
                        },
                        " Грати ще раз 🔄 ",
                      ))
                    : X("", !0),
                ]),
                G(s).matchedUser
                  ? (y(),
                    C("div", Xf, [
                      $[7] ||
                        ($[7] = l(
                          "p",
                          null,
                          "Вам вже підібрали пару? Перегляньте результати!",
                          -1,
                        )),
                      l(
                        "button",
                        {
                          class: "btn btn-primary",
                          style: { "margin-top": "10px" },
                          onClick:
                            $[2] || ($[2] = (V) => G(t).push("/matches")),
                        },
                        " Переглянути пару → ",
                      ),
                    ]))
                  : X("", !0),
              ]),
            ],
            8,
            Af,
          )
        );
      };
    },
  },
  ep = {
    class: "modal",
    style: { "max-width": "480px", padding: "0", overflow: "hidden" },
  },
  tp = { class: "chat-header flex-between" },
  np = { class: "chat-header-name" },
  sp = { class: "chat-header-sub" },
  op = { key: 0, class: "msg-time" },
  ip = { key: 0, class: "msg msg-system" },
  lp = { class: "chat-input-row" },
  rp = ["placeholder"],
  Xl = {
    __name: "ChatModal",
    props: {
      target: { type: Object, default: null },
      messages: { type: Array, default: () => [] },
      subtitle: { type: String, default: "Чат" },
      placeholder: { type: String, default: "Напишіть повідомлення…" },
      autoReply: { type: Boolean, default: !1 },
    },
    emits: ["close", "send"],
    setup(e, { emit: t }) {
      const n = e,
        s = t,
        o = W(""),
        i = W(null);
      function r() {
        return new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
      }
      function a() {
        o.value.trim() &&
          (s("send", { from: "me", text: o.value, time: r(), type: "normal" }),
          (o.value = ""),
          n.autoReply &&
            setTimeout(() => {
              s("send", {
                from: "them",
                text: "😏",
                time: r(),
                type: "normal",
              });
            }, 1200),
          st(() => {
            i.value && (i.value.scrollTop = i.value.scrollHeight);
          }));
      }
      return (u, d) => {
        var c;
        return (
          y(),
          C(
            "div",
            {
              class: "modal-overlay",
              onClick: d[2] || (d[2] = ln((f) => u.$emit("close"), ["self"])),
            },
            [
              l("div", ep, [
                l("div", tp, [
                  l("div", null, [
                    l(
                      "div",
                      np,
                      b((c = e.target) == null ? void 0 : c.name),
                      1,
                    ),
                    l("div", sp, b(e.subtitle), 1),
                  ]),
                  l(
                    "button",
                    {
                      class: "btn btn-ghost btn-xs",
                      onClick: d[0] || (d[0] = (f) => u.$emit("close")),
                    },
                    "✕",
                  ),
                ]),
                l(
                  "div",
                  { class: "chat-messages", ref_key: "scrollEl", ref: i },
                  [
                    (y(!0),
                    C(
                      ne,
                      null,
                      pe(
                        e.messages,
                        (f, h) => (
                          y(),
                          C(
                            "div",
                            {
                              key: h,
                              class: fe([
                                "msg",
                                f.type === "system"
                                  ? "msg-system"
                                  : f.from === "me"
                                    ? "msg-me"
                                    : "msg-them",
                              ]),
                            },
                            [
                              Oe(b(f.text) + " ", 1),
                              f.type !== "system"
                                ? (y(), C("div", op, b(f.time), 1))
                                : X("", !0),
                            ],
                            2,
                          )
                        ),
                      ),
                      128,
                    )),
                    e.messages.length === 0
                      ? (y(),
                        C("div", ip, " Ще немає повідомлень. Привітайтеся! "))
                      : X("", !0),
                  ],
                  512,
                ),
                l("div", lp, [
                  Te(
                    l(
                      "input",
                      {
                        class: "chat-input",
                        "onUpdate:modelValue":
                          d[1] || (d[1] = (f) => (o.value = f)),
                        placeholder: e.placeholder,
                        onKeyup: ms(a, ["enter"]),
                      },
                      null,
                      40,
                      rp,
                    ),
                    [[ze, o.value]],
                  ),
                  l("button", { class: "chat-send", onClick: a }, "➤"),
                ]),
              ]),
            ],
          )
        );
      };
    },
  },
  ap = { class: "modal" },
  up = { class: "reject-reasons" },
  cp = ["onClick"],
  dp = { key: 0, class: "fg" },
  fp = ["placeholder"],
  pp = { class: "flex gap12 mt16" },
  hp = ["disabled"],
  gp = {
    __name: "RejectModal",
    props: {
      title: { type: String, default: "Відхилити?" },
      subtitle: { type: String, default: "Оберіть причину." },
      reasons: { type: Array, required: !0 },
      showNote: { type: Boolean, default: !0 },
      noteLabel: { type: String, default: "Додати примітку (необов'язково)" },
      notePlaceholder: {
        type: String,
        default: "Будь-який додатковий контекст…",
      },
      confirmLabel: { type: String, default: "Відхилити" },
    },
    emits: ["confirm", "cancel"],
    setup(e) {
      const t = W(""),
        n = W("");
      return (s, o) => (
        y(),
        C(
          "div",
          {
            class: "modal-overlay",
            onClick: o[3] || (o[3] = ln((i) => s.$emit("cancel"), ["self"])),
          },
          [
            l("div", ap, [
              l("h3", null, b(e.title), 1),
              l("p", null, b(e.subtitle), 1),
              l("div", up, [
                (y(!0),
                C(
                  ne,
                  null,
                  pe(
                    e.reasons,
                    (i) => (
                      y(),
                      C(
                        "div",
                        {
                          key: i,
                          class: fe(["reject-option", { sel: t.value === i }]),
                          onClick: (r) => (t.value = i),
                        },
                        b(i),
                        11,
                        cp,
                      )
                    ),
                  ),
                  128,
                )),
              ]),
              e.showNote
                ? (y(),
                  C("div", dp, [
                    l("label", null, b(e.noteLabel), 1),
                    Te(
                      l(
                        "textarea",
                        {
                          "onUpdate:modelValue":
                            o[0] || (o[0] = (i) => (n.value = i)),
                          placeholder: e.notePlaceholder,
                        },
                        null,
                        8,
                        fp,
                      ),
                      [[ze, n.value]],
                    ),
                  ]))
                : X("", !0),
              l("div", pp, [
                l(
                  "button",
                  {
                    class: "btn btn-ghost",
                    style: { flex: "1" },
                    onClick: o[1] || (o[1] = (i) => s.$emit("cancel")),
                  },
                  " Скасувати ",
                ),
                l(
                  "button",
                  {
                    class: "btn btn-danger",
                    style: { flex: "1" },
                    disabled: !t.value,
                    onClick:
                      o[2] ||
                      (o[2] = (i) =>
                        s.$emit("confirm", { reason: t.value, note: n.value })),
                  },
                  b(e.confirmLabel),
                  9,
                  hp,
                ),
              ]),
            ]),
          ],
        )
      );
    },
  },
  vp = ["data-mode"],
  mp = { key: 0, class: "page", style: { "padding-bottom": "0" } },
  bp = { class: "blocked-banner" },
  xp = { class: "blocked-banner-text" },
  yp = { class: "page" },
  _p = { class: "match-reveal" },
  wp = { class: "avatar" },
  kp = { class: "match-name" },
  Cp = {
    style: {
      color: "var(--text2)",
      "font-size": "13px",
      "margin-bottom": "10px",
    },
  },
  $p = { class: "tags" },
  Ap = { class: "compat-bar" },
  Sp = { style: { "margin-top": "10px", "font-style": "italic" } },
  Ep = { class: "card" },
  Rp = { class: "flex gap12 mt16", style: { "flex-wrap": "wrap" } },
  Tp = { key: 3, class: "card tcenter" },
  Op = { key: 4, class: "card tcenter" },
  Pp = {
    __name: "MatchesView",
    setup(e) {
      const t = bt(),
        n = Tt(),
        s = Gt(),
        { showToast: o } = Lt(),
        i = W(!1),
        r = W([
          {
            from: "them",
            text: "Привіт! Непопулярна думка: Магічна битва - це повний крінж. Згодна чи ні? Якщо так, то давай дружити  ",
            time: "15:00",
            type: "normal",
          },
        ]);
      function a() {
        i.value = !0;
      }
      const u = W(!1),
        d = W(!1),
        c = [
          "Не сумісні за інтересами",
          "Інший стиль життя / графік",
          "Віддаю перевагу комусь з іншої сфери",
          "Здається, це не те, що треба",
          "Просто не мій тип",
        ];
      function f({ reason: k, note: v }) {
        var E;
        (s.addLog(
          "reject",
          `${(E = n.currentUser) == null ? void 0 : E.name} відхилив(-ла) пару: ${k}`,
        ),
          (d.value = !0),
          (u.value = !1),
          o("Пару відхилено. Ми знайдемо кращий варіант!"));
      }
      function h() {
        ((d.value = !1), s.clearMatch(), t.push("/waiting"));
      }
      function m() {
        (n.logout(), t.push("/"));
      }
      return (k, v) => {
        var E;
        return (
          y(),
          C(
            "div",
            { class: "app-shell", "data-mode": G(s).mode },
            [
              Pe(
                un,
                {
                  user: G(n).currentUser,
                  route: "matches",
                  onGo: v[0] || (v[0] = (S) => G(t).push("/" + S)),
                  onLogout: m,
                },
                null,
                8,
                ["user"],
              ),
              (E = G(n).currentUser) != null && E.blocked
                ? (y(),
                  C("div", mp, [
                    l("div", bp, [
                      v[10] ||
                        (v[10] = l(
                          "div",
                          { class: "blocked-banner-icon" },
                          "🚫",
                          -1,
                        )),
                      l("div", xp, [
                        v[8] ||
                          (v[8] = l(
                            "strong",
                            null,
                            "Ваш акаунт обмежено.",
                            -1,
                          )),
                        v[9] || (v[9] = l("br", null, null, -1)),
                        Oe(
                          " Причина: " +
                            b(
                              G(n).currentUser.blockReason ||
                                "Неприйнятна поведінка",
                            ) +
                            ". Зверніться до підтримки. ",
                          1,
                        ),
                      ]),
                    ]),
                  ]))
                : X("", !0),
              l("div", yp, [
                i.value
                  ? (y(),
                    nt(
                      Xl,
                      {
                        key: 0,
                        target: G(s).matchedUser,
                        messages: r.value,
                        subtitle: "Ваша пара",
                        placeholder: "Напишіть повідомлення…",
                        "auto-reply": !0,
                        onClose: v[1] || (v[1] = (S) => (i.value = !1)),
                        onSend: v[2] || (v[2] = (S) => r.value.push(S)),
                      },
                      null,
                      8,
                      ["target", "messages"],
                    ))
                  : X("", !0),
                u.value
                  ? (y(),
                    nt(gp, {
                      key: 1,
                      title: "Відхилити цю пару?",
                      subtitle:
                        "Дайте знати чому, щоб ми могли знайти кращий варіант.",
                      reasons: c,
                      "note-label": "Додати примітку (необов'язково)",
                      "note-placeholder":
                        "Будь-який додатковий контекст для метчмейкера…",
                      "confirm-label": "Відхилити",
                      onConfirm: f,
                      onCancel: v[3] || (v[3] = (S) => (u.value = !1)),
                    }))
                  : X("", !0),
                G(s).matchedUser && !d.value
                  ? (y(),
                    C(
                      ne,
                      { key: 2 },
                      [
                        l("div", _p, [
                          v[11] ||
                            (v[11] = l(
                              "div",
                              {
                                style: {
                                  "font-size": "11px",
                                  "font-weight": "700",
                                  color: "var(--ac)",
                                  "text-transform": "uppercase",
                                  "letter-spacing": "0.5px",
                                  "margin-bottom": "14px",
                                },
                              },
                              " ✨ Ми найшли ваше пітятко! ",
                              -1,
                            )),
                          l("div", wp, b(G(s).matchedUser.avatar), 1),
                          l("div", kp, b(G(s).matchedUser.name), 1),
                          l(
                            "div",
                            Cp,
                            b(G(s).matchedUser.faculty) +
                              " · " +
                              b(G(s).matchedUser.year),
                            1,
                          ),
                          l("div", $p, [
                            (y(!0),
                            C(
                              ne,
                              null,
                              pe(
                                G(s).matchedUser.interests,
                                (S) => (
                                  y(),
                                  C("span", { class: "tag", key: S }, b(S), 1)
                                ),
                              ),
                              128,
                            )),
                          ]),
                          v[12] ||
                            (v[12] = l(
                              "div",
                              { class: "compat-labels" },
                              [
                                l("span", null, "Сумісність"),
                                l(
                                  "span",
                                  { style: { color: "var(--ac)" } },
                                  b(100) + "%",
                                ),
                              ],
                              -1,
                            )),
                          l("div", Ap, [
                            l(
                              "div",
                              {
                                class: "compat-fill",
                                style: ae({
                                  width: G(s).matchedUser.compat + "%",
                                }),
                              },
                              null,
                              4,
                            ),
                          ]),
                          l("p", Sp, ' "' + b(G(s).matchedUser.bio) + '" ', 1),
                        ]),
                        l("div", Ep, [
                          v[13] ||
                            (v[13] = l(
                              "h3",
                              null,
                              "Що б ви хотіли зробити?",
                              -1,
                            )),
                          l("div", Rp, [
                            l(
                              "button",
                              {
                                class: "btn btn-primary",
                                style: { flex: "1", "min-width": "140px" },
                                onClick: a,
                              },
                              " 💬 Відкрити чат ",
                            ),
                            l(
                              "button",
                              {
                                class: "btn btn-ghost",
                                style: { flex: "1", "min-width": "140px" },
                                onClick:
                                  v[4] ||
                                  (v[4] = (S) =>
                                    G(o)("👋 Привітання надіслано!")),
                              },
                              " Помахати 👋 ",
                            ),
                            l(
                              "button",
                              {
                                class: "btn btn-danger btn-full",
                                onClick: v[5] || (v[5] = (S) => (u.value = !0)),
                              },
                              " ✕ Відхилити цю пару ",
                            ),
                          ]),
                        ]),
                      ],
                      64,
                    ))
                  : d.value
                    ? (y(),
                      C("div", Tp, [
                        v[14] ||
                          (v[14] = l(
                            "div",
                            {
                              style: {
                                "font-size": "42px",
                                "margin-bottom": "14px",
                              },
                            },
                            "💔",
                            -1,
                          )),
                        v[15] || (v[15] = l("h2", null, "Пару відхилено", -1)),
                        v[16] ||
                          (v[16] = l(
                            "p",
                            null,
                            " Ми врахували ваш відгук і знайдемо кращий варіант. Загляньте згодом! ",
                            -1,
                          )),
                        l(
                          "button",
                          { class: "btn btn-primary mt16", onClick: h },
                          " Повернутися до очікування ",
                        ),
                      ]))
                    : (y(),
                      C("div", Op, [
                        v[17] ||
                          (v[17] = l(
                            "div",
                            {
                              style: {
                                "font-size": "42px",
                                "margin-bottom": "14px",
                              },
                            },
                            "⏳",
                            -1,
                          )),
                        v[18] || (v[18] = l("h2", null, "Пари ще немає", -1)),
                        v[19] ||
                          (v[19] = l(
                            "p",
                            null,
                            "Ваш профіль у пулі. Метчмейкер незабаром розгляне його.",
                            -1,
                          )),
                        l(
                          "button",
                          {
                            class: "btn btn-primary mt16",
                            onClick:
                              v[6] || (v[6] = (S) => G(t).push("/waiting")),
                          },
                          " Кімната очікування ",
                        ),
                        l(
                          "button",
                          {
                            class: "btn btn-secondary btn-full",
                            style: { "margin-top": "10px" },
                            onClick:
                              v[7] || (v[7] = (S) => G(s).assignDemoMatch()),
                          },
                          " Демо: дайте мені пару! ",
                        ),
                      ])),
              ]),
            ],
            8,
            vp,
          )
        );
      };
    },
  },
  Mp = ["data-mode"],
  Ip = { class: "page" },
  Np = { key: 0, class: "blocked-banner" },
  jp = { class: "blocked-banner-text" },
  zp = {
    class: "stats-row",
    style: { "grid-template-columns": "repeat(3, 1fr)" },
  },
  Lp = { class: "stat-card" },
  Dp = { class: "stat-num", style: { color: "#3a4f8c" } },
  Vp = { class: "stat-card" },
  Up = { class: "stat-num", style: { color: "#2a7a4b" } },
  Fp = { class: "stat-card" },
  Bp = { class: "stat-num", style: { color: "#b07000" } },
  Hp = { class: "card" },
  Kp = {
    style: {
      display: "grid",
      "grid-template-columns": "repeat(auto-fill, minmax(155px, 1fr))",
      gap: "10px",
    },
  },
  qp = {
    key: 0,
    style: {
      position: "absolute",
      top: "7px",
      right: "7px",
      background: "#2a7a4b",
      color: "#fff",
      "font-size": "9px",
      "font-weight": "700",
      padding: "1px 6px",
      "border-radius": "8px",
    },
  },
  Gp = { style: { "font-size": "26px", "margin-bottom": "6px" } },
  Wp = {
    style: {
      "font-weight": "700",
      "font-size": "13px",
      "margin-bottom": "2px",
    },
  },
  Jp = {
    style: {
      "font-size": "10px",
      color: "var(--text2)",
      "margin-bottom": "4px",
    },
  },
  Yp = {
    style: {
      "font-size": "10px",
      color: "var(--text3)",
      "margin-bottom": "5px",
    },
  },
  Qp = {
    key: 1,
    style: {
      display: "inline-block",
      "font-size": "10px",
      background: "var(--ac2)",
      color: "var(--ac)",
      padding: "1px 7px",
      "border-radius": "8px",
      border: "1px solid var(--ac3)",
      "font-weight": "700",
    },
  },
  Xp = { class: "card" },
  Zp = {
    style: {
      display: "flex",
      gap: "0",
      "margin-bottom": "24px",
      "border-radius": "14px",
      overflow: "hidden",
      border: "2px solid var(--border2)",
      width: "fit-content",
    },
  },
  eh = {
    key: 0,
    style: {
      width: "8px",
      height: "8px",
      "border-radius": "50%",
      background: "#d96a8a",
      "margin-left": "4px",
    },
  },
  th = {
    key: 0,
    style: {
      width: "8px",
      height: "8px",
      "border-radius": "50%",
      background: "#4a9a6a",
      "margin-left": "4px",
    },
  },
  nh = {
    key: 0,
    style: {
      padding: "24px",
      "text-align": "center",
      background: "var(--surface2)",
      "border-radius": "10px",
      color: "var(--text3)",
      "font-size": "13px",
    },
  },
  sh = {
    key: 1,
    style: {
      display: "grid",
      "grid-template-columns": "1fr 1fr 1fr",
      gap: "14px",
    },
  },
  oh = { style: { display: "flex", "flex-direction": "column" } },
  ih = {
    key: 0,
    style: {
      padding: "12px",
      "text-align": "center",
      background: "var(--surface2)",
      "border-radius": "8px",
      color: "var(--text3)",
      "font-size": "12px",
    },
  },
  lh = {
    key: 1,
    style: { display: "flex", "flex-direction": "column", gap: "5px" },
  },
  rh = ["onClick"],
  ah = { style: { "font-size": "18px", "flex-shrink": "0" } },
  uh = { style: { flex: "1", "min-width": "0" } },
  ch = {
    style: {
      "font-weight": "700",
      "font-size": "12px",
      "white-space": "nowrap",
      overflow: "hidden",
      "text-overflow": "ellipsis",
    },
  },
  dh = { style: { "font-size": "10px", color: "var(--text2)" } },
  fh = {
    key: 0,
    style: {
      color: "#4a90d9",
      "font-size": "13px",
      "font-weight": "700",
      "flex-shrink": "0",
    },
  },
  ph = { style: { display: "flex", "flex-direction": "column" } },
  hh = {
    key: 0,
    style: {
      display: "flex",
      "align-items": "center",
      "justify-content": "center",
      padding: "30px 10px",
      background: "var(--surface2)",
      "border-radius": "8px",
      "text-align": "center",
      color: "var(--text3)",
      "font-size": "12px",
    },
  },
  gh = {
    key: 1,
    style: {
      padding: "12px",
      "text-align": "center",
      background: "var(--surface2)",
      "border-radius": "8px",
      color: "var(--text3)",
      "font-size": "12px",
    },
  },
  vh = {
    key: 2,
    style: { display: "flex", "flex-direction": "column", gap: "5px" },
  },
  mh = ["onClick"],
  bh = { style: { "font-size": "18px", "flex-shrink": "0" } },
  xh = { style: { flex: "1", "min-width": "0" } },
  yh = {
    style: {
      "font-weight": "700",
      "font-size": "12px",
      "white-space": "nowrap",
      overflow: "hidden",
      "text-overflow": "ellipsis",
    },
  },
  _h = { style: { "font-size": "10px", color: "var(--text2)" } },
  wh = {
    key: 0,
    style: {
      color: "#d96a8a",
      "font-size": "13px",
      "font-weight": "700",
      "flex-shrink": "0",
    },
  },
  kh = { style: { display: "flex", "flex-direction": "column" } },
  Ch = {
    key: 0,
    style: {
      display: "flex",
      "flex-direction": "column",
      "align-items": "center",
      "justify-content": "center",
      gap: "8px",
      padding: "30px 10px",
      background: "var(--surface2)",
      "border-radius": "10px",
      "text-align": "center",
      color: "var(--text3)",
      "font-size": "12px",
    },
  },
  $h = { style: { "font-size": "26px" } },
  Ah = {
    key: 1,
    style: {
      padding: "14px",
      background: "#e8f2fc",
      border: "2px solid #4a90d9",
      "border-radius": "10px",
    },
  },
  Sh = { style: { "text-align": "center", "margin-bottom": "10px" } },
  Eh = { style: { "font-size": "34px" } },
  Rh = {
    style: { "font-weight": "700", "font-size": "14px", "margin-top": "4px" },
  },
  Th = { style: { "font-size": "10px", color: "var(--text2)" } },
  Oh = {
    key: 0,
    style: {
      display: "inline-block",
      "margin-top": "5px",
      "font-size": "10px",
      background: "#4a90d9",
      color: "#fff",
      padding: "2px 7px",
      "border-radius": "7px",
      "font-weight": "700",
    },
  },
  Ph = {
    style: {
      display: "flex",
      "flex-wrap": "wrap",
      gap: "4px",
      "margin-bottom": "8px",
    },
  },
  Mh = {
    style: {
      "font-size": "11px",
      color: "var(--text2)",
      background: "rgba(255, 255, 255, 0.6)",
      "border-radius": "6px",
      padding: "7px",
      "margin-bottom": "8px",
    },
  },
  Ih = {
    key: 2,
    style: {
      padding: "14px",
      background: "var(--ac2)",
      border: "2px solid var(--ac3)",
      "border-radius": "10px",
      display: "flex",
      "flex-direction": "column",
      gap: "10px",
    },
  },
  Nh = { style: { display: "flex", "align-items": "center", gap: "8px" } },
  jh = {
    style: {
      flex: "1",
      background: "rgba(255, 255, 255, 0.65)",
      "border-radius": "8px",
      padding: "10px 8px",
      "text-align": "center",
    },
  },
  zh = { style: { "font-size": "26px" } },
  Lh = {
    style: { "font-weight": "700", "font-size": "12px", "margin-top": "3px" },
  },
  Dh = { style: { "font-size": "9px", color: "var(--text2)" } },
  Vh = {
    key: 0,
    style: {
      "margin-top": "3px",
      display: "inline-block",
      "font-size": "9px",
      background: "#4a90d9",
      color: "#fff",
      padding: "1px 5px",
      "border-radius": "5px",
    },
  },
  Uh = { style: { "text-align": "center", "flex-shrink": "0" } },
  Fh = { style: { "font-size": "20px" } },
  Bh = {
    style: {
      flex: "1",
      background: "rgba(255, 255, 255, 0.65)",
      "border-radius": "8px",
      padding: "10px 8px",
      "text-align": "center",
    },
  },
  Hh = { style: { "font-size": "26px" } },
  Kh = {
    style: { "font-weight": "700", "font-size": "12px", "margin-top": "3px" },
  },
  qh = { style: { "font-size": "9px", color: "var(--text2)" } },
  Gh = {
    key: 0,
    style: {
      "margin-top": "3px",
      display: "inline-block",
      "font-size": "9px",
      background: "#d96a8a",
      color: "#fff",
      padding: "1px 5px",
      "border-radius": "5px",
    },
  },
  Wh = {
    style: {
      background: "rgba(255, 255, 255, 0.65)",
      "border-radius": "8px",
      padding: "10px",
    },
  },
  Jh = {
    style: {
      display: "flex",
      "justify-content": "space-between",
      "align-items": "center",
      "margin-bottom": "5px",
    },
  },
  Yh = { style: { color: "var(--ac)", "font-size": "15px" } },
  Qh = {
    style: {
      background: "rgba(0, 0, 0, 0.08)",
      height: "6px",
      "border-radius": "3px",
      overflow: "hidden",
    },
  },
  Xh = {
    key: 0,
    style: {
      "margin-top": "6px",
      "font-size": "11px",
      color: "var(--ac)",
      "font-weight": "600",
    },
  },
  Zh = {
    key: 0,
    style: {
      padding: "7px 9px",
      background: "#fff0ee",
      "border-radius": "7px",
      border: "1px solid #fcc",
      "font-size": "11px",
      color: "#c0392b",
      "font-weight": "600",
    },
  },
  eg = ["disabled"],
  tg = { style: { display: "flex", gap: "6px" } },
  ng = { class: "card" },
  sg = {
    style: { display: "grid", "grid-template-columns": "1fr 1fr", gap: "16px" },
  },
  og = {
    key: 0,
    style: {
      padding: "24px",
      "text-align": "center",
      background: "var(--surface2)",
      "border-radius": "10px",
      color: "var(--text3)",
      "font-size": "13px",
    },
  },
  ig = {
    key: 1,
    style: { display: "flex", "flex-direction": "column", gap: "8px" },
  },
  lg = {
    style: {
      display: "flex",
      "align-items": "center",
      "justify-content": "space-between",
      "margin-bottom": "8px",
    },
  },
  rg = { style: { display: "flex", "align-items": "center", gap: "10px" } },
  ag = {
    style: { display: "flex", "align-items": "center", gap: "6px", flex: "1" },
  },
  ug = { style: { "font-size": "22px" } },
  cg = { style: { "min-width": "0" } },
  dg = { style: { "font-weight": "700", "font-size": "12px" } },
  fg = { style: { "font-size": "10px", color: "var(--text2)" } },
  pg = { style: { "font-size": "15px", "flex-shrink": "0" } },
  hg = {
    style: {
      display: "flex",
      "align-items": "center",
      gap: "6px",
      flex: "1",
      "justify-content": "flex-end",
      "text-align": "right",
    },
  },
  gg = { style: { "min-width": "0" } },
  vg = { style: { "font-weight": "700", "font-size": "12px" } },
  mg = { style: { "font-size": "10px", color: "var(--text2)" } },
  bg = { style: { "font-size": "22px" } },
  xg = {
    style: {
      "margin-top": "10px",
      "padding-top": "8px",
      "border-top": "1px solid #b8e6c8",
    },
  },
  yg = { style: { display: "flex", gap: "6px" } },
  _g = ["onClick"],
  wg = ["onClick"],
  kg = {
    key: 0,
    style: {
      padding: "24px",
      "text-align": "center",
      background: "var(--surface2)",
      "border-radius": "10px",
      color: "var(--text3)",
      "font-size": "13px",
    },
  },
  Cg = {
    key: 1,
    style: { display: "flex", "flex-direction": "column", gap: "7px" },
  },
  $g = { style: { "font-size": "20px" } },
  Ag = { style: { flex: "1", "min-width": "0" } },
  Sg = { style: { "font-weight": "700", "font-size": "12px" } },
  Eg = { style: { "font-size": "10px", color: "var(--text2)" } },
  Rg = { style: { "font-size": "18px" } },
  Tg = { class: "card" },
  Og = {
    key: 0,
    style: {
      display: "flex",
      "align-items": "center",
      "justify-content": "center",
      height: "100%",
      color: "var(--text3)",
      "font-size": "13px",
    },
  },
  Pg = {
    style: { "font-size": "22px", "flex-shrink": "0", "line-height": "1" },
  },
  Mg = { style: { "font-size": "13px", "line-height": "1.4" } },
  Ig = { style: { display: "flex", gap: "8px" } },
  Ng = ["disabled"],
  jg = {
    __name: "MatchmakerView",
    setup(e) {
      const t = bt(),
        n = Tt(),
        s = Gt(),
        { showToast: o } = Lt();
      function i() {
        (n.logout(), t.push("/"));
      }
      const r = it([
          {
            id: 5,
            name: "Катя Бріла",
            faculty: "Математики та цифрових технології",
            year: "4-ий курс",
            mode: "friends",
            avatar: "🥟",
            bio: "Я люблю розумних людей!",
            interests: ["Аніме", "Скелелазіння", "Шахи"],
            studyHabit: "Сова",
            freeTime: "Дослідження міста",
            rejections: [],
            mbti: "INTJ",
          },
          {
            id: 6,
            name: "Каміла Жмака",
            faculty: "Математики та цифрових технології",
            year: "4-ий курс",
            mode: "friends",
            avatar: "🌿",
            bio: "Я люблю розумних людей!",
            interests: ["Аніме", "Скелелазіння", "Шахи"],
            studyHabit: "Сова",
            freeTime: "Дослідження міста",
            rejections: [],
            mbti: "INTJ",
          },
          {
            id: 7,
            name: "Ніна Камікадзе",
            faculty: "Право",
            year: "1-й курс",
            mode: "romance",
            avatar: "⚖️",
            bio: "Президент дебатного клубу, кавоман.",
            interests: ["Музика", "Подорожі", "Мистецтво"],
            studyHabit: "Сова",
            freeTime: "Соціальні заходи",
            rejections: [],
            mbti: "ENTJ",
          },
          {
            id: 8,
            name: "Омар Ель-Факіф",
            faculty: "Економічний ",
            year: "4-й курс",
            mode: "friends",
            avatar: "📊",
            bio: "Засновник стартапу, шукаю співзасновників.",
            interests: ["Програмування", "Ігри", "Музика"],
            studyHabit: "Гнучкий графік",
            freeTime: "Вдома/у приміщенні",
            rejections: [],
            mbti: "INTJ",
          },
          {
            id: 9,
            name: "Галя Вареник",
            faculty: "Хімічний",
            year: "2-й курс",
            mode: "romance",
            avatar: "🎨",
            bio: "Художниця, поетеса, вічна мрійниця.",
            interests: ["Мистецтво", "Музика", "Читання"],
            studyHabit: "Рання пташка",
            freeTime: "Вдома/у приміщенні",
            rejections: [],
            mbti: "INFP",
          },
        ]),
        a = W(new Set());
      function u(N) {
        return a.value.has(N);
      }
      const d = he(() => r.filter((N) => !u(N.id))),
        c = W("romance"),
        f = W(null),
        h = W(null),
        m = W(""),
        k = W(""),
        v = he(() => r.filter((N) => N.mode === c.value && !u(N.id))),
        E = he(() => {
          const N = m.value.trim().toLowerCase();
          return N
            ? v.value.filter(
                (_) =>
                  _.name.toLowerCase().includes(N) ||
                  _.faculty.toLowerCase().includes(N) ||
                  _.interests.some((J) => J.toLowerCase().includes(N)),
              )
            : v.value;
        }),
        S = he(() => {
          const N = k.value.trim().toLowerCase();
          return N
            ? v.value.filter(
                (_) =>
                  _.name.toLowerCase().includes(N) ||
                  _.faculty.toLowerCase().includes(N) ||
                  _.interests.some((J) => J.toLowerCase().includes(N)),
              )
            : v.value;
        });
      function A(N) {
        ((c.value = N),
          (f.value = null),
          (h.value = null),
          (m.value = ""),
          (k.value = ""));
      }
      function M(N) {
        var _, J;
        ((_ = h.value) == null ? void 0 : _.id) !== N.id &&
          (f.value =
            ((J = f.value) == null ? void 0 : J.id) === N.id ? null : N);
      }
      function $(N) {
        var _, J;
        ((_ = f.value) == null ? void 0 : _.id) !== N.id &&
          (h.value =
            ((J = h.value) == null ? void 0 : J.id) === N.id ? null : N);
      }
      function z(N, _) {
        if (!N || !_) return 0;
        let J = 40;
        return (
          (J +=
            N.interests.filter((Re) => _.interests.includes(Re)).length * 12),
          N.studyHabit === _.studyHabit && (J += 10),
          N.freeTime === _.freeTime && (J += 10),
          Math.min(J, 99)
        );
      }
      const ue = he(() =>
          f.value && h.value
            ? f.value.interests.filter((N) => h.value.interests.includes(N))
            : [],
        ),
        q = he(
          () =>
            f.value &&
            h.value &&
            (f.value.rejections.includes(h.value.name) ||
              h.value.rejections.includes(f.value.name)),
        ),
        H = W([]),
        V = W([]);
      function oe() {
        if (!f.value || !h.value) return;
        const N = z(f.value, h.value),
          _ = {
            id: Date.now(),
            nameA: f.value.name,
            avatarA: f.value.avatar,
            facultyA: f.value.faculty,
            idA: f.value.id,
            nameB: h.value.name,
            avatarB: h.value.avatar,
            facultyB: h.value.faculty,
            idB: h.value.id,
            compat: N,
            mode: c.value,
          };
        H.value.unshift(_);
        const J = new Set(a.value);
        (J.add(f.value.id),
          J.add(h.value.id),
          (a.value = J),
          s.addLog(
            "match",
            `Створено пару ${f.value.name} та ${h.value.name} (${N}% сумісності, ${c.value})`,
          ),
          o(
            `${c.value === "romance" ? "💞" : "🤝"} Пару ${f.value.name} та ${h.value.name} створено!`,
          ),
          (f.value = null),
          (h.value = null));
      }
      function _e(N, _) {
        const J =
            _ === "A"
              ? { name: N.nameA, avatar: N.avatarA, id: N.idA }
              : { name: N.nameB, avatar: N.avatarB, id: N.idB },
          Re =
            _ === "A"
              ? { name: N.nameB, avatar: N.avatarB, id: N.idB }
              : { name: N.nameA, avatar: N.avatarA, id: N.idA };
        V.value.unshift({
          rejecter: J.name,
          avatarRejecter: J.avatar,
          rejected: Re.name,
          avatarRejected: Re.avatar,
          mode: N.mode,
        });
        const Le = r.find((Me) => Me.id === J.id);
        Le && !Le.rejections.includes(Re.name) && Le.rejections.push(Re.name);
        const I = new Set(a.value);
        (I.delete(N.idA), I.delete(N.idB), (a.value = I));
        const le = H.value.indexOf(N);
        (le > -1 && H.value.splice(le, 1),
          o(`🚫 ${J.name} відмовився(-лась) — обох повернуто до пулу`));
      }
      const $e = W([]),
        be = W(""),
        Ee = W(null);
      function Je() {
        const N = be.value.trim();
        if (!N) return;
        const _ = n.currentUser;
        ($e.value.push({
          sender:
            (_ == null ? void 0 : _.name) ||
            (_ == null ? void 0 : _.email) ||
            "Ви",
          avatar: (_ == null ? void 0 : _.avatar) || "🧑",
          text: N,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
          self: !0,
        }),
          (be.value = ""),
          st(() => {
            Ee.value && (Ee.value.scrollTop = Ee.value.scrollHeight);
          }));
      }
      return (N, _) => {
        var J, Re, Le;
        return (
          y(),
          C(
            "div",
            { class: "app-shell", "data-mode": G(s).mode },
            [
              Pe(
                un,
                {
                  user: G(n).currentUser,
                  route: "matchmaker",
                  onGo: _[0] || (_[0] = (I) => G(t).push("/" + I)),
                  onLogout: i,
                },
                null,
                8,
                ["user"],
              ),
              l("div", Ip, [
                (J = G(n).currentUser) != null && J.suspended
                  ? (y(),
                    C("div", Np, [
                      _[11] ||
                        (_[11] = l(
                          "div",
                          { class: "blocked-banner-icon" },
                          "⚠️",
                          -1,
                        )),
                      l("div", jp, [
                        _[9] ||
                          (_[9] = l(
                            "strong",
                            null,
                            "Ваш акаунт відсторонено.",
                            -1,
                          )),
                        _[10] || (_[10] = l("br", null, null, -1)),
                        Oe(
                          " Причина: " +
                            b(G(n).currentUser.suspendReason) +
                            ". Зверніться до адміністратора. ",
                          1,
                        ),
                      ]),
                    ]))
                  : X("", !0),
                _[39] ||
                  (_[39] = l(
                    "div",
                    {
                      class: "hero",
                      style: {
                        "--hero-g": `linear-gradient(
            145deg,
            #e8edf8 0%,
            #c8d2f0 60%,
            #f7f5f0 100%
          )`,
                        "--ac3": "#aab8e8",
                      },
                    },
                    [
                      l("div", { class: "hero-em" }, "💫"),
                      l("h1", null, "Панель керування метчмейкера"),
                      l(
                        "p",
                        null,
                        "Переглядайте профілі студентів та створюйте пари вручну.",
                      ),
                    ],
                    -1,
                  )),
                l("div", zp, [
                  l("div", Lp, [
                    l("div", Dp, b(d.value.length), 1),
                    _[12] ||
                      (_[12] = l(
                        "div",
                        { class: "stat-lbl" },
                        "Студенти без пари",
                        -1,
                      )),
                  ]),
                  l("div", Vp, [
                    l("div", Up, b(H.value.length), 1),
                    _[13] ||
                      (_[13] = l(
                        "div",
                        { class: "stat-lbl" },
                        "Створено пар сьогодні",
                        -1,
                      )),
                  ]),
                  l("div", Fp, [
                    l("div", Bp, b(V.value.length), 1),
                    _[14] ||
                      (_[14] = l(
                        "div",
                        { class: "stat-lbl" },
                        "Зафіксовано відмов",
                        -1,
                      )),
                  ]),
                ]),
                l("div", Hp, [
                  _[15] || (_[15] = l("h2", null, "👥 Пул студентів", -1)),
                  _[16] ||
                    (_[16] = l(
                      "p",
                      {
                        style: {
                          "font-size": "13px",
                          color: "var(--text2)",
                          "margin-bottom": "16px",
                        },
                      },
                      " Усі зареєстровані студенти. Студенти з парою мають відповідну позначку. ",
                      -1,
                    )),
                  l("div", Kp, [
                    (y(!0),
                    C(
                      ne,
                      null,
                      pe(r, (I) => {
                        var le;
                        return (
                          y(),
                          C(
                            "div",
                            {
                              key: "pool" + I.id,
                              style: ae([
                                {
                                  background: "var(--surface)",
                                  "border-radius": "12px",
                                  padding: "14px 12px",
                                  border: "2px solid var(--border2)",
                                  position: "relative",
                                  transition: "all 0.2s",
                                },
                                u(I.id)
                                  ? "opacity:0.5;border-style:dashed;"
                                  : "",
                              ]),
                            },
                            [
                              u(I.id)
                                ? (y(), C("div", qp, " У ПАРІ "))
                                : X("", !0),
                              l("div", Gp, b(I.avatar), 1),
                              l("div", Wp, b(I.name), 1),
                              l("div", Jp, b(I.faculty) + " · " + b(I.year), 1),
                              l(
                                "div",
                                Yp,
                                b(I.mode === "romance" ? "💕" : "🤝") +
                                  " " +
                                  b(
                                    ((le = I.interests) == null
                                      ? void 0
                                      : le.slice(0, 2).join(", ")) ||
                                      "Інтереси не вказані",
                                  ),
                                1,
                              ),
                              I.mbti
                                ? (y(), C("div", Qp, b(I.mbti), 1))
                                : X("", !0),
                            ],
                            4,
                          )
                        );
                      }),
                      128,
                    )),
                  ]),
                ]),
                l("div", Xp, [
                  _[28] || (_[28] = l("h2", null, "💞 Створити пару", -1)),
                  _[29] ||
                    (_[29] = l(
                      "p",
                      {
                        style: {
                          "font-size": "13px",
                          color: "var(--text2)",
                          "margin-bottom": "20px",
                        },
                      },
                      " Оберіть Студента А, оберіть Студента Б, а потім об'єднайте їх! ",
                      -1,
                    )),
                  l("div", Zp, [
                    l(
                      "button",
                      {
                        onClick: _[1] || (_[1] = (I) => A("romance")),
                        style: ae([
                          {
                            display: "flex",
                            "align-items": "center",
                            gap: "10px",
                            padding: "14px 28px",
                            border: "none",
                            cursor: "pointer",
                            transition: "all 0.2s",
                            "font-family": "inherit",
                            "font-size": "14px",
                            "font-weight": "700",
                          },
                          c.value === "romance"
                            ? "background:linear-gradient(135deg,#fce8ef,#f8d0df);color:#c03060;box-shadow:inset 0 0 0 2px #d96a8a;"
                            : "background:var(--surface2);color:var(--text2);",
                        ]),
                      },
                      [
                        _[17] ||
                          (_[17] = l(
                            "span",
                            { style: { "font-size": "22px" } },
                            "💕",
                            -1,
                          )),
                        _[18] ||
                          (_[18] = l(
                            "div",
                            { style: { "text-align": "left" } },
                            [
                              l("div", null, "Романтика"),
                              l(
                                "div",
                                {
                                  style: {
                                    "font-size": "10px",
                                    "font-weight": "400",
                                    opacity: "0.7",
                                  },
                                },
                                " Знайти партнера ",
                              ),
                            ],
                            -1,
                          )),
                        c.value === "romance" ? (y(), C("div", eh)) : X("", !0),
                      ],
                      4,
                    ),
                    _[21] ||
                      (_[21] = l(
                        "div",
                        {
                          style: { width: "2px", background: "var(--border2)" },
                        },
                        null,
                        -1,
                      )),
                    l(
                      "button",
                      {
                        onClick: _[2] || (_[2] = (I) => A("friends")),
                        style: ae([
                          {
                            display: "flex",
                            "align-items": "center",
                            gap: "10px",
                            padding: "14px 28px",
                            border: "none",
                            cursor: "pointer",
                            transition: "all 0.2s",
                            "font-family": "inherit",
                            "font-size": "14px",
                            "font-weight": "700",
                          },
                          c.value === "friends"
                            ? "background:linear-gradient(135deg,#e8f4ec,#d0ecda);color:#1a6b3a;box-shadow:inset 0 0 0 2px #4a9a6a;"
                            : "background:var(--surface2);color:var(--text2);",
                        ]),
                      },
                      [
                        _[19] ||
                          (_[19] = l(
                            "span",
                            { style: { "font-size": "22px" } },
                            "🤝",
                            -1,
                          )),
                        _[20] ||
                          (_[20] = l(
                            "div",
                            { style: { "text-align": "left" } },
                            [
                              l("div", null, "Дружба"),
                              l(
                                "div",
                                {
                                  style: {
                                    "font-size": "10px",
                                    "font-weight": "400",
                                    opacity: "0.7",
                                  },
                                },
                                " Знайти друга ",
                              ),
                            ],
                            -1,
                          )),
                        c.value === "friends" ? (y(), C("div", th)) : X("", !0),
                      ],
                      4,
                    ),
                  ]),
                  l(
                    "div",
                    {
                      style: ae([
                        {
                          display: "inline-flex",
                          "align-items": "center",
                          gap: "6px",
                          padding: "5px 12px",
                          "border-radius": "20px",
                          "font-size": "12px",
                          "font-weight": "700",
                          "margin-bottom": "20px",
                        },
                        c.value === "romance"
                          ? "background:#fce8ef;color:#d96a8a;border:1px solid #f0b0c0;"
                          : "background:#e8f4ec;color:#2a7a4b;border:1px solid #a0d8b0;",
                      ]),
                    },
                    b(
                      c.value === "romance"
                        ? "💕 Режим 'Романтика' — підбір студентів, які шукають партнерів"
                        : "🤝 Режим 'Дружба' — підбір студентів, які шукають друзів",
                    ),
                    5,
                  ),
                  v.value.length < 2
                    ? (y(),
                      C(
                        "div",
                        nh,
                        b(
                          v.value.length === 0
                            ? "😔 Немає студентів без пари у цьому режимі."
                            : "😔 Для створення пари потрібно щонайменше 2 студенти без пари у цьому режимі.",
                        ),
                        1,
                      ))
                    : (y(),
                      C("div", sh, [
                        l("div", oh, [
                          _[22] ||
                            (_[22] = l(
                              "div",
                              {
                                style: {
                                  "font-size": "11px",
                                  "font-weight": "700",
                                  "text-transform": "uppercase",
                                  "letter-spacing": "0.5px",
                                  color: "#4a90d9",
                                  "margin-bottom": "8px",
                                  "padding-bottom": "6px",
                                  "border-bottom": "2px solid #4a90d9",
                                },
                              },
                              " 👤 Студент А ",
                              -1,
                            )),
                          Te(
                            l(
                              "input",
                              {
                                type: "text",
                                "onUpdate:modelValue":
                                  _[3] || (_[3] = (I) => (m.value = I)),
                                placeholder: "🔍 Пошук...",
                                style: {
                                  "margin-bottom": "8px",
                                  padding: "7px 10px",
                                  border: "2px solid var(--border2)",
                                  "border-radius": "8px",
                                  background: "var(--surface2)",
                                  color: "var(--text)",
                                  "font-family": "inherit",
                                  "font-size": "12px",
                                  outline: "none",
                                },
                              },
                              null,
                              512,
                            ),
                            [[ze, m.value]],
                          ),
                          E.value.length === 0
                            ? (y(), C("div", ih, " Студентів не знайдено "))
                            : (y(),
                              C("div", lh, [
                                (y(!0),
                                C(
                                  ne,
                                  null,
                                  pe(E.value, (I) => {
                                    var le, Me, We;
                                    return (
                                      y(),
                                      C(
                                        "div",
                                        {
                                          key: "a" + I.id,
                                          onClick: (ee) => M(I),
                                          style: ae([
                                            {
                                              "border-radius": "8px",
                                              padding: "9px 10px",
                                              transition: "all 0.15s",
                                              background: "var(--surface)",
                                              display: "flex",
                                              "align-items": "center",
                                              gap: "8px",
                                            },
                                            ((le = f.value) == null
                                              ? void 0
                                              : le.id) === I.id
                                              ? "border:2px solid #4a90d9;background:#e8f2fc;cursor:pointer;"
                                              : ((Me = h.value) == null
                                                    ? void 0
                                                    : Me.id) === I.id
                                                ? "border:2px solid var(--border2);opacity:0.35;cursor:not-allowed;"
                                                : "border:2px solid var(--border2);cursor:pointer;",
                                          ]),
                                        },
                                        [
                                          l("div", ah, b(I.avatar), 1),
                                          l("div", uh, [
                                            l("div", ch, b(I.name), 1),
                                            l("div", dh, b(I.faculty), 1),
                                          ]),
                                          ((We = f.value) == null
                                            ? void 0
                                            : We.id) === I.id
                                            ? (y(), C("div", fh, " ✓ "))
                                            : X("", !0),
                                        ],
                                        12,
                                        rh,
                                      )
                                    );
                                  }),
                                  128,
                                )),
                              ])),
                        ]),
                        l("div", ph, [
                          _[23] ||
                            (_[23] = l(
                              "div",
                              {
                                style: {
                                  "font-size": "11px",
                                  "font-weight": "700",
                                  "text-transform": "uppercase",
                                  "letter-spacing": "0.5px",
                                  color: "#d96a8a",
                                  "margin-bottom": "8px",
                                  "padding-bottom": "6px",
                                  "border-bottom": "2px solid #d96a8a",
                                },
                              },
                              " 👤 Студент Б ",
                              -1,
                            )),
                          Te(
                            l(
                              "input",
                              {
                                type: "text",
                                "onUpdate:modelValue":
                                  _[4] || (_[4] = (I) => (k.value = I)),
                                placeholder: "🔍 Пошук...",
                                style: {
                                  "margin-bottom": "8px",
                                  padding: "7px 10px",
                                  border: "2px solid var(--border2)",
                                  "border-radius": "8px",
                                  background: "var(--surface2)",
                                  color: "var(--text)",
                                  "font-family": "inherit",
                                  "font-size": "12px",
                                  outline: "none",
                                },
                              },
                              null,
                              512,
                            ),
                            [[ze, k.value]],
                          ),
                          f.value
                            ? S.value.length === 0
                              ? (y(), C("div", gh, " Студентів не знайдено "))
                              : (y(),
                                C("div", vh, [
                                  (y(!0),
                                  C(
                                    ne,
                                    null,
                                    pe(S.value, (I) => {
                                      var le, Me, We;
                                      return (
                                        y(),
                                        C(
                                          "div",
                                          {
                                            key: "b" + I.id,
                                            onClick: (ee) => $(I),
                                            style: ae([
                                              {
                                                "border-radius": "8px",
                                                padding: "9px 10px",
                                                transition: "all 0.15s",
                                                background: "var(--surface)",
                                                display: "flex",
                                                "align-items": "center",
                                                gap: "8px",
                                              },
                                              ((le = h.value) == null
                                                ? void 0
                                                : le.id) === I.id
                                                ? "border:2px solid #d96a8a;background:#fce8ef;cursor:pointer;"
                                                : ((Me = f.value) == null
                                                      ? void 0
                                                      : Me.id) === I.id
                                                  ? "border:2px solid var(--border2);opacity:0.35;cursor:not-allowed;"
                                                  : "border:2px solid var(--border2);cursor:pointer;",
                                            ]),
                                          },
                                          [
                                            l("div", bh, b(I.avatar), 1),
                                            l("div", xh, [
                                              l("div", yh, b(I.name), 1),
                                              l("div", _h, b(I.faculty), 1),
                                            ]),
                                            ((We = h.value) == null
                                              ? void 0
                                              : We.id) === I.id
                                              ? (y(), C("div", wh, " ✓ "))
                                              : X("", !0),
                                          ],
                                          12,
                                          mh,
                                        )
                                      );
                                    }),
                                    128,
                                  )),
                                ]))
                            : (y(),
                              C("div", hh, " 👈 Спочатку оберіть Студента А ")),
                        ]),
                        l("div", kh, [
                          _[27] ||
                            (_[27] = l(
                              "div",
                              {
                                style: {
                                  "font-size": "11px",
                                  "font-weight": "700",
                                  "text-transform": "uppercase",
                                  "letter-spacing": "0.5px",
                                  color: "var(--ac)",
                                  "margin-bottom": "8px",
                                  "padding-bottom": "6px",
                                  "border-bottom": "2px solid var(--ac)",
                                },
                              },
                              " ✨ Попередній перегляд ",
                              -1,
                            )),
                          !f.value && !h.value
                            ? (y(),
                              C("div", Ch, [
                                l(
                                  "div",
                                  $h,
                                  b(c.value === "romance" ? "💕" : "🤝"),
                                  1,
                                ),
                                _[24] ||
                                  (_[24] = Oe(" Оберіть двох студентів ", -1)),
                              ]))
                            : f.value && !h.value
                              ? (y(),
                                C("div", Ah, [
                                  l("div", Sh, [
                                    l("div", Eh, b(f.value.avatar), 1),
                                    l("div", Rh, b(f.value.name), 1),
                                    l(
                                      "div",
                                      Th,
                                      b(f.value.faculty) +
                                        " · " +
                                        b(f.value.year),
                                      1,
                                    ),
                                    f.value.mbti
                                      ? (y(), C("div", Oh, b(f.value.mbti), 1))
                                      : X("", !0),
                                  ]),
                                  l("div", Ph, [
                                    (y(!0),
                                    C(
                                      ne,
                                      null,
                                      pe(
                                        ((Re = f.value) == null
                                          ? void 0
                                          : Re.interests) || [],
                                        (I) => (
                                          y(),
                                          C(
                                            "span",
                                            {
                                              key: I,
                                              style: {
                                                "font-size": "10px",
                                                padding: "2px 7px",
                                                background:
                                                  "rgba(74, 144, 217, 0.15)",
                                                color: "#4a90d9",
                                                "border-radius": "10px",
                                                border:
                                                  "1px solid rgba(74, 144, 217, 0.3)",
                                              },
                                            },
                                            b(I),
                                            1,
                                          )
                                        ),
                                      ),
                                      128,
                                    )),
                                  ]),
                                  l("div", Mh, [
                                    l(
                                      "div",
                                      null,
                                      "📚 " + b(f.value.studyHabit),
                                      1,
                                    ),
                                    l(
                                      "div",
                                      null,
                                      "⏰ " + b(f.value.freeTime),
                                      1,
                                    ),
                                  ]),
                                  _[25] ||
                                    (_[25] = l(
                                      "p",
                                      {
                                        style: {
                                          "text-align": "center",
                                          "font-size": "11px",
                                          color: "#4a90d9",
                                          "font-weight": "600",
                                          "margin-bottom": "6px",
                                        },
                                      },
                                      " → Тепер оберіть Студента Б ",
                                      -1,
                                    )),
                                  l(
                                    "button",
                                    {
                                      class: "btn btn-ghost btn-full",
                                      style: { "font-size": "11px" },
                                      onClick:
                                        _[5] ||
                                        (_[5] = (I) => (f.value = null)),
                                    },
                                    " ✕ Очистити ",
                                  ),
                                ]))
                              : f.value && h.value
                                ? (y(),
                                  C("div", Ih, [
                                    l("div", Nh, [
                                      l("div", jh, [
                                        l("div", zh, b(f.value.avatar), 1),
                                        l(
                                          "div",
                                          Lh,
                                          b(f.value.name.split(" ")[0]),
                                          1,
                                        ),
                                        l("div", Dh, b(f.value.faculty), 1),
                                        f.value.mbti
                                          ? (y(),
                                            C("div", Vh, b(f.value.mbti), 1))
                                          : X("", !0),
                                      ]),
                                      l("div", Uh, [
                                        l(
                                          "div",
                                          Fh,
                                          b(
                                            c.value === "romance" ? "💞" : "🤝",
                                          ),
                                          1,
                                        ),
                                        l(
                                          "div",
                                          {
                                            style: ae([
                                              {
                                                "font-size": "9px",
                                                "font-weight": "700",
                                                "margin-top": "2px",
                                                padding: "2px 6px",
                                                "border-radius": "8px",
                                              },
                                              c.value === "romance"
                                                ? "background:#fce8ef;color:#d96a8a;"
                                                : "background:#e8f4ec;color:#2a7a4b;",
                                            ]),
                                          },
                                          b(
                                            c.value === "romance"
                                              ? "Романтика"
                                              : "Друзі",
                                          ),
                                          5,
                                        ),
                                      ]),
                                      l("div", Bh, [
                                        l("div", Hh, b(h.value.avatar), 1),
                                        l(
                                          "div",
                                          Kh,
                                          b(h.value.name.split(" ")[0]),
                                          1,
                                        ),
                                        l("div", qh, b(h.value.faculty), 1),
                                        h.value.mbti
                                          ? (y(),
                                            C("div", Gh, b(h.value.mbti), 1))
                                          : X("", !0),
                                      ]),
                                    ]),
                                    l("div", Wh, [
                                      l("div", Jh, [
                                        _[26] ||
                                          (_[26] = l(
                                            "span",
                                            {
                                              style: {
                                                "font-size": "11px",
                                                color: "var(--text2)",
                                              },
                                            },
                                            "Сумісність",
                                            -1,
                                          )),
                                        l(
                                          "strong",
                                          Yh,
                                          b(z(f.value, h.value)) + "%",
                                          1,
                                        ),
                                      ]),
                                      l("div", Qh, [
                                        l(
                                          "div",
                                          {
                                            style: ae({
                                              width: z(f.value, h.value) + "%",
                                              height: "100%",
                                              background: "var(--ac)",
                                              borderRadius: "3px",
                                              transition: "width 0.4s ease",
                                            }),
                                          },
                                          null,
                                          4,
                                        ),
                                      ]),
                                      ue.value.length
                                        ? (y(),
                                          C(
                                            "div",
                                            Xh,
                                            " ✨ Спільне: " +
                                              b(ue.value.join(", ")),
                                            1,
                                          ))
                                        : X("", !0),
                                    ]),
                                    q.value
                                      ? (y(),
                                        C(
                                          "div",
                                          Zh,
                                          " 🚫 Хтось із них уже відхиляв іншого раніше ",
                                        ))
                                      : X("", !0),
                                    l(
                                      "button",
                                      {
                                        class: "btn btn-primary btn-full",
                                        style: {
                                          "font-size": "13px",
                                          padding: "10px",
                                        },
                                        disabled:
                                          ((Le = G(n).currentUser) == null
                                            ? void 0
                                            : Le.suspended) || q.value,
                                        onClick: oe,
                                      },
                                      b(
                                        c.value === "romance"
                                          ? "💞 Підібрати як пару"
                                          : "🤝 Підібрати як друзів",
                                      ),
                                      9,
                                      eg,
                                    ),
                                    l("div", tg, [
                                      l(
                                        "button",
                                        {
                                          class: "btn btn-ghost",
                                          style: {
                                            flex: "1",
                                            "font-size": "11px",
                                            padding: "6px",
                                          },
                                          onClick:
                                            _[6] ||
                                            (_[6] = (I) => (f.value = null)),
                                        },
                                        " ✕ Очистити А ",
                                      ),
                                      l(
                                        "button",
                                        {
                                          class: "btn btn-ghost",
                                          style: {
                                            flex: "1",
                                            "font-size": "11px",
                                            padding: "6px",
                                          },
                                          onClick:
                                            _[7] ||
                                            (_[7] = (I) => (h.value = null)),
                                        },
                                        " ✕ Очистити Б ",
                                      ),
                                    ]),
                                  ]))
                                : X("", !0),
                        ]),
                      ])),
                ]),
                l("div", ng, [
                  _[36] ||
                    (_[36] = l("h2", null, "📋 Історія пар та відмов", -1)),
                  l("div", sg, [
                    l("div", null, [
                      _[32] ||
                        (_[32] = l(
                          "div",
                          {
                            style: {
                              "font-size": "11px",
                              "font-weight": "700",
                              "text-transform": "uppercase",
                              "letter-spacing": "0.5px",
                              color: "#2a7a4b",
                              "margin-bottom": "10px",
                              "padding-bottom": "6px",
                              "border-bottom": "2px solid #2a7a4b",
                            },
                          },
                          " 💞 Створені пари ",
                          -1,
                        )),
                      H.value.length === 0
                        ? (y(), C("div", og, " Ще немає створених пар "))
                        : (y(),
                          C("div", ig, [
                            (y(!0),
                            C(
                              ne,
                              null,
                              pe(
                                H.value,
                                (I, le) => (
                                  y(),
                                  C(
                                    "div",
                                    {
                                      key: "m" + le,
                                      style: {
                                        background: "#f0faf4",
                                        border: "1px solid #b8e6c8",
                                        "border-radius": "10px",
                                        padding: "12px 14px",
                                      },
                                    },
                                    [
                                      l("div", lg, [
                                        l(
                                          "span",
                                          {
                                            style: ae([
                                              {
                                                "font-size": "10px",
                                                "font-weight": "700",
                                                padding: "2px 8px",
                                                "border-radius": "10px",
                                              },
                                              I.mode === "romance"
                                                ? "background:#fce8ef;color:#d96a8a;border:1px solid #f0b0c0;"
                                                : "background:#e8f4ec;color:#2a7a4b;border:1px solid #a0d8b0;",
                                            ]),
                                          },
                                          b(
                                            I.mode === "romance"
                                              ? "💕 Романтика"
                                              : "🤝 Дружба",
                                          ),
                                          5,
                                        ),
                                        _[30] ||
                                          (_[30] = l(
                                            "span",
                                            {
                                              style: {
                                                "font-size": "10px",
                                                color: "var(--text3)",
                                              },
                                            },
                                            b(100) + "% сумісність",
                                            -1,
                                          )),
                                      ]),
                                      l("div", rg, [
                                        l("div", ag, [
                                          l("div", ug, b(I.avatarA), 1),
                                          l("div", cg, [
                                            l("div", dg, b(I.nameA), 1),
                                            l("div", fg, b(I.facultyA), 1),
                                          ]),
                                        ]),
                                        l(
                                          "div",
                                          pg,
                                          b(I.mode === "romance" ? "💞" : "🤝"),
                                          1,
                                        ),
                                        l("div", hg, [
                                          l("div", gg, [
                                            l("div", vg, b(I.nameB), 1),
                                            l("div", mg, b(I.facultyB), 1),
                                          ]),
                                          l("div", bg, b(I.avatarB), 1),
                                        ]),
                                      ]),
                                      l("div", xg, [
                                        _[31] ||
                                          (_[31] = l(
                                            "div",
                                            {
                                              style: {
                                                "font-size": "10px",
                                                color: "var(--text2)",
                                                "margin-bottom": "6px",
                                                "font-weight": "600",
                                              },
                                            },
                                            " 🙋 Хтось захотів відмовитися? ",
                                            -1,
                                          )),
                                        l("div", yg, [
                                          l(
                                            "button",
                                            {
                                              class: "btn btn-sm",
                                              style: {
                                                flex: "1",
                                                "font-size": "10px",
                                                padding: "5px 8px",
                                                background: "#fff0ee",
                                                color: "#c0392b",
                                                border: "1px solid #fcc",
                                                "border-radius": "7px",
                                                cursor: "pointer",
                                                transition: "all 0.15s",
                                              },
                                              onClick: (Me) => _e(I, "A"),
                                            },
                                            b(I.nameA.split(" ")[0]) +
                                              " відмовляється ❌ ",
                                            9,
                                            _g,
                                          ),
                                          l(
                                            "button",
                                            {
                                              class: "btn btn-sm",
                                              style: {
                                                flex: "1",
                                                "font-size": "10px",
                                                padding: "5px 8px",
                                                background: "#fff0ee",
                                                color: "#c0392b",
                                                border: "1px solid #fcc",
                                                "border-radius": "7px",
                                                cursor: "pointer",
                                                transition: "all 0.15s",
                                              },
                                              onClick: (Me) => _e(I, "B"),
                                            },
                                            b(I.nameB.split(" ")[0]) +
                                              " відмовляється ❌ ",
                                            9,
                                            wg,
                                          ),
                                        ]),
                                      ]),
                                    ],
                                  )
                                ),
                              ),
                              128,
                            )),
                          ])),
                    ]),
                    l("div", null, [
                      _[35] ||
                        (_[35] = l(
                          "div",
                          {
                            style: {
                              "font-size": "11px",
                              "font-weight": "700",
                              "text-transform": "uppercase",
                              "letter-spacing": "0.5px",
                              color: "#c0392b",
                              "margin-bottom": "10px",
                              "padding-bottom": "6px",
                              "border-bottom": "2px solid #c0392b",
                            },
                          },
                          " 🚫 Журнал відмов ",
                          -1,
                        )),
                      V.value.length === 0
                        ? (y(), C("div", kg, " Відмов не зафіксовано "))
                        : (y(),
                          C("div", Cg, [
                            (y(!0),
                            C(
                              ne,
                              null,
                              pe(
                                V.value,
                                (I, le) => (
                                  y(),
                                  C(
                                    "div",
                                    {
                                      key: "r" + le,
                                      style: {
                                        background: "#fff8f0",
                                        border: "1px solid #fde8a0",
                                        "border-radius": "10px",
                                        padding: "10px 13px",
                                        display: "flex",
                                        "align-items": "center",
                                        gap: "10px",
                                      },
                                    },
                                    [
                                      l("div", $g, b(I.avatarRejecter), 1),
                                      l("div", Ag, [
                                        l("div", Sg, b(I.rejecter), 1),
                                        l("div", Eg, [
                                          _[33] ||
                                            (_[33] = Oe(
                                              " відмовився(-лась) від ",
                                              -1,
                                            )),
                                          l("strong", null, b(I.rejected), 1),
                                        ]),
                                        l(
                                          "div",
                                          {
                                            style: ae([
                                              {
                                                "font-size": "9px",
                                                "margin-top": "2px",
                                                padding: "1px 6px",
                                                "border-radius": "6px",
                                                display: "inline-block",
                                              },
                                              I.mode === "romance"
                                                ? "background:#fce8ef;color:#d96a8a;"
                                                : "background:#e8f4ec;color:#2a7a4b;",
                                            ]),
                                          },
                                          b(
                                            I.mode === "romance"
                                              ? "💕 Романтика"
                                              : "🤝 Дружба",
                                          ),
                                          5,
                                        ),
                                      ]),
                                      l("div", Rg, b(I.avatarRejected), 1),
                                      _[34] ||
                                        (_[34] = l(
                                          "div",
                                          { style: { "font-size": "13px" } },
                                          "❌",
                                          -1,
                                        )),
                                    ],
                                  )
                                ),
                              ),
                              128,
                            )),
                          ])),
                    ]),
                  ]),
                ]),
                l("div", Tg, [
                  _[37] || (_[37] = l("h2", null, "💬 Чат метчмейкерів", -1)),
                  _[38] ||
                    (_[38] = l(
                      "p",
                      {
                        style: {
                          "font-size": "13px",
                          color: "var(--text2)",
                          "margin-bottom": "16px",
                        },
                      },
                      " Спілкуйтеся з іншими метчмейкерами в реальному часі. ",
                      -1,
                    )),
                  l(
                    "div",
                    {
                      ref_key: "chatBox",
                      ref: Ee,
                      style: {
                        height: "260px",
                        "overflow-y": "auto",
                        display: "flex",
                        "flex-direction": "column",
                        gap: "8px",
                        padding: "12px",
                        background: "var(--surface2)",
                        "border-radius": "10px",
                        border: "1px solid var(--border2)",
                        "margin-bottom": "12px",
                      },
                    },
                    [
                      $e.value.length === 0
                        ? (y(),
                          C(
                            "div",
                            Og,
                            " Ще немає повідомлень. Привітайтеся! 👋 ",
                          ))
                        : X("", !0),
                      (y(!0),
                      C(
                        ne,
                        null,
                        pe(
                          $e.value,
                          (I, le) => (
                            y(),
                            C(
                              "div",
                              {
                                key: "chat" + le,
                                style: ae([
                                  {
                                    display: "flex",
                                    gap: "8px",
                                    "align-items": "flex-start",
                                  },
                                  I.self ? "flex-direction:row-reverse;" : "",
                                ]),
                              },
                              [
                                l("div", Pg, b(I.avatar), 1),
                                l(
                                  "div",
                                  {
                                    style: ae([
                                      I.self
                                        ? "background:linear-gradient(135deg,#e8f2fc,#d0e8f8);border:1px solid #b0d0f0;border-radius:12px 4px 12px 12px;"
                                        : "background:var(--surface);border:1px solid var(--border2);border-radius:4px 12px 12px 12px;",
                                      {
                                        padding: "8px 12px",
                                        "max-width": "70%",
                                      },
                                    ]),
                                  },
                                  [
                                    l(
                                      "div",
                                      {
                                        style: ae([
                                          {
                                            "font-size": "10px",
                                            "font-weight": "700",
                                            "margin-bottom": "3px",
                                          },
                                          I.self
                                            ? "color:#4a90d9;text-align:right;"
                                            : "color:var(--text2);",
                                        ]),
                                      },
                                      b(I.sender),
                                      5,
                                    ),
                                    l("div", Mg, b(I.text), 1),
                                    l(
                                      "div",
                                      {
                                        style: ae([
                                          {
                                            "font-size": "10px",
                                            color: "var(--text3)",
                                            "margin-top": "3px",
                                          },
                                          I.self ? "text-align:right;" : "",
                                        ]),
                                      },
                                      b(I.time),
                                      5,
                                    ),
                                  ],
                                  4,
                                ),
                              ],
                              4,
                            )
                          ),
                        ),
                        128,
                      )),
                    ],
                    512,
                  ),
                  l("div", Ig, [
                    Te(
                      l(
                        "input",
                        {
                          "onUpdate:modelValue":
                            _[8] || (_[8] = (I) => (be.value = I)),
                          onKeydown: ms(Je, ["enter"]),
                          type: "text",
                          placeholder: "Напишіть повідомлення…",
                          style: {
                            flex: "1",
                            padding: "9px 12px",
                            border: "2px solid var(--border2)",
                            "border-radius": "10px",
                            background: "var(--surface2)",
                            color: "var(--text)",
                            "font-family": "inherit",
                            "font-size": "13px",
                            outline: "none",
                          },
                        },
                        null,
                        544,
                      ),
                      [[ze, be.value]],
                    ),
                    l(
                      "button",
                      {
                        class: "btn btn-primary",
                        style: { padding: "9px 18px", "font-size": "13px" },
                        disabled: !be.value.trim(),
                        onClick: Je,
                      },
                      " Надіслати ➤ ",
                      8,
                      Ng,
                    ),
                  ]),
                ]),
              ]),
            ],
            8,
            Mp,
          )
        );
      };
    },
  },
  zg = { class: "modal" },
  Lg = { class: "block-reasons" },
  Dg = ["onClick"],
  Vg = { class: "fg mt16" },
  Ug = ["placeholder"],
  Fg = { class: "flex gap12 mt16" },
  Bg = ["disabled"],
  Ci = {
    __name: "BlockModal",
    props: {
      target: { type: Object, default: null },
      title: { type: String, default: "Заблокувати" },
      subtitle: { type: String, default: "Оберіть причину." },
      reasons: { type: Array, required: !0 },
      noteLabel: { type: String, default: "Додаткові примітки" },
      notePlaceholder: { type: String, default: "Бачать лише адміністратори…" },
      confirmLabel: { type: String, default: "Підтвердити" },
    },
    emits: ["confirm", "cancel"],
    setup(e) {
      const t = W(""),
        n = W("");
      return (s, o) => {
        var i;
        return (
          y(),
          C(
            "div",
            {
              class: "modal-overlay",
              onClick: o[3] || (o[3] = ln((r) => s.$emit("cancel"), ["self"])),
            },
            [
              l("div", zg, [
                l(
                  "h3",
                  null,
                  b(e.title) +
                    " " +
                    b((i = e.target) == null ? void 0 : i.name) +
                    "?",
                  1,
                ),
                l("p", null, b(e.subtitle), 1),
                l("div", Lg, [
                  (y(!0),
                  C(
                    ne,
                    null,
                    pe(
                      e.reasons,
                      (r) => (
                        y(),
                        C(
                          "div",
                          {
                            key: r,
                            class: fe(["block-option", { sel: t.value === r }]),
                            onClick: (a) => (t.value = r),
                          },
                          b(r),
                          11,
                          Dg,
                        )
                      ),
                    ),
                    128,
                  )),
                ]),
                l("div", Vg, [
                  l("label", null, b(e.noteLabel), 1),
                  Te(
                    l(
                      "textarea",
                      {
                        "onUpdate:modelValue":
                          o[0] || (o[0] = (r) => (n.value = r)),
                        placeholder: e.notePlaceholder,
                      },
                      null,
                      8,
                      Ug,
                    ),
                    [[ze, n.value]],
                  ),
                ]),
                l("div", Fg, [
                  l(
                    "button",
                    {
                      class: "btn btn-ghost",
                      style: { flex: "1" },
                      onClick: o[1] || (o[1] = (r) => s.$emit("cancel")),
                    },
                    " Скасувати ",
                  ),
                  l(
                    "button",
                    {
                      class: "btn btn-danger",
                      style: { flex: "1" },
                      disabled: !t.value,
                      onClick:
                        o[2] ||
                        (o[2] = (r) =>
                          s.$emit("confirm", {
                            reason: t.value,
                            note: n.value,
                          })),
                    },
                    b(e.confirmLabel),
                    9,
                    Bg,
                  ),
                ]),
              ]),
            ],
          )
        );
      };
    },
  },
  Hg = {
    class: "flex gap8",
    style: { "margin-bottom": "14px", "flex-wrap": "wrap" },
  },
  Kg = ["onClick"],
  qg = { class: "tbl" },
  Gg = { style: { "font-size": "11px", color: "var(--text2)" } },
  Wg = { class: "flex gap8" },
  Jg = ["onClick"],
  Yg = ["onClick"],
  Qg = ["onClick"],
  Xg = {
    style: {
      background: "var(--surface, #fff)",
      "border-radius": "18px",
      width: "100%",
      "max-width": "440px",
      "box-shadow": "0 8px 40px rgba(0, 0, 0, 0.18)",
      display: "flex",
      "flex-direction": "column",
      "max-height": "80vh",
      overflow: "hidden",
    },
  },
  Zg = {
    style: {
      display: "flex",
      "align-items": "center",
      gap: "12px",
      padding: "18px 20px",
      "border-bottom": "1px solid var(--border2, #eee)",
    },
  },
  ev = { style: { flex: "1", "min-width": "0" } },
  tv = { style: { "font-weight": "700", "font-size": "14px" } },
  nv = { style: { "font-size": "11px", color: "var(--text2, #888)" } },
  sv = {
    key: 0,
    style: {
      "text-align": "center",
      color: "var(--text3, #bbb)",
      "font-size": "13px",
      margin: "auto",
    },
  },
  ov = { style: { "font-size": "10px", "margin-top": "4px", opacity: "0.65" } },
  iv = {
    style: {
      padding: "14px 16px",
      "border-top": "1px solid var(--border2, #eee)",
      display: "flex",
      gap: "10px",
      "align-items": "flex-end",
    },
  },
  lv = ["onKeydown"],
  rv = ["disabled"],
  av = {
    __name: "StudentsTab",
    props: { users: { type: Array, required: !0 } },
    emits: ["block", "unblock"],
    setup(e) {
      const t = e,
        n = [
          { val: "all", label: "Всі студенти" },
          { val: "waiting", label: "Очікують" },
          { val: "matched", label: "У парі" },
          { val: "blocked", label: "Заблоковані" },
        ],
        s = W("all"),
        o = he(() =>
          s.value === "all"
            ? t.users
            : t.users.filter((k) => k.status === s.value),
        ),
        i = W(!1),
        r = W(null),
        a = W([]),
        u = W(""),
        d = W(null);
      function c(k) {
        ((r.value = k),
          h[k.id] || (h[k.id] = []),
          (a.value = h[k.id]),
          (u.value = ""),
          (i.value = !0));
      }
      function f() {
        ((i.value = !1), (u.value = ""));
      }
      const h = {};
      function m() {
        const k = u.value.trim();
        if (!k) return;
        const v = {
          from: "admin",
          text: k,
          time: new Date().toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          }),
        };
        (a.value.push(v),
          (u.value = ""),
          st(() => {
            d.value && (d.value.scrollTop = d.value.scrollHeight);
          }));
      }
      return (k, v) => {
        var E, S;
        return (
          y(),
          C("div", null, [
            l("div", Hg, [
              (y(),
              C(
                ne,
                null,
                pe(n, (A) =>
                  l(
                    "button",
                    {
                      key: A.val,
                      class: "btn btn-ghost btn-sm",
                      style: ae(
                        s.value === A.val
                          ? "background:var(--ac2);color:var(--ac);border-color:var(--ac3)"
                          : "",
                      ),
                      onClick: (M) => (s.value = A.val),
                    },
                    b(A.label),
                    13,
                    Kg,
                  ),
                ),
                64,
              )),
            ]),
            l("table", qg, [
              v[2] ||
                (v[2] = l(
                  "thead",
                  null,
                  [
                    l("tr", null, [
                      l("th", null, "Студент"),
                      l("th", null, "Факультет"),
                      l("th", null, "Режим"),
                      l("th", null, "Статус"),
                      l("th", null, "Дії"),
                    ]),
                  ],
                  -1,
                )),
              l("tbody", null, [
                (y(!0),
                C(
                  ne,
                  null,
                  pe(
                    o.value,
                    (A) => (
                      y(),
                      C("tr", { key: A.id }, [
                        l("td", null, [
                          l("strong", null, b(A.name), 1),
                          v[1] || (v[1] = l("br", null, null, -1)),
                          l("span", Gg, b(A.email), 1),
                        ]),
                        l("td", null, b(A.faculty), 1),
                        l("td", null, b(A.mode === "romance" ? "💕" : "🤝"), 1),
                        l("td", null, [
                          l(
                            "span",
                            { class: fe(["badge", "b-" + A.status]) },
                            b(A.status),
                            3,
                          ),
                        ]),
                        l("td", null, [
                          l("div", Wg, [
                            A.status !== "blocked"
                              ? (y(),
                                C(
                                  "button",
                                  {
                                    key: 0,
                                    class: "btn btn-danger btn-xs",
                                    onClick: (M) => k.$emit("block", A),
                                  },
                                  " Заблокувати ",
                                  8,
                                  Jg,
                                ))
                              : (y(),
                                C(
                                  "button",
                                  {
                                    key: 1,
                                    class: "btn btn-warn btn-xs",
                                    onClick: (M) => k.$emit("unblock", A),
                                  },
                                  " Розблокувати ",
                                  8,
                                  Yg,
                                )),
                            l(
                              "button",
                              {
                                class: "btn btn-ghost btn-xs",
                                onClick: (M) => c(A),
                              },
                              " 💬 Чат ",
                              8,
                              Qg,
                            ),
                          ]),
                        ]),
                      ])
                    ),
                  ),
                  128,
                )),
              ]),
            ]),
            (y(),
            nt(ea, { to: "body" }, [
              i.value
                ? (y(),
                  C(
                    "div",
                    {
                      key: 0,
                      style: {
                        position: "fixed",
                        inset: "0",
                        background: "rgba(0, 0, 0, 0.45)",
                        "z-index": "1000",
                        display: "flex",
                        "align-items": "center",
                        "justify-content": "center",
                        padding: "16px",
                      },
                      onClick: ln(f, ["self"]),
                    },
                    [
                      l("div", Xg, [
                        l("div", Zg, [
                          v[3] ||
                            (v[3] = l(
                              "div",
                              {
                                style: {
                                  width: "38px",
                                  height: "38px",
                                  "border-radius": "50%",
                                  background: "var(--ac2, #e8f0fe)",
                                  display: "flex",
                                  "align-items": "center",
                                  "justify-content": "center",
                                  "font-size": "18px",
                                  "flex-shrink": "0",
                                },
                              },
                              " 🛡️ ",
                              -1,
                            )),
                          l("div", ev, [
                            l(
                              "div",
                              tv,
                              b((E = r.value) == null ? void 0 : E.name),
                              1,
                            ),
                            l(
                              "div",
                              nv,
                              b((S = r.value) == null ? void 0 : S.email) +
                                " · Повідомлення від адміна ",
                              1,
                            ),
                          ]),
                          l(
                            "button",
                            {
                              onClick: f,
                              style: {
                                background: "none",
                                border: "none",
                                "font-size": "20px",
                                cursor: "pointer",
                                color: "var(--text2, #888)",
                                padding: "4px",
                                "line-height": "1",
                              },
                            },
                            " × ",
                          ),
                        ]),
                        l(
                          "div",
                          {
                            ref_key: "msgScroll",
                            ref: d,
                            style: {
                              flex: "1",
                              "overflow-y": "auto",
                              padding: "16px 20px",
                              display: "flex",
                              "flex-direction": "column",
                              gap: "10px",
                              "min-height": "200px",
                            },
                          },
                          [
                            a.value.length === 0
                              ? (y(),
                                C(
                                  "div",
                                  sv,
                                  " Ще немає повідомлень. Надішліть перше повідомлення. ",
                                ))
                              : X("", !0),
                            (y(!0),
                            C(
                              ne,
                              null,
                              pe(
                                a.value,
                                (A, M) => (
                                  y(),
                                  C(
                                    "div",
                                    {
                                      key: M,
                                      style: ae([
                                        { display: "flex" },
                                        A.from === "admin"
                                          ? "justify-content:flex-end;"
                                          : "justify-content:flex-start;",
                                      ]),
                                    },
                                    [
                                      l(
                                        "div",
                                        {
                                          style: ae([
                                            {
                                              "max-width": "80%",
                                              padding: "9px 13px",
                                              "border-radius": "14px",
                                              "font-size": "13px",
                                              "line-height": "1.45",
                                            },
                                            A.from === "admin"
                                              ? "background:var(--ac,#3a4f8c);color:#fff;border-bottom-right-radius:4px;"
                                              : "background:var(--surface2,#f3f4f6);color:var(--text,#222);border-bottom-left-radius:4px;",
                                          ]),
                                        },
                                        [
                                          l("div", null, b(A.text), 1),
                                          l("div", ov, b(A.time), 1),
                                        ],
                                        4,
                                      ),
                                    ],
                                    4,
                                  )
                                ),
                              ),
                              128,
                            )),
                          ],
                          512,
                        ),
                        l("div", iv, [
                          Te(
                            l(
                              "textarea",
                              {
                                "onUpdate:modelValue":
                                  v[0] || (v[0] = (A) => (u.value = A)),
                                placeholder: "Написати як адмін…",
                                rows: "2",
                                onKeydown: ms(ln(m, ["exact", "prevent"]), [
                                  "enter",
                                ]),
                                style: {
                                  flex: "1",
                                  resize: "none",
                                  border: "2px solid var(--border2, #ddd)",
                                  "border-radius": "10px",
                                  padding: "9px 12px",
                                  "font-family": "inherit",
                                  "font-size": "13px",
                                  background: "var(--surface2, #f7f7f7)",
                                  color: "var(--text, #222)",
                                  outline: "none",
                                  "line-height": "1.4",
                                },
                              },
                              null,
                              40,
                              lv,
                            ),
                            [[ze, u.value]],
                          ),
                          l(
                            "button",
                            {
                              onClick: m,
                              disabled: !u.value.trim(),
                              style: ae([
                                {
                                  padding: "9px 18px",
                                  "border-radius": "10px",
                                  border: "none",
                                  "font-weight": "700",
                                  "font-size": "13px",
                                  cursor: "pointer",
                                  transition: "all 0.15s",
                                  "white-space": "nowrap",
                                },
                                u.value.trim()
                                  ? "background:var(--ac,#3a4f8c);color:#fff;"
                                  : "background:var(--surface2,#eee);color:var(--text3,#bbb);cursor:not-allowed;",
                              ]),
                            },
                            " Надіслати 🛡️ ",
                            12,
                            rv,
                          ),
                        ]),
                      ]),
                    ],
                  ))
                : X("", !0),
            ])),
          ])
        );
      };
    },
  },
  uv = { class: "tbl" },
  cv = { style: { "font-size": "11px", color: "var(--text2)" } },
  dv = { class: "flex gap8" },
  fv = ["onClick"],
  pv = ["onClick"],
  hv = ["onClick"],
  gv = {
    __name: "MatchmakersTab",
    props: { matchmakers: { type: Array, required: !0 } },
    emits: ["suspend", "reinstate", "chat"],
    setup(e) {
      return (t, n) => (
        y(),
        C("table", uv, [
          n[1] ||
            (n[1] = l(
              "thead",
              null,
              [
                l("tr", null, [
                  l("th", null, "Метчмейкер"),
                  l("th", null, "Створено пар"),
                  l("th", null, "Відхилено"),
                  l("th", null, "Статус"),
                  l("th", null, "Дії"),
                ]),
              ],
              -1,
            )),
          l("tbody", null, [
            (y(!0),
            C(
              ne,
              null,
              pe(
                e.matchmakers,
                (s) => (
                  y(),
                  C("tr", { key: s.id }, [
                    l("td", null, [
                      l("strong", null, b(s.name), 1),
                      n[0] || (n[0] = l("br", null, null, -1)),
                      l("span", cv, b(s.email), 1),
                    ]),
                    l("td", null, b(s.matched), 1),
                    l("td", null, b(s.declined), 1),
                    l("td", null, [
                      l(
                        "span",
                        {
                          class: fe([
                            "badge",
                            s.suspended ? "b-suspended" : "b-active",
                          ]),
                        },
                        b(s.suspended ? "відсторонений" : "активний"),
                        3,
                      ),
                    ]),
                    l("td", null, [
                      l("div", dv, [
                        s.suspended
                          ? (y(),
                            C(
                              "button",
                              {
                                key: 1,
                                class: "btn btn-warn btn-xs",
                                onClick: (o) => t.$emit("reinstate", s),
                              },
                              " Відновити ",
                              8,
                              pv,
                            ))
                          : (y(),
                            C(
                              "button",
                              {
                                key: 0,
                                class: "btn btn-danger btn-xs",
                                onClick: (o) => t.$emit("suspend", s),
                              },
                              " Відсторонити ",
                              8,
                              fv,
                            )),
                        l(
                          "button",
                          {
                            class: "btn btn-ghost btn-xs",
                            onClick: (o) => t.$emit("chat", s),
                          },
                          " Повідомлення ",
                          8,
                          hv,
                        ),
                      ]),
                    ]),
                  ])
                ),
              ),
              128,
            )),
          ]),
        ])
      );
    },
  },
  vv = { key: 0, class: "tcenter", style: { padding: "28px" } },
  mv = { key: 1 },
  bv = {
    class: "flex gap8",
    style: { "margin-bottom": "14px", "flex-wrap": "wrap" },
  },
  xv = ["onClick"],
  yv = { class: "tbl" },
  _v = { style: { "font-size": "11px", color: "var(--text2)" } },
  wv = {
    style: {
      "max-width": "200px",
      "font-size": "12px",
      color: "var(--text2)",
      "font-style": "italic",
    },
  },
  kv = { key: 0, class: "flex gap8" },
  Cv = ["onClick"],
  $v = ["onClick"],
  Av = { key: 1, style: { "font-size": "11px", color: "var(--text3)" } },
  Sv = {
    __name: "ApplicationsTab",
    props: { applications: { type: Array, required: !0 } },
    emits: ["approve", "reject"],
    setup(e) {
      const t = e,
        n = [
          { val: "all", label: "Всі" },
          { val: "pending", label: "Очікують" },
          { val: "approved", label: "Схвалені" },
          { val: "rejected", label: "Відхилені" },
        ],
        s = W("all"),
        o = he(() =>
          s.value === "all"
            ? t.applications
            : t.applications.filter((r) => r.status === s.value),
        );
      function i(r) {
        return (
          { approved: "b-active", rejected: "b-blocked", pending: "b-waiting" }[
            r
          ] ?? ""
        );
      }
      return (r, a) => (
        y(),
        C("div", null, [
          e.applications.length === 0
            ? (y(),
              C("div", vv, [
                ...(a[0] || (a[0] = [l("p", null, "Заявок ще немає.", -1)])),
              ]))
            : (y(),
              C("div", mv, [
                l("div", bv, [
                  (y(),
                  C(
                    ne,
                    null,
                    pe(n, (u) =>
                      l(
                        "button",
                        {
                          key: u.val,
                          class: "btn btn-ghost btn-sm",
                          style: ae(
                            s.value === u.val
                              ? "background:var(--ac2);color:var(--ac);border-color:var(--ac3)"
                              : "",
                          ),
                          onClick: (d) => (s.value = u.val),
                        },
                        b(u.label),
                        13,
                        xv,
                      ),
                    ),
                    64,
                  )),
                ]),
                l("table", yv, [
                  a[2] ||
                    (a[2] = l(
                      "thead",
                      null,
                      [
                        l("tr", null, [
                          l("th", null, "Кандидат"),
                          l("th", null, "Факультет"),
                          l("th", null, "Курс"),
                          l("th", null, "Мотивація"),
                          l("th", null, "Статус"),
                          l("th", null, "Дії"),
                        ]),
                      ],
                      -1,
                    )),
                  l("tbody", null, [
                    (y(!0),
                    C(
                      ne,
                      null,
                      pe(
                        o.value,
                        (u) => (
                          y(),
                          C("tr", { key: u.id }, [
                            l("td", null, [
                              l("strong", null, b(u.name), 1),
                              a[1] || (a[1] = l("br", null, null, -1)),
                              l("span", _v, b(u.email), 1),
                            ]),
                            l("td", null, b(u.faculty), 1),
                            l("td", null, b(u.year), 1),
                            l(
                              "td",
                              wv,
                              ' "' +
                                b(u.motivation.slice(0, 80)) +
                                b(u.motivation.length > 80 ? "…" : "") +
                                '" ',
                              1,
                            ),
                            l("td", null, [
                              l(
                                "span",
                                { class: fe(["badge", i(u.status)]) },
                                b(u.status),
                                3,
                              ),
                            ]),
                            l("td", null, [
                              u.status === "pending"
                                ? (y(),
                                  C("div", kv, [
                                    l(
                                      "button",
                                      {
                                        class: "btn btn-secondary btn-xs",
                                        onClick: (d) => r.$emit("approve", u),
                                      },
                                      " Схвалити ✓ ",
                                      8,
                                      Cv,
                                    ),
                                    l(
                                      "button",
                                      {
                                        class: "btn btn-danger btn-xs",
                                        onClick: (d) => r.$emit("reject", u),
                                      },
                                      " Відхилити ✕ ",
                                      8,
                                      $v,
                                    ),
                                  ]))
                                : (y(), C("span", Av, "Розглянуто")),
                            ]),
                          ])
                        ),
                      ),
                      128,
                    )),
                  ]),
                ]),
              ])),
        ])
      );
    },
  },
  Ev = { key: 0, class: "tcenter", style: { padding: "20px" } },
  Rv = { class: "log-text" },
  Tv = { class: "log-time" },
  Ov = {
    __name: "ActivityLog",
    props: { log: { type: Array, required: !0 } },
    setup(e) {
      return (t, n) => (
        y(),
        C("div", null, [
          e.log.length === 0
            ? (y(),
              C("div", Ev, [
                ...(n[0] ||
                  (n[0] = [l("p", null, "Ще немає активності.", -1)])),
              ]))
            : X("", !0),
          (y(!0),
          C(
            ne,
            null,
            pe(
              e.log,
              (s, o) => (
                y(),
                C("div", { key: o, class: "log-item" }, [
                  l("div", { class: fe(["log-dot", s.type]) }, null, 2),
                  l("div", Rv, b(s.text), 1),
                  l("div", Tv, b(s.time), 1),
                ])
              ),
            ),
            128,
          )),
        ])
      );
    },
  },
  Pv = { class: "app-shell" },
  Mv = { class: "page page-wide" },
  Iv = { class: "stats-row" },
  Nv = { class: "stat-card" },
  jv = { class: "stat-num" },
  zv = { class: "stat-card" },
  Lv = { class: "stat-num" },
  Dv = { class: "stat-card" },
  Vv = { class: "stat-num" },
  Uv = { class: "stat-card" },
  Fv = { class: "stat-num" },
  Bv = { class: "card" },
  Hv = { class: "tabs-row" },
  Kv = {
    key: 0,
    style: {
      position: "absolute",
      top: "6px",
      right: "6px",
      background: "#e53935",
      color: "#fff",
      "font-size": "9px",
      "font-weight": "700",
      "min-width": "16px",
      height: "16px",
      "border-radius": "8px",
      display: "flex",
      "align-items": "center",
      "justify-content": "center",
      padding: "0 3px",
    },
  },
  qv = {
    key: 4,
    style: {
      display: "grid",
      "grid-template-columns": "220px 1fr",
      gap: "0",
      "min-height": "520px",
      "border-top": "1px solid var(--border2)",
    },
  },
  Gv = {
    style: {
      "border-right": "1px solid var(--border2)",
      display: "flex",
      "flex-direction": "column",
    },
  },
  Wv = { style: { flex: "1", "overflow-y": "auto" } },
  Jv = ["onClick"],
  Yv = { style: { position: "relative", "flex-shrink": "0" } },
  Qv = { style: { flex: "1", "min-width": "0" } },
  Xv = {
    style: {
      "font-weight": "700",
      "font-size": "13px",
      "white-space": "nowrap",
      overflow: "hidden",
      "text-overflow": "ellipsis",
    },
  },
  Zv = { style: { "font-size": "10px", color: "var(--text2)" } },
  em = {
    key: 0,
    style: {
      background: "#e53935",
      color: "#fff",
      "font-size": "9px",
      "font-weight": "700",
      "min-width": "16px",
      height: "16px",
      "border-radius": "8px",
      display: "flex",
      "align-items": "center",
      "justify-content": "center",
      padding: "0 3px",
      "flex-shrink": "0",
    },
  },
  tm = { style: { display: "flex", "flex-direction": "column" } },
  nm = {
    key: 0,
    style: {
      flex: "1",
      display: "flex",
      "flex-direction": "column",
      "align-items": "center",
      "justify-content": "center",
      gap: "10px",
      color: "var(--text3)",
      padding: "40px",
    },
  },
  sm = {
    style: {
      display: "flex",
      "align-items": "center",
      gap: "12px",
      padding: "14px 18px",
      "border-bottom": "1px solid var(--border2)",
    },
  },
  om = { style: { flex: "1" } },
  im = { style: { "font-weight": "700", "font-size": "14px" } },
  lm = {
    style: { "font-size": "11px", color: "#4caf50", "font-weight": "600" },
  },
  rm = {
    key: 0,
    style: {
      "text-align": "center",
      color: "var(--text3)",
      "font-size": "13px",
      margin: "auto",
    },
  },
  am = {
    key: 0,
    style: {
      "text-align": "center",
      "font-size": "10px",
      color: "var(--text3)",
      margin: "4px 0",
      display: "flex",
      "align-items": "center",
      gap: "8px",
    },
  },
  um = { style: { "max-width": "72%" } },
  cm = {
    style: {
      padding: "14px 16px",
      "border-top": "1px solid var(--border2)",
      display: "flex",
      gap: "10px",
      "align-items": "flex-end",
    },
  },
  dm = ["placeholder", "onKeydown"],
  fm = ["disabled"],
  pm = {
    __name: "AdminView",
    setup(e) {
      const t = bt(),
        n = Tt(),
        s = Gt(),
        { showToast: o } = Lt();
      function i() {
        (n.logout(), t.push("/"));
      }
      const r = W([
          {
            id: 1,
            name: "Alex Johnson",
            email: "user@uni.edu",
            faculty: "Engineering",
            mode: "romance",
            status: "waiting",
          },
          {
            id: 2,
            name: "Каміла Жмака",
            email: "kamilochkaonelove@gmail.com",
            faculty: "Математики та цифрових технологій",
            mode: "friends",
            status: "waiting",
          },
          {
            id: 5,
            name: "Катя Брила",
            email: "katyabryla@gmail.com",
            faculty: "Математики та цифрових технологій",
            mode: "friends",
            status: "waiting",
          },
          {
            id: 6,
            name: "Omar K.",
            email: "omar@uni.edu",
            faculty: "Business",
            mode: "friends",
            status: "matched",
          },
          {
            id: 7,
            name: "Luca M.",
            email: "luca@uni.edu",
            faculty: "Medicine",
            mode: "romance",
            status: "blocked",
          },
          {
            id: 8,
            name: "Jana P.",
            email: "jana@uni.edu",
            faculty: "Arts",
            mode: "friends",
            status: "waiting",
          },
        ]),
        a = W([
          {
            id: 3,
            name: "Катря Мойсей",
            email: "matchmaker@uni.edu",
            suspended: !1,
            suspendReason: "",
            matched: 12,
            declined: 2,
          },
          {
            id: 9,
            name: "Casey Wu",
            email: "casey@uni.edu",
            suspended: !1,
            suspendReason: "",
            matched: 8,
            declined: 5,
          },
          {
            id: 10,
            name: "Riley Fox",
            email: "riley@uni.edu",
            suspended: !0,
            suspendReason: "Inappropriate decline messages",
            matched: 3,
            declined: 9,
          },
        ]),
        u = W("users"),
        d = W([
          {
            id: "a1",
            name: "Morgan Ellis",
            role: "Головний адмін",
            avatar: "👩‍💼",
            color: "#7c3aed",
          },
          {
            id: "a2",
            name: "Chris Park",
            role: "Адміністратор даних",
            avatar: "🧑‍💻",
            color: "#0891b2",
          },
          {
            id: "a3",
            name: "Sam Nguyen",
            role: "Служба підтримки",
            avatar: "👨‍🔧",
            color: "#b45309",
          },
        ]),
        c = W(null),
        f = W(""),
        h = W(null),
        m = W({}),
        k = W({}),
        v = he(() => (c.value ? (m.value[c.value.id] ?? []) : [])),
        E = he(() => Object.values(k.value).reduce((ee, U) => ee + U, 0));
      function S(ee) {
        return k.value[ee] ?? 0;
      }
      function A(ee) {
        ((c.value = ee), (k.value[ee.id] = 0), st(M));
      }
      function M() {
        h.value && (h.value.scrollTop = h.value.scrollHeight);
      }
      function $() {
        return new Date().toLocaleTimeString([], {
          hour: "2-digit",
          minute: "2-digit",
        });
      }
      function z() {
        return new Date().toLocaleDateString([], {
          month: "short",
          day: "numeric",
        });
      }
      function ue() {
        const ee = f.value.trim();
        if (!ee || !c.value) return;
        const U = c.value.id;
        (m.value[U] || (m.value[U] = []),
          m.value[U].push({ fromMe: !0, text: ee, time: $(), date: z() }),
          (f.value = ""),
          st(M),
          setTimeout(
            () => {
              var D;
              if (!m.value[U]) return;
              const w = [
                  "Зрозумів, дякую!",
                  "Прийнято.",
                  "Зробимо 🛡️",
                  "Вже працюю над цим.",
                  "Дякую за інформацію!",
                ],
                F = w[Math.floor(Math.random() * w.length)];
              (m.value[U].push({ fromMe: !1, text: F, time: $(), date: z() }),
                ((D = c.value) == null ? void 0 : D.id) !== U
                  ? (k.value[U] = (k.value[U] ?? 0) + 1)
                  : st(M));
            },
            1200 + Math.random() * 800,
          ));
      }
      tn(v, () => st(M), { deep: !0 });
      const q = W(!1),
        H = W(null),
        V = [
          "Неприйнятні повідомлення",
          "Домагання чи булінг",
          "Фейковий профіль",
          "Спам",
          "Дискримінаційна поведінка",
          "Інші порушення",
        ];
      function oe(ee) {
        ((H.value = ee), (q.value = !0));
      }
      function _e({ reason: ee }) {
        ((H.value.status = "blocked"),
          n.blockUser(H.value, ee),
          s.addLog("block", `Адмін заблокував(-ла) ${H.value.name}: ${ee}`),
          (q.value = !1),
          o(`🚫 ${H.value.name} заблоковано`));
      }
      function $e(ee) {
        ((ee.status = "active"),
          n.unblockUser(ee),
          s.addLog("warn", `Адмін розблокував(-ла) ${ee.name}`),
          o(`✅ ${ee.name} розблоковано`));
      }
      const be = W(!1),
        Ee = W(null),
        Je = [
          "Неприйнятні повідомлення відмови",
          "Упередженість при підборі",
          "Ігнорування черги",
          "Скарга на домагання",
          "Зловживання даними платформи",
        ];
      function N(ee) {
        ((Ee.value = ee), (be.value = !0));
      }
      function _({ reason: ee }) {
        (n.suspendMM(Ee.value, ee),
          s.addLog(
            "block",
            `Адмін відсторонив(-ла) метчмейкера ${Ee.value.name}: ${ee}`,
          ),
          (be.value = !1),
          o(`⚠️ ${Ee.value.name} відсторонено`));
      }
      function J(ee) {
        (n.reinstateMM(ee),
          s.addLog("warn", `Адмін відновив(-ла) метчмейкера ${ee.name}`),
          o(`✅ ${ee.name} відновлено`));
      }
      function Re(ee) {
        (n.approveMMApp(ee),
          s.addLog(
            "match",
            `Адмін схвалив(-ла) заявку метчмейкера: ${ee.name}`,
          ),
          o(`✅ ${ee.name} схвалено як метчмейкера`));
      }
      function Le(ee) {
        (n.rejectMMApp(ee),
          s.addLog(
            "reject",
            `Адмін відхилив(-ла) заявку метчмейкера: ${ee.name}`,
          ),
          o(`✕ Заявку ${ee.name} відхилено`));
      }
      const I = W(!1),
        le = W(null),
        Me = W([]);
      function We(ee) {
        ((le.value = ee), (Me.value = []), (I.value = !0));
      }
      return (ee, U) => (
        y(),
        C("div", Pv, [
          Pe(
            un,
            {
              user: G(n).currentUser,
              route: "admin",
              onGo: U[0] || (U[0] = (w) => G(t).push("/" + w)),
              onLogout: i,
            },
            null,
            8,
            ["user"],
          ),
          l("div", Mv, [
            U[24] ||
              (U[24] = l(
                "div",
                { class: "flex-between", style: { "margin-bottom": "22px" } },
                [
                  l("h1", null, "🛡️ Панель адміністратора"),
                  l(
                    "span",
                    {
                      class: "badge b-suspended",
                      style: { "font-size": "12px", padding: "5px 12px" },
                    },
                    "АДМІН",
                  ),
                ],
                -1,
              )),
            l("div", Iv, [
              l("div", Nv, [
                l("div", jv, b(r.value.length), 1),
                U[13] ||
                  (U[13] = l("div", { class: "stat-lbl" }, "Студенти", -1)),
              ]),
              l("div", zv, [
                l("div", Lv, b(a.value.length), 1),
                U[14] ||
                  (U[14] = l("div", { class: "stat-lbl" }, "Метчмейкери", -1)),
              ]),
              l("div", Dv, [
                l(
                  "div",
                  Vv,
                  b(r.value.filter((w) => w.status === "blocked").length),
                  1,
                ),
                U[15] ||
                  (U[15] = l("div", { class: "stat-lbl" }, "Заблоковані", -1)),
              ]),
              l("div", Uv, [
                l("div", Fv, b(a.value.filter((w) => w.suspended).length), 1),
                U[16] ||
                  (U[16] = l(
                    "div",
                    { class: "stat-lbl" },
                    "Відсторонені ММ",
                    -1,
                  )),
              ]),
            ]),
            l("div", Bv, [
              l("div", Hv, [
                l(
                  "button",
                  {
                    class: fe(["tab-btn", { act: u.value === "users" }]),
                    onClick: U[1] || (U[1] = (w) => (u.value = "users")),
                  },
                  " 👥 Студенти ",
                  2,
                ),
                l(
                  "button",
                  {
                    class: fe(["tab-btn", { act: u.value === "matchmakers" }]),
                    onClick: U[2] || (U[2] = (w) => (u.value = "matchmakers")),
                  },
                  " 🔮 Метчмейкери ",
                  2,
                ),
                l(
                  "button",
                  {
                    class: fe(["tab-btn", { act: u.value === "applications" }]),
                    onClick: U[3] || (U[3] = (w) => (u.value = "applications")),
                  },
                  " 📝 Заявки ",
                  2,
                ),
                l(
                  "button",
                  {
                    class: fe(["tab-btn", { act: u.value === "log" }]),
                    onClick: U[4] || (U[4] = (w) => (u.value = "log")),
                  },
                  " 📋 Журнал активності ",
                  2,
                ),
                l(
                  "button",
                  {
                    class: fe(["tab-btn", { act: u.value === "adminchat" }]),
                    onClick: U[5] || (U[5] = (w) => (u.value = "adminchat")),
                    style: { position: "relative" },
                  },
                  [
                    U[17] || (U[17] = Oe(" 💬 Чат адмінів ", -1)),
                    E.value > 0
                      ? (y(), C("span", Kv, b(E.value), 1))
                      : X("", !0),
                  ],
                  2,
                ),
              ]),
              u.value === "users"
                ? (y(),
                  nt(
                    av,
                    { key: 0, users: r.value, onBlock: oe, onUnblock: $e },
                    null,
                    8,
                    ["users"],
                  ))
                : X("", !0),
              u.value === "matchmakers"
                ? (y(),
                  nt(
                    gv,
                    {
                      key: 1,
                      matchmakers: a.value,
                      onSuspend: N,
                      onReinstate: J,
                      onChat: We,
                    },
                    null,
                    8,
                    ["matchmakers"],
                  ))
                : X("", !0),
              u.value === "applications"
                ? (y(),
                  nt(
                    Sv,
                    {
                      key: 2,
                      applications: G(n).mmApplications,
                      onApprove: Re,
                      onReject: Le,
                    },
                    null,
                    8,
                    ["applications"],
                  ))
                : X("", !0),
              u.value === "log"
                ? (y(),
                  nt(Ov, { key: 3, log: G(s).activityLog }, null, 8, ["log"]))
                : X("", !0),
              u.value === "adminchat"
                ? (y(),
                  C("div", qv, [
                    l("div", Gv, [
                      U[19] ||
                        (U[19] = l(
                          "div",
                          {
                            style: {
                              padding: "14px 16px",
                              "font-size": "11px",
                              "font-weight": "700",
                              "text-transform": "uppercase",
                              "letter-spacing": "0.5px",
                              color: "var(--text2)",
                              "border-bottom": "1px solid var(--border2)",
                            },
                          },
                          " Адміни онлайн ",
                          -1,
                        )),
                      l("div", Wv, [
                        (y(!0),
                        C(
                          ne,
                          null,
                          pe(d.value, (w) => {
                            var F;
                            return (
                              y(),
                              C(
                                "div",
                                {
                                  key: w.id,
                                  onClick: (D) => A(w),
                                  style: ae([
                                    {
                                      display: "flex",
                                      "align-items": "center",
                                      gap: "10px",
                                      padding: "12px 16px",
                                      cursor: "pointer",
                                      transition: "background 0.15s",
                                      "border-bottom":
                                        "1px solid var(--border2)",
                                    },
                                    ((F = c.value) == null ? void 0 : F.id) ===
                                    w.id
                                      ? "background:var(--ac2);"
                                      : "background:transparent;",
                                  ]),
                                },
                                [
                                  l("div", Yv, [
                                    l(
                                      "div",
                                      {
                                        style: ae([
                                          {
                                            width: "36px",
                                            height: "36px",
                                            "border-radius": "50%",
                                            display: "flex",
                                            "align-items": "center",
                                            "justify-content": "center",
                                            "font-size": "18px",
                                            "font-weight": "700",
                                          },
                                          `background:${w.color}22;`,
                                        ]),
                                      },
                                      b(w.avatar),
                                      5,
                                    ),
                                    U[18] ||
                                      (U[18] = l(
                                        "div",
                                        {
                                          style: {
                                            position: "absolute",
                                            bottom: "1px",
                                            right: "1px",
                                            width: "9px",
                                            height: "9px",
                                            "border-radius": "50%",
                                            background: "#4caf50",
                                            border:
                                              "2px solid var(--surface, #fff)",
                                          },
                                        },
                                        null,
                                        -1,
                                      )),
                                  ]),
                                  l("div", Qv, [
                                    l("div", Xv, b(w.name), 1),
                                    l("div", Zv, b(w.role), 1),
                                  ]),
                                  S(w.id) > 0
                                    ? (y(), C("div", em, b(S(w.id)), 1))
                                    : X("", !0),
                                ],
                                12,
                                Jv,
                              )
                            );
                          }),
                          128,
                        )),
                      ]),
                    ]),
                    l("div", tm, [
                      c.value
                        ? (y(),
                          C(
                            ne,
                            { key: 1 },
                            [
                              l("div", sm, [
                                l(
                                  "div",
                                  {
                                    style: ae([
                                      {
                                        width: "36px",
                                        height: "36px",
                                        "border-radius": "50%",
                                        display: "flex",
                                        "align-items": "center",
                                        "justify-content": "center",
                                        "font-size": "18px",
                                      },
                                      `background:${c.value.color}22;`,
                                    ]),
                                  },
                                  b(c.value.avatar),
                                  5,
                                ),
                                l("div", om, [
                                  l("div", im, b(c.value.name), 1),
                                  l(
                                    "div",
                                    lm,
                                    " ● Онлайн · " + b(c.value.role),
                                    1,
                                  ),
                                ]),
                                U[21] ||
                                  (U[21] = l(
                                    "span",
                                    {
                                      style: {
                                        "font-size": "10px",
                                        background: "var(--ac2)",
                                        color: "var(--ac)",
                                        padding: "3px 9px",
                                        "border-radius": "10px",
                                        "font-weight": "700",
                                        border: "1px solid var(--ac3)",
                                      },
                                    },
                                    "Лише для адмінів",
                                    -1,
                                  )),
                              ]),
                              l(
                                "div",
                                {
                                  ref_key: "msgScroll",
                                  ref: h,
                                  style: {
                                    flex: "1",
                                    "overflow-y": "auto",
                                    padding: "16px 18px",
                                    display: "flex",
                                    "flex-direction": "column",
                                    gap: "10px",
                                    "min-height": "300px",
                                  },
                                },
                                [
                                  v.value.length === 0
                                    ? (y(),
                                      C(
                                        "div",
                                        rm,
                                        " Початок вашої бесіди з " +
                                          b(c.value.name),
                                        1,
                                      ))
                                    : X("", !0),
                                  (y(!0),
                                  C(
                                    ne,
                                    null,
                                    pe(
                                      v.value,
                                      (w, F) => (
                                        y(),
                                        C(
                                          ne,
                                          { key: F },
                                          [
                                            F === 0 ||
                                            w.date !== v.value[F - 1].date
                                              ? (y(),
                                                C("div", am, [
                                                  U[22] ||
                                                    (U[22] = l(
                                                      "div",
                                                      {
                                                        style: {
                                                          flex: "1",
                                                          height: "1px",
                                                          background:
                                                            "var(--border2)",
                                                        },
                                                      },
                                                      null,
                                                      -1,
                                                    )),
                                                  Oe(" " + b(w.date) + " ", 1),
                                                  U[23] ||
                                                    (U[23] = l(
                                                      "div",
                                                      {
                                                        style: {
                                                          flex: "1",
                                                          height: "1px",
                                                          background:
                                                            "var(--border2)",
                                                        },
                                                      },
                                                      null,
                                                      -1,
                                                    )),
                                                ]))
                                              : X("", !0),
                                            l(
                                              "div",
                                              {
                                                style: ae([
                                                  {
                                                    display: "flex",
                                                    "align-items": "flex-end",
                                                    gap: "8px",
                                                  },
                                                  w.fromMe
                                                    ? "flex-direction:row-reverse;"
                                                    : "",
                                                ]),
                                              },
                                              [
                                                l(
                                                  "div",
                                                  {
                                                    style: ae([
                                                      {
                                                        width: "28px",
                                                        height: "28px",
                                                        "border-radius": "50%",
                                                        display: "flex",
                                                        "align-items": "center",
                                                        "justify-content":
                                                          "center",
                                                        "font-size": "14px",
                                                        "flex-shrink": "0",
                                                      },
                                                      w.fromMe
                                                        ? "background:#3a4f8c22;"
                                                        : `background:${c.value.color}22;`,
                                                    ]),
                                                  },
                                                  b(
                                                    w.fromMe
                                                      ? "🛡️"
                                                      : c.value.avatar,
                                                  ),
                                                  5,
                                                ),
                                                l("div", um, [
                                                  l(
                                                    "div",
                                                    {
                                                      style: ae([
                                                        {
                                                          padding: "10px 14px",
                                                          "border-radius":
                                                            "16px",
                                                          "font-size": "13px",
                                                          "line-height": "1.5",
                                                          "word-break":
                                                            "break-word",
                                                        },
                                                        w.fromMe
                                                          ? "background:var(--ac,#3a4f8c);color:#fff;border-bottom-right-radius:4px;"
                                                          : "background:var(--surface2,#f3f4f6);color:var(--text,#222);border-bottom-left-radius:4px;",
                                                      ]),
                                                    },
                                                    b(w.text),
                                                    5,
                                                  ),
                                                  l(
                                                    "div",
                                                    {
                                                      style: ae([
                                                        {
                                                          "font-size": "10px",
                                                          "margin-top": "3px",
                                                          color: "var(--text3)",
                                                        },
                                                        w.fromMe
                                                          ? "text-align:right;"
                                                          : "",
                                                      ]),
                                                    },
                                                    b(w.time),
                                                    5,
                                                  ),
                                                ]),
                                              ],
                                              4,
                                            ),
                                          ],
                                          64,
                                        )
                                      ),
                                    ),
                                    128,
                                  )),
                                ],
                                512,
                              ),
                              l("div", cm, [
                                Te(
                                  l(
                                    "textarea",
                                    {
                                      "onUpdate:modelValue":
                                        U[6] || (U[6] = (w) => (f.value = w)),
                                      placeholder: `Повідомлення для ${c.value.name}…`,
                                      rows: "2",
                                      onKeydown: ms(
                                        ln(ue, ["exact", "prevent"]),
                                        ["enter"],
                                      ),
                                      style: {
                                        flex: "1",
                                        resize: "none",
                                        border:
                                          "2px solid var(--border2, #ddd)",
                                        "border-radius": "10px",
                                        padding: "9px 12px",
                                        "font-family": "inherit",
                                        "font-size": "13px",
                                        background: "var(--surface2, #f7f7f7)",
                                        color: "var(--text, #222)",
                                        outline: "none",
                                        "line-height": "1.4",
                                        transition: "border-color 0.15s",
                                      },
                                      onFocus:
                                        U[7] ||
                                        (U[7] = (w) =>
                                          (w.target.style.borderColor =
                                            "var(--ac)")),
                                      onBlur:
                                        U[8] ||
                                        (U[8] = (w) =>
                                          (w.target.style.borderColor =
                                            "var(--border2)")),
                                    },
                                    null,
                                    40,
                                    dm,
                                  ),
                                  [[ze, f.value]],
                                ),
                                l(
                                  "button",
                                  {
                                    onClick: ue,
                                    disabled: !f.value.trim(),
                                    style: ae([
                                      {
                                        padding: "9px 18px",
                                        "border-radius": "10px",
                                        border: "none",
                                        "font-weight": "700",
                                        "font-size": "13px",
                                        cursor: "pointer",
                                        transition: "all 0.15s",
                                        "white-space": "nowrap",
                                      },
                                      f.value.trim()
                                        ? "background:var(--ac,#3a4f8c);color:#fff;"
                                        : "background:var(--surface2,#eee);color:var(--text3,#bbb);cursor:not-allowed;",
                                    ]),
                                  },
                                  " Надіслати 🛡️ ",
                                  12,
                                  fm,
                                ),
                              ]),
                            ],
                            64,
                          ))
                        : (y(),
                          C("div", nm, [
                            ...(U[20] ||
                              (U[20] = [
                                l(
                                  "div",
                                  { style: { "font-size": "48px" } },
                                  "💬",
                                  -1,
                                ),
                                l(
                                  "div",
                                  {
                                    style: {
                                      "font-weight": "700",
                                      "font-size": "15px",
                                      color: "var(--text2)",
                                    },
                                  },
                                  " Чат адмінів ",
                                  -1,
                                ),
                                l(
                                  "div",
                                  {
                                    style: {
                                      "font-size": "13px",
                                      "text-align": "center",
                                    },
                                  },
                                  " Оберіть адміна зліва, щоб розпочати приватну бесіду. ",
                                  -1,
                                ),
                              ])),
                          ])),
                    ]),
                  ]))
                : X("", !0),
            ]),
          ]),
          I.value
            ? (y(),
              nt(
                Xl,
                {
                  key: 0,
                  target: le.value,
                  messages: Me.value,
                  subtitle: "Повідомлення від адміна",
                  placeholder: "Написати як адмін…",
                  "auto-reply": !1,
                  onClose: U[9] || (U[9] = (w) => (I.value = !1)),
                  onSend: U[10] || (U[10] = (w) => Me.value.push(w)),
                },
                null,
                8,
                ["target", "messages"],
              ))
            : X("", !0),
          q.value
            ? (y(),
              nt(
                Ci,
                {
                  key: 1,
                  target: H.value,
                  title: "Заблокувати",
                  subtitle: "Оберіть причину для блокування цього студента.",
                  reasons: V,
                  "note-label": "Додаткові примітки",
                  "note-placeholder": "Бачать лише адміністратори…",
                  "confirm-label": "Заблокувати",
                  onConfirm: _e,
                  onCancel: U[11] || (U[11] = (w) => (q.value = !1)),
                },
                null,
                8,
                ["target"],
              ))
            : X("", !0),
          be.value
            ? (y(),
              nt(
                Ci,
                {
                  key: 2,
                  target: Ee.value,
                  title: "Відсторонити",
                  subtitle:
                    "Цей метчмейкер втратить доступ до панелі до моменту відновлення.",
                  reasons: Je,
                  "note-label": "Причина для метчмейкера",
                  "note-placeholder": "Поясніть відсторонення…",
                  "confirm-label": "Відсторонити",
                  onConfirm: _,
                  onCancel: U[12] || (U[12] = (w) => (be.value = !1)),
                },
                null,
                8,
                ["target"],
              ))
            : X("", !0),
        ])
      );
    },
  },
  hm = [
    { path: "/", name: "landing", component: xd },
    { path: "/admin-choose", name: "admin-choose", component: kd },
    { path: "/login/:role", name: "login", component: jd },
    { path: "/mm-apply", name: "mm-apply", component: Wd },
    {
      path: "/mode-select",
      name: "mode-select",
      component: sf,
      meta: { requiresAuth: !0, role: "user" },
    },
    {
      path: "/survey",
      name: "survey",
      component: Cf,
      meta: { requiresAuth: !0, role: "user" },
    },
    {
      path: "/waiting",
      name: "waiting",
      component: Zf,
      meta: { requiresAuth: !0, role: "user" },
    },
    {
      path: "/matches",
      name: "matches",
      component: Pp,
      meta: { requiresAuth: !0, role: "user" },
    },
    {
      path: "/matchmaker",
      name: "matchmaker",
      component: jg,
      meta: { requiresAuth: !0, role: "matchmaker" },
    },
    {
      path: "/admin",
      name: "admin",
      component: pm,
      meta: { requiresAuth: !0, role: "admin" },
    },
  ],
  Zl = Wc({ history: Ac(), routes: hm, scrollBehavior: () => ({ top: 0 }) });
Zl.beforeEach((e) => {
  const n = Tt().currentUser;
  if (e.meta.requiresAuth) {
    if (!n) return { name: "landing" };
    if (e.meta.role && n.role !== e.meta.role)
      return n.role === "admin"
        ? { name: "admin" }
        : n.role === "matchmaker"
          ? { name: "matchmaker" }
          : { name: "mode-select" };
  }
});
const yo = Ou(Uu);
yo.use(Iu());
yo.use(Zl);
yo.mount("#app");
