/* ===== ECO CLEAN V6 - JAVASCRIPT ===== */

// The demo uses one light palette, irrespective of saved preferences.
document.documentElement.dataset.theme = 'light';

// Nav scroll effect
const nav = document.getElementById('nav');
window.addEventListener('scroll', () => {
    nav.classList.toggle('scrolled', window.scrollY > 50);
});

// Smooth scroll for anchor links
document.querySelectorAll('a[href^="#"]').forEach(a => {
    a.addEventListener('click', e => {
        e.preventDefault();
        const href = a.getAttribute('href');
        const target = href.length > 1 ? document.getElementById(decodeURIComponent(href.slice(1))) : null;
        if (target) target.scrollIntoView({ behavior: 'smooth' });
    });
});

// ===== NEW MEGA MENU SYSTEM =====
const megaMenuContainer = document.getElementById('megaMenuContainer');
const megaMenuOverlay = document.getElementById('megaMenuOverlay');
const megaMenuContent = document.getElementById('megaMenuContent');
const navItems = document.querySelectorAll('.nav-item[data-menu]');

// Menu data for each service
const menuData = {
    karpittisztitas: {
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M20 9V6a2 2 0 0 0-2-2H6a2 2 0 0 0-2 2v3"/><path d="M2 11v5a2 2 0 0 0 2 2h16a2 2 0 0 0 2-2v-5a2 2 0 0 0-4 0v2H6v-2a2 2 0 0 0-4 0Z"/></svg>',
        title: 'Kárpittisztítás',
        subtitle: 'Kanapé, fotel, székek mélytisztítása',
        badge: 'both',
        desc: 'Vegyszermentes kárpittisztítás otthonokba és irodákba egyaránt. Kanapékhoz, kanapéágyakhoz, fotelekhez, ebédlő székekhez és irodai székekhez.',
        cities: ['Győr', 'Sopron', 'Szombathely', 'Veszprém', 'Tatabánya', 'Komárom', 'Pápa', 'Mosonmagyaróvár', 'Tata', 'Balatonfüred', 'Siófok', 'Keszthely', 'Hévíz', 'Tihany', 'Balatonalmádi', 'Tapolca', 'Révfülöp', 'Badacsony', 'Balatonföldvár', 'Balatonlelle', 'Balatonboglár', 'Fonyód', 'Balatonszemes', 'Zamárdi', 'Balatonfűzfő', 'Balatonkenese']
    },
    matractisztitas: {
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M2 4v16"/><path d="M2 8h18a2 2 0 0 1 2 2v10"/><path d="M2 17h20"/></svg>',
        title: 'Matractisztítás',
        subtitle: 'Mélytisztítás, atka- és allergénkezelés',
        badge: 'both',
        desc: 'Otthoni matracok és szálláshelyek (hotelek, kollégiumok, gyermektáborok) matracainak professzionális tisztítása. Atka- és allergénkezelés tanúsítvánnyal.',
        cities: ['Győr', 'Sopron', 'Szombathely', 'Veszprém', 'Tatabánya', 'Komárom', 'Pápa', 'Mosonmagyaróvár', 'Tata', 'Balatonfüred', 'Siófok', 'Keszthely', 'Hévíz', 'Tihany', 'Balatonalmádi', 'Tapolca', 'Révfülöp', 'Badacsony', 'Balatonföldvár', 'Balatonlelle', 'Balatonboglár', 'Fonyód', 'Balatonszemes', 'Zamárdi', 'Balatonfűzfő', 'Balatonkenese']
    },
    szonyegtisztitas: {
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="2" y="6" width="20" height="12" rx="2"/><path d="M2 10h20"/></svg>',
        title: 'Ipari szőnyegtisztítás',
        subtitle: 'Szőnyegpadlók, nagy felületek',
        badge: 'business',
        desc: 'Kizárólag vállalati ügyfeleknek: irodaházak, hotelek, bankok, hivatali ügyfél fogadó- és konferenciatermek szőnyegpadlóinak tisztítása.',
        cities: ['Győr', 'Sopron', 'Szombathely', 'Veszprém', 'Tatabánya', 'Komárom', 'Pápa', 'Mosonmagyaróvár', 'Tata', 'Balatonfüred', 'Siófok', 'Keszthely', 'Hévíz', 'Tihany', 'Balatonalmádi', 'Tapolca', 'Révfülöp', 'Badacsony', 'Balatonföldvár', 'Balatonlelle', 'Fonyód', 'Zamárdi', 'Balatonboglár', 'Balatonfűzfő', 'Balatonkenese', 'Balatonszemes']
    },
    takaritas: {
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="m3 17 2 2 4-4"/><path d="m3 7 2 2 4-4"/><path d="M13 6h8"/><path d="M13 12h8"/><path d="M13 18h8"/></svg>',
        title: 'Ipari takarítás',
        subtitle: 'Irodák, üzemek, gyárak',
        badge: 'business',
        desc: 'Komplex takarítási szolgáltatások vállalatoknak: napi takarítás, nagytakarítás, építés utáni takarítás. Hivatalok, irodák rendszeres takarítása.',
        cities: ['Győr', 'Sopron', 'Szombathely', 'Veszprém', 'Tatabánya', 'Komárom', 'Pápa', 'Mosonmagyaróvár', 'Tata', 'Balatonfüred', 'Siófok', 'Keszthely', 'Hévíz', 'Tihany', 'Balatonalmádi', 'Tapolca', 'Révfülöp', 'Badacsony', 'Balatonföldvár', 'Balatonlelle', 'Fonyód', 'Zamárdi']
    },
    ablaktisztitas: {
        icon: '<svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><rect x="3" y="3" width="18" height="18" rx="2"/><path d="M3 9h18"/><path d="M9 21V9"/></svg>',
        title: 'Ablak és kirakatmosás',
        subtitle: 'Nagy üvegfelületek tisztítása',
        badge: 'business',
        desc: 'Üzletkirakatok, irodaház homlokzatok, bevásárlóközpontok, autószalonok alkalmi és rendszeres  ablaktisztítása ipari berendezésekkel.',
        cities: ['Győr', 'Sopron', 'Szombathely', 'Veszprém', 'Tatabánya', 'Komárom', 'Pápa', 'Mosonmagyaróvár', 'Tata', 'Balatonfüred', 'Siófok', 'Keszthely', 'Hévíz', 'Tihany', 'Balatonalmádi', 'Tapolca', 'Révfülöp', 'Badacsony', 'Balatonföldvár', 'Balatonlelle', 'Fonyód', 'Zamárdi']
    }
};

