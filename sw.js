var cacheName = 'cache1';

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(cacheName)
      .then(cache => cache.addAll([
        './',
        './index.html',
        './lib1.js',
        './lib2.js',
        './hola.jpg',
        './utp.png',
        './unicorn.jpg',
        './manifest.json'
      ]))
  );
});

self.addEventListener('fetch', function(event) {
  event.respondWith(
    caches.match(event.request)
      .then(function(response) {
        if (response) {
          return response;
        }
        return fetch(event.request);
      })
  );
});