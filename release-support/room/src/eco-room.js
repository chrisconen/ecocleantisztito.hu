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
  const ITEMS = /*ITEMS*/[];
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
      <img src="${base}nappali-3d-1280.webp?v=/*V1280*/" srcset="${base}nappali-3d-1280.webp?v=/*V1280*/ 1280w, ${base}nappali-3d-1920.webp?v=/*V1920*/ 1920w" sizes="(min-width: 1200px) 970px, (min-width: 760px) 94vw, 760px"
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
