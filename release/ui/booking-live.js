// ═══════════════════════════════════════════════════════════════════════════════
// 🐴 ECO CLEAN HUNGARY - FULL CONFIGURATION v3.0
// ═══════════════════════════════════════════════════════════════════════════════

// ═══════════════════════════════════════════════════════════════════════════════
// PRICING - ALAPÁRAK
// ═══════════════════════════════════════════════════════════════════════════════

const PRICING = {
    // KÁRPITTISZTÍTÁS (mélytisztítás)
    karpit: {
        "szofa": { name: "Szófa (2 személyes)", price: 10500, duration: 40, atkaPrice: 3500, agyazhatoPrice: 2500 },
        "szofa_agy": { name: "Szófa-ágy", price: 15000, duration: 50, atkaPrice: 3500 },
        "l_kanape": { name: "L-kanapé", price: 15000, duration: 50, atkaPrice: 3500, agyazhatoPrice: 2500 },
        "u_kanape": { name: "U-kanapé", price: 17500, duration: 60, atkaPrice: 3500, agyazhatoPrice: 2500 },
        "garnitura": { name: "3+2+1 garnitúra", price: 25000, duration: 90, atkaPrice: 7000 },
        "fotel": { name: "Fotel", price: 5000, duration: 20, atkaPrice: 0 },
        "ebedlo_szek": { name: "Ebédlő szék", price: 2500, duration: 10, atkaPrice: 0 },
        "irodai_szek": { name: "Irodai szék", price: 4500, duration: 15, atkaPrice: 0 },
        "puff": { name: "Puff", price: 3500, duration: 15, atkaPrice: 0 },
        "parna": { name: "Díszpárna", price: 1000, duration: 5, atkaPrice: 0 },
        "barszek": { name: "Bárszék", price: 1500, duration: 10, atkaPrice: 0 }
    },

    // MATRACTISZTÍTÁS (atkairtás)
    matrac: {
        "egyagyas_a": { name: "Egyágyas matrac 90×200 cm (A oldal)", price: 6000, duration: 25, sides: 1, wetPrice: 4500, framePrice: 6000 },
        "egyagyas_ab": { name: "Egyágyas matrac 90×200 cm (A+B oldal)", price: 9000, duration: 40, sides: 2, wetPrice: 4500, framePrice: 6000 },
        "francia_a": { name: "Franciaágy matrac 140/160/180×200 cm (A oldal)", price: 9000, duration: 35, sides: 1, wetPrice: 4500, framePrice: 6000 },
        "francia_ab": { name: "Franciaágy matrac 140/160/180×200 cm (A+B oldal)", price: 15000, duration: 55, sides: 2, wetPrice: 4500, framePrice: 6000 },
        "gyerek_a": { name: "Gyerekmatrac 70×140 cm (A oldal)", price: 6000, duration: 15, sides: 1, wetPrice: 3500, framePrice: 6000 },
        "gyerek_ab": { name: "Gyerekmatrac 70×140 cm (A+B oldal)", price: 8000, duration: 25, sides: 2, wetPrice: 3500, framePrice: 6000 },
        "kisagy_a": { name: "Kiságy matrac (A oldal)", price: 4500, duration: 10, sides: 1, wetPrice: 3500, framePrice: 6000 },
        "kisagy_ab": { name: "Kiságy matrac (A+B oldal)", price: 7000, duration: 20, sides: 2, wetPrice: 3500, framePrice: 6000 }
    },

    // KISZÁLLÁSI DÍJAK (egységes minden városra)
    travelZones: {
        "belvaros": { fee: 3500, label: "Belváros" },
        "kulso": { fee: 4000, label: "Külváros" },
        "20km": { fee: 4500, label: "10 km-ig" },
        "40km": { fee: 5500, label: "20 km-ig" },
        "80km": { fee: 6500, label: "40 km-ig" }
    }
};

// ═══════════════════════════════════════════════════════════════════════════════
// UPSELLS - EXTRA SZOLGÁLTATÁSOK
// ═══════════════════════════════════════════════════════════════════════════════

const UPSELLS = {
    // Kárpit upsells
    karpit: {
        "atkairtas": {
            name: "Atka- és allergénkezelés",
            description: "Atka- és allergénkezelés - száraz tisztítással",
            priceType: "perItem", // ár tételenként különböző
            icon: "🦠"
        },
        "folteltavolitas": {
            name: "Extra folteltávolítás",
            description: "Erős szennyeződések, foltok kezelése",
            price: 2500,
            priceType: "perSeat", // ülőhelyenként
            duration: 10,
            icon: "✨"
        },
        "impregnalas": {
            name: "Impregnálás",
            description: "Védőréteg a könnyebb tisztításért",
            price: 3500,
            priceType: "perItem", // bútoronként
            duration: 15,
            icon: "🛡️"
        },
        "szagtalanitas": {
            name: "Szagtalanítás",
            description: "Háziállat/dohányszag eltávolítása",
            price: 3000,
            priceType: "perItem",
            duration: 10,
            icon: "🌸"
        }
    },

    // Matrac upsells
    matrac: {
        "nedves_tisztitas": {
            name: "Nedves folteltávolítás, higiénikus mosás",
            description: "A kiválasztott matracoldalak mosása",
            priceKey: "wetPrice",
            priceType: "perSide", // felületenként
            duration: 20,
            icon: "💧",
            note: "Nedves kezelés után általában 4–12 órával, speciális matracmélymosás után körülbelül 24 órával számolj. Csak teljes száradás után használd."
        },
        "agykeret": {
            name: "Ágykeret, fejtámla tisztítás",
            description: "Ágykeret, fejtámla kárpittisztítás",
            priceKey: "framePrice",
            priceType: "perItem",
            duration: 15,
            icon: "🛏️"
        }
    }
};

const PILLOW_CLEANING = {
    name: 'Párnák tisztítása',
    description: 'Mosógépben nem mosható méretű párnák tisztítása',
    price: 1200,
    duration: 5, // Becsült többletidő párnánként.
    itemIds: []
};

// ═══════════════════════════════════════════════════════════════════════════════
// DISCOUNTS - KEDVEZMÉNYEK
// ═══════════════════════════════════════════════════════════════════════════════

const DISCOUNTS = {
    combo: { percent: 10, label: "Kombi kedvezmény (kárpit+matrac)" },
    quantity3: { percent: 5, label: "3+ bútor kedvezmény" }
};

// ═══════════════════════════════════════════════════════════════════════════════
// NAGYMEGRENDELÉS KONFIGURÁCIÓ
// ═══════════════════════════════════════════════════════════════════════════════
const LARGE_ORDER = {
    threshold: 480, // 8 óra = 480 perc - ennél több = nagymegrendelés
    webhookUrl: 'https://hub.centaur-lang.dev/webhook/large-order-request'
};

// ═══════════════════════════════════════════════════════════════════════════════
// STATE
// ═══════════════════════════════════════════════════════════════════════════════

const State = {
    customerType: 'Magánszemély',
    serviceType: null,
    selectedItems: {},      // { itemId: { count: 1, upsells: ['atkairtas'] } }
    globalUpsells: {},      // { upsellId: true }
    conditions: [],
    city: null,
    travelZone: null,
    totalPrice: 0,
    totalDuration: 0,
    discount: 0,
    isLargeOrder: false     // Nagymegrendelés flag
};

// ═══════════════════════════════════════════════════════════════════════════════
// HANDLERS
// ═══════════════════════════════════════════════════════════════════════════════

