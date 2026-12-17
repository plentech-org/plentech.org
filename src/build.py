#!/usr/bin/env python3
"""Builds the Plentech website into ../public. Run: python3 src/build.py

Products live in catalog.py. Page wording lives in pages/ and in this file.
"""
import json, re, shutil, html, subprocess
from pathlib import Path
import catalog as C
from story import STORY

SRC = Path(__file__).parent
OUT = SRC.parent / 'public'
EMAIL = 'support@plentech.org'
JOBS, PAGES = [], {}
esc = html.escape
H2 = 'margin: 0; font-size: 52px; font-weight: 900; letter-spacing: -1.4px; line-height: 1.05'

NAV = [('laundry', 'Laundry'), ('kitchen', 'Kitchen'), ('cooling', 'Cooling'), ('tech', 'Tech'), ('smart-module', 'Smart module'), ('software', 'Software'),
       ('repair', 'Repair and parts'), ('promise', 'Our promise'), ('about', 'About us')]
SEAL = '<svg width="{w}" height="{w}" viewBox="0 0 200 200" role="img" aria-label="Plentech seal" style="flex: none"><circle cx="100" cy="100" r="96" fill="none" stroke="{fg}" stroke-width="6"></circle><circle cx="100" cy="100" r="60" fill="none" stroke="{fg}" stroke-width="2.5"></circle><circle cx="100" cy="100" r="44" fill="{ac}"></circle><g transform="rotate(20 100 100)"><line x1="79" y1="100" x2="121" y2="100" stroke="{x}" stroke-width="10" stroke-linecap="round"></line><line x1="100" y1="79" x2="100" y2="121" stroke="{x}" stroke-width="10" stroke-linecap="round"></line></g><path id="{i}T" d="M 30 100 A 70 70 0 0 1 170 100" fill="none"></path><path id="{i}B" d="M 13 100 A 87 87 0 0 0 187 100" fill="none"></path><text font-size="22" font-weight="900" letter-spacing="6" fill="{fg}" text-anchor="middle" font-family="Inter Tight, sans-serif"><textPath href="#{i}T" startOffset="50%">PLENTECH</textPath></text><text font-size="13.5" font-weight="700" letter-spacing="4" fill="{fg}" text-anchor="middle" font-family="Inter Tight, sans-serif"><textPath href="#{i}B" startOffset="50%">BUY IT. OWN IT.</textPath></text><rect x="17" y="96" width="8" height="8" fill="{ac}"></rect><rect x="175" y="96" width="8" height="8" fill="{ac}"></rect></svg>'
MARK = '<svg width="42" height="42" viewBox="0 0 200 200" aria-hidden="true"><circle cx="100" cy="100" r="92" fill="none" stroke="#111111" stroke-width="12"></circle><circle cx="100" cy="100" r="62" fill="#2440F0"></circle><g transform="rotate(20 100 100)"><line x1="70" y1="100" x2="130" y2="100" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round"></line><line x1="100" y1="70" x2="100" y2="130" stroke="#FFFFFF" stroke-width="16" stroke-linecap="round"></line></g></svg>'


def slug(s):
    return re.sub(r'[^a-z0-9]+', '-', s.lower()).strip('-')


def draw(kind, px, p=None, view='hero', box=None, opts=None):
    """A still drawing. Returns a marker; the real SVG is made by Node at the end of the build."""
    o = {'px': px}
    if box:
        o = {'style': f'width:{box[0]}px;height:{box[1]}px', 'par': 'xMidYMax meet'}
    o.update(opts or {})
    JOBS.append({'id': f'[[P3:{len(JOBS)}]]', 'kind': kind, 'p': p or {}, 'view': view, 'opts': o})
    return JOBS[-1]['id']


def params(v):
    """What the model needs to know about a product: its size and a few flags."""
    p = {'name': v['n']}
    for k, val in v['s']:
        m = re.match(r'Size \((.) × (.) × (.)\)', k)
        if m:
            nums = [int(x) for x in re.findall(r'\d+', val)[:3]]
            p.update({m.group(i + 1).lower(): nums[i] for i in range(3)})
    m = re.search(r'[\d.]+', v['a'].get('size', '') or v['n'])
    if m:
        p['n'] = float(m.group(0))
    if v['a'].get('range') == 'Extra':
        p['extra'] = 1
    return p


def links(text, root):
    def r(m):
        path, anchor = m.group(1), m.group(2) or ''
        return root + path + 'index.html' + anchor
    return re.sub(r'@/((?:[a-z0-9\-]+/)*)(#[a-z0-9\-]+)?', r, text)


