'use strict';
/* Examen complet del primer dia: lectura, dos textos amb buits, redacció i mediació, sense ajudes i amb rellotge.
   Tot es guarda en E.examen. L'escriptura i l'oral se les valora l'alumne. */
Object.assign(TX.es, { exT: 'Simulacro completo', exS: 'Las mismas tareas, pesos y mínimos que la prueba, con reloj de 3 horas y media.', exCom: 'Hacer el examen completo', exCont: 'Seguir con el examen', exRes: 'Ver mi último examen',
  exCom2: 'Empezar el examen', exInt: ['Lectura: un artículo y 5 preguntas.', 'Estructuras: 2 textos con 15 huecos cada uno.', 'Escritura: un texto de 200 a 220 palabras y una mediació de 170 a 190.', 'Oral: otro día, en el apartado de la prueba oral.'], exAvis: 'Verás las respuestas al entregar, no antes. El reloj solo corre con el examen abierto y todo se guarda. Los artículos de lectura son algo más cortos que en la prueba real.',
  exQ: 'respuestas', exEntrega: 'Entregar el examen', exSegur: 'Falta algo por contestar. Toca otra vez para entregar igualmente.', exSegur2: 'Toca otra vez para entregar.', exMenu: 'Tareas', exTria: 'Elige uno de los dos encargos', exCanvia: 'Elegir el otro encargo', exFi: 'Se ha acabado el tiempo. El examen se ha entregado solo.',
  exNota: 'Resultado', exPart: 'Parte', exPes: 'peso', exMin: 'mínimo', exValora: 'Valorar', exFalta: 'Para ver la nota total, valora la escritura y la oral.', exSi: 'Con esta puntuación aprobarías', exNo: 'Todavía no llegas', exTot: 'Total sobre 100, hacen falta 60', exMinNo: 'No llegas al mínimo en', exHon: 'La escritura y la oral te las has puntuado tú: toma la nota como orientación, no como la de un examinador.', exNou: 'Empezar otro examen', exNouS: 'Se borrarán los textos de este examen. Toca otra vez.', exResp: 'Respuestas',
  exValE: 'Valora tu escritura', exValO: 'Valora tu oral', exOralCom: 'Haz antes el monólogo y el diálogo. Después vuelve aquí y puntúate.', exOralVa: 'Ir a la prueba oral', exDesa: 'Guardar mi valoración', exFaltaV: 'Te falta puntuar', exBuit: 'Sin contestar', exBuitT: 'No has escrito este texto: cuenta como 0.', niv: ['Muy flojo', 'Justo', 'Bien', 'Muy bien'],
  cosE: ['¿Cumple el encargo, llega a los lectores que toca y tiene el formato pedido?', '¿Las ideas avanzan en orden y están bien unidas?', '¿Las palabras son variadas y precisas?', '¿Hay pocas faltas de ortografía, verbos y pronombres?'], cosO: [['Discurso', '¿Se te entendía, seguías un orden y contestabas a tu compañero?'], ['Lengua', '¿Hablabas con fluidez y con palabras variadas?'], ['Norma', '¿Gramática y pronunciación eran correctas?']] });
Object.assign(TX.ru, { exT: 'Полный экзамен', exS: 'Те же задания, веса и минимумы, что на настоящем, и часы на 3 часа 30 минут.', exCom: 'Пройти полный экзамен', exCont: 'Продолжить экзамен', exRes: 'Мой последний экзамен',
  exCom2: 'Начать экзамен', exInt: ['Чтение: одна статья и 5 вопросов.', 'Язык: 2 текста, в каждом 15 пропусков.', 'Письмо: текст на 200-220 слов и mediació на 170-190.', 'Устная часть: в другой день, в разделе «Устная часть».'], exAvis: 'Ответы откроются, только когда вы сдадите работу. Часы идут, пока экзамен открыт, всё сохраняется. Статьи для чтения немного короче, чем на настоящем экзамене.',
  exQ: 'ответов', exEntrega: 'Сдать экзамен', exSegur: 'Не всё заполнено. Нажмите ещё раз, чтобы всё равно сдать.', exSegur2: 'Нажмите ещё раз, чтобы сдать.', exMenu: 'Задания', exTria: 'Выберите одно задание из двух', exCanvia: 'Выбрать другое задание', exFi: 'Время вышло. Экзамен сдан автоматически.',
  exNota: 'Результат', exPart: 'Часть', exPes: 'вес', exMin: 'минимум', exValora: 'Оценить', exFalta: 'Чтобы увидеть общую оценку, оцените письмо и устную часть.', exSi: 'С такими баллами вы бы сдали', exNo: 'Пока не хватает', exTot: 'Всего из 100, нужно 60', exMinNo: 'Не набран минимум', exHon: 'Письмо и устную часть вы оценили сами, поэтому это ориентир, а не оценка экзаменатора.', exNou: 'Начать новый экзамен', exNouS: 'Тексты этого экзамена сотрутся. Нажмите ещё раз.', exResp: 'Ответы',
  exValE: 'Оцените своё письмо', exValO: 'Оцените устную часть', exOralCom: 'Сначала пройдите монолог и диалог. Потом вернитесь сюда и поставьте себе баллы.', exOralVa: 'Перейти к устной части', exDesa: 'Сохранить оценку', exFaltaV: 'Осталось оценить', exBuit: 'Без ответа', exBuitT: 'Этот текст не написан: считается 0.', niv: ['Очень слабо', 'На грани', 'Хорошо', 'Очень хорошо'],
  cosE: ['Задание выполнено, текст подходит этим читателям и этому жанру?', 'Мысли идут по порядку и хорошо связаны?', 'Слова разные и точные?', 'Мало ошибок в написании, глаголах и местоимениях?'], cosO: [['Речь', 'Вас было понятно, был порядок, вы отвечали собеседнику?'], ['Язык', 'Вы говорили без долгих пауз и разными словами?'], ['Грамотность', 'Грамматика и произношение были правильными?']] });

