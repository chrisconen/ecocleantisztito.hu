"""Viselkedési füstpróba a release/ fán (CI-ben a bájtszintű verify után fut).

    python release-support/smoke.py [--base https://ecocleantisztito.hu/]

Alapból helyi szervert indít a release/ fölött, és minden külső kérést blokkol (hermetikus). Ellenőrzi:
0 pageerror a fontos oldalakon (asztali + mobil nézet), a csúszka billentyűvel mozdul, a mobilmenü-panel
inert állapota frissül, a jogi oldalak és a lábléc-linkek élnek, és a győri kalkulátor nem ígér díjmentes kiszállást.
"""
import functools, http.server, re, socketserver, sys, threading
from pathlib import Path
from playwright.sync_api import sync_playwright

REL = Path(__file__).resolve().parent.parent / 'release'
PAGES = ['index.html', 'en/index.html', 'matractisztitas-gyor.html', 'karpittisztitas-gyor.html', 'megrendeles.html',
         'en/booking.html', 'matractisztitas-cegeknek.html', 'matractisztitas-cegeknek-zala.html', 'komarom.html',
         'karpittisztitas-elotte-utana.html', 'matractisztitas-siofok.html', 'en/upholstery-cleaning-gyor.html',
         'karpittisztitas-tata.html', 'ablaktisztitas-sopron.html', 'en/mattress-cleaning-tata.html', 'matractisztitas-paks.html',
         'en/mattress-cleaning-paks.html', 'adatvedelem.html', 'aszf.html', 'en/privacy.html', 'en/terms.html']
CITY = re.compile(r'(gyor|siofok|tata|sopron|paks)\.html$')  # F29: ezeken kötelező a városválasztó menü

# végigkattintja a kalkulátort, és minden közben látható szöveget, alt- és aria-szöveget visszaad
EN_CALC = '''() => {
  const root = document.querySelector('[data-studio-configurator]'), seen = new Set();
  const read = () => {
    const w = document.createTreeWalker(root, NodeFilter.SHOW_TEXT); while (w.nextNode()) seen.add(w.currentNode.data.trim());
    root.querySelectorAll('[aria-label],[alt]').forEach(e => seen.add(e.getAttribute('aria-label') || e.alt));
    seen.add(root.querySelector('[data-summary-text]').value);
  };
  const set = (e, v) => { e.value = v; e.dispatchEvent(new Event('change', {bubbles: true})); read(); };
  read();
  root.querySelectorAll('[data-group]').forEach(g => {
    const v = g.querySelector('[data-variant]');
    (v ? [...v.options].map(o => o.value) : ['']).forEach(id => {
      if (v) set(v, id);
      g.querySelector('[data-delta="1"]').click();
      g.querySelectorAll('[data-item-extra]:not(:disabled):not(:checked)').forEach(c => c.click());
      read();
    });
  });
  root.querySelectorAll('[data-extra]:not(:checked)').forEach(c => c.click());
  const z = root.querySelector('[data-zone]'); [...z.options].forEach(o => set(z, o.value));
  while (root.querySelector('[data-remove-item]')) { root.querySelector('[data-remove-item]').click(); read(); }
  root.querySelector('[data-reset]').click(); read();
  return [...seen];
}'''


def check_menu(page, label, path, checked):
    """F29: minden szolgáltatás menüje kattintásra kinyílik, és minden városlinkje élő oldalra visz."""
    mobile = label == 'mobile'
    if mobile:
        page.locator('.nav-mobile-toggle,.bixol-mobile-hamburger').first.click()
        items = page.locator('.nav-mobile-item,.bixol-mobile-menu .has-submenu')
    else:
        items = page.locator('.nav-item[data-menu],.desktop-menu .has-submenu')
    bad, n = [], items.count()
    if n != (2 if 'paks' in path else 5):
        return [f'{label} {path}: {n} városválasztó menü']
    for i in range(n):
        items.nth(i).locator('.nav-link,.nav-mobile-link,:scope > a').first.click()
        page.wait_for_timeout(450)
        links = (items.nth(i) if mobile or 'paks' in path else page.locator('#megaMenuContent')).locator('a:not([href="#"])')
        if links.count() < 7 or not links.first.is_visible():
            bad.append(f'{label} {path}: a(z) {i + 1}. menü nem nyílik ki')
        for url in links.evaluate_all('a => a.map(x => x.href)'):
            if url not in checked:
                checked[url] = page.request.head(url).status
            if checked[url] != 200:
                bad.append(f'{label} {path}: halott menülink {url} ({checked[url]})')
        if not mobile:
            page.keyboard.press('Escape')
            page.wait_for_timeout(350)
    return bad


