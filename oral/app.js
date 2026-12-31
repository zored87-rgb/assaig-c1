'use strict';
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
/* ---------- Llengua: la interfície en valencià o en una de les sis de nucli.js. Els temes, sempre en valencià ---------- */
const CLAU_APP = 'assaig-c1', CLAU_VAL = 'assaig-oral-val', T_VAL = { ...T };
const llig = (k, f) => { try { return f(localStorage.getItem(k)); } catch (e) { console.warn('no es pot llegir', k, e); return null; } };
const idiomaApp = llig(CLAU_APP, v => (JSON.parse(v || '{}') || {}).idioma);
// Part gratuïta: només el primer full, si no s'ha obert la versió completa (E.ple de l'aplicació)
const complet = llig(CLAU_APP, v => !!(JSON.parse(v || '{}') || {}).ple), fullObert = i => i === 0 || complet;
let idi = llig(CLAU_VAL, v => v) ? 'val' : LLENGUES.some(l => l[0] === idiomaApp) ? idiomaApp : idiomaNavegador();
// Text en la llengua triada; en mode val les mostres s'expliquen en castellà
const tx = x => segons(idi === 'val' ? 'es' : idi, x.es, x.ru);
function posaIdioma(l, desa = true) {
  idi = l;
  Object.assign(T, T_VAL, l === 'val' ? {} : tx(TRAD));
  posaDireccio(l);
  if (l === 'val') document.documentElement.lang = 'ca-ES-valencia';
  if (!desa) return;
  try {
    if (l === 'val') return localStorage.setItem(CLAU_VAL, '1');
    localStorage.removeItem(CLAU_VAL);
    // l'idioma és comú amb la resta de l'aplicació: es canvia sense tocar el progrés
    localStorage.setItem(CLAU_APP, JSON.stringify({ ...JSON.parse(localStorage.getItem(CLAU_APP) || '{}'), idioma: l }));
  } catch (e) { console.warn('idioma no guardat', e); }
}
posaIdioma(idi, false);
const trad = (o, i) => idi === 'val' ? '' : `<small class="trad">${tx(o)[i]}</small>`;
const nomC = c => idi === 'val' ? c.nom : tx(c)[0], queC = c => idi === 'val' ? c.que : tx(c)[1];
const pregC = p => idi === 'val' ? p.q : tx(p)[0], consellC = p => idi === 'val' ? p.consell : tx(p)[1];
const temaHtml = t => `<h3 lang="ca">${t.titol}</h3>${trad(t, 0)}`;
const frases = on => `<details class="frases"><summary>${T.frases}</summary>${FRASES.filter(g => g.on.includes(on)).map(g => `<h3 lang="ca">${g.nom}</h3>${idi === 'val' ? '' : `<small class="trad">${tx(g)}</small>`}<ul>${g.f.map(f => `<li><span lang="ca">${f.v}</span>${idi === 'val' ? '' : `<small class="trad">${tx(f)}</small>`}</li>`).join('')}</ul>`).join('')}</details>`;

const mmss = s => { s = Math.max(0, Math.floor(s)); return Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); };
// ?prova=20 accelera els rellotges (només per a comprovar l'aplicació)
const RAPID = Math.max(1, Number(new URLSearchParams(location.search).get('prova')) || 1);
const PREP = 600 / RAPID, MONO = 180 / RAPID, DIAL = 240 / RAPID, MARGE = 30 / RAPID;
const PAS = 0.2; // segons entre mesures de volum