const TEMPS_EXAMEN = 3.5 * 3600;
const PARTS = [['lec', 10, 20], ['est', 20, 40], ['red', 35, 50], ['oral', 35, 50]]; // part, pes, mínim
const NIVELLS = [0, 50, 75, 100], PES_ORAL = [12, 10, 8];
const hores = s => { s = Math.max(0, Math.ceil(s)); return `${Math.floor(s / 3600)}:${String(Math.floor(s / 60) % 60).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
const per = (l, id) => l.find(x => x.id === id);

function examen() {
  const X = E.examen;
  if (X) return X.fase === 'escrit' ? exMenu() : exResultat();
  pinta(`${dalt()}<h1>${t('exT')}</h1><p style="margin-top:10px">${t('exS')}</p><ul class="regla">${t('exInt').map(q => `<li>${q}</li>`).join('')}</ul><p class="perque">${t('exAvis')}</p><div class="baix"><button class="boto" id="va">${t('exCom2')}</button></div>`);
  clic('#torna', inici); clic('#va', () => { exNou(); exMenu(); });
}
function exNou() {
  // Primer, el que no eixia en l'examen anterior
  const vell = E.examen, ant = new Set(vell ? [vell.lec, ...vell.buits, ...vell.red, ...vell.med] : E.exAnt || []);
  const agafa = (l, n) => { const m = mescla(l.map(x => x.id)); return [...m.filter(k => !ant.has(k)), ...m.filter(k => ant.has(k))].slice(0, n); };
  const lec = agafa(LLARGUES, 1)[0], buits = agafa(BUITS, 2);
  E.examen = { fase: 'escrit', gastat: 0, lec, buits, red: agafa(REDACCIONS, 2), med: agafa(MEDIACIONS, 2), triaRed: '', triaMed: '', r: {}, textos: {}, val: {},
    // L'orde de les opcions no canvia en tornar a una tasca
    ordre: { [lec]: per(LLARGUES, lec).p.map(p => mescla(opcions(p))), ...Object.fromEntries(buits.map(k => [k, per(BUITS, k).h.map(() => mescla([1, 2, 3]))])) } };
  E.examen.r[lec] = Array(per(LLARGUES, lec).p.length).fill(0); buits.forEach(k => { E.examen.r[k] = Array(15).fill(0); });
  guarda();
}
/* Pantalla de l'examen: rellotge que només compta amb la pàgina a la vista */
function exPinta(html, arrere) {
  const X = E.examen;
  pinta(`<div class="dalt"><button class="enllac" id="torna">← ${arrere === inici ? t('torna') : t('exMenu')}</button><b id="temps" role="timer"></b></div>${html}`);
  clic('#torna', arrere);
  let abans = Date.now(), desat = 0;
  const tic = () => {
    const ara = Date.now(); if (!document.hidden) X.gastat += Math.min(2, (ara - abans) / 1000); abans = ara;
    $('#temps').textContent = hores(TEMPS_EXAMEN - X.gastat);
    if (++desat % 5 === 0) guarda();
    if (X.gastat >= TEMPS_EXAMEN) exEntrega(true);
  };
  tic(); if (X.fase === 'escrit') rellotge = setInterval(tic, 1000);
}
function exMenu() {
  const X = E.examen, L = per(LLARGUES, X.lec), n = k => X.r[k].filter(Boolean).length;
  const files = [
    ['lec', t('lec'), L.nom, `${n(X.lec)}/${L.p.length}`, n(X.lec) === L.p.length],
    ...X.buits.map((k, i) => ['b' + i, `${t('est')} ${i + 1}`, per(BUITS, k).nom, `${n(k)}/15`, n(k) === 15]),
    ...[['red', REDACCIONS, X.triaRed, t('red')], ['med', MEDIACIONS, X.triaMed, 'Mediació']].map(([k, l, q, nom]) => { const w = comptaPar(X.textos[q] || ''); return [k, nom, q ? per(l, q).nom : '', w ? `${w}` : '→', w >= (k === 'red' ? 200 : 170)]; })];
  exPinta(`<h1>${t('exT')}</h1><div class="parts">${files.map(([k, a, b, c, fet]) => `<button class="part text15 ${fet ? 'feta' : ''}" data-k="${k}"><span><h3>${a}</h3><small lang="ca">${b}</small></span><b>${c}</b></button>`).join('')}</div>
   <div class="baix"><p id="avis" class="suau" role="status"></p><button class="boto" id="entrega">${t('exEntrega')}</button></div>`, inici);
  clic('[data-k]', e => { const k = e.dataset.k; if (k === 'lec') exLectura(); else if (k[0] === 'b') exBuits(X.buits[+k[1]]); else exEscriu(k); });
  let segur = false;
  clic('#entrega', () => { if (!segur) { segur = true; $('#avis').textContent = t(files.every(f => f[4]) ? 'exSegur2' : 'exSegur'); return; } exEntrega(); });
}
function exLectura() {
  const X = E.examen, L = per(LLARGUES, X.lec), r = X.r[X.lec];
  exPinta(`<h1 lang="ca">${L.nom}</h1><div class="text" lang="ca">${L.text.map(p => `<p>${p}</p>`).join('')}</div>
   ${L.p.map((p, q) => `<div data-q="${q}" role="group"><p class="val" style="font-size:1.3rem;margin-top:26px" lang="ca">${p[0]}</p>${X.ordre[X.lec][q].map(i => `<button class="op" lang="ca" data-i="${i}" aria-pressed="${r[q] === i}">${p[i]}</button>`).join('')}</div>`).join('')}
   <div class="baix"><button class="boto" id="fet">${t('exMenu')}</button></div>`, exMenu);
  clic('#fet', exMenu);
  clic('.op', e => { const b = e.parentElement; r[+b.dataset.q] = +e.dataset.i; guarda(); b.querySelectorAll('.op').forEach(o => o.setAttribute('aria-pressed', o === e)); });
}
function exBuits(id) {
  const X = E.examen, b = per(BUITS, id), r = X.r[id];
  let ara = 0, n = 0;
  exPinta(`<h1 lang="ca">${b.nom}</h1><p class="suau">${t('anar')}</p><div class="text buits" lang="ca">${b.text.map(p => `<p>${esc(p).replace(/\{\} ?/g, m => `<button class="forat" data-b="${n}" aria-label="${t('forat')} ${n + 1}">${++n}</button>${m.endsWith(' ') ? ' ' : ''}`)}</p>`).join('')}</div><div class="tauler" id="tauler"></div>`, exMenu);
  const forat = i => $(`[data-b="${i}"]`);
  const posa = i => { if (r[i]) { forat(i).textContent = b.h[i][r[i] - 1]; forat(i).classList.add('triat'); } };
  const obri = (i, mou = true) => {
    forat(ara).classList.remove('ara'); ara = i; forat(i).classList.add('ara');
    $('#tauler').innerHTML = `<p class="suau">${t('forat')} ${i + 1}</p>${X.ordre[id][i].map(q => `<button class="op" lang="ca" data-i="${q}" aria-pressed="${r[i] === q}">${esc(b.h[i][q - 1])}</button>`).join('')}${r.every(Boolean) ? `<button class="boto" id="fet">${t('exMenu')}</button>` : ''}`;
    clic('#fet', exMenu);
    clic('.op', e => { r[i] = +e.dataset.i; guarda(); posa(i); const k = r.findIndex((q, j) => !q && j > i), z = k < 0 ? r.findIndex(q => !q) : k; obri(z < 0 ? i : z); });
    const y = forat(i).getBoundingClientRect(), lim = innerHeight - $('#tauler').offsetHeight;
    if (mou && (y.bottom > lim - 24 || y.top < 60)) scrollBy({ top: y.top - Math.max(70, lim / 2), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  };
  b.h.forEach((_, i) => { forat(i).onclick = () => obri(i); posa(i); });
  const primer = r.findIndex(q => !q); obri(Math.max(0, primer), primer > 0);
}
function exEscriu(k) {
  const X = E.examen, camp = k === 'red' ? 'triaRed' : 'triaMed', l = k === 'red' ? REDACCIONS : MEDIACIONS;
  if (!X[camp]) {
    exPinta(`<h1>${t('exTria')}</h1>${X[k].map(id => per(l, id)).map(r => `<section class="tria"><h2 lang="ca">${r.nom}</h2>${encarrec(r)}<button class="boto clar" data-r="${r.id}">${t('tria')}: <span lang="ca">${r.nom}</span></button></section>`).join('')}`, exMenu);
    clic('[data-r]', e => { X[camp] = e.dataset.r; guarda(); exEscriu(k); });
    return;
  }
  const r = per(l, X[camp]);
  exPinta(`<h1 lang="ca">${r.nom}</h1>${encarrec(r)}<textarea id="escrit" lang="ca" aria-label="${esc(r.nom)}" spellcheck="false" autocorrect="off" autocomplete="off">${esc(X.textos[r.id] || '')}</textarea><p class="fila suau"><span id="par"></span><span>${t('enl')}</span></p>
   <button class="boto" id="fet">${t('exMenu')}</button><button class="boto clar" id="canvia">${t('exCanvia')}</button>`, exMenu);
  const a = $('#escrit'), compta = () => { $('#par').innerHTML = textPar(a.value, META(r)); };
  compta(); a.oninput = () => { X.textos[r.id] = a.value; guarda(); compta(); };
  clic('#fet', exMenu); clic('#canvia', () => { X[camp] = ''; guarda(); exEscriu(k); });
}
function exEntrega(tard) {
  const X = E.examen; if (X.fase !== 'escrit') return;
  X.fase = 'fet'; X.tard = !!tard;
  X.buits.forEach(id => X.r[id].forEach((q, i) => respon(`b-${id}-${i}`, q === 1)));
  guarda(); exResultat();
}
const exTextos = X => [[REDACCIONS, X.triaRed], [MEDIACIONS, X.triaMed]].map(([l, id]) => ({ r: id && per(l, id), s: (X.textos[id] || '').trim() }));
function exNotes(X) {
  const be = k => X.r[k].filter(q => q === 1).length;
  const buit = exTextos(X).every(x => !x.s), ve = X.val.red, vo = X.val.oral;
  return {
    lec: be(X.lec) / X.r[X.lec].length * 100,
    est: X.buits.reduce((a, k) => a + be(k), 0) / 30 * 100,
    red: buit ? 0 : ve ? ve.reduce((a, b) => a + NIVELLS[b], 0) / ve.length : null, // huit valoracions: 4 costats × 2 textos
    oral: vo ? vo.reduce((a, b, i) => a + NIVELLS[b] * PES_ORAL[i], 0) / 30 : null };
}
function exResultat() {
  const X = E.examen, N = exNotes(X), tot = PARTS.every(([k]) => N[k] !== null) ? PARTS.reduce((a, [k, p]) => a + N[k] * p / 100, 0) : null;
  const curt = PARTS.filter(([k, , m]) => N[k] !== null && N[k] < m), ok = tot !== null && tot >= 60 && !curt.length;
  const L = per(LLARGUES, X.lec);
  const fila = (enun, q, bona, text, exp) => `<div class="repas"><p class="val" lang="ca">${esc(enun)}</p><p lang="ca">${q ? `<del>${esc(text)}</del>` : `<span class="suau" lang="${E.idioma}">${t('exBuit')}</span>`} → <ins><b>${esc(bona)}</b></ins></p><p class="suau">${esc(exp)}</p></div>`;
  const errs = [...L.p.map((p, i) => [X.r[X.lec][i], () => fila(p[0], X.r[X.lec][i], p[1], p[X.r[X.lec][i]], explica(p))]),
    ...X.buits.flatMap(id => per(BUITS, id).h.map((h, i) => [X.r[id][i], () => fila(PREG.get(`b-${id}-${i}`)[0], X.r[id][i], h[0], h[X.r[id][i] - 1], dosT(h[4], h[5]))]))].filter(x => x[0] !== 1);
  pinta(`${dalt()}<h1>${t('exNota')}</h1>${X.tard ? `<p class="perque">${t('exFi')}</p>` : ''}
   ${tot === null ? `<p style="margin-top:10px">${t('exFalta')}</p>` : `<div class="final"><div><p class="nota">${Math.floor(tot)}</p><p class="suau">${t('exTot')}</p></div><div class="${ok ? '' : 'pend'}">${dibuix('micalet')}</div></div><h2 style="margin-top:0">${t(ok ? 'exSi' : 'exNo')}</h2>`}
   ${curt.length ? `<p>${t('exMinNo')}: ${curt.map(([k]) => t(k)).join(', ')}.</p>` : ''}
   <table class="tipus" style="margin-top:14px">${PARTS.map(([k, p, m]) => `<tr><td>${t(k)}<br><small class="suau">${t('exPes')} ${p} %, ${t('exMin')} ${m}</small></td><td>${N[k] === null ? `<button class="enllac" data-v="${k}">${t('exValora')}</button>` : `${Math.floor(N[k])}${k === 'red' || k === 'oral' ? `<br><button class="enllac" data-v="${k}">${t('exValora')}</button>` : ''}`}</td></tr>`).join('')}</table>
   ${N.red !== null || N.oral !== null ? `<p class="suau" style="margin-top:10px">${t('exHon')}</p>` : ''}
   <h2>${errs.length ? t('repas') : t('tot')}</h2>${errs.map(x => x[1]()).join('')}
   <div class="baix"><p id="avis" class="suau" role="status"></p><button class="boto" id="nou">${t('nou')}</button><button class="boto clar" id="altre">${t('exNou')}</button></div>`);
  clic('#torna', inici); clic('#nou', inici);
  clic('[data-v]', e => e.dataset.v === 'red' ? exValoraRed() : exValoraOral());
  let segur = false;
  clic('#altre', () => { if (!segur) { segur = true; $('#avis').textContent = t('exNouS'); return; } E.exAnt = [X.lec, ...X.buits, ...X.red, ...X.med]; E.examen = null; guarda(); examen(); });
}
const escala = (nom, titol, q, val) => `<fieldset class="niv" data-g="${nom}"><legend><b>${titol}</b> ${q}</legend><div>${t('niv').map((n, i) => `<label><input type="radio" name="${nom}" value="${i}" ${val === i ? 'checked' : ''}><span>${n}</span></label>`).join('')}</div></fieldset>`;
function desaValoracio(part, claus, fixos) {
  clic('#desa', () => {
    const v = claus.map(k => fixos[k] ?? $(`input[name=${k}]:checked`)?.value);
    const f = v.filter(x => x === undefined).length;
    if (f) { $('#avis').textContent = `${t('exFaltaV')}: ${f}`; $(`[data-g="${claus[v.indexOf(undefined)]}"]`).scrollIntoView({ block: 'center' }); return; }
    E.examen.val[part] = v.map(Number); guarda(); exResultat();
  });
}
function exValoraRed() {
  const X = E.examen, T = exTextos(X), v = X.val.red || [], fixos = {};
  T.forEach((x, j) => { if (!x.s) for (let i = 0; i < 4; i++) fixos[`v${j}${i}`] = 0; });
  pinta(`${dalt('', 'arr')}<h1>${t('exValE')}</h1><p class="suau" style="margin-top:8px">${t('exHon')}</p>${T.map(({ r, s }, j) => `<h2>${j ? 'Mediació' : t('red')}${r ? `: <span lang="ca">${r.nom}</span>` : ''}</h2>
   ${s ? `${encarrec(r)}${buscaCalcs(s).length ? '' : `<div class="text" lang="ca">${s.split(/\n+/).map(p => `<p>${esc(p)}</p>`).join('')}</div>`}${revisio(r, s)}${mostraHtml(r)}${t('costats').map((c, i) => escala(`v${j}${i}`, c, t('cosE')[i], v[j * 4 + i])).join('')}` : `<p class="perque">${t('exBuitT')}</p>`}`).join('')}
   <div class="baix"><p id="avis" role="status"></p><button class="boto" id="desa">${t('exDesa')}</button></div>`);
  clic('#torna', exResultat);
  desaValoracio('red', [0, 1].flatMap(j => [0, 1, 2, 3].map(i => `v${j}${i}`)), fixos);
}
function exValoraOral() {
  const v = E.examen.val.oral || [];
  pinta(`${dalt('', 'arr')}<h1>${t('exValO')}</h1><p style="margin-top:10px">${t('exOralCom')}</p><a class="boto clar" href="oral/index.html">${t('exOralVa')}</a>
   ${t('cosO').map(([c, q], i) => escala('o' + i, c, q, v[i])).join('')}<div class="baix"><p id="avis" role="status"></p><button class="boto" id="desa">${t('exDesa')}</button></div>`);
  clic('#torna', exResultat);
  desaValoracio('oral', ['o0', 'o1', 'o2'], {});
}
