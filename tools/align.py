"""Aligns the written lyrics to build/asr.json, character by character, and writes data/lyrics.json.

python3 tools/align.py lyrics.txt     one sung line per line; [section] and (note) lines are skipped

Speech-to-text mishears sung Chinese, but usually with the right sound, so characters are matched
by pinyin (Needleman-Wunsch) and the few unmatched ones are interpolated.
"""
import json
import os
import re
import sys

import librosa
import numpy as np
from opencc import OpenCC
from pypinyin import lazy_pinyin

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
FIRST_LINE = 18  # seconds; anything heard before this is the intro
GAP = -0.7


def heard():
    t2s = OpenCC("t2s")
    for seg in json.load(open(f"{ROOT}/build/asr.json", encoding="utf8")):
        if seg["s"] < FIRST_LINE:
            continue
        for a, b, word in seg["w"]:
            word = re.sub(r"[^\u4e00-\u9fffA-Za-z0-9]", "", t2s.convert(word.strip()))
            for i, c in enumerate(word):
                yield c, a + (b - a) * i / len(word), a + (b - a) * (i + 1) / len(word)


def written(path):
    for line in open(path, encoding="utf8"):
        line = line.strip().lstrip("\ufeff")
        if line.startswith("[Spoken"):
            yield "生日快乐"
        elif line and line[0] not in "[(":
            yield line


def score(a, b):
    if a == b:
        return 3
    pa, pb = lazy_pinyin(a)[0], lazy_pinyin(b)[0]
    if pa == pb:
        return 2.4
    return 0.6 if pa[0] == pb[0] or pa[1:] == pb[1:] else -0.6


A = list(heard())
lines = list(written(sys.argv[1]))
B = [c for line in lines for c in line if c != " "]
n, m = len(A), len(B)
D = np.zeros((n + 1, m + 1))
T = np.zeros((n + 1, m + 1), int)
D[:, 0], D[0, :] = np.arange(n + 1) * GAP, np.arange(m + 1) * GAP
T[1:, 0], T[0, 1:] = 1, 2
for i in range(1, n + 1):
    for j in range(1, m + 1):
        o = [D[i - 1, j - 1] + score(A[i - 1][0], B[j - 1]), D[i - 1, j] + GAP, D[i, j - 1] + GAP]
        T[i, j] = k = int(np.argmax(o))
        D[i, j] = o[k]

times = [None] * m
i, j = n, m
while i > 0 or j > 0:
    k = T[i, j]
    if k == 0:
        times[j - 1] = A[i - 1][1:]
    i -= k != 2
    j -= k != 1
known = [k for k in range(m) if times[k]]
start = np.maximum.accumulate(np.interp(range(m), known, [times[k][0] for k in known]))

out, p = [], 0
for line in lines:
    size = len(line.replace(" ", ""))
    ch = [float(x) for x in start[p : p + size]]
    last = times[p + size - 1] or (ch[-1], ch[-1] + 0.4)
    p += size
    for q in range(1, size):
        ch[q] = max(ch[q], ch[q - 1] + 0.06)
    out.append(dict(text=line, ch=[round(x, 3) for x in ch], end=round(max(last[1], ch[-1] + 0.25), 3)))
for k, line in enumerate(out):
    after = out[k + 1]["ch"][0] if k + 1 < len(out) else librosa.get_duration(path=f"{ROOT}/audio/song.mp3")
    line["off"] = round(min(line["end"] + 1.0, after - 0.04), 3)
with open(f"{ROOT}/data/lyrics.json", "w", encoding="utf8") as f:
    json.dump(out, f, ensure_ascii=False, indent=1)
print(f"{len(lines)} lines, {m} characters, {m - len(known)} interpolated")
