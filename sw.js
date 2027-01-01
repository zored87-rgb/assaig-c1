// La web se ha mudado: se borra la copia guardada y se retira este service worker.
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('assaig-c1-')) await caches.delete(k);
  await self.clients.claim();
  await self.registration.unregister();
})()));
