"""F26: 3D nappali bútorválasztó a kárpittisztítás oldalakra, puff, díszpárna és bárszék a díjszabásban.

    python release-support/room/gen_f26.py [renderek mappája]

Forrás: src/eco-room.{js,css}, bútorok.json (körvonalak a Blender-maszkból, marker-pontok). A képeket csak akkor gyártja újra,
ha megkapja a renderek mappáját (final.png, puff.png, parna.png, barszek.png; Pillow kell hozzá). Utána: site-fixes/build.py.
"""
import hashlib, json, sys
from pathlib import Path

HERE = Path(__file__).resolve().parent
FIX = HERE.parent / 'site-fixes'
OUT = FIX / 'assets'
v = lambda p: hashlib.sha256((OUT / p).read_bytes()).hexdigest()[:12]

if len(sys.argv) > 1:
    from PIL import Image
    src = Path(sys.argv[1])
    def save(name, out, size, q, box=None):
        im = Image.open(src / name).convert('RGB')
        (OUT / out).parent.mkdir(parents=True, exist_ok=True)
        (im.crop(box) if box else im).resize(size, Image.LANCZOS).save(OUT / out, 'WEBP', quality=q, method=6)
        print(out, (OUT / out).stat().st_size)
    save('final.png', 'studio/assets/nappali-3d-1920.webp', (1920, 960), 88)
    save('final.png', 'studio/assets/nappali-3d-1280.webp', (1280, 640), 86)
    for png, big, card in (('puff.png', 'puff-vilagos-nappali', 'pouf'), ('parna.png', 'diszparna-l-kanapen', 'pillow'), ('barszek.png', 'karpitozott-barszek-konyhapult', 'barstool')):
        save(png, f'studio/assets/{big}.webp', (960, 720), 82)
        save(png, f'assets/{card}-card.webp', (600, 400), 82, (0, 60, 1440, 1020))

items = json.loads((HERE / 'butorok.json').read_text(encoding='utf-8'))
js = (HERE / 'src/eco-room.js').read_text(encoding='utf-8')
for key, val in (('/*ITEMS*/[]', json.dumps(items, ensure_ascii=False, separators=(',', ':'))),
                 ('/*V1280*/', v('studio/assets/nappali-3d-1280.webp')), ('/*V1920*/', v('studio/assets/nappali-3d-1920.webp'))):
    assert key in js, key
    js = js.replace(key, val)
(OUT / 'ui/eco-room.js').write_text(js, encoding='utf-8', newline='\n')
(OUT / 'ui/eco-room.css').write_text((HERE / 'src/eco-room.css').read_text(encoding='utf-8'), encoding='utf-8', newline='\n')

