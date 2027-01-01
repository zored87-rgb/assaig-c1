// La web se ha mudado: se borra la copia guardada y cada página lleva a la dirección nueva.
const NOVA = 'https://aprueba-valenciano.web.app/', BASE = new URL('./', self.location).pathname;
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith('assaig-c1-')) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.mode === 'navigate' && u.pathname.startsWith(BASE)) e.respondWith(Response.redirect(NOVA + u.pathname.slice(BASE.length), 302));
});