/* ---------- Magatzem: IndexedDB, amb còpia en memòria per si falla ---------- */
const mem = { sessions: new Map(), trossos: new Map() };
let guardaBe = true;
const dbP = new Promise(ok => {
  try {
    const r = indexedDB.open('assaig-oral', 1);
    r.onupgradeneeded = () => {
      r.result.createObjectStore('sessions', { keyPath: 'id' });
      r.result.createObjectStore('trossos', { keyPath: 'k' });
    };
    r.onsuccess = () => ok(r.result);
    r.onerror = r.onblocked = () => { guardaBe = false; ok(null); };
  } catch { guardaBe = false; ok(null); }
});
async function op(store, mode, f) {
  const db = await dbP;
  if (!db) return undefined;
  return new Promise((ok, ko) => {
    const t = db.transaction(store, mode), r = f(t.objectStore(store));
    t.oncomplete = () => ok(r && r.result);
    t.onerror = t.onabort = () => ko(t.error);
  });
}
const rang = pre => IDBKeyRange.bound(pre, pre + '\uffff');
async function posa(store, clau, v) {
  mem[store].set(clau, v);
  try { await op(store, 'readwrite', s => s.put(v)); }
  catch (e) { guardaBe = false; console.warn('no guardat', e); }
}
async function llistaSessions() {
  let l = [];
  try { l = await op('sessions', 'readonly', s => s.getAll()) || []; } catch { /* queda la memòria */ }
  const m = new Map(l.map(s => [s.id, s]));
  mem.sessions.forEach((v, k) => m.set(k, v));
  return [...m.values()].sort((a, b) => b.id - a.id);
}
const clauTros = (id, part, n) => `${id}/${part}/${String(n).padStart(5, '0')}`;
async function audioDe(id, part) {
  const pre = `${id}/${part}/`;
  let l = [];
  try { l = await op('trossos', 'readonly', s => s.getAll(rang(pre))) || []; } catch { /* memòria */ }
  const m = new Map(l.map(x => [x.k, x]));
  mem.trossos.forEach((v, k) => { if (k.startsWith(pre)) m.set(k, v); });
  const o = [...m.keys()].sort().map(k => m.get(k));
  return o.length ? new Blob(o.map(x => x.dades), { type: o[0].tipus }) : null;
}
async function esborraTrossos(pre) {
  [...mem.trossos.keys()].forEach(k => k.startsWith(pre) && mem.trossos.delete(k));
  try { await op('trossos', 'readwrite', s => s.delete(rang(pre))); } catch { /* res */ }
}
async function esborraSessio(id) {
  mem.sessions.delete(id);
  await esborraTrossos(id + '/');
  try { await op('sessions', 'readwrite', s => s.delete(id)); } catch { /* res */ }
}
const guarda = s => posa('sessions', s.id, s);

/* ---------- Pantalles ---------- */
let neteja = null; // atura rellotges, micròfon i àudio de la pantalla anterior
let S = null;      // assaig actual
function pinta(html, viu = false) {
  if (neteja) { const n = neteja; neteja = null; n(); }
  document.body.classList.toggle('viu', viu);
  $('meta[name=theme-color]').content = viu ? '#17399b' : '#ffffff';
  app.innerHTML = fletxes(idi, html);
  scrollTo(0, 0);
  app.focus({ preventScroll: true });
}
const clic = (s, f) => { const e = $(s); if (e) e.onclick = f; };
const fullDe = s => FULLS.find(f => f.id === s.full);
const temaDe = s => fullDe(s).temes[s.tema];
const boto = (id, t, c = '') => `<button class="boto ${c}" id="${id}">${t}</button>`;
const torna = `<button class="enllac torna" id="torna">← ${T.torna}</button>`;

