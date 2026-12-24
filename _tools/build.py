"""Builds everything in biblioverse.org that is derived from a source. Run from the repo root:

    python _tools/build.py

Hand-edited sources:
  _tools/catalog.json              every library, special project and group (names, links, icons, texts)
  <library>/index.html             only its two JSON blocks: #library-config and #preloaded-data
  _tools/templates/library.html    the page shell shared by all libraries
  privacidade/index.html           the privacy page, linked from every footer
  index.html, script.js, styles.css  the hub's own copy and behaviour (outside the generated markers)

Generated (do not edit by hand):
  <library>/index.html shell, <library>/llms.txt, the hub's catalogue markup and counts,
  the lists inside superbar_libraries.js and superbar_specials.js, llms.txt, llms-full.txt,
  robots.txt, sitemap.xml, every JSON-LD block, the service worker version.

The script is idempotent. The whole repo is published by GitHub Pages, this file included; it holds no secret.
"""
import datetime
import hashlib
import html as H
import json
import os
import re
import subprocess
import sys
import unicodedata
from collections import OrderedDict

sys.stdout.reconfigure(encoding='utf-8')
ROOT = os.path.dirname(os.path.dirname(os.path.abspath(__file__)))
os.chdir(ROOT)
SITE = 'https://biblioverse.org'
CATALOG = json.load(open('_tools/catalog.json', encoding='utf-8'))
# "unlisted": true keeps a project whose site is not open yet out of the hub, the bar, JSON-LD and llms.txt
CATALOG['projects'] = [p for p in CATALOG['projects'] if not p.get('unlisted')]
RE_DATA = re.compile(r'<script id="preloaded-data" type="application/json">.*?</script>', re.S)
RE_CONFIG = re.compile(r'<script id="library-config" type="application/json">.*?</script>', re.S)
RE_SEO = re.compile(r'\n?<!-- seo:start -->.*?<!-- seo:end -->', re.S)
LANG_NAMES = {'pt': 'Português', 'en': 'English', 'es': 'Español', 'zh': '中文', 'hi': 'हिंदी', 'ar': 'العربية', 'de': 'Deutsch'}
MONTHS_EN = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December']
MONTHS_PT = ['Janeiro', 'Fevereiro', 'Março', 'Abril', 'Maio', 'Junho', 'Julho', 'Agosto', 'Setembro', 'Outubro', 'Novembro', 'Dezembro']


def read(path):
    with open(path, encoding='utf-8', newline='') as f:
        return f.read()


def write(path, text):
    text = text.replace('\r\n', '\n')  # git checks out CRLF on Windows; generated parts must not mix with it
    if os.path.exists(path) and read(path) == text:
        return
    with open(path, 'w', encoding='utf-8', newline='') as f:
        f.write(text)


def esc(s):
    return H.escape(s or '', quote=True)


def count(n):
    return f'{n:,}'.replace(',', '.')


def last_change(path, catalogue_only=False):
    """Date of the last commit that touched the file. With catalogue_only, only commits that changed
    item names or links count, so template and markup changes do not look like content updates.
    This relies on #preloaded-data staying pretty-printed with one field per line."""
    cmd = ['git', 'log', '-1', '--format=%cs']
    if catalogue_only:
        cmd += ['-G', r'^\s+"(name|url)": "']
    out = subprocess.run(cmd + ['--', path], capture_output=True, text=True).stdout.strip()
    return out or datetime.date.today().isoformat()


def without_article(title):
    return re.sub(r'^(A|O|The) ', '', title)


def ld_script(graph):
    body = json.dumps({'@context': 'https://schema.org', '@graph': graph}, ensure_ascii=False, separators=(',', ':'))
    return '<script type="application/ld+json">' + body.replace('</', '<\\/') + '</script>'


