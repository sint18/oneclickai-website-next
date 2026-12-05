#!/bin/sh
set -e
cd "$(dirname "$0")"
chrome="/Applications/Google Chrome.app/Contents/MacOS/Google Chrome"
out=../../public/images/desktop
mkdir -p "$out"
for name in running setup batch; do
  "$chrome" --headless=new --hide-scrollbars --force-device-scale-factor=2 \
    --window-size=1280,800 --virtual-time-budget=4000 \
    --screenshot="$PWD/$name.png" "file://$PWD/$name.html" >/dev/null 2>&1
  cwebp -quiet -q 86 "$name.png" -o "$out/$name.webp"
  rm "$name.png"
done