async function inici() {
  S = null;
  const l = await llistaSessions();
  const ult = l.find(s => s.consell);
  const fets = new Set(l.filter(s => s.consell).map(s => s.full));
  pinta(`<div class="cap"><a class="enllac torna" href="../index.html">← Assaig C1</a>${botonsIdioma(idi, [['val', 'VAL', 'Valencià']])}</div><h1>${T.nom}</h1>
    <p style="margin-top:10px;font-size:1.15rem">${T.lema}</p>
    <p class="suau">${T.passos} ${T.durada}.</p>
    ${ult ? `<div class="consell"><b>${T.consellUltim}</b>${tracta(ult).consell}</div>` : ''}
    <h2>${T.triaFull}</h2>
    <div class="fulls">${FULLS.map((f, i) => `<button class="placa" data-f="${i}"><h3 lang="ca">${f.titol}</h3><span class="suau">${T.full} ${i + 1}${!fullObert(i) ? ' · ' + T.tancat : fets.has(f.id) ? ' · ' + T.fet : ''}</span></button>`).join('')}</div>
    ${l.length ? `<h2>${T.teus}</h2><div class="llista">${l.map(s => `<button data-s="${s.id}"><span lang="ca">${temaDe(s).titol}</span><span class="suau">${s.consell ? new Date(s.id).toLocaleDateString('ca-ES', { day: 'numeric', month: 'numeric' }) : T.senseAcabar}</span></button>`).join('')}</div>` : ''}
    <p class="suau privat">${guardaBe ? T.privat : T.noGuardat}</p><p class="suau">${T.independent}</p>`);
  app.querySelectorAll('[data-l]').forEach(b => b.onclick = () => { posaIdioma(b.dataset.l); inici(); });
  app.querySelectorAll('[data-f]').forEach(b => b.onclick = () => { if (fullObert(+b.dataset.f)) tria(+b.dataset.f); else location.href = '../index.html#ple'; });
  app.querySelectorAll('[data-s]').forEach(b => b.onclick = () => obri(l.find(s => s.id === +b.dataset.s)));
}
function obri(s) {
  S = s;
  if (s.consell) resultat();
  else if (s.dial) escolta();
  else if (s.mono) dialegAbans();
  else preparacio();
}
function tria(i) {
  const f = FULLS[i];
  pinta(`${torna}<h1 lang="ca">${f.titol}</h1><h2>${T.triaTema}</h2>
    <div class="plaques">${f.temes.map((t, n) => `<button class="placa" data-t="${n}">${temaHtml(t)}</button>`).join('')}</div>
    <h2>${T.despresDialeg}</h2><p lang="ca">${f.dialeg.titol}</p>${trad(f.dialeg, 0)}`);
  clic('#torna', inici);
  app.querySelectorAll('[data-t]').forEach(b => b.onclick = async () => {
    S = { id: Date.now(), full: f.id, tema: +b.dataset.t, notes: '' };
    await guarda(S);
    preparacio();
  });
}
const puntsHtml = () => `<ul class="punts">${temaDe(S).punts.map((p, i) => `<li><span lang="ca">${p}</span>${trad(temaDe(S), i + 1)}</li>`).join('')}</ul>`;

function preparacio() {
  pinta(`${torna}<p class="suau">${T.preparacio}</p><div class="rellotge" role="timer">${mmss(600)}</div>
    ${temaHtml(temaDe(S))}${puntsHtml()}${frases('m')}
    <label for="n">${T.notes}</label><textarea id="n" aria-describedby="na">${esc(S.notes)}</textarea>
    <p class="suau" id="na" style="margin-top:6px">${T.notesAjuda}</p>
    <div class="baix">${boto('va', T.acabaPrep)}</div>`);
  const s = S, t0 = Date.now(), r = $('.rellotge'), n = $('#n');
  let espera;
  n.oninput = () => { s.notes = n.value; clearTimeout(espera); espera = setTimeout(() => guarda(s), 400); };
  const iv = setInterval(() => {
    const q = PREP - (Date.now() - t0) / 1000;
    r.textContent = mmss(Math.ceil(q * RAPID));
    if (q <= 0) monolegAbans();
  }, 200);
  neteja = () => { clearInterval(iv); clearTimeout(espera); guarda(s); };
  clic('#torna', inici);
  clic('#va', monolegAbans);
}
function monolegAbans() {
  pinta(`${torna}<h1>${T.monoleg}</h1><p style="margin:10px 0 24px">${T.parla}.</p>
    <div class="placa">${temaHtml(temaDe(S))}</div>${puntsHtml()}
    <div class="baix"><p class="suau">${T.privat}</p>${boto('va', T.grava)}</div>`);
  clic('#torna', inici);
  clic('#va', () => ambMicro(monolegAbans, monoleg));
}

/* ---------- Micròfon ---------- */
let ac = null;
async function ambMicro(arrere, avant) {
  const b = $('#va');
  if (b) b.disabled = true;
  let motiu = T.micNoPot, stream = null;
  if (navigator.mediaDevices && window.MediaRecorder) {
    try {
      // L'àudio s'ha d'activar dins del toc: iOS ho exigix
      const C = window.AudioContext || window.webkitAudioContext;
      ac = ac || new C();
      ac.resume();
      stream = await navigator.mediaDevices.getUserMedia({ audio: { echoCancellation: true, noiseSuppression: true, autoGainControl: true } });
    } catch (e) {
      motiu = e.name === 'NotAllowedError' || e.name === 'SecurityError' ? T.micNegat : T.micNoHiHa;
    }
  }
  if (stream) return avant(stream);
  pinta(`${torna}<h1>${T.micTitol}</h1><p style="margin-top:14px">${motiu}</p>
    <div class="baix">${boto('va', T.micReprova)}${boto('sense', T.micSense, 'clar')}</div>`);
  clic('#torna', inici);
  clic('#va', () => ambMicro(arrere, avant));
  clic('#sense', () => avant(null));
}