def inject_seo(h, block):
    h = RE_SEO.sub('', h)
    i = h.index('</head>')
    return h[:i].rstrip('\n') + '\n<!-- seo:start -->\n' + block + '\n<!-- seo:end -->\n' + h[i:]


def replace_between(text, name, content):
    """Replaces what sits between <!-- name:start --> and <!-- name:end --> (or /* */ in JS)."""
    rx = re.compile(r'((?:<!--|/\*) ' + re.escape(name) + r':start (?:-->|\*/)).*?((?:<!--|/\*) ' + re.escape(name) + r':end (?:-->|\*/))', re.S)
    if not rx.search(text):
        raise SystemExit(f'marker {name}:start/end not found')
    return rx.sub(lambda m: m.group(1) + '\n' + content + '\n' + m.group(2), text, count=1)


# ── Libraries ──────────────────────────────────────────────────────────────
TEMPLATE = read('_tools/templates/library.html')


def load_library(entry):
    page = f"{entry['key']}/index.html"
    h = read(page)
    data = RE_DATA.search(h)
    config = RE_CONFIG.search(h)
    if not data or not config:
        raise SystemExit(f'{page}: missing #preloaded-data or #library-config')
    items = json.loads(data.group(0)[data.group(0).index('>') + 1:-len('</script>')])
    cfg = json.loads(config.group(0)[config.group(0).index('>') + 1:-len('</script>')])
    description = {l: entry['description'].get(l) or entry['tagline'][l] for l in entry['tagline']}
    return {**entry, 'description': description, 'page': page, 'url': f"{SITE}/{entry['key']}/", 'items': items, 'config': cfg,
            'data_block': data.group(0), 'config_block': config.group(0),
            'updated': last_change(page, catalogue_only=True)}


def language_control(langs):
    if len(langs) <= 2:
        return f'<button aria-label="Alternar idioma" class="toggle" id="langToggle" type="button">{langs[1].upper()}</button>'
    options = '\n'.join(f'<button class="lang-option" data-lang="{l}" lang="{l}" type="button">{LANG_NAMES[l]}</button>' for l in langs)
    return ('<div class="lang-picker" id="langPicker">\n'
            f'<button aria-label="Alternar idioma" class="toggle" id="langToggle" type="button">{langs[0].upper()}</button>\n'
            '<div class="lang-dropdown" id="langDropdown">\n'
            f'{options}\n</div>\n</div>')


def noscript_list(lib):
    """The whole catalogue as plain links, for readers and crawlers without JavaScript. Inside <noscript>,
    so it costs a few compressed KB but no elements to everyone else."""
    out = ['<noscript><div class="plain-list">',
           '<p class="no-results">Ative o JavaScript para buscar e filtrar. A lista em texto também está em <a href="llms.txt">llms.txt</a>.</p>']
    tree = OrderedDict()
    for it in lib['items']:
        tree.setdefault(it.get('category') or 'Outros', OrderedDict()).setdefault(it.get('subcategory') or '', []).append(it)
    for cat, subs in tree.items():
        out.append(f'<h2>{esc(cat)}</h2>')
        for sub, its in subs.items():
            if sub:
                out.append(f'<h3>{esc(sub)}</h3>')
            out += ['<ul>'] + [f'<li><a href="{esc(it["url"])}">{esc(strip_tags(it["name"]))}</a></li>' for it in its] + ['</ul>']
    return '\n'.join(out + ['</div></noscript>'])


