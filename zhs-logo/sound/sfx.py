"""Synthesise the sound effects for the Noble and Zenix intros (no samples, numpy only).

Run:  python3 sfx.py            -> writes noble-intro.wav, zenix-intro.wav and the single effects in sfx/
Event times match the animation timeline in ../intro.html.
"""
import os, wave
import numpy as np

SR = 44100
rng = np.random.default_rng(7)
HERE = os.path.dirname(os.path.abspath(__file__))


# ---------- building blocks ----------
def t_axis(d): return np.arange(int(d * SR)) / SR

def env(d, a=0.005, decay=6.0, hold=0.0):
    t = t_axis(d)
    e = np.minimum(1, t / max(a, 1e-4))
    e *= np.where(t < a + hold, 1, np.exp(-(t - a - hold) * decay))
    return e

def osc(f0, f1, d, shape="sine", curve=1.0):
    t = t_axis(d)
    f = f0 + (f1 - f0) * (t / d) ** curve
    ph = 2 * np.pi * np.cumsum(f) / SR
    if shape == "sine": return np.sin(ph)
    if shape == "square": return np.sign(np.sin(ph)) * .6
    if shape == "tri": return 2 / np.pi * np.arcsin(np.sin(ph))
    if shape == "pulse": return np.where((ph / (2 * np.pi)) % 1 < .25, .6, -.6)
    raise ValueError(shape)

def band(x, lo, hi):
    X = np.fft.rfft(x); f = np.fft.rfftfreq(len(x), 1 / SR)
    m = 1 / (1 + (lo / np.maximum(f, 1)) ** 4) / (1 + (f / hi) ** 4)
    return np.fft.irfft(X * m, len(x))

def noise(d): return rng.standard_normal(int(d * SR))

def mix(*xs):
    out = np.zeros(max(len(x) for x in xs))
    for x in xs: out[:len(x)] += x
    return out

def norm(x, peak=1.0):
    m = np.max(np.abs(x)) or 1
    return x / m * peak


# ---------- the effects ----------
def step():          # soft footstep on grass
    return norm(band(noise(.09), 150, 1800) * env(.09, .002, 45), .35)

def dirt():          # seed pushed into soil: low thud + crumbly grit
    th = osc(140, 60, .22) * env(.22, .003, 18)
    grit = band(noise(.35), 600, 4000) * env(.35, .01, 11) * (rng.random(int(.35 * SR)) > .7)
    return norm(mix(th * .9, grit * .5), .7)

def clink():         # watering can picked up
    t = t_axis(.4)
    x = (np.sin(2 * np.pi * 1870 * t) + .5 * np.sin(2 * np.pi * 2930 * t)) * env(.4, .001, 14)
    return norm(x, .3)

def pour(d=.9):      # water trickle: bubbly band noise with fast amplitude wobble
    n = band(noise(d), 900, 5200)
    wob = .55 + .45 * np.sin(2 * np.pi * (9 + 5 * rng.random()) * t_axis(d) + rng.random() * 6)
    e = np.minimum(1, t_axis(d) / .08) * np.minimum(1, (d - t_axis(d)) / .15)
    x = n * wob * e
    for k in range(14):  # little droplets
        s = int(rng.random() * (len(x) - 3000))
        x[s:s + int(.05 * SR)] += osc(900 + 900 * rng.random(), 1900, .05) * env(.05, .001, 70) * .6
    return norm(x, .38)

def sprout():        # rising "bloop" as the sprout pops up
    return norm(osc(320, 980, .28, "sine", .6) * env(.28, .004, 9), .55)

def leaves():        # two leaves flick open
    a = band(noise(.12), 2500, 8000) * env(.12, .002, 40)
    return norm(np.concatenate([a, np.zeros(int(.05 * SR)), a * .8]), .35)

def hop8(f=420):     # 8-bit jump (square sweep up)
    return norm(osc(f, f * 2.2, .16, "square", .5) * env(.16, .002, 14), .32)

def leap():          # big 8-bit leap out of frame
    return norm(osc(300, 1500, .42, "square", .7) * env(.42, .002, 5), .34)

def land8():         # tiny landing tick
    return norm(osc(220, 120, .07, "square") * env(.07, .001, 50), .25)

def timelapse(d=1.0):  # day passing: airy whoosh + rising shimmer arpeggio
    w = band(noise(d), 300, 3000)
    t = t_axis(d); e = np.sin(np.pi * t / d) ** 1.5
    sweep = band(noise(d), 1000, 6000) * (t / d) ** 2
    x = w * e * .6 + sweep * .3
    notes = [523.25, 659.25, 783.99, 987.77, 1174.66, 1318.51]
    for k, f in enumerate(notes):
        s = int(k / len(notes) * d * .9 * SR); seg = osc(f, f, .5, "tri") * env(.5, .005, 6)
        x[s:s + len(seg)] += seg[:len(x) - s] * .35
    return norm(x, .5)