// Angol oldalak: csak a kárpit- és matracoldalaknak van angol változata, a többi link a magyar oldalra visz.
const menuEn = document.documentElement.lang.startsWith('en') && {
    karpittisztitas: { path: 'upholstery-cleaning', title: 'Upholstery cleaning', subtitle: 'Deep cleaning for sofas, armchairs and chairs', desc: 'Upholstery cleaning for homes and offices: sofas, sofa beds, armchairs, dining chairs and office chairs.' },
    matractisztitas: { path: 'mattress-cleaning', title: 'Mattress cleaning', subtitle: 'Deep cleaning, dust-mite and allergen treatment', desc: 'Mattress cleaning and dust-mite treatment for homes and accommodation such as hotels, student halls and children’s camps.' },
    szonyegtisztitas: { path: '../szonyegtisztitas', title: 'Industrial carpet & rug cleaning', subtitle: 'Fitted carpets, large areas', desc: 'Business customers only: fitted carpets in offices, office buildings, hotels, banks and conference rooms. City pages are in Hungarian.' },
    takaritas: { path: '../takaritas', title: 'Industrial cleaning services', subtitle: 'Offices, plants, factories', desc: 'Cleaning services for companies: daily cleaning, deep cleaning and post-construction cleaning. City pages are in Hungarian.' },
    ablaktisztitas: { path: '../ablaktisztitas', title: 'Window and shop window cleaning', subtitle: 'Large glass surfaces', desc: 'One-off and regular cleaning of shop windows, glass façades, shopping centres and car showrooms. City pages are in Hungarian.' }
};

let currentOpenMenu = null;

// Normalize accented menu keys to match menuData keys
function normalizeMenuKey(key) {
    return key.normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/ő/g, 'o').replace(/ű/g, 'u').replace(/Ő/g, 'O').replace(/Ű/g, 'U');
}