// Explicit HU bundle only. A matching custom basket keeps its original tariff.
const ecoGyor = (() => {
    const offers = [
        {key:'nappali',name:'Nappali csomag',price:20500,minutes:80,service:'Kárpit',
         items:{karpit_szofa:1,karpit_fotel:2},contents:'1 kétszemélyes kanapé és 2 fotel'},
        {key:'kanape-matrac',name:'Kanapé és matrac csomag',price:16500,minutes:65,service:'Mindkettő',
         items:{karpit_szofa:1,matrac_egyagyas_a:1},contents:'1 kétszemélyes kanapé és 1 egyágyas matrac (90 × 200 cm) egyik oldala, száraz matractisztítással'}
    ];
    const fees = {belvaros:3500,kulso:4000};
    const byId = id => document.getElementById(id);
    const money = n => n.toLocaleString('hu-HU')+' Ft';
    const inCity = () => /^gy[oő]r$/i.test(byId('cityInput').value.trim().normalize('NFC'));
    let selected=null, current=null, previous='', status, notice, check, statement;
    function applicable(subtotal,minutes) {
        const s=State, p=selected;
        if(!p || s.city!=='gyor'|| !Object.hasOwn(fees,s.travelZone) || !inCity() ||
           s.serviceType!==p.service || Object.keys(s.globalUpsells).length ||
           minutes!==p.minutes || subtotal!==p.price+fees[s.travelZone] ||
           Object.keys(s.selectedItems).length!==2) return null;
        return Object.entries(p.items).every(([id,n])=>{
            const item=s.selectedItems[id];
            return item?.count===n && item.upsells.length===0 && !item.pillowCount;
        }) ? p : null;
    }
    function sync(bundle) {
        current=bundle;
        if(!selected)return;
        const s=State, total=money(s.totalPrice);
        const key=JSON.stringify([s.city,s.travelZone,s.serviceType,s.selectedItems,s.globalUpsells,s.totalPrice,inCity()]);
        if(key!==previous)check.checked=false;
        previous=key;
        notice.hidden=!!bundle || !s.totalPrice || s.isLargeOrder;
        if(bundle){
            status.textContent=bundle.name+' · '+total+' győri kiszállással együtt. Ellenőrizd a tételeket és válassz időpontot.';
            for(const v of Object.keys(fees)){
                const tag=document.querySelector('[name="travelZone"][value="'+v+'"]')?.closest('label')?.querySelector('.zone-price');
                if(tag)tag.textContent='Az árban';
            }
        }else{
            status.textContent='A módosítás miatt a csomagár most nem érvényes. '+(s.totalPrice?'Egyedi összeg · '+total+'. ':'')+'Az eredeti tételekkel, extrák nélkül, győri címmel és városi körzettel újra a csomagár érvényes.';
            statement.textContent='A csomag helyett az egyedi összeállítást kérem '+total+' összeggel.';
        }
    }
    function confirmChange(){
        if(!selected)return true;
        updateSummary();
        if(current||State.isLargeOrder||check.checked)return true;
        check.focus();notice.scrollIntoView({block:'center'});
        return false;
    }
    function title(id){return offers.find(x=>x.key===id)?.name;}
    function start(){
        const prefix='#booking?eco-package=';
        if(!location.hash.startsWith(prefix)||!byId('booking')||byId('ecoPackagePanel'))return;
        const offer=offers.find(p=>location.hash===prefix+p.key);
        const panel=document.createElement('section');
        panel.id='ecoPackagePanel';panel.className='studio-handoff med-config';
        panel.setAttribute('aria-labelledby','ecoPackageTitle');
        panel.innerHTML='<h2 id="ecoPackageTitle" tabindex="-1"></h2><p id="ecoPackageInfo"></p><p role="status"></p>';
        byId('booking').prepend(panel);
        const heading=byId('ecoPackageTitle'),info=byId('ecoPackageInfo');
        status=panel.querySelector('[role=status]');
        heading.focus();panel.scrollIntoView({block:'start'});
        if(!offer){
            heading.textContent='Érvénytelen csomaghivatkozás';
            info.innerHTML='<a href="karpittisztitas-gyor.html#csomagok">Válassz a győri csomagok közül</a>';
            return;
        }
        heading.textContent=offer.name+' · '+money(offer.price);
        info.textContent=offer.contents+'. A kiszállás Győr bel- és külvárosában benne van az árban. Az átvétel lecseréli az esetleges korábbi kosarat és időpontot. Még nem küldesz foglalást.';
        const fields=document.createElement('div');
        fields.innerHTML='<label for="ecoPackageZone" style="display:block;font-weight:700;margin:14px 0 6px">Hol tisztítsunk Győrön belül?</label><select class="config-input" style="max-width:100%;font-size:16px;padding:12px;border:1px solid #688876;border-radius:10px;background:white;color:#193e31" id="ecoPackageZone"><option value="">Válassz körzetet</option><option value="belvaros">Belváros</option><option value="kulso">Külváros</option></select><div class="med-config-actions" style="margin-top:14px"><button type="button" class="med-config-button" data-studio-import>Átveszem a csomagot</button><button type="button" class="med-config-button med-config-button-secondary" data-skip-package>Inkább egyedi összeállítást kérek</button></div>';
        panel.insertBefore(fields,status);
        const zone=byId('ecoPackageZone'),accept=fields.querySelector('[data-studio-import]');
        const cleanup=()=>{try{history.replaceState(history.state,'',location.pathname+location.search+'#booking')}catch{}};
        fields.querySelector('[data-skip-package]').onclick=()=>{cleanup();panel.remove();byId('booking').scrollIntoView({block:'start'})};
        accept.onclick=()=>{
            if(selected||BookingTransport.pending||BookingTransport.bookingSent)return;
            if(!Object.hasOwn(fees,zone.value)){status.textContent='Válaszd ki a belvárost vagy a külvárost.';zone.focus();return;}
            const city=byId('citySelect'),address=byId('cityInput');
            const service=[...document.querySelectorAll('#serviceType [data-value]')].find(x=>x.dataset.value===offer.service);
            const radio=document.querySelector('[name="travelZone"][value="'+zone.value+'"]');
            const pricing=activePricing('gyor',zone.value);
            const sums=Object.entries(offer.items).reduce(([price,time],[id,n])=>{
                const i=id.indexOf('_'),v=pricing[id.slice(0,i)]?.[id.slice(i+1)];
                return [price+n*v?.price,time+n*v?.duration];
            },[0,0]);
            if(!service||!radio||!city?.querySelector('option[value="gyor"]')||!address||
               sums[0]!==offer.price||sums[1]!==offer.minutes||pricing.travelZones[zone.value]?.fee!==fees[zone.value]){
                status.textContent='A csomag nem vehető át. Egyeztessünk telefonon a 06 70 240 8141 számon.';return;
            }
            if(address.value.trim()&&!inCity()){
                status.textContent='A megadott település nem Győr. A csomag csak győri címre kérhető. Ellenőrizd a címet vagy válassz egyedi összeállítást.';return;
            }
            accept.disabled=true;
            State.city=null;State.travelZone=null;city.value='';
            BookingCalendar.resetSelection();BookingCalendar.setCity(null);
            handleServiceType(service);
            for(const [id,n] of Object.entries(offer.items)){
                for(let j=0;j<n;j++)incrementItem(id,id.split('_')[0]);
            }
            notice=document.createElement('div');
            notice.style.cssText='padding:16px;margin:12px 0;background:#fff2d6;color:#423718;border-radius:12px';
            notice.innerHTML='<strong>Az összeállítás módosult. A győri csomagár most nem érvényes.</strong><label style="display:flex;align-items:flex-start;gap:10px;margin-top:8px;cursor:pointer"><input id="ecoPackageConfirm" type="checkbox" style="width:20px;height:20px;flex-shrink:0"><span></span></label>';
            byId('bookingForm').before(notice);
            check=byId('ecoPackageConfirm');statement=notice.querySelector('span');
            address.value='Győr';
            let wasLocal=true;
            const reprice=()=>{const local=inCity();if(wasLocal!==local){wasLocal=local;updateSummary();}};
            address.addEventListener('input',reprice);
            address.addEventListener('change',reprice);
            selected=offer;
            city.value='gyor';radio.checked=true;State.travelZone=zone.value;
            handleCityChange(city);
            heading.textContent='A választott összeállítás';
            info.textContent='A tételek, az extrák vagy a körzet módosításakor az ár változhat.';
            fields.remove();cleanup();
            status.tabIndex=-1;status.focus();
            byId('calendarWrapper').scrollIntoView({block:'start'});
        };
    }
    document.addEventListener('DOMContentLoaded',start,{once:true});
    return {applicable,sync,confirmChange,title,id:()=>current?.key};
})();