/* Grava una part. Cada segon guarda un tros: si la pàgina es tanca, no es perd el que s'ha dit. */
async function gravadora(stream, part) {
  const s = S, t0 = performance.now(), nivells = [];
  const seg = () => (performance.now() - t0) / 1000;
  const g = { seg, nivells, viu: !!stream, tallat: false };
  s[part] = { dur: 0, nivells, torns: [], so: !!stream };
  await esborraTrossos(`${s.id}/${part}/`);
  let rec = null, an = null, font = null, n = 0, iv = null, bloqueig = null;
  const pendents = [];
  try { bloqueig = await navigator.wakeLock?.request('screen'); } catch { /* sense bloqueig */ }
  if (stream) {
    const tipus = ['audio/webm;codecs=opus', 'audio/mp4', ''].find(t => !t || MediaRecorder.isTypeSupported(t));
    rec = new MediaRecorder(stream, { ...(tipus && { mimeType: tipus }), audioBitsPerSecond: 48000 });
    rec.ondataavailable = e => {
      if (!e.data.size) return;
      const k = clauTros(s.id, part, n++), tipusReal = rec.mimeType || e.data.type;
      pendents.push(e.data.arrayBuffer().then(dades => posa('trossos', k, { k, dades, tipus: tipusReal })));
      s[part].dur = seg();
      guarda(s);
    };
    stream.getAudioTracks()[0].onended = () => { g.tallat = true; g.viu = false; };
    font = ac.createMediaStreamSource(stream);
    an = ac.createAnalyser();
    an.fftSize = 8192;
    font.connect(an);
    const buf = new Float32Array(an.fftSize);
    iv = setInterval(() => {
      an.getFloatTimeDomainData(buf);
      let q = 0;
      for (const x of buf) q += x * x;
      const v = g.viu ? Math.sqrt(q / buf.length) : 0;
      // si el navegador endarrerix el temporitzador, ompli el buit
      while (nivells.length < seg() / PAS) nivells.push(+v.toFixed(4));
    }, PAS * 1000);
    rec.start(1000);
  }
  g.atura = async () => {
    if (g.fet) return;
    g.fet = true;
    const dur = seg();
    clearInterval(iv);
    if (rec && rec.state !== 'inactive') {
      await new Promise(ok => { rec.onstop = ok; rec.stop(); setTimeout(ok, 3000); });
    }
    await Promise.all(pendents);
    stream?.getTracks().forEach(t => t.stop());
    font?.disconnect();
    bloqueig?.release().catch(() => {});
    s[part].dur = dur;
    await guarda(s);
  };
  return g;
}
function dibuixaViu(cv, nivells) {
  const d = devicePixelRatio || 1, w = cv.width = cv.clientWidth * d, h = cv.height = cv.clientHeight * d;
  const c = cv.getContext('2d'), pas = 7 * d, n = Math.floor(w / pas), l = nivells.slice(-n);
  const max = Math.max(0.05, ...l);
  c.fillStyle = '#fff';
  for (let i = 0; i < n; i++) {
    const v = l[l.length - n + i] || 0, a = Math.max(3 * d, v / max * h);
    c.fillRect(i * pas, (h - a) / 2, 4 * d, a);
  }
}
const estatHtml = so => `<p class="estat ${so ? '' : 'mut'}"><i></i><span>${so ? T.gravant : T.senseGravar}</span></p>`;
function vigila(g, limit, enTemps) {
  const r = $('.rellotge'), cv = $('canvas'), av = $('.avis');
  let avisat = false;
  return setInterval(() => {
    const t = g.seg(), q = limit - t;
    r.textContent = mmss(Math.ceil(Math.max(0, q) * RAPID));
    if (cv) dibuixaViu(cv, g.nivells);
    let m = '';
    if (q <= 0) {
      m = T.temps;
      r.classList.add('passat');
      if (!avisat) { avisat = true; navigator.vibrate?.(300); }
    }
    if (g.viu && t > 5 && Math.max(...g.nivells.slice(-25)) < 0.003) m = T.capSo;
    if (g.tallat) { m = T.tallat; $('.estat').classList.add('mut'); $('.estat span').textContent = T.senseGravar; }
    if (av.textContent !== m) av.textContent = m;
    if (t > limit + MARGE) enTemps();
  }, 200);
}
// Bloqueja l'eixida per error mentre es grava
const avisEixida = e => { e.preventDefault(); e.returnValue = ''; };

