'use strict';
/* Llengües de la interfície. El castellà i el rus són dins dels continguts; les altres es busquen pel text castellà en idiomes/<llengua>.js
   (fets per proverka/idiomes/munta.mjs). Si falta una traducció, es veu el castellà. */
const LLENGUES = [['es', 'ES', 'Español'], ['ru', 'RU', 'Русский'], ['uk', 'UA', 'Українська'], ['ro', 'RO', 'Română'], ['en', 'EN', 'English'], ['ar', 'عربي', 'العربية']];
const I18N = { uk: {}, ro: {}, en: {}, ar: {} };
const idiomaNavegador = () => { const n = navigator.language.slice(0, 2); return n === 'be' ? 'ru' : LLENGUES.some(l => l[0] === n) ? n : ['es', 'ca', 'gl', 'eu'].includes(n) ? 'es' : 'en'; };
// El nombre de tipus d'errada canvia quan s'afigen regles: en el diccionari és #
const traduix = (l, es) => {
  if (Array.isArray(es)) return es.map(q => traduix(l, q));
  if (es && typeof es === 'object') return Object.fromEntries(Object.entries(es).map(([k, v]) => [k, traduix(l, v)]));
  if (typeof es !== 'string') return es;
  const n = es.match(/(?<=Se buscan )\d+/), d = I18N[l].d || {};
  return n ? (d[es.replace(n[0], '#')] || es).replace('#', n[0]) : d[es] ?? es;
};
const segons = (l, es, ru) => l === 'es' ? es : l === 'ru' ? ru : traduix(l, es);
// L'àrab s'escriu de dreta a esquerra: canvien la pàgina i les fletxes, no els textos en valencià
const posaDireccio = l => { document.documentElement.lang = l; document.documentElement.dir = l === 'ar' ? 'rtl' : 'ltr'; };
const fletxes = (l, html) => l === 'ar' ? html.replace(/[←→]/g, c => c === '←' ? '→' : '←') : html;
const botonsIdioma = (l, abans = []) => `<div class="idioma">${[...abans, ...LLENGUES].map(([k, n, nom]) => `<button data-l="${k}" aria-pressed="${l === k}" aria-label="${nom}">${n}</button>`).join('')}</div>`;

const pluralEslau = (n, u, pocs, molts) => n % 10 === 1 && n % 100 !== 11 ? u : n % 10 > 1 && n % 10 < 5 && (n % 100 < 12 || n % 100 > 14) ? pocs : molts;
const pluralRo = (n, u, molts) => n === 1 ? `1 ${u}` : `${n} ${n % 100 === 0 || n % 100 > 19 ? 'de ' : ''}${molts}`;
const pluralAr = (n, u, dos, pocs, molts) => n === 1 ? u : n === 2 ? dos : `${n} ${n % 100 > 2 && n % 100 < 11 ? pocs : molts}`;
/* Frases amb un nombre: cada llengua fa el plural a la seua manera */
I18N.uk.f = {
  estS: () => `Тексти з пропусками: ${BUITS.length}, теми: ${TEMES.length}`, lecS: () => `Тексти із запитаннями: ${LECTURES.length + LLARGUES.length}`, vocS: () => `Слова й вислови: ${FITXES.length}, з повторенням за днями`,
  redS: () => `Завдання: ${REDACCIONS.length + MEDIACIONS.length}, зразки й корисні фрази`, temesS: () => `Теми: ${TEMES.length}, у кожній правило й запитання`, erdS: () => `Фрази з помилкою: ${N_ERR}, знайдіть її та виправте`,
  plaMeta: n => `День зараховується до серії, якщо відповідей не менше ніж ${n}.`, errFalten: n => `Добре. Щоб помилка зникла, дайте правильну відповідь ще ${n === 1 ? 'в один інший день' : 'у два інші дні'}.`,
  dies: n => `${pluralEslau(n, 'Залишився', 'Залишилося', 'Залишилося')} <b>${n}</b> ${pluralEslau(n, 'день', 'дні', 'днів')} до іспиту`, ratxa: n => `Серія: ${n} ${pluralEslau(n, 'день', 'дні', 'днів')} поспіль` };
I18N.ro.f = {
  estS: () => `Texte cu spații: ${BUITS.length}, teme: ${TEMES.length}`, lecS: () => `Texte cu întrebări: ${LECTURES.length + LLARGUES.length}`, vocS: () => `Cuvinte și expresii: ${FITXES.length}, cu recapitulare pe zile`,
  redS: () => `Sarcini: ${REDACCIONS.length + MEDIACIONS.length}, modele și expresii utile`, temesS: () => `Teme: ${TEMES.length}, cu regulă și întrebări`, erdS: () => `Fraze cu o greșeală: ${N_ERR}. Găsește-o și corecteaz-o`,
  plaMeta: n => `O zi contează pentru serie cu ${pluralRo(n, 'răspuns', 'răspunsuri')}.`, errFalten: n => `Bine. Ca să dispară, răspunde corect în încă ${n === 1 ? 'o zi' : `${n} zile`}.`,
  dies: n => `${n === 1 ? 'A mai rămas' : 'Au mai rămas'} <b>${pluralRo(n, 'zi', 'zile')}</b> până la examen`, ratxa: n => `Serie: ${pluralRo(n, 'zi', 'zile')}${n > 1 ? ' la rând' : ''}` };
I18N.en.f = {
  estS: () => `${BUITS.length} gap texts and ${TEMES.length} topics`, lecS: () => `${LECTURES.length + LLARGUES.length} texts with questions`, vocS: () => `${FITXES.length} words and expressions, reviewed over days`,
  redS: () => `${REDACCIONS.length + MEDIACIONS.length} tasks, models and useful phrases`, temesS: () => `${TEMES.length} topics with a rule and questions`, erdS: () => `${N_ERR} sentences with a mistake: find it and correct it`,
  plaMeta: n => `A day counts towards your streak with ${n} answers.`, errFalten: n => `Good. To clear it, get it right on ${n === 1 ? 'one more day' : `${n} more days`}.`,
  dies: n => `<b>${n}</b> ${n === 1 ? 'day' : 'days'} left until the exam`, ratxa: n => `Streak: ${n} ${n === 1 ? 'day' : 'days in a row'}` };
I18N.ar.f = {
  estS: () => `نصوص بفراغات: ${BUITS.length}، مواضيع: ${TEMES.length}`, lecS: () => `نصوص مع أسئلة: ${LECTURES.length + LLARGUES.length}`, vocS: () => `كلمات وعبارات: ${FITXES.length}، مع مراجعة موزّعة على الأيام`,
  redS: () => `مهام: ${REDACCIONS.length + MEDIACIONS.length}، مع نماذج وعبارات مفيدة`, temesS: () => `مواضيع: ${TEMES.length}، في كل منها قاعدة وأسئلة`, erdS: () => `جمل فيها خطأ: ${N_ERR}. جِد الخطأ وصحّحه`,
  plaMeta: n => `يُحسب اليوم في السلسلة عند بلوغ ${pluralAr(n, 'إجابة واحدة', 'إجابتين', 'إجابات', 'إجابة')}.`, errFalten: n => `جيد. ليزول الخطأ أجب عنه صحيحًا في ${n === 1 ? 'يوم آخر' : 'يومين آخرين'}.`,
  dies: n => `بقي على الامتحان <b>${pluralAr(n, 'يوم واحد', 'يومان', 'أيام', 'يومًا')}</b>`, ratxa: n => `أيام متتالية: ${n}` };
