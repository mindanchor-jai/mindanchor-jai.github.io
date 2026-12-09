#!/usr/bin/env python3
"""
Mind Anchor: the "outside" of every older page, so it matches the current website.
The inside of old articles, newsletter issues and workbooks is never touched: only their <head>
(title, description, link-preview tags) and the pages that list them.

Data (one place each):
  topics.json       Topics, their main article and Micro Articles (titles are each article's own heading)
  workbooks.json    Workbook series (CTEWB, ORDWB) and the article each Workbook goes with
  newsletters.json  Newsletter issue titles and descriptions (the same text as the /Newsletters/ library)

Writes:
  Articles/<Topic>/index.html            Topic pages in the current design
  Articles/index.html                    the Topic cards (between <!-- ma:topics --> markers)
  Forms/CTEWB/index.html, ORDWB/index.html   Workbook series pages in the current design
  <head> of every article, issue, workbook and framework page (between <!-- ma:meta --> markers)

Run from anywhere:  python3 build_outside.py /home/claude   (the folder holding the six repositories)
"""
import html, json, os, re, sys, urllib.parse as U

ROOT = sys.argv[1] if len(sys.argv) > 1 else '/home/claude'
HERE = os.path.dirname(os.path.abspath(__file__))
REPO = {'': 'mindanchor-jai.github.io', 'Articles': 'articles', 'Newsletters': 'newsletters',
        'Forms': 'forms', 'Framework': 'framework', 'Enquiry': 'enquiry'}
SITE = 'https://mindanchors.com'
SHARE = SITE + '/assets/home/share.jpg'
e = lambda s: html.escape(str(s), quote=True)
q = lambda p: U.quote(p, safe="/()_-.~#")          # spaces, en dashes, brackets in folder and file names
load = lambda n: json.load(open(os.path.join(HERE, n)))
changed = []


def disk(url_path):
    """/Articles/x/y.html -> file on disk"""
    parts = url_path.lstrip('/').split('/', 1)
    if parts[0] in REPO and parts[0]:
        return os.path.join(ROOT, REPO[parts[0]], parts[1] if len(parts) > 1 else '')
    return os.path.join(ROOT, REPO[''], url_path.lstrip('/'))


def write(path, text):
    old = open(path).read() if os.path.exists(path) else None
    if old != text:
        open(path, 'w').write(text)
        changed.append(path.replace(ROOT + '/', ''))


def meta_block(title, desc, url, kind='article'):
    desc = re.sub(r'\s+', ' ', desc).strip()
    if len(desc) > 200:
        desc = desc[:197].rsplit(' ', 1)[0] + '…'
    return ('<!-- ma:meta -->\n'
            f'<title>{e(title)}</title>\n'
            f'<meta name="description" content="{e(desc)}">\n'
            f'<link rel="canonical" href="{e(url)}">\n'
            f'<meta property="og:type" content="{kind}">\n'
            '<meta property="og:site_name" content="Mind Anchor">\n'
            f'<meta property="og:title" content="{e(title)}">\n'
            f'<meta property="og:description" content="{e(desc)}">\n'
            f'<meta property="og:url" content="{e(url)}">\n'
            f'<meta property="og:image" content="{SHARE}">\n'
            '<meta name="twitter:card" content="summary_large_image">\n'
            '<meta name="theme-color" content="#0B1238">\n'
            '<!-- /ma:meta -->')


def set_head(url_path, title, desc, kind='article'):
    """Replace the page's title, description and preview tags; leave everything else as it is."""
    p = disk(url_path)
    s = open(p).read()
    s = re.sub(r'\n?<!-- ma:meta -->[\s\S]*?<!-- /ma:meta -->', '', s)
    s = re.sub(r'\s*<title>[\s\S]*?</title>', '', s, count=1)
    s = re.sub(r'\s*<meta\s+(?:name|property)="(?:description|og:[a-z_:]+|twitter:[a-z_:]+|theme-color)"[^>]*>', '', s)
    s = re.sub(r'\s*<link\s+rel="canonical"[^>]*>', '', s)
    s = re.sub(r'(<meta charset="[^"]*"\s*/?>)', lambda m: m.group(1) + '\n' + meta_block(title, desc, SITE + q(url_path), kind), s, count=1, flags=re.I)
    if '<!-- ma:meta -->' not in s:
        s = s.replace('<head>', '<head>\n' + meta_block(title, desc, SITE + q(url_path), kind), 1)
    write(p, s)


