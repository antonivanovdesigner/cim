#!/usr/bin/env python3
"""Собирает privacy/index.html и блоки для Тильды (страница /privacy, «Политика обработки персональных данных»).
Текст политики: src/policy.txt (из присланного docx). Остальное как у neurohub: база и футер берутся из home2 поиском по тексту.
Использование: build.py"""
import pathlib, shutil, re, html
S = pathlib.Path(__file__).resolve().parent
R = S.parent
H = (R / 'home2' / 'index.html').read_text(encoding='utf-8').split('\n')
src = lambda n: (S / 'src' / n).read_text(encoding='utf-8')
def idx(sub, start=0):
    for i in range(start, len(H)):
        if sub in H[i]: return i
    raise SystemExit('не нашёл в home2: ' + sub)
def must(s, old, new):
    assert old in s, old
    return s.replace(old, new)

fonts = '\n'.join(H[5:8])
a = idx(':root{--ink'); b = idx('/* 1. первый экран')
base = '\n'.join(H[a:b])
# фон страницы как у подстраниц (коричневый), не чёрный как на главной
base = re.sub(r':root\{--ink:#000;--ink2:#000;--panel:#000;', ':root{--ink:#1c1715;--ink2:#141110;--panel:#221c1a;', base)
assert '--ink:#1c1715' in base
fa = idx('footer{position:relative'); fb = idx('button:focus-visible,a:focus-visible', fa)
foot_css = '\n'.join(H[fa:fb + 1])
f1 = idx('<footer id="footer">'); f2 = idx('</footer>', f1)
footer = '\n'.join(H[f1:f2 + 1])
footer = must(footer, '<a href="#concerts">Концерты</a>', '<a href="/events">События</a>')
footer = re.sub(r'<a href="#">[^<]*</a>', '', footer)
footer = must(footer, '<span>2009 – 2026 © Центр Искусств Москва · Волхонка, 15</span>', '<span>2009 – 2026 © Центр Искусств Москва, Волхонка, 15</span>')
assert '<span style="display:flex;gap:6px 28px;flex-wrap:wrap"><a href="/privacy">Политика обработки персональных данных</a><a href="/tickets-rules">Правила покупки и возврата билетов</a></span>' in footer
assert 'href="#"' not in footer
g1 = idx('Жидкость в футере'); g2 = idx("getElementById('mark')", g1)
while H[g2].strip() != '})();': g2 += 1
fluid = '\n'.join(H[g1:g2 + 1])

# ---- текст политики -> разметка ----
raw = [p.strip() for p in src('policy.txt').split('\n\n') if p.strip()]
raw = [re.sub(r'\s*\n\s*', ' ', p) for p in raw]
fix = [('https://artcentre.moscow//', 'https://artcentre.moscow/'), ('artcentre.moscow//', 'artcentre.moscow/'), (' (выбрать нужное)', '')]
def clean(t):
    for o, n in fix: t = t.replace(o, n)
    return t
raw = [clean(p) for p in raw]
# склейка двустрочных заголовков раздела 4 и разорванного абзаца со ссылкой
out = []
for p in raw:
    if out and out[-1].startswith('4. ОБЪЕМ') and p.startswith('КАТЕГОРИИ'): out[-1] += ' ' + p; continue
    if out and out[-1].startswith('6. БЛОКИРОВАНИЕ') and p.startswith('ОТВЕТЫ'): out[-1] += ' ' + p; continue
    if out and out[-1].endswith('по адресу:') or (out and out[-1] == 'Присоединяясь к настоящему Соглашению и оставляя свои данные на сайте'): out[-1] += ' ' + p; continue
    out.append(p)
raw = out
title, sub = raw[0].split(' ARTCENTRE.MOSCOW/')[0], 'ARTCENTRE.MOSCOW/' + raw[0].split(' ARTCENTRE.MOSCOW/')[1]
body = raw[1:]
def sent(t):  # заглавные -> «Предложение»
    t = t.lower(); t = re.sub(r'(\. )(\w)', lambda m: m.group(1)+m.group(2).upper(), t); return t[:1].upper() + t[1:]
def esc(t):
    t = html.escape(t, quote=False)
    t = re.sub(r'(https?://[^\s,;)]+?)(?=[.,;)]?(\s|$))', lambda m: '<a href="%s" target="_blank" rel="noopener">%s</a>' % (m.group(1), m.group(1)), t)
    t = re.sub(r'(?<![\w/>])(info@artcentre\.moscow)', r'<a href="mailto:\1">\1</a>', t)
    return t
sections = []   # (id, title, html)
cur = None; ul = False; n_sec = 0
def close_ul():
    global ul
    if ul: cur[2].append('</ul>'); ul = False
