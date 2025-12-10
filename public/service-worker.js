const CACHE_NAME = 'ecoapp-cache-v1';
const urlsToCache = [
  '/',
  '/index.html',
  '/favicon.ico',
  '/manifest.json',
  '/static/js/bundle.js',
];

self.addEventListener('install', event => {
  event.waitUntil(
    caches.open(CACHE_NAME).then(cache => cache.addAll(urlsToCache))
  );
});

self.addEventListener('activate', event => {
  console.log('[Service Worker] Ativado.');
  event.waitUntil(self.clients.claim());
});

self.addEventListener('fetch', event => {
  event.respondWith(
    caches.match(event.request).then(response => response || fetch(event.request))
  );
});

self.addEventListener('sync', event => {
  if (event.tag === 'send-feedback') {
    event.waitUntil(sendPendingFeedbacks());
  }
});

async function sendPendingFeedbacks() {
  const feedbackCache = await caches.open('feedbacks');
  const requests = await feedbackCache.keys();
  for (const req of requests) {
    const data = await (await feedbackCache.match(req)).json();
    try {
      await fetch('/api/feedback', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify(data)
      });
      await feedbackCache.delete(req);
      console.log('Feedback enviado:', data);
    } catch (err) {
      console.log('Falha ao enviar feedback:', data);
    }
  }
}
