#!/bin/sh
# Renders every scene, joins them and adds the song -> build/film.mp4
set -e
cd "$(dirname "$0")"
[ -f fonts/LXGWWenKai-Medium.ttf ] || sh tools/fetch_fonts.sh
[ -d node_modules ] || npm install
[ -f audio/song.mp3 ] || { echo "put the song at audio/song.mp3 first"; exit 1; }
node tools/render.js
python3 tools/soundtrack.py
ARTIST=$(node -p "require('./src/config').artist")
ffmpeg -v error -y -f concat -safe 0 -i build/scenes/list.txt -i build/soundtrack.wav \
  -map 0:v -map 1:a -map_metadata -1 -c:v copy -c:a aac -b:a 256k -movflags +faststart \
  -metadata title="宇宙只有一个月亮" -metadata artist="$ARTIST" build/film.mp4
echo "build/film.mp4"