def page(path, title, desc, body, current='', scripts=(), data=None):
    """path is '' for the home page or 'laundry/' and so on."""
    depth = path.count('/')
    root = '/' if path == '404.html' else '../' * depth
    nav = ''.join(f'<a href="@/{k}/"{" aria-current=\"page\"" if current == k else ""}>{n}</a>' for k, n in NAV)
    cur = lambda k: ' aria-current="page"' if current == k else ''
    head = f'''<div class="topbar"><div class="wrap"><span><strong>Plentech is a concept.</strong> Nothing here is for sale yet. This is what we want to build.</span><span class="links"><a href="@/products/">All products</a><a href="@/fair-price/">Never on sale</a><a href="https://plentysoftware.org">Plenty Software ↗</a></span></div></div>
<header class="site-head"><div class="wrap">
<a class="brand" href="@/" aria-label="Plentech home">{MARK}<span><b>Plentech</b><i></i></span></a>
<nav class="site-nav" aria-label="Main">{nav}</nav>
<div class="head-btns"><a href="@/support/"{cur('support')}>SUPPORT</a><a href="@/saved/"{cur('saved')}>SAVED <span class="count" data-saved-count hidden>0</span></a></div>
</div></header>'''
    fl = 'color: #FFFFFF; text-decoration: none'
    col = lambda t, items: f'<div style="display: flex; flex-direction: column; gap: 10px"><span class="mono" style="font-size: 13px; color: #A8A8A8">{t}</span>' + ''.join(f'<a href="{h}" style="{fl}">{n}</a>' for h, n in items) + '</div>'
    foot = f'''<footer style="background: #111111; color: #FFFFFF; font-size: 16px">
<div style="max-width: 1280px; margin: 0 auto; padding: 64px 32px 40px; display: flex; flex-wrap: wrap; gap: 48px; justify-content: space-between">
<div style="display: flex; gap: 20px; align-items: center; flex: 1 1 320px">{SEAL.format(w=92, fg='#FFFFFF', ac='#6E8BFF', x='#111111', i='f')}
<div style="display: flex; flex-direction: column; gap: 6px"><span style="display: flex; align-items: baseline; gap: 3px"><span style="font-size: 34px; font-weight: 900; letter-spacing: -0.8px; line-height: 1">Plentech</span><span style="width: 8px; height: 8px; background: #6E8BFF"></span></span><span style="color: #CFCFCF">Simple. Strong. Reliable. Repairable. A concept for appliances designed and made in Australia.</span></div></div>
<div style="display: flex; flex-wrap: wrap; gap: 56px">
{col('PRODUCTS', [('@/laundry/', 'Laundry'), ('@/kitchen/', 'Kitchen'), ('@/cooling/', 'Cooling'), ('@/tech/', 'Tech'), ('@/products/', 'All products'), ('@/saved/', 'Saved for later')])}
{col('OWNERS', [('@/repair/', 'Manuals and repair guides'), ('@/repair/', 'Spare parts'), ('@/software/', 'Software'), ('@/smart-module/', 'Smart module'), ('@/support/', 'Warranty and contact')])}
{col('COMPANY', [('@/about/', 'About us'), ('@/promise/', 'Our promise'), ('@/fair-price/', 'Why we never have sales'), ('@/open-designs/', 'Open designs and source'), ('https://plentysoftware.org', 'Plenty Software ↗')])}
</div></div>
<div class="mono" style="max-width: 1280px; margin: 0 auto; padding: 20px 32px 32px; border-top: 1px solid #333333; display: flex; flex-wrap: wrap; justify-content: space-between; gap: 12px; font-size: 13px; color: #A8A8A8"><span>© 2026 Plentech · A concept, not yet a company</span><span>No tracking cookies on this site. No ads. No newsletter pop-ups.</span></div>
</footer>'''
    emb = ''.join(f'<script type="application/json" id="{k}">{json.dumps(v, ensure_ascii=False, separators=(",", ":")).replace("</", "<\\/")}</script>\n' for k, v in (data or {}).items())
    js = ''.join(f'<script src="@/assets/{s}"></script>\n'.replace('@/assets/', root + 'assets/') for s in ('site.js',) + tuple(scripts))
    doc = f'''<!doctype html>
<html lang="en-AU">
<head>
<meta charset="utf-8">
<meta name="viewport" content="width=device-width, initial-scale=1">
<title>{esc(title)}</title>
<meta name="description" content="{esc(desc)}">
<link rel="icon" href="{root}assets/icon.svg" type="image/svg+xml">
<link rel="stylesheet" href="{root}assets/site.css">
</head>
<body data-root="{root}">
{head}
<main>
{body}
</main>
{foot}
{emb}{js}</body>
</html>
'''
    doc = links(doc, root)
    f = OUT / path / ('index.html' if not path.endswith('.html') else '')
    if path.endswith('.html'):
        f = OUT / path
    PAGES[f] = doc


