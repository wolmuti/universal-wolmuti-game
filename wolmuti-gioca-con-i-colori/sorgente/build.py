#!/usr/bin/env python3
"""Unisce src/ in un solo file HTML. Si ferma se manca una traduzione in una delle cinque lingue."""
import base64, hashlib, json, pathlib, shutil, sys
D = pathlib.Path(__file__).parent; S = D / 'src'; rd = lambda p: (S / p).read_text(encoding='utf-8')
b64 = lambda p, m: f'data:{m};base64,' + base64.b64encode((S / p).read_bytes()).decode()
L = {l: json.loads(rd(f'lang/{l}.json')) for l in ('it', 'en', 'fr', 'pt', 'es')}
def shape(o): # stessa struttura in ogni lingua, nessun testo vuoto
    if isinstance(o, dict): return {k: shape(v) for k, v in o.items()}
    if isinstance(o, list): return [shape(v) for v in o]
    return 'vuoto' if not str(o).strip() else 'ok'
for l in L:
    if shape(L[l]) != shape(L['it']) or 'vuoto' in json.dumps(shape(L[l])): sys.exit(f'Traduzione incompleta: {l}')
times = json.loads((D / 'voci/tempi.json').read_text())
for l in L: # ogni storia ha la sua registrazione, con tutte le frasi del testo
    for k, s in L[l]['stories'].items():
        if len(times[l].get(k, [])) != 2 * (len(s) - 1) or not (D / f'voci/{l}/{k}.mp3').is_file(): sys.exit(f'Manca la voce: {l} {k}')
legal = {l: rd(f'legal/{l}.txt') for l in L} | {'ofl': rd('legal/caratteri-OFL.txt')}
j = lambda o: json.dumps(o, ensure_ascii=False).replace('<', '\\u003c')
css = rd('style.css').replace('/*MONT*/', b64('montserrat.woff2', 'font/woff2')).replace('/*INTER*/', b64('inter.woff2', 'font/woff2'))
h = rd('index.html').replace('/*CSS*/', css).replace('/*LOGO*/', b64('logo-scuro.png', 'image/png'))
h = h.replace('/*DATA*/', f'const LANGS = {j(L)};\nconst LEGAL = {j(legal)};\nconst TIMES = {json.dumps(times, separators=(",", ":"))};').replace('/*ART*/', rd('art.js') + rd('art2.js')).replace('/*GAME*/', rd('game.js'))
(D / 'out').mkdir(exist_ok=True); (D / 'out/index.html').write_text(h, encoding='utf-8')
shutil.rmtree(D / 'out/voci', ignore_errors=True)
for l in L: shutil.copytree(D / f'voci/{l}', D / f'out/voci/{l}')
(D / 'out/SHA256.txt').write_text(hashlib.sha256(h.encode()).hexdigest() + '  index.html\n'); print(len(h) // 1024, 'KB')
