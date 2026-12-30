/* Online hívás: gomb a menüsorban és a főoldal tetején. Az asszisztens kódja csak koppintásra töltődik be. */
(() => {
  'use strict';
  if (window !== top || !document.documentElement.lang.startsWith('hu')) return;
  const itt = document.currentScript.src, cim = f => new URL(f, itt).href;
  const hivas = '<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true"><path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z"/></svg>';
  const gomb = (osztaly, tartalom) => { const b = document.createElement('button'); b.type = 'button'; b.className = osztaly; b.dataset.ecoHivas = ''; b.setAttribute('aria-haspopup', 'dialog'); b.innerHTML = hivas + tartalom; return b; };
  const stilus = document.createElement('style');
  stilus.textContent = `
.eco-hivas{display:inline-flex;align-items:center;justify-content:center;gap:8px;min-width:44px;min-height:44px;padding:0 16px;border:1px solid #00775c;border-radius:24px;background:#fff;color:#12382d;font:600 14px/1.2 inherit;font-family:inherit;white-space:nowrap;cursor:pointer;flex-shrink:0}
.eco-hivas:hover{background:#edf5ef}.eco-hivas svg{width:18px;height:18px;color:#00775c;flex-shrink:0}
.eco-hivas:focus-visible,.eco-hivas-hero:focus-visible{outline:3px solid #14b58d;outline-offset:2px}
@media(min-width:1025px) and (max-width:1500px),(max-width:479px){.eco-hivas{padding:0}.eco-hivas span{display:none}}
@media(max-width:1024px){.eco-hivas{margin-left:auto}}
.eco-hivas-hero{display:flex;align-items:center;gap:14px;width:100%;max-width:460px;margin:0 0 20px;padding:10px 18px 10px 10px;border:1px solid #b4d0b6;border-radius:40px;background:#edf5ef;color:#12382d;font-family:inherit;text-align:left;cursor:pointer}
.eco-hivas-hero:hover{border-color:#00775c}.eco-hivas-hero svg{width:46px;height:46px;padding:12px;border-radius:50%;background:#1b8a5f;color:#fff;flex-shrink:0;box-sizing:border-box}
.eco-hivas-hero b,.eco-hivas-hero small{display:block}.eco-hivas-hero b{font-size:16px}.eco-hivas-hero small{font-size:14px;color:#39594e}`;
  document.head.append(stilus);
  const sor = document.querySelector('.nav-container');
  if (sor) {
    const b = gomb('eco-hivas', '<span>Online hívás</span>');
    b.title = 'Online hívás a digitális asszisztenssel'; b.setAttribute('aria-label', b.title);
    const elott = sor.querySelector('.lang-switch, .nav-mobile-toggle');
    elott && elott.parentNode === sor ? elott.before(b) : sor.append(b);
  }
  document.querySelector('.hero .hero-subtitle')?.after(gomb('eco-hivas-hero', '<span><b>Inkább beszélnél? Hívj online</b><small>Ingyen, a böngésződből. A digitális asszisztensünk azonnal felveszi.</small></span>'));
  let kesz;
  const tolt = () => kesz ||= Promise.all([['link', { rel: 'stylesheet', href: cim('asszisztens.css?v=2') }], ['script', { src: cim('asszisztens.js?v=4') }]]
    .map(([tag, p]) => new Promise((ok, nem) => document.head.append(Object.assign(document.createElement(tag), p, { onload: ok, onerror: nem })))));
  document.addEventListener('click', e => {
    if (e.target.closest('[data-eco-hivas]')) tolt().then(() => window.ecoHivas()).catch(() => { kesz = null; location.href = 'tel:+36702408141'; });
  });
})();
