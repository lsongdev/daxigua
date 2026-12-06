/* Versioned offline snapshot. Bump VERSION when changing any game asset. */
const VERSION = '20261206.9';
const PREFIX = 'daxigua:' + self.registration.scope + ':';
const CACHE = PREFIX + VERSION;
const ROOT = new URL(self.registration.scope);
const FILES = [
  "icons/icon-180.png",
  "icons/icon-192.png",
  "icons/icon-512.png",
  "index.html",
  "js/cocos2d-js-min.js",
  "manifest.webmanifest",
  "res/import/02/02de6eebb.json",
  "res/import/04/04c6aba04.json",
  "res/import/07/079499991.json",
  "res/import/07/07ce7530a.json",
  "res/import/0d/0d669730c.json",
  "res/import/0e/0e4bc3b03.json",
  "res/import/28/2874f8dd-416c-4440-81b7-555975426e93.json",
  "res/import/41/417a8a59-c0fc-4767-8be2-bf5124bb4b8d.json",
  "res/import/6f/6f801092-0c37-4f30-89ef-c8d960825b36.json",
  "res/import/79/79eafaef-b7ef-45d9-9c3f-591dc836fc7a.json",
  "res/import/ec/eca5d2f2-8ef6-41c2-bbe6-f9c79d09c432.json",
  "res/loading.gif",
  "res/raw-assets/02/0275e94c-56a7-410f-bd1a-fc7483f7d14a.png",
  "res/raw-assets/18/18858a142.png",
  "res/raw-assets/1b/1b81b7730.png",
  "res/raw-assets/1c/1c9e457da.png",
  "res/raw-assets/2a/2a56e3d7-ccfe-41a2-ba3a-28a4116203f6.png",
  "res/raw-assets/44/4482cf48-850b-4221-b0de-ae7559aeb54c.png",
  "res/raw-assets/4b/4b19a79e-5566-42aa-bf99-75ec53f78a94.png",
  "res/raw-assets/55/55076d53-f1fd-40fd-97fc-3a14ca11a10a.png",
  "res/raw-assets/85/856267d0-6891-4660-a28a-3eb110bf6395.png",
  "res/raw-assets/86/868c3162-bc78-4c7f-a8a7-0cb2282700f6.png",
  "res/raw-assets/8e/8e58c8b7-a8f8-400c-a89f-10c016072883.png",
  "res/raw-assets/9e/9ed91ad5-dc75-48f7-b1dd-30dc29048969.png",
  "res/raw-assets/a5/a5313013-8d03-4fb7-8ef7-e940c227cc61.png",
  "res/raw-assets/a7/a74390ae-6d68-48d1-ad36-f652a43b8694.mp3",
  "res/raw-assets/a7/a7de1099-ffab-450b-8db5-54b51514fd54.png",
  "res/raw-assets/a8/a8027877-d8d6-4645-97a0-52d4a0123dba.png",
  "res/raw-assets/b0/b0dd9862-1b33-4857-87f3-0d45f325f63b.png",
  "res/raw-assets/b3/b31f518e-342c-453f-8246-0e061947e3e6.png",
  "res/raw-assets/bb/bb54cc4f-da05-430f-be09-a0dab6473562.mp3",
  "res/raw-assets/bd/bd585caf-7451-49a1-b2c5-d0f89ed0c6bd.png",
  "res/raw-assets/c1/c15f3ea5-f9a0-4e70-b5b3-565ede11df1c.png",
  "res/raw-assets/cc/cc9eb6c6-89f1-4f53-9b48-5fb7483f860e.png",
  "res/raw-assets/cc/ccecca49-49b4-4c77-97cc-701fdb6f39d9.png",
  "res/raw-assets/d2/d2cb5a4f-1334-4eab-8578-a76aa028644e.mp3",
  "res/raw-assets/d3/d314aef5-920d-44f4-aa26-423c3664acc6.mp3",
  "res/raw-assets/d4/d4dbb246-a76f-470f-8c62-40758dc478f6.png",
  "res/raw-assets/e9/e9c8144d-05c4-4201-b69a-1594a0888b1a.png",
  "res/raw-assets/eb/ebc8d774-5965-416e-96f8-8b44c552570f.png",
  "res/raw-assets/eb/ebdc0e91-9eb2-40b6-8211-5061a73bb542.png",
  "res/raw-assets/f0/f0dcc758-76c1-4afd-8efc-f65e609431d0.png",
  "res/raw-assets/f2/f26ac5a6-b8e1-480f-b741-cf0608b83bb0.mp3",
  "res/share.jpg",
  "res/singleColor.png",
  "src/components/audio-manager.js",
  "src/components/data-manager.js",
  "src/components/dynamic-load.js",
  "src/components/fruit-data.js",
  "src/components/game-function.js",
  "src/components/input-controller.js",
  "src/components/pool-manager.js",
  "src/components/sprite-manager.js",
  "src/engine/normalize-settings.js",
  "src/engine/settings.js",
  "src/game/fruit-rules.js",
  "src/game/state.js",
  "src/game/storage.js",
  "src/legacy/project.js",
  "src/main.js",
  "src/pwa.js",
  "src/ui/loading.js",
  "style.css"
];
const URLS = new Set(FILES.map(path => new URL(path, ROOT).href));
const INDEX = new URL('index.html', ROOT).href;

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll([...URLS].map(url => new Request(url, { cache: 'reload' })))
  ));
  // Do not skipWaiting: let the current game finish before switching releases.
});

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(
    keys.filter(key => key.startsWith(PREFIX) && key !== CACHE).map(key => caches.delete(key))
  )));
});

async function cachedResponse(request, url) {
  const cache = await caches.open(CACHE);
  const cached = await cache.match(url);
  if (!cached) return fetch(request);
  const range = request.headers.get('range');
  if (!range) return cached;
  const match = /^bytes=(\d*)-(\d*)$/i.exec(range);
  if (!match || (!match[1] && !match[2])) return fetch(request);
  const buffer = await cached.arrayBuffer();
  const total = buffer.byteLength;
  let start = match[1] ? Number(match[1]) : Math.max(0, total - Number(match[2]));
  let end = match[1] && match[2] ? Math.min(total - 1, Number(match[2])) : total - 1;
  if (start >= total || start > end || start < 0) {
    return new Response(null, { status: 416, headers: { 'Content-Range': 'bytes */' + total } });
  }
  const headers = new Headers(cached.headers);
  headers.delete('Content-Encoding');
  headers.set('Content-Range', 'bytes ' + start + '-' + end + '/' + total);
  headers.set('Content-Length', String(end - start + 1));
  headers.set('Accept-Ranges', 'bytes');
  return new Response(buffer.slice(start, end + 1), { status: 206, headers });
}

self.addEventListener('fetch', event => {
  const request = event.request;
  if (request.method !== 'GET') return;
  const url = new URL(request.url);
  if (url.origin !== ROOT.origin) return;
  url.search = '';
  url.hash = '';
  if (request.mode === 'navigate' && (url.href === ROOT.href || url.href === INDEX)) {
    event.respondWith(cachedResponse(request, INDEX));
  } else if (URLS.has(url.href)) {
    // The active worker serves a coherent release, including versioned module URLs.
    event.respondWith(cachedResponse(request, url.href));
  }
});
