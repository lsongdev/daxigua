import test from 'node:test';
import assert from 'node:assert/strict';
import { reserveFruitMerge } from '../src/game/fruit-rules.js';
import { registerGameFunction } from '../src/components/game-function.js';

test('merge reservation is atomic across both fruit components', () => {
  const a = { fruitNumber: 2 }, b = { fruitNumber: 2 }, c = { fruitNumber: 2 };
  assert.equal(reserveFruitMerge(a, b), true);
  assert.equal(a.merging, true);
  assert.equal(b.merging, true);
  assert.equal(reserveFruitMerge(b, a), false);
  assert.equal(reserveFruitMerge(c, b), false);
  assert.equal(reserveFruitMerge(c, { fruitNumber: 1 }), false);
  assert.equal(reserveFruitMerge(c, c), false);
  assert.equal(c.merging, undefined);
  assert.equal(reserveFruitMerge({ fruitNumber: 9 }, { fruitNumber: 9 }), true);
  assert.equal(reserveFruitMerge({ fruitNumber: 10 }, { fruitNumber: 10 }), false);
});

test('round ending snapshots fruits and schedules once on the owning component', () => {
  const player = { score: 0, playerTouch: true, GameUpdateCtrl: true };
  const scores = [], effects = [], timers = [];
  let ended = 0;
  const dependencies = {
    '../common/PlayerInfo': player,
    './MainGameUi': { Instance: { SetScoreTween: value => scores.push(value) } },
    './GameManager': { Instance: { ToEnd: () => ended++ } }
  };
  globalThis.cc = {
    _RF: { push() {}, pop() {} },
    _decorator: { ccclass: klass => klass, property: (...args) => args.length >= 2 ? undefined : () => {} },
    Component: function () {},
    Node: function () {},
    Prefab: function () {},
    isValid: node => !!node && !node.destroyed
  };
  try {
    const module = { exports: {} };
    registerGameFunction.call(module.exports, path => ({ default: dependencies[path] }), module, module.exports);
    const Game = module.exports.default;
    const game = new Game();
    game.scheduleOnce = (callback, delay) => timers.push({ callback, delay });
    game.createFruitL = (level, position, width) => effects.push({ level, position, width });
    const fruit = level => ({ active: true, position: { x: level }, width: 20, getComponent: () => ({ fruitNumber: level }) });
    const a = fruit(1), b = fruit(3), c = fruit(5);
    game.fruitNode = { children: [a, b, c] };
    game.lineNode = { active: false, children: [{ active: true }, { active: true }] };
    game.end();
    game.end();
    assert.equal(game.endOne, 1);
    assert.equal(player.playerTouch, false);
    assert.equal(player.GameUpdateCtrl, false);
    assert.equal(game.lineNode.children[1].active, false);
    assert.deepEqual(timers.map(t => t.delay), [0.1, 0.2, 0.3, 4]);
    // Simulate another callback removing a child during the cascade.
    b.destroyed = true;
    game.fruitNode.children.splice(1, 1);
    timers.forEach(t => t.callback());
    assert.deepEqual(effects.map(effect => effect.level), [5, 1]);
    assert.deepEqual(scores, [6, 8]);
    assert.equal(ended, 1);
  } finally {
    delete globalThis.cc;
  }
});

test('chest rerolls only the available fruit and rejects repeated taps or ended games', () => {
  const player = { playerTouch: true, GameUpdateCtrl: true };
  globalThis.cc = {
    _RF: { push() {}, pop() {} },
    _decorator: { ccclass: klass => klass, property: (...args) => args.length >= 2 ? undefined : () => {} },
    Component: function () {},
    Node: function () {},
    Prefab: function () {},
    isValid: node => !!node && !node.destroyed
  };
  try {
    const module = { exports: {} };
    registerGameFunction.call(module.exports, path => ({ default: path === '../common/PlayerInfo' ? player : {} }), module, module.exports);
    const game = new module.exports.default();
    game.lineNode = {};
    const spawned = [];
    game.createOneFruit = level => spawned.push(level);
    const makeFruit = parent => ({ parent, active: true, destroy() { this.destroyed = true; } });
    const first = makeFruit(game.lineNode);
    game.targetFruit = first;
    assert.equal(game.rerollFruit(() => .99), true);
    assert.equal(first.active, false);
    assert.equal(first.destroyed, true);
    assert.equal(game.targetFruit, null);
    assert.equal(game.rerollFruit(), false);
    assert.deepEqual(spawned, [5]);
    const second = makeFruit(game.lineNode);
    game.targetFruit = second;
    player.playerTouch = false;
    assert.equal(game.rerollFruit(), false);
    player.playerTouch = true;
    player.GameUpdateCtrl = false;
    assert.equal(game.rerollFruit(), false);
    player.GameUpdateCtrl = true;
    game.endOne = 1;
    assert.equal(game.rerollFruit(), false);
    assert.equal(second.active, true);
    assert.deepEqual(spawned, [5]);
  } finally { delete globalThis.cc; }
});
