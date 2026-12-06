import test from 'node:test';
import assert from 'node:assert/strict';
import { registerAudioManager } from '../src/components/audio-manager.js';
import { registerPoolManager } from '../src/components/pool-manager.js';

function setup() {
  const played = [];
  const cleared = [];
  globalThis.cc = {
    _RF: { push() {}, pop() {} },
    _decorator: { ccclass: klass => klass, property: (...args) => args.length >= 2 ? undefined : () => {} },
    Component: function () {},
    AudioClip: function () {},
    Prefab: function () {},
    audioEngine: { play: (...args) => played.push(args), stopAllEffects() {} },
    isValid: node => !!node && !node.destroyed,
    instantiate: prefab => ({ name: prefab.name }),
    warn() {},
    NodePool: class {
      nodes = [];
      size() { return this.nodes.length; }
      get() { return this.nodes.pop(); }
      put(node) { this.nodes.push(node); }
      clear() { cleared.push(...this.nodes); this.nodes.length = 0; }
    }
  };
  return { played, cleared };
}
function component(register) {
  const module = { exports: {} };
  register.call(module.exports, null, module, module.exports);
  return module.exports.default;
}

test('audio manager ignores missing clips and preserves playback arguments', () => {
  const { played } = setup();
  try {
    const Audio = component(registerAudioManager);
    const manager = new Audio();
    manager.audioClip = ['clip'];
    manager.onLoad();
    manager.Play(9, false, .5);
    manager.Play(0, false, .5);
    assert.deepEqual(played, [['clip', false, .5]]);
    manager.onDestroy();
    assert.equal(Audio.Instance, null);
  } finally { delete globalThis.cc; }
});

test('pool reuses nodes, ignores invalid nodes and clears cached nodes on teardown', () => {
  const { cleared } = setup();
  try {
    const Pool = component(registerPoolManager);
    const manager = new Pool();
    manager.allPrefab = [{ name: 'fruit' }];
    manager.onLoad();
    const parent = {};
    const node = Pool.Spawn('fruit', parent);
    assert.equal(node.parent, parent);
    Pool.Despawn('fruit', node);
    assert.equal(Pool.Spawn('fruit'), node);
    Pool.Despawn('fruit', { destroyed: true });
    Pool.Despawn('fruit', node);
    assert.equal(Pool.Spawn('missing'), null);
    manager.onDestroy();
    assert.deepEqual(cleared, [node]);
    assert.equal(Pool.Instance, null);
  } finally { delete globalThis.cc; }
});
