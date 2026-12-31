'use strict';
/* Pantalla «Sobre la aplicación y privacidad». El que diu ha de ser veritat: si algun dia s'envien dades o es posen anuncis, canvia-la abans. */
const AVISOS = 'https://github.com/zored87-rgb/assaig-c1/issues';
Object.assign(TX.es, { infT: 'Sobre la aplicación y privacidad', infAvis: 'Avisar de un error', infAvisS: 'Se abre GitHub y hace falta una cuenta. Los mensajes son públicos: no pongas datos personales.',
  inf: ['Qué es', 'Assaig C1 es una práctica independiente para preparar el C1 de valenciano. No es una web de la JQCV ni tiene relación con ella. Aprobar aquí no garantiza aprobar el examen.',
    'Cómo se han hecho los textos', 'Los ejercicios son propios y se han escrito con ayuda de inteligencia artificial. Las dudas se han consultado en la gramática de la AVL, pero todavía no los ha revisado un profesor nativo. Puede haber errores: si algo no te cuadra, manda la norma de la AVL.',
    'Qué se guarda', 'Tus respuestas, tus textos y tus grabaciones se quedan en este dispositivo, dentro del navegador. A nosotros no nos llega nada. No hay cuentas, anuncios ni estadísticas. Para borrarlo todo, borra los datos de esta web en el navegador.',
    'Qué ven otros', 'La web está alojada en GitHub Pages, que puede registrar la dirección IP de las visitas por seguridad. El corrector de Softcatalà es una web ajena: solo recibe tu texto si lo pegas allí.',
    'Cuánto cuesta', 'Nada: todas las funciones son gratis. Si algún día ponemos anuncios, lo diremos aquí antes.'] });
Object.assign(TX.ru, { infT: 'О приложении и приватность', infAvis: 'Сообщить об ошибке', infAvisS: 'Откроется GitHub, там нужен аккаунт. Сообщения видны всем: не пишите личных данных.',
  inf: ['Что это', 'Assaig C1: независимая тренировка для подготовки к C1 по валенсийскому. Это не сайт JQCV, и он с ней не связан. Хороший результат здесь не гарантирует, что вы сдадите экзамен.',
    'Как сделаны тексты', 'Задания свои, написаны с помощью искусственного интеллекта. Спорные места сверялись с грамматикой AVL, но преподаватель-носитель их ещё не проверял. Возможны ошибки: если сомневаетесь, верьте норме AVL.',
    'Что сохраняется', 'Ответы, тексты и записи голоса остаются на этом устройстве, в браузере. К нам ничего не приходит. Нет аккаунтов, рекламы и статистики. Чтобы стереть всё, удалите данные этого сайта в браузере.',
    'Что видят другие', 'Сайт размещён на GitHub Pages: ради безопасности этот сервис может записывать IP-адреса посетителей. Проверка Softcatalà: чужой сайт, он получит текст, только если вы сами его туда вставите.',
    'Сколько стоит', 'Нисколько: все функции бесплатны. Если когда-нибудь появится реклама, мы сначала напишем об этом здесь.'] });

function info() {
  const x = t('inf');
  pinta(`${dalt()}<h1>${t('infT')}</h1>${x.map((s, i) => i % 2 ? `<p>${s}</p>` : `<h2>${s}</h2>`).join('')}
   <div class="baix"><a class="boto clar" id="avisa" href="${AVISOS}" target="_blank" rel="noopener">${t('infAvis')}</a><p class="suau">${t('infAvisS')}</p></div>`);
  clic('#torna', inici);
}
