# Pista instrumental original, sintetizada con numpy (sin samples ni derechos):
# afro house, 120 BPM, La menor. Motivo: timbre de telefono generico de dos tonos (no es el de WhatsApp).
# 30,0 s exactos. Golpes de texto sobre el compas: 0/0,5/1/1,5 (llamadas), 3,0 (sello), 21,9 (sello), 25/25,5/26/26,5 (placa).
# Uso: python3 musica_afro.py salida.wav
import sys, wave
import numpy as np
R=44100; DUR=30.0; N=int(R*DUR); BT=0.5; TAU=2*np.pi
rng=np.random.default_rng(1201)
L=np.zeros(N); Rt=np.zeros(N)
def put(t0,x,gl=1.0,gr=1.0):
    i0=int(round(t0*R)); i1=min(N,i0+len(x))
    if i0>=N or i1<=0: return
    L[i0:i1]+=x[:i1-i0]*gl; Rt[i0:i1]+=x[:i1-i0]*gr
def tt(d): return np.arange(int(d*R))/R
def kick(a=1.0):
    t=tt(.38); f=45+110*np.exp(-t/.035); ph=TAU*np.cumsum(f)/R
    return a*(np.sin(ph)*np.exp(-t/.16)+.25*np.exp(-t/.004)*rng.uniform(-1,1,len(t)))
def shaker(a=.12):
    t=tt(.07); n=rng.uniform(-1,1,len(t)); n=np.diff(np.concatenate([[0],n]))
    return a*n*np.exp(-t/.018)
def conga(f,a=.35):
    t=tt(.25); ph=TAU*np.cumsum(f*(1+.6*np.exp(-t/.01)))/R
    return a*np.sin(ph)*np.exp(-t/.07)
def clap(a=.25):
    t=tt(.2); n=rng.uniform(-1,1,len(t))
    env=np.exp(-t/.05)*(1+.8*((t<.01)|((t>.012)&(t<.02))))
    return a*np.diff(np.concatenate([[0],n]))*env
def pluck(f,a=.18,d=.35):
    t=tt(d); s=np.sin(TAU*f*t)+.5*np.sin(TAU*2*f*t)*np.exp(-t/.05)+.25*np.sin(TAU*4.01*f*t)*np.exp(-t/.02)
    return a*s*np.exp(-t/.11)
def bass(f,d,a=.42):
    t=tt(d); s=np.sin(TAU*f*t)+.3*np.sin(TAU*2*f*t)
    env=np.minimum(1,t/.01)*np.exp(-t/.5)
    return a*s*env
def ring(a=.32):
    # timbre generico: dos tonos alternados rapido (no es el de WhatsApp)
    t=tt(.42); f=np.where((t*25).astype(int)%2==0,1320,1660)
    ph=TAU*np.cumsum(f)/R; env=np.minimum(1,t/.005)*np.where(t<.36,1,np.maximum(0,(.42-t)/.06))
    return a*np.sin(ph)*env*.6
def boom(a=.9):
    t=tt(2.0); f=32+140*np.exp(-t/.05); ph=TAU*np.cumsum(f)/R
    n=np.convolve(rng.uniform(-1,1,len(t)),np.ones(30)/30,'same')
    return a*(np.sin(ph)*np.exp(-t/.6)+.7*n*np.exp(-t/.25))
def riser(d,a=.4):
    t=tt(d); u=t/d; n=rng.uniform(-1,1,len(t))
    k=np.maximum(1,(40*(1-u)).astype(int)); out=np.zeros_like(n); acc=0.0
    lp=np.zeros_like(n); c=.02+.6*u*u
    for i in range(len(n)): acc+=c[i]*(n[i]-acc); lp[i]=acc
    return a*u**2*lp
# acordes Am - F - C - G, un acorde por compas (2 s)
CH=[(220.0,261.63,329.63),(174.61,220.0,261.63),(196.0,261.63,329.63),(196.0,246.94,293.66)]
BS=[55.0,43.65,65.41,49.0]
def sect(t):
    if t<3.0: return 'intro'
    if 11.2<=t<16.7: return 'break'
    if 21.3<=t<22.0: return 'pre'
    return 'full'
steps=int(DUR/(BT/4))
for s in range(steps):
    t=s*BT/4; b=s//4; sub=s%4; bar=int(t//2); sec=sect(t)
    if t>=29.75: break
    if sub==0:
        if sec=='full' or (sec=='intro' and b>=2) or (sec=='break' and b%2==0):
            put(t,kick(.95 if sec=='full' else .6))
    if sec in('full','break','intro'):
        put(t,shaker(.10 if sub%2 else .06),.8,1.0)
    if sec=='full':
        if b%2==1 and sub==0: put(t,clap(.22),1.0,.8)
        pat={(0,3):300,(1,2):220,(2,1):300,(3,2):260,(3,3):220}
        if (b%4,sub) in pat: put(t,conga(pat[(b%4,sub)],.28),.7,1.0)
        # bajo sincopado
        if sub in(2,) or (sub==0 and b%4==0):
            put(t,bass(BS[bar%4],.42))
    if sec in('full','break') and sub in(0,3) and (b%2==0 or sub==3):
        c=CH[bar%4]; n=c[(s//3)%3]*2
        put(t,pluck(n,.10 if sec=='break' else .13),1.0 if s%2 else .7,.7 if s%2 else 1.0)
# pads suaves en el break (lectura de Vera)
t=tt(16.7-11.2); pad=np.zeros(len(t))
for k,c in enumerate([CH[1],CH[2],CH[3]]):
    pass
for i,c in enumerate(CH):
    seg=(t>=i*2)&(t<i*2+2)
    for f in c: pad+=np.where(seg,np.sin(TAU*f*t),0)
pad*=.04*np.minimum(1,t/.8)*np.minimum(1,(5.5-t)/.6)
put(11.2,pad)
# llamadas del gancho
for x in (0.0,0.5,1.0,1.5): put(x,ring(.34))
# risers y golpes de los sellos
put(5.0,riser(1.0,.35)); put(20.3,riser(1.65,.42))
put(3.0,boom(.85)); put(21.9,boom(.95))
for x in (25.0,25.5,26.0,26.5): put(x,conga(380,.3))
put(29.5,boom(.5))
# fade final corto y mezcla
fade=np.ones(N); nf=int(.25*R); fade[-nf:]=np.linspace(1,0,nf)
L*=fade; Rt*=fade
rms=np.sqrt(np.mean((L**2+Rt**2)/2)); g=10**(-16/20)/rms
pk=max(np.abs(L).max(),np.abs(Rt).max())*g
if pk>10**(-1.5/20): g*=10**(-1.5/20)/pk
st=(np.clip(np.stack([L,Rt],1)*g,-1,1)*32767).astype('<i2')
w=wave.open(sys.argv[1],'wb'); w.setnchannels(2); w.setsampwidth(2); w.setframerate(R); w.writeframes(st.tobytes()); w.close()