function handleCustomerType(button) {
    document.querySelectorAll('#customerType .config-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    State.customerType = button.dataset.value;
    updateSummary();
}

function handleServiceType(button) {
    document.querySelectorAll('#serviceType .config-btn').forEach(btn => btn.classList.remove('active'));
    button.classList.add('active');
    State.serviceType = button.dataset.value;

    // Reset selections
    State.selectedItems = {};
    State.globalUpsells = {};

    // Show/hide ANDANTE checkbox based on service type
    const andanteRow = document.getElementById('andanteRow');
    if (andanteRow) {
        andanteRow.style.display = (State.serviceType === 'Kárpit' || State.serviceType === 'Mindkettő') ? 'block' : 'none';
        const checkbox = document.getElementById('andanteCheckbox');
        if (checkbox) {
            checkbox.checked = false;
            checkbox.disabled = true;
        }
    }

    // Show step 3 and populate
    document.getElementById('step3').style.display = 'block';
    populateItems();

    // Show remaining steps
    document.getElementById('step4').style.display = State.serviceType === 'Matrac' ? 'none' : 'block';
    document.getElementById('step5').style.display = 'block';
    document.getElementById('step6').style.display = 'block';

    updateSummary();
}

function ecoVasStep(eventName) {
    try {
        if (document.documentElement.lang !== 'hu' || !['eco_szombathely_import','eco_szombathely_confirmed','eco_szombathely_quote'].includes(eventName)) return;
        if (typeof window.gtag !== 'function' || localStorage.getItem('eco_consent_v1') !== 'granted') return;
        const log = window.dataLayer;
        if (!Array.isArray(log)) return;
        for (let n=log.length-1;n>=0;n--) {
            const c=log[n];
            if (c?.[0] !== 'consent' || !c[2]?.analytics_storage) continue;
            if (c[2].analytics_storage === 'granted') window.gtag('event',eventName,{page_location:location.origin+location.pathname});
            break;
        }
    } catch {}
}
function ecoVasAreaError(city,plz,area,zone) {
    const key=city.trim().toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g,'').trim();
    const names={koszeg:'Kőszeg',sarvar:'Sárvár',szombathely:'Szombathely'};
    const zipArea=({'9730':'koszeg','9600':'sarvar','9608':'sarvar','9609':'sarvar','9700':'szombathely','9707':'szombathely'})[plz];
    const byName=Object.hasOwn(names,key)?key:null;
    if(byName&&zipArea&&byName!==zipArea)return 'Az irányítószám és a település eltér. Ellenőrizd a címet.';
    const required=byName||zipArea;
    if(!required)return '';
    if(required!==area||!['belvaros','kulso'].includes(zone))return 'A címhez válaszd '+names[required]+' saját régióját és a belvárosi vagy külvárosi díjat, majd ellenőrizd az időpontot.';
    return '';
}
function ecoVasLimitZones(city) {
    const local=city==='koszeg'||city==='sarvar';
    document.querySelectorAll('[name="travelZone"]').forEach(r=>{
        if(['20km','40km','80km'].includes(r.value)){
            r.disabled=local;
            const label=r.closest('label');
            if(label)label.style.display=local?'none':'';
        }
    });
    document.querySelectorAll('[data-travel="booking"] option').forEach(o=>{
        if(['20km','40km','80km'].includes(o.value))o.hidden=o.disabled=local;
    });
}
function handleCityChange(select) {
    window.EcoStudioConfig?.changeTown(State,select.value);
    if(State.vasCityOnly && State.vasCityOnly!==select.value){State.vasCityOnly=null;ecoVasLimitZones('');}
    if(State.city && State.city!==select.value && [State.city,select.value].some(c=>['szombathely','koszeg','sarvar'].includes(c))){
        State.travelZone=null;
        document.querySelectorAll('input[name="travelZone"]').forEach(r=>r.checked=false);
    }
    State.city = select.value;
    if (!State.city) {
        document.getElementById('travelZoneWrap').style.display = 'none';
        document.getElementById('addressInputs').style.display = 'none';
        document.getElementById('calendarWrapper').style.display = 'none';
        if (typeof BookingCalendar !== 'undefined') BookingCalendar.setCity(null);
    }

    if (State.city) {
        document.getElementById('travelZoneWrap').style.display = 'block';
        document.getElementById('addressInputs').style.display = 'block';
        // REMOVED: Auto-fill city name - users may live in surrounding villages
        // document.getElementById('cityInput').value = select.options[select.selectedIndex].text;

        // Show calendar if we have items selected
        if (Object.keys(State.selectedItems).length > 0) {
            document.getElementById('calendarWrapper').style.display = 'block';
        }

        // Notify calendar
        if (typeof BookingCalendar !== 'undefined') {
            BookingCalendar.setCity(State.city);
        }
    }

    updateSummary();
}

function handleZoneChange(radio) {
    State.travelZone = radio.value;
    // Notify calendar to potentially re-check blocked zones
    if (typeof BookingCalendar !== 'undefined' && State.city) {
        BookingCalendar.setCity(State.city);
    }
    updateSummary();
}

function toggleCondition(button) {
    const value = button.dataset.value;
    const index = State.conditions.indexOf(value);

    if (index > -1) {
        State.conditions.splice(index, 1);
        button.classList.remove('active');
    } else {
        State.conditions.push(value);
        button.classList.add('active');
    }

    // Show recommendation notes
    updateConditionNote();
    updateSummary();
}

function updateConditionNote() {
    const note = document.getElementById('conditionNote');
    let text = '';

    if (State.conditions.includes('Haziallat')) {
        text += '💡 Háziállat esetén ajánljuk a szagtalanítást! ';
    }
    if (State.conditions.includes('Allergias')) {
        text += '💡 Atka- és allergénkezelés minden bútorhoz kérhető! ';
    }

    if (text) {
        note.textContent = text;
        note.style.display = 'block';
    } else {
        note.style.display = 'none';
    }
}

// ═══════════════════════════════════════════════════════════════════════════════
// ITEM POPULATION
// ═══════════════════════════════════════════════════════════════════════════════

function populateItems() {
    const container = document.getElementById('itemSelection');
    container.innerHTML = '';

    const showKarpit = State.serviceType === 'Kárpit' || State.serviceType === 'Mindkettő';
    const showMatrac = State.serviceType === 'Matrac' || State.serviceType === 'Mindkettő';

    if (showKarpit) {
        container.innerHTML += '<div class="item-group-title">🛋️ Kárpittisztítás</div>';
        Object.entries(activePricing().karpit).forEach(([id, item]) => {
            container.innerHTML += createItemHTML('karpit', id, item);
        });
    }

    if (showMatrac) {
        container.innerHTML += '<div class="item-group-title" style="margin-top: 1.5rem;">🛏️ Matractisztítás</div>';
        Object.entries(activePricing().matrac).forEach(([id, item]) => {
            container.innerHTML += createItemHTML('matrac', id, item);
        });
    }

    populateUpsells();
}

function createItemHTML(category, id, item) {
    const fullId = `${category}_${id}`;
    const hasAtka = category === 'karpit' && item.atkaPrice > 0;
    const hasAgyazhato = category === 'karpit' && item.agyazhatoPrice > 0;
    const hasPillows = category === 'karpit' && PILLOW_CLEANING.itemIds.includes(id);
    const hasMatrac = category === 'matrac';
    const hasItemUpsell = hasAtka || hasAgyazhato || hasPillows || hasMatrac;

    return `
        <div class="config-item" data-item-id="${fullId}">
            ${category === 'karpit' ? `<img class="item-photo" src="assets/${({szofa:'sofa',l_kanape:'living-room',u_kanape:'living-room',szofa_agy:'sofa-bed',garnitura:'suite',fotel:'armchair',ebedlo_szek:'dining',irodai_szek:'office',puff:'pouf',parna:'pillow',barszek:'barstool'})[id]}-card.webp" alt="Generált enteriőrkép: ${item.name}" width="600" height="400" loading="lazy">` : ''}
            <div class="item-main">
                <div class="item-info">
                    <span class="item-name">${item.name}</span>
                    <span class="item-price">${item.price.toLocaleString('hu-HU')} Ft</span>
                </div>
                <div class="item-counter">
                    <button type="button" class="counter-btn" aria-label="${item.name} mennyiségének csökkentése" onclick="decrementItem('${fullId}')">−</button>
                    <span class="counter-value" id="count-${fullId}">0</span>
                    <button type="button" class="counter-btn" aria-label="${item.name} mennyiségének növelése" onclick="incrementItem('${fullId}', '${category}')">+</button>
                </div>
            </div>
            ${hasItemUpsell ? `
            <div class="item-upsell" id="upsell-${fullId}" style="display:none;">
                ${hasAtka ? `
                <label class="upsell-checkbox">
                    <input type="checkbox" onchange="toggleItemUpsell('${fullId}', 'atkairtas', ${item.atkaPrice})">
                    <span class="upsell-label">
                        <span class="upsell-icon">🦠</span>
                        <span class="upsell-text">+Atka- és allergénkezelés</span>
                        <span class="upsell-price">+${item.atkaPrice.toLocaleString('hu-HU')} Ft</span>
                    </span>
                </label>
                ` : ''}
                ${hasAgyazhato ? `
                <label class="upsell-checkbox">
                    <input type="checkbox" onchange="toggleItemUpsell('${fullId}', 'agyazhato', ${item.agyazhatoPrice})">
                    <span class="upsell-label">
                        <span class="upsell-icon">🛏️</span>
                        <span class="upsell-text">+Ágyazható felület tisztítása (kihúzható / lenyitható)</span>
                        <span class="upsell-price">+${item.agyazhatoPrice.toLocaleString('hu-HU')} Ft</span>
                    </span>
                </label>
                ` : ''}
                ${hasMatrac ? Object.entries(UPSELLS.matrac).map(([upsellId, upsell]) => `
                <label class="upsell-checkbox mattress-extra">
                    <input type="checkbox" onchange="toggleItemUpsell('${fullId}', '${upsellId}')">
                    <span class="upsell-label">
                        <span class="upsell-icon">${upsell.icon}</span>
                        <span class="upsell-text">${upsell.name}
                            <small>${upsell.priceType === 'perSide' ? `${item.sides} oldal / matrac · ${upsell.note}` : 'Ágyanként, fejtámlával együtt'}</small>
                        </span>
                        <span class="upsell-price">+${item[upsell.priceKey].toLocaleString('hu-HU')} Ft/${upsell.priceType === 'perSide' ? 'oldal' : 'ágy'}</span>
                    </span>
                </label>`).join('') : ''}
                ${hasPillows ? `
                <div class="pillow-extra">
                    <label class="upsell-text" for="pillows-${fullId}">${PILLOW_CLEANING.name}
                        <small>${PILLOW_CLEANING.description}</small>
                        <small>Összes darabszám az itt kiválasztott bútorokhoz · ${activePillowPrice().toLocaleString('hu-HU')} Ft/db</small>
                    </label>
                    <input class="pillow-count" id="pillows-${fullId}" type="number" min="0" step="1" value="0" inputmode="numeric"
                        onchange="setPillowCount('${fullId}', this.value)">
                </div>` : ''}
            </div>
            ` : ''}
        </div>
    `;
}