def render_library(lib):
    langs = lib['config'].get('languages', ['pt', 'en'])
    description = lib['description']
    year, month = lib['updated'][:4], int(lib['updated'][5:7])
    page_info = {'name': lib['title'], 'tagline': lib['tagline'], 'description': description, 'updated': lib['updated'][:7]}
    has_subs = any((it.get('subcategory') or '').strip() for it in lib['items'])
    values = {
        'key': lib['key'], 'url': lib['url'], 'name': esc(lib['title']['pt']),
        'title': esc(f"BiblioVerse — {lib['title']['pt']} — {lib['tagline']['pt']}"),
        'og_title': esc(f"BiblioVerse — {lib['title']['pt']}"),
        'description': esc(description['pt']),
        'count': str(len(lib['items'])),
        'updated': f'Última atualização: {MONTHS_PT[month - 1]}/{year}',
        'language_control': language_control(langs),
        'subcategory_hint': '<div class="subcat-nav-hint" id="subcatNavHint"></div>\n' if has_subs else '',
        'noscript_list': noscript_list(lib),
        'config': lib['config_block'],
        'page': json.dumps(page_info, ensure_ascii=False).replace('</', '<\\/'),
        'data': lib['data_block'],
    }
    page = re.sub(r'\{\{(\w+)\}\}', lambda m: values[m.group(1)], TEMPLATE)
    write(lib['page'], inject_seo(page, library_jsonld(lib)))


def strip_tags(s):
    return re.sub(r'\s+', ' ', H.unescape(re.sub(r'<[^>]+>', ' ', s or ''))).strip()


def library_md(lib):
    name = lib['title']['pt']
    lines = [f'# {name}', '', f"> {lib['description']['pt']}", '',
             f"Biblioteca temática da BiblioVerse ({lib['title']['en']}), com curadoria humana. "
             f"Página: {lib['url']} · {count(len(lib['items']))} itens · atualizada em {lib['updated']}."]
    legend = ['★ destaque da curadoria']
    if any(it.get('ended') for it in lib['items']):
        legend.append('🪦 pessoa falecida, banda desfeita ou serviço encerrado')
    lines.append('Legenda: ' + ' · '.join(legend) + '.')
    tree = OrderedDict()
    for it in lib['items']:
        tree.setdefault(it.get('category') or 'Outros', OrderedDict()).setdefault(it.get('subcategory') or '', []).append(it)
    for cat, subs in tree.items():
        lines += ['', f'## {cat}']
        for sub, its in subs.items():
            if sub:
                lines += ['', f'### {sub}']
            lines.append('')
            for it in its:
                label = strip_tags(it['name']).replace('[', '(').replace(']', ')')
                extra = []
                if it.get('name_en') and it['name_en'] != it['name']:
                    extra.append(f"EN: {strip_tags(it['name_en'])}")
                if it.get('description'):
                    extra.append(strip_tags(it['description']))
                flags = (' ★' if it.get('featured') else '') + (' 🪦' if it.get('ended') else '')
                lines.append(f"- [{label}]({it['url']}){flags}" + (': ' + '; '.join(extra) if extra else ''))
    return '\n'.join(lines) + '\n'


def library_jsonld(lib):
    featured = [it for it in lib['items'] if it.get('featured')][:60]
    if len(featured) < 10:
        firsts = OrderedDict()
        for it in lib['items']:
            firsts.setdefault((it.get('category'), it.get('subcategory')), it)
        featured = list(firsts.values())[:60]
    cats = list(OrderedDict.fromkeys(it.get('category') for it in lib['items'] if it.get('category')))
    page = {
        '@type': 'CollectionPage', '@id': lib['url'] + '#page', 'url': lib['url'], 'name': lib['title']['pt'],
        'alternateName': lib['title']['en'], 'description': lib['description']['pt'], 'inLanguage': ['pt-BR', 'en'],
        'isPartOf': {'@type': 'WebSite', 'name': 'BiblioVerse', 'url': f'{SITE}/', '@id': f'{SITE}/#website'},
        'publisher': {'@type': 'Organization', 'name': 'BiblioVerse', 'url': f'{SITE}/', '@id': f'{SITE}/#org'},
        'keywords': ', '.join(cats), 'dateModified': lib['updated'],
        'breadcrumb': {'@id': lib['url'] + '#breadcrumb'}, 'mainEntity': {'@id': lib['url'] + '#list'},
    }
    crumbs = {'@type': 'BreadcrumbList', '@id': lib['url'] + '#breadcrumb', 'itemListElement': [
        {'@type': 'ListItem', 'position': 1, 'name': 'BiblioVerse', 'item': f'{SITE}/'},
        {'@type': 'ListItem', 'position': 2, 'name': lib['title']['pt'], 'item': lib['url']}]}
    lst = {'@type': 'ItemList', '@id': lib['url'] + '#list', 'name': f"Destaques — {lib['title']['pt']}",
           'numberOfItems': len(lib['items']),
           'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'name': strip_tags(it['name']), 'url': it['url']}
                               for i, it in enumerate(featured)]}
    return '\n'.join([f'<link href="{lib["url"]}llms.txt" rel="alternate" title="llms.txt" type="text/plain"/>',
                      ld_script([page, crumbs, lst])])


