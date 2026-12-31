'use strict';
/* Errades habituals: primer es toca la paraula que falla i després es tria la correcció. El punt val si s'encerten els dos passos. */
Object.assign(TX.es, { erd: 'Errores frecuentes', erdS: () => `${N_ERR} frases con un error: encuéntralo y corrígelo`, erdI: 'Cada frase tiene un solo error. Toca la palabra que falla y después elige la corrección.', erdToca: '¿Qué palabra falla?', erdBe: 'Ahí está. ¿Cómo se corrige?', erdMal: 'No era esa. El error está marcado. ¿Cómo se corrige?', erdBo: 'Bien corregido', erdFi: 'Encontradas y corregidas' });
Object.assign(TX.ru, { erd: 'Частые ошибки', erdS: () => `Фразы с ошибкой: ${N_ERR}, найдите её и исправьте`, erdI: 'В каждой фразе одна ошибка. Нажмите на неверное слово, потом выберите исправление.', erdToca: 'Какое слово неверное?', erdBe: 'Да, ошибка здесь. Как правильно?', erdMal: 'Не это слово. Ошибка отмечена. Как правильно?', erdBo: 'Исправлено верно', erdFi: 'Найдено и исправлено' });
const N_ERR = ERRADES.reduce((s, g) => s + g.p.length, 0);
// Per al repàs d'errors: la mateixa frase com a pregunta amb buit
ERRADES.forEach(g => g.p.forEach((p, i) => PREG.set(`e-${g.id}-${i}`, [p[0].replace(/\*.*\*/, '___'), p[1], p[0].match(/\*(.*)\*/)[1], p[2], p[3], p[4]])));

function errades() {
  pinta(`${dalt()}<div class="final" style="margin-top:0"><div><h1>${t('erd')}</h1><p class="suau">${t('erdI')}</p></div><div>${dibuix('ratpenat')}</div></div>
   <div class="parts">${ERRADES.map((g, i) => { const n = E.millor['e-' + g.id]; return `<button class="part text15" data-n="${i}"><span><h3 lang="ca">${g.nom}</h3><small>${tx(g)}</small></span><b>${!obert('errades', g.id) ? pany() : n === undefined ? '→' : `${n}/${g.p.length}`}</b></button>`; }).join('')}</div>`);
  clic('#torna', inici);
  clic('[data-n]', e => { const g = ERRADES[+e.dataset.n]; siObert('errades', g.id, () => caca(g), errades); });
}
function caca(g) {
  const l = mescla(g.p.map((p, i) => ({ p, k: `e-${g.id}-${i}` }))), mals = [];
  let n = 0;
  const mostra = () => {
    const { p, k } = l[n], [abans, mal, despres] = p[0].split('*');
    // Cada paraula és un botó; les de l'errada porten data-mal. La puntuació enganxada queda fora del botó
    const trossos = (s, dins) => s.replace(/[^\s]+/g, w => { const [, a, q, z] = w.match(/^([«—¿¡(]*)(.*?)([.,:;?!»)]*)$/); return `${a}${q ? `<button class="mot" ${dins ? 'data-mal' : ''}>${esc(q)}</button>` : ''}${z}`; });
    pinta(`${dalt('', 'arr')}<div class="dalt" style="padding:0"><div class="barra"><i style="width:${n / l.length * 100}%"></i></div><span class="suau">${n + 1}/${l.length}</span></div>
     <p class="val frase caca" lang="ca">${trossos(abans)}${trossos(mal, true)}${trossos(despres)}</p><div id="res" aria-live="polite"><p class="suau">${t('erdToca')}</p></div>`);
    clic('#torna', errades);
    clic('.mot', e => {
      const trobat = 'mal' in e.dataset;
      document.querySelectorAll('.mot').forEach(m => { m.disabled = true; if ('mal' in m.dataset) m.classList.add('err'); });
      if (!trobat) e.classList.add('no');
      $('#res').innerHTML = `<p class="suau">${t(trobat ? 'erdBe' : 'erdMal')}</p>${mescla([1, 2]).map(i => `<button class="op" lang="ca" data-i="${i}">${esc(p[i])}</button>`).join('')}<div id="res2"></div>`;
      clic('.op', o => {
        const be = o.dataset.i === '1', punt = be && trobat;
        document.querySelectorAll('.op').forEach(x => { x.disabled = true; if (x.dataset.i === '1') x.classList.add('be'); });
        if (!be) o.classList.add('mal');
        const av = respon(k, punt); if (!punt) mals.push(p);
        guarda(); n++;
        $('#res2').innerHTML = `<div class="perque"><b>${be ? t('erdBo') : `${t('mal')}: <span lang="ca">${esc(p[1])}</span>`}</b><p lang="ca">${esc(abans)}<b style="display:inline">${esc(p[1])}</b>${esc(despres)}</p><p>${esc(dosT(p[3], p[4]))}</p>${avisError(av)}</div><button class="boto" id="seg">${n < l.length ? t('seg') : t('fi')}</button>`;
        clic('#seg', () => n < l.length ? mostra() : final());
        $('#seg').focus({ preventScroll: true }); $('#seg').scrollIntoView({ block: 'nearest' });
      });
      $('.op').focus({ preventScroll: true });
    });
  };
  const final = () => {
    const be = l.length - mals.length, clau = 'e-' + g.id;
    E.millor[clau] = Math.max(E.millor[clau] || 0, be); guarda();
    pinta(`${dalt()}<h1 lang="ca">${g.nom}</h1><div class="final"><div><p class="nota">${be}/${l.length}</p><p>${t('erdFi')}</p></div><div class="${be >= aprovat(l.length) ? '' : 'pend'}">${dibuix('ratpenat')}</div></div>
     <h2 style="margin-top:10px">${mals.length ? t('repas') : t('tot')}</h2>${mals.map(p => { const [a, m, z] = p[0].split('*'); return `<div class="repas"><p class="val" lang="ca">${esc(a)}<del>${esc(m)}</del> <ins>${esc(p[1])}</ins>${esc(z)}</p><p class="suau">${esc(dosT(p[3], p[4]))}</p></div>`; }).join('')}
     <div class="baix"><button class="boto" id="nou">${t('erd')}</button><button class="boto clar" id="altra">${t('altra')}</button></div>`);
    clic('#torna', inici); clic('#nou', errades); clic('#altra', () => caca(g));
  };
  mostra();
}