def frag(name):
    """A page fragment, with any old flat drawings swapped for the new ones."""
    t = (SRC / 'pages' / name).read_text()

    def swap(m):
        w, h, kind = int(m.group(1)), int(m.group(2)), m.group(3)
        if kind == 'module' and w >= 200:
            return draw('module', 0, opts={'style': 'width:min(420px,90%)', 'yaw': -38, 'pitch': 40})
        return draw(kind, 0, box=(w, h))
    return re.sub(r'<svg style="width: (\d+)px; height: (\d+)px; flex: none"[^>]*aria-label="([a-z0-9]+) drawing">.*?</svg>', swap, t, flags=re.S)


def hero(eyebrow, h1, p, crumbs=None):
    c = ''
    if crumbs:
        c = '<nav class="crumbs" aria-label="You are here">' + ' <span>/</span> '.join(f'<a href="{h}">{n}</a>' if h else f'<span>{n}</span>' for h, n in crumbs) + '</nav>'
    return f'<section class="hero-band"><div class="wrap">{c}<div class="eyebrow">{eyebrow}</div><h1>{h1}</h1><p>{p}</p></div></section>'


# ------------------------------------------------------------------ products
def fam_variants(f):
    out = []
    for v in f['variants']:
        d = dict(v)
        d['id'] = slug(v['n'])
        d['p'] = params(v)
        out.append(d)
    return out


def family_page(cat, f):
    vs = fam_variants(f)
    path = f"{cat['key']}/{f['id']}/"
    root = '../../'
    for v in vs:
        if v.get('tip'):
            v['tip'] = links(v['tip'], root)
    used = sorted({a for v in vs for a in v['ad'] if isinstance(a, str)})
    has_range = any(d['k'] == 'range' for d in f['dims']) and len({v['a'].get('range') for v in vs}) > 1
    data = {'path': path, 'email': EMAIL, 'opens': 'One cross-head screwdriver', 'fw': f.get('fw', 0), 'tiers': has_range,
            'dims': f['dims'], 'variants': vs, 'addons': {a: C.ADDONS[a] for a in used},
            'doesnt': f.get('doesnt') or cat['doesnt'], 'story': STORY.get(f['id'], {})}
    n = len(vs)
    lst = ''.join(f'<li><strong>{esc(v["n"])}</strong>: {esc(v["l"])}</li>' for v in vs)
    body = hero(cat['title'], esc(f['title']), esc(f['blurb']), [('@/', 'Home'), (f"@/{cat['key']}/", cat['title']), ('', f['title'])])
    body += f'''<div class="wrap" style="padding-bottom: 96px">
<div id="steps" class="steps"></div>
<div id="summary" class="summary" hidden></div>
<noscript><div style="padding: 40px 0"><h2>{'All ' + str(n) + ' models' if n > 1 else 'The model'}</h2><ul>{lst}</ul><p>The step-by-step picker needs JavaScript. Everything it shows is in the list above.</p></div></noscript>
</div>'''
    page(path, f"{f['title']} | Plentech", f['blurb'], body, cat['key'], ('view3d.js', 'models.js', 'models2.js', 'picker.js'), {'fam': data})


def cat_page(cat):
    body = hero(cat['long'] if cat['long'] != cat['title'] else 'The range', esc(cat['title']), esc(cat['blurb']), [('@/', 'Home'), ('', cat['title'])])
    body += '<div class="wrap" style="padding-bottom: 80px">'
    secs = []
    for f in cat['families']:
        if f['sec'] not in secs:
            secs.append(f['sec'])
    for s in secs:
        body += f'<div class="sec-head"><h2>{esc(s)}</h2></div><div class="tiles">'
        for f in cat['families']:
            if f['sec'] != s:
                continue
            n = len(f['variants'])
            nt = len(f['tile'])
            pics = ''.join(draw(k.split(':')[0], 0, {'name': k.split(':')[-1]}, box=((200 if nt == 1 else 110 if nt == 2 else 76), 150)) for k in f['tile'])
            body += f'''<a class="tile" href="@/{cat['key']}/{f['id']}/"><div class="pic">{pics}</div><div class="txt"><span class="name">{esc(f['title'])}</span><span class="sum">{esc(f['sum'])}</span><span class="go">{'CHOOSE FROM ' + str(n) if n > 1 else 'SEE IT'} →</span></div></a>'''
        body += '</div>'
    body += '</div>'
    body += f'''<section class="band-plate"><div class="wrap" style="padding-top: 64px; padding-bottom: 64px; display: flex; flex-wrap: wrap; gap: 40px">
<div style="flex: 1 1 380px"><div class="eyebrow">Every product on this page</div><h2 style="{H2}; margin-top: 14px">What none of it does.</h2></div>
<ul class="ticks no" style="flex: 1 1 420px">{''.join(f'<li><span>{esc(x)}</span></li>' for x in cat['doesnt'])}<li><span>Go on sale. <a href="@/fair-price/">One fair price, every day.</a></span></li></ul>
</div></section>'''
    page(cat['key'] + '/', f"{cat['title']} | Plentech", cat['blurb'], body, cat['key'])


