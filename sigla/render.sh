v=$1; end=$2; n=$(python3 -c "print(round($end*30))"); q=$((n/4+1))
for i in ${4:-0 1 2 3}; do a=$((i*q)); b=$(( (i+1)*q<n?(i+1)*q:n )); node render.js $v video $a $b $v$i.mp4 & done; wait
for i in 0 1 2 3; do echo "file $v$i.mp4"; done > $v.txt
ffmpeg -v error -y -f concat -safe 0 -i $v.txt -i $v.mp3 -map 0:v -map 1:a -c:v copy -af "volume=$3dB,apad" -t $end -c:a aac -b:a 256k -ar 48000 -movflags +faststart sigla_$v.mp4
