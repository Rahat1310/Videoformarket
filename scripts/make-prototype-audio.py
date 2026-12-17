"""Original 118-BPM score and synchronized Foley. No third-party samples.

The two WAV stems remain separate for final voiceover ducking and retiming.
"""
import math
import random
import struct
import wave
import sys
from pathlib import Path

RATE = 44100
FULL = '--full' in sys.argv
DURATION = 45 if FULL else 7
N = RATE * DURATION
rng = random.Random(202701)
music = [[0.0] * N, [0.0] * N]
foley = [[0.0] * N, [0.0] * N]
TAU = 2 * math.pi

def add(stem, start, duration, sound, gain=1, pan=0):
    offset = round(start * RATE)
    lgain = math.sqrt((1 - pan) / 2)
    rgain = math.sqrt((1 + pan) / 2)
    for n in range(round(duration * RATE)):
        idx = offset + n
        if 0 <= idx < N:
            value = sound(n / RATE) * gain
            stem[0][idx] += value * lgain
            stem[1][idx] += value * rgain

beat = 60 / 118
for b in range(math.ceil(DURATION/beat)):
    # A short rounded kick, light snare, and restrained offbeat shaker.
    add(music, b * beat, .31, lambda t: math.sin(TAU*(48*t + 1.4*(1-math.exp(-35*t))))*math.exp(-17*t), .37)
    if b % 2:
        add(music, b*beat, .13, lambda t: (.7*rng.uniform(-1,1)+.3*math.sin(TAU*180*t))*math.exp(-43*t), .085, .13)
    add(music,b*beat+beat/2,.055,lambda t: rng.uniform(-1,1)*math.exp(-76*t),.045,-.27)
    add(music,b*beat+beat*.75,.045,lambda t: rng.uniform(-1,1)*math.exp(-92*t),.025,.32)

chords = [[146.832,174.614,220.0,261.626], [130.813,164.814,195.998,246.942], [116.541,146.832,174.614,220.0], [130.813,164.814,195.998,246.942]]
for section in range(math.ceil(DURATION/(beat*8))):
    chord=chords[section%len(chords)]
    start = section * beat * 8
    for k, hz in enumerate(chord):
        add(music,start,4.2,lambda t,f=hz: (math.sin(TAU*f*t)+.13*math.sin(TAU*(f*1.002)*t))*min(1,t/.17)*max(0,1-t/4.2),.023,(-.25 if k%2 else .25))
    bass = chord[0] / 2
    for b in range(8):
        add(music,start+b*beat,.46,lambda t,f=bass: (math.sin(TAU*f*t)+.18*math.sin(TAU*f*2*t))*min(1,t/.012)*math.exp(-7*t),.14)

notes = [587.33,659.255,880,1046.502,880,659.255,523.251,659.255]
for k in range(math.ceil(DURATION*2/beat)):
    hz=notes[k%8]
    add(music,k*beat/2,.65,lambda t,f=hz: (math.sin(TAU*f*t)+.22*math.sin(TAU*f*2*t)+.08*math.sin(TAU*f*3*t))*min(1,t/.006)*math.exp(-9*t),.058,math.sin(k*1.3)*.4)

def click(frame, gain=.1, pan=0):
    add(foley,frame/30,.07,lambda t:(.7*math.sin(TAU*1180*t)+.3*rng.uniform(-1,1))*math.exp(-95*t),gain,pan)

def paper(frame, duration=.3, gain=.07, pan=0):
    add(foley,frame/30,duration,lambda t:rng.uniform(-1,1)*math.sin(math.pi*t/duration)**2*(.35+.65*math.sin(TAU*29*t)**2),gain,pan)

def pencil(frame, duration, pan=.2):
    add(foley,frame/30,duration,lambda t:rng.uniform(-1,1)*(.2+.8*math.sin(TAU*47*t)**2)*math.sin(math.pi*t/duration),.036,pan)

paper(4,.36,.11,-.2)
pencil(7,.74,.35)
for frame, pan in [(18,-.5),(24,.5),(29,.1),(45,.4)]:
    click(frame,.085,pan)
