"""Crea il plugin WordPress del gioco, con la stessa struttura di quello di Wolmuti Attack (passare la cartella del plugin di riferimento)."""
import json,pathlib,re,shutil,sys,zipfile,hashlib
from PIL import Image
D=pathlib.Path(__file__).parent;RIF=pathlib.Path(sys.argv[1]);V='0.1.3';N='wolmuti-gioca-con-i-colori';O=D/'plugin'/N
shutil.rmtree(D/'plugin',ignore_errors=True);(O/'schermate').mkdir(parents=True);(O/'licenza').mkdir()
T=json.loads((RIF/'testi.json').read_text());G={l:json.loads((D/f'src/lang/{l}.json').read_text()) for l in T}
X={
'it':dict(slug=N,desc='Disegni bianchi da colorare con matite, pastelli e pennarelli, mentre Wolmuti racconta le sue storie. Gioco gratuito dai 3 anni, nel browser.',
 intro='Scegli un disegno bianco, prendi i colori e ascolta Wolmuti che racconta. Ci sono animali, dinosauri, razzi, castelli, treni, dolci e tante altre cose da colorare come vuoi: con la matita, il pastello, il pennarello, il pennello, i brillantini, i timbri o il secchiello.',
 c0='89 disegni in 11 temi e un foglio libero, 8 modi di colorare, una storia di Wolmuti per ogni disegno e una musichetta originale. È una versione di prova: il gioco crescerà.',
 c1='Nel browser di telefoni, tablet e computer. L’app per Android è in arrivo.',c2='Età consigliata: dai 3 anni, con un adulto vicino. In italiano, inglese, francese, portoghese e spagnolo.',
 c3='Non ha pubblicità, acquisti o registrazione. Non raccoglie e non invia dati: disegni e impostazioni restano sul tuo dispositivo.',
 pct='Non c’è nulla da installare: il gioco si apre nel browser. Si colora con il mouse, con il dito o con la tastiera.',andt='L’app per Android è in arrivo. Intanto il gioco si apre nel browser del telefono o del tablet, senza installare nulla.',
 alts=['La schermata iniziale: Wolmuti accanto a un drago da colorare','La scelta del tema e del disegno','Un tirannosauro colorato di verde','Un polpo colorato di lilla','Un uovo di Pasqua con righe e zigzag'],
 voice=['La voce di Wolmuti','È una voce registrata, creata con l’IA. Si spegne in Impostazioni. Se non si carica, la storia si legge nel fumetto.'],
 news=['Prima versione pubblica: 89 disegni in 11 temi e un foglio libero.','Otto modi di colorare e il colore che resta dentro le righe.','Una storia di Wolmuti per ogni disegno e una musichetta originale.','I disegni si salvano da soli sul dispositivo e si riprendono quando vuoi.','Cinque lingue; si colora con il dito, con il mouse e con la tastiera.']),
'en':dict(slug='wolmuti-plays-with-colours',desc='White pictures to colour with pencils, crayons and markers while Wolmuti tells his stories. Free game for ages 3 and up, in the browser.',
 intro='Pick a white picture, grab your colours and listen to Wolmuti’s stories. There are animals, dinosaurs, rockets, castles, trains, sweets and lots more to colour your way: with the pencil, the crayon, the marker, the brush, the glitter, the stamps or the bucket.',
 c0='89 pictures in 11 themes and a blank page, 8 ways to colour, a Wolmuti story for every picture and an original tune. This is a test version: the game will grow.',
 c1='In the browser on phones, tablets and computers. The Android app is coming soon.',c2='Recommended age: 3 and up, with an adult nearby. In Italian, English, French, Portuguese and Spanish.',
 c3='It has no ads, purchases or sign-up. It does not collect or send data: pictures and settings stay on your device.',
 pct='There is nothing to install: the game opens in the browser. Colour with the mouse, your finger or the keyboard.',andt='The Android app is coming soon. Meanwhile the game opens in the browser of your phone or tablet, with nothing to install.',
 alts=['The start screen: Wolmuti next to a dragon to colour','Choosing the theme and the picture','A tyrannosaurus coloured green','An octopus coloured lilac','An Easter egg with stripes and zigzags'],
 voice=['Wolmuti’s voice','It is a recorded voice, made with AI. You can turn it off in Settings. If it does not load, the story is written in the speech bubble.'],
 news=['First public version: 89 pictures in 11 themes and a blank page.','Eight ways to colour, and colour that stays inside the lines.','A Wolmuti story for every picture and an original tune.','Pictures save themselves on the device, so you can carry on whenever you like.','Five languages; colour with your finger, the mouse or the keyboard.']),
'fr':dict(slug='wolmuti-joue-avec-les-couleurs',desc='Des dessins blancs à colorier aux crayons et aux feutres pendant que Wolmuti raconte ses histoires. Jeu gratuit dès 3 ans, dans le navigateur.',
 intro='Choisis un dessin blanc, prends tes couleurs et écoute Wolmuti raconter. Il y a des animaux, des dinosaures, des fusées, des châteaux, des trains, des gourmandises et plein d’autres choses à colorier comme tu veux : au crayon, au pastel, au feutre, au pinceau, avec des paillettes, des tampons ou le pot de peinture.',
 c0='89 dessins dans 11 thèmes et une feuille libre, 8 façons de colorier, une histoire de Wolmuti pour chaque dessin et une musique originale. C’est une version d’essai : le jeu va grandir.',
 c1='Dans le navigateur des téléphones, tablettes et ordinateurs. L’app Android arrive bientôt.',c2='Âge conseillé : dès 3 ans, avec un adulte à côté. En italien, anglais, français, portugais et espagnol.',
 c3='Ni publicité, ni achats, ni inscription. Il ne collecte et n’envoie aucune donnée : dessins et réglages restent sur ton appareil.',
 pct='Rien à installer : le jeu s’ouvre dans le navigateur. On colorie à la souris, au doigt ou au clavier.',andt='L’app Android arrive bientôt. En attendant, le jeu s’ouvre dans le navigateur du téléphone ou de la tablette, sans rien installer.',
 alts=['L’écran de départ : Wolmuti à côté d’un dragon à colorier','Le choix du thème et du dessin','Un tyrannosaure colorié en vert','Une pieuvre coloriée en lilas','Un œuf de Pâques avec des rayures et des zigzags'],
 voice=['La voix de Wolmuti','C’est une voix enregistrée, créée avec l’IA. Elle s’éteint dans les Réglages. Si elle ne se charge pas, l’histoire se lit dans la bulle.'],
 news=['Première version publique : 89 dessins dans 11 thèmes et une feuille libre.','Huit façons de colorier, et la couleur reste dans les lignes.','Une histoire de Wolmuti pour chaque dessin et une musique originale.','Les dessins s’enregistrent tout seuls sur l’appareil : on continue quand on veut.','Cinq langues ; on colorie au doigt, à la souris ou au clavier.']),
'pt':dict(slug='wolmuti-brinca-com-as-cores',desc='Desenhos brancos para colorir com lápis e marcadores enquanto o Wolmuti conta as suas histórias. Jogo gratuito a partir dos 3 anos, no navegador.',
 intro='Escolhe um desenho branco, pega nas cores e ouve o Wolmuti a contar. Há animais, dinossauros, foguetões, castelos, comboios, doces e muitas outras coisas para colorir como quiseres: com o lápis, o pastel, o marcador, o pincel, os brilhantes, os carimbos ou o balde.',
 c0='89 desenhos em 11 temas e uma folha livre, 8 formas de colorir, uma história do Wolmuti para cada desenho e uma música original. É uma versão de teste: o jogo vai crescer.',
 c1='No navegador de telemóveis, tablets e computadores. A app para Android chega em breve.',c2='Idade recomendada: a partir dos 3 anos, com um adulto por perto. Em italiano, inglês, francês, português e espanhol.',
 c3='Não tem publicidade, compras nem registo. Não recolhe nem envia dados: desenhos e definições ficam no teu dispositivo.',
 pct='Não há nada para instalar: o jogo abre no navegador. Pinta-se com o rato, com o dedo ou com o teclado.',andt='A app para Android chega em breve. Entretanto o jogo abre no navegador do telemóvel ou do tablet, sem instalar nada.',
 alts=['O ecrã inicial: o Wolmuti ao lado de um dragão para colorir','A escolha do tema e do desenho','Um tiranossauro pintado de verde','Um polvo pintado de lilás','Um ovo da Páscoa com riscas e ziguezagues'],
 voice=['A voz do Wolmuti','É uma voz gravada, criada com IA. Desliga-se nas Definições. Se não carregar, a história lê-se no balão.'],
 news=['Primeira versão pública: 89 desenhos em 11 temas e uma folha livre.','Oito formas de colorir, e a cor fica dentro das linhas.','Uma história do Wolmuti para cada desenho e uma música original.','Os desenhos guardam-se sozinhos no dispositivo e continuas quando quiseres.','Cinco línguas; pinta-se com o dedo, com o rato ou com o teclado.']),
'es':dict(slug='wolmuti-juega-con-los-colores',desc='Dibujos blancos para colorear con lápices y rotuladores mientras Wolmuti cuenta sus historias. Juego gratuito a partir de 3 años, en el navegador.',
 intro='Elige un dibujo blanco, toma los colores y escucha a Wolmuti. Hay animales, dinosaurios, cohetes, castillos, trenes, dulces y muchas cosas más para colorear a tu manera: con el lápiz, la cera, el rotulador, el pincel, la purpurina, los sellos o el cubo.',
 c0='89 dibujos en 11 temas y una hoja libre, 8 formas de colorear, un cuento de Wolmuti para cada dibujo y una música original. Es una versión de prueba: el juego crecerá.',
 c1='En el navegador de móviles, tabletas y ordenadores. La app para Android llegará pronto.',c2='Edad recomendada: a partir de 3 años, con un adulto cerca. En italiano, inglés, francés, portugués y español.',
 c3='No tiene publicidad, compras ni registro. No recoge ni envía datos: dibujos y ajustes se quedan en tu dispositivo.',
 pct='No hay nada que instalar: el juego se abre en el navegador. Se colorea con el ratón, con el dedo o con el teclado.',andt='La app para Android llegará pronto. Mientras tanto, el juego se abre en el navegador del móvil o de la tableta, sin instalar nada.',
 alts=['La pantalla inicial: Wolmuti junto a un dragón para colorear','La elección del tema y del dibujo','Un tiranosaurio coloreado de verde','Un pulpo coloreado de lila','Un huevo de Pascua con rayas y zigzags'],
 voice=['La voz de Wolmuti','Es una voz grabada, creada con IA. Se apaga en Ajustes. Si no se carga, el cuento se lee en el bocadillo.'],
 news=['Primera versión pública: 89 dibujos en 11 temas y una hoja libre.','Ocho formas de colorear, y el color se queda dentro de las líneas.','Un cuento de Wolmuti para cada dibujo y una música original.','Los dibujos se guardan solos en el dispositivo y sigues cuando quieras.','Cinco idiomas; se colorea con el dedo, con el ratón o con el teclado.'])}
