"""audio/song.mp3 -> build/soundtrack.wav: the song untouched, then silence and one soft breath that blows the candle out."""
import os
import subprocess

import numpy as np
import soundfile as sf
from scipy.signal import butter, sosfilt

ROOT = os.path.join(os.path.dirname(os.path.abspath(__file__)), "..")
LENGTH, BLOW = 365.0, 360.92  # seconds

os.makedirs(f"{ROOT}/build", exist_ok=True)
wav = f"{ROOT}/build/song48.wav"
subprocess.run(["ffmpeg", "-v", "error", "-y", "-i", f"{ROOT}/audio/song.mp3", "-vn", "-ar", "48000", "-ac", "2", wav], check=True)
song, sr = sf.read(wav)
out = np.zeros((int(LENGTH * sr), 2))
n = min(len(out), len(song))
out[:n] = song[:n]

rng = np.random.default_rng(3)
m = int(0.62 * sr)
t = np.arange(m) / sr
breath = sosfilt(butter(2, [380, 2600], "bandpass", fs=sr, output="sos"), rng.standard_normal(m))
breath *= np.minimum(t / 0.12, 1) * np.exp(-np.maximum(t - 0.16, 0) * 7.5)
breath *= 0.075 / np.abs(breath).max()
i = int(BLOW * sr)
out[i : i + m] += breath[:, None]
sf.write(f"{ROOT}/build/soundtrack.wav", out, sr, subtype="PCM_24")
