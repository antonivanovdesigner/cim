#!/usr/bin/env python3
"""Собирает блоки 4 и 5 для Тильды из home2/index.html (блоки 1–3 со шрифтами не меняются)."""
import pathlib, re
H = pathlib.Path(__file__).resolve().parent
h = (H / 'index.html').read_text(encoding='utf-8')
css = re.findall(r'<style>\n?(.*?)</style>', h, re.S)[-1]
css = css[css.index(':root{'):].rstrip('\n')            # без @font-face — шрифты в блоках 1–3
markup = h[h.index('<main'):h.index('</footer>') + len('</footer>')]
if '<div class="pop" id="pop"' in h:   # поп-ап лежит после подвала
    i = h.index('<div class="pop" id="pop"'); markup += '\n' + h[i:h.index('\n', i)]
js = h[h.rindex('<script>') + len('<script>'):h.rindex('</script>')].strip('\n')
# картинки: уже лежащие на main — с cim-eight, новые — с jsDelivr по хэшу коммита (SHA первым аргументом)
import sys, subprocess
sha = sys.argv[1] if len(sys.argv) > 1 else 'main'
onmain = set(subprocess.run(['git','ls-tree','--name-only','origin/main','home2/img/'],capture_output=True,text=True,cwd=H.parent).stdout.split())
def img(m):
    n = m.group(1)
    base = 'https://cim-eight.vercel.app/home2/img/' if 'home2/img/'+n in onmain else 'https://cdn.jsdelivr.net/gh/antonivanovdesigner/cim@%s/home2/img/' % sha
    return base + n
IMG = r'(?<![\w/])img/([\w.-]+\.(?:jpg|png))'
markup = re.sub(IMG, img, markup)
js = re.sub(IMG, img, js)
js = js.replace("if(!/artcentre/.test(location.hostname))", "if(!/artcentre|tilda\\.ws/.test(location.hostname))")
t = H / 'tilda'
(t / '4 Стили и разметка.html').write_text('<!-- Блок 4 из 5: стили и вся разметка главной (вставить в T123) -->\n<style>\n' + css + '\n</style>\n' + markup + '\n', encoding='utf-8')
(t / '5 Скрипт.html').write_text('<!-- Блок 5 из 5: скрипт (вставить в T123 последним) -->\n<script>\n' + js + '\n</script>\n', encoding='utf-8')
print('ok')
