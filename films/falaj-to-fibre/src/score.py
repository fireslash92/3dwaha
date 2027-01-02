"""Original score and sound effects, synthesised from scratch. 96 bpm, D Hijaz, 28 bars = 70 s."""
import numpy as np, subprocess, os
from scipy.signal import butter, sosfilt, fftconvolve
SR=48000; D=70; N=SR*D; rg=np.random.default_rng(4); L=np.zeros(N+SR*4); R=L.copy()
def add(x,t,g=1,pan=0):
    i=int(t*SR); x=x[:max(0,len(L)-i)]; a=(pan+1)*np.pi/4
    L[i:i+len(x)]+=x*g*np.cos(a)*1.3; R[i:i+len(x)]+=x*g*np.sin(a)*1.3
def filt(x,f,k,o=2): return sosfilt(butter(o,f,k,fs=SR,output='sos'),x)
hz=lambda m:440*2**((m-69)/12)
def pluck(m,d=1.6,b=.55):   # Karplus-Strong, doubled like an oud course
    out=0
    for det in(0,.06):
        p=SR/hz(m+det); n=int(p); buf=filt(rg.uniform(-1,1,n*3),min(6000,hz(m)*14),'low')[-n:]; y=np.zeros(int(d*SR)); y[:n]=buf
        for i in range(n,len(y),n-1):
            e=min(len(y),i+n-1); s=y[i-n:e-n]; s2=y[i-n+1:e-n+1]; y[i:e]=.996*(b*s+(1-b)*s2)[:e-i]
        out=out+y
    t=np.arange(len(out))/SR; return out*np.minimum(1,(d-t)*12)*.5
def pad(ms,d):
    t=np.arange(int(d*SR))/SR; o=0
    for m in ms:
        for k,a in((1,1),(2,.35),(3,.12)): o=o+a*np.sin(2*np.pi*hz(m)*k*t*(1+.0015*(k-2))+rg.uniform(0,6))
    return o*np.minimum(1,t/.9)*np.minimum(1,(d-t)/1.1)/len(ms)
def bass(m,d): t=np.arange(int(d*SR))/SR; return np.tanh(1.5*np.sin(2*np.pi*hz(m)*t))*np.minimum(1,t/.01)*np.exp(-t*1.6)
def dum(): t=np.arange(int(.5*SR))/SR; return np.sin(2*np.pi*(62*t+2.6*(1-np.exp(-t*26))))*np.exp(-t*9)
def tek(): t=np.arange(int(.12*SR))/SR; return filt(rg.normal(0,1,len(t)),[1800,6500],'band')*np.exp(-t*55)
def shk(): t=np.arange(int(.07*SR))/SR; return filt(rg.normal(0,1,len(t)),7000,'high')*np.exp(-t*60)
def whoosh(d=1.1,lo=250,hi=3000):
    x=rg.normal(0,1,int(d*SR)); u=np.linspace(0,1,len(x)); return (filt(x,[lo,hi],'band'))*np.sin(np.pi*u)**2.2
def thud(): t=np.arange(int(.9*SR))/SR; return np.sin(2*np.pi*(44*t+3*(1-np.exp(-t*18))))*np.exp(-t*5)+.25*filt(rg.normal(0,1,len(t)),900,'low')*np.exp(-t*14)
def bell(m,d=1.2): t=np.arange(int(d*SR))/SR; return (np.sin(2*np.pi*hz(m)*t)+.4*np.sin(2*np.pi*hz(m)*2.76*t)*np.exp(-t*8))*np.exp(-t*5)
beat=.625; bar=4*beat
# harmony: Dm-ish drone with Hijaz colour (D Eb F# G A Bb C)
prog=[(38,[50,57,62]),(38,[50,57,62]),(43,[50,55,58]),(39,[51,55,58])]
mel=[[(0,74),(.75,75),(1.5,78),(2.5,75),(3,74)],[(0,69),(1,70),(1.5,69),(2.5,67),(3,66)],[(0,67),(.75,70),(1.5,74),(2.5,72),(3,70)],[(0,75),(1,74),(1.5,72),(2.5,70),(3,69)]]
for b in range(28):
    t=b*bar; r,ch=prog[b%4]; full=8<=b<24; end=b>=24
    if end: r,ch=[(38,[50,57,62,66]),(43,[50,55,62,67]),(39,[51,58,63,67]),(38,[50,57,62,66])][b-24]
    add(pad(ch,bar+1),t,.10 if not end else .15,-.2); add(pad([c+12 for c in ch],bar+1),t,.035,.35)
    if b>=3: add(bass(r,1.2),t,.24); 
    if full: add(bass(r,.6),t+2.5*beat,.19)
    for o,m in mel[b%4]:
        if b==0 and o<1.5: continue
        if b==27 and o>0: continue
        add(pluck(m-(12 if b<3 else 0)),t+o*beat,.34 if b<8 or end else .26,-.25+.1*o)
    if 6<=b<27:
        for o,f in((0,dum),(1,tek),(1.5,tek),(2,dum),(3,tek)): add(f(),t+o*beat,(.42 if f is dum else .10)*(1 if full else .7),0 if f is dum else .3)
    if full:
        for k in range(16):add(shk(),t+k*beat/4,.035 if k%4 else .06,.5)
    if 6<=b<26:   # data arpeggio arrives with the second network
        ar=ch+[ch[0]+12]
        for k in range(8): add(bell(ar[k%4]+24,.5),t+k*beat/2,.035+.02*end,(-1)**k*.55)
