#!/bin/bash
# Uso: bash lote.sh TRABAJO [repo]  -> TRABAJO/salida/<repo>/banner-<lang>.png (3 a la vez)
cd "$1"; SOLO=$2
FF=${FF:-$(dirname "$(command -v ffmpeg)")}
uno() {
  r=$1; l=$2; mkdir -p salida/$r; m=tmp-$r-$l.mov
  node ~/.claude/skills/videos/render.mjs $r.html $m --size 1280x400 --fps 25 --alfa --lang $l >/dev/null 2>&1 </dev/null || { echo "falla render $r $l"; return; }
  "$FF/ffmpeg" -nostdin -v error -y -i $m -filter_complex "fps=20,mpdecimate=hi=1:lo=1:frac=0,split[a][b];[a]palettegen=stats_mode=full:reserve_transparent=1[p];[b][p]paletteuse=dither=bayer:bayer_scale=4" -fps_mode vfr -plays 0 -pred mixed -f apng salida/$r/banner-$l.png && echo "$r $l $(stat -c %s salida/$r/banner-$l.png)" || echo "falla apng $r $l"
  rm -f $m
}
export -f uno; export FF
SOLO=$SOLO python -P -E -c "import json,os;[print(r,l) for r,ls in json.load(open('idiomas.json')).items() for l in ls if r==(os.environ.get('SOLO') or r)]" | tr -d '\r' | xargs -P 3 -L 1 bash -c 'uno "$0" "$1"'
echo FIN
