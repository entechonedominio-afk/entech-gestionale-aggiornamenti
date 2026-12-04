// Service worker della versione web (iPhone / browser).
// Con la rete prende sempre i file più recenti (gli aggiornamenti arrivano da soli);
// senza rete usa l'ultima copia salvata, così l'app si apre comunque.
// I dati (Firebase) non passano da qui: hanno la loro copia offline.
const CACHE = 'entech-web';

self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));

self.addEventListener('fetch', e => {
  const req = e.request;
  if (req.method !== 'GET' || new URL(req.url).origin !== self.location.origin) return;
  e.respondWith(
    fetch(req)
      .then(res => {
        if (res.ok) {
          const copia = res.clone();
          caches.open(CACHE).then(c => c.put(req, copia));
        }
        return res;
      })
      .catch(() => caches.match(req).then(r => r || caches.match('./index.html')))
  );
});
