/* ECO Clean: település vagy irányítószám → régió, körzet és cím kitöltése a megrendelőben (2026-12).
 * A naptár innen kapja a pontos települést (ecoPlace), a szerver ezzel számolja a menetidőt az aznapi munkák között.
 * Csak kitölt: árat nem számol, foglalást nem ír. Távolság: légvonal, mint a városi oldalakon (GeoNames, CC BY 4.0). */
(() => {
  'use strict';
  const byId = id => document.getElementById(id);
  const select = byId('citySelect'), city = byId('cityInput'), plz = byId('plzInput');
  if (!select || !city || !plz || typeof BookingCalendar === 'undefined' || typeof State === 'undefined') return;
  const en = document.documentElement.lang.toLowerCase().startsWith('en');
  const t = (hu, eng) => en ? eng : hu;
  const PHONE = '06 70 240 8141';
  const src = new URL('booking-telepulesek.json?v=7d4318e698f8', document.currentScript.src).href;
  const norm = s => String(s).toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[^a-z0-9]/g, '');
  const zoneOf = km => km <= 10 ? '20km' : km <= 20 ? '40km' : '80km';

  window.ecoPlace = () => ({ place: city.value.trim(), plz: /^\d{4}$/.test(plz.value.trim()) ? plz.value.trim() : '' });

  const box = document.createElement('div');
  box.className = 'eco-town';
  box.innerHTML = '<label class="address-label" for="townSearch"></label>' +
    '<input type="text" id="townSearch" class="config-input" list="townSearchList" autocomplete="off">' +
    '<datalist id="townSearchList"></datalist><p id="townNote" role="status" hidden></p>' +
    '<p class="address-label" id="townOr"></p>';
  const input = box.querySelector('input'), list = box.querySelector('datalist'), note = box.querySelector('#townNote');
  box.querySelector('label').textContent = t('Település vagy irányítószám', 'Town or postcode');
  box.querySelector('#townOr').textContent = t('Vagy válassz régiót a listából', 'Or choose a region from the list');
  input.placeholder = t('pl. Nyúl vagy 9082', 'e.g. Nyúl or 9082');
  note.style.cssText = 'margin:8px 0 0;font-size:14px;line-height:1.55';
  box.querySelector('#townOr').style.marginTop = '16px';
  select.closest('.config-select-wrap').before(box);

  const say = text => { note.textContent = text; note.hidden = !text; };
  let data = null, loading = null, filled = { city: '', plz: '' }, asked = '';
  const load = () => loading || (loading = fetch(src).then(r => { if (!r.ok) throw Error('towns'); return r.json(); }).then(d => {
    const rows = d.s.map(([name, zips, region, km]) => ({ name, zips: zips.split(' '), region, km, key: norm(name) }));
    const byName = new Map(rows.map(row => [row.name, row]));
    Object.entries(d.a).forEach(([part, whole]) => { if (byName.has(whole)) rows.push({ ...byName.get(whole), key: norm(part), part }); });
    return data = rows;
  }).catch(error => { loading = null; throw error; }));
  const label = row => row.part ? row.part + ' (' + row.name + ')' : row.name;

  function find(text) {
    const zip = /^(?:H-?\s?)?(\d{1,4})\b\s*(.*)$/i.exec(text), key = norm(zip ? zip[2] : text);
    if (zip) {
      let rows = data.filter(row => !row.part && row.zips.some(z => z.startsWith(zip[1])));
      if (key && rows.some(row => row.key.startsWith(key))) rows = rows.filter(row => row.key.startsWith(key));
      return { zip: zip[1].length === 4 ? zip[1] : '', rows, exact: rows.filter(row => row.key === key), text: row => zip[1].length === 4 ? zip[1] + ' ' + row.name : row.name };
    }
    const rows = data.filter(row => row.key.startsWith(key));
    return { zip: '', rows, exact: data.filter(row => row.key === key || norm(label(row)) === key), text: label };
  }

  function choose(row, zip) {
    if (!row.region) {
      say(t(row.name + ' 40 km-nél messzebb van a városainktól, ide egyedi kiszállást egyeztetünk. Hívj minket: ' + PHONE + '.',
        row.name + ' is more than 40 km from our towns, so we arrange travel individually. Please call us: ' + PHONE + '.'));
      return;
    }
    const code = zip && row.zips.includes(zip) ? zip : row.zips.length === 1 ? row.zips[0] : '';
    const moved = select.value !== row.region;
    if (!city.value.trim() || city.value === filled.city || moved) city.value = filled.city = row.name;
    if (!plz.value.trim() || plz.value === filled.plz || moved || !row.zips.includes(plz.value.trim())) plz.value = filled.plz = code;
    asked = key();
    select.value = row.region;
    handleCityChange(select);
    const zone = row.km ? zoneOf(row.km) : ['belvaros', 'kulso'].includes(State.travelZone) ? State.travelZone : '';
    document.querySelectorAll('input[name="travelZone"]').forEach(radio => { radio.checked = radio.value === zone; });
    const radio = document.querySelector('input[name="travelZone"]:checked');
    if (radio) handleZoneChange(radio);
    else { State.travelZone = null; updateSummary(); }
    const region = select.options[select.selectedIndex].text;
    say(row.km ? t(row.name + ': ' + region + ', a kiszállási körzetet beállítottuk. Írd be az utcát, és válassz időpontot.',
        row.name + ': ' + region + '. The travel zone is set. Enter your street and choose a time.')
      : t(row.name + ': válaszd ki, hogy belváros vagy külváros, írd be az utcát, és válassz időpontot.',
        row.name + ': choose city centre or outskirts, enter your street and choose a time.'));
  }

  async function search(final) {
    const text = input.value.trim();
    say('');
    if (norm(text).length < 2) { list.replaceChildren(); return; }
    try { await load(); } catch {
      if (final) say(t('A településlista most nem tölthető be. Válassz régiót a listából.', 'The town list cannot be loaded right now. Please choose a region from the list.'));
      return;
    }
    if (input.value.trim() !== text) return;
    const hit = find(text);
    list.replaceChildren(...hit.rows.slice(0, 20).map(row => new Option(hit.text(row), hit.text(row))));
    if (!final) { if (hit.exact.length === 1 && hit.rows.length === 1) choose(hit.exact[0], hit.zip); return; }
    const rows = hit.exact.length ? hit.exact : hit.rows;
    if (rows.length === 1) choose(rows[0], hit.zip);
    else if (rows.length) say(t('Válaszd ki a településed: ', 'Choose your town: ') + rows.slice(0, 8).map(hit.text).join(', ') + (rows.length > 8 ? ' …' : '.'));
    else say(t('Ezt nem találtuk. Válassz régiót a listából, vagy hívj minket: ' + PHONE + '.', 'We could not find this. Choose a region from the list or call us: ' + PHONE + '.'));
  }
  input.addEventListener('focus', () => { load().catch(() => {}); }, { once: true });
  input.addEventListener('input', () => search(false));
  input.addEventListener('change', () => search(true));
  input.addEventListener('keydown', event => { if (event.key === 'Enter') { event.preventDefault(); search(true); } });

  select.addEventListener('change', () => {
    input.value = '';
    asked = key();
    say(select.value === 'egyeb' ? t('Írd be fent a településed vagy az irányítószámod: ha 40 km-en belül van, azonnal foglalhatsz. Távolabbra hívj minket: ' + PHONE + '.',
      'Enter your town or postcode above: within 40 km you can book right away. For places further away please call us: ' + PHONE + '.') : '');
  });

  // Kézzel átírt cím: más település, más menetidő, ezért a szabad időpontokat újra lekérjük.
  function key() { const p = window.ecoPlace(); return norm(p.place) + '|' + p.plz; }
  [city, plz].forEach(field => field.addEventListener('change', () => {
    if (!State.city || key() === asked) return;
    asked = key();
    const had = Boolean(BookingCalendar.getSelectedSlot && BookingCalendar.getSelectedSlot());
    BookingCalendar.setCity(State.city);
    if (had) say(t('A cím megváltozott, kérjük, válassz újra időpontot.', 'The address has changed. Please choose a time again.'));
  }));
})();