function populateUpsells() {
    const container = document.getElementById('upsellOptions');
    container.innerHTML = '';

    const showKarpit = State.serviceType === 'Kárpit' || State.serviceType === 'Mindkettő';
    if (showKarpit) {
        container.innerHTML += '<div class="upsell-group-title">🛋️ Kárpit extrák</div>';
        Object.entries(UPSELLS.karpit).forEach(([id, upsell]) => {
            if (id !== 'atkairtas') { // Atkairtás item-level
                container.innerHTML += createGlobalUpsellHTML('karpit', id, upsell);
            }
        });
    }

}

function createGlobalUpsellHTML(category, id, upsell) {
    const fullId = `${category}_${id}`;
    const priceText = upsell.priceType === 'perSeat' ? `+${upsell.price.toLocaleString('hu-HU')} Ft/ülőhely` :
        upsell.priceType === 'perSide' ? `+${upsell.price.toLocaleString('hu-HU')} Ft/felület` :
            upsell.priceType === 'perItem' ? `+${upsell.price.toLocaleString('hu-HU')} Ft/db` :
                `+${upsell.price.toLocaleString('hu-HU')} Ft`;

    return `
        <label class="global-upsell">
            <input type="checkbox" onchange="toggleGlobalUpsell('${fullId}', '${category}', '${id}')">
            <span class="global-upsell-card">
                <span class="global-upsell-icon">${upsell.icon}</span>
                <span class="global-upsell-info">
                    <span class="global-upsell-name">${upsell.name}</span>
                    <span class="global-upsell-desc">${upsell.description}</span>
                    ${upsell.note ? `<span class="global-upsell-note">⚠️ ${upsell.note}</span>` : ''}
                </span>
                <span class="global-upsell-price">${priceText}</span>
            </span>
        </label>
    `;
}

// ═══════════════════════════════════════════════════════════════════════════════
// ITEM MANAGEMENT
// ═══════════════════════════════════════════════════════════════════════════════

function incrementItem(fullId, category) {
    if (!State.selectedItems[fullId]) {
        State.selectedItems[fullId] = { count: 0, upsells: [], category: category };
    }
    State.selectedItems[fullId].count++;

    document.getElementById(`count-${fullId}`).textContent = State.selectedItems[fullId].count;

    // Show item-level upsell if available
    const upsellEl = document.getElementById(`upsell-${fullId}`);
    if (upsellEl) {
        upsellEl.style.display = 'block';
    }

    // Show calendar if city is selected
    if (State.city) {
        document.getElementById('calendarWrapper').style.display = 'block';
    }

    // Always show form when items are selected
    document.getElementById('bookingFormWrapper').style.display = 'block';

    updateBadges();
    updateSummary();
}

function decrementItem(fullId) {
    if (!State.selectedItems[fullId] || State.selectedItems[fullId].count === 0) return;

    State.selectedItems[fullId].count--;

    if (State.selectedItems[fullId].count === 0) {
        delete State.selectedItems[fullId];
        // Hide item-level upsell
        const upsellEl = document.getElementById(`upsell-${fullId}`);
        if (upsellEl) {
            upsellEl.style.display = 'none';
            resetItemExtras(upsellEl);
        }
    }

    document.getElementById(`count-${fullId}`).textContent = State.selectedItems[fullId]?.count || 0;

    updateBadges();
    updateSummary();
}

function resetItemExtras(element) {
    element.querySelectorAll('input').forEach(input => {
        if (input.type === 'checkbox') input.checked = false;
        else if (input.type === 'number') input.value = '0';
    });
}

function setPillowCount(fullId, value) {
    const item = State.selectedItems[fullId];
    if (!item || item.category !== 'karpit' || !PILLOW_CLEANING.itemIds.includes(fullId.slice(7))) return;
    const number = Number(value);
    item.pillowCount = Number.isSafeInteger(number) && number > 0 ? number : 0;
    document.getElementById(`pillows-${fullId}`).value = item.pillowCount;
    updateSummary();
}

function getItemCleaningExtras(fullId, item) {
    const extras = [];
    const pricing = activePricing().matrac[fullId.slice(7)];
    if (fullId.startsWith('matrac_') && pricing) {
        item.upsells.forEach(id => {
            const extra = UPSELLS.matrac[id];
            if (!extra) return;
            const quantity = item.count * (extra.priceType === 'perSide' ? pricing.sides : 1);
            extras.push({ name: extra.name, quantity, unit: extra.priceType === 'perSide' ? 'oldal' : 'ágy',
                unitPrice: pricing[extra.priceKey], total: pricing[extra.priceKey] * quantity, duration: extra.duration * quantity });
        });
    }
    if (fullId.startsWith('karpit_') && PILLOW_CLEANING.itemIds.includes(fullId.slice(7)) && item.pillowCount > 0) {
        extras.push({ name: PILLOW_CLEANING.description, quantity: item.pillowCount, unit: 'db',
            unitPrice: activePillowPrice(), total: activePillowPrice() * item.pillowCount, duration: PILLOW_CLEANING.duration * item.pillowCount });
    }
    return extras;
}

// Include readable details in the existing message field for booking recipients.
function bookingMessageWithExtras(message) {
    const lines = Object.entries(State.selectedItems).flatMap(([fullId, item]) => {
        const pricing = activePricing()[item.category]?.[fullId.slice(fullId.indexOf('_') + 1)];
        return getItemCleaningExtras(fullId, item).map(extra =>
            `${pricing.name}: ${extra.name} – ${extra.quantity} ${extra.unit} × ${extra.unitPrice} Ft = ${extra.total} Ft`);
    });
    return [message, lines.length ? `Kiválasztott kiegészítő tisztítások (kedvezmény előtt):\n${lines.join('\n')}` : ''].filter(Boolean).join('\n\n') || null;
}

function toggleItemUpsell(fullId, upsellId, price) {
    if (!State.selectedItems[fullId]) return;

    const upsells = State.selectedItems[fullId].upsells;
    const index = upsells.indexOf(upsellId);

    if (index > -1) {
        upsells.splice(index, 1);
    } else {
        upsells.push(upsellId);
    }

    updateSummary();
}

function toggleGlobalUpsell(fullId, category, upsellId) {
    if (State.globalUpsells[fullId]) {
        delete State.globalUpsells[fullId];
    } else {
        State.globalUpsells[fullId] = { category, upsellId };
    }

    updateSummary();
}

// ═══════════════════════════════════════════════════════════════════════════════
// BADGES
// ═══════════════════════════════════════════════════════════════════════════════

function updateBadges() {
    // DISABLED - Badges removed as items are already shown in summary
    // const container = document.getElementById('selectedBadges');
    // const list = document.getElementById('badgesList');

    // const items = Object.entries(State.selectedItems).filter(([_, item]) => item.count > 0);

    // if (items.length === 0) {
    //     container.style.display = 'none';
    //     return;
    // }

    // container.style.display = 'block';
    // list.innerHTML = items.map(([fullId, item]) => {
    //     const separatorIndex = fullId.indexOf('_');
    //     const category = fullId.substring(0, separatorIndex);
    //     const id = fullId.substring(separatorIndex + 1);
    //     const pricing = category === 'karpit' ? activePricing().karpit[id] : activePricing().matrac[id];
    //     return `
    //         <span class="badge">
    //             ${item.count}x ${pricing?.name || id}
    //             <button class="badge-remove" onclick="removeItem('${fullId}')">&times;</button>
    //         </span>
    //     `;
    // }).join('');
}

