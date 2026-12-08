/* ECO Clean helyi réteg (2026-12): előtte-utána csúszka, település/irányítószám → kiszállási díj + legközelebbi szabad nap.
 * Csak olvas: a szabad napokat ugyanabból a végpontból kéri, amit a megrendelő naptár is használ; foglalást nem ír. */
(() => {
  'use strict';
  const reduce = window.matchMedia && matchMedia('(prefers-reduced-motion: reduce)').matches;

  /* 1. Előtte–utána csúszka */
  document.querySelectorAll('.eco-ba').forEach(box => {
    const range = box.querySelector('.eco-ba-range');
    if (!range) return;
    let touched = false;
    const set = v => box.style.setProperty('--pos', v + '%');
    range.addEventListener('input', () => { touched = true; set(range.value); });
    if (reduce || !('IntersectionObserver' in window)) return;
    const io = new IntersectionObserver(entries => {
      if (!entries[0].isIntersecting) return;
      io.disconnect();
      const frames = [50, 78, 22, 50], start = performance.now(), step = 700;
      const tick = now => {
        if (touched) return;
        const t = (now - start) / step, i = Math.floor(t);
        if (i >= frames.length - 1) { set(50); range.value = 50; return; }
        const k = t - i, e = k < .5 ? 2 * k * k : 1 - Math.pow(-2 * k + 2, 2) / 2;
        const v = frames[i] + (frames[i + 1] - frames[i]) * e;
        set(v.toFixed(1)); range.value = Math.round(v);
        requestAnimationFrame(tick);
      };
      setTimeout(() => requestAnimationFrame(tick), 600);
    }, {threshold: .6});
    io.observe(box);
  });

  /* 2. Település / irányítószám → kiszállás + szabad nap */
  const form = document.querySelector('form[data-eco-zip]');
  if (!form) return;
  const input = form.querySelector('input'), out = form.querySelector('.eco-zip-out'), list = document.getElementById(input.getAttribute('list'));
  const city = form.dataset.city, booking = form.dataset.booking === '1';
  const PHONE = '<a href="tel:+36702408141">06 70 240 8141</a>';
  const ZONES = {belvaros: 3500, kulso: 4000, '20km': 4500, '40km': 5500};
  const money = n => String(n).replace(/\B(?=(\d{3})+(?!\d))/g, '\u00a0') + '\u00a0Ft';
  const esc = s => String(s).replace(/[&<>"']/g, c => ({'&': '&amp;', '<': '&lt;', '>': '&gt;', '"': '&quot;', "'": '&#39;'})[c]);
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[̀-ͯ]/g, '').replace(/[^a-z0-9]/g, '');
  let data = null, loading = null;
  const load = () => loading || (loading = fetch(form.dataset.src).then(r => { if (!r.ok) throw Error('geo'); return r.json(); }).then(d => {
    data = d;
    d.s.forEach(x => { x.n = norm(x[0]); });
    if (list && !list.children.length) list.innerHTML = d.s.map(x => '<option value="' + esc(x[0]) + '"></option>').join('');
    return d;
  }));
  input.addEventListener('focus', () => { load().catch(() => {}); }, {once: true});

  const cityName = id => data.c[id][0];
  const zoneOf = km => km <= 10 ? '20km' : '40km';
  const track = (result) => { try { if (typeof window.gtag === 'function') window.gtag('event', 'eco_zip_check', {city, result}); } catch (e) {} };

  function nextFree(id) {
    const fmt = d => d.toISOString().slice(0, 10);
    const today = new Date(new Date().toLocaleString('en-US', {timeZone: 'Europe/Budapest'}));
    const start = new Date(today); start.setDate(start.getDate() + 1);
    const end = new Date(today); end.setDate(end.getDate() + 42);
    const ctl = typeof AbortController === 'function' ? new AbortController() : null;
    if (ctl) setTimeout(() => ctl.abort(), 12000);
    return fetch('https://hub.centaur-lang.dev/webhook/check-availability', {
      method: 'POST', headers: {'Content-Type': 'application/json'}, signal: ctl ? ctl.signal : undefined,
      body: JSON.stringify({city: id, startDate: fmt(start), endDate: fmt(end), requiredDuration: 60})
    }).then(r => { if (!r.ok) throw Error('avail'); return r.json(); }).then(d => {
      const day = (d.days || []).find(x => ['free', 'limited'].includes(x.status) && (x.slots || []).some(s => s.status !== 'booked' && s.fitsRequested));
      return day ? day.date : null;
    });
  }
  const dayText = iso => new Date(iso + 'T12:00:00').toLocaleDateString('hu-HU', {month: 'short', day: 'numeric', weekday: 'long'});

  function slots(el) {
    if (!booking) return;
    el.innerHTML = ' <span class="eco-zip-slot">Szabad napok betöltése…</span>';
    nextFree(city).then(d => {
      el.innerHTML = d ? '<span class="eco-zip-slot">Legközelebbi szabad nap: <strong>' + esc(dayText(d)) + '</strong> (a pontos időpontot a megrendelőben választod).</span>'
        : '<span class="eco-zip-slot">A következő hetekben kevés a szabad hely, hívj minket: ' + PHONE + '.</span>';
    }).catch(() => { el.innerHTML = ''; });
  }

  function goLink(zone) {
    if (!booking) return ' <a class="eco-zip-go" href="tel:+36702408141">Ajánlatot telefonon adunk: 06 70 240 8141 →</a>';
    return ' <a class="eco-zip-go" href="#studio-kalkulator" data-zone-set="' + (zone || '') + '">Ár és szabad időpont ezzel a kiszállással →</a>';
  }

  const tierFee = km => { const t = data.t.find(x => km <= x[0]); return t ? t[1] : null; };
  const kmText = km => Math.max(1, Math.round(km));
  const PHONE_GO = ' <a class="eco-zip-go" href="tel:+36702408141">Időpont telefonon: 06 70 240 8141 →</a> <a class="eco-zip-go" href="https://m.me/EcoCleanGyor" target="_blank" rel="noopener">vagy írj Messengeren →</a>';

  function render(s) {
    const own = s[2].find(x => x[0] === city), near = s[2][0];
    let html, result;
    if (norm(s[0]) === norm(data.c[city][1])) {
      result = 'own';
      html = '<strong>' + esc(s[0]) + '</strong> városán belül a kiszállás <strong>' + money(ZONES.belvaros) + '</strong> (belváros) vagy <strong>' + money(ZONES.kulso) + '</strong> (külváros).' + '<span data-slot></span>' + goLink('');
    } else if (own && own[1] <= 20) {
      const z = zoneOf(own[1]);
      result = z;
      html = '<strong>' + esc(s[0]) + '</strong> légvonalban kb. ' + kmText(own[1]) + ' km-re van ' + esc(cityName(city)) + ' központjától: a kiszállás <strong>' + money(ZONES[z]) + '</strong>.' + '<span data-slot></span>' + goLink(z);
    } else if (near && near[0] !== city && near[1] <= 20) {
      const c = data.c[near[0]];
      const fee = norm(s[0]) === norm(c[1]) ? money(ZONES.belvaros) + '–' + money(ZONES.kulso) : money(tierFee(near[1]));
      result = 'other';
      html = '<strong>' + esc(s[0]) + '</strong> a(z) ' + esc(c[0]) + ' környéki körzetünkbe tartozik, a kiszállás <strong>' + fee + '</strong>. <a class="eco-zip-go" href="karpittisztitas-' + near[0] + '.html">Kárpittisztítás ' + esc(c[0]) + ' oldal →</a>';
    } else if (near) {
      const from = own || near, c = data.c[from[0]];
      result = 'far';
      html = '<strong>' + esc(s[0]) + '</strong> légvonalban kb. ' + kmText(from[1]) + ' km-re van ' + esc(c[0]) + ' központjától: a kiszállás <strong>' + money(tierFee(from[1])) + '</strong>.' + PHONE_GO;
    } else {
      result = 'out';
      html = '<strong>' + esc(s[0]) + '</strong> 40 km-nél messzebb van a városainktól, ide egyedi kiszállást egyeztetünk: ' + PHONE + '.';
    }
    out.innerHTML = html;
    const slot = out.querySelector('[data-slot]');
    if (slot) slots(slot);
    track(result);
  }

  function lookup(q) {
    const t = q.trim();
    if (!t) { out.textContent = 'Írd be a településed nevét vagy az irányítószámot.'; return; }
    const digits = /^\d{4}$/.test(t) ? t : null, n = norm(t);
    const alias = !digits && Object.keys(data.a || {}).find(k => norm(k) === n);
    let hits = digits ? data.s.filter(x => x[1].split(' ').includes(digits)) : data.s.filter(x => x.n === (alias ? norm(data.a[alias]) : n));
    if (!hits.length && !digits && n.length >= 3) hits = data.s.filter(x => x.n.startsWith(n));
    if (!hits.length) {
      out.innerHTML = digits ? 'Ezt az irányítószámot nem találjuk a körzeteink között. Hívj minket, megnézzük: ' + PHONE + '.'
        : 'Nem találjuk ezt a települést a körzeteink között. Próbáld irányítószámmal, vagy hívj: ' + PHONE + '.';
      track('notfound');
      return;
    }
    if (hits.length > 1) {
      const mine = hits.find(x => x[2].some(y => y[0] === city)) || hits.find(x => x[2].length);
      if (digits || hits.length > 6) { render(mine || hits[0]); return; }
      out.innerHTML = 'Melyikre gondolsz? ' + hits.map((x, i) => '<button type="button" class="eco-zip-pick" data-i="' + i + '" style="all:unset;cursor:pointer;text-decoration:underline;margin-right:10px;font-weight:700">' + esc(x[0]) + '</button>').join('');
      out.querySelectorAll('.eco-zip-pick').forEach(b => b.addEventListener('click', () => { input.value = hits[b.dataset.i][0]; render(hits[b.dataset.i]); }));
      return;
    }
    render(hits[0]);
  }

  form.addEventListener('submit', e => {
    e.preventDefault();
    out.textContent = 'Keresés…';
    load().then(() => lookup(input.value)).catch(() => { out.innerHTML = 'A körzetkereső most nem érhető el. Hívj minket: ' + PHONE + '.'; });
  });

  out.addEventListener('click', e => {
    const a = e.target.closest('[data-zone-set]');
    if (!a) return;
    const z = a.dataset.zoneSet, sel = document.querySelector('#studio-kalkulator [data-zone]');
    if (z && sel && [...sel.options].some(o => o.value === z)) {
      sel.value = z;
      sel.dispatchEvent(new Event('change', {bubbles: true}));
    }
  });
})();
