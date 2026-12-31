'use strict';
/* Pla de cada dia i punts febles. Les dades s'apunten en respon() (app.js):
   E.errors[k] = [encerts en dies diferents, dia de l'últim encert, dia en què torna]; E.vist[k] = últim dia que ha eixit;
   E.tipus[c] = últimes 20 respostes d'eixe tipus ('1' bé, '0' mal); E.dies[dia] = respostes; E.pla = [dia, preguntes fetes, 1 si paraules fetes] */
Object.assign(TX.es, { plaT: 'Hoy', plaData: 'Fecha de tu examen', plaDataS: 'La fecha la pones tú. La oficial está en jqcv.gva.es.', plaPosa: 'Poner la fecha del examen', plaTreu: 'Quitar la fecha', plaDesa: 'Guardar', plaEixeDia: 'El examen es hoy. ¡Suerte!', plaPassat: 'La fecha del examen ya ha pasado.', plaVa: 'Empezar la sesión de hoy', plaSeg: 'Seguir con la sesión de hoy', plaPar: 'Ahora, las palabras de hoy', plaFet: 'La sesión de hoy está hecha.', plaMes: 'Hacer 10 preguntas más', plaPreg: 'preguntas', plaPal: 'palabras', plaExtra: 'Y además, hoy:', plaMeta: n => `Un día cuenta para la racha con ${n} respuestas.`,
  plaCom: 'Primero lo que fallaste, después tus puntos débiles y al final preguntas nuevas.', plaExtres: { red: 'escribe un texto', med: 'escribe una mediació', oral: 'ensaya la parte oral', lec: 'lee un texto largo', est: 'haz un texto con 15 huecos' },
  feb: 'Puntos débiles', febS: 'Se calculan con tus últimas 20 respuestas de cada tipo. Empieza por arriba.', febBuit: 'Aún no hay datos. Contesta unas cuantas preguntas y aquí verás qué te cuesta más.', febPoc: 'Con pocas respuestas todavía', febPocS: 'Hacen falta al menos 4 para saber algo.', febBe: 'Te sale bien', febMal: 'Conviene practicar', febNo: 'Por ahora no hay ningún tipo que se te resista.', febErr: 'errores pendientes', febDe: { t: 'tema', b: 'textos con huecos', e: 'frases con un error' }, febCom: 'Un error se borra cuando lo aciertas en 3 días distintos.', errTorna: 'Este error volverá otro día.', errFalten: n => `Bien. Para borrarlo, acierta otros ${n} ${n === 1 ? 'día' : 'días'}.`, errFora: 'Lo has acertado en 3 días distintos: error borrado.', errDia: 'Hoy ya contaba. Vuelve a acertarlo otro día.' });
Object.assign(TX.ru, { plaT: 'Сегодня', plaData: 'Дата вашего экзамена', plaDataS: 'Дату вводите вы сами. Официальная есть на jqcv.gva.es.', plaPosa: 'Указать дату экзамена', plaTreu: 'Убрать дату', plaDesa: 'Сохранить', plaEixeDia: 'Экзамен сегодня. Удачи!', plaPassat: 'Дата экзамена уже прошла.', plaVa: 'Начать занятие на сегодня', plaSeg: 'Продолжить занятие', plaPar: 'Теперь слова на сегодня', plaFet: 'Занятие на сегодня сделано.', plaMes: 'Ещё 10 вопросов', plaPreg: 'вопросы', plaPal: 'слова', plaExtra: 'И ещё сегодня:', plaMeta: n => `День идёт в серию, если дано ${n} ответов.`,
  plaCom: 'Сначала то, где вы ошиблись, потом слабые места, в конце новые вопросы.', plaExtres: { red: 'напишите текст', med: 'напишите mediació', oral: 'потренируйте устную часть', lec: 'прочитайте длинный текст', est: 'сделайте текст с 15 пропусками' },
  feb: 'Слабые места', febS: 'Считаются по последним 20 ответам каждого вида. Начинайте сверху.', febBuit: 'Данных пока нет. Ответьте на несколько вопросов, и здесь будет видно, что даётся труднее.', febPoc: 'Пока мало ответов', febPocS: 'Нужно хотя бы 4, чтобы что-то понять.', febBe: 'Получается хорошо', febMal: 'Стоит потренировать', febNo: 'Пока нет вида, который вам не даётся.', febErr: 'осталось ошибок', febDe: { t: 'тема', b: 'тексты с пропусками', e: 'фразы с ошибкой' }, febCom: 'Ошибка уходит, когда вы ответили верно в 3 разных дня.', errTorna: 'Эта ошибка вернётся в другой день.', errFalten: n => `Хорошо. Чтобы ошибка ушла, нужен верный ответ ещё в ${n === 1 ? 'один другой день' : 'два других дня'}.`, errFora: 'Верно в 3 разных дня: ошибка ушла.', errDia: 'Сегодня уже засчитано. Ответьте верно ещё в другой день.' });
