"""F24 (2026-12-08): Zerorez-tanulságok a magyar kárpittisztítás-városoldalakon.

    python release-support/zr/gen_f24.py   # utána: python release-support/site-fixes/build.py

Előállítja:
  site-fixes/assets/ui/eco-local.{js,css}, site-fixes/assets/ui/eco-telepulesek.json (GeoNames, CC BY 4.0)
  site-fixes/patches/post/f24-zr-local.json  (hero csúszka, körzetkereső, vélemény-szám, helyi körzetek szekció)
Körzet: légvonal a városközponttól, ≤10 km → '20km' (4 500 Ft), ≤20 km → '40km' (5 500 Ft) – a kalkulátor körzetei.
Balaton: déli parti (Somogy) város csak somogyi települést kap, északi parti város somogyit nem (a tó nem átjárható).
Duna-menti városok: csak a saját megyéjük (kevés a híd).
"""
import csv
import hashlib
import html
import json
import math
import re
from pathlib import Path

HERE = Path(__file__).resolve().parent
ROOT = HERE.parents[1]
FIX = ROOT / 'release-support/site-fixes'
REL = ROOT / 'release'
sha12 = lambda b: hashlib.sha256(b).hexdigest()[:12]

# id -> (megjelenített név, GeoNames-név, online foglalás)
CITIES = {
    'gyor': ('Győr', 'Győr'), 'mosonmagyarovar': ('Mosonmagyaróvár',) * 2, 'sopron': ('Sopron',) * 2,
    'szombathely': ('Szombathely',) * 2, 'veszprem': ('Veszprém',) * 2, 'papa': ('Pápa',) * 2, 'tata': ('Tata',) * 2,
    'tatabanya': ('Tatabánya',) * 2, 'komarom': ('Komárom',) * 2, 'balatonfured': ('Balatonfüred',) * 2,
    'tihany': ('Tihany',) * 2, 'balatonalmadi': ('Balatonalmádi',) * 2, 'balatonfuzfo': ('Balatonfűzfő',) * 2,
    'balatonkenese': ('Balatonkenese',) * 2, 'revfulop': ('Révfülöp',) * 2, 'badacsony': ('Badacsony', 'Badacsonytomaj'),
    'siofok': ('Siófok',) * 2, 'zamardi': ('Zamárdi',) * 2, 'balatonszemes': ('Balatonszemes',) * 2,
    'balatonfoldvar': ('Balatonföldvár',) * 2, 'balatonlelle': ('Balatonlelle',) * 2, 'balatonboglar': ('Balatonboglár',) * 2,
    'fonyod': ('Fonyód',) * 2, 'keszthely': ('Keszthely',) * 2, 'heviz': ('Hévíz',) * 2, 'tapolca': ('Tapolca',) * 2,
    'kalocsa': ('Kalocsa',) * 2, 'baja': ('Baja',) * 2, 'kiskoros': ('Kiskőrös',) * 2, 'szekszard': ('Szekszárd',) * 2,
    'paks': ('Paks',) * 2, 'solt': ('Solt',) * 2, 'dunafoldvar': ('Dunaföldvár',) * 2,
}
DUNA = {'kalocsa', 'baja', 'kiskoros', 'szekszard', 'paks', 'solt', 'dunafoldvar'}  # nincs online foglalás
BALATON_N = {'balatonfured', 'tihany', 'balatonalmadi', 'balatonfuzfo', 'balatonkenese', 'revfulop', 'badacsony', 'keszthely', 'heviz', 'tapolca'}
CENTER_FIX = {'Győr': (47.6875, 17.6504)}  # a GeoNames két pontja közül egyik sem a belváros
R = 20.0
RMAX = 40.0
TIERS = [(10, 4500), (20, 5500), (40, 6500)]  # Chris 2026-12-08: 20–40 km egységesen 6 500 Ft (online is, '80km' körzet), 40 km fölött telefon
tier = lambda d: next(f for k, f in TIERS if d <= k)

rows = list(csv.reader(open(HERE / 'geonames-hu-postal.txt', encoding='utf-8'), delimiter='\t'))
sett = {}
for r in rows:
    name, zipc, county, lat, lon = r[2], r[1], r[4], float(r[9]), float(r[10])
    s = sett.setdefault(name, dict(zips=[], county=county, lat=lat, lon=lon))
    s['zips'].append(zipc)
