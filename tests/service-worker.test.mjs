import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import vm from 'node:vm';

const source = readFileSync(new URL('../sw.js', import.meta.url), 'utf8');

function workerHarness({ workerUrl = 'https://example.test/sw.js', cached = new Map(), onlineResponse = null, cacheNames = [] } = {}) {
  const listeners = new Map();
  const requests = [];
  const matches = [];
  const writes = [];
  const names = new Set(cacheNames);
  const deleted = [];
  let claimed = false;
  const self = {
    location: new URL(workerUrl),
    addEventListener: (type, handler) => listeners.set(type, handler),
    skipWaiting: async () => {},
    clients: { claim: async () => { claimed = true; } },
  };
  const caches = {
    keys: async () => [...names],
    async delete(name) { deleted.push(name); return names.delete(name); },
    async match(key) {
      matches.push(key);
      return cached.get(key)?.clone();
    },
    async open(name) {
      names.add(name);
      return {
        async put(key, response) {
          writes.push({ key, response });
          cached.set(key, response);
        },
      };
    },
  };
  vm.runInNewContext(source, {
    self, caches, URL, Response,
    fetch: async request => {
      requests.push(request);
      if (onlineResponse) return onlineResponse.clone();
      throw new Error('The network is offline');
    },
  }, { filename: 'sw.js' });

  return {
    requests, matches, writes, deleted,
    cacheNames: () => [...names],
    claimed: () => claimed,
    async activate() {
      const lifetimes = [];
      listeners.get('activate')({ waitUntil(promise) { lifetimes.push(promise); } });
      await Promise.all(lifetimes);
    },
    async dispatch(url, method = 'GET', headers = {}) {
      let responsePromise;
      const lifetimes = [];
      const request = { url, method, headers: new Headers(headers) };
      listeners.get('fetch')({
        request,
        respondWith(promise) { responsePromise = Promise.resolve(promise); },
        waitUntil(promise) { lifetimes.push(promise); },
      });
      if (!responsePromise) return { intercepted: false, response: null };
      const response = await responsePromise;
      await Promise.all(lifetimes);
      return { intercepted: true, response };
    },
  };
}

test('offline hash-route navigation resolves to the cached application shell', async () => {
  const worker = workerHarness({ cached: new Map([
    ['https://example.test/', new Response('<main>Saved examination</main>')],
  ]) });
  const result = await worker.dispatch('https://example.test/#exam');
  assert.equal(result.intercepted, true);
  assert.equal(result.response.status, 200);
  assert.equal(await result.response.text(), '<main>Saved examination</main>');
  assert.deepEqual(worker.matches, ['https://example.test/']);
  assert.equal(worker.requests[0].url, 'https://example.test/#exam');
});

test('offline root queries and fragments share the canonical shell cache entry', async () => {
  const worker = workerHarness({ cached: new Map([
    ['https://example.test/', new Response('Offline test home')],
  ]) });
  for (const route of ['?resume=1', '?resume=1#exam', '?source=shortcut#results']) {
    const result = await worker.dispatch(`https://example.test/${route}`);
    assert.equal(result.intercepted, true, route);
    assert.equal(await result.response.text(), 'Offline test home');
  }
  assert.deepEqual(worker.matches, Array(3).fill('https://example.test/'));
});

test('subdirectory deployments resolve offline assets relative to the worker scope', async () => {
  const assetUrl = 'https://example.test/training/assets/icon.svg';
  const worker = workerHarness({
    workerUrl: 'https://example.test/training/sw.js',
    cached: new Map([[assetUrl, new Response('<svg>40 psi</svg>', {
      headers: { 'Content-Type': 'image/svg+xml' },
    })]]),
  });
  const result = await worker.dispatch(`${assetUrl}?version=2#gauge`);
  assert.equal(result.intercepted, true);
  assert.equal(result.response.headers.get('Content-Type'), 'image/svg+xml');
  assert.equal(await result.response.text(), '<svg>40 psi</svg>');
  assert.deepEqual(worker.matches, [assetUrl]);

  const outsideScope = await worker.dispatch('https://example.test/assets/icon.svg');
  assert.equal(outsideScope.intercepted, false);
  assert.equal(worker.requests.length, 1);
});