// Tipus de buit, en les dos llengües de la interfície
const TIPUS_BUIT = { relatiu: ['Relativos', 'Относительные слова'], locució: ['Frases hechas', 'Устойчивые выражения'], connector: ['Conectores', 'Связки'], lèxic: ['Vocabulario', 'Слова'], pronom: ['Pronombres', 'Местоимения'], preposició: ['Preposiciones', 'Предлоги'], numeral: ['Números', 'Числа'], verb: ['Verbos', 'Глаголы'], parònim: ['Palabras parecidas', 'Похожие слова'], determinant: ['Determinantes', 'Определители'], ortografia: ['Ortografía', 'Правописание'] };
const DIA_META = 10, FLUIX = .75, MIN_RESP = 4;

// De cada pregunta: tipus (t: tema, b: buit, e: errada) i contingut al qual pertany, per a respectar la part gratuïta
const FONT = new Map();
TEMES.forEach(m => m.p.forEach((_, i) => FONT.set(m.id + i, { c: 't:' + m.id, on: ['temes', m.id] })));
BUITS.forEach(b => b.h.forEach((h, i) => FONT.set(`b-${b.id}-${i}`, { c: 'b:' + h[3], on: ['buits', b.id] })));
ERRADES.forEach(g => g.p.forEach((_, i) => FONT.set(`e-${g.id}-${i}`, { c: 'e:' + g.id, on: ['errades', g.id] })));
const obertes = () => [...FONT.keys()].filter(k => obert(...FONT.get(k).on));
const nomTipus = c => { const [q, id] = [c[0], c.slice(2)]; return q === 'b' ? { nom: id[0].toUpperCase() + id.slice(1), sub: dosT(...TIPUS_BUIT[id]) } : (x => ({ nom: x.nom, sub: tx(x) }))((q === 't' ? TEMES : ERRADES).find(x => x.id === id)); };

function febles() {
  const pend = {}; Object.keys(E.errors).forEach(k => { const f = FONT.get(k); if (f) pend[f.c] = (pend[f.c] || 0) + 1; });
  return [...new Set([...Object.keys(E.tipus), ...Object.keys(pend)])].filter(c => [...FONT.values()].some(f => f.c === c)).map(c => {
    const s = E.tipus[c] || ''; return { c, n: s.length, f: s ? [...s].filter(q => q === '1').length / s.length : 0, pend: pend[c] || 0 };
  }).sort((a, b) => a.f - b.f || b.pend - a.pend);
}
// Primer les no vistes; després, les que fa més temps que no ixen
const perVore = l => mescla(l).sort((a, b) => (E.vist[a] || 0) - (E.vist[b] || 0));
const tandaTipus = c => { const l = obertes().filter(k => FONT.get(k).c === c), err = mescla(l.filter(k => E.errors[k])); return [...err, ...perVore(l.filter(k => !E.errors[k]))].slice(0, TANDA); };
/* Deu preguntes: fins a 5 errors que toquen hui, fins a 3 de punts febles i la resta noves, de tipus variats */
function tandaDia(n = TANDA) {
  const lliures = obertes(), dins = [], pren = (l, q) => { for (const k of l) { if (q <= 0 || dins.length >= n) break; if (!dins.includes(k)) { dins.push(k); q--; } } };
  pren(Object.keys(E.errors).filter(k => lliures.includes(k) && E.errors[k][2] <= avui()).sort((a, b) => E.errors[a][2] - E.errors[b][2]), 5);
  const queden = perVore(lliures.filter(k => !E.errors[k] && E.vist[k] !== avui()));
  febles().filter(x => x.n >= MIN_RESP && x.f < FLUIX).slice(0, 3).forEach(x => pren(queden.filter(k => FONT.get(k).c === x.c), 1));
  const usats = new Set(); pren(queden.filter(k => { const c = FONT.get(k).c; return !usats.has(c) && usats.add(c); }), n);
  pren(queden, n); pren(perVore(lliures), n);
  return mescla(dins);
}

