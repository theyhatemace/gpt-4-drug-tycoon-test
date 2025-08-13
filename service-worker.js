const CACHE_NAME = 'drug-tycoon-cache-v1';
const urlsToCache = [
  './index.html',
  './style.css',
  './main.js',
  './manifest.json'
];

// install event: cache everything
self.addEventListener('install', event => {
    event.waitUntil(
        caches.open(CACHE_NAME)
        .then(cache => cache.addAll(urlsToCache))
    );
});

// activate event: clean old caches
self.addEventListener('activate', event => {
    event.waitUntil(
        caches.keys().then(keys => 
            Promise.all(
                keys.map(key => {
                    if(key !== CACHE_NAME) return caches.delete(key);
                })
            )
        )
    );
});

// fetch event: serve cached files if offline
self.addEventListener('fetch', event => {
    event.respondWith(
        caches.match(event.request)
        .then(response => response || fetch(event.request))
    );
});