#!/usr/bin/env python3
"""Crea l'app Android da out/index.html. Uso: apk.py CARTELLA_STRUMENTI CHIAVE.p12 FILE_PASSWORD USCITA.apk
oppure: apk.py CARTELLA_STRUMENTI CERTIFICATO.cer - USCITA.apk, che stampa l'impronta da firmare sul PC dove sta la chiave
(Firma.java, poi: java -cp /usr/share/java/apksig.jar app/Firma.java /tmp/apk-wolmuti/al.apk app/certificato.cer USCITA.apk FIRMA.txt).
La cartella strumenti contiene aapt2 e r8 (maven.google.com) e android-all 16 (Maven Central). La chiave non sta mai nel repository."""
import json, pathlib, re, shutil, subprocess, sys, zipfile
T, K, P, O = (pathlib.Path(a).resolve() for a in sys.argv[1:5]); D = pathlib.Path(__file__).parent; G = D.parent; W = pathlib.Path('/tmp/apk-wolmuti')
V = re.search(r"VERSION = '([^']+)'", (G / 'src/game.js').read_text())[1]; x, y, z = map(int, re.fullmatch(r'(\d+)\.(\d+)\.(\d+)', V).groups())
CODE = x * 10000 + y * 100 + z; run = lambda *a: subprocess.run([str(x) for x in a], check=True)
shutil.rmtree(W, ignore_errors=True); R = W / 'res'
one = lambda g: next(T.glob(g))
jar = one('android-all-16*.jar'); r8 = one('r8-*.jar')
with zipfile.ZipFile(one('aapt2-*-linux.jar')) as z: z.extract('aapt2', W)
aapt = W / 'aapt2'; aapt.chmod(0o755)
def put(p, t): p = R / p; p.parent.mkdir(parents=True, exist_ok=True); p.write_bytes(t if isinstance(t, bytes) else t.encode())
X = '<?xml version="1.0" encoding="utf-8"?>\n'
AGG = {'it': 'Per giocare serve una versione più recente di «Android System WebView» o di Chrome. Chiedi a un adulto di aggiornarli dal negozio delle app, poi riapri il gioco. I disegni salvati restano qui.',
 'en': 'To play you need a newer version of “Android System WebView” or Chrome. Ask a grown-up to update them from the app store, then open the game again. Saved pictures stay here.',
 'fr': 'Pour jouer, il faut une version plus récente d’« Android System WebView » ou de Chrome. Demande à un adulte de les mettre à jour depuis la boutique d’applications, puis rouvre le jeu. Les dessins enregistrés restent ici.',
 'pt': 'Para jogar é preciso uma versão mais recente do «Android System WebView» ou do Chrome. Pede a um adulto que os atualize na loja de aplicações e volta a abrir o jogo. Os desenhos guardados ficam aqui.',
 'es': 'Para jugar hace falta una versión más reciente de «Android System WebView» o de Chrome. Pide a un adulto que los actualice desde la tienda de aplicaciones y vuelve a abrir el juego. Los dibujos guardados se quedan aquí.'}
for l in ('en', 'it', 'fr', 'pt', 'es'):
    t = json.loads((G / f'src/lang/{l}.json').read_text())['title'].replace("'", "\\'")
    put(f"values{'' if l == 'en' else '-' + l}/testi.xml", f'{X}<resources><string name="nome">{t}</string><string name="aggiorna">{AGG[l]}</string></resources>')
put('values/stile.xml', X + '<resources><style name="Gioco" parent="@android:style/Theme.Material.Light.NoActionBar"><item name="android:windowBackground">@color/cielo</item></style><color name="cielo">#5bb8ff</color></resources>')
put('mipmap-anydpi-v26/icona.xml', X + '<adaptive-icon xmlns:android="http://schemas.android.com/apk/res/android"><background android:drawable="@mipmap/icona_sfondo"/><foreground android:drawable="@mipmap/icona_figura"/></adaptive-icon>')
for k in ('sfondo', 'figura'): put(f'mipmap-xxxhdpi/icona_{k}.png', (D / f'icone/{k}.png').read_bytes())
voci = [sorted(f.name for f in (G / 'out/voci' / l).glob('*.mp3')) for l in ('it', 'en', 'fr', 'pt', 'es')]
if not voci[0] or any(v != voci[0] for v in voci): sys.exit('Voci incomplete in out/voci')
(W / 'assets').mkdir(); shutil.copy(G / 'out/index.html', W / 'assets/gioco.html'); shutil.copytree(G / 'out/voci', W / 'assets/voci')
run(aapt, 'compile', '--dir', R, '-o', W / 'res.zip')
run(aapt, 'link', '-I', jar, '--manifest', D / 'AndroidManifest.xml', '-A', W / 'assets', '--version-code', CODE, '--version-name', V, '--java', W / 'gen', '-o', W / 'base.apk', W / 'res.zip')
(W / 'cls').mkdir(); run('javac', '-nowarn', '-Xlint:-options', '--release', '11', '-cp', jar, '-d', W / 'cls', D / 'src/Gioco.java', *(W / 'gen').rglob('R.java'))
run('java', '-cp', r8, 'com.android.tools.r8.D8', '--release', '--min-api', 26, '--lib', jar, '--output', W, *(W / 'cls').rglob('*.class'))
with zipfile.ZipFile(W / 'base.apk', 'a', zipfile.ZIP_DEFLATED) as z: z.write(W / 'classes.dex', 'classes.dex')
run('zipalign', '-f', 4, W / 'base.apk', W / 'al.apk')
if K.suffix == '.cer': run('java', '-cp', '/usr/share/java/apksig.jar', D / 'Firma.java', W / 'al.apk', K, O); sys.exit()
run('apksigner', 'sign', '--ks', K, '--ks-type', 'PKCS12', '--ks-pass', f'file:{P}', '--min-sdk-version', 26, '--out', O, W / 'al.apk')
run('apksigner', 'verify', '--min-sdk-version', 26, O); print(O.name, O.stat().st_size // 1024, 'KB')
