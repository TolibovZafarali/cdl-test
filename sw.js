const CACHE = 'cdl-document-practice-v33';
const audioFolder = new URL('./assets/pti-en/', self.location.href);
const FILES = [
  './', './index.html', './styles.css', './app.js', './engine.js', './storage.js', './keywords.js',
  './manifest.webmanifest', './data/index.js', './data/wording-groups.js', './data/interface-uz.js',
  './data/keywords.js', './data/questions.js', './data/general-knowledge.js', './data/combination-vehicles.js',
  './assets/icon.svg', './assets/pti-dashboard.jpg', './assets/pti-trailer.jpg', './source/air-brakes.docx', './source/general-knowledge.docx', './source/combination-vehicles.docx',
  './pti.html', './pti.js', './pti-progress.js', './pti.css', './data/pre-trip-inspection.js', './source/pti.pdf',
  './assets/ui.svg', './assets/highway.webp', './assets/fonts/inter-latin-wght-normal.woff2',
  './assets/fonts/inter-cyrillic-wght-normal.woff2', './assets/fonts/inter-cyrillic-ext-wght-normal.woff2',
];
self.addEventListener('install', event => {
  event.waitUntil((async () => {
    const cache = await caches.open(CACHE);
    await cache.addAll(FILES);
    const response = await fetch(new URL('phrases.json', audioFolder));
    const phrases = await response.json();
    await cache.addAll(Object.keys(phrases).map(id => new URL(id + '.mp3', audioFolder).href));
    await self.skipWaiting();
  })());
});
self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys => Promise.all(keys.filter(key => (key.startsWith('missouri-cdl-') || key.startsWith('cdl-pdf-practice-') || key.startsWith('cdl-document-practice-')) && key !== CACHE).map(key => caches.delete(key)))).then(() => self.clients.claim()));
});
// Mobile audio players can request a small byte range, even for short clips.
async function playClip(request, url) {
  const clip = await caches.match(url);
  if (!clip) return fetch(request);
  const range = request.headers.get('Range');
  if (!range) return clip;
  const match = /^bytes=(\d+)-(\d*)$/i.exec(range);
  if (!match) return clip;
  const data = await clip.arrayBuffer();
  const start = Number(match[1]);
  const end = Math.min(Number(match[2] || data.byteLength - 1), data.byteLength - 1);
  if (start > end) {
    return new Response(null, { status: 416, headers: { 'Content-Range': `bytes */${data.byteLength}` } });
  }
  return new Response(data.slice(start, end + 1), {
    status: 206,
    headers: {
      'Content-Type': 'audio/mpeg',
      'Accept-Ranges': 'bytes',
      'Content-Length': String(end - start + 1),
      'Content-Range': `bytes ${start}-${end}/${data.byteLength}`,
    },
  });
}

self.addEventListener('fetch', event => {
  const url = new URL(event.request.url);
  if (event.request.method !== 'GET' || url.origin !== self.location.origin) return;
  url.hash = '';
  url.search = '';
  if (url.href.startsWith(audioFolder.href) && url.pathname.endsWith('.mp3')) {
    event.respondWith(playClip(event.request, url.href));
    return;
  }
  const base = new URL('./', self.location.href);
  const known = FILES.some(file => new URL(file, base).href === url.href);
  if (!known) return;
  event.respondWith(fetch(event.request).then(response => {
    if (response.ok && response.status !== 206) { const copy = response.clone(); event.waitUntil(caches.open(CACHE).then(cache => cache.put(url.href, copy))); }
    return response;
  }).catch(async () => await caches.match(url.href) || Response.error()));
});
