# Wolmuti e i mondi storti · secondo pilota "La città delle scale"

- `wolmuti-la-citta-delle-scale.mp4`: il video (1080p, 30 fotogrammi al secondo)
- `wolmuti-la-citta-delle-scale.it.srt`: sottotitoli
- `sorgenti/`: copione e tempi (`script.py`), voci, musica e suoni (`mix.py`), animazione (`film.js`), rendering (`go.sh`)

`voices.py` e `mix.py` riusano file del primo pilota: `mix.py` legge `../film/mix.py` (cioè `pilota-in-ritardo/sorgenti/mix.py`)
e le voci usano il modello Kokoro multi-lang v1.0 (Apache 2.0) in `../tts`, con sherpa-onnx 1.12.40.