test('homepage art, icons and all language subsets of the font are available offline', async () => {
  const base = 'https://example.test/';
  const files = ['assets/highway.webp', 'assets/ui.svg', 'assets/icon.svg',
    ...['latin', 'cyrillic', 'cyrillic-ext'].map(subset => `assets/fonts/inter-${subset}-wght-normal.woff2`)];
  const cached = new Map(files.map(file => [base + file, new Response(file)]));
  const worker = workerHarness({ cached });
  for (const file of files) {
    const result = await worker.dispatch(base + file);
    assert.equal(result.intercepted, true, file);
    assert.equal(await result.response.text(), file);
  }
});

test('all three Word sources, question banks, and interface translations remain available offline', async () => {
  const documentBytes = new Uint8Array([0x50, 0x4b, 0x03, 0x04, 1, 2, 3]);
  const mime = 'application/vnd.openxmlformats-officedocument.wordprocessingml.document';
  const urls = ['air-brakes', 'general-knowledge', 'combination-vehicles'].map(name => `https://example.test/source/${name}.docx`);
  const banks = ['questions', 'general-knowledge', 'combination-vehicles', 'index', 'interface-uz', 'keywords', 'wording-groups'].map(name => `https://example.test/data/${name}.js`);
  banks.push('https://example.test/keywords.js');
  const cached = new Map([
    ...urls.map(url => [url, new Response(documentBytes, { headers: { 'Content-Type': mime } })]),
    ...banks.map(url => [url, new Response('export const QUESTIONS = [];')]),
  ]);
  const worker = workerHarness({ cached });
  for (const url of urls) {
    const result = await worker.dispatch(url);
    assert.equal(result.intercepted, true, url);
    assert.equal(result.response.headers.get('Content-Type'), mime);
    assert.deepEqual(new Uint8Array(await result.response.arrayBuffer()), documentBytes);
  }
  for (const url of banks) {
    const result = await worker.dispatch(url);
    assert.equal(result.intercepted, true, url);
    assert.equal(await result.response.text(), 'export const QUESTIONS = [];');
  }
});

test('the skills guide, study sections and original PDF are available offline under a deployment subdirectory', async () => {
  const base = 'https://example.test/training/';
  const files = ['pti.html', 'pti.js', 'pti-progress.js', 'pti.css', 'data/pre-trip-inspection.js', 'assets/pti-dashboard.jpg', 'assets/pti-trailer.jpg', 'source/pti.pdf'];
  const cached = new Map(files.map(path => [base + path, new Response(path)]));
  const worker = workerHarness({ workerUrl: base + 'sw.js', cached });
  for (const path of files) {
    const result = await worker.dispatch(base + path + '#page=2');
    assert.equal(result.intercepted, true, path);
    assert.equal(await result.response.text(), path);
  }
});

test('PTI playback supplies full and partial audio offline without truncating the cached clip', async () => {
  const base = 'https://example.test/training/';
  const url = base + 'assets/pti-en/abs-lamps.mp3';
  const cached = new Map([[url, new Response('0123456789')]]);
  const worker = workerHarness({ workerUrl: base + 'sw.js', cached });
  for (const [range, body] of [['0-1', '01'], ['4-7', '4567'], ['7-', '789'], ['8-20', '89']]) {
    const { response } = await worker.dispatch(url, 'GET', { Range: 'bytes=' + range });
    assert.equal(response.status, 206);
    assert.equal(response.headers.get('Content-Range'), `bytes ${body.at(0)}-${body.at(-1)}/10`);
    assert.equal(response.headers.get('Content-Type'), 'audio/mpeg');
    assert.equal(await response.text(), body);
  }
  const invalid = await worker.dispatch(url, 'GET', { Range: 'bytes=10-' });
  assert.equal(invalid.response.status, 416);
  assert.equal(await (await worker.dispatch(url)).response.text(), '0123456789');
  assert.deepEqual(worker.requests, []);
});

