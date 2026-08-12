var _a, _b, _c, _d, _e, _f;
(function polyfill() {
  const relList = document.createElement("link").relList;
  if (relList && relList.supports && relList.supports("modulepreload")) return;
  for (const link of document.querySelectorAll('link[rel="modulepreload"]')) processPreload(link);
  new MutationObserver((mutations) => {
    for (const mutation of mutations) {
      if (mutation.type !== "childList") continue;
      for (const node of mutation.addedNodes) if (node.tagName === "LINK" && node.rel === "modulepreload") processPreload(node);
    }
  }).observe(document, {
    childList: true,
    subtree: true
  });
  function getFetchOpts(link) {
    const fetchOpts = {};
    if (link.integrity) fetchOpts.integrity = link.integrity;
    if (link.referrerPolicy) fetchOpts.referrerPolicy = link.referrerPolicy;
    if (link.crossOrigin === "use-credentials") fetchOpts.credentials = "include";
    else if (link.crossOrigin === "anonymous") fetchOpts.credentials = "omit";
    else fetchOpts.credentials = "same-origin";
    return fetchOpts;
  }
  function processPreload(link) {
    if (link.ep) return;
    link.ep = true;
    const fetchOpts = getFetchOpts(link);
    fetch(link.href, fetchOpts);
  }
})();
var e$6 = class e {
  constructor() {
    this.all = /* @__PURE__ */ new Map();
  }
  get(e7) {
    return this.all.get(e7) ?? [];
  }
  add(e7, ...t3) {
    let n3 = this.all.get(e7);
    return n3 ? n3.push(...t3.filter((e8) => n3?.includes(e8) != 1)) : this.all.set(e7, [...t3]), this;
  }
  remove(e7, ...t3) {
    let n3 = this.all.get(e7);
    if (n3) for (let e8 of t3) {
      let t4 = n3.indexOf(e8);
      t4 !== -1 && n3.splice(t4, 1);
    }
    return this;
  }
  removeAll(e7) {
    return this.all.delete(e7), this;
  }
};
var e$5 = class e2 {
}, t$5 = class t {
}, n$4 = class n {
  id(e7 = void 0) {
    return e7 == null ? this.$IdGet() : (this.$IdSet(e7), this);
  }
  value(e7 = void 0) {
    return e7 == null ? this.$ValueGet() : (this.$ValueSet(e7.toString()), this);
  }
};
var e$4 = Object.defineProperty, t$4 = (t3, n3) => {
  let r2 = {};
  for (var i2 in t3) e$4(r2, i2, { get: t3[i2], enumerable: true });
  return e$4(r2, Symbol.toStringTag, { value: `Module` }), r2;
};
t$4({ makeCallableInstance: () => r$2, withCalling: () => n$3 });
function n$3(e7, t3) {
  let n3 = t3;
  return Object.setPrototypeOf(n3, e7.constructor.prototype), Object.assign(n3, e7), n3;
}
function r$2(e7, t3, r2) {
  let i2 = new e7(...t3);
  return n$3(i2, i2[r2].bind(i2));
}
var t$3 = t$4({ formatAttributeName: () => n$2, formatClasses: () => a$4, setAttributes: () => r$1, setStyles: () => i$3, textFind: () => s$2, whereString: () => o$3 });
function n$2(e7, t3) {
  switch (e7) {
    case `camel`:
      return t3.split(`-`).map((e8, t4) => isNaN(Number(e8)) == 0 ? `-${e8}` : (t4 > 0 ? e8.slice(0, 1).toUpperCase() : e8.slice(0, 1).toLowerCase()) + e8.slice(1)).join(``);
    case `kebab`:
      return t3.replace(/([A-Z]{2,})/g, (e8) => e8.split(``).join(`-`)).replace(/([a-z0-9])([A-Z])/g, `$1-$2`).toLowerCase();
  }
}
function r$1(e7 = {}, t3, r2) {
  if (typeof e7 == `object` && e7) for (let [i2, a4] of Object.entries(e7)) {
    if (i2 = n$2(`kebab`, i2), a4 == null) {
      r2(i2);
      continue;
    }
    t3(i2, String(a4));
  }
}
function i$3(e7 = {}, t3) {
  for (let [n3, r2] of Object.entries(e7)) {
    if (n3 === `variables`) {
      for (let [e8, n4] of Object.entries(r2)) t3(`--${e8}`, n4);
      continue;
    }
    r2 != null && t3(String(n3), String(r2));
  }
}
function a$4(e7) {
  for (let t3 of e7) t3.includes(` `) ? e7.splice(e7.indexOf(t3), 1, ...t3.split(` `)) : Array.isArray(t3) && e7.splice(e7.indexOf(t3), 1, ...t3);
  return e7;
}
function o$3(e7) {
  let t3 = (e7.classes ?? [])?.map((e8) => `.` + e8)?.join(``), r2 = Object.entries(e7.attributes ?? {}).map(([e8, t4]) => (e8 = n$2(`kebab`, e8), `[${e8}='${t4}']`)), i2 = Object.entries(e7.data ?? {}).map(([e8, t4]) => (e8 = n$2(`kebab`, e8), `[data-${e8}='${t4}']`));
  return `${e7.tag ?? ``}${t3}${r2}${i2}`;
}
function s$2(e7, t3) {
  return t3.filter(([t4]) => (e7.lowercase == 1 && (t4 = String(t4).toLowerCase()), e7.uppercase == 1 && (t4 = String(t4).toUpperCase()), typeof e7.find == `function` ? e7.find(t4) == 1 : t4 === e7.find));
}
let e$3 = { escape: { "&": `&amp;`, "<": `&lt;`, ">": `&gt;` }, unescape: { "&amp;": `&`, "&#35;": `#`, "&lt;": `<`, "&gt;": `>`, "&#40;": `(`, "&#41;": `)`, "&quot;": `"`, "&apos;": `'`, "&#31;": `` }, attr_escape: { "&": `&amp;`, "<": `&lt;`, ">": `&gt;`, '"': `&quot;`, "'": `&apos;` } };
function t$2(e7) {
  return e7.replace(/([.*+?^=!:${}()|\[\]\/\\])/g, `\\$1`);
}
function n$1(n3, r2 = false, i2 = false) {
  if (typeof n3 != `string`) return n3;
  let a4 = r2 ? e$3.unescape : i2 ? e$3.attr_escape : e$3.escape, o3 = Object.keys(a4);
  for (let e7 of o3) n3 = n3.replace(new RegExp(t$2(e7), `g`), a4[e7]);
  return n3;
}
var e$2 = class e3 {
  constructor() {
    this.plugins = /* @__PURE__ */ new Set(), this.event_callbacks = {};
  }
  rebuild() {
    this.event_callbacks = {};
    for (let e7 of this.plugins) if (e7.events != null) for (let [t3, n3] of e7.events) this.event_callbacks[t3] ??= [], this.event_callbacks[t3].push(n3);
    return this;
  }
  add(e7) {
    let t3 = Array.isArray(e7) ? e7 : [e7];
    for (let e8 of t3) this.plugins.add(e8), e8.add != null && e8.add();
    return this.rebuild(), this;
  }
  remove(e7) {
    let t3 = Array.isArray(e7) ? e7 : [e7];
    for (let e8 of t3) {
      let t4 = Array.from(this.plugins).find((t5) => t5.id == e8);
      t4 != null && (t4.remove != null && t4.remove(), this.plugins.delete(t4));
    }
    this.rebuild();
  }
};
var u$1 = class u extends e$5 {
  constructor(e7) {
    super(), this.instance = e7;
  }
  nest(e7) {
    return e7(this), this.instance;
  }
  call(e7 = {}) {
    return typeof e7 == `object` ? this.update(e7).instance : typeof e7 == `function` && this.nest(e7), this.instance;
  }
  _req() {
    return this.instance.item.update.styles ??= {}, this.instance.item.update.styles;
  }
  get() {
    return this._req();
  }
  update(e7) {
    return i$3(e7, (e8, t3) => {
      let n3 = this.instance.item.update;
      n3.styles ??= {}, n3.styles[e8] = t3;
    }), this;
  }
  remove(...e7) {
    let t3 = this.instance.item.update;
    if (t3.styles == null) return this;
    for (let n3 of e7) delete t3.styles[n3];
    return this;
  }
}, d$1 = class d extends t$5 {
  constructor(e7) {
    super(), this.instance = e7;
  }
  nest(e7) {
    return e7(this), this.instance;
  }
  call(...e7) {
    let [t3] = e7;
    return typeof t3 == `string` ? this.set(...e7).instance : typeof t3 == `function` ? this.nest(t3) : this.instance;
  }
  _req() {
    let e7 = this.instance.item.update;
    return e7.classes ??= [], e7.classes;
  }
  _set(e7) {
    this.instance.item.update.classes = e7;
  }
  get() {
    return this._req();
  }
  has(e7) {
    return this._req().includes(e7);
  }
  add(...e7) {
    return this._req().push(...a$4(e7)), this;
  }
  remove(...e7) {
    if (this.instance.item.update.classes == null) return this;
    let t3 = a$4(e7);
    return this._set(this._req().filter((e8) => t3.includes(e8) != 1)), this;
  }
  set(...e7) {
    return this._set(a$4(e7)), this;
  }
  toggle(e7, t3) {
    let n3 = Array.isArray(e7) ? e7 : [e7];
    return t3 ? this.add(...n3) : this.remove(...n3), this;
  }
}, f$1 = (_a = class {
  static extractItem(e7) {
    return e7 instanceof m ? e7.item : e7;
  }
  static resolveContent(e7) {
    return e7 == 1 || typeof e7 == `string` || typeof e7 == `number` ? { tag: `string`, update: {}, children: [String(e7)] } : e7 instanceof m ? e7.item : e7;
  }
  static flatten(t3) {
    return t3.flat().filter((e7) => e7 != null && e7 !== false).map((t4) => _a.resolveContent(t4));
  }
}, _a.textContent = c$1, _a);
function p(e7, t3, ...n3) {
  let r2 = new m(e7);
  return t3 && r2.update(t3), r2.append(...n3), r2;
}
var m = (_b = class extends n$4 {
  constructor(e7) {
    super(), this.item = { tag: `div`, update: {}, children: [] }, this.style = r$2(u$1, [this], `call`), this.class = r$2(d$1, [this], `call`), this.item.tag = e7;
  }
  update(e7) {
    return e7.id != null && this.id(e7.id), e7.attributes != null && this.attr(e7.attributes), e7.dataset != null && this.dataset(e7.dataset), e7.styles != null && this.style(e7.styles), e7.classes != null && this.class.add(...e7.classes), this;
  }
  use(e7) {
    for (let t3 of e7) t3(this);
    return this;
  }
  attr(e7) {
    let t3 = this.item.update;
    function n3(e8, n4) {
      t3.attributes ??= {}, t3.attributes[e8] = String(n4);
    }
    function r2(e8) {
      t3.attributes != null && delete t3.attributes[e8];
    }
    return r$1(e7, n3, r2), this;
  }
  dataset(e7) {
    let t3 = this.item.update;
    if (e7 == null) return t3.dataset ?? {};
    if (e7 == `clear`) return delete t3.dataset;
    t3.dataset ??= {};
    for (let [n3, r2] of Object.entries(e7)) n3 = n$2(`camel`, n3), r2 == null ? delete t3.dataset[n3] : t3.dataset[n3] = r2;
    return this;
  }
  append(...e7) {
    return (this.item.children ?? []).push(...f$1.flatten(e7)), this;
  }
  prepend(...e7) {
    return (this.item.children ?? []).unshift(...f$1.flatten(e7)), this;
  }
  clear() {
    return this.item.children = [], this;
  }
  content(...e7) {
    return this.clear().append(...e7), this;
  }
  $IdGet() {
    return this.item.update.id ?? ``;
  }
  $IdSet(e7) {
    this.item.update.id = e7;
  }
  $ValueGet() {
    return this.item.tag == `input` || this.item.tag == `select` ? `` : this.item.tag == `img` ? this.item.update.attributes?.src ?? `` : this.item.children.toString();
  }
  $ValueSet(e7) {
    return this.item.tag == `img` ? (this.item.update.attributes ??= {}, this.item.update.attributes.img = e7) : this.item.children = [e7], this;
  }
}, _b.ee = p, _b.plugins = new e$2(), _b);
t$4({ Query: () => a$3, flattenItem: () => o$2, flattenItems: () => l$1, replaceWith: () => s$1, textContent: () => c$1 });
var a$3 = class a {
  static where(e7, n3) {
    let i2 = o$2(f$1.extractItem(n3)).filter((t3) => e7.tag != null && t3.tag != e7.tag || e7.classes != null && e7.classes.every((e8) => (t3.update.classes ?? []).includes(e8)) == 0 ? false : e7.attributes == null || Object.entries(e7.attributes).every(([e8, n4]) => t3.update?.attributes?.[e8] == n4) != 0);
    return e7.text == null ? i2 : s$2(e7.text, i2.map((e8) => [f$1.textContent(e8), e8])).map((e8) => e8[1]);
  }
};
function o$2(e7, t3 = []) {
  if (t3.push(e7), e7.children.length == 0) return t3;
  for (let n3 of e7.children) typeof n3 != `string` && o$2(n3, t3);
  return t3;
}
function s$1(e7, t3, n3) {
  if (e7.children.includes(t3)) {
    let r2 = e7.children.indexOf(t3);
    e7.children = [...e7.children.slice(0, r2), n3, ...e7.children.slice(r2 + 1)];
    return;
  }
  for (let r2 of e7.children) typeof r2 != `string` && s$1(r2, t3, n3);
}
function c$1(e7, t3 = ``) {
  for (let r2 of e7.children) {
    if (typeof r2 == `string`) {
      t3 += n$1(r2);
      continue;
    }
    t3 += c$1(r2, t3);
  }
  return t3;
}
function l$1(e7) {
  return e7.flat().filter((e8) => e8 != null && e8 !== false).map((e8) => f$1.resolveContent(e8));
}
t$4({ AnimationUtil: () => a$2, Builder: () => o$1, FCss: () => o$1, StyleUtil: () => i$2 });
function r(e7, t3 = 0) {
  return e7 >= 0 ? `
` + `	`.repeat(e7 + t3) : ` `;
}
var i$2 = (_c = class {
  static parseContents(e7) {
    return Object.entries(e7).map(([e8, n3]) => `${n$2(`kebab`, e8)}: ${n3}`);
  }
  static parseInner(t3, n3) {
    let i2 = _c.parseContents(t3), a4 = i2.join(`;` + r(n3 + 1));
    return i2.length > 0 && n3 >= 0 && (a4 += `;`), `${r(n3 + 1)}${a4}${r(n3)}`;
  }
  static resolve(t3, n3, r2) {
    return `${t3} {${_c.parseInner(n3, r2)}}`;
  }
  static parseExtend(t3, n3, r2) {
    return Object.entries(n3).map(([n4, i2]) => {
      let a4;
      return n4.includes(`&`) ? (n4.startsWith(`&`) && (n4 = n4.slice(1)), a4 = t3 + n4.replace(/&/g, t3)) : a4 = t3 + n4, _c.resolve(a4, i2, r2);
    });
  }
  static toString(t3, n3, r2 = 0) {
    let { extend: i2, media: a4, ...o3 } = n3, s2 = `
${`	`.repeat(Math.max(r2, 0))}`, c2 = [];
    if (c2.push(_c.resolve(t3, o3, r2)), a4 != null) {
      let n4 = _c.Media.toString(t3, a4, r2);
      c2.push(n4);
    }
    return i2 != null && c2.push(..._c.parseExtend(t3, i2, r2)), (r2 > 0 ? s2 : ``) + c2.join(` ` + s2);
  }
}, _c.Media = class {
  static createString(t3, n3, r2 = 0) {
    let i2 = `	`.repeat(r2), a4 = [];
    return t3.min_width && a4.push(`(min-width: ${t3.min_width})`), t3.max_width && a4.push(`(max-width: ${t3.max_width})`), t3.min_height && a4.push(`(min-height: ${t3.min_height})`), t3.max_height && a4.push(`(max-height: ${t3.max_height})`), `@media ${a4.join(` and `)} {${n3.map(([t4, n4]) => _c.toString(t4, n4, r2 + 1)).join(`
`)}
${i2}}`;
  }
  static toString(t3, n3, r2 = 0) {
    let i2 = [];
    for (let a4 of n3) {
      let { ...n4 } = a4.styles, o3 = _c.Media.createString(a4.if, [[t3, n4]], r2);
      i2.push(o3);
    }
    return i2.join(`🐱🐱🐱`);
  }
}, _c), a$2 = class a2 {
  static toString(e7, n3, a4 = 0) {
    let o3 = n3.map(([e8, n4]) => `${Array.isArray(e8) ? e8.map((e9) => n$2(`kebab`, e9)).join(`;` + r(a4 + 1)) : n$2(`kebab`, e8)} {${i$2.parseInner(n4, a4 + 1)}}`).join(r(a4 + 1));
    return `@keyframes ${e7} {${r(a4 + 1)}${o3}${r(a4)}}`;
  }
}, o$1 = class o {
  static css(e7) {
    return { type: `raw-css`, value: e7 };
  }
  static style(e7, t3) {
    return { type: `style`, name: e7, value: t3 };
  }
  static anim(e7, t3) {
    return { type: `animation`, name: e7, value: t3 };
  }
  static group(e7) {
    return { type: `group`, value: e7 };
  }
  static renderSheet(e7, t3) {
    let n3 = t3?.indent ?? 0, r2 = t3?.gap ?? 0, o3 = { styles: {}, animations: {}, raw: [] };
    function s2(e8) {
      for (let t4 of e8.value) switch (t4.type) {
        case `raw-css`:
          o3.raw.push(t4.value);
          break;
        case `style`:
          o3.styles[t4.name] = t4.value;
          break;
        case `animation`:
          o3.animations[t4.name] = t4.value;
          break;
        case `group`:
          s2(t4);
      }
    }
    s2(e7);
    let c2 = (n3 >= 0 ? `
` : ` `) + `
`.repeat(r2);
    return [Object.entries(o3.styles).map(([e8, t4]) => i$2.toString(e8, t4, n3)).join(c2).trim(), Object.entries(o3.animations).map(([e8, t4]) => a$2.toString(e8, t4, n3)).join(c2).trim(), o3.raw.join(c2).trim()].filter((e8) => e8 != ``).join(c2).trim();
  }
};
class Emitter {
  all = /* @__PURE__ */ new Map();
  constructor(all) {
    if (all instanceof Map) {
      this.all = all;
    } else if (Array.isArray(all)) {
      this.all = new Map(all);
    }
  }
  on(event, callback) {
    const handlers = this.all.get(event);
    if (handlers) {
      handlers.push(callback);
    } else {
      this.all.set(event, [callback]);
    }
    return this;
  }
  off(event, callback) {
    const handlers = this.all.get(event);
    if (handlers) {
      if (callback) {
        const index = handlers.indexOf(callback);
        if (index !== -1) {
          handlers.splice(index, 1);
        }
      } else {
        this.all.set(event, []);
      }
    }
    return this;
  }
  emit(event, ...args) {
    let handlers = this.all.get(event);
    if (handlers != void 0) {
      for (const handler of handlers.slice()) {
        handler(...args);
      }
    }
    if ((handlers = this.all.get("*")) != void 0) {
      for (const handler of handlers.slice()) {
        handler(event, ...args);
      }
    }
    return this;
  }
  once(event, callback) {
    const once_callback = (...args) => {
      this.off(event, once_callback);
      callback(...args);
      return void 0;
    };
    this.on(event, once_callback);
    return this;
  }
  *[Symbol.iterator]() {
    for (const entry of this.all.entries()) {
      yield entry;
    }
  }
}
class Status {
  status;
  text;
  static Success = class Success extends Status {
    constructor(text = "Success!", data) {
      super(true, text, data);
    }
  };
  static Error = class Error extends Status {
    constructor(text = "Error!", data) {
      super(false, text, data);
    }
  };
  data;
  constructor(status, text = "Status Response", data) {
    this.status = status;
    this.text = text;
    this.data = data;
  }
}
var Helpers;
(function(Helpers2) {
  class VecLike {
    static type;
    static toString(args) {
      return `(${this.clean(args).join(",")})`;
    }
    static clean(args) {
      return args;
    }
    static valid(args) {
      return true;
    }
  }
  class VectorNumber extends VecLike {
    static type;
    static size = 0;
    static clean(args) {
      return new Array(this.size).fill(0).map((v, i2) => args?.[i2] ?? v);
    }
    static valid(args) {
      return args.length == this.size && args.every((n3) => typeof n3 === "number");
    }
  }
  Helpers2.VectorNumber = VectorNumber;
  class VectorNumberInt extends VectorNumber {
    static type;
    static size = 0;
    static clean(args) {
      return super.clean(args).map((n3) => n3 | 0);
    }
    static valid(args) {
      return super.valid(args) && args.every((n3) => n3 == (n3 | 0));
    }
  }
  Helpers2.VectorNumberInt = VectorNumberInt;
})(Helpers || (Helpers = {}));
class Vector2 extends Helpers.VectorNumber {
  static type;
  static size = 2;
  static clean(args) {
    return super.clean(args);
  }
  static valid(args) {
    return super.valid(args);
  }
  static fromObject(point) {
    return this.clean([point.x, point.y]);
  }
  static toObject(args) {
    return { x: args[0], y: args[0] };
  }
}
class Vector2i extends Helpers.VectorNumberInt {
  static type;
  static size = 2;
  static clean(args) {
    return super.clean(args);
  }
  static valid(args) {
    return super.valid(args);
  }
  static fromObject(point) {
    return this.clean([point.x, point.y]);
  }
  static toObject(args) {
    this.type;
    return { x: args[0] | 0, y: args[1] | 0 };
  }
}
class Vector3 extends Helpers.VectorNumber {
  static type;
  static size = 3;
  static clean(args) {
    return super.clean(args);
  }
  static valid(args) {
    return super.valid(args);
  }
  static fromObject(point) {
    return this.clean([point.x, point.y, point.z]);
  }
  static toObject(args) {
    return { x: args[0], y: args[1], z: args[2] };
  }
}
class Vector3i extends Helpers.VectorNumberInt {
  static type;
  static size = 3;
  static clean(args) {
    return super.clean(args);
  }
  static valid(args) {
    return super.valid(args);
  }
  static toObject(args) {
    return { x: args[0] | 0, y: args[1] | 0, z: args[2] | 0 };
  }
}
const i$1 = () => {
}, a$1 = { connected: i$1, disconnected: i$1 };
var o2 = (_d = class {
  static isReserved(e7) {
    return this.reserved_events.includes(e7);
  }
  static on(e7, t3, r2) {
    this.isReserved(t3) ? e7.events.on(t3, r2) : ((t3 == `keypress` || t3 == `keydown` || t3 == `keyup`) && t$3.setAttributes({ tabIndex: 0 }, (t4, n3) => e7.element.setAttribute(t4, n3), (t4) => e7.element.removeAttribute(t4)), e7.listeners.add(t3, r2), e7.element.addEventListener(t3, r2));
  }
  static off(e7, t3, n3) {
    if (this.isReserved(t3)) e7.events.off(t3, n3);
    else {
      let r2 = e7.listeners;
      if (n3 == null) {
        for (let n4 of r2.get(t3)) e7.element.removeEventListener(t3, n4);
        r2.removeAll(t3);
      } else r2.remove(t3, n3), e7.element.removeEventListener(t3, n3);
    }
  }
  static once(e7, t3, n3) {
    let r2 = (...i2) => {
      this.off(e7, t3, r2), n3(...i2);
    };
    this.on(e7, t3, (...e8) => r2(...e8));
  }
  static emit(e7, t3, ...n3) {
    this.isReserved(t3) ? e7.events.emit(t3, ...n3) : (e7.listeners.add(t3, ...n3), e7.element.dispatchEvent(new CustomEvent(t3, { detail: n3 })));
  }
  static clear(e7) {
    for (let t3 of e7.listeners.all.keys()) this.off(e7, t3);
    e7.events.all.clear();
  }
  constructor(t3) {
    this.element = t3, this.listeners = new e$6(), this.events = new Emitter();
  }
}, _d.reserved_events = [...Object.keys(a$1)], _d), s = (_e = class {
  static getAlways(e7) {
    let t3 = this.c_events.get(e7);
    if (t3 != null) return t3;
    let n3 = new o2(e7);
    return this.c_events.set(e7, n3), n3;
  }
  static on(e7, t3, n3) {
    o2.on(this.getAlways(e7), t3, n3);
  }
  static off(e7, t3, n3) {
    o2.off(this.getAlways(e7), t3, n3);
  }
  static once(e7, t3, n3) {
    o2.once(this.getAlways(e7), t3, n3);
  }
  static emitTo(e7, t3, ...n3) {
    let r2 = this.c_events.get(e7);
    r2 != null && o2.emit(r2, t3, ...n3);
  }
  static clear(e7) {
    let t3 = this.c_events.get(e7);
    t3 != null && (o2.clear(t3), this.c_events.delete(t3.element));
  }
  constructor(e7) {
    this.instance = e7;
  }
  element() {
    return this.instance.element;
  }
  nest(e7) {
    if (typeof e7 == `function`) e7(this);
    else if (Array.isArray(e7)) for (let [t3, n3] of e7) this.on(t3, n3);
    else if (typeof e7 == `object`) for (let t3 in e7) {
      let n3 = e7[t3];
      if (t3.startsWith(`on:`) && typeof n3 == `function`) {
        let e8 = t3.slice(3).toLowerCase();
        this.on(e8, n3);
      } else this.on(t3, n3);
    }
    return this.instance;
  }
  call(...e7) {
    return this.nest(...e7);
  }
  on(n3, r2) {
    let i2 = f.plugins.event_callbacks[n3];
    if (i2 != null) for (let e7 of i2) e7(this.instance);
    return _e.on(this.element(), n3, r2), this;
  }
  off(t3, n3) {
    return _e.off(this.element(), t3, n3), this;
  }
  once(t3, n3) {
    return _e.once(this.element(), t3, n3), this;
  }
  clear() {
    _e.clear(this.element());
  }
}, _e.c_events = /* @__PURE__ */ new WeakMap(), _e);
function e$1(e7, t3) {
  let n3 = t3;
  return Object.setPrototypeOf(n3, e7.constructor.prototype), Object.assign(n3, e7), n3;
}
function t$1(t3, n3, r2) {
  let i2 = new t3(...n3);
  return e$1(i2, i2[r2].bind(i2));
}
var e4 = class {
  constructor() {
    this.plugins = /* @__PURE__ */ new Set(), this.event_callbacks = {};
  }
  rebuild() {
    this.event_callbacks = {};
    for (let e7 of this.plugins) if (e7.events != null) for (let [t3, n3] of e7.events) this.event_callbacks[t3] ??= [], this.event_callbacks[t3].push(n3);
    return this;
  }
  add(e7) {
    let t3 = Array.isArray(e7) ? e7 : [e7];
    for (let e8 of t3) this.plugins.add(e8), e8.add != null && e8.add();
    return this.rebuild(), this;
  }
  remove(e7) {
    let t3 = Array.isArray(e7) ? e7 : [e7];
    for (let e8 of t3) {
      let t4 = Array.from(this.plugins).find((t5) => t5.id == e8);
      t4 != null && (t4.remove != null && t4.remove(), this.plugins.delete(t4));
    }
    this.rebuild();
  }
};
var c = class extends e$5 {
  constructor(e7) {
    super(), this.instance = e7;
  }
  nest(e7) {
    return e7(this), this.instance;
  }
  call(e7 = {}) {
    return typeof e7 == `object` ? this.update(e7).instance : typeof e7 == `function` ? this.nest(e7) : this.instance;
  }
  get() {
    let e7 = this.instance.element.style;
    return Object.fromEntries(Array.from(e7).map((t3) => [t3, e7.getPropertyValue(t3)]));
  }
  update(e7) {
    return t$3.setStyles(e7, (e8, t3) => {
      this.instance.element.style.setProperty(t$3.formatAttributeName(`kebab`, e8), t3);
    }), this;
  }
  remove(...e7) {
    for (let t3 of e7) this.instance.element.style.removeProperty(t$3.formatAttributeName(`kebab`, t3));
    return this;
  }
}, l = class extends t$5 {
  constructor(e7) {
    super(), this.instance = e7;
  }
  nest(e7) {
    return e7(this), this.instance;
  }
  call(...e7) {
    let [t3] = e7;
    return typeof t3 == `string` ? this.set(...e7).instance : typeof t3 == `function` ? this.nest(t3) : this.instance;
  }
  get() {
    return Array.from(this.instance.element.classList);
  }
  has(...e7) {
    return e7.every((e8) => this.instance.element.classList.contains(e8));
  }
  add(...e7) {
    return this.instance.element.classList.add(...t$3.formatClasses(e7)), this;
  }
  remove(...e7) {
    return this.instance.element.classList.remove(...t$3.formatClasses(e7)), this;
  }
  set(...e7) {
    return this.instance.element.className = t$3.formatClasses(e7).join(` `), this;
  }
  toggle(e7, t3) {
    let n3 = Array.isArray(e7) ? e7 : [e7];
    return t3 ? this.add(...n3) : this.remove(...n3), this;
  }
}, u2 = class e5 {
  static fromDataItem(t3) {
    let n3 = new f(t3.tag).update(t3.update);
    return n3.append(...e5.flattenElements(t3.children)), n3;
  }
  static extractElement(t3) {
    return `element` in t3 || t3 instanceof f ? t3.element : `tag` in t3 && `update` in t3 && `children` in t3 ? e5.fromDataItem(t3).element : t3;
  }
  static forceElement(t3) {
    return typeof t3 == `number` || typeof t3 == `boolean` || typeof t3 == `string` ? document.createTextNode(String(t3)) : e5.extractElement(t3);
  }
  static flattenElements(t3) {
    return t3.flat().filter((e7) => e7 != null && e7 !== false).map((t4) => (t4 == 1 && (t4 = `true`), e5.forceElement(t4)));
  }
  static injectItems(t3, n3 = `append`, r2) {
    if (r2.length < 1) return;
    let i2 = this.flattenElements(r2);
    for (let r3 of i2) {
      let i3 = typeof r3 == `string` ? r3 : e5.forceElement(r3);
      n3 === `append` ? t3.append(i3) : t3.prepend(i3);
    }
  }
};
function d2(e7, t3, ...n3) {
  return typeof e7 == `string` ? u2.fromDataItem({ tag: e7, update: t3 ?? {}, children: n3 }) : new f(e7);
}
var f = (_f = class extends n$4 {
  constructor(n3) {
    super(), this.style = t$1(c, [this], `call`), this.class = t$1(l, [this], `call`), this.events = t$1(s, [this], `call`), this.element = typeof n3 == `string` ? document.createElement(n3) : u2.extractElement(n3);
  }
  update(e7) {
    return e7.id != null && this.id(e7.id), e7.attributes != null && this.attr(e7.attributes), e7.dataset != null && this.dataset(e7.dataset), e7.styles != null && this.style(e7.styles), e7.classes != null && this.class.add(...e7.classes), this;
  }
  use(e7) {
    for (let t3 of e7) t3(this);
    return this;
  }
  attr(e7 = {}) {
    return t$3.setAttributes(e7, (e8, t3) => this.element.setAttribute(e8, t3), (e8) => this.element.removeAttribute(e8)), this;
  }
  dataset(e7) {
    if (e7 == null) return this.element.dataset;
    if (e7 == `clear`) return this.dataset(Object.fromEntries(Object.keys(this.element.dataset).map((e8) => [t$3.formatAttributeName(`camel`, e8), void 0])));
    for (let [t3, n3] of Object.entries(e7)) t3 = t$3.formatAttributeName(`camel`, t3), n3 == null ? delete this.element.dataset[t3] : this.element.dataset[t3] = n3;
    return this;
  }
  append(...e7) {
    return u2.injectItems(this.element, `append`, e7), this;
  }
  prepend(...e7) {
    return u2.injectItems(this.element, `prepend`, e7), this;
  }
  $IdGet() {
    return this.element.id;
  }
  $IdSet(e7) {
    this.element.id = e7;
  }
  $ValueGet() {
    return this.element instanceof HTMLInputElement || this.element instanceof HTMLSelectElement || this.element instanceof HTMLTextAreaElement ? this.element.value : this.element instanceof HTMLImageElement ? this.element.src : this.element.textContent;
  }
  $ValueSet(e7) {
    return this.element instanceof HTMLInputElement || this.element instanceof HTMLSelectElement || this.element instanceof HTMLTextAreaElement ? this.element.value = e7.toString() : this.element instanceof HTMLImageElement ? this.element.src = e7.toString() : this.element.textContent = e7.toString(), this;
  }
  clear() {
    return this.element.innerHTML = ``, this;
  }
  content(...e7) {
    return this.clear().append(...e7), this;
  }
  getBounds() {
    return this.element.getBoundingClientRect();
  }
}, _f.oo = d2, _f.plugins = new e4(), _f.events = new Emitter(), _f);
function i(e7) {
  let t3 = (e7.classes ?? [])?.map((e8) => `.` + e8)?.join(``), r2 = Object.entries(e7.attributes ?? {}).map(([e8, t4]) => (e8 = t$3.formatAttributeName(`kebab`, e8), `[${e8}='${t4}']`)), i2 = Object.entries(e7.data ?? {}).map(([e8, t4]) => (e8 = t$3.formatAttributeName(`kebab`, e8), `[data-${e8}='${t4}']`));
  return `${e7.tag ?? ``}${t3}${r2}${i2}`;
}
var a3 = class e6 {
  static qs(e7, n3 = document) {
    let r2 = n3.querySelector(e7);
    return r2 ? new f(r2) : null;
  }
  static qsAll(e7, n3 = document) {
    return Array.from(n3.querySelectorAll(e7)).map((e8) => new f(e8));
  }
  static where(t3, r2 = document) {
    let a4 = e6.qsAll(i(t3), r2);
    return t3.text == null ? a4 : t$3.textFind(t3.text, a4.map((e7) => [e7.element.textContent, e7])).map((e7) => e7[1]);
  }
};
function t2(t3, n3) {
  let r2 = n3.animation.direction == `reverse` || n3.animation.direction == `alternate-reverse` ? 0 : t3.length - 1;
  return (i2) => {
    let a4 = i2.element.animate(t3, n3.animation);
    return n3.ref(a4), a4.addEventListener(`finish`, () => {
      n3.save === true && new f(i2.element).style(t3[r2]);
    }), a4;
  };
}
var n2 = class {
  static sheet(n3) {
    return d2(`style`).value(o$1.renderSheet(n3, { indent: 0, gap: 1 }));
  }
};
const { style, group } = o$1;
const styles = group([
  style(":root", {
    "--yellow-foreground": "#FEE9BA",
    "--yellow-background": "#cc7e58",
    "--blue-foreground": "#BFDEF2",
    "--blue-background": "#539CE1",
    "--aqua-foreground": "#549094",
    "--aqua-background": "#154752"
  }),
  style("html", {
    height: "100%",
    fontFamily: "cursive",
    background: [
      "radial-gradient(circle at 90% 10%, yellow, darkorange, transparent 22% )",
      "radial-gradient(circle at 50% 150%, green 44%, lightgreen 60%, var(--blue-foreground) 50%, cornflowerblue, darkblue, #2c092c)"
    ].join(",")
  }),
  style("#main", {
    display: "flex",
    flexDirection: "column",
    gap: "0.5rem"
  }),
  style(".panel", {
    "--color-foreground": "white",
    "--color-background": "grey",
    color: "var(--color-foreground)",
    border: "2px outset var(--color-foreground)",
    background: "var(--color-background)",
    padding: "0.25rem",
    borderRadius: "0.25rem"
  }),
  style("textarea", {
    background: "color-mix(var(--yellow-background), rgba(117,117, 117, .2))",
    width: "500px"
  }),
  style("input", {
    background: "color-mix(var(--yellow-background), rgba(117,117, 117, .2))"
  }),
  style(".panel[theme=yellow]", {
    "--color-foreground": "var(--yellow-foreground)",
    "--color-background": "var(--yellow-background)"
  }),
  style(".panel[theme=blue]", {
    "--color-foreground": "var(--blue-foreground)",
    "--color-background": "var(--blue-background)"
  }),
  style(".panel[theme=aqua]", {
    "--color-foreground": "var(--aqua-foreground)",
    "--color-background": "var(--aqua-background)"
  })
]);
function betterTimedCounter(callback, milliseconds) {
  let timeout;
  function run() {
    const now = Date.now();
    const next_time = now + milliseconds - now % milliseconds;
    callback();
    timeout = setTimeout(run, next_time - now);
  }
  run();
  function cancel() {
    if (timeout != void 0) {
      clearTimeout(timeout);
      timeout = void 0;
    }
  }
  return {
    start() {
      cancel();
      run();
    },
    cancel
  };
}
const random = (min = 0, max = 50) => Math.floor(Math.random() * (max + 1 - min) + min);
class Alert extends f {
  constructor() {
    super("div");
    this.attr({ for: "alerts" }).style({
      position: "fixed",
      pointerEvents: "none",
      width: "100%",
      height: "100%",
      top: "0px",
      left: "0px"
    });
  }
  spawn(options) {
    const alert2 = d2("div");
    alert2.style({
      position: "fixed",
      pointerEvents: "none",
      width: "100%",
      height: "100%",
      top: "0px",
      left: "0px",
      color: "var(--yellow-foreground)",
      textShadow: "2px 2px var(--yellow-background)"
    }).append(
      d2("div").style({
        display: "flex",
        flexDirection: "column",
        gap: "0.5rem",
        width: "100%",
        height: "100%",
        justifyContent: "center",
        alignItems: "center"
      }).append(
        d2("div").style({
          fontSize: "100px"
        }).append(options.title),
        options.description != void 0 && [
          d2("div").style({ fontSize: "50px" }).value(options.description)
        ]
      )
    );
    this.append(alert2);
    return alert2;
  }
}
class Confetti extends f {
  constructor() {
    super("div");
    this.attr({ for: "confetti" }).style({
      position: "fixed",
      pointerEvents: "none",
      width: "100%",
      height: "100%",
      top: "0px",
      left: "0px"
    });
  }
  spawn(amount) {
    for (let i2 = 0; i2 < amount; i2++) {
      this.particle();
    }
  }
  particle() {
    const size = random(10, 50);
    const particle = d2("div").style({
      width: size + "px",
      height: size + "px",
      background: `radial-gradient(circle, ${Math.random() >= 0.5 ? "var(--yellow-foreground)" : "var(--yellow-background)"}, transparent 50%)`,
      position: "fixed"
    });
    particle.use([
      t2(
        [
          {
            left: random(1, 100) + "%",
            top: "0px"
          },
          {
            top: "100px",
            opacity: "0"
          }
        ],
        {
          animation: { duration: 3e3 },
          ref(animation) {
            animation.addEventListener("finish", () => {
              particle.element.remove();
            });
          }
        }
      )
    ]);
    this.append(particle);
  }
}
const head = d2(document.head);
const body = d2(document.body);
const page = a3.qs("#main");
const confetti = new Confetti();
const alerts = new Alert();
head.append(n2.sheet(styles));
body.append(confetti, alerts);
const panel = (theme) => d2("div").class("panel").attr({ theme });
const input_box = d2("textarea").class("panel").attr({
  theme: "yellow",
  placeholder: "You can start thinking here!"
});
class Stats extends f {
  constructor() {
    super(panel("yellow"));
    this.container = d2("div").style({
      display: "flex",
      flexDirection: "row",
      gap: "0.25rem"
    });
    this.words = panel("blue");
    this.time = panel("blue");
    this.style({
      width: "fit-content",
      display: "flex",
      flexDirection: "column",
      gap: "0.25rem"
    });
    this.container.append(this.words, this.time);
    this.append(
      d2("div").style({ fontSize: "2rem" }).value("Stats!"),
      this.container
    );
    this.tick();
    this.setup();
  }
  setup() {
    this.words.events({
      click: () => {
        const goal = Number(prompt("What is your word goal?"));
        if (isNaN(goal)) {
          alert("Invalid value");
          return;
        }
        this.word_goal = goal;
        this.tick();
      }
    });
    this.time.events({
      click: () => {
        const goal = Number(prompt("What is your time goal? (in minutes)"));
        if (isNaN(goal)) {
          alert("Invalid value");
          return;
        }
        this.end_time = performance.now() + goal * 1e3 * 60;
        this.tick();
      }
    });
    betterTimedCounter(() => {
      if (this.end_time == void 0) {
        return;
      }
      const time_left = this.end_time - performance.now();
      const minutes = Math.floor(time_left % (1e3 * 60 * 60) / 1e3 / 60);
      const seconds = Math.floor(time_left % (1e3 * 60) / 1e3);
      this.time.value(`time left (${minutes}:${seconds})`);
      if (time_left < 0) {
        delete this.end_time;
        alerts.spawn({
          title: "Time's up",
          description: "Let's see how you did!"
        });
        this.tick();
      }
    }, 1e3);
  }
  tick() {
    const content = this.textarea?.value ?? "";
    const word_count = Math.min(content.split(" ").length, content.length);
    this.words.value(
      `words: ${word_count} / ${this.word_goal ?? "? (click to set)"}`
    );
    this.time.value(`${this.word_goal ?? "(click to set timer)"}`);
    if (this.word_goal != void 0 && word_count > this.word_goal) {
      confetti.spawn(50);
    }
  }
  connect(input) {
    this.textarea = input.element;
    input.events({
      keyup: () => {
        this.tick();
        confetti.spawn(1);
      }
    });
  }
}
const stats = new Stats();
stats.connect(input_box);
page.append(
  panel("blue").style({ fontWeight: "bolder", fontSize: "32px", width: "fit-content" }).append("Thinky time"),
  input_box,
  stats
);