pencil(17,1.05,.2)
add(foley,87/30,.96,lambda t:rng.uniform(-1,1)*math.sin(math.pi*t/.96)**3*(.3+.7*t/.96),.13,-.1)
click(114,.23)
add(foley,115/30,.18,lambda t:math.sin(TAU*(190*t+2.6*(1-math.exp(-40*t))))*math.exp(-32*t),.15)
pencil(127,.45,-.1)
for frame in [133,138,143]:
    click(frame,.055,-.2)
paper(148,.27,.06,.3)
click(161,.07,.3)
for hz,start in [(880,169/30),(1174.66,170.8/30)]:
    add(foley,start,.18,lambda t,f=hz:math.sin(TAU*f*t)*min(1,t/.003)*math.exp(-23*t),.055,.28)
pencil(172,.36,-.2)
for frame, pan in [(179,-.3),(184,.2),(190,.3),(197,-.2)]:
    add(foley,frame/30,.1,lambda t:(math.sin(TAU*330*t)+.2*rng.uniform(-1,1))*math.exp(-48*t),.09,pan)

if FULL:
    pencil(215,1.75,.1)
    paper(226,.34,.09,.2)
    click(259,.18,-.15)
    paper(324,.32,.08)
    pencil(353,.64,.3)
    for f in range(389,420,3):
        click(f,.027,0)
    add(foley,420/30,.34,lambda t:math.sin(TAU*(48*t+1.3*(1-math.exp(-28*t))))*math.exp(-16*t),.24)
    click(435,.09,.25)
    pencil(510,.4,-.2)
    for f,pan in [(516,-.2),(529,-.3),(541,-.2),(556,.3),(570,.2),(578,.35)]:
        add(foley,f/30,.12,lambda t:(math.sin(TAU*290*t)+.15*rng.uniform(-1,1))*math.exp(-43*t),.085,pan)
    paper(628,.32,.08)
    click(648,.1)
    pencil(665,.56,.1)
    for start in [721,774,827,880]:
        paper(start,.25,.075)
        click(start+19,.07,.15)
    pencil(788,.58,-.1)
    pencil(841,.55,.1)
    click(908,.22)
    for f in [918,924,931,937,945]:
        click(f,.035)
    paper(984,.28,.075)
    pencil(1002,.75)
    click(1034,.08)
    for hz,start in [(880,1041/30),(1174.66,1044/30)]:
        add(foley,start,.2,lambda t,f=hz:math.sin(TAU*f*t)*math.exp(-25*t)*min(1,t/.004),.06)
    for f in [1089,1097,1103,1111]:
        click(f,.075,(f%3-1)*.2)
    paper(1136,.34,.08,-.2)
    for f in [1156,1160,1164,1168,1172,1176,1180]:
        click(f,.055,.1)
    add(foley,1188/30,.24,lambda t:math.sin(TAU*(660*t+70*t*t))*math.exp(-20*t)*min(1,t/.005),.11,.2)
    click(1191,.08)

folder = Path(__file__).resolve().parents[1] / 'public/campaign/audio'
folder.mkdir(parents=True, exist_ok=True)
prefix='full' if FULL else 'prototype'
for name, stem, target_peak in [(f'{prefix}-music',music,.48),(f'{prefix}-foley',foley,.38)]:
    peak=max(max(abs(v) for v in stem[0]),max(abs(v) for v in stem[1]))
    gain=target_peak/max(peak,1e-9)
    data=bytearray()
    for n in range(N):
        t=n/RATE
        envelope=min(1,t/.012)*min(1,(DURATION-t)/(1.3 if FULL else .18))
        data.extend(struct.pack('<hh',*(int(max(-1,min(1,stem[ch][n]*gain*envelope))*32767) for ch in range(2))))
    dest=folder/f'{name}.wav'
    with wave.open(str(dest),'wb') as out:
        out.setnchannels(2)
        out.setsampwidth(2)
        out.setframerate(RATE)
        out.writeframes(data)
    print(f'{name}: {DURATION}s, peak {target_peak:.2f}, original synthesized source')
