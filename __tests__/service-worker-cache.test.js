/**
 * @jest-environment node
 *
 * Service Worker 首次缓存图片/字体时必须同时保留给页面的响应体。
 * 旧实现把原 networkResponse.body 交给 new Response() 构造缓存副本，
 * 原 body 被锁定后返回给页面的响应不可读。
 */

const fs = require('fs');
const path = require('path');
const vm = require('vm');

function loadServiceWorker(fetchImpl) {
  const source =
    fs.readFileSync(path.join(__dirname, '..', 'sw.js'), 'utf8') +
    '\n;globalThis.__swTest = { cacheFirstWithExpiration };';
  const store = new Map();
  const cache = {
    match: async req => store.get(typeof req === 'string' ? req : req.url),
    put: async (req, res) => {
      store.set(typeof req === 'string' ? req : req.url, res);
    },
    keys: async () => [...store.keys()].map(url => new Request(url)),
    delete: async req => store.delete(typeof req === 'string' ? req : req.url),
  };
  const sandbox = {
    self: {
      addEventListener: () => {},
      location: { origin: 'https://example.test' },
      skipWaiting: async () => {},
      clients: { claim: async () => {} },
      registration: {},
    },
    caches: { open: async () => cache },
    fetch: fetchImpl,
    Headers,
    Request,
    Response,
    ReadableStream,
    URL,
    console,
    Date,
    setTimeout,
    clearTimeout,
  };
  sandbox.globalThis = sandbox;
  vm.createContext(sandbox);
  vm.runInContext(source, sandbox);
  return { cacheFirstWithExpiration: sandbox.__swTest.cacheFirstWithExpiration, store };
}

describe('Service Worker cacheFirstWithExpiration', () => {
  test('first fetch returns a readable response and caches a readable copy', async () => {
    const fetchImpl = jest.fn(
      async () =>
        new Response('image-bytes', { status: 200, headers: { 'content-type': 'image/png' } })
    );
    const { cacheFirstWithExpiration, store } = loadServiceWorker(fetchImpl);
    const request = new Request('https://example.test/img.png');

    const response = await cacheFirstWithExpiration(request, 'images', 100, 3600);

    await expect(response.text()).resolves.toBe('image-bytes');
    const cached = store.get(request.url);
    expect(cached).toBeTruthy();
    await expect(cached.text()).resolves.toBe('image-bytes');
  });

  test('second request is served from cache without fetching again', async () => {
    const fetchImpl = jest.fn(
      async () =>
        new Response('font-bytes', { status: 200, headers: { 'content-type': 'font/woff2' } })
    );
    const { cacheFirstWithExpiration } = loadServiceWorker(fetchImpl);
    const request = new Request('https://example.test/font.woff2');

    await cacheFirstWithExpiration(request, 'fonts', 20, 3600);
    const cachedResponse = await cacheFirstWithExpiration(request, 'fonts', 20, 3600);

    await expect(cachedResponse.text()).resolves.toBe('font-bytes');
    expect(fetchImpl).toHaveBeenCalledTimes(1);
  });
});
