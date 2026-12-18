var zrender = (() => {
  var __defProp = Object.defineProperty;
  var __getOwnPropDesc = Object.getOwnPropertyDescriptor;
  var __getOwnPropNames = Object.getOwnPropertyNames;
  var __hasOwnProp = Object.prototype.hasOwnProperty;
  var __export = (target, all) => {
    for (var name in all)
      __defProp(target, name, { get: all[name], enumerable: true });
  };
  var __copyProps = (to, from, except, desc) => {
    if (from && typeof from === "object" || typeof from === "function") {
      for (let key of __getOwnPropNames(from))
        if (!__hasOwnProp.call(to, key) && key !== except)
          __defProp(to, key, { get: () => from[key], enumerable: !(desc = __getOwnPropDesc(from, key)) || desc.enumerable });
    }
    return to;
  };
  var __toCommonJS = (mod) => __copyProps(__defProp({}, "__esModule", { value: true }), mod);

  // ../../../zrender/src/all.ts
  var all_exports = {};
  __export(all_exports, {
    Arc: () => Arc_default,
    ArcShape: () => ArcShape,
    BezierCurve: () => BezierCurve_default,
    BezierCurveShape: () => BezierCurveShape,
    BoundingRect: () => BoundingRect_default,
    Circle: () => Circle_default,
    CircleShape: () => CircleShape,
    CompoundPath: () => CompoundPath,
    Displayable: () => Displayable_default,
    Droplet: () => Droplet_default,
    DropletShape: () => DropletShape,
    Element: () => Element_default,
    Ellipse: () => Ellipse_default,
    EllipseShape: () => EllipseShape,
    Group: () => Group_default,
    HTMLText: () => HTMLText_default,
    Heart: () => Heart_default,
    HeartShape: () => HeartShape,
    Image: () => Image_default,
    IncrementalDisplayable: () => IncrementalDisplayable,
    Isogon: () => Isogon_default,
    IsogonShape: () => IsogonShape,
    Line: () => Line_default,
    LineShape: () => LineShape,
    LinearGradient: () => LinearGradient,
    OrientedBoundingRect: () => OrientedBoundingRect_default,
    Path: () => Path_default,
    Pattern: () => Pattern_default,
    Point: () => Point,
    Polygon: () => Polygon_default,
    PolygonShape: () => PolygonShape,
    Polyline: () => Polyline_default,
    PolylineShape: () => PolylineShape,
    RadialGradient: () => RadialGradient_default,
    Rect: () => Rect_default,
    RectShape: () => RectShape,
    Ring: () => Ring_default,
    RingShape: () => RingShape,
    Rose: () => Rose_default,
    RoseShape: () => RoseShape,
    Sector: () => Sector_default,
    SectorShape: () => SectorShape,
    Star: () => Star_default,
    StarShape: () => StarShape,
    TSpan: () => TSpan_default,
    Text: () => Text_default,
    Trochoid: () => Trochoid_default,
    TrochoidShape: () => TrochoidShape,
    color: () => color_exports,
    dispose: () => dispose,
    disposeAll: () => disposeAll,
    getElementSSRData: () => getElementSSRData,
    getInstance: () => getInstance,
    init: () => init,
    matrix: () => matrix_exports,
    morph: () => morphPath_exports,
    parseSVG: () => parseSVG,
    path: () => path_exports2,
    registerPainter: () => registerPainter,
    registerSSRDataGetter: () => registerSSRDataGetter,
    setPlatformAPI: () => setPlatformAPI,
    showDebugDirtyRect: () => showDebugDirtyRect,
    supportsHTMLText: () => supportsHTMLText,
    util: () => util_exports,
    vector: () => vector_exports,
    version: () => version
  });

  // ../../../zrender/src/core/env.ts
  var Browser = class {
    constructor() {
      this.firefox = false;
      this.ie = false;
      this.edge = false;
      this.newEdge = false;
      this.weChat = false;
    }
  };
  var Env = class {
    constructor() {
      this.browser = new Browser();
      this.node = false;
      this.wxa = false;
      this.worker = false;
      this.svgSupported = false;
      this.touchEventsSupported = false;
      this.pointerEventsSupported = false;
      this.domSupported = false;
      this.transformSupported = false;
      this.transform3dSupported = false;
      this.defPropSupported = false;
      this.hasGlobalWindow = typeof window !== "undefined";
    }
  };
  var env = new Env();
  if (typeof wx === "object" && typeof wx.getSystemInfoSync === "function") {
    env.wxa = true;
    env.touchEventsSupported = true;
  } else if (typeof document === "undefined" && typeof self !== "undefined") {
    env.worker = true;
  } else if (!env.hasGlobalWindow || "Deno" in window || typeof navigator !== "undefined" && typeof navigator.userAgent === "string" && navigator.userAgent.indexOf("Node.js") > -1) {
    env.node = true;
    env.svgSupported = true;
  } else {
    detect(navigator.userAgent, env);
  }
  function detect(ua, env2) {
    const browser = env2.browser;
    const firefox = ua.match(/Firefox\/([\d.]+)/);
    const ie = ua.match(/MSIE\s([\d.]+)/) || ua.match(/Trident\/.+?rv:(([\d.]+))/);
    const edge = ua.match(/Edge?\/([\d.]+)/);
    const weChat = /micromessenger/i.test(ua);
    if (firefox) {
      browser.firefox = true;
      browser.version = firefox[1];
    }
    if (ie) {
      browser.ie = true;
      browser.version = ie[1];
    }
    if (edge) {
      browser.edge = true;
      browser.version = edge[1];
      browser.newEdge = +edge[1].split(".")[0] > 18;
    }
    if (weChat) {
      browser.weChat = true;
    }
    env2.svgSupported = typeof SVGRect !== "undefined";
    env2.touchEventsSupported = "ontouchstart" in window && !browser.ie && !browser.edge;
    env2.pointerEventsSupported = "onpointerdown" in window && (browser.edge || browser.ie && +browser.version >= 11);
    const domSupported = env2.domSupported = typeof document !== "undefined";
    if (domSupported) {
      const style = document.documentElement.style;
      env2.transform3dSupported = // IE9 only supports transform 2D
      // transform 3D supported since IE10
      // we detect it by whether 'transition' is in style
      (browser.ie && "transition" in style || browser.edge || "WebKitCSSMatrix" in window && "m11" in new WebKitCSSMatrix() || "MozPerspective" in style) && !("OTransition" in style);
      env2.transformSupported = env2.transform3dSupported || browser.ie && +browser.version >= 9;
    }
  }
  env.defPropSupported = (function() {
    try {
      Object.defineProperty({}, "_", { value: 1 });
      return true;
    } catch (e2) {
      return false;
    }
  })();
  var env_default = env;

  // ../../../zrender/src/core/util.ts
  var util_exports = {};
  __export(util_exports, {
    EPSILON: () => EPSILON,
    HashMap: () => HashMap,
    RADIAN_TO_DEGREE: () => RADIAN_TO_DEGREE,
    assert: () => assert,
    assignProps: () => assignProps,
    bind: () => bind,
    clone: () => clone,
    concatArray: () => concatArray,
    createCanvas: () => createCanvas,
    createHashMap: () => createHashMap,
    createObject: () => createObject,
    curry: () => curry,
    defaults: () => defaults,
    disableUserSelect: () => disableUserSelect,
    each: () => each,
    eqNaN: () => eqNaN,
    extend: () => extend,
    extendUnsafe: () => extendUnsafe,
    filter: () => filter,
    find: () => find,
    guid: () => guid,
    hasOwn: () => hasOwn,
    indexOf: () => indexOf,
    inherits: () => inherits,
    isArray: () => isArray,
    isArrayLike: () => isArrayLike,
    isBuiltInObject: () => isBuiltInObject,
    isDom: () => isDom,
    isFunction: () => isFunction,
    isGradientObject: () => isGradientObject,
    isImagePatternObject: () => isImagePatternObject,
    isNumber: () => isNumber,
    isObject: () => isObject,
    isPrimitive: () => isPrimitive,
    isPrototypeOf: () => isPrototypeOf,
    isRegExp: () => isRegExp,
    isString: () => isString,
    isStringSafe: () => isStringSafe,
    isTypedArray: () => isTypedArray,
    keys: () => keys,
    keysUnsafe: () => keysUnsafe,
    logError: () => logError,
    map: () => map,
    merge: () => merge,
    mergeAll: () => mergeAll,
    mixin: () => mixin,
    noop: () => noop,
    normalizeCssArray: () => normalizeCssArray,
    notProtoKey: () => notProtoKey,
    reduce: () => reduce,
    retrieve: () => retrieve,
    retrieve2: () => retrieve2,
    retrieve3: () => retrieve3,
    setAsPrimitive: () => setAsPrimitive,
    slice: () => slice,
    stringReplace: () => stringReplace,
    trim: () => trim
  });

  // ../../../zrender/src/core/platform.ts
  var DEFAULT_FONT_SIZE = 12;
  var DEFAULT_FONT_FAMILY = "sans-serif";
  var DEFAULT_FONT = `${DEFAULT_FONT_SIZE}px ${DEFAULT_FONT_FAMILY}`;
  var OFFSET = 20;
  var SCALE = 100;
  var defaultWidthMapStr = `007LLmW'55;N0500LLLLLLLLLL00NNNLzWW\\\\WQb\\0FWLg\\bWb\\WQ\\WrWWQ000CL5LLFLL0LL**F*gLLLL5F0LF\\FFF5.5N`;
  function getTextWidthMap(mapStr) {
    const map2 = {};
    if (typeof JSON === "undefined") {
      return map2;
    }
    for (let i = 0; i < mapStr.length; i++) {
      const char = String.fromCharCode(i + 32);
      const size = (mapStr.charCodeAt(i) - OFFSET) / SCALE;
      map2[char] = size;
    }
    return map2;
  }
  var DEFAULT_TEXT_WIDTH_MAP = getTextWidthMap(defaultWidthMapStr);
  var platformApi = {
    // Export methods
    createCanvas() {
      return typeof document !== "undefined" && document.createElement("canvas");
    },
    measureText: /* @__PURE__ */ (function() {
      let _ctx;
      let _cachedFont;
      return (text, font) => {
        if (!_ctx) {
          const canvas = platformApi.createCanvas();
          _ctx = canvas && canvas.getContext("2d");
        }
        if (_ctx) {
          if (_cachedFont !== font) {
            _cachedFont = _ctx.font = font || DEFAULT_FONT;
          }
          return _ctx.measureText(text);
        } else {
          text = text || "";
          font = font || DEFAULT_FONT;
          const res = /((?:\d+)?\.?\d*)px/.exec(font);
          const fontSize = res && +res[1] || DEFAULT_FONT_SIZE;
          let width = 0;
          if (font.indexOf("mono") >= 0) {
            width = fontSize * text.length;
          } else {
            for (let i = 0; i < text.length; i++) {
              const preCalcWidth = DEFAULT_TEXT_WIDTH_MAP[text[i]];
              width += preCalcWidth == null ? fontSize : preCalcWidth * fontSize;
            }
          }
          return { width };
        }
      };
    })(),
    loadImage(src, onload, onerror) {
      const image = new Image();
      image.onload = onload;
      image.onerror = onerror;
      image.src = src;
      return image;
    },
    getTime() {
      return Date.now ? Date.now() : +/* @__PURE__ */ new Date();
    },
    legacyStrRpl: false
  };
  function setPlatformAPI(newPlatformApis) {
    for (let key in platformApi) {
      if (platformApi.hasOwnProperty(key) && newPlatformApis[key] != null) {
        platformApi[key] = newPlatformApis[key];
      }
    }
  }

  // ../../../zrender/src/core/util.ts
  var BUILTIN_OBJECT = reduce([
    "Function",
    "RegExp",
    "Date",
    "Error",
    "CanvasGradient",
    "CanvasPattern",
    // For node-canvas
    "Image",
    "Canvas"
  ], (obj, val) => {
    obj["[object " + val + "]"] = true;
    return obj;
  }, createObject());
  var TYPED_ARRAY = reduce([
    "Int8",
    "Uint8",
    "Uint8Clamped",
    "Int16",
    "Uint16",
    "Int32",
    "Uint32",
    "Float32",
    "Float64"
  ], (obj, val) => {
    obj["[object " + val + "Array]"] = true;
    return obj;
  }, createObject());
  var objectProto = Object.prototype;
  var objToString = objectProto.toString;
  var objHasOwnProperty = objectProto.hasOwnProperty;
  var arrayProto = Array.prototype;
  var nativeForEach = arrayProto.forEach;
  var nativeFilter = arrayProto.filter;
  var nativeSlice = arrayProto.slice;
  var nativeMap = arrayProto.map;
  var ctorFunction = function() {
  }.constructor;
  var protoFunction = ctorFunction ? ctorFunction.prototype : null;
  var PROTO_KEY = "__proto__";
  var idStart = 2311;
  var MAX_SAFE_INTEGER = Math.pow(2, 53) - 1;
  function guid() {
    if (idStart >= MAX_SAFE_INTEGER) {
      idStart = 0;
    }
    return idStart++;
  }
  function logError(...args) {
    if (typeof console !== "undefined") {
      console.error.apply(console, args);
    }
  }
  function notProtoKey(key) {
    return key !== PROTO_KEY;
  }
  function clone(source) {
    if (source == null || typeof source !== "object") {
      return source;
    }
    let result = source;
    const typeStr = objToString.call(source);
    if (typeStr === "[object Array]") {
      if (!isPrimitive(source)) {
        result = [];
        for (let i = 0, len2 = source.length; i < len2; i++) {
          result[i] = clone(source[i]);
        }
      }
    } else if (TYPED_ARRAY[typeStr]) {
      if (!isPrimitive(source)) {
        const Ctor = source.constructor;
        if (Ctor.from) {
          result = Ctor.from(source);
        } else {
          result = new Ctor(source.length);
          for (let i = 0, len2 = source.length; i < len2; i++) {
            result[i] = source[i];
          }
        }
      }
    } else if (!BUILTIN_OBJECT[typeStr] && !isPrimitive(source) && !isDom(source)) {
      result = {};
      for (let key in source) {
        if (hasOwn(source, key) && notProtoKey(key)) {
          result[key] = clone(source[key]);
        }
      }
    }
    return result;
  }
  function merge(target, source, overwrite) {
    if (!isObject(source) || !isObject(target)) {
      return overwrite ? clone(source) : target;
    }
    for (let key in source) {
      if (hasOwn(source, key) && notProtoKey(key)) {
        const targetProp = target[key];
        const sourceProp = source[key];
        if (isObject(sourceProp) && isObject(targetProp) && !isArray(sourceProp) && !isArray(targetProp) && !isDom(sourceProp) && !isDom(targetProp) && !isBuiltInObject(sourceProp) && !isBuiltInObject(targetProp) && !isPrimitive(sourceProp) && !isPrimitive(targetProp)) {
          merge(targetProp, sourceProp, overwrite);
        } else if (overwrite || !(key in target)) {
          target[key] = clone(source[key]);
        }
      }
    }
    return target;
  }
  function mergeAll(targetAndSources, overwrite) {
    let result = targetAndSources[0];
    for (let i = 1, len2 = targetAndSources.length; i < len2; i++) {
      result = merge(result, targetAndSources[i], overwrite);
    }
    return result;
  }
  function extendUnsafe(target, source, opt) {
    if (target == null || source == null) {
      return target;
    }
    if (Object.assign && (opt !== EXTEND_OPT_IGNORE_PROTO || !hasOwn(source, PROTO_KEY))) {
      Object.assign(target, source);
    } else {
      target = Object(target);
      for (let key in source) {
        if (hasOwn(source, key) && (opt !== EXTEND_OPT_IGNORE_PROTO || notProtoKey(key))) {
          target[key] = source[key];
        }
      }
    }
    return target;
  }
  var EXTEND_OPT_IGNORE_PROTO = 1;
  function extend(target, source) {
    return extendUnsafe(target, source, EXTEND_OPT_IGNORE_PROTO);
  }
  function assignProps(tar, src, props) {
    tar = tar || {};
    for (let idx = 0; idx < props.length; idx++) {
      const prop = props[idx];
      tar[prop] = src[prop];
    }
    return tar;
  }
  function defaults(target, source, overlay) {
    const keysArr = keysUnsafe(source);
    for (let i = 0, len2 = keysArr.length; i < len2; i++) {
      let key = keysArr[i];
      if (notProtoKey(key) && (overlay ? source[key] != null : target[key] == null)) {
        target[key] = source[key];
      }
    }
    return target;
  }
  var createCanvas = platformApi.createCanvas;
  function indexOf(array, value) {
    if (array) {
      if (array.indexOf) {
        return array.indexOf(value);
      }
      for (let i = 0, len2 = array.length; i < len2; i++) {
        if (array[i] === value) {
          return i;
        }
      }
    }
    return -1;
  }
  function inherits(clazz, baseClazz) {
    const clazzPrototype = clazz.prototype;
    function F() {
    }
    F.prototype = baseClazz.prototype;
    clazz.prototype = new F();
    for (let prop in clazzPrototype) {
      if (hasOwn(clazzPrototype, prop)) {
        clazz.prototype[prop] = clazzPrototype[prop];
      }
    }
    clazz.prototype.constructor = clazz;
    clazz.superClass = baseClazz;
  }
  function mixin(target, source, override) {
    target = "prototype" in target ? target.prototype : target;
    source = "prototype" in source ? source.prototype : source;
    if (Object.getOwnPropertyNames) {
      const keyList = Object.getOwnPropertyNames(source);
      for (let i = 0; i < keyList.length; i++) {
        const key = keyList[i];
        if (key !== "constructor") {
          if (override ? source[key] != null : target[key] == null) {
            target[key] = source[key];
          }
        }
      }
    } else {
      defaults(target, source, override);
    }
  }
  function isArrayLike(data) {
    if (!data) {
      return false;
    }
    if (typeof data === "string") {
      return false;
    }
    return typeof data.length === "number";
  }
  function each(arr, cb, context) {
    if (!(arr && cb)) {
      return;
    }
    if (arr.forEach && arr.forEach === nativeForEach) {
      arr.forEach(cb, context);
    } else if (arr.length === +arr.length) {
      for (let i = 0, len2 = arr.length; i < len2; i++) {
        cb.call(context, arr[i], i, arr);
      }
    } else {
      for (let key in arr) {
        if (hasOwn(arr, key)) {
          cb.call(context, arr[key], key, arr);
        }
      }
    }
  }
  function map(arr, cb, context) {
    if (!arr) {
      return [];
    }
    if (!cb) {
      return slice(arr);
    }
    if (arr.map && arr.map === nativeMap) {
      return arr.map(cb, context);
    } else {
      const result = [];
      for (let i = 0, len2 = arr.length; i < len2; i++) {
        result.push(cb.call(context, arr[i], i, arr));
      }
      return result;
    }
  }
  function reduce(arr, cb, memo, context) {
    if (!(arr && cb)) {
      return;
    }
    for (let i = 0, len2 = arr.length; i < len2; i++) {
      memo = cb.call(context, memo, arr[i], i, arr);
    }
    return memo;
  }
  function filter(arr, cb, context) {
    if (!arr) {
      return [];
    }
    if (!cb) {
      return slice(arr);
    }
    if (arr.filter && arr.filter === nativeFilter) {
      return arr.filter(cb, context);
    } else {
      const result = [];
      for (let i = 0, len2 = arr.length; i < len2; i++) {
        if (cb.call(context, arr[i], i, arr)) {
          result.push(arr[i]);
        }
      }
      return result;
    }
  }
  function find(arr, cb, context) {
    if (!(arr && cb)) {
      return;
    }
    for (let i = 0, len2 = arr.length; i < len2; i++) {
      if (cb.call(context, arr[i], i, arr)) {
        return arr[i];
      }
    }
  }
  function keysUnsafe(obj, opt) {
    if (!obj) {
      return [];
    }
    let keyList;
    if (Object.keys) {
      keyList = Object.keys(obj);
    } else {
      keyList = [];
      for (let key in obj) {
        if (hasOwn(obj, key)) {
          keyList.push(key);
        }
      }
    }
    if (opt === KEYS_OPT_IGNORE_PROTO && hasOwn(obj, PROTO_KEY)) {
      keyList = filter(keyList, notProtoKey);
    }
    return keyList;
  }
  var KEYS_OPT_IGNORE_PROTO = 1;
  function keys(obj) {
    return keysUnsafe(obj, KEYS_OPT_IGNORE_PROTO);
  }
  function bindPolyfill(func, context, ...args) {
    return function() {
      return func.apply(context, args.concat(nativeSlice.call(arguments)));
    };
  }
  var bind = protoFunction && isFunction(protoFunction.bind) ? protoFunction.call.bind(protoFunction.bind) : bindPolyfill;
  function curry(func, ...args) {
    return function() {
      return func.apply(this, args.concat(nativeSlice.call(arguments)));
    };
  }
  function isArray(value) {
    if (Array.isArray) {
      return Array.isArray(value);
    }
    return objToString.call(value) === "[object Array]";
  }
  function isFunction(value) {
    return typeof value === "function";
  }
  function isString(value) {
    return typeof value === "string";
  }
  function isStringSafe(value) {
    return objToString.call(value) === "[object String]";
  }
  function isNumber(value) {
    return typeof value === "number";
  }
  function isObject(value) {
    const type = typeof value;
    return type === "function" || !!value && type === "object";
  }
  function isBuiltInObject(value) {
    return !!BUILTIN_OBJECT[objToString.call(value)];
  }
  function isTypedArray(value) {
    return !!TYPED_ARRAY[objToString.call(value)];
  }
  function isDom(value) {
    return typeof value === "object" && typeof value.nodeType === "number" && typeof value.ownerDocument === "object";
  }
  function isGradientObject(value) {
    return value.colorStops != null;
  }
  function isImagePatternObject(value) {
    return value.image != null;
  }
  function isRegExp(value) {
    return objToString.call(value) === "[object RegExp]";
  }
  function eqNaN(value) {
    return value !== value;
  }
  function retrieve(...args) {
    for (let i = 0, len2 = args.length; i < len2; i++) {
      if (args[i] != null) {
        return args[i];
      }
    }
  }
  function retrieve2(value0, value1) {
    return value0 != null ? value0 : value1;
  }
  function retrieve3(value0, value1, value2) {
    return value0 != null ? value0 : value1 != null ? value1 : value2;
  }
  function slice(arr, ...args) {
    return nativeSlice.apply(arr, args);
  }
  function normalizeCssArray(val) {
    if (typeof val === "number") {
      return [val, val, val, val];
    }
    const len2 = val.length;
    if (len2 === 2) {
      return [val[0], val[1], val[0], val[1]];
    } else if (len2 === 3) {
      return [val[0], val[1], val[2], val[1]];
    }
    return val;
  }
  function assert(condition, message) {
    if (!condition) {
      throw new Error(message);
    }
  }
  function trim(str) {
    if (str == null) {
      return null;
    } else if (typeof str.trim === "function") {
      return str.trim();
    } else {
      return str.replace(/^[\s\uFEFF\xA0]+|[\s\uFEFF\xA0]+$/g, "");
    }
  }
  var primitiveKey = "__ec_primitive__";
  function setAsPrimitive(obj) {
    obj[primitiveKey] = true;
  }
  function isPrimitive(obj) {
    return obj[primitiveKey];
  }
  var MapPolyfill = class {
    constructor() {
      this.data = createObject();
    }
    delete(key) {
      delete this.data[mapPolyfillMakeSafeKey(key)];
    }
    has(key) {
      return hasOwn(this.data, mapPolyfillMakeSafeKey(key));
    }
    get(key) {
      const safeKey = mapPolyfillMakeSafeKey(key);
      const data = this.data;
      return hasOwn(data, safeKey) ? data[safeKey] : void 0;
    }
    set(key, value) {
      this.data[mapPolyfillMakeSafeKey(key)] = value;
      return this;
    }
    keys() {
      const keyList = keysUnsafe(this.data);
      for (let i = 0; i < keyList.length; i++) {
        keyList[i] = mapPolyfillGetOriginalKey(keyList[i]);
      }
      return keyList;
    }
    forEach(callback) {
      const data = this.data;
      for (const key in data) {
        if (hasOwn(data, key)) {
          callback(data[key], mapPolyfillGetOriginalKey(key));
        }
      }
    }
  };
  function mapPolyfillMakeSafeKey(key) {
    const type = isNumber(key) ? 1 : 2;
    return type + "" + key;
  }
  function mapPolyfillGetOriginalKey(safeKey) {
    const key = safeKey.slice(1);
    return +safeKey[0] === 1 ? +key : key;
  }
  var isNativeMapSupported = typeof Map === "function";
  function maybeNativeMap() {
    return isNativeMapSupported ? /* @__PURE__ */ new Map() : new MapPolyfill();
  }
  var HashMap = class _HashMap {
    constructor(obj) {
      const isArr = isArray(obj);
      this.data = maybeNativeMap();
      const thisMap = this;
      obj instanceof _HashMap ? obj.each(visit) : obj && each(obj, visit);
      function visit(value, key) {
        isArr ? thisMap.set(value, key) : thisMap.set(key, value);
      }
    }
    // `hasKey` instead of `has` for potential misleading.
    hasKey(key) {
      return this.data.has(key);
    }
    get(key) {
      return this.data.get(key);
    }
    set(key, value) {
      this.data.set(key, value);
      return value;
    }
    // Although util.each can be performed on this hashMap directly, user
    // should not use the exposed keys, who are prefixed.
    each(cb, context) {
      this.data.forEach((value, key) => {
        cb.call(context, value, key);
      });
    }
    keys() {
      const keys2 = this.data.keys();
      return isNativeMapSupported ? Array.from(keys2) : keys2;
    }
    // Do not use this method if performance sensitive.
    removeKey(key) {
      this.data.delete(key);
    }
  };
  function createHashMap(obj) {
    return new HashMap(obj);
  }
  function concatArray(a, b) {
    const newArray = new a.constructor(a.length + b.length);
    for (let i = 0; i < a.length; i++) {
      newArray[i] = a[i];
    }
    const offset = a.length;
    for (let i = 0; i < b.length; i++) {
      newArray[i + offset] = b[i];
    }
    return newArray;
  }
  function createObject(proto, properties) {
    let obj;
    proto = proto || null;
    if (Object.create) {
      obj = Object.create(proto);
    } else {
      const StyleCtor = function() {
      };
      StyleCtor.prototype = proto;
      obj = new StyleCtor();
    }
    if (properties) {
      extend(obj, properties);
    }
    return obj;
  }
  function disableUserSelect(dom) {
    const domStyle = dom.style;
    domStyle.webkitUserSelect = "none";
    domStyle.userSelect = "none";
    domStyle.webkitTapHighlightColor = "rgba(0,0,0,0)";
    domStyle["-webkit-touch-callout"] = "none";
  }
  function hasOwn(obj, prop) {
    return objHasOwnProperty.call(obj, prop);
  }
  function isPrototypeOf(proto, obj) {
    return objectProto.isPrototypeOf.call(proto, obj);
  }
  function stringReplace(src, pattern, replacement) {
    if (platformApi.legacyStrRpl) {
      return src.replace(pattern, replacement);
    }
    _stringReplacementReturn = replacement;
    return src.replace(pattern, _stringReplacementFn);
  }
  var _stringReplacementReturn;
  function _stringReplacementFn() {
    return _stringReplacementReturn;
  }
  function noop() {
  }
  var RADIAN_TO_DEGREE = 180 / Math.PI;
  var EPSILON = Number.EPSILON || Math.pow(2, -52);

  // ../../../zrender/src/core/vector.ts
  var vector_exports = {};
  __export(vector_exports, {
    add: () => add,
    applyTransform: () => applyTransform,
    clone: () => clone2,
    copy: () => copy,
    create: () => create,
    dist: () => dist,
    distSquare: () => distSquare,
    distance: () => distance,
    distanceSquare: () => distanceSquare,
    div: () => div,
    dot: () => dot,
    len: () => len,
    lenSquare: () => lenSquare,
    length: () => length,
    lengthSquare: () => lengthSquare,
    lerp: () => lerp,
    max: () => max,
    min: () => min,
    mul: () => mul,
    negate: () => negate,
    normalize: () => normalize,
    scale: () => scale,
    scaleAndAdd: () => scaleAndAdd,
    set: () => set,
    sub: () => sub
  });
  function create(x, y) {
    if (x == null) {
      x = 0;
    }
    if (y == null) {
      y = 0;
    }
    return [x, y];
  }
  function copy(out2, v) {
    out2[0] = v[0];
    out2[1] = v[1];
    return out2;
  }
  function clone2(v) {
    return [v[0], v[1]];
  }
  function set(out2, a, b) {
    out2[0] = a;
    out2[1] = b;
    return out2;
  }
  function add(out2, v1, v2) {
    out2[0] = v1[0] + v2[0];
    out2[1] = v1[1] + v2[1];
    return out2;
  }
  function scaleAndAdd(out2, v1, v2, a) {
    out2[0] = v1[0] + v2[0] * a;
    out2[1] = v1[1] + v2[1] * a;
    return out2;
  }
  function sub(out2, v1, v2) {
    out2[0] = v1[0] - v2[0];
    out2[1] = v1[1] - v2[1];
    return out2;
  }
  function len(v) {
    return Math.sqrt(lenSquare(v));
  }
  var length = len;
  function lenSquare(v) {
    return v[0] * v[0] + v[1] * v[1];
  }
  var lengthSquare = lenSquare;
  function mul(out2, v1, v2) {
    out2[0] = v1[0] * v2[0];
    out2[1] = v1[1] * v2[1];
    return out2;
  }
  function div(out2, v1, v2) {
    out2[0] = v1[0] / v2[0];
    out2[1] = v1[1] / v2[1];
    return out2;
  }
  function dot(v1, v2) {
    return v1[0] * v2[0] + v1[1] * v2[1];
  }
  function scale(out2, v, s) {
    out2[0] = v[0] * s;
    out2[1] = v[1] * s;
    return out2;
  }
  function normalize(out2, v) {
    const d = len(v);
    if (d === 0) {
      out2[0] = 0;
      out2[1] = 0;
    } else {
      out2[0] = v[0] / d;
      out2[1] = v[1] / d;
    }
    return out2;
  }
  function distance(v1, v2) {
    return Math.sqrt(
      (v1[0] - v2[0]) * (v1[0] - v2[0]) + (v1[1] - v2[1]) * (v1[1] - v2[1])
    );
  }
  var dist = distance;
  function distanceSquare(v1, v2) {
    return (v1[0] - v2[0]) * (v1[0] - v2[0]) + (v1[1] - v2[1]) * (v1[1] - v2[1]);
  }
  var distSquare = distanceSquare;
  function negate(out2, v) {
    out2[0] = -v[0];
    out2[1] = -v[1];
    return out2;
  }
  function lerp(out2, v1, v2, t) {
    out2[0] = v1[0] + t * (v2[0] - v1[0]);
    out2[1] = v1[1] + t * (v2[1] - v1[1]);
    return out2;
  }
  function applyTransform(out2, v, m2) {
    const x = v[0];
    const y = v[1];
    out2[0] = m2[0] * x + m2[2] * y + m2[4];
    out2[1] = m2[1] * x + m2[3] * y + m2[5];
    return out2;
  }
  function min(out2, v1, v2) {
    out2[0] = Math.min(v1[0], v2[0]);
    out2[1] = Math.min(v1[1], v2[1]);
    return out2;
  }
  function max(out2, v1, v2) {
    out2[0] = Math.max(v1[0], v2[0]);
    out2[1] = Math.max(v1[1], v2[1]);
    return out2;
  }

  // ../../../zrender/src/mixin/Draggable.ts
  var Param = class {
    constructor(target, e2) {
      this.target = target;
      this.topTarget = e2 && e2.topTarget;
    }
  };
  var Draggable = class {
    constructor(handler) {
      this.handler = handler;
      handler.on("mousedown", this._dragStart, this);
      handler.on("mousemove", this._drag, this);
      handler.on("mouseup", this._dragEnd, this);
    }
    _dragStart(e2) {
      let draggingTarget = e2.target;
      while (draggingTarget && !draggingTarget.draggable) {
        draggingTarget = draggingTarget.parent || draggingTarget.__hostTarget;
      }
      if (draggingTarget) {
        this._draggingTarget = draggingTarget;
        draggingTarget.dragging = true;
        this._x = e2.offsetX;
        this._y = e2.offsetY;
        this.handler.dispatchToElement(
          new Param(draggingTarget, e2),
          "dragstart",
          e2.event
        );
      }
    }
    _drag(e2) {
      const draggingTarget = this._draggingTarget;
      if (draggingTarget) {
        const x = e2.offsetX;
        const y = e2.offsetY;
        const dx = x - this._x;
        const dy = y - this._y;
        this._x = x;
        this._y = y;
        draggingTarget.drift(dx, dy, e2);
        this.handler.dispatchToElement(
          new Param(draggingTarget, e2),
          "drag",
          e2.event
        );
        const dropTarget = this.handler.findHover(
          x,
          y,
          draggingTarget
          // PENDING
        ).target;
        const lastDropTarget = this._dropTarget;
        this._dropTarget = dropTarget;
        if (draggingTarget !== dropTarget) {
          if (lastDropTarget && dropTarget !== lastDropTarget) {
            this.handler.dispatchToElement(
              new Param(lastDropTarget, e2),
              "dragleave",
              e2.event
            );
          }
          if (dropTarget && dropTarget !== lastDropTarget) {
            this.handler.dispatchToElement(
              new Param(dropTarget, e2),
              "dragenter",
              e2.event
            );
          }
        }
      }
    }
    _dragEnd(e2) {
      const draggingTarget = this._draggingTarget;
      if (draggingTarget) {
        draggingTarget.dragging = false;
      }
      this.handler.dispatchToElement(new Param(draggingTarget, e2), "dragend", e2.event);
      if (this._dropTarget) {
        this.handler.dispatchToElement(new Param(this._dropTarget, e2), "drop", e2.event);
      }
      this._draggingTarget = null;
      this._dropTarget = null;
    }
  };

  // ../../../zrender/src/core/Eventful.ts
  var Eventful = class {
    constructor(eventProcessors) {
      if (eventProcessors) {
        this._$eventProcessor = eventProcessors;
      }
    }
    /**
     * Bind a handler.
     *
     * @param event The event name.
     * @param Condition used on event filter.
     * @param handler The event handler.
     * @param context
     */
    on(event, query, handler, context) {
      if (!this._$handlers) {
        this._$handlers = {};
      }
      const _h = this._$handlers;
      if (typeof query === "function") {
        context = handler;
        handler = query;
        query = null;
      }
      if (!handler || !event) {
        return this;
      }
      const eventProcessor = this._$eventProcessor;
      if (query != null && eventProcessor && eventProcessor.normalizeQuery) {
        query = eventProcessor.normalizeQuery(query);
      }
      if (!_h[event]) {
        _h[event] = [];
      }
      for (let i = 0; i < _h[event].length; i++) {
        if (_h[event][i].h === handler) {
          return this;
        }
      }
      const wrap = {
        h: handler,
        query,
        ctx: context || this,
        // FIXME
        // Do not publish this feature util it is proved that it makes sense.
        callAtLast: handler.zrEventfulCallAtLast
      };
      const lastIndex = _h[event].length - 1;
      const lastWrap = _h[event][lastIndex];
      lastWrap && lastWrap.callAtLast ? _h[event].splice(lastIndex, 0, wrap) : _h[event].push(wrap);
      return this;
    }
    /**
     * Whether any handler has bound.
     */
    isSilent(eventName) {
      const _h = this._$handlers;
      return !_h || !_h[eventName] || !_h[eventName].length;
    }
    /**
     * Unbind a event.
     *
     * @param eventType The event name.
     *        If no `event` input, "off" all listeners.
     * @param handler The event handler.
     *        If no `handler` input, "off" all listeners of the `event`.
     */
    off(eventType, handler) {
      const _h = this._$handlers;
      if (!_h) {
        return this;
      }
      if (!eventType) {
        this._$handlers = {};
        return this;
      }
      if (handler) {
        if (_h[eventType]) {
          const newList = [];
          for (let i = 0, l = _h[eventType].length; i < l; i++) {
            if (_h[eventType][i].h !== handler) {
              newList.push(_h[eventType][i]);
            }
          }
          _h[eventType] = newList;
        }
        if (_h[eventType] && _h[eventType].length === 0) {
          delete _h[eventType];
        }
      } else {
        delete _h[eventType];
      }
      return this;
    }
    /**
     * Dispatch a event.
     *
     * @param {string} eventType The event name.
     */
    trigger(eventType, ...args) {
      if (!this._$handlers) {
        return this;
      }
      const _h = this._$handlers[eventType];
      const eventProcessor = this._$eventProcessor;
      if (_h) {
        const argLen = args.length;
        const len2 = _h.length;
        for (let i = 0; i < len2; i++) {
          const hItem = _h[i];
          if (eventProcessor && eventProcessor.filter && hItem.query != null && !eventProcessor.filter(eventType, hItem.query)) {
            continue;
          }
          switch (argLen) {
            case 0:
              hItem.h.call(hItem.ctx);
              break;
            case 1:
              hItem.h.call(hItem.ctx, args[0]);
              break;
            case 2:
              hItem.h.call(hItem.ctx, args[0], args[1]);
              break;
            default:
              hItem.h.apply(hItem.ctx, args);
              break;
          }
        }
      }
      eventProcessor && eventProcessor.afterTrigger && eventProcessor.afterTrigger(eventType);
      return this;
    }
    /**
     * Dispatch a event with context, which is specified at the last parameter.
     *
     * @param {string} type The event name.
     */
    triggerWithContext(type, ...args) {
      if (!this._$handlers) {
        return this;
      }
      const _h = this._$handlers[type];
      const eventProcessor = this._$eventProcessor;
      if (_h) {
        const argLen = args.length;
        const ctx = args[argLen - 1];
        const len2 = _h.length;
        for (let i = 0; i < len2; i++) {
          const hItem = _h[i];
          if (eventProcessor && eventProcessor.filter && hItem.query != null && !eventProcessor.filter(type, hItem.query)) {
            continue;
          }
          switch (argLen) {
            case 0:
              hItem.h.call(ctx);
              break;
            case 1:
              hItem.h.call(ctx, args[0]);
              break;
            case 2:
              hItem.h.call(ctx, args[0], args[1]);
              break;
            default:
              hItem.h.apply(ctx, args.slice(1, argLen - 1));
              break;
          }
        }
      }
      eventProcessor && eventProcessor.afterTrigger && eventProcessor.afterTrigger(type);
      return this;
    }
  };

  // ../../../zrender/src/core/fourPointsTransform.ts
  var LN2 = Math.log(2);
  function determinant(rows, rank, rowStart, rowMask, colMask, detCache) {
    const cacheKey = rowMask + "-" + colMask;
    const fullRank = rows.length;
    if (detCache.hasOwnProperty(cacheKey)) {
      return detCache[cacheKey];
    }
    if (rank === 1) {
      const colStart = Math.round(Math.log((1 << fullRank) - 1 & ~colMask) / LN2);
      return rows[rowStart][colStart];
    }
    const subRowMask = rowMask | 1 << rowStart;
    let subRowStart = rowStart + 1;
    while (rowMask & 1 << subRowStart) {
      subRowStart++;
    }
    let sum = 0;
    for (let j = 0, colLocalIdx = 0; j < fullRank; j++) {
      const colTag = 1 << j;
      if (!(colTag & colMask)) {
        sum += (colLocalIdx % 2 ? -1 : 1) * rows[rowStart][j] * determinant(rows, rank - 1, subRowStart, subRowMask, colMask | colTag, detCache);
        colLocalIdx++;
      }
    }
    detCache[cacheKey] = sum;
    return sum;
  }
  function buildTransformer(src, dest) {
    const mA = [
      [src[0], src[1], 1, 0, 0, 0, -dest[0] * src[0], -dest[0] * src[1]],
      [0, 0, 0, src[0], src[1], 1, -dest[1] * src[0], -dest[1] * src[1]],
      [src[2], src[3], 1, 0, 0, 0, -dest[2] * src[2], -dest[2] * src[3]],
      [0, 0, 0, src[2], src[3], 1, -dest[3] * src[2], -dest[3] * src[3]],
      [src[4], src[5], 1, 0, 0, 0, -dest[4] * src[4], -dest[4] * src[5]],
      [0, 0, 0, src[4], src[5], 1, -dest[5] * src[4], -dest[5] * src[5]],
      [src[6], src[7], 1, 0, 0, 0, -dest[6] * src[6], -dest[6] * src[7]],
      [0, 0, 0, src[6], src[7], 1, -dest[7] * src[6], -dest[7] * src[7]]
    ];
    const detCache = {};
    const det = determinant(mA, 8, 0, 0, 0, detCache);
    if (det === 0) {
      return;
    }
    const vh = [];
    for (let i = 0; i < 8; i++) {
      for (let j = 0; j < 8; j++) {
        vh[j] == null && (vh[j] = 0);
        vh[j] += ((i + j) % 2 ? -1 : 1) * determinant(mA, 7, i === 0 ? 1 : 0, 1 << i, 1 << j, detCache) / det * dest[i];
      }
    }
    return function(out2, srcPointX, srcPointY) {
      const pk = srcPointX * vh[6] + srcPointY * vh[7] + 1;
      out2[0] = (srcPointX * vh[0] + srcPointY * vh[1] + vh[2]) / pk;
      out2[1] = (srcPointX * vh[3] + srcPointY * vh[4] + vh[5]) / pk;
    };
  }

  // ../../../zrender/src/core/dom.ts
  var EVENT_SAVED_PROP = "___zrEVENTSAVED";
  function transformCoordWithViewport(out2, el, inX, inY, inverse) {
    if (el.getBoundingClientRect && env_default.domSupported && !isCanvasEl(el)) {
      const saved = el[EVENT_SAVED_PROP] || (el[EVENT_SAVED_PROP] = {});
      const markers = prepareCoordMarkers(el, saved);
      const transformer = preparePointerTransformer(markers, saved, inverse);
      if (transformer) {
        transformer(out2, inX, inY);
        return true;
      }
    }
    return false;
  }
  function prepareCoordMarkers(el, saved) {
    let markers = saved.markers;
    if (markers) {
      return markers;
    }
    markers = saved.markers = [];
    const propLR = ["left", "right"];
    const propTB = ["top", "bottom"];
    for (let i = 0; i < 4; i++) {
      const marker = document.createElement("div");
      const stl = marker.style;
      const idxLR = i % 2;
      const idxTB = (i >> 1) % 2;
      stl.cssText = [
        "position: absolute",
        "visibility: hidden",
        "padding: 0",
        "margin: 0",
        "border-width: 0",
        "user-select: none",
        "width:0",
        "height:0",
        // 'width: 5px',
        // 'height: 5px',
        propLR[idxLR] + ":0",
        propTB[idxTB] + ":0",
        propLR[1 - idxLR] + ":auto",
        propTB[1 - idxTB] + ":auto",
        ""
      ].join("!important;");
      el.appendChild(marker);
      markers.push(marker);
    }
    saved.clearMarkers = function() {
      each(markers, function(marker) {
        marker.parentNode && marker.parentNode.removeChild(marker);
      });
    };
    return markers;
  }
  function preparePointerTransformer(markers, saved, inverse) {
    const transformerName = inverse ? "invTrans" : "trans";
    const transformer = saved[transformerName];
    const oldSrcCoords = saved.srcCoords;
    const srcCoords = [];
    const destCoords = [];
    let oldCoordTheSame = true;
    for (let i = 0; i < 4; i++) {
      const rect = markers[i].getBoundingClientRect();
      const ii = 2 * i;
      const x = rect.left;
      const y = rect.top;
      srcCoords.push(x, y);
      oldCoordTheSame = oldCoordTheSame && oldSrcCoords && x === oldSrcCoords[ii] && y === oldSrcCoords[ii + 1];
      destCoords.push(markers[i].offsetLeft, markers[i].offsetTop);
    }
    return oldCoordTheSame && transformer ? transformer : (saved.srcCoords = srcCoords, saved[transformerName] = inverse ? buildTransformer(destCoords, srcCoords) : buildTransformer(srcCoords, destCoords));
  }
  function isCanvasEl(el) {
    return el.nodeName.toUpperCase() === "CANVAS";
  }
  var replaceReg = /([&<>"'])/g;
  var replaceMap = {
    "&": "&amp;",
    "<": "&lt;",
    ">": "&gt;",
    '"': "&quot;",
    "'": "&#39;"
  };
  function encodeHTML(source) {
    return source == null ? "" : (source + "").replace(replaceReg, function(str, c) {
      return replaceMap[c];
    });
  }

  // ../../../zrender/src/core/event.ts
  var MOUSE_EVENT_REG = /^(?:mouse|pointer|contextmenu|drag|drop)|click/;
  var _calcOut = [];
  var firefoxNotSupportOffsetXY = env_default.browser.firefox && +env_default.browser.version.split(".")[0] < 39;
  function clientToLocal(el, e2, out2, calculate) {
    out2 = out2 || {};
    if (calculate) {
      calculateZrXY(el, e2, out2);
    } else if (firefoxNotSupportOffsetXY && e2.layerX != null && e2.layerX !== e2.offsetX) {
      out2.zrX = e2.layerX;
      out2.zrY = e2.layerY;
    } else if (e2.offsetX != null) {
      out2.zrX = e2.offsetX;
      out2.zrY = e2.offsetY;
    } else {
      calculateZrXY(el, e2, out2);
    }
    return out2;
  }
  function calculateZrXY(el, e2, out2) {
    if (env_default.domSupported && el.getBoundingClientRect) {
      const ex = e2.clientX;
      const ey = e2.clientY;
      if (isCanvasEl(el)) {
        const box = el.getBoundingClientRect();
        out2.zrX = ex - box.left;
        out2.zrY = ey - box.top;
        return;
      } else {
        if (transformCoordWithViewport(_calcOut, el, ex, ey)) {
          out2.zrX = _calcOut[0];
          out2.zrY = _calcOut[1];
          return;
        }
      }
    }
    out2.zrX = out2.zrY = 0;
  }
  function getNativeEvent(e2) {
    return e2 || window.event;
  }
  function normalizeEvent(el, e2, calculate) {
    e2 = getNativeEvent(e2);
    if (e2.zrX != null) {
      return e2;
    }
    const eventType = e2.type;
    const isTouch = eventType && eventType.indexOf("touch") >= 0;
    const target = e2.target;
    if (!calculate && target && target.closest && target.closest('canvas[content="drawable"]')) {
      calculate = true;
    }
    if (!isTouch) {
      clientToLocal(el, e2, e2, calculate);
      const wheelDelta = getWheelDeltaMayPolyfill(e2);
      e2.zrDelta = wheelDelta ? wheelDelta / 120 : -(e2.detail || 0) / 3;
    } else {
      const touch = eventType !== "touchend" ? e2.targetTouches[0] : e2.changedTouches[0];
      touch && clientToLocal(el, touch, e2, calculate);
    }
    const button = e2.button;
    if (e2.which == null && button !== void 0 && MOUSE_EVENT_REG.test(e2.type)) {
      e2.which = button & 1 ? 1 : button & 2 ? 3 : button & 4 ? 2 : 0;
    }
    return e2;
  }
  function getWheelDeltaMayPolyfill(e2) {
    const rawWheelDelta = e2.wheelDelta;
    if (rawWheelDelta) {
      return rawWheelDelta;
    }
    const deltaX = e2.deltaX;
    const deltaY = e2.deltaY;
    if (deltaX == null || deltaY == null) {
      return rawWheelDelta;
    }
    const delta = deltaY !== 0 ? Math.abs(deltaY) : Math.abs(deltaX);
    const sign = deltaY > 0 ? -1 : deltaY < 0 ? 1 : deltaX > 0 ? -1 : 1;
    return 3 * delta * sign;
  }
  function addEventListener(el, name, handler, opt) {
    el.addEventListener(name, handler, opt);
  }
  function removeEventListener(el, name, handler, opt) {
    el.removeEventListener(name, handler, opt);
  }
  var stop = function(e2) {
    e2.preventDefault();
    e2.stopPropagation();
    e2.cancelBubble = true;
  };

  // ../../../zrender/src/core/GestureMgr.ts
  var GestureMgr = class {
    constructor() {
      this._track = [];
    }
    recognize(event, target, root) {
      this._doTrack(event, target, root);
      return this._recognize(event);
    }
    clear() {
      this._track.length = 0;
      return this;
    }
    _doTrack(event, target, root) {
      const touches = event.touches;
      if (!touches) {
        return;
      }
      const trackItem = {
        points: [],
        touches: [],
        target,
        event
      };
      for (let i = 0, len2 = touches.length; i < len2; i++) {
        const touch = touches[i];
        const pos = clientToLocal(root, touch, {});
        trackItem.points.push([pos.zrX, pos.zrY]);
        trackItem.touches.push(touch);
      }
      this._track.push(trackItem);
    }
    _recognize(event) {
      for (let eventName in recognizers) {
        if (hasOwn(recognizers, eventName)) {
          const gestureInfo = recognizers[eventName](this._track, event);
          if (gestureInfo) {
            return gestureInfo;
          }
        }
      }
    }
  };
  function dist2(pointPair) {
    const dx = pointPair[1][0] - pointPair[0][0];
    const dy = pointPair[1][1] - pointPair[0][1];
    return Math.sqrt(dx * dx + dy * dy);
  }
  function center(pointPair) {
    return [
      (pointPair[0][0] + pointPair[1][0]) / 2,
      (pointPair[0][1] + pointPair[1][1]) / 2
    ];
  }
  var recognizers = {
    pinch: function(tracks, event) {
      const trackLen = tracks.length;
      if (!trackLen) {
        return;
      }
      const pinchEnd = (tracks[trackLen - 1] || {}).points;
      const pinchPre = (tracks[trackLen - 2] || {}).points || pinchEnd;
      if (pinchPre && pinchPre.length > 1 && pinchEnd && pinchEnd.length > 1) {
        let pinchScale = dist2(pinchEnd) / dist2(pinchPre);
        !isFinite(pinchScale) && (pinchScale = 1);
        event.pinchScale = pinchScale;
        const pinchCenter = center(pinchEnd);
        event.pinchX = pinchCenter[0];
        event.pinchY = pinchCenter[1];
        return {
          type: "pinch",
          target: tracks[0].target,
          event
        };
      }
    }
    // Only pinch currently.
  };

  // ../../../zrender/src/core/matrix.ts
  var matrix_exports = {};
  __export(matrix_exports, {
    clone: () => clone3,
    copy: () => copy2,
    create: () => create2,
    identity: () => identity,
    invert: () => invert,
    mul: () => mul2,
    rotate: () => rotate,
    scale: () => scale2,
    translate: () => translate
  });
  function create2() {
    return [1, 0, 0, 1, 0, 0];
  }
  function identity(out2) {
    out2[0] = 1;
    out2[1] = 0;
    out2[2] = 0;
    out2[3] = 1;
    out2[4] = 0;
    out2[5] = 0;
    return out2;
  }
  function copy2(out2, m2) {
    out2[0] = m2[0];
    out2[1] = m2[1];
    out2[2] = m2[2];
    out2[3] = m2[3];
    out2[4] = m2[4];
    out2[5] = m2[5];
    return out2;
  }
  function mul2(out2, m1, m2) {
    const out0 = m1[0] * m2[0] + m1[2] * m2[1];
    const out1 = m1[1] * m2[0] + m1[3] * m2[1];
    const out22 = m1[0] * m2[2] + m1[2] * m2[3];
    const out3 = m1[1] * m2[2] + m1[3] * m2[3];
    const out4 = m1[0] * m2[4] + m1[2] * m2[5] + m1[4];
    const out5 = m1[1] * m2[4] + m1[3] * m2[5] + m1[5];
    out2[0] = out0;
    out2[1] = out1;
    out2[2] = out22;
    out2[3] = out3;
    out2[4] = out4;
    out2[5] = out5;
    return out2;
  }
  function translate(out2, a, v) {
    out2[0] = a[0];
    out2[1] = a[1];
    out2[2] = a[2];
    out2[3] = a[3];
    out2[4] = a[4] + v[0];
    out2[5] = a[5] + v[1];
    return out2;
  }
  function rotate(out2, a, rad, pivot = [0, 0]) {
    const aa = a[0];
    const ac = a[2];
    const atx = a[4];
    const ab = a[1];
    const ad = a[3];
    const aty = a[5];
    const st = Math.sin(rad);
    const ct = Math.cos(rad);
    out2[0] = aa * ct + ab * st;
    out2[1] = -aa * st + ab * ct;
    out2[2] = ac * ct + ad * st;
    out2[3] = -ac * st + ct * ad;
    out2[4] = ct * (atx - pivot[0]) + st * (aty - pivot[1]) + pivot[0];
    out2[5] = ct * (aty - pivot[1]) - st * (atx - pivot[0]) + pivot[1];
    return out2;
  }
  function scale2(out2, a, v) {
    const vx = v[0];
    const vy = v[1];
    out2[0] = a[0] * vx;
    out2[1] = a[1] * vy;
    out2[2] = a[2] * vx;
    out2[3] = a[3] * vy;
    out2[4] = a[4] * vx;
    out2[5] = a[5] * vy;
    return out2;
  }
  function invert(out2, a) {
    const aa = a[0];
    const ac = a[2];
    const atx = a[4];
    const ab = a[1];
    const ad = a[3];
    const aty = a[5];
    let det = aa * ad - ab * ac;
    if (!det) {
      return null;
    }
    det = 1 / det;
    out2[0] = ad * det;
    out2[1] = -ab * det;
    out2[2] = -ac * det;
    out2[3] = aa * det;
    out2[4] = (ac * aty - ad * atx) * det;
    out2[5] = (ab * atx - aa * aty) * det;
    return out2;
  }
  function clone3(a) {
    const b = create2();
    copy2(b, a);
    return b;
  }

  // ../../../zrender/src/core/Point.ts
  var Point = class _Point {
    constructor(x, y) {
      this.x = x || 0;
      this.y = y || 0;
    }
    /**
     * Copy from another point
     */
    copy(other) {
      this.x = other.x;
      this.y = other.y;
      return this;
    }
    /**
     * Clone a point
     */
    clone() {
      return new _Point(this.x, this.y);
    }
    /**
     * Set x and y
     */
    set(x, y) {
      this.x = x;
      this.y = y;
      return this;
    }
    /**
     * If equal to another point
     */
    equal(other) {
      return other.x === this.x && other.y === this.y;
    }
    /**
     * Add another point
     */
    add(other) {
      this.x += other.x;
      this.y += other.y;
      return this;
    }
    scale(scalar) {
      this.x *= scalar;
      this.y *= scalar;
    }
    scaleAndAdd(other, scalar) {
      this.x += other.x * scalar;
      this.y += other.y * scalar;
    }
    /**
     * Sub another point
     */
    sub(other) {
      this.x -= other.x;
      this.y -= other.y;
      return this;
    }
    /**
     * Dot product with other point
     */
    dot(other) {
      return this.x * other.x + this.y * other.y;
    }
    /**
     * Get length of point
     */
    len() {
      return Math.sqrt(this.x * this.x + this.y * this.y);
    }
    /**
     * Get squared length
     */
    lenSquare() {
      return this.x * this.x + this.y * this.y;
    }
    /**
     * Normalize
     */
    normalize() {
      const len2 = this.len();
      this.x /= len2;
      this.y /= len2;
      return this;
    }
    /**
     * Distance to another point
     */
    distance(other) {
      const dx = this.x - other.x;
      const dy = this.y - other.y;
      return Math.sqrt(dx * dx + dy * dy);
    }
    /**
     * Square distance to another point
     */
    distanceSquare(other) {
      const dx = this.x - other.x;
      const dy = this.y - other.y;
      return dx * dx + dy * dy;
    }
    /**
     * Negate
     */
    negate() {
      this.x = -this.x;
      this.y = -this.y;
      return this;
    }
    /**
     * Apply a transform matrix array.
     */
    transform(m2) {
      if (!m2) {
        return;
      }
      const x = this.x;
      const y = this.y;
      this.x = m2[0] * x + m2[2] * y + m2[4];
      this.y = m2[1] * x + m2[3] * y + m2[5];
      return this;
    }
    toArray(out2) {
      out2[0] = this.x;
      out2[1] = this.y;
      return out2;
    }
    fromArray(input) {
      this.x = input[0];
      this.y = input[1];
    }
    static set(p, x, y) {
      p.x = x;
      p.y = y;
    }
    static copy(p, p2) {
      p.x = p2.x;
      p.y = p2.y;
    }
    static len(p) {
      return Math.sqrt(p.x * p.x + p.y * p.y);
    }
    static lenSquare(p) {
      return p.x * p.x + p.y * p.y;
    }
    static dot(p0, p1) {
      return p0.x * p1.x + p0.y * p1.y;
    }
    static add(out2, p0, p1) {
      out2.x = p0.x + p1.x;
      out2.y = p0.y + p1.y;
    }
    static sub(out2, p0, p1) {
      out2.x = p0.x - p1.x;
      out2.y = p0.y - p1.y;
    }
    static scale(out2, p0, scalar) {
      out2.x = p0.x * scalar;
      out2.y = p0.y * scalar;
    }
    static scaleAndAdd(out2, p0, p1, scalar) {
      out2.x = p0.x + p1.x * scalar;
      out2.y = p0.y + p1.y * scalar;
    }
    static lerp(out2, p0, p1, t) {
      const onet = 1 - t;
      out2.x = onet * p0.x + t * p1.x;
      out2.y = onet * p0.y + t * p1.y;
    }
  };

  // ../../../zrender/src/core/types.ts
  var INCREMENTAL_ID_FALSE = 0;
  var INCREMENTAL_ID_TRUE_COMPAT = 1;
  var ZLEVEL2_HTML = 3;
  var ZLEVEL2_NORMAL_ABOVE = 2;
  var ZLEVEL2_INCREMENTAL = 1;
  var ZLEVEL2_NORMAL_BELOW = 0;
  var XY = ["x", "y"];
  var WH = ["width", "height"];
  var FILL = "fill";
  var STROKE = "stroke";

  // ../../../zrender/src/core/BoundingRect.ts
  var mathMin = Math.min;
  var mathMax = Math.max;
  var mathAbs = Math.abs;
  var lt = new Point();
  var rb = new Point();
  var lb = new Point();
  var rt = new Point();
  var _intersectCtx = createIntersectContext();
  var _minTv = _intersectCtx.minTv;
  var _maxTv = _intersectCtx.maxTv;
  var _lenMinMax = [0, 0];
  var BoundingRect = class _BoundingRect {
    constructor(x, y, width, height) {
      boundingRectSet(this, x, y, width, height);
    }
    static set(target, x, y, width, height) {
      if (width < 0) {
        x = x + width;
        width = -width;
      }
      if (height < 0) {
        y = y + height;
        height = -height;
      }
      target.x = x;
      target.y = y;
      target.width = width;
      target.height = height;
      return target;
    }
    union(other) {
      const x = mathMin(other.x, this.x);
      const y = mathMin(other.y, this.y);
      if (isFinite(this.x) && isFinite(this.width)) {
        this.width = mathMax(
          other.x + other.width,
          this.x + this.width
        ) - x;
      } else {
        this.width = other.width;
      }
      if (isFinite(this.y) && isFinite(this.height)) {
        this.height = mathMax(
          other.y + other.height,
          this.y + this.height
        ) - y;
      } else {
        this.height = other.height;
      }
      this.x = x;
      this.y = y;
    }
    applyTransform(m2) {
      _BoundingRect.applyTransform(this, this, m2);
    }
    calculateTransform(b) {
      return boundingRectCalculateTransform(create2(), this, b);
    }
    /**
     * @see `static intersect`
     */
    intersect(b, mtv, opt) {
      return _BoundingRect.intersect(this, b, mtv, opt);
    }
    /**
     * [NOTICE]
     *  Touching the edge is considered an intersection.
     *  zero-width/height can still cause intersection if `touchThreshold` is 0.
     *  See more in `BoundingRectIntersectOpt['touchThreshold']`
     *
     * @param mtv
     *  If it's not overlapped. it means needs to move `b` rect with Maximum Translation Vector to be overlapped.
     *  Else it means needs to move `b` rect with Minimum Translation Vector to be not overlapped.
     */
    static intersect(a, b, mtv, opt) {
      if (mtv) {
        Point.set(mtv, 0, 0);
      }
      const outIntersectRect = opt && opt.outIntersectRect || null;
      const clamp = opt && opt.clamp;
      if (outIntersectRect) {
        outIntersectRect.x = outIntersectRect.y = outIntersectRect.width = outIntersectRect.height = NaN;
      }
      if (!a || !b) {
        return false;
      }
      if (!(a instanceof _BoundingRect)) {
        a = boundingRectSet(_tmpIntersectA, a.x, a.y, a.width, a.height);
      }
      if (!(b instanceof _BoundingRect)) {
        b = boundingRectSet(_tmpIntersectB, b.x, b.y, b.width, b.height);
      }
      const useMTV = !!mtv;
      _intersectCtx.reset(opt, useMTV);
      const touchThreshold = _intersectCtx.touchThreshold;
      const ax0 = a.x + touchThreshold;
      const ax1 = a.x + a.width - touchThreshold;
      const ay0 = a.y + touchThreshold;
      const ay1 = a.y + a.height - touchThreshold;
      const bx0 = b.x + touchThreshold;
      const bx1 = b.x + b.width - touchThreshold;
      const by0 = b.y + touchThreshold;
      const by1 = b.y + b.height - touchThreshold;
      if (ax0 > ax1 || ay0 > ay1 || bx0 > bx1 || by0 > by1) {
        return false;
      }
      const overlap = !(ax1 < bx0 || bx1 < ax0 || ay1 < by0 || by1 < ay0);
      if (useMTV || outIntersectRect) {
        _lenMinMax[0] = Infinity;
        _lenMinMax[1] = 0;
        intersectOneDim(ax0, ax1, bx0, bx1, 0, useMTV, outIntersectRect, clamp);
        intersectOneDim(ay0, ay1, by0, by1, 1, useMTV, outIntersectRect, clamp);
        if (useMTV) {
          Point.copy(
            mtv,
            overlap ? _intersectCtx.useDir ? _intersectCtx.dirMinTv : _minTv : _maxTv
          );
        }
      }
      return overlap;
    }
    static contain(rect, x, y) {
      return x >= rect.x && x <= rect.x + rect.width && y >= rect.y && y <= rect.y + rect.height;
    }
    contain(x, y) {
      return _BoundingRect.contain(this, x, y);
    }
    clone() {
      return new _BoundingRect(this.x, this.y, this.width, this.height);
    }
    /**
     * Copy from another rect
     */
    copy(other) {
      boundingRectCopy(this, other);
    }
    plain() {
      return {
        x: this.x,
        y: this.y,
        width: this.width,
        height: this.height
      };
    }
    /**
     * If not having NaN or Infinity with attributes
     */
    isFinite() {
      return isFinite(this.x) && isFinite(this.y) && isFinite(this.width) && isFinite(this.height);
    }
    isZero() {
      return this.width === 0 || this.height === 0;
    }
    static create(rect) {
      return new _BoundingRect(
        rect ? rect.x : 0,
        rect ? rect.y : 0,
        rect ? rect.width : 0,
        rect ? rect.height : 0
      );
    }
    static copy(target, source) {
      target.x = source.x;
      target.y = source.y;
      target.width = source.width;
      target.height = source.height;
      return target;
    }
    static applyTransform(target, source, m2) {
      if (!m2) {
        if (target !== source) {
          boundingRectCopy(target, source);
        }
        return;
      }
      if (m2[1] < 1e-5 && m2[1] > -1e-5 && m2[2] < 1e-5 && m2[2] > -1e-5) {
        const sx = m2[0];
        const sy = m2[3];
        const tx = m2[4];
        const ty = m2[5];
        target.x = source.x * sx + tx;
        target.y = source.y * sy + ty;
        target.width = source.width * sx;
        target.height = source.height * sy;
        if (target.width < 0) {
          target.x += target.width;
          target.width = -target.width;
        }
        if (target.height < 0) {
          target.y += target.height;
          target.height = -target.height;
        }
        return;
      }
      lt.x = lb.x = source.x;
      lt.y = rt.y = source.y;
      rb.x = rt.x = source.x + source.width;
      rb.y = lb.y = source.y + source.height;
      lt.transform(m2);
      rt.transform(m2);
      rb.transform(m2);
      lb.transform(m2);
      target.x = mathMin(lt.x, rb.x, lb.x, rt.x);
      target.y = mathMin(lt.y, rb.y, lb.y, rt.y);
      const maxX = mathMax(lt.x, rb.x, lb.x, rt.x);
      const maxY = mathMax(lt.y, rb.y, lb.y, rt.y);
      target.width = maxX - target.x;
      target.height = maxY - target.y;
    }
    static calculateTransform(out2, a, b) {
      const sx = b.width / a.width;
      const sy = b.height / a.height;
      out2 = identity(out2 || []);
      translate(out2, out2, set(_tmpCalcTrans, -a.x, -a.y));
      scale2(out2, out2, set(_tmpCalcTrans, sx, sy));
      translate(out2, out2, set(_tmpCalcTrans, b.x, b.y));
      return out2;
    }
  };
  var boundingRectCreate = BoundingRect.create;
  var boundingRectSet = BoundingRect.set;
  var boundingRectCopy = BoundingRect.copy;
  var boundingRectCalculateTransform = BoundingRect.calculateTransform;
  var boundingRectApplyTransform = BoundingRect.applyTransform;
  var boundingRectContain = BoundingRect.contain;
  var _tmpIntersectA = new BoundingRect(0, 0, 0, 0);
  var _tmpIntersectB = new BoundingRect(0, 0, 0, 0);
  var _tmpCalcTrans = [];
  function intersectOneDim(a0, a1, b0, b1, updateDimIdx, useMTV, outIntersectRect, clamp) {
    const d0 = mathAbs(a1 - b0);
    const d1 = mathAbs(b1 - a0);
    const d01min = mathMin(d0, d1);
    const updateDim = XY[updateDimIdx];
    const zeroDim = XY[1 - updateDimIdx];
    const wh = WH[updateDimIdx];
    if (a1 < b0 || b1 < a0) {
      if (d0 < d1) {
        if (useMTV) {
          _maxTv[updateDim] = -d0;
        }
        if (clamp) {
          outIntersectRect[updateDim] = a1;
          outIntersectRect[wh] = 0;
        }
      } else {
        if (useMTV) {
          _maxTv[updateDim] = d1;
        }
        if (clamp) {
          outIntersectRect[updateDim] = a0;
          outIntersectRect[wh] = 0;
        }
      }
    } else {
      if (outIntersectRect) {
        outIntersectRect[updateDim] = mathMax(a0, b0);
        outIntersectRect[wh] = mathMin(a1, b1) - outIntersectRect[updateDim];
      }
      if (useMTV) {
        if (d01min < _lenMinMax[0] || _intersectCtx.useDir) {
          _lenMinMax[0] = mathMin(d01min, _lenMinMax[0]);
          if (d0 < d1 || !_intersectCtx.bidirectional) {
            _minTv[updateDim] = d0;
            _minTv[zeroDim] = 0;
            if (_intersectCtx.useDir) {
              _intersectCtx.calcDirMTV();
            }
          }
          if (d0 >= d1 || !_intersectCtx.bidirectional) {
            _minTv[updateDim] = -d1;
            _minTv[zeroDim] = 0;
            if (_intersectCtx.useDir) {
              _intersectCtx.calcDirMTV();
            }
          }
        }
      }
    }
  }
  function createIntersectContext() {
    let _direction = 0;
    const _dirCheckVec = new Point();
    const _dirTmp = new Point();
    const _ctx = {
      minTv: new Point(),
      maxTv: new Point(),
      useDir: false,
      dirMinTv: new Point(),
      touchThreshold: 0,
      bidirectional: true,
      negativeSize: false,
      reset(opt, useMTV) {
        _ctx.touchThreshold = 0;
        if (opt && opt.touchThreshold != null) {
          _ctx.touchThreshold = mathMax(0, opt.touchThreshold);
        }
        _ctx.negativeSize = false;
        if (!useMTV) {
          return;
        }
        _ctx.minTv.set(Infinity, Infinity);
        _ctx.maxTv.set(0, 0);
        _ctx.useDir = false;
        if (opt && opt.direction != null) {
          _ctx.useDir = true;
          _ctx.dirMinTv.copy(_ctx.minTv);
          _dirTmp.copy(_ctx.minTv);
          _direction = opt.direction;
          _ctx.bidirectional = opt.bidirectional == null || !!opt.bidirectional;
          if (!_ctx.bidirectional) {
            _dirCheckVec.set(Math.cos(_direction), Math.sin(_direction));
          }
        }
      },
      calcDirMTV() {
        const minTv = _ctx.minTv;
        const dirMinTv = _ctx.dirMinTv;
        const squareMag = minTv.y * minTv.y + minTv.x * minTv.x;
        const dirSin = Math.sin(_direction);
        const dirCos = Math.cos(_direction);
        const dotProd = dirSin * minTv.y + dirCos * minTv.x;
        if (nearZero(dotProd)) {
          if (nearZero(minTv.x) && nearZero(minTv.y)) {
            dirMinTv.set(0, 0);
          }
          return;
        }
        _dirTmp.x = squareMag * dirCos / dotProd;
        _dirTmp.y = squareMag * dirSin / dotProd;
        if (nearZero(_dirTmp.x) && nearZero(_dirTmp.y)) {
          dirMinTv.set(0, 0);
          return;
        }
        if ((_ctx.bidirectional || _dirCheckVec.dot(_dirTmp) > 0) && _dirTmp.len() < dirMinTv.len()) {
          dirMinTv.copy(_dirTmp);
        }
      }
    };
    function nearZero(val) {
      return mathAbs(val) < 1e-10;
    }
    return _ctx;
  }
  var BoundingRect_default = BoundingRect;

  // ../../../zrender/src/Handler.ts
  var SILENT = "silent";
  function makeEventPacket(eveType, targetInfo, event) {
    return {
      type: eveType,
      event,
      // target can only be an element that is not silent.
      target: targetInfo.target,
      // topTarget can be a silent element.
      topTarget: targetInfo.topTarget,
      cancelBubble: false,
      offsetX: event.zrX,
      offsetY: event.zrY,
      gestureEvent: event.gestureEvent,
      pinchX: event.pinchX,
      pinchY: event.pinchY,
      pinchScale: event.pinchScale,
      wheelDelta: event.zrDelta,
      zrByTouch: event.zrByTouch,
      which: event.which,
      stop: stopEvent
    };
  }
  function stopEvent() {
    stop(this.event);
  }
  var EmptyProxy = class extends Eventful {
    constructor() {
      super(...arguments);
      this.handler = null;
    }
    dispose() {
    }
    setCursor() {
    }
  };
  var HoveredResult = class {
    constructor(x, y) {
      this.x = x;
      this.y = y;
    }
  };
  var handlerNames = [
    "click",
    "dblclick",
    "mousewheel",
    "mouseout",
    "mouseup",
    "mousedown",
    "mousemove",
    "contextmenu"
  ];
  var tmpRect = new BoundingRect_default(0, 0, 0, 0);
  var Handler = class extends Eventful {
    constructor(storage, painter, proxy, painterRoot, pointerSize) {
      super();
      this._hovered = new HoveredResult(0, 0);
      this.storage = storage;
      this.painter = painter;
      this.painterRoot = painterRoot;
      this._pointerSize = pointerSize;
      proxy = proxy || new EmptyProxy();
      this.proxy = null;
      this.setHandlerProxy(proxy);
      this._draggingMgr = new Draggable(this);
    }
    setHandlerProxy(proxy) {
      if (this.proxy) {
        this.proxy.dispose();
      }
      if (proxy) {
        each(handlerNames, function(name) {
          proxy.on && proxy.on(name, this[name], this);
        }, this);
        proxy.handler = this;
      }
      this.proxy = proxy;
    }
    mousemove(event) {
      const x = event.zrX;
      const y = event.zrY;
      const isOutside = isOutsideBoundary(this, x, y);
      let lastHovered = this._hovered;
      let lastHoveredTarget = lastHovered.target;
      if (lastHoveredTarget && !lastHoveredTarget.__zr) {
        lastHovered = this.findHover(lastHovered.x, lastHovered.y);
        lastHoveredTarget = lastHovered.target;
      }
      const hovered = this._hovered = isOutside ? new HoveredResult(x, y) : this.findHover(x, y);
      const hoveredTarget = hovered.target;
      const proxy = this.proxy;
      proxy.setCursor && proxy.setCursor(hoveredTarget ? hoveredTarget.cursor : "default");
      if (lastHoveredTarget && hoveredTarget !== lastHoveredTarget) {
        this.dispatchToElement(lastHovered, "mouseout", event);
      }
      this.dispatchToElement(hovered, "mousemove", event);
      if (hoveredTarget && hoveredTarget !== lastHoveredTarget) {
        this.dispatchToElement(hovered, "mouseover", event);
      }
    }
    mouseout(event) {
      const eventControl = event.zrEventControl;
      if (eventControl !== "only_globalout") {
        this.dispatchToElement(this._hovered, "mouseout", event);
      }
      if (eventControl !== "no_globalout") {
        this.trigger("globalout", { type: "globalout", event });
      }
    }
    /**
     * Resize
     */
    resize() {
      this._hovered = new HoveredResult(0, 0);
    }
    /**
     * Dispatch event
     */
    dispatch(eventName, eventArgs) {
      const handler = this[eventName];
      handler && handler.call(this, eventArgs);
    }
    /**
     * Dispose
     */
    dispose() {
      this.proxy.dispose();
      this.storage = null;
      this.proxy = null;
      this.painter = null;
    }
    /**
     * 设置默认的cursor style
     * @param cursorStyle 例如 crosshair，默认为 'default'
     */
    setCursorStyle(cursorStyle) {
      const proxy = this.proxy;
      proxy.setCursor && proxy.setCursor(cursorStyle);
    }
    /**
     * 事件分发代理
     *
     * @private
     * @param {Object} targetInfo {target, topTarget} 目标图形元素
     * @param {string} eventName 事件名称
     * @param {Object} event 事件对象
     */
    dispatchToElement(targetInfo, eventName, event) {
      targetInfo = targetInfo || {};
      let el = targetInfo.target;
      if (el && el.silent) {
        return;
      }
      const eventKey = "on" + eventName;
      const eventPacket = makeEventPacket(eventName, targetInfo, event);
      while (el) {
        el[eventKey] && (eventPacket.cancelBubble = !!el[eventKey].call(el, eventPacket));
        el.trigger(eventName, eventPacket);
        el = el.__hostTarget ? el.__hostTarget : el.parent;
        if (eventPacket.cancelBubble) {
          break;
        }
      }
      if (!eventPacket.cancelBubble) {
        this.trigger(eventName, eventPacket);
        if (this.painter && this.painter.eachOtherLayer) {
          this.painter.eachOtherLayer(function(layer) {
            if (typeof layer[eventKey] === "function") {
              layer[eventKey].call(layer, eventPacket);
            }
            if (layer.trigger) {
              layer.trigger(eventName, eventPacket);
            }
          });
        }
      }
    }
    findHover(x, y, exclude) {
      const list = this.storage.getDisplayList();
      const out2 = new HoveredResult(x, y);
      setHoverTarget(list, out2, x, y, exclude);
      if (this._pointerSize && !out2.target) {
        const candidates = [];
        const pointerSize = this._pointerSize;
        const targetSizeHalf = pointerSize / 2;
        const pointerRect = new BoundingRect_default(x - targetSizeHalf, y - targetSizeHalf, pointerSize, pointerSize);
        for (let i = list.length - 1; i >= 0; i--) {
          const el = list[i];
          if (el !== exclude && !el.ignore && !el.ignoreCoarsePointer && (!el.parent || !el.parent.ignoreCoarsePointer)) {
            tmpRect.copy(el.getBoundingRect());
            if (el.transform) {
              tmpRect.applyTransform(el.transform);
            }
            if (tmpRect.intersect(pointerRect)) {
              candidates.push(el);
            }
          }
        }
        if (candidates.length) {
          const rStep = 4;
          const thetaStep = Math.PI / 12;
          const PI28 = Math.PI * 2;
          for (let r = 0; r < targetSizeHalf; r += rStep) {
            for (let theta = 0; theta < PI28; theta += thetaStep) {
              const x1 = x + r * Math.cos(theta);
              const y1 = y + r * Math.sin(theta);
              setHoverTarget(candidates, out2, x1, y1, exclude);
              if (out2.target) {
                return out2;
              }
            }
          }
        }
      }
      return out2;
    }
    processGesture(event, stage) {
      if (!this._gestureMgr) {
        this._gestureMgr = new GestureMgr();
      }
      const gestureMgr = this._gestureMgr;
      stage === "start" && gestureMgr.clear();
      const gestureInfo = gestureMgr.recognize(
        event,
        this.findHover(event.zrX, event.zrY, null).target,
        this.proxy.dom
      );
      stage === "end" && gestureMgr.clear();
      if (gestureInfo) {
        const type = gestureInfo.type;
        event.gestureEvent = type;
        let res = new HoveredResult();
        res.target = gestureInfo.target;
        this.dispatchToElement(res, type, gestureInfo.event);
      }
    }
  };
  each(["click", "mousedown", "mouseup", "mousewheel", "dblclick", "contextmenu"], function(name) {
    Handler.prototype[name] = function(event) {
      const x = event.zrX;
      const y = event.zrY;
      const isOutside = isOutsideBoundary(this, x, y);
      let hovered;
      let hoveredTarget;
      if (name !== "mouseup" || !isOutside) {
        hovered = this.findHover(x, y);
        hoveredTarget = hovered.target;
      }
      if (name === "mousedown") {
        this._downEl = hoveredTarget;
        this._downPoint = [event.zrX, event.zrY];
        this._upEl = hoveredTarget;
      } else if (name === "mouseup") {
        this._upEl = hoveredTarget;
      } else if (name === "click") {
        if (this._downEl !== this._upEl || !this._downPoint || dist(this._downPoint, [event.zrX, event.zrY]) > 4) {
          return;
        }
        this._downPoint = null;
      }
      this.dispatchToElement(hovered, name, event);
    };
  });
  function isHover(displayable, x, y) {
    if (displayable[displayable.rectHover ? "rectContain" : "contain"](x, y)) {
      let el = displayable;
      let isSilent;
      let ignoreClip = false;
      while (el) {
        if (el.ignoreClip) {
          ignoreClip = true;
        }
        if (!ignoreClip) {
          let clipPath = el.getClipPath();
          if (clipPath && !clipPath.contain(x, y)) {
            return false;
          }
        }
        if (el.silent) {
          isSilent = true;
        }
        const hostEl = el.__hostTarget;
        el = hostEl ? el.ignoreHostSilent ? null : hostEl : el.parent;
      }
      return isSilent ? SILENT : true;
    }
    return false;
  }
  function setHoverTarget(list, out2, x, y, exclude) {
    for (let i = list.length - 1; i >= 0; i--) {
      const el = list[i];
      let hoverCheckResult;
      if (el !== exclude && !el.ignore && (hoverCheckResult = isHover(el, x, y))) {
        !out2.topTarget && (out2.topTarget = el);
        if (hoverCheckResult !== SILENT) {
          out2.target = el;
          break;
        }
      }
    }
  }
  function isOutsideBoundary(handlerInstance, x, y) {
    const painter = handlerInstance.painter;
    return x < 0 || x > painter.getWidth() || y < 0 || y > painter.getHeight();
  }
  var Handler_default = Handler;

  // ../../../zrender/src/core/timsort.ts
  var DEFAULT_MIN_MERGE = 32;
  var DEFAULT_MIN_GALLOPING = 7;
  function minRunLength(n) {
    var r = 0;
    while (n >= DEFAULT_MIN_MERGE) {
      r |= n & 1;
      n >>= 1;
    }
    return n + r;
  }
  function makeAscendingRun(array, lo, hi, compare) {
    var runHi = lo + 1;
    if (runHi === hi) {
      return 1;
    }
    if (compare(array[runHi++], array[lo]) < 0) {
      while (runHi < hi && compare(array[runHi], array[runHi - 1]) < 0) {
        runHi++;
      }
      reverseRun(array, lo, runHi);
    } else {
      while (runHi < hi && compare(array[runHi], array[runHi - 1]) >= 0) {
        runHi++;
      }
    }
    return runHi - lo;
  }
  function reverseRun(array, lo, hi) {
    hi--;
    while (lo < hi) {
      var t = array[lo];
      array[lo++] = array[hi];
      array[hi--] = t;
    }
  }
  function binaryInsertionSort(array, lo, hi, start2, compare) {
    if (start2 === lo) {
      start2++;
    }
    for (; start2 < hi; start2++) {
      var pivot = array[start2];
      var left = lo;
      var right = start2;
      var mid;
      while (left < right) {
        mid = left + right >>> 1;
        if (compare(pivot, array[mid]) < 0) {
          right = mid;
        } else {
          left = mid + 1;
        }
      }
      var n = start2 - left;
      switch (n) {
        case 3:
          array[left + 3] = array[left + 2];
        case 2:
          array[left + 2] = array[left + 1];
        case 1:
          array[left + 1] = array[left];
          break;
        default:
          while (n > 0) {
            array[left + n] = array[left + n - 1];
            n--;
          }
      }
      array[left] = pivot;
    }
  }
  function gallopLeft(value, array, start2, length2, hint, compare) {
    var lastOffset = 0;
    var maxOffset = 0;
    var offset = 1;
    if (compare(value, array[start2 + hint]) > 0) {
      maxOffset = length2 - hint;
      while (offset < maxOffset && compare(value, array[start2 + hint + offset]) > 0) {
        lastOffset = offset;
        offset = (offset << 1) + 1;
        if (offset <= 0) {
          offset = maxOffset;
        }
      }
      if (offset > maxOffset) {
        offset = maxOffset;
      }
      lastOffset += hint;
      offset += hint;
    } else {
      maxOffset = hint + 1;
      while (offset < maxOffset && compare(value, array[start2 + hint - offset]) <= 0) {
        lastOffset = offset;
        offset = (offset << 1) + 1;
        if (offset <= 0) {
          offset = maxOffset;
        }
      }
      if (offset > maxOffset) {
        offset = maxOffset;
      }
      var tmp = lastOffset;
      lastOffset = hint - offset;
      offset = hint - tmp;
    }
    lastOffset++;
    while (lastOffset < offset) {
      var m2 = lastOffset + (offset - lastOffset >>> 1);
      if (compare(value, array[start2 + m2]) > 0) {
        lastOffset = m2 + 1;
      } else {
        offset = m2;
      }
    }
    return offset;
  }
  function gallopRight(value, array, start2, length2, hint, compare) {
    var lastOffset = 0;
    var maxOffset = 0;
    var offset = 1;
    if (compare(value, array[start2 + hint]) < 0) {
      maxOffset = hint + 1;
      while (offset < maxOffset && compare(value, array[start2 + hint - offset]) < 0) {
        lastOffset = offset;
        offset = (offset << 1) + 1;
        if (offset <= 0) {
          offset = maxOffset;
        }
      }
      if (offset > maxOffset) {
        offset = maxOffset;
      }
      var tmp = lastOffset;
      lastOffset = hint - offset;
      offset = hint - tmp;
    } else {
      maxOffset = length2 - hint;
      while (offset < maxOffset && compare(value, array[start2 + hint + offset]) >= 0) {
        lastOffset = offset;
        offset = (offset << 1) + 1;
        if (offset <= 0) {
          offset = maxOffset;
        }
      }
      if (offset > maxOffset) {
        offset = maxOffset;
      }
      lastOffset += hint;
      offset += hint;
    }
    lastOffset++;
    while (lastOffset < offset) {
      var m2 = lastOffset + (offset - lastOffset >>> 1);
      if (compare(value, array[start2 + m2]) < 0) {
        offset = m2;
      } else {
        lastOffset = m2 + 1;
      }
    }
    return offset;
  }
  function TimSort(array, compare) {
    let minGallop = DEFAULT_MIN_GALLOPING;
    let runStart;
    let runLength;
    let stackSize = 0;
    var tmp = [];
    runStart = [];
    runLength = [];
    function pushRun(_runStart, _runLength) {
      runStart[stackSize] = _runStart;
      runLength[stackSize] = _runLength;
      stackSize += 1;
    }
    function mergeRuns() {
      while (stackSize > 1) {
        var n = stackSize - 2;
        if (n >= 1 && runLength[n - 1] <= runLength[n] + runLength[n + 1] || n >= 2 && runLength[n - 2] <= runLength[n] + runLength[n - 1]) {
          if (runLength[n - 1] < runLength[n + 1]) {
            n--;
          }
        } else if (runLength[n] > runLength[n + 1]) {
          break;
        }
        mergeAt(n);
      }
    }
    function forceMergeRuns() {
      while (stackSize > 1) {
        var n = stackSize - 2;
        if (n > 0 && runLength[n - 1] < runLength[n + 1]) {
          n--;
        }
        mergeAt(n);
      }
    }
    function mergeAt(i) {
      var start1 = runStart[i];
      var length1 = runLength[i];
      var start2 = runStart[i + 1];
      var length2 = runLength[i + 1];
      runLength[i] = length1 + length2;
      if (i === stackSize - 3) {
        runStart[i + 1] = runStart[i + 2];
        runLength[i + 1] = runLength[i + 2];
      }
      stackSize--;
      var k = gallopRight(array[start2], array, start1, length1, 0, compare);
      start1 += k;
      length1 -= k;
      if (length1 === 0) {
        return;
      }
      length2 = gallopLeft(array[start1 + length1 - 1], array, start2, length2, length2 - 1, compare);
      if (length2 === 0) {
        return;
      }
      if (length1 <= length2) {
        mergeLow(start1, length1, start2, length2);
      } else {
        mergeHigh(start1, length1, start2, length2);
      }
    }
    function mergeLow(start1, length1, start2, length2) {
      var i = 0;
      for (i = 0; i < length1; i++) {
        tmp[i] = array[start1 + i];
      }
      var cursor1 = 0;
      var cursor2 = start2;
      var dest = start1;
      array[dest++] = array[cursor2++];
      if (--length2 === 0) {
        for (i = 0; i < length1; i++) {
          array[dest + i] = tmp[cursor1 + i];
        }
        return;
      }
      if (length1 === 1) {
        for (i = 0; i < length2; i++) {
          array[dest + i] = array[cursor2 + i];
        }
        array[dest + length2] = tmp[cursor1];
        return;
      }
      var _minGallop = minGallop;
      var count1;
      var count2;
      var exit;
      while (1) {
        count1 = 0;
        count2 = 0;
        exit = false;
        do {
          if (compare(array[cursor2], tmp[cursor1]) < 0) {
            array[dest++] = array[cursor2++];
            count2++;
            count1 = 0;
            if (--length2 === 0) {
              exit = true;
              break;
            }
          } else {
            array[dest++] = tmp[cursor1++];
            count1++;
            count2 = 0;
            if (--length1 === 1) {
              exit = true;
              break;
            }
          }
        } while ((count1 | count2) < _minGallop);
        if (exit) {
          break;
        }
        do {
          count1 = gallopRight(array[cursor2], tmp, cursor1, length1, 0, compare);
          if (count1 !== 0) {
            for (i = 0; i < count1; i++) {
              array[dest + i] = tmp[cursor1 + i];
            }
            dest += count1;
            cursor1 += count1;
            length1 -= count1;
            if (length1 <= 1) {
              exit = true;
              break;
            }
          }
          array[dest++] = array[cursor2++];
          if (--length2 === 0) {
            exit = true;
            break;
          }
          count2 = gallopLeft(tmp[cursor1], array, cursor2, length2, 0, compare);
          if (count2 !== 0) {
            for (i = 0; i < count2; i++) {
              array[dest + i] = array[cursor2 + i];
            }
            dest += count2;
            cursor2 += count2;
            length2 -= count2;
            if (length2 === 0) {
              exit = true;
              break;
            }
          }
          array[dest++] = tmp[cursor1++];
          if (--length1 === 1) {
            exit = true;
            break;
          }
          _minGallop--;
        } while (count1 >= DEFAULT_MIN_GALLOPING || count2 >= DEFAULT_MIN_GALLOPING);
        if (exit) {
          break;
        }
        if (_minGallop < 0) {
          _minGallop = 0;
        }
        _minGallop += 2;
      }
      minGallop = _minGallop;
      minGallop < 1 && (minGallop = 1);
      if (length1 === 1) {
        for (i = 0; i < length2; i++) {
          array[dest + i] = array[cursor2 + i];
        }
        array[dest + length2] = tmp[cursor1];
      } else if (length1 === 0) {
        throw new Error();
      } else {
        for (i = 0; i < length1; i++) {
          array[dest + i] = tmp[cursor1 + i];
        }
      }
    }
    function mergeHigh(start1, length1, start2, length2) {
      var i = 0;
      for (i = 0; i < length2; i++) {
        tmp[i] = array[start2 + i];
      }
      var cursor1 = start1 + length1 - 1;
      var cursor2 = length2 - 1;
      var dest = start2 + length2 - 1;
      var customCursor = 0;
      var customDest = 0;
      array[dest--] = array[cursor1--];
      if (--length1 === 0) {
        customCursor = dest - (length2 - 1);
        for (i = 0; i < length2; i++) {
          array[customCursor + i] = tmp[i];
        }
        return;
      }
      if (length2 === 1) {
        dest -= length1;
        cursor1 -= length1;
        customDest = dest + 1;
        customCursor = cursor1 + 1;
        for (i = length1 - 1; i >= 0; i--) {
          array[customDest + i] = array[customCursor + i];
        }
        array[dest] = tmp[cursor2];
        return;
      }
      var _minGallop = minGallop;
      while (true) {
        var count1 = 0;
        var count2 = 0;
        var exit = false;
        do {
          if (compare(tmp[cursor2], array[cursor1]) < 0) {
            array[dest--] = array[cursor1--];
            count1++;
            count2 = 0;
            if (--length1 === 0) {
              exit = true;
              break;
            }
          } else {
            array[dest--] = tmp[cursor2--];
            count2++;
            count1 = 0;
            if (--length2 === 1) {
              exit = true;
              break;
            }
          }
        } while ((count1 | count2) < _minGallop);
        if (exit) {
          break;
        }
        do {
          count1 = length1 - gallopRight(tmp[cursor2], array, start1, length1, length1 - 1, compare);
          if (count1 !== 0) {
            dest -= count1;
            cursor1 -= count1;
            length1 -= count1;
            customDest = dest + 1;
            customCursor = cursor1 + 1;
            for (i = count1 - 1; i >= 0; i--) {
              array[customDest + i] = array[customCursor + i];
            }
            if (length1 === 0) {
              exit = true;
              break;
            }
          }
          array[dest--] = tmp[cursor2--];
          if (--length2 === 1) {
            exit = true;
            break;
          }
          count2 = length2 - gallopLeft(array[cursor1], tmp, 0, length2, length2 - 1, compare);
          if (count2 !== 0) {
            dest -= count2;
            cursor2 -= count2;
            length2 -= count2;
            customDest = dest + 1;
            customCursor = cursor2 + 1;
            for (i = 0; i < count2; i++) {
              array[customDest + i] = tmp[customCursor + i];
            }
            if (length2 <= 1) {
              exit = true;
              break;
            }
          }
          array[dest--] = array[cursor1--];
          if (--length1 === 0) {
            exit = true;
            break;
          }
          _minGallop--;
        } while (count1 >= DEFAULT_MIN_GALLOPING || count2 >= DEFAULT_MIN_GALLOPING);
        if (exit) {
          break;
        }
        if (_minGallop < 0) {
          _minGallop = 0;
        }
        _minGallop += 2;
      }
      minGallop = _minGallop;
      if (minGallop < 1) {
        minGallop = 1;
      }
      if (length2 === 1) {
        dest -= length1;
        cursor1 -= length1;
        customDest = dest + 1;
        customCursor = cursor1 + 1;
        for (i = length1 - 1; i >= 0; i--) {
          array[customDest + i] = array[customCursor + i];
        }
        array[dest] = tmp[cursor2];
      } else if (length2 === 0) {
        throw new Error();
      } else {
        customCursor = dest - (length2 - 1);
        for (i = 0; i < length2; i++) {
          array[customCursor + i] = tmp[i];
        }
      }
    }
    return {
      mergeRuns,
      forceMergeRuns,
      pushRun
    };
  }
  function sort(array, compare, lo, hi) {
    if (!lo) {
      lo = 0;
    }
    if (!hi) {
      hi = array.length;
    }
    var remaining = hi - lo;
    if (remaining < 2) {
      return;
    }
    var runLength = 0;
    if (remaining < DEFAULT_MIN_MERGE) {
      runLength = makeAscendingRun(array, lo, hi, compare);
      binaryInsertionSort(array, lo, hi, lo + runLength, compare);
      return;
    }
    var ts = TimSort(array, compare);
    var minRun = minRunLength(remaining);
    do {
      runLength = makeAscendingRun(array, lo, hi, compare);
      if (runLength < minRun) {
        var force = remaining;
        if (force > minRun) {
          force = minRun;
        }
        binaryInsertionSort(array, lo, lo + force, lo + runLength, compare);
        runLength = force;
      }
      ts.pushRun(lo, runLength);
      ts.mergeRuns();
      remaining -= runLength;
      lo += runLength;
    } while (remaining !== 0);
    ts.forceMergeRuns();
  }

  // ../../../zrender/src/graphic/constants.ts
  var REDRAW_BIT = 1;
  var STYLE_CHANGED_BIT = 2;
  var SHAPE_CHANGED_BIT = 4;

  // ../../../zrender/src/Storage.ts
  var invalidZErrorLogged = false;
  function logInvalidZError() {
    if (invalidZErrorLogged) {
      return;
    }
    invalidZErrorLogged = true;
    console.warn("z / z2 / zlevel of displayable is invalid, which may cause unexpected errors");
  }
  function shapeCompareFunc(a, b) {
    if (a.zlevel === b.zlevel) {
      if (a.z === b.z) {
        return a.z2 - b.z2;
      }
      return a.z - b.z;
    }
    return a.zlevel - b.zlevel;
  }
  var Storage = class {
    constructor() {
      this._roots = [];
      this._displayList = [];
      this._displayListLen = 0;
      this.displayableSortFunc = shapeCompareFunc;
    }
    traverse(cb, context) {
      for (let i = 0; i < this._roots.length; i++) {
        this._roots[i].traverse(cb, context);
      }
    }
    /**
     * get a list of elements to be rendered
     *
     * @param {boolean} update whether to update elements before return
     * @param {DisplayParams} params options
     * @return {Displayable[]} a list of elements
     */
    getDisplayList(update, includeIgnore) {
      includeIgnore = includeIgnore || false;
      const displayList = this._displayList;
      if (update || !displayList.length) {
        this.updateDisplayList(includeIgnore);
      }
      return displayList;
    }
    /**
     * 更新图形的绘制队列。
     * 每次绘制前都会调用，该方法会先深度优先遍历整个树，更新所有Group和Shape的变换并且把所有可见的Shape保存到数组中，
     * 最后根据绘制的优先级（zlevel > z > 插入顺序）排序得到绘制队列
     */
    updateDisplayList(includeIgnore) {
      this._displayListLen = 0;
      const roots2 = this._roots;
      const displayList = this._displayList;
      for (let i = 0, len2 = roots2.length; i < len2; i++) {
        this._updateAndAddDisplayable(roots2[i], null, includeIgnore);
      }
      displayList.length = this._displayListLen;
      sort(displayList, shapeCompareFunc);
    }
    _updateAndAddDisplayable(el, parentClipPaths, includeIgnore) {
      if (el.ignore && !includeIgnore) {
        return;
      }
      el.beforeUpdate();
      el.update();
      el.afterUpdate();
      const userSetClipPath = el.getClipPath();
      const parentHasClipPaths = parentClipPaths && parentClipPaths.length;
      let clipPathIdx = 0;
      let thisClipPaths = el.__clipPaths;
      if (!el.ignoreClip && (parentHasClipPaths || userSetClipPath)) {
        if (!thisClipPaths) {
          thisClipPaths = el.__clipPaths = [];
        }
        if (parentHasClipPaths) {
          for (let idx = 0; idx < parentClipPaths.length; idx++) {
            thisClipPaths[clipPathIdx++] = parentClipPaths[idx];
          }
        }
        let currentClipPath = userSetClipPath;
        let parentClipPath = el;
        while (currentClipPath) {
          currentClipPath.parent = parentClipPath;
          currentClipPath.updateTransform();
          thisClipPaths[clipPathIdx++] = currentClipPath;
          parentClipPath = currentClipPath;
          currentClipPath = currentClipPath.getClipPath();
        }
      }
      if (thisClipPaths) {
        thisClipPaths.length = clipPathIdx;
      }
      if (el.childrenRef) {
        const children = el.childrenRef();
        for (let i = 0; i < children.length; i++) {
          const child = children[i];
          if (el.__dirty) {
            child.__dirty |= REDRAW_BIT;
          }
          this._updateAndAddDisplayable(child, thisClipPaths, includeIgnore);
        }
        el.__dirty = 0;
      } else {
        const disp = el;
        if (isNaN(disp.z)) {
          logInvalidZError();
          disp.z = 0;
        }
        if (isNaN(disp.z2)) {
          logInvalidZError();
          disp.z2 = 0;
        }
        if (isNaN(disp.zlevel)) {
          logInvalidZError();
          disp.zlevel = 0;
        }
        this._displayList[this._displayListLen++] = disp;
      }
      const decalEl = el.getDecalElement && el.getDecalElement();
      if (decalEl) {
        this._updateAndAddDisplayable(decalEl, thisClipPaths, includeIgnore);
      }
      const textGuide = el.getTextGuideLine();
      if (textGuide) {
        this._updateAndAddDisplayable(textGuide, thisClipPaths, includeIgnore);
      }
      const textEl = el.getTextContent();
      if (textEl) {
        this._updateAndAddDisplayable(textEl, thisClipPaths, includeIgnore);
      }
    }
    /**
     * 添加图形(Displayable)或者组(Group)到根节点
     */
    addRoot(el) {
      if (el.__zr && el.__zr.storage === this) {
        return;
      }
      this._roots.push(el);
    }
    /**
     * 删除指定的图形(Displayable)或者组(Group)
     * @param el
     */
    delRoot(el) {
      if (el instanceof Array) {
        for (let i = 0, l = el.length; i < l; i++) {
          this.delRoot(el[i]);
        }
        return;
      }
      const idx = indexOf(this._roots, el);
      if (idx >= 0) {
        this._roots.splice(idx, 1);
      }
    }
    delAllRoots() {
      this._roots = [];
      this._displayList = [];
      this._displayListLen = 0;
      return;
    }
    getRoots() {
      return this._roots;
    }
    /**
     * 清空并且释放Storage
     */
    dispose() {
      this._displayList = null;
      this._roots = null;
    }
  };

  // ../../../zrender/src/animation/requestAnimationFrame.ts
  var requestAnimationFrame;
  requestAnimationFrame = env_default.hasGlobalWindow && (window.requestAnimationFrame && window.requestAnimationFrame.bind(window) || window.msRequestAnimationFrame && window.msRequestAnimationFrame.bind(window) || window.mozRequestAnimationFrame || window.webkitRequestAnimationFrame) || function(func) {
    return setTimeout(func, 16);
  };
  var requestAnimationFrame_default = requestAnimationFrame;

  // ../../../zrender/src/animation/easing.ts
  var easingFuncs = {
    /**
    * @param {number} k
    * @return {number}
    */
    linear(k) {
      return k;
    },
    /**
    * @param {number} k
    * @return {number}
    */
    quadraticIn(k) {
      return k * k;
    },
    /**
    * @param {number} k
    * @return {number}
    */
    quadraticOut(k) {
      return k * (2 - k);
    },
    /**
    * @param {number} k
    * @return {number}
    */
    quadraticInOut(k) {
      if ((k *= 2) < 1) {
        return 0.5 * k * k;
      }
      return -0.5 * (--k * (k - 2) - 1);
    },
    // 三次方的缓动（t^3）
    /**
    * @param {number} k
    * @return {number}
    */
    cubicIn(k) {
      return k * k * k;
    },
    /**
    * @param {number} k
    * @return {number}
    */
    cubicOut(k) {
      return --k * k * k + 1;
    },
    /**
    * @param {number} k
    * @return {number}
    */
    cubicInOut(k) {
      if ((k *= 2) < 1) {
        return 0.5 * k * k * k;
      }
      return 0.5 * ((k -= 2) * k * k + 2);
    },
    // 四次方的缓动（t^4）
    /**
    * @param {number} k
    * @return {number}
    */
    quarticIn(k) {
      return k * k * k * k;
    },
    /**
    * @param {number} k
    * @return {number}
    */
    quarticOut(k) {
      return 1 - --k * k * k * k;
    },
    /**
    * @param {number} k
    * @return {number}
    */
    quarticInOut(k) {
      if ((k *= 2) < 1) {
        return 0.5 * k * k * k * k;
      }
      return -0.5 * ((k -= 2) * k * k * k - 2);
    },
    // 五次方的缓动（t^5）
    /**
    * @param {number} k
    * @return {number}
    */
    quinticIn(k) {
      return k * k * k * k * k;
    },
    /**
    * @param {number} k
    * @return {number}
    */
    quinticOut(k) {
      return --k * k * k * k * k + 1;
    },
    /**
    * @param {number} k
    * @return {number}
    */
    quinticInOut(k) {
      if ((k *= 2) < 1) {
        return 0.5 * k * k * k * k * k;
      }
      return 0.5 * ((k -= 2) * k * k * k * k + 2);
    },
    // 正弦曲线的缓动（sin(t)）
    /**
    * @param {number} k
    * @return {number}
    */
    sinusoidalIn(k) {
      return 1 - Math.cos(k * Math.PI / 2);
    },
    /**
    * @param {number} k
    * @return {number}
    */
    sinusoidalOut(k) {
      return Math.sin(k * Math.PI / 2);
    },
    /**
    * @param {number} k
    * @return {number}
    */
    sinusoidalInOut(k) {
      return 0.5 * (1 - Math.cos(Math.PI * k));
    },
    // 指数曲线的缓动（2^t）
    /**
    * @param {number} k
    * @return {number}
    */
    exponentialIn(k) {
      return k === 0 ? 0 : Math.pow(1024, k - 1);
    },
    /**
    * @param {number} k
    * @return {number}
    */
    exponentialOut(k) {
      return k === 1 ? 1 : 1 - Math.pow(2, -10 * k);
    },
    /**
    * @param {number} k
    * @return {number}
    */
    exponentialInOut(k) {
      if (k === 0) {
        return 0;
      }
      if (k === 1) {
        return 1;
      }
      if ((k *= 2) < 1) {
        return 0.5 * Math.pow(1024, k - 1);
      }
      return 0.5 * (-Math.pow(2, -10 * (k - 1)) + 2);
    },
    // 圆形曲线的缓动（sqrt(1-t^2)）
    /**
    * @param {number} k
    * @return {number}
    */
    circularIn(k) {
      return 1 - Math.sqrt(1 - k * k);
    },
    /**
    * @param {number} k
    * @return {number}
    */
    circularOut(k) {
      return Math.sqrt(1 - --k * k);
    },
    /**
    * @param {number} k
    * @return {number}
    */
    circularInOut(k) {
      if ((k *= 2) < 1) {
        return -0.5 * (Math.sqrt(1 - k * k) - 1);
      }
      return 0.5 * (Math.sqrt(1 - (k -= 2) * k) + 1);
    },
    // 创建类似于弹簧在停止前来回振荡的动画
    /**
    * @param {number} k
    * @return {number}
    */
    elasticIn(k) {
      let s;
      let a = 0.1;
      let p = 0.4;
      if (k === 0) {
        return 0;
      }
      if (k === 1) {
        return 1;
      }
      if (!a || a < 1) {
        a = 1;
        s = p / 4;
      } else {
        s = p * Math.asin(1 / a) / (2 * Math.PI);
      }
      return -(a * Math.pow(2, 10 * (k -= 1)) * Math.sin((k - s) * (2 * Math.PI) / p));
    },
    /**
    * @param {number} k
    * @return {number}
    */
    elasticOut(k) {
      let s;
      let a = 0.1;
      let p = 0.4;
      if (k === 0) {
        return 0;
      }
      if (k === 1) {
        return 1;
      }
      if (!a || a < 1) {
        a = 1;
        s = p / 4;
      } else {
        s = p * Math.asin(1 / a) / (2 * Math.PI);
      }
      return a * Math.pow(2, -10 * k) * Math.sin((k - s) * (2 * Math.PI) / p) + 1;
    },
    /**
    * @param {number} k
    * @return {number}
    */
    elasticInOut(k) {
      let s;
      let a = 0.1;
      let p = 0.4;
      if (k === 0) {
        return 0;
      }
      if (k === 1) {
        return 1;
      }
      if (!a || a < 1) {
        a = 1;
        s = p / 4;
      } else {
        s = p * Math.asin(1 / a) / (2 * Math.PI);
      }
      if ((k *= 2) < 1) {
        return -0.5 * (a * Math.pow(2, 10 * (k -= 1)) * Math.sin((k - s) * (2 * Math.PI) / p));
      }
      return a * Math.pow(2, -10 * (k -= 1)) * Math.sin((k - s) * (2 * Math.PI) / p) * 0.5 + 1;
    },
    // 在某一动画开始沿指示的路径进行动画处理前稍稍收回该动画的移动
    /**
    * @param {number} k
    * @return {number}
    */
    backIn(k) {
      let s = 1.70158;
      return k * k * ((s + 1) * k - s);
    },
    /**
    * @param {number} k
    * @return {number}
    */
    backOut(k) {
      let s = 1.70158;
      return --k * k * ((s + 1) * k + s) + 1;
    },
    /**
    * @param {number} k
    * @return {number}
    */
    backInOut(k) {
      let s = 1.70158 * 1.525;
      if ((k *= 2) < 1) {
        return 0.5 * (k * k * ((s + 1) * k - s));
      }
      return 0.5 * ((k -= 2) * k * ((s + 1) * k + s) + 2);
    },
    // 创建弹跳效果
    /**
    * @param {number} k
    * @return {number}
    */
    bounceIn(k) {
      return 1 - easingFuncs.bounceOut(1 - k);
    },
    /**
    * @param {number} k
    * @return {number}
    */
    bounceOut(k) {
      if (k < 1 / 2.75) {
        return 7.5625 * k * k;
      } else if (k < 2 / 2.75) {
        return 7.5625 * (k -= 1.5 / 2.75) * k + 0.75;
      } else if (k < 2.5 / 2.75) {
        return 7.5625 * (k -= 2.25 / 2.75) * k + 0.9375;
      } else {
        return 7.5625 * (k -= 2.625 / 2.75) * k + 0.984375;
      }
    },
    /**
    * @param {number} k
    * @return {number}
    */
    bounceInOut(k) {
      if (k < 0.5) {
        return easingFuncs.bounceIn(k * 2) * 0.5;
      }
      return easingFuncs.bounceOut(k * 2 - 1) * 0.5 + 0.5;
    }
  };
  var easing_default = easingFuncs;

  // ../../../zrender/src/core/curve.ts
  var mathPow = Math.pow;
  var mathSqrt = Math.sqrt;
  var EPSILON2 = 1e-8;
  var EPSILON_NUMERIC = 1e-4;
  var THREE_SQRT = mathSqrt(3);
  var ONE_THIRD = 1 / 3;
  var _v0 = create();
  var _v1 = create();
  var _v2 = create();
  function isAroundZero(val) {
    return val > -EPSILON2 && val < EPSILON2;
  }
  function isNotAroundZero(val) {
    return val > EPSILON2 || val < -EPSILON2;
  }
  function cubicAt(p0, p1, p2, p3, t) {
    const onet = 1 - t;
    return onet * onet * (onet * p0 + 3 * t * p1) + t * t * (t * p3 + 3 * onet * p2);
  }
  function cubicDerivativeAt(p0, p1, p2, p3, t) {
    const onet = 1 - t;
    return 3 * (((p1 - p0) * onet + 2 * (p2 - p1) * t) * onet + (p3 - p2) * t * t);
  }
  function cubicRootAt(p0, p1, p2, p3, val, roots2) {
    const a = p3 + 3 * (p1 - p2) - p0;
    const b = 3 * (p2 - p1 * 2 + p0);
    const c = 3 * (p1 - p0);
    const d = p0 - val;
    const A = b * b - 3 * a * c;
    const B = b * c - 9 * a * d;
    const C = c * c - 3 * b * d;
    let n = 0;
    if (isAroundZero(A) && isAroundZero(B)) {
      if (isAroundZero(b)) {
        roots2[0] = 0;
      } else {
        const t1 = -c / b;
        if (t1 >= 0 && t1 <= 1) {
          roots2[n++] = t1;
        }
      }
    } else {
      const disc = B * B - 4 * A * C;
      if (isAroundZero(disc)) {
        const K = B / A;
        const t1 = -b / a + K;
        const t2 = -K / 2;
        if (t1 >= 0 && t1 <= 1) {
          roots2[n++] = t1;
        }
        if (t2 >= 0 && t2 <= 1) {
          roots2[n++] = t2;
        }
      } else if (disc > 0) {
        const discSqrt = mathSqrt(disc);
        let Y1 = A * b + 1.5 * a * (-B + discSqrt);
        let Y2 = A * b + 1.5 * a * (-B - discSqrt);
        if (Y1 < 0) {
          Y1 = -mathPow(-Y1, ONE_THIRD);
        } else {
          Y1 = mathPow(Y1, ONE_THIRD);
        }
        if (Y2 < 0) {
          Y2 = -mathPow(-Y2, ONE_THIRD);
        } else {
          Y2 = mathPow(Y2, ONE_THIRD);
        }
        const t1 = (-b - (Y1 + Y2)) / (3 * a);
        if (t1 >= 0 && t1 <= 1) {
          roots2[n++] = t1;
        }
      } else {
        const T = (2 * A * b - 3 * a * B) / (2 * mathSqrt(A * A * A));
        const theta = Math.acos(T) / 3;
        const ASqrt = mathSqrt(A);
        const tmp = Math.cos(theta);
        const t1 = (-b - 2 * ASqrt * tmp) / (3 * a);
        const t2 = (-b + ASqrt * (tmp + THREE_SQRT * Math.sin(theta))) / (3 * a);
        const t3 = (-b + ASqrt * (tmp - THREE_SQRT * Math.sin(theta))) / (3 * a);
        if (t1 >= 0 && t1 <= 1) {
          roots2[n++] = t1;
        }
        if (t2 >= 0 && t2 <= 1) {
          roots2[n++] = t2;
        }
        if (t3 >= 0 && t3 <= 1) {
          roots2[n++] = t3;
        }
      }
    }
    return n;
  }
  function cubicExtrema(p0, p1, p2, p3, extrema2) {
    const b = 6 * p2 - 12 * p1 + 6 * p0;
    const a = 9 * p1 + 3 * p3 - 3 * p0 - 9 * p2;
    const c = 3 * p1 - 3 * p0;
    let n = 0;
    if (isAroundZero(a)) {
      if (isNotAroundZero(b)) {
        const t1 = -c / b;
        if (t1 >= 0 && t1 <= 1) {
          extrema2[n++] = t1;
        }
      }
    } else {
      const disc = b * b - 4 * a * c;
      if (isAroundZero(disc)) {
        extrema2[0] = -b / (2 * a);
      } else if (disc > 0) {
        const discSqrt = mathSqrt(disc);
        const t1 = (-b + discSqrt) / (2 * a);
        const t2 = (-b - discSqrt) / (2 * a);
        if (t1 >= 0 && t1 <= 1) {
          extrema2[n++] = t1;
        }
        if (t2 >= 0 && t2 <= 1) {
          extrema2[n++] = t2;
        }
      }
    }
    return n;
  }
  function cubicSubdivide(p0, p1, p2, p3, t, out2) {
    const p01 = (p1 - p0) * t + p0;
    const p12 = (p2 - p1) * t + p1;
    const p23 = (p3 - p2) * t + p2;
    const p012 = (p12 - p01) * t + p01;
    const p123 = (p23 - p12) * t + p12;
    const p0123 = (p123 - p012) * t + p012;
    out2[0] = p0;
    out2[1] = p01;
    out2[2] = p012;
    out2[3] = p0123;
    out2[4] = p0123;
    out2[5] = p123;
    out2[6] = p23;
    out2[7] = p3;
  }
  function cubicProjectPoint(x0, y0, x1, y1, x2, y2, x3, y3, x, y, out2) {
    let t;
    let interval = 5e-3;
    let d = Infinity;
    let prev;
    let next;
    let d1;
    let d2;
    _v0[0] = x;
    _v0[1] = y;
    for (let _t = 0; _t < 1; _t += 0.05) {
      _v1[0] = cubicAt(x0, x1, x2, x3, _t);
      _v1[1] = cubicAt(y0, y1, y2, y3, _t);
      d1 = distSquare(_v0, _v1);
      if (d1 < d) {
        t = _t;
        d = d1;
      }
    }
    d = Infinity;
    for (let i = 0; i < 32; i++) {
      if (interval < EPSILON_NUMERIC) {
        break;
      }
      prev = t - interval;
      next = t + interval;
      _v1[0] = cubicAt(x0, x1, x2, x3, prev);
      _v1[1] = cubicAt(y0, y1, y2, y3, prev);
      d1 = distSquare(_v1, _v0);
      if (prev >= 0 && d1 < d) {
        t = prev;
        d = d1;
      } else {
        _v2[0] = cubicAt(x0, x1, x2, x3, next);
        _v2[1] = cubicAt(y0, y1, y2, y3, next);
        d2 = distSquare(_v2, _v0);
        if (next <= 1 && d2 < d) {
          t = next;
          d = d2;
        } else {
          interval *= 0.5;
        }
      }
    }
    if (out2) {
      out2[0] = cubicAt(x0, x1, x2, x3, t);
      out2[1] = cubicAt(y0, y1, y2, y3, t);
    }
    return mathSqrt(d);
  }
  function cubicLength(x0, y0, x1, y1, x2, y2, x3, y3, iteration) {
    let px = x0;
    let py = y0;
    let d = 0;
    const step = 1 / iteration;
    for (let i = 1; i <= iteration; i++) {
      let t = i * step;
      const x = cubicAt(x0, x1, x2, x3, t);
      const y = cubicAt(y0, y1, y2, y3, t);
      const dx = x - px;
      const dy = y - py;
      d += Math.sqrt(dx * dx + dy * dy);
      px = x;
      py = y;
    }
    return d;
  }
  function quadraticAt(p0, p1, p2, t) {
    const onet = 1 - t;
    return onet * (onet * p0 + 2 * t * p1) + t * t * p2;
  }
  function quadraticDerivativeAt(p0, p1, p2, t) {
    return 2 * ((1 - t) * (p1 - p0) + t * (p2 - p1));
  }
  function quadraticRootAt(p0, p1, p2, val, roots2) {
    const a = p0 - 2 * p1 + p2;
    const b = 2 * (p1 - p0);
    const c = p0 - val;
    let n = 0;
    if (isAroundZero(a)) {
      if (isNotAroundZero(b)) {
        const t1 = -c / b;
        if (t1 >= 0 && t1 <= 1) {
          roots2[n++] = t1;
        }
      }
    } else {
      const disc = b * b - 4 * a * c;
      if (isAroundZero(disc)) {
        const t1 = -b / (2 * a);
        if (t1 >= 0 && t1 <= 1) {
          roots2[n++] = t1;
        }
      } else if (disc > 0) {
        const discSqrt = mathSqrt(disc);
        const t1 = (-b + discSqrt) / (2 * a);
        const t2 = (-b - discSqrt) / (2 * a);
        if (t1 >= 0 && t1 <= 1) {
          roots2[n++] = t1;
        }
        if (t2 >= 0 && t2 <= 1) {
          roots2[n++] = t2;
        }
      }
    }
    return n;
  }
  function quadraticExtremum(p0, p1, p2) {
    const divider = p0 + p2 - 2 * p1;
    if (divider === 0) {
      return 0.5;
    } else {
      return (p0 - p1) / divider;
    }
  }
  function quadraticSubdivide(p0, p1, p2, t, out2) {
    const p01 = (p1 - p0) * t + p0;
    const p12 = (p2 - p1) * t + p1;
    const p012 = (p12 - p01) * t + p01;
    out2[0] = p0;
    out2[1] = p01;
    out2[2] = p012;
    out2[3] = p012;
    out2[4] = p12;
    out2[5] = p2;
  }
  function quadraticProjectPoint(x0, y0, x1, y1, x2, y2, x, y, out2) {
    let t;
    let interval = 5e-3;
    let d = Infinity;
    _v0[0] = x;
    _v0[1] = y;
    for (let _t = 0; _t < 1; _t += 0.05) {
      _v1[0] = quadraticAt(x0, x1, x2, _t);
      _v1[1] = quadraticAt(y0, y1, y2, _t);
      const d1 = distSquare(_v0, _v1);
      if (d1 < d) {
        t = _t;
        d = d1;
      }
    }
    d = Infinity;
    for (let i = 0; i < 32; i++) {
      if (interval < EPSILON_NUMERIC) {
        break;
      }
      const prev = t - interval;
      const next = t + interval;
      _v1[0] = quadraticAt(x0, x1, x2, prev);
      _v1[1] = quadraticAt(y0, y1, y2, prev);
      const d1 = distSquare(_v1, _v0);
      if (prev >= 0 && d1 < d) {
        t = prev;
        d = d1;
      } else {
        _v2[0] = quadraticAt(x0, x1, x2, next);
        _v2[1] = quadraticAt(y0, y1, y2, next);
        const d2 = distSquare(_v2, _v0);
        if (next <= 1 && d2 < d) {
          t = next;
          d = d2;
        } else {
          interval *= 0.5;
        }
      }
    }
    if (out2) {
      out2[0] = quadraticAt(x0, x1, x2, t);
      out2[1] = quadraticAt(y0, y1, y2, t);
    }
    return mathSqrt(d);
  }
  function quadraticLength(x0, y0, x1, y1, x2, y2, iteration) {
    let px = x0;
    let py = y0;
    let d = 0;
    const step = 1 / iteration;
    for (let i = 1; i <= iteration; i++) {
      let t = i * step;
      const x = quadraticAt(x0, x1, x2, t);
      const y = quadraticAt(y0, y1, y2, t);
      const dx = x - px;
      const dy = y - py;
      d += Math.sqrt(dx * dx + dy * dy);
      px = x;
      py = y;
    }
    return d;
  }

  // ../../../zrender/src/animation/cubicEasing.ts
  var regexp = /cubic-bezier\(([0-9,\.e ]+)\)/;
  function createCubicEasingFunc(cubicEasingStr) {
    const cubic = cubicEasingStr && regexp.exec(cubicEasingStr);
    if (cubic) {
      const points2 = cubic[1].split(",");
      const a = +trim(points2[0]);
      const b = +trim(points2[1]);
      const c = +trim(points2[2]);
      const d = +trim(points2[3]);
      if (isNaN(a + b + c + d)) {
        return;
      }
      const roots2 = [];
      return (p) => {
        return p <= 0 ? 0 : p >= 1 ? 1 : cubicRootAt(0, a, c, 1, p, roots2) && cubicAt(0, b, d, 1, roots2[0]);
      };
    }
  }

  // ../../../zrender/src/animation/Clip.ts
  var Clip = class {
    constructor(opts) {
      this._inited = false;
      this._startTime = 0;
      // 开始时间单位毫秒
      this._pausedTime = 0;
      this._paused = false;
      this._life = opts.life || 1e3;
      this._delay = opts.delay || 0;
      this.loop = opts.loop || false;
      this.onframe = opts.onframe || noop;
      this.ondestroy = opts.ondestroy || noop;
      this.onrestart = opts.onrestart || noop;
      opts.easing && this.setEasing(opts.easing);
    }
    step(globalTime, deltaTime) {
      if (!this._inited) {
        this._startTime = globalTime + this._delay;
        this._inited = true;
      }
      if (this._paused) {
        this._pausedTime += deltaTime;
        return;
      }
      const life = this._life;
      let elapsedTime = globalTime - this._startTime - this._pausedTime;
      let percent = elapsedTime / life;
      if (percent < 0) {
        percent = 0;
      }
      percent = Math.min(percent, 1);
      const easingFunc = this.easingFunc;
      const schedule = easingFunc ? easingFunc(percent) : percent;
      this.onframe(schedule);
      if (percent === 1) {
        if (this.loop) {
          const remainder = elapsedTime % life;
          this._startTime = globalTime - remainder;
          this._pausedTime = 0;
          this.onrestart();
        } else {
          return true;
        }
      }
      return false;
    }
    pause() {
      this._paused = true;
    }
    resume() {
      this._paused = false;
    }
    setEasing(easing) {
      this.easing = easing;
      this.easingFunc = isFunction(easing) ? easing : easing_default[easing] || createCubicEasingFunc(easing);
    }
  };

  // ../../../zrender/src/tool/color.ts
  var color_exports = {};
  __export(color_exports, {
    fastLerp: () => fastLerp,
    fastMapToColor: () => fastMapToColor,
    lerp: () => lerp2,
    lift: () => lift,
    liftColor: () => liftColor,
    lum: () => lum,
    mapToColor: () => mapToColor,
    modifyAlpha: () => modifyAlpha,
    modifyHSL: () => modifyHSL,
    parse: () => parse,
    parseCssFloat: () => parseCssFloat,
    parseCssInt: () => parseCssInt,
    random: () => random,
    stringify: () => stringify,
    toHex: () => toHex
  });

  // ../../../zrender/src/core/LRU.ts
  var Entry = class {
    constructor(val) {
      this.value = val;
    }
  };
  var LinkedList = class {
    constructor() {
      this._len = 0;
    }
    /**
     * Insert a new value at the tail
     */
    insert(val) {
      const entry = new Entry(val);
      this.insertEntry(entry);
      return entry;
    }
    /**
     * Insert an entry at the tail
     */
    insertEntry(entry) {
      if (!this.head) {
        this.head = this.tail = entry;
      } else {
        this.tail.next = entry;
        entry.prev = this.tail;
        entry.next = null;
        this.tail = entry;
      }
      this._len++;
    }
    /**
     * Remove entry.
     */
    remove(entry) {
      const prev = entry.prev;
      const next = entry.next;
      if (prev) {
        prev.next = next;
      } else {
        this.head = next;
      }
      if (next) {
        next.prev = prev;
      } else {
        this.tail = prev;
      }
      entry.next = entry.prev = null;
      this._len--;
    }
    /**
     * Get length
     */
    len() {
      return this._len;
    }
    /**
     * Clear list
     */
    clear() {
      this.head = this.tail = null;
      this._len = 0;
    }
  };
  var LRU = class {
    constructor(maxSize) {
      this._list = new LinkedList();
      this._maxSize = 10;
      this._map = createHashMap();
      this._maxSize = maxSize;
    }
    /**
     * @return Removed value
     */
    put(key, value) {
      key = strKey(key);
      const list = this._list;
      const map2 = this._map;
      let removed = null;
      if (map2.get(key) == null) {
        const len2 = list.len();
        let entry = this._lastRemovedEntry;
        if (len2 >= this._maxSize && len2 > 0) {
          const leastUsedEntry = list.head;
          list.remove(leastUsedEntry);
          map2.removeKey(leastUsedEntry.key);
          removed = leastUsedEntry.value;
          this._lastRemovedEntry = leastUsedEntry;
        }
        if (entry) {
          entry.value = value;
        } else {
          entry = new Entry(value);
        }
        entry.key = key;
        list.insertEntry(entry);
        map2.set(key, entry);
      }
      return removed;
    }
    get(key) {
      key = strKey(key);
      const entry = this._map.get(key);
      const list = this._list;
      if (entry != null) {
        if (entry !== list.tail) {
          list.remove(entry);
          list.insertEntry(entry);
        }
        return entry.value;
      }
    }
    /**
     * Clear the cache
     */
    clear() {
      this._list.clear();
      this._map = createHashMap();
    }
    len() {
      return this._list.len();
    }
  };
  function strKey(key) {
    return key + "";
  }

  // ../../../zrender/src/tool/color.ts
  var kCSSColorTable = {
    "transparent": [0, 0, 0, 0],
    "aliceblue": [240, 248, 255, 1],
    "antiquewhite": [250, 235, 215, 1],
    "aqua": [0, 255, 255, 1],
    "aquamarine": [127, 255, 212, 1],
    "azure": [240, 255, 255, 1],
    "beige": [245, 245, 220, 1],
    "bisque": [255, 228, 196, 1],
    "black": [0, 0, 0, 1],
    "blanchedalmond": [255, 235, 205, 1],
    "blue": [0, 0, 255, 1],
    "blueviolet": [138, 43, 226, 1],
    "brown": [165, 42, 42, 1],
    "burlywood": [222, 184, 135, 1],
    "cadetblue": [95, 158, 160, 1],
    "chartreuse": [127, 255, 0, 1],
    "chocolate": [210, 105, 30, 1],
    "coral": [255, 127, 80, 1],
    "cornflowerblue": [100, 149, 237, 1],
    "cornsilk": [255, 248, 220, 1],
    "crimson": [220, 20, 60, 1],
    "cyan": [0, 255, 255, 1],
    "darkblue": [0, 0, 139, 1],
    "darkcyan": [0, 139, 139, 1],
    "darkgoldenrod": [184, 134, 11, 1],
    "darkgray": [169, 169, 169, 1],
    "darkgreen": [0, 100, 0, 1],
    "darkgrey": [169, 169, 169, 1],
    "darkkhaki": [189, 183, 107, 1],
    "darkmagenta": [139, 0, 139, 1],
    "darkolivegreen": [85, 107, 47, 1],
    "darkorange": [255, 140, 0, 1],
    "darkorchid": [153, 50, 204, 1],
    "darkred": [139, 0, 0, 1],
    "darksalmon": [233, 150, 122, 1],
    "darkseagreen": [143, 188, 143, 1],
    "darkslateblue": [72, 61, 139, 1],
    "darkslategray": [47, 79, 79, 1],
    "darkslategrey": [47, 79, 79, 1],
    "darkturquoise": [0, 206, 209, 1],
    "darkviolet": [148, 0, 211, 1],
    "deeppink": [255, 20, 147, 1],
    "deepskyblue": [0, 191, 255, 1],
    "dimgray": [105, 105, 105, 1],
    "dimgrey": [105, 105, 105, 1],
    "dodgerblue": [30, 144, 255, 1],
    "firebrick": [178, 34, 34, 1],
    "floralwhite": [255, 250, 240, 1],
    "forestgreen": [34, 139, 34, 1],
    "fuchsia": [255, 0, 255, 1],
    "gainsboro": [220, 220, 220, 1],
    "ghostwhite": [248, 248, 255, 1],
    "gold": [255, 215, 0, 1],
    "goldenrod": [218, 165, 32, 1],
    "gray": [128, 128, 128, 1],
    "green": [0, 128, 0, 1],
    "greenyellow": [173, 255, 47, 1],
    "grey": [128, 128, 128, 1],
    "honeydew": [240, 255, 240, 1],
    "hotpink": [255, 105, 180, 1],
    "indianred": [205, 92, 92, 1],
    "indigo": [75, 0, 130, 1],
    "ivory": [255, 255, 240, 1],
    "khaki": [240, 230, 140, 1],
    "lavender": [230, 230, 250, 1],
    "lavenderblush": [255, 240, 245, 1],
    "lawngreen": [124, 252, 0, 1],
    "lemonchiffon": [255, 250, 205, 1],
    "lightblue": [173, 216, 230, 1],
    "lightcoral": [240, 128, 128, 1],
    "lightcyan": [224, 255, 255, 1],
    "lightgoldenrodyellow": [250, 250, 210, 1],
    "lightgray": [211, 211, 211, 1],
    "lightgreen": [144, 238, 144, 1],
    "lightgrey": [211, 211, 211, 1],
    "lightpink": [255, 182, 193, 1],
    "lightsalmon": [255, 160, 122, 1],
    "lightseagreen": [32, 178, 170, 1],
    "lightskyblue": [135, 206, 250, 1],
    "lightslategray": [119, 136, 153, 1],
    "lightslategrey": [119, 136, 153, 1],
    "lightsteelblue": [176, 196, 222, 1],
    "lightyellow": [255, 255, 224, 1],
    "lime": [0, 255, 0, 1],
    "limegreen": [50, 205, 50, 1],
    "linen": [250, 240, 230, 1],
    "magenta": [255, 0, 255, 1],
    "maroon": [128, 0, 0, 1],
    "mediumaquamarine": [102, 205, 170, 1],
    "mediumblue": [0, 0, 205, 1],
    "mediumorchid": [186, 85, 211, 1],
    "mediumpurple": [147, 112, 219, 1],
    "mediumseagreen": [60, 179, 113, 1],
    "mediumslateblue": [123, 104, 238, 1],
    "mediumspringgreen": [0, 250, 154, 1],
    "mediumturquoise": [72, 209, 204, 1],
    "mediumvioletred": [199, 21, 133, 1],
    "midnightblue": [25, 25, 112, 1],
    "mintcream": [245, 255, 250, 1],
    "mistyrose": [255, 228, 225, 1],
    "moccasin": [255, 228, 181, 1],
    "navajowhite": [255, 222, 173, 1],
    "navy": [0, 0, 128, 1],
    "oldlace": [253, 245, 230, 1],
    "olive": [128, 128, 0, 1],
    "olivedrab": [107, 142, 35, 1],
    "orange": [255, 165, 0, 1],
    "orangered": [255, 69, 0, 1],
    "orchid": [218, 112, 214, 1],
    "palegoldenrod": [238, 232, 170, 1],
    "palegreen": [152, 251, 152, 1],
    "paleturquoise": [175, 238, 238, 1],
    "palevioletred": [219, 112, 147, 1],
    "papayawhip": [255, 239, 213, 1],
    "peachpuff": [255, 218, 185, 1],
    "peru": [205, 133, 63, 1],
    "pink": [255, 192, 203, 1],
    "plum": [221, 160, 221, 1],
    "powderblue": [176, 224, 230, 1],
    "purple": [128, 0, 128, 1],
    "red": [255, 0, 0, 1],
    "rosybrown": [188, 143, 143, 1],
    "royalblue": [65, 105, 225, 1],
    "saddlebrown": [139, 69, 19, 1],
    "salmon": [250, 128, 114, 1],
    "sandybrown": [244, 164, 96, 1],
    "seagreen": [46, 139, 87, 1],
    "seashell": [255, 245, 238, 1],
    "sienna": [160, 82, 45, 1],
    "silver": [192, 192, 192, 1],
    "skyblue": [135, 206, 235, 1],
    "slateblue": [106, 90, 205, 1],
    "slategray": [112, 128, 144, 1],
    "slategrey": [112, 128, 144, 1],
    "snow": [255, 250, 250, 1],
    "springgreen": [0, 255, 127, 1],
    "steelblue": [70, 130, 180, 1],
    "tan": [210, 180, 140, 1],
    "teal": [0, 128, 128, 1],
    "thistle": [216, 191, 216, 1],
    "tomato": [255, 99, 71, 1],
    "turquoise": [64, 224, 208, 1],
    "violet": [238, 130, 238, 1],
    "wheat": [245, 222, 179, 1],
    "white": [255, 255, 255, 1],
    "whitesmoke": [245, 245, 245, 1],
    "yellow": [255, 255, 0, 1],
    "yellowgreen": [154, 205, 50, 1]
  };
  function clampCssByte(i) {
    i = Math.round(i);
    return i < 0 ? 0 : i > 255 ? 255 : i;
  }
  function clampCssAngle(i) {
    i = Math.round(i);
    return i < 0 ? 0 : i > 360 ? 360 : i;
  }
  function clampCssFloat(f) {
    return f < 0 ? 0 : f > 1 ? 1 : f;
  }
  function parseCssInt(val) {
    let str = val;
    if (str.length && str.charAt(str.length - 1) === "%") {
      return clampCssByte(parseFloat(str) / 100 * 255);
    }
    return clampCssByte(parseInt(str, 10));
  }
  function parseCssFloat(val) {
    let str = val;
    if (str.length && str.charAt(str.length - 1) === "%") {
      return clampCssFloat(parseFloat(str) / 100);
    }
    return clampCssFloat(parseFloat(str));
  }
  function cssHueToRgb(m1, m2, h) {
    if (h < 0) {
      h += 1;
    } else if (h > 1) {
      h -= 1;
    }
    if (h * 6 < 1) {
      return m1 + (m2 - m1) * h * 6;
    }
    if (h * 2 < 1) {
      return m2;
    }
    if (h * 3 < 2) {
      return m1 + (m2 - m1) * (2 / 3 - h) * 6;
    }
    return m1;
  }
  function lerpNumber(a, b, p) {
    return a + (b - a) * p;
  }
  function setRgba(out2, r, g, b, a) {
    out2[0] = r;
    out2[1] = g;
    out2[2] = b;
    out2[3] = a;
    return out2;
  }
  function copyRgba(out2, a) {
    out2[0] = a[0];
    out2[1] = a[1];
    out2[2] = a[2];
    out2[3] = a[3];
    return out2;
  }
  var colorCache = new LRU(20);
  var lastRemovedArr = null;
  function putToCache(colorStr, rgbaArr) {
    if (lastRemovedArr) {
      copyRgba(lastRemovedArr, rgbaArr);
    }
    lastRemovedArr = colorCache.put(colorStr, lastRemovedArr || rgbaArr.slice());
  }
  function parse(colorStr, rgbaArr) {
    if (!colorStr) {
      return;
    }
    rgbaArr = rgbaArr || [];
    let cached = colorCache.get(colorStr);
    if (cached) {
      return copyRgba(rgbaArr, cached);
    }
    colorStr = colorStr + "";
    let str = colorStr.replace(/ /g, "").toLowerCase();
    if (hasOwn(kCSSColorTable, str)) {
      copyRgba(rgbaArr, kCSSColorTable[str]);
      putToCache(colorStr, rgbaArr);
      return rgbaArr;
    }
    const strLen = str.length;
    if (str.charAt(0) === "#") {
      if (strLen === 4 || strLen === 5) {
        const iv = parseInt(str.slice(1, 4), 16);
        if (!(iv >= 0 && iv <= 4095)) {
          setRgba(rgbaArr, 0, 0, 0, 1);
          return;
        }
        setRgba(
          rgbaArr,
          (iv & 3840) >> 4 | (iv & 3840) >> 8,
          iv & 240 | (iv & 240) >> 4,
          iv & 15 | (iv & 15) << 4,
          strLen === 5 ? parseInt(str.slice(4), 16) / 15 : 1
        );
        putToCache(colorStr, rgbaArr);
        return rgbaArr;
      } else if (strLen === 7 || strLen === 9) {
        const iv = parseInt(str.slice(1, 7), 16);
        if (!(iv >= 0 && iv <= 16777215)) {
          setRgba(rgbaArr, 0, 0, 0, 1);
          return;
        }
        setRgba(
          rgbaArr,
          (iv & 16711680) >> 16,
          (iv & 65280) >> 8,
          iv & 255,
          strLen === 9 ? parseInt(str.slice(7), 16) / 255 : 1
        );
        putToCache(colorStr, rgbaArr);
        return rgbaArr;
      }
      return;
    }
    let op = str.indexOf("(");
    let ep = str.indexOf(")");
    if (op !== -1 && ep + 1 === strLen) {
      let fname = str.substr(0, op);
      let params = str.substr(op + 1, ep - (op + 1)).split(",");
      let alpha = 1;
      switch (fname) {
        case "rgba":
          if (params.length !== 4) {
            return params.length === 3 ? setRgba(rgbaArr, +params[0], +params[1], +params[2], 1) : setRgba(rgbaArr, 0, 0, 0, 1);
          }
          alpha = parseCssFloat(params.pop());
        // jshint ignore:line
        // Fall through.
        case "rgb":
          if (params.length >= 3) {
            setRgba(
              rgbaArr,
              parseCssInt(params[0]),
              parseCssInt(params[1]),
              parseCssInt(params[2]),
              params.length === 3 ? alpha : parseCssFloat(params[3])
            );
            putToCache(colorStr, rgbaArr);
            return rgbaArr;
          } else {
            setRgba(rgbaArr, 0, 0, 0, 1);
            return;
          }
        case "hsla":
          if (params.length !== 4) {
            setRgba(rgbaArr, 0, 0, 0, 1);
            return;
          }
          params[3] = parseCssFloat(params[3]);
          hsla2rgba(params, rgbaArr);
          putToCache(colorStr, rgbaArr);
          return rgbaArr;
        case "hsl":
          if (params.length !== 3) {
            setRgba(rgbaArr, 0, 0, 0, 1);
            return;
          }
          hsla2rgba(params, rgbaArr);
          putToCache(colorStr, rgbaArr);
          return rgbaArr;
        default:
          return;
      }
    }
    setRgba(rgbaArr, 0, 0, 0, 1);
    return;
  }
  function hsla2rgba(hsla, rgba) {
    const h = (parseFloat(hsla[0]) % 360 + 360) % 360 / 360;
    const s = parseCssFloat(hsla[1]);
    const l = parseCssFloat(hsla[2]);
    const m2 = l <= 0.5 ? l * (s + 1) : l + s - l * s;
    const m1 = l * 2 - m2;
    rgba = rgba || [];
    setRgba(
      rgba,
      clampCssByte(cssHueToRgb(m1, m2, h + 1 / 3) * 255),
      clampCssByte(cssHueToRgb(m1, m2, h) * 255),
      clampCssByte(cssHueToRgb(m1, m2, h - 1 / 3) * 255),
      1
    );
    if (hsla.length === 4) {
      rgba[3] = hsla[3];
    }
    return rgba;
  }
  function rgba2hsla(rgba) {
    if (!rgba) {
      return;
    }
    const R = rgba[0] / 255;
    const G = rgba[1] / 255;
    const B = rgba[2] / 255;
    const vMin = Math.min(R, G, B);
    const vMax = Math.max(R, G, B);
    const delta = vMax - vMin;
    const L = (vMax + vMin) / 2;
    let H;
    let S;
    if (delta === 0) {
      H = 0;
      S = 0;
    } else {
      if (L < 0.5) {
        S = delta / (vMax + vMin);
      } else {
        S = delta / (2 - vMax - vMin);
      }
      const deltaR = ((vMax - R) / 6 + delta / 2) / delta;
      const deltaG = ((vMax - G) / 6 + delta / 2) / delta;
      const deltaB = ((vMax - B) / 6 + delta / 2) / delta;
      if (R === vMax) {
        H = deltaB - deltaG;
      } else if (G === vMax) {
        H = 1 / 3 + deltaR - deltaB;
      } else if (B === vMax) {
        H = 2 / 3 + deltaG - deltaR;
      }
      if (H < 0) {
        H += 1;
      }
      if (H > 1) {
        H -= 1;
      }
    }
    const hsla = [H * 360, S, L];
    if (rgba[3] != null) {
      hsla.push(rgba[3]);
    }
    return hsla;
  }
  function lift(color, level) {
    const colorArr = parse(color);
    if (colorArr) {
      for (let i = 0; i < 3; i++) {
        if (level < 0) {
          colorArr[i] = colorArr[i] * (1 - level) | 0;
        } else {
          colorArr[i] = (255 - colorArr[i]) * level + colorArr[i] | 0;
        }
        if (colorArr[i] > 255) {
          colorArr[i] = 255;
        } else if (colorArr[i] < 0) {
          colorArr[i] = 0;
        }
      }
      return stringify(colorArr, colorArr.length === 4 ? "rgba" : "rgb");
    }
  }
  function toHex(color) {
    const colorArr = parse(color);
    if (colorArr) {
      return ((1 << 24) + (colorArr[0] << 16) + (colorArr[1] << 8) + +colorArr[2]).toString(16).slice(1);
    }
  }
  function fastLerp(normalizedValue, colors, out2) {
    if (!(colors && colors.length) || !(normalizedValue >= 0 && normalizedValue <= 1)) {
      return;
    }
    out2 = out2 || [];
    const value = normalizedValue * (colors.length - 1);
    const leftIndex = Math.floor(value);
    const rightIndex = Math.ceil(value);
    const leftColor = colors[leftIndex];
    const rightColor = colors[rightIndex];
    const dv = value - leftIndex;
    out2[0] = clampCssByte(lerpNumber(leftColor[0], rightColor[0], dv));
    out2[1] = clampCssByte(lerpNumber(leftColor[1], rightColor[1], dv));
    out2[2] = clampCssByte(lerpNumber(leftColor[2], rightColor[2], dv));
    out2[3] = clampCssFloat(lerpNumber(leftColor[3], rightColor[3], dv));
    return out2;
  }
  var fastMapToColor = fastLerp;
  function lerp2(normalizedValue, colors, fullOutput) {
    if (!(colors && colors.length) || !(normalizedValue >= 0 && normalizedValue <= 1)) {
      return;
    }
    const value = normalizedValue * (colors.length - 1);
    const leftIndex = Math.floor(value);
    const rightIndex = Math.ceil(value);
    const leftColor = parse(colors[leftIndex]);
    const rightColor = parse(colors[rightIndex]);
    const dv = value - leftIndex;
    const color = stringify(
      [
        clampCssByte(lerpNumber(leftColor[0], rightColor[0], dv)),
        clampCssByte(lerpNumber(leftColor[1], rightColor[1], dv)),
        clampCssByte(lerpNumber(leftColor[2], rightColor[2], dv)),
        clampCssFloat(lerpNumber(leftColor[3], rightColor[3], dv))
      ],
      "rgba"
    );
    return fullOutput ? {
      color,
      leftIndex,
      rightIndex,
      value
    } : color;
  }
  var mapToColor = lerp2;
  function modifyHSL(color, h, s, l) {
    let colorArr = parse(color);
    if (color) {
      colorArr = rgba2hsla(colorArr);
      h != null && (colorArr[0] = clampCssAngle(isFunction(h) ? h(colorArr[0]) : h));
      s != null && (colorArr[1] = parseCssFloat(isFunction(s) ? s(colorArr[1]) : s));
      l != null && (colorArr[2] = parseCssFloat(isFunction(l) ? l(colorArr[2]) : l));
      return stringify(hsla2rgba(colorArr), "rgba");
    }
  }
  function modifyAlpha(color, alpha) {
    const colorArr = parse(color);
    if (colorArr && alpha != null) {
      colorArr[3] = clampCssFloat(alpha);
      return stringify(colorArr, "rgba");
    }
  }
  function stringify(arrColor, type) {
    if (!arrColor || !arrColor.length) {
      return;
    }
    let colorStr = arrColor[0] + "," + arrColor[1] + "," + arrColor[2];
    if (type === "rgba" || type === "hsva" || type === "hsla") {
      colorStr += "," + arrColor[3];
    }
    return type + "(" + colorStr + ")";
  }
  function lum(color, backgroundLum) {
    const arr = parse(color);
    return arr ? (0.299 * arr[0] + 0.587 * arr[1] + 0.114 * arr[2]) * arr[3] / 255 + (1 - arr[3]) * backgroundLum : 0;
  }
  function random() {
    return stringify([
      Math.round(Math.random() * 255),
      Math.round(Math.random() * 255),
      Math.round(Math.random() * 255)
    ], "rgb");
  }
  var liftedColorCache = new LRU(100);
  function liftColor(color) {
    if (isString(color)) {
      let liftedColor = liftedColorCache.get(color);
      if (!liftedColor) {
        liftedColor = lift(color, -0.1);
        liftedColorCache.put(color, liftedColor);
      }
      return liftedColor;
    } else if (isGradientObject(color)) {
      const ret = extend({}, color);
      ret.colorStops = map(color.colorStops, (stop2) => ({
        offset: stop2.offset,
        color: lift(stop2.color, -0.1)
      }));
      return ret;
    }
    return color;
  }

  // ../../../zrender/src/svg/helper.ts
  var mathRound = Math.round;
  function normalizeColor(color) {
    let opacity;
    if (!color || color === "transparent") {
      color = "none";
    } else if (typeof color === "string" && color.indexOf("rgba") > -1) {
      const arr = parse(color);
      if (arr) {
        color = "rgb(" + arr[0] + "," + arr[1] + "," + arr[2] + ")";
        opacity = arr[3];
      }
    }
    return {
      color,
      opacity: opacity == null ? 1 : opacity
    };
  }
  var EPSILON3 = 1e-4;
  function isAroundZero2(transform) {
    return transform < EPSILON3 && transform > -EPSILON3;
  }
  function round3(transform) {
    return mathRound(transform * 1e3) / 1e3;
  }
  function round4(transform) {
    return mathRound(transform * 1e4) / 1e4;
  }
  function getMatrixStr(m2) {
    return "matrix(" + round3(m2[0]) + "," + round3(m2[1]) + "," + round3(m2[2]) + "," + round3(m2[3]) + "," + round4(m2[4]) + "," + round4(m2[5]) + ")";
  }
  var TEXT_ALIGN_TO_ANCHOR = {
    left: "start",
    right: "end",
    center: "middle",
    middle: "middle"
  };
  function adjustTextY(y, lineHeight, textBaseline) {
    if (textBaseline === "top") {
      y += lineHeight / 2;
    } else if (textBaseline === "bottom") {
      y -= lineHeight / 2;
    }
    return y;
  }
  function hasShadow(style) {
    return style && (style.shadowBlur || style.shadowOffsetX || style.shadowOffsetY);
  }
  function getShadowKey(displayable) {
    const style = displayable.style;
    const globalScale = displayable.getGlobalScale();
    return [
      style.shadowColor,
      (style.shadowBlur || 0).toFixed(2),
      // Reduce the precision
      (style.shadowOffsetX || 0).toFixed(2),
      (style.shadowOffsetY || 0).toFixed(2),
      globalScale[0],
      globalScale[1]
    ].join(",");
  }
  function isImagePattern(val) {
    return val && !!val.image;
  }
  function isSVGPattern(val) {
    return val && !!val.svgElement;
  }
  function isPattern(val) {
    return isImagePattern(val) || isSVGPattern(val);
  }
  function isLinearGradient(val) {
    return val.type === "linear";
  }
  function isRadialGradient(val) {
    return val.type === "radial";
  }
  function isGradient(val) {
    return val && (val.type === "linear" || val.type === "radial");
  }
  function getIdURL(id) {
    return `url(#${id})`;
  }
  function getPathPrecision(el) {
    const scale3 = el.getGlobalScale();
    const size = Math.max(scale3[0], scale3[1]);
    return Math.max(Math.ceil(Math.log(size) / Math.log(10)), 1);
  }
  function getSRTTransformString(transform) {
    const x = transform.x || 0;
    const y = transform.y || 0;
    const rotation = (transform.rotation || 0) * RADIAN_TO_DEGREE;
    const scaleX = retrieve2(transform.scaleX, 1);
    const scaleY = retrieve2(transform.scaleY, 1);
    const skewX = transform.skewX || 0;
    const skewY = transform.skewY || 0;
    const res = [];
    if (x || y) {
      res.push(`translate(${x}px,${y}px)`);
    }
    if (rotation) {
      res.push(`rotate(${rotation})`);
    }
    if (scaleX !== 1 || scaleY !== 1) {
      res.push(`scale(${scaleX},${scaleY})`);
    }
    if (skewX || skewY) {
      res.push(`skew(${mathRound(skewX * RADIAN_TO_DEGREE)}deg, ${mathRound(skewY * RADIAN_TO_DEGREE)}deg)`);
    }
    return res.join(" ");
  }
  var encodeBase64 = (function() {
    if (typeof Buffer !== "undefined" && typeof Buffer.from === "function") {
      return function(str) {
        return Buffer.from(str).toString("base64");
      };
    }
    if (typeof btoa === "function" && typeof unescape === "function" && typeof encodeURIComponent === "function") {
      return function(str) {
        return btoa(unescape(encodeURIComponent(str)));
      };
    }
    return function(str) {
      if (false) {
        logError2("Base64 isn't natively supported in the current environment.");
      }
      return null;
    };
  })();

  // ../../../zrender/src/animation/Animator.ts
  var arraySlice = Array.prototype.slice;
  function interpolateNumber(p0, p1, percent) {
    return (p1 - p0) * percent + p0;
  }
  function interpolate1DArray(out2, p0, p1, percent) {
    const len2 = p0.length;
    for (let i = 0; i < len2; i++) {
      out2[i] = interpolateNumber(p0[i], p1[i], percent);
    }
    return out2;
  }
  function interpolate2DArray(out2, p0, p1, percent) {
    const len2 = p0.length;
    const len22 = len2 && p0[0].length;
    for (let i = 0; i < len2; i++) {
      if (!out2[i]) {
        out2[i] = [];
      }
      for (let j = 0; j < len22; j++) {
        out2[i][j] = interpolateNumber(p0[i][j], p1[i][j], percent);
      }
    }
    return out2;
  }
  function add1DArray(out2, p0, p1, sign) {
    const len2 = p0.length;
    for (let i = 0; i < len2; i++) {
      out2[i] = p0[i] + p1[i] * sign;
    }
    return out2;
  }
  function add2DArray(out2, p0, p1, sign) {
    const len2 = p0.length;
    const len22 = len2 && p0[0].length;
    for (let i = 0; i < len2; i++) {
      if (!out2[i]) {
        out2[i] = [];
      }
      for (let j = 0; j < len22; j++) {
        out2[i][j] = p0[i][j] + p1[i][j] * sign;
      }
    }
    return out2;
  }
  function fillColorStops(val0, val1) {
    const len0 = val0.length;
    const len1 = val1.length;
    const shorterArr = len0 > len1 ? val1 : val0;
    const shorterLen = Math.min(len0, len1);
    const last = shorterArr[shorterLen - 1] || { color: [0, 0, 0, 0], offset: 0 };
    for (let i = shorterLen; i < Math.max(len0, len1); i++) {
      shorterArr.push({
        offset: last.offset,
        color: last.color.slice()
      });
    }
  }
  function fillArray(val0, val1, arrDim) {
    let arr0 = val0;
    let arr1 = val1;
    if (!arr0.push || !arr1.push) {
      return;
    }
    const arr0Len = arr0.length;
    const arr1Len = arr1.length;
    if (arr0Len !== arr1Len) {
      const isPreviousLarger = arr0Len > arr1Len;
      if (isPreviousLarger) {
        arr0.length = arr1Len;
      } else {
        for (let i = arr0Len; i < arr1Len; i++) {
          arr0.push(arrDim === 1 ? arr1[i] : arraySlice.call(arr1[i]));
        }
      }
    }
    const len2 = arr0[0] && arr0[0].length;
    for (let i = 0; i < arr0.length; i++) {
      if (arrDim === 1) {
        if (isNaN(arr0[i])) {
          arr0[i] = arr1[i];
        }
      } else {
        for (let j = 0; j < len2; j++) {
          if (isNaN(arr0[i][j])) {
            arr0[i][j] = arr1[i][j];
          }
        }
      }
    }
  }
  function cloneValue(value) {
    if (isArrayLike(value)) {
      const len2 = value.length;
      if (isArrayLike(value[0])) {
        const ret = [];
        for (let i = 0; i < len2; i++) {
          ret.push(arraySlice.call(value[i]));
        }
        return ret;
      }
      return arraySlice.call(value);
    }
    return value;
  }
  function rgba2String(rgba) {
    rgba[0] = Math.floor(rgba[0]) || 0;
    rgba[1] = Math.floor(rgba[1]) || 0;
    rgba[2] = Math.floor(rgba[2]) || 0;
    rgba[3] = rgba[3] == null ? 1 : rgba[3];
    return "rgba(" + rgba.join(",") + ")";
  }
  function guessArrayDim(value) {
    return isArrayLike(value && value[0]) ? 2 : 1;
  }
  var VALUE_TYPE_NUMBER = 0;
  var VALUE_TYPE_1D_ARRAY = 1;
  var VALUE_TYPE_2D_ARRAY = 2;
  var VALUE_TYPE_COLOR = 3;
  var VALUE_TYPE_LINEAR_GRADIENT = 4;
  var VALUE_TYPE_RADIAL_GRADIENT = 5;
  var VALUE_TYPE_UNKOWN = 6;
  function isGradientValueType(valType) {
    return valType === VALUE_TYPE_LINEAR_GRADIENT || valType === VALUE_TYPE_RADIAL_GRADIENT;
  }
  function isArrayValueType(valType) {
    return valType === VALUE_TYPE_1D_ARRAY || valType === VALUE_TYPE_2D_ARRAY;
  }
  var tmpRgba = [0, 0, 0, 0];
  var Track = class {
    constructor(propName) {
      this.keyframes = [];
      this.discrete = false;
      this._invalid = false;
      this._needsSort = false;
      // Info for run
      /**
       * Last frame
       */
      this._lastFr = 0;
      /**
       * Percent of last frame.
       */
      this._lastFrP = 0;
      this.propName = propName;
    }
    isFinished() {
      return this._finished;
    }
    setFinished() {
      this._finished = true;
      if (this._additiveTrack) {
        this._additiveTrack.setFinished();
      }
    }
    needsAnimate() {
      return this.keyframes.length >= 1;
    }
    getAdditiveTrack() {
      return this._additiveTrack;
    }
    addKeyframe(time, rawValue, easing) {
      this._needsSort = true;
      let keyframes = this.keyframes;
      let len2 = keyframes.length;
      let discrete = false;
      let valType = VALUE_TYPE_UNKOWN;
      let value = rawValue;
      if (isArrayLike(rawValue)) {
        let arrayDim = guessArrayDim(rawValue);
        valType = arrayDim;
        if (arrayDim === 1 && !isNumber(rawValue[0]) || arrayDim === 2 && !isNumber(rawValue[0][0])) {
          discrete = true;
        }
      } else {
        if (isNumber(rawValue) && !eqNaN(rawValue)) {
          valType = VALUE_TYPE_NUMBER;
        } else if (isString(rawValue)) {
          if (!isNaN(+rawValue)) {
            valType = VALUE_TYPE_NUMBER;
          } else {
            const colorArray = parse(rawValue);
            if (colorArray) {
              value = colorArray;
              valType = VALUE_TYPE_COLOR;
            }
          }
        } else if (isGradientObject(rawValue)) {
          const parsedGradient = extend({}, value);
          parsedGradient.colorStops = map(rawValue.colorStops, (colorStop) => ({
            offset: colorStop.offset,
            color: parse(colorStop.color)
          }));
          if (isLinearGradient(rawValue)) {
            valType = VALUE_TYPE_LINEAR_GRADIENT;
          } else if (isRadialGradient(rawValue)) {
            valType = VALUE_TYPE_RADIAL_GRADIENT;
          }
          value = parsedGradient;
        }
      }
      if (len2 === 0) {
        this.valType = valType;
      } else if (valType !== this.valType || valType === VALUE_TYPE_UNKOWN) {
        discrete = true;
      }
      this.discrete = this.discrete || discrete;
      const kf = {
        time,
        value,
        rawValue,
        percent: 0
      };
      if (easing) {
        kf.easing = easing;
        kf.easingFunc = isFunction(easing) ? easing : easing_default[easing] || createCubicEasingFunc(easing);
      }
      keyframes.push(kf);
      return kf;
    }
    prepare(maxTime, additiveTrack) {
      let kfs = this.keyframes;
      if (this._needsSort) {
        kfs.sort(function(a, b) {
          return a.time - b.time;
        });
      }
      const valType = this.valType;
      const kfsLen = kfs.length;
      const lastKf = kfs[kfsLen - 1];
      const isDiscrete = this.discrete;
      const isArr = isArrayValueType(valType);
      const isGradient2 = isGradientValueType(valType);
      for (let i = 0; i < kfsLen; i++) {
        const kf = kfs[i];
        const value = kf.value;
        const lastValue = lastKf.value;
        kf.percent = kf.time / maxTime;
        if (!isDiscrete) {
          if (isArr && i !== kfsLen - 1) {
            fillArray(value, lastValue, valType);
          } else if (isGradient2) {
            fillColorStops(
              value.colorStops,
              lastValue.colorStops
            );
          }
        }
      }
      if (!isDiscrete && valType !== VALUE_TYPE_RADIAL_GRADIENT && additiveTrack && this.needsAnimate() && additiveTrack.needsAnimate() && valType === additiveTrack.valType && !additiveTrack._finished) {
        this._additiveTrack = additiveTrack;
        const startValue = kfs[0].value;
        for (let i = 0; i < kfsLen; i++) {
          if (valType === VALUE_TYPE_NUMBER) {
            kfs[i].additiveValue = kfs[i].value - startValue;
          } else if (valType === VALUE_TYPE_COLOR) {
            kfs[i].additiveValue = add1DArray([], kfs[i].value, startValue, -1);
          } else if (isArrayValueType(valType)) {
            kfs[i].additiveValue = valType === VALUE_TYPE_1D_ARRAY ? add1DArray([], kfs[i].value, startValue, -1) : add2DArray([], kfs[i].value, startValue, -1);
          }
        }
      }
    }
    step(target, percent) {
      if (this._finished) {
        return;
      }
      if (this._additiveTrack && this._additiveTrack._finished) {
        this._additiveTrack = null;
      }
      const isAdditive = this._additiveTrack != null;
      const valueKey = isAdditive ? "additiveValue" : "value";
      const valType = this.valType;
      const keyframes = this.keyframes;
      const kfsNum = keyframes.length;
      const propName = this.propName;
      const isValueColor = valType === VALUE_TYPE_COLOR;
      let frameIdx;
      const lastFrame = this._lastFr;
      const mathMin6 = Math.min;
      let frame;
      let nextFrame;
      if (kfsNum === 1) {
        frame = nextFrame = keyframes[0];
      } else {
        if (percent < 0) {
          frameIdx = 0;
        } else if (percent < this._lastFrP) {
          const start2 = mathMin6(lastFrame + 1, kfsNum - 1);
          for (frameIdx = start2; frameIdx >= 0; frameIdx--) {
            if (keyframes[frameIdx].percent <= percent) {
              break;
            }
          }
          frameIdx = mathMin6(frameIdx, kfsNum - 2);
        } else {
          for (frameIdx = lastFrame; frameIdx < kfsNum; frameIdx++) {
            if (keyframes[frameIdx].percent > percent) {
              break;
            }
          }
          frameIdx = mathMin6(frameIdx - 1, kfsNum - 2);
        }
        nextFrame = keyframes[frameIdx + 1];
        frame = keyframes[frameIdx];
      }
      if (!(frame && nextFrame)) {
        return;
      }
      this._lastFr = frameIdx;
      this._lastFrP = percent;
      const interval = nextFrame.percent - frame.percent;
      let w = interval === 0 ? 1 : mathMin6((percent - frame.percent) / interval, 1);
      if (nextFrame.easingFunc) {
        w = nextFrame.easingFunc(w);
      }
      let targetArr = isAdditive ? this._additiveValue : isValueColor ? tmpRgba : target[propName];
      if ((isArrayValueType(valType) || isValueColor) && !targetArr) {
        targetArr = this._additiveValue = [];
      }
      if (this.discrete) {
        target[propName] = w < 1 ? frame.rawValue : nextFrame.rawValue;
      } else if (isArrayValueType(valType)) {
        valType === VALUE_TYPE_1D_ARRAY ? interpolate1DArray(
          targetArr,
          frame[valueKey],
          nextFrame[valueKey],
          w
        ) : interpolate2DArray(
          targetArr,
          frame[valueKey],
          nextFrame[valueKey],
          w
        );
      } else if (isGradientValueType(valType)) {
        const val = frame[valueKey];
        const nextVal = nextFrame[valueKey];
        const isLinearGradient2 = valType === VALUE_TYPE_LINEAR_GRADIENT;
        target[propName] = {
          type: isLinearGradient2 ? "linear" : "radial",
          x: interpolateNumber(val.x, nextVal.x, w),
          y: interpolateNumber(val.y, nextVal.y, w),
          // TODO performance
          colorStops: map(val.colorStops, (colorStop, idx) => {
            const nextColorStop = nextVal.colorStops[idx];
            return {
              offset: interpolateNumber(colorStop.offset, nextColorStop.offset, w),
              color: rgba2String(interpolate1DArray(
                [],
                colorStop.color,
                nextColorStop.color,
                w
              ))
            };
          }),
          global: nextVal.global
        };
        if (isLinearGradient2) {
          target[propName].x2 = interpolateNumber(
            val.x2,
            nextVal.x2,
            w
          );
          target[propName].y2 = interpolateNumber(
            val.y2,
            nextVal.y2,
            w
          );
        } else {
          target[propName].r = interpolateNumber(
            val.r,
            nextVal.r,
            w
          );
        }
      } else if (isValueColor) {
        interpolate1DArray(
          targetArr,
          frame[valueKey],
          nextFrame[valueKey],
          w
        );
        if (!isAdditive) {
          target[propName] = rgba2String(targetArr);
        }
      } else {
        const value = interpolateNumber(frame[valueKey], nextFrame[valueKey], w);
        if (isAdditive) {
          this._additiveValue = value;
        } else {
          target[propName] = value;
        }
      }
      if (isAdditive) {
        this._addToTarget(target);
      }
    }
    _addToTarget(target) {
      const valType = this.valType;
      const propName = this.propName;
      const additiveValue = this._additiveValue;
      if (valType === VALUE_TYPE_NUMBER) {
        target[propName] = target[propName] + additiveValue;
      } else if (valType === VALUE_TYPE_COLOR) {
        parse(target[propName], tmpRgba);
        add1DArray(tmpRgba, tmpRgba, additiveValue, 1);
        target[propName] = rgba2String(tmpRgba);
      } else if (valType === VALUE_TYPE_1D_ARRAY) {
        add1DArray(target[propName], target[propName], additiveValue, 1);
      } else if (valType === VALUE_TYPE_2D_ARRAY) {
        add2DArray(target[propName], target[propName], additiveValue, 1);
      }
    }
  };
  var Animator = class {
    constructor(target, loop, allowDiscreteAnimation, additiveTo) {
      this._tracks = {};
      this._trackKeys = [];
      this._maxTime = 0;
      // 0: Not started
      // 1: Invoked started
      // 2: Has been run for at least one frame.
      this._started = 0;
      this._clip = null;
      this._target = target;
      this._loop = loop;
      if (loop && additiveTo) {
        logError("Can' use additive animation on looped animation.");
        return;
      }
      this._additiveAnimators = additiveTo;
      this._allowDiscrete = allowDiscreteAnimation;
    }
    getMaxTime() {
      return this._maxTime;
    }
    getDelay() {
      return this._delay;
    }
    getLoop() {
      return this._loop;
    }
    getTarget() {
      return this._target;
    }
    /**
     * Target can be changed during animation
     * For example if style is changed during state change.
     * We need to change target to the new style object.
     */
    changeTarget(target) {
      this._target = target;
    }
    /**
     * Set Animation keyframe
     * @param time time of keyframe in ms
     * @param props key-value props of keyframe.
     * @param easing
     */
    when(time, props, easing) {
      return this.whenWithKeys(time, props, keys(props), easing);
    }
    // Fast path for add keyframes of aniamteTo
    whenWithKeys(time, props, propNames, easing) {
      const tracks = this._tracks;
      for (let i = 0; i < propNames.length; i++) {
        const propName = propNames[i];
        let track = tracks[propName];
        if (!track) {
          track = tracks[propName] = new Track(propName);
          let initialValue;
          const additiveTrack = this._getAdditiveTrack(propName);
          if (additiveTrack) {
            const addtiveTrackKfs = additiveTrack.keyframes;
            const lastFinalKf = addtiveTrackKfs[addtiveTrackKfs.length - 1];
            initialValue = lastFinalKf && lastFinalKf.value;
            if (additiveTrack.valType === VALUE_TYPE_COLOR && initialValue) {
              initialValue = rgba2String(initialValue);
            }
          } else {
            initialValue = this._target[propName];
          }
          if (initialValue == null) {
            continue;
          }
          if (time > 0) {
            track.addKeyframe(0, cloneValue(initialValue), easing);
          }
          this._trackKeys.push(propName);
        }
        track.addKeyframe(time, cloneValue(props[propName]), easing);
      }
      this._maxTime = Math.max(this._maxTime, time);
      return this;
    }
    pause() {
      this._clip.pause();
      this._paused = true;
    }
    resume() {
      this._clip.resume();
      this._paused = false;
    }
    isPaused() {
      return !!this._paused;
    }
    /**
     * Set duration of animator.
     * Will run this duration regardless the track max time or if trackes exits.
     * @param duration
     * @returns
     */
    duration(duration) {
      this._maxTime = duration;
      this._force = true;
      return this;
    }
    _doneCallback() {
      this._setTracksFinished();
      this._clip = null;
      const doneList = this._doneCbs;
      if (doneList) {
        const len2 = doneList.length;
        for (let i = 0; i < len2; i++) {
          doneList[i].call(this);
        }
      }
    }
    _abortedCallback() {
      this._setTracksFinished();
      const animation = this.animation;
      const abortedList = this._abortedCbs;
      if (animation) {
        animation.removeClip(this._clip);
      }
      this._clip = null;
      if (abortedList) {
        for (let i = 0; i < abortedList.length; i++) {
          abortedList[i].call(this);
        }
      }
    }
    _setTracksFinished() {
      const tracks = this._tracks;
      const tracksKeys = this._trackKeys;
      for (let i = 0; i < tracksKeys.length; i++) {
        tracks[tracksKeys[i]].setFinished();
      }
    }
    _getAdditiveTrack(trackName) {
      let additiveTrack;
      const additiveAnimators = this._additiveAnimators;
      if (additiveAnimators) {
        for (let i = 0; i < additiveAnimators.length; i++) {
          const track = additiveAnimators[i].getTrack(trackName);
          if (track) {
            additiveTrack = track;
          }
        }
      }
      return additiveTrack;
    }
    /**
     * Start the animation
     * @param easing
     * @return
     */
    start(easing) {
      if (this._started > 0) {
        return;
      }
      this._started = 1;
      const self2 = this;
      const tracks = [];
      const maxTime = this._maxTime || 0;
      for (let i = 0; i < this._trackKeys.length; i++) {
        const propName = this._trackKeys[i];
        const track = this._tracks[propName];
        const additiveTrack = this._getAdditiveTrack(propName);
        const kfs = track.keyframes;
        const kfsNum = kfs.length;
        track.prepare(maxTime, additiveTrack);
        if (track.needsAnimate()) {
          if (!this._allowDiscrete && track.discrete) {
            const lastKf = kfs[kfsNum - 1];
            if (lastKf) {
              self2._target[track.propName] = lastKf.rawValue;
            }
            track.setFinished();
          } else {
            tracks.push(track);
          }
        }
      }
      if (tracks.length || this._force) {
        const clip = new Clip({
          life: maxTime,
          loop: this._loop,
          delay: this._delay || 0,
          onframe(percent) {
            self2._started = 2;
            const additiveAnimators = self2._additiveAnimators;
            if (additiveAnimators) {
              let stillHasAdditiveAnimator = false;
              for (let i = 0; i < additiveAnimators.length; i++) {
                if (additiveAnimators[i]._clip) {
                  stillHasAdditiveAnimator = true;
                  break;
                }
              }
              if (!stillHasAdditiveAnimator) {
                self2._additiveAnimators = null;
              }
            }
            for (let i = 0; i < tracks.length; i++) {
              tracks[i].step(self2._target, percent);
            }
            const onframeList = self2._onframeCbs;
            if (onframeList) {
              for (let i = 0; i < onframeList.length; i++) {
                onframeList[i](self2._target, percent);
              }
            }
          },
          ondestroy() {
            self2._doneCallback();
          }
        });
        this._clip = clip;
        if (this.animation) {
          this.animation.addClip(clip);
        }
        if (easing) {
          clip.setEasing(easing);
        }
      } else {
        this._doneCallback();
      }
      return this;
    }
    /**
     * Stop animation
     * @param {boolean} forwardToLast If move to last frame before stop
     */
    stop(forwardToLast) {
      if (!this._clip) {
        return;
      }
      const clip = this._clip;
      if (forwardToLast) {
        clip.onframe(1);
      }
      this._abortedCallback();
    }
    /**
     * Set when animation delay starts
     * @param time 单位ms
     */
    delay(time) {
      this._delay = time;
      return this;
    }
    /**
     * 添加动画每一帧的回调函数
     * @param callback
     */
    during(cb) {
      if (cb) {
        if (!this._onframeCbs) {
          this._onframeCbs = [];
        }
        this._onframeCbs.push(cb);
      }
      return this;
    }
    /**
     * Add callback for animation end
     * @param cb
     */
    done(cb) {
      if (cb) {
        if (!this._doneCbs) {
          this._doneCbs = [];
        }
        this._doneCbs.push(cb);
      }
      return this;
    }
    aborted(cb) {
      if (cb) {
        if (!this._abortedCbs) {
          this._abortedCbs = [];
        }
        this._abortedCbs.push(cb);
      }
      return this;
    }
    getClip() {
      return this._clip;
    }
    getTrack(propName) {
      return this._tracks[propName];
    }
    getTracks() {
      return map(this._trackKeys, (key) => this._tracks[key]);
    }
    /**
     * Return true if animator is not available anymore.
     */
    stopTracks(propNames, forwardToLast) {
      if (!propNames.length || !this._clip) {
        return true;
      }
      const tracks = this._tracks;
      const tracksKeys = this._trackKeys;
      for (let i = 0; i < propNames.length; i++) {
        const track = tracks[propNames[i]];
        if (track && !track.isFinished()) {
          if (forwardToLast) {
            track.step(this._target, 1);
          } else if (this._started === 1) {
            track.step(this._target, 0);
          }
          track.setFinished();
        }
      }
      let allAborted = true;
      for (let i = 0; i < tracksKeys.length; i++) {
        if (!tracks[tracksKeys[i]].isFinished()) {
          allAborted = false;
          break;
        }
      }
      if (allAborted) {
        this._abortedCallback();
      }
      return allAborted;
    }
    /**
     * Save values of final state to target.
     * It is mainly used in state mangement. When state is switching during animation.
     * We need to save final state of animation to the normal state. Not interpolated value.
     *
     * @param target
     * @param trackKeys
     * @param firstOrLast If save first frame or last frame
     */
    saveTo(target, trackKeys, firstOrLast) {
      if (!target) {
        return;
      }
      trackKeys = trackKeys || this._trackKeys;
      for (let i = 0; i < trackKeys.length; i++) {
        const propName = trackKeys[i];
        const track = this._tracks[propName];
        if (!track || track.isFinished()) {
          continue;
        }
        const kfs = track.keyframes;
        const kf = kfs[firstOrLast ? 0 : kfs.length - 1];
        if (kf) {
          target[propName] = cloneValue(kf.rawValue);
        }
      }
    }
    // Change final value after animator has been started.
    // NOTE: Be careful to use it.
    __changeFinalValue(finalProps, trackKeys) {
      trackKeys = trackKeys || keys(finalProps);
      for (let i = 0; i < trackKeys.length; i++) {
        const propName = trackKeys[i];
        const track = this._tracks[propName];
        if (!track) {
          continue;
        }
        const kfs = track.keyframes;
        if (kfs.length > 1) {
          const lastKf = kfs.pop();
          track.addKeyframe(lastKf.time, finalProps[propName]);
          track.prepare(this._maxTime, track.getAdditiveTrack());
        }
      }
    }
  };

  // ../../../zrender/src/animation/Animation.ts
  function getTime() {
    return (/* @__PURE__ */ new Date()).getTime();
  }
  var Animation = class extends Eventful {
    constructor(opts) {
      super();
      this._running = false;
      this._time = 0;
      this._pausedTime = 0;
      this._pauseStart = 0;
      this._paused = false;
      opts = opts || {};
      this.stage = opts.stage || {};
    }
    /**
     * Add clip
     */
    addClip(clip) {
      if (clip.animation) {
        this.removeClip(clip);
      }
      if (!this._head) {
        this._head = this._tail = clip;
      } else {
        this._tail.next = clip;
        clip.prev = this._tail;
        clip.next = null;
        this._tail = clip;
      }
      clip.animation = this;
    }
    /**
     * Add animator
     */
    addAnimator(animator) {
      animator.animation = this;
      const clip = animator.getClip();
      if (clip) {
        this.addClip(clip);
      }
    }
    /**
     * Delete animation clip
     */
    removeClip(clip) {
      if (!clip.animation) {
        return;
      }
      const prev = clip.prev;
      const next = clip.next;
      if (prev) {
        prev.next = next;
      } else {
        this._head = next;
      }
      if (next) {
        next.prev = prev;
      } else {
        this._tail = prev;
      }
      clip.next = clip.prev = clip.animation = null;
    }
    /**
     * Delete animation clip
     */
    removeAnimator(animator) {
      const clip = animator.getClip();
      if (clip) {
        this.removeClip(clip);
      }
      animator.animation = null;
    }
    update(notTriggerFrameAndStageUpdate) {
      const time = getTime() - this._pausedTime;
      const delta = time - this._time;
      let clip = this._head;
      while (clip) {
        const nextClip = clip.next;
        let finished = clip.step(time, delta);
        if (finished) {
          clip.ondestroy();
          this.removeClip(clip);
          clip = nextClip;
        } else {
          clip = nextClip;
        }
      }
      this._time = time;
      if (!notTriggerFrameAndStageUpdate) {
        this.trigger("frame", delta);
        this.stage.update && this.stage.update();
      }
    }
    _startLoop() {
      const self2 = this;
      this._running = true;
      function step() {
        if (self2._running) {
          requestAnimationFrame_default(step);
          !self2._paused && self2.update();
        }
      }
      requestAnimationFrame_default(step);
    }
    /**
     * Start animation.
     */
    start() {
      if (this._running) {
        return;
      }
      this._time = getTime();
      this._pausedTime = 0;
      this._startLoop();
    }
    /**
     * Stop animation.
     */
    stop() {
      this._running = false;
    }
    /**
     * Pause animation.
     */
    pause() {
      if (!this._paused) {
        this._pauseStart = getTime();
        this._paused = true;
      }
    }
    /**
     * Resume animation.
     */
    resume() {
      if (this._paused) {
        this._pausedTime += getTime() - this._pauseStart;
        this._paused = false;
      }
    }
    /**
     * Clear animation.
     */
    clear() {
      let clip = this._head;
      while (clip) {
        let nextClip = clip.next;
        clip.prev = clip.next = clip.animation = null;
        clip = nextClip;
      }
      this._head = this._tail = null;
    }
    /**
     * Whether animation finished.
     */
    isFinished() {
      return this._head == null;
    }
    /**
     * Creat animator for a target, whose props can be animated.
     */
    // TODO Gap
    animate(target, options) {
      options = options || {};
      this.start();
      const animator = new Animator(
        target,
        options.loop
      );
      this.addAnimator(animator);
      return animator;
    }
  };

  // ../../../zrender/src/dom/HandlerProxy.ts
  var TOUCH_CLICK_DELAY = 300;
  var globalEventSupported = env_default.domSupported;
  var localNativeListenerNames = (function() {
    const mouseHandlerNames = [
      "click",
      "dblclick",
      "mousewheel",
      "wheel",
      "mouseout",
      "mouseup",
      "mousedown",
      "mousemove",
      "contextmenu"
    ];
    const touchHandlerNames = [
      "touchstart",
      "touchend",
      "touchmove"
    ];
    const pointerEventNameMap = {
      pointerdown: 1,
      pointerup: 1,
      pointermove: 1,
      pointerout: 1
    };
    const pointerHandlerNames = map(mouseHandlerNames, function(name) {
      const nm = name.replace("mouse", "pointer");
      return pointerEventNameMap.hasOwnProperty(nm) ? nm : name;
    });
    return {
      mouse: mouseHandlerNames,
      touch: touchHandlerNames,
      pointer: pointerHandlerNames
    };
  })();
  var globalNativeListenerNames = {
    mouse: ["mousemove", "mouseup"],
    pointer: ["pointermove", "pointerup"]
  };
  var wheelEventSupported = false;
  function isPointerFromTouch(event) {
    const pointerType = event.pointerType;
    return pointerType === "pen" || pointerType === "touch";
  }
  function setTouchTimer(scope) {
    scope.touching = true;
    if (scope.touchTimer != null) {
      clearTimeout(scope.touchTimer);
      scope.touchTimer = null;
    }
    scope.touchTimer = setTimeout(function() {
      scope.touching = false;
      scope.touchTimer = null;
    }, 700);
  }
  function markTouch(event) {
    event && (event.zrByTouch = true);
  }
  function normalizeGlobalEvent(instance, event) {
    return normalizeEvent(
      instance.dom,
      // TODO ANY TYPE
      new FakeGlobalEvent(instance, event),
      true
    );
  }
  function isLocalEl(instance, el) {
    let elTmp = el;
    let isLocal = false;
    while (elTmp && elTmp.nodeType !== 9 && !(isLocal = elTmp.domBelongToZr || elTmp !== el && elTmp === instance.painterRoot)) {
      elTmp = elTmp.parentNode;
    }
    return isLocal;
  }
  var FakeGlobalEvent = class {
    constructor(instance, event) {
      // we make the default methods on the event do nothing,
      // otherwise it is dangerous. See more details in
      // [DRAG_OUTSIDE] in `Handler.js`.
      this.stopPropagation = noop;
      this.stopImmediatePropagation = noop;
      this.preventDefault = noop;
      this.type = event.type;
      this.target = this.currentTarget = instance.dom;
      this.pointerType = event.pointerType;
      this.clientX = event.clientX;
      this.clientY = event.clientY;
    }
  };
  var localDOMHandlers = {
    mousedown(event) {
      event = normalizeEvent(this.dom, event);
      this.__mayPointerCapture = [event.zrX, event.zrY];
      this.trigger("mousedown", event);
    },
    mousemove(event) {
      event = normalizeEvent(this.dom, event);
      const downPoint = this.__mayPointerCapture;
      if (downPoint && (event.zrX !== downPoint[0] || event.zrY !== downPoint[1])) {
        this.__togglePointerCapture(true);
      }
      this.trigger("mousemove", event);
    },
    mouseup(event) {
      event = normalizeEvent(this.dom, event);
      this.__togglePointerCapture(false);
      this.trigger("mouseup", event);
    },
    mouseout(event) {
      event = normalizeEvent(this.dom, event);
      const element = event.toElement || event.relatedTarget;
      if (!isLocalEl(this, element)) {
        if (this.__pointerCapturing) {
          event.zrEventControl = "no_globalout";
        }
        this.trigger("mouseout", event);
      }
    },
    wheel(event) {
      wheelEventSupported = true;
      event = normalizeEvent(this.dom, event);
      this.trigger("mousewheel", event);
    },
    mousewheel(event) {
      if (wheelEventSupported) {
        return;
      }
      event = normalizeEvent(this.dom, event);
      this.trigger("mousewheel", event);
    },
    touchstart(event) {
      event = normalizeEvent(this.dom, event);
      markTouch(event);
      this.__lastTouchMoment = /* @__PURE__ */ new Date();
      this.handler.processGesture(event, "start");
      localDOMHandlers.mousemove.call(this, event);
      localDOMHandlers.mousedown.call(this, event);
    },
    touchmove(event) {
      event = normalizeEvent(this.dom, event);
      markTouch(event);
      this.handler.processGesture(event, "change");
      localDOMHandlers.mousemove.call(this, event);
    },
    touchend(event) {
      event = normalizeEvent(this.dom, event);
      markTouch(event);
      this.handler.processGesture(event, "end");
      localDOMHandlers.mouseup.call(this, event);
      if (+/* @__PURE__ */ new Date() - +this.__lastTouchMoment < TOUCH_CLICK_DELAY) {
        localDOMHandlers.click.call(this, event);
      }
    },
    pointerdown(event) {
      localDOMHandlers.mousedown.call(this, event);
    },
    pointermove(event) {
      if (!isPointerFromTouch(event)) {
        localDOMHandlers.mousemove.call(this, event);
      }
    },
    pointerup(event) {
      localDOMHandlers.mouseup.call(this, event);
    },
    pointerout(event) {
      if (!isPointerFromTouch(event)) {
        localDOMHandlers.mouseout.call(this, event);
      }
    }
  };
  each(["click", "dblclick", "contextmenu"], function(name) {
    localDOMHandlers[name] = function(event) {
      event = normalizeEvent(this.dom, event);
      this.trigger(name, event);
    };
  });
  var globalDOMHandlers = {
    pointermove: function(event) {
      if (!isPointerFromTouch(event)) {
        globalDOMHandlers.mousemove.call(this, event);
      }
    },
    pointerup: function(event) {
      globalDOMHandlers.mouseup.call(this, event);
    },
    mousemove: function(event) {
      this.trigger("mousemove", event);
    },
    mouseup: function(event) {
      const pointerCaptureReleasing = this.__pointerCapturing;
      this.__togglePointerCapture(false);
      this.trigger("mouseup", event);
      if (pointerCaptureReleasing) {
        event.zrEventControl = "only_globalout";
        this.trigger("mouseout", event);
      }
    }
  };
  function mountLocalDOMEventListeners(instance, scope) {
    const domHandlers = scope.domHandlers;
    if (env_default.pointerEventsSupported) {
      each(localNativeListenerNames.pointer, function(nativeEventName) {
        mountSingleDOMEventListener(scope, nativeEventName, function(event) {
          domHandlers[nativeEventName].call(instance, event);
        });
      });
    } else {
      if (env_default.touchEventsSupported) {
        each(localNativeListenerNames.touch, function(nativeEventName) {
          mountSingleDOMEventListener(scope, nativeEventName, function(event) {
            domHandlers[nativeEventName].call(instance, event);
            setTouchTimer(scope);
          });
        });
      }
      each(localNativeListenerNames.mouse, function(nativeEventName) {
        mountSingleDOMEventListener(scope, nativeEventName, function(event) {
          event = getNativeEvent(event);
          if (!scope.touching) {
            domHandlers[nativeEventName].call(instance, event);
          }
        });
      });
    }
  }
  function mountGlobalDOMEventListeners(instance, scope) {
    if (env_default.pointerEventsSupported) {
      each(globalNativeListenerNames.pointer, mount);
    } else if (!env_default.touchEventsSupported) {
      each(globalNativeListenerNames.mouse, mount);
    }
    function mount(nativeEventName) {
      function nativeEventListener(event) {
        event = getNativeEvent(event);
        if (!isLocalEl(instance, event.target)) {
          event = normalizeGlobalEvent(instance, event);
          scope.domHandlers[nativeEventName].call(instance, event);
        }
      }
      mountSingleDOMEventListener(
        scope,
        nativeEventName,
        nativeEventListener,
        { capture: true }
        // See [DRAG_OUTSIDE] in `Handler.js`
      );
    }
  }
  function mountSingleDOMEventListener(scope, nativeEventName, listener, opt) {
    scope.mounted[nativeEventName] = listener;
    scope.listenerOpts[nativeEventName] = opt;
    addEventListener(scope.domTarget, nativeEventName, listener, opt);
  }
  function unmountDOMEventListeners(scope) {
    const mounted = scope.mounted;
    for (let nativeEventName in mounted) {
      if (hasOwn(mounted, nativeEventName)) {
        removeEventListener(
          scope.domTarget,
          nativeEventName,
          mounted[nativeEventName],
          scope.listenerOpts[nativeEventName]
        );
      }
    }
    scope.mounted = {};
  }
  var DOMHandlerScope = class {
    constructor(domTarget, domHandlers) {
      // Key: eventName, value: mounted handler functions.
      // Used for unmount.
      this.mounted = {};
      this.listenerOpts = {};
      this.touching = false;
      this.domTarget = domTarget;
      this.domHandlers = domHandlers;
    }
  };
  var HandlerDomProxy = class extends Eventful {
    constructor(dom, painterRoot) {
      super();
      // See [DRAG_OUTSIDE] in `Handler.ts`.
      this.__pointerCapturing = false;
      this.dom = dom;
      this.painterRoot = painterRoot;
      this._localHandlerScope = new DOMHandlerScope(dom, localDOMHandlers);
      if (globalEventSupported) {
        this._globalHandlerScope = new DOMHandlerScope(document, globalDOMHandlers);
      }
      mountLocalDOMEventListeners(this, this._localHandlerScope);
    }
    dispose() {
      unmountDOMEventListeners(this._localHandlerScope);
      if (globalEventSupported) {
        unmountDOMEventListeners(this._globalHandlerScope);
      }
    }
    setCursor(cursorStyle) {
      this.dom.style && (this.dom.style.cursor = cursorStyle || "default");
    }
    /**
     * See [DRAG_OUTSIDE] in `Handler.js`.
     * @implement
     * @param isPointerCapturing Should never be `null`/`undefined`.
     *        `true`: start to capture pointer if it is not capturing.
     *        `false`: end the capture if it is capturing.
     */
    __togglePointerCapture(isPointerCapturing) {
      this.__mayPointerCapture = null;
      if (globalEventSupported && +this.__pointerCapturing ^ +isPointerCapturing) {
        this.__pointerCapturing = isPointerCapturing;
        const globalHandlerScope = this._globalHandlerScope;
        isPointerCapturing ? mountGlobalDOMEventListeners(this, globalHandlerScope) : unmountDOMEventListeners(globalHandlerScope);
      }
    }
  };

  // ../../../zrender/src/config.ts
  function getDevicePixelRatio() {
    let dpr = 1;
    if (env_default.hasGlobalWindow) {
      dpr = window.devicePixelRatio || window.screen && window.screen.deviceXDPI / window.screen.logicalXDPI || 1;
    }
    return dpr;
  }
  var DARK_MODE_THRESHOLD = 0.4;
  var DARK_LABEL_COLOR = "#333";
  var LIGHT_LABEL_COLOR = "#ccc";
  var LIGHTER_LABEL_COLOR = "#eee";

  // ../../../zrender/src/core/Transformable.ts
  var mIdentity = identity;
  var EPSILON4 = 5e-5;
  function isNotAroundZero2(val) {
    return val > EPSILON4 || val < -EPSILON4;
  }
  var scaleTmp = [];
  var tmpTransform = [];
  var originTransform = create2();
  var abs = Math.abs;
  var Transformable = class _Transformable {
    /**
     * Get computed local transform
     */
    getLocalTransform(m2) {
      return transformableGetLocalTransform(this, m2);
    }
    /**
     * Set position from array
     */
    setPosition(arr) {
      this.x = arr[0];
      this.y = arr[1];
    }
    /**
     * Set scale from array
     */
    setScale(arr) {
      this.scaleX = arr[0];
      this.scaleY = arr[1];
    }
    /**
     * Set skew from array
     */
    setSkew(arr) {
      this.skewX = arr[0];
      this.skewY = arr[1];
    }
    /**
     * Set origin from array
     */
    setOrigin(arr) {
      this.originX = arr[0];
      this.originY = arr[1];
    }
    /**
     * If needs to compute transform
     */
    needLocalTransform() {
      return isNotAroundZero2(this.rotation) || isNotAroundZero2(this.x) || isNotAroundZero2(this.y) || isNotAroundZero2(this.scaleX - 1) || isNotAroundZero2(this.scaleY - 1) || isNotAroundZero2(this.skewX) || isNotAroundZero2(this.skewY);
    }
    /**
     * Update global transform
     */
    updateTransform() {
      const parentTransform = this.parent && this.parent.transform;
      const needLocalTransform = this.needLocalTransform();
      let m2 = this.transform;
      if (!(needLocalTransform || parentTransform)) {
        if (m2) {
          mIdentity(m2);
          this.invTransform = null;
        }
        return;
      }
      m2 = m2 || create2();
      if (needLocalTransform) {
        this.getLocalTransform(m2);
      } else {
        mIdentity(m2);
      }
      if (parentTransform) {
        if (needLocalTransform) {
          mul2(m2, parentTransform, m2);
        } else {
          copy2(m2, parentTransform);
        }
      }
      this.transform = m2;
      this._resolveGlobalScaleRatio(m2);
      this.invTransform = this.invTransform || create2();
      invert(this.invTransform, m2);
    }
    _resolveGlobalScaleRatio(m2) {
      const globalScaleRatio = this.globalScaleRatio;
      if (globalScaleRatio != null && globalScaleRatio !== 1) {
        this.getGlobalScale(scaleTmp);
        const relX = scaleTmp[0] < 0 ? -1 : 1;
        const relY = scaleTmp[1] < 0 ? -1 : 1;
        const sx = ((scaleTmp[0] - relX) * globalScaleRatio + relX) / scaleTmp[0] || 0;
        const sy = ((scaleTmp[1] - relY) * globalScaleRatio + relY) / scaleTmp[1] || 0;
        m2[0] *= sx;
        m2[1] *= sx;
        m2[2] *= sy;
        m2[3] *= sy;
      }
    }
    /**
     * Get computed global transform
     * NOTE: this method will force update transform on all ancestors.
     * Please be aware of the potential performance cost.
     */
    getComputedTransform() {
      let transformNode = this;
      const ancestors = [];
      while (transformNode) {
        ancestors.push(transformNode);
        transformNode = transformNode.parent;
      }
      while (transformNode = ancestors.pop()) {
        transformNode.updateTransform();
      }
      return this.transform;
    }
    setLocalTransform(m2) {
      if (!m2) {
        return;
      }
      let sx = m2[0] * m2[0] + m2[1] * m2[1];
      let sy = m2[2] * m2[2] + m2[3] * m2[3];
      const rotation = Math.atan2(m2[1], m2[0]);
      const shearX = Math.PI / 2 + rotation - Math.atan2(m2[3], m2[2]);
      sy = Math.sqrt(sy) * Math.cos(shearX);
      sx = Math.sqrt(sx);
      this.skewX = shearX;
      this.skewY = 0;
      this.rotation = -rotation;
      this.x = +m2[4];
      this.y = +m2[5];
      this.scaleX = sx;
      this.scaleY = sy;
      this.originX = 0;
      this.originY = 0;
    }
    /**
     * 分解`transform`矩阵到`position`, `rotation`, `scale`
     */
    decomposeTransform() {
      if (!this.transform) {
        return;
      }
      const parent = this.parent;
      let m2 = this.transform;
      if (parent && parent.transform) {
        parent.invTransform = parent.invTransform || create2();
        mul2(tmpTransform, parent.invTransform, m2);
        m2 = tmpTransform;
      }
      const ox = this.originX;
      const oy = this.originY;
      if (ox || oy) {
        originTransform[4] = ox;
        originTransform[5] = oy;
        mul2(tmpTransform, m2, originTransform);
        tmpTransform[4] -= ox;
        tmpTransform[5] -= oy;
        m2 = tmpTransform;
      }
      this.setLocalTransform(m2);
    }
    /**
     * Get global scale
     */
    getGlobalScale(out2) {
      const m2 = this.transform;
      out2 = out2 || [];
      if (!m2) {
        out2[0] = 1;
        out2[1] = 1;
        return out2;
      }
      out2[0] = Math.sqrt(m2[0] * m2[0] + m2[1] * m2[1]);
      out2[1] = Math.sqrt(m2[2] * m2[2] + m2[3] * m2[3]);
      if (m2[0] < 0) {
        out2[0] = -out2[0];
      }
      if (m2[3] < 0) {
        out2[1] = -out2[1];
      }
      return out2;
    }
    /**
     * 变换坐标位置到 shape 的局部坐标空间
     */
    transformCoordToLocal(x, y) {
      const v2 = [x, y];
      const invTransform = this.invTransform;
      if (invTransform) {
        applyTransform(v2, v2, invTransform);
      }
      return v2;
    }
    /**
     * 变换局部坐标位置到全局坐标空间
     */
    transformCoordToGlobal(x, y) {
      const v2 = [x, y];
      const transform = this.transform;
      if (transform) {
        applyTransform(v2, v2, transform);
      }
      return v2;
    }
    getLineScale() {
      const m2 = this.transform;
      return m2 && abs(m2[0] - 1) > 1e-10 && abs(m2[3] - 1) > 1e-10 ? Math.sqrt(abs(m2[0] * m2[3] - m2[2] * m2[1])) : 1;
    }
    copyTransform(source) {
      copyTransform(this, source);
    }
    static getLocalTransform(target, m2) {
      m2 = m2 || [];
      const ox = target.originX || 0;
      const oy = target.originY || 0;
      const sx = target.scaleX;
      const sy = target.scaleY;
      const ax = target.anchorX;
      const ay = target.anchorY;
      const rotation = target.rotation || 0;
      const x = target.x;
      const y = target.y;
      const skewX = target.skewX ? Math.tan(target.skewX) : 0;
      const skewY = target.skewY ? Math.tan(-target.skewY) : 0;
      if (ox || oy || ax || ay) {
        const dx = ox + ax;
        const dy = oy + ay;
        m2[4] = -dx * sx - skewX * dy * sy;
        m2[5] = -dy * sy - skewY * dx * sx;
      } else {
        m2[4] = m2[5] = 0;
      }
      m2[0] = sx;
      m2[3] = sy;
      m2[1] = skewY * sx;
      m2[2] = skewX * sy;
      rotation && rotate(m2, m2, rotation);
      m2[4] += ox + x;
      m2[5] += oy + y;
      return m2;
    }
    static {
      this.initDefaultProps = (function() {
        const proto = _Transformable.prototype;
        proto.scaleX = proto.scaleY = proto.globalScaleRatio = 1;
        proto.x = proto.y = proto.originX = proto.originY = proto.skewX = proto.skewY = proto.rotation = proto.anchorX = proto.anchorY = 0;
      })();
    }
  };
  var transformableGetLocalTransform = Transformable.getLocalTransform;
  var TRANSFORMABLE_PROPS = [
    "x",
    "y",
    "originX",
    "originY",
    "anchorX",
    "anchorY",
    "rotation",
    "scaleX",
    "scaleY",
    "skewX",
    "skewY"
  ];
  function copyTransform(target, source) {
    return assignProps(target, source, TRANSFORMABLE_PROPS);
  }
  var Transformable_default = Transformable;

  // ../../../zrender/src/contain/text.ts
  function ensureFontMeasureInfo(font) {
    if (!_fontMeasureInfoCache) {
      _fontMeasureInfoCache = new LRU(100);
    }
    font = font || DEFAULT_FONT;
    let measureInfo = _fontMeasureInfoCache.get(font);
    if (!measureInfo) {
      measureInfo = {
        font,
        strWidthCache: new LRU(500),
        asciiWidthMap: null,
        // Init lazily for performance.
        asciiWidthMapTried: false,
        // FIXME
        // Other languages?
        // FIXME
        // Consider proportional font?
        stWideCharWidth: platformApi.measureText("\u56FD", font).width,
        asciiCharWidth: platformApi.measureText("a", font).width
      };
      _fontMeasureInfoCache.put(font, measureInfo);
    }
    return measureInfo;
  }
  var _fontMeasureInfoCache;
  function tryCreateASCIIWidthMap(font) {
    if (_getASCIIWidthMapLongCount >= GET_ASCII_WIDTH_LONG_COUNT_MAX) {
      return;
    }
    font = font || DEFAULT_FONT;
    const asciiWidthMap = [];
    const start2 = +/* @__PURE__ */ new Date();
    for (let code = 0; code <= 127; code++) {
      asciiWidthMap[code] = platformApi.measureText(String.fromCharCode(code), font).width;
    }
    const cost = +/* @__PURE__ */ new Date() - start2;
    if (cost > 16) {
      _getASCIIWidthMapLongCount = GET_ASCII_WIDTH_LONG_COUNT_MAX;
    } else if (cost > 2) {
      _getASCIIWidthMapLongCount++;
    }
    return asciiWidthMap;
  }
  var _getASCIIWidthMapLongCount = 0;
  var GET_ASCII_WIDTH_LONG_COUNT_MAX = 5;
  function measureCharWidth(fontMeasureInfo, charCode) {
    if (!fontMeasureInfo.asciiWidthMapTried) {
      fontMeasureInfo.asciiWidthMap = tryCreateASCIIWidthMap(fontMeasureInfo.font);
      fontMeasureInfo.asciiWidthMapTried = true;
    }
    return 0 <= charCode && charCode <= 127 ? fontMeasureInfo.asciiWidthMap != null ? fontMeasureInfo.asciiWidthMap[charCode] : fontMeasureInfo.asciiCharWidth : fontMeasureInfo.stWideCharWidth;
  }
  function measureWidth(fontMeasureInfo, text) {
    const strWidthCache = fontMeasureInfo.strWidthCache;
    let width = strWidthCache.get(text);
    if (width == null) {
      width = platformApi.measureText(text, fontMeasureInfo.font).width;
      strWidthCache.put(text, width);
    }
    return width;
  }
  function adjustTextX(x, width, textAlign, inverse) {
    if (textAlign === "right") {
      !inverse ? x -= width : x += width;
    } else if (textAlign === "center") {
      !inverse ? x -= width / 2 : x += width / 2;
    }
    return x;
  }
  function adjustTextY2(y, height, verticalAlign, inverse) {
    if (verticalAlign === "middle") {
      !inverse ? y -= height / 2 : y += height / 2;
    } else if (verticalAlign === "bottom") {
      !inverse ? y -= height : y += height;
    }
    return y;
  }
  function getLineHeight(font) {
    return ensureFontMeasureInfo(font).stWideCharWidth;
  }
  function parsePercent(value, maxValue) {
    if (typeof value === "string") {
      if (value.lastIndexOf("%") >= 0) {
        return parseFloat(value) / 100 * maxValue;
      }
      return parseFloat(value);
    }
    return value;
  }
  function calculateTextPosition(out2, opts, rect) {
    const textPosition = opts.position || "inside";
    const distance2 = opts.distance != null ? opts.distance : 5;
    const height = rect.height;
    const width = rect.width;
    const halfHeight = height / 2;
    let x = rect.x;
    let y = rect.y;
    let textAlign = "left";
    let textVerticalAlign = "top";
    if (textPosition instanceof Array) {
      x += parsePercent(textPosition[0], rect.width);
      y += parsePercent(textPosition[1], rect.height);
      textAlign = null;
      textVerticalAlign = null;
    } else {
      switch (textPosition) {
        case "left":
          x -= distance2;
          y += halfHeight;
          textAlign = "right";
          textVerticalAlign = "middle";
          break;
        case "right":
          x += distance2 + width;
          y += halfHeight;
          textVerticalAlign = "middle";
          break;
        case "top":
          x += width / 2;
          y -= distance2;
          textAlign = "center";
          textVerticalAlign = "bottom";
          break;
        case "bottom":
          x += width / 2;
          y += height + distance2;
          textAlign = "center";
          break;
        case "inside":
          x += width / 2;
          y += halfHeight;
          textAlign = "center";
          textVerticalAlign = "middle";
          break;
        case "insideLeft":
          x += distance2;
          y += halfHeight;
          textVerticalAlign = "middle";
          break;
        case "insideRight":
          x += width - distance2;
          y += halfHeight;
          textAlign = "right";
          textVerticalAlign = "middle";
          break;
        case "insideTop":
          x += width / 2;
          y += distance2;
          textAlign = "center";
          break;
        case "insideBottom":
          x += width / 2;
          y += height - distance2;
          textAlign = "center";
          textVerticalAlign = "bottom";
          break;
        case "insideTopLeft":
          x += distance2;
          y += distance2;
          break;
        case "insideTopRight":
          x += width - distance2;
          y += distance2;
          textAlign = "right";
          break;
        case "insideBottomLeft":
          x += distance2;
          y += height - distance2;
          textVerticalAlign = "bottom";
          break;
        case "insideBottomRight":
          x += width - distance2;
          y += height - distance2;
          textAlign = "right";
          textVerticalAlign = "bottom";
          break;
      }
    }
    out2 = out2 || {};
    out2.x = x;
    out2.y = y;
    out2.align = textAlign;
    out2.verticalAlign = textVerticalAlign;
    return out2;
  }

  // ../../../zrender/src/Element.ts
  var PRESERVED_NORMAL_STATE = "__zr_normal__";
  var PRIMARY_STATES_KEYS = TRANSFORMABLE_PROPS.concat(["ignore"]);
  var DEFAULT_ANIMATABLE_MAP = reduce(TRANSFORMABLE_PROPS, (obj, key) => {
    obj[key] = true;
    return obj;
  }, { ignore: false });
  var tmpTextPosCalcRes = {};
  var tmpBoundingRect = new BoundingRect_default(0, 0, 0, 0);
  var tmpInnerTextTrans = [];
  var IN_HOVER_LAYER_KIND_NO = 0;
  var IN_HOVER_LAYER_KIND_ONLY_STYLE_CHANGE = 1;
  var Element = class _Element {
    constructor(props) {
      this.id = guid();
      this.animators = [];
      this.currentStates = [];
      /**
       * Store of element state.
       * '__normal__' key is preserved for default properties.
       */
      this.states = {};
      this._init(props);
    }
    _init(props) {
      this.attr(props);
    }
    /**
     * Drift element
     * @param {number} dx dx on the global space
     * @param {number} dy dy on the global space
     */
    drift(dx, dy, e2) {
      switch (this.draggable) {
        case "horizontal":
          dy = 0;
          break;
        case "vertical":
          dx = 0;
          break;
      }
      let m2 = this.transform;
      if (!m2) {
        m2 = this.transform = [1, 0, 0, 1, 0, 0];
      }
      m2[4] += dx;
      m2[5] += dy;
      this.decomposeTransform();
      this.markRedraw();
    }
    /**
     * Hook before update
     */
    beforeUpdate() {
    }
    /**
     * Hook after update
     */
    afterUpdate() {
    }
    /**
     * Update each frame
     */
    update() {
      this.updateTransform();
      if (this.__dirty) {
        this.updateInnerText();
      }
    }
    updateInnerText(forceUpdate) {
      const textEl = this._textContent;
      if (textEl && (!textEl.ignore || forceUpdate)) {
        if (!this.textConfig) {
          this.textConfig = {};
        }
        const textConfig = this.textConfig;
        const isLocal = textConfig.local;
        const innerTransformable = textEl.innerTransformable;
        let textAlign;
        let textVerticalAlign;
        let textStyleChanged = false;
        innerTransformable.parent = isLocal ? this : null;
        let innerOrigin = false;
        innerTransformable.copyTransform(textEl);
        const hasPosition = textConfig.position != null;
        const autoOverflowArea = textConfig.autoOverflowArea;
        let layoutRect;
        if (autoOverflowArea || hasPosition) {
          layoutRect = tmpBoundingRect;
          if (textConfig.layoutRect) {
            layoutRect.copy(textConfig.layoutRect);
          } else {
            layoutRect.copy(this.getBoundingRect());
          }
          if (!isLocal) {
            layoutRect.applyTransform(this.transform);
          }
        }
        if (hasPosition) {
          if (this.calculateTextPosition) {
            this.calculateTextPosition(tmpTextPosCalcRes, textConfig, layoutRect);
          } else {
            calculateTextPosition(tmpTextPosCalcRes, textConfig, layoutRect);
          }
          innerTransformable.x = tmpTextPosCalcRes.x;
          innerTransformable.y = tmpTextPosCalcRes.y;
          textAlign = tmpTextPosCalcRes.align;
          textVerticalAlign = tmpTextPosCalcRes.verticalAlign;
          const textOrigin = textConfig.origin;
          if (textOrigin && textConfig.rotation != null) {
            let relOriginX;
            let relOriginY;
            if (textOrigin === "center") {
              relOriginX = layoutRect.width * 0.5;
              relOriginY = layoutRect.height * 0.5;
            } else {
              relOriginX = parsePercent(textOrigin[0], layoutRect.width);
              relOriginY = parsePercent(textOrigin[1], layoutRect.height);
            }
            innerOrigin = true;
            innerTransformable.originX = -innerTransformable.x + relOriginX + (isLocal ? 0 : layoutRect.x);
            innerTransformable.originY = -innerTransformable.y + relOriginY + (isLocal ? 0 : layoutRect.y);
          }
        }
        if (textConfig.rotation != null) {
          innerTransformable.rotation = textConfig.rotation;
        }
        const textOffset = textConfig.offset;
        if (textOffset) {
          innerTransformable.x += textOffset[0];
          innerTransformable.y += textOffset[1];
          if (!innerOrigin) {
            innerTransformable.originX = -textOffset[0];
            innerTransformable.originY = -textOffset[1];
          }
        }
        const innerTextDefaultStyle = this._innerTextDefaultStyle || (this._innerTextDefaultStyle = {});
        if (autoOverflowArea) {
          const overflowRect = innerTextDefaultStyle.overflowRect = innerTextDefaultStyle.overflowRect || new BoundingRect_default(0, 0, 0, 0);
          innerTransformable.getLocalTransform(tmpInnerTextTrans);
          invert(tmpInnerTextTrans, tmpInnerTextTrans);
          BoundingRect_default.copy(overflowRect, layoutRect);
          overflowRect.applyTransform(tmpInnerTextTrans);
        } else {
          innerTextDefaultStyle.overflowRect = null;
        }
        const isInside = textConfig.inside == null ? typeof textConfig.position === "string" && textConfig.position.indexOf("inside") >= 0 : textConfig.inside;
        let textFill;
        let textStroke;
        let autoStroke;
        if (isInside && this.canBeInsideText()) {
          textFill = textConfig.insideFill;
          textStroke = textConfig.insideStroke;
          if (textFill == null || textFill === "auto") {
            textFill = this.getInsideTextFill();
          }
          if (textStroke == null || textStroke === "auto") {
            textStroke = this.getInsideTextStroke(textFill);
            autoStroke = true;
          }
        } else {
          textFill = textConfig.outsideFill;
          textStroke = textConfig.outsideStroke;
          if (textFill == null || textFill === "auto") {
            textFill = this.getOutsideFill();
          }
          if (textStroke == null || textStroke === "auto") {
            textStroke = this.getOutsideStroke(textFill);
            autoStroke = true;
          }
        }
        textFill = textFill || "#000";
        if (textFill !== innerTextDefaultStyle.fill || textStroke !== innerTextDefaultStyle.stroke || autoStroke !== innerTextDefaultStyle.autoStroke || textAlign !== innerTextDefaultStyle.align || textVerticalAlign !== innerTextDefaultStyle.verticalAlign) {
          textStyleChanged = true;
          innerTextDefaultStyle.fill = textFill;
          innerTextDefaultStyle.stroke = textStroke;
          innerTextDefaultStyle.autoStroke = autoStroke;
          innerTextDefaultStyle.align = textAlign;
          innerTextDefaultStyle.verticalAlign = textVerticalAlign;
          textEl.setDefaultTextStyle(innerTextDefaultStyle);
        }
        textEl.__dirty |= REDRAW_BIT;
        if (textStyleChanged) {
          textEl.dirtyStyle(true);
        }
      }
    }
    canBeInsideText() {
      return true;
    }
    getInsideTextFill() {
      return "#fff";
    }
    getInsideTextStroke(textFill) {
      return "#000";
    }
    getOutsideFill() {
      return this.__zr && this.__zr.isDarkMode() ? LIGHT_LABEL_COLOR : DARK_LABEL_COLOR;
    }
    getOutsideStroke(textFill) {
      const backgroundColor = this.__zr && this.__zr.getBackgroundColor();
      let colorArr = typeof backgroundColor === "string" && parse(backgroundColor);
      if (!colorArr) {
        colorArr = [255, 255, 255, 1];
      }
      const alpha = colorArr[3];
      const isDark = this.__zr.isDarkMode();
      for (let i = 0; i < 3; i++) {
        colorArr[i] = colorArr[i] * alpha + (isDark ? 0 : 255) * (1 - alpha);
      }
      colorArr[3] = 1;
      return stringify(colorArr, "rgba");
    }
    traverse(cb, context) {
    }
    attrKV(key, value) {
      if (key === "textConfig") {
        this.setTextConfig(value);
      } else if (key === "textContent") {
        this.setTextContent(value);
      } else if (key === "clipPath") {
        this.setClipPath(value);
      } else if (key === "extra") {
        this.extra = this.extra || {};
        extend(this.extra, value);
      } else if (notProtoKey(key)) {
        this[key] = value;
      }
    }
    /**
     * Hide the element
     */
    hide() {
      this.ignore = true;
      this.markRedraw();
    }
    /**
     * Show the element
     */
    show() {
      this.ignore = false;
      this.markRedraw();
    }
    attr(keyOrObj, value) {
      if (typeof keyOrObj === "string") {
        this.attrKV(keyOrObj, value);
      } else if (isObject(keyOrObj)) {
        let obj = keyOrObj;
        let keysArr = keys(obj);
        for (let i = 0; i < keysArr.length; i++) {
          let key = keysArr[i];
          this.attrKV(key, keyOrObj[key]);
        }
      }
      this.markRedraw();
      return this;
    }
    // Save current state to normal
    saveCurrentToNormalState(toState) {
      this._innerSaveToNormal(toState);
      const normalState = this._normalState;
      for (let i = 0; i < this.animators.length; i++) {
        const animator = this.animators[i];
        const fromStateTransition = animator.__fromStateTransition;
        if (animator.getLoop() || fromStateTransition && fromStateTransition !== PRESERVED_NORMAL_STATE) {
          continue;
        }
        const targetName = animator.targetName;
        const target = targetName ? normalState[targetName] : normalState;
        animator.saveTo(target);
      }
    }
    _innerSaveToNormal(toState) {
      let normalState = this._normalState;
      if (!normalState) {
        normalState = this._normalState = {};
      }
      if (toState.textConfig && !normalState.textConfig) {
        normalState.textConfig = this.textConfig;
      }
      this._savePrimaryToNormal(toState, normalState, PRIMARY_STATES_KEYS);
    }
    _savePrimaryToNormal(toState, normalState, primaryKeys) {
      for (let i = 0; i < primaryKeys.length; i++) {
        let key = primaryKeys[i];
        if (toState[key] != null && !hasOwn(normalState, key)) {
          normalState[key] = this[key];
        }
      }
    }
    /**
     * If has any state.
     */
    hasState() {
      return this.currentStates.length > 0;
    }
    /**
     * Get state object
     */
    getState(name) {
      return this.states[name];
    }
    /**
     * Ensure state exists. If not, will create one and return.
     */
    ensureState(name) {
      const states = this.states;
      if (!states[name]) {
        states[name] = {};
      }
      return states[name];
    }
    /**
     * Clear all states.
     */
    clearStates(noAnimation) {
      this.useState(PRESERVED_NORMAL_STATE, false, noAnimation);
    }
    /**
     * Use state. State is a collection of properties.
     * Will return current state object if state exists and stateName has been changed.
     *
     * @param stateName State name to be switched to
     * @param keepCurrentState If keep current states.
     *      If not, it will inherit from the normal state.
     */
    useState(stateName, keepCurrentStates, noAnimation, forceUseHoverLayer) {
      const toNormalState = stateName === PRESERVED_NORMAL_STATE;
      const hasStates = this.hasState();
      if (!hasStates && toNormalState) {
        return;
      }
      const currentStates = this.currentStates;
      const animationCfg = this.stateTransition;
      if (indexOf(currentStates, stateName) >= 0 && (keepCurrentStates || currentStates.length === 1)) {
        return;
      }
      let state;
      if (this.stateProxy && !toNormalState) {
        state = this.stateProxy(stateName);
      }
      if (!state) {
        state = this.states && this.states[stateName];
      }
      if (!state && !toNormalState) {
        logError(`State ${stateName} not exists.`);
        return;
      }
      if (!toNormalState) {
        this.saveCurrentToNormalState(state);
      }
      const textContent = this._textContent;
      const useHoverLayer = shouldUseHoverLayer(this, textContent, state, forceUseHoverLayer);
      if (useHoverLayer && !this.__inHover) {
        this.__inHover = useHoverLayer;
      }
      this._applyStateObj(
        stateName,
        state,
        this._normalState,
        keepCurrentStates,
        canTransition(this, noAnimation, animationCfg),
        animationCfg
      );
      const textGuide = this._textGuide;
      if (textContent) {
        textContent.useState(stateName, keepCurrentStates, noAnimation, !!useHoverLayer);
      }
      if (textGuide) {
        textGuide.useState(stateName, keepCurrentStates, noAnimation, !!useHoverLayer);
      }
      if (toNormalState) {
        this.currentStates = [];
        this._normalState = {};
      } else {
        if (!keepCurrentStates) {
          this.currentStates = [stateName];
        } else {
          this.currentStates.push(stateName);
        }
      }
      this._updateAnimationTargets();
      this.markRedraw();
      if (!useHoverLayer && this.__inHover) {
        this.__inHover = IN_HOVER_LAYER_KIND_NO;
        this.__dirty &= ~REDRAW_BIT;
      }
      return state;
    }
    /**
     * Apply multiple states.
     * @param states States list.
     */
    useStates(states, noAnimation, forceUseHoverLayer) {
      if (!states.length) {
        this.clearStates();
      } else {
        const stateObjects = [];
        const currentStates = this.currentStates;
        const len2 = states.length;
        let notChange = len2 === currentStates.length;
        if (notChange) {
          for (let i = 0; i < len2; i++) {
            if (states[i] !== currentStates[i]) {
              notChange = false;
              break;
            }
          }
        }
        if (notChange) {
          return;
        }
        for (let i = 0; i < len2; i++) {
          const stateName = states[i];
          let stateObj;
          if (this.stateProxy) {
            stateObj = this.stateProxy(stateName, states);
          }
          if (!stateObj) {
            stateObj = this.states[stateName];
          }
          if (stateObj) {
            stateObjects.push(stateObj);
          }
        }
        const lastStateObj = stateObjects[len2 - 1];
        const textContent = this._textContent;
        const useHoverLayer = shouldUseHoverLayer(this, textContent, lastStateObj, forceUseHoverLayer);
        if (useHoverLayer && !this.__inHover) {
          this.__inHover = useHoverLayer;
        }
        const mergedState = this._mergeStates(stateObjects);
        const animationCfg = this.stateTransition;
        this.saveCurrentToNormalState(mergedState);
        this._applyStateObj(
          states.join(","),
          mergedState,
          this._normalState,
          false,
          canTransition(this, noAnimation, animationCfg),
          animationCfg
        );
        const textGuide = this._textGuide;
        if (textContent) {
          textContent.useStates(states, noAnimation, !!useHoverLayer);
        }
        if (textGuide) {
          textGuide.useStates(states, noAnimation, !!useHoverLayer);
        }
        this._updateAnimationTargets();
        this.currentStates = states.slice();
        this.markRedraw();
        if (!useHoverLayer && this.__inHover) {
          this.__inHover = IN_HOVER_LAYER_KIND_NO;
          this.__dirty &= ~REDRAW_BIT;
        }
      }
    }
    /**
     * Return if el.silent or any ancestor element has silent true.
     */
    isSilent() {
      let el = this;
      while (el) {
        if (el.silent) {
          return true;
        }
        const hostEl = el.__hostTarget;
        el = hostEl ? el.ignoreHostSilent ? null : hostEl : el.parent;
      }
      return false;
    }
    /**
     * Update animation targets when reference is changed.
     */
    _updateAnimationTargets() {
      for (let i = 0; i < this.animators.length; i++) {
        const animator = this.animators[i];
        if (animator.targetName) {
          animator.changeTarget(this[animator.targetName]);
        }
      }
    }
    /**
     * Remove state
     * @param state State to remove
     */
    removeState(state) {
      const idx = indexOf(this.currentStates, state);
      if (idx >= 0) {
        const currentStates = this.currentStates.slice();
        currentStates.splice(idx, 1);
        this.useStates(currentStates);
      }
    }
    /**
     * Replace exists state.
     * @param oldState
     * @param newState
     * @param forceAdd If still add when even if replaced target not exists.
     */
    replaceState(oldState, newState, forceAdd) {
      const currentStates = this.currentStates.slice();
      const idx = indexOf(currentStates, oldState);
      const newStateExists = indexOf(currentStates, newState) >= 0;
      if (idx >= 0) {
        if (!newStateExists) {
          currentStates[idx] = newState;
        } else {
          currentStates.splice(idx, 1);
        }
      } else if (forceAdd && !newStateExists) {
        currentStates.push(newState);
      }
      this.useStates(currentStates);
    }
    /**
     * Toogle state.
     */
    toggleState(state, enable) {
      if (enable) {
        this.useState(state, true);
      } else {
        this.removeState(state);
      }
    }
    _mergeStates(states) {
      const mergedState = {};
      let mergedTextConfig;
      for (let i = 0; i < states.length; i++) {
        const state = states[i];
        extend(mergedState, state);
        if (state.textConfig) {
          mergedTextConfig = mergedTextConfig || {};
          extend(mergedTextConfig, state.textConfig);
        }
      }
      if (mergedTextConfig) {
        mergedState.textConfig = mergedTextConfig;
      }
      return mergedState;
    }
    _applyStateObj(stateName, state, normalState, keepCurrentStates, transition, animationCfg) {
      if (this.__inHover === IN_HOVER_LAYER_KIND_ONLY_STYLE_CHANGE) {
        return;
      }
      const needsRestoreToNormal = !(state && keepCurrentStates);
      if (state && state.textConfig) {
        this.textConfig = extend(
          {},
          keepCurrentStates ? this.textConfig : normalState.textConfig
        );
        extend(this.textConfig, state.textConfig);
      } else if (needsRestoreToNormal) {
        if (normalState.textConfig) {
          this.textConfig = normalState.textConfig;
        }
      }
      const transitionTarget = {};
      let hasTransition = false;
      for (let i = 0; i < PRIMARY_STATES_KEYS.length; i++) {
        const key = PRIMARY_STATES_KEYS[i];
        const propNeedsTransition = transition && DEFAULT_ANIMATABLE_MAP[key];
        if (state && state[key] != null) {
          if (propNeedsTransition) {
            hasTransition = true;
            transitionTarget[key] = state[key];
          } else {
            this[key] = state[key];
          }
        } else if (needsRestoreToNormal) {
          if (normalState[key] != null) {
            if (propNeedsTransition) {
              hasTransition = true;
              transitionTarget[key] = normalState[key];
            } else {
              this[key] = normalState[key];
            }
          }
        }
      }
      if (!transition) {
        for (let i = 0; i < this.animators.length; i++) {
          const animator = this.animators[i];
          const targetName = animator.targetName;
          if (!animator.getLoop()) {
            animator.__changeFinalValue(
              targetName ? (state || normalState)[targetName] : state || normalState
            );
          }
        }
      }
      if (hasTransition) {
        this._transitionState(
          stateName,
          transitionTarget,
          animationCfg
        );
      }
    }
    /**
     * Component is some elements attached on this element for specific purpose.
     * Like clipPath, textContent
     */
    _attachComponent(componentEl) {
      if (componentEl.__zr && !componentEl.__hostTarget) {
        if (false) {
          throw new Error("Text element has been added to zrender.");
        }
        return;
      }
      if (componentEl === this) {
        if (false) {
          throw new Error("Recursive component attachment.");
        }
        return;
      }
      const zr = this.__zr;
      if (zr) {
        componentEl.addSelfToZr(zr);
      }
      componentEl.__zr = zr;
      componentEl.__hostTarget = this;
    }
    _detachComponent(componentEl) {
      if (componentEl.__zr) {
        componentEl.removeSelfFromZr(componentEl.__zr);
      }
      componentEl.__zr = null;
      componentEl.__hostTarget = null;
    }
    /**
     * Get clip path
     */
    getClipPath() {
      return this._clipPath;
    }
    /**
     * Set clip path
     *
     * clipPath can't be shared between two elements.
     */
    setClipPath(clipPath) {
      if (this._clipPath && this._clipPath !== clipPath) {
        this.removeClipPath();
      }
      this._attachComponent(clipPath);
      this._clipPath = clipPath;
      this.markRedraw();
    }
    /**
     * Remove clip path
     */
    removeClipPath() {
      const clipPath = this._clipPath;
      if (clipPath) {
        this._detachComponent(clipPath);
        this._clipPath = null;
        this.markRedraw();
      }
    }
    /**
     * Get attached text content.
     */
    getTextContent() {
      return this._textContent;
    }
    /**
     * Attach text on element
     */
    setTextContent(textEl) {
      const previousTextContent = this._textContent;
      if (previousTextContent === textEl) {
        return;
      }
      if (previousTextContent && previousTextContent !== textEl) {
        this.removeTextContent();
      }
      if (false) {
        if (textEl.__zr && !textEl.__hostTarget) {
          throw new Error("Text element has been added to zrender.");
        }
      }
      textEl.innerTransformable = new Transformable_default();
      this._attachComponent(textEl);
      this._textContent = textEl;
      this.markRedraw();
    }
    /**
     * Set layout of attached text. Will merge with the previous.
     */
    setTextConfig(cfg) {
      if (!this.textConfig) {
        this.textConfig = {};
      }
      extend(this.textConfig, cfg);
      this.markRedraw();
    }
    /**
     * Remove text config
     */
    removeTextConfig() {
      this.textConfig = null;
      this.markRedraw();
    }
    /**
     * Remove attached text element.
     */
    removeTextContent() {
      const textEl = this._textContent;
      if (textEl) {
        textEl.innerTransformable = null;
        this._detachComponent(textEl);
        this._textContent = null;
        this._innerTextDefaultStyle = null;
        this.markRedraw();
      }
    }
    getTextGuideLine() {
      return this._textGuide;
    }
    setTextGuideLine(guideLine) {
      if (this._textGuide && this._textGuide !== guideLine) {
        this.removeTextGuideLine();
      }
      this._attachComponent(guideLine);
      this._textGuide = guideLine;
      this.markRedraw();
    }
    removeTextGuideLine() {
      const textGuide = this._textGuide;
      if (textGuide) {
        this._detachComponent(textGuide);
        this._textGuide = null;
        this.markRedraw();
      }
    }
    /**
     * Mark element needs to be repainted
     */
    markRedraw() {
      this.__dirty |= REDRAW_BIT;
      const zr = this.__zr;
      if (zr) {
        if (this.__inHover) {
          zr.refreshHover();
        } else {
          zr.refresh();
        }
      }
      if (this.__hostTarget) {
        this.__hostTarget.markRedraw();
      }
    }
    /**
     * Besides marking elements to be refreshed.
     * It will also invalid all cache and doing recalculate next frame.
     */
    dirty() {
      this.markRedraw();
    }
    /**
     * Add self from zrender instance.
     * Not recursively because it will be invoked when element added to storage.
     */
    addSelfToZr(zr) {
      if (this.__zr === zr) {
        return;
      }
      this.__zr = zr;
      const animators = this.animators;
      if (animators) {
        for (let i = 0; i < animators.length; i++) {
          zr.animation.addAnimator(animators[i]);
        }
      }
      if (this._clipPath) {
        this._clipPath.addSelfToZr(zr);
      }
      if (this._textContent) {
        this._textContent.addSelfToZr(zr);
      }
      if (this._textGuide) {
        this._textGuide.addSelfToZr(zr);
      }
    }
    /**
     * Remove self from zrender instance.
     * Not recursively because it will be invoked when element added to storage.
     */
    removeSelfFromZr(zr) {
      if (!this.__zr) {
        return;
      }
      this.__zr = null;
      const animators = this.animators;
      if (animators) {
        for (let i = 0; i < animators.length; i++) {
          zr.animation.removeAnimator(animators[i]);
        }
      }
      if (this._clipPath) {
        this._clipPath.removeSelfFromZr(zr);
      }
      if (this._textContent) {
        this._textContent.removeSelfFromZr(zr);
      }
      if (this._textGuide) {
        this._textGuide.removeSelfFromZr(zr);
      }
    }
    /**
     * 动画
     *
     * @param path The key to fetch value from object. Mostly style or shape.
     * @param loop Whether to loop animation.
     * @param allowDiscreteAnimation Whether to allow discrete animation
     * @example:
     *     el.animate('style', false)
     *         .when(1000, {x: 10} )
     *         .done(function(){ // Animation done })
     *         .start()
     */
    animate(key, loop, allowDiscreteAnimation) {
      let target = key ? this[key] : this;
      if (false) {
        if (!target) {
          logError(
            'Property "' + key + '" is not existed in element ' + this.id
          );
          return;
        }
      }
      const animator = new Animator(target, loop, allowDiscreteAnimation);
      key && (animator.targetName = key);
      this.addAnimator(animator, key);
      return animator;
    }
    addAnimator(animator, key) {
      const zr = this.__zr;
      const el = this;
      animator.during(function() {
        el.updateDuringAnimation(key);
      }).done(function() {
        const animators = el.animators;
        const idx = indexOf(animators, animator);
        if (idx >= 0) {
          animators.splice(idx, 1);
        }
      });
      this.animators.push(animator);
      if (zr) {
        zr.animation.addAnimator(animator);
      }
      zr && zr.wakeUp();
    }
    updateDuringAnimation(key) {
      this.markRedraw();
    }
    /**
     * 停止动画
     * @param {boolean} forwardToLast If move to last frame before stop
     */
    stopAnimation(scope, forwardToLast) {
      const animators = this.animators;
      const len2 = animators.length;
      const leftAnimators = [];
      for (let i = 0; i < len2; i++) {
        const animator = animators[i];
        if (!scope || scope === animator.scope) {
          animator.stop(forwardToLast);
        } else {
          leftAnimators.push(animator);
        }
      }
      this.animators = leftAnimators;
      return this;
    }
    /**
     * @param animationProps A map to specify which property to animate. If not specified, will animate all.
     * @example
     *  // Animate position
     *  el.animateTo({
     *      position: [10, 10]
     *  }, { done: () => { // done } })
     *
     *  // Animate shape, style and position in 100ms, delayed 100ms, with cubicOut easing
     *  el.animateTo({
     *      shape: {
     *          width: 500
     *      },
     *      style: {
     *          fill: 'red'
     *      }
     *      position: [10, 10]
     *  }, {
     *      duration: 100,
     *      delay: 100,
     *      easing: 'cubicOut',
     *      done: () => { // done }
     *  })
     */
    animateTo(target, cfg, animationProps) {
      animateTo(this, target, cfg, animationProps);
    }
    /**
     * Animate from the target state to current state.
     * The params and the value are the same as `this.animateTo`.
     */
    // Overload definitions
    animateFrom(target, cfg, animationProps) {
      animateTo(this, target, cfg, animationProps, true);
    }
    _transitionState(stateName, target, cfg, animationProps) {
      const animators = animateTo(this, target, cfg, animationProps);
      for (let i = 0; i < animators.length; i++) {
        animators[i].__fromStateTransition = stateName;
      }
    }
    /**
     * Interface of getting the minimum bounding box.
     */
    getBoundingRect() {
      return null;
    }
    getPaintRect() {
      return null;
    }
    static {
      this.initDefaultProps = (function() {
        const elProto = _Element.prototype;
        elProto.type = "element";
        elProto.name = "";
        elProto.ignore = elProto.silent = elProto.ignoreHostSilent = elProto.isGroup = elProto.draggable = elProto.dragging = elProto.ignoreClip = false;
        elProto.__inHover = IN_HOVER_LAYER_KIND_NO;
        elProto.__dirty = REDRAW_BIT;
        const logs = {};
        function logDeprecatedError(key, xKey, yKey) {
          if (!logs[key + xKey + yKey]) {
            console.warn(`DEPRECATED: '${key}' has been deprecated. use '${xKey}', '${yKey}' instead`);
            logs[key + xKey + yKey] = true;
          }
        }
        function createLegacyProperty(key, privateKey, xKey, yKey) {
          Object.defineProperty(elProto, key, {
            get() {
              if (false) {
                logDeprecatedError(key, xKey, yKey);
              }
              if (!this[privateKey]) {
                const pos = this[privateKey] = [];
                enhanceArray(this, pos);
              }
              return this[privateKey];
            },
            set(pos) {
              if (false) {
                logDeprecatedError(key, xKey, yKey);
              }
              this[xKey] = pos[0];
              this[yKey] = pos[1];
              this[privateKey] = pos;
              enhanceArray(this, pos);
            }
          });
          function enhanceArray(self2, pos) {
            Object.defineProperty(pos, 0, {
              get() {
                return self2[xKey];
              },
              set(val) {
                self2[xKey] = val;
              }
            });
            Object.defineProperty(pos, 1, {
              get() {
                return self2[yKey];
              },
              set(val) {
                self2[yKey] = val;
              }
            });
          }
        }
        if (env_default.defPropSupported) {
          createLegacyProperty("position", "_legacyPos", "x", "y");
          createLegacyProperty("scale", "_legacyScale", "scaleX", "scaleY");
          createLegacyProperty("origin", "_legacyOrigin", "originX", "originY");
        }
      })();
    }
  };
  mixin(Element, Eventful);
  mixin(Element, Transformable_default);
  function animateTo(animatable, target, cfg, animationProps, reverse2) {
    cfg = cfg || {};
    const animators = [];
    animateToShallow(
      animatable,
      "",
      animatable,
      target,
      cfg,
      animationProps,
      animators,
      reverse2
    );
    let finishCount = animators.length;
    let doneHappened = false;
    const cfgDone = cfg.done;
    const cfgAborted = cfg.aborted;
    const doneCb = () => {
      doneHappened = true;
      finishCount--;
      if (finishCount <= 0) {
        doneHappened ? cfgDone && cfgDone() : cfgAborted && cfgAborted();
      }
    };
    const abortedCb = () => {
      finishCount--;
      if (finishCount <= 0) {
        doneHappened ? cfgDone && cfgDone() : cfgAborted && cfgAborted();
      }
    };
    if (!finishCount) {
      cfgDone && cfgDone();
    }
    if (animators.length > 0 && cfg.during) {
      animators[0].during((target2, percent) => {
        cfg.during(percent);
      });
    }
    for (let i = 0; i < animators.length; i++) {
      const animator = animators[i];
      if (doneCb) {
        animator.done(doneCb);
      }
      if (abortedCb) {
        animator.aborted(abortedCb);
      }
      if (cfg.force) {
        animator.duration(cfg.duration);
      }
      animator.start(cfg.easing);
    }
    return animators;
  }
  function copyArrShallow(source, target, len2) {
    for (let i = 0; i < len2; i++) {
      source[i] = target[i];
    }
  }
  function is2DArray(value) {
    return isArrayLike(value[0]);
  }
  function copyValue(target, source, key) {
    if (isArrayLike(source[key])) {
      if (!isArrayLike(target[key])) {
        target[key] = [];
      }
      if (isTypedArray(source[key])) {
        const len2 = source[key].length;
        if (target[key].length !== len2) {
          target[key] = new source[key].constructor(len2);
          copyArrShallow(target[key], source[key], len2);
        }
      } else {
        const sourceArr = source[key];
        const targetArr = target[key];
        const len0 = sourceArr.length;
        if (is2DArray(sourceArr)) {
          const len1 = sourceArr[0].length;
          for (let i = 0; i < len0; i++) {
            if (!targetArr[i]) {
              targetArr[i] = Array.prototype.slice.call(sourceArr[i]);
            } else {
              copyArrShallow(targetArr[i], sourceArr[i], len1);
            }
          }
        } else {
          copyArrShallow(targetArr, sourceArr, len0);
        }
        targetArr.length = sourceArr.length;
      }
    } else {
      target[key] = source[key];
    }
  }
  function isValueSame(val1, val2) {
    return val1 === val2 || isArrayLike(val1) && isArrayLike(val2) && is1DArraySame(val1, val2);
  }
  function is1DArraySame(arr0, arr1) {
    const len2 = arr0.length;
    if (len2 !== arr1.length) {
      return false;
    }
    for (let i = 0; i < len2; i++) {
      if (arr0[i] !== arr1[i]) {
        return false;
      }
    }
    return true;
  }
  function animateToShallow(animatable, topKey, animateObj, target, cfg, animationProps, animators, reverse2) {
    const targetKeys = keys(target);
    const duration = cfg.duration;
    const delay = cfg.delay;
    const additive = cfg.additive;
    const setToFinal = cfg.setToFinal;
    const animateAll = !isObject(animationProps);
    const existsAnimators = animatable.animators;
    let animationKeys = [];
    for (let k = 0; k < targetKeys.length; k++) {
      const innerKey = targetKeys[k];
      const targetVal = target[innerKey];
      if (targetVal != null && animateObj[innerKey] != null && (animateAll || animationProps[innerKey])) {
        if (isObject(targetVal) && !isArrayLike(targetVal) && !isGradientObject(targetVal)) {
          if (topKey) {
            if (!reverse2) {
              animateObj[innerKey] = targetVal;
              animatable.updateDuringAnimation(topKey);
            }
            continue;
          }
          animateToShallow(
            animatable,
            innerKey,
            animateObj[innerKey],
            targetVal,
            cfg,
            animationProps && animationProps[innerKey],
            animators,
            reverse2
          );
        } else {
          animationKeys.push(innerKey);
        }
      } else if (!reverse2) {
        animateObj[innerKey] = targetVal;
        animatable.updateDuringAnimation(topKey);
        animationKeys.push(innerKey);
      }
    }
    let keyLen = animationKeys.length;
    if (!additive && keyLen) {
      for (let i = 0; i < existsAnimators.length; i++) {
        const animator = existsAnimators[i];
        if (animator.targetName === topKey) {
          const allAborted = animator.stopTracks(animationKeys);
          if (allAborted) {
            const idx = indexOf(existsAnimators, animator);
            existsAnimators.splice(idx, 1);
          }
        }
      }
    }
    if (!cfg.force) {
      animationKeys = filter(animationKeys, (key) => !isValueSame(target[key], animateObj[key]));
      keyLen = animationKeys.length;
    }
    if (keyLen > 0 || cfg.force && !animators.length) {
      let revertedSource;
      let reversedTarget;
      let sourceClone;
      if (reverse2) {
        reversedTarget = {};
        if (setToFinal) {
          revertedSource = {};
        }
        for (let i = 0; i < keyLen; i++) {
          const innerKey = animationKeys[i];
          reversedTarget[innerKey] = animateObj[innerKey];
          if (setToFinal) {
            revertedSource[innerKey] = target[innerKey];
          } else {
            animateObj[innerKey] = target[innerKey];
          }
        }
      } else if (setToFinal) {
        sourceClone = {};
        for (let i = 0; i < keyLen; i++) {
          const innerKey = animationKeys[i];
          sourceClone[innerKey] = cloneValue(animateObj[innerKey]);
          copyValue(animateObj, target, innerKey);
        }
      }
      const animator = new Animator(animateObj, false, false, additive ? filter(
        // Use key string instead object reference because ref may be changed.
        existsAnimators,
        (animator2) => animator2.targetName === topKey
      ) : null);
      animator.targetName = topKey;
      if (cfg.scope) {
        animator.scope = cfg.scope;
      }
      if (setToFinal && revertedSource) {
        animator.whenWithKeys(0, revertedSource, animationKeys);
      }
      if (sourceClone) {
        animator.whenWithKeys(0, sourceClone, animationKeys);
      }
      animator.whenWithKeys(
        duration == null ? 500 : duration,
        reverse2 ? reversedTarget : target,
        animationKeys
      ).delay(delay || 0);
      animatable.addAnimator(animator, topKey);
      animators.push(animator);
    }
  }
  function shouldUseHoverLayer(el, textContent, nextState, forceUseHoverLayer) {
    return !(nextState && nextState.hoverLayer || forceUseHoverLayer) || isTextRelatedEl(el) || textContent && isTextRelatedEl(textContent) ? IN_HOVER_LAYER_KIND_NO : IN_HOVER_LAYER_KIND_ONLY_STYLE_CHANGE;
  }
  function isTextRelatedEl(el) {
    return el.type === "text" || el.type === "tspan";
  }
  function canTransition(el, noAnimation, animationCfg) {
    return !noAnimation && !el.__inHover && animationCfg && animationCfg.duration > 0;
  }
  var Element_default = Element;

  // ../../../zrender/src/graphic/Group.ts
  var Group = class extends Element_default {
    constructor(opts) {
      super();
      this.isGroup = true;
      this._children = [];
      this.attr(opts);
    }
    /**
     * Get children reference.
     */
    childrenRef() {
      return this._children;
    }
    /**
     * Get children copy.
     */
    children() {
      return this._children.slice();
    }
    /**
     * 获取指定 index 的儿子节点
     */
    childAt(idx) {
      return this._children[idx];
    }
    /**
     * 获取指定名字的儿子节点
     */
    childOfName(name) {
      const children = this._children;
      for (let i = 0; i < children.length; i++) {
        if (children[i].name === name) {
          return children[i];
        }
      }
    }
    childCount() {
      return this._children.length;
    }
    /**
     * 添加子节点到最后
     */
    add(child) {
      if (child) {
        if (child !== this && child.parent !== this) {
          this._children.push(child);
          this._doAdd(child);
        }
        if (false) {
          if (child.__hostTarget) {
            throw "This elemenet has been used as an attachment";
          }
        }
      }
      return this;
    }
    /**
     * 添加子节点在 nextSibling 之前
     */
    addBefore(child, nextSibling2) {
      if (child && child !== this && child.parent !== this && nextSibling2 && nextSibling2.parent === this) {
        const children = this._children;
        const idx = children.indexOf(nextSibling2);
        if (idx >= 0) {
          children.splice(idx, 0, child);
          this._doAdd(child);
        }
      }
      return this;
    }
    replace(oldChild, newChild) {
      const idx = indexOf(this._children, oldChild);
      if (idx >= 0) {
        this.replaceAt(newChild, idx);
      }
      return this;
    }
    replaceAt(child, index) {
      const children = this._children;
      const old = children[index];
      if (child && child !== this && child.parent !== this && child !== old) {
        children[index] = child;
        old.parent = null;
        const zr = this.__zr;
        if (zr) {
          old.removeSelfFromZr(zr);
        }
        this._doAdd(child);
      }
      return this;
    }
    _doAdd(child) {
      if (child.parent) {
        child.parent.remove(child);
      }
      child.parent = this;
      const zr = this.__zr;
      if (zr && zr !== child.__zr) {
        child.addSelfToZr(zr);
      }
      zr && zr.refresh();
    }
    /**
     * Remove child
     * @param child
     */
    remove(child) {
      const zr = this.__zr;
      const children = this._children;
      const idx = indexOf(children, child);
      if (idx < 0) {
        return this;
      }
      children.splice(idx, 1);
      child.parent = null;
      if (zr) {
        child.removeSelfFromZr(zr);
      }
      zr && zr.refresh();
      return this;
    }
    /**
     * Remove all children
     */
    removeAll() {
      const children = this._children;
      const zr = this.__zr;
      for (let i = 0; i < children.length; i++) {
        const child = children[i];
        if (zr) {
          child.removeSelfFromZr(zr);
        }
        child.parent = null;
      }
      children.length = 0;
      return this;
    }
    /**
     * 遍历所有子节点
     */
    eachChild(cb, context) {
      const children = this._children;
      for (let i = 0; i < children.length; i++) {
        const child = children[i];
        cb.call(context, child, i);
      }
      return this;
    }
    /**
     * Visit all descendants.
     * Return false in callback to stop visit descendants of current node
     */
    // TODO Group itself should also invoke the callback.
    traverse(cb, context) {
      for (let i = 0; i < this._children.length; i++) {
        const child = this._children[i];
        const stopped = cb.call(context, child);
        if (child.isGroup && !stopped) {
          child.traverse(cb, context);
        }
      }
      return this;
    }
    addSelfToZr(zr) {
      super.addSelfToZr(zr);
      for (let i = 0; i < this._children.length; i++) {
        const child = this._children[i];
        child.addSelfToZr(zr);
      }
    }
    removeSelfFromZr(zr) {
      super.removeSelfFromZr(zr);
      for (let i = 0; i < this._children.length; i++) {
        const child = this._children[i];
        child.removeSelfFromZr(zr);
      }
    }
    getBoundingRect(includeChildren) {
      const tmpRect3 = new BoundingRect_default(0, 0, 0, 0);
      const children = includeChildren || this._children;
      const tmpMat = [];
      let rect = null;
      for (let i = 0; i < children.length; i++) {
        const child = children[i];
        if (child.ignore || child.invisible) {
          continue;
        }
        const childRect = child.getBoundingRect();
        const transform = child.getLocalTransform(tmpMat);
        if (transform) {
          BoundingRect_default.applyTransform(tmpRect3, childRect, transform);
          rect = rect || tmpRect3.clone();
          rect.union(tmpRect3);
        } else {
          rect = rect || childRect.clone();
          rect.union(childRect);
        }
      }
      return rect || tmpRect3;
    }
  };
  Group.prototype.type = "group";
  var Group_default = Group;

  // ../../../zrender/src/zrender.ts
  var painterCtors = {};
  var instances = {};
  function delInstance(id) {
    delete instances[id];
  }
  function isDarkMode(backgroundColor) {
    if (!backgroundColor) {
      return false;
    }
    if (typeof backgroundColor === "string") {
      return lum(backgroundColor, 1) < DARK_MODE_THRESHOLD;
    } else if (backgroundColor.colorStops) {
      const colorStops = backgroundColor.colorStops;
      let totalLum = 0;
      const len2 = colorStops.length;
      for (let i = 0; i < len2; i++) {
        totalLum += lum(colorStops[i].color, 1);
      }
      totalLum /= len2;
      return totalLum < DARK_MODE_THRESHOLD;
    }
    return false;
  }
  var ZRender = class {
    constructor(id, dom, opts) {
      this._sleepAfterStill = 10;
      this._stillFrameAccum = 0;
      this._needsRefresh = true;
      // true can lead to creating a hover layer. Do not set true unless required.
      this._needsRefreshHover = false;
      /**
       * If theme is dark mode. It will determine the color strategy for labels.
       */
      this._darkMode = false;
      opts = opts || {};
      this.dom = dom;
      this.id = id;
      const storage = new Storage();
      let rendererType = opts.renderer || "canvas";
      if (!painterCtors[rendererType]) {
        rendererType = keys(painterCtors)[0];
      }
      if (false) {
        if (!painterCtors[rendererType]) {
          throw new Error(`Renderer '${rendererType}' is not imported. Please import it first.`);
        }
      }
      opts.useDirtyRect = opts.useDirtyRect == null ? false : opts.useDirtyRect;
      const painter = new painterCtors[rendererType](dom, storage, opts, id);
      const ssrMode = opts.ssr || painter.ssrOnly;
      this.storage = storage;
      this.painter = painter;
      const handlerProxy = !env_default.node && !env_default.worker && !ssrMode ? new HandlerDomProxy(painter.getViewportRoot(), painter.root) : null;
      const useCoarsePointer = opts.useCoarsePointer;
      const usePointerSize = useCoarsePointer == null || useCoarsePointer === "auto" ? env_default.touchEventsSupported : !!useCoarsePointer;
      const defaultPointerSize = 44;
      let pointerSize;
      if (usePointerSize) {
        pointerSize = retrieve2(opts.pointerSize, defaultPointerSize);
      }
      this.handler = new Handler_default(storage, painter, handlerProxy, painter.root, pointerSize);
      this.animation = new Animation({
        stage: {
          update: ssrMode ? null : () => this._flush(false)
        }
      });
      if (!ssrMode) {
        this.animation.start();
      }
    }
    /**
     * 添加元素
     */
    add(el) {
      if (this._disposed || !el) {
        return;
      }
      this.storage.addRoot(el);
      el.addSelfToZr(this);
      this.refresh();
    }
    /**
     * 删除元素
     */
    remove(el) {
      if (this._disposed || !el) {
        return;
      }
      this.storage.delRoot(el);
      el.removeSelfFromZr(this);
      this.refresh();
    }
    /**
     * Change configuration of layer
    */
    configLayer(zLevel, config) {
      if (this._disposed) {
        return;
      }
      if (this.painter.configLayer) {
        this.painter.configLayer(zLevel, config);
      }
      this.refresh();
    }
    /**
     * Set background color
     */
    setBackgroundColor(backgroundColor) {
      if (this._disposed) {
        return;
      }
      if (this.painter.setBackgroundColor) {
        this.painter.setBackgroundColor(backgroundColor);
      }
      this.refresh();
      this._backgroundColor = backgroundColor;
      this._darkMode = isDarkMode(backgroundColor);
    }
    getBackgroundColor() {
      return this._backgroundColor;
    }
    /**
     * Force to set dark mode
     */
    setDarkMode(darkMode) {
      this._darkMode = darkMode;
    }
    isDarkMode() {
      return this._darkMode;
    }
    /**
     * Repaint the canvas immediately
     */
    refreshImmediately(noAnimationUpdate) {
      if (this._disposed) {
        return;
      }
      this._refresh({
        animUpdate: !noAnimationUpdate,
        refresh: true,
        refreshHover: false
      });
    }
    /** Wait for the current drawable DOM labels, independent of animation completion. */
    whenHTMLTextReady(timeout = 2500) {
      if (this._disposed) {
        return Promise.resolve(false);
      }
      this.flush();
      return this.painter.whenHTMLTextReady ? this.painter.whenHTMLTextReady(timeout) : Promise.resolve(true);
    }
    _refresh(opt) {
      if (opt.animUpdate) {
        this.animation.update(true);
      }
      this._needsRefresh = this._needsRefreshHover = false;
      this.painter.refresh({
        refresh: opt.refresh,
        refreshHover: opt.refreshHover
      });
      this._needsRefresh = this._needsRefreshHover = false;
    }
    /**
     * Mark and repaint the canvas in the next frame of browser
     */
    refresh() {
      if (this._disposed) {
        return;
      }
      this._needsRefresh = true;
      this.animation.start();
    }
    /**
     * Perform all refresh
     */
    flush() {
      if (this._disposed) {
        return;
      }
      this._flush(true);
    }
    _flush(animationUpdate) {
      let triggerRendered;
      const start2 = getTime();
      const needsRefresh = this._needsRefresh;
      const needsRefreshHover = this._needsRefreshHover;
      if (needsRefresh || needsRefreshHover) {
        triggerRendered = true;
        this._refresh({
          animUpdate: animationUpdate,
          refresh: needsRefresh,
          refreshHover: needsRefreshHover
        });
      }
      const end2 = getTime();
      if (triggerRendered) {
        this._stillFrameAccum = 0;
        this.trigger("rendered", {
          elapsedTime: end2 - start2
        });
      } else if (this._sleepAfterStill > 0) {
        this._stillFrameAccum++;
        if (this._stillFrameAccum > this._sleepAfterStill) {
          this.animation.stop();
        }
      }
    }
    /**
     * Set sleep after still for frames.
     * Disable auto sleep when it's 0.
     */
    setSleepAfterStill(stillFramesCount) {
      this._sleepAfterStill = stillFramesCount;
    }
    /**
     * Wake up animation loop. But not render.
     */
    wakeUp() {
      if (this._disposed) {
        return;
      }
      this.animation.start();
      this._stillFrameAccum = 0;
    }
    /**
     * Refresh hover in next frame
     */
    refreshHover() {
      this._needsRefreshHover = true;
    }
    /**
     * @deprecated
     * Refresh hover immediately
     */
    refreshHoverImmediately() {
      if (this._disposed) {
        return;
      }
      this._refresh({
        animUpdate: false,
        refresh: false,
        refreshHover: true
      });
    }
    /**
     * Resize the canvas.
     * It should be invoked when DOM container size or DPR are changed.
     * Omitting certain or all parameters allows zrender to automatically adapt
     * to the current values of DOM container size or DPR.
     */
    resize(opts) {
      if (this._disposed) {
        return;
      }
      opts = opts || {};
      this.painter.resize(opts.width, opts.height, opts.devicePixelRatio);
      this.handler.resize();
    }
    /**
     * Stop and clear all animation immediately
     */
    clearAnimation() {
      if (this._disposed) {
        return;
      }
      this.animation.clear();
    }
    /**
     * Get container width
     */
    getWidth() {
      if (this._disposed) {
        return;
      }
      return this.painter.getWidth();
    }
    /**
     * Get container height
     */
    getHeight() {
      if (this._disposed) {
        return;
      }
      return this.painter.getHeight();
    }
    /**
     * Set default cursor
     * @param cursorStyle='default' 例如 crosshair
     */
    setCursorStyle(cursorStyle) {
      if (this._disposed) {
        return;
      }
      this.handler.setCursorStyle(cursorStyle);
    }
    /**
     * Find hovered element
     * @param x
     * @param y
     * @return {target, topTarget}
     */
    findHover(x, y) {
      if (this._disposed) {
        return;
      }
      return this.handler.findHover(x, y);
    }
    // eslint-disable-next-line max-len
    on(eventName, eventHandler, context) {
      if (!this._disposed) {
        this.handler.on(eventName, eventHandler, context);
      }
      return this;
    }
    /**
     * Unbind event
     * @param eventName Event name
     * @param eventHandler Handler function
     */
    // eslint-disable-next-line max-len
    off(eventName, eventHandler) {
      if (this._disposed) {
        return;
      }
      this.handler.off(eventName, eventHandler);
    }
    /**
     * Trigger event manually
     *
     * @param eventName Event name
     * @param event Event object
     */
    trigger(eventName, event) {
      if (this._disposed) {
        return;
      }
      this.handler.trigger(eventName, event);
    }
    /**
     * Clear all objects and the canvas.
     */
    clear() {
      if (this._disposed) {
        return;
      }
      const roots2 = this.storage.getRoots();
      for (let i = 0; i < roots2.length; i++) {
        if (roots2[i] instanceof Group_default) {
          roots2[i].removeSelfFromZr(this);
        }
      }
      this.storage.delAllRoots();
      this.painter.clear();
    }
    /**
     * Dispose self.
     */
    dispose() {
      if (this._disposed) {
        return;
      }
      this.animation.stop();
      this.clear();
      this.storage.dispose();
      this.painter.dispose();
      this.handler.dispose();
      this.animation = this.storage = this.painter = this.handler = null;
      this._disposed = true;
      delInstance(this.id);
    }
  };
  function init(dom, opts) {
    const zr = new ZRender(guid(), dom, opts);
    instances[zr.id] = zr;
    return zr;
  }
  function dispose(zr) {
    zr.dispose();
  }
  function disposeAll() {
    for (let key in instances) {
      if (instances.hasOwnProperty(key)) {
        instances[key].dispose();
      }
    }
    instances = {};
  }
  function getInstance(id) {
    return instances[id];
  }
  function registerPainter(name, Ctor) {
    painterCtors[name] = Ctor;
  }
  var ssrDataGetter;
  function getElementSSRData(el) {
    if (typeof ssrDataGetter === "function") {
      return ssrDataGetter(el);
    }
  }
  function registerSSRDataGetter(getter) {
    ssrDataGetter = getter;
  }
  var version = "6.1.0";

  // ../../../zrender/src/tool/path.ts
  var path_exports2 = {};
  __export(path_exports2, {
    clonePath: () => clonePath,
    createFromString: () => createFromString,
    extendFromString: () => extendFromString,
    mergePath: () => mergePath
  });

  // ../../../zrender/src/graphic/helper/style.ts
  var STYLE_ROOT_PROTO = createObject(null);
  function createStyleProto(props) {
    return createObject(STYLE_ROOT_PROTO, props);
  }
  function isStyleObject(style) {
    return isPrototypeOf(STYLE_ROOT_PROTO, style);
  }
  function zrStyleHasUnsafe(style, prop) {
    return prop in style;
  }

  // ../../../zrender/src/graphic/Displayable.ts
  var DEFAULT_COMMON_STYLE = {
    shadowBlur: 0,
    shadowOffsetX: 0,
    shadowOffsetY: 0,
    shadowColor: "#000",
    opacity: 1,
    blend: "source-over"
  };
  var DEFAULT_COMMON_STYLE_PROTO = createStyleProto(DEFAULT_COMMON_STYLE);
  var DEFAULT_COMMON_ANIMATION_PROPS = {
    style: {
      shadowBlur: true,
      shadowOffsetX: true,
      shadowOffsetY: true,
      shadowColor: true,
      opacity: true
    }
  };
  var PRIMARY_STATES_KEYS2 = ["z", "z2", "invisible"];
  var PRIMARY_STATES_KEYS_IN_HOVER_LAYER = ["invisible"];
  var Displayable = class _Displayable extends Element_default {
    constructor(props) {
      super(props);
    }
    _init(props) {
      const keysArr = keys(props);
      for (let i = 0; i < keysArr.length; i++) {
        const key = keysArr[i];
        if (key === "style") {
          this.useStyle(props[key]);
        } else {
          super.attrKV(key, props[key]);
        }
      }
      if (!this.style) {
        this.useStyle({});
      }
    }
    // Hook provided to developers.
    beforeBrush(param) {
    }
    afterBrush() {
    }
    // Hook provided to inherited classes.
    // Executed between beforeBrush / afterBrush
    innerBeforeBrush() {
    }
    innerAfterBrush() {
    }
    shouldBePainted(viewWidth, viewHeight, considerClipPath, considerAncestors) {
      const m2 = this.transform;
      if (this.ignore || this.invisible || this.style.opacity === 0 || this.culling && isDisplayableCulled(this, viewWidth, viewHeight) || m2 && !m2[0] && !m2[3]) {
        return false;
      }
      if (considerClipPath && this.__clipPaths && this.__clipPaths.length) {
        for (let i = 0; i < this.__clipPaths.length; ++i) {
          if (this.__clipPaths[i].isZeroArea()) {
            return false;
          }
        }
      }
      if (considerAncestors && this.parent) {
        let parent = this.parent;
        while (parent) {
          if (parent.ignore) {
            return false;
          }
          parent = parent.parent;
        }
      }
      return true;
    }
    /**
     * If displayable element contain coord x, y
     */
    contain(x, y) {
      return this.rectContain(x, y);
    }
    traverse(cb, context) {
      cb.call(context, this);
    }
    /**
     * If bounding rect of element contain coord x, y
     */
    rectContain(x, y) {
      const coord = this.transformCoordToLocal(x, y);
      const rect = this.getBoundingRect();
      return rect.contain(coord[0], coord[1]);
    }
    getPaintRect() {
      let rect = this._paintRect;
      if (!this._paintRect || this.__dirty) {
        const transform = this.transform;
        const elRect = this.getBoundingRect();
        const style = this.style;
        const shadowSize = style.shadowBlur || 0;
        const shadowOffsetX = style.shadowOffsetX || 0;
        const shadowOffsetY = style.shadowOffsetY || 0;
        rect = this._paintRect || (this._paintRect = new BoundingRect_default(0, 0, 0, 0));
        if (transform) {
          BoundingRect_default.applyTransform(rect, elRect, transform);
        } else {
          rect.copy(elRect);
        }
        if (shadowSize || shadowOffsetX || shadowOffsetY) {
          rect.width += shadowSize * 2 + Math.abs(shadowOffsetX);
          rect.height += shadowSize * 2 + Math.abs(shadowOffsetY);
          rect.x = Math.min(rect.x, rect.x + shadowOffsetX - shadowSize);
          rect.y = Math.min(rect.y, rect.y + shadowOffsetY - shadowSize);
        }
        const tolerance = this.dirtyRectTolerance;
        if (!rect.isZero()) {
          rect.x = Math.floor(rect.x - tolerance);
          rect.y = Math.floor(rect.y - tolerance);
          rect.width = Math.ceil(rect.width + 1 + tolerance * 2);
          rect.height = Math.ceil(rect.height + 1 + tolerance * 2);
        }
      }
      return rect;
    }
    setPrevPaintRect(paintRect) {
      if (paintRect) {
        this._prevPaintRect = this._prevPaintRect || new BoundingRect_default(0, 0, 0, 0);
        this._prevPaintRect.copy(paintRect);
      } else {
        this._prevPaintRect = null;
      }
    }
    getPrevPaintRect() {
      return this._prevPaintRect;
    }
    /**
     * Alias for animate('style')
     * @param loop
     */
    animateStyle(loop) {
      return this.animate("style", loop);
    }
    // Override updateDuringAnimation
    updateDuringAnimation(targetKey) {
      if (targetKey === "style") {
        this.dirtyStyle();
      } else {
        this.markRedraw();
      }
    }
    attrKV(key, value) {
      if (key !== "style") {
        super.attrKV(key, value);
      } else {
        if (!this.style) {
          this.useStyle(value);
        } else {
          this.setStyle(value);
        }
      }
    }
    setStyle(keyOrObj, value) {
      if (typeof keyOrObj === "string") {
        this.style[keyOrObj] = value;
      } else {
        extend(this.style, keyOrObj);
      }
      this.dirtyStyle();
      return this;
    }
    // getDefaultStyleValue<T extends keyof Props['style']>(key: T): Props['style'][T] {
    //     // Default value is on the prototype.
    //     return this.style.prototype[key];
    // }
    dirtyStyle(notRedraw) {
      if (!notRedraw) {
        this.markRedraw();
      }
      this.__dirty |= STYLE_CHANGED_BIT;
      if (this._rect) {
        this._rect = null;
      }
    }
    dirty() {
      this.dirtyStyle();
    }
    /**
     * Is style changed. Used with dirtyStyle.
     */
    styleChanged() {
      return !!(this.__dirty & STYLE_CHANGED_BIT);
    }
    /**
     * Mark style updated. Only useful when style is used for caching. Like in the text.
     */
    styleUpdated() {
      this.__dirty &= ~STYLE_CHANGED_BIT;
    }
    /**
     * Create a style object with default values in it's prototype.
     *
     * [CAVEAT]: The overriden methods must also create style object via `createObject`
     *  to guarantee prototype safety.
     * @see ZR_STYLE_OBJECT
     */
    createStyle(obj) {
      return createObject(DEFAULT_COMMON_STYLE_PROTO, obj);
    }
    /**
     * Replace style property.
     * It will create a new style if given obj is not a valid style object.
     *
     * [CAVEAT]: style object can only be created via `createObject(createStyleProto, ...)`.
     * @see ZR_STYLE_OBJECT
     */
    useStyle(obj) {
      this.style = isStyleObject(obj) ? obj : this.createStyle(obj);
      this.dirtyStyle();
    }
    _useHoverStyle(obj) {
      this.__hoverStyle = obj;
    }
    /**
     * @deprecated Use `isStyleObject` of `style.ts` instead.
     *
     * Determine if an object is a valid style object.
     * Which means it is created by `createStyle.`
     *
     * A valid style object will have all default values in it's prototype.
     * To avoid get null/undefined values.
     */
    isStyleObject(obj) {
      return isStyleObject(obj);
    }
    _innerSaveToNormal(toState) {
      super._innerSaveToNormal(toState);
      const normalState = this._normalState;
      if (toState.style && !normalState.style) {
        normalState.style = this._mergeStyle(this.createStyle(), this.style);
      }
      this._savePrimaryToNormal(toState, normalState, PRIMARY_STATES_KEYS2);
    }
    _applyStateObj(stateName, state, normalState, keepCurrentStates, transition, animationCfg) {
      super._applyStateObj(stateName, state, normalState, keepCurrentStates, transition, animationCfg);
      const needsRestoreToNormal = !(state && keepCurrentStates);
      const inHoverOnlyStyleChange = this.__inHover === IN_HOVER_LAYER_KIND_ONLY_STYLE_CHANGE;
      let targetStyle;
      if (state && state.style) {
        if (transition) {
          if (keepCurrentStates) {
            targetStyle = state.style;
          } else {
            targetStyle = this._mergeStyle(this.createStyle(), normalState.style);
            this._mergeStyle(targetStyle, state.style);
          }
        } else {
          targetStyle = this._mergeStyle(
            this.createStyle(),
            keepCurrentStates ? this.style : normalState.style
          );
          this._mergeStyle(targetStyle, state.style);
        }
      } else if (needsRestoreToNormal) {
        targetStyle = normalState.style;
      }
      if (targetStyle) {
        if (transition) {
          const sourceStyle = this.style;
          this.style = this.createStyle(needsRestoreToNormal ? {} : sourceStyle);
          if (needsRestoreToNormal) {
            const changedKeys = keys(sourceStyle);
            for (let i = 0; i < changedKeys.length; i++) {
              const key = changedKeys[i];
              if (key in targetStyle) {
                targetStyle[key] = targetStyle[key];
                this.style[key] = sourceStyle[key];
              }
            }
          }
          const targetKeys = keys(targetStyle);
          for (let i = 0; i < targetKeys.length; i++) {
            const key = targetKeys[i];
            this.style[key] = this.style[key];
          }
          this._transitionState(stateName, {
            style: targetStyle
          }, animationCfg, this.getAnimationStyleProps());
        } else {
          if (inHoverOnlyStyleChange) {
            this._useHoverStyle(targetStyle);
          } else {
            this.useStyle(targetStyle);
          }
        }
      }
      if (!inHoverOnlyStyleChange) {
        const statesKeys = this.__inHover ? PRIMARY_STATES_KEYS_IN_HOVER_LAYER : PRIMARY_STATES_KEYS2;
        for (let i = 0; i < statesKeys.length; i++) {
          let key = statesKeys[i];
          if (state && state[key] != null) {
            this[key] = state[key];
          } else if (needsRestoreToNormal) {
            if (normalState[key] != null) {
              this[key] = normalState[key];
            }
          }
        }
      }
    }
    _mergeStates(states) {
      const mergedState = super._mergeStates(states);
      let mergedStyle;
      for (let i = 0; i < states.length; i++) {
        const state = states[i];
        if (state.style) {
          mergedStyle = mergedStyle || {};
          this._mergeStyle(mergedStyle, state.style);
        }
      }
      if (mergedStyle) {
        mergedState.style = mergedStyle;
      }
      return mergedState;
    }
    _mergeStyle(targetStyle, sourceStyle) {
      extend(targetStyle, sourceStyle);
      return targetStyle;
    }
    getAnimationStyleProps() {
      return DEFAULT_COMMON_ANIMATION_PROPS;
    }
    static {
      /**
       * The string value of `textPosition` needs to be calculated to a real postion.
       * For example, `'inside'` is calculated to `[rect.width/2, rect.height/2]`
       * by default. See `contain/text.js#calculateTextPosition` for more details.
       * But some coutom shapes like "pin", "flag" have center that is not exactly
       * `[width/2, height/2]`. So we provide this hook to customize the calculation
       * for those shapes. It will be called if the `style.textPosition` is a string.
       * @param out Prepared out object. If not provided, this method should
       *        be responsible for creating one.
       * @param style
       * @param rect {x, y, width, height}
       * @return out The same as the input out.
       *         {
       *             x: number. mandatory.
       *             y: number. mandatory.
       *             textAlign: string. optional. use style.textAlign by default.
       *             textVerticalAlign: string. optional. use style.textVerticalAlign by default.
       *         }
       */
      // calculateTextPosition: (out: CalculateTextPositionResult, style: Dictionary<any>, rect: RectLike) => CalculateTextPositionResult
      this.initDefaultProps = (function() {
        const dispProto = _Displayable.prototype;
        dispProto.type = "displayable";
        dispProto.invisible = false;
        dispProto.z = 0;
        dispProto.z2 = 0;
        dispProto.zlevel = 0;
        dispProto.culling = false;
        dispProto.cursor = "pointer";
        dispProto.rectHover = false;
        dispProto.incremental = 0;
        dispProto._rect = null;
        dispProto.dirtyRectTolerance = 0;
        dispProto.__dirty = REDRAW_BIT | STYLE_CHANGED_BIT;
      })();
    }
  };
  var tmpRect2 = new BoundingRect_default(0, 0, 0, 0);
  var viewRect = new BoundingRect_default(0, 0, 0, 0);
  function isDisplayableCulled(el, width, height) {
    tmpRect2.copy(el.getBoundingRect());
    if (el.transform) {
      tmpRect2.applyTransform(el.transform);
    }
    viewRect.width = width;
    viewRect.height = height;
    return !tmpRect2.intersect(viewRect);
  }
  var Displayable_default = Displayable;

  // ../../../zrender/src/core/bbox.ts
  var mathMin2 = Math.min;
  var mathMax2 = Math.max;
  var mathSin = Math.sin;
  var mathCos = Math.cos;
  var PI2 = Math.PI * 2;
  var start = create();
  var end = create();
  var extremity = create();
  function fromPoints(points2, min3, max3) {
    if (points2.length === 0) {
      return;
    }
    let p = points2[0];
    let left = p[0];
    let right = p[0];
    let top = p[1];
    let bottom = p[1];
    for (let i = 1; i < points2.length; i++) {
      p = points2[i];
      left = mathMin2(left, p[0]);
      right = mathMax2(right, p[0]);
      top = mathMin2(top, p[1]);
      bottom = mathMax2(bottom, p[1]);
    }
    min3[0] = left;
    min3[1] = top;
    max3[0] = right;
    max3[1] = bottom;
  }
  function fromLine(x0, y0, x1, y1, min3, max3) {
    min3[0] = mathMin2(x0, x1);
    min3[1] = mathMin2(y0, y1);
    max3[0] = mathMax2(x0, x1);
    max3[1] = mathMax2(y0, y1);
  }
  var xDim = [];
  var yDim = [];
  function fromCubic(x0, y0, x1, y1, x2, y2, x3, y3, min3, max3) {
    const cubicExtrema2 = cubicExtrema;
    const cubicAt2 = cubicAt;
    let n = cubicExtrema2(x0, x1, x2, x3, xDim);
    min3[0] = Infinity;
    min3[1] = Infinity;
    max3[0] = -Infinity;
    max3[1] = -Infinity;
    for (let i = 0; i < n; i++) {
      const x = cubicAt2(x0, x1, x2, x3, xDim[i]);
      min3[0] = mathMin2(x, min3[0]);
      max3[0] = mathMax2(x, max3[0]);
    }
    n = cubicExtrema2(y0, y1, y2, y3, yDim);
    for (let i = 0; i < n; i++) {
      const y = cubicAt2(y0, y1, y2, y3, yDim[i]);
      min3[1] = mathMin2(y, min3[1]);
      max3[1] = mathMax2(y, max3[1]);
    }
    min3[0] = mathMin2(x0, min3[0]);
    max3[0] = mathMax2(x0, max3[0]);
    min3[0] = mathMin2(x3, min3[0]);
    max3[0] = mathMax2(x3, max3[0]);
    min3[1] = mathMin2(y0, min3[1]);
    max3[1] = mathMax2(y0, max3[1]);
    min3[1] = mathMin2(y3, min3[1]);
    max3[1] = mathMax2(y3, max3[1]);
  }
  function fromQuadratic(x0, y0, x1, y1, x2, y2, min3, max3) {
    const quadraticExtremum2 = quadraticExtremum;
    const quadraticAt2 = quadraticAt;
    const tx = mathMax2(
      mathMin2(quadraticExtremum2(x0, x1, x2), 1),
      0
    );
    const ty = mathMax2(
      mathMin2(quadraticExtremum2(y0, y1, y2), 1),
      0
    );
    const x = quadraticAt2(x0, x1, x2, tx);
    const y = quadraticAt2(y0, y1, y2, ty);
    min3[0] = mathMin2(x0, x2, x);
    min3[1] = mathMin2(y0, y2, y);
    max3[0] = mathMax2(x0, x2, x);
    max3[1] = mathMax2(y0, y2, y);
  }
  function fromArc(x, y, rx, ry, startAngle, endAngle, anticlockwise, min3, max3) {
    const vec2Min = min;
    const vec2Max = max;
    const diff = Math.abs(startAngle - endAngle);
    if (diff % PI2 < 1e-4 && diff > 1e-4) {
      min3[0] = x - rx;
      min3[1] = y - ry;
      max3[0] = x + rx;
      max3[1] = y + ry;
      return;
    }
    start[0] = mathCos(startAngle) * rx + x;
    start[1] = mathSin(startAngle) * ry + y;
    end[0] = mathCos(endAngle) * rx + x;
    end[1] = mathSin(endAngle) * ry + y;
    vec2Min(min3, start, end);
    vec2Max(max3, start, end);
    startAngle = startAngle % PI2;
    if (startAngle < 0) {
      startAngle = startAngle + PI2;
    }
    endAngle = endAngle % PI2;
    if (endAngle < 0) {
      endAngle = endAngle + PI2;
    }
    if (startAngle > endAngle && !anticlockwise) {
      endAngle += PI2;
    } else if (startAngle < endAngle && anticlockwise) {
      startAngle += PI2;
    }
    if (anticlockwise) {
      const tmp = endAngle;
      endAngle = startAngle;
      startAngle = tmp;
    }
    for (let angle = 0; angle < endAngle; angle += Math.PI / 2) {
      if (angle > startAngle) {
        extremity[0] = mathCos(angle) * rx + x;
        extremity[1] = mathSin(angle) * ry + y;
        vec2Min(min3, extremity, min3);
        vec2Max(max3, extremity, max3);
      }
    }
  }

  // ../../../zrender/src/core/PathProxy.ts
  var CMD = {
    M: 1,
    L: 2,
    C: 3,
    Q: 4,
    A: 5,
    Z: 6,
    // Rect
    R: 7
  };
  var tmpOutX = [];
  var tmpOutY = [];
  var min2 = [];
  var max2 = [];
  var min22 = [];
  var max22 = [];
  var mathMin3 = Math.min;
  var mathMax3 = Math.max;
  var mathCos2 = Math.cos;
  var mathSin2 = Math.sin;
  var mathAbs2 = Math.abs;
  var PI = Math.PI;
  var PI22 = PI * 2;
  var hasTypedArray = typeof Float32Array !== "undefined";
  var tmpAngles = [];
  function modPI2(radian2) {
    const n = Math.round(radian2 / PI * 1e8) / 1e8;
    return n % 2 * PI;
  }
  function normalizeArcAngles(angles, anticlockwise) {
    let newStartAngle = modPI2(angles[0]);
    if (newStartAngle < 0) {
      newStartAngle += PI22;
    }
    let delta = newStartAngle - angles[0];
    let newEndAngle = angles[1];
    newEndAngle += delta;
    if (!anticlockwise && newEndAngle - newStartAngle >= PI22) {
      newEndAngle = newStartAngle + PI22;
    } else if (anticlockwise && newStartAngle - newEndAngle >= PI22) {
      newEndAngle = newStartAngle - PI22;
    } else if (!anticlockwise && newStartAngle > newEndAngle) {
      newEndAngle = newStartAngle + (PI22 - modPI2(newStartAngle - newEndAngle));
    } else if (anticlockwise && newStartAngle < newEndAngle) {
      newEndAngle = newStartAngle - (PI22 - modPI2(newEndAngle - newStartAngle));
    }
    angles[0] = newStartAngle;
    angles[1] = newEndAngle;
  }
  var PathProxy = class _PathProxy {
    constructor(notSaveData) {
      this._xi = 0;
      this._yi = 0;
      this._x0 = 0;
      this._y0 = 0;
      this._len = 0;
      if (notSaveData) {
        this._saveData = false;
      }
      if (this._saveData) {
        this.data = [];
      }
    }
    static {
      this.CMD = CMD;
    }
    increaseVersion() {
      this._version++;
    }
    /**
     * Version can be used outside for compare if the path is changed.
     * For example to determine if need to update svg d str in svg renderer.
     */
    getVersion() {
      return this._version;
    }
    setScale(sx, sy, segmentIgnoreThreshold, dpr) {
      segmentIgnoreThreshold = segmentIgnoreThreshold || 0;
      dpr = dpr || 1;
      if (segmentIgnoreThreshold > 0) {
        this._ux = mathAbs2(segmentIgnoreThreshold / dpr / sx) || 0;
        this._uy = mathAbs2(segmentIgnoreThreshold / dpr / sy) || 0;
      }
    }
    setContext(ctx) {
      this._ctx = ctx;
    }
    getContext() {
      return this._ctx;
    }
    beginPath() {
      this._ctx && this._ctx.beginPath();
      this.reset();
      return this;
    }
    /**
     * Reset path data.
     */
    reset() {
      if (this._saveData) {
        this._len = 0;
      }
      if (this._pathSegLen) {
        this._pathSegLen = null;
        this._pathLen = 0;
      }
      this._version++;
    }
    moveTo(x, y) {
      this._drawPendingPt();
      this.addData(CMD.M, x, y);
      this._ctx && this._ctx.moveTo(x, y);
      this._x0 = x;
      this._y0 = y;
      this._xi = x;
      this._yi = y;
      return this;
    }
    lineTo(x, y) {
      const dx = mathAbs2(x - this._xi);
      const dy = mathAbs2(y - this._yi);
      const exceedUnit = dx > this._ux || dy > this._uy;
      this.addData(CMD.L, x, y);
      if (this._ctx && exceedUnit) {
        this._ctx.lineTo(x, y);
      }
      if (exceedUnit) {
        this._xi = x;
        this._yi = y;
        this._pendingPtDist = 0;
      } else {
        const d2 = dx * dx + dy * dy;
        if (d2 > this._pendingPtDist) {
          this._pendingPtX = x;
          this._pendingPtY = y;
          this._pendingPtDist = d2;
        }
      }
      return this;
    }
    bezierCurveTo(x1, y1, x2, y2, x3, y3) {
      this._drawPendingPt();
      this.addData(CMD.C, x1, y1, x2, y2, x3, y3);
      if (this._ctx) {
        this._ctx.bezierCurveTo(x1, y1, x2, y2, x3, y3);
      }
      this._xi = x3;
      this._yi = y3;
      return this;
    }
    quadraticCurveTo(x1, y1, x2, y2) {
      this._drawPendingPt();
      this.addData(CMD.Q, x1, y1, x2, y2);
      if (this._ctx) {
        this._ctx.quadraticCurveTo(x1, y1, x2, y2);
      }
      this._xi = x2;
      this._yi = y2;
      return this;
    }
    arc(cx, cy, r, startAngle, endAngle, anticlockwise) {
      this._drawPendingPt();
      tmpAngles[0] = startAngle;
      tmpAngles[1] = endAngle;
      normalizeArcAngles(tmpAngles, anticlockwise);
      startAngle = tmpAngles[0];
      endAngle = tmpAngles[1];
      let delta = endAngle - startAngle;
      this.addData(
        CMD.A,
        cx,
        cy,
        r,
        r,
        startAngle,
        delta,
        0,
        anticlockwise ? 0 : 1
      );
      this._ctx && this._ctx.arc(cx, cy, r, startAngle, endAngle, anticlockwise);
      this._xi = mathCos2(endAngle) * r + cx;
      this._yi = mathSin2(endAngle) * r + cy;
      return this;
    }
    // TODO
    arcTo(x1, y1, x2, y2, radius) {
      this._drawPendingPt();
      if (this._ctx) {
        this._ctx.arcTo(x1, y1, x2, y2, radius);
      }
      return this;
    }
    // TODO
    rect(x, y, w, h) {
      this._drawPendingPt();
      this._ctx && this._ctx.rect(x, y, w, h);
      this.addData(CMD.R, x, y, w, h);
      return this;
    }
    closePath() {
      this._drawPendingPt();
      this.addData(CMD.Z);
      const ctx = this._ctx;
      const x0 = this._x0;
      const y0 = this._y0;
      if (ctx) {
        ctx.closePath();
      }
      this._xi = x0;
      this._yi = y0;
      return this;
    }
    fill(ctx) {
      ctx && ctx.fill();
      this.toStatic();
    }
    stroke(ctx) {
      ctx && ctx.stroke();
      this.toStatic();
    }
    len() {
      return this._len;
    }
    setData(data) {
      if (!this._saveData) {
        return;
      }
      const len2 = data.length;
      if (!(this.data && this.data.length === len2) && hasTypedArray) {
        this.data = new Float32Array(len2);
      }
      for (let i = 0; i < len2; i++) {
        this.data[i] = data[i];
      }
      this._len = len2;
    }
    appendPath(path) {
      if (!this._saveData) {
        return;
      }
      if (!(path instanceof Array)) {
        path = [path];
      }
      const len2 = path.length;
      let appendSize = 0;
      let offset = this._len;
      for (let i = 0; i < len2; i++) {
        appendSize += path[i].len();
      }
      const oldData = this.data;
      if (hasTypedArray && (oldData instanceof Float32Array || !oldData)) {
        this.data = new Float32Array(offset + appendSize);
        if (offset > 0 && oldData) {
          for (let k = 0; k < offset; k++) {
            this.data[k] = oldData[k];
          }
        }
      }
      for (let i = 0; i < len2; i++) {
        const appendPathData = path[i].data;
        for (let k = 0; k < appendPathData.length; k++) {
          this.data[offset++] = appendPathData[k];
        }
      }
      this._len = offset;
    }
    /**
     * 填充 Path 数据。
     * 尽量复用而不申明新的数组。大部分图形重绘的指令数据长度都是不变的。
     */
    addData(cmd, a, b, c, d, e2, f, g, h) {
      if (!this._saveData) {
        return;
      }
      let data = this.data;
      if (this._len + arguments.length > data.length) {
        this._expandData();
        data = this.data;
      }
      for (let i = 0; i < arguments.length; i++) {
        data[this._len++] = arguments[i];
      }
    }
    _drawPendingPt() {
      if (this._pendingPtDist > 0) {
        this._ctx && this._ctx.lineTo(this._pendingPtX, this._pendingPtY);
        this._pendingPtDist = 0;
      }
    }
    _expandData() {
      if (!(this.data instanceof Array)) {
        const newData = [];
        for (let i = 0; i < this._len; i++) {
          newData[i] = this.data[i];
        }
        this.data = newData;
      }
    }
    /**
     * Convert dynamic array to static Float32Array
     *
     * It will still use a normal array if command buffer length is less than 10
     * Because Float32Array itself may take more memory than a normal array.
     *
     * 10 length will make sure at least one M command and one A(arc) command.
     */
    toStatic() {
      if (!this._saveData) {
        return;
      }
      this._drawPendingPt();
      const data = this.data;
      if (data instanceof Array) {
        data.length = this._len;
        if (hasTypedArray && this._len > 11) {
          this.data = new Float32Array(data);
        }
      }
    }
    getBoundingRect() {
      min2[0] = min2[1] = min22[0] = min22[1] = Number.MAX_VALUE;
      max2[0] = max2[1] = max22[0] = max22[1] = -Number.MAX_VALUE;
      const data = this.data;
      let xi = 0;
      let yi = 0;
      let x0 = 0;
      let y0 = 0;
      let i;
      for (i = 0; i < this._len; ) {
        const cmd = data[i++];
        const isFirst = i === 1;
        if (isFirst) {
          xi = data[i];
          yi = data[i + 1];
          x0 = xi;
          y0 = yi;
        }
        switch (cmd) {
          case CMD.M:
            xi = x0 = data[i++];
            yi = y0 = data[i++];
            min22[0] = x0;
            min22[1] = y0;
            max22[0] = x0;
            max22[1] = y0;
            break;
          case CMD.L:
            fromLine(xi, yi, data[i], data[i + 1], min22, max22);
            xi = data[i++];
            yi = data[i++];
            break;
          case CMD.C:
            fromCubic(
              xi,
              yi,
              data[i++],
              data[i++],
              data[i++],
              data[i++],
              data[i],
              data[i + 1],
              min22,
              max22
            );
            xi = data[i++];
            yi = data[i++];
            break;
          case CMD.Q:
            fromQuadratic(
              xi,
              yi,
              data[i++],
              data[i++],
              data[i],
              data[i + 1],
              min22,
              max22
            );
            xi = data[i++];
            yi = data[i++];
            break;
          case CMD.A:
            const cx = data[i++];
            const cy = data[i++];
            const rx = data[i++];
            const ry = data[i++];
            const startAngle = data[i++];
            const endAngle = data[i++] + startAngle;
            i += 1;
            const anticlockwise = !data[i++];
            if (isFirst) {
              x0 = mathCos2(startAngle) * rx + cx;
              y0 = mathSin2(startAngle) * ry + cy;
            }
            fromArc(
              cx,
              cy,
              rx,
              ry,
              startAngle,
              endAngle,
              anticlockwise,
              min22,
              max22
            );
            xi = mathCos2(endAngle) * rx + cx;
            yi = mathSin2(endAngle) * ry + cy;
            break;
          case CMD.R:
            x0 = xi = data[i++];
            y0 = yi = data[i++];
            const width = data[i++];
            const height = data[i++];
            fromLine(x0, y0, x0 + width, y0 + height, min22, max22);
            break;
          case CMD.Z:
            xi = x0;
            yi = y0;
            break;
        }
        min(min2, min2, min22);
        max(max2, max2, max22);
      }
      if (i === 0) {
        min2[0] = min2[1] = max2[0] = max2[1] = 0;
      }
      return new BoundingRect_default(
        min2[0],
        min2[1],
        max2[0] - min2[0],
        max2[1] - min2[1]
      );
    }
    _calculateLength() {
      const data = this.data;
      const len2 = this._len;
      const ux = this._ux;
      const uy = this._uy;
      let xi = 0;
      let yi = 0;
      let x0 = 0;
      let y0 = 0;
      if (!this._pathSegLen) {
        this._pathSegLen = [];
      }
      const pathSegLen = this._pathSegLen;
      let pathTotalLen = 0;
      let segCount = 0;
      for (let i = 0; i < len2; ) {
        const cmd = data[i++];
        const isFirst = i === 1;
        if (isFirst) {
          xi = data[i];
          yi = data[i + 1];
          x0 = xi;
          y0 = yi;
        }
        let l = -1;
        switch (cmd) {
          case CMD.M:
            xi = x0 = data[i++];
            yi = y0 = data[i++];
            break;
          case CMD.L: {
            const x2 = data[i++];
            const y2 = data[i++];
            const dx = x2 - xi;
            const dy = y2 - yi;
            if (mathAbs2(dx) > ux || mathAbs2(dy) > uy || i === len2 - 1) {
              l = Math.sqrt(dx * dx + dy * dy);
              xi = x2;
              yi = y2;
            }
            break;
          }
          case CMD.C: {
            const x1 = data[i++];
            const y1 = data[i++];
            const x2 = data[i++];
            const y2 = data[i++];
            const x3 = data[i++];
            const y3 = data[i++];
            l = cubicLength(xi, yi, x1, y1, x2, y2, x3, y3, 10);
            xi = x3;
            yi = y3;
            break;
          }
          case CMD.Q: {
            const x1 = data[i++];
            const y1 = data[i++];
            const x2 = data[i++];
            const y2 = data[i++];
            l = quadraticLength(xi, yi, x1, y1, x2, y2, 10);
            xi = x2;
            yi = y2;
            break;
          }
          case CMD.A:
            const cx = data[i++];
            const cy = data[i++];
            const rx = data[i++];
            const ry = data[i++];
            const startAngle = data[i++];
            let delta = data[i++];
            const endAngle = delta + startAngle;
            i += 1;
            if (isFirst) {
              x0 = mathCos2(startAngle) * rx + cx;
              y0 = mathSin2(startAngle) * ry + cy;
            }
            l = mathMax3(rx, ry) * mathMin3(PI22, Math.abs(delta));
            xi = mathCos2(endAngle) * rx + cx;
            yi = mathSin2(endAngle) * ry + cy;
            break;
          case CMD.R: {
            x0 = xi = data[i++];
            y0 = yi = data[i++];
            const width = data[i++];
            const height = data[i++];
            l = width * 2 + height * 2;
            break;
          }
          case CMD.Z: {
            const dx = x0 - xi;
            const dy = y0 - yi;
            l = Math.sqrt(dx * dx + dy * dy);
            xi = x0;
            yi = y0;
            break;
          }
        }
        if (l >= 0) {
          pathSegLen[segCount++] = l;
          pathTotalLen += l;
        }
      }
      this._pathLen = pathTotalLen;
      return pathTotalLen;
    }
    /**
     * Rebuild path from current data
     * Rebuild path will not consider javascript implemented line dash.
     * @param {CanvasRenderingContext2D} ctx
     */
    rebuildPath(ctx, percent) {
      const d = this.data;
      const ux = this._ux;
      const uy = this._uy;
      const len2 = this._len;
      let x0;
      let y0;
      let xi;
      let yi;
      let x;
      let y;
      const drawPart = percent < 1;
      let pathSegLen;
      let pathTotalLen;
      let accumLength = 0;
      let segCount = 0;
      let displayedLength;
      let pendingPtDist = 0;
      let pendingPtX;
      let pendingPtY;
      if (drawPart) {
        if (!this._pathSegLen) {
          this._calculateLength();
        }
        pathSegLen = this._pathSegLen;
        pathTotalLen = this._pathLen;
        displayedLength = percent * pathTotalLen;
        if (!displayedLength) {
          return;
        }
      }
      lo: for (let i = 0; i < len2; ) {
        const cmd = d[i++];
        const isFirst = i === 1;
        if (isFirst) {
          xi = d[i];
          yi = d[i + 1];
          x0 = xi;
          y0 = yi;
        }
        if (cmd !== CMD.L && pendingPtDist > 0) {
          ctx.lineTo(pendingPtX, pendingPtY);
          pendingPtDist = 0;
        }
        switch (cmd) {
          case CMD.M:
            x0 = xi = d[i++];
            y0 = yi = d[i++];
            ctx.moveTo(xi, yi);
            break;
          case CMD.L: {
            x = d[i++];
            y = d[i++];
            const dx = mathAbs2(x - xi);
            const dy = mathAbs2(y - yi);
            if (dx > ux || dy > uy) {
              if (drawPart) {
                const l = pathSegLen[segCount++];
                if (accumLength + l > displayedLength) {
                  const t = (displayedLength - accumLength) / l;
                  ctx.lineTo(xi * (1 - t) + x * t, yi * (1 - t) + y * t);
                  break lo;
                }
                accumLength += l;
              }
              ctx.lineTo(x, y);
              xi = x;
              yi = y;
              pendingPtDist = 0;
            } else {
              const d2 = dx * dx + dy * dy;
              if (d2 > pendingPtDist) {
                pendingPtX = x;
                pendingPtY = y;
                pendingPtDist = d2;
              }
            }
            break;
          }
          case CMD.C: {
            const x1 = d[i++];
            const y1 = d[i++];
            const x2 = d[i++];
            const y2 = d[i++];
            const x3 = d[i++];
            const y3 = d[i++];
            if (drawPart) {
              const l = pathSegLen[segCount++];
              if (accumLength + l > displayedLength) {
                const t = (displayedLength - accumLength) / l;
                cubicSubdivide(xi, x1, x2, x3, t, tmpOutX);
                cubicSubdivide(yi, y1, y2, y3, t, tmpOutY);
                ctx.bezierCurveTo(tmpOutX[1], tmpOutY[1], tmpOutX[2], tmpOutY[2], tmpOutX[3], tmpOutY[3]);
                break lo;
              }
              accumLength += l;
            }
            ctx.bezierCurveTo(x1, y1, x2, y2, x3, y3);
            xi = x3;
            yi = y3;
            break;
          }
          case CMD.Q: {
            const x1 = d[i++];
            const y1 = d[i++];
            const x2 = d[i++];
            const y2 = d[i++];
            if (drawPart) {
              const l = pathSegLen[segCount++];
              if (accumLength + l > displayedLength) {
                const t = (displayedLength - accumLength) / l;
                quadraticSubdivide(xi, x1, x2, t, tmpOutX);
                quadraticSubdivide(yi, y1, y2, t, tmpOutY);
                ctx.quadraticCurveTo(tmpOutX[1], tmpOutY[1], tmpOutX[2], tmpOutY[2]);
                break lo;
              }
              accumLength += l;
            }
            ctx.quadraticCurveTo(x1, y1, x2, y2);
            xi = x2;
            yi = y2;
            break;
          }
          case CMD.A:
            const cx = d[i++];
            const cy = d[i++];
            const rx = d[i++];
            const ry = d[i++];
            let startAngle = d[i++];
            let delta = d[i++];
            const psi = d[i++];
            const anticlockwise = !d[i++];
            const r = rx > ry ? rx : ry;
            const isEllipse = mathAbs2(rx - ry) > 1e-3;
            let endAngle = startAngle + delta;
            let breakBuild = false;
            if (drawPart) {
              const l = pathSegLen[segCount++];
              if (accumLength + l > displayedLength) {
                endAngle = startAngle + delta * (displayedLength - accumLength) / l;
                breakBuild = true;
              }
              accumLength += l;
            }
            if (isEllipse && ctx.ellipse) {
              ctx.ellipse(cx, cy, rx, ry, psi, startAngle, endAngle, anticlockwise);
            } else {
              ctx.arc(cx, cy, r, startAngle, endAngle, anticlockwise);
            }
            if (breakBuild) {
              break lo;
            }
            if (isFirst) {
              x0 = mathCos2(startAngle) * rx + cx;
              y0 = mathSin2(startAngle) * ry + cy;
            }
            xi = mathCos2(endAngle) * rx + cx;
            yi = mathSin2(endAngle) * ry + cy;
            break;
          case CMD.R:
            x0 = xi = d[i];
            y0 = yi = d[i + 1];
            x = d[i++];
            y = d[i++];
            const width = d[i++];
            const height = d[i++];
            if (drawPart) {
              const l = pathSegLen[segCount++];
              if (accumLength + l > displayedLength) {
                let d2 = displayedLength - accumLength;
                ctx.moveTo(x, y);
                ctx.lineTo(x + mathMin3(d2, width), y);
                d2 -= width;
                if (d2 > 0) {
                  ctx.lineTo(x + width, y + mathMin3(d2, height));
                }
                d2 -= height;
                if (d2 > 0) {
                  ctx.lineTo(x + mathMax3(width - d2, 0), y + height);
                }
                d2 -= width;
                if (d2 > 0) {
                  ctx.lineTo(x, y + mathMax3(height - d2, 0));
                }
                break lo;
              }
              accumLength += l;
            }
            ctx.rect(x, y, width, height);
            break;
          case CMD.Z:
            if (drawPart) {
              const l = pathSegLen[segCount++];
              if (accumLength + l > displayedLength) {
                const t = (displayedLength - accumLength) / l;
                ctx.lineTo(xi * (1 - t) + x0 * t, yi * (1 - t) + y0 * t);
                break lo;
              }
              accumLength += l;
            }
            ctx.closePath();
            xi = x0;
            yi = y0;
        }
      }
    }
    clone() {
      const newProxy = new _PathProxy();
      const data = this.data;
      newProxy.data = data.slice ? data.slice() : Array.prototype.slice.call(data);
      newProxy._len = this._len;
      return newProxy;
    }
    canSave() {
      return !!this._saveData;
    }
    static {
      this.initDefaultProps = (function() {
        const proto = _PathProxy.prototype;
        proto._saveData = true;
        proto._ux = 0;
        proto._uy = 0;
        proto._pendingPtDist = 0;
        proto._version = 0;
      })();
    }
  };

  // ../../../zrender/src/contain/line.ts
  function containStroke(x0, y0, x1, y1, lineWidth, x, y) {
    if (lineWidth === 0) {
      return false;
    }
    const _l = lineWidth;
    let _a = 0;
    let _b = x0;
    if (y > y0 + _l && y > y1 + _l || y < y0 - _l && y < y1 - _l || x > x0 + _l && x > x1 + _l || x < x0 - _l && x < x1 - _l) {
      return false;
    }
    if (x0 !== x1) {
      _a = (y0 - y1) / (x0 - x1);
      _b = (x0 * y1 - x1 * y0) / (x0 - x1);
    } else {
      return Math.abs(x - x0) <= _l / 2;
    }
    const tmp = _a * x - y + _b;
    const _s = tmp * tmp / (_a * _a + 1);
    return _s <= _l / 2 * _l / 2;
  }

  // ../../../zrender/src/contain/cubic.ts
  function containStroke2(x0, y0, x1, y1, x2, y2, x3, y3, lineWidth, x, y) {
    if (lineWidth === 0) {
      return false;
    }
    const _l = lineWidth;
    if (y > y0 + _l && y > y1 + _l && y > y2 + _l && y > y3 + _l || y < y0 - _l && y < y1 - _l && y < y2 - _l && y < y3 - _l || x > x0 + _l && x > x1 + _l && x > x2 + _l && x > x3 + _l || x < x0 - _l && x < x1 - _l && x < x2 - _l && x < x3 - _l) {
      return false;
    }
    const d = cubicProjectPoint(
      x0,
      y0,
      x1,
      y1,
      x2,
      y2,
      x3,
      y3,
      x,
      y,
      null
    );
    return d <= _l / 2;
  }

  // ../../../zrender/src/contain/quadratic.ts
  function containStroke3(x0, y0, x1, y1, x2, y2, lineWidth, x, y) {
    if (lineWidth === 0) {
      return false;
    }
    const _l = lineWidth;
    if (y > y0 + _l && y > y1 + _l && y > y2 + _l || y < y0 - _l && y < y1 - _l && y < y2 - _l || x > x0 + _l && x > x1 + _l && x > x2 + _l || x < x0 - _l && x < x1 - _l && x < x2 - _l) {
      return false;
    }
    const d = quadraticProjectPoint(
      x0,
      y0,
      x1,
      y1,
      x2,
      y2,
      x,
      y,
      null
    );
    return d <= _l / 2;
  }

  // ../../../zrender/src/contain/util.ts
  var PI23 = Math.PI * 2;
  function normalizeRadian(angle) {
    angle %= PI23;
    if (angle < 0) {
      angle += PI23;
    }
    return angle;
  }

  // ../../../zrender/src/contain/arc.ts
  var PI24 = Math.PI * 2;
  function containStroke4(cx, cy, r, startAngle, endAngle, anticlockwise, lineWidth, x, y) {
    if (lineWidth === 0) {
      return false;
    }
    const _l = lineWidth;
    x -= cx;
    y -= cy;
    const d = Math.sqrt(x * x + y * y);
    if (d - _l > r || d + _l < r) {
      return false;
    }
    if (Math.abs(startAngle - endAngle) % PI24 < 1e-4) {
      return true;
    }
    if (anticlockwise) {
      const tmp = startAngle;
      startAngle = normalizeRadian(endAngle);
      endAngle = normalizeRadian(tmp);
    } else {
      startAngle = normalizeRadian(startAngle);
      endAngle = normalizeRadian(endAngle);
    }
    if (startAngle > endAngle) {
      endAngle += PI24;
    }
    let angle = Math.atan2(y, x);
    if (angle < 0) {
      angle += PI24;
    }
    return angle >= startAngle && angle <= endAngle || angle + PI24 >= startAngle && angle + PI24 <= endAngle;
  }

  // ../../../zrender/src/contain/windingLine.ts
  function windingLine(x0, y0, x1, y1, x, y) {
    if (y > y0 && y > y1 || y < y0 && y < y1) {
      return 0;
    }
    if (y1 === y0) {
      return 0;
    }
    const t = (y - y0) / (y1 - y0);
    let dir = y1 < y0 ? 1 : -1;
    if (t === 1 || t === 0) {
      dir = y1 < y0 ? 0.5 : -0.5;
    }
    const x_ = t * (x1 - x0) + x0;
    return x_ === x ? Infinity : x_ > x ? dir : 0;
  }

  // ../../../zrender/src/contain/path.ts
  var CMD2 = PathProxy.CMD;
  var PI25 = Math.PI * 2;
  var EPSILON5 = 1e-4;
  function isAroundEqual(a, b) {
    return Math.abs(a - b) < EPSILON5;
  }
  var roots = [-1, -1, -1];
  var extrema = [-1, -1];
  function swapExtrema() {
    const tmp = extrema[0];
    extrema[0] = extrema[1];
    extrema[1] = tmp;
  }
  function windingCubic(x0, y0, x1, y1, x2, y2, x3, y3, x, y) {
    if (y > y0 && y > y1 && y > y2 && y > y3 || y < y0 && y < y1 && y < y2 && y < y3) {
      return 0;
    }
    const nRoots = cubicRootAt(y0, y1, y2, y3, y, roots);
    if (nRoots === 0) {
      return 0;
    } else {
      let w = 0;
      let nExtrema = -1;
      let y0_;
      let y1_;
      for (let i = 0; i < nRoots; i++) {
        let t = roots[i];
        let unit = t === 0 || t === 1 ? 0.5 : 1;
        let x_ = cubicAt(x0, x1, x2, x3, t);
        if (x_ < x) {
          continue;
        }
        if (nExtrema < 0) {
          nExtrema = cubicExtrema(y0, y1, y2, y3, extrema);
          if (extrema[1] < extrema[0] && nExtrema > 1) {
            swapExtrema();
          }
          y0_ = cubicAt(y0, y1, y2, y3, extrema[0]);
          if (nExtrema > 1) {
            y1_ = cubicAt(y0, y1, y2, y3, extrema[1]);
          }
        }
        if (nExtrema === 2) {
          if (t < extrema[0]) {
            w += y0_ < y0 ? unit : -unit;
          } else if (t < extrema[1]) {
            w += y1_ < y0_ ? unit : -unit;
          } else {
            w += y3 < y1_ ? unit : -unit;
          }
        } else {
          if (t < extrema[0]) {
            w += y0_ < y0 ? unit : -unit;
          } else {
            w += y3 < y0_ ? unit : -unit;
          }
        }
      }
      return w;
    }
  }
  function windingQuadratic(x0, y0, x1, y1, x2, y2, x, y) {
    if (y > y0 && y > y1 && y > y2 || y < y0 && y < y1 && y < y2) {
      return 0;
    }
    const nRoots = quadraticRootAt(y0, y1, y2, y, roots);
    if (nRoots === 0) {
      return 0;
    } else {
      const t = quadraticExtremum(y0, y1, y2);
      if (t >= 0 && t <= 1) {
        let w = 0;
        let y_ = quadraticAt(y0, y1, y2, t);
        for (let i = 0; i < nRoots; i++) {
          let unit = roots[i] === 0 || roots[i] === 1 ? 0.5 : 1;
          let x_ = quadraticAt(x0, x1, x2, roots[i]);
          if (x_ < x) {
            continue;
          }
          if (roots[i] < t) {
            w += y_ < y0 ? unit : -unit;
          } else {
            w += y2 < y_ ? unit : -unit;
          }
        }
        return w;
      } else {
        const unit = roots[0] === 0 || roots[0] === 1 ? 0.5 : 1;
        const x_ = quadraticAt(x0, x1, x2, roots[0]);
        if (x_ < x) {
          return 0;
        }
        return y2 < y0 ? unit : -unit;
      }
    }
  }
  function windingArc(cx, cy, r, startAngle, endAngle, anticlockwise, x, y) {
    y -= cy;
    if (y > r || y < -r) {
      return 0;
    }
    const tmp = Math.sqrt(r * r - y * y);
    roots[0] = -tmp;
    roots[1] = tmp;
    const dTheta = Math.abs(startAngle - endAngle);
    if (dTheta < 1e-4) {
      return 0;
    }
    if (dTheta >= PI25 - 1e-4) {
      startAngle = 0;
      endAngle = PI25;
      const dir = anticlockwise ? 1 : -1;
      if (x >= roots[0] + cx && x <= roots[1] + cx) {
        return dir;
      } else {
        return 0;
      }
    }
    if (startAngle > endAngle) {
      const tmp2 = startAngle;
      startAngle = endAngle;
      endAngle = tmp2;
    }
    if (startAngle < 0) {
      startAngle += PI25;
      endAngle += PI25;
    }
    let w = 0;
    for (let i = 0; i < 2; i++) {
      const x_ = roots[i];
      if (x_ + cx > x) {
        let angle = Math.atan2(y, x_);
        let dir = anticlockwise ? 1 : -1;
        if (angle < 0) {
          angle = PI25 + angle;
        }
        if (angle >= startAngle && angle <= endAngle || angle + PI25 >= startAngle && angle + PI25 <= endAngle) {
          if (angle > Math.PI / 2 && angle < Math.PI * 1.5) {
            dir = -dir;
          }
          w += dir;
        }
      }
    }
    return w;
  }
  function containPath(path, lineWidth, isStroke, x, y) {
    const data = path.data;
    const len2 = path.len();
    let w = 0;
    let xi = 0;
    let yi = 0;
    let x0 = 0;
    let y0 = 0;
    let x1;
    let y1;
    for (let i = 0; i < len2; ) {
      const cmd = data[i++];
      const isFirst = i === 1;
      if (cmd === CMD2.M && i > 1) {
        if (!isStroke) {
          w += windingLine(xi, yi, x0, y0, x, y);
        }
      }
      if (isFirst) {
        xi = data[i];
        yi = data[i + 1];
        x0 = xi;
        y0 = yi;
      }
      switch (cmd) {
        case CMD2.M:
          x0 = data[i++];
          y0 = data[i++];
          xi = x0;
          yi = y0;
          break;
        case CMD2.L:
          if (isStroke) {
            if (containStroke(xi, yi, data[i], data[i + 1], lineWidth, x, y)) {
              return true;
            }
          } else {
            w += windingLine(xi, yi, data[i], data[i + 1], x, y) || 0;
          }
          xi = data[i++];
          yi = data[i++];
          break;
        case CMD2.C:
          if (isStroke) {
            if (containStroke2(
              xi,
              yi,
              data[i++],
              data[i++],
              data[i++],
              data[i++],
              data[i],
              data[i + 1],
              lineWidth,
              x,
              y
            )) {
              return true;
            }
          } else {
            w += windingCubic(
              xi,
              yi,
              data[i++],
              data[i++],
              data[i++],
              data[i++],
              data[i],
              data[i + 1],
              x,
              y
            ) || 0;
          }
          xi = data[i++];
          yi = data[i++];
          break;
        case CMD2.Q:
          if (isStroke) {
            if (containStroke3(
              xi,
              yi,
              data[i++],
              data[i++],
              data[i],
              data[i + 1],
              lineWidth,
              x,
              y
            )) {
              return true;
            }
          } else {
            w += windingQuadratic(
              xi,
              yi,
              data[i++],
              data[i++],
              data[i],
              data[i + 1],
              x,
              y
            ) || 0;
          }
          xi = data[i++];
          yi = data[i++];
          break;
        case CMD2.A:
          const cx = data[i++];
          const cy = data[i++];
          const rx = data[i++];
          const ry = data[i++];
          const theta = data[i++];
          const dTheta = data[i++];
          i += 1;
          const anticlockwise = !!(1 - data[i++]);
          x1 = Math.cos(theta) * rx + cx;
          y1 = Math.sin(theta) * ry + cy;
          if (!isFirst) {
            w += windingLine(xi, yi, x1, y1, x, y);
          } else {
            x0 = x1;
            y0 = y1;
          }
          const _x = (x - cx) * ry / rx + cx;
          if (isStroke) {
            if (containStroke4(
              cx,
              cy,
              ry,
              theta,
              theta + dTheta,
              anticlockwise,
              lineWidth,
              _x,
              y
            )) {
              return true;
            }
          } else {
            w += windingArc(
              cx,
              cy,
              ry,
              theta,
              theta + dTheta,
              anticlockwise,
              _x,
              y
            );
          }
          xi = Math.cos(theta + dTheta) * rx + cx;
          yi = Math.sin(theta + dTheta) * ry + cy;
          break;
        case CMD2.R:
          x0 = xi = data[i++];
          y0 = yi = data[i++];
          const width = data[i++];
          const height = data[i++];
          x1 = x0 + width;
          y1 = y0 + height;
          if (isStroke) {
            if (containStroke(x0, y0, x1, y0, lineWidth, x, y) || containStroke(x1, y0, x1, y1, lineWidth, x, y) || containStroke(x1, y1, x0, y1, lineWidth, x, y) || containStroke(x0, y1, x0, y0, lineWidth, x, y)) {
              return true;
            }
          } else {
            w += windingLine(x1, y0, x1, y1, x, y);
            w += windingLine(x0, y1, x0, y0, x, y);
          }
          break;
        case CMD2.Z:
          if (isStroke) {
            if (containStroke(
              xi,
              yi,
              x0,
              y0,
              lineWidth,
              x,
              y
            )) {
              return true;
            }
          } else {
            w += windingLine(xi, yi, x0, y0, x, y);
          }
          xi = x0;
          yi = y0;
          break;
      }
    }
    if (!isStroke && !isAroundEqual(yi, y0)) {
      w += windingLine(xi, yi, x0, y0, x, y) || 0;
    }
    return w !== 0;
  }
  function contain(pathProxy, x, y) {
    return containPath(pathProxy, 0, false, x, y);
  }
  function containStroke5(pathProxy, lineWidth, x, y) {
    return containPath(pathProxy, lineWidth, true, x, y);
  }

  // ../../../zrender/src/graphic/Path.ts
  var DEFAULT_PATH_STYLE = defaults({
    fill: "#000",
    stroke: null,
    strokePercent: 1,
    fillOpacity: 1,
    strokeOpacity: 1,
    lineDashOffset: 0,
    lineWidth: 1,
    lineCap: "butt",
    miterLimit: 10,
    strokeNoScale: false,
    strokeFirst: false
  }, DEFAULT_COMMON_STYLE);
  var DEFAULT_PATH_STYLE_PROTO = createStyleProto(DEFAULT_PATH_STYLE);
  var DEFAULT_PATH_ANIMATION_PROPS = {
    style: defaults({
      fill: true,
      stroke: true,
      strokePercent: true,
      fillOpacity: true,
      strokeOpacity: true,
      lineDashOffset: true,
      lineWidth: true,
      miterLimit: true
    }, DEFAULT_COMMON_ANIMATION_PROPS.style)
  };
  var pathCopyParams = TRANSFORMABLE_PROPS.concat([
    "invisible",
    "culling",
    "z",
    "z2",
    "zlevel",
    "parent"
  ]);
  var Path = class _Path extends Displayable_default {
    constructor(opts) {
      super(opts);
    }
    update() {
      super.update();
      const style = this.style;
      if (style.decal) {
        const decalEl = this._decalEl = this._decalEl || new _Path();
        if (decalEl.buildPath === _Path.prototype.buildPath) {
          decalEl.buildPath = (ctx) => {
            this.buildPath(ctx, this.shape);
          };
        }
        decalEl.silent = true;
        const decalElStyle = decalEl.style;
        for (let key in style) {
          if (decalElStyle[key] !== style[key]) {
            decalElStyle[key] = style[key];
          }
        }
        decalElStyle.fill = style.fill ? style.decal : null;
        decalElStyle.decal = null;
        decalElStyle.shadowColor = null;
        style.strokeFirst && (decalElStyle.stroke = null);
        for (let i = 0; i < pathCopyParams.length; ++i) {
          decalEl[pathCopyParams[i]] = this[pathCopyParams[i]];
        }
        decalEl.__dirty |= REDRAW_BIT;
      } else if (this._decalEl) {
        this._decalEl = null;
      }
    }
    getDecalElement() {
      return this._decalEl;
    }
    _init(props) {
      const keysArr = keys(props);
      this.shape = this.getDefaultShape();
      const defaultStyle = this.getDefaultStyle();
      if (defaultStyle) {
        this.useStyle(defaultStyle);
      }
      for (let i = 0; i < keysArr.length; i++) {
        const key = keysArr[i];
        const value = props[key];
        if (key === "style") {
          if (!this.style) {
            this.useStyle(value);
          } else {
            extend(this.style, value);
          }
        } else if (key === "shape") {
          extend(this.shape, value);
        } else {
          super.attrKV(key, value);
        }
      }
      if (!this.style) {
        this.useStyle({});
      }
    }
    getDefaultStyle() {
      return null;
    }
    // Needs to override
    getDefaultShape() {
      return {};
    }
    canBeInsideText() {
      return this.hasFill();
    }
    getInsideTextFill() {
      const pathFill = this.style.fill;
      if (pathFill !== "none") {
        if (isString(pathFill)) {
          const fillLum = lum(pathFill, 0);
          if (fillLum > 0.5) {
            return DARK_LABEL_COLOR;
          } else if (fillLum > 0.2) {
            return LIGHTER_LABEL_COLOR;
          }
          return LIGHT_LABEL_COLOR;
        } else if (pathFill) {
          return LIGHT_LABEL_COLOR;
        }
      }
      return DARK_LABEL_COLOR;
    }
    getInsideTextStroke(textFill) {
      const pathFill = this.style.fill;
      if (isString(pathFill)) {
        const zr = this.__zr;
        const isDarkMode2 = !!(zr && zr.isDarkMode());
        const isDarkLabel = lum(textFill, 0) < DARK_MODE_THRESHOLD;
        if (isDarkMode2 === isDarkLabel) {
          return pathFill;
        }
      }
    }
    // When bundling path, some shape may decide if use moveTo to begin a new subpath or closePath
    // Like in circle
    buildPath(ctx, shapeCfg, inBatch) {
    }
    pathUpdated() {
      this.__dirty &= ~SHAPE_CHANGED_BIT;
    }
    getUpdatedPathProxy(inBatch) {
      !this.path && this.createPathProxy();
      this.path.beginPath();
      this.buildPath(this.path, this.shape, inBatch);
      return this.path;
    }
    createPathProxy() {
      this.path = new PathProxy(false);
    }
    hasStroke() {
      const style = this.style;
      const stroke = style.stroke;
      return !(stroke == null || stroke === "none" || !(style.lineWidth > 0));
    }
    hasFill() {
      const style = this.style;
      const fill = style.fill;
      return fill != null && fill !== "none";
    }
    getBoundingRect() {
      let rect = this._rect;
      const style = this.style;
      const needsUpdateRect = !rect;
      if (needsUpdateRect) {
        let firstInvoke = false;
        if (!this.path) {
          firstInvoke = true;
          this.createPathProxy();
        }
        let path = this.path;
        if (firstInvoke || this.__dirty & SHAPE_CHANGED_BIT) {
          path.beginPath();
          this.buildPath(path, this.shape, false);
          this.pathUpdated();
        }
        rect = path.getBoundingRect();
      }
      this._rect = rect;
      if (this.hasStroke() && this.path && this.path.len() > 0) {
        const rectStroke = this._rectStroke || (this._rectStroke = rect.clone());
        if (this.__dirty || needsUpdateRect) {
          rectStroke.copy(rect);
          const lineScale = style.strokeNoScale ? this.getLineScale() : 1;
          let w = style.lineWidth;
          if (!this.hasFill()) {
            const strokeContainThreshold = this.strokeContainThreshold;
            w = Math.max(w, strokeContainThreshold == null ? 4 : strokeContainThreshold);
          }
          if (lineScale > 1e-10) {
            rectStroke.width += w / lineScale;
            rectStroke.height += w / lineScale;
            rectStroke.x -= w / lineScale / 2;
            rectStroke.y -= w / lineScale / 2;
          }
        }
        return rectStroke;
      }
      return rect;
    }
    contain(x, y) {
      const localPos = this.transformCoordToLocal(x, y);
      const rect = this.getBoundingRect();
      const style = this.style;
      x = localPos[0];
      y = localPos[1];
      if (rect.contain(x, y)) {
        const pathProxy = this.path;
        if (this.hasStroke()) {
          let lineWidth = style.lineWidth;
          let lineScale = style.strokeNoScale ? this.getLineScale() : 1;
          if (lineScale > 1e-10) {
            if (!this.hasFill()) {
              lineWidth = Math.max(lineWidth, this.strokeContainThreshold);
            }
            if (containStroke5(
              pathProxy,
              lineWidth / lineScale,
              x,
              y
            )) {
              return true;
            }
          }
        }
        if (this.hasFill()) {
          return contain(pathProxy, x, y);
        }
      }
      return false;
    }
    /**
     * Shape changed
     */
    dirtyShape() {
      this.__dirty |= SHAPE_CHANGED_BIT;
      if (this._rect) {
        this._rect = null;
      }
      if (this._decalEl) {
        this._decalEl.dirtyShape();
      }
      this.markRedraw();
    }
    dirty() {
      this.dirtyStyle();
      this.dirtyShape();
    }
    /**
     * Alias for animate('shape')
     * @param {boolean} loop
     */
    animateShape(loop) {
      return this.animate("shape", loop);
    }
    // Override updateDuringAnimation
    updateDuringAnimation(targetKey) {
      if (targetKey === "style") {
        this.dirtyStyle();
      } else if (targetKey === "shape") {
        this.dirtyShape();
      } else {
        this.markRedraw();
      }
    }
    // Overwrite attrKV
    attrKV(key, value) {
      if (key === "shape") {
        this.setShape(value);
      } else {
        super.attrKV(key, value);
      }
    }
    setShape(keyOrObj, value) {
      let shape = this.shape;
      if (!shape) {
        shape = this.shape = {};
      }
      if (typeof keyOrObj === "string") {
        shape[keyOrObj] = value;
      } else {
        extend(shape, keyOrObj);
      }
      this.dirtyShape();
      return this;
    }
    /**
     * If shape changed. used with dirtyShape
     */
    shapeChanged() {
      return !!(this.__dirty & SHAPE_CHANGED_BIT);
    }
    /**
     * Create a path style object with default values in it's prototype.
     * @override
     */
    createStyle(obj) {
      return createObject(DEFAULT_PATH_STYLE_PROTO, obj);
    }
    _innerSaveToNormal(toState) {
      super._innerSaveToNormal(toState);
      const normalState = this._normalState;
      if (toState.shape && !normalState.shape) {
        normalState.shape = extend({}, this.shape);
      }
    }
    _applyStateObj(stateName, state, normalState, keepCurrentStates, transition, animationCfg) {
      super._applyStateObj(stateName, state, normalState, keepCurrentStates, transition, animationCfg);
      if (this.__inHover === IN_HOVER_LAYER_KIND_ONLY_STYLE_CHANGE) {
        return;
      }
      const needsRestoreToNormal = !(state && keepCurrentStates);
      let targetShape;
      if (state && state.shape) {
        if (transition) {
          if (keepCurrentStates) {
            targetShape = state.shape;
          } else {
            targetShape = extend({}, normalState.shape);
            extend(targetShape, state.shape);
          }
        } else {
          targetShape = extend({}, keepCurrentStates ? this.shape : normalState.shape);
          extend(targetShape, state.shape);
        }
      } else if (needsRestoreToNormal) {
        targetShape = normalState.shape;
      }
      if (targetShape) {
        if (transition) {
          this.shape = extend({}, this.shape);
          const targetShapePrimaryProps = {};
          const shapeKeys = keys(targetShape);
          for (let i = 0; i < shapeKeys.length; i++) {
            const key = shapeKeys[i];
            if (typeof targetShape[key] === "object") {
              this.shape[key] = targetShape[key];
            } else {
              targetShapePrimaryProps[key] = targetShape[key];
            }
          }
          this._transitionState(stateName, {
            shape: targetShapePrimaryProps
          }, animationCfg);
        } else {
          this.shape = targetShape;
          this.dirtyShape();
        }
      }
    }
    _mergeStates(states) {
      const mergedState = super._mergeStates(states);
      let mergedShape;
      for (let i = 0; i < states.length; i++) {
        const state = states[i];
        if (state.shape) {
          mergedShape = mergedShape || {};
          this._mergeStyle(mergedShape, state.shape);
        }
      }
      if (mergedShape) {
        mergedState.shape = mergedShape;
      }
      return mergedState;
    }
    getAnimationStyleProps() {
      return DEFAULT_PATH_ANIMATION_PROPS;
    }
    /**
     * If path shape is zero area
     */
    isZeroArea() {
      return false;
    }
    /**
     * 扩展一个 Path element, 比如星形，圆等。
     * Extend a path element
     * @DEPRECATED Use class extends
     * @param props
     * @param props.type Path type
     * @param props.init Initialize
     * @param props.buildPath Overwrite buildPath method
     * @param props.style Extended default style config
     * @param props.shape Extended default shape config
     */
    static extend(defaultProps) {
      class Sub extends _Path {
        getDefaultStyle() {
          return clone(defaultProps.style);
        }
        getDefaultShape() {
          return clone(defaultProps.shape);
        }
        constructor(opts) {
          super(opts);
          defaultProps.init && defaultProps.init.call(this, opts);
        }
      }
      for (let key in defaultProps) {
        if (hasOwn(defaultProps, key) && typeof defaultProps[key] === "function") {
          Sub.prototype[key] = defaultProps[key];
        }
      }
      return Sub;
    }
    static {
      this.initDefaultProps = (function() {
        const pathProto = _Path.prototype;
        pathProto.type = "path";
        pathProto.strokeContainThreshold = 5;
        pathProto.segmentIgnoreThreshold = 0;
        pathProto.subPixelOptimize = false;
        pathProto.autoBatch = false;
        pathProto.__dirty = REDRAW_BIT | STYLE_CHANGED_BIT | SHAPE_CHANGED_BIT;
      })();
    }
  };
  var Path_default = Path;

  // ../../../zrender/src/tool/transformPath.ts
  var CMD3 = PathProxy.CMD;
  var points = [[], [], []];
  var mathSqrt2 = Math.sqrt;
  var mathAtan2 = Math.atan2;
  function transformPath(path, m2) {
    if (!m2) {
      return;
    }
    let data = path.data;
    const len2 = path.len();
    let cmd;
    let nPoint;
    let i;
    let j;
    let k;
    let p;
    const M = CMD3.M;
    const C = CMD3.C;
    const L = CMD3.L;
    const R = CMD3.R;
    const A = CMD3.A;
    const Q = CMD3.Q;
    for (i = 0, j = 0; i < len2; ) {
      cmd = data[i++];
      j = i;
      nPoint = 0;
      switch (cmd) {
        case M:
          nPoint = 1;
          break;
        case L:
          nPoint = 1;
          break;
        case C:
          nPoint = 3;
          break;
        case Q:
          nPoint = 2;
          break;
        case A:
          const x = m2[4];
          const y = m2[5];
          const sx = mathSqrt2(m2[0] * m2[0] + m2[1] * m2[1]);
          const sy = mathSqrt2(m2[2] * m2[2] + m2[3] * m2[3]);
          const angle = mathAtan2(-m2[1] / sy, m2[0] / sx);
          data[i] *= sx;
          data[i++] += x;
          data[i] *= sy;
          data[i++] += y;
          data[i++] *= sx;
          data[i++] *= sy;
          data[i++] += angle;
          data[i++] += angle;
          i += 2;
          j = i;
          break;
        case R:
          p[0] = data[i++];
          p[1] = data[i++];
          applyTransform(p, p, m2);
          data[j++] = p[0];
          data[j++] = p[1];
          p[0] += data[i++];
          p[1] += data[i++];
          applyTransform(p, p, m2);
          data[j++] = p[0];
          data[j++] = p[1];
      }
      for (k = 0; k < nPoint; k++) {
        let p2 = points[k];
        p2[0] = data[i++];
        p2[1] = data[i++];
        applyTransform(p2, p2, m2);
        data[j++] = p2[0];
        data[j++] = p2[1];
      }
    }
    path.increaseVersion();
  }

  // ../../../zrender/src/tool/path.ts
  var mathSqrt3 = Math.sqrt;
  var mathSin3 = Math.sin;
  var mathCos3 = Math.cos;
  var PI3 = Math.PI;
  function vMag(v) {
    return Math.sqrt(v[0] * v[0] + v[1] * v[1]);
  }
  function vRatio(u, v) {
    return (u[0] * v[0] + u[1] * v[1]) / (vMag(u) * vMag(v));
  }
  function vAngle(u, v) {
    return (u[0] * v[1] < u[1] * v[0] ? -1 : 1) * Math.acos(vRatio(u, v));
  }
  function processArc(x1, y1, x2, y2, fa, fs, rx, ry, psiDeg, cmd, path) {
    const psi = psiDeg * (PI3 / 180);
    const xp = mathCos3(psi) * (x1 - x2) / 2 + mathSin3(psi) * (y1 - y2) / 2;
    const yp = -1 * mathSin3(psi) * (x1 - x2) / 2 + mathCos3(psi) * (y1 - y2) / 2;
    const lambda = xp * xp / (rx * rx) + yp * yp / (ry * ry);
    if (lambda > 1) {
      rx *= mathSqrt3(lambda);
      ry *= mathSqrt3(lambda);
    }
    const f = (fa === fs ? -1 : 1) * mathSqrt3(
      (rx * rx * (ry * ry) - rx * rx * (yp * yp) - ry * ry * (xp * xp)) / (rx * rx * (yp * yp) + ry * ry * (xp * xp))
    ) || 0;
    const cxp = f * rx * yp / ry;
    const cyp = f * -ry * xp / rx;
    const cx = (x1 + x2) / 2 + mathCos3(psi) * cxp - mathSin3(psi) * cyp;
    const cy = (y1 + y2) / 2 + mathSin3(psi) * cxp + mathCos3(psi) * cyp;
    const theta = vAngle([1, 0], [(xp - cxp) / rx, (yp - cyp) / ry]);
    const u = [(xp - cxp) / rx, (yp - cyp) / ry];
    const v = [(-1 * xp - cxp) / rx, (-1 * yp - cyp) / ry];
    let dTheta = vAngle(u, v);
    if (vRatio(u, v) <= -1) {
      dTheta = PI3;
    }
    if (vRatio(u, v) >= 1) {
      dTheta = 0;
    }
    if (dTheta < 0) {
      const n = Math.round(dTheta / PI3 * 1e6) / 1e6;
      dTheta = PI3 * 2 + n % 2 * PI3;
    }
    path.addData(cmd, cx, cy, rx, ry, theta, dTheta, psi, fs);
  }
  var commandReg = /([mlvhzcqtsa])([^mlvhzcqtsa]*)/ig;
  var numberReg = /-?([0-9]*\.)?[0-9]+([eE]-?[0-9]+)?/g;
  function createPathProxyFromString(data) {
    const path = new PathProxy();
    if (!data) {
      return path;
    }
    let cpx = 0;
    let cpy = 0;
    let subpathX = cpx;
    let subpathY = cpy;
    let prevCmd;
    const CMD5 = PathProxy.CMD;
    const cmdList = data.match(commandReg);
    if (!cmdList) {
      return path;
    }
    for (let l = 0; l < cmdList.length; l++) {
      const cmdText = cmdList[l];
      let cmdStr = cmdText.charAt(0);
      let cmd;
      const p = cmdText.match(numberReg) || [];
      const pLen = p.length;
      for (let i = 0; i < pLen; i++) {
        p[i] = parseFloat(p[i]);
      }
      let off = 0;
      while (off < pLen) {
        let ctlPtx;
        let ctlPty;
        let rx;
        let ry;
        let psi;
        let fa;
        let fs;
        let x1 = cpx;
        let y1 = cpy;
        let len2;
        let pathData;
        switch (cmdStr) {
          case "l":
            cpx += p[off++];
            cpy += p[off++];
            cmd = CMD5.L;
            path.addData(cmd, cpx, cpy);
            break;
          case "L":
            cpx = p[off++];
            cpy = p[off++];
            cmd = CMD5.L;
            path.addData(cmd, cpx, cpy);
            break;
          case "m":
            cpx += p[off++];
            cpy += p[off++];
            cmd = CMD5.M;
            path.addData(cmd, cpx, cpy);
            subpathX = cpx;
            subpathY = cpy;
            cmdStr = "l";
            break;
          case "M":
            cpx = p[off++];
            cpy = p[off++];
            cmd = CMD5.M;
            path.addData(cmd, cpx, cpy);
            subpathX = cpx;
            subpathY = cpy;
            cmdStr = "L";
            break;
          case "h":
            cpx += p[off++];
            cmd = CMD5.L;
            path.addData(cmd, cpx, cpy);
            break;
          case "H":
            cpx = p[off++];
            cmd = CMD5.L;
            path.addData(cmd, cpx, cpy);
            break;
          case "v":
            cpy += p[off++];
            cmd = CMD5.L;
            path.addData(cmd, cpx, cpy);
            break;
          case "V":
            cpy = p[off++];
            cmd = CMD5.L;
            path.addData(cmd, cpx, cpy);
            break;
          case "C":
            cmd = CMD5.C;
            path.addData(
              cmd,
              p[off++],
              p[off++],
              p[off++],
              p[off++],
              p[off++],
              p[off++]
            );
            cpx = p[off - 2];
            cpy = p[off - 1];
            break;
          case "c":
            cmd = CMD5.C;
            path.addData(
              cmd,
              p[off++] + cpx,
              p[off++] + cpy,
              p[off++] + cpx,
              p[off++] + cpy,
              p[off++] + cpx,
              p[off++] + cpy
            );
            cpx += p[off - 2];
            cpy += p[off - 1];
            break;
          case "S":
            ctlPtx = cpx;
            ctlPty = cpy;
            len2 = path.len();
            pathData = path.data;
            if (prevCmd === CMD5.C) {
              ctlPtx += cpx - pathData[len2 - 4];
              ctlPty += cpy - pathData[len2 - 3];
            }
            cmd = CMD5.C;
            x1 = p[off++];
            y1 = p[off++];
            cpx = p[off++];
            cpy = p[off++];
            path.addData(cmd, ctlPtx, ctlPty, x1, y1, cpx, cpy);
            break;
          case "s":
            ctlPtx = cpx;
            ctlPty = cpy;
            len2 = path.len();
            pathData = path.data;
            if (prevCmd === CMD5.C) {
              ctlPtx += cpx - pathData[len2 - 4];
              ctlPty += cpy - pathData[len2 - 3];
            }
            cmd = CMD5.C;
            x1 = cpx + p[off++];
            y1 = cpy + p[off++];
            cpx += p[off++];
            cpy += p[off++];
            path.addData(cmd, ctlPtx, ctlPty, x1, y1, cpx, cpy);
            break;
          case "Q":
            x1 = p[off++];
            y1 = p[off++];
            cpx = p[off++];
            cpy = p[off++];
            cmd = CMD5.Q;
            path.addData(cmd, x1, y1, cpx, cpy);
            break;
          case "q":
            x1 = p[off++] + cpx;
            y1 = p[off++] + cpy;
            cpx += p[off++];
            cpy += p[off++];
            cmd = CMD5.Q;
            path.addData(cmd, x1, y1, cpx, cpy);
            break;
          case "T":
            ctlPtx = cpx;
            ctlPty = cpy;
            len2 = path.len();
            pathData = path.data;
            if (prevCmd === CMD5.Q) {
              ctlPtx += cpx - pathData[len2 - 4];
              ctlPty += cpy - pathData[len2 - 3];
            }
            cpx = p[off++];
            cpy = p[off++];
            cmd = CMD5.Q;
            path.addData(cmd, ctlPtx, ctlPty, cpx, cpy);
            break;
          case "t":
            ctlPtx = cpx;
            ctlPty = cpy;
            len2 = path.len();
            pathData = path.data;
            if (prevCmd === CMD5.Q) {
              ctlPtx += cpx - pathData[len2 - 4];
              ctlPty += cpy - pathData[len2 - 3];
            }
            cpx += p[off++];
            cpy += p[off++];
            cmd = CMD5.Q;
            path.addData(cmd, ctlPtx, ctlPty, cpx, cpy);
            break;
          case "A":
            rx = p[off++];
            ry = p[off++];
            psi = p[off++];
            fa = p[off++];
            fs = p[off++];
            x1 = cpx, y1 = cpy;
            cpx = p[off++];
            cpy = p[off++];
            cmd = CMD5.A;
            processArc(
              x1,
              y1,
              cpx,
              cpy,
              fa,
              fs,
              rx,
              ry,
              psi,
              cmd,
              path
            );
            break;
          case "a":
            rx = p[off++];
            ry = p[off++];
            psi = p[off++];
            fa = p[off++];
            fs = p[off++];
            x1 = cpx, y1 = cpy;
            cpx += p[off++];
            cpy += p[off++];
            cmd = CMD5.A;
            processArc(
              x1,
              y1,
              cpx,
              cpy,
              fa,
              fs,
              rx,
              ry,
              psi,
              cmd,
              path
            );
            break;
        }
      }
      if (cmdStr === "z" || cmdStr === "Z") {
        cmd = CMD5.Z;
        path.addData(cmd);
        cpx = subpathX;
        cpy = subpathY;
      }
      prevCmd = cmd;
    }
    path.toStatic();
    return path;
  }
  var SVGPath = class extends Path_default {
    applyTransform(m2) {
    }
  };
  function isPathProxy(path) {
    return path.setData != null;
  }
  function createPathOptions(str, opts) {
    const pathProxy = createPathProxyFromString(str);
    const innerOpts = extend({}, opts);
    innerOpts.buildPath = function(path) {
      const beProxy = isPathProxy(path);
      if (beProxy && path.canSave()) {
        path.appendPath(pathProxy);
        const ctx = path.getContext();
        if (ctx) {
          path.rebuildPath(ctx, 1);
        }
      } else {
        const ctx = beProxy ? path.getContext() : path;
        if (ctx) {
          pathProxy.rebuildPath(ctx, 1);
        }
      }
    };
    innerOpts.applyTransform = function(m2) {
      transformPath(pathProxy, m2);
      this.dirtyShape();
    };
    return innerOpts;
  }
  function createFromString(str, opts) {
    return new SVGPath(createPathOptions(str, opts));
  }
  function extendFromString(str, defaultOpts) {
    const innerOpts = createPathOptions(str, defaultOpts);
    class Sub extends SVGPath {
      constructor(opts) {
        super(opts);
        this.applyTransform = innerOpts.applyTransform;
        this.buildPath = innerOpts.buildPath;
      }
    }
    return Sub;
  }
  function mergePath(pathEls, opts) {
    const pathList = [];
    const len2 = pathEls.length;
    for (let i = 0; i < len2; i++) {
      const pathEl = pathEls[i];
      pathList.push(pathEl.getUpdatedPathProxy(true));
    }
    const pathBundle = new Path_default(opts);
    pathBundle.createPathProxy();
    pathBundle.buildPath = function(path) {
      if (isPathProxy(path)) {
        path.appendPath(pathList);
        const ctx = path.getContext();
        if (ctx) {
          path.rebuildPath(ctx, 1);
        }
      }
    };
    return pathBundle;
  }
  function clonePath(sourcePath, opts) {
    opts = opts || {};
    const path = new Path_default();
    if (sourcePath.shape) {
      path.setShape(sourcePath.shape);
    }
    path.setStyle(sourcePath.style);
    if (opts.bakeTransform) {
      transformPath(path.path, sourcePath.getComputedTransform());
    } else {
      if (opts.toLocal) {
        path.setLocalTransform(sourcePath.getComputedTransform());
      } else {
        path.copyTransform(sourcePath);
      }
    }
    path.buildPath = sourcePath.buildPath;
    path.applyTransform = path.applyTransform;
    path.z = sourcePath.z;
    path.z2 = sourcePath.z2;
    path.zlevel = sourcePath.zlevel;
    return path;
  }

  // ../../../zrender/src/graphic/Image.ts
  var DEFAULT_IMAGE_STYLE = defaults({
    x: 0,
    y: 0
  }, DEFAULT_COMMON_STYLE);
  var DEFAULT_IMAGE_STYLE_PROTO = createStyleProto(DEFAULT_IMAGE_STYLE);
  var DEFAULT_IMAGE_ANIMATION_PROPS = {
    style: defaults({
      x: true,
      y: true,
      width: true,
      height: true,
      sx: true,
      sy: true,
      sWidth: true,
      sHeight: true
    }, DEFAULT_COMMON_ANIMATION_PROPS.style)
  };
  function isImageLike(source) {
    return !!(source && typeof source !== "string" && source.width && source.height);
  }
  var ZRImage = class extends Displayable_default {
    /**
     * Create an image style object with default values in it's prototype.
     * @override
     */
    createStyle(obj) {
      return createObject(DEFAULT_IMAGE_STYLE_PROTO, obj);
    }
    _getSize(dim) {
      const style = this.style;
      let size = style[dim];
      if (size != null) {
        return size;
      }
      const imageSource = isImageLike(style.image) ? style.image : this.__image;
      if (!imageSource) {
        return 0;
      }
      const otherDim = dim === "width" ? "height" : "width";
      let otherDimSize = style[otherDim];
      if (otherDimSize == null) {
        return imageSource[dim];
      } else {
        return imageSource[dim] / imageSource[otherDim] * otherDimSize;
      }
    }
    getWidth() {
      return this._getSize("width");
    }
    getHeight() {
      return this._getSize("height");
    }
    getAnimationStyleProps() {
      return DEFAULT_IMAGE_ANIMATION_PROPS;
    }
    getBoundingRect() {
      const style = this.style;
      if (!this._rect) {
        this._rect = new BoundingRect_default(
          style.x || 0,
          style.y || 0,
          this.getWidth(),
          this.getHeight()
        );
      }
      return this._rect;
    }
  };
  ZRImage.prototype.type = "image";
  var Image_default = ZRImage;

  // ../../../zrender/src/graphic/shape/Circle.ts
  var CircleShape = class {
    constructor() {
      this.cx = 0;
      this.cy = 0;
      this.r = 0;
    }
  };
  var Circle = class extends Path_default {
    constructor(opts) {
      super(opts);
    }
    getDefaultShape() {
      return new CircleShape();
    }
    buildPath(ctx, shape) {
      ctx.moveTo(shape.cx + shape.r, shape.cy);
      ctx.arc(shape.cx, shape.cy, shape.r, 0, Math.PI * 2);
    }
  };
  Circle.prototype.type = "circle";
  var Circle_default = Circle;

  // ../../../zrender/src/graphic/helper/roundRect.ts
  function buildPath(ctx, shape) {
    let x = shape.x;
    let y = shape.y;
    let width = shape.width;
    let height = shape.height;
    let r = shape.r;
    let r1;
    let r2;
    let r3;
    let r4;
    if (width < 0) {
      x = x + width;
      width = -width;
    }
    if (height < 0) {
      y = y + height;
      height = -height;
    }
    if (typeof r === "number") {
      r1 = r2 = r3 = r4 = r;
    } else if (r instanceof Array) {
      if (r.length === 1) {
        r1 = r2 = r3 = r4 = r[0];
      } else if (r.length === 2) {
        r1 = r3 = r[0];
        r2 = r4 = r[1];
      } else if (r.length === 3) {
        r1 = r[0];
        r2 = r4 = r[1];
        r3 = r[2];
      } else {
        r1 = r[0];
        r2 = r[1];
        r3 = r[2];
        r4 = r[3];
      }
    } else {
      r1 = r2 = r3 = r4 = 0;
    }
    let total;
    if (r1 + r2 > width) {
      total = r1 + r2;
      r1 *= width / total;
      r2 *= width / total;
    }
    if (r3 + r4 > width) {
      total = r3 + r4;
      r3 *= width / total;
      r4 *= width / total;
    }
    if (r2 + r3 > height) {
      total = r2 + r3;
      r2 *= height / total;
      r3 *= height / total;
    }
    if (r1 + r4 > height) {
      total = r1 + r4;
      r1 *= height / total;
      r4 *= height / total;
    }
    ctx.moveTo(x + r1, y);
    ctx.lineTo(x + width - r2, y);
    r2 !== 0 && ctx.arc(x + width - r2, y + r2, r2, -Math.PI / 2, 0);
    ctx.lineTo(x + width, y + height - r3);
    r3 !== 0 && ctx.arc(x + width - r3, y + height - r3, r3, 0, Math.PI / 2);
    ctx.lineTo(x + r4, y + height);
    r4 !== 0 && ctx.arc(x + r4, y + height - r4, r4, Math.PI / 2, Math.PI);
    ctx.lineTo(x, y + r1);
    r1 !== 0 && ctx.arc(x + r1, y + r1, r1, Math.PI, Math.PI * 1.5);
    ctx.closePath();
  }

  // ../../../zrender/src/graphic/helper/subPixelOptimize.ts
  var round = Math.round;
  function subPixelOptimizeLine(outputShape, inputShape, style) {
    if (!inputShape) {
      return;
    }
    const x1 = inputShape.x1;
    const x2 = inputShape.x2;
    const y1 = inputShape.y1;
    const y2 = inputShape.y2;
    outputShape.x1 = x1;
    outputShape.x2 = x2;
    outputShape.y1 = y1;
    outputShape.y2 = y2;
    const lineWidth = style && style.lineWidth;
    if (!lineWidth) {
      return outputShape;
    }
    if (round(x1 * 2) === round(x2 * 2)) {
      outputShape.x1 = outputShape.x2 = subPixelOptimize(x1, lineWidth, true);
    }
    if (round(y1 * 2) === round(y2 * 2)) {
      outputShape.y1 = outputShape.y2 = subPixelOptimize(y1, lineWidth, true);
    }
    return outputShape;
  }
  function subPixelOptimizeRect(outputShape, inputShape, style) {
    if (!inputShape) {
      return;
    }
    const originX = inputShape.x;
    const originY = inputShape.y;
    const originWidth = inputShape.width;
    const originHeight = inputShape.height;
    outputShape.x = originX;
    outputShape.y = originY;
    outputShape.width = originWidth;
    outputShape.height = originHeight;
    const lineWidth = style && style.lineWidth;
    if (!lineWidth) {
      return outputShape;
    }
    outputShape.x = subPixelOptimize(originX, lineWidth, true);
    outputShape.y = subPixelOptimize(originY, lineWidth, true);
    outputShape.width = Math.max(
      subPixelOptimize(originX + originWidth, lineWidth, false) - outputShape.x,
      originWidth === 0 ? 0 : 1
    );
    outputShape.height = Math.max(
      subPixelOptimize(originY + originHeight, lineWidth, false) - outputShape.y,
      originHeight === 0 ? 0 : 1
    );
    return outputShape;
  }
  function subPixelOptimize(position, lineWidth, positiveOrNegative) {
    if (!lineWidth) {
      return position;
    }
    const doubledPosition = round(position * 2);
    return (doubledPosition + round(lineWidth)) % 2 === 0 ? doubledPosition / 2 : (doubledPosition + (positiveOrNegative ? 1 : -1)) / 2;
  }

  // ../../../zrender/src/graphic/shape/Rect.ts
  var RectShape = class {
    constructor() {
      this.x = 0;
      this.y = 0;
      this.width = 0;
      this.height = 0;
    }
  };
  var subPixelOptimizeOutputShape = {};
  var Rect = class extends Path_default {
    constructor(opts) {
      super(opts);
    }
    getDefaultShape() {
      return new RectShape();
    }
    buildPath(ctx, shape) {
      let x;
      let y;
      let width;
      let height;
      if (this.subPixelOptimize) {
        const optimizedShape = subPixelOptimizeRect(subPixelOptimizeOutputShape, shape, this.style);
        x = optimizedShape.x;
        y = optimizedShape.y;
        width = optimizedShape.width;
        height = optimizedShape.height;
        optimizedShape.r = shape.r;
        shape = optimizedShape;
      } else {
        x = shape.x;
        y = shape.y;
        width = shape.width;
        height = shape.height;
      }
      if (!shape.r) {
        ctx.rect(x, y, width, height);
      } else {
        buildPath(ctx, shape);
      }
    }
    isZeroArea() {
      return !this.shape.width || !this.shape.height;
    }
  };
  Rect.prototype.type = "rect";
  var Rect_default = Rect;

  // ../../../zrender/src/graphic/shape/Ellipse.ts
  var EllipseShape = class {
    constructor() {
      this.cx = 0;
      this.cy = 0;
      this.rx = 0;
      this.ry = 0;
    }
  };
  var Ellipse = class extends Path_default {
    constructor(opts) {
      super(opts);
    }
    getDefaultShape() {
      return new EllipseShape();
    }
    buildPath(ctx, shape) {
      const k = 0.5522848;
      const x = shape.cx;
      const y = shape.cy;
      const a = shape.rx;
      const b = shape.ry;
      const ox = a * k;
      const oy = b * k;
      ctx.moveTo(x - a, y);
      ctx.bezierCurveTo(x - a, y - oy, x - ox, y - b, x, y - b);
      ctx.bezierCurveTo(x + ox, y - b, x + a, y - oy, x + a, y);
      ctx.bezierCurveTo(x + a, y + oy, x + ox, y + b, x, y + b);
      ctx.bezierCurveTo(x - ox, y + b, x - a, y + oy, x - a, y);
      ctx.closePath();
    }
  };
  Ellipse.prototype.type = "ellipse";
  var Ellipse_default = Ellipse;

  // ../../../zrender/src/graphic/shape/Line.ts
  var subPixelOptimizeOutputShape2 = {};
  var LineShape = class {
    constructor() {
      // Start point
      this.x1 = 0;
      this.y1 = 0;
      // End point
      this.x2 = 0;
      this.y2 = 0;
      this.percent = 1;
    }
  };
  var Line = class extends Path_default {
    constructor(opts) {
      super(opts);
    }
    getDefaultStyle() {
      return {
        stroke: "#000",
        fill: null
      };
    }
    getDefaultShape() {
      return new LineShape();
    }
    buildPath(ctx, shape) {
      let x1;
      let y1;
      let x2;
      let y2;
      if (this.subPixelOptimize) {
        const optimizedShape = subPixelOptimizeLine(
          subPixelOptimizeOutputShape2,
          shape,
          this.style
        );
        x1 = optimizedShape.x1;
        y1 = optimizedShape.y1;
        x2 = optimizedShape.x2;
        y2 = optimizedShape.y2;
      } else {
        x1 = shape.x1;
        y1 = shape.y1;
        x2 = shape.x2;
        y2 = shape.y2;
      }
      const percent = shape.percent;
      if (percent === 0) {
        return;
      }
      ctx.moveTo(x1, y1);
      if (percent < 1) {
        x2 = x1 * (1 - percent) + x2 * percent;
        y2 = y1 * (1 - percent) + y2 * percent;
      }
      ctx.lineTo(x2, y2);
    }
    /**
     * Get point at percent
     */
    pointAt(p) {
      const shape = this.shape;
      return [
        shape.x1 * (1 - p) + shape.x2 * p,
        shape.y1 * (1 - p) + shape.y2 * p
      ];
    }
  };
  Line.prototype.type = "line";
  var Line_default = Line;

  // ../../../zrender/src/graphic/helper/smoothBezier.ts
  function smoothBezier(points2, smooth, isLoop, constraint) {
    const cps = [];
    const v = [];
    const v1 = [];
    const v2 = [];
    let prevPoint;
    let nextPoint;
    let min3;
    let max3;
    if (constraint) {
      min3 = [Infinity, Infinity];
      max3 = [-Infinity, -Infinity];
      for (let i = 0, len2 = points2.length; i < len2; i++) {
        min(min3, min3, points2[i]);
        max(max3, max3, points2[i]);
      }
      min(min3, min3, constraint[0]);
      max(max3, max3, constraint[1]);
    }
    for (let i = 0, len2 = points2.length; i < len2; i++) {
      const point = points2[i];
      if (isLoop) {
        prevPoint = points2[i ? i - 1 : len2 - 1];
        nextPoint = points2[(i + 1) % len2];
      } else {
        if (i === 0 || i === len2 - 1) {
          cps.push(clone2(points2[i]));
          continue;
        } else {
          prevPoint = points2[i - 1];
          nextPoint = points2[i + 1];
        }
      }
      sub(v, nextPoint, prevPoint);
      scale(v, v, smooth);
      let d0 = distance(point, prevPoint);
      let d1 = distance(point, nextPoint);
      const sum = d0 + d1;
      if (sum !== 0) {
        d0 /= sum;
        d1 /= sum;
      }
      scale(v1, v, -d0);
      scale(v2, v, d1);
      const cp0 = add([], point, v1);
      const cp1 = add([], point, v2);
      if (constraint) {
        max(cp0, cp0, min3);
        min(cp0, cp0, max3);
        max(cp1, cp1, min3);
        min(cp1, cp1, max3);
      }
      cps.push(cp0);
      cps.push(cp1);
    }
    if (isLoop) {
      cps.push(cps.shift());
    }
    return cps;
  }

  // ../../../zrender/src/graphic/helper/poly.ts
  function buildPath2(ctx, shape, closePath) {
    const smooth = shape.smooth;
    let points2 = shape.points;
    if (points2 && points2.length >= 2) {
      if (smooth) {
        const controlPoints = smoothBezier(
          points2,
          smooth,
          closePath,
          shape.smoothConstraint
        );
        ctx.moveTo(points2[0][0], points2[0][1]);
        const len2 = points2.length;
        for (let i = 0; i < (closePath ? len2 : len2 - 1); i++) {
          const cp1 = controlPoints[i * 2];
          const cp2 = controlPoints[i * 2 + 1];
          const p = points2[(i + 1) % len2];
          ctx.bezierCurveTo(
            cp1[0],
            cp1[1],
            cp2[0],
            cp2[1],
            p[0],
            p[1]
          );
        }
      } else {
        ctx.moveTo(points2[0][0], points2[0][1]);
        for (let i = 1, l = points2.length; i < l; i++) {
          ctx.lineTo(points2[i][0], points2[i][1]);
        }
      }
      closePath && ctx.closePath();
    }
  }

  // ../../../zrender/src/graphic/shape/Polygon.ts
  var PolygonShape = class {
    constructor() {
      this.points = null;
      this.smooth = 0;
      this.smoothConstraint = null;
    }
  };
  var Polygon = class extends Path_default {
    constructor(opts) {
      super(opts);
    }
    getDefaultShape() {
      return new PolygonShape();
    }
    buildPath(ctx, shape) {
      buildPath2(ctx, shape, true);
    }
  };
  Polygon.prototype.type = "polygon";
  var Polygon_default = Polygon;

  // ../../../zrender/src/graphic/shape/Polyline.ts
  var PolylineShape = class {
    constructor() {
      this.points = null;
      // Percent of displayed polyline. For animating purpose
      this.percent = 1;
      this.smooth = 0;
      this.smoothConstraint = null;
    }
  };
  var Polyline = class extends Path_default {
    constructor(opts) {
      super(opts);
    }
    getDefaultStyle() {
      return {
        stroke: "#000",
        fill: null
      };
    }
    getDefaultShape() {
      return new PolylineShape();
    }
    buildPath(ctx, shape) {
      buildPath2(ctx, shape, false);
    }
  };
  Polyline.prototype.type = "polyline";
  var Polyline_default = Polyline;

  // ../../../zrender/src/graphic/Gradient.ts
  var Gradient = class {
    constructor(colorStops) {
      this.colorStops = colorStops || [];
    }
    addColorStop(offset, color) {
      this.colorStops.push({
        offset,
        color
      });
    }
  };

  // ../../../zrender/src/graphic/LinearGradient.ts
  var LinearGradient = class extends Gradient {
    constructor(x, y, x2, y2, colorStops, globalCoord) {
      super(colorStops);
      this.x = x == null ? 0 : x;
      this.y = y == null ? 0 : y;
      this.x2 = x2 == null ? 1 : x2;
      this.y2 = y2 == null ? 0 : y2;
      this.type = "linear";
      this.global = globalCoord || false;
    }
  };

  // ../../../zrender/src/graphic/RadialGradient.ts
  var RadialGradient = class extends Gradient {
    constructor(x, y, r, colorStops, globalCoord) {
      super(colorStops);
      this.x = x == null ? 0.5 : x;
      this.y = y == null ? 0.5 : y;
      this.r = r == null ? 0.5 : r;
      this.type = "radial";
      this.global = globalCoord || false;
    }
  };
  var RadialGradient_default = RadialGradient;

  // ../../../zrender/src/graphic/helper/image.ts
  var globalImageCache = new LRU(50);
  function findExistImage(newImageOrSrc) {
    if (typeof newImageOrSrc === "string") {
      const cachedImgObj = globalImageCache.get(newImageOrSrc);
      return cachedImgObj && cachedImgObj.image;
    } else {
      return newImageOrSrc;
    }
  }
  function createOrUpdateImage(newImageOrSrc, image, hostEl, onload, cbPayload) {
    if (!newImageOrSrc) {
      return image;
    } else if (typeof newImageOrSrc === "string") {
      if (image && image.__zrImageSrc === newImageOrSrc || !hostEl) {
        return image;
      }
      const cachedImgObj = globalImageCache.get(newImageOrSrc);
      const pendingWrap = { hostEl, cb: onload, cbPayload };
      if (cachedImgObj) {
        image = cachedImgObj.image;
        !isImageReady(image) && cachedImgObj.pending.push(pendingWrap);
      } else {
        image = platformApi.loadImage(
          newImageOrSrc,
          imageOnLoad,
          imageOnLoad
        );
        image.__zrImageSrc = newImageOrSrc;
        globalImageCache.put(
          newImageOrSrc,
          image.__cachedImgObj = {
            image,
            pending: [pendingWrap]
          }
        );
      }
      return image;
    } else {
      return newImageOrSrc;
    }
  }
  function imageOnLoad() {
    const cachedImgObj = this.__cachedImgObj;
    this.onload = this.onerror = this.__cachedImgObj = null;
    for (let i = 0; i < cachedImgObj.pending.length; i++) {
      const pendingWrap = cachedImgObj.pending[i];
      const cb = pendingWrap.cb;
      cb && cb(this, pendingWrap.cbPayload);
      pendingWrap.hostEl.dirty();
    }
    cachedImgObj.pending.length = 0;
  }
  function isImageReady(image) {
    return image && image.width && image.height;
  }

  // ../../../zrender/src/graphic/helper/parseText.ts
  var STYLE_REG = /\{([a-zA-Z0-9_]+)\|([^}]*)\}/g;
  function truncateText2(out2, text, containerWidth, font, ellipsis, options) {
    if (!containerWidth) {
      out2.text = "";
      out2.isTruncated = false;
      return;
    }
    const textLines = (text + "").split("\n");
    options = prepareTruncateOptions(containerWidth, font, ellipsis, options);
    let isTruncated = false;
    const truncateOut = {};
    for (let i = 0, len2 = textLines.length; i < len2; i++) {
      truncateSingleLine(truncateOut, textLines[i], options);
      textLines[i] = truncateOut.textLine;
      isTruncated = isTruncated || truncateOut.isTruncated;
    }
    out2.text = textLines.join("\n");
    out2.isTruncated = isTruncated;
  }
  function prepareTruncateOptions(containerWidth, font, ellipsis, options) {
    options = options || {};
    let preparedOpts = extend({}, options);
    ellipsis = retrieve2(ellipsis, "...");
    preparedOpts.maxIterations = retrieve2(options.maxIterations, 2);
    const minChar = preparedOpts.minChar = retrieve2(options.minChar, 0);
    const fontMeasureInfo = preparedOpts.fontMeasureInfo = ensureFontMeasureInfo(font);
    const ascCharWidth = fontMeasureInfo.asciiCharWidth;
    preparedOpts.placeholder = retrieve2(options.placeholder, "");
    let contentWidth = containerWidth = Math.max(0, containerWidth - 1);
    for (let i = 0; i < minChar && contentWidth >= ascCharWidth; i++) {
      contentWidth -= ascCharWidth;
    }
    let ellipsisWidth = measureWidth(fontMeasureInfo, ellipsis);
    if (ellipsisWidth > contentWidth) {
      ellipsis = "";
      ellipsisWidth = 0;
    }
    contentWidth = containerWidth - ellipsisWidth;
    preparedOpts.ellipsis = ellipsis;
    preparedOpts.ellipsisWidth = ellipsisWidth;
    preparedOpts.contentWidth = contentWidth;
    preparedOpts.containerWidth = containerWidth;
    return preparedOpts;
  }
  function truncateSingleLine(out2, textLine, options) {
    const containerWidth = options.containerWidth;
    const contentWidth = options.contentWidth;
    const fontMeasureInfo = options.fontMeasureInfo;
    if (!containerWidth) {
      out2.textLine = "";
      out2.isTruncated = false;
      return;
    }
    let lineWidth = measureWidth(fontMeasureInfo, textLine);
    if (lineWidth <= containerWidth) {
      out2.textLine = textLine;
      out2.isTruncated = false;
      return;
    }
    for (let j = 0; ; j++) {
      if (lineWidth <= contentWidth || j >= options.maxIterations) {
        textLine += options.ellipsis;
        break;
      }
      const subLength = j === 0 ? estimateLength(textLine, contentWidth, fontMeasureInfo) : lineWidth > 0 ? Math.floor(textLine.length * contentWidth / lineWidth) : 0;
      textLine = textLine.substr(0, subLength);
      lineWidth = measureWidth(fontMeasureInfo, textLine);
    }
    if (textLine === "") {
      textLine = options.placeholder;
    }
    out2.textLine = textLine;
    out2.isTruncated = true;
  }
  function estimateLength(text, contentWidth, fontMeasureInfo) {
    let width = 0;
    let i = 0;
    for (let len2 = text.length; i < len2 && width < contentWidth; i++) {
      width += measureCharWidth(fontMeasureInfo, text.charCodeAt(i));
    }
    return i;
  }
  function parsePlainText(rawText, style, defaultOuterWidth, defaultOuterHeight) {
    const text = formatText(rawText);
    const overflow = style.overflow;
    const padding = style.padding;
    const paddingH = padding ? padding[1] + padding[3] : 0;
    const paddingV = padding ? padding[0] + padding[2] : 0;
    const font = style.font;
    const truncate = overflow === "truncate";
    const calculatedLineHeight = getLineHeight(font);
    const lineHeight = retrieve2(style.lineHeight, calculatedLineHeight);
    const truncateLineOverflow = style.lineOverflow === "truncate";
    let isTruncated = false;
    let width = style.width;
    if (width == null && defaultOuterWidth != null) {
      width = defaultOuterWidth - paddingH;
    }
    let height = style.height;
    if (height == null && defaultOuterHeight != null) {
      height = defaultOuterHeight - paddingV;
    }
    let lines;
    if (width != null && (overflow === "break" || overflow === "breakAll")) {
      lines = text ? wrapText(text, style.font, width, overflow === "breakAll", 0).lines : [];
    } else {
      lines = text ? text.split("\n") : [];
    }
    let contentHeight = lines.length * lineHeight;
    if (height == null) {
      height = contentHeight;
    }
    if (contentHeight > height && truncateLineOverflow) {
      const lineCount = Math.floor(height / lineHeight);
      isTruncated = isTruncated || lines.length > lineCount;
      lines = lines.slice(0, lineCount);
      contentHeight = lines.length * lineHeight;
    }
    if (text && truncate && width != null) {
      const options = prepareTruncateOptions(width, font, style.ellipsis, {
        minChar: style.truncateMinChar,
        placeholder: style.placeholder
      });
      const singleOut = {};
      for (let i = 0; i < lines.length; i++) {
        truncateSingleLine(singleOut, lines[i], options);
        lines[i] = singleOut.textLine;
        isTruncated = isTruncated || singleOut.isTruncated;
      }
    }
    let outerHeight = height;
    let contentWidth = 0;
    const fontMeasureInfo = ensureFontMeasureInfo(font);
    for (let i = 0; i < lines.length; i++) {
      contentWidth = Math.max(measureWidth(fontMeasureInfo, lines[i]), contentWidth);
    }
    if (width == null) {
      width = contentWidth;
    }
    let outerWidth = width;
    outerHeight += paddingV;
    outerWidth += paddingH;
    return {
      lines,
      height,
      outerWidth,
      outerHeight,
      lineHeight,
      calculatedLineHeight,
      contentWidth,
      contentHeight,
      width,
      isTruncated
    };
  }
  var RichTextToken = class {
  };
  var RichTextLine = class {
    constructor(tokens) {
      this.tokens = [];
      if (tokens) {
        this.tokens = tokens;
      }
    }
  };
  var RichTextContentBlock = class {
    constructor() {
      // i.e. `retrieve2(outermostStyle.width, contentWidth)`.
      // exclude outermost style.padding.
      this.width = 0;
      this.height = 0;
      // Calculated text width/height based on content (including tokenStyle.padding).
      this.contentWidth = 0;
      this.contentHeight = 0;
      // i.e., contentBlock.width/height + outermostStyle.padding
      // `borderWidth` is not included here, because historically Path is placed regardless of `lineWidth`,
      // and `outerWidth`/`outerHeight` is used to calculate placement.
      this.outerWidth = 0;
      this.outerHeight = 0;
      this.lines = [];
      // Be `true` if and only if the result text is modified due to overflow, due to
      // settings on either `overflow` or `lineOverflow`
      this.isTruncated = false;
    }
  };
  function parseRichText(rawText, style, defaultOuterWidth, defaultOuterHeight, topTextAlign) {
    const contentBlock = new RichTextContentBlock();
    const text = formatText(rawText);
    if (!text) {
      return contentBlock;
    }
    const stlPadding = style.padding;
    const stlPaddingH = stlPadding ? stlPadding[1] + stlPadding[3] : 0;
    const stlPaddingV = stlPadding ? stlPadding[0] + stlPadding[2] : 0;
    let topWidth = style.width;
    if (topWidth == null && defaultOuterWidth != null) {
      topWidth = defaultOuterWidth - stlPaddingH;
    }
    let topHeight = style.height;
    if (topHeight == null && defaultOuterHeight != null) {
      topHeight = defaultOuterHeight - stlPaddingV;
    }
    const overflow = style.overflow;
    let wrapInfo = (overflow === "break" || overflow === "breakAll") && topWidth != null ? { width: topWidth, accumWidth: 0, breakAll: overflow === "breakAll" } : null;
    let lastIndex = STYLE_REG.lastIndex = 0;
    let result;
    while ((result = STYLE_REG.exec(text)) != null) {
      const matchedIndex = result.index;
      if (matchedIndex > lastIndex) {
        pushTokens(contentBlock, text.substring(lastIndex, matchedIndex), style, wrapInfo);
      }
      pushTokens(contentBlock, result[2], style, wrapInfo, result[1]);
      lastIndex = STYLE_REG.lastIndex;
    }
    if (lastIndex < text.length) {
      pushTokens(contentBlock, text.substring(lastIndex, text.length), style, wrapInfo);
    }
    let pendingList = [];
    let calculatedHeight = 0;
    let calculatedWidth = 0;
    const truncate = overflow === "truncate";
    const truncateLine = style.lineOverflow === "truncate";
    const tmpTruncateOut = {};
    function finishLine(line, lineWidth, lineHeight) {
      line.width = lineWidth;
      line.lineHeight = lineHeight;
      calculatedHeight += lineHeight;
      calculatedWidth = Math.max(calculatedWidth, lineWidth);
    }
    outer: for (let i = 0; i < contentBlock.lines.length; i++) {
      const line = contentBlock.lines[i];
      let lineHeight = 0;
      let lineWidth = 0;
      for (let j = 0; j < line.tokens.length; j++) {
        const token = line.tokens[j];
        const tokenStyle = retrieveRichStyleOption(style.rich, token.styleName);
        const textPadding = token.textPadding = tokenStyle.padding;
        const paddingH = textPadding ? textPadding[1] + textPadding[3] : 0;
        const font = token.font = tokenStyle.font || style.font;
        token.contentHeight = getLineHeight(font);
        let tokenHeight = retrieve2(
          // textHeight should not be inherited, consider it can be specified
          // as box height of the block.
          tokenStyle.height,
          token.contentHeight
        );
        token.innerHeight = tokenHeight;
        textPadding && (tokenHeight += textPadding[0] + textPadding[2]);
        token.height = tokenHeight;
        token.lineHeight = retrieve3(
          tokenStyle.lineHeight,
          style.lineHeight,
          tokenHeight
        );
        token.align = tokenStyle && tokenStyle.align || topTextAlign;
        token.verticalAlign = tokenStyle && tokenStyle.verticalAlign || "middle";
        if (truncateLine && topHeight != null && calculatedHeight + token.lineHeight > topHeight) {
          const originalLength = contentBlock.lines.length;
          if (j > 0) {
            line.tokens = line.tokens.slice(0, j);
            finishLine(line, lineWidth, lineHeight);
            contentBlock.lines = contentBlock.lines.slice(0, i + 1);
          } else {
            contentBlock.lines = contentBlock.lines.slice(0, i);
          }
          contentBlock.isTruncated = contentBlock.isTruncated || contentBlock.lines.length < originalLength;
          break outer;
        }
        let styleTokenWidth = tokenStyle.width;
        let tokenWidthNotSpecified = styleTokenWidth == null || styleTokenWidth === "auto";
        if (typeof styleTokenWidth === "string" && styleTokenWidth.charAt(styleTokenWidth.length - 1) === "%") {
          token.percentWidth = styleTokenWidth;
          pendingList.push(token);
          token.contentWidth = measureWidth(ensureFontMeasureInfo(font), token.text);
        } else {
          if (tokenWidthNotSpecified) {
            const textBackgroundColor = tokenStyle.backgroundColor;
            let bgImg = textBackgroundColor && textBackgroundColor.image;
            if (bgImg) {
              bgImg = findExistImage(bgImg);
              if (isImageReady(bgImg)) {
                token.width = Math.max(token.width, bgImg.width * tokenHeight / bgImg.height);
              }
            }
          }
          const remainTruncWidth = truncate && topWidth != null ? topWidth - lineWidth : null;
          if (remainTruncWidth != null && remainTruncWidth < token.width) {
            if (!tokenWidthNotSpecified || remainTruncWidth < paddingH) {
              token.text = "";
              token.width = token.contentWidth = 0;
            } else {
              truncateText2(
                tmpTruncateOut,
                token.text,
                remainTruncWidth - paddingH,
                font,
                style.ellipsis,
                { minChar: style.truncateMinChar }
              );
              token.text = tmpTruncateOut.text;
              contentBlock.isTruncated = contentBlock.isTruncated || tmpTruncateOut.isTruncated;
              token.width = token.contentWidth = measureWidth(ensureFontMeasureInfo(font), token.text);
            }
          } else {
            token.contentWidth = measureWidth(ensureFontMeasureInfo(font), token.text);
          }
        }
        token.width += paddingH;
        lineWidth += token.width;
        tokenStyle && (lineHeight = Math.max(lineHeight, token.lineHeight));
      }
      finishLine(line, lineWidth, lineHeight);
    }
    contentBlock.outerWidth = contentBlock.width = retrieve2(topWidth, calculatedWidth);
    contentBlock.outerHeight = contentBlock.height = retrieve2(topHeight, calculatedHeight);
    contentBlock.contentHeight = calculatedHeight;
    contentBlock.contentWidth = calculatedWidth;
    contentBlock.outerWidth += stlPaddingH;
    contentBlock.outerHeight += stlPaddingV;
    for (let i = 0; i < pendingList.length; i++) {
      const token = pendingList[i];
      const percentWidth = token.percentWidth;
      token.width = parseInt(percentWidth, 10) / 100 * contentBlock.width;
    }
    return contentBlock;
  }
  function pushTokens(block, str, style, wrapInfo, styleName) {
    const isEmptyStr = str === "";
    const tokenStyle = retrieveRichStyleOption(style.rich, styleName);
    const lines = block.lines;
    const font = tokenStyle.font || style.font;
    let newLine = false;
    let strLines;
    let linesWidths;
    if (wrapInfo) {
      const tokenPadding = tokenStyle.padding;
      let tokenPaddingH = tokenPadding ? tokenPadding[1] + tokenPadding[3] : 0;
      if (tokenStyle.width != null && tokenStyle.width !== "auto") {
        const outerWidth = parsePercent(tokenStyle.width, wrapInfo.width) + tokenPaddingH;
        if (lines.length > 0) {
          if (outerWidth + wrapInfo.accumWidth > wrapInfo.width) {
            strLines = str.split("\n");
            newLine = true;
          }
        }
        wrapInfo.accumWidth = outerWidth;
      } else {
        const res = wrapText(str, font, wrapInfo.width, wrapInfo.breakAll, wrapInfo.accumWidth);
        wrapInfo.accumWidth = res.accumWidth + tokenPaddingH;
        linesWidths = res.linesWidths;
        strLines = res.lines;
      }
    }
    if (!strLines) {
      strLines = str.split("\n");
    }
    const fontMeasureInfo = ensureFontMeasureInfo(font);
    for (let i = 0; i < strLines.length; i++) {
      const text = strLines[i];
      const token = new RichTextToken();
      token.styleName = styleName;
      token.text = text;
      token.isLineHolder = !text && !isEmptyStr;
      if (typeof tokenStyle.width === "number") {
        token.width = tokenStyle.width;
      } else {
        token.width = linesWidths ? linesWidths[i] : measureWidth(fontMeasureInfo, text);
      }
      if (!i && !newLine) {
        const tokens = (lines[lines.length - 1] || (lines[0] = new RichTextLine())).tokens;
        const tokensLen = tokens.length;
        tokensLen === 1 && tokens[0].isLineHolder ? tokens[0] = token : (text || !tokensLen || isEmptyStr) && tokens.push(token);
      } else {
        lines.push(new RichTextLine([token]));
      }
    }
  }
  function isAlphabeticLetter(ch) {
    let code = ch.charCodeAt(0);
    return code >= 32 && code <= 591 || code >= 880 && code <= 4351 || code >= 4608 && code <= 5119 || code >= 7680 && code <= 8303;
  }
  var breakCharMap = reduce(",&?/;] ".split(""), function(obj, ch) {
    obj[ch] = true;
    return obj;
  }, createObject());
  function isWordBreakChar(ch) {
    if (isAlphabeticLetter(ch)) {
      if (breakCharMap[ch]) {
        return true;
      }
      return false;
    }
    return true;
  }
  function wrapText(text, font, lineWidth, isBreakAll, lastAccumWidth) {
    let lines = [];
    let linesWidths = [];
    let line = "";
    let currentWord = "";
    let currentWordWidth = 0;
    let accumWidth = 0;
    const fontMeasureInfo = ensureFontMeasureInfo(font);
    for (let i = 0; i < text.length; i++) {
      const ch = text.charAt(i);
      if (ch === "\n") {
        if (currentWord) {
          line += currentWord;
          accumWidth += currentWordWidth;
        }
        lines.push(line);
        linesWidths.push(accumWidth);
        line = "";
        currentWord = "";
        currentWordWidth = 0;
        accumWidth = 0;
        continue;
      }
      const chWidth = measureCharWidth(fontMeasureInfo, ch.charCodeAt(0));
      const inWord = isBreakAll ? false : !isWordBreakChar(ch);
      if (!lines.length ? lastAccumWidth + accumWidth + chWidth > lineWidth : accumWidth + chWidth > lineWidth) {
        if (!accumWidth) {
          if (inWord) {
            lines.push(currentWord);
            linesWidths.push(currentWordWidth);
            currentWord = ch;
            currentWordWidth = chWidth;
          } else {
            lines.push(ch);
            linesWidths.push(chWidth);
          }
        } else if (line || currentWord) {
          if (inWord) {
            if (!line) {
              line = currentWord;
              currentWord = "";
              currentWordWidth = 0;
              accumWidth = currentWordWidth;
            }
            lines.push(line);
            linesWidths.push(accumWidth - currentWordWidth);
            currentWord += ch;
            currentWordWidth += chWidth;
            line = "";
            accumWidth = currentWordWidth;
          } else {
            if (currentWord) {
              line += currentWord;
              currentWord = "";
              currentWordWidth = 0;
            }
            lines.push(line);
            linesWidths.push(accumWidth);
            line = ch;
            accumWidth = chWidth;
          }
        }
        continue;
      }
      accumWidth += chWidth;
      if (inWord) {
        currentWord += ch;
        currentWordWidth += chWidth;
      } else {
        if (currentWord) {
          line += currentWord;
          currentWord = "";
          currentWordWidth = 0;
        }
        line += ch;
      }
    }
    if (currentWord) {
      line += currentWord;
    }
    if (line) {
      lines.push(line);
      linesWidths.push(accumWidth);
    }
    if (lines.length === 1) {
      accumWidth += lastAccumWidth;
    }
    return {
      // Accum width of last line
      accumWidth,
      lines,
      linesWidths
    };
  }
  function calcInnerTextOverflowArea(out2, overflowRect, baseX, baseY, textAlign, textVerticalAlign) {
    out2.baseX = baseX;
    out2.baseY = baseY;
    out2.outerWidth = out2.outerHeight = null;
    if (!overflowRect) {
      return;
    }
    const textWidth = overflowRect.width * 2;
    const textHeight = overflowRect.height * 2;
    BoundingRect_default.set(
      tmpCITCTextRect,
      adjustTextX(baseX, textWidth, textAlign),
      adjustTextY2(baseY, textHeight, textVerticalAlign),
      textWidth,
      textHeight
    );
    BoundingRect_default.intersect(overflowRect, tmpCITCTextRect, null, tmpCITCIntersectRectOpt);
    const outIntersectRect = tmpCITCIntersectRectOpt.outIntersectRect;
    out2.outerWidth = outIntersectRect.width;
    out2.outerHeight = outIntersectRect.height;
    out2.baseX = adjustTextX(outIntersectRect.x, outIntersectRect.width, textAlign, true);
    out2.baseY = adjustTextY2(outIntersectRect.y, outIntersectRect.height, textVerticalAlign, true);
  }
  var tmpCITCTextRect = new BoundingRect_default(0, 0, 0, 0);
  var tmpCITCIntersectRectOpt = { outIntersectRect: {}, clamp: true };
  function formatText(text) {
    return text != null ? text += "" : text = "";
  }
  function tSpanCreateBoundingRect(style) {
    const text = formatText(style.text);
    const font = style.font;
    const contentWidth = measureWidth(ensureFontMeasureInfo(font), text);
    const contentHeight = getLineHeight(font);
    return tSpanCreateBoundingRect2(
      style,
      contentWidth,
      contentHeight,
      null
    );
  }
  function tSpanCreateBoundingRect2(style, contentWidth, contentHeight, forceLineWidth) {
    const rect = new BoundingRect_default(
      adjustTextX(style.x || 0, contentWidth, style.textAlign),
      adjustTextY2(style.y || 0, contentHeight, style.textBaseline),
      /**
       * Text boundary should be the real text width.
       * Otherwise, there will be extra space in the
       * bounding rect calculated.
       */
      contentWidth,
      contentHeight
    );
    const lineWidth = forceLineWidth != null ? forceLineWidth : tSpanHasStroke(style) ? style.lineWidth : 0;
    if (lineWidth > 0) {
      rect.x -= lineWidth / 2;
      rect.y -= lineWidth / 2;
      rect.width += lineWidth;
      rect.height += lineWidth;
    }
    return rect;
  }
  function tSpanHasStroke(style) {
    const stroke = style.stroke;
    return stroke != null && stroke !== "none" && style.lineWidth > 0;
  }
  function retrieveRichStyleOption(rich, styleName) {
    return styleName && notProtoKey(styleName) && hasOwn(rich, styleName) && rich[styleName] || {};
  }

  // ../../../zrender/src/graphic/TSpan.ts
  var DEFAULT_TSPAN_STYLE = defaults({
    strokeFirst: true,
    font: DEFAULT_FONT,
    x: 0,
    y: 0,
    textAlign: "left",
    textBaseline: "top",
    miterLimit: 2
  }, DEFAULT_PATH_STYLE);
  var DEFAULT_TSPAN_STYLE_PROTO = createStyleProto(DEFAULT_TSPAN_STYLE);
  var TSpan = class _TSpan extends Displayable_default {
    hasStroke() {
      return tSpanHasStroke(this.style);
    }
    hasFill() {
      const style = this.style;
      const fill = style.fill;
      return fill != null && fill !== "none";
    }
    /**
     * Create an image style object with default values in it's prototype.
     * @override
     */
    createStyle(obj) {
      return createObject(DEFAULT_TSPAN_STYLE_PROTO, obj);
    }
    /**
     * Set bounding rect calculated from Text
     * For reducing time of calculating bounding rect.
     */
    setBoundingRect(rect) {
      this._rect = rect;
    }
    getBoundingRect() {
      if (!this._rect) {
        this._rect = tSpanCreateBoundingRect(this.style);
      }
      return this._rect;
    }
    static {
      this.initDefaultProps = (function() {
        const tspanProto = _TSpan.prototype;
        tspanProto.dirtyRectTolerance = 10;
      })();
    }
  };
  TSpan.prototype.type = "tspan";
  var TSpan_default = TSpan;

  // ../../../zrender/src/tool/parseXML.ts
  function parseXML(svg) {
    if (isString(svg)) {
      const parser = new DOMParser();
      svg = parser.parseFromString(svg, "text/xml");
    }
    let svgNode = svg;
    if (svgNode.nodeType === 9) {
      svgNode = svgNode.firstChild;
    }
    while (svgNode.nodeName.toLowerCase() !== "svg" || svgNode.nodeType !== 1) {
      svgNode = svgNode.nextSibling;
    }
    return svgNode;
  }

  // ../../../zrender/src/tool/parseSVG.ts
  var nodeParsers;
  var INHERITABLE_STYLE_ATTRIBUTES_MAP = {
    "fill": "fill",
    "stroke": "stroke",
    "stroke-width": "lineWidth",
    "opacity": "opacity",
    "fill-opacity": "fillOpacity",
    "stroke-opacity": "strokeOpacity",
    "stroke-dasharray": "lineDash",
    "stroke-dashoffset": "lineDashOffset",
    "stroke-linecap": "lineCap",
    "stroke-linejoin": "lineJoin",
    "stroke-miterlimit": "miterLimit",
    "font-family": "fontFamily",
    "font-size": "fontSize",
    "font-style": "fontStyle",
    "font-weight": "fontWeight",
    "text-anchor": "textAlign",
    "visibility": "visibility",
    "display": "display"
  };
  var INHERITABLE_STYLE_ATTRIBUTES_MAP_KEYS = keys(INHERITABLE_STYLE_ATTRIBUTES_MAP);
  var SELF_STYLE_ATTRIBUTES_MAP = {
    "alignment-baseline": "textBaseline",
    "stop-color": "stopColor"
  };
  var SELF_STYLE_ATTRIBUTES_MAP_KEYS = keys(SELF_STYLE_ATTRIBUTES_MAP);
  var SVGParser = class {
    constructor() {
      this._defs = {};
      this._root = null;
    }
    parse(xml, opt) {
      opt = opt || {};
      const svg = parseXML(xml);
      if (false) {
        if (!svg) {
          throw new Error("Illegal svg");
        }
      }
      this._defsUsePending = [];
      let root = new Group_default();
      this._root = root;
      const named = [];
      const viewBox = svg.getAttribute("viewBox") || "";
      let width = parseFloat(svg.getAttribute("width") || opt.width);
      let height = parseFloat(svg.getAttribute("height") || opt.height);
      isNaN(width) && (width = null);
      isNaN(height) && (height = null);
      parseAttributes(svg, root, null, true, false);
      let child = svg.firstChild;
      while (child) {
        this._parseNode(child, root, named, null, false, false);
        child = child.nextSibling;
      }
      applyDefs(this._defs, this._defsUsePending);
      this._defsUsePending = [];
      let viewBoxRect;
      let viewBoxTransform;
      if (viewBox) {
        const viewBoxArr = splitNumberSequence(viewBox);
        if (viewBoxArr.length >= 4) {
          viewBoxRect = {
            x: parseFloat(viewBoxArr[0] || 0),
            y: parseFloat(viewBoxArr[1] || 0),
            width: parseFloat(viewBoxArr[2]),
            height: parseFloat(viewBoxArr[3])
          };
        }
      }
      if (viewBoxRect && width != null && height != null) {
        viewBoxTransform = makeViewBoxTransform(viewBoxRect, { x: 0, y: 0, width, height });
        if (!opt.ignoreViewBox) {
          const elRoot = root;
          root = new Group_default();
          root.add(elRoot);
          elRoot.scaleX = elRoot.scaleY = viewBoxTransform.scale;
          elRoot.x = viewBoxTransform.x;
          elRoot.y = viewBoxTransform.y;
        }
      }
      if (!opt.ignoreRootClip && width != null && height != null) {
        root.setClipPath(new Rect_default({
          shape: { x: 0, y: 0, width, height }
        }));
      }
      return {
        root,
        width,
        height,
        viewBoxRect,
        viewBoxTransform,
        named
      };
    }
    _parseNode(xmlNode, parentGroup, named, namedFrom, isInDefs, isInText) {
      const nodeName = xmlNode.nodeName.toLowerCase();
      let el;
      let namedFromForSub = namedFrom;
      if (nodeName === "defs") {
        isInDefs = true;
      }
      if (nodeName === "text") {
        isInText = true;
      }
      if (nodeName === "defs" || nodeName === "switch") {
        el = parentGroup;
      } else {
        if (!isInDefs) {
          const parser2 = nodeParsers[nodeName];
          if (parser2 && hasOwn(nodeParsers, nodeName)) {
            el = parser2.call(this, xmlNode, parentGroup);
            const nameAttr = xmlNode.getAttribute("name");
            if (nameAttr) {
              const newNamed = {
                name: nameAttr,
                namedFrom: null,
                svgNodeTagLower: nodeName,
                el
              };
              named.push(newNamed);
              if (nodeName === "g") {
                namedFromForSub = newNamed;
              }
            } else if (namedFrom) {
              named.push({
                name: namedFrom.name,
                namedFrom,
                svgNodeTagLower: nodeName,
                el
              });
            }
            parentGroup.add(el);
          }
        }
        const parser = paintServerParsers[nodeName];
        if (parser && hasOwn(paintServerParsers, nodeName)) {
          const def = parser.call(this, xmlNode);
          const id = xmlNode.getAttribute("id");
          if (id) {
            this._defs[id] = def;
          }
        }
      }
      if (el && el.isGroup) {
        let child = xmlNode.firstChild;
        while (child) {
          if (child.nodeType === 1) {
            this._parseNode(child, el, named, namedFromForSub, isInDefs, isInText);
          } else if (child.nodeType === 3 && isInText) {
            this._parseText(child, el);
          }
          child = child.nextSibling;
        }
      }
    }
    _parseText(xmlNode, parentGroup) {
      const text = new TSpan_default({
        style: {
          text: xmlNode.textContent
        },
        silent: true,
        x: this._textX || 0,
        y: this._textY || 0
      });
      inheritStyle(parentGroup, text);
      parseAttributes(xmlNode, text, this._defsUsePending, false, false);
      applyTextAlignment(text, parentGroup);
      const textStyle = text.style;
      const fontSize = textStyle.fontSize;
      if (fontSize && fontSize < 9) {
        textStyle.fontSize = 9;
        text.scaleX *= fontSize / 9;
        text.scaleY *= fontSize / 9;
      }
      const font = (textStyle.fontSize || textStyle.fontFamily) && [
        textStyle.fontStyle,
        textStyle.fontWeight,
        (textStyle.fontSize || 12) + "px",
        // If font properties are defined, `fontFamily` should not be ignored.
        textStyle.fontFamily || "sans-serif"
      ].join(" ");
      textStyle.font = font;
      const rect = text.getBoundingRect();
      this._textX += rect.width;
      parentGroup.add(text);
      return text;
    }
    static {
      this.internalField = (function() {
        nodeParsers = {
          "g": function(xmlNode, parentGroup) {
            const g = new Group_default();
            inheritStyle(parentGroup, g);
            parseAttributes(xmlNode, g, this._defsUsePending, false, false);
            return g;
          },
          "rect": function(xmlNode, parentGroup) {
            const rect = new Rect_default();
            inheritStyle(parentGroup, rect);
            parseAttributes(xmlNode, rect, this._defsUsePending, false, false);
            rect.setShape({
              x: parseFloat(xmlNode.getAttribute("x") || "0"),
              y: parseFloat(xmlNode.getAttribute("y") || "0"),
              width: parseFloat(xmlNode.getAttribute("width") || "0"),
              height: parseFloat(xmlNode.getAttribute("height") || "0")
            });
            rect.silent = true;
            return rect;
          },
          "circle": function(xmlNode, parentGroup) {
            const circle = new Circle_default();
            inheritStyle(parentGroup, circle);
            parseAttributes(xmlNode, circle, this._defsUsePending, false, false);
            circle.setShape({
              cx: parseFloat(xmlNode.getAttribute("cx") || "0"),
              cy: parseFloat(xmlNode.getAttribute("cy") || "0"),
              r: parseFloat(xmlNode.getAttribute("r") || "0")
            });
            circle.silent = true;
            return circle;
          },
          "line": function(xmlNode, parentGroup) {
            const line = new Line_default();
            inheritStyle(parentGroup, line);
            parseAttributes(xmlNode, line, this._defsUsePending, false, false);
            line.setShape({
              x1: parseFloat(xmlNode.getAttribute("x1") || "0"),
              y1: parseFloat(xmlNode.getAttribute("y1") || "0"),
              x2: parseFloat(xmlNode.getAttribute("x2") || "0"),
              y2: parseFloat(xmlNode.getAttribute("y2") || "0")
            });
            line.silent = true;
            return line;
          },
          "ellipse": function(xmlNode, parentGroup) {
            const ellipse = new Ellipse_default();
            inheritStyle(parentGroup, ellipse);
            parseAttributes(xmlNode, ellipse, this._defsUsePending, false, false);
            ellipse.setShape({
              cx: parseFloat(xmlNode.getAttribute("cx") || "0"),
              cy: parseFloat(xmlNode.getAttribute("cy") || "0"),
              rx: parseFloat(xmlNode.getAttribute("rx") || "0"),
              ry: parseFloat(xmlNode.getAttribute("ry") || "0")
            });
            ellipse.silent = true;
            return ellipse;
          },
          "polygon": function(xmlNode, parentGroup) {
            const pointsStr = xmlNode.getAttribute("points");
            let pointsArr;
            if (pointsStr) {
              pointsArr = parsePoints(pointsStr);
            }
            const polygon = new Polygon_default({
              shape: {
                points: pointsArr || []
              },
              silent: true
            });
            inheritStyle(parentGroup, polygon);
            parseAttributes(xmlNode, polygon, this._defsUsePending, false, false);
            return polygon;
          },
          "polyline": function(xmlNode, parentGroup) {
            const pointsStr = xmlNode.getAttribute("points");
            let pointsArr;
            if (pointsStr) {
              pointsArr = parsePoints(pointsStr);
            }
            const polyline = new Polyline_default({
              shape: {
                points: pointsArr || []
              },
              silent: true
            });
            inheritStyle(parentGroup, polyline);
            parseAttributes(xmlNode, polyline, this._defsUsePending, false, false);
            return polyline;
          },
          "image": function(xmlNode, parentGroup) {
            const img = new Image_default();
            inheritStyle(parentGroup, img);
            parseAttributes(xmlNode, img, this._defsUsePending, false, false);
            img.setStyle({
              image: xmlNode.getAttribute("xlink:href") || xmlNode.getAttribute("href"),
              x: +xmlNode.getAttribute("x"),
              y: +xmlNode.getAttribute("y"),
              width: +xmlNode.getAttribute("width"),
              height: +xmlNode.getAttribute("height")
            });
            img.silent = true;
            return img;
          },
          "text": function(xmlNode, parentGroup) {
            const x = xmlNode.getAttribute("x") || "0";
            const y = xmlNode.getAttribute("y") || "0";
            const dx = xmlNode.getAttribute("dx") || "0";
            const dy = xmlNode.getAttribute("dy") || "0";
            this._textX = parseFloat(x) + parseFloat(dx);
            this._textY = parseFloat(y) + parseFloat(dy);
            const g = new Group_default();
            inheritStyle(parentGroup, g);
            parseAttributes(xmlNode, g, this._defsUsePending, false, true);
            return g;
          },
          "tspan": function(xmlNode, parentGroup) {
            const x = xmlNode.getAttribute("x");
            const y = xmlNode.getAttribute("y");
            if (x != null) {
              this._textX = parseFloat(x);
            }
            if (y != null) {
              this._textY = parseFloat(y);
            }
            const dx = xmlNode.getAttribute("dx") || "0";
            const dy = xmlNode.getAttribute("dy") || "0";
            const g = new Group_default();
            inheritStyle(parentGroup, g);
            parseAttributes(xmlNode, g, this._defsUsePending, false, true);
            this._textX += parseFloat(dx);
            this._textY += parseFloat(dy);
            return g;
          },
          "path": function(xmlNode, parentGroup) {
            const d = xmlNode.getAttribute("d") || "";
            const path = createFromString(d);
            inheritStyle(parentGroup, path);
            parseAttributes(xmlNode, path, this._defsUsePending, false, false);
            path.silent = true;
            return path;
          }
        };
      })();
    }
  };
  var paintServerParsers = {
    "lineargradient": function(xmlNode) {
      const x1 = parseInt(xmlNode.getAttribute("x1") || "0", 10);
      const y1 = parseInt(xmlNode.getAttribute("y1") || "0", 10);
      const x2 = parseInt(xmlNode.getAttribute("x2") || "10", 10);
      const y2 = parseInt(xmlNode.getAttribute("y2") || "0", 10);
      const gradient = new LinearGradient(x1, y1, x2, y2);
      parsePaintServerUnit(xmlNode, gradient);
      parseGradientColorStops(xmlNode, gradient);
      return gradient;
    },
    "radialgradient": function(xmlNode) {
      const cx = parseInt(xmlNode.getAttribute("cx") || "0", 10);
      const cy = parseInt(xmlNode.getAttribute("cy") || "0", 10);
      const r = parseInt(xmlNode.getAttribute("r") || "0", 10);
      const gradient = new RadialGradient_default(cx, cy, r);
      parsePaintServerUnit(xmlNode, gradient);
      parseGradientColorStops(xmlNode, gradient);
      return gradient;
    }
    // TODO
    // 'pattern': function (xmlNode: SVGElement) {
    // }
  };
  function parsePaintServerUnit(xmlNode, gradient) {
    const gradientUnits = xmlNode.getAttribute("gradientUnits");
    if (gradientUnits === "userSpaceOnUse") {
      gradient.global = true;
    }
  }
  function parseGradientColorStops(xmlNode, gradient) {
    let stop2 = xmlNode.firstChild;
    while (stop2) {
      if (stop2.nodeType === 1 && stop2.nodeName.toLocaleLowerCase() === "stop") {
        const offsetStr = stop2.getAttribute("offset");
        let offset;
        if (offsetStr && offsetStr.indexOf("%") > 0) {
          offset = parseInt(offsetStr, 10) / 100;
        } else if (offsetStr) {
          offset = parseFloat(offsetStr);
        } else {
          offset = 0;
        }
        const styleVals = {};
        parseInlineStyle(stop2, styleVals, styleVals);
        let stopColor = styleVals.stopColor || stop2.getAttribute("stop-color") || "#000000";
        const stopOpacity = styleVals.stopOpacity || stop2.getAttribute("stop-opacity");
        if (stopOpacity) {
          const rgba = parse(stopColor);
          const stopColorOpacity = rgba && rgba[3];
          if (stopColorOpacity) {
            rgba[3] *= parseCssFloat(stopOpacity);
            stopColor = stringify(rgba, "rgba");
          }
        }
        gradient.colorStops.push({
          offset,
          color: stopColor
        });
      }
      stop2 = stop2.nextSibling;
    }
  }
  function inheritStyle(parent, child) {
    if (parent && parent.__inheritedStyle) {
      if (!child.__inheritedStyle) {
        child.__inheritedStyle = {};
      }
      defaults(child.__inheritedStyle, parent.__inheritedStyle);
    }
  }
  function parsePoints(pointsString) {
    const list = splitNumberSequence(pointsString);
    const points2 = [];
    for (let i = 0; i < list.length; i += 2) {
      const x = parseFloat(list[i]);
      const y = parseFloat(list[i + 1]);
      points2.push([x, y]);
    }
    return points2;
  }
  function parseAttributes(xmlNode, el, defsUsePending, onlyInlineStyle, isTextGroup) {
    const disp = el;
    const inheritedStyle = disp.__inheritedStyle = disp.__inheritedStyle || {};
    const selfStyle = {};
    if (xmlNode.nodeType === 1) {
      parseTransformAttribute(xmlNode, el);
      parseInlineStyle(xmlNode, inheritedStyle, selfStyle);
      if (!onlyInlineStyle) {
        parseAttributeStyle(xmlNode, inheritedStyle, selfStyle);
      }
    }
    disp.style = disp.style || {};
    if (inheritedStyle.fill != null) {
      disp.style.fill = getFillStrokeStyle(disp, "fill", inheritedStyle.fill, defsUsePending);
    }
    if (inheritedStyle.stroke != null) {
      disp.style.stroke = getFillStrokeStyle(disp, "stroke", inheritedStyle.stroke, defsUsePending);
    }
    each([
      "lineWidth",
      "opacity",
      "fillOpacity",
      "strokeOpacity",
      "miterLimit",
      "fontSize"
    ], function(propName) {
      if (inheritedStyle[propName] != null) {
        disp.style[propName] = parseFloat(inheritedStyle[propName]);
      }
    });
    each([
      "lineDashOffset",
      "lineCap",
      "lineJoin",
      "fontWeight",
      "fontFamily",
      "fontStyle",
      "textAlign"
    ], function(propName) {
      if (inheritedStyle[propName] != null) {
        disp.style[propName] = inheritedStyle[propName];
      }
    });
    if (isTextGroup) {
      disp.__selfStyle = selfStyle;
    }
    if (inheritedStyle.lineDash) {
      disp.style.lineDash = map(splitNumberSequence(inheritedStyle.lineDash), function(str) {
        return parseFloat(str);
      });
    }
    if (inheritedStyle.visibility === "hidden" || inheritedStyle.visibility === "collapse") {
      disp.invisible = true;
    }
    if (inheritedStyle.display === "none") {
      disp.ignore = true;
    }
  }
  function applyTextAlignment(text, parentGroup) {
    const parentSelfStyle = parentGroup.__selfStyle;
    if (parentSelfStyle) {
      const textBaseline = parentSelfStyle.textBaseline;
      let zrTextBaseline = textBaseline;
      if (!textBaseline || textBaseline === "auto") {
        zrTextBaseline = "alphabetic";
      } else if (textBaseline === "baseline") {
        zrTextBaseline = "alphabetic";
      } else if (textBaseline === "before-edge" || textBaseline === "text-before-edge") {
        zrTextBaseline = "top";
      } else if (textBaseline === "after-edge" || textBaseline === "text-after-edge") {
        zrTextBaseline = "bottom";
      } else if (textBaseline === "central" || textBaseline === "mathematical") {
        zrTextBaseline = "middle";
      }
      text.style.textBaseline = zrTextBaseline;
    }
    const parentInheritedStyle = parentGroup.__inheritedStyle;
    if (parentInheritedStyle) {
      const textAlign = parentInheritedStyle.textAlign;
      let zrTextAlign = textAlign;
      if (textAlign) {
        if (textAlign === "middle") {
          zrTextAlign = "center";
        }
        text.style.textAlign = zrTextAlign;
      }
    }
  }
  var urlRegex = /^url\(\s*#(.*?)\)/;
  function getFillStrokeStyle(el, method, str, defsUsePending) {
    const urlMatch = str && str.match(urlRegex);
    if (urlMatch) {
      const url = trim(urlMatch[1]);
      defsUsePending.push([el, method, url]);
      return;
    }
    if (str === "none") {
      str = null;
    }
    return str;
  }
  function applyDefs(defs, defsUsePending) {
    for (let i = 0; i < defsUsePending.length; i++) {
      const item = defsUsePending[i];
      item[0].style[item[1]] = defs[item[2]];
    }
  }
  var numberReg2 = /-?([0-9]*\.)?[0-9]+([eE]-?[0-9]+)?/g;
  function splitNumberSequence(rawStr) {
    return rawStr.match(numberReg2) || [];
  }
  var transformRegex = /(translate|scale|rotate|skewX|skewY|matrix)\(([\-\s0-9\.eE,]*)\)/g;
  var DEGREE_TO_ANGLE = Math.PI / 180;
  function parseTransformAttribute(xmlNode, node) {
    let transform = xmlNode.getAttribute("transform");
    if (transform) {
      transform = transform.replace(/,/g, " ");
      const transformOps = [];
      let mt = null;
      transform.replace(transformRegex, function(str, type, value) {
        transformOps.push(type, value);
        return "";
      });
      for (let i = transformOps.length - 1; i > 0; i -= 2) {
        const value = transformOps[i];
        const type = transformOps[i - 1];
        const valueArr = splitNumberSequence(value);
        mt = mt || create2();
        switch (type) {
          case "translate":
            translate(mt, mt, [parseFloat(valueArr[0]), parseFloat(valueArr[1] || "0")]);
            break;
          case "scale":
            scale2(mt, mt, [parseFloat(valueArr[0]), parseFloat(valueArr[1] || valueArr[0])]);
            break;
          case "rotate":
            rotate(mt, mt, -parseFloat(valueArr[0]) * DEGREE_TO_ANGLE, [
              parseFloat(valueArr[1] || "0"),
              parseFloat(valueArr[2] || "0")
            ]);
            break;
          case "skewX":
            const sx = Math.tan(parseFloat(valueArr[0]) * DEGREE_TO_ANGLE);
            mul2(mt, [1, 0, sx, 1, 0, 0], mt);
            break;
          case "skewY":
            const sy = Math.tan(parseFloat(valueArr[0]) * DEGREE_TO_ANGLE);
            mul2(mt, [1, sy, 0, 1, 0, 0], mt);
            break;
          case "matrix":
            mt[0] = parseFloat(valueArr[0]);
            mt[1] = parseFloat(valueArr[1]);
            mt[2] = parseFloat(valueArr[2]);
            mt[3] = parseFloat(valueArr[3]);
            mt[4] = parseFloat(valueArr[4]);
            mt[5] = parseFloat(valueArr[5]);
            break;
        }
      }
      node.setLocalTransform(mt);
    }
  }
  var styleRegex = /([^\s:;]+)\s*:\s*([^:;]+)/g;
  function parseInlineStyle(xmlNode, inheritableStyleResult, selfStyleResult) {
    const style = xmlNode.getAttribute("style");
    if (!style) {
      return;
    }
    styleRegex.lastIndex = 0;
    let styleRegResult;
    while ((styleRegResult = styleRegex.exec(style)) != null) {
      const svgStlAttr = styleRegResult[1];
      const zrInheritableStlAttr = hasOwn(INHERITABLE_STYLE_ATTRIBUTES_MAP, svgStlAttr) ? INHERITABLE_STYLE_ATTRIBUTES_MAP[svgStlAttr] : null;
      if (zrInheritableStlAttr) {
        inheritableStyleResult[zrInheritableStlAttr] = styleRegResult[2];
      }
      const zrSelfStlAttr = hasOwn(SELF_STYLE_ATTRIBUTES_MAP, svgStlAttr) ? SELF_STYLE_ATTRIBUTES_MAP[svgStlAttr] : null;
      if (zrSelfStlAttr) {
        selfStyleResult[zrSelfStlAttr] = styleRegResult[2];
      }
    }
  }
  function parseAttributeStyle(xmlNode, inheritableStyleResult, selfStyleResult) {
    for (let i = 0; i < INHERITABLE_STYLE_ATTRIBUTES_MAP_KEYS.length; i++) {
      const svgAttrName = INHERITABLE_STYLE_ATTRIBUTES_MAP_KEYS[i];
      const attrValue = xmlNode.getAttribute(svgAttrName);
      if (attrValue != null) {
        inheritableStyleResult[INHERITABLE_STYLE_ATTRIBUTES_MAP[svgAttrName]] = attrValue;
      }
    }
    for (let i = 0; i < SELF_STYLE_ATTRIBUTES_MAP_KEYS.length; i++) {
      const svgAttrName = SELF_STYLE_ATTRIBUTES_MAP_KEYS[i];
      const attrValue = xmlNode.getAttribute(svgAttrName);
      if (attrValue != null) {
        selfStyleResult[SELF_STYLE_ATTRIBUTES_MAP[svgAttrName]] = attrValue;
      }
    }
  }
  function makeViewBoxTransform(viewBoxRect, boundingRect) {
    const scaleX = boundingRect.width / viewBoxRect.width;
    const scaleY = boundingRect.height / viewBoxRect.height;
    const scale3 = Math.min(scaleX, scaleY);
    return {
      scale: scale3,
      x: -(viewBoxRect.x + viewBoxRect.width / 2) * scale3 + (boundingRect.x + boundingRect.width / 2),
      y: -(viewBoxRect.y + viewBoxRect.height / 2) * scale3 + (boundingRect.y + boundingRect.height / 2)
    };
  }
  function parseSVG(xml, opt) {
    const parser = new SVGParser();
    return parser.parse(xml, opt);
  }

  // ../../../zrender/src/tool/morphPath.ts
  var morphPath_exports = {};
  __export(morphPath_exports, {
    alignBezierCurves: () => alignBezierCurves,
    centroid: () => centroid,
    combineMorph: () => combineMorph,
    defaultDividePath: () => split,
    isCombineMorphing: () => isCombineMorphing,
    isMorphing: () => isMorphing,
    morphPath: () => morphPath,
    separateMorph: () => separateMorph
  });

  // ../../../zrender/src/graphic/helper/roundSector.ts
  var PI4 = Math.PI;
  var PI26 = PI4 * 2;
  var mathSin4 = Math.sin;
  var mathCos4 = Math.cos;
  var mathACos = Math.acos;
  var mathATan2 = Math.atan2;
  var mathAbs3 = Math.abs;
  var mathSqrt4 = Math.sqrt;
  var mathMax4 = Math.max;
  var mathMin4 = Math.min;
  var e = 1e-4;
  function intersect(x0, y0, x1, y1, x2, y2, x3, y3) {
    const dx10 = x1 - x0;
    const dy10 = y1 - y0;
    const dx32 = x3 - x2;
    const dy32 = y3 - y2;
    let t = dy32 * dx10 - dx32 * dy10;
    if (t * t < e) {
      return;
    }
    t = (dx32 * (y0 - y2) - dy32 * (x0 - x2)) / t;
    return [x0 + t * dx10, y0 + t * dy10];
  }
  function computeCornerTangents(x0, y0, x1, y1, radius, cr, clockwise) {
    const x01 = x0 - x1;
    const y01 = y0 - y1;
    const lo = (clockwise ? cr : -cr) / mathSqrt4(x01 * x01 + y01 * y01);
    const ox = lo * y01;
    const oy = -lo * x01;
    const x11 = x0 + ox;
    const y11 = y0 + oy;
    const x10 = x1 + ox;
    const y10 = y1 + oy;
    const x00 = (x11 + x10) / 2;
    const y00 = (y11 + y10) / 2;
    const dx = x10 - x11;
    const dy = y10 - y11;
    const d2 = dx * dx + dy * dy;
    const r = radius - cr;
    const s = x11 * y10 - x10 * y11;
    const d = (dy < 0 ? -1 : 1) * mathSqrt4(mathMax4(0, r * r * d2 - s * s));
    let cx0 = (s * dy - dx * d) / d2;
    let cy0 = (-s * dx - dy * d) / d2;
    const cx1 = (s * dy + dx * d) / d2;
    const cy1 = (-s * dx + dy * d) / d2;
    const dx0 = cx0 - x00;
    const dy0 = cy0 - y00;
    const dx1 = cx1 - x00;
    const dy1 = cy1 - y00;
    if (dx0 * dx0 + dy0 * dy0 > dx1 * dx1 + dy1 * dy1) {
      cx0 = cx1;
      cy0 = cy1;
    }
    return {
      cx: cx0,
      cy: cy0,
      x0: -ox,
      y0: -oy,
      x1: cx0 * (radius / r - 1),
      y1: cy0 * (radius / r - 1)
    };
  }
  function normalizeCornerRadius(cr) {
    let arr;
    if (isArray(cr)) {
      const len2 = cr.length;
      if (!len2) {
        return cr;
      }
      if (len2 === 1) {
        arr = [cr[0], cr[0], 0, 0];
      } else if (len2 === 2) {
        arr = [cr[0], cr[0], cr[1], cr[1]];
      } else if (len2 === 3) {
        arr = cr.concat(cr[2]);
      } else {
        arr = cr;
      }
    } else {
      arr = [cr, cr, cr, cr];
    }
    return arr;
  }
  function buildPath3(ctx, shape) {
    let radius = mathMax4(shape.r, 0);
    let innerRadius = mathMax4(shape.r0 || 0, 0);
    const hasRadius = radius > 0;
    const hasInnerRadius = innerRadius > 0;
    if (!hasRadius && !hasInnerRadius) {
      return;
    }
    if (!hasRadius) {
      radius = innerRadius;
      innerRadius = 0;
    }
    if (innerRadius > radius) {
      const tmp = radius;
      radius = innerRadius;
      innerRadius = tmp;
    }
    const { startAngle, endAngle } = shape;
    if (isNaN(startAngle) || isNaN(endAngle)) {
      return;
    }
    const { cx, cy } = shape;
    const clockwise = !!shape.clockwise;
    let arc = mathAbs3(endAngle - startAngle);
    const mod = arc > PI26 && arc % PI26;
    mod > e && (arc = mod);
    if (!(radius > e)) {
      ctx.moveTo(cx, cy);
    } else if (arc > PI26 - e) {
      ctx.moveTo(
        cx + radius * mathCos4(startAngle),
        cy + radius * mathSin4(startAngle)
      );
      ctx.arc(cx, cy, radius, startAngle, endAngle, !clockwise);
      if (innerRadius > e) {
        ctx.moveTo(
          cx + innerRadius * mathCos4(endAngle),
          cy + innerRadius * mathSin4(endAngle)
        );
        ctx.arc(cx, cy, innerRadius, endAngle, startAngle, clockwise);
      }
    } else {
      let icrStart;
      let icrEnd;
      let ocrStart;
      let ocrEnd;
      let ocrs;
      let ocre;
      let icrs;
      let icre;
      let ocrMax;
      let icrMax;
      let limitedOcrMax;
      let limitedIcrMax;
      let xre;
      let yre;
      let xirs;
      let yirs;
      const xrs = radius * mathCos4(startAngle);
      const yrs = radius * mathSin4(startAngle);
      const xire = innerRadius * mathCos4(endAngle);
      const yire = innerRadius * mathSin4(endAngle);
      const hasArc = arc > e;
      if (hasArc) {
        const cornerRadius = shape.cornerRadius;
        if (cornerRadius) {
          [icrStart, icrEnd, ocrStart, ocrEnd] = normalizeCornerRadius(cornerRadius);
        }
        const halfRd = mathAbs3(radius - innerRadius) / 2;
        ocrs = mathMin4(halfRd, ocrStart);
        ocre = mathMin4(halfRd, ocrEnd);
        icrs = mathMin4(halfRd, icrStart);
        icre = mathMin4(halfRd, icrEnd);
        limitedOcrMax = ocrMax = mathMax4(ocrs, ocre);
        limitedIcrMax = icrMax = mathMax4(icrs, icre);
        if (ocrMax > e || icrMax > e) {
          xre = radius * mathCos4(endAngle);
          yre = radius * mathSin4(endAngle);
          xirs = innerRadius * mathCos4(startAngle);
          yirs = innerRadius * mathSin4(startAngle);
          if (arc < PI4) {
            const it = intersect(xrs, yrs, xirs, yirs, xre, yre, xire, yire);
            if (it) {
              const x0 = xrs - it[0];
              const y0 = yrs - it[1];
              const x1 = xre - it[0];
              const y1 = yre - it[1];
              const a = 1 / mathSin4(
                // eslint-disable-next-line max-len
                mathACos((x0 * x1 + y0 * y1) / (mathSqrt4(x0 * x0 + y0 * y0) * mathSqrt4(x1 * x1 + y1 * y1))) / 2
              );
              const b = mathSqrt4(it[0] * it[0] + it[1] * it[1]);
              limitedOcrMax = mathMin4(ocrMax, (radius - b) / (a + 1));
              limitedIcrMax = mathMin4(icrMax, (innerRadius - b) / (a - 1));
            }
          }
        }
      }
      if (!hasArc) {
        ctx.moveTo(cx + xrs, cy + yrs);
      } else if (limitedOcrMax > e) {
        const crStart = mathMin4(ocrStart, limitedOcrMax);
        const crEnd = mathMin4(ocrEnd, limitedOcrMax);
        const ct0 = computeCornerTangents(xirs, yirs, xrs, yrs, radius, crStart, clockwise);
        const ct1 = computeCornerTangents(xre, yre, xire, yire, radius, crEnd, clockwise);
        ctx.moveTo(cx + ct0.cx + ct0.x0, cy + ct0.cy + ct0.y0);
        if (limitedOcrMax < ocrMax && crStart === crEnd) {
          ctx.arc(cx + ct0.cx, cy + ct0.cy, limitedOcrMax, mathATan2(ct0.y0, ct0.x0), mathATan2(ct1.y0, ct1.x0), !clockwise);
        } else {
          crStart > 0 && ctx.arc(cx + ct0.cx, cy + ct0.cy, crStart, mathATan2(ct0.y0, ct0.x0), mathATan2(ct0.y1, ct0.x1), !clockwise);
          ctx.arc(cx, cy, radius, mathATan2(ct0.cy + ct0.y1, ct0.cx + ct0.x1), mathATan2(ct1.cy + ct1.y1, ct1.cx + ct1.x1), !clockwise);
          crEnd > 0 && ctx.arc(cx + ct1.cx, cy + ct1.cy, crEnd, mathATan2(ct1.y1, ct1.x1), mathATan2(ct1.y0, ct1.x0), !clockwise);
        }
      } else {
        ctx.moveTo(cx + xrs, cy + yrs);
        ctx.arc(cx, cy, radius, startAngle, endAngle, !clockwise);
      }
      if (!(innerRadius > e) || !hasArc) {
        ctx.lineTo(cx + xire, cy + yire);
      } else if (limitedIcrMax > e) {
        const crStart = mathMin4(icrStart, limitedIcrMax);
        const crEnd = mathMin4(icrEnd, limitedIcrMax);
        const ct0 = computeCornerTangents(xire, yire, xre, yre, innerRadius, -crEnd, clockwise);
        const ct1 = computeCornerTangents(xrs, yrs, xirs, yirs, innerRadius, -crStart, clockwise);
        ctx.lineTo(cx + ct0.cx + ct0.x0, cy + ct0.cy + ct0.y0);
        if (limitedIcrMax < icrMax && crStart === crEnd) {
          ctx.arc(cx + ct0.cx, cy + ct0.cy, limitedIcrMax, mathATan2(ct0.y0, ct0.x0), mathATan2(ct1.y0, ct1.x0), !clockwise);
        } else {
          crEnd > 0 && ctx.arc(cx + ct0.cx, cy + ct0.cy, crEnd, mathATan2(ct0.y0, ct0.x0), mathATan2(ct0.y1, ct0.x1), !clockwise);
          ctx.arc(cx, cy, innerRadius, mathATan2(ct0.cy + ct0.y1, ct0.cx + ct0.x1), mathATan2(ct1.cy + ct1.y1, ct1.cx + ct1.x1), clockwise);
          crStart > 0 && ctx.arc(cx + ct1.cx, cy + ct1.cy, crStart, mathATan2(ct1.y1, ct1.x1), mathATan2(ct1.y0, ct1.x0), !clockwise);
        }
      } else {
        ctx.lineTo(cx + xire, cy + yire);
        ctx.arc(cx, cy, innerRadius, endAngle, startAngle, clockwise);
      }
    }
    ctx.closePath();
  }

  // ../../../zrender/src/graphic/shape/Sector.ts
  var SectorShape = class {
    constructor() {
      this.cx = 0;
      this.cy = 0;
      this.r0 = 0;
      this.r = 0;
      this.startAngle = 0;
      this.endAngle = Math.PI * 2;
      this.clockwise = true;
      /**
       * Corner radius of sector
       *
       * clockwise, from inside to outside, four corners are
       * inner start -> inner end
       * outer start -> outer end
       *
       * 5               => [5, 5, 5, 5]
       * [5]             => [5, 5, 0, 0]
       * [5, 10]         => [5, 5, 10, 10]
       * [5, 10, 15]     => [5, 10, 15, 15]
       * [5, 10, 15, 20] => [5, 10, 15, 20]
       */
      this.cornerRadius = 0;
    }
  };
  var Sector = class extends Path_default {
    constructor(opts) {
      super(opts);
    }
    getDefaultShape() {
      return new SectorShape();
    }
    buildPath(ctx, shape) {
      buildPath3(ctx, shape);
    }
    isZeroArea() {
      return this.shape.startAngle === this.shape.endAngle || this.shape.r === this.shape.r0;
    }
  };
  Sector.prototype.type = "sector";
  var Sector_default = Sector;

  // ../../../zrender/src/tool/convertPath.ts
  var CMD4 = PathProxy.CMD;
  function aroundEqual(a, b) {
    return Math.abs(a - b) < 1e-5;
  }
  function pathToBezierCurves(path) {
    const data = path.data;
    const len2 = path.len();
    const bezierArrayGroups = [];
    let currentSubpath;
    let xi = 0;
    let yi = 0;
    let x0 = 0;
    let y0 = 0;
    function createNewSubpath(x, y) {
      if (currentSubpath && currentSubpath.length > 2) {
        bezierArrayGroups.push(currentSubpath);
      }
      currentSubpath = [x, y];
    }
    function addLine(x02, y02, x12, y12) {
      if (!(aroundEqual(x02, x12) && aroundEqual(y02, y12))) {
        currentSubpath.push(x02, y02, x12, y12, x12, y12);
      }
    }
    function addArc(startAngle, endAngle, cx, cy, rx, ry) {
      const delta = Math.abs(endAngle - startAngle);
      const len3 = Math.tan(delta / 4) * 4 / 3;
      const dir = endAngle < startAngle ? -1 : 1;
      const c1 = Math.cos(startAngle);
      const s1 = Math.sin(startAngle);
      const c2 = Math.cos(endAngle);
      const s2 = Math.sin(endAngle);
      const x12 = c1 * rx + cx;
      const y12 = s1 * ry + cy;
      const x4 = c2 * rx + cx;
      const y4 = s2 * ry + cy;
      const hx = rx * len3 * dir;
      const hy = ry * len3 * dir;
      currentSubpath.push(
        // Move control points on tangent.
        x12 - hx * s1,
        y12 + hy * c1,
        x4 + hx * s2,
        y4 - hy * c2,
        x4,
        y4
      );
    }
    let x1;
    let y1;
    let x2;
    let y2;
    for (let i = 0; i < len2; ) {
      const cmd = data[i++];
      const isFirst = i === 1;
      if (isFirst) {
        xi = data[i];
        yi = data[i + 1];
        x0 = xi;
        y0 = yi;
        if (cmd === CMD4.L || cmd === CMD4.C || cmd === CMD4.Q) {
          currentSubpath = [x0, y0];
        }
      }
      switch (cmd) {
        case CMD4.M:
          xi = x0 = data[i++];
          yi = y0 = data[i++];
          createNewSubpath(x0, y0);
          break;
        case CMD4.L:
          x1 = data[i++];
          y1 = data[i++];
          addLine(xi, yi, x1, y1);
          xi = x1;
          yi = y1;
          break;
        case CMD4.C:
          currentSubpath.push(
            data[i++],
            data[i++],
            data[i++],
            data[i++],
            xi = data[i++],
            yi = data[i++]
          );
          break;
        case CMD4.Q:
          x1 = data[i++];
          y1 = data[i++];
          x2 = data[i++];
          y2 = data[i++];
          currentSubpath.push(
            // Convert quadratic to cubic
            xi + 2 / 3 * (x1 - xi),
            yi + 2 / 3 * (y1 - yi),
            x2 + 2 / 3 * (x1 - x2),
            y2 + 2 / 3 * (y1 - y2),
            x2,
            y2
          );
          xi = x2;
          yi = y2;
          break;
        case CMD4.A:
          const cx = data[i++];
          const cy = data[i++];
          const rx = data[i++];
          const ry = data[i++];
          const startAngle = data[i++];
          const endAngle = data[i++] + startAngle;
          i += 1;
          const anticlockwise = !data[i++];
          x1 = Math.cos(startAngle) * rx + cx;
          y1 = Math.sin(startAngle) * ry + cy;
          if (isFirst) {
            x0 = x1;
            y0 = y1;
            createNewSubpath(x0, y0);
          } else {
            addLine(xi, yi, x1, y1);
          }
          xi = Math.cos(endAngle) * rx + cx;
          yi = Math.sin(endAngle) * ry + cy;
          const step = (anticlockwise ? -1 : 1) * Math.PI / 2;
          for (let angle = startAngle; anticlockwise ? angle > endAngle : angle < endAngle; angle += step) {
            const nextAngle = anticlockwise ? Math.max(angle + step, endAngle) : Math.min(angle + step, endAngle);
            addArc(angle, nextAngle, cx, cy, rx, ry);
          }
          break;
        case CMD4.R:
          x0 = xi = data[i++];
          y0 = yi = data[i++];
          x1 = x0 + data[i++];
          y1 = y0 + data[i++];
          createNewSubpath(x1, y0);
          addLine(x1, y0, x1, y1);
          addLine(x1, y1, x0, y1);
          addLine(x0, y1, x0, y0);
          addLine(x0, y0, x1, y0);
          break;
        case CMD4.Z:
          currentSubpath && addLine(xi, yi, x0, y0);
          xi = x0;
          yi = y0;
          break;
      }
    }
    if (currentSubpath && currentSubpath.length > 2) {
      bezierArrayGroups.push(currentSubpath);
    }
    return bezierArrayGroups;
  }
  function adpativeBezier(x0, y0, x1, y1, x2, y2, x3, y3, out2, scale3) {
    if (aroundEqual(x0, x1) && aroundEqual(y0, y1) && aroundEqual(x2, x3) && aroundEqual(y2, y3)) {
      out2.push(x3, y3);
      return;
    }
    const PIXEL_DISTANCE = 2 / scale3;
    const PIXEL_DISTANCE_SQR = PIXEL_DISTANCE * PIXEL_DISTANCE;
    let dx = x3 - x0;
    let dy = y3 - y0;
    const d = Math.sqrt(dx * dx + dy * dy);
    dx /= d;
    dy /= d;
    const dx1 = x1 - x0;
    const dy1 = y1 - y0;
    const dx2 = x2 - x3;
    const dy2 = y2 - y3;
    const cp1LenSqr = dx1 * dx1 + dy1 * dy1;
    const cp2LenSqr = dx2 * dx2 + dy2 * dy2;
    if (cp1LenSqr < PIXEL_DISTANCE_SQR && cp2LenSqr < PIXEL_DISTANCE_SQR) {
      out2.push(x3, y3);
      return;
    }
    const projLen1 = dx * dx1 + dy * dy1;
    const projLen2 = -dx * dx2 - dy * dy2;
    const d1Sqr = cp1LenSqr - projLen1 * projLen1;
    const d2Sqr = cp2LenSqr - projLen2 * projLen2;
    if (d1Sqr < PIXEL_DISTANCE_SQR && projLen1 >= 0 && d2Sqr < PIXEL_DISTANCE_SQR && projLen2 >= 0) {
      out2.push(x3, y3);
      return;
    }
    const tmpSegX = [];
    const tmpSegY = [];
    cubicSubdivide(x0, x1, x2, x3, 0.5, tmpSegX);
    cubicSubdivide(y0, y1, y2, y3, 0.5, tmpSegY);
    adpativeBezier(
      tmpSegX[0],
      tmpSegY[0],
      tmpSegX[1],
      tmpSegY[1],
      tmpSegX[2],
      tmpSegY[2],
      tmpSegX[3],
      tmpSegY[3],
      out2,
      scale3
    );
    adpativeBezier(
      tmpSegX[4],
      tmpSegY[4],
      tmpSegX[5],
      tmpSegY[5],
      tmpSegX[6],
      tmpSegY[6],
      tmpSegX[7],
      tmpSegY[7],
      out2,
      scale3
    );
  }
  function pathToPolygons(path, scale3) {
    const bezierArrayGroups = pathToBezierCurves(path);
    const polygons = [];
    scale3 = scale3 || 1;
    for (let i = 0; i < bezierArrayGroups.length; i++) {
      const beziers = bezierArrayGroups[i];
      const polygon = [];
      let x0 = beziers[0];
      let y0 = beziers[1];
      polygon.push(x0, y0);
      for (let k = 2; k < beziers.length; ) {
        const x1 = beziers[k++];
        const y1 = beziers[k++];
        const x2 = beziers[k++];
        const y2 = beziers[k++];
        const x3 = beziers[k++];
        const y3 = beziers[k++];
        adpativeBezier(x0, y0, x1, y1, x2, y2, x3, y3, polygon, scale3);
        x0 = x3;
        y0 = y3;
      }
      polygons.push(polygon);
    }
    return polygons;
  }

  // ../../../zrender/src/tool/dividePath.ts
  function getDividingGrids(dimSize, rowDim, count) {
    const rowSize = dimSize[rowDim];
    const columnSize = dimSize[1 - rowDim];
    const ratio = Math.abs(rowSize / columnSize);
    let rowCount = Math.ceil(Math.sqrt(ratio * count));
    let columnCount = Math.floor(count / rowCount);
    if (columnCount === 0) {
      columnCount = 1;
      rowCount = count;
    }
    const grids = [];
    for (let i = 0; i < rowCount; i++) {
      grids.push(columnCount);
    }
    const currentCount = rowCount * columnCount;
    const remained = count - currentCount;
    if (remained > 0) {
      for (let i = 0; i < remained; i++) {
        grids[i % rowCount] += 1;
      }
    }
    return grids;
  }
  function divideSector(sectorShape, count, outShapes) {
    const r0 = sectorShape.r0;
    const r = sectorShape.r;
    const startAngle = sectorShape.startAngle;
    const endAngle = sectorShape.endAngle;
    const angle = Math.abs(endAngle - startAngle);
    const arcLen = angle * r;
    const deltaR = r - r0;
    const isAngleRow = arcLen > Math.abs(deltaR);
    const grids = getDividingGrids([arcLen, deltaR], isAngleRow ? 0 : 1, count);
    const rowSize = (isAngleRow ? angle : deltaR) / grids.length;
    for (let row = 0; row < grids.length; row++) {
      const columnSize = (isAngleRow ? deltaR : angle) / grids[row];
      for (let column = 0; column < grids[row]; column++) {
        const newShape = {};
        if (isAngleRow) {
          newShape.startAngle = startAngle + rowSize * row;
          newShape.endAngle = startAngle + rowSize * (row + 1);
          newShape.r0 = r0 + columnSize * column;
          newShape.r = r0 + columnSize * (column + 1);
        } else {
          newShape.startAngle = startAngle + columnSize * column;
          newShape.endAngle = startAngle + columnSize * (column + 1);
          newShape.r0 = r0 + rowSize * row;
          newShape.r = r0 + rowSize * (row + 1);
        }
        newShape.clockwise = sectorShape.clockwise;
        newShape.cx = sectorShape.cx;
        newShape.cy = sectorShape.cy;
        outShapes.push(newShape);
      }
    }
  }
  function divideRect(rectShape, count, outShapes) {
    const width = rectShape.width;
    const height = rectShape.height;
    const isHorizontalRow = width > height;
    const grids = getDividingGrids([width, height], isHorizontalRow ? 0 : 1, count);
    const rowSizeDim = isHorizontalRow ? "width" : "height";
    const columnSizeDim = isHorizontalRow ? "height" : "width";
    const rowDim = isHorizontalRow ? "x" : "y";
    const columnDim = isHorizontalRow ? "y" : "x";
    const rowSize = rectShape[rowSizeDim] / grids.length;
    for (let row = 0; row < grids.length; row++) {
      const columnSize = rectShape[columnSizeDim] / grids[row];
      for (let column = 0; column < grids[row]; column++) {
        const newShape = {};
        newShape[rowDim] = row * rowSize;
        newShape[columnDim] = column * columnSize;
        newShape[rowSizeDim] = rowSize;
        newShape[columnSizeDim] = columnSize;
        newShape.x += rectShape.x;
        newShape.y += rectShape.y;
        outShapes.push(newShape);
      }
    }
  }
  function crossProduct2d(x1, y1, x2, y2) {
    return x1 * y2 - x2 * y1;
  }
  function lineLineIntersect(a1x, a1y, a2x, a2y, b1x, b1y, b2x, b2y) {
    const mx = a2x - a1x;
    const my = a2y - a1y;
    const nx = b2x - b1x;
    const ny = b2y - b1y;
    const nmCrossProduct = crossProduct2d(nx, ny, mx, my);
    if (Math.abs(nmCrossProduct) < 1e-6) {
      return null;
    }
    const b1a1x = a1x - b1x;
    const b1a1y = a1y - b1y;
    const p = crossProduct2d(b1a1x, b1a1y, nx, ny) / nmCrossProduct;
    if (p < 0 || p > 1) {
      return null;
    }
    return new Point(
      p * mx + a1x,
      p * my + a1y
    );
  }
  function projPtOnLine(pt, lineA, lineB) {
    const dir = new Point();
    Point.sub(dir, lineB, lineA);
    dir.normalize();
    const dir2 = new Point();
    Point.sub(dir2, pt, lineA);
    const len2 = dir2.dot(dir);
    return len2;
  }
  function addToPoly(poly, pt) {
    const last = poly[poly.length - 1];
    if (last && last[0] === pt[0] && last[1] === pt[1]) {
      return;
    }
    poly.push(pt);
  }
  function splitPolygonByLine(points2, lineA, lineB) {
    const len2 = points2.length;
    const intersections = [];
    for (let i = 0; i < len2; i++) {
      const p0 = points2[i];
      const p1 = points2[(i + 1) % len2];
      const intersectionPt = lineLineIntersect(
        p0[0],
        p0[1],
        p1[0],
        p1[1],
        lineA.x,
        lineA.y,
        lineB.x,
        lineB.y
      );
      if (intersectionPt) {
        intersections.push({
          projPt: projPtOnLine(intersectionPt, lineA, lineB),
          pt: intersectionPt,
          idx: i
        });
      }
    }
    if (intersections.length < 2) {
      return [{ points: points2 }, { points: points2 }];
    }
    intersections.sort((a, b) => {
      return a.projPt - b.projPt;
    });
    let splitPt0 = intersections[0];
    let splitPt1 = intersections[intersections.length - 1];
    if (splitPt1.idx < splitPt0.idx) {
      const tmp = splitPt0;
      splitPt0 = splitPt1;
      splitPt1 = tmp;
    }
    const splitPt0Arr = [splitPt0.pt.x, splitPt0.pt.y];
    const splitPt1Arr = [splitPt1.pt.x, splitPt1.pt.y];
    const newPolyA = [splitPt0Arr];
    const newPolyB = [splitPt1Arr];
    for (let i = splitPt0.idx + 1; i <= splitPt1.idx; i++) {
      addToPoly(newPolyA, points2[i].slice());
    }
    addToPoly(newPolyA, splitPt1Arr);
    addToPoly(newPolyA, splitPt0Arr);
    for (let i = splitPt1.idx + 1; i <= splitPt0.idx + len2; i++) {
      addToPoly(newPolyB, points2[i % len2].slice());
    }
    addToPoly(newPolyB, splitPt0Arr);
    addToPoly(newPolyB, splitPt1Arr);
    return [{
      points: newPolyA
    }, {
      points: newPolyB
    }];
  }
  function binaryDividePolygon(polygonShape) {
    const points2 = polygonShape.points;
    const min3 = [];
    const max3 = [];
    fromPoints(points2, min3, max3);
    const boundingRect = new BoundingRect_default(
      min3[0],
      min3[1],
      max3[0] - min3[0],
      max3[1] - min3[1]
    );
    const width = boundingRect.width;
    const height = boundingRect.height;
    const x = boundingRect.x;
    const y = boundingRect.y;
    const pt0 = new Point();
    const pt1 = new Point();
    if (width > height) {
      pt0.x = pt1.x = x + width / 2;
      pt0.y = y;
      pt1.y = y + height;
    } else {
      pt0.y = pt1.y = y + height / 2;
      pt0.x = x;
      pt1.x = x + width;
    }
    return splitPolygonByLine(points2, pt0, pt1);
  }
  function binaryDivideRecursive(divider, shape, count, out2) {
    if (count === 1) {
      out2.push(shape);
    } else {
      const mid = Math.floor(count / 2);
      const sub2 = divider(shape);
      binaryDivideRecursive(divider, sub2[0], mid, out2);
      binaryDivideRecursive(divider, sub2[1], count - mid, out2);
    }
    return out2;
  }
  function clone4(path, count) {
    const paths = [];
    for (let i = 0; i < count; i++) {
      paths.push(clonePath(path));
    }
    return paths;
  }
  function copyPathProps(source, target) {
    target.setStyle(source.style);
    target.z = source.z;
    target.z2 = source.z2;
    target.zlevel = source.zlevel;
  }
  function polygonConvert(points2) {
    const out2 = [];
    for (let i = 0; i < points2.length; ) {
      out2.push([points2[i++], points2[i++]]);
    }
    return out2;
  }
  function split(path, count) {
    const outShapes = [];
    const shape = path.shape;
    let OutShapeCtor;
    switch (path.type) {
      case "rect":
        divideRect(shape, count, outShapes);
        OutShapeCtor = Rect_default;
        break;
      case "sector":
        divideSector(shape, count, outShapes);
        OutShapeCtor = Sector_default;
        break;
      case "circle":
        divideSector({
          r0: 0,
          r: shape.r,
          startAngle: 0,
          endAngle: Math.PI * 2,
          cx: shape.cx,
          cy: shape.cy
        }, count, outShapes);
        OutShapeCtor = Sector_default;
        break;
      default:
        const m2 = path.getComputedTransform();
        const scale3 = m2 ? Math.sqrt(Math.max(m2[0] * m2[0] + m2[1] * m2[1], m2[2] * m2[2] + m2[3] * m2[3])) : 1;
        const polygons = map(
          pathToPolygons(path.getUpdatedPathProxy(), scale3),
          (poly) => polygonConvert(poly)
        );
        const polygonCount = polygons.length;
        if (polygonCount === 0) {
          binaryDivideRecursive(binaryDividePolygon, {
            points: polygons[0]
          }, count, outShapes);
        } else if (polygonCount === count) {
          for (let i = 0; i < polygonCount; i++) {
            outShapes.push({
              points: polygons[i]
            });
          }
        } else {
          let totalArea = 0;
          const items = map(polygons, (poly) => {
            const min3 = [];
            const max3 = [];
            fromPoints(poly, min3, max3);
            const area = (max3[1] - min3[1]) * (max3[0] - min3[0]);
            totalArea += area;
            return { poly, area };
          });
          items.sort((a, b) => b.area - a.area);
          let left = count;
          for (let i = 0; i < polygonCount; i++) {
            const item = items[i];
            if (left <= 0) {
              break;
            }
            const selfCount = i === polygonCount - 1 ? left : Math.ceil(item.area / totalArea * count);
            if (selfCount < 0) {
              continue;
            }
            binaryDivideRecursive(binaryDividePolygon, {
              points: item.poly
            }, selfCount, outShapes);
            left -= selfCount;
          }
          ;
        }
        OutShapeCtor = Polygon_default;
        break;
    }
    if (!OutShapeCtor) {
      return clone4(path, count);
    }
    const out2 = [];
    for (let i = 0; i < outShapes.length; i++) {
      const subPath = new OutShapeCtor();
      subPath.setShape(outShapes[i]);
      copyPathProps(path, subPath);
      out2.push(subPath);
    }
    return out2;
  }

  // ../../../zrender/src/tool/morphPath.ts
  function alignSubpath(subpath1, subpath2) {
    const len1 = subpath1.length;
    const len2 = subpath2.length;
    if (len1 === len2) {
      return [subpath1, subpath2];
    }
    const tmpSegX = [];
    const tmpSegY = [];
    const shorterPath = len1 < len2 ? subpath1 : subpath2;
    const shorterLen = Math.min(len1, len2);
    const diff = Math.abs(len2 - len1) / 6;
    const shorterBezierCount = (shorterLen - 2) / 6;
    const eachCurveSubDivCount = Math.ceil(diff / shorterBezierCount) + 1;
    const newSubpath = [shorterPath[0], shorterPath[1]];
    let remained = diff;
    for (let i = 2; i < shorterLen; ) {
      let x0 = shorterPath[i - 2];
      let y0 = shorterPath[i - 1];
      let x1 = shorterPath[i++];
      let y1 = shorterPath[i++];
      let x2 = shorterPath[i++];
      let y2 = shorterPath[i++];
      let x3 = shorterPath[i++];
      let y3 = shorterPath[i++];
      if (remained <= 0) {
        newSubpath.push(x1, y1, x2, y2, x3, y3);
        continue;
      }
      let actualSubDivCount = Math.min(remained, eachCurveSubDivCount - 1) + 1;
      for (let k = 1; k <= actualSubDivCount; k++) {
        const p = k / actualSubDivCount;
        cubicSubdivide(x0, x1, x2, x3, p, tmpSegX);
        cubicSubdivide(y0, y1, y2, y3, p, tmpSegY);
        x0 = tmpSegX[3];
        y0 = tmpSegY[3];
        newSubpath.push(tmpSegX[1], tmpSegY[1], tmpSegX[2], tmpSegY[2], x0, y0);
        x1 = tmpSegX[5];
        y1 = tmpSegY[5];
        x2 = tmpSegX[6];
        y2 = tmpSegY[6];
      }
      remained -= actualSubDivCount - 1;
    }
    return shorterPath === subpath1 ? [newSubpath, subpath2] : [subpath1, newSubpath];
  }
  function createSubpath(lastSubpathSubpath, otherSubpath) {
    const len2 = lastSubpathSubpath.length;
    const lastX = lastSubpathSubpath[len2 - 2];
    const lastY = lastSubpathSubpath[len2 - 1];
    const newSubpath = [];
    for (let i = 0; i < otherSubpath.length; ) {
      newSubpath[i++] = lastX;
      newSubpath[i++] = lastY;
    }
    return newSubpath;
  }
  function alignBezierCurves(array1, array2) {
    let lastSubpath1;
    let lastSubpath2;
    let newArray1 = [];
    let newArray2 = [];
    for (let i = 0; i < Math.max(array1.length, array2.length); i++) {
      const subpath1 = array1[i];
      const subpath2 = array2[i];
      let newSubpath1;
      let newSubpath2;
      if (!subpath1) {
        newSubpath1 = createSubpath(lastSubpath1 || subpath2, subpath2);
        newSubpath2 = subpath2;
      } else if (!subpath2) {
        newSubpath2 = createSubpath(lastSubpath2 || subpath1, subpath1);
        newSubpath1 = subpath1;
      } else {
        [newSubpath1, newSubpath2] = alignSubpath(subpath1, subpath2);
        lastSubpath1 = newSubpath1;
        lastSubpath2 = newSubpath2;
      }
      newArray1.push(newSubpath1);
      newArray2.push(newSubpath2);
    }
    return [newArray1, newArray2];
  }
  function centroid(array) {
    let signedArea = 0;
    let cx = 0;
    let cy = 0;
    const len2 = array.length;
    for (let i = 0, j = len2 - 2; i < len2; j = i, i += 2) {
      const x0 = array[j];
      const y0 = array[j + 1];
      const x1 = array[i];
      const y1 = array[i + 1];
      const a = x0 * y1 - x1 * y0;
      signedArea += a;
      cx += (x0 + x1) * a;
      cy += (y0 + y1) * a;
    }
    if (signedArea === 0) {
      return [array[0] || 0, array[1] || 0];
    }
    return [cx / signedArea / 3, cy / signedArea / 3, signedArea];
  }
  function findBestRingOffset(fromSubBeziers, toSubBeziers, fromCp, toCp) {
    const bezierCount = (fromSubBeziers.length - 2) / 6;
    let bestScore = Infinity;
    let bestOffset = 0;
    const len2 = fromSubBeziers.length;
    const len22 = len2 - 2;
    for (let offset = 0; offset < bezierCount; offset++) {
      const cursorOffset = offset * 6;
      let score = 0;
      for (let k = 0; k < len2; k += 2) {
        let idx = k === 0 ? cursorOffset : (cursorOffset + k - 2) % len22 + 2;
        const x0 = fromSubBeziers[idx] - fromCp[0];
        const y0 = fromSubBeziers[idx + 1] - fromCp[1];
        const x1 = toSubBeziers[k] - toCp[0];
        const y1 = toSubBeziers[k + 1] - toCp[1];
        const dx = x1 - x0;
        const dy = y1 - y0;
        score += dx * dx + dy * dy;
      }
      if (score < bestScore) {
        bestScore = score;
        bestOffset = offset;
      }
    }
    return bestOffset;
  }
  function reverse(array) {
    const newArr = [];
    const len2 = array.length;
    for (let i = 0; i < len2; i += 2) {
      newArr[i] = array[len2 - i - 2];
      newArr[i + 1] = array[len2 - i - 1];
    }
    return newArr;
  }
  function findBestMorphingRotation(fromArr, toArr, searchAngleIteration, searchAngleRange) {
    const result = [];
    let fromNeedsReverse;
    for (let i = 0; i < fromArr.length; i++) {
      let fromSubpathBezier = fromArr[i];
      const toSubpathBezier = toArr[i];
      const fromCp = centroid(fromSubpathBezier);
      const toCp = centroid(toSubpathBezier);
      if (fromNeedsReverse == null) {
        fromNeedsReverse = fromCp[2] < 0 !== toCp[2] < 0;
      }
      const newFromSubpathBezier = [];
      const newToSubpathBezier = [];
      let bestAngle = 0;
      let bestScore = Infinity;
      let tmpArr = [];
      const len2 = fromSubpathBezier.length;
      if (fromNeedsReverse) {
        fromSubpathBezier = reverse(fromSubpathBezier);
      }
      const offset = findBestRingOffset(fromSubpathBezier, toSubpathBezier, fromCp, toCp) * 6;
      const len22 = len2 - 2;
      for (let k = 0; k < len22; k += 2) {
        const idx = (offset + k) % len22 + 2;
        newFromSubpathBezier[k + 2] = fromSubpathBezier[idx] - fromCp[0];
        newFromSubpathBezier[k + 3] = fromSubpathBezier[idx + 1] - fromCp[1];
      }
      newFromSubpathBezier[0] = fromSubpathBezier[offset] - fromCp[0];
      newFromSubpathBezier[1] = fromSubpathBezier[offset + 1] - fromCp[1];
      if (searchAngleIteration > 0) {
        const step = searchAngleRange / searchAngleIteration;
        for (let angle = -searchAngleRange / 2; angle <= searchAngleRange / 2; angle += step) {
          const sa = Math.sin(angle);
          const ca = Math.cos(angle);
          let score = 0;
          for (let k = 0; k < fromSubpathBezier.length; k += 2) {
            const x0 = newFromSubpathBezier[k];
            const y0 = newFromSubpathBezier[k + 1];
            const x1 = toSubpathBezier[k] - toCp[0];
            const y1 = toSubpathBezier[k + 1] - toCp[1];
            const newX1 = x1 * ca - y1 * sa;
            const newY1 = x1 * sa + y1 * ca;
            tmpArr[k] = newX1;
            tmpArr[k + 1] = newY1;
            const dx = newX1 - x0;
            const dy = newY1 - y0;
            score += dx * dx + dy * dy;
          }
          if (score < bestScore) {
            bestScore = score;
            bestAngle = angle;
            for (let m2 = 0; m2 < tmpArr.length; m2++) {
              newToSubpathBezier[m2] = tmpArr[m2];
            }
          }
        }
      } else {
        for (let i2 = 0; i2 < len2; i2 += 2) {
          newToSubpathBezier[i2] = toSubpathBezier[i2] - toCp[0];
          newToSubpathBezier[i2 + 1] = toSubpathBezier[i2 + 1] - toCp[1];
        }
      }
      result.push({
        from: newFromSubpathBezier,
        to: newToSubpathBezier,
        fromCp,
        toCp,
        rotation: -bestAngle
      });
    }
    return result;
  }
  function isCombineMorphing(path) {
    return path.__isCombineMorphing;
  }
  function isMorphing(el) {
    return el.__morphT >= 0;
  }
  var SAVED_METHOD_PREFIX = "__mOriginal_";
  function saveAndModifyMethod(obj, methodName, modifiers) {
    const savedMethodName = SAVED_METHOD_PREFIX + methodName;
    const originalMethod = obj[savedMethodName] || obj[methodName];
    if (!obj[savedMethodName]) {
      obj[savedMethodName] = obj[methodName];
    }
    const replace = modifiers.replace;
    const after = modifiers.after;
    const before = modifiers.before;
    obj[methodName] = function() {
      const args = arguments;
      let res;
      before && before.apply(this, args);
      if (replace) {
        res = replace.apply(this, args);
      } else {
        res = originalMethod.apply(this, args);
      }
      after && after.apply(this, args);
      return res;
    };
  }
  function restoreMethod(obj, methodName) {
    const savedMethodName = SAVED_METHOD_PREFIX + methodName;
    if (obj[savedMethodName]) {
      obj[methodName] = obj[savedMethodName];
      obj[savedMethodName] = null;
    }
  }
  function applyTransformOnBeziers(bezierCurves, mm) {
    for (let i = 0; i < bezierCurves.length; i++) {
      const subBeziers = bezierCurves[i];
      for (let k = 0; k < subBeziers.length; ) {
        const x = subBeziers[k];
        const y = subBeziers[k + 1];
        subBeziers[k++] = mm[0] * x + mm[2] * y + mm[4];
        subBeziers[k++] = mm[1] * x + mm[3] * y + mm[5];
      }
    }
  }
  function prepareMorphPath(fromPath, toPath) {
    const fromPathProxy = fromPath.getUpdatedPathProxy();
    const toPathProxy = toPath.getUpdatedPathProxy();
    const [fromBezierCurves, toBezierCurves] = alignBezierCurves(pathToBezierCurves(fromPathProxy), pathToBezierCurves(toPathProxy));
    const fromPathTransform = fromPath.getComputedTransform();
    const toPathTransform = toPath.getComputedTransform();
    function updateIdentityTransform() {
      this.transform = null;
    }
    fromPathTransform && applyTransformOnBeziers(fromBezierCurves, fromPathTransform);
    toPathTransform && applyTransformOnBeziers(toBezierCurves, toPathTransform);
    saveAndModifyMethod(toPath, "updateTransform", { replace: updateIdentityTransform });
    toPath.transform = null;
    const morphingData = findBestMorphingRotation(fromBezierCurves, toBezierCurves, 10, Math.PI);
    const tmpArr = [];
    saveAndModifyMethod(toPath, "buildPath", { replace(path) {
      const t = toPath.__morphT;
      const onet = 1 - t;
      const newCp = [];
      for (let i = 0; i < morphingData.length; i++) {
        const item = morphingData[i];
        const from = item.from;
        const to = item.to;
        const angle = item.rotation * t;
        const fromCp = item.fromCp;
        const toCp = item.toCp;
        const sa = Math.sin(angle);
        const ca = Math.cos(angle);
        lerp(newCp, fromCp, toCp, t);
        for (let m2 = 0; m2 < from.length; m2 += 2) {
          const x02 = from[m2];
          const y02 = from[m2 + 1];
          const x1 = to[m2];
          const y1 = to[m2 + 1];
          const x = x02 * onet + x1 * t;
          const y = y02 * onet + y1 * t;
          tmpArr[m2] = x * ca - y * sa + newCp[0];
          tmpArr[m2 + 1] = x * sa + y * ca + newCp[1];
        }
        let x0 = tmpArr[0];
        let y0 = tmpArr[1];
        path.moveTo(x0, y0);
        for (let m2 = 2; m2 < from.length; ) {
          const x1 = tmpArr[m2++];
          const y1 = tmpArr[m2++];
          const x2 = tmpArr[m2++];
          const y2 = tmpArr[m2++];
          const x3 = tmpArr[m2++];
          const y3 = tmpArr[m2++];
          if (x0 === x1 && y0 === y1 && x2 === x3 && y2 === y3) {
            path.lineTo(x3, y3);
          } else {
            path.bezierCurveTo(x1, y1, x2, y2, x3, y3);
          }
          x0 = x3;
          y0 = y3;
        }
      }
    } });
  }
  function morphPath(fromPath, toPath, animationOpts) {
    if (!fromPath || !toPath) {
      return toPath;
    }
    const oldDone = animationOpts.done;
    const oldDuring = animationOpts.during;
    prepareMorphPath(fromPath, toPath);
    toPath.__morphT = 0;
    function restoreToPath() {
      restoreMethod(toPath, "buildPath");
      restoreMethod(toPath, "updateTransform");
      toPath.__morphT = -1;
      toPath.createPathProxy();
      toPath.dirtyShape();
    }
    toPath.animateTo({
      __morphT: 1
    }, defaults({
      during(p) {
        toPath.dirtyShape();
        oldDuring && oldDuring(p);
      },
      done() {
        restoreToPath();
        oldDone && oldDone();
      }
      // NOTE: Don't do restore if aborted.
      // Because all status was just set when animation started.
      // aborted() {
      //     oldAborted && oldAborted();
      // }
    }, animationOpts));
    return toPath;
  }
  function hilbert(x, y, minX, minY, maxX, maxY) {
    const bits = 16;
    x = maxX === minX ? 0 : Math.round(32767 * (x - minX) / (maxX - minX));
    y = maxY === minY ? 0 : Math.round(32767 * (y - minY) / (maxY - minY));
    let d = 0;
    let tmp;
    for (let s = (1 << bits) / 2; s > 0; s /= 2) {
      let rx = 0;
      let ry = 0;
      if ((x & s) > 0) {
        rx = 1;
      }
      if ((y & s) > 0) {
        ry = 1;
      }
      d += s * s * (3 * rx ^ ry);
      if (ry === 0) {
        if (rx === 1) {
          x = s - 1 - x;
          y = s - 1 - y;
        }
        tmp = x;
        x = y;
        y = tmp;
      }
    }
    return d;
  }
  function sortPaths(pathList) {
    let xMin = Infinity;
    let yMin = Infinity;
    let xMax = -Infinity;
    let yMax = -Infinity;
    const cps = map(pathList, (path) => {
      const rect = path.getBoundingRect();
      const m2 = path.getComputedTransform();
      const x = rect.x + rect.width / 2 + (m2 ? m2[4] : 0);
      const y = rect.y + rect.height / 2 + (m2 ? m2[5] : 0);
      xMin = Math.min(x, xMin);
      yMin = Math.min(y, yMin);
      xMax = Math.max(x, xMax);
      yMax = Math.max(y, yMax);
      return [x, y];
    });
    const items = map(cps, (cp, idx) => {
      return {
        cp,
        z: hilbert(cp[0], cp[1], xMin, yMin, xMax, yMax),
        path: pathList[idx]
      };
    });
    return items.sort((a, b) => a.z - b.z).map((item) => item.path);
  }
  function defaultDividePath(param) {
    return split(param.path, param.count);
  }
  function createEmptyReturn() {
    return {
      fromIndividuals: [],
      toIndividuals: [],
      count: 0
    };
  }
  function combineMorph(fromList, toPath, animationOpts) {
    let fromPathList = [];
    function addFromPath(fromList2) {
      for (let i = 0; i < fromList2.length; i++) {
        const from = fromList2[i];
        if (isCombineMorphing(from)) {
          addFromPath(from.childrenRef());
        } else if (from instanceof Path_default) {
          fromPathList.push(from);
        }
      }
    }
    addFromPath(fromList);
    const separateCount = fromPathList.length;
    if (!separateCount) {
      return createEmptyReturn();
    }
    const dividePath = animationOpts.dividePath || defaultDividePath;
    let toSubPathList = dividePath({
      path: toPath,
      count: separateCount
    });
    if (toSubPathList.length !== separateCount) {
      console.error("Invalid morphing: unmatched splitted path");
      return createEmptyReturn();
    }
    fromPathList = sortPaths(fromPathList);
    toSubPathList = sortPaths(toSubPathList);
    const oldDone = animationOpts.done;
    const oldDuring = animationOpts.during;
    const individualDelay = animationOpts.individualDelay;
    const identityTransform = new Transformable_default();
    for (let i = 0; i < separateCount; i++) {
      const from = fromPathList[i];
      const to = toSubPathList[i];
      to.parent = toPath;
      to.copyTransform(identityTransform);
      if (!individualDelay) {
        prepareMorphPath(from, to);
      }
    }
    toPath.__isCombineMorphing = true;
    toPath.childrenRef = function() {
      return toSubPathList;
    };
    function addToSubPathListToZr(zr) {
      for (let i = 0; i < toSubPathList.length; i++) {
        toSubPathList[i].addSelfToZr(zr);
      }
    }
    saveAndModifyMethod(toPath, "addSelfToZr", {
      after(zr) {
        addToSubPathListToZr(zr);
      }
    });
    saveAndModifyMethod(toPath, "removeSelfFromZr", {
      after(zr) {
        for (let i = 0; i < toSubPathList.length; i++) {
          toSubPathList[i].removeSelfFromZr(zr);
        }
      }
    });
    function restoreToPath() {
      toPath.__isCombineMorphing = false;
      toPath.__morphT = -1;
      toPath.childrenRef = null;
      restoreMethod(toPath, "addSelfToZr");
      restoreMethod(toPath, "removeSelfFromZr");
    }
    const toLen = toSubPathList.length;
    if (individualDelay) {
      let animating = toLen;
      const eachDone = () => {
        animating--;
        if (animating === 0) {
          restoreToPath();
          oldDone && oldDone();
        }
      };
      for (let i = 0; i < toLen; i++) {
        const indivdualAnimationOpts = individualDelay ? defaults({
          delay: (animationOpts.delay || 0) + individualDelay(i, toLen, fromPathList[i], toSubPathList[i]),
          done: eachDone
        }, animationOpts) : animationOpts;
        morphPath(fromPathList[i], toSubPathList[i], indivdualAnimationOpts);
      }
    } else {
      toPath.__morphT = 0;
      toPath.animateTo({
        __morphT: 1
      }, defaults({
        during(p) {
          for (let i = 0; i < toLen; i++) {
            const child = toSubPathList[i];
            child.__morphT = toPath.__morphT;
            child.dirtyShape();
          }
          oldDuring && oldDuring(p);
        },
        done() {
          restoreToPath();
          for (let i = 0; i < fromList.length; i++) {
            restoreMethod(fromList[i], "updateTransform");
          }
          oldDone && oldDone();
        }
      }, animationOpts));
    }
    if (toPath.__zr) {
      addToSubPathListToZr(toPath.__zr);
    }
    return {
      fromIndividuals: fromPathList,
      toIndividuals: toSubPathList,
      count: toLen
    };
  }
  function separateMorph(fromPath, toPathList, animationOpts) {
    const toLen = toPathList.length;
    let fromPathList = [];
    const dividePath = animationOpts.dividePath || defaultDividePath;
    function addFromPath(fromList) {
      for (let i = 0; i < fromList.length; i++) {
        const from = fromList[i];
        if (isCombineMorphing(from)) {
          addFromPath(from.childrenRef());
        } else if (from instanceof Path_default) {
          fromPathList.push(from);
        }
      }
    }
    if (isCombineMorphing(fromPath)) {
      addFromPath(fromPath.childrenRef());
      const fromLen = fromPathList.length;
      if (fromLen < toLen) {
        let k = 0;
        for (let i = fromLen; i < toLen; i++) {
          fromPathList.push(clonePath(fromPathList[k++ % fromLen]));
        }
      }
      fromPathList.length = toLen;
    } else {
      fromPathList = dividePath({ path: fromPath, count: toLen });
      const fromPathTransform = fromPath.getComputedTransform();
      for (let i = 0; i < fromPathList.length; i++) {
        fromPathList[i].setLocalTransform(fromPathTransform);
      }
      if (fromPathList.length !== toLen) {
        console.error("Invalid morphing: unmatched splitted path");
        return createEmptyReturn();
      }
    }
    fromPathList = sortPaths(fromPathList);
    toPathList = sortPaths(toPathList);
    const individualDelay = animationOpts.individualDelay;
    for (let i = 0; i < toLen; i++) {
      const indivdualAnimationOpts = individualDelay ? defaults({
        delay: (animationOpts.delay || 0) + individualDelay(i, toLen, fromPathList[i], toPathList[i])
      }, animationOpts) : animationOpts;
      morphPath(fromPathList[i], toPathList[i], indivdualAnimationOpts);
    }
    return {
      fromIndividuals: fromPathList,
      toIndividuals: toPathList,
      count: toPathList.length
    };
  }

  // ../../../zrender/src/graphic/CompoundPath.ts
  var CompoundPath = class extends Path_default {
    constructor() {
      super(...arguments);
      this.type = "compound";
    }
    _updatePathDirty() {
      const paths = this.shape.paths;
      let dirtyPath = this.shapeChanged();
      for (let i = 0; i < paths.length; i++) {
        dirtyPath = dirtyPath || paths[i].shapeChanged();
      }
      if (dirtyPath) {
        this.dirtyShape();
      }
    }
    beforeBrush(param) {
      this._updatePathDirty();
      const paths = this.shape.paths || [];
      const scale3 = this.getGlobalScale();
      for (let i = 0; i < paths.length; i++) {
        if (!paths[i].path) {
          paths[i].createPathProxy();
        }
        paths[i].path.setScale(scale3[0], scale3[1], paths[i].segmentIgnoreThreshold, param && param.dpr);
      }
    }
    buildPath(ctx, shape) {
      const paths = shape.paths || [];
      for (let i = 0; i < paths.length; i++) {
        paths[i].buildPath(ctx, paths[i].shape, true);
      }
    }
    afterBrush() {
      const paths = this.shape.paths || [];
      for (let i = 0; i < paths.length; i++) {
        paths[i].pathUpdated();
      }
    }
    getBoundingRect() {
      this._updatePathDirty.call(this);
      return Path_default.prototype.getBoundingRect.call(this);
    }
  };

  // ../../../zrender/src/graphic/HTMLText.ts
  function supportsHTMLText() {
    if (typeof document === "undefined" || typeof HTMLCanvasElement === "undefined" || typeof CanvasRenderingContext2D === "undefined") {
      return false;
    }
    return "content" in HTMLCanvasElement.prototype && typeof CanvasRenderingContext2D.prototype.drawElementImage === "function";
  }
  var HTMLText = class extends TSpan_default {
    constructor(opts) {
      super(opts);
    }
    /** Set a new detached subtree. Fixed dimensions avoid synchronous browser layout. */
    setHTML(node) {
      this.style.html = node;
      this.dirtyStyle();
      return this;
    }
    getBoundingRect() {
      if (this._rect) {
        return this._rect;
      }
      const style = this.style;
      const node = style.html;
      if (!node || !supportsHTMLText() || this.__zr && this.__zr.painter.getType() !== "canvas") {
        return super.getBoundingRect();
      }
      let width = style.width;
      let height = style.height;
      if (width == null || height == null) {
        const doc = node.ownerDocument;
        const mounted = node.parentElement;
        const box = mounted || doc.createElement("div");
        if (!mounted && doc.body) {
          box.style.cssText = "position:fixed;visibility:hidden;pointer-events:none;display:grid;left:0;top:0;padding:0;margin:0;border:0;width:max-content;height:max-content";
          if (width != null) {
            box.style.width = width + "px";
          }
          box.appendChild(node);
          doc.body.appendChild(box);
        }
        try {
          width = width == null ? box.offsetWidth : width;
          height = height == null ? box.offsetHeight : height;
        } finally {
          if (!mounted && box.parentNode) {
            box.removeChild(node);
            box.parentNode.removeChild(box);
          }
        }
      }
      if (!(width > 0 && height > 0 && isFinite(width) && isFinite(height))) {
        return super.getBoundingRect();
      }
      return this._rect = new BoundingRect_default(
        adjustTextX(style.x || 0, width, style.align || "left"),
        adjustTextY2(style.y || 0, height, style.verticalAlign || "top"),
        width,
        height
      );
    }
  };
  HTMLText.prototype.type = "html-text";
  HTMLText.prototype.culling = true;
  var HTMLText_default = HTMLText;

  // ../../../zrender/src/graphic/IncrementalDisplayable.ts
  var m = [];
  var IncrementalDisplayable = class extends Displayable_default {
    constructor() {
      super(...arguments);
      this.notClear = true;
      this.incremental = INCREMENTAL_ID_TRUE_COMPAT;
      this._displayables = [];
      this._temporaryDisplayables = [];
      this._cursor = 0;
    }
    traverse(cb, context) {
      cb.call(context, this);
    }
    useStyle() {
      this.style = createObject();
    }
    _useHoverStyle() {
      this.__hoverStyle = null;
    }
    // getCurrentCursor / updateCursorAfterBrush
    // is used in graphic.ts. It's not provided for developers
    getCursor() {
      return this._cursor;
    }
    // Update cursor after brush.
    innerAfterBrush() {
      this._cursor = this._displayables.length;
    }
    clearDisplaybles() {
      this._displayables = [];
      this._temporaryDisplayables = [];
      this._cursor = 0;
      this.markRedraw();
      this.notClear = false;
    }
    clearTemporalDisplayables() {
      this._temporaryDisplayables = [];
    }
    addDisplayable(displayable, notPersistent) {
      if (notPersistent) {
        this._temporaryDisplayables.push(displayable);
      } else {
        this._displayables.push(displayable);
      }
      this.markRedraw();
    }
    addDisplayables(displayables, notPersistent) {
      notPersistent = notPersistent || false;
      for (let i = 0; i < displayables.length; i++) {
        this.addDisplayable(displayables[i], notPersistent);
      }
    }
    getDisplayables() {
      return this._displayables;
    }
    getTemporalDisplayables() {
      return this._temporaryDisplayables;
    }
    eachPendingDisplayable(cb) {
      for (let i = this._cursor; i < this._displayables.length; i++) {
        cb && cb(this._displayables[i]);
      }
      for (let i = 0; i < this._temporaryDisplayables.length; i++) {
        cb && cb(this._temporaryDisplayables[i]);
      }
    }
    update() {
      this.updateTransform();
      for (let i = this._cursor; i < this._displayables.length; i++) {
        const displayable = this._displayables[i];
        displayable.parent = this;
        displayable.update();
        displayable.parent = null;
      }
      for (let i = 0; i < this._temporaryDisplayables.length; i++) {
        const displayable = this._temporaryDisplayables[i];
        displayable.parent = this;
        displayable.update();
        displayable.parent = null;
      }
    }
    getBoundingRect() {
      if (!this._rect) {
        const rect = new BoundingRect_default(Infinity, Infinity, -Infinity, -Infinity);
        for (let i = 0; i < this._displayables.length; i++) {
          const displayable = this._displayables[i];
          const childRect = displayable.getBoundingRect().clone();
          if (displayable.needLocalTransform()) {
            childRect.applyTransform(displayable.getLocalTransform(m));
          }
          rect.union(childRect);
        }
        this._rect = rect;
      }
      return this._rect;
    }
    contain(x, y) {
      const localPos = this.transformCoordToLocal(x, y);
      const rect = this.getBoundingRect();
      if (rect.contain(localPos[0], localPos[1])) {
        for (let i = 0; i < this._displayables.length; i++) {
          const displayable = this._displayables[i];
          if (displayable.contain(x, y)) {
            return true;
          }
        }
      }
      return false;
    }
  };

  // ../../../zrender/src/graphic/Text.ts
  var DEFAULT_RICH_TEXT_COLOR = {
    fill: "#000"
  };
  var DEFAULT_STROKE_LINE_WIDTH = 2;
  var tmpCITOverflowAreaOut = {};
  var DEFAULT_TEXT_ANIMATION_PROPS = {
    style: defaults({
      fill: true,
      stroke: true,
      fillOpacity: true,
      strokeOpacity: true,
      lineWidth: true,
      fontSize: true,
      lineHeight: true,
      width: true,
      height: true,
      textShadowColor: true,
      textShadowBlur: true,
      textShadowOffsetX: true,
      textShadowOffsetY: true,
      backgroundColor: true,
      padding: true,
      // TODO needs normalize padding before animate
      borderColor: true,
      borderWidth: true,
      borderRadius: true
      // TODO needs normalize radius before animate
    }, DEFAULT_COMMON_ANIMATION_PROPS.style)
  };
  var ZRText = class extends Displayable_default {
    constructor(opts) {
      super();
      this.type = "text";
      this._children = [];
      this._defaultStyle = DEFAULT_RICH_TEXT_COLOR;
      this.attr(opts);
    }
    childrenRef() {
      return this._children;
    }
    update() {
      super.update();
      if (this.styleChanged()) {
        this._updateSubTexts();
      }
      for (let i = 0; i < this._children.length; i++) {
        const child = this._children[i];
        child.zlevel = this.zlevel;
        child.z = this.z;
        child.z2 = this.z2;
        child.culling = this.culling || child instanceof HTMLText_default;
        child.cursor = this.cursor;
        child.invisible = this.invisible;
      }
    }
    updateTransform() {
      const innerTransformable = this.innerTransformable;
      if (innerTransformable) {
        innerTransformable.updateTransform();
        if (innerTransformable.transform) {
          this.transform = innerTransformable.transform;
        }
      } else {
        super.updateTransform();
      }
    }
    getLocalTransform(m2) {
      const innerTransformable = this.innerTransformable;
      return innerTransformable ? innerTransformable.getLocalTransform(m2) : super.getLocalTransform(m2);
    }
    // TODO override setLocalTransform?
    getComputedTransform() {
      if (this.__hostTarget) {
        this.__hostTarget.getComputedTransform();
        this.__hostTarget.updateInnerText(true);
      }
      return super.getComputedTransform();
    }
    _updateSubTexts() {
      this._childCursor = 0;
      normalizeTextStyle(this.style);
      const style = this.style;
      if (style.html && supportsHTMLText() && (!this.__zr || this.__zr.painter.getType() === "canvas")) {
        const child = this._getOrCreateChild(HTMLText_default);
        const align = style.align || this._defaultStyle.align || "left";
        const verticalAlign = style.verticalAlign || this._defaultStyle.verticalAlign || "top";
        this.isTruncated = false;
        child.useStyle({
          html: style.html,
          htmlRevision: style.htmlRevision,
          width: style.width,
          height: style.height,
          x: style.x || 0,
          y: style.y || 0,
          align,
          verticalAlign,
          text: getStyleText(style),
          font: style.font || DEFAULT_FONT,
          textAlign: align,
          textBaseline: verticalAlign,
          fill: style.fill || this._defaultStyle.fill || "#000",
          opacity: style.opacity
        });
      } else if (style.rich) {
        this._updateRichTexts();
      } else {
        this._updatePlainTexts();
      }
      this._children.length = this._childCursor;
      this.styleUpdated();
    }
    addSelfToZr(zr) {
      super.addSelfToZr(zr);
      for (let i = 0; i < this._children.length; i++) {
        this._children[i].__zr = zr;
      }
    }
    removeSelfFromZr(zr) {
      super.removeSelfFromZr(zr);
      for (let i = 0; i < this._children.length; i++) {
        this._children[i].__zr = null;
      }
    }
    getBoundingRect() {
      if (this.styleChanged()) {
        this._updateSubTexts();
      }
      if (!this._rect) {
        const tmpRect3 = new BoundingRect_default(0, 0, 0, 0);
        const children = this._children;
        const tmpMat = [];
        let rect = null;
        for (let i = 0; i < children.length; i++) {
          const child = children[i];
          const childRect = child.getBoundingRect();
          const transform = child.getLocalTransform(tmpMat);
          if (transform) {
            tmpRect3.copy(childRect);
            tmpRect3.applyTransform(transform);
            rect = rect || tmpRect3.clone();
            rect.union(tmpRect3);
          } else {
            rect = rect || childRect.clone();
            rect.union(childRect);
          }
        }
        this._rect = rect || tmpRect3;
      }
      return this._rect;
    }
    // Can be set in Element. To calculate text fill automatically when textContent is inside element
    setDefaultTextStyle(defaultTextStyle) {
      this._defaultStyle = defaultTextStyle || DEFAULT_RICH_TEXT_COLOR;
    }
    setTextContent(textContent) {
      if (false) {
        throw new Error("Can't attach text on another text");
      }
    }
    // getDefaultStyleValue<T extends keyof TextStyleProps>(key: T): TextStyleProps[T] {
    //     // Default value is on the prototype.
    //     return this.style.prototype[key];
    // }
    _mergeStyle(targetStyle, sourceStyle) {
      if (!sourceStyle) {
        return targetStyle;
      }
      const sourceRich = sourceStyle.rich;
      const targetRich = targetStyle.rich || sourceRich && {};
      extend(targetStyle, sourceStyle);
      if (sourceRich && targetRich) {
        this._mergeRich(targetRich, sourceRich);
        targetStyle.rich = targetRich;
      } else if (targetRich) {
        targetStyle.rich = targetRich;
      }
      return targetStyle;
    }
    _mergeRich(targetRich, sourceRich) {
      const richNames = keys(sourceRich);
      for (let i = 0; i < richNames.length; i++) {
        const richName = richNames[i];
        targetRich[richName] = targetRich[richName] || {};
        extend(targetRich[richName], sourceRich[richName]);
      }
    }
    getAnimationStyleProps() {
      return DEFAULT_TEXT_ANIMATION_PROPS;
    }
    _getOrCreateChild(Ctor) {
      let child = this._children[this._childCursor];
      if (!child || child.constructor !== Ctor) {
        child = new Ctor();
      }
      this._children[this._childCursor++] = child;
      child.__zr = this.__zr;
      child.parent = this;
      return child;
    }
    _updatePlainTexts() {
      const style = this.style;
      const textFont = style.font || DEFAULT_FONT;
      const textPadding = style.padding;
      const defaultStyle = this._defaultStyle;
      let baseX = style.x || 0;
      let baseY = style.y || 0;
      const textAlign = style.align || defaultStyle.align || "left";
      const verticalAlign = style.verticalAlign || defaultStyle.verticalAlign || "top";
      calcInnerTextOverflowArea(
        tmpCITOverflowAreaOut,
        defaultStyle.overflowRect,
        baseX,
        baseY,
        textAlign,
        verticalAlign
      );
      baseX = tmpCITOverflowAreaOut.baseX;
      baseY = tmpCITOverflowAreaOut.baseY;
      const text = getStyleText(style);
      const contentBlock = parsePlainText(
        text,
        style,
        tmpCITOverflowAreaOut.outerWidth,
        tmpCITOverflowAreaOut.outerHeight
      );
      const needDrawBg = needDrawBackground(style);
      const bgColorDrawn = !!style.backgroundColor;
      const outerHeight = contentBlock.outerHeight;
      const outerWidth = contentBlock.outerWidth;
      const textLines = contentBlock.lines;
      const lineHeight = contentBlock.lineHeight;
      this.isTruncated = !!contentBlock.isTruncated;
      let textX = baseX;
      let textY = adjustTextY2(baseY, contentBlock.contentHeight, verticalAlign);
      if (needDrawBg || textPadding) {
        const boxX = adjustTextX(baseX, outerWidth, textAlign);
        const boxY = adjustTextY2(baseY, outerHeight, verticalAlign);
        needDrawBg && this._renderBackground(style, style, boxX, boxY, outerWidth, outerHeight);
      }
      textY += lineHeight / 2;
      if (textPadding) {
        textX = getTextXForPadding(baseX, textAlign, textPadding);
        if (verticalAlign === "top") {
          textY += textPadding[0];
        } else if (verticalAlign === "bottom") {
          textY -= textPadding[2];
        }
      }
      let defaultLineWidth = 0;
      let usingDefaultStroke = false;
      let useDefaultFill = false;
      const textFill = getFill(
        zrStyleHasUnsafe(style, FILL) ? style.fill : (useDefaultFill = true, defaultStyle.fill)
      );
      const textStroke = getStroke(
        zrStyleHasUnsafe(style, STROKE) ? style.stroke : !bgColorDrawn && (!defaultStyle.autoStroke || useDefaultFill) ? (defaultLineWidth = DEFAULT_STROKE_LINE_WIDTH, usingDefaultStroke = true, defaultStyle.stroke) : null
      );
      const hasShadow2 = style.textShadowBlur > 0;
      for (let i = 0; i < textLines.length; i++) {
        const el = this._getOrCreateChild(TSpan_default);
        const subElStyle = el.createStyle();
        el.useStyle(subElStyle);
        subElStyle.text = textLines[i];
        subElStyle.x = textX;
        subElStyle.y = textY;
        if (textAlign) {
          subElStyle.textAlign = textAlign;
        }
        subElStyle.textBaseline = "middle";
        subElStyle.opacity = style.opacity;
        subElStyle.strokeFirst = true;
        if (hasShadow2) {
          subElStyle.shadowBlur = style.textShadowBlur || 0;
          subElStyle.shadowColor = style.textShadowColor || "transparent";
          subElStyle.shadowOffsetX = style.textShadowOffsetX || 0;
          subElStyle.shadowOffsetY = style.textShadowOffsetY || 0;
        }
        subElStyle.stroke = textStroke;
        subElStyle.fill = textFill;
        if (textStroke) {
          subElStyle.lineWidth = style.lineWidth || defaultLineWidth;
          subElStyle.lineDash = style.lineDash;
          subElStyle.lineDashOffset = style.lineDashOffset || 0;
        }
        subElStyle.font = textFont;
        setSeparateFont(subElStyle, style);
        textY += lineHeight;
        el.setBoundingRect(tSpanCreateBoundingRect2(
          subElStyle,
          contentBlock.contentWidth,
          contentBlock.calculatedLineHeight,
          // Should text bounding rect includes text stroke width?
          // Pros:
          //   - Intuitively, and by convention, bounding rect of `Path` always includes stroke width.
          // Cons:
          //   - It's unpredictable for users whether "auto stroke" is applied. If stroke width is included
          //     and multiple texts are laid out based on its bounding rect, the position of texts may vary
          //     and is unpredictable - especially in limited space (e.g., see echarts pie label cases).
          //   - "auto stroke" attempts to use the same color as the background to make the border to be
          //     invisible in most cases, thus it might be more reasonable to be excluded from bounding rect.
          // Conclusion:
          //   - If users specifies style.stroke, it will be included into the bounding rect as normal.
          //     Otherwise, keep the stroke width as `0` in this case to guarantee consistency of bounding
          //     rect based layout, regardless of whether "auto stroke" is applied.
          usingDefaultStroke ? 0 : null
        ));
      }
    }
    _updateRichTexts() {
      const style = this.style;
      const defaultStyle = this._defaultStyle;
      const textAlign = style.align || defaultStyle.align;
      const verticalAlign = style.verticalAlign || defaultStyle.verticalAlign;
      let baseX = style.x || 0;
      let baseY = style.y || 0;
      calcInnerTextOverflowArea(
        tmpCITOverflowAreaOut,
        defaultStyle.overflowRect,
        baseX,
        baseY,
        textAlign,
        verticalAlign
      );
      baseX = tmpCITOverflowAreaOut.baseX;
      baseY = tmpCITOverflowAreaOut.baseY;
      const text = getStyleText(style);
      const contentBlock = parseRichText(
        text,
        style,
        tmpCITOverflowAreaOut.outerWidth,
        tmpCITOverflowAreaOut.outerHeight,
        textAlign
      );
      const contentWidth = contentBlock.width;
      const outerWidth = contentBlock.outerWidth;
      const outerHeight = contentBlock.outerHeight;
      const textPadding = style.padding;
      this.isTruncated = !!contentBlock.isTruncated;
      const boxX = adjustTextX(baseX, outerWidth, textAlign);
      const boxY = adjustTextY2(baseY, outerHeight, verticalAlign);
      let xLeft = boxX;
      let lineTop = boxY;
      if (textPadding) {
        xLeft += textPadding[3];
        lineTop += textPadding[0];
      }
      let xRight = xLeft + contentWidth;
      if (needDrawBackground(style)) {
        this._renderBackground(style, style, boxX, boxY, outerWidth, outerHeight);
      }
      const bgColorDrawn = !!style.backgroundColor;
      for (let i = 0; i < contentBlock.lines.length; i++) {
        const line = contentBlock.lines[i];
        const tokens = line.tokens;
        const tokenCount = tokens.length;
        const lineHeight = line.lineHeight;
        let remainedWidth = line.width;
        let leftIndex = 0;
        let lineXLeft = xLeft;
        let lineXRight = xRight;
        let rightIndex = tokenCount - 1;
        let token;
        while (leftIndex < tokenCount && (token = tokens[leftIndex], !token.align || token.align === "left")) {
          this._placeToken(token, style, lineHeight, lineTop, lineXLeft, "left", bgColorDrawn);
          remainedWidth -= token.width;
          lineXLeft += token.width;
          leftIndex++;
        }
        while (rightIndex >= 0 && (token = tokens[rightIndex], token.align === "right")) {
          this._placeToken(token, style, lineHeight, lineTop, lineXRight, "right", bgColorDrawn);
          remainedWidth -= token.width;
          lineXRight -= token.width;
          rightIndex--;
        }
        lineXLeft += (contentWidth - (lineXLeft - xLeft) - (xRight - lineXRight) - remainedWidth) / 2;
        while (leftIndex <= rightIndex) {
          token = tokens[leftIndex];
          this._placeToken(
            token,
            style,
            lineHeight,
            lineTop,
            lineXLeft + token.width / 2,
            "center",
            bgColorDrawn
          );
          lineXLeft += token.width;
          leftIndex++;
        }
        lineTop += lineHeight;
      }
    }
    _placeToken(token, style, lineHeight, lineTop, x, textAlign, parentBgColorDrawn) {
      const tokenStyle = retrieveRichStyleOption(style.rich, token.styleName);
      tokenStyle.text = token.text;
      const verticalAlign = token.verticalAlign;
      let y = lineTop + lineHeight / 2;
      if (verticalAlign === "top") {
        y = lineTop + token.height / 2;
      } else if (verticalAlign === "bottom") {
        y = lineTop + lineHeight - token.height / 2;
      }
      const needDrawBg = !token.isLineHolder && needDrawBackground(tokenStyle);
      needDrawBg && this._renderBackground(
        tokenStyle,
        style,
        textAlign === "right" ? x - token.width : textAlign === "center" ? x - token.width / 2 : x,
        y - token.height / 2,
        token.width,
        token.height
      );
      const bgColorDrawn = !!tokenStyle.backgroundColor;
      const textPadding = token.textPadding;
      if (textPadding) {
        x = getTextXForPadding(x, textAlign, textPadding);
        y -= token.height / 2 - textPadding[0] - token.innerHeight / 2;
      }
      const el = this._getOrCreateChild(TSpan_default);
      const subElStyle = el.createStyle();
      el.useStyle(subElStyle);
      const defaultStyle = this._defaultStyle;
      let useDefaultFill = false;
      let defaultLineWidth = 0;
      let usingDefaultStroke = false;
      const textFill = getFill(
        zrStyleHasUnsafe(tokenStyle, FILL) ? tokenStyle.fill : zrStyleHasUnsafe(style, FILL) ? style.fill : (useDefaultFill = true, defaultStyle.fill)
      );
      const textStroke = getStroke(
        zrStyleHasUnsafe(tokenStyle, STROKE) ? tokenStyle.stroke : zrStyleHasUnsafe(style, STROKE) ? style.stroke : !bgColorDrawn && !parentBgColorDrawn && (!defaultStyle.autoStroke || useDefaultFill) ? (defaultLineWidth = DEFAULT_STROKE_LINE_WIDTH, usingDefaultStroke = true, defaultStyle.stroke) : null
      );
      const hasShadow2 = tokenStyle.textShadowBlur > 0 || style.textShadowBlur > 0;
      subElStyle.text = token.text;
      subElStyle.x = x;
      subElStyle.y = y;
      if (hasShadow2) {
        subElStyle.shadowBlur = tokenStyle.textShadowBlur || style.textShadowBlur || 0;
        subElStyle.shadowColor = tokenStyle.textShadowColor || style.textShadowColor || "transparent";
        subElStyle.shadowOffsetX = tokenStyle.textShadowOffsetX || style.textShadowOffsetX || 0;
        subElStyle.shadowOffsetY = tokenStyle.textShadowOffsetY || style.textShadowOffsetY || 0;
      }
      subElStyle.textAlign = textAlign;
      subElStyle.textBaseline = "middle";
      subElStyle.font = token.font || DEFAULT_FONT;
      subElStyle.opacity = retrieve3(tokenStyle.opacity, style.opacity, 1);
      setSeparateFont(subElStyle, tokenStyle);
      if (textStroke) {
        subElStyle.lineWidth = retrieve3(tokenStyle.lineWidth, style.lineWidth, defaultLineWidth);
        subElStyle.lineDash = retrieve2(tokenStyle.lineDash, style.lineDash);
        subElStyle.lineDashOffset = style.lineDashOffset || 0;
        subElStyle.stroke = textStroke;
      }
      if (textFill) {
        subElStyle.fill = textFill;
      }
      el.setBoundingRect(tSpanCreateBoundingRect2(
        subElStyle,
        token.contentWidth,
        token.contentHeight,
        // See the strategy explained `_updatePlainTexts`.
        usingDefaultStroke ? 0 : null
      ));
    }
    _renderBackground(style, topStyle, x, y, width, height) {
      const textBackgroundColor = style.backgroundColor;
      const textBorderWidth = style.borderWidth;
      const textBorderColor = style.borderColor;
      const isImageBg = textBackgroundColor && textBackgroundColor.image;
      const isPlainOrGradientBg = textBackgroundColor && !isImageBg;
      const textBorderRadius = style.borderRadius;
      const self2 = this;
      let rectEl;
      let imgEl;
      if (isPlainOrGradientBg || style.lineHeight || textBorderWidth && textBorderColor) {
        rectEl = this._getOrCreateChild(Rect_default);
        rectEl.useStyle(rectEl.createStyle());
        rectEl.style.fill = null;
        const rectShape = rectEl.shape;
        rectShape.x = x;
        rectShape.y = y;
        rectShape.width = width;
        rectShape.height = height;
        rectShape.r = textBorderRadius;
        rectEl.dirtyShape();
      }
      if (isPlainOrGradientBg) {
        const rectStyle = rectEl.style;
        rectStyle.fill = textBackgroundColor || null;
        rectStyle.fillOpacity = retrieve2(style.fillOpacity, 1);
      } else if (isImageBg) {
        imgEl = this._getOrCreateChild(Image_default);
        imgEl.onload = function() {
          self2.dirtyStyle();
        };
        const imgStyle = imgEl.style;
        imgStyle.image = textBackgroundColor.image;
        imgStyle.x = x;
        imgStyle.y = y;
        imgStyle.width = width;
        imgStyle.height = height;
      }
      if (textBorderWidth && textBorderColor) {
        const rectStyle = rectEl.style;
        rectStyle.lineWidth = textBorderWidth;
        rectStyle.stroke = textBorderColor;
        rectStyle.strokeOpacity = retrieve2(style.strokeOpacity, 1);
        rectStyle.lineDash = style.borderDash;
        rectStyle.lineDashOffset = style.borderDashOffset || 0;
        rectEl.strokeContainThreshold = 0;
        if (rectEl.hasFill() && rectEl.hasStroke()) {
          rectStyle.strokeFirst = true;
          rectStyle.lineWidth *= 2;
        }
      }
      const commonStyle = (rectEl || imgEl).style;
      commonStyle.shadowBlur = style.shadowBlur || 0;
      commonStyle.shadowColor = style.shadowColor || "transparent";
      commonStyle.shadowOffsetX = style.shadowOffsetX || 0;
      commonStyle.shadowOffsetY = style.shadowOffsetY || 0;
      commonStyle.opacity = retrieve3(style.opacity, topStyle.opacity, 1);
    }
    static makeFont(style) {
      let font = "";
      if (hasSeparateFont(style)) {
        font = [
          style.fontStyle,
          style.fontWeight,
          parseFontSize(style.fontSize),
          // If font properties are defined, `fontFamily` should not be ignored.
          style.fontFamily || "sans-serif"
        ].join(" ");
      }
      return font && trim(font) || style.textFont || style.font;
    }
  };
  var VALID_TEXT_ALIGN = { left: true, right: 1, center: 1 };
  var VALID_TEXT_VERTICAL_ALIGN = { top: 1, bottom: 1, middle: 1 };
  var FONT_PARTS = ["fontStyle", "fontWeight", "fontSize", "fontFamily"];
  function parseFontSize(fontSize) {
    if (typeof fontSize === "string" && (fontSize.indexOf("px") !== -1 || fontSize.indexOf("rem") !== -1 || fontSize.indexOf("em") !== -1)) {
      return fontSize;
    } else if (!isNaN(+fontSize)) {
      return fontSize + "px";
    } else {
      return DEFAULT_FONT_SIZE + "px";
    }
  }
  function setSeparateFont(targetStyle, sourceStyle) {
    for (let i = 0; i < FONT_PARTS.length; i++) {
      const fontProp = FONT_PARTS[i];
      const val = sourceStyle[fontProp];
      if (val != null) {
        targetStyle[fontProp] = val;
      }
    }
  }
  function hasSeparateFont(style) {
    return style.fontSize != null || style.fontFamily || style.fontWeight;
  }
  function normalizeTextStyle(style) {
    normalizeStyle(style);
    each(style.rich, normalizeStyle);
    return style;
  }
  function normalizeStyle(style) {
    if (style) {
      style.font = ZRText.makeFont(style);
      let textAlign = style.align;
      textAlign === "middle" && (textAlign = "center");
      style.align = textAlign == null || VALID_TEXT_ALIGN[textAlign] ? textAlign : "left";
      let verticalAlign = style.verticalAlign;
      verticalAlign === "center" && (verticalAlign = "middle");
      style.verticalAlign = verticalAlign == null || VALID_TEXT_VERTICAL_ALIGN[verticalAlign] ? verticalAlign : "top";
      const textPadding = style.padding;
      if (textPadding) {
        style.padding = normalizeCssArray(style.padding);
      }
    }
  }
  function getStroke(stroke, lineWidth) {
    return stroke == null || lineWidth <= 0 || stroke === "transparent" || stroke === "none" ? null : stroke.image || stroke.colorStops ? "#000" : stroke;
  }
  function getFill(fill) {
    return fill == null || fill === "none" ? null : fill.image || fill.colorStops ? "#000" : fill;
  }
  function getTextXForPadding(x, textAlign, textPadding) {
    return textAlign === "right" ? x - textPadding[1] : textAlign === "center" ? x + textPadding[3] / 2 - textPadding[1] / 2 : x + textPadding[3];
  }
  function getStyleText(style) {
    let text = style.text;
    text != null && (text += "");
    return text;
  }
  function needDrawBackground(style) {
    return !!(style.backgroundColor || style.lineHeight || style.borderWidth && style.borderColor);
  }
  var Text_default = ZRText;

  // ../../../zrender/src/graphic/shape/Arc.ts
  var ArcShape = class {
    constructor() {
      this.cx = 0;
      this.cy = 0;
      this.r = 0;
      this.startAngle = 0;
      this.endAngle = Math.PI * 2;
      this.clockwise = true;
    }
  };
  var Arc = class extends Path_default {
    constructor(opts) {
      super(opts);
    }
    getDefaultStyle() {
      return {
        stroke: "#000",
        fill: null
      };
    }
    getDefaultShape() {
      return new ArcShape();
    }
    buildPath(ctx, shape) {
      const x = shape.cx;
      const y = shape.cy;
      const r = Math.max(shape.r, 0);
      const startAngle = shape.startAngle;
      const endAngle = shape.endAngle;
      const clockwise = shape.clockwise;
      const unitX = Math.cos(startAngle);
      const unitY = Math.sin(startAngle);
      ctx.moveTo(unitX * r + x, unitY * r + y);
      ctx.arc(x, y, r, startAngle, endAngle, !clockwise);
    }
  };
  Arc.prototype.type = "arc";
  var Arc_default = Arc;

  // ../../../zrender/src/graphic/shape/BezierCurve.ts
  var out = [];
  var BezierCurveShape = class {
    constructor() {
      this.x1 = 0;
      this.y1 = 0;
      this.x2 = 0;
      this.y2 = 0;
      this.cpx1 = 0;
      this.cpy1 = 0;
      // Curve show percent, for animating
      this.percent = 1;
    }
  };
  function someVectorAt(shape, t, isTangent) {
    const cpx2 = shape.cpx2;
    const cpy2 = shape.cpy2;
    if (cpx2 != null || cpy2 != null) {
      return [
        (isTangent ? cubicDerivativeAt : cubicAt)(shape.x1, shape.cpx1, shape.cpx2, shape.x2, t),
        (isTangent ? cubicDerivativeAt : cubicAt)(shape.y1, shape.cpy1, shape.cpy2, shape.y2, t)
      ];
    } else {
      return [
        (isTangent ? quadraticDerivativeAt : quadraticAt)(shape.x1, shape.cpx1, shape.x2, t),
        (isTangent ? quadraticDerivativeAt : quadraticAt)(shape.y1, shape.cpy1, shape.y2, t)
      ];
    }
  }
  var BezierCurve = class extends Path_default {
    constructor(opts) {
      super(opts);
    }
    getDefaultStyle() {
      return {
        stroke: "#000",
        fill: null
      };
    }
    getDefaultShape() {
      return new BezierCurveShape();
    }
    buildPath(ctx, shape) {
      let x1 = shape.x1;
      let y1 = shape.y1;
      let x2 = shape.x2;
      let y2 = shape.y2;
      let cpx1 = shape.cpx1;
      let cpy1 = shape.cpy1;
      let cpx2 = shape.cpx2;
      let cpy2 = shape.cpy2;
      let percent = shape.percent;
      if (percent === 0) {
        return;
      }
      ctx.moveTo(x1, y1);
      if (cpx2 == null || cpy2 == null) {
        if (percent < 1) {
          quadraticSubdivide(x1, cpx1, x2, percent, out);
          cpx1 = out[1];
          x2 = out[2];
          quadraticSubdivide(y1, cpy1, y2, percent, out);
          cpy1 = out[1];
          y2 = out[2];
        }
        ctx.quadraticCurveTo(
          cpx1,
          cpy1,
          x2,
          y2
        );
      } else {
        if (percent < 1) {
          cubicSubdivide(x1, cpx1, cpx2, x2, percent, out);
          cpx1 = out[1];
          cpx2 = out[2];
          x2 = out[3];
          cubicSubdivide(y1, cpy1, cpy2, y2, percent, out);
          cpy1 = out[1];
          cpy2 = out[2];
          y2 = out[3];
        }
        ctx.bezierCurveTo(
          cpx1,
          cpy1,
          cpx2,
          cpy2,
          x2,
          y2
        );
      }
    }
    /**
     * Get point at percent
     */
    pointAt(t) {
      return someVectorAt(this.shape, t, false);
    }
    /**
     * Get tangent at percent
     */
    tangentAt(t) {
      const p = someVectorAt(this.shape, t, true);
      return normalize(p, p);
    }
  };
  BezierCurve.prototype.type = "bezier-curve";
  var BezierCurve_default = BezierCurve;

  // ../../../zrender/src/graphic/shape/Droplet.ts
  var DropletShape = class {
    constructor() {
      this.cx = 0;
      this.cy = 0;
      this.width = 0;
      this.height = 0;
    }
  };
  var Droplet = class extends Path_default {
    constructor(opts) {
      super(opts);
    }
    getDefaultShape() {
      return new DropletShape();
    }
    buildPath(ctx, shape) {
      const x = shape.cx;
      const y = shape.cy;
      const a = shape.width;
      const b = shape.height;
      ctx.moveTo(x, y + a);
      ctx.bezierCurveTo(
        x + a,
        y + a,
        x + a * 3 / 2,
        y - a / 3,
        x,
        y - b
      );
      ctx.bezierCurveTo(
        x - a * 3 / 2,
        y - a / 3,
        x - a,
        y + a,
        x,
        y + a
      );
      ctx.closePath();
    }
  };
  Droplet.prototype.type = "droplet";
  var Droplet_default = Droplet;

  // ../../../zrender/src/graphic/shape/Heart.ts
  var HeartShape = class {
    constructor() {
      this.cx = 0;
      this.cy = 0;
      this.width = 0;
      this.height = 0;
    }
  };
  var Heart = class extends Path_default {
    constructor(opts) {
      super(opts);
    }
    getDefaultShape() {
      return new HeartShape();
    }
    buildPath(ctx, shape) {
      const x = shape.cx;
      const y = shape.cy;
      const a = shape.width;
      const b = shape.height;
      ctx.moveTo(x, y);
      ctx.bezierCurveTo(
        x + a / 2,
        y - b * 2 / 3,
        x + a * 2,
        y + b / 3,
        x,
        y + b
      );
      ctx.bezierCurveTo(
        x - a * 2,
        y + b / 3,
        x - a / 2,
        y - b * 2 / 3,
        x,
        y
      );
    }
  };
  Heart.prototype.type = "heart";
  var Heart_default = Heart;

  // ../../../zrender/src/graphic/shape/Isogon.ts
  var PI5 = Math.PI;
  var sin = Math.sin;
  var cos = Math.cos;
  var IsogonShape = class {
    constructor() {
      this.x = 0;
      this.y = 0;
      this.r = 0;
      this.n = 0;
    }
  };
  var Isogon = class extends Path_default {
    constructor(opts) {
      super(opts);
    }
    getDefaultShape() {
      return new IsogonShape();
    }
    buildPath(ctx, shape) {
      const n = shape.n;
      if (!n || n < 2) {
        return;
      }
      const x = shape.x;
      const y = shape.y;
      const r = shape.r;
      const dStep = 2 * PI5 / n;
      let deg = -PI5 / 2;
      ctx.moveTo(x + r * cos(deg), y + r * sin(deg));
      for (let i = 0, end2 = n - 1; i < end2; i++) {
        deg += dStep;
        ctx.lineTo(x + r * cos(deg), y + r * sin(deg));
      }
      ctx.closePath();
      return;
    }
  };
  Isogon.prototype.type = "isogon";
  var Isogon_default = Isogon;

  // ../../../zrender/src/graphic/shape/Ring.ts
  var RingShape = class {
    constructor() {
      this.cx = 0;
      this.cy = 0;
      this.r = 0;
      this.r0 = 0;
    }
  };
  var Ring = class extends Path_default {
    constructor(opts) {
      super(opts);
    }
    getDefaultShape() {
      return new RingShape();
    }
    buildPath(ctx, shape) {
      const x = shape.cx;
      const y = shape.cy;
      const PI28 = Math.PI * 2;
      ctx.moveTo(x + shape.r, y);
      ctx.arc(x, y, shape.r, 0, PI28, false);
      ctx.moveTo(x + shape.r0, y);
      ctx.arc(x, y, shape.r0, 0, PI28, true);
    }
  };
  Ring.prototype.type = "ring";
  var Ring_default = Ring;

  // ../../../zrender/src/graphic/shape/Rose.ts
  var sin2 = Math.sin;
  var cos2 = Math.cos;
  var radian = Math.PI / 180;
  var RoseShape = class {
    constructor() {
      this.cx = 0;
      this.cy = 0;
      this.r = [];
      this.k = 0;
      this.n = 1;
    }
  };
  var Rose = class extends Path_default {
    constructor(opts) {
      super(opts);
    }
    getDefaultStyle() {
      return {
        stroke: "#000",
        fill: null
      };
    }
    getDefaultShape() {
      return new RoseShape();
    }
    buildPath(ctx, shape) {
      const R = shape.r;
      const k = shape.k;
      const n = shape.n;
      const x0 = shape.cx;
      const y0 = shape.cy;
      let x;
      let y;
      let r;
      ctx.moveTo(x0, y0);
      for (let i = 0, len2 = R.length; i < len2; i++) {
        r = R[i];
        for (let j = 0; j <= 360 * n; j++) {
          x = r * sin2(k / n * j % 360 * radian) * cos2(j * radian) + x0;
          y = r * sin2(k / n * j % 360 * radian) * sin2(j * radian) + y0;
          ctx.lineTo(x, y);
        }
      }
    }
  };
  Rose.prototype.type = "rose";
  var Rose_default = Rose;

  // ../../../zrender/src/graphic/shape/Star.ts
  var PI6 = Math.PI;
  var cos3 = Math.cos;
  var sin3 = Math.sin;
  var StarShape = class {
    constructor() {
      this.cx = 0;
      this.cy = 0;
      this.n = 3;
      this.r = 0;
    }
  };
  var Star = class extends Path_default {
    constructor(opts) {
      super(opts);
    }
    getDefaultShape() {
      return new StarShape();
    }
    buildPath(ctx, shape) {
      const n = shape.n;
      if (!n || n < 2) {
        return;
      }
      const x = shape.cx;
      const y = shape.cy;
      const r = shape.r;
      let r0 = shape.r0;
      if (r0 == null) {
        r0 = n > 4 ? r * cos3(2 * PI6 / n) / cos3(PI6 / n) : r / 3;
      }
      const dStep = PI6 / n;
      let deg = -PI6 / 2;
      const xStart = x + r * cos3(deg);
      const yStart = y + r * sin3(deg);
      deg += dStep;
      ctx.moveTo(xStart, yStart);
      for (let i = 0, end2 = n * 2 - 1, ri; i < end2; i++) {
        ri = i % 2 === 0 ? r0 : r;
        ctx.lineTo(x + ri * cos3(deg), y + ri * sin3(deg));
        deg += dStep;
      }
      ctx.closePath();
    }
  };
  Star.prototype.type = "star";
  var Star_default = Star;

  // ../../../zrender/src/graphic/shape/Trochoid.ts
  var cos4 = Math.cos;
  var sin4 = Math.sin;
  var TrochoidShape = class {
    constructor() {
      this.cx = 0;
      this.cy = 0;
      this.r = 0;
      this.r0 = 0;
      this.d = 0;
      this.location = "out";
    }
  };
  var Trochoid = class extends Path_default {
    constructor(opts) {
      super(opts);
    }
    getDefaultStyle() {
      return {
        stroke: "#000",
        fill: null
      };
    }
    getDefaultShape() {
      return new TrochoidShape();
    }
    buildPath(ctx, shape) {
      const R = shape.r;
      const r = shape.r0;
      const d = shape.d;
      const offsetX = shape.cx;
      const offsetY = shape.cy;
      const delta = shape.location === "out" ? 1 : -1;
      let x1;
      let y1;
      let x2;
      let y2;
      if (shape.location && R <= r) {
        return;
      }
      let num = 0;
      let i = 1;
      let theta;
      x1 = (R + delta * r) * cos4(0) - delta * d * cos4(0) + offsetX;
      y1 = (R + delta * r) * sin4(0) - d * sin4(0) + offsetY;
      ctx.moveTo(x1, y1);
      do {
        num++;
      } while (r * num % (R + delta * r) !== 0);
      do {
        theta = Math.PI / 180 * i;
        x2 = (R + delta * r) * cos4(theta) - delta * d * cos4((R / r + delta) * theta) + offsetX;
        y2 = (R + delta * r) * sin4(theta) - d * sin4((R / r + delta) * theta) + offsetY;
        ctx.lineTo(x2, y2);
        i++;
      } while (i <= r * num / (R + delta * r) * 360);
    }
  };
  Trochoid.prototype.type = "trochoid";
  var Trochoid_default = Trochoid;

  // ../../../zrender/src/graphic/Pattern.ts
  var Pattern = class {
    constructor(image, repeat) {
      this.image = image;
      this.repeat = repeat;
      this.x = 0;
      this.y = 0;
      this.rotation = 0;
      this.scaleX = 1;
      this.scaleY = 1;
    }
  };
  var Pattern_default = Pattern;

  // ../../../zrender/src/core/OrientedBoundingRect.ts
  var mathMin5 = Math.min;
  var mathMax5 = Math.max;
  var mathAbs4 = Math.abs;
  var _extent = [0, 0];
  var _extent2 = [0, 0];
  var _intersectCtx2 = createIntersectContext();
  var _minTv2 = _intersectCtx2.minTv;
  var _maxTv2 = _intersectCtx2.maxTv;
  var OrientedBoundingRect = class {
    constructor(rect, transform) {
      // lt, rt, rb, lb
      this._corners = [];
      this._axes = [];
      this._origin = [0, 0];
      for (let i = 0; i < 4; i++) {
        this._corners[i] = new Point();
      }
      for (let i = 0; i < 2; i++) {
        this._axes[i] = new Point();
      }
      if (rect) {
        this.fromBoundingRect(rect, transform);
      }
    }
    fromBoundingRect(rect, transform) {
      const corners = this._corners;
      const axes = this._axes;
      const x = rect.x;
      const y = rect.y;
      const x2 = x + rect.width;
      const y2 = y + rect.height;
      corners[0].set(x, y);
      corners[1].set(x2, y);
      corners[2].set(x2, y2);
      corners[3].set(x, y2);
      if (transform) {
        for (let i = 0; i < 4; i++) {
          corners[i].transform(transform);
        }
      }
      Point.sub(axes[0], corners[1], corners[0]);
      Point.sub(axes[1], corners[3], corners[0]);
      axes[0].normalize();
      axes[1].normalize();
      for (let i = 0; i < 2; i++) {
        this._origin[i] = axes[i].dot(corners[0]);
      }
    }
    /**
     * If intersect with another OBB.
     *
     * [NOTICE]
     *  Touching the edge is considered an intersection.
     *  zero-width/height can still cause intersection if `touchThreshold` is 0.
     *  See more in `BoundingRectIntersectOpt['touchThreshold']`
     *
     * @param other Bounding rect to be intersected with
     * @param mtv
     *  If it's not overlapped. it means needs to move `other` rect with Maximum Translation Vector to be overlapped.
     *      FIXME: Maximum Translation Vector is buggy. Fix it before using it. See case in `test/obb-collide.html`.
     *  Else it means needs to move `other` rect with Minimum Translation Vector to be not overlapped.
     */
    intersect(other, mtv, opt) {
      let overlapped = true;
      const noMtv = !mtv;
      if (mtv) {
        Point.set(mtv, 0, 0);
      }
      _intersectCtx2.reset(opt, !noMtv);
      if (!this._intersectCheckOneSide(this, other, noMtv, 1)) {
        overlapped = false;
        if (noMtv) {
          return overlapped;
        }
      }
      if (!this._intersectCheckOneSide(other, this, noMtv, -1)) {
        overlapped = false;
        if (noMtv) {
          return overlapped;
        }
      }
      if (!noMtv && !_intersectCtx2.negativeSize) {
        Point.copy(
          mtv,
          overlapped ? _intersectCtx2.useDir ? _intersectCtx2.dirMinTv : _minTv2 : _maxTv2
        );
      }
      return overlapped;
    }
    _intersectCheckOneSide(self2, other, noMtv, inverse) {
      let overlapped = true;
      for (let i = 0; i < 2; i++) {
        const axis = self2._axes[i];
        self2._getProjMinMaxOnAxis(i, self2._corners, _extent);
        self2._getProjMinMaxOnAxis(i, other._corners, _extent2);
        if (_intersectCtx2.negativeSize || _extent[1] < _extent2[0] || _extent[0] > _extent2[1]) {
          overlapped = false;
          if (_intersectCtx2.negativeSize || noMtv) {
            return overlapped;
          }
          const dist0 = mathAbs4(_extent2[0] - _extent[1]);
          const dist1 = mathAbs4(_extent[0] - _extent2[1]);
          if (mathMin5(dist0, dist1) > _maxTv2.len()) {
            if (dist0 < dist1) {
              Point.scale(_maxTv2, axis, -dist0 * inverse);
            } else {
              Point.scale(_maxTv2, axis, dist1 * inverse);
            }
          }
        } else if (!noMtv) {
          const dist0 = mathAbs4(_extent2[0] - _extent[1]);
          const dist1 = mathAbs4(_extent[0] - _extent2[1]);
          if (_intersectCtx2.useDir || mathMin5(dist0, dist1) < _minTv2.len()) {
            if (dist0 < dist1 || !_intersectCtx2.bidirectional) {
              Point.scale(_minTv2, axis, dist0 * inverse);
              if (_intersectCtx2.useDir) {
                _intersectCtx2.calcDirMTV();
              }
            }
            if (dist0 >= dist1 || !_intersectCtx2.bidirectional) {
              Point.scale(_minTv2, axis, -dist1 * inverse);
              if (_intersectCtx2.useDir) {
                _intersectCtx2.calcDirMTV();
              }
            }
          }
        }
      }
      return overlapped;
    }
    _getProjMinMaxOnAxis(dim, corners, out2) {
      const axis = this._axes[dim];
      const origin = this._origin;
      const proj = corners[0].dot(axis) + origin[dim];
      let min3 = proj;
      let max3 = proj;
      for (let i = 1; i < corners.length; i++) {
        const proj2 = corners[i].dot(axis) + origin[dim];
        min3 = mathMin5(proj2, min3);
        max3 = mathMax5(proj2, max3);
      }
      out2[0] = min3 + _intersectCtx2.touchThreshold;
      out2[1] = max3 - _intersectCtx2.touchThreshold;
      _intersectCtx2.negativeSize = out2[1] < out2[0];
    }
  };
  var OrientedBoundingRect_default = OrientedBoundingRect;

  // ../../../zrender/src/debug/showDebugDirtyRect.ts
  var DebugRect = class {
    constructor(style) {
      const dom = this.dom = document.createElement("div");
      dom.className = "ec-debug-dirty-rect";
      style = extend({}, style);
      extend(style, {
        backgroundColor: "rgba(0, 0, 255, 0.2)",
        border: "1px solid #00f"
      });
      dom.style.cssText = `
position: absolute;
opacity: 0;
transition: opacity 0.5s linear;
pointer-events: none;
`;
      for (let key in style) {
        if (hasOwn(style, key)) {
          dom.style[key] = style[key];
        }
      }
    }
    update(rect) {
      const domStyle = this.dom.style;
      domStyle.width = rect.width + "px";
      domStyle.height = rect.height + "px";
      domStyle.left = rect.x + "px";
      domStyle.top = rect.y + "px";
    }
    hide() {
      this.dom.style.opacity = "0";
    }
    show(autoHideDelay) {
      clearTimeout(this._hideTimeout);
      this.dom.style.opacity = "1";
      this._hideTimeout = setTimeout(() => {
        this.hide();
      }, autoHideDelay || 1e3);
    }
  };
  function showDebugDirtyRect(zr, opts) {
    opts = opts || {};
    const painter = zr.painter;
    if (!painter.getLayers) {
      throw new Error("Debug dirty rect can only been used on canvas renderer.");
    }
    if (painter.isSingleCanvas()) {
      throw new Error("Debug dirty rect can only been used on zrender inited with container.");
    }
    const debugViewRoot = document.createElement("div");
    debugViewRoot.style.cssText = `
position:absolute;
left:0;
top:0;
right:0;
bottom:0;
pointer-events:none;
`;
    debugViewRoot.className = "ec-debug-dirty-rect-container";
    const debugRects = [];
    const dom = zr.dom;
    dom.appendChild(debugViewRoot);
    const computedStyle = getComputedStyle(dom);
    if (computedStyle.position === "static") {
      dom.style.position = "relative";
    }
    zr.on("rendered", function() {
      if (painter.getLayers) {
        let idx = 0;
        painter.eachBuiltinLayer((layer) => {
          if (!layer.debugGetPaintRects) {
            return;
          }
          const paintRects = layer.debugGetPaintRects();
          for (let i = 0; i < paintRects.length; i++) {
            if (!paintRects[i].width || !paintRects[i].height) {
              continue;
            }
            if (!debugRects[idx]) {
              debugRects[idx] = new DebugRect(opts.style);
              debugViewRoot.appendChild(debugRects[idx].dom);
            }
            debugRects[idx].show(opts.autoHideDelay);
            debugRects[idx].update(paintRects[i]);
            idx++;
          }
        });
        for (let i = idx; i < debugRects.length; i++) {
          debugRects[i].hide();
        }
      }
    });
  }

  // ../../../zrender/src/canvas/helper.ts
  function isSafeNum(num) {
    return isFinite(num);
  }
  function createLinearGradient(ctx, obj, rect) {
    let x = obj.x == null ? 0 : obj.x;
    let x2 = obj.x2 == null ? 1 : obj.x2;
    let y = obj.y == null ? 0 : obj.y;
    let y2 = obj.y2 == null ? 0 : obj.y2;
    if (!obj.global) {
      x = x * rect.width + rect.x;
      x2 = x2 * rect.width + rect.x;
      y = y * rect.height + rect.y;
      y2 = y2 * rect.height + rect.y;
    }
    x = isSafeNum(x) ? x : 0;
    x2 = isSafeNum(x2) ? x2 : 1;
    y = isSafeNum(y) ? y : 0;
    y2 = isSafeNum(y2) ? y2 : 0;
    const canvasGradient = ctx.createLinearGradient(x, y, x2, y2);
    return canvasGradient;
  }
  function createRadialGradient(ctx, obj, rect) {
    const width = rect.width;
    const height = rect.height;
    const min3 = Math.min(width, height);
    let x = obj.x == null ? 0.5 : obj.x;
    let y = obj.y == null ? 0.5 : obj.y;
    let r = obj.r == null ? 0.5 : obj.r;
    if (!obj.global) {
      x = x * width + rect.x;
      y = y * height + rect.y;
      r = r * min3;
    }
    x = isSafeNum(x) ? x : 0.5;
    y = isSafeNum(y) ? y : 0.5;
    r = r >= 0 && isSafeNum(r) ? r : 0.5;
    const canvasGradient = ctx.createRadialGradient(x, y, 0, x, y, r);
    return canvasGradient;
  }
  function getCanvasGradient(ctx, obj, rect) {
    const canvasGradient = obj.type === "radial" ? createRadialGradient(ctx, obj, rect) : createLinearGradient(ctx, obj, rect);
    const colorStops = obj.colorStops;
    for (let i = 0; i < colorStops.length; i++) {
      canvasGradient.addColorStop(
        colorStops[i].offset,
        colorStops[i].color
      );
    }
    return canvasGradient;
  }
  function isClipPathChanged(clipPaths, prevClipPaths) {
    if (clipPaths === prevClipPaths || !clipPaths && !prevClipPaths) {
      return false;
    }
    if (!clipPaths || !prevClipPaths || clipPaths.length !== prevClipPaths.length) {
      return true;
    }
    for (let i = 0; i < clipPaths.length; i++) {
      if (clipPaths[i] !== prevClipPaths[i]) {
        return true;
      }
    }
    return false;
  }
  function parseInt10(val) {
    return parseInt(val, 10);
  }
  function getSize(root, whIdx, opts) {
    const wh = WH[whIdx];
    const cwh = ["clientWidth", "clientHeight"][whIdx];
    const plt = ["paddingLeft", "paddingTop"][whIdx];
    const prb = ["paddingRight", "paddingBottom"][whIdx];
    if (isGetSizeWHNumeric(opts, whIdx)) {
      return parseFloat(opts[wh]);
    }
    const stl = document.defaultView.getComputedStyle(root);
    return (root[cwh] || parseInt10(stl[wh]) || parseInt10(root.style[wh])) - (parseInt10(stl[plt]) || 0) - (parseInt10(stl[prb]) || 0) || 0;
  }
  function getSizeForSingleCanvas(root, whIdx, opts) {
    if (isGetSizeWHNumeric(opts, whIdx)) {
      return parseFloat(opts[WH[whIdx]]);
    }
    if (root) {
      return root[WH[whIdx]];
    }
  }
  function isGetSizeWHNumeric(opts, whIdx) {
    return opts[WH[whIdx]] != null && opts[WH[whIdx]] !== "auto";
  }

  // ../../../zrender/src/canvas/dashStyle.ts
  function normalizeLineDash(lineType, lineWidth) {
    if (!lineType || lineType === "solid" || !(lineWidth > 0)) {
      return null;
    }
    return lineType === "dashed" ? [4 * lineWidth, 2 * lineWidth] : lineType === "dotted" ? [lineWidth] : isNumber(lineType) ? [lineType] : isArray(lineType) ? lineType : null;
  }
  function getLineDash(el) {
    const style = el.style;
    let lineDash = style.lineDash && style.lineWidth > 0 && normalizeLineDash(style.lineDash, style.lineWidth);
    let lineDashOffset = style.lineDashOffset;
    if (lineDash) {
      const lineScale = style.strokeNoScale && el.getLineScale ? el.getLineScale() : 1;
      if (lineScale && lineScale !== 1) {
        lineDash = map(lineDash, function(rawVal) {
          return rawVal / lineScale;
        });
        lineDashOffset /= lineScale;
      }
    }
    return [lineDash, lineDashOffset];
  }

  // ../../../zrender/src/canvas/graphic.ts
  var pathProxyForDraw = new PathProxy(true);
  function styleHasStroke(style) {
    const stroke = style.stroke;
    return !(stroke == null || stroke === "none" || !(style.lineWidth > 0));
  }
  function isValidStrokeFillStyle(strokeOrFill) {
    return typeof strokeOrFill === "string" && strokeOrFill !== "none";
  }
  function styleHasFill(style) {
    const fill = style.fill;
    return fill != null && fill !== "none";
  }
  function doFillPath(ctx, style) {
    if (style.fillOpacity != null && style.fillOpacity !== 1) {
      const originalGlobalAlpha = ctx.globalAlpha;
      ctx.globalAlpha = style.fillOpacity * style.opacity;
      ctx.fill();
      ctx.globalAlpha = originalGlobalAlpha;
    } else {
      ctx.fill();
    }
  }
  function doStrokePath(ctx, style) {
    if (style.strokeOpacity != null && style.strokeOpacity !== 1) {
      const originalGlobalAlpha = ctx.globalAlpha;
      ctx.globalAlpha = style.strokeOpacity * style.opacity;
      ctx.stroke();
      ctx.globalAlpha = originalGlobalAlpha;
    } else {
      ctx.stroke();
    }
  }
  function createCanvasPattern(ctx, pattern, el) {
    const image = createOrUpdateImage(pattern.image, pattern.__image, el);
    if (isImageReady(image)) {
      const canvasPattern = ctx.createPattern(image, pattern.repeat || "repeat");
      if (typeof DOMMatrix === "function" && canvasPattern && canvasPattern.setTransform) {
        const matrix = new DOMMatrix();
        matrix.translateSelf(pattern.x || 0, pattern.y || 0);
        matrix.rotateSelf(0, 0, (pattern.rotation || 0) * RADIAN_TO_DEGREE);
        matrix.scaleSelf(pattern.scaleX || 1, pattern.scaleY || 1);
        canvasPattern.setTransform(matrix);
      }
      return canvasPattern;
    }
  }
  function brushPath(ctx, el, style, canBatch, scope) {
    let hasStroke = styleHasStroke(style);
    let hasFill = styleHasFill(style);
    const strokePercent = style.strokePercent;
    const strokePart = strokePercent < 1;
    const firstDraw = !el.path;
    if ((!el.silent || strokePart) && firstDraw) {
      el.createPathProxy();
    }
    const path = el.path || pathProxyForDraw;
    const dirtyFlag = el.__dirty;
    if (!canBatch) {
      const fill = style.fill;
      const stroke = style.stroke;
      const hasFillGradient = hasFill && !!fill.colorStops;
      const hasStrokeGradient = hasStroke && !!stroke.colorStops;
      const hasFillPattern = hasFill && !!fill.image;
      const hasStrokePattern = hasStroke && !!stroke.image;
      let fillGradient;
      let strokeGradient;
      let fillPattern;
      let strokePattern;
      let rect;
      if (hasFillGradient || hasStrokeGradient) {
        rect = el.getBoundingRect();
      }
      if (hasFillGradient) {
        fillGradient = dirtyFlag ? getCanvasGradient(ctx, fill, rect) : el.__canvasFillGradient;
        el.__canvasFillGradient = fillGradient;
      }
      if (hasStrokeGradient) {
        strokeGradient = dirtyFlag ? getCanvasGradient(ctx, stroke, rect) : el.__canvasStrokeGradient;
        el.__canvasStrokeGradient = strokeGradient;
      }
      if (hasFillPattern) {
        fillPattern = dirtyFlag || !el.__canvasFillPattern ? createCanvasPattern(ctx, fill, el) : el.__canvasFillPattern;
        el.__canvasFillPattern = fillPattern;
      }
      if (hasStrokePattern) {
        strokePattern = dirtyFlag || !el.__canvasStrokePattern ? createCanvasPattern(ctx, stroke, el) : el.__canvasStrokePattern;
        el.__canvasStrokePattern = strokePattern;
      }
      if (hasFillGradient) {
        ctx.fillStyle = fillGradient;
      } else if (hasFillPattern) {
        if (fillPattern) {
          ctx.fillStyle = fillPattern;
        } else {
          hasFill = false;
        }
      }
      if (hasStrokeGradient) {
        ctx.strokeStyle = strokeGradient;
      } else if (hasStrokePattern) {
        if (strokePattern) {
          ctx.strokeStyle = strokePattern;
        } else {
          hasStroke = false;
        }
      }
    }
    const scale3 = el.getGlobalScale();
    path.setScale(scale3[0], scale3[1], el.segmentIgnoreThreshold, scope.dpr);
    let lineDash;
    let lineDashOffset;
    if (ctx.setLineDash && style.lineDash) {
      [lineDash, lineDashOffset] = getLineDash(el);
    }
    let needsRebuild = true;
    if (firstDraw || dirtyFlag & SHAPE_CHANGED_BIT) {
      if (strokePart) {
        path.setContext(null);
      } else {
        path.setContext(ctx);
        needsRebuild = false;
      }
      path.reset();
      el.buildPath(path, el.shape, canBatch);
      path.toStatic();
      el.pathUpdated();
    }
    if (needsRebuild) {
      path.rebuildPath(ctx, strokePart ? strokePercent : 1);
    }
    if (lineDash) {
      ctx.setLineDash(lineDash);
      ctx.lineDashOffset = lineDashOffset;
    }
    if (!canBatch) {
      if (style.strokeFirst) {
        if (hasStroke) {
          doStrokePath(ctx, style);
        }
        if (hasFill) {
          doFillPath(ctx, style);
        }
      } else {
        if (hasFill) {
          doFillPath(ctx, style);
        }
        if (hasStroke) {
          doStrokePath(ctx, style);
        }
      }
    } else {
      scope.batchFill = hasFill;
      scope.batchStroke = hasStroke;
    }
    if (lineDash) {
      ctx.setLineDash([]);
    }
  }
  function brushImage(ctx, el, style) {
    const image = el.__image = createOrUpdateImage(
      style.image,
      el.__image,
      el,
      el.onload
    );
    if (!image || !isImageReady(image)) {
      return;
    }
    const x = style.x || 0;
    const y = style.y || 0;
    let width = el.getWidth();
    let height = el.getHeight();
    const aspect = image.width / image.height;
    if (width == null && height != null) {
      width = height * aspect;
    } else if (height == null && width != null) {
      height = width / aspect;
    } else if (width == null && height == null) {
      width = image.width;
      height = image.height;
    }
    if (style.sWidth && style.sHeight) {
      const sx = style.sx || 0;
      const sy = style.sy || 0;
      ctx.drawImage(
        image,
        sx,
        sy,
        style.sWidth,
        style.sHeight,
        x,
        y,
        width,
        height
      );
    } else if (style.sx && style.sy) {
      const sx = style.sx;
      const sy = style.sy;
      const sWidth = width - sx;
      const sHeight = height - sy;
      ctx.drawImage(
        image,
        sx,
        sy,
        sWidth,
        sHeight,
        x,
        y,
        width,
        height
      );
    } else {
      ctx.drawImage(image, x, y, width, height);
    }
  }
  function brushText(ctx, el, style) {
    let text = style.text;
    text != null && (text += "");
    if (text) {
      ctx.font = style.font || DEFAULT_FONT;
      ctx.textAlign = style.textAlign;
      ctx.textBaseline = style.textBaseline;
      let lineDash;
      let lineDashOffset;
      if (ctx.setLineDash && style.lineDash) {
        [lineDash, lineDashOffset] = getLineDash(el);
      }
      if (lineDash) {
        ctx.setLineDash(lineDash);
        ctx.lineDashOffset = lineDashOffset;
      }
      if (style.strokeFirst) {
        if (styleHasStroke(style)) {
          ctx.strokeText(text, style.x, style.y);
        }
        if (styleHasFill(style)) {
          ctx.fillText(text, style.x, style.y);
        }
      } else {
        if (styleHasFill(style)) {
          ctx.fillText(text, style.x, style.y);
        }
        if (styleHasStroke(style)) {
          ctx.strokeText(text, style.x, style.y);
        }
      }
      if (lineDash) {
        ctx.setLineDash([]);
      }
    }
  }
  var SHADOW_NUMBER_PROPS = ["shadowBlur", "shadowOffsetX", "shadowOffsetY"];
  var STROKE_PROPS = [
    ["lineCap", "butt"],
    ["lineJoin", "miter"],
    ["miterLimit", 10]
  ];
  function bindCommonProps(ctx, style, prevStyle, forceSetAll, scope) {
    let styleChanged = false;
    if (!forceSetAll) {
      prevStyle = prevStyle || {};
      if (style === prevStyle) {
        return false;
      }
    }
    if (forceSetAll || style.opacity !== prevStyle.opacity) {
      flushPathDrawn(ctx, scope);
      styleChanged = true;
      const opacity = Math.max(Math.min(style.opacity, 1), 0);
      ctx.globalAlpha = isNaN(opacity) ? DEFAULT_COMMON_STYLE.opacity : opacity;
    }
    if (forceSetAll || style.blend !== prevStyle.blend) {
      if (!styleChanged) {
        flushPathDrawn(ctx, scope);
        styleChanged = true;
      }
      ctx.globalCompositeOperation = style.blend || DEFAULT_COMMON_STYLE.blend;
    }
    for (let i = 0; i < SHADOW_NUMBER_PROPS.length; i++) {
      const propName = SHADOW_NUMBER_PROPS[i];
      if (forceSetAll || style[propName] !== prevStyle[propName]) {
        if (!styleChanged) {
          flushPathDrawn(ctx, scope);
          styleChanged = true;
        }
        ctx[propName] = scope.dpr * (style[propName] || 0);
      }
    }
    if (forceSetAll || style.shadowColor !== prevStyle.shadowColor) {
      if (!styleChanged) {
        flushPathDrawn(ctx, scope);
        styleChanged = true;
      }
      ctx.shadowColor = style.shadowColor || DEFAULT_COMMON_STYLE.shadowColor;
    }
    return styleChanged;
  }
  function bindPathAndTextCommonStyle(ctx, el, prevEl, forceSetAll, scope) {
    const style = el.style;
    const prevStyle = forceSetAll ? null : prevEl && prevEl.style || {};
    if (style === prevStyle) {
      return false;
    }
    let styleChanged = bindCommonProps(ctx, style, prevStyle, forceSetAll, scope);
    if (forceSetAll || style.fill !== prevStyle.fill) {
      if (!styleChanged) {
        flushPathDrawn(ctx, scope);
        styleChanged = true;
      }
      isValidStrokeFillStyle(style.fill) && (ctx.fillStyle = style.fill);
    }
    if (forceSetAll || style.stroke !== prevStyle.stroke) {
      if (!styleChanged) {
        flushPathDrawn(ctx, scope);
        styleChanged = true;
      }
      isValidStrokeFillStyle(style.stroke) && (ctx.strokeStyle = style.stroke);
    }
    if (forceSetAll || style.opacity !== prevStyle.opacity) {
      if (!styleChanged) {
        flushPathDrawn(ctx, scope);
        styleChanged = true;
      }
      ctx.globalAlpha = style.opacity == null ? 1 : style.opacity;
    }
    if (el.hasStroke()) {
      const lineWidth = style.lineWidth;
      const newLineWidth = lineWidth / (style.strokeNoScale && el.getLineScale ? el.getLineScale() : 1);
      if (ctx.lineWidth !== newLineWidth) {
        if (!styleChanged) {
          flushPathDrawn(ctx, scope);
          styleChanged = true;
        }
        ctx.lineWidth = newLineWidth;
      }
    }
    for (let i = 0; i < STROKE_PROPS.length; i++) {
      const prop = STROKE_PROPS[i];
      const propName = prop[0];
      if (forceSetAll || style[propName] !== prevStyle[propName]) {
        if (!styleChanged) {
          flushPathDrawn(ctx, scope);
          styleChanged = true;
        }
        ctx[propName] = style[propName] || prop[1];
      }
    }
    return styleChanged;
  }
  function bindImageStyle(ctx, el, prevEl, forceSetAll, scope) {
    return bindCommonProps(
      ctx,
      el.style,
      prevEl && prevEl.style,
      forceSetAll,
      scope
    );
  }
  function setContextTransform(ctx, el, scope) {
    const m2 = el.transform;
    const dpr = scope.dpr;
    if (m2) {
      ctx.setTransform(dpr * m2[0], dpr * m2[1], dpr * m2[2], dpr * m2[3], dpr * m2[4], dpr * m2[5]);
    } else {
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    }
  }
  function updateClipStatus(clipPaths, ctx, scope) {
    let allClipped = false;
    for (let i = 0; i < clipPaths.length; i++) {
      const clipPath = clipPaths[i];
      allClipped = allClipped || clipPath.isZeroArea();
      setContextTransform(ctx, clipPath, scope);
      ctx.beginPath();
      clipPath.buildPath(ctx, clipPath.shape);
      ctx.clip();
    }
    scope.allClipped = allClipped;
  }
  function isTransformChanged(m0, m1) {
    if (m0 && m1) {
      return m0[0] !== m1[0] || m0[1] !== m1[1] || m0[2] !== m1[2] || m0[3] !== m1[3] || m0[4] !== m1[4] || m0[5] !== m1[5];
    } else if (!m0 && !m1) {
      return false;
    }
    return true;
  }
  var DRAW_TYPE_PATH = 1;
  var DRAW_TYPE_IMAGE = 2;
  var DRAW_TYPE_TEXT = 3;
  var DRAW_TYPE_INCREMENTAL = 4;
  function canPathBatch(style) {
    const hasFill = styleHasFill(style);
    const hasStroke = styleHasStroke(style);
    return !// Line dash is dynamically set in brush function.
    (style.lineDash || !(+hasFill ^ +hasStroke) || hasFill && typeof style.fill !== "string" || hasStroke && typeof style.stroke !== "string" || style.strokePercent < 1 || style.strokeOpacity < 1 || style.fillOpacity < 1);
  }
  function flushPathDrawn(ctx, scope) {
    if (scope.batchFill) {
      scope.batchFill = false;
      ctx.fill();
    }
    if (scope.batchStroke) {
      scope.batchStroke = false;
      ctx.stroke();
    }
  }
  function brushSingle(ctx, el, dpr) {
    if (dpr == null) {
      dpr = getDevicePixelRatio();
    }
    const scope = { inHover: false, viewWidth: 0, viewHeight: 0, beforeBrushParam: { dpr }, dpr };
    brush(ctx, el, scope);
    brushLoopFinalize(ctx, scope);
  }
  function brush(ctx, el, scope) {
    const m2 = el.transform;
    if (!el.shouldBePainted(scope.viewWidth, scope.viewHeight, false, false)) {
      el.__dirty &= ~REDRAW_BIT;
      el.__isRendered = false;
      return;
    }
    const clipPaths = el.__clipPaths;
    const prevElClipPaths = scope.prevElClipPaths;
    const style = el.style;
    let forceSetTransform = false;
    let forceSetStyle = false;
    if (!prevElClipPaths || isClipPathChanged(clipPaths, prevElClipPaths)) {
      if (prevElClipPaths) {
        flushPathDrawn(ctx, scope);
        ctx.restore();
        forceSetStyle = forceSetTransform = true;
        scope.prevElClipPaths = null;
        scope.allClipped = false;
        scope.prevEl = null;
      }
      if (clipPaths && clipPaths.length) {
        flushPathDrawn(ctx, scope);
        ctx.save();
        updateClipStatus(clipPaths, ctx, scope);
        forceSetTransform = true;
        scope.prevElClipPaths = clipPaths;
      }
    }
    if (scope.allClipped) {
      el.__dirty &= ~REDRAW_BIT;
      el.__isRendered = false;
      return;
    }
    el.beforeBrush && el.beforeBrush(scope.beforeBrushParam);
    el.innerBeforeBrush();
    const prevEl = scope.prevEl;
    if (!prevEl) {
      forceSetStyle = forceSetTransform = true;
    }
    let canBatchPath = el instanceof Path_default && el.autoBatch && canPathBatch(style);
    if (forceSetTransform || isTransformChanged(m2, prevEl.transform)) {
      flushPathDrawn(ctx, scope);
      setContextTransform(ctx, el, scope);
    } else if (!canBatchPath) {
      flushPathDrawn(ctx, scope);
    }
    if (el instanceof Path_default) {
      if (scope.lastDrawType !== DRAW_TYPE_PATH) {
        forceSetStyle = true;
        scope.lastDrawType = DRAW_TYPE_PATH;
      }
      bindPathAndTextCommonStyle(ctx, el, prevEl, forceSetStyle, scope);
      if (!canBatchPath || !scope.batchFill && !scope.batchStroke) {
        ctx.beginPath();
      }
      brushPath(ctx, el, style, canBatchPath, scope);
    } else {
      if (el instanceof TSpan_default) {
        if (scope.lastDrawType !== DRAW_TYPE_TEXT) {
          forceSetStyle = true;
          scope.lastDrawType = DRAW_TYPE_TEXT;
        }
        bindPathAndTextCommonStyle(ctx, el, prevEl, forceSetStyle, scope);
        if (!(el instanceof HTMLText_default && (scope.inHover || scope.htmlPainter && scope.htmlPainter.drawHTMLText(ctx, el, scope.dpr)))) {
          brushText(ctx, el, style);
        }
      } else if (el instanceof Image_default) {
        if (scope.lastDrawType !== DRAW_TYPE_IMAGE) {
          forceSetStyle = true;
          scope.lastDrawType = DRAW_TYPE_IMAGE;
        }
        bindImageStyle(ctx, el, prevEl, forceSetStyle, scope);
        brushImage(ctx, el, style);
      } else if (el.getTemporalDisplayables) {
        if (scope.lastDrawType !== DRAW_TYPE_INCREMENTAL) {
          forceSetStyle = true;
          scope.lastDrawType = DRAW_TYPE_INCREMENTAL;
        }
        brushIncremental(ctx, el, scope);
      }
    }
    el.innerAfterBrush();
    if (el.afterBrush) {
      if (canBatchPath) {
        flushPathDrawn(ctx, scope);
      }
      el.afterBrush();
    }
    scope.prevEl = el;
    el.__dirty = 0;
    el.__isRendered = true;
  }
  function brushLoopFinalize(ctx, scope) {
    flushPathDrawn(ctx, scope);
    if (scope.prevElClipPaths) {
      ctx.restore();
    }
  }
  function brushIncremental(ctx, el, scope) {
    let displayables = el.getDisplayables();
    let temporalDisplayables = el.getTemporalDisplayables();
    ctx.save();
    const dpr = scope.dpr;
    let innerScope = {
      prevElClipPaths: null,
      prevEl: null,
      allClipped: false,
      viewWidth: scope.viewWidth,
      viewHeight: scope.viewHeight,
      dpr,
      inHover: scope.inHover,
      beforeBrushParam: { dpr }
    };
    let i;
    let len2;
    for (i = el.getCursor(), len2 = displayables.length; i < len2; i++) {
      const displayable = displayables[i];
      displayable.beforeBrush && displayable.beforeBrush(scope.beforeBrushParam);
      displayable.innerBeforeBrush();
      brush(ctx, displayable, innerScope);
      displayable.innerAfterBrush();
      displayable.afterBrush && displayable.afterBrush();
      innerScope.prevEl = displayable;
    }
    brushLoopFinalize(ctx, innerScope);
    for (let i2 = 0, len3 = temporalDisplayables.length; i2 < len3; i2++) {
      const displayable = temporalDisplayables[i2];
      displayable.beforeBrush && displayable.beforeBrush(scope.beforeBrushParam);
      displayable.innerBeforeBrush();
      brush(ctx, displayable, innerScope);
      displayable.innerAfterBrush();
      displayable.afterBrush && displayable.afterBrush();
      innerScope.prevEl = displayable;
    }
    brushLoopFinalize(ctx, innerScope);
    el.clearTemporalDisplayables();
    el.notClear = true;
    ctx.restore();
  }

  // ../../../zrender/src/canvas/Layer.ts
  function createDom(id, painter, dpr) {
    const newDom = platformApi.createCanvas();
    const width = painter.getWidth();
    const height = painter.getHeight();
    const newDomStyle = newDom.style;
    if (newDomStyle) {
      newDomStyle.position = "absolute";
      newDomStyle.left = "0";
      newDomStyle.top = "0";
      newDomStyle.width = width + "px";
      newDomStyle.height = height + "px";
      newDom.setAttribute("data-zr-dom-id", id);
    }
    updateDomByDPR(newDom, width, height, dpr);
    return newDom;
  }
  function updateDomByDPR(dom, width, height, dpr) {
    dom.width = width * dpr;
    dom.height = height * dpr;
  }
  function isIncrementalLayer(layer) {
    return !layer.__cursors.get(INCREMENTAL_ID_FALSE);
  }
  function getStartEndFromCursor(layer) {
    const cursor = layer.__cursors.get(INCREMENTAL_ID_FALSE);
    return {
      startIdx: cursor ? cursor.startIdx : 0,
      endIdx: cursor ? cursor.endIdx : 0
    };
  }
  var Layer = class extends Eventful {
    constructor(id, painter, dpr) {
      super();
      /**
       * 是否开启动态模糊
       */
      this.motionBlur = false;
      /**
       * 在开启动态模糊的时候使用，与上一帧混合的alpha值，值越大尾迹越明显
       */
      this.lastFrameAlpha = 0.7;
      /**
       * Layer dpr
       */
      this.dpr = 1;
      /**
       * Virtual layer will not be inserted into dom.
       * It may be set outside zrender, e.g., by echarts-gl.
       */
      this.virtual = false;
      this.config = {};
      this.zlevel = 0;
      this.zlevel2 = ZLEVEL2_NORMAL_BELOW;
      this.maxRepaintRectCount = 5;
      // `__dirty` means need clear the canvas.
      this.__dirty = true;
      this.__firstTimePaint = true;
      // indices in the previous frame
      // Used on dirty rect rebuild.
      this.__prevIdx = { startIdx: 0, endIdx: 0 };
      // Counts for choosing between sparse and full updates on an isolated HTML layer.
      this.__htmlDirty = 0;
      this.__htmlCount = 0;
      this.__htmlX = 0;
      this.__htmlY = 0;
      let dom;
      dpr = dpr || getDevicePixelRatio();
      if (typeof id === "string") {
        dom = createDom(id, painter, dpr);
      } else if (isObject(id)) {
        dom = id;
        id = dom.id;
      }
      this.id = id;
      this.dom = dom;
      const domStyle = dom.style;
      if (domStyle) {
        disableUserSelect(dom);
        dom.onselectstart = (event) => event.target !== event.currentTarget && event.currentTarget.getAttribute("content") === "drawable";
        domStyle.padding = "0";
        domStyle.margin = "0";
        domStyle.borderWidth = "0";
      }
      this.painter = painter;
      this.dpr = dpr;
    }
    getElementRange() {
      return getStartEndFromCursor(this);
    }
    afterBrush() {
      this.__prevIdx = getStartEndFromCursor(this);
    }
    translateHTML(x, y) {
      if (this.__htmlX !== x || this.__htmlY !== y) {
        this.__htmlX = x;
        this.__htmlY = y;
        const style = this.dom.style;
        style.transform = x || y ? "translate3d(" + x + "px," + y + "px,0)" : "";
      }
    }
    initContext(readFrequently) {
      this.ctx = readFrequently ? this.dom.getContext("2d", { willReadFrequently: true }) : this.dom.getContext("2d");
    }
    setUnpainted() {
      this.__firstTimePaint = true;
    }
    createBackBuffer() {
      const dpr = this.dpr;
      this.domBack = createDom("back-" + this.id, this.painter, dpr);
      this.ctxBack = this.domBack.getContext("2d");
      if (dpr !== 1) {
        this.ctxBack.scale(dpr, dpr);
      }
    }
    /**
     * Create repaint list when using dirty rect rendering.
     *
     * @param displayList current rendering list
     * @param prevList last frame rendering list
     * @return repaint rects. null for the first frame, [] for no element dirty
     */
    createRepaintRects(displayList, prevList, viewWidth, viewHeight) {
      if (this.__firstTimePaint) {
        this.__firstTimePaint = false;
        return null;
      }
      const mergedRepaintRects = [];
      const maxRepaintRectCount = this.maxRepaintRectCount;
      let full = false;
      const pendingRect = new BoundingRect_default(0, 0, 0, 0);
      function addRectToMergePool(rect) {
        if (!rect.isFinite() || rect.isZero()) {
          return;
        }
        if (mergedRepaintRects.length === 0) {
          const boundingRect = new BoundingRect_default(0, 0, 0, 0);
          boundingRect.copy(rect);
          mergedRepaintRects.push(boundingRect);
        } else {
          let isMerged = false;
          let minDeltaArea = Infinity;
          let bestRectToMergeIdx = 0;
          for (let i = 0; i < mergedRepaintRects.length; ++i) {
            const mergedRect = mergedRepaintRects[i];
            if (mergedRect.intersect(rect)) {
              const pendingRect2 = new BoundingRect_default(0, 0, 0, 0);
              pendingRect2.copy(mergedRect);
              pendingRect2.union(rect);
              mergedRepaintRects[i] = pendingRect2;
              isMerged = true;
              break;
            } else if (full) {
              pendingRect.copy(rect);
              pendingRect.union(mergedRect);
              const aArea = rect.width * rect.height;
              const bArea = mergedRect.width * mergedRect.height;
              const pendingArea = pendingRect.width * pendingRect.height;
              const deltaArea = pendingArea - aArea - bArea;
              if (deltaArea < minDeltaArea) {
                minDeltaArea = deltaArea;
                bestRectToMergeIdx = i;
              }
            }
          }
          if (full) {
            mergedRepaintRects[bestRectToMergeIdx].union(rect);
            isMerged = true;
          }
          if (!isMerged) {
            const boundingRect = new BoundingRect_default(0, 0, 0, 0);
            boundingRect.copy(rect);
            mergedRepaintRects.push(boundingRect);
          }
          if (!full) {
            full = mergedRepaintRects.length >= maxRepaintRectCount;
          }
        }
      }
      const se = getStartEndFromCursor(this);
      for (let i = se.startIdx; i < se.endIdx; ++i) {
        const el = displayList[i];
        if (el) {
          const shouldPaint = el.shouldBePainted(viewWidth, viewHeight, true, true);
          const prevRect = el.__isRendered && (el.__dirty & REDRAW_BIT || !shouldPaint) ? el.getPrevPaintRect() : null;
          if (prevRect) {
            addRectToMergePool(prevRect);
          }
          const curRect = shouldPaint && (el.__dirty & REDRAW_BIT || !el.__isRendered) ? el.getPaintRect() : null;
          if (curRect) {
            addRectToMergePool(curRect);
          }
        }
      }
      const prevIdx = this.__prevIdx;
      for (let i = prevIdx.startIdx; i < prevIdx.endIdx; ++i) {
        const el = prevList[i];
        const shouldPaint = el && el.shouldBePainted(viewWidth, viewHeight, true, true);
        if (el && (!shouldPaint || !el.__zr) && el.__isRendered) {
          const prevRect = el.getPrevPaintRect();
          if (prevRect) {
            addRectToMergePool(prevRect);
          }
        }
      }
      let hasIntersections;
      do {
        hasIntersections = false;
        for (let i = 0; i < mergedRepaintRects.length; ) {
          if (mergedRepaintRects[i].isZero()) {
            mergedRepaintRects.splice(i, 1);
            continue;
          }
          for (let j = i + 1; j < mergedRepaintRects.length; ) {
            if (mergedRepaintRects[i].intersect(mergedRepaintRects[j])) {
              hasIntersections = true;
              mergedRepaintRects[i].union(mergedRepaintRects[j]);
              mergedRepaintRects.splice(j, 1);
            } else {
              j++;
            }
          }
          i++;
        }
      } while (hasIntersections);
      this._paintRects = mergedRepaintRects;
      return mergedRepaintRects;
    }
    /**
     * Get paint rects for debug usage.
     */
    debugGetPaintRects() {
      return (this._paintRects || []).slice();
    }
    resize(width, height, dpr) {
      if (dpr != null) {
        this.dpr = dpr;
      }
      dpr = this.dpr;
      const dom = this.dom;
      const domStyle = dom.style;
      const domBack = this.domBack;
      if (domStyle) {
        domStyle.width = width + "px";
        domStyle.height = height + "px";
      }
      updateDomByDPR(dom, width, height, dpr);
      if (domBack) {
        updateDomByDPR(domBack, width, height, dpr);
        if (dpr !== 1) {
          this.ctxBack.scale(dpr, dpr);
        }
      }
    }
    /**
     * 清空该层画布
     */
    clear(clearAll, clearColor, repaintRects) {
      const dom = this.dom;
      const ctx = this.ctx;
      const width = dom.width;
      const height = dom.height;
      clearColor = clearColor || this.clearColor;
      const haveMotionBLur = this.motionBlur && !clearAll;
      const lastFrameAlpha = this.lastFrameAlpha;
      const dpr = this.dpr;
      const self2 = this;
      if (haveMotionBLur) {
        if (!this.domBack) {
          this.createBackBuffer();
        }
        this.ctxBack.globalCompositeOperation = "copy";
        this.ctxBack.drawImage(
          dom,
          0,
          0,
          width / dpr,
          height / dpr
        );
      }
      const domBack = this.domBack;
      function doClear(x, y, width2, height2) {
        ctx.clearRect(x, y, width2, height2);
        if (clearColor && clearColor !== "transparent") {
          let clearColorGradientOrPattern;
          if (isGradientObject(clearColor)) {
            const shouldCache = clearColor.global || clearColor.__width === width2 && clearColor.__height === height2;
            clearColorGradientOrPattern = shouldCache && clearColor.__canvasGradient || getCanvasGradient(ctx, clearColor, {
              x: 0,
              y: 0,
              width: width2,
              height: height2
            });
            clearColor.__canvasGradient = clearColorGradientOrPattern;
            clearColor.__width = width2;
            clearColor.__height = height2;
          } else if (isImagePatternObject(clearColor)) {
            clearColor.scaleX = clearColor.scaleX || dpr;
            clearColor.scaleY = clearColor.scaleY || dpr;
            clearColorGradientOrPattern = createCanvasPattern(
              ctx,
              clearColor,
              {
                dirty() {
                  self2.setUnpainted();
                  self2.painter.refresh();
                }
              }
            );
          }
          ctx.save();
          ctx.fillStyle = clearColorGradientOrPattern || clearColor;
          ctx.fillRect(x, y, width2, height2);
          ctx.restore();
        }
        if (haveMotionBLur) {
          ctx.save();
          ctx.globalAlpha = lastFrameAlpha;
          ctx.drawImage(domBack, x, y, width2, height2);
          ctx.restore();
        }
      }
      ;
      if (!repaintRects || haveMotionBLur) {
        doClear(0, 0, width, height);
      } else if (repaintRects.length) {
        each(repaintRects, (rect) => {
          doClear(
            rect.x * dpr,
            rect.y * dpr,
            rect.width * dpr,
            rect.height * dpr
          );
        });
      }
    }
  };

  // ../../../zrender/src/canvas/HTMLTextManager.ts
  var HTMLTextManager = class {
    constructor(_interactive = true) {
      this._interactive = _interactive;
      this._frame = 0;
      // The browser paints CSS animation frames itself. Only wait for a font
      // load when a caller explicitly requests a settled frame for export.
      this._fontsDone = () => {
        this._stopFontWait();
        for (const id in this._entries) {
          if (hasOwn(this._entries, id)) {
            const item = this._entries[id];
            if (item.ready && item.canvas.requestPaint) {
              item.ready = false;
              item.repaint = true;
              this._awaitingPaint++;
            }
          }
        }
        for (const canvas of this._layers) {
          if (canvas.requestPaint) {
            canvas.requestPaint();
          }
        }
        this.settle();
      };
      this._awaitingPaint = 0;
      this._pending = [];
      this._entries = {};
      this._layers = [];
      this._owned = [];
      this._waiters = [];
      this._onPaint = (event) => {
        const changed = event.changedElements;
        const changedSet = changed && new Set(changed);
        let dirty;
        for (const id in this._entries) {
          if (!hasOwn(this._entries, id)) {
            continue;
          }
          const item = this._entries[id];
          if (item.canvas === event.target && (item.repaint || !changedSet || changedSet.has(item.box))) {
            item.tile = null;
            item.painted = false;
            if (!item.ready) {
              this._awaitingPaint--;
              if (!item.repaint && this._pending.indexOf(item.canvas) < 0) {
                this._pending.push(item.canvas);
              }
            }
            const width = item.autoWidth ? item.box.offsetWidth : item.width;
            const height = item.autoHeight ? item.box.offsetHeight : item.height;
            if (width > 0 && height > 0 && (width !== item.width || height !== item.height)) {
              item.width = width;
              item.height = height;
              item.el.dirtyStyle(true);
              const parent = item.el.parent;
              if (parent && parent.type === "text") {
                parent.dirtyStyle();
              }
            }
            item.repaint = false;
            item.ready = true;
            item.failed = false;
            item.el.markRedraw();
            dirty = item.el;
          }
        }
        if (dirty && dirty.__zr) {
          dirty.__zr.flush();
        }
      };
    }
    _stopFontWait() {
      if (this._waitingFonts) {
        this._waitingFonts.removeEventListener("loadingdone", this._fontsDone);
        this._waitingFonts = null;
      }
    }
    isActive() {
      return this._layers.length > 0;
    }
    isPending() {
      return this._awaitingPaint > 0;
    }
    _remove(item) {
      if (!item.ready) {
        this._awaitingPaint--;
      }
      if (item.box.parentNode) {
        item.box.parentNode.removeChild(item.box);
      }
      if (item.node.parentNode === item.box) {
        item.box.removeChild(item.node);
      }
      delete this._entries[item.el.id];
    }
    sync(list, width, height) {
      if (!this.isActive()) {
        return;
      }
      const frame = ++this._frame;
      for (let i = 0; i < list.length; i++) {
        const el = list[i];
        if (el instanceof HTMLText_default) {
          const entry = this._entries[el.id];
          if (entry && el.shouldBePainted(width, height, true, true)) {
            entry.frame = frame;
          }
        }
      }
      const used = [];
      for (const id in this._entries) {
        if (!hasOwn(this._entries, id)) {
          continue;
        }
        const item = this._entries[id];
        if (item.frame !== frame || item.el.style.html !== item.node) {
          this._remove(item);
        } else if (used.indexOf(item.canvas) < 0) {
          used.push(item.canvas);
        }
      }
      for (let i = 0; i < this._layers.length; i++) {
        const layer = this._layers[i];
        if (used.indexOf(layer) < 0) {
          layer.removeEventListener("paint", this._onPaint);
          const pending = this._pending.indexOf(layer);
          if (pending >= 0) {
            this._pending.splice(pending, 1);
          }
          const idx = this._owned.indexOf(layer);
          if (idx >= 0) {
            this._owned.splice(idx, 1);
            layer.removeAttribute("content");
          }
        }
      }
      this._layers = used;
      if (!used.length) {
        this._stopFontWait();
      }
    }
    // Atlas tiles are physical pixels. Rebuild them at the new DPR on the next brush.
    invalidateAtlases() {
      for (const id in this._entries) {
        if (hasOwn(this._entries, id)) {
          const item = this._entries[id];
          if (item.tile) {
            item.tile = null;
            if (this._pending.indexOf(item.canvas) < 0) {
              this._pending.push(item.canvas);
            }
          }
        }
      }
    }
    // A common pan can move all pixels and DOM hit targets together. Fall back
    // to brushing if a new pixel would have to come from outside the bitmap.
    translate(layer, list, prev, start2, end2) {
      let dx;
      let dy;
      for (let i = start2; i < end2; i++) {
        const el = list[i];
        const item = this._entries[el.id];
        const m2 = el.transform;
        if (el !== prev[i] || !item || item.canvas !== layer.dom || !item.painted || item.baseX == null || el.__dirty & ~REDRAW_BIT || el.__clipPaths && el.__clipPaths.length || m2 && (m2[0] !== 1 || m2[1] || m2[2] || m2[3] !== 1)) {
          return false;
        }
        const x = (m2 ? m2[4] : 0) - item.baseX;
        const y = (m2 ? m2[5] : 0) - item.baseY;
        if (i === start2) {
          dx = x;
          dy = y;
        } else if (Math.abs(dx - x) > 1e-6 || Math.abs(dy - y) > 1e-6) {
          return false;
        }
      }
      layer.translateHTML(dx, dy);
      for (let i = start2; i < end2; i++) {
        list[i].__dirty &= ~REDRAW_BIT;
      }
      return true;
    }
    /**
     * Element paint records belong to their original canvas. Use the isolated
     * layer as scratch space just before a full clear, then copy the packed
     * pixels once. Group opacity is applied at blit time, never baked in twice.
     * A tile that cannot fit or be captured keeps the native drawing path.
     */
    prepareAtlas(ctx, list, start2, end2, dpr) {
      const canvas = ctx.canvas;
      const index = this._pending.indexOf(canvas);
      if (index < 0) {
        return false;
      }
      this._pending.splice(index, 1);
      if (this._interactive && typeof canvas.updateElementGeometry !== "function" || !canvas.width || !canvas.height || canvas.width * canvas.height > 4096 * 4096) {
        return false;
      }
      const image = canvas.ownerDocument.createElement("canvas");
      image.width = canvas.width;
      image.height = canvas.height;
      const dest = image.getContext("2d", { willReadFrequently: true });
      if (!dest) {
        return false;
      }
      let x = 0;
      let y = 0;
      let rowHeight = 0;
      ctx.save();
      try {
        ctx.setTransform(1, 0, 0, 1, 0, 0);
        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = "source-over";
        ctx.clearRect(0, 0, canvas.width, canvas.height);
        for (let i = start2; i < end2; i++) {
          const item = this._entries[list[i].id];
          if (!item || item.canvas !== canvas || !item.ready) {
            continue;
          }
          item.tile = null;
          const width = Math.ceil(item.width * dpr);
          const height = Math.ceil(item.height * dpr);
          if (width > image.width || height > image.height || !width || !height) {
            continue;
          }
          if (x + width > image.width) {
            y += rowHeight;
            rowHeight = x = 0;
          }
          if (y + height > image.height) {
            continue;
          }
          try {
            ctx.drawElementImage(item.box, x, y, width, height, { preserveElementGeometry: true });
            item.tile = { image, x, y, width, height };
          } catch (err) {
          }
          x += width;
          rowHeight = Math.max(rowHeight, height);
        }
        dest.drawImage(canvas, 0, 0);
      } catch (err) {
        for (let i = start2; i < end2; i++) {
          const item = this._entries[list[i].id];
          if (item) {
            item.tile = null;
          }
        }
      } finally {
        ctx.restore();
      }
      return true;
    }
    draw(ctx, el, dpr = 1) {
      const canvas = ctx.canvas;
      const node = el.style.html;
      if (!node || !canvas || !canvas.isConnected || !("content" in canvas) || typeof ctx.drawElementImage !== "function") {
        return false;
      }
      const rect = el.getBoundingRect();
      let item = this._entries[el.id];
      const transfer = item && item.canvas !== canvas && item.node === node && item.box.parentNode === item.canvas && item.box.isConnected && typeof canvas.moveBefore === "function" && (!canvas.hasAttribute("content") || canvas.getAttribute("content") === "drawable");
      if (item && !transfer && (item.canvas !== canvas || item.node !== node)) {
        this._remove(item);
        item = null;
      }
      if (!item || transfer) {
        if (!transfer && node.parentNode || node.ownerDocument !== canvas.ownerDocument) {
          return false;
        }
        if (this._layers.indexOf(canvas) < 0) {
          if (!canvas.hasAttribute("content")) {
            canvas.setAttribute("content", "drawable");
            this._owned.push(canvas);
          }
          if (canvas.getAttribute("content") !== "drawable") {
            return false;
          }
          canvas.addEventListener("paint", this._onPaint);
          this._layers.push(canvas);
        }
      }
      if (transfer) {
        canvas.moveBefore(item.box, null);
        if (item.ready) {
          this._awaitingPaint++;
        }
        item.canvas = canvas;
        item.tile = null;
        item.ready = item.painted = item.repaint = false;
        if (this._interactive) {
          item.box.style.pointerEvents = canvas.hasAttribute("data-zr-html-layer") ? "auto" : "";
        }
        if (canvas.requestPaint) {
          canvas.requestPaint();
        }
      }
      if (!item) {
        const box2 = node.ownerDocument.createElement("div");
        box2.setAttribute("drawable", "");
        box2.style.cssText = "position:absolute;left:0;top:0;display:grid;padding:0;margin:0;border:0;box-sizing:border-box;overflow:hidden;user-select:text";
        if (!this._interactive) {
          box2.setAttribute("inert", "");
          box2.style.pointerEvents = "none";
        } else if (canvas.hasAttribute("data-zr-html-layer")) {
          box2.style.pointerEvents = "auto";
        }
        box2.appendChild(node);
        item = this._entries[el.id] = { el, canvas, box: box2, node, ready: false, painted: false, failed: false };
        this._awaitingPaint++;
        canvas.appendChild(box2);
      }
      const box = item.box;
      const autoWidth = el.style.width == null;
      const autoHeight = el.style.height == null;
      if (item.revision !== el.style.htmlRevision || item.width !== rect.width || item.height !== rect.height || item.autoWidth !== autoWidth || item.autoHeight !== autoHeight) {
        if (item.ready) {
          this._awaitingPaint++;
          item.repaint = !!canvas.requestPaint;
        }
        item.revision = el.style.htmlRevision;
        item.autoWidth = autoWidth;
        item.autoHeight = autoHeight;
        item.width = rect.width;
        item.height = rect.height;
        box.style.width = autoWidth ? "max-content" : rect.width + "px";
        box.style.height = autoHeight ? "max-content" : rect.height + "px";
        item.tile = null;
        item.ready = item.painted = false;
        if (canvas.requestPaint) {
          canvas.requestPaint();
        }
      }
      if (!item.ready) {
        return false;
      }
      const tile = item.tile;
      const m2 = el.transform;
      const tx = m2 ? m2[4] : 0;
      const ty = m2 ? m2[5] : 0;
      const left = tx + rect.x;
      const top = ty + rect.y;
      const simple = (!m2 || m2[0] === 1 && !m2[1] && !m2[2] && m2[3] === 1) && !(el.__clipPaths && el.__clipPaths.length);
      item.baseX = simple && left >= 0 && top >= 0 && (left + rect.width) * dpr <= canvas.width && (top + rect.height) * dpr <= canvas.height ? tx : null;
      item.baseY = ty;
      if (tile && simple) {
        try {
          if (this._interactive) {
            canvas.updateElementGeometry(box, {
              canvasTransform: { e: left, f: top },
              preserveHitTestOrder: true
            });
          }
          ctx.drawImage(
            tile.image,
            tile.x,
            tile.y,
            tile.width,
            tile.height,
            rect.x,
            rect.y,
            rect.width,
            rect.height
          );
          item.painted = true;
          return true;
        } catch (err) {
          item.tile = null;
        }
      }
      try {
        ctx.drawElementImage(box, rect.x, rect.y, rect.width, rect.height);
        item.painted = true;
        return true;
      } catch (err) {
        item.failed = true;
        return false;
      }
    }
    settle() {
      if (!this._waiters.length) {
        return;
      }
      let ok = true;
      for (const id in this._entries) {
        if (!hasOwn(this._entries, id)) {
          continue;
        }
        const item = this._entries[id];
        if (item.failed) {
          ok = false;
        } else if (!item.painted) {
          return;
        }
      }
      const fonts = this._layers.length && this._layers[0].ownerDocument.fonts;
      if (ok && fonts && fonts.status === "loading" && fonts.addEventListener) {
        if (!this._waitingFonts) {
          this._waitingFonts = fonts;
          fonts.addEventListener("loadingdone", this._fontsDone);
        }
        return;
      }
      if (!this._waitingFonts || !ok) {
        this._stopFontWait();
        this._waiters.splice(0).forEach((resolve) => resolve(ok));
      }
    }
    whenReady(timeout) {
      return new Promise((resolve) => {
        const done = (ok) => {
          clearTimeout(timer);
          resolve(ok);
        };
        const timer = setTimeout(() => {
          const index = this._waiters.indexOf(done);
          if (index >= 0) {
            this._waiters.splice(index, 1);
          }
          if (!this._waiters.length) {
            this._stopFontWait();
          }
          done(false);
        }, timeout);
        this._waiters.push(done);
        this.settle();
      });
    }
    clear() {
      this.sync([]);
      this._waiters.splice(0).forEach((resolve) => resolve(false));
    }
  };

  // ../../../zrender/src/canvas/Painter.ts
  var HOVER_LAYER_ZLEVEL = 1e5;
  var CANVAS_ZLEVEL = 314159;
  var HOVER_LAYER_DIRTY_NO = void 0;
  var HOVER_LAYER_DIRTY_REPAINT_IF_EXISTING = 1;
  var HOVER_LAYER_DIRTY_REPAINT = 2;
  function isLayerValid(layer) {
    if (!layer) {
      return false;
    }
    if (layer.__builtin__) {
      return true;
    }
    if (typeof layer.resize !== "function" || typeof layer.refresh !== "function") {
      return false;
    }
    return true;
  }
  function createRoot(width, height) {
    const domRoot = document.createElement("div");
    domRoot.style.cssText = [
      "position:relative",
      // IOS13 safari probably has a compositing bug (z order of the canvas and the consequent
      // dom does not act as expected) when some of the parent dom has
      // `-webkit-overflow-scrolling: touch;` and the webpage is longer than one screen and
      // the canvas is not at the top part of the page.
      // Check `https://bugs.webkit.org/show_bug.cgi?id=203681` for more details. We remove
      // this `overflow:hidden` to avoid the bug.
      // 'overflow:hidden',
      "width:" + width + "px",
      "height:" + height + "px",
      "padding:0",
      "margin:0",
      "border-width:0"
    ].join(";") + ";";
    return domRoot;
  }
  function createBuiltinLayer(id, painter, zlevel, zlevel2) {
    const layer = new Layer(id, painter, painter.dpr);
    layer.zlevel = zlevel;
    layer.zlevel2 = zlevel2;
    layer.__builtin__ = true;
    resetLayerDrawCursors(layer);
    return layer;
  }
  function resetLayerDrawCursors(layer) {
    layer.__cursorStack = [];
    layer.__cursors = createHashMap();
  }
  function resetLayerDrawCursor(cursor) {
    cursor.startIdx = cursor.drawIdx = cursor.endIdx = cursor.endIdxNew = 0;
    cursor.used = false;
    cursor.first = cursor.last = NaN;
    cursor.notClearIdx = -1;
    return cursor;
  }
  function ensureLayerDrawCursor(layer, incrementalCompat) {
    const cursors = layer.__cursors;
    const incremental = +incrementalCompat;
    return cursors.get(incremental) || (layer.__cursorStack.push(incremental), cursors.set(incremental, resetLayerDrawCursor({
      key: incremental
      /*, ids: []*/
    })));
  }
  function eachCursorInLayer(layer, cb) {
    const cursorStack = layer.__cursorStack;
    for (let i = 0; i < cursorStack.length; i++) {
      cb(layer.__cursors.get(cursorStack[i]));
    }
  }
  function ensureLayerListInZLevel(internal, zlevel) {
    const layers = internal.layers;
    return layers[zlevel] || (layers[zlevel] = new Array(4));
  }
  function eachLayer(internal, cb, filter2) {
    const layerStack = internal.layerStack;
    for (let i = 0; i < layerStack.length; i++) {
      const zlevel = layerStack[i].zl;
      const zlevel2 = layerStack[i].zl2;
      const layer = internal.layers[zlevel][zlevel2];
      if (!filter2 || (!(filter2 & EACH_LAYER_BUILTIN) || layer.__builtin__) && (!(filter2 & EACH_LAYER_NOT_BUILTIN) || !layer.__builtin__) && (!(filter2 & EACH_LAYER_NOT_HOVER) || layer !== internal.hoverlayer)) {
        cb(layer, zlevel, zlevel2, i);
      }
    }
  }
  var EACH_LAYER_BUILTIN = 1;
  var EACH_LAYER_NOT_BUILTIN = 2;
  var EACH_LAYER_NOT_HOVER = 4;
  var EACH_LAYER_BUILTIN_NOT_HOVER = EACH_LAYER_BUILTIN | EACH_LAYER_NOT_HOVER;
  function getDPR(opts) {
    return opts.devicePixelRatio || getDevicePixelRatio();
  }
  var CanvasPainter = class {
    constructor(root, storage, opts, id) {
      this.type = "canvas";
      this._prevDisplayList = [];
      this._layerConfig = {};
      // key is zlevel
      /**
       * zrender will do compositing when root is a canvas and have multiple zlevels.
       */
      this._needsManuallyCompositing = false;
      this.type = "canvas";
      this._i = {
        layerStack: [],
        layers: []
      };
      const singleCanvas = !root.nodeName || root.nodeName.toUpperCase() === "CANVAS";
      this._opts = opts = extend({}, opts || {});
      const dpr = this.dpr = getDPR(opts);
      this._singleCanvas = singleCanvas;
      this.root = root;
      const rootStyle = root.style;
      if (rootStyle) {
        disableUserSelect(root);
        root.innerHTML = "";
      }
      this.storage = storage;
      this._prevDisplayList = [];
      if (!singleCanvas) {
        this._width = getSize(root, 0, opts);
        this._height = getSize(root, 1, opts);
        const domRoot = this._domRoot = createRoot(
          this._width,
          this._height
        );
        root.appendChild(domRoot);
      } else {
        const rootCanvas = root;
        const width = this._width = getSizeForSingleCanvas(rootCanvas, 0, opts);
        const height = this._height = getSizeForSingleCanvas(rootCanvas, 1, opts);
        rootCanvas.width = width * dpr;
        rootCanvas.height = height * dpr;
        const singleLayer = createBuiltinLayer(rootCanvas, this, CANVAS_ZLEVEL, ZLEVEL2_NORMAL_BELOW);
        singleLayer.initContext();
        this._insertLayer(singleLayer, CANVAS_ZLEVEL, ZLEVEL2_NORMAL_BELOW, true);
        this._domRoot = root;
      }
    }
    // Ordinary Canvas charts never allocate a DOM manager.
    drawHTMLText(ctx, el, dpr) {
      if (!this._htmlText) {
        const opt = this._opts.htmlText;
        this._htmlText = new HTMLTextManager(!opt || opt.interactive !== false);
      }
      return this._htmlText.draw(ctx, el, dpr);
    }
    hasInteractiveHTMLText() {
      const opt = this._opts.htmlText;
      return !!this._htmlText && (!opt || opt.interactive !== false) && this._htmlText.isActive();
    }
    hasPendingHTMLText() {
      return !!this._htmlText && this._htmlText.isPending();
    }
    whenHTMLTextReady(timeout = 2500) {
      return this._htmlText ? this._htmlText.whenReady(timeout) : Promise.resolve(true);
    }
    getType() {
      return "canvas";
    }
    /**
     * If painter use a single canvas
     */
    isSingleCanvas() {
      return this._singleCanvas;
    }
    getViewportRoot() {
      return this._domRoot;
    }
    getViewportRootOffset() {
      const viewportRoot = this.getViewportRoot();
      if (viewportRoot) {
        return {
          offsetLeft: viewportRoot.offsetLeft || 0,
          offsetTop: viewportRoot.offsetTop || 0
        };
      }
    }
    refresh(optOrPaintAll) {
      let opt;
      if (optOrPaintAll && !isObject(optOrPaintAll)) {
        opt = { paintAll: !!optOrPaintAll };
      } else {
        opt = optOrPaintAll || {};
      }
      const refresh = retrieve2(opt.refresh, true);
      const refreshHover = retrieve2(opt.refreshHover, false);
      if (refreshHover) {
        this._hoverLayerDirty = HOVER_LAYER_DIRTY_REPAINT;
      }
      if (!refresh) {
        if (refreshHover) {
          this._paintHoverList(this.storage.getDisplayList(false));
        }
        return this;
      }
      const list = this.storage.getDisplayList(true);
      this._htmlText && this._htmlText.sync(list, this._width, this._height);
      this._updateLayerStatus(list, opt.paintAll);
      this._redrawId = Math.random();
      const prevList = this._prevDisplayList;
      this._paintList(list, prevList, this._redrawId);
      this._htmlText && this._htmlText.settle();
      const bgColor = this._backgroundColor;
      eachLayer(this._i, function(layer, zlevel, zlevel2, idx) {
        if (layer.refresh) {
          layer.refresh(idx === 0 ? bgColor : null);
        }
      }, EACH_LAYER_NOT_BUILTIN);
      if (this._opts.useDirtyRect || this._htmlText && this._opts.htmlText) {
        this._prevDisplayList = list.slice();
      }
      return this;
    }
    _paintHoverList(list) {
      let hoverLayer = this._i.hoverlayer;
      const hoverLayerDirty = this._hoverLayerDirty;
      this._hoverLayerDirty = HOVER_LAYER_DIRTY_NO;
      if (hoverLayerDirty === HOVER_LAYER_DIRTY_NO) {
        return;
      }
      if (!hoverLayer && hoverLayerDirty === HOVER_LAYER_DIRTY_REPAINT) {
        hoverLayer = this._i.hoverlayer = this._ensureLayer(HOVER_LAYER_ZLEVEL);
      }
      if (!hoverLayer) {
        return;
      }
      hoverLayer.clear();
      const dpr = this.dpr;
      const scope = {
        inHover: true,
        viewWidth: this._width,
        viewHeight: this._height,
        beforeBrushParam: { dpr },
        dpr
      };
      let ctx;
      for (let i = 0, len2 = list.length; i < len2; i++) {
        const el = list[i];
        if (!el.__inHover) {
          continue;
        }
        if (!ctx) {
          ctx = hoverLayer.ctx;
          ctx.save();
        }
        const hoverStyle = el.__hoverStyle;
        let originalStyle;
        if (hoverStyle) {
          originalStyle = el.style;
          el.style = hoverStyle;
        }
        brush(ctx, el, scope);
        if (hoverStyle) {
          el.style = originalStyle;
        }
      }
      if (ctx) {
        brushLoopFinalize(ctx, scope);
        ctx.restore();
      }
    }
    /**
     * @deprecated
     */
    getHoverLayer() {
      return this._ensureLayer(HOVER_LAYER_ZLEVEL);
    }
    /**
     * @deprecated
     */
    paintOne(ctx, el) {
      brushSingle(ctx, el, this.dpr);
    }
    _paintList(list, prevList, redrawId) {
      if (this._redrawId !== redrawId) {
        return;
      }
      const finished = this._doPaintList(list, prevList);
      if (this._needsManuallyCompositing) {
        this._compositeManually();
      }
      if (!finished) {
        const self2 = this;
        requestAnimationFrame_default(function() {
          self2._paintList(list, prevList, redrawId);
        });
      } else {
        eachLayer(this._i, function(layer) {
          layer.afterBrush && layer.afterBrush();
        }, EACH_LAYER_BUILTIN_NOT_HOVER);
        this._paintHoverList(list);
      }
    }
    _compositeManually() {
      const ctx = this._ensureLayer(CANVAS_ZLEVEL).ctx;
      const width = this._domRoot.width;
      const height = this._domRoot.height;
      ctx.clearRect(0, 0, width, height);
      eachLayer(this._i, function(layer) {
        if (layer.virtual) {
          ctx.drawImage(layer.dom, 0, 0, width, height);
        }
      }, EACH_LAYER_BUILTIN);
    }
    _doPaintList(list, prevList) {
      const painter = this;
      let finished = true;
      eachLayer(this._i, function(layer) {
        let needDraw = false;
        eachCursorInLayer(layer, function(cursor) {
          if (cursor.drawIdx < cursor.endIdx || cursor.notClearIdx >= 0) {
            needDraw = true;
          }
        });
        if (!needDraw && !layer.__dirty) {
          return;
        }
        let dirtyRect = painter._opts.useDirtyRect && !isIncrementalLayer(layer);
        if (layer.zlevel2 === ZLEVEL2_HTML) {
          const bounds = layer.getElementRange();
          const count = bounds.endIdx - bounds.startIdx;
          const moved = layer.__htmlX || layer.__htmlY;
          const first = painter._i.layerStack[0];
          const hasBackground = painter._backgroundColor && first.zl === layer.zlevel && first.zl2 === layer.zlevel2;
          if (painter._htmlText && count && count === layer.__htmlCount && painter._opts.htmlText.cache && !layer.motionBlur && !layer.clearColor && !layer.__firstTimePaint && !hasBackground && painter._htmlText.translate(layer, list, prevList, bounds.startIdx, bounds.endIdx)) {
            layer.__dirty = false;
            eachCursorInLayer(layer, function(cursor) {
              cursor.drawIdx = cursor.endIdx;
            });
            return;
          }
          layer.translateHTML(0, 0);
          dirtyRect = !layer.__firstTimePaint && !moved && count === layer.__htmlCount && layer.__htmlDirty > 0 && layer.__htmlDirty * 4 < count && !layer.motionBlur;
          layer.__htmlCount = count;
          if (!dirtyRect) {
            layer.__firstTimePaint = false;
          }
          if (painter._htmlText && count && painter._opts.htmlText.cache === "bitmap" && !layer.motionBlur && painter._htmlText.prepareAtlas(layer.ctx, list, bounds.startIdx, bounds.endIdx, layer.dpr)) {
            dirtyRect = false;
          }
        }
        const repaintRects = dirtyRect ? layer.createRepaintRects(list, prevList, painter._width, painter._height) : null;
        const firstLayerKey = painter._i.layerStack[0];
        let contentRetained = true;
        if (layer.__dirty) {
          contentRetained = false;
          layer.__dirty = false;
          const clearColor = layer.zlevel === firstLayerKey.zl && layer.zlevel2 === firstLayerKey.zl2 ? painter._backgroundColor : null;
          layer.clear(false, clearColor, repaintRects);
        }
        eachCursorInLayer(layer, function(cursor) {
          const cursorFinished = painter._paintPerCursor(
            layer,
            cursor,
            list,
            repaintRects,
            contentRetained
          );
          finished = finished && cursorFinished;
        });
      }, EACH_LAYER_BUILTIN_NOT_HOVER);
      if (env_default.wxa) {
        eachLayer(this._i, function(layer) {
          if (layer && layer.ctx && layer.ctx.draw) {
            layer.ctx.draw();
          }
        });
      }
      return finished;
    }
    _paintPerCursor(layer, layerCursor, list, repaintRects, contentRetained) {
      const ctx = layer.ctx;
      if (repaintRects) {
        if (!repaintRects.length) {
          layerCursor.drawIdx = layerCursor.endIdx;
        } else {
          const dpr = this.dpr;
          const drawIdx = layerCursor.drawIdx;
          for (let r = 0; r < repaintRects.length; ++r) {
            layerCursor.drawIdx = drawIdx;
            const rect = repaintRects[r];
            ctx.save();
            ctx.beginPath();
            ctx.rect(
              rect.x * dpr,
              rect.y * dpr,
              rect.width * dpr,
              rect.height * dpr
            );
            ctx.clip();
            this._paintPerCursorInRect(layer, layerCursor, list, rect, contentRetained);
            ctx.restore();
          }
        }
      } else {
        ctx.save();
        this._paintPerCursorInRect(layer, layerCursor, list, null, contentRetained);
        ctx.restore();
      }
      return layerCursor.drawIdx >= layerCursor.endIdx;
    }
    _paintPerCursorInRect(layer, layerCursor, list, repaintRect, contentRetained) {
      const dpr = this.dpr;
      const scope = {
        inHover: false,
        allClipped: false,
        prevEl: null,
        viewWidth: this._width,
        viewHeight: this._height,
        htmlPainter: this,
        dpr,
        beforeBrushParam: { contentRetained, dpr }
      };
      const ctx = layer.ctx;
      const useTimer = isIncrementalLayer(layer);
      const startTime = useTimer && platformApi.getTime();
      const drawIdxBegin = layerCursor.drawIdx;
      const notClearIdx = layerCursor.notClearIdx;
      let idx = notClearIdx >= 0 ? Math.min(notClearIdx, drawIdxBegin) : drawIdxBegin;
      for (; idx < layerCursor.endIdx; idx++) {
        const el = list[idx];
        if (idx < drawIdxBegin && !el.notClear) {
          continue;
        }
        if (el.__inHover) {
          this._hoverLayerDirty = HOVER_LAYER_DIRTY_REPAINT;
        }
        if (repaintRect != null) {
          const paintRect = el.getPaintRect();
          if (paintRect && paintRect.intersect(repaintRect)) {
            brush(ctx, el, scope);
            el.setPrevPaintRect(paintRect);
          }
        } else {
          if ((this._opts.useDirtyRect || layer.zlevel2 === ZLEVEL2_HTML) && !useTimer) {
            el.setPrevPaintRect(el.getPaintRect());
          }
          brush(ctx, el, scope);
        }
        if (useTimer) {
          const dTime = platformApi.getTime() - startTime;
          if (dTime > 15) {
            idx++;
            break;
          }
        }
      }
      brushLoopFinalize(ctx, scope);
      layerCursor.drawIdx = Math.max(idx, drawIdxBegin);
    }
    /**
     * FIXME:
     *  Currently layer remove or reuse in different zlevel is not supported due to
     *  the external link.
     *
     * Obtain a layer; create one if not exist.
     *
     * Keep backward compatibile - this method may be called from outside of zrender.
     * i.e., get a webGL layer, or built-in layer in some special cases.
     *
     * A virtual layer can be used in _singleCanvas case.
     * A virtual layer can also be a WebGL layer and assigned to a ZRImage element
     * But it still under management of zrender.
     */
    getLayer(zlevel, virtual) {
      return this._ensureLayer(zlevel, 0, virtual);
    }
    /**
     * Obtain a layer; create one if not exist.
     */
    _ensureLayer(zlevel, zlevel2, virtual) {
      zlevel2 = zlevel2 || 0;
      const singleCanvas = this._singleCanvas;
      if (singleCanvas && !this._needsManuallyCompositing) {
        zlevel = CANVAS_ZLEVEL;
        zlevel2 = 0;
      }
      let layer = ensureLayerListInZLevel(this._i, zlevel)[zlevel2];
      if (!layer) {
        layer = createBuiltinLayer("zr_" + zlevel + "." + zlevel2, this, zlevel, zlevel2);
        if (this._layerConfig[zlevel]) {
          merge(layer, this._layerConfig[zlevel], true);
        }
        if (virtual || singleCanvas && zlevel !== CANVAS_ZLEVEL) {
          layer.virtual = true;
        }
        this._insertLayer(layer, zlevel, zlevel2, false);
        const htmlLayer = zlevel2 === ZLEVEL2_HTML;
        layer.initContext(htmlLayer && this._opts.htmlText.willReadFrequently);
        if (htmlLayer) {
          layer.dom.style.pointerEvents = "none";
          layer.dom.setAttribute("data-zr-html-layer", "");
        }
        if (htmlLayer && this._opts.htmlText.cache) {
          this._domRoot.style.overflow = "clip";
          layer.dom.style.willChange = "transform";
        }
      }
      return layer;
    }
    /**
     * Keep backward compatibile - this method may be called from outside of zrender.
     * e.g., insert a webGL layer by echarts-gl.
     */
    insertLayer(zlevel, layer) {
      this._insertLayer(layer, zlevel, 0, false);
    }
    _insertLayer(layer, zlevel, zlevel2, suppressDOMInsert) {
      const internal = this._i;
      const layersMap = internal.layers;
      const layerStack = internal.layerStack;
      const domRoot = this._domRoot;
      let prevLayer = null;
      if (layersMap[zlevel] && layersMap[zlevel][zlevel2]) {
        if (false) {
          logError("ZLevel " + zlevel + "." + zlevel2 + " has been used already");
        }
        return;
      }
      if (!isLayerValid(layer)) {
        if (false) {
          logError("Layer of zlevel " + zlevel + " is not valid");
        }
        return;
      }
      const len2 = layerStack.length;
      let i = 0;
      while (i < len2 && (layerStack[i].zl < zlevel || layerStack[i].zl === zlevel && layerStack[i].zl2 < zlevel2)) {
        i++;
      }
      if (i > 0) {
        prevLayer = ensureLayerListInZLevel(internal, layerStack[i - 1].zl)[layerStack[i - 1].zl2];
      }
      layerStack.splice(i, 0, { zl: zlevel, zl2: zlevel2 });
      ensureLayerListInZLevel(internal, zlevel)[zlevel2] = layer;
      if (!suppressDOMInsert && !layer.virtual) {
        if (prevLayer) {
          const prevDom = prevLayer.dom;
          if (prevDom.nextSibling) {
            domRoot.insertBefore(
              layer.dom,
              prevDom.nextSibling
            );
          } else {
            domRoot.appendChild(layer.dom);
          }
        } else {
          if (domRoot.firstChild) {
            domRoot.insertBefore(layer.dom, domRoot.firstChild);
          } else {
            domRoot.appendChild(layer.dom);
          }
        }
      }
      layer.painter || (layer.painter = this);
    }
    /**
     * @deprecated
     */
    eachLayer(cb, context) {
      return eachLayer(this._i, function(layer, zlevel) {
        cb.call(context, layer, zlevel);
      });
    }
    /**
     * @deprecated
     * FIXME: built-in layer should not be exposed.
     *
     * Iterate each built-in layer (including hover layer)
     */
    eachBuiltinLayer(cb, context) {
      return eachLayer(this._i, function(layer, zlevel) {
        cb.call(context, layer, zlevel);
      }, EACH_LAYER_BUILTIN);
    }
    /**
     * Iterate each other layer except built-in layer
     * e.g., get webGL layers by echarts-gl.
     */
    eachOtherLayer(cb, context) {
      return eachLayer(this._i, function(layer, zlevel) {
        cb.call(context, layer, zlevel);
      }, EACH_LAYER_NOT_BUILTIN);
    }
    /**
     * @deprecated
     * NOTICE: Only for debugging or testing.
     */
    getLayers() {
      const layers = {};
      eachLayer(this._i, function(layer, zlevel, zlevel2) {
        layers[layer.id] = layer;
      });
      return layers;
    }
    /**
     * @tutorial [CANVAS_INCREMENTAL_LAYER_USE_CASES]
     *  Two use patterns are covered per incremental layer:
     *  [CANVAS_INCREMENTAL_CASE_SINGLE_ELEMENT]
     *    An single incremental element with a customized `buildPath`, using `Displayable['notClear']`
     *    to retain the rendered content.
     *  [CANVAS_INCREMENTAL_CASE_MULTIPLE_ELEMENTS]
     *    A run of consecutive incremental elements, progressively drawing per frame in `_paintList`. This
     *    is not an optimal approach for rendering due to the increasing cost of updating and sorting
     *    `displayList`. However, it support varying styles and can balance the cost between rendering and
     *    hit testing during hover (which may degrade with excessive points in single shape).
     *  Notice, these two patterns can exist simultaneously in the same incremental layer.
     *
     * @tutorial [CANVAS_LAYER_STACKING]
     *  - An `Layer` instance represents a physical layer, typically a HTML Canvas.
     *  - Each `zlevel` will be splitted to 2 or 3 physical layers if incremental elements occur,
     *    designated by `zlevel2`. A full version can be like this:
     *      [[ layer_hover         zlevel:100000                                          ]]
     *      [[ layer_normal_above  zlevel:0, zlevel2:2  (normal el after incremental el)  ]]
     *      [[ layer_incremental   zlevel:0, zlevel2:1  (incremental el)                  ]]
     *      [[ layer_normal_below  zlevel:0, zlevel2:0  (normal el before incremental el) ]]
     *    (But layer_normal_below may be omitted if not needed.)
     *  - Physical layers (HTML Canvas) should not be created excessively, therefore, within a single
     *    `zlevel`, multiple runs of incremental elements share one physical layer (i.e., `zlevel2: 1`).
     *  - Theoretically, a physical layer can switch bettween incremental or non-incremental. But currently
     *    we do not support it.
     *  - [LIMITED_TO_3_CANVAS_LAYERS_PER_ZLEVEL]
     *    Up to 3 normal/incremental layers per zlevel. The opt-in HTML suffix uses one
     *    additional physical layer without changing display order.
     *    If two runs of consecutive incremental elements are separated by some normal elements, those normal
     *    elements are painted on `zlevel: 2`, and all incremental elements are painted on `zlevel: 1`,
     *    regardless of `el.z` and `el.z2` settings.
     *    Users can explicitly specify a higher `zlevel` to allow more incremental layers to be created.
     *  - NOTE: Elements do not necessarily have different z or z2 - even if all z or z2 are 0, z-order is
     *    determined by `add(el)` order.
     *
     * @tutorial [DISPLAY_LIST_SORTING_AND_LAYERING]
     *  Currently there are 5 parameters to determine the layer and z-order for each element:
     *      <zlevel, zlevel2, incremental(LayerDrawCursor), z, z2>
     *  Only `zlevel`, `z` and `z2` are user specified.
     *  The `displayList` is sorted only by `zlevel`, `z` and `z2`.
     *  A <`zlevel`, `zlevel2`> pair determines a layer.
     *  A `incremental(LayerDrawCursor)` acts like a "soft layer", representing a run of consecutive
     *  incremental elements. Multiple `LayerDrawCursor`s share one layer.
     *  Users must use different `el.incremental` (a number) to distinguish different runs of consecutive
     *  incremental elements. And each `el.incremental` has its exclusive `LayerDrawCursor`. Take echarts
     *  as an example: if there are multiple "series" requiring incremental, e.g., a bar series and a
     *  candlestick series in a Cartesian, and their zlevel/z/z2 are typicall the same.
     *  See CANVAS_LAYER_SAMPLE_CASE_3 for more details.
     *
     * Consider sample cases below to check the implementation:
     *  - [CANVAS_LAYER_SAMPLE_CASE_1]:
     *    `zlevel:5` is explicitly specified by users.
     *    `zlevel:0` is the default.
     *      [[ layer_hover           zlevel:100000       ]]
     *      [[ layer_normal_above_2  zlevel:5, zlevel2:2 ]]
     *      [[ layer_incremental_2   zlevel:5, zlevel2:1 ]]
     *      [[ layer_normal_below_2  zlevel:5, zlevel2:0 ]]
     *      [[ layer_normal_above_1  zlevel:0, zlevel2:2 ]]
     *      [[ layer_incremental_1   zlevel:0, zlevel2:1 ]]
     *      [[ layer_normal_below_1  zlevel:0, zlevel2:0 ]]
     *  - [CANVAS_LAYER_SAMPLE_CASE_2]:
     *    No elements are before incremental elements.
     *      [[ layer_hover         zlevel: 100000      ]]
     *      [[ layer_normal_above  zlevel:0, zlevel2:2 ]]
     *      [[ layer_incremental   zlevel:0, zlevel2:1 ]]
     *  - [CANVAS_LAYER_SAMPLE_CASE_3]:
     *    Multiple runs of consecutive incremental elements, may (or not) be separated by some normal elements.
     *    Suppose a sorted `displayList` is:
     *      `[{a_nor}, {b_inc:7}, {c_inc:7}, {d_nor}, {e_inc:9}, {f_inc:9}, {g_nor}]`.
     *    Then both incremental:7 and incremental:9 have new elements added.
     *    The sorted `displayList` become:
     *      `[{a_nor}, {b_inc:7}, {c_inc:7}, {m_inc:7}, {d_nor}, {e_inc:9}, {f_inc:9}, {n_inc:9}, {g_nor}]`.
     *    The order can not match the original `displayList` - new elements are inserted in the middle rather
     *    than at the end. Therefore, multiple `layerDrawCursor`s are introduced to manage the pointers separately,
     *    enabling them to share one physical layer.
     *    They are arranged into layers like this:
     *      [[ layer_hover         zlevel:100000                                                         ]]
     *      [[ layer_normal_above  zlevel:0, zlevel2:2 layerDrawCursor:0 {d_nor}, {g_nor}                ]]
     *      [[ layer_incremental   zlevel:0, zlevel2:1 layerDrawCursor:9 {e_inc:9}, {f_inc:9} {n_inc:9}  ]]
     *      [[                                         layerDrawCursor:7 {b_inc:7}, {c_inc:7} {m_inc:7}  ]]
     *      [[ layer_normal_below  zlevel:0, zlevel2:0 layerDrawCursor:0 {a_nor}                         ]]
     *
     * @tutorial [CANVAS_LAYER_DIRTY_RULES]:
     *  Only dirty layer will be cleared and repaint later. `layer.__dirty` is set by:
     *  - REDRAW_BIT of every element. [CANVAS_LAYER_DIRTY_BY_REDRAW_BIT]
     *    For normal layers, currently REDRAW_BIT is the only reliable way to make sure repainting, since
     *    reorder is not checked. So we conservatively always dirty the layers if any REDRAW_BIT occur.
     *    For incremental layers, we aggressively dirty the layer only if drawn elements have REDRAW_BIT,
     *    since redorder of incremental elements hardly occurs.
     *  - Mismatching of `layerDrawCursor.first` and `layerDrawCursor.endIdx`.
     *    [CANVAS_LAYER_CONTENT_RETAINED]:
     *      This strategy is mainly required by progressive rendering, where typicall new elements are
     *      appended, and repaint from the start per frame should be prevented. Otherwise, increasing
     *      draw calls can significantly block rendering. Additionally, If displayList indices of incremental
     *      elements are changed due to preceding elements of other layers, the drawing should not be restarted.
     *      Therefore, we record the first element to shift indices for this case.
     *    [CANVAS_LAYER_FAIL_TO_DIRTY_IF_ONLY_REORDER]:
     *      This strategy has also been applied to normal layers to prevent them from repainting in progressive
     *      frames. Upstream applications should remain the order of elements unchanged if no REDRAW_BIT is
     *      set - no checking for this currently. Otherwise, layers fail to dirty unexpectedly.
     *      Take echarts as an example, consider common patterns: "remove some elements", "modify z/z2 typically
     *      via useState", "clear and recreate all elements per user interaction", "reuse elements if possible
     *      but update attributes and styles per user interaction". Layer dirty can be triggered. If bad cases
     *      occur, more mechanism can be introduced (e.g., record el ids in layerDrawCursor for checking).
     *
     * PENDING:
     *  - [PENDING_SEPARATE_DISPLAY_LIST]:
     *    In CANVAS_INCREMENTAL_CASE_MULTIPLE_ELEMENTS, displayList sorting and `_updateAndAddDisplayable` will be
     *    executed per frame and significantly consume time in high element counts (indicatively, 1e6 in
     *    certain environments). Perhaps displayList can be separated by Layer or by LayerDrawCursor,
     *    and perform targeted optimization - omitting unnecessary sorting and `update()`.
     *  - Also sort displayList by `el.incremental` to automatically ensure consecutive?
     *    Currently, the contiguity can only be ensured by the order of `add()` call.
     */
    _updateLayerStatus(list, paintAll) {
      const painter = this;
      if (painter._singleCanvas) {
        for (let i = 1; i < list.length; i++) {
          const el = list[i];
          if (el.zlevel !== list[i - 1].zlevel || el.incremental) {
            painter._needsManuallyCompositing = true;
            break;
          }
        }
      }
      eachLayer(painter._i, function(layer) {
        layer.__dirty = false;
        layer.__htmlDirty = 0;
        if (paintAll && layer.zlevel2 === ZLEVEL2_HTML) {
          layer.setUnpainted();
        }
        eachCursorInLayer(layer, function(cursor) {
          cursor.used = false;
          cursor.endIdxNew = 0;
          cursor.notClearIdx = -1;
        });
      }, EACH_LAYER_BUILTIN_NOT_HOVER);
      let prevZLevel;
      let currLayer = null;
      let currCursor = null;
      let aboveIncrementalInCurrZLevel = false;
      const html = painter._opts.htmlText;
      const separate = !painter._singleCanvas && html && (html.separateLayer || html.willReadFrequently || html.cache);
      let htmlStart = list.length;
      let htmlEnd = 0;
      for (let idx = 0, len2 = list.length; idx < len2; idx++) {
        const el = list[idx];
        const zlevel = el.zlevel;
        const elIncremental = el.incremental;
        let zlevel2;
        if (prevZLevel !== zlevel) {
          prevZLevel = zlevel;
          aboveIncrementalInCurrZLevel = false;
        }
        if (separate && idx >= htmlEnd && el instanceof HTMLText_default) {
          htmlEnd = idx + 1;
          while (htmlEnd < len2 && list[htmlEnd].zlevel === zlevel) {
            htmlEnd++;
          }
          htmlStart = htmlEnd;
          while (htmlStart > idx && list[htmlStart - 1] instanceof HTMLText_default && !list[htmlStart - 1].incremental) {
            htmlStart--;
          }
        }
        if (idx >= htmlStart && idx < htmlEnd) {
          zlevel2 = ZLEVEL2_HTML;
        } else if (elIncremental) {
          aboveIncrementalInCurrZLevel = true;
          zlevel2 = ZLEVEL2_INCREMENTAL;
        } else {
          zlevel2 = aboveIncrementalInCurrZLevel ? ZLEVEL2_NORMAL_ABOVE : ZLEVEL2_NORMAL_BELOW;
        }
        if (!currLayer || zlevel !== currLayer.zlevel || zlevel2 !== currLayer.zlevel2) {
          currLayer = painter._ensureLayer(zlevel, zlevel2);
          currCursor = null;
          if (!currLayer.__builtin__) {
            logError("ZLevel " + zlevel + " has been used by unknown layer " + currLayer.id);
            continue;
          }
        }
        if (!currCursor || elIncremental !== currCursor.key) {
          currCursor = ensureLayerDrawCursor(currLayer, elIncremental);
          if (!currCursor.used) {
            currCursor.used = true;
            if (!paintAll && currCursor.first === el.id) {
              const idxShift = idx - currCursor.startIdx;
              currCursor.startIdx = idx;
              currCursor.drawIdx += idxShift;
              currCursor.endIdx += idxShift;
            } else {
              currLayer.__dirty = true;
              currCursor.first = el.id;
              currCursor.startIdx = currCursor.drawIdx = idx;
              currCursor.endIdx = idx + 1;
            }
          }
        }
        currCursor.endIdxNew = idx + 1;
        if (el.__dirty & REDRAW_BIT && !el.__inHover) {
          if (zlevel2 === ZLEVEL2_HTML) {
            currLayer.__htmlDirty++;
          }
          if (!elIncremental || !el.notClear && idx < currCursor.drawIdx) {
            currLayer.__dirty = true;
          }
          if (elIncremental && el.notClear && currCursor.notClearIdx < 0) {
            currCursor.notClearIdx = idx;
          }
        }
      }
      eachLayer(painter._i, function(layer) {
        const cursorStack = layer.__cursorStack;
        const cursors = layer.__cursors;
        for (let i = cursorStack.length - 1; i >= 0; i--) {
          const cursor = cursors.get(cursorStack[i]);
          if (!cursor.used) {
            layer.__dirty = true;
            cursors.removeKey(cursorStack[i]);
            cursorStack.splice(i, 1);
          } else {
            const endIdxNew = cursor.endIdxNew;
            if (isIncrementalLayer(layer) ? endIdxNew < cursor.drawIdx : (
              // See CANVAS_LAYER_FAIL_TO_DIRTY_IF_ONLY_REORDER
              endIdxNew !== cursor.endIdx || !endIdxNew || list[endIdxNew - 1].id !== cursor.last
            )) {
              layer.__dirty = true;
            }
            cursor.endIdx = cursor.endIdxNew;
            cursor.last = endIdxNew ? list[endIdxNew - 1].id : NaN;
          }
        }
        if (layer.__dirty) {
          eachCursorInLayer(layer, function(cursor) {
            cursor.drawIdx = cursor.startIdx;
          });
          if (painter._hoverLayerDirty === HOVER_LAYER_DIRTY_NO) {
            painter._hoverLayerDirty = HOVER_LAYER_DIRTY_REPAINT_IF_EXISTING;
          }
        }
      }, EACH_LAYER_BUILTIN_NOT_HOVER);
    }
    clear() {
      this._htmlText && this._htmlText.clear();
      this._prevDisplayList = [];
      eachLayer(this._i, function(layer) {
        if (layer.zlevel2 === ZLEVEL2_HTML) {
          layer.translateHTML(0, 0);
          layer.__htmlCount = 0;
        }
        layer.clear();
        resetLayerDrawCursors(layer);
      }, EACH_LAYER_BUILTIN);
      return this;
    }
    setBackgroundColor(backgroundColor) {
      this._backgroundColor = backgroundColor;
      eachLayer(this._i, function(layer) {
        layer.setUnpainted();
      });
    }
    configLayer(zlevel, config) {
      if (config) {
        const layerConfig = this._layerConfig;
        if (!layerConfig[zlevel]) {
          layerConfig[zlevel] = config;
        } else {
          merge(layerConfig[zlevel], config, true);
        }
        eachLayer(this._i, function(layer, zlevel2) {
          merge(layer, layerConfig[zlevel2], true);
        });
      }
    }
    /**
     * Delete all layers of the specified zlevel.
     * e.g., delete a webGL layer by echarts-gl.
     */
    delLayer(zlevel) {
      const layerStack = this._i.layerStack;
      const layersMap = this._i.layers;
      for (let i = layerStack.length - 1; i >= 0; i--) {
        const key = layerStack[i];
        if (key.zl === zlevel) {
          const layer = layersMap[zlevel][key.zl2];
          if (layer.__builtin__) {
            continue;
          }
          layerStack.splice(i, 1);
          layersMap[zlevel][key.zl2] = void 0;
          if (!layer.virtual) {
            const parentNode2 = layer.dom.parentNode;
            parentNode2 && parentNode2.removeChild(layer.dom);
          }
        }
      }
    }
    /**
     * If a parameter is not specified, recalculate it from the original `opts` passed to
     * the constructor.
     * Omitting certain or all parameters allows zrender to automatically adapt
     * to the current values of DOM container size or DPR.
     */
    resize(width, height, devicePixelRatio) {
      const opts = this._opts;
      const root = this.root;
      const domRoot = this._domRoot;
      const isSingleCanvas = this._singleCanvas;
      if (devicePixelRatio != null) {
        opts.devicePixelRatio = devicePixelRatio;
      }
      devicePixelRatio = getDPR(opts);
      function setToOpts(width2, height2) {
        width2 != null && (opts.width = width2);
        height2 != null && (opts.height = height2);
      }
      let wNum;
      let hNum;
      if (isSingleCanvas) {
        if (isGetSizeWHNumeric(opts, 0) && isGetSizeWHNumeric(opts, 1)) {
          setToOpts(width, height);
          wNum = getSizeForSingleCanvas(null, 0, opts);
          hNum = getSizeForSingleCanvas(null, 1, opts);
        } else {
          wNum = this._width;
          hNum = this._height;
        }
      } else {
        setToOpts(width, height);
        domRoot.style.display = "none";
        wNum = getSize(root, 0, opts);
        hNum = getSize(root, 1, opts);
        domRoot.style.display = "";
      }
      const anythingChanged = this._width !== wNum || this._height !== hNum || devicePixelRatio !== this.dpr;
      if (this._htmlText && devicePixelRatio !== this.dpr && opts.htmlText && opts.htmlText.cache === "bitmap") {
        this._htmlText.invalidateAtlases();
      }
      this._width = wNum;
      this._height = hNum;
      this.dpr = devicePixelRatio;
      if (anythingChanged) {
        if (isSingleCanvas) {
          this._ensureLayer(CANVAS_ZLEVEL).resize(wNum, hNum, devicePixelRatio);
        } else {
          domRoot.style.width = wNum + "px";
          domRoot.style.height = hNum + "px";
          eachLayer(this._i, function(layer) {
            layer.resize(wNum, hNum, devicePixelRatio);
          });
        }
        this.refresh({ paintAll: true });
      }
      return this;
    }
    /**
     * @deprecated
     */
    clearLayer(zlevel) {
      each(this._i.layers[zlevel], function(layer) {
        if (layer && !layer.__builtin__) {
          layer.clear();
        }
      });
    }
    dispose() {
      this._htmlText && this._htmlText.clear();
      this.root.innerHTML = "";
      this.root = this.storage = this._domRoot = this._i = null;
    }
    /**
     * Get canvas which has all thing rendered
     */
    getRenderedCanvas(opts) {
      opts = opts || {};
      if (this._singleCanvas && !this._compositeManually) {
        return this._i.layers[CANVAS_ZLEVEL][0].dom;
      }
      const dpr = opts.pixelRatio || this.dpr;
      const imageLayer = new Layer("image", this, dpr);
      imageLayer.initContext();
      imageLayer.clear(false, opts.backgroundColor || this._backgroundColor);
      const ctx = imageLayer.ctx;
      if (opts.pixelRatio <= this.dpr || this._htmlText && this._htmlText.isActive()) {
        this.refresh();
        const width = imageLayer.dom.width;
        const height = imageLayer.dom.height;
        eachLayer(this._i, function(layer) {
          if (layer.__builtin__) {
            const dx = (layer.__htmlX || 0) * imageLayer.dpr;
            const dy = (layer.__htmlY || 0) * imageLayer.dpr;
            ctx.drawImage(layer.dom, dx, dy, width, height);
          } else if (layer.renderToCanvas) {
            ctx.save();
            layer.renderToCanvas(ctx);
            ctx.restore();
          }
        });
      } else {
        const scope = {
          inHover: false,
          viewWidth: this._width,
          viewHeight: this._height,
          dpr,
          beforeBrushParam: { dpr }
        };
        const displayList = this.storage.getDisplayList(true);
        for (let i = 0, len2 = displayList.length; i < len2; i++) {
          const el = displayList[i];
          brush(ctx, el, scope);
        }
        brushLoopFinalize(ctx, scope);
      }
      return imageLayer.dom;
    }
    getWidth() {
      return this._width;
    }
    getHeight() {
      return this._height;
    }
  };

  // ../../../zrender/src/svg/SVGPathRebuilder.ts
  var mathSin5 = Math.sin;
  var mathCos5 = Math.cos;
  var PI7 = Math.PI;
  var PI27 = Math.PI * 2;
  var degree = 180 / PI7;
  var SVGPathRebuilder = class {
    reset(precision) {
      this._start = true;
      this._d = [];
      this._str = "";
      this._p = Math.pow(10, precision || 4);
    }
    moveTo(x, y) {
      this._add("M", x, y);
    }
    lineTo(x, y) {
      this._add("L", x, y);
    }
    bezierCurveTo(x, y, x2, y2, x3, y3) {
      this._add("C", x, y, x2, y2, x3, y3);
    }
    quadraticCurveTo(x, y, x2, y2) {
      this._add("Q", x, y, x2, y2);
    }
    arc(cx, cy, r, startAngle, endAngle, anticlockwise) {
      this.ellipse(cx, cy, r, r, 0, startAngle, endAngle, anticlockwise);
    }
    ellipse(cx, cy, rx, ry, psi, startAngle, endAngle, anticlockwise) {
      let dTheta = endAngle - startAngle;
      const clockwise = !anticlockwise;
      const dThetaPositive = Math.abs(dTheta);
      const isCircle = isAroundZero2(dThetaPositive - PI27) || (clockwise ? dTheta >= PI27 : -dTheta >= PI27);
      const unifiedTheta = dTheta > 0 ? dTheta % PI27 : dTheta % PI27 + PI27;
      let large = false;
      if (isCircle) {
        large = true;
      } else if (isAroundZero2(dThetaPositive)) {
        large = false;
      } else {
        large = unifiedTheta >= PI7 === !!clockwise;
      }
      const x0 = cx + rx * mathCos5(startAngle);
      const y0 = cy + ry * mathSin5(startAngle);
      if (this._start) {
        this._add("M", x0, y0);
      }
      const xRot = Math.round(psi * degree);
      if (isCircle) {
        const p = 1 / this._p;
        const dTheta2 = (clockwise ? 1 : -1) * (PI27 - p);
        this._add(
          "A",
          rx,
          ry,
          xRot,
          1,
          +clockwise,
          cx + rx * mathCos5(startAngle + dTheta2),
          cy + ry * mathSin5(startAngle + dTheta2)
        );
        if (p > 0.01) {
          this._add("A", rx, ry, xRot, 0, +clockwise, x0, y0);
        }
      } else {
        const x = cx + rx * mathCos5(endAngle);
        const y = cy + ry * mathSin5(endAngle);
        this._add("A", rx, ry, xRot, +large, +clockwise, x, y);
      }
    }
    rect(x, y, w, h) {
      this._add("M", x, y);
      this._add("l", w, 0);
      this._add("l", 0, h);
      this._add("l", -w, 0);
      this._add("Z");
    }
    closePath() {
      if (this._d.length > 0) {
        this._add("Z");
      }
    }
    _add(cmd, a, b, c, d, e2, f, g, h) {
      const vals = [];
      const p = this._p;
      for (let i = 1; i < arguments.length; i++) {
        const val = arguments[i];
        if (isNaN(val)) {
          this._invalid = true;
          return;
        }
        vals.push(Math.round(val * p) / p);
      }
      this._d.push(cmd + vals.join(" "));
      this._start = cmd === "Z";
    }
    generateStr() {
      this._str = this._invalid ? "" : this._d.join("");
      this._d = [];
    }
    getStr() {
      return this._str;
    }
  };

  // ../../../zrender/src/svg/mapStyleToAttrs.ts
  var NONE = "none";
  var mathRound2 = Math.round;
  function pathHasFill(style) {
    const fill = style.fill;
    return fill != null && fill !== NONE;
  }
  function pathHasStroke(style) {
    const stroke = style.stroke;
    return stroke != null && stroke !== NONE;
  }
  var strokeProps = ["lineCap", "miterLimit", "lineJoin"];
  var svgStrokeProps = map(strokeProps, (prop) => `stroke-${prop.toLowerCase()}`);
  function mapStyleToAttrs(updateAttr, style, el, forceUpdate) {
    const opacity = style.opacity == null ? 1 : style.opacity;
    if (el instanceof Image_default) {
      updateAttr("opacity", opacity);
      return;
    }
    if (pathHasFill(style)) {
      const fill = normalizeColor(style.fill);
      updateAttr("fill", fill.color);
      const fillOpacity = style.fillOpacity != null ? style.fillOpacity * fill.opacity * opacity : fill.opacity * opacity;
      if (forceUpdate || fillOpacity < 1) {
        updateAttr("fill-opacity", fillOpacity);
      }
    } else {
      updateAttr("fill", NONE);
    }
    if (pathHasStroke(style)) {
      const stroke = normalizeColor(style.stroke);
      updateAttr("stroke", stroke.color);
      const strokeScale = style.strokeNoScale ? el.getLineScale() : 1;
      const strokeWidth = strokeScale ? (style.lineWidth || 0) / strokeScale : 0;
      const strokeOpacity = style.strokeOpacity != null ? style.strokeOpacity * stroke.opacity * opacity : stroke.opacity * opacity;
      const strokeFirst = style.strokeFirst;
      if (forceUpdate || strokeWidth !== 1) {
        updateAttr("stroke-width", strokeWidth);
      }
      if (forceUpdate || strokeFirst) {
        updateAttr("paint-order", strokeFirst ? "stroke" : "fill");
      }
      if (forceUpdate || strokeOpacity < 1) {
        updateAttr("stroke-opacity", strokeOpacity);
      }
      if (style.lineDash) {
        let [lineDash, lineDashOffset] = getLineDash(el);
        if (lineDash) {
          lineDashOffset = mathRound2(lineDashOffset || 0);
          updateAttr("stroke-dasharray", lineDash.join(","));
          if (lineDashOffset || forceUpdate) {
            updateAttr("stroke-dashoffset", lineDashOffset);
          }
        }
      } else if (forceUpdate) {
        updateAttr("stroke-dasharray", NONE);
      }
      for (let i = 0; i < strokeProps.length; i++) {
        const propName = strokeProps[i];
        if (forceUpdate || style[propName] !== DEFAULT_PATH_STYLE[propName]) {
          const val = style[propName] || DEFAULT_PATH_STYLE[propName];
          val && updateAttr(svgStrokeProps[i], val);
        }
      }
    } else if (forceUpdate) {
      updateAttr("stroke", NONE);
    }
  }

  // ../../../zrender/src/svg/core.ts
  var SVGNS = "http://www.w3.org/2000/svg";
  var XLINKNS = "http://www.w3.org/1999/xlink";
  var XMLNS = "http://www.w3.org/2000/xmlns/";
  var XML_NAMESPACE = "http://www.w3.org/XML/1998/namespace";
  var META_DATA_PREFIX = "ecmeta_";
  function createElement(name) {
    return document.createElementNS(SVGNS, name);
  }
  function createVNode(tag, key, attrs, children, text) {
    return {
      tag,
      attrs: attrs || {},
      children,
      text,
      key
    };
  }
  function createElementOpen(name, attrs) {
    const attrsStr = [];
    if (attrs) {
      const keyList = keys(attrs);
      for (let i = 0; i < keyList.length; i++) {
        const key = keyList[i];
        const val = attrs[key];
        let part = key;
        if (val === false) {
          continue;
        } else if (val !== true && val != null) {
          part += `="${encodeHTML(val + "")}"`;
        }
        attrsStr.push(part);
      }
    }
    return `<${name} ${attrsStr.join(" ")}>`;
  }
  function createElementClose(name) {
    return `</${name}>`;
  }
  function vNodeToString(el, opts) {
    opts = opts || {};
    const S = opts.newline ? "\n" : "";
    function convertElToString(el2) {
      const { children, tag, attrs, text } = el2;
      return createElementOpen(tag, attrs) + (tag !== "style" ? encodeHTML(text) : text || "") + (children ? `${S}${map(children, (child) => convertElToString(child)).join(S)}${S}` : "") + createElementClose(tag);
    }
    return convertElToString(el);
  }
  function getCssString(selectorNodes, animationNodes, opts) {
    opts = opts || {};
    const S = opts.newline ? "\n" : "";
    const bracketBegin = ` {${S}`;
    const bracketEnd = `${S}}`;
    const selectors = map(keys(selectorNodes), (className) => {
      return className + bracketBegin + map(keys(selectorNodes[className]), (attrName) => {
        return `${attrName}:${selectorNodes[className][attrName]};`;
      }).join(S) + bracketEnd;
    }).join(S);
    const animations = map(keys(animationNodes), (animationName) => {
      return `@keyframes ${animationName}${bracketBegin}` + map(keys(animationNodes[animationName]), (percent) => {
        return percent + bracketBegin + map(keys(animationNodes[animationName][percent]), (attrName) => {
          let val = animationNodes[animationName][percent][attrName];
          if (attrName === "d") {
            val = `path("${val}")`;
          }
          return `${attrName}:${val};`;
        }).join(S) + bracketEnd;
      }).join(S) + bracketEnd;
    }).join(S);
    if (!selectors && !animations) {
      return "";
    }
    return ["<![CDATA[", selectors, animations, "]]>"].join(S);
  }
  function createBrushScope(zrId) {
    return {
      zrId,
      shadowCache: {},
      patternCache: {},
      gradientCache: {},
      clipPathCache: {},
      defs: {},
      cssNodes: {},
      cssAnims: {},
      cssStyleCache: {},
      cssAnimIdx: 0,
      shadowIdx: 0,
      gradientIdx: 0,
      patternIdx: 0,
      clipPathIdx: 0
    };
  }
  function createSVGVNode(width, height, children, useViewBox) {
    return createVNode(
      "svg",
      "root",
      {
        "width": width,
        "height": height,
        "xmlns": SVGNS,
        "xmlns:xlink": XLINKNS,
        "version": "1.1",
        "baseProfile": "full",
        "viewBox": useViewBox ? `0 0 ${width} ${height}` : false
      },
      children
    );
  }

  // ../../../zrender/src/svg/cssClassId.ts
  var cssClassIdx = 0;
  function getClassId() {
    return cssClassIdx++;
  }

  // ../../../zrender/src/svg/cssAnimation.ts
  var EASING_MAP = {
    // From https://easings.net/
    cubicIn: "0.32,0,0.67,0",
    cubicOut: "0.33,1,0.68,1",
    cubicInOut: "0.65,0,0.35,1",
    quadraticIn: "0.11,0,0.5,0",
    quadraticOut: "0.5,1,0.89,1",
    quadraticInOut: "0.45,0,0.55,1",
    quarticIn: "0.5,0,0.75,0",
    quarticOut: "0.25,1,0.5,1",
    quarticInOut: "0.76,0,0.24,1",
    quinticIn: "0.64,0,0.78,0",
    quinticOut: "0.22,1,0.36,1",
    quinticInOut: "0.83,0,0.17,1",
    sinusoidalIn: "0.12,0,0.39,0",
    sinusoidalOut: "0.61,1,0.88,1",
    sinusoidalInOut: "0.37,0,0.63,1",
    exponentialIn: "0.7,0,0.84,0",
    exponentialOut: "0.16,1,0.3,1",
    exponentialInOut: "0.87,0,0.13,1",
    circularIn: "0.55,0,1,0.45",
    circularOut: "0,0.55,0.45,1",
    circularInOut: "0.85,0,0.15,1"
    // TODO elastic, bounce
  };
  var transformOriginKey = "transform-origin";
  function buildPathString(el, kfShape, path) {
    const shape = extend({}, el.shape);
    extend(shape, kfShape);
    el.buildPath(path, shape);
    const svgPathBuilder = new SVGPathRebuilder();
    svgPathBuilder.reset(getPathPrecision(el));
    path.rebuildPath(svgPathBuilder, 1);
    svgPathBuilder.generateStr();
    return svgPathBuilder.getStr();
  }
  function setTransformOrigin(target, transform) {
    const { originX, originY } = transform;
    if (originX || originY) {
      target[transformOriginKey] = `${originX}px ${originY}px`;
    }
  }
  var ANIMATE_STYLE_MAP = {
    fill: "fill",
    opacity: "opacity",
    lineWidth: "stroke-width",
    lineDashOffset: "stroke-dashoffset"
    // TODO shadow is not supported.
  };
  function addAnimation(cssAnim, scope) {
    const animationName = scope.zrId + "-ani-" + scope.cssAnimIdx++;
    scope.cssAnims[animationName] = cssAnim;
    return animationName;
  }
  function createCompoundPathCSSAnimation(el, attrs, scope) {
    const paths = el.shape.paths;
    const composedAnim = {};
    let cssAnimationCfg;
    let cssAnimationName;
    each(paths, (path) => {
      const subScope = createBrushScope(scope.zrId);
      subScope.animation = true;
      createCSSAnimation(path, {}, subScope, true);
      const cssAnims = subScope.cssAnims;
      const cssNodes = subScope.cssNodes;
      const animNames = keys(cssAnims);
      const len2 = animNames.length;
      if (!len2) {
        return;
      }
      cssAnimationName = animNames[len2 - 1];
      const lastAnim = cssAnims[cssAnimationName];
      const lastAnimPercents = keys(lastAnim);
      for (let idx = 0; idx < lastAnimPercents.length; idx++) {
        const percent = lastAnimPercents[idx];
        const kf = lastAnim[percent];
        composedAnim[percent] = composedAnim[percent] || { d: "" };
        composedAnim[percent].d += kf.d || "";
      }
      const classNameList = keys(cssNodes);
      for (let idx = 0; idx < classNameList.length; idx++) {
        const val = cssNodes[classNameList[idx]].animation;
        if (val.indexOf(cssAnimationName) >= 0) {
          cssAnimationCfg = val;
        }
      }
    });
    if (!cssAnimationCfg) {
      return;
    }
    attrs.d = false;
    const animationName = addAnimation(composedAnim, scope);
    return cssAnimationCfg.replace(cssAnimationName, animationName);
  }
  function getEasingFunc(easing) {
    return isString(easing) && notProtoKey(easing) ? EASING_MAP[easing] ? `cubic-bezier(${EASING_MAP[easing]})` : createCubicEasingFunc(easing) ? easing : "" : "";
  }
  function createCSSAnimation(el, attrs, scope, onlyShape) {
    const animators = el.animators;
    const len2 = animators.length;
    const cssAnimations = [];
    if (el instanceof CompoundPath) {
      const animationCfg = createCompoundPathCSSAnimation(el, attrs, scope);
      if (animationCfg) {
        cssAnimations.push(animationCfg);
      } else if (!len2) {
        return;
      }
    } else if (!len2) {
      return;
    }
    const groupAnimators = createObject();
    for (let i = 0; i < len2; i++) {
      const animator = animators[i];
      const cfgArr = [animator.getMaxTime() / 1e3 + "s"];
      const easing = getEasingFunc(animator.getClip().easing);
      const delay = animator.getDelay();
      if (easing) {
        cfgArr.push(easing);
      } else {
        cfgArr.push("linear");
      }
      if (delay) {
        cfgArr.push(delay / 1e3 + "s");
      }
      if (animator.getLoop()) {
        cfgArr.push("infinite");
      }
      const cfg = cfgArr.join(" ");
      groupAnimators[cfg] = groupAnimators[cfg] || [cfg, []];
      groupAnimators[cfg][1].push(animator);
    }
    function createSingleCSSAnimation(groupAnimator) {
      const animators2 = groupAnimator[1];
      const len3 = animators2.length;
      const transformKfs = {};
      const shapeKfs = {};
      const finalKfs = {};
      const animationTimingFunctionAttrName = "animation-timing-function";
      function saveAnimatorTrackToCssKfs(animator, cssKfs, toCssAttrName) {
        const tracks = animator.getTracks();
        const maxTime = animator.getMaxTime();
        for (let k = 0; k < tracks.length; k++) {
          const track = tracks[k];
          if (track.needsAnimate()) {
            const kfs = track.keyframes;
            let attrName = track.propName;
            toCssAttrName && (attrName = toCssAttrName(attrName));
            if (attrName) {
              for (let i = 0; i < kfs.length; i++) {
                const kf = kfs[i];
                const percent = Math.round(kf.time / maxTime * 100) + "%";
                const kfEasing = getEasingFunc(kf.easing);
                const rawValue = kf.rawValue;
                if (isString(rawValue) || isNumber(rawValue)) {
                  cssKfs[percent] = cssKfs[percent] || {};
                  cssKfs[percent][attrName] = kf.rawValue;
                  if (kfEasing) {
                    cssKfs[percent][animationTimingFunctionAttrName] = kfEasing;
                  }
                }
              }
            }
          }
        }
      }
      for (let i = 0; i < len3; i++) {
        const animator = animators2[i];
        const targetProp = animator.targetName;
        if (!targetProp) {
          !onlyShape && saveAnimatorTrackToCssKfs(animator, transformKfs);
        } else if (targetProp === "shape") {
          saveAnimatorTrackToCssKfs(animator, shapeKfs);
        }
      }
      const transformKfsPercents = keys(transformKfs);
      for (let idx = 0; idx < transformKfsPercents.length; idx++) {
        const percent = transformKfsPercents[idx];
        const transform = {};
        copyTransform(transform, el);
        extend(transform, transformKfs[percent]);
        const str = getSRTTransformString(transform);
        const timingFunction = transformKfs[percent][animationTimingFunctionAttrName];
        finalKfs[percent] = str ? {
          transform: str
        } : {};
        setTransformOrigin(finalKfs[percent], transform);
        if (timingFunction) {
          finalKfs[percent][animationTimingFunctionAttrName] = timingFunction;
        }
      }
      ;
      let path;
      let canAnimateShape = true;
      const shapeKfsPercents = keys(shapeKfs);
      for (let idx = 0; idx < shapeKfsPercents.length; idx++) {
        const percent = shapeKfsPercents[idx];
        finalKfs[percent] = finalKfs[percent] || {};
        const isFirst = !path;
        const timingFunction = shapeKfs[percent][animationTimingFunctionAttrName];
        if (isFirst) {
          path = new PathProxy();
        }
        let len4 = path.len();
        path.reset();
        finalKfs[percent].d = buildPathString(el, shapeKfs[percent], path);
        let newLen = path.len();
        if (!isFirst && len4 !== newLen) {
          canAnimateShape = false;
          break;
        }
        if (timingFunction) {
          finalKfs[percent][animationTimingFunctionAttrName] = timingFunction;
        }
      }
      ;
      if (!canAnimateShape) {
        const finalKfsPercents = keys(finalKfs);
        for (let idx = 0; idx < finalKfsPercents.length; idx++) {
          delete finalKfs[finalKfsPercents[idx]].d;
        }
      }
      if (!onlyShape) {
        for (let i = 0; i < len3; i++) {
          const animator = animators2[i];
          const targetProp = animator.targetName;
          if (targetProp === "style") {
            saveAnimatorTrackToCssKfs(
              animator,
              finalKfs,
              (propName) => ANIMATE_STYLE_MAP[propName]
            );
          }
        }
      }
      const percents = keys(finalKfs);
      let allTransformOriginSame = true;
      let transformOrigin;
      for (let i = 1; i < percents.length; i++) {
        const p0 = percents[i - 1];
        const p1 = percents[i];
        if (finalKfs[p0][transformOriginKey] !== finalKfs[p1][transformOriginKey]) {
          allTransformOriginSame = false;
          break;
        }
        transformOrigin = finalKfs[p0][transformOriginKey];
      }
      if (allTransformOriginSame && transformOrigin) {
        for (let idx = 0; idx < percents.length; idx++) {
          const percent = percents[idx];
          if (finalKfs[percent][transformOriginKey]) {
            delete finalKfs[percent][transformOriginKey];
          }
        }
        attrs[transformOriginKey] = transformOrigin;
      }
      if (filter(
        percents,
        function(percent) {
          return keys(finalKfs[percent]).length > 0;
        }
      ).length) {
        const animationName = addAnimation(finalKfs, scope);
        return `${animationName} ${groupAnimator[0]} both`;
      }
    }
    const groupAnimatorsKeys = keys(groupAnimators);
    for (let idx = 0; idx < groupAnimatorsKeys.length; idx++) {
      const animationCfg = createSingleCSSAnimation(groupAnimators[groupAnimatorsKeys[idx]]);
      if (animationCfg) {
        cssAnimations.push(animationCfg);
      }
    }
    if (cssAnimations.length) {
      const className = scope.zrId + "-cls-" + getClassId();
      scope.cssNodes["." + className] = {
        animation: cssAnimations.join(",")
      };
      attrs.class = className;
    }
  }

  // ../../../zrender/src/svg/cssEmphasis.ts
  function createCSSEmphasis(el, attrs, scope) {
    if (!el.ignore) {
      if (el.isSilent()) {
        const style = {
          "pointer-events": "none"
        };
        setClassAttribute(style, attrs, scope, true);
      } else {
        const emphasisStyle = el.states.emphasis && el.states.emphasis.style ? el.states.emphasis.style : {};
        let fill = emphasisStyle.fill;
        if (!fill) {
          const normalFill = el.style && el.style.fill;
          const selectFill = el.states.select && el.states.select.style && el.states.select.style.fill;
          const fromFill = el.currentStates.indexOf("select") >= 0 ? selectFill || normalFill : normalFill;
          if (fromFill) {
            fill = liftColor(fromFill);
          }
        }
        let lineWidth = emphasisStyle.lineWidth;
        if (lineWidth) {
          const scaleX = !emphasisStyle.strokeNoScale && el.transform ? el.transform[0] : 1;
          lineWidth = lineWidth / scaleX;
        }
        const style = {
          cursor: "pointer"
          // TODO: Should this be customized?
        };
        if (fill) {
          style.fill = fill;
        }
        if (emphasisStyle.stroke) {
          style.stroke = emphasisStyle.stroke;
        }
        if (lineWidth) {
          style["stroke-width"] = lineWidth;
        }
        setClassAttribute(style, attrs, scope, true);
      }
    }
  }
  function setClassAttribute(style, attrs, scope, withHover) {
    const styleKey = JSON.stringify(style);
    let className = scope.cssStyleCache[styleKey];
    if (!className) {
      className = scope.zrId + "-cls-" + getClassId();
      scope.cssStyleCache[styleKey] = className;
      scope.cssNodes["." + className + (withHover ? ":hover" : "")] = style;
    }
    attrs.class = attrs.class ? attrs.class + " " + className : className;
  }

  // ../../../zrender/src/svg/graphic.ts
  var round2 = Math.round;
  function isImageLike2(val) {
    return val && isString(val.src);
  }
  function isCanvasLike(val) {
    return val && isFunction(val.toDataURL);
  }
  function setStyleAttrs(attrs, style, el, scope) {
    mapStyleToAttrs((key, val) => {
      const isFillStroke = key === "fill" || key === "stroke";
      if (isFillStroke && isGradient(val)) {
        setGradient(style, attrs, key, scope);
      } else if (isFillStroke && isPattern(val)) {
        setPattern(el, attrs, key, scope);
      } else {
        attrs[key] = val;
      }
      if (isFillStroke && scope.ssr && val === "none") {
        attrs["pointer-events"] = "visible";
      }
    }, style, el, false);
    setShadow(el, attrs, scope);
  }
  function setMetaData(attrs, el) {
    const metaData = getElementSSRData(el);
    if (metaData) {
      metaData.each((val, key) => {
        val != null && (attrs[(META_DATA_PREFIX + key).toLowerCase()] = val + "");
      });
      if (el.isSilent()) {
        attrs[META_DATA_PREFIX + "silent"] = "true";
      }
    }
  }
  function noRotateScale(m2) {
    return isAroundZero2(m2[0] - 1) && isAroundZero2(m2[1]) && isAroundZero2(m2[2]) && isAroundZero2(m2[3] - 1);
  }
  function noTranslate(m2) {
    return isAroundZero2(m2[4]) && isAroundZero2(m2[5]);
  }
  function setTransform(attrs, m2, compress) {
    if (m2 && !(noTranslate(m2) && noRotateScale(m2))) {
      const mul3 = compress ? 10 : 1e4;
      attrs.transform = noRotateScale(m2) ? `translate(${round2(m2[4] * mul3) / mul3} ${round2(m2[5] * mul3) / mul3})` : getMatrixStr(m2);
    }
  }
  function convertPolyShape(shape, attrs, mul3) {
    const points2 = shape.points;
    const strArr = [];
    for (let i = 0; i < points2.length; i++) {
      strArr.push(round2(points2[i][0] * mul3) / mul3);
      strArr.push(round2(points2[i][1] * mul3) / mul3);
    }
    attrs.points = strArr.join(" ");
  }
  function validatePolyShape(shape) {
    return !shape.smooth;
  }
  function createAttrsConvert(desc) {
    const normalizedDesc = map(
      desc,
      (item) => typeof item === "string" ? [item, item] : item
    );
    return function(shape, attrs, mul3) {
      for (let i = 0; i < normalizedDesc.length; i++) {
        const item = normalizedDesc[i];
        const val = shape[item[0]];
        if (val != null) {
          attrs[item[1]] = round2(val * mul3) / mul3;
        }
      }
    };
  }
  var builtinShapesDef = createObject(null, {
    circle: [createAttrsConvert(["cx", "cy", "r"])],
    polyline: [convertPolyShape, validatePolyShape],
    polygon: [convertPolyShape, validatePolyShape]
    // Ignore line because it will be larger.
  });
  function hasShapeAnimation(el) {
    const animators = el.animators;
    for (let i = 0; i < animators.length; i++) {
      if (animators[i].targetName === "shape") {
        return true;
      }
    }
    return false;
  }
  function brushSVGPath(el, scope) {
    const style = el.style;
    const shape = el.shape;
    const builtinShpDef = builtinShapesDef[el.type];
    const attrs = {};
    const needsAnimate = scope.animation;
    let svgElType = "path";
    const strokePercent = el.style.strokePercent;
    const precision = scope.compress && getPathPrecision(el) || 4;
    if (builtinShpDef && !scope.willUpdate && !(builtinShpDef[1] && !builtinShpDef[1](shape)) && !(needsAnimate && hasShapeAnimation(el)) && !(strokePercent < 1)) {
      svgElType = el.type;
      const mul3 = Math.pow(10, precision);
      builtinShpDef[0](shape, attrs, mul3);
    } else {
      const needBuildPath = !el.path || el.shapeChanged();
      if (!el.path) {
        el.createPathProxy();
      }
      const path = el.path;
      if (needBuildPath) {
        path.beginPath();
        el.buildPath(path, el.shape);
        el.pathUpdated();
      }
      const pathVersion = path.getVersion();
      const elExt = el;
      let svgPathBuilder = elExt.__svgPathBuilder;
      if (elExt.__svgPathVersion !== pathVersion || !svgPathBuilder || strokePercent !== elExt.__svgPathStrokePercent) {
        if (!svgPathBuilder) {
          svgPathBuilder = elExt.__svgPathBuilder = new SVGPathRebuilder();
        }
        svgPathBuilder.reset(precision);
        path.rebuildPath(svgPathBuilder, strokePercent);
        svgPathBuilder.generateStr();
        elExt.__svgPathVersion = pathVersion;
        elExt.__svgPathStrokePercent = strokePercent;
      }
      attrs.d = svgPathBuilder.getStr();
    }
    setTransform(attrs, el.transform);
    setStyleAttrs(attrs, style, el, scope);
    setMetaData(attrs, el);
    scope.animation && createCSSAnimation(el, attrs, scope);
    scope.emphasis && createCSSEmphasis(el, attrs, scope);
    return createVNode(svgElType, el.id + "", attrs);
  }
  function brushSVGImage(el, scope) {
    const style = el.style;
    let image = style.image;
    if (image && !isString(image)) {
      if (isImageLike2(image)) {
        image = image.src;
      } else if (isCanvasLike(image)) {
        image = image.toDataURL();
      }
    }
    if (!image) {
      return;
    }
    const x = style.x || 0;
    const y = style.y || 0;
    const dw = style.width;
    const dh = style.height;
    const attrs = {
      href: image,
      width: dw,
      height: dh
    };
    if (x) {
      attrs.x = x;
    }
    if (y) {
      attrs.y = y;
    }
    setTransform(attrs, el.transform);
    setStyleAttrs(attrs, style, el, scope);
    setMetaData(attrs, el);
    scope.animation && createCSSAnimation(el, attrs, scope);
    return createVNode("image", el.id + "", attrs);
  }
  function brushSVGTSpan(el, scope) {
    const style = el.style;
    let text = style.text;
    text != null && (text += "");
    if (!text || isNaN(style.x) || isNaN(style.y)) {
      return;
    }
    const font = style.font || DEFAULT_FONT;
    const x = style.x || 0;
    const y = adjustTextY(style.y || 0, getLineHeight(font), style.textBaseline);
    const textAlign = TEXT_ALIGN_TO_ANCHOR[style.textAlign] || style.textAlign;
    const attrs = {
      "dominant-baseline": "central",
      "text-anchor": textAlign
    };
    if (hasSeparateFont(style)) {
      let separatedFontStr = "";
      const fontStyle = style.fontStyle;
      const fontSize = parseFontSize(style.fontSize);
      if (!parseFloat(fontSize)) {
        return;
      }
      const fontFamily = style.fontFamily || DEFAULT_FONT_FAMILY;
      const fontWeight = style.fontWeight;
      separatedFontStr += `font-size:${fontSize};font-family:${fontFamily};`;
      if (fontStyle && fontStyle !== "normal") {
        separatedFontStr += `font-style:${fontStyle};`;
      }
      if (fontWeight && fontWeight !== "normal") {
        separatedFontStr += `font-weight:${fontWeight};`;
      }
      attrs.style = separatedFontStr;
    } else {
      attrs.style = `font: ${font}`;
    }
    if (text.match(/\s/)) {
      attrs["xml:space"] = "preserve";
    }
    if (x) {
      attrs.x = x;
    }
    if (y) {
      attrs.y = y;
    }
    setTransform(attrs, el.transform);
    setStyleAttrs(attrs, style, el, scope);
    setMetaData(attrs, el);
    scope.animation && createCSSAnimation(el, attrs, scope);
    return createVNode("text", el.id + "", attrs, void 0, text);
  }
  function brush2(el, scope) {
    if (el instanceof Path_default) {
      return brushSVGPath(el, scope);
    } else if (el instanceof Image_default) {
      return brushSVGImage(el, scope);
    } else if (el instanceof TSpan_default) {
      return brushSVGTSpan(el, scope);
    }
  }
  function setShadow(el, attrs, scope) {
    const style = el.style;
    if (hasShadow(style)) {
      const shadowKey = getShadowKey(el);
      const shadowCache = scope.shadowCache;
      let shadowId = shadowCache[shadowKey];
      if (!shadowId) {
        const globalScale = el.getGlobalScale();
        const scaleX = globalScale[0];
        const scaleY = globalScale[1];
        if (!scaleX || !scaleY) {
          return;
        }
        const offsetX = style.shadowOffsetX || 0;
        const offsetY = style.shadowOffsetY || 0;
        const blur = style.shadowBlur;
        const { opacity, color } = normalizeColor(style.shadowColor);
        const stdDx = blur / 2 / scaleX;
        const stdDy = blur / 2 / scaleY;
        const stdDeviation = stdDx + " " + stdDy;
        shadowId = scope.zrId + "-s" + scope.shadowIdx++;
        scope.defs[shadowId] = createVNode(
          "filter",
          shadowId,
          {
            "id": shadowId,
            "x": "-100%",
            "y": "-100%",
            "width": "300%",
            "height": "300%"
          },
          [
            createVNode("feDropShadow", "", {
              "dx": offsetX / scaleX,
              "dy": offsetY / scaleY,
              "stdDeviation": stdDeviation,
              "flood-color": color,
              "flood-opacity": opacity
            })
          ]
        );
        shadowCache[shadowKey] = shadowId;
      }
      attrs.filter = getIdURL(shadowId);
    }
  }
  function setGradient(style, attrs, target, scope) {
    const val = style[target];
    let gradientTag;
    let gradientAttrs = {
      "gradientUnits": val.global ? "userSpaceOnUse" : "objectBoundingBox"
      // x1, x2, y1, y2 in range of 0 to 1]
    };
    if (isLinearGradient(val)) {
      gradientTag = "linearGradient";
      gradientAttrs.x1 = val.x;
      gradientAttrs.y1 = val.y;
      gradientAttrs.x2 = val.x2;
      gradientAttrs.y2 = val.y2;
    } else if (isRadialGradient(val)) {
      gradientTag = "radialGradient";
      gradientAttrs.cx = retrieve2(val.x, 0.5);
      gradientAttrs.cy = retrieve2(val.y, 0.5);
      gradientAttrs.r = retrieve2(val.r, 0.5);
    } else {
      if (false) {
        logError3("Illegal gradient type.");
      }
      return;
    }
    const colors = val.colorStops;
    const colorStops = [];
    for (let i = 0, len2 = colors.length; i < len2; ++i) {
      const offset = round4(colors[i].offset) * 100 + "%";
      const stopColor = colors[i].color;
      const { color, opacity } = normalizeColor(stopColor);
      const stopsAttrs = {
        "offset": offset
      };
      stopsAttrs["stop-color"] = color;
      if (opacity < 1) {
        stopsAttrs["stop-opacity"] = opacity;
      }
      colorStops.push(
        createVNode("stop", i + "", stopsAttrs)
      );
    }
    const gradientVNode = createVNode(gradientTag, "", gradientAttrs, colorStops);
    const gradientKey = vNodeToString(gradientVNode);
    const gradientCache = scope.gradientCache;
    let gradientId = gradientCache[gradientKey];
    if (!gradientId) {
      gradientId = scope.zrId + "-g" + scope.gradientIdx++;
      gradientCache[gradientKey] = gradientId;
      gradientAttrs.id = gradientId;
      scope.defs[gradientId] = createVNode(
        gradientTag,
        gradientId,
        gradientAttrs,
        colorStops
      );
    }
    attrs[target] = getIdURL(gradientId);
  }
  function setPattern(el, attrs, target, scope) {
    const val = el.style[target];
    const boundingRect = el.getBoundingRect();
    const patternAttrs = {};
    const repeat = val.repeat;
    const noRepeat = repeat === "no-repeat";
    const repeatX = repeat === "repeat-x";
    const repeatY = repeat === "repeat-y";
    let child;
    if (isImagePattern(val)) {
      let imageWidth = val.imageWidth;
      let imageHeight = val.imageHeight;
      let imageSrc;
      const patternImage = val.image;
      if (isString(patternImage)) {
        imageSrc = patternImage;
      } else if (isImageLike2(patternImage)) {
        imageSrc = patternImage.src;
      } else if (isCanvasLike(patternImage)) {
        imageSrc = patternImage.toDataURL();
      }
      if (typeof Image === "undefined") {
        const errMsg = "Image width/height must been given explictly in svg-ssr renderer.";
        assert(imageWidth, errMsg);
        assert(imageHeight, errMsg);
      } else if (imageWidth == null || imageHeight == null) {
        const setSizeToVNode = (vNode, img) => {
          if (vNode) {
            const svgEl = vNode.elm;
            let width = imageWidth || img.width;
            let height = imageHeight || img.height;
            if (vNode.tag === "pattern") {
              if (repeatX) {
                height = 1;
                width /= boundingRect.width;
              } else if (repeatY) {
                width = 1;
                height /= boundingRect.height;
              }
            }
            vNode.attrs.width = width;
            vNode.attrs.height = height;
            if (svgEl) {
              svgEl.setAttribute("width", width);
              svgEl.setAttribute("height", height);
            }
          }
        };
        const createdImage = createOrUpdateImage(
          imageSrc,
          null,
          el,
          (img) => {
            noRepeat || setSizeToVNode(patternVNode, img);
            setSizeToVNode(child, img);
          }
        );
        if (createdImage && createdImage.width && createdImage.height) {
          imageWidth = imageWidth || createdImage.width;
          imageHeight = imageHeight || createdImage.height;
        }
      }
      child = createVNode(
        "image",
        "img",
        {
          href: imageSrc,
          width: imageWidth,
          height: imageHeight
        }
      );
      patternAttrs.width = imageWidth;
      patternAttrs.height = imageHeight;
    } else if (val.svgElement) {
      child = clone(val.svgElement);
      patternAttrs.width = val.svgWidth;
      patternAttrs.height = val.svgHeight;
    }
    if (!child) {
      return;
    }
    let patternWidth;
    let patternHeight;
    if (noRepeat) {
      patternWidth = patternHeight = 1;
    } else if (repeatX) {
      patternHeight = 1;
      patternWidth = patternAttrs.width / boundingRect.width;
    } else if (repeatY) {
      patternWidth = 1;
      patternHeight = patternAttrs.height / boundingRect.height;
    } else {
      patternAttrs.patternUnits = "userSpaceOnUse";
    }
    if (patternWidth != null && !isNaN(patternWidth)) {
      patternAttrs.width = patternWidth;
    }
    if (patternHeight != null && !isNaN(patternHeight)) {
      patternAttrs.height = patternHeight;
    }
    const patternTransform = getSRTTransformString(val);
    patternTransform && (patternAttrs.patternTransform = patternTransform);
    let patternVNode = createVNode(
      "pattern",
      "",
      patternAttrs,
      [child]
    );
    const patternKey = vNodeToString(patternVNode);
    const patternCache = scope.patternCache;
    let patternId = patternCache[patternKey];
    if (!patternId) {
      patternId = scope.zrId + "-p" + scope.patternIdx++;
      patternCache[patternKey] = patternId;
      patternAttrs.id = patternId;
      patternVNode = scope.defs[patternId] = createVNode(
        "pattern",
        patternId,
        patternAttrs,
        [child]
      );
    }
    attrs[target] = getIdURL(patternId);
  }
  function setClipPath(clipPath, attrs, scope) {
    const { clipPathCache, defs } = scope;
    let clipPathId = clipPathCache[clipPath.id];
    if (!clipPathId) {
      clipPathId = scope.zrId + "-c" + scope.clipPathIdx++;
      const clipPathAttrs = {
        id: clipPathId
      };
      clipPathCache[clipPath.id] = clipPathId;
      defs[clipPathId] = createVNode(
        "clipPath",
        clipPathId,
        clipPathAttrs,
        [brushSVGPath(clipPath, scope)]
      );
    }
    attrs["clip-path"] = getIdURL(clipPathId);
  }

  // ../../../zrender/src/svg/domapi.ts
  function createTextNode(text) {
    return document.createTextNode(text);
  }
  function insertBefore(parentNode2, newNode, referenceNode) {
    parentNode2.insertBefore(newNode, referenceNode);
  }
  function removeChild(node, child) {
    node.removeChild(child);
  }
  function appendChild(node, child) {
    node.appendChild(child);
  }
  function parentNode(node) {
    return node.parentNode;
  }
  function nextSibling(node) {
    return node.nextSibling;
  }
  function setTextContent(node, text) {
    node.textContent = text;
  }

  // ../../../zrender/src/svg/patch.ts
  var colonChar = 58;
  var xChar = 120;
  var emptyNode = createVNode("", "");
  function isUndef(s) {
    return s === void 0;
  }
  function isDef(s) {
    return s !== void 0;
  }
  function createKeyToOldIdx(children, beginIdx, endIdx) {
    const map2 = {};
    for (let i = beginIdx; i <= endIdx; ++i) {
      const key = children[i].key;
      if (key !== void 0) {
        if (false) {
          if (map2[key] != null) {
            console.error(`Duplicate key ${key}`);
          }
        }
        map2[key] = i;
      }
    }
    return map2;
  }
  function sameVnode(vnode1, vnode2) {
    const isSameKey = vnode1.key === vnode2.key;
    const isSameTag = vnode1.tag === vnode2.tag;
    return isSameTag && isSameKey;
  }
  function createElm(vnode) {
    let i;
    const children = vnode.children;
    const tag = vnode.tag;
    if (isDef(tag)) {
      const elm = vnode.elm = createElement(tag);
      updateAttrs(emptyNode, vnode);
      if (isArray(children)) {
        for (i = 0; i < children.length; ++i) {
          const ch = children[i];
          if (ch != null) {
            appendChild(elm, createElm(ch));
          }
        }
      } else if (isDef(vnode.text) && !isObject(vnode.text)) {
        appendChild(elm, createTextNode(vnode.text));
      }
    } else {
      vnode.elm = createTextNode(vnode.text);
    }
    return vnode.elm;
  }
  function addVnodes(parentElm, before, vnodes, startIdx, endIdx) {
    for (; startIdx <= endIdx; ++startIdx) {
      const ch = vnodes[startIdx];
      if (ch != null) {
        insertBefore(parentElm, createElm(ch), before);
      }
    }
  }
  function removeVnodes(parentElm, vnodes, startIdx, endIdx) {
    for (; startIdx <= endIdx; ++startIdx) {
      const ch = vnodes[startIdx];
      if (ch != null) {
        if (isDef(ch.tag)) {
          const parent = parentNode(ch.elm);
          removeChild(parent, ch.elm);
        } else {
          removeChild(parentElm, ch.elm);
        }
      }
    }
  }
  function updateAttrs(oldVnode, vnode) {
    const elm = vnode.elm;
    const oldAttrs = oldVnode && oldVnode.attrs || {};
    const attrs = vnode.attrs || {};
    if (oldAttrs === attrs) {
      return;
    }
    const attrKeys = keys(attrs);
    for (let idx = 0; idx < attrKeys.length; idx++) {
      const key = attrKeys[idx];
      const cur = attrs[key];
      const old = oldAttrs[key];
      if (old !== cur) {
        if (cur === true) {
          elm.setAttribute(key, "");
        } else if (cur === false) {
          elm.removeAttribute(key);
        } else {
          if (key === "style") {
            elm.style.cssText = cur;
          } else if (key.charCodeAt(0) !== xChar) {
            elm.setAttribute(key, cur);
          } else if (key === "xmlns:xlink" || key === "xmlns") {
            elm.setAttributeNS(XMLNS, key, cur);
          } else if (key.charCodeAt(3) === colonChar) {
            elm.setAttributeNS(XML_NAMESPACE, key, cur);
          } else if (key.charCodeAt(5) === colonChar) {
            elm.setAttributeNS(XLINKNS, key, cur);
          } else {
            elm.setAttribute(key, cur);
          }
        }
      }
    }
    const oldAttrKeys = keys(oldAttrs);
    for (let idx = 0; idx < oldAttrKeys.length; idx++) {
      const key = oldAttrKeys[idx];
      if (!hasOwn(attrs, key)) {
        elm.removeAttribute(key);
      }
    }
  }
  function updateChildren(parentElm, oldCh, newCh) {
    let oldStartIdx = 0;
    let newStartIdx = 0;
    let oldEndIdx = oldCh.length - 1;
    let oldStartVnode = oldCh[0];
    let oldEndVnode = oldCh[oldEndIdx];
    let newEndIdx = newCh.length - 1;
    let newStartVnode = newCh[0];
    let newEndVnode = newCh[newEndIdx];
    let oldKeyToIdx;
    let idxInOld;
    let elmToMove;
    let before;
    while (oldStartIdx <= oldEndIdx && newStartIdx <= newEndIdx) {
      if (oldStartVnode == null) {
        oldStartVnode = oldCh[++oldStartIdx];
      } else if (oldEndVnode == null) {
        oldEndVnode = oldCh[--oldEndIdx];
      } else if (newStartVnode == null) {
        newStartVnode = newCh[++newStartIdx];
      } else if (newEndVnode == null) {
        newEndVnode = newCh[--newEndIdx];
      } else if (sameVnode(oldStartVnode, newStartVnode)) {
        patchVnode(oldStartVnode, newStartVnode);
        oldStartVnode = oldCh[++oldStartIdx];
        newStartVnode = newCh[++newStartIdx];
      } else if (sameVnode(oldEndVnode, newEndVnode)) {
        patchVnode(oldEndVnode, newEndVnode);
        oldEndVnode = oldCh[--oldEndIdx];
        newEndVnode = newCh[--newEndIdx];
      } else if (sameVnode(oldStartVnode, newEndVnode)) {
        patchVnode(oldStartVnode, newEndVnode);
        insertBefore(parentElm, oldStartVnode.elm, nextSibling(oldEndVnode.elm));
        oldStartVnode = oldCh[++oldStartIdx];
        newEndVnode = newCh[--newEndIdx];
      } else if (sameVnode(oldEndVnode, newStartVnode)) {
        patchVnode(oldEndVnode, newStartVnode);
        insertBefore(parentElm, oldEndVnode.elm, oldStartVnode.elm);
        oldEndVnode = oldCh[--oldEndIdx];
        newStartVnode = newCh[++newStartIdx];
      } else {
        if (isUndef(oldKeyToIdx)) {
          oldKeyToIdx = createKeyToOldIdx(oldCh, oldStartIdx, oldEndIdx);
        }
        idxInOld = oldKeyToIdx[newStartVnode.key];
        if (isUndef(idxInOld)) {
          insertBefore(parentElm, createElm(newStartVnode), oldStartVnode.elm);
        } else {
          elmToMove = oldCh[idxInOld];
          if (elmToMove.tag !== newStartVnode.tag) {
            insertBefore(parentElm, createElm(newStartVnode), oldStartVnode.elm);
          } else {
            patchVnode(elmToMove, newStartVnode);
            oldCh[idxInOld] = void 0;
            insertBefore(parentElm, elmToMove.elm, oldStartVnode.elm);
          }
        }
        newStartVnode = newCh[++newStartIdx];
      }
    }
    if (oldStartIdx <= oldEndIdx || newStartIdx <= newEndIdx) {
      if (oldStartIdx > oldEndIdx) {
        before = newCh[newEndIdx + 1] == null ? null : newCh[newEndIdx + 1].elm;
        addVnodes(parentElm, before, newCh, newStartIdx, newEndIdx);
      } else {
        removeVnodes(parentElm, oldCh, oldStartIdx, oldEndIdx);
      }
    }
  }
  function patchVnode(oldVnode, vnode) {
    const elm = vnode.elm = oldVnode.elm;
    const oldCh = oldVnode.children;
    const ch = vnode.children;
    if (oldVnode === vnode) {
      return;
    }
    updateAttrs(oldVnode, vnode);
    if (isUndef(vnode.text)) {
      if (isDef(oldCh) && isDef(ch)) {
        if (oldCh !== ch) {
          updateChildren(elm, oldCh, ch);
        }
      } else if (isDef(ch)) {
        if (isDef(oldVnode.text)) {
          setTextContent(elm, "");
        }
        addVnodes(elm, null, ch, 0, ch.length - 1);
      } else if (isDef(oldCh)) {
        removeVnodes(elm, oldCh, 0, oldCh.length - 1);
      } else if (isDef(oldVnode.text)) {
        setTextContent(elm, "");
      }
    } else if (oldVnode.text !== vnode.text) {
      if (isDef(oldCh)) {
        removeVnodes(elm, oldCh, 0, oldCh.length - 1);
      }
      setTextContent(elm, vnode.text);
    }
  }
  function patch(oldVnode, vnode) {
    if (sameVnode(oldVnode, vnode)) {
      patchVnode(oldVnode, vnode);
    } else {
      const elm = oldVnode.elm;
      const parent = parentNode(elm);
      createElm(vnode);
      if (parent !== null) {
        insertBefore(parent, vnode.elm, nextSibling(elm));
        removeVnodes(parent, [oldVnode], 0, 0);
      }
    }
    return vnode;
  }

  // ../../../zrender/src/svg/Painter.ts
  var svgId = 0;
  var SVGPainter = class {
    constructor(root, storage, opts) {
      this.type = "svg";
      this.configLayer = createMethodNotSupport("configLayer");
      this.storage = storage;
      this._opts = opts = extend({}, opts);
      this.root = root;
      this._id = "zr" + svgId++;
      this._oldVNode = createSVGVNode(opts.width, opts.height);
      if (root && !opts.ssr) {
        const viewport = this._viewport = document.createElement("div");
        viewport.style.cssText = "position:relative;overflow:hidden";
        const svgDom = this._svgDom = this._oldVNode.elm = createElement("svg");
        updateAttrs(null, this._oldVNode);
        viewport.appendChild(svgDom);
        root.appendChild(viewport);
      }
      this.resize(opts.width, opts.height);
    }
    getType() {
      return this.type;
    }
    getViewportRoot() {
      return this._viewport;
    }
    getViewportRootOffset() {
      const viewportRoot = this.getViewportRoot();
      if (viewportRoot) {
        return {
          offsetLeft: viewportRoot.offsetLeft || 0,
          offsetTop: viewportRoot.offsetTop || 0
        };
      }
    }
    getSvgDom() {
      return this._svgDom;
    }
    refresh() {
      if (this.root) {
        const vnode = this.renderToVNode({
          willUpdate: true
        });
        vnode.attrs.style = "position:absolute;left:0;top:0;user-select:none";
        patch(this._oldVNode, vnode);
        this._oldVNode = vnode;
      }
    }
    renderOneToVNode(el) {
      return brush2(el, createBrushScope(this._id));
    }
    /**
     * @tutorial [ZR_SVG_INJECTION_RISK]:
     *  CAVEAT: zrender does not escape or sanitize tag name, attribute key and style text.
     *  For security reasons, they must come from trusted source. User customization should
     *  generally not be supported.
     *  Attribute values can come from user input, since it will be processed by `encodeHTML`.
     *  @see vNodeToString
     *  @see getCssString
     */
    renderToVNode(opts) {
      opts = opts || {};
      const list = this.storage.getDisplayList(true);
      const width = this._width;
      const height = this._height;
      const scope = createBrushScope(this._id);
      scope.animation = opts.animation;
      scope.willUpdate = opts.willUpdate;
      scope.compress = opts.compress;
      scope.emphasis = opts.emphasis;
      scope.ssr = this._opts.ssr;
      const children = [];
      const bgVNode = this._bgVNode = createBackgroundVNode(width, height, this._backgroundColor, scope);
      bgVNode && children.push(bgVNode);
      const mainVNode = !opts.compress ? this._mainVNode = createVNode("g", "main", {}, []) : null;
      this._paintList(list, scope, mainVNode ? mainVNode.children : children);
      mainVNode && children.push(mainVNode);
      const defs = map(keys(scope.defs), (id) => scope.defs[id]);
      if (defs.length) {
        children.push(createVNode("defs", "defs", {}, defs));
      }
      if (opts.animation) {
        const animationCssStr = getCssString(scope.cssNodes, scope.cssAnims, { newline: true });
        if (animationCssStr) {
          const styleNode = createVNode("style", "stl", {}, [], animationCssStr);
          children.push(styleNode);
        }
      }
      return createSVGVNode(width, height, children, opts.useViewBox);
    }
    renderToString(opts) {
      opts = opts || {};
      return vNodeToString(this.renderToVNode({
        animation: retrieve2(opts.cssAnimation, true),
        emphasis: retrieve2(opts.cssEmphasis, true),
        willUpdate: false,
        compress: true,
        useViewBox: retrieve2(opts.useViewBox, true)
      }), { newline: true });
    }
    setBackgroundColor(backgroundColor) {
      this._backgroundColor = backgroundColor;
    }
    getSvgRoot() {
      return this._mainVNode && this._mainVNode.elm;
    }
    _paintList(list, scope, out2) {
      const listLen = list.length;
      const clipPathsGroupsStack = [];
      let clipPathsGroupsStackDepth = 0;
      let currentClipPathGroup;
      let prevClipPaths;
      let clipGroupNodeIdx = 0;
      for (let i = 0; i < listLen; i++) {
        const displayable = list[i];
        if (!displayable.invisible) {
          const clipPaths = displayable.__clipPaths;
          const len2 = clipPaths && clipPaths.length || 0;
          const prevLen = prevClipPaths && prevClipPaths.length || 0;
          let lca;
          for (lca = Math.max(len2 - 1, prevLen - 1); lca >= 0; lca--) {
            if (clipPaths && prevClipPaths && clipPaths[lca] === prevClipPaths[lca]) {
              break;
            }
          }
          for (let i2 = prevLen - 1; i2 > lca; i2--) {
            clipPathsGroupsStackDepth--;
            currentClipPathGroup = clipPathsGroupsStack[clipPathsGroupsStackDepth - 1];
          }
          for (let i2 = lca + 1; i2 < len2; i2++) {
            const groupAttrs = {};
            setClipPath(
              clipPaths[i2],
              groupAttrs,
              scope
            );
            const g = createVNode(
              "g",
              "clip-g-" + clipGroupNodeIdx++,
              groupAttrs,
              []
            );
            (currentClipPathGroup ? currentClipPathGroup.children : out2).push(g);
            clipPathsGroupsStack[clipPathsGroupsStackDepth++] = g;
            currentClipPathGroup = g;
          }
          prevClipPaths = clipPaths;
          const ret = brush2(displayable, scope);
          if (ret) {
            (currentClipPathGroup ? currentClipPathGroup.children : out2).push(ret);
          }
        }
      }
    }
    resize(width, height) {
      const opts = this._opts;
      const root = this.root;
      const viewport = this._viewport;
      width != null && (opts.width = width);
      height != null && (opts.height = height);
      if (root && viewport) {
        viewport.style.display = "none";
        width = getSize(root, 0, opts);
        height = getSize(root, 1, opts);
        viewport.style.display = "";
      }
      if (this._width !== width || this._height !== height) {
        this._width = width;
        this._height = height;
        if (viewport) {
          const viewportStyle = viewport.style;
          viewportStyle.width = width + "px";
          viewportStyle.height = height + "px";
        }
        if (!isPattern(this._backgroundColor)) {
          const svgDom = this._svgDom;
          if (svgDom) {
            svgDom.setAttribute("width", width);
            svgDom.setAttribute("height", height);
          }
          const bgEl = this._bgVNode && this._bgVNode.elm;
          if (bgEl) {
            bgEl.setAttribute("width", width);
            bgEl.setAttribute("height", height);
          }
        } else {
          this.refresh();
        }
      }
    }
    /**
     * 获取绘图区域宽度
     */
    getWidth() {
      return this._width;
    }
    /**
     * 获取绘图区域高度
     */
    getHeight() {
      return this._height;
    }
    dispose() {
      if (this.root) {
        this.root.innerHTML = "";
      }
      this._svgDom = this._viewport = this.storage = this._oldVNode = this._bgVNode = this._mainVNode = null;
    }
    clear() {
      if (this._svgDom) {
        this._svgDom.innerHTML = null;
      }
      this._oldVNode = null;
    }
    toDataURL(base64) {
      let str = this.renderToString();
      const prefix = "data:image/svg+xml;";
      if (base64) {
        str = encodeBase64(str);
        return str && prefix + "base64," + str;
      }
      return prefix + "charset=UTF-8," + encodeURIComponent(str);
    }
  };
  function createMethodNotSupport(method) {
    return function() {
      if (false) {
        logError4('In SVG mode painter not support method "' + method + '"');
      }
    };
  }
  function createBackgroundVNode(width, height, backgroundColor, scope) {
    let bgVNode;
    if (backgroundColor && backgroundColor !== "none") {
      bgVNode = createVNode(
        "rect",
        "bg",
        {
          width,
          height,
          x: "0",
          y: "0"
        }
      );
      if (isGradient(backgroundColor)) {
        setGradient({ fill: backgroundColor }, bgVNode.attrs, "fill", scope);
      } else if (isPattern(backgroundColor)) {
        setPattern({
          style: {
            fill: backgroundColor
          },
          dirty: noop,
          getBoundingRect: () => ({ width, height })
        }, bgVNode.attrs, "fill", scope);
      } else {
        const { color, opacity } = normalizeColor(backgroundColor);
        bgVNode.attrs.fill = color;
        opacity < 1 && (bgVNode.attrs["fill-opacity"] = opacity);
      }
    }
    return bgVNode;
  }
  var Painter_default = SVGPainter;

  // ../../../zrender/src/all.ts
  registerPainter("canvas", CanvasPainter);
  registerPainter("svg", Painter_default);
  return __toCommonJS(all_exports);
})();
/*!
* ZRender, a high performance 2d drawing library.
*
* Copyright (c) 2013, Baidu Inc.
* All rights reserved.
*
* LICENSE
* https://github.com/ecomfe/zrender/blob/master/LICENSE
*/
