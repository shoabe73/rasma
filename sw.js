// Keeps the whole app on the device so it opens without internet.
// When online, a newer version downloads in the background and shows at the next opening.
const CACHE = 'rasma-v10';
// Recorded voices are large and never change under the same name, so they keep their own cache (filled by local.js).
const VOICES = 'rasma-voice';
const FILES = ['./', 'index.html', 'local.js', 'advanced.js', 'tips.js', 'voice.js', 'color.js', 'celebrate.mp3', 'fonts.css', 'manifest.json', 'icon-180.png', 'icon-512.png'];

self.addEventListener('install', e => {
  e.waitUntil(caches.open(CACHE)
    .then(c => c.addAll(FILES.map(f => new Request(f, { cache: 'reload' }))))
    .then(() => self.skipWaiting()));
});

self.addEventListener('activate', e => {
  e.waitUntil(caches.keys()
    .then(keys => Promise.all(keys.filter(k => k.startsWith('rasma-') && k !== CACHE && k !== VOICES).map(k => caches.delete(k))))
    .then(() => self.clients.claim()));
});

self.addEventListener('fetch', e => {
  const url = new URL(e.request.url);
  if (e.request.method !== 'GET' || url.origin !== location.origin) return;
  if (url.pathname.includes('/voice/')) {
    e.respondWith(caches.open(VOICES).then(async c => await c.match(url.href) || fetch(url.href).then(async r => {
      if (r.ok) await c.put(url.href, r.clone());
      return r;
    })));
    return;
  }
  const key = e.request.mode === 'navigate' ? new URL('./', self.registration.scope).href : url.origin + url.pathname;
  const fresh = fetch(key, { cache: 'no-cache' }).then(async r => {
    if (r.ok) await (await caches.open(CACHE)).put(key, r.clone());
    return r;
  });
  e.respondWith(caches.match(key).then(hit => hit || fresh));
  e.waitUntil(fresh.catch(() => {}));
});
