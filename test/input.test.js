import test from 'node:test';
import assert from 'node:assert/strict';
import { registerInputController } from '../src/components/input-controller.js';

test('touch cancellation does not drop; release uses the correct finger and position', () => {
  const body = {}, collider = { apply() {} };
  const fruit = { width: 100, height: 100, parent: { convertToNodeSpaceAR: point => point },
    getComponent(type) { return type === 'collider' ? collider : body; } };
  const state = { playerTouch: true, GameUpdateCtrl: true };
  const next = [];
  const game = { Instance: { targetFruit: fruit, createOneFruit: value => next.push(value) } };
  const handlers = new Map();
  globalThis.cc = {
    _RF: { push() {}, pop() {} },
    _decorator: { ccclass: klass => klass, property: (...args) => args.length >= 2 ? undefined : () => {} },
    Component: function () {},
    Node: { EventType: { TOUCH_START: 'start', TOUCH_MOVE: 'move', TOUCH_END: 'end', TOUCH_CANCEL: 'cancel' } },
    PhysicsCircleCollider: 'collider', RigidBody: 'body', RigidBodyType: { Dynamic: 'dynamic' },
    v2: (x, y) => ({x, y})
  };
  try {
    const mod = { exports: {} };
    registerInputController(path => ({ default: path === './GameFunction' ? game : state }), mod, mod.exports);
    const controller = new mod.exports.default();
    controller.node = {
      on: (event, handler) => handlers.set(event, handler),
      off: event => handlers.delete(event)
    };
    const pending = [];
    controller.scheduleOnce = fn => pending.push(fn);
    controller.onLoad();
    controller.openTouch();
    const event = (id, x) => ({ getID: () => id, getLocation: () => ({x, y: 0}) });
    controller.onTouchStart(event(1, 10));
    controller.onTouchCancel(event(1, 20));
    assert.equal(game.Instance.targetFruit, fruit);
    assert.equal(pending.length, 0);
    controller.onTouchStart(event(2, 20));
    controller.onTouchEnd(event(3, 500));
    assert.equal(game.Instance.targetFruit, fruit);
    controller.onTouchEnd(event(2, 500));
    assert.equal(fruit.x, 310);
    assert.equal(game.Instance.targetFruit, null);
    assert.equal(body.type, 'dynamic');
    assert.equal(collider.radius, 50);
    pending[0]();
    assert.deepEqual(next, [0]);
    controller.onDestroy();
    assert.equal(handlers.size, 0);
    assert.equal(mod.exports.default.Instance, null);
  } finally {
    delete globalThis.cc;
  }
});
