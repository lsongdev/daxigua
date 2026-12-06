import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';

test('startup and restart are independent of advertising services', () => {
  const main = readFileSync('src/main.js', 'utf8');
  const project = readFileSync('src/legacy/project.js', 'utf8');
  assert.match(main, /cc\.director\.loadScene\(settings\.launchScene/);
  assert.match(project, /c\.loadingScene\("MainGameScene"\)/);
  assert.doesNotMatch(main + project, /showMyAds|adBreak|noAdGoToScene|HttpManagerJs|LoadSceneJs|linkHttpIconJs|window\.location\.href|getXMLHttpRequest/);
});

test('advertising nodes are inactive and their click events are disconnected', () => {
  const packed = JSON.parse(readFileSync('res/import/02/02de6eebb.json', 'utf8'));
  const nodes = packed.flat().filter(value => value?.__type__ === 'cc.Node');
  for (const name of ['adsButton2', 'moreGameBtn', 'bannerButton']) {
    const node = nodes.find(value => value._name === name);
    assert.ok(node, name);
    assert.equal(node._active, false);
    for (const component of node._components || []) {
      if (component.__type__ === 'cc.Button') assert.deepEqual(component.clickEvents, []);
    }
  }
  assert.doesNotMatch(readFileSync('src/engine/settings.js', 'utf8'), /LinkIconSpr/);
});

test('the restored chest has only a local reroll handler', () => {
  const packed = JSON.parse(readFileSync('res/import/02/02de6eebb.json', 'utf8'));
  const chest = packed.flat().find(value => value?._name === 'rerollButton');
  assert.equal(chest._active, true);
  assert.deepEqual(chest._components.find(value => value.__type__ === 'cc.Button').clickEvents.map(event => event.handler), ['onReroll']);
});
