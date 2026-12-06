import test from 'node:test';
import assert from 'node:assert/strict';
import raw from '../src/engine/settings.js';
import { normalizeSettings } from '../src/engine/normalize-settings.js';

test('release settings resolve asset type and UUID references without mutation', () => {
  const original = JSON.stringify(raw);
  const result = normalizeSettings(raw);
  assert.equal(result.scenes[0].uuid, raw.uuids[2]);
  assert.deepEqual(result.rawAssets.assets[raw.uuids[0]], ['music/success.mp3', 'cc.AudioClip']);
  assert.ok(result.packedAssets['02de6eebb'].includes(raw.uuids[2]));
  assert.equal(JSON.stringify(raw), original);
  assert.deepEqual(normalizeSettings(raw), result);
});

test('debug settings are cloned without expanding references', () => {
  const source = { debug: true, scenes: [{uuid: 2}] };
  assert.deepEqual(normalizeSettings(source), source);
  assert.notEqual(normalizeSettings(source).scenes, source.scenes);
});

test('subpackage UUID references are expanded', () => {
  const source = { uuids: ['id-a'], rawAssets: {}, subpackages: { game: { uuids: [0, 'id-b'] } } };
  assert.deepEqual(normalizeSettings(source).subpackages.game.uuids, ['id-a', 'id-b']);
});
