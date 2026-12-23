#!/usr/bin/env python3
"""Собирает events/index.html и блоки для Тильды из src/ + общих частей home2 (как studio/build.py). Использование: build.py [SHA] — для Тильды картинки идут с jsDelivr по SHA коммита."""
import pathlib, shutil, re, sys
G = pathlib.Path(__file__).resolve().parent
R = G.parent
H = (R / 'home2' / 'index.html').read_text(encoding='utf-8').split('\n')
src = lambda n: (G / 'src' / n).read_text(encoding='utf-8')
L = lambda a, b: '\n'.join(H[a-1:b])          # строки home2, включительно
def must(s, old, new):
    assert old in s, old
    return s.replace(old, new)
fonts = L(6, 8)
base = L(10, 55)                               # токены, типографика, кнопки, медиа, появление
foot_css = L(153, 163)
footer = L(279, 290)
# футер: без пустых ссылок-заглушек, «События» ведут в программы галереи, без точек-разделителей
footer = must(footer, '<a href="#afisha">События</a>', '<a href="/events">События</a>')
footer = re.sub(r'<a href="#">[^<]*</a>', '', footer)
footer = must(footer, '<span>2009 – 2026 © Центр Искусств Москва · Волхонка, 15</span>', '<span>2009 – 2026 © Центр Искусств Москва, Волхонка, 15</span>')
footer = must(footer, '<span>Политика конфиденциальности · Пользовательское соглашение</span>', '<span>Политика конфиденциальности</span><span>Пользовательское соглашение</span>')
assert 'href="#"' not in footer
fluid = L(351, 426)
css = base + '\n' + foot_css + '\n' + src('page.css')
js = src('page-a.js') + fluid + '\n' + src('page-z.js') + '\n</script>\n<script>\n' + src('page-lead.js')
markup = src('page.html')
header_js = (R / 'header' / 'cim-header.js').read_text(encoding='utf-8')

page = f'''<!DOCTYPE html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>События — Центр Искусств Москва</title>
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
(G / 'index.html').write_text(page, encoding='utf-8')

t = G / 'tilda'; t.mkdir(exist_ok=True)
for f in (R / 'home2' / 'tilda').glob('[123] *.html'):
    shutil.copy(f, t / f.name)
SHA = sys.argv[1] if len(sys.argv) > 1 else None
def cdn(x):
    return x if not SHA else re.sub(r'(["(])img/', r'\1https://cdn.jsdelivr.net/gh/antonivanovdesigner/cim@' + SHA + '/events/img/', x)
(t / '4 Стили и разметка.html').write_text('<!-- Блок 4 из 5: стили и вся разметка страницы «События» (вставить в T123). Блок формы Tilda (T396, поля Name и Phone) на странице оставить: заявка уходит через неё -->\n<style>\n' + css + '\n</style>\n' + cdn(markup) + '\n' + footer + '\n', encoding='utf-8')
(t / '5 Скрипт.html').write_text('<!-- Блок 5 из 5: скрипт страницы и общий хедер (вставить в T123 последним) -->\n<script>\n' + js + '\n</script>\n<script>\n' + header_js + '\n</script>\n', encoding='utf-8')
print('ok', len(page))
