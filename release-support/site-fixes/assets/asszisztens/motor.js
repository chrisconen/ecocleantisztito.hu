/* A hívás közben a háttérben (iframe) nyitott megrendelő kezelője. Árat nem számol, időpontot nem talál ki:
 * a megrendelő saját függvényeit hívja, és a végén ugyanaz az űrlap küldi el a foglalást, mint kézi foglalásnál. */
(() => {
  'use strict';
  const EGYEB = { atka: 'atkairtas', agyazhato: 'agyazhato', nedves: 'nedves_tisztitas', agykeret: 'agykeret' };
  const byId = id => document.getElementById(id);
  const norm = s => String(s || '').toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  const lista = s => String(s || '').split(',').map(x => x.trim()).filter(Boolean);
  const hiba = (kod, hint, plusz = {}) => Object.assign(new Error(kod), { valasz: { hiba: kod, teendo: hint, ...plusz } });
  const csomagok = { nappali: { karpit_szofa: 1, karpit_fotel: 2 }, 'kanape-matrac': { karpit_szofa: 1, matrac_egyagyas_a: 1 } };
  const lekerdez = BookingCalendar.fetchAvailability;
  // Az árat szavakkal is odaadjuk: a nyelvi modell a saját átírásakor tévedhet.
  const szaz = n => {
    const E = ['', 'egy', 'kettő', 'három', 'négy', 'öt', 'hat', 'hét', 'nyolc', 'kilenc'], T = ['', 'tizen', 'huszon', 'harminc', 'negyven', 'ötven', 'hatvan', 'hetven', 'nyolcvan', 'kilencven'];
    const sz = Math.floor(n / 100), m = n % 100;
    return (sz ? (sz > 1 ? E[sz].replace('kettő', 'két') : '') + 'száz' : '') + (m === 10 ? 'tíz' : m === 20 ? 'húsz' : T[Math.floor(m / 10)] + E[m % 10]);
  };
  const szoval = n => {
    const e = Math.floor(n / 1000), m = n % 1000;
    return (n === 0 ? 'nulla' : (e ? (e > 1 ? szaz(e).replace(/kettő$/, 'két') : '') + 'ezer' : '') + (e && m && n > 2000 ? '-' : '') + szaz(m)) + ' forint';
  };
  const napNev = d => new Intl.DateTimeFormat('hu-HU', { month: 'long', day: 'numeric', weekday: 'long' }).format(new Date(d + 'T12:00:00'));

  function tetelek(szoveg) {
    const ki = {};
    for (const resz of lista(szoveg)) {
      const [, kod, db, extra = ''] = /^([a-z_]+)(?::(\d{1,2}))?((?:\+[a-z]+)*)$/.exec(resz.replace(/\s/g, '')) || [];
      const fajta = ['karpit', 'matrac'].find(f => kod && Object.hasOwn(PRICING[f], kod));
      if (!fajta) throw hiba('ISMERETLEN_TETEL', 'Nézd meg a kódokat, és hívd újra.', { tetel: resz });
      const ar = PRICING[fajta][kod], id = fajta + '_' + kod;
      const extrak = extra.split('+').filter(Boolean).map(e => {
        const u = EGYEB[e], van = u && (fajta === 'matrac' ? Object.hasOwn(UPSELLS.matrac, u) : ar[{ atkairtas: 'atkaPrice', agyazhato: 'agyazhatoPrice' }[u]] > 0);
        if (!van) throw hiba('EXTRA_NEM_VALASZTHATO', 'Ez az extra ennél a darabnál nincs. Hagyd ki, és hívd újra.', { tetel: ar.name, extra: e });
        return u;
      }).sort();
      if (ki[id] && ki[id].extrak.join() !== extrak.join()) throw hiba('KEVERT_EXTRA', 'Azonos fajtájú daraboknál az extra mindegyikre vonatkozik. Kérdezd meg, hogy mindegyikre kéri-e.');
      ki[id] = { db: (ki[id]?.db || 0) + Math.max(1, Number(db) || 1), extrak };
    }
    if (!Object.keys(ki).length) throw hiba('NINCS_TETEL', 'Kérdezd meg, mit tisztítsunk.');
    return ki;
  }

  let telepulesek;
  async function hely(nev, irsz, resz) {
    telepulesek ||= fetch('ui/booking-telepulesek.json').then(r => r.json()).catch(e => { telepulesek = null; throw e; });
    const d = await telepulesek, kod = /^\d{4}$/.test(String(irsz || '').trim()) ? String(irsz).trim() : '', kulcs = norm(nev);
    const egesz = Object.entries(d.a).find(([r]) => norm(r) === kulcs)?.[1];
    let sorok = d.s.map(([n, z, regio, km]) => ({ n, z: z.split(' '), regio, km }));
    if (kulcs) sorok = sorok.filter(s => norm(s.n) === kulcs || s.n === egesz);
    if (kod && sorok.some(s => s.z.includes(kod))) sorok = sorok.filter(s => s.z.includes(kod));
    else if (kod && kulcs && sorok.length) throw hiba('IRANYITOSZAM_ELTER', 'Az irányítószám nem ehhez a településhez tartozik. Kérdezz vissza.', { jo_iranyitoszamok: sorok[0].z.slice(0, 15) });
    else if (kod) sorok = [];
    if (!sorok.length) throw hiba('TELEPULES_NEM_TALALHATO', 'Kérdezd meg újra a települést vagy az irányítószámot.');
    if (sorok.length > 1) throw hiba('TOBB_TELEPULES', 'Kérdezd meg, melyik.', { telepulesek: sorok.slice(0, 8).map(s => s.n) });
    const s = sorok[0];
    if (!s.regio) throw hiba('TUL_MESSZE', 'Ide online nem foglalható, egyedi kiszállás kell. Ajánld a kapcsolat eszközt.', { telepules: s.n });
    const zona = s.km ? (s.km <= 10 ? '20km' : s.km <= 20 ? '40km' : '80km') : ['belvaros', 'kulso'].includes(resz) ? resz : '';
    if (!zona) throw hiba('VAROSRESZ_KELL', 'Kérdezd meg, hogy belváros vagy külváros, mert a kiszállási díj eltér.', { telepules: s.n });
    return { nev: s.n, regio: s.regio, zona, irsz: kod || (s.z.length === 1 ? s.z[0] : '') };
  }

  const kattint = (id, ertek, fn) => fn([...document.querySelectorAll('#' + id + ' [data-value]')].find(b => b.dataset.value === ertek));
  const extraAr = valt => { const elott = State.totalPrice; valt(); updateSummary(); const ar = State.totalPrice - elott; valt(); updateSummary(); return ar; };

  // A megrendelő összesítőjének sorai: megnevezés és összeg, ikonok és darabszám-gombok nélkül
  const osszesito = () => [...document.querySelectorAll('#summaryDetails .summary-item')].map(e => {
    const x = [...e.querySelectorAll('span')].map(n => n.textContent.replace(/[^\p{L}\p{N}\s()+.,·×\/−-]/gu, '').replace(/\s+/g, ' ').trim());
    return [x[0], x.find(t => /^-?[\d\s]+Ft$/.test(t)) || ''];
  });

  async function osszeallit(p) {
    const t = tetelek(p.butorok), kozos = lista(p.extrak), h = await hely(p.telepules, p.iranyitoszam, p.varosresz);
    const karpit = Object.keys(t).some(id => id.startsWith('karpit_') && id !== 'karpit_parna');
    for (const e of kozos) if (!Object.hasOwn(UPSELLS.karpit, e) || e === 'atkairtas' || !karpit) throw hiba('EXTRA_NEM_VALASZTHATO', 'Ez az extra csak kárpitozott bútorhoz kérhető. Hagyd ki, és hívd újra.', { extra: e });
    // A győri csomagárat csak a megrendelő saját csomagátvétele adja, ahhoz a külső oldal a csomag linkjével tölti be a megrendelőt.
    const csomag = h.regio === 'gyor' && h.nev === 'Győr' && !p.ceg && !kozos.length && Object.keys(csomagok).find(k => Object.keys(t).length === 2 && Object.entries(csomagok[k]).every(([id, n]) => t[id]?.db === n && !t[id].extrak.length)) || '';
    if (csomag !== ecoMotor.csomag) throw Object.assign(new Error('CSOMAG'), { csomag });

    BookingCalendar.fetchAvailability = async () => false; // összerakás közben ne kérdezzen le minden lépésnél
    try {
      kattint('customerType', p.ceg ? 'Céges' : 'Magánszemély', handleCustomerType);
      if (csomag && !ecoGyor.id()) {
        byId('ecoPackageZone').value = h.zona; byId('ecoPackagePanel').querySelector('[data-studio-import]').click();
      } else {
        State.city = null; State.travelZone = null;
        const m = Object.keys(t).some(id => id.startsWith('matrac_')), k = Object.keys(t).some(id => id.startsWith('karpit_'));
        kattint('serviceType', m && k ? 'Mindkettő' : m ? 'Matrac' : 'Kárpit', handleServiceType);
        for (const [id, x] of Object.entries(t)) {
          for (let i = 0; i < x.db; i++) incrementItem(id, id.split('_')[0]);
          x.extrak.forEach(u => toggleItemUpsell(id, u));
        }
        kozos.forEach(u => toggleGlobalUpsell('karpit_' + u, 'karpit', u));
      }
      State.conditions = lista(p.haztartas).map(x => ({ haziallat: 'Haziallat', kisgyerek: 'Kisgyerek' })[x]).filter(Boolean);
      byId('cityInput').value = h.nev; byId('plzInput').value = h.irsz; byId('citySelect').value = h.regio;
      State.travelZone = h.zona;
      document.querySelectorAll('[name="travelZone"]').forEach(r => { r.checked = r.value === h.zona; });
      handleCityChange(byId('citySelect'));
      if (State.travelZone !== h.zona) { State.travelZone = h.zona; document.querySelector(`[name="travelZone"][value="${h.zona}"]`).checked = true; }
      updateSummary();
      if (csomag && ecoGyor.id() !== csomag) throw new Error('A csomag nem vehető át');
      const cimHiba = h.irsz && (window.EcoStudioConfig?.townError(h.nev, h.irsz, State.city, State.travelZone, false) || ecoVasAreaError(h.nev, h.irsz, State.city, State.travelZone));
      if (cimHiba) throw hiba('CIM', cimHiba);

      const ki = {
        telepules: h.nev, ...(h.irsz ? { iranyitoszam: h.irsz } : { iranyitoszam_hianyzik: true }),
        tetelek: osszesito().map(x => x.join(': ')),
        vegosszeg_ft: State.totalPrice, vegosszeg_kimondva: szoval(State.totalPrice), ebbol_kiszallas_ft: PRICING.travelZones[h.zona].fee, kedvezmeny_ft: State.discount, idotartam_perc: State.totalDuration,
        ...(csomag ? { csomag: ecoGyor.title(csomag) + ', a kiszállás benne van' } : {})
      };
      if (State.isLargeOrder) throw hiba('NAGY_MEGRENDELES', 'Ez egy napnál több munka, egyedi árajánlat kell. Mondd el a becsült árat, és ajánld a kapcsolat eszközt.', ki);
      // Mennyivel változna a végösszeg: a megrendelő számolja, kedvezménnyel együtt.
      const tovabbi = [];
      if (!csomag) {
        for (const id of Object.keys(t)) {
          const ar = PRICING[id.split('_')[0]][id.slice(7)], db = t[id].db;
          const van = id.startsWith('matrac_') ? ['nedves', 'agykeret'] : [ar.atkaPrice && 'atka', ar.agyazhatoPrice && 'agyazhato'].filter(Boolean);
          for (const e of van) if (e !== 'atka' && !t[id].extrak.includes(EGYEB[e])) tovabbi.push({ kod: `${id.slice(7)}:${db}+${e}`, nev: { atka: 'Atka- és allergénkezelés', agyazhato: 'Ágyazható felület tisztítása', nedves: 'Nedves folteltávolítás, mosás', agykeret: 'Ágykeret és fejtámla tisztítása' }[e], butor: ar.name, felar_ft: extraAr(() => toggleItemUpsell(id, EGYEB[e])) });
        }
        if (karpit) for (const [e, u] of Object.entries(UPSELLS.karpit)) if (e !== 'atkairtas' && !kozos.includes(e)) tovabbi.push({ kod: 'extrak: ' + e, nev: u.name, butor: 'minden kárpitozott bútor', felar_ft: extraAr(() => toggleGlobalUpsell('karpit_' + e, 'karpit', e)) });
      }
      const agy = Object.keys(t).filter(id => t[id].extrak.includes('agyazhato'));
      if (agy.length && !csomag) ki.mondd_el = `A végösszegben benne van a kihúzható fekvőfelület tisztítása is, ez külön ${szoval(agy.reduce((o, id) => o + PRICING.karpit[id.slice(7)].agyazhatoPrice * t[id].db, 0))}${State.discount ? ' kedvezmény előtt' : ''}. Ha a vendég erről még nem tud, mondd el neki az árral együtt, és hagyd ki, ha nem kéri.`;
      // Kárpittisztításnál mindig felajánljuk (Chris kérése), ezért külön mezőben megy.
      const atkas = csomag ? [] : Object.keys(t).filter(id => id.startsWith('karpit_') && PRICING.karpit[id.slice(7)].atkaPrice && !t[id].extrak.includes('atkairtas'));
      if (atkas.length) {
        const ar = extraAr(() => atkas.forEach(id => toggleItemUpsell(id, 'atkairtas')));
        ki.atkakezeles = { felar_ft: ar, felar_kimondva: szoval(ar), kod: '+atka ezekhez: ' + atkas.map(id => id.slice(7)).join(', ') };
      }
      ki.tovabbi_extrak = tovabbi.map(x => ({ ...x, felar_kimondva: szoval(x.felar_ft) }));
      ki.januar = !csomag && Date.now() < Date.parse('2027-01-29T16:00:00+01:00') && State.totalPrice - ki.ebbol_kiszallas_ft >= 15000 && await fetch('januar.html').then(r => r.ok ? r.text() : '').then(x => x.includes('Ezzel foglalok')).catch(() => false);
      return ki;
    } finally { BookingCalendar.fetchAvailability = lekerdez; }
  }

  async function idopontok(tol) {
    if (!await BookingCalendar.setCity(State.city)) throw hiba('NAPTAR', 'A naptár most nem elérhető. Időpontot ne ígérj, ajánld a kapcsolat eszközt.');
    return BookingCalendar.state.availabilityData.days.filter(n => (!tol || n.date >= tol) && BookingCalendar.isSelectableDate(n.date))
      .slice(0, 10).map(n => ({ datum: n.date, nap: napNev(n.date), orak: n.slots.filter(s => BookingCalendar.slotFits(s)).filter((s, i, o) => s.startMinutes % 60 === 0 || !o.some(x => x.startMinutes % 60 === 0 && Math.abs(x.startMinutes - s.startMinutes) < 30)).map(s => s.startTime) }));
  }
  const januarNap = d => d >= '2027-01-04' && d <= '2027-01-29';
  const AJANDEK = { fotel: 'egy fotel', szek: 'két ebédlőszék', puff: 'egy puff', impregnalas: 'impregnálás' };

  async function ajanlat(p) {
    const ki = await osszeallit(p);
    const nagy = ki.januar; delete ki.januar;
    ki.szabad_napok = await idopontok(p.kezdo_datum);
    if (nagy) ki.januari_ajandek = 'Január 4. és 29. közötti hétköznapra foglalva egy ajándék jár: egy fotel, két ebédlőszék, egy puff vagy impregnálás egy bútorra.';
    return ki;
  }

  async function lap(p) {
    const ki = await osszeallit(p);
    if (!ki.iranyitoszam) throw hiba('IRANYITOSZAM_KELL', 'Kérdezd meg az irányítószámot, és hívd újra.');
    const napok = await idopontok();
    BookingCalendar.selectDate(p.datum);
    const s = BookingCalendar.getDayStatus(p.datum)?.slots?.find(x => x.startTime === String(p.ora || '').padStart(5, '0') && BookingCalendar.slotFits(x));
    if (!s) throw hiba('IDOPONT_NEM_SZABAD', 'Ez az időpont nem foglalható. Ajánlj másikat.', { szabad_napok: napok });
    BookingCalendar.selectSlot(s.startMinutes);
    if (p.ajandek && !(ki.januar && januarNap(p.datum) && Object.hasOwn(AJANDEK, p.ajandek))) throw hiba('AJANDEK_NEM_JAR', 'Ehhez a foglaláshoz a januári ajándék nem jár. Mondd el, és hívd újra ajandek nélkül.');
    const erkezes = s.isFirstSlot ? '' : BookingCalendar.calculateExpectedArrival(s.startTime);
    rajzol(p, ki, s, erkezes);
    return { kiirva: true, nap: napNev(p.datum), ora: s.startTime, vegosszeg_ft: ki.vegosszeg_ft, vegosszeg_kimondva: ki.vegosszeg_kimondva, erkezes: erkezes || 'pontosan', teendo: 'A foglalási lap a képernyőn van, még semmi nincs lefoglalva. Foglald össze, kérd meg, hogy ellenőrizze, pipálja ki a feltételt, és nyomja meg a Foglalás véglegesítése gombot. Utána várd meg a [System] üzenetet.' };
  }

  // ── Foglalási lap: a megrendelő saját űrlapja, csak a hívásban már egyeztetett rész nélkül ──
  const uj = (tag, props = {}, ...gyerek) => { const e = Object.assign(document.createElement(tag), props); e.append(...gyerek); return e; };
  let doboz;
  function rajzol(p, ki, s, erkezes) {
    const urlap = byId('bookingForm'); urlap.style.display = '';
    if (!doboz) {
      document.head.append(uj('style', { textContent: `
html,body{background:#fafbf8!important;overflow-x:hidden}
body>*:not(#ecoLap,#andanteModal){display:none!important}
#ecoLap{padding:20px 20px 32px;color:#182c28;font-size:16px;line-height:1.5}
#ecoLap h2{margin:0 0 14px;font-size:24px;line-height:1.2}#ecoLap h2:focus{outline:none}
#ecoLap .ecol-ido{display:grid;margin-bottom:12px;padding:14px 16px;border-radius:14px;background:#e2f1e7}#ecoLap .ecol-ido b{font-size:19px}
#ecoLap ul{margin:0 0 16px;padding:0;list-style:none}#ecoLap li{display:flex;justify-content:space-between;gap:16px;padding:6px 0;font-size:15px}#ecoLap li>:last-child{white-space:nowrap}
#ecoLap li.ecol-ossz{margin-top:4px;padding-top:10px;border-top:1px solid #b9c8be;font-size:19px;font-weight:700}
#ecoLap form{margin:0;padding:0;background:none;border:0;box-shadow:none}
#ecoLap input:not([type=checkbox]),#ecoLap textarea{width:100%;min-height:48px;font-size:16px;box-sizing:border-box}#ecoLap input[readonly]{background:#eef3ee;color:#4b5d56}
#ecoLap .ecol-pipa{display:flex;gap:12px;align-items:flex-start;margin:12px 0;padding:12px;border:1px solid #c9d6cc;border-radius:12px;background:#fff;font-size:14px;cursor:pointer}
#ecoLap input[type=checkbox]{flex-shrink:0;width:24px;height:24px;margin:0;accent-color:#00775c}
#ecoLap .btn-submit{width:100%;min-height:58px;font-size:17px}
#ecoLap .ecol-hiba{margin:12px 0;padding:14px;border:1px solid #b3261e;border-radius:12px;background:#fff3f1}
#ecoLap .ecol-vissza{width:100%;min-height:48px;margin-top:8px;border:0;background:none;color:#182c28;font:inherit;text-decoration:underline;cursor:pointer}` }));
      doboz = uj('main', { id: 'ecoLap' });
      document.body.append(doboz);
      urlap.prepend(byId('addressInputs'));
      urlap.querySelector('.btn-submit').before(uj('p', { className: 'ecol-hiba', hidden: true }));
      const flex = uj('label', { className: 'ecol-pipa', id: 'ecolFlex' }, uj('input', { type: 'checkbox' }), uj('span'));
      flex.firstChild.onchange = e => { BookingCalendar.state.flexibilityAccepted = e.target.checked; };
      byId('andanteRow').before(flex);
      // Az ANDANTE-pipa csak a tájékoztató elfogadása után él, mint a megrendelőben: az első koppintás azt nyitja meg.
      let olvasta = false; const elfogad = window.confirmAndante;
      window.confirmAndante = () => { olvasta = true; elfogad(); };
      byId('andanteRow').addEventListener('click', e => { if (!olvasta && !e.target.closest('a')) { e.preventDefault(); openAndanteModal(); } });
      urlap.addEventListener('input', () => { hibaSzoveg(''); ecoMotor.gepel?.(); });
      doboz.addEventListener('click', e => { if (e.target.closest('.ecol-vissza')) ecoMotor.vissza?.(); });
      window.alert = szoveg => hibaSzoveg(String(szoveg).replace(/^❌\s*/, '').replace(/\\n/g, ' '));
      window.showBookingResult = eredmeny;
    }
    const sorok = osszesito().map(x => uj('li', {}, ...x.map(t => uj('span', { textContent: t }))));
    doboz.replaceChildren(
      uj('h2', { textContent: 'A foglalásod', tabIndex: -1 }),
      uj('p', { className: 'ecol-ido' }, uj('b', { textContent: `${napNev(p.datum)}, ${s.startTime}` }), uj('span', { textContent: erkezes ? `Érkezés ${erkezes} között` : 'Pontosan érkezünk' })),
      uj('ul', {}, ...sorok, uj('li', { className: 'ecol-ossz' }, uj('span', { textContent: 'Végösszeg' }), uj('span', { textContent: State.totalPrice.toLocaleString('hu-HU') + ' Ft' }))),
      urlap, uj('button', { type: 'button', className: 'ecol-vissza', textContent: 'Még változtatnék' }));
    const tolt = (id, v) => { if (v) byId(id).value = v; };
    tolt('streetInput', p.utca); tolt('nameInput', p.nev); tolt('phoneInput', p.telefon); tolt('emailInput', String(p.email || '').replace(/\s/g, ''));
    byId('messageInput').value = [p.ajandek && 'JANUÁR, ajándék: ' + AJANDEK[p.ajandek], p.megjegyzes, 'Foglalás a digitális asszisztenssel'].filter(Boolean).join('\n');
    ['cityInput', 'plzInput'].forEach(id => { byId(id).readOnly = true; });
    const flex = byId('ecolFlex'), pipa = flex.firstChild; flex.hidden = !erkezes; flex.style.display = erkezes ? '' : 'none';
    pipa.required = !!erkezes; pipa.checked = false; flex.lastChild.textContent = `Megértettem és elfogadom, hogy az érkezés legfeljebb 30 perccel eltérhet (${erkezes}).`;
    byId('andanteCheckbox').disabled = false;
    hibaSzoveg(''); scrollTo(0, 0); doboz.querySelector('h2').focus({ preventScroll: true });
  }
  function hibaSzoveg(t) { const e = doboz.querySelector('.ecol-hiba'); if (!e) return; e.hidden = !t; e.textContent = t; if (t) e.scrollIntoView({ block: 'center' }); }
  function eredmeny({ title, message, detail = '', total = '', success = false }) {
    if (success) {
      const lista = doboz.querySelector('ul'), ido = doboz.querySelector('.ecol-ido');
      byId('bookingForm').style.display = 'none'; // a lapon marad: a megrendelő a siker után még üríti
      doboz.replaceChildren(uj('h2', { textContent: title + (location.hostname.endsWith('.pages.dev') ? ' (Próba, semmi nem ment el.)' : ''), tabIndex: -1 }), ido, lista, uj('p', { textContent: message }), uj('p', { textContent: detail }), byId('bookingForm'));
      scrollTo(0, 0); doboz.querySelector('h2').focus();
    } else hibaSzoveg(`${title} ${message.replace(' a frissített naptárból', '')}`);
    ecoMotor.eredmeny?.({ success, title, message });
  }

  const futtat = fn => async p => { try { return await fn(p); } catch (e) { if (e.valasz) return e.valasz; throw e; } };
  window.ecoMotor = { csomag: /^#booking\?eco-package=([a-z-]+)$/.exec(location.hash)?.[1] || '', szoval, ajanlat: futtat(ajanlat), lap: futtat(lap) };
})();
