// modules are defined as an array
// [ module function, map of requires ]
//
// map of requires is short require name -> numeric require
//
// anything defined in a previous bundle is accessed via the
// orig method which is the require for previous bundles
parcelRequire = (function (modules, cache, entry, globalName) {
  // Save the require from previous bundle to this closure if any
  var previousRequire = typeof parcelRequire === 'function' && parcelRequire;
  var nodeRequire = typeof require === 'function' && require;

  function newRequire(name, jumped) {
    if (!cache[name]) {
      if (!modules[name]) {
        // if we cannot find the module within our internal map or
        // cache jump to the current global require ie. the last bundle
        // that was added to the page.
        var currentRequire = typeof parcelRequire === 'function' && parcelRequire;
        if (!jumped && currentRequire) {
          return currentRequire(name, true);
        }

        // If there are other bundles on this page the require from the
        // previous one is saved to 'previousRequire'. Repeat this as
        // many times as there are bundles until the module is found or
        // we exhaust the require chain.
        if (previousRequire) {
          return previousRequire(name, true);
        }

        // Try the node require function if it exists.
        if (nodeRequire && typeof name === 'string') {
          return nodeRequire(name);
        }

        var err = new Error('Cannot find module \'' + name + '\'');
        err.code = 'MODULE_NOT_FOUND';
        throw err;
      }

      localRequire.resolve = resolve;
      localRequire.cache = {};

      var module = cache[name] = new newRequire.Module(name);

      modules[name][0].call(module.exports, localRequire, module, module.exports, this);
    }

    return cache[name].exports;

    function localRequire(x){
      return newRequire(localRequire.resolve(x));
    }

    function resolve(x){
      return modules[name][1][x] || x;
    }
  }

  function Module(moduleName) {
    this.id = moduleName;
    this.bundle = newRequire;
    this.exports = {};
  }

  newRequire.isParcelRequire = true;
  newRequire.Module = Module;
  newRequire.modules = modules;
  newRequire.cache = cache;
  newRequire.parent = previousRequire;
  newRequire.register = function (id, exports) {
    modules[id] = [function (require, module) {
      module.exports = exports;
    }, {}];
  };

  var error;
  for (var i = 0; i < entry.length; i++) {
    try {
      newRequire(entry[i]);
    } catch (e) {
      // Save first error but execute all entries
      if (!error) {
        error = e;
      }
    }
  }

  if (entry.length) {
    // Expose entry point to Node, AMD or browser globals
    // Based on https://github.com/ForbesLindesay/umd/blob/master/template.js
    var mainExports = newRequire(entry[entry.length - 1]);

    // CommonJS
    if (typeof exports === "object" && typeof module !== "undefined") {
      module.exports = mainExports;

    // RequireJS
    } else if (typeof define === "function" && define.amd) {
     define(function () {
       return mainExports;
     });

    // <script>
    } else if (globalName) {
      this[globalName] = mainExports;
    }
  }

  // Override the current require with this new one
  parcelRequire = newRequire;

  if (error) {
    // throw error from earlier, _after updating parcelRequire_
    throw error;
  }

  return newRequire;
})({"main.js":[function(require,module,exports) {
function _typeof(o) { "@babel/helpers - typeof"; return _typeof = "function" == typeof Symbol && "symbol" == typeof Symbol.iterator ? function (o) { return typeof o; } : function (o) { return o && "function" == typeof Symbol && o.constructor === Symbol && o !== Symbol.prototype ? "symbol" : typeof o; }, _typeof(o); }
function _classCallCheck(instance, Constructor) { if (!(instance instanceof Constructor)) { throw new TypeError("Cannot call a class as a function"); } }
function _defineProperties(target, props) { for (var i = 0; i < props.length; i++) { var descriptor = props[i]; descriptor.enumerable = descriptor.enumerable || false; descriptor.configurable = true; if ("value" in descriptor) descriptor.writable = true; Object.defineProperty(target, _toPropertyKey(descriptor.key), descriptor); } }
function _createClass(Constructor, protoProps, staticProps) { if (protoProps) _defineProperties(Constructor.prototype, protoProps); if (staticProps) _defineProperties(Constructor, staticProps); Object.defineProperty(Constructor, "prototype", { writable: false }); return Constructor; }
function _toPropertyKey(arg) { var key = _toPrimitive(arg, "string"); return _typeof(key) === "symbol" ? key : String(key); }
function _toPrimitive(input, hint) { if (_typeof(input) !== "object" || input === null) return input; var prim = input[Symbol.toPrimitive]; if (prim !== undefined) { var res = prim.call(input, hint || "default"); if (_typeof(res) !== "object") return res; throw new TypeError("@@toPrimitive must return a primitive value."); } return (hint === "string" ? String : Number)(input); }
function _inherits(subClass, superClass) { if (typeof superClass !== "function" && superClass !== null) { throw new TypeError("Super expression must either be null or a function"); } subClass.prototype = Object.create(superClass && superClass.prototype, { constructor: { value: subClass, writable: true, configurable: true } }); Object.defineProperty(subClass, "prototype", { writable: false }); if (superClass) _setPrototypeOf(subClass, superClass); }
function _createSuper(Derived) { var hasNativeReflectConstruct = _isNativeReflectConstruct(); return function _createSuperInternal() { var Super = _getPrototypeOf(Derived), result; if (hasNativeReflectConstruct) { var NewTarget = _getPrototypeOf(this).constructor; result = Reflect.construct(Super, arguments, NewTarget); } else { result = Super.apply(this, arguments); } return _possibleConstructorReturn(this, result); }; }
function _possibleConstructorReturn(self, call) { if (call && (_typeof(call) === "object" || typeof call === "function")) { return call; } else if (call !== void 0) { throw new TypeError("Derived constructors may only return object or undefined"); } return _assertThisInitialized(self); }
function _assertThisInitialized(self) { if (self === void 0) { throw new ReferenceError("this hasn't been initialised - super() hasn't been called"); } return self; }
function _wrapNativeSuper(Class) { var _cache = typeof Map === "function" ? new Map() : undefined; _wrapNativeSuper = function _wrapNativeSuper(Class) { if (Class === null || !_isNativeFunction(Class)) return Class; if (typeof Class !== "function") { throw new TypeError("Super expression must either be null or a function"); } if (typeof _cache !== "undefined") { if (_cache.has(Class)) return _cache.get(Class); _cache.set(Class, Wrapper); } function Wrapper() { return _construct(Class, arguments, _getPrototypeOf(this).constructor); } Wrapper.prototype = Object.create(Class.prototype, { constructor: { value: Wrapper, enumerable: false, writable: true, configurable: true } }); return _setPrototypeOf(Wrapper, Class); }; return _wrapNativeSuper(Class); }
function _construct(Parent, args, Class) { if (_isNativeReflectConstruct()) { _construct = Reflect.construct.bind(); } else { _construct = function _construct(Parent, args, Class) { var a = [null]; a.push.apply(a, args); var Constructor = Function.bind.apply(Parent, a); var instance = new Constructor(); if (Class) _setPrototypeOf(instance, Class.prototype); return instance; }; } return _construct.apply(null, arguments); }
function _isNativeReflectConstruct() { if (typeof Reflect === "undefined" || !Reflect.construct) return false; if (Reflect.construct.sham) return false; if (typeof Proxy === "function") return true; try { Boolean.prototype.valueOf.call(Reflect.construct(Boolean, [], function () {})); return true; } catch (e) { return false; } }
function _isNativeFunction(fn) { try { return Function.toString.call(fn).indexOf("[native code]") !== -1; } catch (e) { return typeof fn === "function"; } }
function _setPrototypeOf(o, p) { _setPrototypeOf = Object.setPrototypeOf ? Object.setPrototypeOf.bind() : function _setPrototypeOf(o, p) { o.__proto__ = p; return o; }; return _setPrototypeOf(o, p); }
function _getPrototypeOf(o) { _getPrototypeOf = Object.setPrototypeOf ? Object.getPrototypeOf.bind() : function _getPrototypeOf(o) { return o.__proto__ || Object.getPrototypeOf(o); }; return _getPrototypeOf(o); }
var MyHeader = /*#__PURE__*/function (_HTMLElement) {
  _inherits(MyHeader, _HTMLElement);
  var _super = _createSuper(MyHeader);
  function MyHeader() {
    _classCallCheck(this, MyHeader);
    return _super.apply(this, arguments);
  }
  _createClass(MyHeader, [{
    key: "connectedCallback",
    value: function connectedCallback() {
      this.innerHTML = "\n\t\t<div class=\"container\">\n        <div class=\"logo-container\">\n            <div class=\"logo\"><a href = \"index.html\">\n\n            \t\t<?xml version=\"1.0\" encoding=\"utf-8\"?>\n<!-- Generator: Adobe Illustrator 28.1.0, SVG Export Plug-In . SVG Version: 6.00 Build 0)  -->\n<svg version=\"1.1\" id=\"micro_svg\" xmlns=\"http://www.w3.org/2000/svg\" xmlns:xlink=\"http://www.w3.org/1999/xlink\" x=\"0px\" y=\"0px\"\n\t viewBox=\"0 0 60 60\" style=\"enable-background:new 0 0 60 60;\" xml:space=\"preserve\">\n<style type=\"text/css\">\n\t.st0{fill:#FFFFFF;}\n</style>\n<g>\n\t<g>\n\t\t<path class=\"st0\" d=\"M46,36.4c-0.4-0.1-0.8-0.2-1.3-0.2c-0.7,0-1.3,0.2-1.9,0.4l-0.1,0c-0.9,0.3-1.7,0.1-2.5-0.5\n\t\t\tc-0.4-0.3-0.8-0.7-1.1-1.1c-0.6-0.6-1.1-1.1-1.8-1.4c-0.6-0.3-1.3-0.5-2.1-0.4c-0.7,0.1-1.2,0.6-1.4,1.4c-0.3,1.1-0.3,2.1,0.1,3\n\t\t\tc0.4,1,0.6,2.1,0.8,3.2c0.2,1.4,0.1,2.5-0.3,3.5c-0.4,1.1-0.8,2.3-1.1,3.4l-0.2,0.5c-0.2,0.6-0.3,1.2-0.2,1.8c0,1,0.7,1.7,1.6,1.7\n\t\t\tc0,0,0,0,0.1,0c0.7,0,1.1-0.4,1.2-1.1c0.1-0.6,0.1-1.2,0-1.6c-0.1-1.6-0.1-3,0.1-4.4c0.1-0.6,0.2-1,0.4-1.3\n\t\t\tc0.1-0.1,0.2-0.3,0.3-0.4c0.1-0.2,0.2-0.4,0.4-0.6c0.6-1,1.6-1.2,2.6-0.7l0,0c-0.1,0.1-0.1,0.2-0.2,0.3c-0.3,0.4-0.6,1-0.8,1.6\n\t\t\tc-0.4,1.2-0.5,2.5-0.6,3.8c0,0.6,0.2,1.2,0.7,1.7c0.5,0.5,1.2,0.7,1.8,0.5c0.1,0,0.2-0.1,0.3-0.2c0.1-0.1,0.1-0.1,0.2-0.2\n\t\t\tc0.2-0.2,0.5-0.4,0.6-0.7c0.5-0.7,0.4-1.5-0.2-2.2c-0.1-0.1-0.1-0.1-0.2-0.2c-0.1-0.1-0.1-0.1-0.2-0.2c-0.4-0.5-0.7-1-0.8-1.7\n\t\t\tc-0.1-0.5,0-1,0.3-1.3c0.3-0.3,0.7-0.5,1.2-0.5c0.2,0,0.4,0,0.5,0.1c0.3,0,0.6,0.1,1,0.1l0.1,0c0.3,0,0.7,0,1-0.1\n\t\t\tc1.9-0.8,2.9-2.6,2.5-4.8C46.9,37.1,46.6,36.5,46,36.4z M35.7,37.2c0-0.6,0.2-1,0.8-1.3c0.3-0.1,0.6-0.1,0.8,0.1l0.1,0.1\n\t\t\tc0.3,0.3,0.6,0.6,0.8,1c0.7,1,1.5,1.4,2.6,1.3l0.3,0c0.3,0,0.7-0.1,1.1-0.1c0.2,0,0.4,0,0.6,0c0.3,0.1,0.6,0.3,0.7,0.7\n\t\t\tc0.1,0.4,0,0.7-0.2,1c-0.4,0.4-0.8,0.5-1.3,0.3c-0.8-0.2-1.6-0.5-2.5-0.8c-0.2-0.1-0.5-0.1-0.7-0.1c-0.4,0-0.7,0.1-1.1,0.4\n\t\t\tc-0.7,0.5-0.9,0.4-1.4-0.3C35.8,38.7,35.6,38,35.7,37.2L35.7,37.2z\"/>\n\t\t<path class=\"st0\" d=\"M19.3,43.8L19.3,43.8c-0.6-0.2-1.1-0.4-1.6-0.7c-0.2-0.1-0.3-0.3-0.4-0.5c0-0.3,0-0.6,0.2-0.8\n\t\t\tc0.2-0.3,0.5-0.5,0.9-0.4c0.2,0,0.3,0,0.5,0.1c0.1,0,0.2,0,0.3,0.1c0.6,0.1,1-0.3,1.1-0.9c0.1-0.8-0.1-1.6-0.6-2.2\n\t\t\tc-0.4-0.4-0.9-0.7-1.3-1l-0.3-0.1c-1.1-0.6-1.7-1.4-1.8-2.5c-0.1-0.7-0.3-1.4-0.7-2.2c-0.3-0.5-0.7-0.8-1.2-1\n\t\t\tc-0.8-0.2-1.5,0-2.3,0.6c-0.4,0.4-0.7,0.9-0.7,1.5c-0.1,0.8,0.1,1.5,0.4,2.2c0.1,0.1,0.1,0.2,0.2,0.3c0.1,0.3,0.3,0.6,0.4,0.9\n\t\t\tc0.1,0.3,0.2,0.7,0.2,1c0.1,0.9-0.2,1.7-0.8,2.5c-0.6,0.8-1.4,1.2-2.2,1.6C8,43.1,7.2,45,7.6,47c0.2,0.8,0.7,1.4,1.5,1.7\n\t\t\tc0.7,0.3,1.5,0.2,2.4-0.1l0.2-0.1c0.3-0.1,0.6-0.2,0.9-0.3c1-0.2,2.1-0.1,3.1,0.3l2.5,1l0.1,0l0,0c0,0,0.1,0,0.1,0\n\t\t\tc0.2,0,0.4,0.1,0.5,0.1c0.1,0,0.2,0,0.2,0c0.6,0,1.1-0.2,1.5-0.7c0.5-0.5,0.7-1.3,0.7-2.2c0-0.8-0.3-1.6-0.8-2.1\n\t\t\tC20.2,44.3,19.8,44,19.3,43.8z M16.7,47.3L16.7,47.3c-0.7-0.6-1.4-1.1-2.2-1.4c-0.7-0.3-1.7-0.4-2.5,0.5c-0.1,0.1-0.3,0.2-0.4,0.3\n\t\t\tc-0.3,0.2-0.7,0.2-1.1,0c-0.3-0.2-0.5-0.6-0.6-1c0-0.2,0-0.4,0.1-0.5c0.5-0.9,1.1-1.4,1.9-1.6c0.4-0.1,0.7,0,1,0.2\n\t\t\tc0.5,0.4,1.1,0.6,1.8,0.5c0.2,0,0.3,0,0.5,0c0.3,0,0.7-0.1,1-0.1c0,0,0,0,0,0c1.8,0,2.6,1.4,2.6,2.8c0,0.3-0.1,0.5-0.2,0.7\n\t\t\tC18.5,48,18.2,48,17.8,48c-0.1-0.1-0.2-0.1-0.3-0.2C17.2,47.6,16.9,47.4,16.7,47.3z M15.9,40.7c-0.1,0.2-0.3,0.5-0.5,0.7\n\t\t\tc-0.2,0.3-0.5,0.4-0.9,0.2c-0.4-0.1-0.6-0.4-0.6-0.8c0-0.3,0.1-0.6,0.1-0.9c0-0.1,0.1-0.2,0.1-0.4c0-0.1,0-0.1,0.1-0.2\n\t\t\tc0.4-0.9,0.3-1.9-0.1-2.8c-0.2-0.3-0.3-0.6-0.4-1c-0.1-0.3-0.1-0.5,0-0.6c0.1-0.2,0.3-0.3,0.6-0.3c0.3,0.1,0.4,0.4,0.4,0.8\n\t\t\tc0,0.1,0.1,0.3,0.1,0.4c0,0.2,0.1,0.4,0.1,0.6c0.1,0.3,0.2,0.5,0.3,0.8c0.2,0.5,0.6,0.8,1.1,0.9c0.3,0.1,0.5,0.1,0.9,0.3\n\t\t\tc0.1,0,0.2,0.1,0.3,0.3c0.1,0.1,0.2,0.3,0.2,0.5c0,0.2-0.1,0.3-0.3,0.4c-0.2,0.1-0.4,0.1-0.6,0.2C16.4,40,16.1,40.2,15.9,40.7z\"/>\n\t\t<path class=\"st0\" d=\"M33.3,39.3c-0.2-0.3-0.6-0.5-0.9-0.5c-0.4,0-0.7,0.1-1,0.4c-0.2,0.2-0.3,0.4-0.5,0.6\n\t\t\tc-0.1,0.1-0.2,0.3-0.3,0.4c-0.3,0.4-0.6,0.4-1,0.2c-0.7-0.5-0.8-1-0.4-1.8c0.1-0.1,0.1-0.2,0.2-0.3c0.3-0.4,0.6-0.8,1-1.2\n\t\t\tc0.8-1.1,1.3-2.1,1.6-3.2c0.2-0.9,0.2-1.7,0-2.5c-0.4-1.6-1.4-2.8-3.1-3.8c-0.1-0.1-0.2-0.1-0.3-0.1l-0.1,0c-0.6-0.1-1.3-0.1-2,0\n\t\t\tc-1.1,0.2-2,0.8-2.6,1.8c-0.6,1-0.9,2.1-1.1,3l0,0c0,0.2,0,0.4,0,0.5c0,0.4-0.1,0.8-0.1,1.2c0,0.7,0.3,1.2,0.9,1.6\n\t\t\tc0.5,0.3,1,0.4,1.5,0.3c0.6-0.1,1-0.4,1.3-1c0.2-0.6,0.2-1.2,0.2-1.8c0-0.2,0-0.3,0-0.5c0-0.4-0.1-0.7,0-1.1\n\t\t\tc0.1-0.6,0.4-0.8,0.9-1c0.5-0.1,1,0,1.6,0.2c0.9,0.4,1.2,1.2,1,2.2c-0.3,1.5-1,2.5-2.1,3.1c-0.8,0.4-1.6,0.8-2.4,1.1l-0.7,0.3\n\t\t\tc-0.6,0.2-1.1,0.5-1.6,0.9c-0.7,0.6-1.4,1.4-1.6,2.7c-0.2,1.5,0.2,2.9,1.4,4.1c0.2,0.2,0.6,0.4,0.9,0.5c0.3,0.1,0.5,0.1,0.8,0.1\n\t\t\tc0.4,0,0.8-0.1,1.3-0.3c0.9-0.4,1.6-0.8,2.1-1.5c0.7-0.9,1.5-1.3,2.4-1.3c0,0,0.1,0,0.1,0c0.6,0,1.3-0.2,2-0.6\n\t\t\tc0.8-0.5,1.1-1.2,1-2.2C33.6,39.8,33.5,39.5,33.3,39.3z M28.1,41.8c0,0.3-0.1,0.6-0.4,0.8c-0.2,0.2-0.5,0.3-0.9,0.3\n\t\t\tc-0.1,0-0.2-0.1-0.2-0.1c-0.2-0.1-0.4-0.2-0.6-0.3c-0.5-0.3-0.9-0.3-1.4,0l-0.1,0c0,0-0.1,0.1-0.1,0.1c-0.4,0.2-0.7,0.3-0.9,0.1\n\t\t\tc-0.3-0.2-0.4-0.5-0.5-1c0-0.6,0.2-1.2,0.7-1.6c0.6-0.5,1.3-0.8,2.1-0.9c0.6,0,1.2,0.3,1.6,0.8C27.9,40.5,28.1,41.2,28.1,41.8z\"/>\n\t\t<path class=\"st0\" d=\"M8.4,26.6c0.6,0.2,1.2,0,1.7-0.4c0.3-0.3,0.6-0.7,0.9-1c0.4-0.6,0.6-1.4,0.8-2.2c0.1-0.3,0.2-0.7,0.3-1.1\n\t\t\tc0.2-0.6,0.7-1,1.3-1.1c0.6-0.1,1.1,0.2,1.2,0.7c0.4,1.4,0.3,2.5-0.4,3.5c-0.6,0.8-1,1.6-1.3,2.5c-0.2,0.7-0.1,1.4,0.3,2\n\t\t\tc0.2,0.3,0.5,0.5,0.8,0.5c0.8,0.1,1.6-0.4,2-1.3c0.1-0.2,0.1-0.3,0.2-0.5c0.5-1.9,0.6-3.6,0.4-5.3c-0.3-1.7-1-3.4-2.2-5.1\n\t\t\tc-1-1.4-2.3-2.7-3.9-3.9c-0.4-0.3-0.9-0.5-1.3-0.7c-1-0.3-1.9,0-2.5,1c-0.3,0.5-0.4,1-0.3,1.5c0.1,0.4,0.4,0.8,0.9,1\n\t\t\tc0.5,0.2,1,0.3,1.4,0.3c0.3,0,0.5,0,0.8,0c0.2,0,0.4,0,0.6,0c0.3,0,0.7,0.2,0.9,0.8c0.1,0.3,0.1,0.6,0.1,0.9\n\t\t\tc-0.1,1.4-0.5,2.6-1.4,3.6c-0.5,0.6-1.1,0.9-1.7,1c-0.2-0.1-0.4-0.3-0.5-0.5c-0.1-0.4-0.3-0.8-0.3-1.2c-0.1-0.2-0.1-0.5-0.1-0.7\n\t\t\tc0-0.2,0-0.3-0.1-0.5c-0.1-0.6-0.4-1.2-0.7-1.6c-0.4-0.5-0.8-0.6-1.3-0.5c-0.4,0.1-0.7,0.3-1,0.5C2.8,19.7,2,21,1.5,22.7\n\t\t\tc-0.5,1.8-0.6,3.7-0.2,5.8c0.1,0.5,0.3,1,0.5,1.5C2.1,30.7,2.5,31,3.1,31c0.2,0,0.4,0,0.6-0.1c0.5-0.2,1-0.5,1.4-1.1\n\t\t\tc0.5-0.6,0.5-1.2,0-1.7c-0.2-0.3-0.5-0.5-0.9-0.5c-0.4-0.1-0.7-0.3-0.9-0.6c-0.9-1.8-0.7-3.7,0.7-5c0.3-0.2,0.5-0.3,0.8-0.3\n\t\t\tc0.3,0,0.5,0.2,0.7,0.5c0.2,0.3,0.4,0.7,0.6,1.1c0.1,0.3,0.3,0.6,0.4,0.9C6.6,24.5,6.8,25,7,25.4C7.3,26,7.8,26.5,8.4,26.6z\"/>\n\t\t<path class=\"st0\" d=\"M55.6,25c0.3-0.3,0.5-0.8,0.7-1.3c0.2-0.6,0-1.1-0.4-1.5c-0.5-0.6-1.2-0.7-2-0.4c-0.2,0.1-0.3,0.1-0.5,0.2\n\t\t\tc-0.1,0.1-0.3,0.1-0.4,0.2c-0.6,0.2-1.2-0.1-1.4-0.8c-0.1-0.2-0.1-0.3-0.1-0.5c0-0.1,0-0.2-0.1-0.3c0-0.1-0.1-0.3-0.1-0.4\n\t\t\tc-0.1-0.3-0.2-0.7-0.3-1c-0.3-0.9-0.9-1.3-1.6-1.3c0,0-0.1,0-0.1,0c-0.3,0-0.7,0-1,0c-1,0.2-1.6,1-1.5,2.2c0,0.3,0.1,0.6,0.2,0.9\n\t\t\tc0.1,0.6,0,1-0.4,1.4c-0.1,0.1-0.2,0.2-0.4,0.3c-0.8,0.6-1.2,1.5-1.2,2.6c0,0.7,0.1,1.4,0.5,2.1c0.3,0.7,0.3,1.4,0,2\n\t\t\tc-0.1,0.3-0.3,0.6-0.5,0.8c-0.1,0.1-0.1,0.2-0.2,0.2c-0.1,0.1-0.2,0.2-0.2,0.3c-0.1,0.2-0.3,0.4-0.4,0.6c-0.4,0.8-0.5,1.7-0.3,2.5\n\t\t\tc0.3,1.1,1.2,1.8,2.2,1.8c0,0,0.1,0,0.1,0c0.5,0,1-0.3,1.4-0.8c0.1-0.1,0.2-0.3,0.3-0.4c0.1-0.1,0.2-0.2,0.3-0.3\n\t\t\tc0.7-0.8,1.7-0.9,2.5-0.2c0.2,0.2,0.4,0.3,0.5,0.5c0.5,0.5,1.1,0.9,1.9,1c1,0.3,1.9-0.2,2.3-1.1c0.7-1.6,0.6-3-0.2-4.4\n\t\t\tc-0.2-0.4-0.5-0.7-0.7-1c-0.3-0.4-0.4-0.9-0.2-1.5C54.5,26.6,55,25.8,55.6,25z M53.4,25.4c-0.1,0.4-0.2,0.9-0.3,1.3\n\t\t\tc-0.1,0.3-0.1,0.5-0.2,0.8c-0.2,0.7-0.3,1.7,0.3,2.7c0.2,0.3,0.4,0.7,0.5,1.1c0.1,0.2,0.1,0.4,0.2,0.6c0,0.1,0,0.1,0.1,0.2\n\t\t\tc-0.3,0.4-0.6,0.6-1,0.7c-0.3,0.1-0.5,0-0.8-0.3c-0.3-0.3-0.5-0.6-0.7-0.8c-0.4-0.4-0.7-0.7-1.1-0.7c-0.3,0-0.6,0.1-1,0.3\n\t\t\tc-0.2,0.1-0.3,0.2-0.5,0.3c-0.2,0.1-0.4,0.2-0.5,0.3c-0.2,0.1-0.4,0.2-0.6,0.2c-0.2,0-0.4,0-0.6-0.2c-0.1-0.1-0.2-0.3-0.2-0.6\n\t\t\tc0-1.1,0-2,0.1-2.8c0.1-0.7,0.2-1.5,0.5-2.2c0,0,0-0.1,0.1-0.1c0.1-0.1,0.1-0.3,0.2-0.4l0,0c0.5-0.7,1-1.4,1.7-1.9\n\t\t\tc0.2-0.1,0.4-0.2,0.6-0.3c0.2,0,0.3,0,0.5,0.2c0.3,0.2,0.9,0.6,2.1,0.8l0,0l0,0c0.3,0,0.6,0,0.7,0.2\n\t\t\tC53.4,24.9,53.4,25.2,53.4,25.4z\"/>\n\t\t<path class=\"st0\" d=\"M22.9,18.6c0.7,0.8,0.8,1.7,0.4,2.7c-0.1,0.1-0.1,0.2-0.2,0.3c-0.1,0.1-0.2,0.3-0.2,0.4l-0.1,0.3\n\t\t\tc-0.2,0.4-0.3,0.8-0.4,1.2c-0.2,1.1,0.1,2,1,2.9c0.4,0.4,0.8,0.6,1.3,0.6c0.3,0,0.6-0.1,1-0.3c0.5-0.2,0.9-0.7,1.1-1.3\n\t\t\tc0.1-0.1,0.1-0.3,0.1-0.4c0-0.1,0.1-0.2,0.1-0.3c0.1-0.4,0.4-0.6,0.8-0.6c0.4-0.1,0.8,0,1.2,0.1c0.8,0.4,1.6,0.4,2.4,0.4\n\t\t\tc0,0,0,0,0,0c0.3,0,0.5,0,0.8-0.1c0.1,0,0.2,0,0.3-0.1l0,0c0.8-0.3,1.1-0.8,1.1-1.6c0-0.8-0.2-1.5-0.8-2c-0.4-0.3-0.7-0.5-1.1-0.4\n\t\t\tc-0.6,0.1-1.3,0.3-1.8,1c-0.3,0.4-0.6,0.7-1.1,0.8c-1.2,0.3-2.1,0-2.9-0.9c-1.3-1.5-1.9-3.1-2-4.9c0-1,0.2-1.9,0.7-2.6\n\t\t\tc0.4-0.6,1-0.8,1.6-0.6c0.6,0.2,1.2,0.5,1.6,1c0.4,0.5,0.7,1,0.7,1.7c0,0.2,0,0.5,0.1,0.7c0.1,1.1,0.8,1.8,1.7,1.8c0,0,0,0,0,0\n\t\t\tc0.6,0,1.2-0.4,1.5-0.9c0.3-0.5,0.4-1.1,0.2-1.7c-0.5-1.3-1.1-2.3-1.8-2.9c-0.6-0.6-1.3-1-2.2-1.4c-0.3-0.1-0.6-0.3-0.9-0.5\n\t\t\tc-0.5-0.3-0.8-0.9-1.1-1.7c-0.2-0.7-0.7-1.2-1.4-1.4C24.4,7.9,24,8,23.8,8.3c-0.6,0.6-0.8,1.4-0.7,2.2c0.1,0.5,0.3,0.9,0.5,1.2\n\t\t\tc0.3,0.6,0.3,0.9,0,1.3c-0.3,0.4-0.8,0.8-1.2,1.2c-0.5,0.4-0.7,0.9-0.7,1.6c0,0.5,0.1,1,0.4,1.4C22.2,17.8,22.5,18.2,22.9,18.6z\"\n\t\t\t/>\n\t\t<path class=\"st0\" d=\"M34.2,22.2c0.3,1.3,0.3,2.4-0.1,3.4c-0.3,1.1-0.6,2.3-0.9,3.4l-0.1,0.5c-0.1,0.6-0.2,1.2-0.1,1.8\n\t\t\tc0.1,1,0.8,1.6,1.7,1.5c0.7,0,1.1-0.5,1.1-1.2c0-0.6,0-1.1-0.1-1.6c-0.3-1.5-0.3-2.9-0.2-4.3c0-0.6,0.1-1,0.3-1.3\n\t\t\tc0.1-0.2,0.2-0.3,0.2-0.5c0.1-0.2,0.2-0.4,0.3-0.6c0.5-1,1.4-1.3,2.5-0.9l0,0c0,0.1-0.1,0.2-0.1,0.3c-0.3,0.6-0.5,1.1-0.7,1.7\n\t\t\tc-0.4,1.8,0.2,3.8,0.6,5.2c0.2,0.7,0.4,1.3,0.4,1.7c0,0.7,0.4,1.3,0.9,1.7c0.3,0.2,0.7,0.3,1.1,0.3c0.3,0,0.6-0.1,0.9-0.2\n\t\t\tc0,0,0,0,0.1,0c0.1,0,0.2-0.1,0.2-0.1c0.1-0.1,0.1-0.1,0.2-0.2c0.2-0.2,0.4-0.5,0.6-0.7c0.4-0.7,0.3-1.5-0.3-2.1\n\t\t\tc-0.1-0.1-0.1-0.1-0.2-0.2c-0.1-0.1-0.1-0.1-0.2-0.2c-0.4-0.4-2.3-4-2.5-4.7c-0.1-0.5,0-1,0.2-1.3c0.2-0.3,0.6-0.5,1.1-0.5\n\t\t\tc0,0,0,0,0,0c0.2,0,0.4,0,0.5,0c0.3,0,0.6,0,0.9,0l0.1,0c0.3,0,0.7,0,1-0.2c1.8-0.9,2.6-2.8,2.1-4.8c-0.2-0.8-0.6-1.3-1.1-1.4\n\t\t\tc-0.3-0.1-0.7-0.1-1.2-0.1c-0.6,0-1.3,0.3-1.8,0.6l-0.1,0c-0.8,0.4-1.7,0.3-2.4-0.2c-0.4-0.3-0.8-0.7-1.1-1\n\t\t\tc-0.6-0.6-1.2-0.9-1.8-1.2c-0.6-0.2-1.3-0.4-2.1-0.2c-0.7,0.2-1.1,0.7-1.3,1.4c-0.2,1.1-0.1,2,0.3,2.9C33.7,20.1,34,21,34.2,22.2z\n\t\t\t M36,17.1c0.2,0,0.3,0.1,0.4,0.2l0.1,0.1c0.3,0.3,0.6,0.6,0.9,0.9c0.7,0.9,1.6,1.2,2.6,1l0.3-0.1c0.3-0.1,0.7-0.2,1-0.2\n\t\t\tc0.2,0,0.4-0.1,0.6,0c0.3,0,0.6,0.2,0.7,0.6c0.1,0.4,0.1,0.7-0.2,1c-0.3,0.4-0.8,0.5-1.2,0.4c-0.9-0.2-1.7-0.4-2.5-0.6\n\t\t\tc-0.6-0.2-1.2-0.1-1.7,0.4c-0.6,0.5-0.8,0.5-1.3-0.2c-0.5-0.6-0.8-1.3-0.8-2.1l0,0c-0.1-0.6,0.2-1,0.7-1.3\n\t\t\tC35.7,17.1,35.9,17.1,36,17.1z\"/>\n\t\t<path class=\"st0\" d=\"M16.4,18.4c0.3,0.5,0.6,1,1.2,1.4c0.2,0.2,0.4,0.3,0.6,0.5c0.2,0.1,0.3,0.2,0.5,0.4c0.9,0.8,1.2,2.2,0.9,3.3\n\t\t\tc-0.3,1.2-0.8,2.4-1.6,3.5c-0.5,0.8-0.9,1.7-1.1,2.7c-0.3,1.2-0.2,2.1,0.1,3c0.2,0.4,0.4,0.9,0.9,1c0.1,0,0.3,0.1,0.4,0.1\n\t\t\tc0.4,0.1,0.6,0.2,0.7,0.2c0,0,0,0,0,0l0.1,0c0,0,0.1,0,0.1,0c0,0,0.1,0,0.1,0c1,0.1,1.8-0.6,2.2-1.7c0.1-0.4,0.2-0.8,0.3-1.2\n\t\t\tl0-0.2c0.1-0.5,0-1-0.3-1.4c-0.3-0.5-0.5-0.8-0.8-1.1c-0.3-0.4-0.4-0.8-0.5-1.3c-0.1-0.7,0-1.4,0.4-2.2c0.5-1.1,0.5-2.2,0.2-3.4\n\t\t\tc-0.2-0.8-0.5-1.5-0.7-2.1c-0.4-0.9-0.6-1.9-0.5-2.9c0-0.7,0-1.3-0.2-2c-0.1-0.6-0.5-1.1-0.9-1.4c-0.4-0.2-0.9-0.2-1.4,0.1\n\t\t\tc-1,0.6-1.5,1.9-1.3,3.2C16,17.5,16.2,17.9,16.4,18.4z\"/>\n\t</g>\n\t<path class=\"st0\" d=\"M55.2,16.8v0.5h-1v2.5h-0.6v-2.5h-1v-0.5H55.2z M58.4,19.8l-0.1-1.8c0-0.2,0-0.5,0-0.8h0\n\t\tc-0.1,0.3-0.2,0.6-0.3,0.9l-0.5,1.7h-0.6l-0.5-1.7c-0.1-0.2-0.1-0.6-0.2-0.8h0c0,0.3,0,0.6,0,0.8l-0.1,1.8h-0.6l0.2-3h0.9l0.5,1.5\n\t\tc0.1,0.2,0.1,0.4,0.2,0.8h0c0.1-0.3,0.1-0.5,0.2-0.7l0.5-1.5h0.9l0.2,3H58.4z\"/>\n</g>\n</svg></a>\n</div>\n            <div class=\"logo-bar\">\n                <div class=\"tagline\"><button class = \"menu\" ><a href=\"https://www.instagram.com/microbar.us/\"><i class=\"fa fa-instagram\" style=\"font-size:36px; color:white;\"></i></a></button></div>\n                <div class=\"tagline\"><button class = \"menu\" ><i class=\"fa fa-twitter\" style=\"font-size:36px; color:white;\"></i></button></div>\n                <div class=\"toggle\"><button class = \"menu\" ><i class=\"fa fa-bars\" style=\"font-size:36px;color:white;\"></i></button></div>\n            </div>\n        </div>\n        <div class=\"overlay\">\n            <div class=\"whitespace\"></div>\n            <div class=\"discover item\">\n                <div class=\"col-3\"><p class = \"discover-p\">// &nbsp;&nbsp; discover</p></div>\n                <div class=\"col-2\">\n                    <div class=\"link\"><a href=\"index.html\">home</a></div>\n                    <div class=\"link\"><a href=\"mainline.html\">mainline</a></div>\n                    <div class=\"link\"><a href=\"quickstrike.html\">quickstrike</a></div>\n                    <div class=\"link\"><a href=\"liveresin.html\">live resin</a></div>\n                    <div class=\"link\"><a href=\"dual.html\">dual</a></div>\n                </div>\n            </div>\n             <div class=\"discover item\">\n                <div class=\"col-1\"><p class = \"discover-p\" >// &nbsp;&nbsp; flavors</p></div>\n                <div class=\"col-2\">\n                    <div class=\"link\"><a href=\"strawberryfields.html\">strawberry fields</a></div>\n                    <div class=\"link\"><a href=\"mangosunset.html\">mango sunset</a></div>\n                    <div class=\"link\"><a href=\"blueberrykush.html\">blueberry kush</a></div>\n                    <div class=\"link\"><a href=\"pinklemonade.html\">pink lemonade</a></div>\n                    <div class=\"link\"><a href=\"watermelonmimosa.html\">watermelon mimosa</a></div>\n                    <div class=\"link\"><a href=\"pinklychee.html\">pink lychee</a></div>\n                </div>\n                  <div class=\"col-2\">\n                    <div class=\"link\"><a href=\"peachdriver.html\">peach driver</a></div>\n                    <div class=\"link\"><a href=\"orangetangie.html\">orange tangie</a></div>\n                    <div class=\"link\"><a href=\"lemondiesel.html\">lemon diesel</a></div>\n                    <div class=\"link\"><a href=\"limehaze.html\">lime sorbet haze</a></div>\n                    <div class=\"link\"><a href=\"pineappleexpress.html\">pineapple express</a></div>\n                </div>\n            </div>\n            <div class=\"connect item\">\n                <div class=\"col-3\"><p class = \"discover-p\" >// &nbsp;&nbsp; connect</p></div>\n                <div class=\"col-2\">\n                    <span class=\"link\" ><a href=\"#\">twitter</a></span>\n                    <span class=\"discover-p\" >&nbsp;/&nbsp;</span>\n                    <span class=\"link\" ><a href=\"https://www.instagram.com/microbar.us/\">instagram</a></span>\n                    <span class=\"discover-p\" >&nbsp;/&nbsp;</span>\n                    <span class=\"link\" ><a href=\"#\">youtube</a></span>\n                </div>\n            </div>\n            <div class=\"legal item\">\n                <div class=\"col-3\"><p class = \"discover-p\" >// &nbsp;&nbsp; legal</p></div>\n                <div class=\"col-2\">\n                    <span class=\"link\" ><a href=\"#\">terms & conditions</a></span>\n                    <span class=\"discover-p\" >&nbsp;/&nbsp;</span>\n                    <span class=\"link\" ><a href=\"#\">privacy policy</a></span>\n                </div>\n            </div>\n        </div>\n    </div>\n\n    ";
    }
  }]);
  return MyHeader;
}( /*#__PURE__*/_wrapNativeSuper(HTMLElement));
customElements.define('my-header', MyHeader);
var MyLoader = /*#__PURE__*/function (_HTMLElement2) {
  _inherits(MyLoader, _HTMLElement2);
  var _super2 = _createSuper(MyLoader);
  function MyLoader() {
    _classCallCheck(this, MyLoader);
    return _super2.apply(this, arguments);
  }
  _createClass(MyLoader, [{
    key: "connectedCallback",
    value: function connectedCallback() {
      this.innerHTML = "\n\t<div class=\"loader-wrapper\">\n                <div class=\"loader\">\n                    <img  class= \"intro microverse\" src=\"assets/mv-01.gif\">\n                </div>\n                 <div class=\"loader-section section-left\"></div>\n                 <div class=\"loader-section section-right\"></div>\n             </div>\n\n    ";
    }
  }]);
  return MyLoader;
}( /*#__PURE__*/_wrapNativeSuper(HTMLElement));
customElements.define('my-loader', MyLoader);
},{}],"../../../.nvm/versions/node/v21.2.0/lib/node_modules/parcel-bundler/src/builtins/hmr-runtime.js":[function(require,module,exports) {
var global = arguments[3];
var OVERLAY_ID = '__parcel__error__overlay__';
var OldModule = module.bundle.Module;
function Module(moduleName) {
  OldModule.call(this, moduleName);
  this.hot = {
    data: module.bundle.hotData,
    _acceptCallbacks: [],
    _disposeCallbacks: [],
    accept: function (fn) {
      this._acceptCallbacks.push(fn || function () {});
    },
    dispose: function (fn) {
      this._disposeCallbacks.push(fn);
    }
  };
  module.bundle.hotData = null;
}
module.bundle.Module = Module;
var checkedAssets, assetsToAccept;
var parent = module.bundle.parent;
if ((!parent || !parent.isParcelRequire) && typeof WebSocket !== 'undefined') {
  var hostname = "" || location.hostname;
  var protocol = location.protocol === 'https:' ? 'wss' : 'ws';
  var ws = new WebSocket(protocol + '://' + hostname + ':' + "52538" + '/');
  ws.onmessage = function (event) {
    checkedAssets = {};
    assetsToAccept = [];
    var data = JSON.parse(event.data);
    if (data.type === 'update') {
      var handled = false;
      data.assets.forEach(function (asset) {
        if (!asset.isNew) {
          var didAccept = hmrAcceptCheck(global.parcelRequire, asset.id);
          if (didAccept) {
            handled = true;
          }
        }
      });

      // Enable HMR for CSS by default.
      handled = handled || data.assets.every(function (asset) {
        return asset.type === 'css' && asset.generated.js;
      });
      if (handled) {
        console.clear();
        data.assets.forEach(function (asset) {
          hmrApply(global.parcelRequire, asset);
        });
        assetsToAccept.forEach(function (v) {
          hmrAcceptRun(v[0], v[1]);
        });
      } else if (location.reload) {
        // `location` global exists in a web worker context but lacks `.reload()` function.
        location.reload();
      }
    }
    if (data.type === 'reload') {
      ws.close();
      ws.onclose = function () {
        location.reload();
      };
    }
    if (data.type === 'error-resolved') {
      console.log('[parcel] ✨ Error resolved');
      removeErrorOverlay();
    }
    if (data.type === 'error') {
      console.error('[parcel] 🚨  ' + data.error.message + '\n' + data.error.stack);
      removeErrorOverlay();
      var overlay = createErrorOverlay(data);
      document.body.appendChild(overlay);
    }
  };
}
function removeErrorOverlay() {
  var overlay = document.getElementById(OVERLAY_ID);
  if (overlay) {
    overlay.remove();
  }
}
function createErrorOverlay(data) {
  var overlay = document.createElement('div');
  overlay.id = OVERLAY_ID;

  // html encode message and stack trace
  var message = document.createElement('div');
  var stackTrace = document.createElement('pre');
  message.innerText = data.error.message;
  stackTrace.innerText = data.error.stack;
  overlay.innerHTML = '<div style="background: black; font-size: 16px; color: white; position: fixed; height: 100%; width: 100%; top: 0px; left: 0px; padding: 30px; opacity: 0.85; font-family: Menlo, Consolas, monospace; z-index: 9999;">' + '<span style="background: red; padding: 2px 4px; border-radius: 2px;">ERROR</span>' + '<span style="top: 2px; margin-left: 5px; position: relative;">🚨</span>' + '<div style="font-size: 18px; font-weight: bold; margin-top: 20px;">' + message.innerHTML + '</div>' + '<pre>' + stackTrace.innerHTML + '</pre>' + '</div>';
  return overlay;
}
function getParents(bundle, id) {
  var modules = bundle.modules;
  if (!modules) {
    return [];
  }
  var parents = [];
  var k, d, dep;
  for (k in modules) {
    for (d in modules[k][1]) {
      dep = modules[k][1][d];
      if (dep === id || Array.isArray(dep) && dep[dep.length - 1] === id) {
        parents.push(k);
      }
    }
  }
  if (bundle.parent) {
    parents = parents.concat(getParents(bundle.parent, id));
  }
  return parents;
}
function hmrApply(bundle, asset) {
  var modules = bundle.modules;
  if (!modules) {
    return;
  }
  if (modules[asset.id] || !bundle.parent) {
    var fn = new Function('require', 'module', 'exports', asset.generated.js);
    asset.isNew = !modules[asset.id];
    modules[asset.id] = [fn, asset.deps];
  } else if (bundle.parent) {
    hmrApply(bundle.parent, asset);
  }
}
function hmrAcceptCheck(bundle, id) {
  var modules = bundle.modules;
  if (!modules) {
    return;
  }
  if (!modules[id] && bundle.parent) {
    return hmrAcceptCheck(bundle.parent, id);
  }
  if (checkedAssets[id]) {
    return;
  }
  checkedAssets[id] = true;
  var cached = bundle.cache[id];
  assetsToAccept.push([bundle, id]);
  if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
    return true;
  }
  return getParents(global.parcelRequire, id).some(function (id) {
    return hmrAcceptCheck(global.parcelRequire, id);
  });
}
function hmrAcceptRun(bundle, id) {
  var cached = bundle.cache[id];
  bundle.hotData = {};
  if (cached) {
    cached.hot.data = bundle.hotData;
  }
  if (cached && cached.hot && cached.hot._disposeCallbacks.length) {
    cached.hot._disposeCallbacks.forEach(function (cb) {
      cb(bundle.hotData);
    });
  }
  delete bundle.cache[id];
  bundle(id);
  cached = bundle.cache[id];
  if (cached && cached.hot && cached.hot._acceptCallbacks.length) {
    cached.hot._acceptCallbacks.forEach(function (cb) {
      cb();
    });
    return true;
  }
}
},{}]},{},["../../../.nvm/versions/node/v21.2.0/lib/node_modules/parcel-bundler/src/builtins/hmr-runtime.js","main.js"], null)
//# sourceMappingURL=/main.1f19ae8e.js.map