# Versioni dopo la prima: versione, giorno, che cosa c'è di nuovo in ogni lingua
DOPO=[('0.1.3',dict(it='2 gennaio 2027',en='2 January 2027',fr='2 janvier 2027',pt='2 de janeiro de 2027',es='2 de enero de 2027'))]
COMP='''VOCI / VOICES
Italiano: voce «Luna» (Natural, Measured and Confident), modello Eleven v4, di ElevenLabs Inc. (https://elevenlabs.io). Audio creato con un abbonamento a pagamento, secondo le condizioni di ElevenLabs.
English, français, português, español: Supertonic 3, Supertone Inc. (https://huggingface.co/Supertone/supertonic-3), modello con licenza OpenRAIL-M, codice MIT. Nel gioco c'è solo l'audio, non il modello.
Tutte le voci sono create con l'intelligenza artificiale. / All voices are AI-generated.

CARATTERI / FONTS
'''
KEEP='play kind version go soon watch watchinfo get choose pc ios android playb iostext newst added changed fixed shots man legal lic dl hash hashinfo comp compl sec sectext help date'.split()
out={}
for l,x in X.items():
    a=T[l];assert len(x['desc'])<160,(l,len(x['desc']));e=lambda s:re.sub(r' ([?!:;])','\u00a0\\1',s) if l=='fr' else s
    c=a['cards'];c[0][0]=dict(it='Che cosa c’è nel gioco',en='What’s in the game',fr='Ce qu’il y a dans le jeu',pt='O que há no jogo',es='Qué hay en el juego')[l];cards=[[c[i][0],e(x[f'c{i}'])] for i in range(4)]+[c[4]]
    out[l]={k:a[k] for k in KEEP}|dict(date=DOPO[0][1][l],title=G[l]['title'],slug=x['slug'],desc=x['desc'],intro=e(x['intro']),cards=cards,pctext=e(x['pct']),andtext=e(x['andt']),alts=x['alts'],manual=G[l]['man']+[x['voice'],a['manual'][-1]],news=[[v,g[l],[e(G[l]['news'])],[],[]] for v,g in DOPO]+[['0.1.0',a['date'],[e(n) for n in x['news']],[],[]]])
