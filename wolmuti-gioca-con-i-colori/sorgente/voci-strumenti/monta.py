"""Monta le voci del gioco: voci/<lingua>/<storia>.mp3 e voci/tempi.json (inizio e durata di ogni frase, in centesimi).
Uso: monta.py LUNA.json CARTELLA_ALTRE. LUNA.json: {storia: [[file, inizio, fine], ...]}, file rispetto alla cartella di LUNA.json; CARTELLA_ALTRE: <lingua>/<storia>-<riga>.wav"""
import json, pathlib, subprocess, sys
from concurrent.futures import ThreadPoolExecutor
import numpy as np, soundfile as sf
G = pathlib.Path(__file__).parent.parent; luna = json.load(open(sys.argv[1])); A = pathlib.Path(sys.argv[2]).resolve(); SR = 24000; GAP = int(.4 * SR); C = {}
def dec(f):
    r = subprocess.run(['ffmpeg', '-v', 'error', '-i', str(pathlib.Path(sys.argv[1]).parent / f), '-ac', '1', '-ar', str(SR), '-f', 'f32le', '-'], capture_output=True, check=True).stdout
    return np.frombuffer(r, dtype='float32')
def trim(x): # toglie il silenzio ai bordi, sfuma 15 ms
    h = SR // 100; e = np.sqrt((x[:len(x) // h * h].reshape(-1, h) ** 2).mean(1)); q = np.flatnonzero(e > max(.0015, np.percentile(e, 90) * .02))
    x = x[max(0, q[0] - 5) * h:min(len(x), (q[-1] + 10) * h)].copy(); n = int(.015 * SR); r = np.linspace(0, 1, n); x[:n] *= r; x[-n:] *= r[::-1]; return x
def level(ls): # stesso volume medio per tutte le storie, senza distorcere
    x = np.concatenate(ls); h = SR // 50; e = (x[:len(x) // h * h].reshape(-1, h) ** 2).mean(1); g = .1 / np.sqrt(e[e > np.percentile(e, 40)].mean())
    return [np.where(abs(y * g) > .7, np.sign(y) * (.7 + .25 * np.tanh((abs(y * g) - .7) / .25)), y * g) for y in ls]
def make(a):
    l, k, n = a
    if l == 'it': ls = [C[f][max(0, int((s - .06) * SR)):int((e + .1) * SR)] for f, s, e in luna[k]]
    else: ls = [dec(A / l / f'{k}-{i}.wav') for i in range(1, n + 1)]
    ls = level([trim(x) for x in ls]); z = np.zeros(GAP); out = [z[:GAP // 2]]; t = []; p = GAP // 2
    for x in ls: t += [round(p / SR * 100) - 4, round(len(x) / SR * 100) + 14]; out += [x, z]; p += len(x) + GAP
    o = G / f'voci/{l}'; o.mkdir(parents=True, exist_ok=True)
    subprocess.run(['ffmpeg', '-v', 'error', '-y', '-f', 'f32le', '-ar', str(SR), '-ac', '1', '-i', '-', '-c:a', 'libmp3lame', '-b:a', '32k', '-map_metadata', '-1', str(o / f'{k}.mp3')], input=np.concatenate(out).astype('float32').tobytes(), check=True)
    return l, k, t
L = {l: json.loads((G / f'src/lang/{l}.json').read_text())['stories'] for l in ('it', 'en', 'fr', 'pt', 'es')}
with ThreadPoolExecutor(4) as E:
    F = sorted({r[0] for v in luna.values() for r in v}); C.update(zip(F, E.map(dec, F))); T = {l: {} for l in L}
    for l, k, t in E.map(make, [(l, k, len(v) - 1) for l in L for k, v in L[l].items()]): T[l][k] = t
(G / 'voci/tempi.json').write_text(json.dumps(T, separators=(',', ':'))); print('fatto')
