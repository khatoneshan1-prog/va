self.addEventListener('install', (event) =>
  event.waitUntil(
    caches
      .open(cacheName)
      .then((cache) => cache.addAll(files.map((f) => new Request(f, { cache: 'reload' })))),
  ),
)
self.addEventListener('activate', (event) =>
  event.waitUntil(
    (async () => {
      for (let key of await caches.keys())
        if (key.startsWith('villa-') && key !== cacheName) await caches.delete(key)
      await clients.claim()
    })(),
  ),
)
self.addEventListener('fetch', (event) => {
  const url = new URL(event.request.url),
    base = self.registration.scope
  if (!url.href.startsWith(base) || event.request.method !== 'GET') return
  let path = url.origin + url.pathname
  if (path === base) path += 'index.html'
  if (files.includes(path.slice(base.length)))
    event.respondWith(
      caches.open(cacheName).then(async (c) => (await c.match(path)) || fetch(event.request)),
    )
})