for p in body:
    m = re.match(r'^(\d+)\.\s+([А-ЯЁ][А-ЯЁ ,.\-«»]+)$', p)
    if p == 'ОБЩИЕ ПОЛОЖЕНИЯ': m = None; head = ('1. ' + p)
    elif m: head = p
    elif p.startswith('СОГЛАШЕНИЕ НА ОБРАБОТКУ'): head = p
    else: head = None
    if head:
        close_ul(); n_sec += 1
        t = re.sub(r'^\d+\.\s+', '', head).rstrip('.')
        cur = ['s%d' % n_sec, sent(t), []]; sections.append(cur); continue
    if p.startswith('ОБЩИЕ'): continue
    if cur is None:
        cur = ['s1', 'Общие положения', []]; sections.append(cur); n_sec = 1
    if re.match(r'^[—−\-–]', p):
        if not ul: cur[2].append('<ul>'); ul = True
        cur[2].append('<li>' + esc(re.sub(r'^[—−\-–]+\s*', '', p)) + '</li>'); continue
    close_ul()
    m = re.match(r'^(\d+(?:\.\d+)+\.?)\s*(.*)$', p, re.S)
    if m:
        num, txt = m.group(1), m.group(2)
        if num.count('.') >= 2 or (num.endswith('.') and num.count('.') == 2):
            pass
        sub_h = re.match(r'^\d+\.\d+\.$', num) and len(txt) < 48 and txt.endswith('.')
        cls = 'cl h' if sub_h else 'cl'
        cur[2].append('<p class="%s"><span class="n">%s</span><span class="t">%s</span></p>' % (cls, num, esc(txt.rstrip('.') if sub_h else txt)))
    else:
        cur[2].append('<p class="pl">%s</p>' % esc(p))
close_ul()
# «Общие положения» — первый раздел с неразмеченной шапкой
toc = ''.join('<a href="#%s">%s</a>' % (i, html.escape(t)) for i, t, _ in sections)
secs = ''.join('<section class="ps" id="%s"><h2 class="h3 sp">%s</h2><div class="pb">%s</div></section>\n' % (i, html.escape(t), '\n'.join(b)) for i, t, b in sections)
markup = f'''<main id="top" data-cim-page data-label="Политика данных">
<header class="pv-hero" id="hero">
  <h1 class="h1 sp lines">Политика обработки персональных данных</h1>
  <p class="sub rv t2">{html.escape(sub.replace('ARTCENTRE.MOSCOW/ ', 'artcentre.moscow, ').replace('ООО «МВП»', 'ООО «МВП»'))}</p>
</header>
<div class="pv-wrap">
  <nav class="pv-toc" aria-label="Разделы политики"><span class="meta">Разделы</span>{toc}</nav>
  <article class="pv-doc">
{secs}  </article>
</div>
</main>'''

fluid_js = fluid
css = base + '\n' + foot_css + '\n' + src('page.css')
js = src('page-a.js') + fluid_js + '\n' + src('page-z.js')
header_js = (R / 'header' / 'cim-header.js').read_text(encoding='utf-8')
page = f'''<!DOCTYPE html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Политика обработки персональных данных — Центр Искусств Москва</title>
<meta name="robots" content="noindex">
<style>
{fonts}
</style>
<style>
{css}
</style><script src="../header/cim-header.js" defer></script>
</head><body>
{markup}
{footer}
<script>
{js}
</script>
</body></html>
'''
(S / 'index.html').write_text(page, encoding='utf-8')
t = S / 'tilda'; t.mkdir(exist_ok=True)
for f in (R / 'home2' / 'tilda').glob('[123] *.html'): shutil.copy(f, t / f.name)
(t / '4 Стили и разметка.html').write_text('<!-- Блок 4 из 5: стили и разметка страницы «Политика обработки персональных данных» /privacy (вставить в T123) -->\n<style>\n' + css + '\n</style>\n' + markup + '\n' + footer + '\n', encoding='utf-8')
(t / '5 Скрипт.html').write_text('<!-- Блок 5 из 5: скрипт страницы и общая шапка ЦИМ (вставить в T123 последним) -->\n<script>\n' + js + '\n</script>\n<script>\n' + header_js + '\n</script>\n', encoding='utf-8')
print('ok', len(page), len(sections), 'разделов')