def dive(d=.85):     # camera dives into the trunk: accelerating whoosh into a soft wooden thump
    t = t_axis(d)
    w = band(noise(d), 120, 2200) * (t / d) ** 2.2
    k = osc(110, 50, .3) * env(.3, .002, 12)
    x = norm(w, .55)
    return np.concatenate([x, norm(k, .8)])

def iris():          # the hole opens: soft glassy shimmer
    t = t_axis(1.2)
    x = sum(np.sin(2 * np.pi * f * t + p) for f, p in [(1046.5, 0), (1318.5, 1), (1567.98, 2), (2093, 3)])
    x *= np.minimum(1, t / .35) * np.exp(-t * 2.2)
    return norm(x, .3)

def seed_pop():
    return norm(osc(600, 1100, .09, "sine") * env(.09, .001, 30), .45)

def bell(f, d=2.4):  # warm ring tone for each tree ring
    t = t_axis(d)
    x = (np.sin(2 * np.pi * f * t) + .45 * np.sin(2 * np.pi * f * 2.01 * t) + .2 * np.sin(2 * np.pi * f * 3.98 * t))
    return norm(x * np.exp(-t * 2.4) * np.minimum(1, t / .004), .4)

def swish(d=.6):
    t = t_axis(d)
    return norm(band(noise(d), 500, 4000) * np.sin(np.pi * t / d) ** 2, .22)

def sparkle():       # the warm shine sweeping across the word
    x = np.zeros(int(.9 * SR))
    for k, f in enumerate([2093, 2637, 3136, 4186]):
        s = int(k * .11 * SR); g = osc(f, f, .35, "sine") * env(.35, .001, 12)
        x[s:s + len(g)] += g[:len(x) - s]
    return norm(x, .25)

def fall():          # whistle as Nobby drops in from the top
    return norm(osc(1500, 500, .45, "pulse", 1.2) * env(.45, .01, 2.5), .18)

def poof():          # pixel burst + bright little arpeggio
    b = band(noise(.25), 800, 7000) * env(.25, .001, 16)
    x = np.zeros(int(.6 * SR)); x[:len(b)] += b * .6
    for k, f in enumerate([1046.5, 1318.5, 1568, 2093]):
        s = int(k * .045 * SR); g = osc(f, f, .14, "square") * env(.14, .001, 22) * .4
        x[s:s + len(g)] += g
    return norm(x, .4)

def bird(f=3200):
    t = t_axis(.12)
    return norm(np.sin(2 * np.pi * (f + 900 * np.sin(2 * np.pi * 28 * t)) * t) * env(.12, .005, 22), .12)

def ambience(d):     # gentle wind under the opening scene
    t = t_axis(d)
    return norm(band(noise(d), 150, 900) * (.6 + .4 * np.sin(2 * np.pi * .18 * t)), .07)

def pad(d, freqs):   # warm sustained chord under the logo
    t = t_axis(d); x = np.zeros_like(t)
    for i, f in enumerate(freqs):
        x += osc(f, f, d, "tri") * (1 + .002 * np.sin(2 * np.pi * (.2 + i * .07) * t))
    x = band(x, 80, 2200)
    e = np.minimum(1, t / 1.2) * np.minimum(1, (d - t) / 1.5)
    return norm(x * e, .16)

def blip(f, d=.08):  # letter pop
    return norm(osc(f, f * 1.25, d, "square") * env(d, .001, 30), .22)

def boing(f=380):
    t = t_axis(.22)
    return norm(osc(f, f * 1.8, .22, "square", .4) * env(.22, .002, 11) * (1 + .3 * np.sin(2 * np.pi * 30 * t)), .3)

def whoosh_up(d=.7):
    t = t_axis(d)
    return norm(band(noise(d), 400, 5000) * np.sin(np.pi * t / d) ** 2 + osc(300, 900, d, "sine")[:len(t)] * .15 * np.sin(np.pi * t / d), .4)

def impact():
    k = osc(160, 55, .35) * env(.35, .002, 10)
    c = band(noise(.2), 2000, 9000) * env(.2, .001, 30)
    x = np.zeros(int(.35 * SR)); x += k; x[:len(c)] += c * .4
    return norm(x, .75)


# ---------- mixing ----------
def reverb(x, d=1.6, mix=.22):
    ir = noise(d) * np.exp(-t_axis(d) * 4.0); ir[0] = 0
    n = len(x) + len(ir)
    wet = np.fft.irfft(np.fft.rfft(x, n) * np.fft.rfft(ir, n), n)[:len(x)]
    return x + norm(wet, np.max(np.abs(x)) * mix * 2)