function removeItem(fullId) {
    delete State.selectedItems[fullId];
    document.getElementById(`count-${fullId}`).textContent = '0';

    const upsellEl = document.getElementById(`upsell-${fullId}`);
    if (upsellEl) {
        upsellEl.style.display = 'none';
        resetItemExtras(upsellEl);
    }

    updateBadges();
    updateSummary();
}

// ═══════════════════════════════════════════════════════════════════════════════
// SUMMARY CALCULATION
// ═══════════════════════════════════════════════════════════════════════════════


function activePricing(){return PRICING;}
function activePillowPrice(){return PILLOW_CLEANING.price;}
function refreshLocalPriceLabels(){
 const pricing=activePricing();
 document.querySelectorAll('[data-item-id]').forEach(card=>{
  const fullId=card.dataset.itemId,sep=fullId.indexOf('_'),p=pricing[fullId.slice(0,sep)]?.[fullId.slice(sep+1)];if(!p)return;
  const label=card.querySelector('.item-price');if(label)label.textContent=p.price.toLocaleString('hu-HU')+' Ft';
  card.querySelectorAll('.upsell-checkbox').forEach(row=>{const input=row.querySelector('input'),out=row.querySelector('.upsell-price');if(!input||!out)return;
   const id=(input.getAttribute('onchange')||'').match(/,\s*'([^']+)'/)?.[1],extra=UPSELLS.matrac[id];
   const value=id==='atkairtas'?p.atkaPrice:id==='agyazhato'?p.agyazhatoPrice:extra?p[extra.priceKey]:undefined;
   if(value!==undefined)out.textContent='+'+value.toLocaleString('hu-HU')+' Ft'+(extra?(extra.priceType==='perSide'?'/oldal':'/ágy'):'');
  });
  const pillow=card.querySelector('.pillow-extra .upsell-text small:last-child');if(pillow)pillow.textContent='Összes párna az itt kiválasztott bútorokhoz · '+activePillowPrice().toLocaleString('hu-HU')+' Ft/db';
 });
 document.querySelectorAll('[name="travelZone"]').forEach(r=>{const out=r.closest('label')?.querySelector('.zone-price');if(out)out.textContent=activePricing(State.city,r.value).travelZones[r.value].fee.toLocaleString('hu-HU')+' Ft';});
}

function updateSummary() {
    refreshLocalPriceLabels();
    let subtotal = 0;
    let totalDuration = 0;
    let discount = 0;
    const details = [];

    let hasKarpit = false;
    let hasMatrac = false;
    let totalItems = 0;
    let totalSeats = 0;
    let totalSides = 0;

    // Calculate items
    Object.entries(State.selectedItems).forEach(([fullId, item]) => {
        if (item.count === 0) return;

        const separatorIndex = fullId.indexOf('_');
        const category = fullId.substring(0, separatorIndex);
        const id = fullId.substring(separatorIndex + 1);
        const pricing = category === 'karpit' ? activePricing().karpit[id] : activePricing().matrac[id];

        if (!pricing) return;

        const itemTotal = pricing.price * item.count;
        const itemDuration = pricing.duration * item.count;

        subtotal += itemTotal;
        totalDuration += itemDuration;
        if (id !== 'parna') totalItems += item.count; // a díszpárna nem külön bútor

        if (category === 'karpit') {
            if (id !== 'parna') hasKarpit = true;
            // Estimate seats: szófa=3, l_kanape=4, u_kanape=6, fotel=1, szék=1
            const seatMap = { szofa: 3, szofa_agy: 3, l_kanape: 4, u_kanape: 6, garnitura: 6, fotel: 1, ebedlo_szek: 1, irodai_szek: 1, puff: 1, parna: 0, barszek: 1 };
            totalSeats += (seatMap[id] ?? 1) * item.count;
        }
        if (category === 'matrac') {
            hasMatrac = true;
            totalSides += (pricing.sides || 1) * item.count;
        }

        details.push({
            text: `${item.count}x ${pricing.name}`,
            price: itemTotal, fullId
        });

        // Item-level upsells (atkairtás, ágyazható felület)
        item.upsells.forEach(upsellId => {
            if (upsellId === 'atkairtas' && pricing.atkaPrice) {
                const atkaTotal = pricing.atkaPrice * item.count;
                subtotal += atkaTotal;
                totalDuration += 15 * item.count;
                details.push({
                    text: `  +Atka- és allergénkezelés (${item.count}x)`,
                    price: atkaTotal,
                    isUpsell: true
                });
            }
            if (upsellId === 'agyazhato' && pricing.agyazhatoPrice) {
                const agyTotal = pricing.agyazhatoPrice * item.count;
                subtotal += agyTotal;
                totalDuration += 20 * item.count;
                details.push({
                    text: `  +Ágyazható felület tisztítása (${item.count}x)`,
                    price: agyTotal,
                    isUpsell: true
                });
            }
        });
        getItemCleaningExtras(fullId, item).forEach(extra => {
            subtotal += extra.total;
            totalDuration += extra.duration;
            details.push({ text: `  +${extra.name} (${extra.quantity} ${extra.unit})`, price: extra.total, isUpsell: true });
        });
    });

    // Calculate global upsells
    Object.entries(State.globalUpsells).forEach(([fullId, info]) => {
        if (info.category === 'matrac') return; // Matrac extrák kizárólag a kiválasztott kártyához tartoznak.
        const upsell = UPSELLS[info.category][info.upsellId];
        if (!upsell) return;

        let upsellTotal = 0;
        let upsellDuration = upsell.duration || 0;

        if (upsell.priceType === 'perSeat') {
            upsellTotal = upsell.price * totalSeats;
            upsellDuration *= Math.ceil(totalSeats / 2);
        } else if (upsell.priceType === 'perSide') {
            upsellTotal = upsell.price * totalSides;
            upsellDuration *= totalSides;
        } else if (upsell.priceType === 'perItem') {
            const relevantItems = Object.entries(State.selectedItems)
                .filter(([fid, _]) => fid.startsWith(info.category) && fid !== 'karpit_parna')
                .reduce((sum, [_, i]) => sum + i.count, 0);
            upsellTotal = upsell.price * relevantItems;
            upsellDuration *= relevantItems;
        } else {
            upsellTotal = upsell.price;
        }

        if (upsellTotal > 0) {
            subtotal += upsellTotal;
            totalDuration += upsellDuration;
            details.push({
                text: `${upsell.icon} ${upsell.name}`,
                price: upsellTotal,
                isUpsell: true
            });
        }
    });

    // Travel fee
    if (State.travelZone && subtotal > 0) {
        const zone = activePricing().travelZones[State.travelZone];
        if (zone) {
            subtotal += zone.fee;
            details.push({
                text: `🚗 Kiszállás (${zone.label})`,
                price: zone.fee,
                isTravel: true
            });
        }
    }

    // Calculate discounts
    let originalPrice = subtotal;

    const bundle = ecoGyor.applicable(subtotal,totalDuration);
    if (bundle) {
        discount = subtotal - bundle.price;
        details.push({text:bundle.name+' · kiszállási díj levonása',price:-discount,isDiscount:true});
    } else if (hasKarpit && hasMatrac) {
        discount = Math.round(subtotal * DISCOUNTS.combo.percent / 100);
        details.push({
            text: `🎉 ${DISCOUNTS.combo.label}`,
            price: -discount,
            isDiscount: true
        });
    }
    // Quantity discount (only if no combo)
    else if (totalItems >= 3) {
        discount = Math.round(subtotal * DISCOUNTS.quantity3.percent / 100);
        details.push({
            text: `🎉 ${DISCOUNTS.quantity3.label}`,
            price: -discount,
            isDiscount: true
        });
    }

    const finalTotal = subtotal - discount;

    // Update UI
    State.totalPrice = finalTotal;
    State.totalDuration = totalDuration;
    State.discount = discount;
    ecoGyor.sync(bundle);

    document.getElementById('totalPrice').textContent = `${finalTotal.toLocaleString('hu-HU')} Ft`;

    // Original price (if discount)
    const originalEl = document.getElementById('originalPrice');
    if (discount > 0) {
        originalEl.textContent = `${originalPrice.toLocaleString('hu-HU')} Ft`;
        originalEl.style.display = 'block';
        document.getElementById('summaryDiscount').style.display = 'flex';
        document.getElementById('discountAmount').textContent = `-${discount.toLocaleString('hu-HU')} Ft`;
    } else {
        originalEl.style.display = 'none';
        document.getElementById('summaryDiscount').style.display = 'none';
    }

    // Duration
    if (totalDuration > 0) {
        document.getElementById('summaryDuration').style.display = 'flex';
        const hours = Math.floor(totalDuration / 60);
        const mins = totalDuration % 60;
        document.getElementById('totalDuration').textContent =
            hours > 0 ? `${hours} óra ${mins} perc` : `${mins} perc`;
    } else {
        document.getElementById('summaryDuration').style.display = 'none';
    }

    // Details
    const detailsEl = document.getElementById('summaryDetails');
    if (details.length === 0) {
        detailsEl.innerHTML = '<p class="summary-empty">Válassz szolgáltatást a kezdéshez...</p>';
    } else {
        detailsEl.innerHTML = details.map(d => `
            <div ${d.fullId ? 'data-qty-item="' + d.fullId + '"' : ''} class="summary-item ${d.isUpsell ? 'is-upsell' : ''} ${d.isDiscount ? 'is-discount' : ''} ${d.isTravel ? 'is-travel' : ''}">
                <span>${d.text}</span>
                <span>${d.price >= 0 ? '' : ''}${d.price.toLocaleString('hu-HU')} Ft</span>
            </div>
        `).join('');
    }

    // Update calendar duration
    if (typeof BookingCalendar !== 'undefined' && BookingCalendar.setRequiredDuration) {
        BookingCalendar.setRequiredDuration(totalDuration);
    }

    // ═══════════════════════════════════════════════════════════════════════════
    // NAGYMEGRENDELÉS DETEKTÁLÁS
    // ═══════════════════════════════════════════════════════════════════════════
    const wasLargeOrder = State.isLargeOrder;
    State.isLargeOrder = totalDuration > LARGE_ORDER.threshold;

    // Ha változott a státusz, frissítjük a UI-t
    if (wasLargeOrder !== State.isLargeOrder) {
        toggleLargeOrderMode(State.isLargeOrder);
    }

    // MINDIG frissítjük a panel értékeit, ha látható
    if (State.isLargeOrder) {
        updateLargeOrderPanelValues();
    }
}

