import { clampFruitX, nextFruitIndex, touchId } from '../game/fruit-rules.js';

// Creator's legacy registration adapter; the touch behavior is ordinary JS.
export function registerInputController(e, t, n) {
    "use strict";
    cc._RF.push(t, "2fb79pURUZExoy/hAOtHdvz", "InputController");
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
    var a = e("./GameFunction"),
      i = e("../common/PlayerInfo"),
      r = e("../Common/PoolManager"),
      s = e("../Common/Utils"),
      l = cc._decorator,
      u = l.ccclass,
      d = l.property,
      p = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.Rocker = null, t.stick = null, t.Max_r = 100, t.RockerJS = null, t.speed = 400, t.Arrow = null, t.knife = null, t.startPoint = null, t.touchPoint = null, t.endPoint = null, t.ddir = cc.v2(0, 0), t.isCut = !1, t.comboTime = 0, t.comboInterval = .4, t.comboNumber = 0, t.comboMaxNum = 7, t.createFruitCount = 0, t.istest = !1, t.activeTouch = null, t.touchOpen = false, t
        }
        var n;
        return o(t, e), n = t, t.prototype.onLoad = function () {
          null != n.Instance && n.Instance.destroy(), n.Instance = this
        }, t.prototype.start = function () {
          this.openTouch(), this.RockerJS = this.Rocker.getComponent("Rocker")
        }, t.prototype.openTouch = function () {
          if (this.touchOpen) return;
          this.touchOpen = true;
          const events = cc.Node.EventType;
          this.node.on(events.TOUCH_START, this.onTouchStart, this);
          this.node.on(events.TOUCH_MOVE, this.onTouchMove, this);
          this.node.on(events.TOUCH_END, this.onTouchEnd, this);
          this.node.on(events.TOUCH_CANCEL, this.onTouchCancel, this);
        }, t.prototype.getTarget = function () {
          return i.default.playerTouch && i.default.GameUpdateCtrl
            ? a.default.Instance.targetFruit : null;
        }, t.prototype.moveTarget = function (fruit, event) {
          const position = fruit.parent.convertToNodeSpaceAR(event.getLocation());
          fruit.x = clampFruitX(position.x, fruit.width);
        }, t.prototype.onTouchStart = function (event) {
          const fruit = this.getTarget();
          if (!fruit || this.activeTouch !== null) return;
          this.activeTouch = touchId(event);
          this.moveTarget(fruit, event);
        }, t.prototype.onTouchMove = function (event) {
          const fruit = this.getTarget();
          if (fruit && this.activeTouch === touchId(event)) this.moveTarget(fruit, event);
        }, t.prototype.onTouchEnd = function (event) {
          if (this.activeTouch !== touchId(event)) return;
          this.activeTouch = null;
          const fruit = this.getTarget();
          if (!fruit) return;
          // Use the actual release position, not a stale tween position.
          this.moveTarget(fruit, event);
          const collider = fruit.getComponent(cc.PhysicsCircleCollider);
          const body = fruit.getComponent(cc.RigidBody);
          if (!collider || !body) return;
          collider.radius = fruit.height / 2;
          collider.apply();
          body.type = cc.RigidBodyType.Dynamic;
          body.linearVelocity = cc.v2(0, -800);
          a.default.Instance.targetFruit = null;
          this.scheduleOnce(() => {
            if (!i.default.GameUpdateCtrl || !a.default.Instance) return;
            a.default.Instance.createOneFruit(nextFruitIndex(this.createFruitCount++));
          }, .5);
        }, t.prototype.onTouchCancel = function (event) {
          if (this.activeTouch === touchId(event)) this.activeTouch = null;
        }, t.prototype.closeTouch = function () {
          this.activeTouch = null;
          if (!this.touchOpen) return;
          this.touchOpen = false;
          const events = cc.Node.EventType;
          this.node.off(events.TOUCH_START, this.onTouchStart, this);
          this.node.off(events.TOUCH_MOVE, this.onTouchMove, this);
          this.node.off(events.TOUCH_END, this.onTouchEnd, this);
          this.node.off(events.TOUCH_CANCEL, this.onTouchCancel, this);
        }, t.prototype.onDestroy = function () {
          this.closeTouch();
          if (n.Instance === this) n.Instance = null;
        }, t.prototype.addScore = function () {
          var e = r.default.Spawn("addScore", cc.find("Canvas/downEffParent"));
          e.position = cc.v2(0, 200), e.scale = 0, e.opacity = 255, e.children[1].getComponent(cc.Label).string = this.comboNumber.toString(), e.runAction(cc.sequence(cc.spawn(cc.scaleTo(.5, 1), cc.moveBy(.5, 0, 200)), cc.fadeOut(.5), cc.callFunc(function () {
            r.default.Despawn("addScore", e)
          })))
        }, t.Instance = null, c([d(cc.Node)], t.prototype, "Rocker", void 0), c([d(cc.Node)], t.prototype, "stick", void 0), c([d], t.prototype, "Max_r", void 0), c([d(cc.Node)], t.prototype, "Arrow", void 0), c([d(cc.Node)], t.prototype, "knife", void 0), t = n = c([u], t)
      }(cc.Component);
    n.default = p, cc._RF.pop()
}
