/* ECO Clean 3D bútorválasztó (F26): a nappali képén kiválasztott bútor a meglévő kalkulátorba kerül.
 * Nincs saját ára és kosara: a kalkulátor gombjait nyomja, és az összegzőjéből olvas vissza. */
(() => {
  'use strict';
  const root = document.querySelector('[data-studio-configurator]'), main = root && root.querySelector('.med-config-main');
  const calc = root && root.ecoStudioConfigurator, api = window.EcoStudioConfig;
  if (!main || !calc || !api) return;
  const en = document.documentElement.lang === 'en', t = (hu, e) => en ? e : hu;
  const base = (root.dataset.assets || 'studio/assets').replace(/\/$/, '') + '/';
  // n: ennyi darab látszik a képen, ennyit tesz be az első kattintás
  const ITEMS = [{"id":"karpit_l_kanape","group":"sectional","hu":"L alakú kanapé","en":"L-shaped sofa","n":1,"x":800,"y":555,"d":"M428 449L438 483L438 491L450 492L453 495L452 532L470 532L477 527L686 527L688 542L687 584L714 585L724 588L835 588L836 590L859 590L862 593L863 588L867 586L871 567L874 563L891 491L890 415L874 414L877 394L865 389L757 389L753 391L744 389L502 390L498 395L496 412L470 419L433 436L433 445Z"},{"id":"karpit_parna","group":"pillow","hu":"Díszpárna","en":"Decorative cushion","n":4,"x":698,"y":439,"d":"M473 434L486 454L494 460L503 460L515 453L512 441L499 429L485 426L482 432ZM636 454L636 456L660 453L692 454L724 458L722 447L730 423L678 421L676 429L645 428L642 450ZM550 419L545 443L540 453L581 453L582 444L592 423ZM755 419L756 439L753 452L748 459L774 454L796 453L801 470L813 467L815 454L826 428L816 430L805 439L801 439L800 432L806 418Z"},{"id":"karpit_szofa","group":"sofa","hu":"Szófa (2 személyes)","en":"Sofa (2-seater)","n":1,"x":165,"y":561,"d":"M423 443L409 440L362 439L359 437L355 420L337 420L224 448L131 468L76 483L74 485L74 503L33 513L30 516L31 650L42 652L45 701L53 699L55 655L57 652L178 661L182 709L187 709L190 706L193 658L429 553L433 553L435 556L436 584L440 584L443 548L451 543L452 495L444 492L425 491Z"},{"id":"karpit_szofa_agy","group":"sofa","hu":"Szófa-ágy","en":"Sofa bed","n":1,"x":1702,"y":649,"d":"M1550 503L1546 510L1544 547L1515 543L1470 567L1469 628L1432 651L1426 660L1424 671L1425 705L1443 710L1435 751L1443 754L1447 753L1460 718L1467 716L1715 785L1721 788L1734 841L1749 846L1750 837L1745 796L1760 797L1774 776L1778 774L1779 769L1807 725L1854 734L1878 691L1878 608L1874 605L1840 598L1841 552L1834 543L1827 540L1559 500Z"},{"id":"karpit_puff","group":"pouf","hu":"Puff","en":"Pouf","n":1,"x":667,"y":650,"d":"M743 600L729 590L704 585L652 587L635 591L619 599L607 611L603 625L603 687L608 700L621 708L634 712L674 714L714 707L740 695L748 687L751 680L749 618Z"},{"id":"karpit_ebedlo_szek","group":"dining","hu":"Ebédlőszék","en":"Dining chair","n":4,"x":1243,"y":638,"d":"M1200 573L1201 585L1186 608L1182 627L1184 662L1189 675L1194 681L1189 779L1198 779L1209 690L1246 697L1278 696L1289 790L1293 793L1298 792L1297 754L1304 752L1300 687L1309 671L1309 644L1304 621L1289 596L1275 584L1244 579L1214 578L1213 573ZM1059 576L1045 575L1044 573L1001 573L1001 579L989 585L981 593L976 592L976 585L966 581L965 598L972 598L973 603L964 612L954 643L948 650L952 673L946 746L951 747L954 743L962 684L967 683L975 688L973 786L979 786L981 783L987 694L989 691L1036 691L1041 736L1046 737L1048 736L1047 688L1053 687L1065 774L1069 776L1073 774L1066 667L1070 661L1074 611L1069 590ZM1128 518L1218 518L1213 500L1200 476L1190 469L1181 467L1157 468L1155 475L1148 473L1135 494ZM954 518L1041 518L1037 503L1021 476L1012 469L995 466L979 468L968 475L961 489Z"},{"id":"karpit_irodai_szek","group":"office","hu":"Irodai szék","en":"Office chair","n":1,"x":1447,"y":469,"d":"M1459 376L1421 377L1418 383L1418 393L1410 395L1405 405L1400 460L1401 491L1407 495L1409 510L1415 520L1444 527L1441 534L1413 535L1413 539L1421 540L1422 537L1441 538L1443 542L1448 544L1448 551L1395 562L1388 576L1397 579L1398 566L1434 563L1435 568L1424 580L1423 587L1418 590L1418 595L1423 598L1428 597L1427 585L1443 571L1449 572L1449 581L1455 581L1456 567L1468 571L1469 567L1476 562L1476 559L1456 553L1454 544L1465 543L1467 539L1486 539L1493 543L1492 537L1469 536L1468 528L1504 524L1507 520L1509 501L1516 497L1495 467L1485 429L1483 403L1478 397L1468 394L1468 383L1465 378Z"},{"id":"karpit_barszek","group":"barstool","hu":"Bárszék","en":"Bar stool","n":3,"x":1274,"y":445,"d":"M1400 432L1339 433L1337 465L1316 466L1315 476L1319 476L1337 489L1340 486L1386 485L1391 487L1391 475L1380 472L1379 467L1396 463ZM1244 433L1244 465L1238 467L1238 484L1304 488L1303 468L1307 465L1308 433ZM1158 433L1158 464L1156 467L1181 466L1190 468L1197 472L1207 485L1215 487L1215 466L1219 463L1221 432Z"}];
  const money = n => n.toLocaleString(en ? 'en-GB' : 'hu-HU') + t(' Ft', ' HUF');
  const count = it => (calc.snapshot().items.find(i => i.id === it.id) || {count: 0}).count;
  const step = (it, delta) => {
    const card = root.querySelector(`[data-group="${it.group}"]`), variant = card.querySelector('[data-variant]');
    if (variant && variant.value !== it.id) { variant.value = it.id; variant.dispatchEvent(new Event('change', {bubbles: true})); }
    card.querySelector(`[data-delta="${delta}"]`).click();
  };
  const toggle = it => { const c = count(it); for (let i = c || it.n; i > 0; i--) step(it, c ? -1 : 1); };

  const box = document.createElement('section');
  box.className = 'eco-room';
  box.setAttribute('aria-labelledby', 'eco-room-title');
  box.innerHTML = `<div class="eco-room-head"><h3 id="eco-room-title">${t('Kattints arra, amit tisztíttatnál.', 'Click what you would like cleaned.')}</h3>
    <p>${t('A választásod azonnal megjelenik az összegzőben, onnan egy lépés a megrendelő.', 'Your choice appears in the summary straight away, one step from booking.')}</p></div>
    <div class="eco-room-scroll"><div class="eco-room-stage">
      <img src="${base}nappali-3d-1280.webp?v=f04994dc111b" srcset="${base}nappali-3d-1280.webp?v=f04994dc111b 1280w, ${base}nappali-3d-1920.webp?v=8762d41c773c 1920w" sizes="(min-width: 1200px) 970px, (min-width: 760px) 94vw, 760px"
        width="1920" height="960" loading="lazy" decoding="async" alt="${t('Világos nappali amerikai konyhával: L alakú kanapé párnákkal, szófa, kinyitott szófa-ágy, puff, ebédlőszékek, bárszékek és irodai szék – 3D látványkép', 'Bright living room with open kitchen: L-shaped sofa with cushions, sofa, opened sofa bed, pouf, dining chairs, bar stools and office chair – 3D rendering')}">
      <svg viewBox="0 0 1920 960" aria-hidden="true" focusable="false">${ITEMS.map((it, i) => `<path data-i="${i}" d="${it.d}"/>`).join('')}</svg>
      ${ITEMS.map((it, i) => `<button type="button" class="eco-room-pin${it.x > 1500 ? ' is-right' : it.x < 300 ? ' is-left' : ''}" data-i="${i}" aria-pressed="false" style="left:${(it.x / 19.2).toFixed(2)}%;top:${(it.y / 9.6).toFixed(2)}%"><b aria-hidden="true">+</b><span>${it.n > 1 ? it.n + ' × ' : ''}${t(it.hu, it.en)}<small>${money(it.price = api.catalog.find(p => p.id === it.id).price)}${t(' / db', ' each')}</small></span></button>`).join('')}
    </div></div>
    <p class="eco-room-swipe" aria-hidden="true">← ${t('Húzd oldalra a képet', 'Swipe the picture')} →</p>
    <div class="eco-room-bar"><p class="eco-room-empty">${t('Még nincs kiválasztott bútor.', 'Nothing selected yet.')}</p>
      ${ITEMS.map((it, i) => `<div class="eco-room-chip" data-i="${i}" hidden><span>${t(it.hu, it.en)}</span><button type="button" data-step="-1" aria-label="${t(it.hu + ': eggyel kevesebb', it.en + ': one less')}">−</button><output></output><button type="button" data-step="1" aria-label="${t(it.hu + ': eggyel több', it.en + ': one more')}">+</button></div>`).join('')}
      <button type="button" class="eco-room-total" hidden><span aria-live="polite"></span> · ${t('Összegző', 'Summary')} ↓</button></div>
    <p class="eco-room-more">${t('Más bútorod vagy matracod is van? Add hozzá a listából:', 'Other furniture or a mattress? Add it from the list:')}</p>`;
  main.prepend(box);

  const each = (sel, fn) => box.querySelectorAll(sel).forEach(el => fn(el, ITEMS[el.dataset.i]));
  const sync = () => {
    each('[data-i]', (el, it) => {
      const c = count(it);
      el.classList.toggle('is-on', c > 0);
      if (el.matches('.eco-room-pin')) { el.setAttribute('aria-pressed', String(c > 0)); el.firstChild.textContent = c || '+'; }
      if (el.matches('.eco-room-chip')) { el.hidden = !c; el.querySelector('output').textContent = c; }
    });
    const any = calc.snapshot().items.length > 0, total = box.querySelector('.eco-room-total');
    box.querySelector('.eco-room-empty').hidden = any;
    total.hidden = !any;
    total.firstChild.textContent = root.querySelector('.med-config-total').textContent;
  };
  // a listából vagy az összegzőből indított változás is visszajut a képre
  new MutationObserver(sync).observe(root.querySelector('.med-config-breakdown'), {childList: true});
  sync();

  box.addEventListener('click', e => {
    const el = e.target.closest('[data-i]'), it = el && ITEMS[el.dataset.i], btn = e.target.closest('[data-step]');
    if (btn) { step(it, btn.dataset.step); if (!count(it)) box.querySelector(`.eco-room-pin[data-i="${el.dataset.i}"]`).focus({preventScroll: true}); }
    else if (it && !el.matches('.eco-room-chip')) toggle(it);
    else if (e.target.closest('.eco-room-total')) root.querySelector('.med-config-summary').scrollIntoView({behavior: matchMedia('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth', block: 'start'});
  });
  // a bútor és a markere együtt emelkedik ki
  ['pointerover', 'pointerout', 'focusin', 'focusout'].forEach(type => box.addEventListener(type, e => {
    const el = e.target.closest('path,.eco-room-pin');
    if (el) box.querySelectorAll(`path[data-i="${el.dataset.i}"],.eco-room-pin[data-i="${el.dataset.i}"]`).forEach(x => x.classList.toggle('is-hot', /over|in$/.test(type)));
  }));
  const scroll = box.querySelector('.eco-room-scroll');
  scroll.scrollLeft = (scroll.scrollWidth - scroll.clientWidth) * .3; // mobilon a kanapé legyen középen
})();