async function monoleg(stream) {
  const g = await gravadora(stream, 'mono');
  pinta(`${estatHtml(!!stream)}<div class="rellotge" role="timer">${mmss(180)}</div>
    ${stream ? '<canvas aria-hidden="true"></canvas>' : ''}<p class="avis" role="status"></p>
    <h3 lang="ca">${temaDe(S).titol}</h3>
    <div class="notes" lang="ca">${esc(S.notes.trim() || temaDe(S).punts.join('\n'))}</div>
    <div class="baix">${boto('va', T.acaba)}</div>`, true);
  let eixint = false;
  const fi = async () => { if (eixint) return; eixint = true; $('#va').disabled = true; await g.atura(); dialegAbans(); };
  const iv = vigila(g, MONO, fi);
  addEventListener('beforeunload', avisEixida);
  neteja = () => { clearInterval(iv); removeEventListener('beforeunload', avisEixida); g.atura(); };
  clic('#va', fi);
}

/* ---------- Diàleg ---------- */
const veuCat = () => ('speechSynthesis' in window) && speechSynthesis.getVoices().find(v => /^ca\b/i.test(v.lang));
let veuActiva = false;
function digues(t) {
  const v = veuActiva && veuCat();
  if (!v) return;
  speechSynthesis.cancel();
  const u = new SpeechSynthesisUtterance(t);
  u.voice = v; u.lang = v.lang;
  speechSynthesis.speak(u);
}
function dialegAbans() {
  const d = fullDe(S).dialeg;
  pinta(`${torna}<h1>${T.dialeg}</h1><p style="margin:10px 0 22px">${T.dialegCom}</p>
    <div class="placa">${temaHtml(d)}</div>
    <p style="margin:18px 0 12px"><span lang="ca">${d.situacio}</span>${trad(d, 1)}</p>
    <div class="papers"><p><b lang="ca">${d.tu}</b>${trad(d, 2)}</p><p><span lang="ca">${d.ell}</span>${trad(d, 3)}</p></div>
    ${frases('d')}
    <div id="veu"></div>
    <div class="baix">${boto('va', T.comencaDialeg)}</div>`);
  const mostraVeu = () => {
    if (!veuCat() || !$('#veu') || $('#v')) return;
    $('#veu').innerHTML = `<label class="opcio"><input type="checkbox" id="v" ${veuActiva ? 'checked' : ''}><span>${T.veu}<br><span class="suau">${T.veuNota}</span></span></label>`;
    $('#v').onchange = e => { veuActiva = e.target.checked; };
  };
  mostraVeu();
  if ('speechSynthesis' in window) speechSynthesis.onvoiceschanged = mostraVeu;
  clic('#torna', inici);
  clic('#va', () => ambMicro(dialegAbans, dialeg));
}
async function dialeg(stream) {
  const g = await gravadora(stream, 'dial');
  const base = fullDe(S).dialeg.repliques, s = S;
  // Si s'acaben les rèpliques i encara queda temps, el company continua preguntant
  const reps = [...base.slice(0, -1), ...EXTRA, base[base.length - 1]];
  let i = -1, eixint = false;
  pinta(`${estatHtml(!!stream)}<div class="rellotge" role="timer">${mmss(240)}</div>
    ${stream ? '<canvas aria-hidden="true"></canvas>' : ''}<p class="avis" role="status"></p>
    <p class="suau">${T.company}</p><p class="replica" lang="ca" aria-live="polite"></p>
    <div class="baix">${boto('va', T.hecontestat)}</div>`, true);
  const fi = async () => { if (eixint) return; eixint = true; $('#va').disabled = true; await g.atura(); escolta(); };
  const seguent = () => {
    if (i === reps.length - 1) return fi();
    const queda = DIAL - g.seg();
    // La rèplica de tancament ix quan queda poc temps o quan no en queden més
    if (i >= 0 && (queda < 45 / RAPID || i + 1 >= reps.length - 1)) i = reps.length - 1;
    else i++;
    $('.replica').textContent = reps[i];
    s.dial.torns.push({ t: +g.seg().toFixed(1), r: reps[i] });
    guarda(s);
    if (i === reps.length - 1) $('#va').textContent = T.acabaDialeg;
    digues(reps[i]);
  };
  const iv = vigila(g, DIAL, fi);
  addEventListener('beforeunload', avisEixida);
  neteja = () => { clearInterval(iv); removeEventListener('beforeunload', avisEixida); window.speechSynthesis?.cancel(); g.atura(); };
  let ultim = 0;
  clic('#va', () => { if (Date.now() - ultim < 600) return; ultim = Date.now(); seguent(); }); // evita el doble toc
  seguent();
}

