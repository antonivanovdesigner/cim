#!/usr/bin/env python3
"""Собирает neurolab/index.html и блоки для Тильды из src/ + общих частей home2 (как studio/build.py)."""
# Фото пока лежат на сервере разработчика лаборатории; при переносе в Тильду заменить M на папку Tilda CDN
import pathlib, shutil, re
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
footer = must(footer, '<a href="#afisha">События</a>', '<a href="/gallery#programs">События</a>')
footer = re.sub(r'<a href="#">[^<]*</a>', '', footer)
footer = must(footer, '<span>2009 – 2026 © Центр Искусств Москва · Волхонка, 15</span>', '<span>2009 – 2026 © Центр Искусств Москва, Волхонка, 15</span>')
footer = must(footer, '<span style="display:flex;gap:6px 28px;flex-wrap:wrap"><a href="/privacy">Политика обработки персональных данных</a><a href="/tickets-rules">Правила покупки и возврата билетов</a></span>', '<span style="display:flex;gap:6px 28px;flex-wrap:wrap"><a href="/privacy">Политика обработки персональных данных</a><a href="/tickets-rules">Правила покупки и возврата билетов</a></span>')
footer = must(footer, '<span class="sr">Центр Искусств Москва</span>', '<span class="sr">Центр Искусств Москва, Нейролаборатория</span>')
assert 'href="#"' not in footer
# логотип в футере: две строки «НЕЙРО-» и «ЛАБОРАТОРИЯ» вместо «ЦЕНТР ИСКУССТВ МОСКВА»
fluid = L(351, 426)
fluid = must(fluid, "var WORDS=['ЦЕНТР ИСКУССТВ','МОСКВА'],", "var WORDS=['НЕЙРО-','ЛАБОРАТОРИЯ'],")
css = base + '\n' + foot_css + '\n' + src('page.css')
js = src('page-a.js') + fluid + '\n' + src('page-z.js')
M = 'https://5.181.156.100.sslip.io/neuro/lab/media'
markup = src('page.html').replace('@M/', M + '/')
assert '@M' not in markup
header_js = (R / 'header' / 'cim-header.js').read_text(encoding='utf-8')

page = f'''<!DOCTYPE html>
<html lang="ru"><head><meta charset="utf-8"><meta name="viewport" content="width=device-width, initial-scale=1">
<title>Нейролаборатория — Центр Искусств Москва</title>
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
(t / '4 Стили и разметка.html').write_text('<!-- Блок 4 из 5: стили и вся разметка страницы «Нейролаборатория» (вставить в T123) -->\n<style>\n' + css + '\n</style>\n' + markup + '\n' + footer + '\n', encoding='utf-8')
(t / '5 Скрипт.html').write_text('<!-- Блок 5 из 5: скрипт страницы и общий хедер (вставить в T123 последним) -->\n<script>\n' + js + '\n</script>\n<script>\n' + header_js + '\n</script>\n', encoding='utf-8')
print('ok', len(page))