test('a PDF viewer can fetch a byte range without replacing the full offline document', async () => {
  const url = 'https://example.test/source/pti.pdf';
  const cached = new Map([[url, new Response('Full PDF')]]);
  const worker = workerHarness({ cached, onlineResponse: new Response('PDF', { status: 206 }) });
  const { response } = await worker.dispatch(url);
  assert.equal(response.status, 206);
  assert.equal(await response.text(), 'PDF');
  assert.deepEqual(worker.writes, []);
  assert.equal(await cached.get(url).text(), 'Full PDF');
});

test('activation removes obsolete application caches while preserving the current and unrelated caches', async () => {
  const old = ['missouri-cdl-v1', 'cdl-pdf-practice-v2', ...Array.from({ length: 30 }, (_, index) => `cdl-document-practice-v${index + 3}`)];
  const keep = ['cdl-document-practice-v33', 'unrelated-site-cache'];
  const worker = workerHarness({ cacheNames: [...old, ...keep] });
  await worker.activate();
  assert.deepEqual(worker.deleted, old);
  assert.deepEqual(worker.cacheNames(), keep);
  assert.equal(worker.claimed(), true);
});

test('the replaced PDF cannot be served from an obsolete cache entry', async () => {
  const oldUrl = 'https://example.test/source/generalknowledge.pdf';
  const worker = workerHarness({ cached: new Map([[oldUrl, new Response('Obsolete source')]]) });
  const result = await worker.dispatch(oldUrl);
  assert.equal(result.intercepted, false);
  assert.deepEqual(worker.requests, []);
  assert.deepEqual(worker.matches, []);
});

test('third-party requests are left to the browser without cache interception', async () => {
  const worker = workerHarness();
  const result = await worker.dispatch('https://dor.mo.gov/forms/CDL%20Manual.pdf#page=71');
  assert.equal(result.intercepted, false);
  assert.equal(result.response, null);
  assert.deepEqual(worker.requests, []);
  assert.deepEqual(worker.matches, []);
});

test('non-GET requests are never answered from the application cache', async () => {
  const worker = workerHarness({ cached: new Map([
    ['https://example.test/', new Response('Cached GET body')],
  ]) });
  for (const method of ['POST', 'PUT', 'DELETE', 'HEAD']) {
    const result = await worker.dispatch('https://example.test/', method);
    assert.equal(result.intercepted, false, method);
  }
  assert.deepEqual(worker.requests, []);
  assert.deepEqual(worker.matches, []);
});

test('unknown same-origin paths are not replaced with unrelated cached content', async () => {
  const worker = workerHarness();
  const result = await worker.dispatch('https://example.test/unrelated-page?x=1');
  assert.equal(result.intercepted, false);
  assert.deepEqual(worker.requests, []);
  assert.deepEqual(worker.matches, []);
});

test('online cache refresh writes the canonical URL for subsequent offline navigation', async () => {
  const worker = workerHarness({ onlineResponse: new Response('Fresh examination screen') });
  const result = await worker.dispatch('https://example.test/index.html?launch=1#exam');
  assert.equal(result.intercepted, true);
  assert.equal(await result.response.text(), 'Fresh examination screen');
  assert.equal(worker.writes.length, 1);
  assert.equal(worker.writes[0].key, 'https://example.test/index.html');
  assert.equal(await worker.writes[0].response.text(), 'Fresh examination screen');
  assert.deepEqual(worker.matches, []);
});

test('a missing offline cache entry produces a network error rather than an invalid response', async () => {
  const worker = workerHarness();
  const result = await worker.dispatch('https://example.test/#exam');
  assert.equal(result.intercepted, true);
  assert.ok(result.response instanceof Response);
  assert.equal(result.response.type, 'error');
  assert.equal(result.response.status, 0);
});