def products_page(total):
    body = hero('The whole range', 'All products', f'{total} products, each named for what it is and the year it came out. Pick one to see every detail.', [('@/', 'Home'), ('', 'All products')])
    body += '<div class="wrap" style="padding-bottom: 96px">'
    for cat in C.CATS:
        body += f'<div class="sec-head"><h2>{cat["title"]}</h2><a class="mono" style="font-size: 13px; font-weight: 600" href="@/{cat["key"]}/">SEE {cat["title"].upper()} →</a></div>'
        for f in cat['families']:
            body += f'<h3 style="margin: 28px 0 6px; font-size: 22px; font-weight: 800"><a href="@/{cat["key"]}/{f["id"]}/" style="text-decoration: none">{esc(f["title"])}</a></h3><div class="rows">'
            for v in fam_variants(f):
                body += f'<div><span><a href="@/{cat["key"]}/{f["id"]}/#{v["id"]}">{esc(v["n"])}</a></span><span>{esc(v["l"])}</span></div>'
            body += '</div>'
    body += '</div>'
    page('products/', 'All products | Plentech', 'Every Plentech product in one list.', body, 'products')


# ------------------------------------------------------------------ wording pages
def split(eyebrow, h2, paras, right, pad='80px 32px', dark=False):
    c = '#CFCFCF' if dark else '#333333'
    ps = ''.join(f'<p style="margin: 0; font-size: 19px; color: {c}">{p}</p>' for p in paras)
    ey = f'<div class="eyebrow"{" style=\"color: #6E8BFF\"" if dark else ""}>{eyebrow}</div>' if eyebrow else ''
    return f'''<div style="max-width: 1280px; margin: 0 auto; padding: {pad}; display: flex; flex-wrap: wrap; gap: 56px; align-items: flex-start">
<div style="flex: 1 1 460px; display: flex; flex-direction: column; gap: 18px">{ey}<h2 style="{H2}">{h2}</h2>{ps}</div>
<div style="flex: 1 1 460px; min-width: 0">{right}</div></div>'''


def cards(items, dark=False):
    b = '#444444' if dark else '#111111'
    c = '#CFCFCF' if dark else '#333333'
    return '<div style="display: grid; grid-template-columns: repeat(auto-fit, minmax(260px, 1fr)); gap: 20px">' + ''.join(
        f'<div style="border: 2px solid {b}; padding: 26px; display: flex; flex-direction: column; gap: 10px"><span class="mono" style="color: {"#6E8BFF" if dark else "#2440F0"}; font-weight: 600">{n:02d}</span><h3 style="margin: 0; font-size: 25px; font-weight: 800; line-height: 1.15">{t}</h3><p style="margin: 0; color: {c}">{p}</p></div>'
        for n, (t, p) in enumerate(items, 1)) + '</div>'


def table(rows, a='', b=''):
    head = f'<div style="display: flex; gap: 16px; padding: 14px 24px; border-bottom: 2px solid #111111; font-weight: 800"><span style="flex: 1">{a}</span><span>{b}</span></div>' if a else ''
    return '<div style="border: 2px solid #111111; font-size: 18px">' + head + ''.join(
        f'<div style="padding: 16px 24px; display: flex; justify-content: space-between; gap: 16px; border-bottom: 1px solid #D4D4D0"><span>{k}</span><strong style="text-align: right">{v}</strong></div>' for k, v in rows) + '</div>'


def module_steps():
    mod = lambda yaw, pitch: draw('module', 0, opts={'style': 'width:100%;max-width:300px', 'yaw': yaw, 'pitch': pitch})
    shot = lambda svg, cap: f'<figure class="shot" style="flex: 1 1 240px"><div>{svg}</div><figcaption>{cap}</figcaption></figure>'
    wash = {'name': '8 kg front-load washing machine', 'w': 600, 'h': 850, 'd': 600}
    return f'''<section class="band-dark"><div style="max-width: 1280px; margin: 0 auto; padding: 80px 32px; display: flex; flex-direction: column; gap: 36px">
<div style="display: flex; flex-direction: column; gap: 16px; max-width: 820px"><div class="eyebrow" style="color: #6E8BFF">Fitting it</div><h2 style="{H2}">Four steps. One screwdriver.</h2><p style="margin: 0; font-size: 19px; color: #CFCFCF">Every appliance that takes the module has the same small cover on the back, and the same tray behind it.</p></div>
{cards([('Undo the cover', 'Find the small steel cover on the back of the appliance. Undo its two screws.'),
        ('Slide the tray out', 'The tray slides straight out towards you. It’s empty when the appliance is new.'),
        ('Screw the board on', 'Sit the board on the four posts and do up the four screws. It only fits one way round.'),
        ('Slide it back in', 'Push the tray home, do up the cover, and join the board to your Wi-Fi. Home Assistant finds it by itself.')], dark=True)}
</div></section>
<section><div style="max-width: 1280px; margin: 0 auto; padding: 80px 32px; display: flex; flex-direction: column; gap: 28px">
<div style="display: flex; flex-direction: column; gap: 14px; max-width: 820px"><div class="eyebrow">What it looks like</div><h2 style="{H2}">A small board on a steel tray.</h2><p style="margin: 0; font-size: 19px; color: #333333">It’s an ordinary ESP32 board with a plug along one edge, held to the tray by four screws. Nothing is sealed, potted or glued.</p></div>
<div style="display: flex; flex-wrap: wrap; gap: 20px">{shot(mod(0, 90), 'From above')}{shot(mod(90, 8), 'From the side')}{shot(draw('washer', 0, wash, 'back', opts={'style': 'height:100%;width:auto'}), 'Where the cover is, on a washing machine')}</div>
</div></section>'''