_grp = {}
for n, v in sett.items():
    _grp.setdefault((v['lat'], v['lon']), []).append(n)
_gnames = {g for _, g in CITIES.values()}
_cj = {c['name']: (float(c['lat']), float(c['lng'])) for c in json.loads((HERE / 'geonames-hu-cities.json').read_text(encoding='utf-8'))}
_bad = [n for ns in _grp.values() if len(ns) > 1 for n in ns if n not in _gnames]
_good = {n: v for n, v in sett.items() if n not in _bad}
APPROX = set()
for n in _bad:  # közös koordináta = a GeoNames a megyeszékhelyre tette a falut (pl. Bő): GeoNames-városadat, különben a szomszédos irányítószámok átlaga
    if n in _cj:
        sett[n].update(lat=_cj[n][0], lon=_cj[n][1]); continue
    z = int(sett[n]['zips'][0])
    for w in (5, 10, 20):
        nb = [v for v in _good.values() if v['county'] == sett[n]['county'] and any(abs(int(q) - z) <= w for q in v['zips'])]
        if len(nb) >= 2:
            sett[n].update(lat=sum(v['lat'] for v in nb) / len(nb), lon=sum(v['lon'] for v in nb) / len(nb)); APPROX.add(n); break
    else:
        del sett[n]
for n, (la, lo) in CENTER_FIX.items():
    sett[n].update(lat=la, lon=lo)


def km(a, b):
    la1, lo1, la2, lo2 = map(math.radians, (a['lat'], a['lon'], b['lat'], b['lon']))
    h = math.sin((la2 - la1) / 2) ** 2 + math.cos(la1) * math.cos(la2) * math.sin((lo2 - lo1) / 2) ** 2
    return 6371 * 2 * math.asin(math.sqrt(h))


def allowed(cid, s):
    c = sett[CITIES[cid][1]]
    if cid in DUNA:
        return s['county'] == c['county']
    if c['county'] == 'SO':
        return s['county'] == 'SO'
    if cid in BALATON_N:
        return s['county'] != 'SO'
    return True


cover = {}  # település -> [(város, km)]
for cid, (_, gname) in CITIES.items():
    c = sett[gname]
    for name, s in sett.items():
        d = km(c, s)
        if d <= RMAX and allowed(cid, s):
            cover.setdefault(name, []).append((cid, round(d, 1)))

ALIAS = {n: 'Győr' for n in ['Ménfőcsanak', 'Győrszentiván', 'Gyirmót', 'Pinnyéd', 'Sárás', 'Kismegyer', 'Bácsa', 'Révfalu', 'Nádorváros', 'Adyváros', 'Marcalváros', 'Szabadhegy', 'Gyárváros', 'Újváros', 'Sziget', 'Ménfő', 'Likócs']}  # győri városrészek
ALIAS.update({'Badacsony': 'Badacsonytomaj'})
geo = dict(src='GeoNames (CC BY 4.0)', t=TIERS, a=ALIAS,
           c={cid: [disp, g] for cid, (disp, g) in CITIES.items()},
           s=[[n, ' '.join(sorted(set(sett[n]['zips']))), sorted(([c, d] for c, d in v), key=lambda x: x[1])[:4]]
              for n, v in sorted(((n, cover.get(n, [])) for n in sett), key=lambda kv: kv[0])])
geo_bytes = (json.dumps(geo, ensure_ascii=False, separators=(',', ':')) + '\n').encode('utf-8')
(FIX / 'assets/ui').mkdir(parents=True, exist_ok=True)
(FIX / 'assets/ui/eco-telepulesek.json').write_bytes(geo_bytes)
for f in ('eco-local.js', 'eco-local.css'):
    (FIX / 'assets/ui' / f).write_bytes((HERE / 'src' / f).read_bytes())
V = {f: sha12((FIX / 'assets/ui' / f).read_bytes()) for f in ('eco-local.js', 'eco-local.css', 'eco-telepulesek.json')}