// ═══════════════════════════════════════════════════════════════════════════════
// NAGYMEGRENDELÉS KEZELÉS
// ═══════════════════════════════════════════════════════════════════════════════

function toggleLargeOrderMode(isLarge) {
    const calendarWrapper = document.getElementById('calendarWrapper');
    const largeOrderPanel = document.getElementById('largeOrderPanel');

    if (isLarge) {
        // Elrejtjük a naptárat, mutatjuk az árajánlat panelt
        if (calendarWrapper) calendarWrapper.style.display = 'none';

        // Ha nincs még large order panel, létrehozzuk
        if (!largeOrderPanel) {
            createLargeOrderPanel();
        } else {
            largeOrderPanel.style.display = 'block';
            // FRISSÍTJÜK az értékeket!
            updateLargeOrderPanelValues();
        }

    } else {
        // Mutatjuk a naptárat, elrejtjük az árajánlat panelt
        if (calendarWrapper) calendarWrapper.style.display = 'block';
        if (largeOrderPanel) largeOrderPanel.style.display = 'none';
    }
}

function updateLargeOrderPanelValues() {
    const durationEl = document.getElementById('largeOrderDuration');
    const priceEl = document.getElementById('largeOrderPrice');

    if (durationEl) {
        durationEl.textContent = formatDuration(State.totalDuration);
    }
    if (priceEl) {
        priceEl.textContent = `${State.totalPrice.toLocaleString('hu-HU')} Ft`;
    }
}

function createLargeOrderPanel() {
    const step6 = document.getElementById('step6');
    if (!step6) return;

    const panel = document.createElement('div');
    panel.id = 'largeOrderPanel';
    panel.className = 'large-order-panel';
    panel.innerHTML = `
        <div class="large-order-header"> <span class="large-order-icon">🏢</span> <h3>Nagymegrendelés - Egyedi árajánlat</h3> </div> <div class="large-order-info"> <p>A megrendelésed meghaladja az egy napos kapacitást!</p> <p>Becsült munkaidő: <strong id="largeOrderDuration">${formatDuration(State.totalDuration)}</strong></p>
            <p>Becsült ár: <strong id="largeOrderPrice">${State.totalPrice.toLocaleString('hu-HU')} Ft</strong></p> <p class="large-order-note">📧 Kérjük küldd el az adataidat és <strong>24 órán belül</strong> személyre szabott árajánlatot küldünk a pontos időpontokkal és esetleges mennyiségi kedvezménnyel!</p> </div> <div class="large-order-form"> <div class="form-row"> <label for="largeOrderName">Név / Cég *</label> <input type="text" id="largeOrderName" required placeholder="Minta Géza Alapítvány"> </div> <div class="form-row"> <label for="largeOrderEmail">E-mail *</label> <input type="email" id="largeOrderEmail" required placeholder="info@example.com"> </div> <div class="form-row"> <label for="largeOrderPhone">Telefon *</label> <input type="tel" id="largeOrderPhone" required placeholder="+36 30 123 4567"> </div> <div class="form-row"> <label for="largeOrderAddress">Cím / Helyszín</label> <input type="text" id="largeOrderAddress" placeholder="2890 Tata, Példa utca 1."> </div> <div class="form-row"> <label for="largeOrderMessage">Megjegyzés (preferált időszak, stb.)</label> <textarea id="largeOrderMessage" rows="3" placeholder="Pl. Január második fele lenne ideális..."></textarea> </div> <p class="form-legal" style="font-size:.82rem;line-height:1.5;opacity:.85;margin:10px 0 14px">Az adataidat csak az árajánlat elkészítéséhez használjuk, az <a href="adatvedelem.html" target="_blank" rel="noopener" style="color:inherit;text-decoration:underline">adatkezelési tájékoztató</a> szerint.</p> <button type="button" class="large-order-submit" onclick="submitLargeOrder()"> 📧 Árajánlat kérése </button> </div>
    `;

    // Beszúrjuk a calendar wrapper helyére
    const calendarWrapper = document.getElementById('calendarWrapper');
    if (calendarWrapper) {
        calendarWrapper.parentNode.insertBefore(panel, calendarWrapper.nextSibling);
    } else {
        step6.appendChild(panel);
    }
}

function formatDuration(minutes) {
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    if (hours > 0 && mins > 0) {
        return `${hours} óra ${mins} perc`;
    } else if (hours > 0) {
        return `${hours} óra`;
    } else {
        return `${mins} perc`;
    }
}

async function submitLargeOrder() {
    if (BookingTransport.pending || BookingTransport.largeOrderSent) return false;
    if (!State.isLargeOrder || !Object.values(State.selectedItems).some(item => item.count > 0)) {
        alert('Kérjük állítsd össze a nagymegrendelés tételeit!');
        return false;
    }
    const name = document.getElementById('largeOrderName')?.value.trim();
    const email = document.getElementById('largeOrderEmail')?.value.trim();
    const phone = document.getElementById('largeOrderPhone')?.value.trim();
    const address = document.getElementById('largeOrderAddress')?.value.trim();
    const message = document.getElementById('largeOrderMessage')?.value.trim();

    // Validáció
    if (!name || !email || !phone) {
        alert('Kérjük töltsd ki a kötelező mezőket (Név, E-mail, Telefon)!');
        return;
    }

    // Email validáció
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
        alert('Kérjük adj meg érvényes e-mail címet!');
        return;
    }

    // Apply the ordinary booking's Hungarian-phone validation to quote requests too.
    if (!/^((\+36|06)?[0-9]{9,10}|(\+|00)[1-9][0-9]{7,14})$/.test(phone.replace(/[\s\-()\/.]/g, ''))) {
        alert('Kérjük adj meg érvényes magyar telefonszámot!');
        document.getElementById('largeOrderPhone').focus();
        return false;
    }

    // Összeállítjuk a megrendelés részleteit
    const itemDetails = [];
    Object.entries(State.selectedItems).forEach(([fullId, item]) => {
        if (item.count === 0) return;
        const separatorIndex = fullId.indexOf('_');
        const category = fullId.substring(0, separatorIndex);
        const id = fullId.substring(separatorIndex + 1);
        const pricing = category === 'karpit' ? activePricing().karpit[id] : activePricing().matrac[id];
        if (pricing) {
            itemDetails.push({
                name: pricing.name,
                count: item.count,
                unitPrice: pricing.price,
                total: pricing.price * item.count,
                upsells: item.upsells,
                cleaningExtras: getItemCleaningExtras(fullId, item)
            });
        }
    });

    const payload = {
        type: 'large_order',
        source: 'eco-clean-hungary',
        timestamp: new Date().toISOString(),

        customer: {
            name: name,
            email: email,
            phone: phone,
            type: State.customerType
        },

        location: {
            address: address || 'Nem megadott',
            city: State.city,
            travelZone: State.travelZone
        },

        order: {
            items: itemDetails,
            globalUpsells: State.globalUpsells,
            conditions: State.conditions
        },

        totals: {
            estimatedPrice: State.totalPrice,
            estimatedDuration: State.totalDuration,
            discount: State.discount,
            currency: 'HUF'
        },

        message: bookingMessageWithExtras(message)
    };

    return sendLargeOrderRequest(payload);
}

