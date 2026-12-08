/* ECO Clean 3D bútorválasztó (F26): a nappali képén kiválasztott bútor a meglévő kalkulátorba kerül.
 * Nincs saját ára és kosara: a kalkulátor gombjait nyomja, és az összegzőjéből olvas vissza. */
(() => {
  'use strict';
  const root = document.querySelector('[data-studio-configurator]'), main = root && root.querySelector('.med-config-main');
  const calc = root && root.ecoStudioConfigurator, api = window.EcoStudioConfig;
  if (!main || !calc || !api) return;
  const en = document.documentElement.lang === 'en', t = (hu, e) => en ? e : hu;
  const base = (root.dataset.assets || 'studio/assets').replace(/\/$/, '') + '/';
  // n: ennyi darab látszik a képen, ennyit tesz be az első kattintás; extra: a bútor kiegészítője (az L-kanapé ágyrésze);
  // swap: ugyanannak a bútornak a másik tétele (szófa vagy szófa-ágy), a kettő egymást váltja
  const ITEMS = [{"id":"karpit_l_kanape","group":"sectional","hu":"L alakú kanapé","en":"L-shaped sofa","n":1,"x":800,"y":555,"d":"M428 449L430 456L464 458L469 461L470 495L592 496L597 494L606 496L708 496L708 503L687 528L687 584L714 585L724 588L835 588L836 590L859 590L862 593L863 588L867 586L871 567L874 563L891 491L890 415L874 414L877 394L865 389L757 389L753 391L744 389L502 390L498 395L496 412L470 419L433 436L433 445Z"},{"id":"karpit_l_kanape","group":"sectional","hu":"L-kanapé kihúzható ágyrésze","en":"L-shaped sofa pull-out bed","n":1,"x":604,"y":514,"d":"M710 497L470 496L470 532L516 532L545 527L582 527L601 532L686 532L687 526Z","extra":"agyazhato"},{"id":"karpit_parna","group":"pillow","hu":"Díszpárna","en":"Decorative cushion","n":4,"x":698,"y":439,"d":"M473 434L486 454L494 460L503 460L515 453L512 441L499 429L485 426L482 432ZM636 454L636 456L660 453L692 454L724 458L722 447L730 423L678 421L676 429L645 428L642 450ZM550 419L545 443L540 453L581 453L582 444L592 423ZM755 419L756 439L753 452L748 459L774 454L796 453L801 470L813 467L815 454L826 428L816 430L805 439L801 439L800 432L806 418Z"},{"id":"karpit_szofa","group":"sofa","hu":"Szófa (2 személyes)","en":"Sofa (2-seater)","n":1,"x":265,"y":505,"d":"M468 461L454 458L351 451L349 442L342 441L293 458L226 466L189 481L165 487L92 495L88 497L88 511L70 517L58 517L34 523L30 531L29 557L30 681L37 684L167 705L176 705L204 693L209 693L210 638L444 553L469 554Z","swap":"karpit_szofa_agy"},{"id":"karpit_szofa_agy","group":"sofa","hu":"Kinyitható szófa-ágy","en":"Pull-out sofa bed","n":1,"x":372,"y":606,"d":"M470 556L444 554L210 639L210 691L230 695L243 693L469 597Z","swap":"karpit_szofa"},{"id":"karpit_puff","group":"pouf","hu":"Puff","en":"Pouf","n":1,"x":667,"y":650,"d":"M743 600L729 590L704 585L652 587L635 591L619 599L607 611L603 625L603 687L608 700L621 708L634 712L674 714L714 707L740 695L748 687L751 680L749 618Z"},{"id":"karpit_ebedlo_szek","group":"dining","hu":"Ebédlőszék","en":"Dining chair","n":4,"x":1243,"y":638,"d":"M1200 573L1201 585L1186 608L1182 627L1184 662L1189 675L1194 681L1189 779L1198 779L1209 690L1246 697L1278 696L1289 790L1293 793L1298 792L1297 754L1304 752L1300 687L1309 671L1309 644L1304 621L1289 596L1275 584L1244 579L1214 578L1213 573ZM1059 576L1045 575L1044 573L1001 573L1001 579L989 585L981 593L976 592L976 585L966 581L965 598L972 598L973 603L964 612L954 643L948 650L952 673L946 746L951 747L954 743L962 684L967 683L975 688L973 786L979 786L981 783L987 694L989 691L1036 691L1041 736L1046 737L1048 736L1047 688L1053 687L1065 774L1069 776L1073 774L1066 667L1070 661L1074 611L1069 590ZM1128 518L1218 518L1213 500L1200 476L1190 469L1181 467L1157 468L1155 475L1148 473L1135 494ZM954 518L1041 518L1037 503L1021 476L1012 469L995 466L979 468L968 475L961 489Z"},{"id":"karpit_irodai_szek","group":"office","hu":"Irodai szék","en":"Office chair","n":1,"x":1594,"y":533,"d":"M1550 405L1547 407L1545 414L1542 467L1560 558L1566 566L1624 581L1623 586L1611 587L1609 601L1615 604L1614 610L1555 616L1555 622L1548 626L1551 633L1560 631L1560 620L1590 621L1589 626L1567 638L1566 648L1564 649L1565 659L1574 659L1574 651L1571 648L1572 643L1611 626L1616 627L1616 644L1623 645L1623 636L1630 635L1653 659L1651 665L1652 675L1661 676L1661 667L1658 665L1658 655L1641 634L1642 629L1688 642L1690 644L1688 649L1689 658L1700 659L1700 652L1695 648L1694 639L1624 611L1627 602L1644 600L1656 595L1658 591L1661 591L1663 583L1679 578L1688 570L1693 533L1620 504L1612 494L1595 462L1592 430L1589 426L1580 422L1577 405L1573 402Z"},{"id":"karpit_barszek","group":"barstool","hu":"Bárszék","en":"Bar stool","n":3,"x":1274,"y":445,"d":"M1400 432L1339 433L1337 465L1316 466L1315 476L1319 476L1337 489L1340 486L1386 485L1391 487L1391 475L1380 472L1379 467L1396 463ZM1244 433L1244 465L1238 467L1238 484L1304 488L1303 468L1307 465L1308 433ZM1158 433L1158 464L1156 467L1181 466L1190 468L1197 472L1207 485L1215 487L1215 466L1219 463L1221 432Z"}];
  const money = n => n.toLocaleString(en ? 'en-GB' : 'hu-HU') + t(' Ft', ' HUF');
  const count = it => { const i = calc.snapshot().items.find(i => i.id === it.id); return i && (!it.extra || i.upsells.includes(it.extra)) ? i.count : 0; };
  const step = (it, delta) => {
    const card = root.querySelector(`[data-group="${it.group}"]`), variant = card.querySelector('[data-variant]');
    if (variant && variant.value !== it.id) { variant.value = it.id; variant.dispatchEvent(new Event('change', {bubbles: true})); }
    card.querySelector(it.extra ? `[data-item-extra="${it.extra}"]` : `[data-delta="${delta}"]`).click();
  };
  const toggle = it => {
    const c = count(it), other = ITEMS.find(x => x.id === it.swap), sofa = {id: it.id, group: it.group};
    if (!c && other && count(other)) step(other, -1);
    if (it.extra && !count(sofa)) step(sofa, 1);
    for (let i = it.extra ? 1 : c || it.n; i > 0; i--) step(it, c ? -1 : 1);
  };
  const price = it => { const p = api.catalog.find(p => p.id === it.id); return it.extra ? '+' + money(p.agyazhatoPrice) : money(p.price) + t(' / db', ' each'); };

  const box = document.createElement('section');
  box.className = 'eco-room';
  box.setAttribute('aria-labelledby', 'eco-room-title');
  box.innerHTML = `<div class="eco-room-head"><h3 id="eco-room-title">${t('Kattints arra, amit tisztíttatnál.', 'Click what you would like cleaned.')}</h3>
    <p>${t('A választásod azonnal megjelenik az összegzőben, onnan egy lépés a megrendelő.', 'Your choice appears in the summary straight away, one step from booking.')}</p></div>
    <div class="eco-room-scroll"><div class="eco-room-stage">
      <img src="${base}nappali-3d-1280.webp?v=c61286bb518f" srcset="${base}nappali-3d-1280.webp?v=c61286bb518f 1280w, ${base}nappali-3d-1920.webp?v=831ed39bac46 1920w" sizes="(min-width: 1200px) 970px, (min-width: 760px) 94vw, 760px"
        width="1920" height="960" loading="lazy" decoding="async" alt="${t('Világos nappali amerikai konyhával: L alakú kanapé párnákkal és kihúzható ágyrésszel, kinyitható szófa, puff, ebédlőszékek, bárszékek és irodai szék – 3D látványkép', 'Bright living room with open kitchen: L-shaped sofa with cushions and a pull-out bed, pull-out sofa, pouf, dining chairs, bar stools and office chair – 3D rendering')}">
      <svg viewBox="0 0 1920 960" aria-hidden="true" focusable="false">${ITEMS.map((it, i) => `<path data-i="${i}" d="${it.d}"/>`).join('')}</svg>
      ${ITEMS.map((it, i) => `<button type="button" class="eco-room-pin${it.x > 1500 ? ' is-right' : it.x < 300 ? ' is-left' : ''}" data-i="${i}" aria-pressed="false" style="left:${(it.x / 19.2).toFixed(2)}%;top:${(it.y / 9.6).toFixed(2)}%"><b aria-hidden="true">+</b><span>${it.n > 1 ? it.n + ' × ' : ''}${t(it.hu, it.en)}<small>${price(it)}</small></span></button>`).join('')}
    </div></div>
    <p class="eco-room-swipe" aria-hidden="true">← ${t('Húzd oldalra a képet', 'Swipe the picture')} →</p>
    <div class="eco-room-bar"><p class="eco-room-empty">${t('Még nincs kiválasztott bútor.', 'Nothing selected yet.')}</p>
      ${ITEMS.map((it, i) => `<div class="eco-room-chip" data-i="${i}" hidden><span>${t(it.hu, it.en)}</span><button type="button" data-step="-1" aria-label="${it.extra ? t(it.hu + ': eltávolítás', it.en + ': remove') : t(it.hu + ': eggyel kevesebb', it.en + ': one less')}">−</button><output></output>${it.extra ? '' : `<button type="button" data-step="1" aria-label="${t(it.hu + ': eggyel több', it.en + ': one more')}">+</button>`}</div>`).join('')}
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
