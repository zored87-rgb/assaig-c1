'use strict';
// Guarda tota l'aplicació en el dispositiu perquè funcione sense connexió.
// VERSIO i FITXERS els escriu «node proverka/sw.mjs»: cal executar-lo després de cada canvi en app/.
/*INICI*/
const VERSIO = 'aace468d6a6a';
const FITXERS = ["alegreya-800.woff2","app.js","buits.js","buits2.js","buits3.js","calcs.js","dades.js","dades2.js","dades3.js","dibuixos.js","errades-joc.js","errades.js","escriptura.js","escriptura2.js","estil.css","examen.js","icona-180.png","icona-192.png","icona-512.png","idiomes/ar.js","idiomes/en.js","idiomes/nucli.js","idiomes/ro.js","idiomes/uk.js","index.html","info.js","lectures.js","lectures2.js","manifest.webmanifest","offline.js","oral/app.js","oral/estil.css","oral/idiomes.js","oral/index.html","oral/mostres.js","oral/textos.js","paraules.js","paraules2.js","pla.js","ple.js","regles.js","revisio-lt.js"];
/*FI*/
const PRE = 'assaig-c1-', CAU = PRE + VERSIO, BASE = new URL('./', self.location).pathname;
self.addEventListener('install', e => e.waitUntil((async () => {
  // Primer es baixa tot; si falla un fitxer, no s'instal·la res i continua la versió anterior
  const r = await Promise.all(FITXERS.map(async f => {
    const q = await fetch(BASE + f, { cache: 'reload' });
    if (!q.ok) throw new Error(f + ' ' + q.status);
    // una resposta redirigida no servix per a obrir una pàgina: se'n fa una còpia neta
    return q.redirected ? new Response(await q.blob(), { headers: q.headers }) : q;
  }));
  const c = await caches.open(CAU);
  await Promise.all(FITXERS.map((f, i) => c.put(BASE + f, r[i])));
  await self.skipWaiting();
})()));
self.addEventListener('activate', e => e.waitUntil((async () => {
  for (const k of await caches.keys()) if (k.startsWith(PRE) && k !== CAU) await caches.delete(k);
  await self.clients.claim();
})()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method !== 'GET' || u.origin !== self.location.origin || !u.pathname.startsWith(BASE)) return;
  const f = u.pathname.slice(BASE.length).replace(/(^|\/)$/, '$1index.html');
  if (!FITXERS.includes(f)) return;
  e.respondWith(caches.open(CAU).then(c => c.match(BASE + f)).then(r => r || fetch(e.request)));
});