/* ---------- Portada: el bloc de hui ---------- */
const plaHui = () => E.pla[0] === avui() ? E.pla : (E.pla = [avui(), 0, 0]);
const diaDe = s => Math.floor(Date.parse(s + 'T00:00:00Z') / 864e5);
const haFet = d => (E.dies[d] || 0) >= DIA_META;
function ratxa() { let d = avui(), n = 0; if (!haFet(d)) d--; while (haFet(d)) { n++; d--; } return n; }
const textDies = n => I18N[E.idioma] ? tf('dies', n) : E.idioma === 'ru' ? `${pluralEslau(n, 'Остался', 'Осталось', 'Осталось')} <b>${n}</b> ${pluralEslau(n, 'день', 'дня', 'дней')} до экзамена` : `${n === 1 ? 'Falta' : 'Faltan'} <b>${n}</b> ${n === 1 ? 'día' : 'días'} para el examen`;
const textRatxa = n => I18N[E.idioma] ? tf('ratxa', n) : E.idioma === 'ru' ? `Серия: ${n} ${pluralEslau(n, 'день', 'дня', 'дней')} подряд` : `Racha: ${n} ${n === 1 ? 'día' : 'días'} seguidos`.replace('1 día seguidos', '1 día');
// Una part gran cada dia: l'escriptura i l'oral valen el 70 % de la nota. Índex: dia de la setmana, diumenge primer
const EXTRES = ['lec', 'red', 'oral', 'est', 'med', 'oral', 'est'];
function blocHui() {
  const p = plaHui(), queda = E.data ? diaDe(E.data) - avui() : null, hiHaPar = perRepassar().length + novesDe().length > 0, parFet = p[2] || !hiHaPar, pregFet = p[1] >= TANDA;
  const ini = new Intl.DateTimeFormat(E.idioma, { weekday: 'narrow', timeZone: 'UTC' }), x = EXTRES[new Date().getDay()];
  return `<section class="hui" aria-labelledby="huiT"><h2 id="huiT">${t('plaT')}</h2>
   <p>${queda === null ? `<button class="enllac" id="data">${t('plaPosa')}</button>` : `${queda > 0 ? textDies(queda) + '.' : t(queda ? 'plaPassat' : 'plaEixeDia')} <button class="enllac" id="data" aria-label="${t('plaData')}">${new Date(E.data + 'T00:00:00Z').toLocaleDateString(E.idioma, { day: 'numeric', month: 'long', timeZone: 'UTC' })}</button>`}</p>
   <div id="posaData"></div>
   <p class="setmana" role="img" aria-label="${textRatxa(ratxa())}">${[6, 5, 4, 3, 2, 1, 0].map(q => avui() - q).map(d => `<span class="${haFet(d) ? 'fet' : ''} ${d === avui() ? 'ara' : ''}"><i></i>${ini.format(new Date(d * 864e5))}</span>`).join('')}</p>
   <p class="suau">${ratxa() ? textRatxa(ratxa()) + '. ' : ''}${tf('plaMeta', DIA_META)}</p>
   ${pregFet && parFet ? `<p class="perque"><b>${t('plaFet')}</b></p><button class="boto clar" id="mes">${t('plaMes')}</button>`
    : `<button class="boto" id="pla">${pregFet ? t('plaPar') : t(p[1] ? 'plaSeg' : 'plaVa')}</button><p class="suau compte">${t('plaPreg')}: ${Math.min(p[1], TANDA)}/${TANDA}${hiHaPar || p[2] ? `, ${t('plaPal')}: ${parFet ? '✓' : perRepassar().slice(0, 15).length + novesDe().length}` : ''}</p>`}
   <p class="extra">${t('plaExtra')} <button class="enllac" id="extra">${t('plaExtres')[x]}</button></p>
   <button class="boto clar" id="feb">${t('feb')}</button></section>`;
}
function obriHui() {
  clic('#pla', () => plaHui()[1] < TANDA ? sessioDia() : parDia());
  clic('#mes', () => prova({ ico: 'taronja', nom: t('avui'), tria: tandaDia }));
  clic('#feb', pantallaFebles);
  clic('#extra', () => ({ red: escriptura, med: escriptura, est: llengua, lec: () => $('#lec').click(), oral: () => $('#oral').click() })[EXTRES[new Date().getDay()]]());
  clic('#data', () => {
    $('#posaData').innerHTML = `<div class="posa"><label for="dia">${t('plaData')}</label><input type="date" id="dia" value="${esc(E.data || '')}"><p class="suau">${t('plaDataS')}</p><div class="dos"><button class="boto clar" id="treu">${t('plaTreu')}</button><button class="boto" id="desaD">${t('plaDesa')}</button></div></div>`;
    $('#dia').focus();
    clic('#treu', () => { E.data = ''; guarda(); inici(); });
    clic('#desaD', () => { const v = $('#dia').value; if (!/^\d{4}-\d\d-\d\d$/.test(v)) return $('#dia').focus(); E.data = v; guarda(); inici(); });
  });
}
const parDia = () => sessio(perRepassar().slice(0, 15), novesDe());
function sessioDia() {
  prova({ ico: 'taronja', nom: t('avui'), tria: () => tandaDia(Math.max(1, TANDA - plaHui()[1])), cada: () => { plaHui()[1]++; },
    fi: () => perRepassar().length + novesDe().length && !plaHui()[2] ? [t('plaPar'), parDia] : null });
}

