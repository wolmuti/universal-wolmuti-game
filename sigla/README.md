# Sigla di Universal Wolmuti Movies

Animazione della sigla «Wolmuti testa in giù», 1920x1080 a 30 fotogrammi al secondo.

- `scene.js`: scene, tempi (`CUE`) e testo a schermo (`CAP`)
- `art.js`: disegni originali presi dal gioco
- `beats.json`: battiti delle due versioni del brano, A e B
- `render.js`, `render.sh`: creano i fotogrammi con Playwright e il video con ffmpeg

I brani non sono nel repository. Metti qui `A.mp3` e `B.mp3`, poi da questa cartella:

    bash render.sh A 55.68 -3.4
    bash render.sh B 56.12 -3.6

I numeri sono la durata in secondi e la correzione del volume, per arrivare a circa -18 LUFS.

`monta.sh` mette la sigla completa al posto del vecchio titolo e la versione breve in fondo alla puntata. La breve è il pezzo di `sigla_A.mp4` da 46,7667 secondi alla fine.

    bash monta.sh episodio.mp4 sigla_A.mp4 breve_A.mp4 uscita.mp4 13.0333
