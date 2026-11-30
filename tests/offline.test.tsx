import assert from 'node:assert/strict';
import { test } from 'node:test';
import { runInNewContext } from 'node:vm';
import { createOfflineWorker } from '../build/offline-worker';
import { watchOfflineUpdates } from '../src/offline-updates';

test('offline updates keep matching HTML and assets even when old HTML is cached', async () => {
  const origin = 'https://example.test/repository/';
  const html = '<script src="./assets/current.js"></script>';
  const listeners: Record<string, (event: any) => void> = {};
  const stores = new Map<string, Map<string, Response>>([
    ['stepwise-old', new Map([[origin + 'index.html', new Response('<script src="./assets/old.js"></script>')]])],
    ['unrelated-cache', new Map()]
  ]);
  let claimed = false;
  let activatedWithoutClosing = false;
  const caches = {
    async open(name: string) {
      if (!stores.has(name)) stores.set(name, new Map());
      const store = stores.get(name)!;
      return {
        async addAll(requests: Request[]) {
          for (const request of requests) {
            assert.equal(request.cache, 'reload');
            assert.notEqual(request.url, origin + 'index.html');
            store.set(request.url, new Response(request.url.endsWith('current.js') ? 'current script' : 'icon'));
          }
        },
        async put(url: string, response: Response) { store.set(url, response); },
        async match(request: string | Request, options?: { ignoreVary: boolean }) {
          if (typeof request !== 'string') assert.equal(options?.ignoreVary, true);
          return store.get(typeof request === 'string' ? request : request.url)?.clone();
        }
      };
    },
    async keys() { return [...stores.keys()]; },
    async delete(name: string) { return stores.delete(name); }
  };
  runInNewContext(createOfflineWorker({ html, assets: ['./assets/current.js', './favicon.svg'], revision: 'new' }), {
    URL, Request, Response, caches,
    fetch() { throw new Error('Network unavailable'); },
    self: { location: { href: origin + 'sw.js' }, async skipWaiting() { activatedWithoutClosing = true; }, clients: { async claim() { claimed = true; } }, addEventListener(name: string, handler: (event: any) => void) { listeners[name] = handler; } }
  });
  async function lifecycle(name: string) { let result!: Promise<unknown>; listeners[name]({ waitUntil(promise: Promise<unknown>) { result = promise; } }); await result; }
  await lifecycle('install');
  assert.ok(activatedWithoutClosing, 'The complete release activates without closing every tab');
  assert.ok(stores.has('stepwise-old'), 'Existing sessions keep their cache until activation');
  await lifecycle('activate');
  assert.equal(stores.has('stepwise-old'), false);
  assert.ok(stores.has('unrelated-cache'));
  assert.ok(claimed);
  async function read(request: unknown) { let response!: Promise<Response>; listeners.fetch({ request, respondWith(promise: Promise<Response>) { response = promise; } }); return (await response).text(); }
  assert.equal(await read({ method: 'GET', mode: 'navigate', url: origin }), html);
  assert.equal(await read(new Request(origin + 'assets/current.js')), 'current script');
});

test('new releases refresh selection but preserve an active guide until restart', () => {
  let changeController!: () => void;
  let reloads = 0;
  const screenChanged = watchOfflineUpdates({
    controller: {} as ServiceWorker,
    addEventListener(_name: string, listener: any) { changeController = listener; }
  }, () => { reloads++; });
  screenChanged('selection');
  changeController();
  assert.equal(reloads, 1);
  screenChanged('warning');
  changeController();
  screenChanged('steps');
  screenChanged('complete');
  assert.equal(reloads, 1, 'Neither the warning nor the running/completed session is reset');
  screenChanged('selection');
  assert.equal(reloads, 2, 'Restart loads the pending release');
  screenChanged('selection');
  assert.equal(reloads, 2, 'A release refreshes only once');
});

test('first offline installation does not reload the page', () => {
  let changeController!: () => void;
  let reloads = 0;
  const screenChanged = watchOfflineUpdates({
    controller: null,
    addEventListener(_name: string, listener: any) { changeController = listener; }
  }, () => { reloads++; });
  screenChanged('selection');
  changeController();
  assert.equal(reloads, 0);
  changeController();
  assert.equal(reloads, 1);
});
