// Vite 在生产构建时替换版本与静态清单。存档完全独立于 Cache Storage。
const ROOT = self.registration.scope
const PREFIX = 'buckme-shell:' + ROOT + ':'
const CACHE = PREFIX + '7b9be1f77a73ced2'
const FILES = ["assets/World-BXLJDUmV.js","assets/World-CVelJ3oR.css","assets/index-CBOodrEK.css","assets/index-Cbd4huKU.js","icons/app-180.png","icons/app-192.png","icons/app-512.png","index.html","ios.html","ios.webmanifest","manifest-en.webmanifest","manifest-frozen-en.webmanifest","manifest-frozen.webmanifest","manifest-full-en.webmanifest","manifest-full.webmanifest","manifest-gold-en.webmanifest","manifest-gold.webmanifest","manifest-premium-en.webmanifest","manifest-premium.webmanifest","manifest-silver-en.webmanifest","manifest-silver.webmanifest","manifest.webmanifest"].map(file => new URL(file, ROOT).href)
const IOS = new URL('ios.html', ROOT).href
const ENTRY = new URL('index.html', ROOT).href

self.addEventListener('install', event => {
  event.waitUntil(caches.open(CACHE).then(cache =>
    cache.addAll(FILES.map(url => new Request(url, { cache: 'reload' }))),
  ))
})

self.addEventListener('activate', event => {
  event.waitUntil(caches.keys().then(keys =>
    Promise.all(keys.filter(key => key.startsWith(PREFIX) && key !== CACHE)
      .map(key => caches.delete(key))),
  ).then(() => self.clients.claim()))
})

self.addEventListener('fetch', event => {
  const request = event.request
  if (request.method !== 'GET') return
  let url = request.url
  if (request.mode === 'navigate') {
    const path = url.split('?')[0]
    if (path === IOS) url = IOS
    else if (path === ROOT || path === ENTRY) url = ENTRY
    else return
  }
  if (!FILES.includes(url)) return
  event.respondWith(caches.match(url, { cacheName: CACHE })
    .then(hit => hit || fetch(request)))
})
