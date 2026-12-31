'use strict';
const $ = (s, r = document) => r.querySelector(s);
const app = $('#app');
const esc = s => String(s).replace(/[&<>"]/g, c => ({ '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]));
const mescla = a => { a = [...a]; for (let i = a.length - 1; i > 0; i--) { const j = Math.floor(Math.random() * (i + 1)); [a[i], a[j]] = [a[j], a[i]]; } return a; };
const mmss = s => Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0');
const aprovat = n => Math.ceil(n * .75); // la rajola es pinta amb 8 de 10
const TANDA = 10; // preguntes d'un tema en cada volta; el fons és més gran
const TX = {
 es: { lema: 'Prepara el C1 de valenciano, parte por parte.', parts: 'Las cuatro partes del examen', pes: 'El porcentaje es su peso en la prueba de la JQCV.', est: 'Gramática y léxico', lec: 'Lectura', red: 'Escritura', oral: 'Oral',
  estS: () => `${BUITS.length} textos con huecos y ${TEMES.length} temas`, lecS: () => `${LECTURES.length + LLARGUES.length} textos con preguntas`, voc: 'Palabras', vocS: () => `${FITXES.length} palabras y expresiones con repaso por días`, avui: 'Sesión de hoy', avuiS: 'Primero lo que toca repasar, después cinco palabras nuevas.', perRep: 'para repasar', novesP: 'nuevas', apreses: 'aprendidas', grups: 'Por grupos', cinc: 'Aprender 5 de este grupo', grupFet: 'Ya has empezado todas las palabras de este grupo.', nova: 'Palabra nueva', recorda: '¿Cómo se dice?', mostraP: 'Ver la respuesta', sabia: 'La sabía', noSabia: 'No la sabía', fetaP: 'Sesión terminada', torna1: 'Volverán mañana', tornaN: 'Volverán más adelante', resP: 'Por hoy no queda nada que repasar. Puedes aprender palabras nuevas de cualquier grupo.', com: 'Si la sabes, vuelve al cabo de 1, 3, 7, 14 y 30 días. Si no, mañana.', redS: () => `${REDACCIONS.length + MEDIACIONS.length} encargos, modelos y fórmulas`, oralS: 'Monólogo y diálogo: 8 hojas de 25 min', mur: 'Tu panel de azulejos', murS: 'Cada azulejo es un tema. Acierta tres de cada cuatro y se pinta.', sim: 'Examen de 20 preguntas', simS: '15 minutos, todos los temas', err: 'Repasar mis errores', torna: 'Inicio', seg: 'Siguiente', fi: 'Ver resultado', be: 'Correcto', mal: 'La respuesta es', altra: 'Repetir', nou: 'Volver al inicio',
  pintada: 'Azulejo pintado.', quasi: 'Con tres aciertos de cada cuatro se pinta. Repasa y prueba otra vez.', repas: 'Lo que conviene repasar', tot: 'Todo bien.', temps: 'Se ha acabado el tiempo.', tria: 'Elige un encargo', par: 'palabras', revisa: 'Revisar mi texto', calc: 'Errores encontrados', capcalc: 'No he encontrado errores de los más habituales.', llargues: 'Frases muy largas: mejor pártelas en dos', limit: `Se buscan ${CALCS.length} tipos de error frecuentes. No es una corrección completa ni una nota: puede quedar algún error sin marcar.`,
  redTxt: 'Texto de 200 a 220 palabras', redTxtS: 'En el examen eliges un tema de dos. Hay que tratar los tres puntos.', med: 'Mediació, de 170 a 190 palabras', medS: 'Explicas una infografía a unos lectores concretos. En el examen también eliges entre dos.', form: 'Fórmulas útiles', formS: 'Frases hechas para cartas, artículos y datos', mostra: 'Modelo con comentario', mostraAv: 'Escribe primero el tuyo. Este es solo un modo posible de hacerlo.', costats: ['Tarea y género', 'Construcción', 'Vocabulario', 'Norma'], ambMostra: 'con modelo', obj: 'objetivo', curt: 'Faltan palabras', llarg: 'Sobran palabras', enObj: 'Longitud correcta', conn: 'Conectores que has usado', capConn: 'No he encontrado conectores. Úsalos para unir las ideas.', rep: 'Palabras que repites mucho', punts: '¿Has tratado cada punto?', arr: 'Atrás', llista: 'Repásalo tú', tria2: 'Elige un texto', buit: 'Escribe algo antes de revisar.', enl: 'Se guarda en este dispositivo.', instal: 'Poner en la pantalla de inicio', instalIos: 'Para tener la aplicación con su icono: botón Compartir de Safari, «Añadir a pantalla de inicio». Hazlo antes de empezar: el icono guarda su propio progreso, aparte de Safari.', senseLinia: 'Ya funciona sin internet: todo está guardado en este dispositivo.', textos: 'Textos con 15 huecos', textosS: 'Así es la parte de lengua del examen: 2 textos, 15 huecos cada uno, 3 opciones.', temes: 'Temas uno a uno', temesS: () => `${TEMES.length} temas con regla y preguntas`, regla: 'La regla', comenca: 'Empezar', forat: 'Hueco', anar: 'Toca un hueco del texto para elegir la respuesta.', mira: 'Ver el texto resuelto', tipus: 'Por tipo de hueco', indep: 'Práctica independiente. No es una prueba oficial de la JQCV.', millor: 'mejor', nosave: 'Este navegador no guarda el progreso.',
  ch: ['Se entiende para qué escribo desde el primer párrafo.', 'Cada párrafo tiene una sola idea.', 'He usado al menos tres conectores distintos.', 'El tratamiento (tu o vosté) no cambia.', 'He revisado acentos, apóstrofos y pronombres.'] },
 ru: { lema: 'Подготовка к экзамену C1 по валенсийскому, часть за частью.', parts: 'Четыре части экзамена', pes: 'Процент показывает вес части на экзамене JQCV.', est: 'Грамматика и слова', lec: 'Чтение', red: 'Письмо', oral: 'Устная часть',
  estS: () => `Тексты с пропусками: ${BUITS.length}, темы: ${TEMES.length}`, lecS: () => `Тексты с вопросами: ${LECTURES.length + LLARGUES.length}`, voc: 'Слова', vocS: () => `Слова и выражения: ${FITXES.length}, с повторением по дням`, avui: 'Занятие на сегодня', avuiS: 'Сначала то, что пора повторить, потом пять новых слов.', perRep: 'повторить', novesP: 'новых', apreses: 'выучено', grups: 'По группам', cinc: 'Учить 5 слов из этой группы', grupFet: 'Все слова этой группы вы уже начали.', nova: 'Новое слово', recorda: 'Как это сказать?', mostraP: 'Показать ответ', sabia: 'Знаю', noSabia: 'Не помню', fetaP: 'Занятие закончено', torna1: 'Вернутся завтра', tornaN: 'Вернутся позже', resP: 'На сегодня повторять нечего. Можно учить новые слова из любой группы.', com: 'Если помните, слово вернётся через 1, 3, 7, 14 и 30 дней. Если нет, завтра.', redS: () => `Задания: ${REDACCIONS.length + MEDIACIONS.length}, образцы и полезные фразы`, oralS: 'Монолог и диалог: 8 листов по 25 минут', mur: 'Ваше панно из плиток', murS: 'Каждая плитка: тема. Три верных ответа из четырёх, и она раскрасится.', sim: 'Экзамен из 20 вопросов', simS: '15 минут, все темы', err: 'Повторить мои ошибки', torna: 'На главную', seg: 'Дальше', fi: 'Показать результат', be: 'Верно', mal: 'Правильный ответ', altra: 'Ещё раз', nou: 'На главную',
  pintada: 'Плитка раскрашена.', quasi: 'Плитка раскрасится, когда верны три ответа из четырёх. Повторите и попробуйте снова.', repas: 'Что стоит повторить', tot: 'Всё верно.', temps: 'Время вышло.', tria: 'Выберите задание', par: 'слов', revisa: 'Проверить мой текст', calc: 'Найдено ошибок', capcalc: 'Самых частых ошибок не нашлось.', llargues: 'Очень длинные фразы: лучше разделить на две', limit: `Проверяются частые ошибки, в списке их ${CALCS.length}. Это не полная проверка и не оценка: что-то может остаться незамеченным.`,
  redTxt: 'Текст на 200-220 слов', redTxtS: 'На экзамене выбирают одну тему из двух. Нужно раскрыть все три пункта.', med: 'Mediació, 170-190 слов', medS: 'Нужно пересказать инфографику понятным текстом для указанных читателей. На экзамене тоже одна из двух.', form: 'Полезные фразы', formS: 'Готовые фразы для писем, статей и описания данных', mostra: 'Образец с разбором', mostraAv: 'Сначала напишите свой текст. Это лишь один из возможных вариантов.', costats: ['Задача и жанр', 'Построение', 'Слова', 'Грамотность'], ambMostra: 'есть образец', obj: 'нужно', curt: 'Слов не хватает', llarg: 'Слов слишком много', enObj: 'Длина подходит', conn: 'Связки в вашем тексте', capConn: 'Связок не нашлось. Они нужны, чтобы соединять мысли.', rep: 'Слова, которые часто повторяются', punts: 'Раскрыт ли каждый пункт?', arr: 'Назад', llista: 'Проверьте сами', tria2: 'Выберите текст', buit: 'Сначала напишите текст.', enl: 'Сохраняется на этом устройстве.', instal: 'Добавить на экран телефона', instalIos: 'Чтобы открывать приложение значком: кнопка «Поделиться» в Safari, затем «На экран Домой». Лучше сделать это сразу: у значка свой прогресс, отдельный от Safari.', senseLinia: 'Уже работает без интернета: всё сохранено на этом устройстве.', textos: 'Тексты с 15 пропусками', textosS: 'Так устроена языковая часть экзамена: 2 текста, в каждом 15 пропусков, 3 варианта.', temes: 'Темы по одной', temesS: () => `Темы: ${TEMES.length}, в каждой правило и вопросы`, regla: 'Правило', comenca: 'Начать', forat: 'Пропуск', anar: 'Нажмите на пропуск в тексте и выберите ответ.', mira: 'Посмотреть текст с ответами', tipus: 'По видам пропусков', indep: 'Независимая тренировка, не официальный экзамен JQCV.', millor: 'лучший', nosave: 'Этот браузер не сохраняет результаты.',
  ch: ['С первого абзаца понятно, зачем я пишу.', 'В каждом абзаце одна мысль.', 'Есть минимум три разных слова-связки.', 'Обращение (tu или vosté) не меняется.', 'Проверены ударения, апострофы и местоимения.'] },
};
const CLAU = 'assaig-c1';
let desa = true;
const E = { idioma: idiomaNavegador(), millor: {}, errors: {}, vist: {}, tipus: {}, dies: {}, pla: [0, 0, 0], data: '', textos: {}, paraules: {} };
try { Object.assign(E, JSON.parse(localStorage.getItem(CLAU) || '{}')); } catch (e) { desa = false; console.warn('no es pot llegir el progrés', e); }
const guarda = () => { try { localStorage.setItem(CLAU, JSON.stringify(E)); desa = true; } catch (e) { desa = false; console.warn('no guardat', e); } };
// Abans els errors eren una llista i s'esborraven amb un sol encert: ara cadascun porta compte dels dies
if (Array.isArray(E.errors)) E.errors = Object.fromEntries(E.errors.map(k => [k, [0, 0, 0]]));
const ENCERTS = 3, ESPERA = [1, 2, 5]; // encerts en dies diferents per a oblidar un error; dies fins que torna
/* Única manera d'apuntar una resposta. Torna el text que explica què passa amb l'error (o '') */
function respon(k, be) {
  const dia = avui(), x = E.errors[k], c = FONT.get(k)?.c;
  E.vist[k] = dia; if (c) E.tipus[c] = ((E.tipus[c] || '') + (be ? 1 : 0)).slice(-20);
  apunta();
  if (!be) { E.errors[k] = [0, 0, dia + ESPERA[0]]; return t('errTorna'); }
  if (!x) return '';
  if (x[1] === dia) return t('errDia');
  if (x[0] + 1 >= ENCERTS) { delete E.errors[k]; return t('errFora'); }
  E.errors[k] = [x[0] + 1, dia, dia + ESPERA[x[0] + 1]];
  return tf('errFalten', ENCERTS - x[0] - 1);
}
const apunta = () => { E.dies[avui()] = (E.dies[avui()] || 0) + 1; };
// Textos de la interfície (t), frases amb un nombre (tf) i textos dels continguts, que porten el castellà i el rus (tx, dosT)
const tf = (k, n) => ((I18N[E.idioma] || {}).f?.[k] || (TX[E.idioma] || TX.es)[k])(n);
const t = k => typeof TX.es[k] === 'function' ? tf(k) : segons(E.idioma, TX.es[k], TX.ru[k]);
const dosT = (es, ru) => segons(E.idioma, es, ru), tx = x => dosT(x.es, x.ru);
const PREG = new Map(TEMES.flatMap(m => m.p.map((p, i) => [m.id + i, p])));
// Un buit apostrofat (Arran d') s'enganxa a la paraula següent
const unix = s => s.replace(/' /g, "'");
// Cada buit d'un text és també una pregunta solta (repàs d'errors): la seua frase, amb els altres buits resolts
BUITS.forEach(b => { let n = 0; b.text.forEach(par => { const ini = n; const fr = unix(par.replace(/\{\}/g, () => `\u0001${n++}\u0002`)); // marques
  for (let i = ini; i < n; i++) { const f = fr.split(/(?<=[.?!»])\s+(?=[\p{Lu}\u0001«])/u).find(q => q.includes(`\u0001${i}\u0002`)); const h = b.h[i];
    PREG.set(`b-${b.id}-${i}`, [unix(f.replace(/\u0001(\d+)\u0002/g, (_, k) => +k === i ? '___' : b.h[k][0])), h[0], h[1], h[2], h[4], h[5]]); } }); });
const clausDe = m => m.p.map((_, i) => m.id + i);
const tandaTema = m => mescla(clausDe(m)).slice(0, TANDA), tandaSim = () => mescla(TEMES.filter(m => obert('temes', m.id)).flatMap(clausDe)).slice(0, 20);
// Abans cada tema tenia totes les preguntes en una volta (8 els primers huit temes, 10 la resta): el millor resultat passa a l'escala de 10
if (!E.escala10) { TEMES.slice(0, 8).forEach(m => { if (E.millor[m.id] !== undefined) E.millor[m.id] = Math.round(E.millor[m.id] * TANDA / 8); }); E.escala10 = true; }
// Pregunta: [enunciat, correcta, falses..., explicació es, explicació ru]
const opcions = p => p.slice(1, -2).map((_, i) => i + 1), explica = p => dosT(p[p.length - 2], p[p.length - 1]);

let rellotge = 0;
function pinta(html) {
  clearInterval(rellotge);
  posaDireccio(E.idioma);
  app.innerHTML = fletxes(E.idioma, html);
  scrollTo(0, 0);
  app.focus({ preventScroll: true });
}
const clic = (s, f) => document.querySelectorAll(s).forEach(e => { e.onclick = () => f(e); });
const dalt = (extra, k = 'torna') => `<div class="dalt"><button class="enllac" id="torna">← ${t(k)}</button>${extra || ''}</div>`;

function inici() {
  const part = (id, ico, nom, sub, pes) => `<button class="part" id="${id}">${dibuix(ico)}<span><h3>${nom}</h3><small>${sub}</small></span><b>${pes} %</b></button>`;
  pinta(`${panell}
   <h1 class="lletres" aria-label="Assaig C1">${[...'Assaig C1'].map(c => c === ' ' ? '<span class="buit"></span>' : `<span aria-hidden="true" ${/[C1]/.test(c) ? 'class="c"' : ''}>${c}</span>`).join('')}</h1>
   <div class="dalt" style="padding:0"><p>${t('lema')}</p>${botonsIdioma(E.idioma)}</div>
   ${blocHui()}
   <h2>${t('parts')}</h2><p class="suau">${t('pes')}</p>
   <div class="parts">${part('est', 'taronja', t('est'), t('estS'), 20)}${part('lec', 'barca', t('lec'), t('lecS'), 10)}${part('red', 'micalet', t('red'), t('redS'), 35)}${part('oral', 'ratpenat', t('oral'), t('oralS'), 35)}<button class="part" id="voc">${dibuix('magrana')}<span><h3>${t('voc')}</h3><small>${t('vocS')}</small></span><b>${perRepassar().length || '→'}</b></button><button class="part" id="erd">${dibuix('flama')}<span><h3>${t('erd')}</h3><small>${t('erdS')}</small></span><b>→</b></button></div>
   <button class="boto clar" id="ple">${E.ple ? t('pleT') : `${t('pleT')}: ${t('pleVeu').toLowerCase()}`}</button>
   <h2 id="mur">${t('mur')}</h2><p class="suau">${t('murS')}</p>
   <div class="mur">${TEMES.map(m => { const n = E.millor[m.id]; return `<button class="raj ${n >= aprovat(TANDA) ? '' : 'pend'}" data-t="${m.id}">${obert('temes', m.id) ? '' : pany()}${dibuix(m.ico)}<h3 lang="ca">${m.nom}</h3><small>${n === undefined ? tx(m) : `${t('millor')}: ${n}/${TANDA}`}</small></button>`; }).join('')}</div>
   <h2>${t('exT')}</h2><p class="suau">${t('exS')}</p><button class="boto" id="exa">${!obert('examen') ? `${t('exCom')} ${pany()}` : E.examen ? (E.examen.fase === 'escrit' ? `${t('exCont')} (${hores(TEMPS_EXAMEN - E.examen.gastat)})` : t('exRes')) : t('exCom')}</button>
   <button class="boto clar" id="sim">${t('sim')}</button><p class="suau" style="text-align:center;margin-top:6px">${t(E.ple ? 'simS' : 'simGr')}${E.millor.sim === undefined ? '' : `, ${t('millor')}: ${E.millor.sim}/20`}</p>
   ${Object.keys(E.errors).length ? `<button class="boto clar" id="err">${t('err')} (${Object.keys(E.errors).length})</button><p class="suau" style="text-align:center;margin-top:6px">${t('febCom')}</p>` : ''}
   <div id="instal"></div><p class="suau" style="margin-top:26px">${desa ? t('enl') : t('nosave')} ${t('indep')}</p><button class="enllac" id="info">${t('infT')}</button>`);
  clic('[data-l]', e => { E.idioma = e.dataset.l; guarda(); inici(); });
  clic('[data-t]', e => siObert('temes', e.dataset.t, () => tema(e.dataset.t), irMur));
  clic('#erd', errades); clic('#ple', () => ple()); clic('#info', () => info());
  clic('#est', llengua);
  clic('#lec', () => triaDe([...LECTURES, ...LLARGUES], 'lec', 'tria2', 'barca', lectura, 'lectures'));
  clic('#voc', paraules);
  clic('#red', escriptura);
  clic('#oral', () => { location.href = 'oral/index.html'; });
  clic('#exa', () => siObert('examen', undefined, examen));
  clic('#sim', () => prova({ clau: 'sim', ico: 'taronja', nom: t('sim'), tria: tandaSim, temps: 900 }));
  clic('#err', () => prova({ ico: 'flama', nom: t('err'), tria: () => mescla(Object.keys(E.errors)).sort((a, b) => E.errors[a][2] - E.errors[b][2]).slice(0, 10) }));
  obriHui();
  pintaInstal();
}
// Icona en la pantalla d'inici i treball sense connexió (vegeu offline.js)
function pintaInstal() {
  const lloc = $('#instal');
  if (!lloc) return;
  const posada = matchMedia('(display-mode: standalone)').matches || navigator.standalone;
  const ios = /iPhone|iPad|iPod/.test(navigator.userAgent) || (navigator.platform === 'MacIntel' && navigator.maxTouchPoints > 1);
  lloc.innerHTML = (!posada && instalador ? `<button class="boto clar" id="posa">${t('instal')}</button>` : !posada && ios ? `<p class="suau" style="margin-top:26px">${t('instalIos')}</p>` : '')
    + (navigator.serviceWorker?.controller ? `<p class="suau" style="margin-top:12px">${t('senseLinia')}</p>` : '');
  clic('#posa', () => { const i = instalador; instalador = null; i.prompt(); pintaInstal(); });
}

const irMur = () => { inici(); $('#mur').scrollIntoView(); };
function tema(id) {
  const m = TEMES.find(q => q.id === id), r = REGLES[id];
  pinta(`${dalt()}<div class="final"><div><h1 lang="ca">${m.nom}</h1><p class="suau">${tx(m)}</p></div><div>${dibuix(m.ico)}</div></div>
   <h2 style="margin-top:0">${t('regla')}</h2><ul class="regla">${tx(r).map(q => `<li>${q}</li>`).join('')}</ul><div class="perque" lang="ca">${r.ex.map(q => `<p>${q}</p>`).join('')}</div>
   <div class="baix"><button class="boto" id="va">${t('comenca')}</button></div>`);
  clic('#torna', irMur);
  clic('#va', () => prova({ clau: id, ico: m.ico, nom: m.nom, tria: () => tandaTema(m) }));
}

function llengua() {
  pinta(`${dalt()}<h1>${t('est')}</h1><h2>${t('textos')}</h2><p class="suau">${t('textosS')}</p>
   <div class="parts">${BUITS.map((b, i) => { const n = E.millor['b-' + b.id]; return `<button class="part text15" data-n="${i}"><span><h3 lang="ca">${b.nom}</h3><small>${tx(b)}</small></span><b>${!obert('buits', b.id) ? pany() : n === undefined ? '→' : n + '/' + b.h.length}</b></button>`; }).join('')}</div>
   <h2>${t('temes')}</h2><p class="suau">${t('temesS')}</p><button class="boto clar" id="mur2">${t('mur')}</button>`);
  clic('#torna', inici); clic('[data-n]', e => { const b = BUITS[+e.dataset.n]; siObert('buits', b.id, () => buits(b), llengua); }); clic('#mur2', irMur);
}

const avisError = s => s ? `<p class="suau avisE">${s}</p>` : '';
/* Text amb 15 buits: es toca un buit i les opcions ixen baix. L'explicació es veu a l'instant. */
function buits(b) {
  const r = Array(b.h.length).fill(0), ordre = b.h.map(() => mescla([1, 2, 3]));
  let ara = 0, n = 0; const avis = [];
  const html = b.text.map(p => `<p>${esc(p).replace(/&#39;/g, "'").replace(/\{\} ?/g, m => `<button class="forat" data-b="${n}" aria-label="${t('forat')} ${n + 1}">${++n}</button>${m.endsWith(' ') ? ' ' : ''}`)}</p>`).join('');
  pinta(`${dalt(`<span class="suau" id="compte"></span>`, 'arr')}<h1 lang="ca">${b.nom}</h1><p class="suau">${t('anar')}</p><div class="text buits" lang="ca">${html}</div><div class="tauler" id="tauler" aria-live="polite"></div>`);
  clic('#torna', llengua);
  const forat = i => $(`[data-b="${i}"]`);
  const compta = () => { $('#compte').textContent = `${r.filter(Boolean).length}/${r.length}`; };
  const obri = i => {
    forat(ara).classList.remove('ara'); ara = i; forat(i).classList.add('ara');
    const h = b.h[i], fet = r[i];
    $('#tauler').innerHTML = `<p class="suau">${t('forat')} ${i + 1}</p>${fet
      ? `<div class="perque"><b>${fet === 1 ? t('be') : `${t('mal')}: <span lang="ca">${esc(h[0])}</span>`}</b>${esc(dosT(h[4], h[5]))}${avisError(avis[i])}</div><button class="boto" id="seg">${r.every(Boolean) ? t('fi') : t('seg')}</button>`
      : ordre[i].map(q => `<button class="op" lang="ca" data-i="${q}">${esc(h[q - 1])}</button>`).join('')}`;
    clic('.op', e => tria(i, +e.dataset.i));
    clic('#seg', () => { if (r.every(Boolean)) return final(); let k = i; do k = (k + 1) % r.length; while (r[k]); obri(k); });
    // El buit ha de quedar visible per damunt del tauler
    const y = forat(i).getBoundingClientRect(), lim = innerHeight - $('#tauler').offsetHeight;
    if (y.bottom > lim - 24 || y.top < 60) scrollBy({ top: y.top - Math.max(70, lim / 2), behavior: matchMedia('(prefers-reduced-motion:reduce)').matches ? 'auto' : 'smooth' });
  };
  const tria = (i, q) => {
    const k = `b-${b.id}-${i}`, f = forat(i);
    r[i] = q; f.textContent = b.h[i][0]; f.classList.add(q === 1 ? 'be' : 'mal');
    if (b.h[i][0].endsWith("'") && f.nextSibling) f.nextSibling.textContent = f.nextSibling.textContent.trimStart();
    avis[i] = respon(k, q === 1);
    guarda(); compta(); obri(i); $('#seg').focus({ preventScroll: true });
  };
  const final = () => {
    const mals = r.map((q, i) => ({ q, h: b.h[i], i })).filter(x => x.q !== 1), be = r.length - mals.length, clau = 'b-' + b.id;
    E.millor[clau] = Math.max(E.millor[clau] || 0, be); guarda();
    const per = {}; b.h.forEach((h, i) => { const x = per[h[3]] ||= [0, 0]; x[1]++; if (r[i] === 1) x[0]++; });
    pinta(`${dalt()}<h1 lang="ca">${b.nom}</h1><p class="nota" style="margin:18px 0">${be}/${r.length}</p>
     <h2 style="margin-top:10px">${t('tipus')}</h2><table class="tipus" lang="ca">${Object.entries(per).map(([k, [x, y]]) => `<tr><td>${k}</td><td>${x}/${y}</td></tr>`).join('')}</table>
     <h2>${mals.length ? t('repas') : t('tot')}</h2>${mals.map(({ q, h, i }) => `<div class="repas"><p class="val" lang="ca">${esc(PREG.get(`b-${b.id}-${i}`)[0])}</p><p lang="ca"><del>${esc(h[q - 1])}</del> → <ins><b>${esc(h[0])}</b></ins></p><p class="suau">${esc(dosT(h[4], h[5]))}</p></div>`).join('')}
     <div class="baix"><button class="boto" id="nou">${t('textos')}</button><button class="boto clar" id="altra">${t('altra')}</button></div>`);
    clic('#torna', inici); clic('#nou', llengua); clic('#altra', () => buits(b));
  };
  b.h.forEach((_, i) => { forat(i).onclick = () => obri(i); });
  compta(); obri(0);
}

/* Una tanda de preguntes. tria() torna les claus de PREG: cada repetició en tria de noves */
function prova(c) {
  const l = c.tria().map(k => ({ k, p: PREG.get(k) })).filter(q => q.p), ix = c.arrere || inici;
  const mals = [];
  let n = 0, fi = c.temps ? Date.now() + c.temps * 1000 : 0;
  const mostra = () => {
    const { k, p } = l[n];
    const frase = p[0].includes('___') ? esc(p[0]).replace('___', '<u>&nbsp;</u>') : esc(p[0]);
    pinta(`${dalt(c.temps ? '<b id="temps" role="timer"></b>' : '')}<div class="dalt" style="padding:0"><div class="barra"><i style="width:${n / l.length * 100}%"></i></div><span class="suau">${n + 1}/${l.length}</span></div>
     <p class="val frase" lang="ca">${frase}</p><div>${mescla(opcions(p)).map(i => `<button class="op" lang="ca" data-i="${i}">${esc(p[i])}</button>`).join('')}</div><div id="res" aria-live="polite"></div>`);
    clic('#torna', ix);
    if (c.temps) {
      const tic = () => { const q = Math.max(0, Math.ceil((fi - Date.now()) / 1000)); $('#temps').textContent = mmss(q); if (!q) resultat(true); };
      tic(); if (Date.now() < fi) rellotge = setInterval(tic, 500);
    }
    clic('.op', e => {
      const be = e.dataset.i === '1';
      document.querySelectorAll('.op').forEach(o => { o.disabled = true; if (o.dataset.i === '1') o.classList.add('be'); });
      if (!be) { e.classList.add('mal'); mals.push({ p, i: +e.dataset.i }); }
      const av = respon(k, be); c.cada?.(); guarda();
      n++;
      $('#res').innerHTML = `<div class="perque"><b>${be ? t('be') : `${t('mal')}: <span lang="ca">${esc(p[1])}</span>`}</b>${esc(explica(p))}${avisError(av)}</div><button class="boto" id="seg">${n < l.length ? t('seg') : t('fi')}</button>`;
      clic('#seg', () => n < l.length ? mostra() : resultat());
      $('#seg').focus({ preventScroll: true });
      $('#seg').scrollIntoView({ block: 'nearest' });
    });
  };
  const resultat = tard => {
    const be = n - mals.length;
    if (c.clau) { E.millor[c.clau] = Math.max(E.millor[c.clau] || 0, be); guarda(); }
    const esTema = TEMES.some(m => m.id === c.clau), ok = esTema ? be >= aprovat(l.length) : be >= l.length * .6;
    const mes = c.fi?.();
    pinta(`${dalt()}<h1>${esc(c.nom)}</h1><div class="final"><div><p class="nota">${be}/${l.length}</p><p>${tard ? t('temps') + ' ' : ''}${esTema ? (ok ? t('pintada') : t('quasi')) : ''}</p></div><div class="${ok ? '' : 'pend'}">${dibuix(c.ico)}</div></div>
     <h2 style="margin-top:10px">${mals.length ? t('repas') : be === l.length ? t('tot') : ''}</h2>
     ${mals.map(({ p, i }) => `<div class="repas"><p class="val" lang="ca">${esc(p[0])}</p><p lang="ca"><del>${esc(p[i])}</del> → <ins><b>${esc(p[1])}</b></ins></p><p class="suau">${esc(explica(p))}</p></div>`).join('')}
     <div class="baix">${mes ? `<button class="boto" id="mes">${mes[0]}</button><button class="boto clar" id="nou">${t('nou')}</button>` : `<button class="boto" id="nou">${t(c.arrere ? 'arr' : 'nou')}</button>${c.fi ? '' : `<button class="boto clar" id="altra">${t('altra')}</button>`}`}</div>`);
    clic('#torna', ix); clic('#nou', ix); clic('#mes', () => mes[1]());
    clic('#altra', () => c.tria().length ? prova(c) : ix());
  };
  mostra();
}

function triaDe(llista, titol, sub, ico, obri, tipus) {
  const jo = () => triaDe(llista, titol, sub, ico, obri, tipus);
  pinta(`${dalt()}<h1>${t(titol)}</h1><p class="suau">${t(sub)}</p><div class="parts">${llista.map((r, i) => `<button class="part" data-n="${i}">${dibuix(ico)}<span><h3 lang="ca">${r.nom}</h3><small>${tx(r) || ''}</small></span><b>${obert(tipus, r.id) ? '→' : pany()}</b></button>`).join('')}</div>`);
  clic('#torna', inici);
  clic('[data-n]', e => { const r = llista[+e.dataset.n]; siObert(tipus, r.id, () => obri(r), jo); });
}

function lectura(r) {
  pinta(`${dalt()}<h1 lang="ca">${r.nom}</h1><div class="text" lang="ca">${r.text.map(p => `<p>${p}</p>`).join('')}</div>
   ${r.p.map((p, q) => `<div data-q="${q}"><p class="val" style="font-size:1.3rem;margin-top:26px" lang="ca">${p[0]}</p>${mescla(opcions(p)).map(i => `<button class="op" lang="ca" data-i="${i}">${p[i]}</button>`).join('')}<div aria-live="polite"></div></div>`).join('')}
   <div class="baix"><button class="boto" id="nou">${t('nou')}</button></div>`);
  clic('#torna', inici); clic('#nou', inici);
  clic('.op', e => {
    const b = e.parentElement, p = r.p[+b.dataset.q], be = e.dataset.i === '1';
    b.querySelectorAll('.op').forEach(o => { o.disabled = true; if (o.dataset.i === '1') o.classList.add('be'); });
    if (!be) e.classList.add('mal');
    b.lastElementChild.innerHTML = `<div class="perque"><b>${be ? t('be') : `${t('mal')}: <span lang="ca">${p[1]}</span>`}</b>${explica(p)}</div>`;
  });
}

/* Paraules: E.paraules[grup:paraula] = [caixa, dia en què torna]. Es mostra la nova i després es recorda. */
const DIES = [1, 3, 7, 14, 30];
const avui = () => { const d = new Date(); return Math.floor(Date.UTC(d.getFullYear(), d.getMonth(), d.getDate()) / 864e5); };
const FITXES = PARAULES.flatMap(g => g.p.map(p => ({ k: g.id + ':' + p[0], g: g.id, p })));
function perRepassar() { return FITXES.filter(f => E.paraules[f.k] && E.paraules[f.k][1] <= avui()); }
const novesDe = id => FITXES.filter(f => !E.paraules[f.k] && obert('paraules', f.g) && (!id || f.g === id)).slice(0, 5);
const sentit = f => dosT(f.p[2], f.p[3]);
const exemple = (f, buit) => esc(f.p[1]).replace(/\*([^*]+)\*/g, buit ? '<u>&nbsp;</u>' : '<b>$1</b>');
function paraules() {
  const rep = perRepassar().length, noves = novesDe().length, apreses = FITXES.filter(f => (E.paraules[f.k] || [0])[0] >= DIES.length).length;
  pinta(`${dalt()}<div class="final" style="margin-top:0"><div><h1>${t('voc')}</h1><p class="suau">${t('com')}</p></div><div>${dibuix('magrana')}</div></div>
   ${rep + noves ? `<button class="boto" id="hui">${t('avui')}</button><p class="suau" style="margin-top:8px">${t('avuiS')}</p>` : `<p class="perque">${t('resP')}</p>`}
   <table class="tipus" style="margin-top:14px"><tr><td>${t('perRep')}</td><td>${rep}</td></tr><tr><td>${t('novesP')}</td><td>${noves}</td></tr><tr><td>${t('apreses')}</td><td>${apreses}/${FITXES.length}</td></tr></table>
   <h2>${t('grups')}</h2><div class="parts">${PARAULES.map((g, i) => `<button class="part text15" data-n="${i}"><span><h3 lang="ca">${g.nom}</h3><small>${tx(g)}</small></span><b>${obert('paraules', g.id) ? `${FITXES.filter(f => f.g === g.id && E.paraules[f.k]).length}/${g.p.length}` : pany()}</b></button>`).join('')}</div>`);
  clic('#torna', inici); clic('#hui', () => sessio(perRepassar().slice(0, 15), novesDe())); clic('[data-n]', e => { const g = PARAULES[+e.dataset.n]; siObert('paraules', g.id, () => grup(g), paraules); });
}
function grup(g) {
  const noves = novesDe(g.id);
  pinta(`${dalt('', 'arr')}<h1 lang="ca">${g.nom}</h1><p class="suau">${tx(g)}</p>${noves.length ? `<button class="boto" id="cinc">${t('cinc')}</button>` : `<p class="perque">${t('grupFet')}</p>`}
   <div style="margin-top:18px">${FITXES.filter(f => f.g === g.id).map(f => `<div class="repas"><p class="val" lang="ca">${esc(f.p[0])}</p><p class="suau">${esc(sentit(f))}</p><p lang="ca">${exemple(f)}</p></div>`).join('')}</div>`);
  clic('#torna', paraules); clic('#cinc', () => sessio([], noves));
}
function sessio(repas, noves) {
  // Les noves es veuen primer i es pregunten al final; una fitxa fallada torna una vegada dins de la sessió
  const cua = [...mescla(repas).map(f => ({ f })), ...noves.map(f => ({ f, nova: true })), ...mescla(noves).map(f => ({ f }))];
  const total = new Set(cua.map(q => q.f.k)).size, be = new Set(), mal = new Set();
  let n = 0;
  const cap = () => `${dalt('', 'arr')}<div class="dalt" style="padding:0"><div class="barra"><i style="width:${n / cua.length * 100}%"></i></div><span class="suau">${n + 1}/${cua.length}</span></div>`;
  const targeta = f => `<p class="val frase" style="margin-bottom:6px" lang="ca">${esc(f.p[0])}</p><p style="font-size:1.15rem">${esc(sentit(f))}</p><div class="perque ex" lang="ca" style="font-size:1.12rem">${exemple(f)}</div>`;
  const seguent = () => { n++; if (n < cua.length) mostra(); else final(); };
  const mostra = () => {
    const { f, nova } = cua[n];
    if (nova) {
      pinta(`${cap()}<p class="suau" style="margin-top:22px">${t('nova')}</p>${targeta(f)}<div class="baix"><button class="boto" id="seg">${t('seg')}</button></div>`);
      clic('#seg', seguent);
    } else {
      pinta(`${cap()}<p class="suau" style="margin-top:22px">${t('recorda')}</p><p class="val frase" style="margin-top:0">${esc(sentit(f))}</p><p class="fitxa" lang="ca">${exemple(f, true)}</p><div class="baix"><button class="boto" id="veu">${t('mostraP')}</button></div>`);
      clic('#veu', () => {
        pinta(`${cap()}${targeta(f)}<div class="baix dos"><button class="boto clar" id="no">${t('noSabia')}</button><button class="boto" id="si">${t('sabia')}</button></div>`);
        clic('#si', () => marca(f, true)); clic('#no', () => marca(f, false));
      });
    }
    clic('#torna', paraules);
  };
  const marca = (f, sap) => {
    // Després d'una fallada, encertar-la en la mateixa sessió no la fa avançar
    if (!mal.has(f.k)) {
      apunta();
      const caixa = sap ? Math.min((E.paraules[f.k] || [0])[0] + 1, DIES.length) : 0;
      E.paraules[f.k] = [caixa, avui() + (sap ? DIES[caixa - 1] : 1)]; guarda();
      (sap ? be : mal).add(f.k); if (!sap) cua.push({ f });
    }
    seguent();
  };
  const final = () => {
    plaHui()[2] = 1; guarda();
    pinta(`${dalt()}<h1>${t('fetaP')}</h1><div class="final"><p class="nota">${be.size}/${total}</p><div>${dibuix('magrana')}</div></div>
     ${[['torna1', q => q === 1], ['tornaN', q => q > 1]].map(([k, c]) => { const l = [...be, ...mal].filter(x => c(E.paraules[x][1] - avui())); return l.length ? `<h2>${t(k)}</h2>${l.map(x => FITXES.find(f => f.k === x)).map(f => `<div class="repas"><p class="val" lang="ca">${esc(f.p[0])}</p><p class="suau">${esc(sentit(f))}</p></div>`).join('')}` : ''; }).join('')}
     <div class="baix"><button class="boto" id="nou">${t('voc')}</button></div>`);
    clic('#torna', inici); clic('#nou', paraules);
  };
  mostra();
}

const comptaPar = s => s.split(/\s+/).filter(w => /[\p{L}\p{N}]/u.test(w)).length;
const META = r => r.inf ? [170, 190] : [200, 220];
const textPar = (s, [a, z]) => { const n = comptaPar(s); return `<b>${n}</b> ${t('par')}, ${t('obj')} ${a}-${z}`; };

function escriptura() {
  const fila = (r, k, i) => `<button class="part text15" data-${k}="${i}"><span><h3 lang="ca">${r.nom}</h3><small>${tx(r)}${MOSTRES.some(m => m.id === r.id) ? ` (${t('ambMostra')})` : ''}</small></span><b>${!obert('escriptura', r.id) ? pany() : E.textos[r.id]?.trim() ? comptaPar(E.textos[r.id]) : '→'}</b></button>`;
  pinta(`${dalt()}<h1>${t('red')}</h1><h2>${t('redTxt')}</h2><p class="suau">${t('redTxtS')}</p><div class="parts">${REDACCIONS.map((r, i) => fila(r, 'r', i)).join('')}</div>
   <h2>${t('med')}</h2><p class="suau">${t('medS')}</p><div class="parts">${MEDIACIONS.map((r, i) => fila(r, 'm', i)).join('')}</div>
   <h2>${t('form')}</h2><p class="suau">${t('formS')}</p><button class="boto clar" id="form">${t('form')}</button>`);
  clic('#torna', inici); const obri = r => siObert('escriptura', r.id, () => redaccio(r), escriptura);
  clic('[data-r]', e => obri(REDACCIONS[+e.dataset.r])); clic('[data-m]', e => obri(MEDIACIONS[+e.dataset.m])); clic('#form', formules);
}
function formules() {
  pinta(`${dalt('', 'arr')}<h1>${t('form')}</h1>${FORMULES.map(g => `<h2 lang="ca">${g.nom}</h2><p class="suau">${tx(g)}</p>${g.f.map(f => `<div class="repas"><p class="val" lang="ca">${f.v}</p><p class="suau">${tx(f)}</p></div>`).join('')}`).join('')}`);
  clic('#torna', escriptura);
}
function infografia(inf) {
  return `<figure class="inf" lang="ca"><figcaption class="val">${inf.titol}</figcaption>${inf.blocs.map(b => {
    if (b.tipus === 'xifres') return `<div class="xifres">${b.d.map(([x, q]) => `<p><b>${x}</b> ${q}</p>`).join('')}</div>`;
    const max = Math.max(...b.d.map(d => d[1]));
    return `<div class="barres"><h3>${b.titol}</h3>${b.d.map(([q, v]) => `<div><span>${q}</span><b>${String(v).replace('.', ',')} ${b.unitat}</b><i style="width:${v / max * 100}%"></i></div>`).join('')}</div>`;
  }).join('')}<p class="suau">${inf.nota}</p></figure>`;
}
const encarrec = r => `<p class="enc" lang="ca">${r.text || r.encarrec}</p>${r.punts ? `<ul class="regla" lang="ca">${r.punts.map(p => `<li>${p}</li>`).join('')}</ul>` : infografia(r.inf)}`;
const mostraHtml = r => { const m = MOSTRES.find(q => q.id === r.id); return m ? `<details class="mostra"><summary>${t('mostra')}</summary><p class="suau">${t('mostraAv')}</p><div class="text" lang="ca">${m.text.map(p => `<p>${p}</p>`).join('')}</div>${m.per.map((p, i) => `<div class="repas"><h3>${t('costats')[i]}</h3><p>${tx(p)}</p></div>`).join('')}</details>` : ''; };
// El text de l'alumne amb les errades marcades i numerades, i davall l'explicació de cada una
function marcat(s, c) {
  let fi = 0; const html = c.map((x, i) => { const h = `${esc(s.slice(fi, x.i))}<mark>${esc(x.text)}<sup>${i + 1}</sup></mark>`; fi = x.i + x.text.length; return h; }).join('') + esc(s.slice(fi));
  return `<div class="text marcat" lang="ca">${html.split(/\n+/).map(p => `<p>${p}</p>`).join('')}</div><ol class="errs">${c.map(x => `<li class="repas"><p lang="ca"><del>${esc(x.text)}</del> → <ins><b>${x.r.be}</b></ins></p><p class="suau">${tx(x.r)}</p></li>`).join('')}</ol>`;
}
// El que es pot mirar sense corrector: longitud, connectors, repeticions i errades freqüents
function revisio(r, s) {
  const c = buscaCalcs(s), ll = frasesLlargues(s), n = comptaPar(s), [a, z] = META(r), baix = s.toLowerCase().replace(/’/g, "'");
  const conn = CONNECTORS.filter(k => new RegExp(`(?<![\\p{L}'])${k}(?![\\p{L}])`, 'u').test(baix));
  const v = {}; (baix.match(/\p{L}{5,}/gu) || []).forEach(w => { if (!CONNECTORS.some(k => k.includes(w))) v[w] = (v[w] || 0) + 1; });
  const rep = Object.entries(v).filter(x => x[1] > 3).sort((x, y) => y[1] - x[1]).slice(0, 5);
  return `<h2>${t(n < a ? 'curt' : n > z ? 'llarg' : 'enObj')}: ${n < a ? a - n : n > z ? n - z : n}</h2>
   <h2>${c.length ? `${t('calc')}: ${c.length}` : t('capcalc')}</h2>${c.length ? marcat(s, c) : ''}<p class="suau" style="margin-top:8px">${t('limit')}</p>
   ${ll.length ? `<h2>${t('llargues')}</h2>${ll.map(f => `<p class="repas" lang="ca">${esc(f)}</p>`).join('')}` : ''}
   <h2>${t('conn')}${conn.length ? `: ${conn.length}` : ''}</h2><p ${conn.length ? 'lang="ca"' : 'class="suau"'}>${conn.join(', ') || t('capConn')}</p>
   ${rep.length ? `<h2>${t('rep')}</h2><p lang="ca">${rep.map(([w, k]) => `${esc(w)} (${k})`).join(', ')}</p>` : ''}`;
}
function redaccio(r) {
  pinta(`${dalt('', 'arr')}<h1 lang="ca">${r.nom}</h1><p class="suau">${tx(r)}</p>${encarrec(r)}
   <textarea id="escrit" lang="ca" aria-label="${esc(r.nom)}" spellcheck="false">${esc(E.textos[r.id] || '')}</textarea><p class="fila suau"><span id="par"></span><span>${t('enl')}</span></p>
   <button class="boto" id="rev">${t('revisa')}</button><div id="res" aria-live="polite"></div>${mostraHtml(r)}`);
  const a = $('#escrit'), compta = () => { $('#par').innerHTML = textPar(a.value, META(r)); };
  compta();
  a.oninput = () => { E.textos[r.id] = a.value; guarda(); compta(); };
  clic('#torna', escriptura);
  clic('#rev', () => {
    if (!a.value.trim()) { $('#res').innerHTML = `<p class="perque">${t('buit')}</p>`; return; }
    const llista = l => l.map(q => `<label class="check"><input type="checkbox"><span>${q}</span></label>`).join('');
    $('#res').innerHTML = `${revisio(r, a.value)}${r.punts ? `<h2>${t('punts')}</h2><div lang="ca">${llista(r.punts)}</div>` : ''}<h2>${t('llista')}</h2>${llista(t('ch'))}`;
    ltBoto(a.value); $('#res').scrollIntoView();
  });
}