esc = html.escape
rules = []
G = 'karpittisztitas-*.html'
SKIP = ['karpittisztitas-elotte-utana.html', 'karpittisztitas-matractisztitas.html']
rules += [
    dict(glob=G, pattern=r'(<span data-gyor-rating(?:="")?>)[^<]*(</span>)', new=r'\g<1>5,0 / 5 · 219 Google-vélemény\g<2>',
         why='F24: vélemények száma a gomb fölött (élőben a reviews worker frissíti)'),
    dict(glob=G, pattern=r'(<span>Előtte → utána</span></div>)<div class="gyor-photo-pair">.*?</div><h2>Ugyanaz a kanapé\.<br>Más összhatás\.</h2><p>[^<]*</p>',
         new=r'\g<1><div class="eco-ba" style="--pos:50%">'
             '<img src="img/kanape-csuszka-utana.webp" alt="Világos sarokkanapé az ECO Clean saját referenciafotóján – tisztítás után" width="960" height="720" fetchpriority="high" decoding="async">'
             '<img class="eco-ba-before" src="img/kanape-csuszka-elotte.webp" alt="Ugyanaz a világos sarokkanapé foltos ülőfelülettel – tisztítás előtt" width="960" height="720" fetchpriority="high" decoding="async">'
             '<span class="eco-ba-tag eco-ba-tag-before">Előtte</span><span class="eco-ba-tag eco-ba-tag-after">Utána</span><span class="eco-ba-line" aria-hidden="true"></span>'
             '<input class="eco-ba-range" type="range" min="0" max="100" value="50" aria-label="Előtte–utána összehasonlítás: húzd balra vagy jobbra">'
             '<span class="eco-ba-knob" aria-hidden="true">↔</span></div><span class="eco-ba-hint">Húzd a csúszkát. Saját munkánk, eredeti fotók; az utána-képet csak méretre és szögre igazítottuk.</span>'
             '<h2>Ugyanaz a kanapé.<br>Előtte és utána.</h2><p>A foltos, világos sarokkanapé a tisztítás előtt, és ugyanez a kanapé utána. A többi munkánkat lent, eredeti fotókon mutatjuk.</p>',
         why='F24: húzható előtte-utána csúszka a hero-ban (Zerorez-tanulság), fehér sarokkanapé (Chris kérése)'),
    dict(glob=G, pattern=r'(<div class="gyor-facts">)',
         new=r'\g<1><span><i aria-hidden="true"></i>Nyilvános alapárak · a kalkulátor előre mutatja az összeget</span>'
             '<span><i aria-hidden="true"></i>Bizonytalan vagy? <a href="https://m.me/EcoCleanGyor" target="_blank" rel="noopener" style="color:inherit;text-underline-offset:3px">Küldj fotót Messengeren</a>, előre megmondjuk, mire számíts</span>',
         why='F24: bizalomjelek'),
    dict(glob=G, pattern=r'</head>(?=\s*<body)', new=f'<link rel="stylesheet" href="ui/eco-local.css?v={V["eco-local.css"]}">\n</head>', why='F24: CSS', exclude=SKIP),
    dict(glob=G, pattern=r'</body>(?=\s*</html>)', new=f'<script src="ui/eco-local.js?v={V["eco-local.js"]}" defer></script>\n</body>', why='F24: JS', exclude=SKIP),
]