/* ---------- Escolta i valoració ---------- */
// Parades: trams de més de 3 s per davall d'un llindar que depén de cada gravació.
function analitza(p) {
  const n = p.nivells, o = [...n].sort((a, b) => a - b), q = f => o[Math.floor((o.length - 1) * f)] || 0;
  const terra = q(0.05), sostre = q(0.95);
  if (sostre < 0.004) return { fluix: true, parades: [] };
  const ll = terra + (sostre - terra) * 0.12, parades = [];
  let ini = -1;
  for (let i = 0; i <= n.length; i++) {
    if (i < n.length && n[i] < ll) { if (ini < 0) ini = i; continue; }
    // el silenci del principi i del final no és una parada
    if (ini > 0 && i < n.length && (i - ini) * PAS > 3) parades.push(ini * PAS);
    ini = -1;
  }
  return { fluix: false, parades };
}
const ICONA = { play: '<svg viewBox="0 0 24 24"><path d="M6 3l15 9-15 9z"/></svg>', pausa: '<svg viewBox="0 0 24 24"><path d="M5 3h5v18H5zM14 3h5v18h-5z"/></svg>' };
const reproductors = [];
async function reproductor(caixa, part, titol) {
  const p = S[part], blob = p.so ? await audioDe(S.id, part) : null;
  if (!caixa.isConnected) return;
  if (!blob) { caixa.innerHTML = `<h3>${titol}</h3><p class="suau">${T.senseAudio}</p>`; return; }
  const a = analitza(p), url = URL.createObjectURL(blob), au = new Audio(url);
  let notes = '';
  if (a.fluix) notes = `<p>${T.massaFluix}</p>`;
  else if (part === 'mono') {
    notes = (a.parades.length ? `<p>${T.parades}</p><div class="salts">${a.parades.map(t => `<button data-t="${t}">${mmss(t)}</button>`).join('')}</div>` : `<p>${T.capParada}</p>`)
      + (p.dur * RAPID < 150 ? `<p style="margin-top:10px">${T.curt}</p>` : '');
  } else notes = `<p class="suau">${T.contestaves}</p><p class="torn" lang="ca"></p>`;
  caixa.innerHTML = `<h3>${titol} <span class="suau temps">${mmss(p.dur)}</span></h3>
    <div class="fila" style="margin:10px 0"><button class="play" aria-label="${T.reproduix}: ${titol}">${ICONA.play}</button><canvas class="ona"></canvas></div>${notes}`;
  const cv = $('canvas', caixa), b = $('.play', caixa), tt = $('.temps', caixa), torn = $('.torn', caixa);
  const dibuixa = () => {
    const d = devicePixelRatio || 1, w = cv.width = cv.clientWidth * d, h = cv.height = cv.clientHeight * d, c = cv.getContext('2d');
    const k = Math.floor(w / (5 * d)), max = Math.max(...p.nivells, 0.001), f = au.currentTime / p.dur;
    for (let i = 0; i < k; i++) {
      const v = Math.max(0, ...p.nivells.slice(Math.floor(i / k * p.nivells.length), Math.floor((i + 1) / k * p.nivells.length) + 1));
      const y = Math.max(2 * d, v / max * h);
      c.fillStyle = i / k < f ? '#17399b' : '#b9c6e6';
      c.fillRect(i * 5 * d, (h - y) / 2, 3 * d, y);
    }
    tt.textContent = au.currentTime ? `${mmss(au.currentTime)} / ${mmss(p.dur)}` : mmss(p.dur);
    if (torn) torn.textContent = ([...p.torns].reverse().find(x => x.t <= au.currentTime + 0.3) || p.torns[0] || { r: '' }).r;
  };
  // El webm de MediaRecorder no porta durada: cal forçar-la perquè es puga saltar
  au.onloadedmetadata = () => {
    if (au.duration === Infinity) {
      au.currentTime = 1e7;
      au.addEventListener('seeked', () => { au.currentTime = 0; }, { once: true });
    }
  };
  const estat = () => { b.innerHTML = au.paused ? ICONA.play : ICONA.pausa; b.setAttribute('aria-label', (au.paused ? T.reproduix : T.pausa) + ': ' + titol); };
  const toca = () => { reproductors.forEach(x => x !== au && x.pause()); au.play().catch(e => console.warn(e)); };
  au.onplay = au.onpause = au.onended = () => { estat(); dibuixa(); };
  au.ontimeupdate = dibuixa;
  b.onclick = () => au.paused ? toca() : au.pause();
  cv.onclick = e => { const r = cv.getBoundingClientRect(); au.currentTime = (e.clientX - r.left) / r.width * p.dur; toca(); };
  caixa.querySelectorAll('[data-t]').forEach(x => x.onclick = () => { au.currentTime = Math.max(0, x.dataset.t - 2); toca(); });
  reproductors.push(au);
  caixa.tanca = () => { au.pause(); URL.revokeObjectURL(url); };
  dibuixa();
}
function escolta() {
  const v = S.valoracio = S.valoracio || {}, s = S;
  pinta(`${torna}<h1>${T.escolta}</h1><p style="margin:10px 0 24px">${T.escoltaCom}</p>
    ${guardaBe ? '' : `<p class="etiqueta">${T.noGuardat}</p>`}
    <div class="audio" id="a1"></div><div class="audio" id="a2"></div>
    <h1 style="font-size:1.9rem">${T.valora}</h1><p class="suau" style="margin-top:6px">${T.valoraNota}</p>
    ${CRITERIS.map(c => `<h2 style="margin-bottom:2px">${nomC(c)}</h2><p class="suau" style="margin-bottom:12px">${queC(c)} ${T.punts}: ${c.pes}.</p>
      ${c.preguntes.map((p, i) => { const k = c.id + i; return `<fieldset class="preg" id="p-${k}"><legend>${pregC(p)}</legend>
        ${p.trampes ? `<table class="trampes" lang="ca" aria-label="${T.trampes}">${TRAMPES.map(t => `<tr><td>${t.mal}</td><td>${t.be}</td></tr>`).join('')}</table>` : ''}
        <div class="tres">${[[2, T.si], [1, T.mitges], [0, T.no]].map(([n, t]) => `<label><input type="radio" name="${k}" value="${n}" ${v[k] === n ? 'checked' : ''}><span>${t}</span></label>`).join('')}</div></fieldset>`; }).join('')}`).join('')}
    <div class="baix"><p id="falta" role="status"></p>${boto('va', T.resultat)}</div>`);
  const a1 = $('#a1'), a2 = $('#a2');
  if (S.mono) reproductor(a1, 'mono', T.monoleg);
  if (S.dial) reproductor(a2, 'dial', T.dialeg);
  neteja = () => { [a1, a2].forEach(a => a.tanca?.()); reproductors.length = 0; };
  app.onchange = e => {
    if (e.target.type !== 'radio' || S !== s) return;
    v[e.target.name] = +e.target.value;
    $('#p-' + e.target.name).classList.remove('falta');
    guarda(s);
  };
  clic('#torna', s.consell ? resultat : inici);
  clic('#va', async () => {
    const buits = CRITERIS.flatMap(c => c.preguntes.map((_, i) => c.id + i)).filter(k => v[k] === undefined);
    if (buits.length) {
      buits.forEach(k => $('#p-' + k).classList.add('falta'));
      $('#falta').textContent = `${T.falta} ${buits.length}`;
      $('#p-' + buits[0]).scrollIntoView({ behavior: 'smooth', block: 'center' });
      return;
    }
    s.consell = tracta(s).consell;
    await guarda(s);
    navigator.storage?.persist?.().catch(() => {});
    resultat();
  });
}
// El criteri més fluix; en cas d'empat, el que val més punts en la prova.
function tracta(s) {
  const cs = CRITERIS.map(c => {
    const ns = c.preguntes.map((_, i) => s.valoracio[c.id + i]);
    return { c, ns, f: ns.reduce((a, b) => a + b, 0) / (2 * ns.length) };
  });
  const p = [...cs].sort((a, b) => a.f - b.f || b.c.pes - a.c.pes)[0];
  if (p.f === 1) return { cs, pitjor: null, consell: T.totBeConsell };
  return { cs, pitjor: p, consell: consellC(p.c.preguntes[p.ns.indexOf(Math.min(...p.ns))]) };
}
function resultat() {
  const { cs, pitjor, consell } = tracta(S);
  pinta(`${pitjor ? `<p class="suau">${T.puntFeble}</p><h1>${nomC(pitjor.c)}</h1>` : `<h1>${T.totBe}</h1>`}
    <div class="consell" style="font-size:1.15rem"><b>${T.proxim}</b>${consell}</div>
    <div style="margin-top:26px">${cs.map(x => `<div class="barra ${x === pitjor ? 'pitjor' : ''}"><b>${nomC(x.c)}</b><i><i style="width:${Math.max(4, x.f * 100)}%"></i></i><span>${x.f >= 0.8 ? T.fort : x.f >= 0.5 ? T.regular : T.fluix}</span></div>`).join('')}</div>
    <p class="suau" style="margin-top:10px">${T.valoraNota}</p>
    <div class="baix">${boto('va', T.altre)}${boto('re', T.repetix, 'clar')}${boto('mo', T.moObri, 'clar')}
    <button class="enllac" id="ia" style="display:block;margin-top:14px">${T.iaObri}</button>
    <button class="enllac" id="del" style="display:block">${T.esborra}</button></div>`);
  clic('#va', inici);
  clic('#re', escolta);
  clic('#ia', exempleIA);
  clic('#mo', mostra);
  let segur = false;
  clic('#del', async e => {
    if (!segur) { segur = true; e.target.textContent = T.esborraSegur; return; }
    await esborraSessio(S.id);
    inici();
  });
}
// Monòleg de mostra del mateix tema: només després d'haver-ho provat
function mostra() {
  const m = MONOLEGS[S.full + '-' + S.tema], a = tx(m);
  pinta(`${torna}<h1 lang="ca">${temaDe(S).titol}</h1><p class="suau">${T.moAvis}</p>
    <div class="mono" lang="ca-ES-valencia">${m.text.map(p => `<p>${p}</p>`).join('')}</div>
    <h2>${T.moPer}</h2>${CRITERIS.map((c, i) => `<h3>${nomC(c)}</h3><p${idi === 'val' ? ' lang="es"' : ''}>${a[i]}</p>`).join('')}`);
  clic('#torna', resultat);
}
function exempleIA() {
  const canvis = T.iaParts.filter(p => p[1]);
  pinta(`${torna}<h1>${T.iaTitol}</h1><p class="etiqueta"><b>${T.iaAvis}</b></p>
    <h2>${T.iaDit}</h2><p class="dit" lang="ca">${T.iaParts.map(p => p[1] ? `<del>${p[0]}</del> <ins>${p[1]}</ins>` : p[0]).join('')}</p>
    <h2>${T.iaCanvis}</h2><table class="trampes" lang="ca">${canvis.map(p => `<tr><td>${p[0]}</td><td>${p[1]}</td></tr>`).join('')}</table>
    <p>${T.iaIdea}</p><p class="suau" style="margin-top:22px">${T.iaLimit}</p>`);
  clic('#torna', resultat);
}
inici();