PAGE_CSS = '<link rel="stylesheet" href="/assets/library.css">'


def page(title, desc, url_path, body):
    return ('<!DOCTYPE html>\n<html lang="en">\n<head>\n<meta charset="utf-8">\n'
            + meta_block(title, desc, SITE + q(url_path), 'website') +
            '\n<meta name="viewport" content="width=device-width, initial-scale=1">\n'
            '<script>document.documentElement.classList.add(\'js\')</script>\n'
            '<link rel="stylesheet" href="/assets/ma.css">\n' + PAGE_CSS + '\n'
            '<link rel="icon" href="/assets/emblem.svg">\n</head>\n<body class="lib">\n<div id="ma-header"></div>\n'
            + body + '\n<div id="ma-footer"></div>\n<script src="/assets/ma.js"></script>\n</body>\n</html>\n')


# ---------------------------------------------------------------- Topics
topics = load('topics.json')
wbs = load('workbooks.json')
wb_for = {v['topic']: (k, v) for k, v in wbs.items()}
done = [t for t in topics if t['status'] == 'Completed']


def topic_url(t):
    return '/Articles/' + (t['folder'] + '/' if t['folder'] else t['page'])


for t in topics:
    if not t['folder']:
        continue
    base = '/Articles/' + t['folder'] + '/'
    main = [i for i in t['items'] if i['kind'] == 'main'][0]
    micro = [i for i in t['items'] if i['kind'] == 'micro']
    first = t['code'] == 'T07'
    eyebrow = f"{t['code']} · " + ('First run · the Topic is starting again' if first else 'Completed Topic')
    wb = wb_for.get(t['code'])
    links = ['<a href="/Articles/">All Topics</a>']
    if wb:
        links.append(f'<a href="/Forms/{wb[0]}/">Workbooks for this Topic</a>')
    if t['code'] == 'T03':
        links.append('<a href="/Framework/">Framework and Toolkit</a>')
    if first:
        links.append('<a href="/#topics">This week on the homepage</a>')
    cards = []
    for k, i in enumerate(micro, 1):
        tag = f'Micro Article {k:02d}' + (f' · {e(i["group"])}' if i['group'] else '')
        cards.append(f'<a class="card" href="{q(i["file"])}"><span class="tag">{tag}</span><h3>{e(i["title"])}</h3>'
                     f'<p>{e(i["desc"])}</p><span class="go">Read →</span></a>')
    # previous / next completed Topic
    seq = [x for x in topics if x['status'] == 'Completed' or x['code'] == t['code']]
    ix = seq.index(t)
    nav = ''
    if ix + 1 < len(seq):
        n = seq[ix + 1]
        nav += f'<a class="pn" href="{q(topic_url(n))}"><small>Earlier Topic · {n["code"]}</small>{e(n["name"])}</a>'
    if ix > 0:
        n = seq[ix - 1]
        nav += f'<a class="pn r" href="{q(topic_url(n))}"><small>Later Topic · {n["code"]}</small>{e(n["name"])}</a>'
    body = f'''<header class="cover"><div class="in">
  <span class="eyebrow">{eyebrow}</span>
  <h1>{e(t["name"])}</h1>
  <p>{e(t["intro"] or t["summary"])}</p>
  <div class="links">{"".join(links)}</div>
</div></header>
<main class="wrap">
  <span class="eyebrow">Main article</span>
  <a class="feature" href="{q(main["file"])}"><div><h2>{e(main["title"])}</h2><p>{e(main["desc"])}</p></div><span class="btn">Read the main article</span></a>
  <div class="row"><span class="eyebrow">Micro Articles</span><span class="count">{len(micro)} short pieces, each complete on its own</span></div>
  <div class="grid">{"".join(cards)}</div>
  {f'<a class="wbline" href="/Forms/{wb[0]}/"><b>Work through it.</b> {len(wb[1]["workbooks"])} Workbooks go with this Topic, one for each Micro Article. →</a>' if wb else ''}
  <nav class="prevnext" aria-label="Other Topics">{nav}</nav>
  <p class="note">Written before the current design: each article keeps its original look inside. Its words are unchanged.</p>
</main>'''
    write(disk(base + 'index.html'), page(f'{t["name"]} · {t["code"]} · Mind Anchor', t['summary'], base, body))
    # heads of the Topic's articles
    for i in t['items']:
        lead = 'Main article' if i['kind'] == 'main' else 'Micro Article'
        set_head(base + i['file'], f'{i["title"]} · {t["name"]} · Mind Anchor', i['desc'] or t['summary'])

