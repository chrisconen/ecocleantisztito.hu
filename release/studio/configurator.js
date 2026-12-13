/* ECO Clean Studio: main-booking tariff, local calculations, no network writes. */
(function (global) {
  'use strict';
  const english=typeof document!=='undefined'&&document.documentElement.lang==='en';
  // magyar -> angol, a hosszabb kifejezés elöl; a smoke.py jelzi, ha egy szöveg kimarad
  const EN=[
    ['Tájékoztató kalkuláció. Az anyagot, a méretet és az állapotot a munka előtt egyeztetjük. A következő oldalon átnézheted és átveheted az összeállítást, majd megadhatod az adataidat és kiválaszthatod az időpontot.','This is an estimate. We agree on the fabric, size and condition with you before work begins. On the next page you can review and import your selection, then enter your details and choose an appointment.'],
    ['A kiegészítést minden érintett bútorra számoljuk. A foltkezelés ülőhelyszámai: szófa 3, L kanapé 4, U kanapé 6, szófa-ágy 3, garnitúra 6, fotel és szék 1.','Extras are charged for every piece of furniture they apply to. Seats counted for stain treatment: sofa 3, L-shaped sofa 4, U-shaped sofa 6, sofa bed 3, suite 6, armchair and chair 1.'],
    ['Folteltávolítást és higiénikus nedves tisztítást is kérsz? A matrac hozzáadása után válaszd lent, a kiegészítőknél.','Would you like stain removal and hygienic wet cleaning too? Add the mattress, then choose it below under the extras.'],
    ['Többféle kanapé vagy matrac? A típusváltás után a korábban hozzáadott tételek megmaradnak az összesítőben.','Different sofas or mattresses? Items you have already added stay in the summary when you change the type.'],
    ['Poratkák, bőrhulladék, atkatojások és atkaürülék eltávolítása száraz kezeléssel.','Dry removal of dust mites, skin flakes, mite eggs and mite droppings.'],
    ['Az atkairtás nem jelent garantált teljes atka- vagy allergénmentességet.','Dust-mite treatment cannot guarantee the removal of every mite or allergen.'],
    [' egy gondosan berendezett, világos enteriőrben – generált illusztráció',' in a bright, carefully furnished interior – generated illustration'],
    ['Az árkalkuláció jelenleg nem tölthető be. Egyeztetés: 06 70 240 8141.','The price calculator is unavailable right now. Please call us: 06 70 240 8141.'],
    ['Folteltávolítás és higiénikus nedves matractisztítás','Stain removal and hygienic wet mattress cleaning'],
    ['Nagyobb összeállítás · egyedi időpontegyeztetés','Larger order · we will arrange an appointment with you'],
    ['Az alapár atka- és allergénkezelést tartalmaz','The base price includes dust-mite and allergen treatment'],
    ['Kiszállással együtt · tájékoztató összeg','Including travel · estimate'],
    ['Kiszállás nélkül · válassz körzetet','Excluding travel · choose a zone'],
    ['Ágykeret, fejtámla tisztítása','Bed frame and headboard cleaning'],
    [': tétel törlése, minden darab',': remove item, all pieces'],
    ['Ágyazható felület tisztítása','Sofa bed surface cleaning'],
    ['Legalább 3 bútor kedvezménye','3 or more items discount'],
    ['Típus és tisztítandó felület','Type and surface to clean'],
    [' törölve az összeállításból.',' removed from your selection.'],
    ['Szófa, szófa-ágy, garnitúra','Sofa, sofa bed, suite'],
    ['A város 10 km-es körzetében','Up to 10 km from town'],
    ['A város 20 km-es körzetében','Up to 20 km from town'],
    ['A város 40 km-es körzetében','Up to 40 km from town'],
    ['Kárpit + matrac kedvezmény','Upholstery + mattress discount'],
    ['Atka- és allergénkezelés','Dust-mite and allergen treatment'],
    [': kiválasztott darabszám',': selected quantity'],
    ['Kárpitozott irodai szék','Upholstered office chair'],
    [': darabszám csökkentése',': decrease quantity'],
    ['Az összeállítás szövege','Your selection as text'],
    ['Válaszd ki a bútorokat.','Choose your furniture.'],
    ['Tájékoztató végösszeg: ','Estimated total: '],
    ['Kárpitozott ebédlőszék','Upholstered dining chair'],
    ['Kiegészítő gondoskodás','Optional extras'],
    ['Árkalkuláció összesítő','Price summary'],
    ['Tovább a megrendelőhöz','Continue to booking'],
    ['Másolható összeállítás','Copy your selection'],
    ['Extra folteltávolítás','Extra stain removal'],
    [': darabszám növelése',': increase quantity'],
    ['Egyeztetek telefonon','Discuss by phone'],
    ['Összeállítás törlése','Clear selection'],
    ['Szófa (2 személyes)','Sofa (2-seater)'],
    ['Kárpitozott bárszék','Upholstered bar stool'],
    ['Kárpitozott fotel','Upholstered armchair'],
    ['Franciaágy matrac','Double mattress'],
    ['Az összeállításod','Your selection'],
    ['Válassz körzetet','Choose a zone'],
    ['3+2+1 garnitúra','3+2+1 living-room suite'],
    ['Egyágyas matrac','Single mattress'],
    ['L alakú kanapé','L-shaped sofa'],
    ['U alakú kanapé','U-shaped sofa'],
    ['Kiságy matrac','Cot mattress'],
    ['Szagtalanítás','Odour removal'],
    ['Tétel törlése','Remove item'],
    ['Gyerekmatrac','Children’s mattress'],
    [' · egy oldal',' · one side'],
    [' · két oldal',' · both sides'],
    ['Kiszállás · ','Travel · '],
    [' és környéke',' and surrounding areas'],
    ['Sarokkanapé','Corner sofa'],
    ['Irodai szék','Office chair'],
    ['Impregnálás','Fabric protection'],
    ['Ebédlőszék','Dining chair'],
    ['Szófa-ágy','Sofa bed'],
    ['Díszpárna','Decorative cushion'],
    ['/ ülőhely','/ seat'],
    ['Atkairtás','Dust-mite treatment'],
    ['/ matrac','/ mattress'],
    ['Belváros','Town centre'],
    ['Külváros','Outskirts'],
    ['Bárszék','Bar stool'],
    ['/ bútor','/ piece of furniture'],
    ['/ oldal','/ side'],
    ['Matrac','Mattress'],
    ['Fotel','Armchair'],
    ['Puff','Pouf'],
    ['/ db','/ item']
  ];
  const tr=s=>english?EN.reduce((x,[hu,en])=>x.split(hu).join(en),s).replace(/ · (\d+) db\b/g,' × $1').replace(/(\d) db\b/g,'$1'):s;
  const cityNames = {gyor:'Győr',mosonmagyarovar:'Mosonmagyaróvár',csorna:'Csorna',kapuvar:'Kapuvár',sopron:'Sopron',fertod:'Fertőd',szombathely:'Szombathely',koszeg:'Kőszeg',sarvar:'Sárvár',veszprem:'Veszprém',papa:'Pápa',ajka:'Ajka',tata:'Tata',tatabanya:'Tatabánya',komarom:'Komárom',balatonfured:'Balatonfüred',tihany:'Tihany',balatonalmadi:'Balatonalmádi',balatonfuzfo:'Balatonfűzfő',balatonkenese:'Balatonkenese',revfulop:'Révfülöp',badacsony:'Badacsony',siofok:'Siófok',zamardi:'Zamárdi',balatonszemes:'Balatonszemes',balatonfoldvar:'Balatonföldvár',balatonlelle:'Balatonlelle',balatonboglar:'Balatonboglár',fonyod:'Fonyód',keszthely:'Keszthely',heviz:'Hévíz',tapolca:'Tapolca'};
  const allowedCities = ['badacsony','balatonalmadi','balatonboglar','balatonfoldvar','balatonfured','balatonfuzfo','balatonkenese','balatonlelle','balatonszemes','fonyod','gyor','heviz','keszthely','komarom','mosonmagyarovar','papa','revfulop','siofok','sopron','szombathely','koszeg','sarvar','tapolca','tata','tatabanya','tihany','veszprem','zamardi'];
  Object.keys(cityNames).forEach(id=>{if(!allowedCities.includes(id))delete cityNames[id];});
  const excluded = ['kalocsa','baja','kiskoros','szekszard','paks','solt','dunafoldvar'];
  const images = {sofa:'szofa-lenkarpit-varosi-nappali.webp','l-sofa':'l-alaku-kanape-vilagos-nappali.webp','u-sofa':'l-alaku-kanape-vilagos-nappali.webp',armchair:'fotel-bukle-olvasosarok.webp',dining:'karpitozott-ebedloszek-tolgy-etkezo.webp','sofa-bed':'szofa-agy-nyitott-vilagos-nappali.webp',suite:'garnitura-3-2-1-vilagos-nappali.webp',office:'karpitozott-irodai-szek-dolgozoszoba.webp',mattress:'matrac-karpitozott-agy-vilagos-haloszoba.webp',pouf:'puff-vilagos-nappali.webp',pillow:'diszparna-l-kanapen.webp',barstool:'karpitozott-barszek-konyhapult.webp'};
  const catalog = [
  {
    "id": "karpit_szofa",
    "label": "Szófa (2 személyes)",
    "price": 10500,
    "duration": 40,
    "seats": 3,
    "image": "sofa",
    "atkaPrice": 3500,
    "agyazhatoPrice": 2500
  },
  {
    "id": "karpit_szofa_agy",
    "label": "Szófa-ágy",
    "price": 15000,
    "duration": 50,
    "seats": 3,
    "image": "sofa-bed",
    "atkaPrice": 3500
  },
  {
    "id": "karpit_garnitura",
    "label": "3+2+1 garnitúra",
    "price": 25000,
    "duration": 90,
    "seats": 6,
    "image": "suite",
    "atkaPrice": 7000
  },
  {
    "id": "karpit_l_kanape",
    "label": "L alakú kanapé",
    "price": 15000,
    "duration": 50,
    "seats": 4,
    "image": "l-sofa",
    "atkaPrice": 3500,
    "agyazhatoPrice": 2500
  },
  {
    "id": "karpit_u_kanape",
    "label": "U alakú kanapé",
    "price": 17500,
    "duration": 60,
    "seats": 6,
    "image": "u-sofa",
    "atkaPrice": 3500,
    "agyazhatoPrice": 2500
  },
  {
    "id": "karpit_fotel",
    "label": "Kárpitozott fotel",
    "price": 5000,
    "duration": 20,
    "seats": 1,
    "image": "armchair",
    "atkaPrice": 0
  },
  {
    "id": "karpit_ebedlo_szek",
    "label": "Kárpitozott ebédlőszék",
    "price": 2500,
    "duration": 10,
    "seats": 1,
    "image": "dining",
    "atkaPrice": 0
  },
  {
    "id": "karpit_irodai_szek",
    "label": "Kárpitozott irodai szék",
    "price": 4500,
    "duration": 15,
    "seats": 1,
    "image": "office",
    "atkaPrice": 0
  },
  {
    "id": "karpit_puff",
    "label": "Puff",
    "price": 3500,
    "duration": 15,
    "seats": 1,
    "image": "pouf",
    "atkaPrice": 0
  },
  {
    "id": "karpit_parna",
    "label": "Díszpárna",
    "price": 1000,
    "duration": 5,
    "seats": 0,
    "image": "pillow",
    "atkaPrice": 0
  },
  {
    "id": "karpit_barszek",
    "label": "Kárpitozott bárszék",
    "price": 1500,
    "duration": 10,
    "seats": 1,
    "image": "barstool",
    "atkaPrice": 0
  },
  {
    "id": "matrac_egyagyas_a",
    "label": "Egyágyas matrac · egy oldal",
    "price": 6000,
    "duration": 25,
    "sides": 1,
    "image": "mattress",
    "wetPrice": 4500,
    "framePrice": 6000
  },
  {
    "id": "matrac_egyagyas_ab",
    "label": "Egyágyas matrac · két oldal",
    "price": 9000,
    "duration": 40,
    "sides": 2,
    "image": "mattress",
    "wetPrice": 4500,
    "framePrice": 6000
  },
  {
    "id": "matrac_francia_a",
    "label": "Franciaágy matrac · egy oldal",
    "price": 9000,
    "duration": 35,
    "sides": 1,
    "image": "mattress",
    "wetPrice": 4500,
    "framePrice": 6000
  },
  {
    "id": "matrac_francia_ab",
    "label": "Franciaágy matrac · két oldal",
    "price": 15000,
    "duration": 55,
    "sides": 2,
    "image": "mattress",
    "wetPrice": 4500,
    "framePrice": 6000
  },
  {
    "id": "matrac_gyerek_a",
    "label": "Gyerekmatrac · egy oldal",
    "price": 6000,
    "duration": 15,
    "sides": 1,
    "image": "mattress",
    "wetPrice": 3500,
    "framePrice": 6000
  },
  {
    "id": "matrac_gyerek_ab",
    "label": "Gyerekmatrac · két oldal",
    "price": 8000,
    "duration": 25,
    "sides": 2,
    "image": "mattress",
    "wetPrice": 3500,
    "framePrice": 6000
  },
  {
    "id": "matrac_kisagy_a",
    "label": "Kiságy matrac · egy oldal",
    "price": 4500,
    "duration": 10,
    "sides": 1,
    "image": "mattress",
    "wetPrice": 3500,
    "framePrice": 6000
  },
  {
    "id": "matrac_kisagy_ab",
    "label": "Kiságy matrac · két oldal",
    "price": 7000,
    "duration": 20,
    "sides": 2,
    "image": "mattress",
    "wetPrice": 3500,
    "framePrice": 6000
  }
];
  const groups = [
    {id:'sectional',label:'Sarokkanapé',ids:['karpit_l_kanape','karpit_u_kanape']},
    {id:'sofa',label:'Szófa, szófa-ágy, garnitúra',ids:['karpit_szofa','karpit_szofa_agy','karpit_garnitura']},
    {id:'armchair',label:'Fotel',ids:['karpit_fotel']},
    {id:'dining',label:'Ebédlőszék',ids:['karpit_ebedlo_szek']},
    {id:'office',label:'Irodai szék',ids:['karpit_irodai_szek']},
    {id:'mattress',label:'Matrac',ids:catalog.filter(p=>p.sides).map(p=>p.id)},
    {id:'pouf',label:'Puff',ids:['karpit_puff']},
    {id:'pillow',label:'Díszpárna',ids:['karpit_parna']},
    {id:'barstool',label:'Bárszék',ids:['karpit_barszek']}
  ];
  const extras = {
  "karpit_folteltavolitas": {
    "label": "Extra folteltávolítás",
    "price": 2500,
    "basis": "seats",
    "duration": 10,
    "unit": "ülőhely"
  },
  "karpit_impregnalas": {
    "label": "Impregnálás",
    "price": 3500,
    "basis": "upholstery",
    "duration": 15,
    "unit": "bútor"
  },
  "karpit_szagtalanitas": {
    "label": "Szagtalanítás",
    "price": 3000,
    "basis": "upholstery",
    "duration": 10,
    "unit": "bútor"
  },
  "matrac_nedves_tisztitas": {
    "label": "Folteltávolítás és higiénikus nedves matractisztítás",
    "price": 3500,
    "basis": "sides",
    "duration": 20,
    "unit": "oldal",
    "priceKey": "wetPrice"
  },
  "matrac_agykeret": {
    "label": "Ágykeret, fejtámla tisztítása",
    "price": 6000,
    "basis": "mattresses",
    "duration": 15,
    "unit": "matrac",
    "priceKey": "framePrice"
  }
};
  const zones = {belvaros:{label:'Belváros',fee:3500},kulso:{label:'Külváros',fee:4000},'20km':{label:'A város 10 km-es körzetében',fee:4500},'40km':{label:'A város 20 km-es körzetében',fee:5500},'80km':{label:'A város 40 km-es körzetében',fee:6500}};
  const byId=Object.fromEntries(catalog.map(p=>[p.id,p]));
  const sofa = id=>['karpit_szofa','karpit_szofa_agy','karpit_l_kanape','karpit_u_kanape','karpit_garnitura'].includes(id);
  const offers = (id,x)=>sofa(id)&&byId[id][x==='atkairtas'?'atkaPrice':'agyazhatoPrice']>0;
  const takes = (x,id)=>id!=='karpit_parna'&&id.startsWith(x.split('_')[0]+'_');
  const money=n=>new Intl.NumberFormat(english?'en-GB':'hu-HU').format(n)+(english?' HUF':' Ft');
  const escape=s=>String(s).replace(/[&<>"']/g,c=>({'&':'&amp;','<':'&lt;','>':'&gt;','"':'&quot;',"'":'&#39;'}[c]));
  function assert(ok,message){if(!ok)throw new TypeError(message);}
  function keys(value,allowed){assert(value&&typeof value==='object'&&!Array.isArray(value),'Hibás adatformátum.');assert(Object.keys(value).every(k=>allowed.includes(k)),'Ismeretlen adatmező.');}

  // Only these three upholstery pages can hand a basket to one another.
  const townCodes = {tata:['2835','2890'],tatabanya:['2800'],komarom:['2900','2903','2921']};
  const isTown = key => Object.hasOwn(townCodes,key);
  const ownPage = city => 'karpittisztitas-'+city+'.html';
  const townPages = Object.keys(townCodes).map(ownPage);
  const townZone = zone => ['','belvaros','kulso'].includes(zone);
  const localOnly = s => isTown(s.city) && townPages.includes(s.sourcePage) &&
    (s.sourcePage!==ownPage(s.city) || ['belvaros','kulso'].includes(s.travelZone));
  function townError(name,zip,region,zone,en){
    const text=name.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
    const byName=isTown(text)?text:null;
    const byZip=Object.keys(townCodes).find(k=>townCodes[k].includes(zip));
    if(!byName&&!byZip)return '';
    if(byName&&/^\d{4}$/.test(zip)&&byName!==byZip)
      return en?'The postcode and town do not match. Please check the address.':'Az irányítószám és a település eltér. Ellenőrizd a címet.';
    const id=byName||byZip;
    if(id!==region||!zone||!townZone(zone))
      return en?'Select '+cityNames[id]+' and its city centre or outskirts rate, then check the appointment.':'A címhez válaszd '+cityNames[id]+' saját régióját és a belvárosi vagy külvárosi díjat, majd ellenőrizd az időpontot.';
    return '';
  }
  function restrictTravel(only){
    document.querySelectorAll('[name="travelZone"]').forEach(r=>{
      if(!townZone(r.value)){
        r.disabled=only;
        const label=r.closest('label');
        if(label)label.style.display=only?'none':'';
      }
    });
    document.querySelectorAll('[data-travel="booking"] option').forEach(o=>{
      if(!townZone(o.value))o.hidden=o.disabled=only;
    });
  }
  function changeTown(state,next){
    if(state.townOnly && state.townOnly!==next){state.townOnly=null;restrictTravel(false);}
    if(state.city && state.city!==next && (isTown(state.city)||isTown(next))){
      state.travelZone=null;
      document.querySelectorAll('input[name="travelZone"]').forEach(r=>r.checked=false);
    }
  }
  function validate(input, allowEmpty=false){
    keys(input,['version','sourcePage','city','travelZone','items','extras']);
    assert(input.version===1,'Ismeretlen összeállítás-verzió.');
    assert(Object.hasOwn(cityNames,input.city)&&!excluded.includes(input.city),'Ehhez a városhoz nem tartozik online foglalás.');
    assert(((['koszeg','sarvar'].includes(input.city) ? input.sourcePage==='karpittisztitas-szombathely.html' && ['','belvaros','kulso'].includes(input.travelZone) : ['karpittisztitas-'+input.city+'.html','matractisztitas-'+input.city+'.html'].includes(input.sourcePage)) || (isTown(input.city) && townPages.includes(input.sourcePage) && townZone(input.travelZone))),'A forrásoldal és a város nem egyezik.');
    assert(input.travelZone===''||Object.hasOwn(zones,input.travelZone),'Ismeretlen kiszállási körzet.');
    assert(Array.isArray(input.items)&&input.items.length<=20&&(allowEmpty||input.items.length>0),'Válassz legalább egy bútort.');
    const seen=new Set();
    const items=input.items.map(item=>{
      keys(item,['id','count','upsells']);
      assert(Object.hasOwn(byId,item.id)&&!seen.has(item.id),'Ismeretlen vagy ismétlődő bútortípus.');seen.add(item.id);
      assert(Number.isSafeInteger(item.count)&&item.count>=1&&item.count<=99,'A darabszám 1 és 99 közötti egész szám lehet.');
      assert(Array.isArray(item.upsells)&&item.upsells.length<=2&&new Set(item.upsells).size===item.upsells.length&&item.upsells.every(x=>offers(item.id,x)&&['atkairtas','agyazhato'].includes(x)),'Ehhez a bútorhoz nem választható ez a kiegészítés.');
      return {id:item.id,count:item.count,upsells:[...item.upsells]};
    });
    assert(Array.isArray(input.extras)&&input.extras.length<=5&&new Set(input.extras).size===input.extras.length&&input.extras.every(x=>Object.hasOwn(extras,x)),'Ismeretlen vagy ismétlődő kiegészítés.');
    assert(input.extras.every(x=>items.some(i=>takes(x,i.id))),'A kiegészítéshez válassz megfelelő bútort.');
    return {version:1,sourcePage:input.sourcePage,city:input.city,travelZone:input.travelZone,items,extras:[...input.extras]};
  }
  function itemAt(id){return byId[id];}
  const travelAt=(city,zone)=>zones[zone].fee;
  function calculate(input){
    const s=validate(input,true),lines=[],counts={upholstery:0,mattresses:0,seats:0,sides:0};let subtotal=0,duration=0;
    const add=(label,amount,itemId)=>{subtotal+=amount;lines.push({label,amount,...(itemId?{itemId}:{})});};
    s.items.forEach(i=>{const p=itemAt(i.id,s);add(i.count+' × '+p.label,p.price*i.count,i.id);duration+=p.duration*i.count;if(i.id!=='karpit_parna')counts[p.sides?'mattresses':'upholstery']+=i.count;counts.seats+=(p.seats||0)*i.count;counts.sides+=(p.sides||0)*i.count;i.upsells.forEach(x=>{add((x==='atkairtas'?'Atkairtás':'Ágyazható felület tisztítása')+' · '+i.count+' db',p[x==='atkairtas'?'atkaPrice':'agyazhatoPrice']*i.count);duration+=(x==='atkairtas'?15:20)*i.count;});});
    s.extras.forEach(x=>{const e=extras[x];if(e.priceKey){s.items.filter(i=>i.id.startsWith('matrac_')).forEach(i=>{const p=itemAt(i.id,s),n=i.count*(e.basis==='sides'?p.sides:1);add(e.label+' · '+p.label,p[e.priceKey]*n);duration+=e.duration*n;});}else{const n=counts[e.basis];add(e.label,e.price*n);duration+=e.duration*(e.basis==='seats'?Math.ceil(n/2):n);}});
    const travelFee=s.items.length&&s.travelZone?travelAt(s.city,s.travelZone):0;if(s.items.length&&s.travelZone)add('Kiszállás · '+zones[s.travelZone].label,travelFee);
    const percent=counts.upholstery&&counts.mattresses?10:counts.upholstery+counts.mattresses>=3?5:0,discount=Math.round(subtotal*percent/100);
    if(discount)lines.push({label:percent===10?'Kárpit + matrac kedvezmény · 10%':'Legalább 3 bútor kedvezménye · 5%',amount:-discount});
    return {subtotal,discount,discountPercent:percent,total:subtotal-discount,duration,isLargeOrder:duration>480,travelFee,lines,counts};
  }
  function assertTariff(pricing,upsells,discounts,input){
    const s=validate(input),message='Az online díjak időközben változtak. Kérjük, állítsd össze újra a tételeket a megrendelőben.';
    for(const i of s.items){const sep=i.id.indexOf('_'),p=pricing[i.id.slice(0,sep)]?.[i.id.slice(sep+1)],expected=itemAt(i.id,s);
      assert(p&&['price','duration','sides'].every(k=>expected[k]===undefined||p[k]===expected[k]),message);
      for(const x of i.upsells){const k=x==='atkairtas'?'atkaPrice':'agyazhatoPrice';assert(p[k]===expected[k],message);}
      for(const x of s.extras){const e=extras[x];if(e.priceKey&&i.id.startsWith('matrac_'))assert(p[e.priceKey]===expected[e.priceKey],message);}
    }
    if(s.travelZone)assert(pricing.travelZones[s.travelZone]?.fee===travelAt(s.city,s.travelZone),message);
    assert(discounts.combo.percent===10&&discounts.quantity3.percent===5,message);
    for(const x of s.extras){const sep=x.indexOf('_'),a=upsells[x.slice(0,sep)]?.[x.slice(sep+1)],e=extras[x];
      assert(a&&a.duration===e.duration&&a.priceType===(e.basis==='seats'?'perSeat':e.basis==='sides'?'perSide':'perItem')&&(e.priceKey?a.priceKey===e.priceKey:a.price===e.price),message);
    }
    return true;
  }
  function encode(input){return '#booking?eco-config='+encodeURIComponent(JSON.stringify(validate(input)));}
  function decode(hash){assert(typeof hash==='string'&&hash.length<=8192&&hash.startsWith('#booking?eco-config='),'Hibás vagy túl hosszú összeállítás.');return validate(JSON.parse(decodeURIComponent(hash.slice(20))));}
  function imageFor(root,item){let map={};try{map=JSON.parse(root.dataset.imageMap||'{}');}catch{}const entry=map[item.image];return {src:(root.dataset.assets||'studio/assets').replace(/\/$/,'')+'/'+(typeof entry==='string'?entry:entry?.file||images[item.image]),alt:!english&&entry?.alt||tr((item.image==='u-sofa'?'Sarokkanapé':item.label)+' egy gondosan berendezett, világos enteriőrben – generált illusztráció'),width:Number.isSafeInteger(entry?.width)&&entry.width>0?entry.width:960,height:Number.isSafeInteger(entry?.height)&&entry.height>0?entry.height:720};}
  let counter=0;
  function mount(root){
    if(root.ecoStudioConfigurator)return root.ecoStudioConfigurator;
    const prefix='studio-config-'+(++counter);let city=root.dataset.city;
    const state=validate({version:1,sourcePage:root.dataset.sourcePage||location.pathname.split('/').pop(),city,travelZone:city==='gyor'?'belvaros':'',items:[],extras:[]},true);
    const choices=Object.fromEntries(groups.map(g=>[g.id,g.ids[0]]));
    root.classList.add('med-config');
    root.innerHTML=tr(`<div class="med-config-layout"><div class="med-config-main"><div class="med-config-products">${groups.map(g=>{const p=itemAt(g.ids[0],state),im=imageFor(root,p);return `<article class="med-product" data-group="${g.id}"><img class="med-product-image" src="${escape(im.src)}" alt="${escape(im.alt)}" width="${im.width}" height="${im.height}" loading="lazy"><div class="med-product-body"><h3>${g.label}</h3><p class="med-product-price" data-unit-price>${money(p.price)} / db</p>${g.id==='mattress'?`<div class="studio-mattress-note"><strong>Az alapár atka- és allergénkezelést tartalmaz</strong><p>Poratkák, bőrhulladék, atkatojások és atkaürülék eltávolítása száraz kezeléssel.</p><a href="#${prefix}-matrac_nedves_tisztitas" data-extra-guide>Folteltávolítást és higiénikus nedves tisztítást is kérsz? A matrac hozzáadása után válaszd lent, a kiegészítőknél. <span aria-hidden="true">↓</span></a></div>`:''}${g.ids.length>1?`<label class="med-config-field" for="${prefix}-${g.id}"><span>Típus és tisztítandó felület</span><select id="${prefix}-${g.id}" data-variant>${g.ids.map(id=>`<option value="${id}">${byId[id].label}</option>`).join('')}</select></label>`:`<p class="med-product-type">${p.label}</p>`}<div class="med-config-quantity"><button type="button" data-delta="-1" aria-label="${g.label}: darabszám csökkentése" disabled>−</button><output data-count aria-label="${g.label}: kiválasztott darabszám">0 db</output><button type="button" data-delta="1" aria-label="${g.label}: darabszám növelése">+</button></div>${sofa(p.id)?`<div class="med-product-options"><label class="med-config-check"><input type="checkbox" data-item-extra="atkairtas"><span>Atka- és allergénkezelés<small>+ ${money(p.atkaPrice)} / db</small></span></label><label class="med-config-check"><input type="checkbox" data-item-extra="agyazhato"><span>Ágyazható felület tisztítása<small>+ ${money(p.agyazhatoPrice)} / db</small></span></label></div>`:''}</div></article>`;}).join('')}</div><p class="med-config-note">Többféle kanapé vagy matrac? A típusváltás után a korábban hozzáadott tételek megmaradnak az összesítőben.</p><fieldset class="med-config-extras"><legend>Kiegészítő gondoskodás</legend>${Object.entries(extras).map(([id,e])=>`<label class="med-config-check" id="${prefix}-${id}" tabindex="-1"><input type="checkbox" data-extra="${id}" disabled><span>${e.label}<small>+ ${money(e.price)}${e.priceKey==='wetPrice'?(english?' and up':'-tól'):''} / ${e.unit}</small></span></label>`).join('')}<p class="med-config-note">A kiegészítést minden érintett bútorra számoljuk. A foltkezelés ülőhelyszámai: szófa 3, L kanapé 4, U kanapé 6, szófa-ágy 3, garnitúra 6, fotel és szék 1. ${english?'Wet cleaning usually needs 6–12 hours to dry. Use furniture only when fully dry. Mattress extras depend on the type and treated sides; the summary shows the exact amount.':'Nedves kezelés után általában 4–12 órával, speciális matracmélymosás után körülbelül 24 órával számolj. Csak teljes száradás után használd a bútort. A matrac kiegészítőinek pontos díja a típustól és a kezelt oldalak számától függ; az összesítőben látod.'} Az atkairtás nem jelent garantált teljes atka- vagy allergénmentességet.</p></fieldset><label class="med-config-field" for="${prefix}-zone"><span>Kiszállás · ${cityNames[city]} és környéke</span><select id="${prefix}-zone" data-zone><option value="">Válassz körzetet</option>${Object.entries(zones).map(([id,z])=>`<option value="${id}">${z.label} · ${money(travelAt(city,id))}</option>`).join('')}</select></label></div><aside class="med-config-summary" aria-label="Árkalkuláció összesítő"><span class="med-config-eyebrow">Az összeállításod</span><output class="med-config-total" aria-live="polite" aria-atomic="true">0 Ft</output><p class="med-config-summary-status"></p><ul class="med-config-breakdown"></ul><p class="studio-removal-status" role="status"></p><p class="med-config-note">Tájékoztató kalkuláció. Az anyagot, a méretet és az állapotot a munka előtt egyeztetjük. A következő oldalon átnézheted és átveheted az összeállítást, majd megadhatod az adataidat és kiválaszthatod az időpontot.</p><div class="med-config-actions"><a class="med-config-button" data-booking-handoff aria-disabled="true" tabindex="-1">Tovább a megrendelőhöz</a><a class="med-config-button med-config-button-secondary" href="tel:+36702408141">Egyeztetek telefonon</a></div><p class="med-config-note" data-handoff-status role="status"></p><details class="med-email-fallback"><summary>Másolható összeállítás</summary><textarea readonly rows="6" aria-label="Az összeállítás szövege" data-summary-text></textarea></details><button class="med-config-reset" type="button" data-reset>Összeállítás törlése</button></aside></div>`);
    root.querySelector('[data-zone]').value=state.travelZone;
    function update(){
      root.querySelectorAll('[data-extra]').forEach(c=>{const e=extras[c.dataset.extra];if(e.priceKey){const min=Math.min(...catalog.filter(p=>p.sides).map(p=>itemAt(p.id,state)[e.priceKey]));c.closest('label').querySelector('small').textContent='+ '+money(min)+(english?' and up':'-tól')+tr(' / '+e.unit);}});

      state.extras=state.extras.filter(x=>state.items.some(i=>takes(x,i.id)));
      const r=calculate(state);root.querySelector('.med-config-total').textContent=money(r.total);
      root.querySelector('.med-config-summary-status').textContent=tr(!state.items.length?'Válaszd ki a bútorokat.':r.isLargeOrder?'Nagyobb összeállítás · egyedi időpontegyeztetés':state.travelZone?'Kiszállással együtt · tájékoztató összeg':'Kiszállás nélkül · válassz körzetet');
      const list=root.querySelector('.med-config-breakdown');list.replaceChildren();r.lines.forEach(l=>{const li=document.createElement('li');li.className='med-config-line';const span=document.createElement('span'),strong=document.createElement('strong');span.textContent=tr(l.label);strong.textContent=money(l.amount);li.append(span,strong);if(l.itemId){const remove=document.createElement('button');remove.type='button';remove.className='studio-remove-item';remove.dataset.removeItem=l.itemId;remove.setAttribute('aria-label',tr(byId[l.itemId].label+': tétel törlése, minden darab'));remove.innerHTML='<svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.6" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true" focusable="false"><path d="M3 6h18M9 6V4h6v2M5 6l1 14h12l1-14M10 10v6M14 10v6"/></svg><span>'+tr('Tétel törlése')+'</span>';li.append(remove);}list.append(li);});
      const link=root.querySelector('[data-booking-handoff]');link.setAttribute('aria-disabled',String(!state.items.length));link.tabIndex=state.items.length?0:-1;if(state.items.length)link.href=(root.dataset.bookingUrl||'index.html').split('#')[0]+encode(state);else link.removeAttribute('href');
      root.querySelector('[data-summary-text]').value=tr([cityNames[city],...r.lines.map(l=>l.label+': '+money(l.amount)),'Tájékoztató végösszeg: '+money(r.total)].join('\n'));
      groups.forEach(g=>{const el=root.querySelector('[data-group="'+g.id+'"]'),id=choices[g.id],p=itemAt(id,state),i=state.items.find(i=>i.id===id),im=imageFor(root,p);el.querySelector('[data-count]').textContent=tr((i?.count||0)+' db');el.querySelector('[data-delta="-1"]').disabled=!i;el.querySelector('[data-delta="1"]').disabled=i?.count>=99;el.querySelector('[data-unit-price]').textContent=money(p.price)+tr(' / db');const img=el.querySelector('img');img.src=im.src;img.alt=im.alt;img.width=im.width;img.height=im.height;el.querySelectorAll('[data-item-extra]').forEach(c=>{const off=!offers(id,c.dataset.itemExtra);c.closest('label').style.display=off?'none':'';c.disabled=!i||off;c.checked=!!i?.upsells.includes(c.dataset.itemExtra);c.closest('label').querySelector('small').textContent='+ '+money(p[c.dataset.itemExtra==='atkairtas'?'atkaPrice':'agyazhatoPrice'])+tr(' / db');});});
      root.querySelectorAll('[data-extra]').forEach(c=>{c.disabled=!state.items.some(i=>takes(c.dataset.extra,i.id));c.checked=state.extras.includes(c.dataset.extra);});
      return r;
    }
    root.addEventListener('click',e=>{const button=e.target.closest('button');if(button?.hasAttribute('data-remove-item')){const id=button.dataset.removeItem,index=state.items.findIndex(i=>i.id===id);if(index<0)return;state.items=state.items.filter(i=>i.id!==id);update();root.querySelector('.studio-removal-status').textContent=tr(byId[id].label+' törölve az összeállításból.');const remaining=root.querySelectorAll('[data-remove-item]');(remaining[Math.min(index,remaining.length-1)]||root.querySelector('[data-reset]')).focus({preventScroll:true});}else if(button?.hasAttribute('data-reset')){state.items=[];state.extras=[];state.travelZone='';root.querySelector('[data-zone]').value='';update();}else if(button?.hasAttribute('data-delta')){const id=choices[button.closest('[data-group]').dataset.group];let item=state.items.find(i=>i.id===id);if(!item){item={id,count:0,upsells:[]};state.items.push(item);}item.count=Math.max(0,Math.min(99,item.count+Number(button.dataset.delta)));state.items=state.items.filter(i=>i.count>0);update();}if(e.target.closest('[data-booking-handoff][aria-disabled="true"]'))e.preventDefault();});
    root.addEventListener('change',e=>{const c=e.target;if(c.hasAttribute('data-variant'))choices[c.closest('[data-group]').dataset.group]=c.value;else if(c.hasAttribute('data-item-extra')){const i=state.items.find(i=>i.id===choices[c.closest('[data-group]').dataset.group]);if(i)i.upsells=c.checked?[...i.upsells,c.dataset.itemExtra]:i.upsells.filter(x=>x!==c.dataset.itemExtra);}else if(c.hasAttribute('data-extra'))state.extras=c.checked?[...state.extras,c.dataset.extra]:state.extras.filter(x=>x!==c.dataset.extra);else if(c.hasAttribute('data-zone'))state.travelZone=c.value;update();});
    const controller={snapshot:()=>validate(state,true),calculate:()=>calculate(state)};
    if(state.sourcePage==='karpittisztitas-szombathely.html'){
      const zone=root.querySelector('[data-zone]'),field=zone.closest('label'),label=field.querySelector('span');
      const picker=document.createElement('label');
      picker.className=field.className;
      picker.innerHTML='<span>Kiszállási régió</span><select data-vas-city><option value="szombathely">Szombathely és környéke</option><option value="koszeg">Kőszeg</option><option value="sarvar">Sárvár</option></select>';
      const select=picker.querySelector('select');
      field.before(picker);
      controller.setVasCity=next=>{
        if(!['szombathely','koszeg','sarvar'].includes(next))return;
        select.value=next;
        if(city===next)return;
        state.city=city=next;zone.value=state.travelZone='';
        label.textContent='Kiszállás · '+cityNames[next]+(next==='szombathely'?' és környéke':'');
        for(const control of [zone,...document.querySelectorAll('[data-travel="summary"],[data-travel="cart"]')]){
          control.value='';
          for(const o of control.options)if(o.value&&!['belvaros','kulso'].includes(o.value))o.hidden=o.disabled=next!=='szombathely';
        }
        update();
      };
      select.addEventListener('change',()=>{controller.setVasCity(select.value);const out=document.querySelector('.eco-zip-out'),input=document.querySelector('form[data-eco-zip] input');if(out)out.textContent='';if(input)input.value='';});
    }

    if(townPages.includes(state.sourcePage)){
      const home=city,zone=root.querySelector('[data-zone]'),field=zone.closest('label');
      const picker=document.createElement('label');
      picker.className=field.className;
      picker.innerHTML='<span>Kiszállás helye</span><select data-town-choice></select>';
      const select=picker.querySelector('select');
      select.add(new Option(cityNames[home]+' és környéke',''));
      for(const id of Object.keys(townCodes))select.add(new Option(cityNames[id]+' város',id));
      field.before(picker);
      controller.setTown=id=>{
        if(id && !isTown(id))return;
        select.value=id;
        state.city=city=id||home;
        state.travelZone='';
        field.querySelector('span').textContent='Kiszállás · '+cityNames[city]+(id?'':' és környéke');
        for(const control of [zone,...document.querySelectorAll('[data-travel="summary"],[data-travel="cart"]')]){
          control.value='';
          for(const o of control.options)if(!townZone(o.value))o.hidden=o.disabled=!!id;
        }
        update();
      };
      select.addEventListener('change',()=>{
        controller.setTown(select.value);
        const input=document.querySelector('form[data-eco-zip] input'),out=document.querySelector('.eco-zip-out');
        if(input)input.value='';
        if(out)out.textContent='';
      });
    }
    update();return root.ecoStudioConfigurator=controller;
  }
  function freeze(v){Object.values(v).forEach(x=>{if(x&&typeof x==='object')freeze(x);});return Object.freeze(v);}
  [catalog,groups,extras,zones,cityNames,excluded].forEach(freeze);
  global.EcoStudioConfig={townError,restrictTravel,changeTown,localOnly,catalog,groups,extras,zones,cities:cityNames,excluded,validate,calculate,assertTariff,encode,decode,mount,money};
  if(typeof document!=='undefined'){const start=()=>document.querySelectorAll('[data-studio-configurator]').forEach(root=>{try{mount(root);}catch{root.textContent=tr('Az árkalkuláció jelenleg nem tölthető be. Egyeztetés: 06 70 240 8141.');}});if(document.readyState==='loading')document.addEventListener('DOMContentLoaded',start,{once:true});else start();}
})(typeof window!=='undefined'?window:globalThis);

