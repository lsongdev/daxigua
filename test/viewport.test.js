import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { createLoadingView } from '../src/ui/loading.js';

test('standalone layout uses a non-overlay status bar and stable viewport', () => {
  const html = readFileSync('index.html', 'utf8');
  const css = readFileSync('style.css', 'utf8');
  const main = readFileSync('src/main.js', 'utf8');
  assert.match(html, /apple-mobile-web-app-status-bar-style" content="default"/);
  assert.match(html, /viewport-fit=cover/);
  assert.match(css, /padding: env\(safe-area-inset-top, 0px\)/);
  assert.match(css, /@media \(display-mode: standalone\)[\s\S]*?height: 100vh/);
  assert.match(css, /html\.game-ready\s*\{\s*background-color: var\(--game-floor\)/);
  assert.match(main, /cc\.view\.adjustViewportMeta\(false\)/);
});

test('loading switches the document background only when the scene is ready', () => {
  const classes = new Set();
  const splash = { hidden: false };
  const button = { hidden: true, addEventListener() {} };
  const theme = { setAttribute(name, value) { this[name] = value; } };
  const nodes = { splash, loadingText: {}, retry: button, GameCanvas: button };
  const doc = {
    getElementById: id => nodes[id],
    documentElement: { classList: { add: name => classes.add(name) } },
    querySelector: () => theme
  };
  const view = createLoadingView(doc);
  assert.equal(classes.has('game-ready'), false);
  view.ready();
  assert.equal(splash.hidden, true);
  assert.equal(classes.has('game-ready'), true);
  assert.equal(theme.content, '#ffe89d');
});