function openMegaMenu(menuKey) {
    const normalizedKey = normalizeMenuKey(menuKey);
    const data = menuData[normalizedKey] && { path: normalizedKey, ...menuData[normalizedKey], ...(menuEn && menuEn[normalizedKey]) };
    if (!data) return;

    // Update active state on nav items
    navItems.forEach(item => item.classList.remove('active'));
    const activeItem = document.querySelector('.nav-item[data-menu="' + menuKey + '"]');
    if (activeItem) activeItem.classList.add('active');

    // Build badge HTML
    const badgeHtml = data.badge === 'both'
        ? '<span class="badge-both">' + (menuEn ? 'Private + business' : 'Privát + céges') + '</span>'
        : '<span class="badge-business">' + (menuEn ? 'Business only' : 'Csak céges') + '</span>';

    // Build cities HTML
    const citiesHtml = data.cities.map(city => {
        const slug = city.toLowerCase()
            .replace(/á/g, 'a').replace(/é/g, 'e').replace(/í/g, 'i')
            .replace(/ó/g, 'o').replace(/ö/g, 'o').replace(/ő/g, 'o')
            .replace(/ú/g, 'u').replace(/ü/g, 'u').replace(/ű/g, 'u');
        const href = (data.directLink ? slug + '.html' : data.path + '-' + slug + '.html');
        return '<a href="' + href + '" class="mega-city"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg>' + city + '</a>';
    }).join('');

    // Build content
    megaMenuContent.innerHTML =
        '<div class="mega-menu-grid">' +
        '<div class="mega-menu-left">' +
        '<div class="mega-header">' +
        '<div class="mega-icon">' + data.icon + '</div>' +
        '<div class="mega-title-wrap">' +
        '<div class="mega-title">' + data.title + '</div>' +
        '<div class="mega-subtitle">' + data.subtitle + '</div>' +
        '</div>' +
        '</div>' +
        badgeHtml +
        '<p class="mega-desc" style="margin-top: 1rem;">' + data.desc + '</p>' +

        '</div>' +
        '<div class="mega-menu-right">' +
        '<div class="mega-section-label"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><path d="M21 10c0 7-9 13-9 13s-9-6-9-13a9 9 0 0 1 18 0z"/><circle cx="12" cy="10" r="3"/></svg> ' + (menuEn ? 'Choose a city' : 'Válassz várost') + '</div>' +
        '<div class="mega-cities">' + citiesHtml + '</div>' +
        '</div>' +
        '</div>' +
        '<button class="mega-menu-close" id="megaMenuCloseBtn" aria-label="' + (menuEn ? 'Close' : 'Bezárás') + '"><svg xmlns="http://www.w3.org/2000/svg" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2"><line x1="18" y1="6" x2="6" y2="18"/><line x1="6" y1="6" x2="18" y2="18"/></svg></button>';

    // Show menu
    megaMenuContainer.classList.add('active');
    megaMenuOverlay.classList.add('active');
    currentOpenMenu = menuKey;

    // Attach close button event
    document.getElementById('megaMenuCloseBtn').addEventListener('click', closeMegaMenu);
}

function closeMegaMenu() {
    megaMenuContainer.classList.remove('active');
    megaMenuOverlay.classList.remove('active');
    navItems.forEach(item => item.classList.remove('active'));
    currentOpenMenu = null;
}

// Event listeners for nav items
navItems.forEach(item => {
    item.addEventListener('click', (e) => {
        e.preventDefault();
        e.stopPropagation();
        const menuKey = item.getAttribute('data-menu');

        if (currentOpenMenu === menuKey) {
            closeMegaMenu();
        } else {
            openMegaMenu(menuKey);
        }
    });
});

// Close on overlay click
megaMenuOverlay.addEventListener('click', closeMegaMenu);

// Close on escape key
document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape' && currentOpenMenu) {
        closeMegaMenu();
    }
});

// Prevent closing when clicking inside the menu
megaMenuContainer.addEventListener('click', (e) => {
    e.stopPropagation();
});

// ===== 3D Toggle Switch with Scanner Animation =====
const btnPrivate = document.getElementById('btnPrivate');
const btnBusiness = document.getElementById('btnBusiness');
const toggleIndicator = document.getElementById('toggleIndicator');
const cardPrivate = document.getElementById('cardPrivate');
const cardBusiness = document.getElementById('cardBusiness');
let currentCard = 'private';

function switchTo(target) {
    if (currentCard === target) return;
    currentCard = target;

    btnPrivate.classList.toggle('active', target === 'private');
    btnBusiness.classList.toggle('active', target === 'business');

    toggleIndicator.classList.remove('private', 'business');
    toggleIndicator.classList.add(target);

    const hideCard = target === 'private' ? cardBusiness : cardPrivate;
    const showCard = target === 'private' ? cardPrivate : cardBusiness;

    hideCard.classList.remove('active', 'scanning');

    showCard.classList.add('active');
}

if (btnPrivate && btnBusiness) {
    btnPrivate.addEventListener('click', () => switchTo('private'));
    btnBusiness.addEventListener('click', () => switchTo('business'));
}