assert len({tuple(sorted(v)) for v in out.values()})==1
assert not re.search(r'\bb[eê]ta\b',json.dumps(out,ensure_ascii=False),re.I)
(O/'testi.json').write_text(json.dumps(out,ensure_ascii=False,indent=1))
p=(RIF/'wolmuti-attack.php').read_text()
def r(a,b,n=None):
    global p
    assert a in p,a; p=p.replace(a,b) if n is None else p.replace(a,b,n)
def cut(a,b,new=''):
    global p
    i=p.index(a);j=p.index(b,i);p=p[:i]+new+p[j:]
cut('/** Il file dell\'app di una versione','/** Gioco a schermo intero')
r("/** Gioco a schermo intero e file dell'app. */","/** Gioco a schermo intero. */")
cut("\tif ( 'it/wolmuti-attack/app' === $want ) {","\t$pages = wolmuti_atk_pages();\n\tforeach")
cut("/** Peso di un file","/** Un testo di licenza")
cut("\t$apk  = wolmuti_atk_apk();","\t$out .= '</div><div class=\"wd-card\" data-panel=\"ios\">","\t$out .= '<p>' . $e( $t['andtext'] ) . '</p><a class=\"wd-btn alt\" href=\"' . $play . '\">' . $e( $t['playb'] ) . '</a>';\n")
cut("\tforeach ( array_filter( array( $apk, $prev","\t$out .= '</details>' . wolmuti_atk_text_box( $t['comp']","\t$out .= '<p>gioco.html<br><code>' . $e( hash_file( 'sha256', __DIR__ . '/gioco.html' ) ) . '</code></p>';\n")
r("<title>Wolmuti Attack</title>","<title>Wolmuti gioca con i colori</title>");r("Corri, salta e spara scintille con Wolmuti contro i Bulloni.","Disegni bianchi da colorare e storie raccontate da Wolmuti, dai 3 anni.")
r("'href=\"https://wolmuti.com\" target=\"_blank\" rel=\"noopener\"' => 'href=\"' . esc_url( wolmuti_atk_url( $p['page'] . '/' ) ) . '\"',\n","")
r("img-src 'self' data:;","connect-src 'self'; img-src 'self' data: blob:;")
r("'</head>'  ","'<meta name=\"voci\" content=\"voci/\">' => '<meta name=\"voci\" content=\"' . esc_url( plugins_url( 'voci/', __FILE__ ) ) . '\">',\n\t\t\t\t'</head>'  ",1)
p=re.sub(r"Il gioco \"Wolmuti Attack\".*?I testi","Il gioco da colorare \"Wolmuti gioca con i colori\" in italiano, inglese, francese, portoghese e spagnolo: la pagina di presentazione e il gioco a schermo intero. I testi",p)
p=p.replace('WOLMUTI_ATK','WOLMUTI_COL').replace('wolmuti_atk','wolmuti_col').replace('wolmuti_attack','wolmuti_colori').replace('wolmuti-attack',N).replace('Wolmuti Attack','Wolmuti gioca con i colori').replace('0.1.0-beta.7',V)
p,quanti=re.subn(r' <span class="wd-beta"[^>]*>BETA</span>','',p) # niente scritta BETA nei giochi (Alex, 2027-01-02)
assert quanti==1 and 'BETA' not in p
assert 'attack' not in p.lower() and '$apk' not in p and '$prev' not in p
(O/f'{N}.php').write_text(p)
h=(D/'out/index.html').read_text()
for s in ('<html lang="it">','<title>Wolmuti gioca con i colori</title>','content="Disegni bianchi da colorare e storie raccontate da Wolmuti, dai 3 anni."','</head>','<meta name="voci" content="voci/">'): assert h.count(s)==1,s
h=re.sub(r'<meta name="claude:search"[^>]*>\n','',h);(O/'gioco.html').write_text(h);shutil.copytree(D/'out/voci',O/'voci')
for l in T:
    shutil.copy(D/f'src/legal/{l}.txt',O/f'licenza/{l}.txt');Image.open(D/f'shots/anteprima-{l}.png').convert('RGB').save(O/f'anteprima-{l}.jpg',quality=88,optimize=True)
    for i in range(1,6): Image.open(D/f'shots/{l}-{i}.png').convert('RGB').save(O/f'schermate/{l}-{i}.webp',quality=84)
(O/'licenza/componenti.txt').write_text(COMP+(D/'src/legal/caratteri-OFL.txt').read_text())
im=Image.open(D/'shots/icona.png').convert('RGB').resize((192,192),Image.LANCZOS);im.save(O/'icona.png')
R=D/'rilascio'/V;shutil.rmtree(R,ignore_errors=True);R.mkdir(parents=True);z=R/f'{N}-{V}-wordpress.zip'
with zipfile.ZipFile(z,'w',zipfile.ZIP_DEFLATED) as f:
    for q in sorted(O.rglob('*')):
        if q.is_file(): f.write(q,q.relative_to(O.parent))
shutil.copytree(O/'licenza',R/'licenza');(R/'SHA256SUMS.txt').write_text(f'{hashlib.sha256(z.read_bytes()).hexdigest()}  {z.name}\n');print(z.stat().st_size//1024,'KB')
