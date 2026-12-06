// Cocos Creator 2.x registration adapter: preserve the original RF UUID and serialized fields.
export function registerPoolManager(e, t, n) {
    "use strict";
    cc._RF.push(t, "42678O0bOREZKAMjCljpxI3", "PoolManager");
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
          return t.allPrefab = [], t.allPrefabMap = null, t.poolMap = null, t
        }
        var n;
        return o(t, e), n = t, t.prototype.onLoad = function () {
          if (n.Instance && n.Instance !== this) n.Instance.destroy();
          n.Instance = this;
          this.allPrefabMap = new Map();
          this.poolMap = new Map();
          for (const prefab of this.allPrefab) {
            if (!prefab || this.poolMap.has(prefab.name)) continue;
            this.allPrefabMap.set(prefab.name, prefab);
            this.poolMap.set(prefab.name, new cc.NodePool());
          }
        }, t.Spawn = function (name, parent = null) {
          const manager = n.Instance;
          const pool = manager?.poolMap?.get(name);
          if (!pool) {
            cc.warn("no prefab named " + name);
            return null;
          }
          const node = pool.size() > 0 ? pool.get() : cc.instantiate(manager.allPrefabMap.get(name));
          if (node && parent != null) node.parent = parent;
          return node;
        }, t.Despawn = function (name, node) {
          const pool = n.Instance?.poolMap?.get(name);
          if (!pool || !node || !cc.isValid(node, true)) return null;
          pool.put(node);
        }, t.GetPrefab = function (name) {
          return n.Instance?.allPrefabMap?.get(name) || null;
        }, t.Preload = function (name, count) {
          const manager = n.Instance;
          const pool = manager?.poolMap?.get(name);
          if (!pool) return null;
          for (let index = 0; index < count; index++) {
            pool.put(cc.instantiate(manager.allPrefabMap.get(name)));
          }
        }, t.prototype.onDestroy = function () {
          if (this.poolMap) {
            for (const pool of this.poolMap.values()) pool.clear();
            this.poolMap.clear();
          }
          this.allPrefabMap?.clear();
          if (n.Instance === this) n.Instance = null;
        }, t.Instance = null, c([r([cc.Prefab])], t.prototype, "allPrefab", void 0), t = n = c([i], t)
      }(cc.Component);
    n.default = s, cc._RF.pop()
}