// ═══════════════════════════════════════════════════════════════════════════════
// ANDANTE MODAL
// ═══════════════════════════════════════════════════════════════════════════════

function openAndanteModal() {
    document.getElementById('andanteModal').style.display = 'flex';
    document.body.style.overflow = 'hidden';
}

function closeAndanteModal(event) {
    if (event && event.target !== document.getElementById('andanteModal')) return;
    document.getElementById('andanteModal').style.display = 'none';
    document.body.style.overflow = '';
}

function confirmAndante() {
    const checkbox = document.getElementById('andanteCheckbox');
    checkbox.disabled = false;
    checkbox.checked = true;
    closeAndanteModal();
}

// ═══════════════════════════════════════════════════════════════════════════════
// BOOKING SUBMIT
// ═══════════════════════════════════════════════════════════════════════════════

async function submitBooking(event) {
    event.preventDefault();
    if (BookingTransport.pending || BookingTransport.bookingSent) return false;
    if (!Object.values(State.selectedItems).some(item => item.count > 0) || State.isLargeOrder) {
        alert('Kérjük válassz legalább egy tételt! Nagymegrendeléshez használd az árajánlatkérést.');
        return false;
    }
    if (!State.city) {
        alert('Kérjük válaszd ki a régiót!');
        document.getElementById('citySelect').focus();
        return false;
    }
    if (typeof BookingCalendar === 'undefined' || !BookingCalendar.isValid() ||
        BookingCalendar.state.selectedCity !== State.city ||
        BookingCalendar.state.requiredDuration !== State.totalDuration) {
        alert(typeof BookingCalendar === 'undefined' ? 'Az időpontok nem tölthetők be. Hívj: 06 70 240 8141' : BookingCalendar.getValidationMessage());
        document.getElementById('bookingCalendar').scrollIntoView({ behavior: 'smooth', block: 'center' });
        return false;
    }

    // Get form values
    const name = document.getElementById('nameInput').value.trim();
    const email = document.getElementById('emailInput').value.trim();
    const emailConfirm = document.getElementById('emailConfirmInput').value.trim();
    const phone = document.getElementById('phoneInput').value.trim();
    const message = document.getElementById('messageInput').value.trim();
    const street = document.getElementById('streetInput').value.trim();
    const plz = document.getElementById('plzInput').value.trim();
    const city = document.getElementById('cityInput').value.trim();

    // Validation: Required fields
    if (!name) {
        alert('❌ Kérjük add meg a neved!');
        document.getElementById('nameInput').focus();
        return false;
    }

    if (!email) {
        alert('❌ Kérjük add meg az e-mail címed!');
        document.getElementById('emailInput').focus();
        return false;
    }

    // Validation: Email format
    const emailRegex = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;
    if (!emailRegex.test(email)) {
        alert('❌ Kérjük adj meg érvényes e-mail címet!');
        document.getElementById('emailInput').focus();
        return false;
    }

    if (!emailConfirm) {
        alert('❌ Kérjük erősítsd meg az e-mail címed!');
        document.getElementById('emailConfirmInput').focus();
        return false;
    }

    // Validation: Email match
    if (email !== emailConfirm) {
        alert('❌ Az e-mail címek nem egyeznek! Kérjük ellenőrizd.');
        document.getElementById('emailConfirmInput').focus();
        document.getElementById('emailConfirmInput').select();
        return false;
    }

    if (!phone) {
        alert('❌ Kérjük add meg a telefonszámod!');
        document.getElementById('phoneInput').focus();
        return false;
    }

    // Validation: Phone format (Hungarian phone numbers)
    const phoneRegex = /^((\+36|06)?[0-9]{9,10}|(\+|00)[1-9][0-9]{7,14})$/;
    const cleanPhone = phone.replace(/[\s\-()\/.]/g, '');
    if (!phoneRegex.test(cleanPhone)) {
        alert('❌ Kérjük adj meg érvényes telefonszámot! (pl. +36 30 123 4567 vagy 06 30 123 4567, külföldi számnál országhívóval: +43 664 123 4567)');
        document.getElementById('phoneInput').focus();
        return false;
    }

    // Validation: Address fields
    if (!street || !plz || !city) {
        alert('❌ Kérjük töltsd ki a pontos címet (utca, irányítószám, város)!');
        if (!street) document.getElementById('streetInput').focus();
        else if (!plz) document.getElementById('plzInput').focus();
        else document.getElementById('cityInput').focus();
        return false;
    }

    const areaError=window.EcoStudioConfig?.townError(city,plz,State.city,State.travelZone,false)||ecoVasAreaError(city,plz,State.city,State.travelZone);
    if(areaError){
        alert(areaError);document.getElementById('citySelect').focus();return false;
    }
    // Validation: PLZ format (4 digits)
    if (!/^\d{4}$/.test(plz)) {
        alert('❌ Az irányítószám 4 számjegyből kell álljon!');
        document.getElementById('plzInput').focus();
        return false;
    }

    // Validation: ANDANTE checkbox (only when kárpit service is selected)
    const andanteRow = document.getElementById('andanteRow');
    if (andanteRow && andanteRow.style.display !== 'none') {
        const andanteCheckbox = document.getElementById('andanteCheckbox');
        if (!andanteCheckbox || !andanteCheckbox.checked) {
            andanteRow.classList.add('andante-row-error');
            andanteRow.scrollIntoView({ behavior: 'smooth', block: 'center' });
            setTimeout(function() {
                andanteRow.classList.remove('andante-row-error');
            }, 3000);
            openAndanteModal();
            return false;
        }
    }

    // Validation: Travel Zone (REQUIRED for pricing!)
    if (!State.travelZone) {
        alert('❌ Kérjük válaszd ki a kiszállási zónát!\\n\\nEz szükséges a pontos ár kiszámításához.');
        // Scroll to the travel zone section
        document.getElementById('travelZoneWrap').scrollIntoView({ behavior: 'smooth', block: 'center' });
        return false;
    }

    if (!ecoGyor.confirmChange()) return false;
    const fullAddress = `${street}, ${plz} ${city}, Magyarország`;

    // Get selected calendar slot data
    const selectedSlot = typeof BookingCalendar !== 'undefined' && BookingCalendar.getSelectedSlot ? BookingCalendar.getSelectedSlot() : null;
    const selectedDate = typeof BookingCalendar !== 'undefined' && BookingCalendar.getSelectedDate ? BookingCalendar.getSelectedDate() : null;

    // Determine if kárpit service is involved
    const isKarpitBooking = State.serviceType === 'Kárpit' || State.serviceType === 'Mindkettő';

    // Build booking data
    const bookingData = {
        customerType: State.customerType,
        name: name,
        email: email,
        phone: cleanPhone,
        message: bookingMessageWithExtras(message),
        location: fullAddress,
        items: State.selectedItems,
        upsells: State.globalUpsells,
        conditions: State.conditions,
        travelZone: State.travelZone,
        city: State.city,
        totalPrice: State.totalPrice,
        totalDuration: State.totalDuration,
        discount: State.discount,
        serviceType: State.serviceType,
        andanteAccepted: isKarpitBooking,
        isKarpitBooking: isKarpitBooking,
        // Calendar slot data
        date: selectedDate,
        slotStartTime: selectedSlot?.startTime || null,
        slotEndTime: selectedSlot?.endTime || null,
        isFirstSlot: selectedSlot?.isFirstSlot || false,
        timestamp: new Date().toISOString()
    };

    if (ecoGyor.id()) bookingData.gyorPackage=ecoGyor.id();
    return sendBookingRequest(bookingData);
}

// ═══════════════════════════════════════════════════════════════════════════════
// INIT
// ═══════════════════════════════════════════════════════════════════════════════