# ── Site-wide files ────────────────────────────────────────────────────────
def project_url(p, lang='pt'):
    return p['url'] if isinstance(p['url'], str) else p['url'].get(lang) or p['url']['pt']


def project_link(p):
    """The project's llms.txt when it has one. In the catalogue, llms is true (it sits next to the Portuguese
    home page) or the full address when the site keeps it elsewhere."""
    if not p.get('llms'):
        return project_url(p)
    return p['llms'] if isinstance(p['llms'], str) else project_url(p).rstrip('/') + '/llms.txt'


def sort_key(name):
    return unicodedata.normalize('NFD', name).encode('ascii', 'ignore').decode().lower()


def library_groups(libraries):
    """Library groups in catalogue order, each sorted by the short theme name (the order the hub shows)."""
    return [(g, sorted((l for l in libraries if l['group'] == g['key']), key=lambda l: sort_key(l['short']['pt'])))
            for g in CATALOG['groups']['libraries']]


def project_groups():
    """Groups of special projects, biggest first (ties keep the catalogue order), each sorted by name."""
    groups = [(g, sorted((p for p in CATALOG['projects'] if p['group'] == g['key']), key=lambda p: sort_key(p['name']['pt'])))
              for g in CATALOG['groups']['projects']]
    return sorted((x for x in groups if x[1]), key=lambda x: -len(x[1]))


def site_files(libraries):
    hub = read('index.html')
    about = [strip_tags(m.group(1)) for m in re.finditer(r'data-i18n="section\.about\.p\d"[^>]*>(.*?)</p>', hub, re.S)]
    md = {l['key']: library_md(l) for l in libraries}
    for l in libraries:
        write(f"{l['key']}/llms.txt", md[l['key']])
    total = count(sum(len(l['items']) for l in libraries))
    root = ['# BiblioVerse', '',
            '> A biblioteca de tudo. Bibliotecas temáticas com curadoria humana, com os melhores sites, apps e '
            'referências de cada área, e projetos especiais que exploram um só tema em profundidade. '
            'Gratuito, sem anúncios e de código aberto.', '']
    for p in about:
        root += [p, '']
    root += [f"O site é em português do Brasil, com versão em inglês em todas as páginas. São {len(libraries)} bibliotecas "
             f"com {total} links no total. " +
             'Cada link de biblioteca abaixo aponta para um llms.txt com o catálogo completo daquela biblioteca, '
             f'organizado por categoria. O arquivo {SITE}/llms-full.txt junta todos os catálogos em um só.']
    for g, libs in library_groups(libraries):
        root += ['', f"## Bibliotecas: {g['name']['pt']}", '']
        for l in libs:
            root.append(f"- [{without_article(l['title']['pt'])}]({l['url']}llms.txt): {l['summary']['pt']} ({count(len(l['items']))} itens)")
    for g, projects in project_groups():
        root += ['', f"## Projetos especiais: {g['name']['pt']}", '']
        for p in projects:
            root.append(f"- [{p['name']['pt']}]({project_link(p)}): {p['summary']['pt']}")
    root += ['', '## Optional', '',
             f'- [Catálogo completo de todas as bibliotecas]({SITE}/llms-full.txt): os {len(libraries)} catálogos em um arquivo',
             f'- [Página inicial]({SITE}/): portal com todas as bibliotecas e projetos, e o painel Sobre',
             f"- [BiblioVerse no LinkedIn]({CATALOG['site']['linkedin']})"]
    write('llms.txt', '\n'.join(root) + '\n')
    write('llms-full.txt', '\n'.join(root) + '\n\n' + '\n\n'.join(md[l['key']] for l in libraries))
    write('robots.txt', '# BiblioVerse: todo o conteúdo pode ser lido e indexado, inclusive por assistentes de IA.\n'
          '# Resumo para modelos de linguagem: https://biblioverse.org/llms.txt\n\nUser-agent: *\nAllow: /\n\n'
          f'Sitemap: {SITE}/sitemap.xml\n')
    urls = [(f'{SITE}/', last_change('index.html'), '1.0')] + [(l['url'], l['updated'], '0.8') for l in libraries]
    urls.append((f'{SITE}/privacidade/', last_change('privacidade/index.html'), '0.2'))
    write('sitemap.xml', '\n'.join(['<?xml version="1.0" encoding="UTF-8"?>', '<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9">']
                                   + [f'  <url><loc>{u}</loc><lastmod>{m}</lastmod><priority>{p}</priority></url>' for u, m, p in urls]
                                   + ['</urlset>']) + '\n')
    return about