# water, loud at the spring, gone by the turn
w=filt(rg.normal(0,1,N),[500,5200],'band'); w*=1+.35*filt(rg.normal(0,1,N),5,'low')*60/1.0*.2
env=np.interp(np.arange(N)/SR,[0,.25,4,9,15,19,70],[0,.13,.10,.045,.03,0,0]); add(w*env,0,1)
for k in range(46):
    t0=rg.uniform(.2,15); q=np.arange(int(.09*SR))/SR; f=rg.uniform(700,1700); add(np.sin(2*np.pi*(f*q+f*3*q*q))*np.exp(-q*45),t0,.05*(1-t0/18),rg.uniform(-.7,.7))
# hits tied to picture
for t,g in((8.45,.4),(20.95,.38),(31.05,.4),(38.65,.4),(45.65,.3),(46.55,.34),(47.9,.5),(54.05,.45)): add(thud(),t,g)
for t in(7.6,15.2,19.9,29.7,37.2,44.8,52.2): add(whoosh(),t,.13,.2)
add(whoosh(3.2,120,2200),15.4,.2); add(whoosh(4.2,80,1800),58.9,.34)
for k in range(70): add(shk(),21.9+5*k/70,.07,-.6+1.2*k/70)
for k in range(24): add(bell(86+[0,2,4,7][k%4],.25),22.1+k*.2,.03,-.5+k/24)
f=np.interp(np.arange(int(2.6*SR))/SR,[0,2.6],[500,1500]); x=rg.normal(0,1,len(f)); u=np.linspace(0,1,len(x)); add(filt(x,[500,2600],'band')*np.minimum(1,u*10)*np.minimum(1,(1-u)*8),32.3,.07)
for k in range(10): add(bell([86,90,93][k%3],.7),38.9+k*1.087,.085,.1)
for k in range(9): add(bell([74,78,81,86][k%4]+k//4*3,.9),54.65+k*.2,.07,-.4+.1*k)
for k,t in enumerate((62.9,63.8,64.7,65.6)): add(bell(74+[0,4,7,12][k],1.8),t,.12,-.3+.2*k)
add(thud(),63.4,.42)
# room
n=int(2.2*SR); ir=lambda:filt(rg.normal(0,1,n),4200,'low')*np.exp(-np.arange(n)/SR*2.9)
def room(x): y=fftconvolve(x,ir())[:len(x)]; return y/np.sqrt(np.mean(y**2))*np.sqrt(np.mean(x**2))*.33
x=np.stack([L+room(L),R+room(R)])[:,:N]; x=np.tanh(x/np.percentile(abs(x),99.8)*.9); x*=np.interp(np.arange(N)/SR,[0,.1,67.6,70],[0,1,1,0])
here=os.path.join(os.path.dirname(os.path.abspath(__file__)),'..','score.m4a')
subprocess.run(['ffmpeg','-y','-loglevel','error','-f','f32le','-ar',str(SR),'-ac','2','-i','-','-af','loudnorm=I=-14:TP=-1.2:LRA=9','-ar','48000','-c:a','aac','-b:a','192k',here],input=x.T.astype('<f4').tobytes(),check=True)