def mixdown(total, events, rv=.2):
    out = np.zeros(int(total * SR))
    for at, snd, gain in events:
        s = int(at * SR); e = min(len(out), s + len(snd))
        if s < len(out): out[s:e] += snd[:e - s] * gain
    out = reverb(out, mix=rv)
    out = np.tanh(out * 1.1) * .9
    return out

def write(path, x):
    x = np.clip(x, -1, 1)
    st = np.stack([x, x], 1)  # stereo
    with wave.open(path, "wb") as w:
        w.setnchannels(2); w.setsampwidth(2); w.setframerate(SR)
        w.writeframes((st * 32767).astype(np.int16).tobytes())


def noble():
    L0 = 5.4
    ev = []
    ev.append((0, ambience(5.6), 1))
    for t in (0.35, 0.9, 1.7, 2.6, 3.9): ev.append((t, bird(3000 + 600 * rng.random()), 1))
    for k in range(6): ev.append((0.12 + k * .27, step(), 1))
    ev.append((1.98, dirt(), 1))
    ev.append((2.2, clink(), 1))
    ev.append((2.48, pour(.85), 1))
    ev.append((3.25, sprout(), 1)); ev.append((3.47, leaves(), 1))
    ev.append((3.64, hop8(440), 1)); ev.append((3.98, land8(), 1))
    ev.append((4.3, leap(), 1))
    ev.append((4.78, timelapse(.95), 1))
    ev.append((5.45, dive(.85), 1))
    ev.append((6.3, iris(), 1))
    ev.append((L0 + 1.0, seed_pop(), 1))
    for i, f in enumerate((392.0, 493.88, 587.33)): ev.append((L0 + 1.15 + i * .22, bell(f), 1))
    ev.append((6.4, pad(8.6, [130.81, 196.0, 246.94, 329.63]), 1))
    ev.append((L0 + 2.8, swish(.7), 1))
    ev.append((L0 + 3.3, swish(.9), .8))
    ev.append((L0 + 4.25, sparkle(), 1))
    ev.append((L0 + 4.9, fall(), 1))
    scale = [523.25, 587.33, 659.25, 783.99, 880.0]
    for i, f in enumerate(scale): ev.append((L0 + 5.35 + i * .42, hop8(f * .8), 1))
    ev.append((L0 + 5.35 + 4 * .42 + .5, poof(), 1))
    ev.append((L0 + 5.35 + 4 * .42 + .62, bell(783.99, 2.6), .6))
    return mixdown(15.0, ev)

def zenix():
    ev = []
    pent = [523.25, 587.33, 659.25, 783.99, 880.0]
    for i, f in enumerate(pent): ev.append((.05 + i * .09, blip(f), 1))
    ev.append((.9, fall(), .8))
    for k, t in enumerate((1.15, 1.49, 1.83, 2.29)): ev.append((t, boing(360 + k * 60), 1))
    ev.append((2.45, whoosh_up(.72), 1))
    ev.append((3.17, seed_pop(), 1)); ev.append((3.17, bell(659.25, 1.6), .5))
    ev.append((3.62, whoosh_up(.9), .8))
    ev.append((4.2, blip(1046.5, .06), 1))
    ev.append((4.52, impact(), 1)); ev.append((4.52, sparkle(), 1)); ev.append((4.55, bell(523.25, 2.5), .7))
    ev.append((4.6, pad(1.7, [261.63, 329.63, 392.0, 493.88]), 1.2))
    return mixdown(6.8, ev)


if __name__ == "__main__":
    os.makedirs(os.path.join(HERE, "sfx"), exist_ok=True)
    write(os.path.join(HERE, "noble-intro.wav"), noble())
    write(os.path.join(HERE, "zenix-intro.wav"), zenix())
    singles = {"step": step(), "dirt": dirt(), "clink": clink(), "pour": pour(), "sprout": sprout(), "leaves": leaves(),
               "hop-8bit": hop8(), "leap-8bit": leap(), "timelapse": timelapse(), "dive": dive(), "iris": iris(),
               "seed-pop": seed_pop(), "ring-bell": bell(392.0), "sparkle": sparkle(), "fall": fall(), "poof": poof(),
               "boing": boing(), "whoosh-up": whoosh_up(), "impact": impact(), "letter-blip": blip(659.25)}
    for k, v in singles.items(): write(os.path.join(HERE, "sfx", f"{k}.wav"), reverb(np.concatenate([v, np.zeros(SR // 2)]), mix=.15) * .9)
    print("ok")