fee = lambda n: f'{n:,}'.replace(',', ' ') + ' Ft'
for cid, (disp, gname) in CITIES.items():
    page = f'karpittisztitas-{cid}.html'
    assert (REL / page).is_file(), page
    booking = cid not in DUNA
    rules.append(dict(glob=page, pattern=r'<div class="gyor-actions">', new=(
        f'<form class="eco-zip" data-eco-zip data-city="{cid}" data-booking="{1 if booking else 0}" data-src="ui/eco-telepulesek.json?v={V["eco-telepulesek.json"]}" role="search">'
        f'<label for="eco-zip-{cid}">Hol tisztítsunk? Írd be a településed vagy az irányítószámod:</label>'
        f'<div class="eco-zip-row"><input id="eco-zip-{cid}" type="text" inputmode="search" autocomplete="address-level2" list="eco-zip-list-{cid}" placeholder="pl. {esc(disp)} vagy {sorted(sett[gname]["zips"])[0]}">'
        f'<button type="submit">Kiszállás{" és szabad nap" if booking else "i díj"}</button></div><datalist id="eco-zip-list-{cid}"></datalist>'
        f'<div class="eco-zip-out" aria-live="polite"></div></form><div class="gyor-actions">'),
        why='F24: település/irányítószám → kiszállási díj' + (' + legközelebbi szabad nap' if booking else '')))
    near = sorted([(d, n) for n, v in cover.items() for c, d in v if c == cid and n != gname])
    z1 = [n for d, n in near if d <= 10]
    z2 = [n for d, n in near if 10 < d <= R]
    others = sorted((km(sett[gname], sett[g2]), c2, d2) for c2, (d2, g2) in CITIES.items() if c2 != cid)
    others = [(c2, d2) for d, c2, d2 in others if d <= 35][:6]
    far = {k: [n for n, v in sorted(cover.items()) if n != gname and 20 < min(x[1] for x in v) and any(c == cid and d <= k for c, d in v)] for k in (40,)}
    farhtml = ''.join(f'<p><strong>20–{k} km · {fee(f)}</strong><br>' + (esc(', '.join(far[k])) + '.' if far[k] else 'Ebben a sávban nincs hozzánk legközelebb eső település.') + '</p>' for k, f in TIERS[2:])
    lst = lambda xs: esc(', '.join(xs)) + '.' if xs else 'Ebben a sávban nincs külön település.'
    sec = (f'<section class="eco-local" id="kiszallasi-korzetek" aria-labelledby="eco-local-title-{cid}"><div class="gyor-shell">'
           f'<span class="gyor-eyebrow">{esc(disp)} és környéke · kiszállási körzetek</span>'
           f'<h2 id="eco-local-title-{cid}">Ide is kiszállunk.</h2>'
           f'<p class="eco-local-lead">A kiszállási díjat a település és {esc(disp)} központja közötti légvonalbeli távolság adja. '
           f'Fent, a kereső mezőben a településed nevével vagy irányítószámával azonnal látod a díjat'
           f'{" és a legközelebbi szabad napot" if booking else ""}. A végleges összeget a munka előtt egyeztetjük.</p>'
           f'<div class="eco-local-zones">'
           f'<div class="eco-local-zone"><h3>{esc(disp)}</h3><strong>{fee(3500)} / {fee(4000)}</strong><p>Belváros / külváros.</p></div>'
           f'<div class="eco-local-zone"><h3>10 km-en belül</h3><strong>{fee(4500)}</strong><p>{lst(z1)}</p></div>'
           f'<div class="eco-local-zone"><h3>10–20 km</h3><strong>{fee(5500)}</strong><p>{lst(z2)}</p></div></div>'
           f'<details class="eco-local-far"><summary>Távolabb, 20–40 km: {fee(6500)} kiszállás · települések listája</summary>{farhtml}'
           f'<p class="eco-local-src">Ezt a körzetet is online foglalhatod: a kalkulátorban válaszd „A város 40 km-es körzetében” lehetőséget. Ha egy település másik városunkhoz esik közelebb, annak az oldalán találod.</p></details>'
           + (f'<p class="eco-local-near">Közeli városoldalaink: ' + ''.join(f'<a href="karpittisztitas-{c2}.html">Kárpittisztítás {esc(d2)}</a>' for c2, d2 in others) + '</p>' if others else '')
           + '<p class="eco-local-src">Településadatok: GeoNames (CC BY 4.0). 40 km-nél távolabbra egyedi kiszállást telefonon egyeztetünk: <a href="tel:+36702408141" style="color:inherit">06 70 240 8141</a>.</p>'
           '</div></section>')
    rules.append(dict(glob=page, pattern=r'<section class="med-section med-faq"', new=sec + '<section class="med-section med-faq"',
                      why='F24: helyi körzetek szekció (településlista, közeli városoldalak)'))
    print(f'{cid:16} 10km={len(z1):3} 20km={len(z2):3} near={[c for c, _ in others]}')

(FIX / 'patches/post/f24-zr-local.json').write_text(json.dumps(rules, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
print(len(rules), 'szabály;', len(geo['s']), 'település;', len(geo_bytes), 'bájt geo', V)