WHY = 'F26: puff 3 500 Ft, díszpárna 1 000 Ft, bárszék 1 500 Ft (tulaj, 2026-12-08)'
NOT = 'F26: a díszpárna nem számít külön bútornak a kedvezménynél és a bútoronkénti kiegészítőknél'
C, rules = 'studio/configurator.js', []
add = lambda glob, old, new, why=WHY: rules.append(dict(glob=glob, old=old, new=new, why=why))
add(C, "mattress:'matrac-karpitozott-agy-vilagos-haloszoba.webp'}", "mattress:'matrac-karpitozott-agy-vilagos-haloszoba.webp',pouf:'puff-vilagos-nappali.webp',pillow:'diszparna-l-kanapen.webp',barstool:'karpitozott-barszek-konyhapult.webp'}")
entry = lambda id, label, price, dur, seats, image: f',\n  {{\n    "id": "{id}",\n    "label": "{label}",\n    "price": {price},\n    "duration": {dur},\n    "seats": {seats},\n    "image": "{image}",\n    "atkaPrice": 0\n  }}'
add(C, '"image": "office",\n    "atkaPrice": 0\n  }', '"image": "office",\n    "atkaPrice": 0\n  }' + entry('karpit_puff', 'Puff', 3500, 15, 1, 'pouf') + entry('karpit_parna', 'Díszpárna', 1000, 5, 0, 'pillow') + entry('karpit_barszek', 'Kárpitozott bárszék', 1500, 10, 1, 'barstool'))
mat = "{id:'mattress',label:'Matrac',ids:catalog.filter(p=>p.sides).map(p=>p.id)}"
add(C, mat, mat + ",\n    {id:'pouf',label:'Puff',ids:['karpit_puff']},\n    {id:'pillow',label:'Díszpárna',ids:['karpit_parna']},\n    {id:'barstool',label:'Bárszék',ids:['karpit_barszek']}")
add(C, 'input.items.length<=14', 'input.items.length<=20')
add(C, "counts[p.sides?'mattresses':'upholstery']+=i.count;", "if(i.id!=='karpit_parna')counts[p.sides?'mattresses':'upholstery']+=i.count;", NOT)
add(C, "  const money=n=>", "  const takes = (x,id)=>id!=='karpit_parna'&&id.startsWith(x.split('_')[0]+'_');\n  const money=n=>", NOT)
add(C, "items.some(i=>i.id.startsWith(x.split('_')[0]+'_'))),'A kieg", "items.some(i=>takes(x,i.id))),'A kieg", NOT)
add(C, "state.items.some(i=>i.id.startsWith(x.split('_')[0]+'_'))", "state.items.some(i=>takes(x,i.id))", NOT)
add(C, "state.items.some(i=>i.id.startsWith(c.dataset.extra.split('_')[0]+'_'))", "state.items.some(i=>takes(c.dataset.extra,i.id))", NOT)
for f, office, puff, parna, bar in (('ui/booking-live.js', 'Irodai szék', 'Puff', 'Díszpárna', 'Bárszék'), ('ui/booking-live-en.js', 'Office chair', 'Pouf', 'Decorative cushion', 'Bar stool')):
    o = f'"irodai_szek": {{ name: "{office}", price: 4500, duration: 15, atkaPrice: 0 }}'
    add(f, o, o + f',\n        "puff": {{ name: "{puff}", price: 3500, duration: 15, atkaPrice: 0 }},\n        "parna": {{ name: "{parna}", price: 1000, duration: 5, atkaPrice: 0 }},\n        "barszek": {{ name: "{bar}", price: 1500, duration: 10, atkaPrice: 0 }}')
    add(f, "irodai_szek:'office'})[id]", "irodai_szek:'office',puff:'pouf',parna:'pillow',barszek:'barstool'})[id]")
    add(f, 'irodai_szek: 1 };', 'irodai_szek: 1, puff: 1, parna: 0, barszek: 1 };')
    add(f, '(seatMap[id] || 1)', '(seatMap[id] ?? 1)')
    add(f, 'totalItems += item.count;', "if (id !== 'parna') totalItems += item.count; // a díszpárna nem külön bútor", NOT)
    add(f, 'hasKarpit = true;', "if (id !== 'parna') hasKarpit = true;", NOT)
    add(f, '.filter(([fid, _]) => fid.startsWith(info.category))', ".filter(([fid, _]) => fid.startsWith(info.category) && fid !== 'karpit_parna')", NOT)
dump = lambda p, r: (FIX / 'patches' / p).write_text(json.dumps(r, ensure_ascii=False, indent=1) + '\n', encoding='utf-8', newline='\n')
dump('f26-room.json', rules)

post = []
for glob, up in (('karpittisztitas-*.html', ''), ('en/upholstery-cleaning-*.html', '../')):
    post.append(dict(glob=glob, pattern=r'(<script src="(?:\.\./)?studio/configurator\.js\?v=[0-9a-f]{12}" defer="">)',
                     new=f'<link rel="stylesheet" href="{up}ui/eco-room.css?v={v("ui/eco-room.css")}">\\1', why='F26: 3D bútorválasztó stílusa'))
    post.append(dict(glob=glob, pattern=r'(<script src="(?:\.\./)?studio/interactions\.js\?v=[0-9a-f]{12}" defer="">)',
                     new=f'<script src="{up}ui/eco-room.js?v={v("ui/eco-room.js")}" defer=""></script>\\1', why='F26: 3D bútorválasztó (a kalkulátor után fut)'))
dump('post/f26-room.json', post)
print(len(rules), '+', len(post), 'szabály', (OUT / 'ui/eco-room.js').stat().st_size, 'bájt js')
