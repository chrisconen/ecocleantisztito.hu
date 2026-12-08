// Self-check of the 2026-12-01 tariff: studio calculator == booking catalog (HU + EN), new items and extras price right.
import fs from 'node:fs'; import vm from 'node:vm'; import assert from 'node:assert/strict';
const R = process.argv[2];
const ctx = vm.createContext({});
vm.runInContext(fs.readFileSync(R + '/studio/configurator.js', 'utf8'), ctx);
const api = ctx.EcoStudioConfig;
for (const f of ['ui/booking-live.js', 'ui/booking-live-en.js']) {
  const src = fs.readFileSync(R + '/' + f, 'utf8');
  const grab = n => vm.runInNewContext('(' + src.slice(src.indexOf('const ' + n + ' = {') + ('const ' + n + ' = ').length).match(/^\{[\s\S]*?\n\};/)[0].slice(0, -1) + ')');
  const P = grab('PRICING'), U = grab('UPSELLS'), D = grab('DISCOUNTS');
  const all = { version: 1, sourcePage: 'karpittisztitas-tata.html', city: 'tata', travelZone: 'belvaros',
    items: [{ id: 'karpit_szofa', count: 1, upsells: ['atkairtas', 'agyazhato'] }, { id: 'karpit_szofa_agy', count: 1, upsells: ['atkairtas'] },
            { id: 'karpit_garnitura', count: 1, upsells: ['atkairtas'] }, { id: 'karpit_l_kanape', count: 1, upsells: ['atkairtas', 'agyazhato'] },
            { id: 'karpit_u_kanape', count: 1, upsells: [] }, { id: 'karpit_fotel', count: 1, upsells: [] }, { id: 'karpit_ebedlo_szek', count: 2, upsells: [] }, { id: 'karpit_puff', count: 1, upsells: [] }, { id: 'karpit_parna', count: 4, upsells: [] }, { id: 'karpit_barszek', count: 2, upsells: [] },
            { id: 'matrac_egyagyas_ab', count: 1, upsells: [] }, { id: 'matrac_francia_a', count: 1, upsells: [] }, { id: 'matrac_gyerek_a', count: 1, upsells: [] }],
    extras: ['matrac_nedves_tisztitas', 'matrac_agykeret'] };
  assert.equal(api.assertTariff(P, U, D, all), true, f + ': catalog and calculator disagree');
  assert.deepEqual([P.karpit.szofa.price, P.karpit.szofa_agy.price, P.karpit.l_kanape.price, P.karpit.u_kanape.price, P.karpit.garnitura.price,
                    P.karpit.fotel.price, P.karpit.ebedlo_szek.price], [10500, 15000, 15000, 17500, 25000, 5000, 2500]);
  assert.deepEqual([P.karpit.szofa.atkaPrice, P.karpit.garnitura.atkaPrice, P.karpit.szofa.agyazhatoPrice, P.karpit.szofa_agy.agyazhatoPrice], [3500, 7000, 2500, undefined]);
  assert.deepEqual(['egyagyas_a', 'egyagyas_ab', 'francia_a', 'francia_ab'].map(k => [P.matrac[k].price, P.matrac[k].wetPrice]), [[6000, 4500], [9000, 4500], [9000, 4500], [15000, 4500]]);
  assert.deepEqual([P.karpit.puff.price, P.karpit.parna.price, P.karpit.barszek.price], [3500, 1000, 1500]);
  assert.ok(Object.values(P.matrac).every(m => m.framePrice === 6000), 'frame 6000 everywhere');
}
const r = api.calculate({ version: 1, sourcePage: 'karpittisztitas-tata.html', city: 'tata', travelZone: '', items: [{ id: 'karpit_garnitura', count: 1, upsells: ['atkairtas'] }], extras: [] });
assert.equal(r.subtotal, 32000);
assert.throws(() => api.validate({ version: 1, sourcePage: 'karpittisztitas-tata.html', city: 'tata', travelZone: '', items: [{ id: 'karpit_szofa_agy', count: 1, upsells: ['agyazhato'] }], extras: [] }));
const m = api.calculate({ version: 1, sourcePage: 'matractisztitas-tata.html', city: 'tata', travelZone: '', items: [{ id: 'matrac_francia_ab', count: 1, upsells: [] }], extras: ['matrac_nedves_tisztitas', 'matrac_agykeret'] });
assert.equal(m.subtotal, 15000 + 2 * 4500 + 6000);
// F26: cushions are priced, but are not furniture for the discounts or the per-item extras
const f26 = (items, extras = []) => api.calculate({ version: 1, sourcePage: 'karpittisztitas-tata.html', city: 'tata', travelZone: '', items: items.map(([id, count]) => ({ id, count, upsells: [] })), extras });
assert.equal(f26([['karpit_parna', 4]]).total, 4000);
assert.equal(f26([['karpit_parna', 1], ['matrac_francia_a', 1]]).total, 10000);
assert.equal(f26([['karpit_l_kanape', 1], ['karpit_parna', 4]], ['karpit_impregnalas']).total, 15000 + 4000 + 3500);
assert.equal(f26([['karpit_l_kanape', 1], ['karpit_puff', 2]]).discountPercent, 5);
assert.equal(f26([['karpit_barszek', 2]]).total, 3000);
// southern estimate
const mctx = vm.createContext({}); vm.runInContext(fs.readFileSync(R + '/mediterranean/configurator.js', 'utf8'), mctx);
const south = mctx.EcoMediterraneanPricing;
const t = sel => south.calculate({ items: sel, extras: {}, travelZone: '' }).subtotal;
assert.equal(t([{ id: 'straight-sofa', variant: 'suite', quantity: 1, mite: true, sleepSurface: true }]), 25000 + 7000);
assert.equal(t([{ id: 'straight-sofa', variant: 'sofa', quantity: 1, mite: true, sleepSurface: true }]), 10500 + 3500 + 2500);
assert.equal(t([{ id: 'straight-sofa', variant: 'sofabed', quantity: 1, mite: true, sleepSurface: true }]), 15000 + 3500);
assert.equal(south.calculate({ items: [{ id: 'mattress', variant: 'king-ab', quantity: 1 }], extras: { wet: true, frame: true }, travelZone: '' }).subtotal, 15000 + 2 * 4500 + 6000);
console.log('tariff self-check ok');
