"""audio/song.mp3 -> build/asr.json: rough word timings of the vocals (faster-whisper)."""
import json
import os

import librosa
from faster_whisper import WhisperModel

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
PROMPT = "宇宙那么大 只有一个月亮 悄悄住在我的心上 勇敢的人先享受世界"

os.makedirs(f"{ROOT}/build", exist_ok=True)
audio, _ = librosa.load(f"{ROOT}/audio/song.mp3", sr=16000)
model = WhisperModel("medium", device="cpu", compute_type="int8")
segments, _ = model.transcribe(audio, language="zh", word_timestamps=True, initial_prompt=PROMPT, condition_on_previous_text=False)
out = []
for s in segments:
    print(f"{s.start:7.2f} {s.end:7.2f} {s.text}", flush=True)
    out.append(dict(s=s.start, e=s.end, t=s.text, w=[(w.start, w.end, w.word) for w in s.words]))
with open(f"{ROOT}/build/asr.json", "w", encoding="utf8") as f:
    json.dump(out, f, ensure_ascii=False)
