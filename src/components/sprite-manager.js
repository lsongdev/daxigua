// Cocos Creator 2.x registration adapter: preserve the original RF UUID and serialized fields.
export function registerSpriteManager(e, t, n) {
    "use strict";
    cc._RF.push(t, "4aec9V8qWdDa5TaF3chhmaO", "SpriteManager");
    var o = this && this.__extends || function () {
      var e = function (t, n) {
        return (e = Object.setPrototypeOf || {
          __proto__: []
        }
          instanceof Array && function (e, t) {
            e.__proto__ = t
          } || function (e, t) {
            for (var n in t) t.hasOwnProperty(n) && (e[n] = t[n])
          })(t, n)
      };
      return function (t, n) {
        function o() {
          this.constructor = t
        }
        e(t, n), t.prototype = null === n ? Object.create(n) : (o.prototype = n.prototype, new o)
      }
    }(),
      c = this && this.__decorate || function (e, t, n, o) {
        var c, a = arguments.length,
          i = a < 3 ? t : null === o ? o = Object.getOwnPropertyDescriptor(t, n) : o;
        if ("object" == typeof Reflect && "function" == typeof Reflect.decorate) i = Reflect.decorate(e, t, n, o);
        else
          for (var r = e.length - 1; r >= 0; r--)(c = e[r]) && (i = (a < 3 ? c(i) : a > 3 ? c(t, n, i) : c(t, n)) || i);
        return a > 3 && i && Object.defineProperty(t, n, i), i
      };
    Object.defineProperty(n, "__esModule", {
      value: !0
    });
    var a = cc._decorator,
      i = a.ccclass,
      r = a.property,
      s = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.atlas = [], t.allSpriteFrame = [], t.atlasMap = null, t.spriteFrameMap = null, t
        }
        var n;
        return o(t, e), n = t, t.prototype.onLoad = function () {
          if (n.Instance && n.Instance !== this) n.Instance.destroy();
          n.Instance = this, this.atlasMap = new Map;
          for (var e = 0; e < this.atlas.length; e++) {
            var t = this.atlas[e].name.split(".", 1);
            this.atlasMap.set(t[0], this.atlas[e])
          }
          this.spriteFrameMap = new Map;
          for (e = 0; e < this.allSpriteFrame.length; e++) {
            var o = this.allSpriteFrame[e].name.split(".", 1);
            this.spriteFrameMap.set(o[0], this.allSpriteFrame[e])
          }
        }, t.prototype.GetSpriteFrame = function (e) {
          return this.spriteFrameMap.has(e) ? this.spriteFrameMap.get(e) : null
        }, t.prototype.onDestroy = function () {
          if (n.Instance === this) n.Instance = null;
        }, t.Instance = null, c([r(cc.SpriteAtlas)], t.prototype, "atlas", void 0), c([r(cc.SpriteFrame)], t.prototype, "allSpriteFrame", void 0), t = n = c([i], t)
      }(cc.Component);
    n.default = s, cc._RF.pop()
}