document.addEventListener('DOMContentLoaded', function () {


    if (typeof BookingCalendar !== 'undefined') {
        BookingCalendar.init('bookingCalendar', {
            availabilityEndpoint: 'https://hub.centaur-lang.dev/webhook/check-availability',
            bookingEndpoint: 'https://hub.centaur-lang.dev/webhook/booking-request',
            country: 'HU',
            currency: 'Ft',
            locale: 'hu-HU',
            language: 'hu'
        });
    }
});
/* Production transmission and accessible feedback. Never retry a POST automatically. */
const BookingTransport = { pending: false, bookingSent: false, largeOrderSent: false };

function showBookingResult({ title, message, detail = '', total = '', success = false }) {
    let dialog = document.getElementById('bookingResult');
    if (!dialog) {
        dialog = document.createElement('dialog');
        dialog.id = 'bookingResult';
        dialog.className = 'demo-result booking-result';
        dialog.setAttribute('aria-labelledby', 'bookingResultTitle');
        dialog.setAttribute('aria-describedby', 'bookingResultMessage');
        dialog.innerHTML = '<div class="result-mark" aria-hidden="true"></div><p class="hero-eyebrow">ECO CLEAN</p><h2 id="bookingResultTitle"></h2><p id="bookingResultMessage"></p><p id="bookingResultDetail"></p><p class="demo-result-total" id="bookingResultTotal"></p><form method="dialog"><button class="btn btn-primary">Vissza az oldalhoz</button></form>';
        document.body.appendChild(dialog);
    }
    dialog.querySelector('.result-mark').textContent = success ? '✓' : '!';
    document.getElementById('bookingResultTitle').textContent = title;
    document.getElementById('bookingResultMessage').textContent = message;
    document.getElementById('bookingResultDetail').textContent = detail;
    document.getElementById('bookingResultTotal').textContent = total;
    if (!dialog.open) dialog.showModal();
}

function bookingFailure(result) {
    const code = String(result?.error || result?.status || '');
    if (['CLUSTER_MISMATCH', 'ZONE_INCOMPATIBLE'].includes(code)) {
        return 'Ezen a napon nem érhető el a kiválasztott régió. Kérjük válassz másik napot.';
    }
    if (['FULLY_BOOKED', 'DAY_FULL', 'SLOT_CONFLICT', 'SLOT_TAKEN_ON_RECHECK'].includes(code)) {
        return 'Ez az időpont időközben betelt. Kérjük válassz másik időpontot a frissített naptárból.';
    }
    if (code === 'GYOR_PACKAGE_INVALID') return 'A győri csomag adatai megváltoztak. Ellenőrizd a tételeket és a győri címet, vagy hívj a 06 70 240 8141 számon.';
    if (code === 'INVALID_DATE') return 'A kiválasztott dátum nem érvényes. Kérjük válassz jövőbeli időpontot.';
    return 'A kérés feldolgozása nem sikerült. Kérjük egyeztess velünk a 06 70 240 8141 telefonszámon.';
}

// F3: Turnstile bot-szűrés. Küldéskor kér tokent a gomb előtti dobozban; ha nem töltődik be (pl. reklámblokkoló),
// token nélkül megy tovább, és a szerver dönt. ponytail: egy widget/oldal, a token egyszer használható, ezért mindig újat kér.
function ecoTurnstileToken(button) {
    return new Promise(resolve => {
        const done = token => resolve(token ? { turnstileToken: token } : {});
        if (!window.turnstile || !button) return done('');
        try {
            let box = document.getElementById('eco-ts');
            if (!box) { box = document.createElement('div'); box.id = 'eco-ts'; box.style.margin = '8px 0'; }
            button.parentNode.insertBefore(box, button);
            if (window.ecoTsId !== undefined) window.turnstile.remove(window.ecoTsId);
            window.ecoTsId = window.turnstile.render(box, { sitekey: '0x4AAAAAAGPKFflvSOfZi-F7', size: 'flexible', language: document.documentElement.lang || 'auto',
                callback: done, 'error-callback': () => done(''), 'timeout-callback': () => done('') });
            setTimeout(() => done(''), 15000);
        } catch (e) { done(''); }
    });
}

async function transmitBookingRequest(url, payload, button, kind) {
    if (BookingTransport.pending || BookingTransport[kind + 'Sent']) return false;
    if (payload.gyorPackage) payload=JSON.parse(JSON.stringify(payload));
    BookingTransport.pending = true;
    const previous = button.innerHTML;
    button.disabled = true;
    button.setAttribute('aria-busy', 'true');
    button.textContent = 'Küldés…';
    const controller = new AbortController();
    const timeout = setTimeout(() => controller.abort(), 25000);
    try {
        const response = await fetch(url, {
            method: 'POST',
            headers: { 'Content-Type': 'application/json' },
            body: JSON.stringify(Object.assign({}, payload, await ecoTurnstileToken(button))),
            signal: controller.signal
        });
        const result = await response.json();
        // The booking workflow may reject a request with HTTP 200.
        // A transport status alone never proves acceptance.
        if (!response.ok || result?.success !== true) {
            showBookingResult({ title: 'A kérés nem sikerült.', message: bookingFailure(result) });
            if (kind === 'booking' && typeof BookingCalendar !== 'undefined') {
                BookingCalendar.resetSelection();
                void BookingCalendar.fetchAvailability();
            }
            return false;
        }
        BookingTransport[kind + 'Sent'] = true;
        try { if (kind !== 'booking' || (result.eventCreated === true && !result.replayed && result.status !== 'ALREADY_CONFIRMED')) window.ecoHome?.accepted(kind, kind === 'booking' ? payload.totalPrice : payload.totals?.estimatedPrice, kind === 'booking' && payload.city === 'gyor'); } catch {}
        if (kind==='booking' && result.eventCreated===true && !result.replayed && result.status!=='ALREADY_CONFIRMED' && ['szombathely','koszeg','sarvar'].includes(payload.city)) ecoVasStep('eco_szombathely_confirmed');
        if (kind==='largeOrder' && !result.replayed && ['szombathely','koszeg','sarvar'].includes(payload.location?.city)) ecoVasStep('eco_szombathely_quote');
        if (kind === 'booking') {
            showBookingResult({
                success: true,
                title: 'Foglalási kérelmed elküldve.',
                message: 'Köszönjük! Hamarosan felvesszük veled a kapcsolatot a megadott elérhetőségeiden.',
                detail: `Kért időpont: ${payload.date} · ${payload.slotStartTime}${payload.isFirstSlot ? '' : ' (±30 perc)'}. ${payload.isKarpitBooking ? 'ANDANTE vagy vízre érzékeny szövet esetén kérjük, még a kiszállás előtt egyeztess: 06 70 240 8141.' : ''}`,
                total: payload.gyorPackage ? ecoGyor.title(payload.gyorPackage)+' · '+payload.totalPrice.toLocaleString('hu-HU')+' Ft kiszállással együtt' : `Kalkulált összeg: ${payload.totalPrice.toLocaleString('hu-HU')} Ft`
            });
            document.getElementById('bookingForm').reset();
            BookingCalendar.resetSelection();
            void BookingCalendar.fetchAvailability();
        } else {
            showBookingResult({
                success: true,
                title: 'Árajánlatkérése elküldve.',
                message: 'Köszönjük! Hamarosan felvesszük veled a kapcsolatot az egyedi árajánlattal és az időpont egyeztetésével.',
                total: `Becsült összeg: ${payload.totals.estimatedPrice.toLocaleString('hu-HU')} Ft`
            });
        }
    } catch {
        // A dropped response does not tell us whether the server already processed it.
        showBookingResult({
            title: 'A visszaigazolás nem érkezett meg.',
            message: 'Nem tudtuk ellenőrizni, hogy megérkezett-e a kérés. Újraküldés előtt kérjük egyeztess velünk: 06 70 240 8141.'
        });
    } finally {
        clearTimeout(timeout);
        BookingTransport.pending = false;
        button.removeAttribute('aria-busy');
        button.disabled = BookingTransport[kind + 'Sent'];
        if (BookingTransport[kind + 'Sent']) button.textContent = 'Kérés elküldve';
        else button.innerHTML = previous;
    }
    return false;
}

function sendBookingRequest(payload) {
    return transmitBookingRequest('https://hub.centaur-lang.dev/webhook/booking-request-hu', payload, document.querySelector('.btn-submit'), 'booking');
}

function sendLargeOrderRequest(payload) {
    return transmitBookingRequest(LARGE_ORDER.webhookUrl, payload, document.querySelector('.large-order-submit'), 'largeOrder');
}