def software_page():
    body = hero('The software inside', 'Open source, all the way down.',
                'Every Plentech appliance runs software anyone can read, check and change. It works with nothing connected. Add the smart module and it talks to Home Assistant on your own network, and nowhere else.',
                [('@/', 'Home'), ('', 'Software')])
    body += '<section>' + split('What that means', 'You can see exactly what it does.', [
        'The program that runs your washing machine, oven or air conditioner is published in full, with the instructions to build it and load it yourself.',
        'There’s no hidden part. If it isn’t in the published code, it isn’t in the machine.'],
        table([('Source code', 'Public, free'), ('Build instructions', 'Public, free'), ('Updates', 'A file you install yourself'), ('Account or cloud', 'None'), ('Data sent to us', 'None')])) + '</section>'
    body += f'''<section class="band-dark"><div style="max-width: 1280px; margin: 0 auto; padding: 80px 32px; display: flex; flex-direction: column; gap: 36px">
<div style="display: flex; flex-direction: column; gap: 16px; max-width: 820px"><div class="eyebrow" style="color: #6E8BFF">Why it matters</div><h2 style="{H2}">Your appliance should outlive our plans for it.</h2><p style="margin: 0; font-size: 19px; color: #CFCFCF">Closed software dies with the company that wrote it. Open software doesn’t. Here’s when that counts.</p></div>
{cards([('If we go under', 'The code is already public. Nothing switches off, and anyone can keep fixing and improving it.'),
        ('If we stop making a product', 'It keeps working exactly as it did. The community can carry the software on for as long as people still use it.'),
        ('If we don’t sell in your country', 'Water and energy rules differ from place to place. People there can adapt the software to their own rules and mains supply.'),
        ('If you want it to work differently', 'Change a program, add one, or fix something that annoys you. It’s your appliance.')], dark=True)}
</div></section>'''
    body += '<section>' + split('No smart home? No problem.', 'Find the fault without Home Assistant.', [
        'You never need a smart home to look after a Plentech appliance. Every fault shows as a plain code on the front, and every code is explained on a sticker inside the door and in the manual.',
        'For a closer look, plug a laptop into the service port. You can read the fault history, watch each sensor, test each part one at a time, and load new software.'],
        table([('Read fault codes', 'On the appliance'), ('What each code means', 'Sticker and manual'), ('Fault history and sensors', 'Service port + laptop'), ('Test one part at a time', 'Service port + laptop'), ('Load new software', 'Service port + laptop'), ('Special dealer tool', 'Doesn’t exist')], 'What you want to do', 'What you need'), pad='80px 32px 40px') + '</section>'
    body += f'''<section class="band-plate"><div class="wrap" style="padding-top: 64px; padding-bottom: 64px; display: flex; flex-wrap: wrap; gap: 40px; align-items: center">
<div style="flex: 1 1 320px; display: flex; justify-content: center">{draw('module', 0, opts={'style': 'width:min(380px,90%)', 'yaw': -38, 'pitch': 40})}</div>
<div style="flex: 1 1 480px; display: flex; flex-direction: column; gap: 16px"><div class="eyebrow">Smart module, 2026</div><h2 style="{H2}">Smart, if you want it.</h2><p style="margin: 0; font-size: 19px; color: #333333">A small ESP32 board on a slide-out tray. Screw it in and the appliance shows up in Home Assistant, on your own network. Leave it out and there is no Wi-Fi inside at all.</p><a class="btn dark" style="align-self: flex-start" href="@/smart-module/">See the smart module</a></div>
</div></section>'''
    body += f'''<section class="band-plate"><div class="wrap" style="padding-top: 64px; padding-bottom: 64px; display: flex; flex-wrap: wrap; gap: 32px; align-items: center; justify-content: space-between">
<div style="flex: 1 1 520px"><h2 style="{H2}">Where the code will live.</h2><p style="margin: 14px 0 0; font-size: 19px; color: #333333">Firmware for every product, the smart module, and the drawings that open up after ten years.</p></div>
<a class="btn dark" href="@/open-designs/">Open designs and source</a></div></section>'''
    page('software/', 'Software | Plentech', 'Every Plentech appliance runs open-source software, with a native Home Assistant link if you add the smart module.', body, 'software')