# T01 is one page
t1 = [t for t in topics if t['code'] == 'T01'][0]
set_head('/Articles/' + t1['page'], 'Greatness Is Earned · ' + t1['name'] + ' · Mind Anchor', t1['summary'])

# Topic cards on the Articles library
cards = []
for t in done:
    micro = [i for i in t['items'] if i['kind'] == 'micro']
    meta = f'Main article · {len(micro)} Micro Articles' if t['folder'] else 'A narrative series'
    href = q(t['folder']) + '/' if t['folder'] else q(t['page'])
    cards.append(f'    <a class="t" href="{href}"><span class="code">{t["code"]}</span><h3>{e(t["name"])}</h3><p>{e(t["summary"])}</p>'
                 f'<div class="meta"><span>{meta}</span><span>Open the Topic →</span></div></a>')
lp = disk('/Articles/index.html')
s = open(lp).read()
s = re.sub(r'(<div class="topics">)[\s\S]*?(\n  </div>)', lambda m: m.group(1) + '\n<!-- ma:topics (built from topics.json) -->\n' + '\n'.join(cards) + '\n<!-- /ma:topics -->' + m.group(2), s, count=1)
write(lp, s)

# ---------------------------------------------------------------- Workbook series
names = {t['code']: t for t in topics}
for key, w in wbs.items():
    t = names[w['topic']]
    base = f'/Forms/{key}/'
    items = [x for x in w['workbooks'] if os.path.exists(disk(base + x['file']))]
    cards = []
    for x in items:
        cards.append(f'<div class="card wb"><span class="tag">Workbook {x["n"]:02d} · {e(x["time"])}</span><h3>{e(x["title"])}</h3><p>{e(x["blurb"])}</p>'
                     f'<div class="two"><a class="go" href="{q(x["file"])}">Open the Workbook →</a><a class="sub" href="{q(x["article"])}">Read the article first</a></div></div>')
        set_head(base + x['file'], f'Workbook: {x["title"]} · {t["name"]} · Mind Anchor', x['blurb'])
    first = t['code'] == 'T07'
    status = (f'{len(items)} of {w["total"]} published in the first run. The Topic is starting again; its new Workbooks appear in the <a href="/Forms/">Workbook library</a>.'
              if first else f'All {len(items)} Workbooks, one for each Micro Article.')
    body = f'''<header class="cover"><div class="in">
  <span class="eyebrow">{t["code"]} · Weekly Workbooks{" · first run" if first else ""}</span>
  <h1>{e(t["name"])}</h1>
  <p>{e(w["lead"])}</p>
  <div class="links"><a href="/Forms/">Workbook library</a><a href="{q(topic_url(t))}">Read the Topic</a></div>
</div></header>
<main class="wrap">
  <div class="row"><span class="eyebrow">The Workbooks</span><span class="count">{status}</span></div>
  <div class="grid">{"".join(cards)}</div>
  <p class="note">Each Workbook takes 5 to 7 minutes. Your answers stay in your browser unless you choose to send them. A Workbook is a reflection aid, not a request for paid help, and not therapy or a diagnosis.</p>
</main>'''
    write(disk(base + 'index.html'), page(f'{t["name"]} · Weekly Workbooks · Mind Anchor', w['lead'], base, body))

# ---------------------------------------------------------------- Newsletter issues
for i in load('newsletters.json'):
    set_head('/Newsletters/' + i['file'], f'Issue {i["n"]:02d} · {i["title"]} · Anchored Intelligence · Mind Anchor', i['desc'])

# ---------------------------------------------------------------- Framework pages
set_head('/Framework/Proximity OS/Framework.html', 'The Proximity–Value Decision Framework · Mind Anchor',
         'Why people abandon high-value opportunities not for lack of capacity, but because emotional discomfort overrides strategic judgment, and how to reframe that avoidance.')

# ---------------------------------------------------------------- About article
set_head('/MAArticle.html', 'Why Mind Anchor Exists, What It Studies, and What It Is Building · Mind Anchor',
         'The foundational article: why Mind Anchor exists, what it studies, and what it is building as an institution dedicated to making invisible patterns visible.')

print('\n'.join(changed) if changed else 'nothing changed')
print(len(changed), 'files')
