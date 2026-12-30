#!/bin/sh
# LXGW WenKai (SIL Open Font License 1.1), https://github.com/lxgw/LxgwWenKai
set -e
cd "$(dirname "$0")/../fonts"
for f in LXGWWenKai-Medium.ttf LXGWWenKai-Regular.ttf; do
  [ -f "$f" ] || curl -fL -o "$f" "https://github.com/lxgw/LxgwWenKai/releases/download/v1.510/$f"
done
