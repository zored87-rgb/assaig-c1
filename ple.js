'use strict';
/* Part gratuïta i part completa. Ara el pany és només de la pàgina: qui sap mirar el codi el pot obrir.
   Per a vendre de veres cal un servidor que comprove la compra abans d'enviar el contingut.
   E.ple = true obri tot (interruptor de prova, no és cap pagament). */
const GRATIS = {
  temes: ['accents', 'apostrof', 'pera', 'barbarismes', 'preposicions', 'genere'],
  buits: ['poble', 'son', 'mercat'],
  lectures: ['horta', 'soroll', 'cua'],
  paraules: ['faena', 'menjar'],
  errades: ['pron'],
  escriptura: ['soroll', 'aigua'],
  oral: ['barri'],
};
const FULLS_ORAL = 8; // fulls de app/oral/textos.js
Object.assign(TX.es, { pleT: 'Versión completa', pleS: 'Lo que tienes gratis y lo que se abre con la versión completa.', pleVeu: 'Ver qué se abre', gratis: 'Gratis', tot2: 'Completa', pany: 'Solo en la versión completa', pleNo: 'La versión completa todavía no se vende. Durante la prueba puedes abrirla entera, gratis.', pleProva: 'Abrirlo todo para probar', pleTanca: 'Volver a la versión gratuita', pleOn: 'Ahora está todo abierto, en modo de prueba.', simGr: '15 minutos, con los temas gratuitos',
  files: { temes: 'Temas de gramática con regla', preg: 'Preguntas de los temas', buits: 'Textos con 15 huecos', lectures: 'Lecturas con preguntas', paraules: 'Palabras y expresiones', errades: 'Frases con un error', escriptura: 'Encargos de escritura', mostres: 'Modelos de escritura con comentario', oral: 'Hojas de la prueba oral', mono: 'Monólogos de muestra con comentario', examen: 'Simulacro completo con reloj' }, si: 'sí', no: 'no',
  pleIgual: 'La sesión de cada día, los puntos débiles, el repaso de tus errores, el revisor de textos y las fórmulas útiles están en las dos versiones.' });
Object.assign(TX.ru, { pleT: 'Полная версия', pleS: 'Что доступно бесплатно и что откроется в полной версии.', pleVeu: 'Посмотреть, что откроется', gratis: 'Бесплатно', tot2: 'Полная', pany: 'Только в полной версии', pleNo: 'Полная версия пока не продаётся. Во время пробы её можно открыть целиком, бесплатно.', pleProva: 'Открыть всё для пробы', pleTanca: 'Вернуться к бесплатной версии', pleOn: 'Сейчас открыто всё, это пробный режим.', simGr: '15 минут, по бесплатным темам',
  files: { temes: 'Темы по грамматике с правилом', preg: 'Вопросы по темам', buits: 'Тексты с 15 пропусками', lectures: 'Тексты для чтения с вопросами', paraules: 'Слова и выражения', errades: 'Фразы с ошибкой', escriptura: 'Задания на письмо', mostres: 'Образцы письма с разбором', oral: 'Листы устной части', mono: 'Образцы монолога с разбором', examen: 'Полный экзамен с часами' }, si: 'да', no: 'нет',
  pleIgual: 'Занятие на каждый день, слабые места, повтор своих ошибок, проверка текста и полезные фразы есть в обеих версиях.' });

const obert = (tipus, id) => !!E.ple || (id !== undefined && (GRATIS[tipus] || []).includes(id));
const pany = () => `<svg class="pany" viewBox="0 0 24 24" role="img" aria-label="${t('pany')}"><path d="M7 11V8a5 5 0 0 1 10 0v3" fill="none" stroke="currentColor" stroke-width="2.4"/><rect x="4.5" y="10.5" width="15" height="11" rx="2" fill="currentColor"/></svg>`;
/* Obri un contingut o, si està tancat, la pantalla que explica què s'obri */
const siObert = (tipus, id, f, arrere) => obert(tipus, id) ? f() : ple(arrere);

function ple(arrere = inici) {
  const lect = [...LECTURES, ...LLARGUES], enc = [...REDACCIONS, ...MEDIACIONS];
  const suma = (l, id) => l.filter(x => !id || id.includes(x.id)).reduce((s, x) => s + x.p.length, 0);
  const files = [
    ['temes', GRATIS.temes.length, TEMES.length], ['preg', suma(TEMES, GRATIS.temes), suma(TEMES)],
    ['buits', GRATIS.buits.length, BUITS.length], ['lectures', GRATIS.lectures.length, lect.length],
    ['paraules', suma(PARAULES, GRATIS.paraules), suma(PARAULES)], ['errades', suma(ERRADES, GRATIS.errades), suma(ERRADES)],
    ['escriptura', GRATIS.escriptura.length, enc.length], ['mostres', MOSTRES.filter(m => GRATIS.escriptura.includes(m.id)).length, MOSTRES.length],
    ['oral', GRATIS.oral.length, FULLS_ORAL], ['mono', 2 * GRATIS.oral.length, 2 * FULLS_ORAL], ['examen', t('no'), t('si')]];
  pinta(`${dalt('', arrere === inici ? 'torna' : 'arr')}<div class="final" style="margin-top:0"><div><h1>${t('pleT')}</h1><p class="suau">${t('pleS')}</p></div><div>${dibuix('castell')}</div></div>
   <table class="tipus plans"><thead><tr><th></th><th>${t('gratis')}</th><th>${t('tot2')}</th></tr></thead><tbody>${files.map(([k, a, b]) => `<tr><td>${t('files')[k]}</td><td>${a}</td><td>${b}</td></tr>`).join('')}</tbody></table>
   <p class="suau" style="margin-top:12px">${t('pleIgual')}</p>
   <div class="baix"><p class="perque">${E.ple ? t('pleOn') : t('pleNo')}</p><button class="boto ${E.ple ? 'clar' : ''}" id="prova">${t(E.ple ? 'pleTanca' : 'pleProva')}</button></div>`);
  clic('#torna', arrere); clic('#prova', () => { E.ple = !E.ple; guarda(); inici(); });
}
