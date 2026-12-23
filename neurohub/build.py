#!/usr/bin/env python3
"""Собирает neurohub/index.html и блоки для Тильды из src/ + общих частей home2 (шрифты, база, футер, жидкий логотип)."""
import pathlib, shutil
S = pathlib.Path(__file__).resolve().parent
R = S.parent
H = (R / 'home2' / 'index.html').read_text(encoding='utf-8').split('\n')
src = lambda n: (S / 'src' / n).read_text(encoding='utf-8')
L = lambda a, b: '\n'.join(H[a-1:b])          # строки home2, включительно

def must(s, old, new):
    assert old in s, 'не нашёл в home2: ' + old[:60]
    return s.replace(old, new)

fonts = L(6, 8)
base = L(10, 54)                               # токены, типографика, кнопки, медиа, появление
foot_css = L(153, 163)
footer = must(L(279, 290), '<a href="#afisha">События</a>', '<a href="/#afisha">События</a>')
# логотип в футере: третья строка «Нейрохаб»
fluid = L(351, 426)
fluid = must(fluid, "var WORDS=['ЦЕНТР ИСКУССТВ','МОСКВА'],FS=118,TX=367;",
             "var WORDS=['ЦЕНТР ИСКУССТВ','МОСКВА','НЕЙРОХАБ'],BL=[98,174,250],FS=76,TX=367;")
fluid = must(fluid, "mx.fillText(WORDS[0],TX,128);mx.fillText(WORDS[1],TX,250);",
             "WORDS.forEach(function(w,i){mx.fillText(w,TX,BL[i])});")
footer = must(footer, '<span class="sr">Центр Искусств Москва</span>', '<span class="sr">Центр Искусств Москва · Нейрохаб</span>')

css = base + '\n' + foot_css + '\n' + src('page.css')
js = src('page-a.js') + fluid + '\n' + src('page-z.js')
markup = src('page.html')
header_js = (R / 'header' / 'cim-header.js').read_text(encoding='utf-8')

page = f'''<!DOCTYPE html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Центр Искусств Москва — Нейрохаб</title>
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
for f in (R / 'home2' / 'tilda').glob('[123] *.html'):
    shutil.copy(f, t / f.name)
(t / '4 Стили и разметка.html').write_text('<!-- Блок 4 из 5: стили и вся разметка страницы «Нейрохаб» /neurohub (вставить в T123) -->\n<style>\n' + css + '\n</style>\n' + markup + '\n' + footer + '\n', encoding='utf-8')
(t / '5 Скрипт.html').write_text('<!-- Блок 5 из 5: скрипт страницы + общая шапка ЦИМ (пока её нет в HEAD сайта; если она уже там — второй раз не запустится) -->\n<script>\n' + js + '\n</script>\n<script>\n' + header_js + '\n</script>\n', encoding='utf-8')
print('ok', len(page))
