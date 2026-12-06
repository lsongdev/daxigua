import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync, readdirSync } from 'node:fs';
import { join } from 'node:path';
import vm from 'node:vm';

function walk(dir) {
  return readdirSync(dir, { withFileTypes: true }).flatMap(entry => {
    const path = join(dir, entry.name);
    return entry.isDirectory() ? walk(path) : [path];
  });
}
const manifest = JSON.parse(readFileSync('manifest.webmanifest', 'utf8'));
const worker = readFileSync('sw.js', 'utf8');

test('manifest is subdirectory-safe and has real PNG icons', () => {
  assert.equal(manifest.scope, './');
  assert.equal(manifest.start_url, './');
  assert.equal(manifest.display, 'standalone');
  for (const path of [...manifest.icons.map(icon => icon.src), 'icons/icon-180.png']) {
    const bytes = readFileSync(path);
    const size = Number(/icon-(\d+)/.exec(path)[1]);
    assert.deepEqual([...bytes.subarray(0, 8)], [137,80,78,71,13,10,26,10]);
    assert.equal(bytes.readUInt32BE(16), size);
    assert.equal(bytes.readUInt32BE(20), size);
  }
});

test('offline snapshot covers every runtime script and resource', () => {
  const files = JSON.parse(/const FILES = (\[[\s\S]*?\]);/.exec(worker)[1]);
  for (const path of [...walk('src'), ...walk('js'), ...walk('res'), ...walk('icons'), 'index.html', 'style.css', 'manifest.webmanifest']) {
    assert.ok(files.includes(path), 'Missing offline asset: ' + path);
  }
  for (const file of files) assert.ok(readFileSync(file).length > 0, 'Empty offline asset: ' + file);
});

test('service worker installs snapshot, serves subpath navigation and handles audio ranges', async () => {
  const scope = 'https://example.test/daxigua/';
  const handlers = new Map(), saved = new Map();
  const cache = {
    async addAll(requests) { for (const request of requests) saved.set(request.url, new Response('123456')); },
    async match(url) { return saved.get(url)?.clone(); }
  };
  const context = {
    URL, Request, Response, Headers, Set, Promise, Number, Math,
    self: { registration: { scope }, addEventListener: (event, handler) => handlers.set(event, handler) },
    caches: { open: async () => cache, keys: async () => [], delete: async () => true },
    fetch: async () => { throw Error('offline'); }
  };
  vm.runInNewContext(worker, context);
  let install;
  handlers.get('install')({ waitUntil(promise) { install = promise; } });
  await install;
  assert.ok(saved.has(scope + 'index.html'));
  async function request(url, mode, headers = {}) {
    let response;
    handlers.get('fetch')({
      request: { url, mode, method: 'GET', headers: new Headers(headers) },
      respondWith(promise) { response = promise; }
    });
    return response;
  }
  assert.equal(await (await request(scope, 'navigate')).text(), '123456');
  assert.equal(await (await request(scope + 'src/main.js?v=old', 'cors')).text(), '123456');
  const partial = await request(scope + 'res/loading.gif', 'cors', { Range: 'bytes=1-3' });
  assert.equal(partial.status, 206);
  assert.equal(await partial.text(), '234');
  assert.equal(partial.headers.get('Content-Range'), 'bytes 1-3/6');
});
