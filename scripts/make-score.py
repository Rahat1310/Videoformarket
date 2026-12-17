"""Generate an original 10-second electronic cue; no third-party samples."""
import math
import random
import struct
import wave
from pathlib import Path

RATE = 44100
DURATION = 10
samples = [0.0] * (RATE * DURATION)
rng = random.Random(17)

def add(start, duration, sound, gain=1):
    offset = round(start * RATE)
    for n in range(round(duration * RATE)):
        idx = offset + n
        if 0 <= idx < len(samples):
            samples[idx] += sound(n / RATE) * gain

beat = 60 / 112.5
for b in range(19):
    add(b * beat, 0.35, lambda t: math.sin(2 * math.pi * (48 * t + 5 * (1 - math.exp(-30 * t)))) * math.exp(-14 * t), 0.45)
    if b % 2:
        add(b * beat, 0.14, lambda t: rng.uniform(-1, 1) * math.exp(-32 * t), 0.13)
    add(b * beat + beat / 2, 0.07, lambda t: rng.uniform(-1, 1) * math.exp(-65 * t), 0.055)

notes = [293.665, 440.0, 587.33, 659.255, 880.0, 659.255, 587.33, 440.0]
for n in range(38):
    hz = notes[n % len(notes)]
    add(n * beat / 2, 0.8, lambda t, f=hz: (math.sin(2 * math.pi * f * t) + 0.3 * math.sin(2 * math.pi * 2 * f * t)) * math.exp(-7 * t) * min(1, t / 0.009), 0.12)

for start in [0, 3.2, 6.4]:
    for freq in [146.832, 220, 293.665, 349.228]:
        add(start, 3.6, lambda t, f=freq: math.sin(2 * math.pi * f * t) * min(1, t / 0.4) * max(0, 1-t/3.6), 0.025)

for start in [2.9, 6.1]:
    add(start, 0.6, lambda t: rng.uniform(-1, 1) * math.sin(math.pi * t / 0.6) ** 3, 0.12)

dest = Path(__file__).resolve().parents[1] / "public/assets/first-chapter.wav"
with wave.open(str(dest), "wb") as out:
    out.setnchannels(2)
    out.setsampwidth(2)
    out.setframerate(RATE)
    data = bytearray()
    for n, value in enumerate(samples):
        t = n / RATE
        fade = min(1, t / 0.025) * min(1, (10-t) / 0.65)
        value = math.tanh(value * 1.1) * fade * 0.8
        left = int(value * 32767)
        right = int(value * (0.97 + 0.03 * math.sin(t * 3)) * 32767)
        data.extend(struct.pack("<hh", left, right))
    out.writeframes(data)
print(dest)
