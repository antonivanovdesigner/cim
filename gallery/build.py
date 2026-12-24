#!/usr/bin/env python3
"""Собирает gallery/index.html и блоки для Тильды из src/ + общих частей home2."""
import pathlib, shutil
G = pathlib.Path(__file__).resolve().parent
H = (G.parent / 'home2' / 'index.html').read_text(encoding='utf-8').split('\n')
src = lambda n: (G / 'src' / n).read_text(encoding='utf-8')
L = lambda a, b: '\n'.join(H[a-1:b])          # строки home2, включительно
fonts = L(6, 8)
base = L(10, 55)                               # токены, типографика, кнопки, медиа, появление
foot_css = L(153, 163)
footer = L(279, 290).replace('<a href="#afisha">События</a>', '<a href="#programs">События</a>')
fluid = L(351, 426)
css = base + '\n' + foot_css + '\n' + src('page.css')
js = src('page-a.js') + fluid + '\n' + src('page-z.js')
markup = src('page.html')

page = f'''<!DOCTYPE html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Центр Искусств Москва — галерея</title>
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
for f in (G.parent / 'home2' / 'tilda').glob('[123] *.html'):
    shutil.copy(f, t / f.name)
CDN = 'https://cdn.jsdelivr.net/gh/antonivanovdesigner/cim@da74434/gallery/img/'
tl = lambda x: x.replace('srcset="img/', 'srcset="' + CDN).replace('src="img/', 'src="' + CDN)
(t / '4 Стили и разметка.html').write_text('<!-- Блок 4 из 5: стили и вся разметка страницы «Галерея» (вставить в T123) -->\n<style>\n' + css + '\n</style>\n' + tl(markup) + '\n' + footer + '\n', encoding='utf-8')
(t / '5 Скрипт.html').write_text('<!-- Блок 5 из 5: скрипт (вставить в T123 последним) -->\n<script>\n' + js + '\n</script>\n', encoding='utf-8')
print('ok', len(page))
