// Online hívás a digitális asszisztenssel: beszélgetés, mint telefonon, vagy írásban. Az árakat, az extrákat és a
// szabad időpontokat a megrendelő (megrendeles.html) adja, amely közben egy rejtett keretben fut (motor.js).
// Foglalás csak akkor lesz, ha a vendég a foglalási lapot átnézi, és maga nyomja meg a gombot.
(() => {
  const itt = document.currentScript.src, cim = f => new URL(f, itt).href, oldal = f => new URL('../' + f, itt).href;
  const AGENT = 'agent_8601mb3e4725frsvtscs89z3dxb0';
  const TEL = '36702408141', MAIL = 'info@ecocleantisztito.hu';
  const svg = d => `<svg viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.9" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">${d}</svg>`;
  const I = {
    hoerer: svg('<path d="M22 16.9v3a2 2 0 0 1-2.2 2 19.8 19.8 0 0 1-8.6-3.1 19.5 19.5 0 0 1-6-6A19.8 19.8 0 0 1 2.1 4.2 2 2 0 0 1 4.1 2h3a2 2 0 0 1 2 1.7c.1.9.4 1.9.7 2.8a2 2 0 0 1-.5 2.1L8.1 9.9a16 16 0 0 0 6 6l1.3-1.3a2 2 0 0 1 2.1-.4c.9.3 1.9.6 2.8.7a2 2 0 0 1 1.7 2z"/>'),
    text: svg('<path d="M21 12a8 8 0 0 1-8 8H4l2-3.2A8 8 0 1 1 21 12z"/>'),
    mikro: svg('<rect x="9" y="3" width="6" height="11" rx="3"/><path d="M5 11a7 7 0 0 0 14 0M12 18v3"/>'),
    ton: svg('<path d="M4 9v6h4l5 4V5L8 9z"/><path d="M16.5 9a4 4 0 0 1 0 6M19 6.5a8 8 0 0 1 0 11"/>'),
    zu: svg('<path d="M6 6l12 12M18 6 6 18"/>'),
    senden: svg('<path d="M5 12h14m-6-6 6 6-6 6"/>')
  };
  const d = document.createElement('dialog');
  d.className = 'eca'; d.setAttribute('aria-labelledby', 'eca-name');
  d.innerHTML = `
    <header><span class="eca-bild" aria-hidden="true">ECO</span>
      <div><b id="eca-name">ECO Clean</b><small>MI-asszisztens</small><span data-status role="status"></span></div>
      <button type="button" data-zu aria-label="Bezárás">${I.zu}</button></header>
    <main>
      <div data-vor>
        <p>Kérdezz árat, keress időpontot, és foglalj rögtön. A <strong>digitális asszisztensünk</strong> veszi fel, nem ember.</p>
        <button type="button" class="eca-rund eca-gruen" data-modus="voice">${I.hoerer}<span>Hívás</span></button>
        <button type="button" class="eca-link" data-modus="text">Inkább írok</button>
        <p class="eca-klein">Ingyenes, a mikrofonodon át, telefonhálózat nélkül. Amit mondasz, azt az ElevenLabs dolgozza fel, az USA-ban is. Hangfelvételt nem őrzünk meg. <a href="${oldal('adatvedelem.html')}#asszisztens" target="_blank" rel="noopener">Adatkezelés</a></p>
      </div>
      <div class="eca-verlauf" data-verlauf role="log" aria-live="polite" tabindex="0"></div>
      <div class="eca-lap" data-zettel></div>
      <div class="eca-karte" data-karte hidden></div>
      <div data-ende><button type="button" class="eca-rund eca-gruen" data-neu>${I.hoerer}<span>Új hívás</span></button></div>
    </main>
    <form class="eca-eingabe" data-eingabe><input name="t" autocomplete="off" maxlength="500" placeholder="Írj üzenetet" aria-label="Üzenet"><button aria-label="Küldés">${I.senden}</button></form>
    <footer data-tasten>
      <button type="button" class="eca-rund" data-stumm aria-pressed="false">${I.mikro}<span>Némítás</span></button>
      <button type="button" class="eca-rund" data-tippen aria-pressed="false">${I.text}<span>Írás</span></button>
      <label class="eca-rund" data-ton hidden>${I.ton}<span>Hang</span><select aria-label="Hangkimenet kiválasztása"></select></label>
      <button type="button" class="eca-rund eca-rot" data-auflegen>${I.hoerer}<span>Letétel</span></button>
    </footer>`;
  document.body.append(d);
  const $ = name => d.querySelector(`[data-${name}]`);
  const verlauf = $('verlauf'), eingabe = $('eingabe'), zettel = $('zettel');
  let sitzung = null, lauf = 0, sprechen = false, eigene = '', welle = 0, uhr = 0, seit = 0, klingelt = null;

  const ganzNachUnten = () => { const m = d.querySelector('main'); if (d.dataset.ansicht !== 'zettel') m.scrollTop = m.scrollHeight; };
  const status = text => { $('status').textContent = text; };
  // Ansicht: vor, anruf, text, zettel, ende
  const zeige = name => { d.dataset.ansicht = name; d.classList.toggle('eca-spricht', sprechen); $('karte').hidden ||= name === 'vor' || name === 'zettel'; };
  const zurueck = () => { zeige(sitzung ? (sprechen ? 'anruf' : 'text') : 'ende'); ganzNachUnten(); };
  const neu = (tag, props = {}, ...kinder) => { const el = Object.assign(document.createElement(tag), props); el.append(...kinder); return el; };
  function blase(text, wer) { text = text.replace(/Ek[óo][ -]?Kl[íi]n/gi, 'ECO Clean'); verlauf.append(neu('p', { className: 'eca-' + wer, textContent: text })); ganzNachUnten(); }
  const kontaktLinks = text => {
    const t = encodeURIComponent('Szia ECO Clean! ' + text);
    return [neu('a', { href: 'tel:+' + TEL, textContent: '06 70 240 8141 hívása' }), neu('a', { href: `sms:+${TEL}?body=${t}`, textContent: 'SMS küldése' }), neu('a', { href: `mailto:${MAIL}?subject=${encodeURIComponent('Érdeklődés')}&body=${t}`, textContent: 'E-mail küldése' })];
  };
  function kontaktKarte(text) { const k = $('karte'); k.replaceChildren(neu('b', { textContent: 'Közvetlenül a csapatunknak' }), ...kontaktLinks(text)); k.hidden = false; ganzNachUnten(); }

  // ── A megrendelő a háttérben ─────────────────────────────────────────────
  // Látható méretű, de rejtett keret; a foglalási lapnál ez maga jelenik meg.
  let keret = null, csomag = '';
  const melde = text => { if (sitzung) { eigene = text; sitzung.sendUserMessage(text); } };
  async function motor(k = csomag) {
    if (keret && k === csomag) return keret;
    csomag = k;
    const f = neu('iframe', { title: 'Foglalási lap', src: oldal('megrendeles.html') + '?asszisztens' + (k ? '&csomag=' + k + '#booking?eco-package=' + k : '') });
    zettel.replaceChildren(f);
    const igeret = keret = (async () => {
      await new Promise((ok, nem) => { f.onload = ok; f.onerror = nem; setTimeout(nem, 20000, new Error('megrendelő')); });
      const w = f.contentWindow;
      await new Promise((ok, nem) => w.document.head.append(Object.assign(w.document.createElement('script'), { src: cim('motor.js?v=4'), onload: ok, onerror: nem })));
      // Kitöltés közben az asszisztens ne szóljon bele.
      w.ecoMotor.gepel = () => sitzung?.sendUserActivity?.();
      w.ecoMotor.vissza = zurueck;
      w.ecoMotor.eredmeny = r => melde(r.success ? '[System] A foglalás elküldve.' : /visszaigazolás/.test(r.title) ? '[System] A foglalási rendszer nem válaszolt. Nem tudni, hogy a foglalás beérkezett-e. Újra ne küldje el, hívja a 06 70 240 8141 számot.' : `[System] A foglalás nem sikerült, semmi nincs lefoglalva. Ok: ${r.message}`);
      return w.ecoMotor;
    })();
    igeret.catch(() => { if (keret === igeret) keret = null; });
    return igeret;
  }
  async function hivd(nev, p) {
    try { return await (await motor())[nev](p); }
    catch (e) { if (e?.message !== 'CSOMAG') throw e; return (await motor(e.csomag))[nev](p); }
  }
  const eszkoz = fn => async p => {
    const nr = lauf;
    try { const r = await fn(p || {}); return nr === lauf ? JSON.stringify(r) : ''; }
    catch (e) { console.warn('Asszisztens', e); return JSON.stringify({ hiba: 'TECHNIKA', teendo: 'Semmit ne ígérj. Ajánld a kapcsolat eszközt.' }); }
  };
  // Amit az asszisztens a böngészőben elindíthat
  const clientTools = {
    arak_idopontok: eszkoz(async p => {
      const r = await hivd('ajanlat', p);
      if (r.csomag) { // a csomagárhoz nincs extra: a megrendelő rendes áron számolja ki, mennyi lenne atkakezeléssel
        const x = await hivd('ajanlat', { ...p, butorok: p.butorok.replace(/\bszofa(\s*:\s*1)?(?![_\w])/, 'szofa:1+atka') }), ar = x.vegosszeg_ft - r.vegosszeg_ft;
        if (ar > 0) r.atkakezeles = { felar_ft: ar, felar_kimondva: (await motor()).szoval(ar), kod: '+atka ehhez: szofa', megjegyzes: 'Ezzel a csomagár helyett a rendes ár érvényes, a felár ezt már tartalmazza.' };
      }
      return r;
    }),
    foglalas: eszkoz(async p => { const nr = lauf, r = await hivd('lap', p); if (r.kiirva && nr === lauf) zeige('zettel'); return r; }),
    kapcsolat({ uzenet }) { if (d.dataset.ansicht === 'zettel') zurueck(); kontaktKarte(String(uzenet || '').slice(0, 600)); return 'A hívás, az SMS és az e-mail gombja a képernyőn van. A vendégnek magának kell elküldenie.'; }
  };

  // ── Anruf ────────────────────────────────────────────────────────────────
  // Magyar csengetési hang: 425 Hz, 1,2 másodperc hang, 3,7 szünet
  function klingel(ctx) {
    const ton = ctx.createOscillator(), laut = ctx.createGain(), t = ctx.currentTime;
    ton.frequency.value = 425; laut.gain.value = 0;
    for (let i = 0; i < 6; i++) { laut.gain.setTargetAtTime(.06, t + i * 4.9, .02); laut.gain.setTargetAtTime(0, t + i * 4.9 + 1.2, .02); }
    ton.connect(laut).connect(ctx.destination); ton.start();
  }
  const stille = () => { klingelt?.close().catch(() => {}); klingelt = null; };
  const dauer = () => { const s = Math.floor((Date.now() - seit) / 1000); return `${String(Math.floor(s / 60)).padStart(2, '0')}:${String(s % 60).padStart(2, '0')}`; };
  function trenne() {
    lauf++; const s = sitzung; sitzung = null; cancelAnimationFrame(welle); clearInterval(uhr); stille();
    d.style.removeProperty('--laut'); d.classList.remove('eca-tippt');
    if (s) Promise.resolve(s.endSession()).catch(() => {});
  }
  function ende(text = sprechen ? `Hívás vége · ${dauer()}` : 'Beszélgetés vége') {
    trenne(); status(text);
    d.dataset.ansicht === 'zettel' ? d.classList.add('eca-aus') : zeige('ende');
  }
  function anfang() {
    d.classList.remove('eca-aus'); sprechen = false; keret = null; csomag = ''; verlauf.replaceChildren(); zettel.replaceChildren(); status(''); zeige('vor');
    d.querySelector('[data-modus]').focus();
  }
  // Bluetooth-Headsets melden sich unter Windows doppelt: „Stereo“ und „Hands-Free“. Sobald das
  // Mikrofon läuft, bleibt „Stereo“ stumm. Dann den Ton über dasselbe Gerät wie das Mikrofon schicken.
  async function tonausgabe(mikro) {
    if (!mikro || !('setSinkId' in HTMLMediaElement.prototype)) return { ton: '', ausgaben: [] };
    const alle = (await navigator.mediaDevices.enumerateDevices()).filter(g => g.kind === 'audiooutput');
    const ausgaben = alle.filter(g => g.deviceId && !['default', 'communications'].includes(g.deviceId));
    const standard = alle.find(g => g.deviceId === 'default'), gruppe = mikro.getSettings?.().groupId;
    const headset = /bluetooth|hands-?free/i;
    // Ohne „Standard - “ davor. Windows gibt Mikrofon und Hörer desselben Headsets oft verschiedene Gruppen, der Name ist dann gleich.
    const name = g => (g?.label || '').replace(/^[^(]*? - /, '').trim();
    const passend = ausgaben.find(g => name(g) && name(g) === name(mikro)) || ausgaben.find(g => gruppe && g.groupId === gruppe) || ausgaben.find(g => /hands-?free/i.test(g.label));
    const ton = passend && standard && name(standard) !== name(passend) && headset.test(mikro.label) && headset.test(standard.label) ? passend.deviceId : '';
    return { ton, ausgaben };
  }
  async function start(modus) {
    const nr = ++lauf; sprechen = modus === 'voice';
    zeige(sprechen ? 'anruf' : 'text'); verlauf.focus();
    status(sprechen ? 'Engedélyezd a mikrofont …' : 'Kapcsolódás …');
    // Muss noch im Tippen entstehen, sonst bleibt es auf dem iPhone stumm.
    const ctx = sprechen && window.AudioContext ? klingelt = new AudioContext() : null;
    try {
      let ton = '', ausgaben = [];
      if (sprechen) {
        const hilfe = setTimeout(() => { if (nr === lauf) status('A mikrofon nem válaszol. Engedélyezd, vagy nézd meg a fejhallgatót.'); }, 8000);
        const spuren = (await navigator.mediaDevices.getUserMedia({ audio: true }).finally(() => clearTimeout(hilfe))).getTracks();
        if (nr !== lauf) { spuren.forEach(t => t.stop()); return; }
        // Die Geräteliste darf den Start nie aufhalten.
        ({ ton, ausgaben } = await Promise.race([tonausgabe(spuren[0]), new Promise(r => setTimeout(r, 3000, { ton, ausgaben }))]).catch(() => ({ ton, ausgaben })));
        spuren.forEach(t => t.stop());
      }
      if (nr !== lauf) return;
      if (ctx) { if (ton) await ctx.setSinkId?.(ton).catch(() => {}); klingel(ctx); }
      status(sprechen ? 'Kicseng …' : 'Kapcsolódás …');
      const { Conversation } = await import(cim('gespraech.js?v=1.45.0'));
      if (nr !== lauf) return;
      const s = await Conversation.startSession({
        agentId: AGENT, textOnly: !sprechen, clientTools,
        workletPaths: { rawAudioProcessor: cim('rawAudioProcessor.js?v=1.45.0'), audioConcatProcessor: cim('audioConcatProcessor.js?v=1.45.0') },
        libsampleratePath: cim('libsamplerate.worklet.js?v=2.1.2'),
        onMessage({ message, role }) {
          if (nr !== lauf || !message?.trim()) return;
          if (role === 'user' && message.trim() === eigene) { eigene = ''; return; }
          blase(message, role === 'user' ? 'kunde' : 'ki');
          if (!sprechen && role !== 'user') status('Írásban beszélgettek');
        },
        onDisconnect(g) { if (nr === lauf) g?.reason === 'error' ? fehler() : ende(); },
        onError(m) { console.warn('Asszisztens', m); }
      });
      if (nr !== lauf) { s.endSession(); return; }
      stille(); sitzung = s; seit = Date.now();
      $('stumm').setAttribute('aria-pressed', 'false'); $('tippen').setAttribute('aria-pressed', 'false');
      if (sprechen) {
        const wahl = $('ton').querySelector('select');
        const setzeTon = id => s.changeOutputDevice({ outputDeviceId: id }).catch(e => console.warn('Asszisztens', e));
        wahl.replaceChildren(new Option('Alapértelmezett', 'default'), ...ausgaben.map(g => new Option(g.label || 'Hangszóró', g.deviceId)));
        wahl.value = ton || 'default'; wahl.onchange = () => setzeTon(wahl.value);
        $('ton').hidden = ausgaben.length < 2;
        if (ton) setzeTon(ton);
        const tick = () => { $('status').setAttribute('aria-live', 'off'); status(dauer()); }; tick(); uhr = setInterval(tick, 1000); bewege();
      } else { status('Írásban beszélgettek'); eingabe.t.focus(); }
    } catch (e) {
      if (nr !== lauf) return;
      console.warn('Asszisztens', e); stille();
      if (sprechen && /NotAllowed|NotFound|NotReadable/.test(e?.name)) {
        anfang(); status('Nem érjük el a mikrofont. Írni is tudsz.'); d.querySelector('[data-modus=text]').focus();
      } else fehler();
    }
  }
  function fehler() {
    ende('Nem sikerült kapcsolódni'); if (d.dataset.ansicht === 'zettel') return;
    blase('Az asszisztens most nem elérhető. A csapatunk szívesen segít közvetlenül.', 'ki');
    kontaktKarte('Kérdésem van a tisztítással kapcsolatban.');
  }
  function bewege() {
    if (!sitzung) return;
    d.style.setProperty('--laut', Math.min(1, sitzung.getOutputVolume() * 2).toFixed(2));
    welle = requestAnimationFrame(bewege);
  }
  const druecke = b => { const an = b.getAttribute('aria-pressed') !== 'true'; b.setAttribute('aria-pressed', String(an)); return an; };
  $('zu').onclick = () => d.close();
  $('auflegen').onclick = () => ende();
  $('neu').onclick = anfang;
  $('stumm').onclick = e => sitzung?.setMicMuted(druecke(e.currentTarget));
  $('tippen').onclick = e => { const an = druecke(e.currentTarget); if (d.dataset.ansicht === 'zettel') zurueck(); d.classList.toggle('eca-tippt', an); ganzNachUnten(); if (an) eingabe.t.focus(); };
  d.querySelectorAll('[data-modus]').forEach(b => { b.onclick = () => start(b.dataset.modus); });
  d.addEventListener('close', () => { trenne(); document.documentElement.style.overflow = ''; });
  eingabe.onsubmit = e => {
    e.preventDefault(); const text = eingabe.t.value.trim();
    if (!text || !sitzung) return;
    eigene = text; blase(text, 'kunde'); sitzung.sendUserMessage(text); eingabe.reset();
    if (!sprechen) status('Ír …');
  };
  addEventListener('pagehide', () => { if (sitzung) ende(); });
  window.ecoHivas = () => { if (d.open) return; d.showModal(); document.documentElement.style.overflow = 'hidden'; anfang(); };
})();