def fair_price_page():
    body = hero('One fair price', 'Never on sale. Ever.',
                'Plentech products will never go on special. Not at the end of the financial year, not on Black Friday, not on Boxing Day. Here’s why, and here’s how we plan to make our money.',
                [('@/', 'Home'), ('', 'Why we never have sales')])
    body += '<section>' + split('The reason', 'If it can be discounted, it was overpriced.', [
        'When a company takes 30 per cent off for a weekend and still makes a profit, that tells you something about the other 51 weekends. The full price was never the fair price.',
        'We’d sooner work out what a product is honestly worth and charge that, to everyone, every day. You never have to wait for a sale, and you never find out a week later that you paid too much.'],
        table([('Sales and specials', 'Never'), ('Bundle and package deals', 'Never'), ('“Was” prices', 'Never'), ('Cashbacks and gift cards', 'Never'), ('Trade-only or members’ prices', 'Never'), ('The same price for everyone', 'Every day')])) + '</section>'
    body += f'''<section class="band-plate"><div style="max-width: 1280px; margin: 0 auto; padding: 80px 32px; display: flex; flex-direction: column; gap: 36px">
<div style="display: flex; flex-direction: column; gap: 16px; max-width: 820px"><div class="eyebrow">What’s in the price</div><h2 style="{H2}">What a product is worth.</h2><p style="margin: 0; font-size: 19px; color: #333333">The price covers what it takes to make a good product properly, and a fair margin to keep the company going. Nothing else is loaded on top.</p></div>
{cards([('Good parts and materials', 'Steel where it matters, proven parts, and enough of them made to keep spares on the shelf for ten years.'),
        ('People paid above the award', 'Everyone who works here will be paid above the award rate for their job. A fair price for you can’t come from an unfair wage for them.'),
        ('Every job has a purpose', 'No roles that exist to fill an org chart. If a job doesn’t help make, sell, support or repair a product, we don’t create it. Every job we do create is paid fairly.'),
        ('No oversized executive pay', 'No greedy executives and no bonus pool funded by cutting corners. The people at the top are paid like people who work here, because they do.')])}
</div></section>'''
    body += '<section>' + split('How we make money', 'One way: you buy a product.', [
        'That’s the whole business. It’s why the product has to be good, and why the price has to be right the first time.',
        'It also means we have no reason to lock you in, track you, or make something that fails just after the warranty ends.'],
        table([('Selling products', 'Yes'), ('Selling spare parts', 'At a fair price'), ('Selling your data', 'Never. We don’t collect it'), ('Subscriptions', 'Never'), ('Software licences', 'Never. It’s open source'), ('Ads on your appliance', 'Never'), ('Extended warranty upsells', 'Never')], 'Where the money comes from', '')) + '</section>'
    body += f'''<section class="band-dark"><div style="max-width: 1280px; margin: 0 auto; padding: 80px 32px; display: flex; flex-direction: column; gap: 36px">
<div style="display: flex; flex-direction: column; gap: 16px; max-width: 820px"><div class="eyebrow" style="color: #6E8BFF">Keeping ourselves honest</div><h2 style="{H2}">If a price changes, we’ll say why.</h2><p style="margin: 0; font-size: 19px; color: #CFCFCF">A fixed price only means something if you can check it.</p></div>
{cards([('Prices change for real reasons', 'If steel, freight or wages go up, a price may go up. If our costs come down, the price comes down for good, and it isn’t called a sale.'),
        ('A public price history', 'Every product page will show every price it has ever had, with the date and the reason for each change.'),
        ('No paid praise', 'We won’t pay for reviews, and we won’t send free products in return for kind words.'),
        ('Shops set their own prices', 'By law, a shop that stocks our products can charge less if it wants to. We won’t fund it, ask for it or advertise it. Our own price stays the same.')], dark=True)}
</div></section>'''
    body += f'''<section><div class="wrap" style="padding-top: 64px; padding-bottom: 80px; display: flex; flex-wrap: wrap; gap: 32px; align-items: center; justify-content: space-between">
<div style="flex: 1 1 520px"><h2 style="{H2}">It’s one of ten rules.</h2><p style="margin: 14px 0 0; font-size: 19px; color: #333333">One fair price sits alongside nine other promises every product has to meet.</p></div>
<a class="btn dark" href="@/promise/">Read our promise</a></div></section>'''
    page('fair-price/', 'Why we never have sales | Plentech', 'Plentech products never go on sale. One fair price, every day, and one way of making money: selling good products.', body, 'fair-price')