def hub_jsonld(libraries, about):
    site = CATALOG['site']
    org = {'@type': 'Organization', '@id': f'{SITE}/#org', 'name': 'BiblioVerse', 'url': f'{SITE}/',
           'logo': f'{SITE}/images/logo.png', 'sameAs': [site['linkedin']],
           'founder': {'@type': 'Person', 'name': site['founder']['name'], 'sameAs': site['founder']['sameAs']}}
    website = {'@type': 'WebSite', '@id': f'{SITE}/#website', 'name': 'BiblioVerse',
               'alternateName': ['A Biblioteca de Tudo', 'The Library of Everything'], 'url': f'{SITE}/',
               'inLanguage': ['pt-BR', 'en'], 'publisher': {'@id': org['@id']}, 'description': about[0] if about else ''}
    ordered_libs = [l for _, libs in library_groups(libraries) for l in libs]
    ordered_projects = [p for _, projects in project_groups() for p in projects]
    lib_list = {'@type': 'ItemList', '@id': f'{SITE}/#libraries', 'name': 'Bibliotecas temáticas', 'numberOfItems': len(ordered_libs),
                'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'url': l['url'], 'name': without_article(l['title']['pt'])}
                                    for i, l in enumerate(ordered_libs)]}
    proj_list = {'@type': 'ItemList', '@id': f'{SITE}/#projects', 'name': 'Projetos especiais', 'numberOfItems': len(ordered_projects),
                 'itemListElement': [{'@type': 'ListItem', 'position': i + 1, 'url': project_url(p), 'name': p['name']['pt']}
                                     for i, p in enumerate(ordered_projects)]}
    home = {'@type': 'CollectionPage', '@id': f'{SITE}/#page', 'url': f'{SITE}/', 'name': 'BiblioVerse — A Biblioteca de Tudo',
            'isPartOf': {'@id': website['@id']}, 'inLanguage': 'pt-BR', 'about': {'@id': org['@id']},
            'hasPart': [{'@id': lib_list['@id']}, {'@id': proj_list['@id']}]}
    block = '\n'.join([f'<link href="{SITE}/" rel="canonical"/>', '<link href="/llms.txt" rel="alternate" title="llms.txt" type="text/plain"/>',
                       ld_script([website, org, home, lib_list, proj_list])])
    write('index.html', inject_seo(read('index.html'), block))


# ── Hub ────────────────────────────────────────────────────────────────────
ORBIT_SLOTS = 10


