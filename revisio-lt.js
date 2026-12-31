// Segona revisió del text amb LanguageTool (programa lliure, LGPL) en un servidor propi. Ara només per a proves en l'ordinador: obri index.html?lt=1 amb proverka/ia/proba.sh en marxa.
// Per a publicar-la cal una adreça https pròpia ací i l'avís de privacitat. Sense adreça, s'oferix copiar el text i obrir el corrector de Softcatalà. L'API pública de LanguageTool no es pot usar: només ús personal i no comercial (languagetool.org/legal/terms).
const LT_URL = ['localhost', '127.0.0.1'].includes(location.hostname) && /[?&]lt=1\b/.test(location.search) ? 'http://127.0.0.1:18099/v2/check' : '';
// Formes valencianes admeses per l'AVL i avisos d'estil: no són errades
const LT_FORA = /^(EXIGEIX_VERBS_EIX|MENTRES|MITAT|CONCORDANCES_NUMERALS_DUES|VORE|NOUN_PLURAL|QUANT_QUAN|SPELLOUT_NUMBERS|TOTS_ELS_DIES|CRIDAR_PER_TELEFON|TIO|CATALAN_WORD_REPEAT_BEGINNING_RULE)$/;
const LT_T = {
  fora: { es: 'Una segunda revisión, gratis', ru: 'Вторая проверка, бесплатно' },
  foraS: { es: 'Softcatalà tiene un corrector gratuito que encuentra más errores. Copia tu texto, abre su página, pégalo y elige las formas valencianas. Es una web ajena: solo recibe el texto si lo pegas tú.', ru: 'У Softcatalà есть бесплатная проверка, она находит больше ошибок. Скопируйте текст, откройте их страницу, вставьте его и выберите валенсийские формы (valencianes). Это чужой сайт: он получит текст, только если вы сами его вставите.' },
  copia: { es: 'Copiar mi texto', ru: 'Скопировать мой текст' },
  copiat: { es: 'Copiado. Ahora abre el corrector y pégalo.', ru: 'Скопировано. Теперь откройте проверку и вставьте текст.' },
  noCopiat: { es: 'No se ha podido copiar. Selecciona el texto y cópialo a mano.', ru: 'Не получилось скопировать. Выделите текст и скопируйте вручную.' },
  obri: { es: 'Abrir el corrector de Softcatalà', ru: 'Открыть проверку Softcatalà' },
  boto: { es: 'Revisar más a fondo', ru: 'Проверить подробнее' },
  avis: { es: 'Tu texto se envía a nuestro servidor, se revisa y no se guarda.', ru: 'Текст уйдёт на наш сервер, программа проверит его и не сохранит.' },
  fent: { es: 'Revisando…', ru: 'Проверяю…' },
  mal: { es: 'Ahora no se puede hacer esta revisión. La revisión rápida de arriba funciona igual.', ru: 'Сейчас подробная проверка недоступна. Быстрая проверка выше работает как обычно.' },
  tot: { es: 'Revisión a fondo, posibles errores', ru: 'Подробная проверка, возможные ошибки' },
  cap: { es: 'La revisión a fondo no ha encontrado nada más.', ru: 'Подробная проверка больше ничего не нашла.' },
  ull: { es: 'Es un programa: puede equivocarse. Si dudas, mira la regla.', ru: 'Это программа, она может ошибаться. Сомневаетесь: посмотрите правило.' },
};
const LT_G = [
  [/MORFOLOGIK/, { es: 'Esta palabra no está en el diccionario: comprueba cómo se escribe.', ru: 'Такого слова нет в словаре: проверьте, как оно пишется.' }],
  [/CONCORD/, { es: 'El género o el número no concuerdan.', ru: 'Не согласованы род или число.' }],
  [/^(ES|US|BE|MES\d?|SI|MA|TE|SON|DONA)$|SIMPLE_PERQUE|SIMPLE_SINO|ACCENT/, { es: 'Con acento y sin acento son palabras distintas.', ru: 'Со знаком ударения и без него это разные слова.' }],
  [/PRONOM/, { es: 'El pronombre tiene otra forma o va en otro lugar.', ru: 'У местоимения здесь другая форма или другое место.' }],
  [/COMMA|COMA|PUNT|ESPAI|WHITESPACE/, { es: 'Revisa la puntuación y los espacios.', ru: 'Проверьте знаки препинания и пробелы.' }],
  [/./, { es: 'Esta forma o construcción no es correcta aquí.', ru: 'Такая форма или оборот здесь неверны.' }],
];
// Converteix la resposta del servidor en el mateix format que buscaCalcs i la junta amb les nostres regles
function ltJunta(s, matches) {
  const nostres = buscaCalcs(s), tot = [...nostres];
  for (const m of matches) {
    const i = +m.offset, f = i + +m.length, id = String(m.rule?.id || '');
    if (!(f > i && f <= s.length) || LT_FORA.test(id) || m.rule?.issueType === 'style' || tot.some(x => x.i < f && i < x.i + x.text.length)) continue;
    const be = (m.replacements || []).slice(0, 3).map(x => esc(String(x.value))).join(' / ');
    tot.push({ i, text: s.slice(i, f), r: { be: be || '?', ...LT_G.find(g => g[0].test(id))[1] } });
  }
  return tot.sort((a, b) => a.i - b.i);
}
function ltBoto(s) {
  if (!LT_URL) {
    $('#res').insertAdjacentHTML('beforeend', `<div id="fora"><h2>${tx(LT_T.fora)}</h2><p class="suau">${tx(LT_T.foraS)}</p><button class="boto clar" id="copia">${tx(LT_T.copia)}</button><p class="suau" id="foraR" aria-live="polite"></p><p><a href="https://www.softcatala.org/corrector/" target="_blank" rel="noopener">${tx(LT_T.obri)} ↗</a></p></div>`);
    return clic('#copia', async () => {
      let be = true;
      try { await navigator.clipboard.writeText(s); } catch (e) { be = false; console.info('copiar:', e.message); }
      $('#foraR').textContent = tx(be ? LT_T.copiat : LT_T.noCopiat);
    });
  }
  $('#res').insertAdjacentHTML('afterbegin', `<div id="lt"><button class="boto clar" id="ltva">${tx(LT_T.boto)}</button><p class="suau">${tx(LT_T.avis)}</p></div>`);
  clic('#ltva', async () => {
    const d = $('#lt'); d.innerHTML = `<p class="suau">${tx(LT_T.fent)}</p>`;
    try {
      const r = await fetch(LT_URL, { method: 'POST', body: new URLSearchParams({ language: 'ca-ES-valencia', text: s }), signal: AbortSignal.timeout(30000) });
      if (!r.ok) throw new Error('LanguageTool ' + r.status);
      const c = ltJunta(s, (await r.json()).matches);
      d.innerHTML = c.length ? `<h2>${tx(LT_T.tot)}: ${c.length}</h2>${marcat(s, c)}<p class="suau" style="margin-top:8px">${tx(LT_T.ull)}</p>` : `<p class="perque">${tx(LT_T.cap)}</p>`;
    } catch (e) { console.warn('revisió a fons:', e.message); d.innerHTML = `<p class="perque">${tx(LT_T.mal)}</p>`; }
  });
}
