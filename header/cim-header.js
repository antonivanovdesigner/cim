/*
  ЦИМ · Общая шапка · v2
  Один файл: стили + разметка + поведение.

  Прототипы (GitHub / Vercel / Layero): страницы подключают его строкой
    тег script с атрибутами src="../header/cim-header.js" и defer
  Тильда: содержимое файла целиком, обёрнутое в тег script,
    → Настройки сайта → Ещё → «HTML-код для вставки внутрь head» (готовый вариант — header/tilda-head.html).

  Шапка: слева контекст страницы (дата, переключатель, жанр), по центру логотип → главная и название раздела → наверх,
  справа кнопка страницы и «Меню». Меню: пункты текущей страницы, разделы сайта, контакты — в пределах одного экрана.
*/
(function () {
  if (window.CIMHeader) return;

  /* ===== Настройки: правятся только здесь ===== */
  var SITE = {
    sections: [
      { t: 'Главная', h: '/' },
      { t: 'Бизнесу', h: '/business' },
      { t: 'Посетителям', h: '/gallery' },
      { t: 'Арт-консалтинг', h: '/artconsalting' },
      { t: 'Галереям', h: '/studio' },
      { t: 'Аукционы', h: '/auction' },
      { t: 'Артефакты', h: '/shop' },
      { t: 'Нейрохаб', h: '/neurohub' }
    ],
    // Подвал: общие колонки для всех страниц (у страниц с пунктами добавляется колонка «эта страница»)
    footer: [
      { t: 'Галерея', l: [['Экспозиция', '/gallery'], ['События', '/#afisha']] },
      { t: 'Клиентам', l: [['Бизнесу', '/business'], ['Частным клиентам', '/gallery'], ['Коллекционерам', '/artconsalting'], ['Галереям', '/studio']] },
      { t: 'Создаем', l: [['Аукционы', '/auction'], ['Нейрохаб', '/neurohub'], ['Магазин', '/shop']] },
      { t: 'Проекты', l: [['Inspiro', 'https://experience.inspiro.rest/'], ['Алтайбиорезерв', 'https://altaybiorezerv.ru/']] }
    ],
    contacts: { addr: 'Москва, ул. Волхонка, 15', phone: '+7 (495) 989-95-61', tel: '+74959899561', mail: 'info@artcentre.moscow' }
  };

  // Страницы сайта (адреса — как на artcentre.online)
  //   label  — название у логотипа;  meta — текст слева (если на странице нет своего);
  //   cta    — кнопка справа и внизу на телефоне;  anchors — пункты «На этой странице»
  //   cover  — картинка в раскрытом меню (иначе берётся первое фото первого экрана)
  var PAGES = {
    '/': {
      sticky: false,
      cover: 'https://static.tildacdn.com/tild3337-3663-4434-b266-656638316638/045-prostranstvo.jpg',
      cta: { t: 'Билеты', h: '/gallery' }
    },
    '/business': {
      label: 'Бизнесу',
      cta: { t: 'Частный просмотр', h: '#form' },
      anchors: [['Программы', '#products'], ['Поводы', '#occasions'], ['Залы', '#plan'], ['Гости', '#guests'], ['Частный просмотр', '#form']]
    },
    '/ny27': {
      label: 'Новогодняя ёлка',
      meta: '19, 20, 26, 27 декабря',
      cta: { t: 'Купить билет', h: 'https://artcentremoscow.timepad.ru/event/4323138/' },
      anchors: [['О программе', '#about'], ['Сюжет', '#story'], ['Чудеса', '#wonders'], ['Подарки', '#gifts'], ['Закрытый показ', '#private']]
    },
    '/concert_in_the_dark': {
      label: 'Концерт',
      meta: '2 декабря, 19:00',
      cta: { t: 'Купить билет', h: '#tickets' },
      anchors: [['О концерте', '#about'], ['Программа', '#program'], ['Место', '#venue'], ['Музыканты', '#artists'], ['Вопросы', '#faq']]
    },
    '/sad-serdtsa': {
      label: 'Опера',
      meta: 'Опера-мистерия',
      cta: { t: 'Запросить показ', h: '#book' },
      anchors: [['Об опере', '#opera'], ['Реликвии', '#relics'], ['Сюжет', '#acts'], ['Либретто', '#libretto'], ['Частный показ', '#private']]
    },
    '/gallery': { label: 'Галерея', cta: { t: 'Купить билет', h: '#visit' } },
    '/artconsalting': { label: 'Арт-консалтинг' },
    '/studio': { label: 'Галереям' },
    '/auction': { label: 'Аукционный дом' },
    '/neurohub': { label: 'Нейрохаб' },
    '/shop': { label: 'Артефакты' }
  };

  // Другие адреса тех же страниц: тестовые на Тильде и папки прототипов
  var ALIAS = {
    '/upd-business-test': '/business',
    '/concert': '/concert_in_the_dark',
    '/sad-serdtsa-test': '/sad-serdtsa',
    '/home': '/',
    '/home2': '/',
    '/auction-test': '/auction',
    '/shop-test': '/shop',
    '/gallery-test': '/gallery',
    '/artconsalting-test': '/artconsalting',
    '/new_business': '/business'
  };

  // На тестовом сервере (не artcentre.*) ссылки ведут в папки прототипов, остальные разделы — на живой сайт
  var LIVE = 'https://artcentre.online';
  var PROTO = { '/': '/home/', '/business': '/business/', '/concert_in_the_dark': '/concert/', '/sad-serdtsa': '/sad-serdtsa/', '/ny27': '/ny27/', '/gallery': '/gallery/', '/shop': '/shop/', '/auction': '/auction/', '/artconsalting': '/artconsalting/' };
  /* ===== конец настроек ===== */

  var LOGO_D = 'M576,577C575,577 575,544 575,294C575,99 575,12 575,11C576,9 580,9 581,11C582,12 582,100 582,294C582,544 582,577 581,577C579,578 577,578 576,577ZM75,567C75,567 75,564 76,562C79,553 78,548 70,530C56,499 53,486 52,467C52,457 53,455 54,449C57,439 60,432 67,423C74,414 84,405 86,405C89,405 90,407 100,431C110,454 113,466 114,480C114,489 114,491 112,499C109,514 104,528 94,544C85,558 75,571 75,567ZM142,567C142,567 143,565 143,563C146,556 146,549 141,537C128,508 124,499 122,486C120,480 120,477 120,467C120,456 120,454 121,449C124,439 127,433 135,423C140,417 145,411 150,408C155,403 155,403 165,426C171,439 173,446 173,448C173,450 172,451 163,455C158,457 156,458 156,458C155,457 153,453 152,449C147,435 143,424 142,423C141,422 140,423 139,424C136,428 135,434 135,441C135,450 136,455 151,501C155,512 158,524 159,527C160,529 160,532 161,532C162,534 166,527 167,519C168,513 167,500 165,492C164,488 164,486 164,485C165,484 178,477 180,477C181,477 181,478 181,487C180,501 176,516 168,533C162,544 152,559 145,566C144,568 142,569 142,567ZM10,565C10,564 9,503 9,292C9,24 9,21 11,20C11,20 17,19 25,19C35,19 37,19 38,20C39,21 39,31 39,72L40,122L45,124C56,130 65,138 72,147C76,153 80,159 82,165C84,168 85,170 85,170C86,170 87,168 89,164C92,156 95,153 99,147C107,138 115,131 126,125L132,122L132,71C132,25 132,21 133,20C135,19 159,19 161,20C162,21 162,24 162,207L162,393L160,394C159,394 153,395 146,394C136,394 133,394 133,393C132,393 132,342 132,261C132,142 132,129 131,129C129,128 121,134 116,139C111,145 107,154 105,162C101,177 101,175 101,288C100,346 100,393 100,394C99,395 76,395 73,394L71,394L71,289C70,196 70,183 69,176C67,157 63,147 54,138C50,134 42,128 40,129C39,129 39,155 39,346C39,543 39,563 38,564C37,565 35,565 24,565C15,565 11,565 10,565ZM194,565C194,565 193,497 193,415C193,270 193,266 195,265C195,265 211,265 238,265C274,265 280,265 281,266L283,267L283,290C283,302 282,313 282,313C282,314 279,314 272,314C254,315 242,319 233,326C228,331 226,335 225,342C221,357 228,372 242,379C245,381 250,382 252,383C258,384 269,385 276,385C279,385 281,386 282,386C283,387 283,563 282,565C281,565 271,565 238,565C214,565 194,565 194,565ZM312,564C312,563 311,493 311,338C312,138 312,113 313,112C313,112 317,111 320,111C340,111 352,108 361,100C365,95 368,91 370,84C371,78 371,30 370,28C369,27 368,27 359,28C349,30 341,32 335,35C330,38 324,43 324,45C324,46 327,50 330,54C337,64 341,71 342,74C342,77 341,80 337,86C332,92 328,96 326,96C325,95 311,77 308,71C306,67 306,64 308,58C309,50 313,44 319,38C325,32 330,28 340,25C350,21 357,20 379,20C398,19 399,19 400,21L401,22L401,292C401,561 401,562 400,563C399,565 398,565 386,565C375,565 373,565 372,564C371,563 371,552 371,451C371,389 371,338 370,338C370,337 368,339 365,343C352,364 345,388 342,421C342,426 341,458 341,497C341,548 341,564 341,565C340,565 336,565 326,565C314,565 313,565 312,564ZM251,557C253,557 253,555 253,474C253,397 253,392 252,391C251,391 248,389 245,388C239,386 233,382 229,378C223,373 223,364 223,466C223,538 224,557 224,558C226,558 250,558 251,557ZM95,532C96,531 97,529 97,527C101,517 100,500 94,479C91,466 79,434 75,426C73,419 67,429 67,441C67,444 68,449 68,451C69,456 75,475 81,492C88,514 91,523 92,527C93,533 94,534 95,532ZM345,356C353,346 356,343 363,336L371,327L371,216C371,154 371,104 371,103C371,100 371,100 364,106C360,109 350,114 345,116C344,116 342,117 342,118C341,119 341,358 342,359C343,360 343,359 345,356ZM226,323C227,323 229,321 231,320C235,316 242,313 247,311C249,310 251,309 252,308C252,307 253,303 253,291C253,274 253,274 251,273C250,272 247,272 238,272C231,272 225,272 225,273C223,273 223,274 223,299C223,323 223,324 225,324C225,324 226,324 226,323ZM194,249C193,248 193,21 194,20C195,20 199,19 208,19C220,19 221,19 222,21C223,22 223,23 223,56C223,85 223,91 224,91C225,91 227,89 229,88C234,84 239,81 245,78C253,74 253,78 253,48C253,25 253,21 254,20C255,19 280,19 282,20C283,21 283,25 283,50C283,73 282,79 282,80C281,80 277,81 271,81C260,81 256,82 248,84C229,90 220,106 224,126C227,137 235,145 248,149C255,151 265,153 275,153C279,153 281,153 282,153C283,155 283,247 282,249C281,250 280,250 268,250C258,250 254,250 253,249C253,249 253,238 253,204L253,159L251,158C250,157 248,156 246,156C241,154 233,150 229,147C223,142 223,137 223,196C223,242 223,249 222,249C220,250 195,250 194,249ZM83,115C81,114 75,104 72,99C71,95 71,95 72,91C73,87 79,78 84,73C88,70 89,70 93,77C98,84 100,89 100,93C100,96 99,97 96,102C92,108 85,116 84,116C84,116 83,116 83,115ZM82,61C80,59 76,53 73,48C72,44 71,42 71,39C71,36 76,29 82,23C88,16 88,16 93,23C100,34 101,39 99,44C97,50 86,63 84,63C83,63 82,62 82,61Z';

  var LOGO_MARK = LOGO_D.slice(LOGO_D.indexOf('M75,567'));

  var CSS = [
    'html.cimh-on{scroll-padding-top:96px}',
    'html.cimh-lock,html.cimh-lock body{overflow:hidden!important}',
    // старые шапки страниц скрыты, пока их код не удалён
    'html.cimh-on #hdr,html.cimh-on #menu,html.cimh-on #sticky,html.cimh-on .uc-menu-header{display:none!important}',
    '.cimh,.cimh *{box-sizing:border-box}',
    // общий подвал (колонки .fg)
    'html.cimh-on footer .fg.cimh-fg{display:grid!important;grid-template-columns:1.2fr repeat(var(--cimh-n,4),1fr)!important;column-gap:24px}',
    'html.cimh-on footer .fg.cimh-fg a[aria-current]{color:#f6f1ea}',
    '@media (max-width:1000px){html.cimh-on footer .fg.cimh-fg{grid-template-columns:1fr 1fr 1fr!important;row-gap:36px}}',
    '@media (max-width:820px){html.cimh-on footer .fg.cimh-fg{grid-template-columns:1fr 1fr!important}html.cimh-on footer .fg.cimh-fg>div:first-child{grid-column:auto}}',
    '.cimh{--ink:#1f1917;--ink2:#171211;--cream:#f6f1ea;--c2:rgba(246,241,234,.72);--c3:rgba(246,241,234,.5);--line:rgba(246,241,234,.12);--pad:clamp(20px,4.2vw,64px);--h:84px;--ease:cubic-bezier(.2,.7,.1,1);font-family:"Cygre","Helvetica Neue",Arial,sans-serif;font-weight:400;color:var(--cream);-webkit-font-smoothing:antialiased}',
    '.cimh :where(a){color:inherit;text-decoration:none}',
    '.cimh :where(ul){list-style:none;margin:0;padding:0}',
    '.cimh :where(button){font:inherit;color:inherit;background:none;border:0;padding:0;cursor:pointer}',
    '.cimh :focus-visible{outline:1px solid var(--cream);outline-offset:4px}',

    /* полоса */
    '.cimh-bar{position:fixed;left:0;right:0;top:0;height:var(--h);z-index:1000;display:grid;grid-template-columns:minmax(0,1fr) auto minmax(0,1fr);align-items:center;column-gap:24px;padding:0 var(--pad);transition:transform .6s var(--ease),height .5s var(--ease),background-color .45s ease,-webkit-backdrop-filter .45s,backdrop-filter .45s}',
    '.cimh-bar::before{content:"";position:absolute;left:0;right:0;top:0;bottom:-40px;background:linear-gradient(rgba(23,18,17,.42),rgba(23,18,17,0));pointer-events:none;z-index:-1;transition:opacity .45s}',
    '.cimh-bar::after{content:"";position:absolute;left:var(--pad);right:var(--pad);bottom:0;height:1px;background:var(--line);opacity:0;transition:opacity .45s}',
    '.cimh.is-solid .cimh-bar{background:rgba(23,18,17,.8);-webkit-backdrop-filter:blur(18px) saturate(1.1);backdrop-filter:blur(18px) saturate(1.1)}',
    '.cimh.is-solid .cimh-bar::before,.cimh.is-open .cimh-bar::before{opacity:0}',
    '.cimh.is-solid .cimh-bar::after{opacity:1}',
    '.cimh.is-open .cimh-bar{background:transparent;-webkit-backdrop-filter:none;backdrop-filter:none}',
    '.cimh.is-open .cimh-bar::after{opacity:0}',
    '.cimh.is-hidden .cimh-bar{transform:translateY(-100%)}',
    '.cimh{opacity:0;transition:opacity .3s ease}.cimh.is-ready{opacity:1}',

    /* слева — контекст страницы */
    '.cimh-left{grid-column:2;justify-self:center;display:flex;align-items:center;gap:28px;min-width:0;font-size:14px;line-height:20px;color:var(--c2);white-space:nowrap;transition:opacity .3s}',
    '.cimh-left .meta,.cimh-left .hd-l{font:inherit;font-size:14px;letter-spacing:0;text-transform:none;color:var(--c2)}',
    '.cimh-left .mode{display:flex;gap:28px}',
    '.cimh-left .mode button{font:inherit;font-size:14px;line-height:20px;letter-spacing:0;text-transform:none;font-weight:400;padding:6px 0;background:none;border:0;color:var(--c3);cursor:pointer;position:relative;transition:color .4s}',
    '.cimh-left .mode button:hover,.cimh-left .mode button[aria-pressed="true"]{color:var(--cream)}',
    '.cimh-left .mode button::after{content:"";position:absolute;left:0;right:0;bottom:2px;height:1px;background:currentColor;transform:scaleX(0);transform-origin:0 50%;transition:transform .6s var(--ease)}',
    '.cimh-left .mode button[aria-pressed="true"]::after{transform:scaleX(1)}',

    /* по центру — логотип и раздел */
    '.cimh-brand{grid-column:1;justify-self:start;display:flex;align-items:center;gap:18px}',
    '.cimh.is-home .cimh-left{display:none}',
    '.cimh-home{display:block;width:36px;height:51px;flex:none;transition:opacity .3s,width .5s var(--ease),height .5s var(--ease)}',
    '.cimh-home:hover{opacity:.72}',
    '.cimh-home svg{display:block;width:100%;height:100%}',
    '.cimh-home path{fill:currentColor}',
    '.cimh-label{font-size:17px;line-height:1;white-space:nowrap;transition:opacity .3s}',
    '.cimh-label:hover{opacity:.72}',

    /* справа */
    '.cimh-right{grid-column:3;justify-self:end;display:flex;align-items:center;gap:clamp(22px,2.4vw,36px)}',
    '.cimh-cta{position:relative;font-size:14px;line-height:20px;padding:6px 0;white-space:nowrap;transition:opacity .3s}',
    '.cimh-cta::after{content:"";position:absolute;left:0;right:0;bottom:2px;height:1px;background:currentColor;opacity:.45;transform-origin:0 50%;transition:opacity .4s}',
    '.cimh-cta:hover::after{opacity:1}',
    '.cimh-mbtn{display:inline-flex;align-items:center;gap:12px;font-size:14px;line-height:20px;padding:8px 0}',
    '.cimh-burger{position:relative;width:22px;height:8px}',
    '.cimh-burger::before,.cimh-burger::after{content:"";position:absolute;left:0;right:0;height:1px;background:currentColor;transition:transform .5s var(--ease),top .5s var(--ease)}',
    '.cimh-burger::before{top:0}.cimh-burger::after{top:7px}',
    '.cimh.is-open .cimh-burger::before{top:3.5px;transform:rotate(45deg)}',
    '.cimh.is-open .cimh-burger::after{top:3.5px;transform:rotate(-45deg)}',
    '.cimh.is-open .cimh-cta,.cimh.is-open .cimh-left{opacity:0;pointer-events:none}',

    /* меню — один экран */
    '.cimh-menu{position:fixed;inset:0;z-index:999;background:var(--ink2);overflow-y:auto;overscroll-behavior:contain;opacity:0;visibility:hidden;transition:opacity .5s var(--ease),visibility 0s linear .5s}',
    '.cimh.is-open .cimh-menu{opacity:1;visibility:visible;transition:opacity .5s var(--ease)}',
    '.cimh-mgrid{height:100%;min-height:520px;display:grid;grid-template-columns:minmax(0,.95fr) minmax(0,1.25fr) minmax(0,.7fr);grid-template-rows:minmax(0,1fr) auto;column-gap:clamp(32px,4.4vw,88px);row-gap:clamp(24px,4vh,44px);padding:calc(var(--h) + clamp(16px,4vh,40px)) var(--pad) clamp(24px,4.5vh,44px)}',
    '.cimh-mgrid.no-cover{grid-template-columns:minmax(0,1.6fr) minmax(0,1fr)}',
    '.cimh-mgrid.no-cover .cimh-mfoot{grid-column:1/-1}',
    '.cimh-cover{grid-row:1/3;position:relative;overflow:hidden;margin:0;background:#120e0d;clip-path:inset(100% 0 0 0);transition:clip-path 1.1s var(--ease)}',
    '.cimh.is-open .cimh-cover{clip-path:inset(0)}',
    '.cimh-cover img{position:absolute;inset:0;width:100%;height:100%;object-fit:cover;transform:scale(1.08);transition:transform 1.6s var(--ease)}',
    '.cimh.is-open .cimh-cover img{transform:none}',
    '.cimh-cover::after{content:"";position:absolute;inset:0;background:linear-gradient(to top,rgba(14,11,10,.72),rgba(14,11,10,0) 45%)}',
    '.cimh-cover figcaption{position:absolute;left:clamp(18px,2vw,28px);right:clamp(18px,2vw,28px);bottom:clamp(16px,2vw,26px);z-index:1;font-size:clamp(22px,2vw,30px);font-weight:300;line-height:1.1;letter-spacing:-.01em}',
    '.cimh-pagecol{display:flex;flex-direction:column;justify-content:flex-end;min-height:0}',
    '.cimh-mhead{margin:0 0 clamp(12px,2.4vh,22px);font-size:14px;font-weight:400;line-height:20px;color:var(--c3)}',
    '.cimh-big li{overflow:hidden}',
    '.cimh-big a{display:inline-block;font-weight:300;font-size:min(60px,3.8vw,6.8vh);white-space:nowrap;line-height:1.1;letter-spacing:-.02em;transition:opacity .35s}',
    '.cimh-big:hover a{opacity:.36}',
    '.cimh-big a:hover,.cimh-big a:focus-visible{opacity:1}',
    '.cimh-big a[aria-current]{text-decoration:underline;text-decoration-thickness:1px;text-underline-offset:.16em}',
    '.cimh-small a{display:inline-block;padding:min(6px,.7vh) 0;font-size:17px;line-height:1.35;color:var(--c2);transition:color .25s}',
    '.cimh-small a:hover,.cimh-small a[aria-current]{color:var(--cream)}',
    '.cimh-mfoot{grid-column:2/-1;display:flex;justify-content:space-between;align-items:flex-end;gap:24px 48px;flex-wrap:wrap;padding-top:clamp(18px,3vh,28px);border-top:1px solid var(--line);font-size:14px;line-height:22px;color:var(--c2)}',
    '.cimh-mfoot p{margin:0;display:flex;gap:8px 32px;flex-wrap:wrap}',
    '.cimh-mfoot a:hover{color:var(--cream)}',
    '.cimh-mcta{font-size:17px;color:var(--cream);position:relative;padding:4px 0}',
    '.cimh-mcta::after{content:"";position:absolute;left:0;right:0;bottom:0;height:1px;background:currentColor;opacity:.45}',
    '.cimh-small li,.cimh-menu .cimh-fade{opacity:0;transform:translateY(12px);transition:opacity .45s ease,transform .8s var(--ease)}',
    '.cimh.is-open .cimh-small li,.cimh.is-open .cimh-menu .cimh-fade{opacity:1;transform:none;transition-delay:calc(var(--i,0) * 35ms + 200ms)}',
    '.cimh-big a{transform:translateY(105%);transition:transform 1.1s var(--ease),opacity .35s}',
    '.cimh.is-open .cimh-big a{transform:none;transition-delay:calc(var(--i,0) * 55ms + 150ms),0s}',

    /* кнопка внизу на телефоне */
    '.cimh-sticky{display:none}',

    '@media (max-width:960px){',
    '.cimh{--h:64px}',
    '.cimh-bar{grid-template-columns:auto minmax(0,1fr)}',
    '.cimh-right{grid-column:2}',
    '.cimh-brand,.cimh.is-home .cimh-brand{grid-column:1}',
    '.cimh-left,.cimh-right .cimh-cta{display:none}',
    '.cimh-brand{justify-self:start}',
    '.cimh-home{width:29px;height:41px}',
    '.cimh-label{font-size:16px}',
    '.cimh-mgrid,.cimh-mgrid.no-cover{height:auto;min-height:100%;grid-template-columns:1fr;grid-template-rows:none;row-gap:36px;padding-top:calc(var(--h) + 28px)}',
    '.cimh-cover{display:none}',
    '.cimh-mfoot{grid-column:1}',
    '.cimh-big a{font-size:clamp(32px,9vw,44px)}',
    '.cimh-mfoot{flex-direction:column;align-items:flex-start}',
    '.cimh-mfoot p{flex-direction:column;gap:4px}',
    '.cimh-sticky{display:block;position:fixed;left:0;right:0;bottom:0;z-index:998;padding:12px var(--pad) calc(12px + env(safe-area-inset-bottom));background:linear-gradient(rgba(23,18,17,0),rgba(23,18,17,.7) 40%);transform:translateY(100%);transition:transform .55s var(--ease)}',
    '.cimh.show-sticky .cimh-sticky{transform:none}',
    '.cimh.is-open .cimh-sticky{transform:translateY(100%)}',
    '.cimh-sticky a{display:flex;align-items:center;justify-content:center;height:52px;background:var(--cream);color:var(--ink);font-size:15px}',
    '}',
    '@media (prefers-reduced-motion:reduce){.cimh *,.cimh *::before,.cimh *::after{transition-duration:.01ms!important;transition-delay:0s!important}}'
  ].join('\n');

  var root, state = {}, proto = false;

  function norm(p) { p = String(p || '/').split(/[?#]/)[0].replace(/\/index\.html$/, '').replace(/\/+$/, ''); return p || '/'; }
  function esc(s) { return String(s).replace(/[&<>"]/g, function (c) { return { '&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;' }[c]; }); }
  function ext(h) { return /^https?:\/\//.test(h); }
  function url(h) {
    if (!proto || ext(h) || h.charAt(0) !== '/') return h;
    var k = ALIAS[h] || h;
    return PROTO[k] || (LIVE + h);
  }
  function href(h) { var u = url(h); return 'href="' + esc(u) + '"' + (ext(u) ? ' target="_blank" rel="noopener"' : ''); }
  function cur(h, key) { return !ext(h) && h.charAt(0) === '/' && (ALIAS[h] || h) === key; }
  function ac(h, key) { return cur(h, key) ? ' aria-current="page"' : ''; }

  function conf(path) {
    var key = ALIAS[path] || path; if (!PAGES[key] && !document.querySelector('[data-cim-page]')) key = '/'; var p = PAGES[key] || {};
    var c = { key: key, cover: p.cover || null, label: p.label || null, meta: p.meta || null, cta: p.cta || null, sticky: p.sticky,
      anchors: (p.anchors || []).map(function (a) { return { t: a[0], h: a[1] }; }) };
    var el = document.querySelector('[data-cim-page]');
    if (el) {
      if ('label' in el.dataset) c.label = el.dataset.label || null;
      if ('meta' in el.dataset) c.meta = el.dataset.meta || null;
      if ('ctaText' in el.dataset) c.cta = el.dataset.ctaText ? { t: el.dataset.ctaText, h: el.dataset.ctaHref || '#' } : null;
    }
    var auto = [].slice.call(document.querySelectorAll('[data-nav][id]'));
    if (auto.length) c.anchors = auto.map(function (n) { return { t: n.getAttribute('data-nav'), h: '#' + n.id }; });
    if (!window.CIMH_DEMO) c.anchors = c.anchors.filter(function (a) { return document.getElementById(a.h.slice(1)); });
    return c;
  }

  function coverSrc(c) {
    var el = document.querySelector('[data-cim-cover]');
    if (el) return el.getAttribute('data-cim-cover');
    if (c && c.cover) return c.cover;
    var im = [].slice.call(document.querySelectorAll('#hero img, .hero img, header + section img, main section:first-of-type img')).filter(function (x) { var u = x.currentSrc || x.src; return !/\.(png|svg)(\?|$)/i.test(u) && !/kinescopecdn\.net\/.*\/posters\//.test(u); })[0];
    if (im) return im.currentSrc || im.src;
    var v = document.querySelector('#hero video[poster], .hero video[poster]');
    return v && !/kinescopecdn\.net\/.*\/posters\//.test(v.poster) ? v.poster : null;
  }

  function render(path) {
    var c = conf(path), k = c.key, i = 0, C = SITE.contacts, isHome = k === '/', cover = coverSrc(c);
    var isAnchor = c.cta && c.cta.h.charAt(0) === '#';
    var ctaAttr = c.cta ? href(c.cta.h) + (isAnchor ? ' data-cimh-anchor' : '') : '';

    // большой список: пункты страницы, на главной и страницах без пунктов — разделы сайта
    var pageFirst = c.anchors.length > 0;
    var bigItems = pageFirst ? c.anchors.map(function (a) { return '<a ' + href(a.h) + ' data-cimh-anchor>' + esc(a.t) + '</a>'; })
                             : SITE.sections.map(function (s) { return '<a ' + href(s.h) + ac(s.h, k) + '>' + esc(s.t) + '</a>'; });
    var big = bigItems.map(function (a) { return '<li style="--i:' + (i++) + '">' + a + '</li>'; }).join('');
    var small = pageFirst ? SITE.sections.map(function (s) { return '<li style="--i:' + (i++) + '"><a ' + href(s.h) + ac(s.h, k) + '>' + esc(s.t) + '</a></li>'; }).join('') : '';

    var html =
      '<div class="cimh-bar">' +
        '<div class="cimh-brand">' +
          '<a class="cimh-home" ' + href('/') + ' aria-label="Центр Искусств Москва — на главную"><svg viewBox="0 0 412 586" aria-hidden="true"><path fill-rule="evenodd" d="' + LOGO_MARK + '"/></svg></a>' +
          (c.label ? '<a class="cimh-label" href="#top" data-cimh-anchor aria-label="' + esc(c.label) + ' — в начало страницы">' + esc(c.label) + '</a>' : '') +
        '</div>' +
        '<div class="cimh-left">' + (c.meta ? '<span class="meta">' + esc(c.meta) + '</span>' : '') + '</div>' +
        '<div class="cimh-right">' +
          (c.cta ? '<a class="cimh-cta" ' + ctaAttr + '>' + esc(c.cta.t) + '</a>' : '') +
          '<button class="cimh-mbtn" type="button" aria-expanded="false" aria-controls="cimh-menu"><span class="cimh-mtxt">Меню</span><i class="cimh-burger" aria-hidden="true"></i></button>' +
        '</div>' +
      '</div>' +
      '<div class="cimh-menu" id="cimh-menu" role="dialog" aria-modal="true" aria-label="Меню"><div class="cimh-mgrid' + (cover ? '' : ' no-cover') + '">' +
        (cover ? '<figure class="cimh-cover"><img src="' + esc(cover) + '" alt="" loading="lazy" decoding="async"></figure>' : '') +
        '<div class="cimh-pagecol"><h3 class="cimh-mhead cimh-fade">' + (pageFirst ? 'На этой странице' : 'Разделы') + '</h3><ul class="cimh-big">' + big + '</ul></div>' +
        (small ? '<div class="cimh-pagecol"><h3 class="cimh-mhead cimh-fade">Разделы</h3><ul class="cimh-small">' + small + '</ul></div>' : '<div></div>') +
        '<div class="cimh-mfoot cimh-fade" style="--i:' + (i++) + '">' +
          '<p><span>' + esc(C.addr) + '</span><a href="tel:' + esc(C.tel) + '">' + esc(C.phone) + '</a><a href="mailto:' + esc(C.mail) + '">' + esc(C.mail) + '</a></p>' +
          (c.cta ? '<a class="cimh-mcta" ' + ctaAttr + '>' + esc(c.cta.t) + '</a>' : '') +
        '</div>' +
      '</div></div>' +
      (c.cta && c.sticky !== false ? '<div class="cimh-sticky"><a ' + ctaAttr + '>' + esc(c.cta.t) + '</a></div>' : '');

    root = document.createElement('div');
    root.className = 'cimh' + (isHome ? ' is-home' : '');
    root.id = 'cimh';
    root.innerHTML = html;

    // свой контекст страницы слева (переключатель «компании / агентства», дата) переносится из старой шапки вместе с обработчиками
    var left = root.querySelector('.cimh-left');
    var own = document.querySelector('#hdr .mode');
    if (own) { left.innerHTML = ''; left.appendChild(own); }

    document.body.insertBefore(root, document.body.firstChild);
    footer(c);
    document.documentElement.classList.add('cimh-on');
    requestAnimationFrame(function () { root.classList.add('is-ready'); });
  }

  // Подвал: колонки .fg во всех подвалах страниц приводятся к общему виду (контакты, эта страница, разделы сайта, проекты)
  function footer(c) {
    var fg = document.querySelector('footer#footer .fg');
    if (!fg) return;
    var C = SITE.contacts, k = c.key;
    function fl(t, h) {
      if (k === '/' && h.indexOf('/#') === 0) h = h.slice(1);
      return '<a ' + href(h) + ac(h, k) + '>' + esc(t) + '</a>';
    }
    var cols = ['<div><span class="meta">Почта</span><a href="mailto:' + esc(C.mail) + '">' + esc(C.mail) + '</a>' +
      '<span class="meta" style="margin-top:22px">Справочный центр</span><a href="tel:' + esc(C.tel) + '">' + esc(C.phone.replace(/-/g, ' ')) + '</a></div>'];
    var own = c.anchors.slice(0, 5);
    if (own.length && c.label) {
      if (c.cta && !own.some(function (a) { return a.h === c.cta.h; })) own.push(c.cta);
      cols.push('<div><span class="meta">' + esc(c.label) + '</span>' + own.map(function (a) {
        return '<a ' + href(a.h) + (a.h.charAt(0) === '#' ? ' data-cimh-anchor' : '') + '>' + esc(a.t) + '</a>';
      }).join('') + '</div>');
    }
    SITE.footer.forEach(function (g) { cols.push('<div><span class="meta">' + esc(g.t) + '</span>' + g.l.map(function (x) { return fl(x[0], x[1]); }).join('') + '</div>'); });
    fg.innerHTML = cols.join('');
    fg.classList.add('cimh-fg');
    fg.style.setProperty('--cimh-n', cols.length - 1);
    var f = fg.closest('footer');
    f.addEventListener('click', function (e) {
      var a = e.target.closest('[data-cimh-anchor]'); if (!a) return;
      var t = document.getElementById(a.getAttribute('href').slice(1)); if (!t) return;
      e.preventDefault(); t.scrollIntoView({ behavior: 'smooth', block: 'start' });
    });
  }

  function bind() {
    var mbtn = root.querySelector('.cimh-mbtn'), mtxt = root.querySelector('.cimh-mtxt'), menu = root.querySelector('.cimh-menu');
    var lastY = window.scrollY, ticking = false, footerIn = false;

    function setOpen(v) {
      state.open = v;
      root.classList.toggle('is-open', v);
      document.documentElement.classList.toggle('cimh-lock', v);
      mbtn.setAttribute('aria-expanded', v);
      mtxt.textContent = v ? 'Закрыть' : 'Меню';
      if (v) { root.classList.remove('is-hidden'); setTimeout(function () { var f = menu.querySelector('a'); if (f) f.focus({ preventScroll: true }); }, 60); }
      else mbtn.focus({ preventScroll: true });
    }
    mbtn.addEventListener('click', function () { setOpen(!state.open); });

    document.addEventListener('keydown', function (e) {
      if (!state.open) return;
      if (e.key === 'Escape') setOpen(false);
      if (e.key === 'Tab') {
        var f = [mbtn].concat([].slice.call(menu.querySelectorAll('a')));
        var first = f[0], last = f[f.length - 1];
        if (e.shiftKey && document.activeElement === first) { e.preventDefault(); last.focus(); }
        else if (!e.shiftKey && document.activeElement === last) { e.preventDefault(); first.focus(); }
      }
    });

    root.addEventListener('click', function (e) {
      var a = e.target.closest('[data-cimh-anchor]');
      if (!a) return;
      var id = a.getAttribute('href').slice(1);
      var t = id && document.getElementById(id);
      e.preventDefault();
      if (state.open) setOpen(false);
      setTimeout(function () {
        if (t && id !== 'top') t.scrollIntoView({ behavior: 'smooth', block: 'start' });
        else window.scrollTo({ top: 0, behavior: 'smooth' });
        if (t && id !== 'top' && history.replaceState) history.replaceState(null, '', '#' + id);
      }, 30);
    });

    function onScroll() {
      var y = window.scrollY, dy = y - lastY;
      root.classList.toggle('is-solid', y > 24);
      if (!state.open) {
        if (dy > 6 && y > 320) root.classList.add('is-hidden');
        else if (dy < -6 || y < 120) root.classList.remove('is-hidden');
      }
      root.classList.toggle('show-sticky', y > window.innerHeight * 0.6 && !footerIn);
      lastY = y; ticking = false;
    }
    window.addEventListener('scroll', function () { if (!ticking) { ticking = true; requestAnimationFrame(onScroll); } }, { passive: true });
    onScroll();

    var footer = document.querySelector('footer, #t-footer');
    if (footer && 'IntersectionObserver' in window) {
      new IntersectionObserver(function (en) { footerIn = en[0].isIntersecting; onScroll(); }).observe(footer);
    }
  }

  function init(path) {
    var old = document.getElementById('cimh');
    if (old) old.remove();
    document.documentElement.classList.remove('cimh-lock');
    state = {};
    render(norm(path || location.pathname));
    bind();
  }

  window.CIMHeader = { init: init, SITE: SITE, PAGES: PAGES };

  // стили и скрытие старой шапки — сразу при загрузке скрипта, чтобы шапка не мелькала и не ждала остальной страницы
  function injectCss() {
    if (document.getElementById('cimh-css')) return;
    var st = document.createElement('style'); st.id = 'cimh-css'; st.textContent = CSS; (document.head || document.documentElement).appendChild(st);
  }
  if (!window.CIMH_DEMO) { injectCss(); document.documentElement.classList.add('cimh-on'); }

  function start() {
    if (document.querySelector('.t-records[data-tilda-mode="edit"]')) { // редактор Тильды: ничего не трогаем
      document.documentElement.classList.remove('cimh-on'); var cs = document.getElementById('cimh-css'); if (cs) cs.remove(); return;
    }
    injectCss();
    if (window.CIMH_DEMO) return;
    proto = !/(^|\.)artcentre\.(online|moscow)$/.test(location.hostname) && !/\.tilda\.ws$/.test(location.hostname);
    init();
  }
  if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', start);
  else start();
})();