/* ---------- Punts febles ---------- */
function pantallaFebles() {
  const l = febles(), poc = l.filter(x => x.n < MIN_RESP), prou = l.filter(x => x.n >= MIN_RESP), mal = prou.filter(x => x.f < FLUIX), be = prou.filter(x => x.f >= FLUIX);
  const fila = x => { const q = nomTipus(x.c), tancat = !tandaTipus(x.c).length; return `<button class="part text15 feble" data-c="${x.c}"><span><h3 lang="ca">${q.nom}</h3><small>${q.sub}, ${t('febDe')[x.c[0]]}${x.pend ? `; ${t('febErr')}: ${x.pend}` : ''}</small>${x.n ? `<i class="${x.f < FLUIX ? 'mal' : ''}"><i style="width:${Math.max(3, x.f * 100)}%"></i></i>` : ''}</span><b>${tancat ? pany() : x.n ? Math.round(x.f * 100) + ' %' : '→'}</b></button>`; };
  const bloc = (tit, sub, q) => q.length ? `<h2>${t(tit)}</h2>${sub ? `<p class="suau">${t(sub)}</p>` : ''}<div class="parts">${q.map(fila).join('')}</div>` : '';
  pinta(`${dalt()}<h1>${t('feb')}</h1><p class="suau">${l.length ? t('febS') : ''} ${t('febCom')}</p>${l.length ? '' : `<p class="perque">${t('febBuit')}</p>`}
   ${prou.length && !mal.length ? `<p class="perque">${t('febNo')}</p>` : ''}${bloc('febMal', '', mal)}${bloc('febPoc', 'febPocS', poc)}${bloc('febBe', '', be)}`);
  clic('#torna', inici);
  clic('[data-c]', e => { const c = e.dataset.c; if (!tandaTipus(c).length) return ple(pantallaFebles); prova({ ico: 'flama', nom: nomTipus(c).nom, tria: () => tandaTipus(c), arrere: pantallaFebles }); });
}
