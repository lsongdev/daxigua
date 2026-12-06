import { loadPlayerData, savePlayerData } from '../game/storage.js';

// Preserve the Creator decorator and RF registration ABI until scene assets are migrated.
export function registerDataManager(e, t, n) {
    "use strict";
    cc._RF.push(t, "fd2c5sUJdNElqycZdmzNC7g", "DataManager");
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
      l = function (e) {
        function t() {
          var t = null !== e && e.apply(this, arguments) || this;
          return t.gameName = "DefaultName", t.playerData = null, t
        }
        var n;
        return o(t, e), n = t, t.prototype.onLoad = function () {
          if (null != n.Instance && n.Instance !== this) n.Instance.destroy();
          n.Instance = this;
          this.Load()
        }, t.prototype.SetguideTime = function () {
          this.playerData.guideTime += 1, this.Save()
        }, t.prototype.GetguideTime = function () {
          return this.playerData.guideTime
        }, t.prototype.SetLevel = function () {
          this.playerData.playLevel += 1, this.Save()
        }, t.prototype.GetLevel = function () {
          return this.playerData.playLevel
        }, t.prototype.GetCurrentLevelInfo = function () {
          return this.playerData.currentLevelInfo
        }, t.prototype.SetCurrentLevelInfo = function (e) {
          this.playerData.currentLevelInfo = e, this.Save()
        }, t.prototype.SetPlayerFirstPlay = function (e) {
          this.playerData.isFirstPlay = e, this.Save()
        }, t.prototype.GetFirstPlay = function () {
          return this.playerData.isFirstPlay
        }, t.prototype.SetPlayerGold = function (e) {
          this.playerData.goldCount = e, this.Save()
        }, t.prototype.GetPlayerGold = function () {
          return this.playerData.goldCount
        }, t.prototype.SetPlayerScore = function (e) {
          this.playerData.score = e, this.Save()
        }, t.prototype.GetPlayerScore = function () {
          return this.playerData.score
        }, t.prototype.SetPlayerHighScore = function (e) {
          this.playerData.highScore = e, this.Save()
        }, t.prototype.GetPlayerHighScore = function () {
          return this.playerData.highScore
        }, t.prototype.SetMaxFruitId = function (e) {
          this.playerData.maxFruitId = e, this.Save()
        }, t.prototype.getMaxFruitId = function () {
          return this.playerData.maxFruitId
        }, t.prototype.GetSuccessful = function () {
          return this.playerData.successful
        }, t.prototype.SetSuccessful = function (e) {
          this.playerData.successful = e, this.Save()
        }, t.prototype.GetPlayCount = function () {
          return this.playerData.playCount
        }, t.prototype.SetPlayCount = function () {
          this.playerData.playCount += 1, this.Save()
        }, t.prototype.ClearData = function () {
          this.playerData.playLevel = 1, this.Save()
        }, t.prototype.Load = function () {
          this.playerData = loadPlayerData(cc.sys.localStorage, this.gameName);
        }, t.prototype.Save = function () {
          return savePlayerData(cc.sys.localStorage, this.gameName, this.playerData);
        }, t.Instance = null, c([r], t.prototype, "gameName", void 0), t = n = c([i], t)
      }(cc.Component);
    n.default = l, cc._RF.pop()
}