def logo_img(p, extra=''):
    dark = f' data-src-dark="{p["logoDark"]}"' if p.get('logoDark') else ''
    return f'<img alt=""{extra} src="{p["logo"]}"{dark}/>'


def hub_card(key, href, name, desc, visual, i18n_name, href_i18n=False):
    cls = 'lib-card has-logo' if visual.startswith('<img') else 'lib-card'
    attr = f' data-i18n-attr="href:href.{key}"' if href_i18n else ''
    return (f'<a class="{cls}"{attr} data-key="{key}" href="{href}" rel="noopener" role="listitem" target="_blank">\n{visual}\n'
            f'<span class="lib-body">\n<span class="lib-name" data-i18n="{i18n_name}.{key}">{esc(name)}</span>\n'
            f'<span class="lib-desc" data-i18n="desc.{key}">{esc(desc)}</span>\n</span>\n</a>')


def hub_group(g, cards):
    k = g['key']
    return (f'<div class="lib-group" data-group="{k}">\n<h3 class="lib-group-title" data-i18n="groups.{k}" id="group-{k}">{esc(g["name"]["pt"])}</h3>\n'
            f'<div aria-labelledby="group-{k}" class="lib-grid" role="list">\n' + '\n'.join(cards) + '\n</div>\n</div>')


def render_hub(libraries):
    h = read('index.html')
    lib_html = []
    for g, libs in library_groups(libraries):
        lib_html.append(hub_group(g, [hub_card(l['key'], l['url'], without_article(l['title']['pt']), l['summary']['pt'],
                                               f'<span aria-hidden="true" class="favicon">{l["icon"]}</span>', 'libs') for l in libs]))
    proj_groups = project_groups()
    proj_html = [hub_group(g, [hub_card(p['key'], project_url(p), p['name']['pt'], p['summary']['pt'],
                                        logo_img(p, ' class="lib-logo" height="40" loading="lazy" width="40"'), 'special',
                                        href_i18n=not isinstance(p['url'], str)) for p in ps]) for g, ps in proj_groups]
    h = replace_between(h, 'libraries', '\n'.join(lib_html))
    h = replace_between(h, 'projects', '\n'.join(proj_html))

    by_key = {l['key']: f'<span>{l["icon"]}</span>' for l in libraries}
    by_key.update({p['key']: f'<span>{logo_img(p)}</span>' for p in CATALOG['projects']})
    totals = {'libs': len(libraries), 'special': len(CATALOG['projects'])}
    for k, keys in CATALOG['hub']['stacks'].items():
        h = replace_between(h, f'stack-{k}', ''.join(by_key[x] for x in keys) + f'<span class="more">+{totals[k] - len(keys)}</span>')
    columns = [ps for _, ps in proj_groups]
    orbit = [p for row in range(max(map(len, columns))) for ps in columns if row < len(ps) for p in [ps[row]]][:ORBIT_SLOTS]
    h = replace_between(h, 'orbit', '\n'.join(f'<div class="orbit-item" style="--a:{i * 360 / len(orbit):g}deg">{by_key[p["key"]]}</div>'
                                              for i, p in enumerate(orbit)))
    totals['all'] = totals['libs'] + totals['special']
    h = re.sub(r'(data-count="(\w+)">)\d+(<)', lambda m: f'{m.group(1)}{totals[m.group(2)]}{m.group(3)}', h)

    newest = max(l['updated'] for l in libraries)
    year, month = newest[:4], int(newest[5:7])
    updated = {'pt': f'Última atualização: {MONTHS_PT[month - 1].lower()} de {year}.',
               'en': f'Last updated: {MONTHS_EN[month - 1]} {year}.'}
    h = re.sub(r'(<span data-i18n="footer\.count">)[^<]*(</span>)', lambda m: m.group(1) + updated['pt'] + m.group(2), h)
    i18n = {}
    for lang in ('pt', 'en'):
        d = {'footer.count': updated[lang]}
        for g in CATALOG['groups']['libraries'] + CATALOG['groups']['projects']:
            d[f'groups.{g["key"]}'] = g['name'][lang]
        for l in libraries:
            d[f'libs.{l["key"]}'] = without_article(l['title'][lang])
            d[f'libs.{l["key"]}.short'] = l['short'][lang]
            d[f'desc.{l["key"]}'] = l['summary'][lang]
        for p in CATALOG['projects']:
            d[f'special.{p["key"]}'] = p['name'][lang]
            d[f'desc.{p["key"]}'] = p['summary'][lang]
            if not isinstance(p['url'], str):
                d[f'href.{p["key"]}'] = project_url(p, lang)
        i18n[lang] = d
    if len({l['key'] for l in libraries} | {p['key'] for p in CATALOG['projects']}) != totals['all']:
        raise SystemExit('catalog.json: a library and a project share a key')
    body = json.dumps(i18n, ensure_ascii=False, separators=(',', ':')).replace('</', '<\\/')
    h = replace_between(h, 'hub-i18n', f'<script id="hub-i18n" type="application/json">{body}</script>')
    write('index.html', h)


