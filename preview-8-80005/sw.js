const cacheName="av8-build-80005-9e027fc87549b4",files=["assets/Models-LICENSE.txt","assets/Three-LICENSE.txt","assets/atlas.webp","assets/brush.webp","assets/chair.webp","assets/departure.webp","assets/estate.webp","assets/fabric.webp","assets/face.webp","assets/fonts/barlow-condensed-LICENSE.txt","assets/fonts/barlow-condensed-latin-500.woff2","assets/fonts/cinzel-LICENSE.txt","assets/fonts/cinzel-latin-600.woff2","assets/fonts/ibm-plex-mono-LICENSE.txt","assets/fonts/ibm-plex-mono-latin-400.woff2","assets/fonts/vazirmatn-LICENSE.txt","assets/fonts/vazirmatn-arabic-400.woff2","assets/icon.png","assets/ink.webp","assets/occupied.webp","assets/photo.webp","assets/press.webp","assets/proof.webp","assets/props.webp","assets/relief.webp","assets/return.webp","assets/sina.webp","assets/sky.webp","assets/sound/breath.mp3","assets/sound/bureau7.mp3","assets/sound/current.mp3","assets/sound/fear.mp3","assets/sound/filmtear7.mp3","assets/sound/fracture8.mp3","assets/sound/ghost.mp3","assets/sound/grass.mp3","assets/sound/gravel.mp3","assets/sound/hinge.mp3","assets/sound/house.mp3","assets/sound/iron.mp3","assets/sound/knuckles.mp3","assets/sound/latch.mp3","assets/sound/laugh.mp3","assets/sound/lockjaw.mp3","assets/sound/membrane.mp3","assets/sound/motor7.mp3","assets/sound/night.mp3","assets/sound/oak.mp3","assets/sound/porcelain8.mp3","assets/sound/projector7.mp3","assets/sound/pulse.mp3","assets/sound/pulse7.mp3","assets/sound/rattle.mp3","assets/sound/rift.mp3","assets/sound/scrape.mp3","assets/sound/shellac7.mp3","assets/sound/shriek.mp3","assets/sound/shroud.mp3","assets/sound/sliding7.mp3","assets/sound/sob.mp3","assets/sound/soil.mp3","assets/sound/stone.mp3","assets/sound/throat7.mp3","assets/sound/tiles.mp3","assets/sound/timber.mp3","assets/sound/tray7.mp3","assets/sound/wail8.mp3","assets/sound/wet.mp3","assets/sound/whisper.mp3","assets/sound/widow8.mp3","assets/sound/wiper.mp3","assets/sound/wood.mp3","assets/vacant.webp","assets/witness.webp","game.js","game.webmanifest","index.html","style.css"];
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
        if (key.startsWith('av8-build-80005-') && key !== cacheName) await caches.delete(key)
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