RULES = [
    ['You own it', 'What you pay at the counter is the whole price. The product is yours, and nobody can take features away later.',
     ['No subscriptions, ever, for anything the product does.', 'No account needed to use any feature.', 'No remote switch-off, no paid unlocks, no ads.']],
    ['You can fix it', 'Anything we make can be opened, understood and repaired by you or anyone you choose.',
     ['Standard screws and fasteners. No glue where a screw will do.', 'User manuals, service manuals and wiring diagrams are free online.', 'No parts paired to one machine. Using another repairer never voids your warranty.']],
    ['Spare parts for 10 years', 'We make and sell every spare part for at least 10 years after a model’s last day on sale.',
     ['Every part has a number, a price and a repair guide.', 'Repairers pay the same price you do.', 'Parts post anywhere in Australia.']],
    ['Then the designs are yours', 'When our 10 years are up, we stop making parts and hand the job to everyone else.',
     ['We publish the drawings, schematics and bill of materials.', 'Anyone gets the right to make the parts and the product.', 'Your appliance never becomes an orphan.']],
    ['Private and secure by default', 'Our appliances are dumb by default and work fully offline. There is no Wi-Fi inside unless you add the smart module yourself.',
     ['Nothing is sent to us or anyone else. No usage tracking.', 'We never sell data, because we never collect it.', 'Security fixes come as files you install yourself, for as long as we make parts.']],
    ['Open-source software', 'All the software inside every appliance is open source, so it can outlive our plans for it. <a href="@/software/">How the software works →</a>',
     ['Anyone can read it, check it, change it and load it.', 'With the smart module, it works with Home Assistant out of the box.', 'If we close, stop a product, or don’t sell in your country, people can keep it going and adapt it.']],
    ['Simple, strong, reliable, repairable', 'We go back to basics: fewer parts, proven parts and metal where it matters.',
     ['No feature goes in unless it does a real job.', 'Square, plain designs that are simple to make and simple to fix.', 'A product that lasts is the most eco-friendly product there is.']],
    ['Honest', 'We tell you what a product does and what it doesn’t, in plain words.',
     ['Real specs and real energy figures, never best-case numbers.', 'Plain names: what it is and the year it came out. No model codes to decode.', 'Warranty terms in plain English on one page.', 'When something goes wrong, you get a straight answer.']],
    ['One fair price, never a sale', 'Every product has one price and it never goes on special. If we could discount it and still profit, the full price wasn’t fair. <a href="@/fair-price/">Why we never have sales →</a>',
     ['No sales, specials, “was” prices or bundle deals.', 'The same price for everyone, every day.', 'We make money one way: you buy a product.']],
    ['Fair work, made here', 'Products designed and made in Australia by people who are paid properly.',
     ['Everyone is paid above the award rate for their job.', 'Every job has a purpose. No oversized executive pay.', 'Where a part can’t be made in Australia, we say where it comes from.']],
]
NUM = ['', 'ONE', 'TWO', 'THREE', 'FOUR', 'FIVE', 'SIX', 'SEVEN', 'EIGHT', 'NINE', 'TEN']


def promise_page():
    toc = ''.join(f'<a href="#rule-{i:02d}" style="padding: 12px 18px; border-top: 1px solid #D4D4D0; text-decoration: none; display: flex; gap: 12px"><span class="mono" style="color: #2440F0">{i:02d}</span>{r[0]}</a>' for i, r in enumerate(RULES, 1))
    arts = ''
    for i, (t, p, lis) in enumerate(RULES, 1):
        li = ''.join(f'<li style="display: flex; gap: 12px"><span style="width: 8px; height: 8px; background: #111111; flex: none; margin-top: 10px"></span><span>{x}</span></li>' for x in lis)
        arts += f'''<article id="rule-{i:02d}" style="display: flex; gap: 28px; padding: 36px 0; border-top: 2px solid #111111; scroll-margin-top: 16px">
<span class="mono" style="font-weight: 600; font-size: 22px; color: #2440F0; width: 48px; flex: none">{i:02d}</span>
<div style="display: flex; flex-direction: column; gap: 12px; min-width: 0"><h2 style="margin: 0; font-size: 36px; font-weight: 900; letter-spacing: -0.8px; line-height: 1.1">{t}</h2><p style="margin: 0; font-size: 19px; color: #333333">{p}</p><ul style="margin: 4px 0 0; padding: 0; list-style: none; display: flex; flex-direction: column; gap: 8px">{li}</ul></div></article>'''
    body = f'''<section style="max-width: 1280px; margin: 0 auto; padding: 80px 32px 56px; display: flex; flex-wrap: wrap; gap: 48px; align-items: center">
<div style="flex: 999 1 560px; display: flex; flex-direction: column; gap: 22px"><div class="eyebrow">The Plentech standard</div>
<h1 style="margin: 0; font-size: 80px; font-weight: 900; letter-spacing: -2.4px; line-height: 0.98">Our promise, in writing.</h1>
<p style="margin: 0; font-size: 20px; color: #333333; max-width: 640px">These are the rules every Plentech product will be built to. They aren’t marketing. If a product can’t meet them, we don’t make it. If we ever break one, tell us and we’ll fix it in public.</p></div>
{SEAL.format(w=220, fg='#111111', ac='#2440F0', x='#FFFFFF', i='p')}</section>
<div style="max-width: 1280px; margin: 0 auto; padding: 0 32px 96px; display: flex; flex-wrap: wrap; gap: 48px; align-items: flex-start">
<nav aria-label="On this page" style="flex: 1 1 240px; border: 2px solid #111111; display: flex; flex-direction: column; font-weight: 600"><span class="mono" style="padding: 14px 18px; font-size: 13px; background: #111111; color: #FFFFFF; letter-spacing: 1px">THE {NUM[len(RULES)]} RULES</span>{toc}</nav>
<div style="flex: 999 1 640px; min-width: 0; display: flex; flex-direction: column">{arts}
<div style="background: #111111; color: #FFFFFF; padding: 36px; display: flex; flex-direction: column; gap: 10px; margin-top: 16px"><h2 style="margin: 0; font-size: 30px; font-weight: 900">Caught us breaking a rule?</h2><p style="margin: 0; color: #CFCFCF">Email <a href="mailto:{EMAIL}" style="color: #FFFFFF; font-weight: 700">{EMAIL}</a>. Every report gets a reply from a person, and every confirmed breach is listed on this page with what we did about it.</p></div>
</div></div>'''
    page('promise/', 'Our promise | Plentech', f'The {NUM[len(RULES)].lower()} rules every Plentech product is built to.', body, 'promise')


