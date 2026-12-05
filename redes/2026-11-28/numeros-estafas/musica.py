# Pista instrumental original, sintetizada con stdlib: trap minimal oscuro, 84 BPM, Fa# menor (F#m-D-A-E).
# Distinta de pop 106, techno 126, thriller 90, chiptune 128 y lo-fi 96 usadas antes.
# Uso: python3 musica.py salida.wav
import math, random, sys, wave
from array import array
R = 44100; DUR = 30.0; N = int(R * DUR); BT = 60 / 84; TAU = 2 * math.pi
random.seed(28)
L = array('d', [0.0]) * N; Rr = array('d', [0.0]) * N
exp = math.exp; sin = math.sin
def mf(n): return 440 * 2 ** ((n - 69) / 12)
def mix(i0, buf, g=1.0, pan=0.0):
    gl = g * (1 - max(0, pan)); gr = g * (1 + min(0, pan))
    for i, v in enumerate(buf):
        j = i0 + i
        if 0 <= j < N:
            L[j] += v * gl; Rr[j] += v * gr
def b808(f, dur, a=.55):
    n = int(dur * R); o = []; ph = 0.0
    for i in range(n):
        t = i / R; fr = f * (1 + .6 * exp(-t / .05)); ph += TAU * fr / R
        o.append(a * math.tanh(1.6 * sin(ph)) * min(1, t / .004) * exp(-t / (dur * .55)))
    return o
def clap(a=.35):
    n = int(.18 * R)
    return [a * (random.random() * 2 - 1) * exp(-(i / R) / .045) for i in range(n)]
def hat(a=.09, d=.022):
    n = int(.05 * R)
    return [a * (random.random() * 2 - 1) * exp(-(i / R) / d) for i in range(n)]
def bell(f, dur, a=.16):
    n = int(dur * R); o = []
    for i in range(n):
        t = i / R
        v = sin(TAU * f * t) + .5 * sin(TAU * 2.76 * f * t) * exp(-t / .12)
        o.append(a * v * min(1, t / .002) * exp(-t / .5))
    return o
def pad(f, dur, a=.04):
    n = int(dur * R); o = []
    for i in range(n):
        t = i / R
        env = min(1, t / .8) * min(1, (dur - t) / .8)
        o.append(a * env * (sin(TAU * f * t) + sin(TAU * f * 1.006 * t)) * .5)
    return o
CH = [(30, [54, 57, 61]), (26, [50, 54, 57]), (33, [57, 61, 64]), (28, [52, 56, 59])]  # F#m D A E
sd = BT / 4  # semicorchea
steps = int(DUR / sd)
for s in range(steps):
    t0 = int(s * sd * R); beat = s / 4; bar = int(beat // 4); ch = CH[bar % 4]
    pos = s % 16
    if beat >= 4:
        if pos in (0, 7, 10): mix(t0, b808(mf(ch[0]), BT * (1.4 if pos == 0 else .8)), 1.0)
        if pos == 8: mix(t0, clap(), 1.0, .1)
    if beat >= 8:
        mix(t0, hat(.09 if pos % 2 == 0 else .05), 1.0, .3 if pos % 4 else -.3)
        if pos in (14, 15): mix(t0, hat(.06, .015), 1.0, .4)
    if pos == 0:
        for k, nn in enumerate(ch[1]):
            mix(t0, pad(mf(nn), BT * 4, .04), 1.0, -.3 + .3 * k)
    if beat >= 2 and pos in (0, 3, 6, 10, 12):
        idx = (pos // 3) % 3
        mix(t0, bell(mf(ch[1][idx] + 12), .6), 1.0, .4 if pos % 2 else -.4)
mix(int((DUR - 1.4) * R), b808(mf(30), 1.4, .7), 1.0)
peak = max(max(abs(x) for x in L), max(abs(x) for x in Rr)) or 1
g = 0.85 / peak
out = sys.argv[1] if len(sys.argv) > 1 else 'musica.wav'
w = wave.open(out, 'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R)
fr = array('h')
for i in range(N):
    fade = min(1, (N - i) / (R * .8))
    fr.append(int(max(-1, min(1, L[i] * g * fade)) * 32000))
    fr.append(int(max(-1, min(1, Rr[i] * g * fade)) * 32000))
w.writeframes(fr.tobytes()); w.close()
