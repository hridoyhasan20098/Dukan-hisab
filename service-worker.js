const CACHE_NAME = 'hisab-app-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/manifest.json'
];

// ইনস্টল করার সময় ফাইল ক্যাশ করবে
self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME)
      .then(cache => cache.addAll(urlsToCache))
  );
});

// নেট না থাকলেও ক্যাশ থেকে দেখাবে
self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request)
      .then(response => response || fetch(event.request))
  );
});