def saved_page():
    body = hero('Kept in this browser only', 'Saved for later', 'Your list lives on this device and nowhere else. We don’t see it, and there’s no account. Clearing your browser data clears the list.', [('@/', 'Home'), ('', 'Saved for later')])
    body += f'<div class="wrap" style="padding-top: 48px; padding-bottom: 96px"><div id="saved" data-email="{EMAIL}"></div><noscript><p>The saved list needs JavaScript, because it is stored in your browser.</p></noscript></div>'
    page('saved/', 'Saved for later | Plentech', 'Products you saved, kept only in your browser.', body, 'saved', ('view3d.js', 'models.js', 'models2.js', 'saved.js'))


def main():
    if OUT.exists():
        shutil.rmtree(OUT)
    OUT.mkdir()
    shutil.copytree(SRC / 'static', OUT / 'assets')
    counts = {c['key']: sum(len(f['variants']) for f in c['families']) for c in C.CATS}
    total = sum(counts.values())
    home = frag('home.html').replace('{{TOTAL}}', str(total))
    for k, n in counts.items():
        home = home.replace('{{N:%s}}' % k, str(n))
    assert '{{' not in home
    page('', 'Plentech: buy it, own it', 'Plentech is a concept for simple, strong, reliable, repairable appliances designed and made in Australia.', home, 'home')
    for name, path, title, desc in [
        ('about.html', 'about/', 'About us | Plentech', 'Why Plentech exists and how we plan to work.'),
        ('repair.html', 'repair/', 'Repair and parts | Plentech', 'Manuals, repair guides and spare parts for every Plentech product.'),
        ('open-designs.html', 'open-designs/', 'Open designs and source | Plentech', 'Firmware source and the designs that open up after ten years.'),
        ('support.html', 'support/', 'Support | Plentech', 'Warranty, contact and common questions.'),
        ('module.html', 'smart-module/', 'Smart module | Plentech', 'An ESP32 board on a slide-out tray that links an appliance to Home Assistant on your own network.')]:
        page(path, title, desc, frag(name).replace('{{STEPS}}', module_steps()), path.strip('/'))
    for cat in C.CATS:
        cat_page(cat)
        for f in cat['families']:
            family_page(cat, f)
    products_page(total)
    software_page()
    fair_price_page()
    promise_page()
    saved_page()
    page('404.html', 'Page not found | Plentech', 'That page does not exist.',
         '<div class="wrap" style="padding: 120px 32px"><div class="eyebrow">404</div><h1 style="font-size: 76px; font-weight: 900; letter-spacing: -2.2px; line-height: 1; margin: 16px 0">Nothing here.</h1><p style="font-size: 20px">That page doesn’t exist, or it moved when the range changed.</p><p><a class="btn dark" href="/products/">See all products</a> <a class="btn" href="/">Home</a></p></div>')
    res = json.loads(subprocess.run(['node', str(SRC / 'render.js')], input=json.dumps(JOBS), capture_output=True, text=True, check=True).stdout)
    pat = re.compile(r'\[\[P3:\d+\]\]')
    for f, doc in PAGES.items():
        f.parent.mkdir(parents=True, exist_ok=True)
        f.write_text(pat.sub(lambda m: res[m.group(0)], doc))
    print('built', len(PAGES), 'pages,', total, 'products,', len(JOBS), 'drawings')


if __name__ == '__main__':
    main()
