
const CACHE = 'pengembangan-kurikulum-pai-v3';

const FILES = [
  './',
  './index.html',
  './style.css',
  './app.js',
  './content.js',
  './manifest.webmanifest',

  // 23 gambar presentasi
  './assets/slides/slide-01.webp',
  './assets/slides/slide-02.webp',
  './assets/slides/slide-03.webp',
  './assets/slides/slide-04.webp',
  './assets/slides/slide-05.webp',
  './assets/slides/slide-06.webp',
  './assets/slides/slide-07.webp',
  './assets/slides/slide-08.webp',
  './assets/slides/slide-09.webp',
  './assets/slides/slide-10.webp',
  './assets/slides/slide-11.webp',
  './assets/slides/slide-12.webp',
  './assets/slides/slide-13.webp',
  './assets/slides/slide-14.webp',
  './assets/slides/slide-15.webp',
  './assets/slides/slide-16.webp',
  './assets/slides/slide-17.webp',
  './assets/slides/slide-18.webp',
  './assets/slides/slide-19.webp',
  './assets/slides/slide-20.webp',
  './assets/slides/slide-21.webp',
  './assets/slides/slide-22.webp',
  './assets/slides/slide-23.webp'
];

// Instalasi cache baru
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE).then(cache => cache.addAll(FILES))
  );
  self.skipWaiting();
});

// Aktifkan cache baru dan hapus cache lama
self.addEventListener('activate', event => {
  event.waitUntil(
    caches.keys().then(keys =>
      Promise.all(
        keys
          .filter(key => key !== CACHE)
          .map(key => caches.delete(key))
      )
    )
  );
  self.clients.claim();
});

// Ambil file dari cache atau jaringan
self.addEventListener('fetch', event => {
  if (event.request.method !== 'GET') return;

  event.respondWith(
    caches.match(event.request).then(response => {
      return response || fetch(event.request);
    })
  );
});
