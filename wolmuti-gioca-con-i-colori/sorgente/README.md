# Wolmuti gioca con i colori (0.1.0-beta.1)
Libro da colorare per bambini dai 3 anni, con le storie di Wolmuti. Un solo file HTML, senza librerie esterne.
- `python3 build.py` controlla le cinque lingue e crea `out/index.html` e `out/SHA256.txt`.
- `node test.js` prova il gioco in un browser (serve Playwright); `node test.js tel` prova solo il telefono.
- `src/art.js` disegni e temi; `src/lang/` testi e storie; `src/game.js` strumenti, musica, voce; `src/legal/` licenze.
- Il disegno di Wolmuti è quello di «Wolmuti e il mondo al rovescio».
`python3 plugin.py <cartella del plugin Wolmuti Attack>` crea il plugin WordPress; prima servono `node shots.js` e `node icona.js`. `node tap.js` prova il doppio tocco.
Limiti noti: la voce è quella del dispositivo; non ancora provato su iPhone e Android veri.
