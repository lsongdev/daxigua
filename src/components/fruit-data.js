import { reserveFruitMerge } from '../game/fruit-rules.js';

// The original fruit physics component, with pairwise merge reservation.
export function registerFruitData(e, t, n) {
    "use strict";
    cc._RF.push(t, "55375yB7OxHJ6SSoJ5ShoDj", "fruitData");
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
    var a = e("../common/PlayerInfo"),
      i = e("./GameFunction"),
      r = e("../Common/PoolManager"),
      s = e("../Common/Utils"),
      l = e("../common/DynamicLoad"),
      u = e("./MainGameUi"),
      d = e("./AudioManager"),
      p = cc._decorator,
      f = p.ccclass,
      h = p.property,
      m = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.levelNumber = 0, t.fruitNumber = 0, t.bianjieX = 0, t.pengzhuangCount = 0, t.notTargetTime = 0, t.returnNumber = !1, t.getNumberTime = 0, t.endCtrl = !1, t.endOne = 0, t.wallColl = 0, t.testEndDJS = 0, t.merging = false, t
        }
        return o(t, e), t.prototype.onLoad = function () { }, t.prototype.start = function () {
          this.bianjieX = 360 - this.node.width / 2
        }, t.prototype.update = function (e) {
          var t = this;
          if (this.node.x < -this.bianjieX && (this.node.x = -this.bianjieX), this.node.x > this.bianjieX && (this.node.x = this.bianjieX), this.notTargetTime += e, this.returnNumber && (this.scheduleOnce(function () {
            t.getNumberTime = 0
          }, .25), this.returnNumber = !1), "fruitNode" == this.node.parent?.name && (this.testEndDJS += e), a.default.GameUpdateCtrl && !this.merging && this.node.y + this.node.width / 2 > cc.find("Canvas/lineNode").children[0].y && 0 == this.pengzhuangCount && this.endCtrl && 0 == this.endOne && this.testEndDJS > 3) {
            a.default.GameUpdateCtrl = !1, a.default.playerTouch = !1;
            for (var n = 0; n < cc.find("Canvas/fruitNode").children.length; n++) cc.find("Canvas/fruitNode").children[n].removeComponent(cc.PhysicsCircleCollider), cc.find("Canvas/fruitNode").children[n].removeComponent(cc.RigidBody);
            this.node.color = cc.Color.RED, cc.tween(this.node).to(.3, {
              opacity: 0
            }).to(.3, {
              opacity: 255
            }).union().repeat(3).call(function () {
              i.default.Instance.end(), cc.find("Canvas/lineNode").children[0].active = !1
            }).start(), this.endOne++
          }
        }, t.prototype.setGridInfo = function () { }, t.prototype.getNumber = function () {
          var e = this.getNumberTime;
          return this.getNumberTime++, this.returnNumber = !0, e
        }, t.prototype.onBeginContact = function (e, t, n) {
          var o = this;
          if (!a.default.GameUpdateCtrl || this.merging) return;
          if ("downwall" == n.node.group && (t.node.parent = cc.find("Canvas/fruitNode"), 0 == this.wallColl && (d.default.Instance.Play(5, !1, 1), this.wallColl++)), "fruit" == n.node.group) {
            if (this.endCtrl = !0, t.node.y < n.node.y) return;
            t.node.parent = cc.find("Canvas/fruitNode"), i.default.Instance.fruitHeigth = i.default.Instance.findHighestFruit(), null != t.node.getComponent(cc.RigidBody) && (t.node.getComponent(cc.RigidBody).angularVelocity = 0);
            const otherFruit = n.node.getComponent("fruitData");
            if (!reserveFruitMerge(this, otherFruit)) return;
            const c = this.fruitNumber;
            c < 9 ? (this.pengzhuangCount += 1, (a.default.score += this.fruitNumber + 1, u.default.Instance.SetScoreTween(a.default.score), n.node.getComponent(cc.PhysicsCircleCollider).radius = 0, n.node.getComponent(cc.PhysicsCircleCollider).apply(), this.node.getComponent(cc.PhysicsCircleCollider).radius = 0, this.node.getComponent(cc.PhysicsCircleCollider).apply(), cc.tween(t.node).to(.1, {
              position: n.node.position
            }).call(function () {
              i.default.Instance.createFruitSui(o.fruitNumber, n.node.position), i.default.Instance.createFruitL(o.fruitNumber, n.node.position, n.node.width), i.default.Instance.createLevelUpFruit(o.fruitNumber + 1, n.node.position), n.node.active = !1, t.node.active = !1, n.node.destroy(), t.node.destroy()
            }).start())) : c === 9 && (this.pengzhuangCount += 1, (a.default.score += this.fruitNumber + 1, u.default.Instance.SetScoreTween(a.default.score), n.node.getComponent(cc.PhysicsCircleCollider).radius = 0, n.node.getComponent(cc.PhysicsCircleCollider).apply(), this.node.getComponent(cc.PhysicsCircleCollider).radius = 0, this.node.getComponent(cc.PhysicsCircleCollider).apply(), a.default.playerTouch = !1, cc.tween(t.node).to(.1, {
              position: n.node.position
            }).call(function () {
              i.default.Instance.createFruitSui(o.fruitNumber, n.node.position), i.default.Instance.createFruitL(o.fruitNumber, n.node.position, n.node.width), i.default.Instance.createLevelUpFruit(o.fruitNumber + 1, n.node.position);
              var e = cc.find("Canvas/upEffectParent").getChildByName("daxigua");
              e.active = !0, e.opacity = 0, cc.tween(e).to(.5, {
                opacity: 150
              }).start();
              var c = new cc.Node;
              c.addComponent(cc.Sprite).spriteFrame = l.default.Instance.fruit[10], c.parent = cc.find("Canvas/upEffectParent"), c.position = cc.v2(0, -500), c.scale = 0;
              var r = new cc.Node;
              r.addComponent(cc.Sprite).spriteFrame = l.default.Instance.caidia[6], r.scale = 3, r.parent = c, r.position = cc.v2(0), cc.tween(r).by(5, {
                angle: 360
              }).repeatForever().start();
              var s = new cc.Node;
              s.addComponent(cc.Sprite).spriteFrame = l.default.Instance.fruit[10], s.parent = c, s.position = cc.v2(0), d.default.Instance.Play(4, !1, 1), i.default.Instance.ribbonEffect(cc.v2(0, 0)), c.runAction(cc.sequence(cc.spawn(cc.jumpBy(1, 0, 0, 300, 1), cc.scaleTo(1, 1)), cc.delayTime(1), cc.spawn(cc.moveTo(1, cc.v2(0, 500)), cc.scaleTo(1, 0)), cc.callFunc(function () {
                a.default.score += 100, u.default.Instance.SetScoreTween(a.default.score), e.active = !1, a.default.playerTouch = a.default.GameUpdateCtrl, c.destroy()
              }))), n.node.active = !1, t.node.active = !1, n.node.destroy(), t.node.destroy()
            }).start()))
          }
        }, t.prototype.createBoom = function () {

          var e = r.default.Spawn("boom", cc.find("Canvas/upEffectParent"));
          e.position = this.node.position, e.runAction(cc.sequence(cc.delayTime(.5), cc.fadeOut(.5)))
        }, t.prototype.createStar = function () {
          var e = r.default.Spawn("star", cc.find("Canvas/upEffectParent"));
          e.scale = s.default.Random(.1, 1);
          var t = this.node.x + this.node.width / 2,
            n = this.node.x - this.node.width / 2,
            o = this.node.y;
          e.position = cc.v2(s.default.RandomInteger(n, t), o), e.runAction(cc.fadeOut(2))
        }, t.prototype.planeBoomEffect = function () {
          console.log('12')
          r.default.Spawn("boom", cc.find("Canvas/upEffectParent")).position = s.default.convetOtherNodeSpaceAR(this.node, cc.find("Canvas/upEffectParent"))
        }, t.prototype.clockEoilffect = function (e, t) {
          console.log('12')

          for (var n = 0; n < 3; n++) setTimeout(function () {
            var t = r.default.Spawn("star", cc.find("Canvas/upEffectParent"));
            t.position = e.position, t.scale = .3, t.runAction(cc.sequence(cc.scaleTo(.5, 1.1), cc.fadeOut(.5)))
          }, 300 * n)
        }, t.prototype.addScoreEffect = function () {
          console.log('12')

          var e = r.default.Spawn("add1", cc.find("Canvas/mainGameUi"));
          e.position = cc.find("Canvas/mainGameUi").children[0].position.add(cc.v2(0, 50)), e.runAction(cc.spawn(cc.moveBy(.5, 0, 50), cc.fadeOut(.5)))
        }, c([h()], t.prototype, "fruitNumber", void 0), t = c([f], t)
      }(cc.Component);
    n.default = m, cc._RF.pop()
}