class Quiet(http.server.SimpleHTTPRequestHandler):
    def log_message(self, *args):
        pass


def serve():
    httpd = socketserver.ThreadingTCPServer(('127.0.0.1', 0), functools.partial(Quiet, directory=str(REL)))
    threading.Thread(target=httpd.serve_forever, daemon=True).start()
    return f'http://127.0.0.1:{httpd.server_address[1]}/'


def main():
    live = '--base' in sys.argv
    base = sys.argv[sys.argv.index('--base') + 1] if live else serve()
    fails, checked = [], {}
    with sync_playwright() as pw:
        browser = pw.chromium.launch()
        for label, opts in (('desktop', dict(viewport=dict(width=1366, height=900))),
                            ('mobile', dict(viewport=dict(width=390, height=844), is_mobile=True, has_touch=True))):
            ctx = browser.new_context(**opts)
            if not live:  # hermetikus: csak a helyi szerver
                ctx.route('**/*', lambda r: r.continue_() if r.request.url.startswith(base) else r.abort())
            for path in PAGES:
                page = ctx.new_page()
                errors = []
                page.on('pageerror', lambda e, errors=errors: errors.append(str(e)))
                resp = page.goto(base + path, wait_until='load')
                page.wait_for_timeout(400)
                if not resp or resp.status != 200:
                    fails.append(f'{label} {path}: HTTP {resp and resp.status}')
                if errors:
                    fails.append(f'{label} {path}: pageerror {errors[:3]}')
                if path.endswith('.html') and page.locator('footer').count() and page.locator('footer .eco-legal a').count() != 2:
                    fails.append(f'{label} {path}: a lábléc jogi linkjei hiányoznak')
                band = page.locator('.eco-b2b-band')  # F28: a céges sáv stílusa tényleg érvényesül
                if band.count() and band.first.evaluate('e => getComputedStyle(e).backgroundColor') == 'rgba(0, 0, 0, 0)':
                    fails.append(f'{label} {path}: a céges sáv formázatlan')
                if path == 'index.html':
                    knob = page.locator('.ba-slider-knob').first
                    if knob.count():
                        before = knob.get_attribute('aria-valuenow')
                        knob.focus(); page.keyboard.press('ArrowRight')
                        after = knob.get_attribute('aria-valuenow')
                        if before is None or before == after:
                            fails.append(f'{label} index.html: a csúszka nem mozdul ({before} -> {after})')
                    panel = page.locator('.nav-mobile-link + *').first
                    if panel.count() and not panel.evaluate('e => e.inert'):
                        fails.append(f'{label} index.html: a zárt mobilmenü-panel nem inert')
                if path == 'matractisztitas-gyor.html' and 'díjmentes kiszállás' in page.content():
                    fails.append(f'{label} {path}: díjmentes kiszállást ígér')
                if path in ('karpittisztitas-gyor.html', 'en/upholstery-cleaning-gyor.html'):  # F26: kép -> összegző
                    pin = page.locator('.eco-room-pin').first
                    if pin.count():
                        pin.evaluate('e => e.click()')
                    if page.locator('[data-remove-item="karpit_l_kanape"]').count() != 1:
                        fails.append(f'{label} {path}: a 3D bútorválasztó nem ír az összegzőbe')
                if path == 'en/upholstery-cleaning-gyor.html':  # F27: minden típus, kiegészítő és körzet angolul
                    hu = [x for x in page.evaluate(EN_CALC) if re.search('[áéíóöőúüűÁÉÍÓÖŐÚÜŰ]|\\b(db|Ft|Puff|Fotel|Matrac)\\b', x.replace('Győr', ''))]
                    if hu:
                        fails.append(f'{label} {path}: magyar szöveg az angol kalkulátorban: {hu[:5]}')
                if CITY.search(path) or path.endswith('index.html'):
                    fails += check_menu(page, label, path, checked)
                page.close()
            ctx.close()
        browser.close()
    print('\n'.join(fails) or f'Füstpróba rendben: {len(PAGES)} oldal × 2 nézet.')
    sys.exit(bool(fails))


if __name__ == '__main__':
    main()
