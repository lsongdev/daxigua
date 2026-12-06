import test from 'node:test';
import assert from 'node:assert/strict';
import { loadPlayerData, savePlayerData, normalizePlayerData } from '../src/game/storage.js';
import { clampFruitX, nextFruitIndex, highestFruitTop } from '../src/game/fruit-rules.js';

test('storage keeps the existing key and handles corrupt or unavailable data', () => {
  const entries = new Map();
  const storage = { getItem: key => entries.get(key), setItem: (key, value) => entries.set(key, value) };
  assert.equal(loadPlayerData(storage, 'game').highScore, 0);
  assert.equal(savePlayerData(storage, 'game', { highScore: 123 }), true);
  assert.ok(entries.has('gameplayerData11'));
  assert.equal(loadPlayerData(storage, 'game').highScore, 123);
  entries.set('gameplayerData11', '{broken');
  assert.equal(loadPlayerData(storage, 'game').highScore, 0);
  const unavailable = { getItem() { throw Error('blocked'); }, setItem() { throw Error('blocked'); } };
  assert.equal(loadPlayerData(unavailable, 'game').playLevel, 1);
  assert.equal(savePlayerData(unavailable, 'game', {}), false);
});

test('invalid saved fields fall back independently', () => {
  const data = normalizePlayerData({ highScore: 'bad', score: -3, playCount: 2, playLevel: 0, isFirstPlay: 'false' });
  assert.equal(data.highScore, 0);
  assert.equal(data.score, 0);
  assert.equal(data.playCount, 2);
  assert.equal(data.playLevel, 1);
  assert.equal(data.isFirstPlay, true);
});

test('fruit sequence and random range match the original game', () => {
  assert.deepEqual(Array.from({ length: 6 }, (_, index) => nextFruitIndex(index)), [0, 0, 1, 2, 2, 3]);
  assert.equal(nextFruitIndex(6, () => 0), 0);
  assert.equal(nextFruitIndex(7, () => .9999), 4);
});

test('fruit position is bounded by the original walls', () => {
  assert.equal(clampFruitX(-999, 100), -310);
  assert.equal(clampFruitX(999, 100), 310);
  assert.equal(clampFruitX(30, 100), 30);
  assert.equal(clampFruitX(30, 800), 0);
});

test('highest fruit includes its radius, including the first fruit', () => {
  assert.equal(highestFruitTop([]), -1200);
  assert.equal(highestFruitTop([{ y: 10, width: 100 }]), 60);
  assert.equal(highestFruitTop([{ y: 10, width: 100 }, { y: 20, width: 40 }]), 60);
});