# ── Superbars ──────────────────────────────────────────────────────────────
def js_list(rows):
    return '[\n' + ',\n'.join('    ' + json.dumps(r, ensure_ascii=False) for r in rows) + '\n  ]'


def render_superbars(libraries):
    """superbar_<kind>.js = header and BAR from _tools/superbar/<kind>.js + lists from the catalogue + the shared core."""
    lists = {
        'libraries': (CATALOG['groups']['libraries'],
                      [{k: v for k, v in [('key', l['key']), ('aliases', l.get('aliases')), ('group', l['group']), ('icon', l['icon']),
                                        ('url', l['url']), ('name', l['short'])] if v} for l in libraries]),
        'specials': (CATALOG['groups']['projects'],
                     # barUrl: home page per language, used only by the bar (the hub links to url)
                     [{k: p.get('barUrl', p[k]) if k == 'url' else p[k]
                       for k in ('key', 'aliases', 'group', 'icon', 'url', 'name') if k in p} for p in CATALOG['projects']]),
    }
    core = read('_tools/superbar/core.js')
    for kind, (groups, items) in lists.items():
        src = read(f'_tools/superbar/{kind}.js')
        end = src.index('*/') + 2
        write(f'superbar_{kind}.js', src[:end] + "\n(function () {\n  'use strict';\n  if (window.BiblioVerseBar) return;\n"
              + src[end:] + '\n  // Lista gerada de _tools/catalog.json\n'
              + f'  var GROUPS = {js_list([{"key": g["key"], "name": g["name"]} for g in groups])};\n'
              + f'  var ITEMS = {js_list(items)};\n\n' + core + '})();\n')


def stamp_service_worker():
    sw = read('service-worker.js')
    shell = json.loads(re.search(r'const SHELL = (\[.*?\]);', sw, re.S).group(1).replace("'", '"'))
    digest = hashlib.sha1()
    for path in shell:
        digest.update(read('index.html' if path == '/' else path.lstrip('/')).replace('\r\n', '\n').encode('utf-8'))
    write('service-worker.js', re.sub(r"const VERSION = '[^']*';", f"const VERSION = 'bv-{digest.hexdigest()[:10]}';", sw))


def main():
    libraries = [load_library(e) for e in CATALOG['libraries']]
    for lib in libraries:
        render_library(lib)
    render_hub(libraries)
    render_superbars(libraries)
    about = site_files(libraries)
    hub_jsonld(libraries, about)
    stamp_service_worker()
    print(f"{len(libraries)} libraries, {sum(len(l['items']) for l in libraries)} items, {len(CATALOG['projects'])} projects")


if __name__ == '__main__':
    main()
