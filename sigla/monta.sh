#!/bin/bash
# uso: monta.sh episodio.mp4 sigla.mp4 breve.mp4 uscita.mp4 [inizio episodio, dopo il vecchio titolo]
ST=${5:-13.0333}; D=$(ffprobe -v error -show_entries format=duration -of csv=p=0 "$1")
L=$(python3 -c "print(round($D-$ST,4))"); FO=$(python3 -c "print($L-.35)")
V="fps=30,format=yuv420p,setsar=1,setpts=PTS-STARTPTS"; A="aresample=48000,aformat=channel_layouts=stereo"
vd(){ ffprobe -v error -select_streams v -show_entries stream=duration -of csv=p=0 "$1"; }
ffmpeg -hide_banner -v error -y -i "$2" -ss $ST -i "$1" -i "$3" -filter_complex "[0:v]$V[v0];[1:v]$V[v1];[2:v]$V[v2];
[0:a]$A,apad,atrim=0:$(vd "$2"),asetpts=PTS-STARTPTS[a0];[1:a]$A,atrim=0:$L,afade=in:d=0.25,afade=out:st=$FO:d=0.35,apad,atrim=0:$L,asetpts=PTS-STARTPTS[a1];[2:a]$A,apad,atrim=0:$(vd "$3"),asetpts=PTS-STARTPTS[a2];
[v0][a0][v1][a1][v2][a2]concat=n=3:v=1:a=1[v][a]" -map "[v]" -map "[a]" -c:v libx264 -preset veryfast -crf 18 -c:a aac -b:a 192k -movflags +faststart "$4"
