T=$(../venv/bin/python -c "import json;print(int(json.load(open('tl.json'))['dur']*30))"); q=$((T/8+1))
for i in 0 1 2 3 4 5 6 7; do a=$((i*q)); b=$((a+q)); [ $b -gt $T ] && b=$T; node r.js v $a $b p$i.mp4 & done; wait
printf "file p%d.mp4\n" 0 1 2 3 4 5 6 7 > l.txt
O=/home/user/universal-wolmuti-game/film/pilota-citta-delle-scale; mkdir -p $O
ffmpeg -y -loglevel error -f concat -safe 0 -i l.txt -i mix.wav -c:v copy -af loudnorm=I=-16:TP=-1.5:LRA=11 -ar 48000 -c:a aac -b:a 192k -movflags +faststart -shortest $O/wolmuti-la-citta-delle-scale.mp4
cp sub.srt $O/wolmuti-la-citta-delle-scale.it.srt
echo attesi $T; ffprobe -v error -show_entries stream=codec_name,width,height,duration,nb_frames -of csv $O/*.mp4; ls -la $O
