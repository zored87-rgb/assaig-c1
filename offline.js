'use strict';
// Treball sense connexió: registra sw.js des de la portada i des de la prova oral. En local només amb ?sw, per a no vore fitxers vells mentres es treballa.
let instalador = null; // avís d'instal·lació d'Android/Chrome, per a llançar-lo des del botó
const deCasa = /^(localhost|127\.0\.0\.1)$/.test(location.hostname);
if ('serviceWorker' in navigator && isSecureContext && (!deCasa || new URLSearchParams(location.search).has('sw'))) {
  const teniaSW = !!navigator.serviceWorker.controller;
  navigator.serviceWorker.register(new URL('sw.js', document.currentScript.src), { updateViaCache: 'none' }).catch(e => console.warn('sense mode fora de línia', e));
  navigator.serviceWorker.addEventListener('controllerchange', () => {
    // Versió nova: es recarrega només en la portada, mai enmig d'un exercici
    if (teniaSW && document.querySelector('.lletres')) location.reload(); else if (typeof pintaInstal === 'function') pintaInstal();
  });
}
addEventListener('beforeinstallprompt', e => { e.preventDefault(); instalador = e; if (typeof pintaInstal === 'function') pintaInstal(); });
addEventListener('appinstalled', () => { instalador = null; if (typeof pintaInstal === 'function') pintaInstal(); });