# ---- заглушка «Правила покупки и возврата билетов» (/tickets-rules): та же вёрстка, пока без документа ----
RS = R / 'tickets-rules'; RS.mkdir(exist_ok=True)
rmarkup = '''<main id="top" data-cim-page data-label="Правила билетов">
<header class="pv-hero" id="hero">
  <h1 class="h1 sp lines">Правила покупки и возврата билетов</h1>
  <p class="sub rv t2">Документ готовится к публикации</p>
</header>
<div class="pv-wrap">
  <article class="pv-doc" style="grid-column:1/-1">
    <section class="ps"><div class="pb"><p class="pl" style="padding-left:0">Правила появятся на этой странице. По вопросам покупки и возврата билетов напишите нам на <a href="mailto:info@artcentre.moscow">info@artcentre.moscow</a> или позвоните по телефону <a href="tel:+74959899561">+7 (495) 989 95 61</a>.</p></div></section>
  </article>
</div>
</main>'''
rpage = page.replace('<title>Политика обработки персональных данных', '<title>Правила покупки и возврата билетов').replace(markup, rmarkup)
(RS / 'index.html').write_text(rpage, encoding='utf-8')
rt = RS / 'tilda'; rt.mkdir(exist_ok=True)
for f in (R / 'home2' / 'tilda').glob('[123] *.html'): shutil.copy(f, rt / f.name)
(rt / '4 Стили и разметка.html').write_text('<!-- Блок 4 из 5: стили и разметка страницы «Правила покупки и возврата билетов» /tickets-rules (вставить в T123) -->\n<style>\n' + css + '\n</style>\n' + rmarkup + '\n' + footer + '\n', encoding='utf-8')
shutil.copy(t / '5 Скрипт.html', rt / '5 Скрипт.html')
print('rules ok')

# ---- вариант на стандартных блоках Тильды (privacy/std): код только для шрифта, цветов, футера и шапки ----
ST = S / 'std' / 'tilda'; ST.mkdir(parents=True, exist_ok=True)
std_css = base + '\n' + foot_css + '''
/* ===== стандартные блоки Тильды в стиле сайта: цвет и шрифт по умолчанию, их можно менять в настройках блока ===== */
body,.t-body{background:#1c1715!important;color:var(--cream)}
.t-rec .t-title,.t-rec .t-descr,.t-rec .t-text,.t-rec .t-uptitle,.t-rec .t-name{font-family:"Cygre","Helvetica Neue",Arial,sans-serif;color:var(--cream)}
.t-rec .t-title{font-weight:300;letter-spacing:-.025em;text-wrap:balance}
.t-rec .t-title_xxl{font-size:clamp(34px,4.4vw,72px);line-height:1.04}
.t-rec .t-descr,.t-rec .t-text{font-weight:300;color:rgba(243,237,228,.72)}
.t-rec .t-descr_xxl{font-size:clamp(15px,1.1vw,18px);line-height:1.5}
.t-rec .t-text_md{font-size:15px;line-height:1.75}
.t-rec .t-text strong,.t-rec .t-text b{font-weight:400;color:var(--cream)}
.t-rec .t-text a,.t-rec .t-descr a{color:var(--cream);text-decoration:underline;text-decoration-color:rgba(243,237,228,.35);text-underline-offset:3px;border:0}
.t-rec .t050 .t-container,.t-rec .t050 .t-align_center{text-align:left}
.t-rec .t050{padding-top:calc(var(--hdr) + clamp(40px,6vw,100px))!important;padding-bottom:clamp(24px,3vw,48px)!important}
.t-rec .t004{padding-bottom:var(--sec)}
.t-rec .t-text p{margin:0 0 .9em}
.t-rec .t-text p:last-child{margin:0}
.t-rec .t-text strong{display:block;margin-top:1.6em;font-size:1.25em;font-weight:300;letter-spacing:-.01em}
.t-rec .t-text p:first-child strong{margin-top:0}
@media (max-width:820px){:root{--hdr:64px;--sec:64px}}
@media(max-width:1000px){.fg{grid-template-columns:1fr 1fr 1fr}}
@media(max-width:820px){.fg{grid-template-columns:1fr 1fr;row-gap:36px}}
.legal a{display:inline;margin:0;transition:color .4s}.legal a:hover{color:var(--cream)}
'''
(ST / '4 Стили.html').write_text('<!-- Стили страницы «Политика обработки персональных данных» на стандартных блоках Тильды: шрифт, цвета, футер. Текст страницы редактируется в обычных блоках (заголовок и текст), этот код менять не нужно -->\n<style>\n' + std_css + '\n</style>\n', encoding='utf-8')
(ST / '5 Футер и скрипт.html').write_text('<!-- Футер сайта и скрипты (шапка, жидкий логотип). Не менять -->\n' + footer + '\n<script>\n' + js + '\n</script>\n<script>\n' + header_js + '\n</script>\n', encoding='utf-8')
print('std ok')
