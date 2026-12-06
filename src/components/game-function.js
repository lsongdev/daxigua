import { highestFruitTop } from '../game/fruit-rules.js';

// Core scene component; the registration UUID and serialized fields are unchanged.
export function registerGameFunction(e, t, n) {
    "use strict";
    cc._RF.push(t, "922f3dsGCZCHbXJvwDr0rdF", "GameFunction");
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
      i = e("./MainGameUi"),
      r = e("../Common/PoolManager"),
      s = e("../Common/Utils"),
      l = e("./GameManager"),
      u = e("./AudioManager"),
      d = e("../common/DynamicLoad"),
      p = cc._decorator,
      f = p.ccclass,
      h = p.property,
      m = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.bgLayer = null, t.bgCamera = null, t.mainCamera = null, t.fruitNode = null, t.lineNode = null, t.bazieffect = null, t.downEffect = null, t.fruitPre = null, t.fruitS = [], t.step = 0, t.guideTime = 0, t.targetFruit = null, t.fruitHeigth = -1200, t.endOne = 0, t
        }
        var n;
        return o(t, e), n = t, t.prototype.onLoad = function () {
          if (n.Instance && n.Instance !== this) n.Instance.destroy();
          n.Instance = this;
          a.default.playerTouch = !0, a.default.score = 0, a.default.knifeStatic = "Idle", a.default.knifeLR = 1, a.default.GameUpdateCtrl = !0
        }, t.prototype.start = function () {
          a.default.playNum, a.default.bgNumber >= 3 && (a.default.bgNumber = 0), a.default.bgNumber++, a.default.playNum++, cc.tween(this.lineNode.children[0]).to(.3, {
            opacity: 255
          }).to(.3, {
            opacity: 0
          }).union().repeatForever().start(), this.lineNode.children[0].active = !1, this.fruitS = ["PuTaoS", "YingTaoS", "JuZiS", "NingMengS", "MiHouTaoS", "XiHongShiS", "TaoS", "BoLuoS", "YeZiS", "XiGuaS"], this.createOneFruit(0)
        }, t.prototype.update = function (e) {
          a.default.GameUpdateCtrl, this.lineNode.children[0].y - n.Instance.fruitHeigth < 100 && this.lineNode.children[0].y - n.Instance.fruitHeigth >= 0 && (this.lineNode.children[0].active = !0), this.lineNode.children[0].y - n.Instance.fruitHeigth > 100 && (this.lineNode.children[0].active = !1)
        }, t.prototype.end = function () {
          this.finishRound(true);
        }, t.prototype.testEnd = function () {
          if (this.lineNode.children[0].y - this.fruitHeigth < -20) {
            this.finishRound(false, true);
          }
        }, t.prototype.finishRound = function (reverse = true, freezePhysics = false) {
          if (this.endOne !== 0) return;
          this.endOne++;
          a.default.GameUpdateCtrl = false;
          a.default.playerTouch = false;
          // Snapshot nodes, not child indexes: pending merges can remove children.
          const fruits = this.fruitNode.children.slice();
          if (reverse) fruits.reverse();
          if (freezePhysics) {
            for (const fruit of fruits) {
              if (!cc.isValid(fruit, true)) continue;
              if (fruit.getComponent(cc.PhysicsCircleCollider)) fruit.removeComponent(cc.PhysicsCircleCollider);
              if (fruit.getComponent(cc.RigidBody)) fruit.removeComponent(cc.RigidBody);
            }
          }
          for (const [index, fruit] of fruits.entries()) {
            this.scheduleOnce(() => {
              if (!cc.isValid(fruit, true) || !fruit.active) return;
              const data = fruit.getComponent("fruitData");
              if (!data) return;
              this.createFruitL(data.fruitNumber, fruit.position, fruit.width);
              a.default.score += data.fruitNumber + 1;
              i.default.Instance.SetScoreTween(a.default.score);
              fruit.active = false;
            }, (index + (reverse ? 1 : 0)) / 10);
          }
          this.lineNode.active = true;
          for (const child of this.lineNode.children.slice(1)) child.active = false;
          // Keep the original four-second pause, but do not truncate long cascades.
          this.scheduleOnce(() => l.default.Instance.ToEnd(), Math.max(4, (fruits.length + 1) / 10));
        }, t.prototype.onDestroy = function () {
          if (n.Instance === this) n.Instance = null;
        }, t.prototype.findHighestFruit = function () {
          return highestFruitTop(this.fruitNode.children)
        }, t.prototype.createOneFruit = function (e) {
          var t = this,
            n = cc.instantiate(this.fruitPre);
          n.parent = this.lineNode, n.getComponent(cc.Sprite).spriteFrame = d.default.Instance.fruit[e], n.children[0].getComponent(cc.Sprite).spriteFrame = d.default.Instance.fruit[e], n.getComponent("fruitData").fruitNumber = e, n.position = this.lineNode.children[1].position, n.scale = 0, n.getComponent(cc.RigidBody).type = cc.RigidBodyType.Static, n.getComponent(cc.PhysicsCircleCollider).radius = 0, n.getComponent(cc.PhysicsCircleCollider).apply(), cc.tween(n).to(.5, {
            scale: 1
          }, {
            easing: "backOut"
          }).call(function () {
            t.targetFruit = n
          }).start()
        }, t.prototype.rerollFruit = function (random = Math.random) {
          const fruit = this.targetFruit;
          if (!a.default.GameUpdateCtrl || !a.default.playerTouch || this.endOne ||
              !fruit || !cc.isValid(fruit, true) || fruit.parent !== this.lineNode) return false;
          // Clear the target before spawning so rapid taps cannot create duplicate fruits.
          this.targetFruit = null;
          fruit.active = false;
          fruit.destroy();
          this.createOneFruit(Math.floor(random() * 6));
          return true;
        }, t.prototype.createLevelUpFruit = function (e, t) {
          var o = cc.instantiate(this.fruitPre);
          o.parent = this.fruitNode, o.getComponent(cc.Sprite).spriteFrame = d.default.Instance.fruit[e], o.children[0].getComponent(cc.Sprite).spriteFrame = d.default.Instance.fruit[e], o.getComponent("fruitData").fruitNumber = e, o.position = t, o.scale = 0, o.getComponent(cc.RigidBody).linearVelocity = cc.v2(0, -100), o.getComponent(cc.PhysicsCircleCollider).radius = o.height / 2, o.getComponent(cc.PhysicsCircleCollider).apply(), cc.tween(o).to(.5, {
            scale: 1
          }, {
            easing: "backOut"
          }).call(function () {
            null != o.getComponent(cc.PhysicsCircleCollider) && (o.getComponent(cc.PhysicsCircleCollider).radius = o.height / 2, o.getComponent(cc.RigidBody).type = cc.RigidBodyType.Dynamic, o.getComponent(cc.PhysicsCircleCollider).apply())
          }).start(), n.Instance.fruitHeigth = n.Instance.findHighestFruit()
        }, t.prototype.createFruitSui = function (e, t) { }, t.prototype.createFruitL = function (e, t, n) {
          u.default.Instance.Play(3, !1, .5), u.default.Instance.Play(6, !1, .3);
          for (var o = 0; o < 10; o++) {
            const c = r.default.Spawn("juicePre", this.downEffect);
            if (!c) continue;
            c.active = true;
            c.opacity = 255;
            c.getComponent(cc.Sprite).spriteFrame = d.default.Instance.fruitL[e];
            var a = 359 * Math.random(),
              i = 30 * Math.random() + n / 2,
              l = cc.v2(Math.sin(a * Math.PI / 180) * i, Math.cos(a * Math.PI / 180) * i);
            c.scale = .5 * Math.random() + n / 100;
            var p = .5 * Math.random();
            c.position = t, c.runAction(cc.sequence(cc.spawn(cc.moveBy(p, l), cc.scaleTo(p + .5, .3), cc.rotateBy(p + .5, s.default.RandomInteger(-360, 360))), cc.fadeOut(.1), cc.callFunc(function () {
              c.active = false
            }, this)))
          }
          for (var f = 0; f < 20; f++) {
            const h = r.default.Spawn("juicePre", this.downEffect);
            if (!h) continue;
            h.getComponent(cc.Sprite).spriteFrame = d.default.Instance.guozhiL[e], h.active = true;
            h.opacity = 255;
            a = 359 * Math.random(), i = 30 * Math.random() + n / 2, l = cc.v2(Math.sin(a * Math.PI / 180) * i, Math.cos(a * Math.PI / 180) * i);
            h.scale = .5 * Math.random() + n / 100;
            p = .5 * Math.random();
            h.position = t, h.runAction(cc.sequence(cc.spawn(cc.moveBy(p, l), cc.scaleTo(p + .5, .3)), cc.fadeOut(.1), cc.callFunc(function () {
              h.active = !1
            }, this)))
          }
          var m = r.default.Spawn("juicePre", this.downEffect);
          if (!m) return;
          m.active = true;
          m.opacity = 255;
          m.getComponent(cc.Sprite).spriteFrame = d.default.Instance.guozhiZ[e], m.position = t, m.scale = 0, m.angle = s.default.RandomInteger(0, 360), m.runAction(cc.sequence(cc.spawn(cc.scaleTo(.2, n / 150), cc.fadeOut(1)), cc.callFunc(function () {
            m.active = !1
          })))
        }, t.prototype.levelUpEffect = function () {
          for (var e = 0; e < 25; e++) {
            var t = r.default.Spawn("lightEffect", this.downEffect);
            t.scale = .3 * Math.random() + .2, t.opacity = 210;
            var n = 360 * Math.random() * Math.PI / 180,
              o = 20 * Math.random(),
              c = 35 + 60 * Math.random(),
              a = cc.v2(Math.sin(n) * (o + c), Math.cos(n) * (o + c));
            cc.tween(t).to(.8, {
              position: a,
              angle: s.default.getRandomNum(180, 360, !0),
              opacity: s.default.getRandomNum(.4, .8)
            }, {
              easing: "cubicOut"
            }).then(cc.removeSelf(!0))
          }
        }, t.prototype.conboHit = function (e) {
          var t = this;
          u.default.Instance.Play(5, !1, .5);
          var n = r.default.Spawn("addScore", this.bazieffect);
          n.position = cc.v2(0, -200), n.scale = .2, n.children[0].getComponent(cc.Label).string = e, n.runAction(cc.sequence(cc.spawn(cc.scaleTo(.3, 1), cc.moveBy(.3, 0, 200), cc.rotateBy(.3, 720), cc.callFunc(function () {
            t.getScore(10 * e, cc.v2(0, -200), .8, .5)
          })), cc.fadeOut(.5))), this.levelUpEffect()
        }, t.prototype.getScore = function (e, t, n, o) {
          var c = r.default.Spawn("score", this.bazieffect);
          c.position = t, c.scale = .2, c.children[1].getComponent(cc.Label).string = e, c.runAction(cc.sequence(cc.spawn(cc.scaleTo(.3, n), cc.moveBy(.3, 0, 150), cc.rotateBy(.3, 720)), cc.fadeOut(o)))
        }, t.prototype.ribbonEffect = function (e) {
          u.default.Instance.Play(3, !1, 1);
          for (var t = s.default.getRandomNum(80, 100), n = 0; n < t; n++) {
            var o = r.default.Spawn("star", this.bazieffect);
            o.getComponent(cc.Sprite).spriteFrame = d.default.Instance.fllows[s.default.getRandomNum(0, 5, !0)], o.position = e;
            e.x;
            o.setScale(s.default.getRandomNum(.7, 1));
            var c = 360 * Math.random() * Math.PI / 180,
              a = 360 * Math.random(),
              i = cc.v2(o.x + Math.sin(c) * a, o.y + Math.cos(c) * a + 150);
            cc.v2(i.x, i.y + 100);
            o.runAction(cc.sequence(cc.spawn(cc.moveTo(.255, i).easing(cc.easeCubicActionOut()), cc.scaleTo(.255, 1 * Math.random() + .5), cc.moveBy(4.25, cc.v2(0, .8 * -cc.winSize.height - Math.random() * cc.winSize.height)), cc.rotateBy(4.25, (1800 * Math.random() + 1200) * (Math.random() > .5 ? 1 : -1)), cc.sequence(cc.moveBy(.17 * (8 * Math.random() + 6), cc.v2((100 * Math.random() + 100) * (Math.random() > .5 ? -1 : 1), 0)), cc.moveBy(.17 * (8 * Math.random() + 6), cc.v2((100 * Math.random() + 100) * (Math.random() > .5 ? -1 : 1), 0)), cc.moveBy(.17 * (8 * Math.random() + 6), cc.v2((100 * Math.random() + 100) * (Math.random() > .5 ? -1 : 1), 0))), cc.sequence(cc.delayTime(.17 * s.default.getRandomNum(20, 24.5)), cc.fadeOut(.17))), cc.removeSelf(!0)))
          }
        }, t.prototype.ShowLandParti = function (e, t) {
          for (var n = t, o = [cc.v2(e.position.x - 8, e.position.y), cc.v2(e.position.x + 8, e.position.y)], c = 0; c < o.length; c++) {
            if (o[c].x < e.position.x) var a = -1;
            else a = 1;
            for (var i = function () {
              var t = r.default.Spawn("juicePre", e);
              t.setSiblingIndex(4), t.getComponent(cc.Sprite).spriteFrame = d.default.Instance.fllows[s.default.getRandomNum(0, 5, !0)], t.stopAllActions(), t.opacity = 255, t.scale = .3;
              var n = o[c];
              t.setPosition(n);
              var i = cc.v2(s.default.getRandomNum(0, 400, !0) * a, -s.default.getRandomNum(300, 500, !0)),
                u = s.default.getRandomNum(1440, 3600, !0) * a,
                p = s.default.getRandomNum(450, 600, !0);
              t.runAction(cc.sequence(cc.spawn(cc.sequence(cc.jumpBy(s.default.RandomInteger(1500, 1700) / p, i, p, 1), cc.spawn(cc.moveBy(50 / p, cc.v2(0, -30)), cc.fadeOut(50 / p))), cc.scaleTo(s.default.RandomInteger(1500, 1700) / p, s.default.getRandomNum(.4, .7, !1)), cc.rotateTo(s.default.RandomInteger(1500, 1700) / p, u / 2)), cc.callFunc(function () {
                r.default.Despawn("juicePre", t)
              }, l)))
            }, l = this, u = 0; u < n; u++) i()
          }
        }, t.Instance = null, c([h(cc.Node)], t.prototype, "bgLayer", void 0), c([h(cc.Node)], t.prototype, "bgCamera", void 0), c([h(cc.Node)], t.prototype, "mainCamera", void 0), c([h(cc.Node)], t.prototype, "fruitNode", void 0), c([h(cc.Node)], t.prototype, "lineNode", void 0), c([h(cc.Node)], t.prototype, "bazieffect", void 0), c([h(cc.Node)], t.prototype, "downEffect", void 0), c([h(cc.Prefab)], t.prototype, "fruitPre", void 0), t = n = c([f], t)
      }(cc.Component);
    n.default = m, cc._RF.pop()
}
