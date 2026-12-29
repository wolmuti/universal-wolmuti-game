import json,numpy as np
from voices import *
SR=48000;FPS=30;t=0.;EV={};LN=[];prev=0
for x in S:
    if isinstance(x,str): EV[x[1:]]=round(t,3)
    elif isinstance(x,tuple):
        a=sf.read(key(x[0],x[1].lstrip('&')))[0];s=t
        if x[1][0]=='&': s=prev+.35
        prev=s;LN.append([x[0],x[1].lstrip('&'),round(s,3),round(s+len(a)/SR,3),a]);t=max(t,s+len(a)/SR)
    else: t+=x
DUR=EV['stop'];N=int((DUR+.5)*SR);vo=np.zeros(N);env={k:np.zeros(int(DUR*FPS)+2) for k in CAST}
for w,_,s,e,a in LN:
    i=int(s*SR);vo[i:i+len(a)]+=a
    for f in range(int(s*FPS),int(e*FPS)+1):
        j=int((f/FPS-s)*SR);q=a[max(0,j-800):max(1,j+800)];env[w][f]=max(env[w][f],min(1,np.sqrt((q**2).mean())/.16))
rs=np.random.RandomState(4);sfx=np.zeros(N);mu=np.zeros(N);E=EV
src=open('../film/mix.py').read();exec(src[src.index('T=lambda'):src.index('E=EV;p=lambda')])
def p(n,x,v,o=0):put(sfx,E[n]+o,x,v)
K=open('film.js').read()
clop=lambda:sweep(700,380,.05,4,.5)
def steps(a,b,dt,v):
    q=a
    while q<b:put(sfx,q,clop(),v*rs.uniform(.7,1));q+=dt
def thud(f=120):k=T(.3);return np.sin(2*np.pi*(f*k-90*k*k))*np.exp(-16*k)+.25*noise(.3,200,1800)*np.exp(-40*k)
def roll(a,d,n,v=.35):
    for i in range(n):put(sfx,a+d*(i/n)**.8,thud(150-3*i),v)
steps(E['pan']+.5,E['pan']+4,.42,.05);steps(E['pan']+4,E['pan']+5.6,.2,.07)
for i in range(8):put(sfx,E['legs']+.2+i*.36,thud(70),.6)
for a,n,dt in((E['try1']+.1,3,.55),(E['try2']+.1,2,.5)):
    for i in range(n):put(sfx,a+i*dt,hop(),.2);put(sfx,a+i*dt+dt*.7,thud(200),.2)
p('try1',sweep(500,300,.5,1),.07,1.75);roll(E['try1']+2.3,.9,5);roll(E['try2']+1.65,.8,4)
for i in(0,.7):p('try3',hop(),.15,.5+i);p('try3',thud(200),.2,1.1+i*.95)
steps(E['t1']-.4,E['t1']+2.6,.3,.16);steps(E['t2']-.4,E['t2']+2.6,.27,.16)
p('close',bell(1318,.9),.2,2.87);p('close',bell(1760,1),.18,3.0)
for i in range(9):p('build',tac() if i%2 else thud(240),.32,.1+i*.21)
p('stilt',sweep(300,900,.3,2),.2);q=E['stilt']+.4
while q<E['wob']:put(sfx,q,tac(),.24);q+=.36
def clap(a,b,v):
    q=a
    while q<b:put(sfx,q,noise(.05,900,4500)*np.exp(-T(.05)*70),v*rs.uniform(.4,1));q+=rs.exponential(.035)
clap(E['clap']-.9,E['wob']+1.6,.16)
for i in range(8):p('wob',sweep(300+rs.randint(200),260,.16,1,.9),.07,.2+i*.27)
def crack():k=T(.4);return noise(.4,800,7000)*np.exp(-22*k)+.7*np.sin(2*np.pi*240*k)*np.exp(-30*k)
p('crack',crack(),.7);p('crack',crack(),.5,.12);p('crack',sweep(900,250,.6,1,.1),.13,.25);roll(E['crack']+.85,3.1,17,.42)
for i in range(4):p('crack',tac(),.25,.95+i*.13)
steps(E['hide']+.1,E['hide']+2.2,.27,.06)
for n,f in(('cave',520),('e1',980),('e2',700),('e3',360)):p(n,sweep(f,f*1.5,.09,3,.1),.16,.5 if n=='cave' else 0)
p('light',click(),.4);p('light',noise(.4,400,3000)*np.exp(-T(.4)*9),.15);p('idea',bell(1568,1.6),.12,.1)
for i in range(14):p('planks',tac(),.55 if i%2==0 else .42,i*.34+.12);p('planks',thud(170),.25,i*.34+.14)
p('slip',sweep(300,600,1.2,.5,.1),.05);p('slip',sweep(900,300,.8,1,.1),.13,1.4);p('slip',thud(),.35,2.2)
p('moon',sweep(400,1500,1.4,.6,.05),.08,.9)
for i in range(16):p('moon',bell(1200*2**(rs.choice([0,2,4,7,9,12])/12),.6),.04,.9+i*.2)
for i in range(5):p('pull',sweep(150,210,.3,1,.9),.13,.4+i*.6);p('pull',noise(.3,300,1500)*np.exp(-T(.3)*8),.08,.45+i*.6)
def cric(a,b,v):
    q=a
    while q<b:
        for j in range(3):put(sfx,q+j*.06,np.sin(2*np.pi*4300*T(.04))*np.hanning(len(T(.04))),v)
        q+=rs.uniform(.55,.9)
cric(E['night'],E['planks'],.03);cric(E['sit']+2.2,E['sleep']+2.4,.05)
for i in range(3):p('sleep',noise(.9,80,500)*np.hanning(len(T(.9))),.09,.4+i*1.4)
for i in range(9):put(sfx,E['sleep']+2.8+i*.42+rs.uniform(0,.2),sweep(2400+rs.randint(900),3300,.09,1,0),.04)
steps(E['dawn'],E['dawn']+1.3,.24,.16);p('trip',sweep(300,900,.3,2),.2);p('trip',thud(90),.6,.4)
k=T(4.8);v=np.sin(np.pi*np.clip(k/4.8,0,1));put(sfx,E['go'],noise(4.8,150,2600)*v,.2)
for i in range(46):put(sfx,E['go']+.3+4.2*(i/46),clop(),.1*np.sin(np.pi*(i+1)/47))
def scream(f0,f1,d):
    k=T(d);f=f0+(f1-f0)*(k/d)+10*np.sin(2*np.pi*6.5*k);ph=2*np.pi*np.cumsum(f)/SR;x=sum(np.sin(m*ph)*a for m,a in((1,1),(2,.55),(3,.5),(4,.18)));return x*np.minimum(1,k*12)*np.minimum(1,(d-k)*7)
p('go',scream(560,700,.9),.06,.2);p('go',scream(640,520,.8),.05,1.0)
for i,(a,b) in enumerate(((520,820),(620,980),(760,1180),(560,900))):p('go',scream(a,b,.75),.055,2.3+i*.45)
p('go',thud(80),.6,4.7);p('again',boing(),.18,.1)
clap(E['top']+1.6,E['top']+3,.08);clap(E['party'],E['ride'],.1)
for n,o in(('top',1.6),('party',.2)):[p(n,bell(f,1.2),.1,o+i*.08) for i,f in enumerate((523,659,784,1047,1319))]
# --- musica: il valzer della giostra torna in tre forme: lontano, triste, pieno
exec(src[src.index("hz=lambda"):src.index("CH=[(")]);mc={}
WZ=[(76,79,76),(72,None,67),(77,81,77),(74,None,None),(79,83,79),(77,74,71),(72,76,79),(84,None,None),(81,84,81),(77,None,81),(79,76,72),(76,None,None),(74,77,81),(79,77,74),(72,None,76),(72,None,None)]
WC=[(48,60,64,67),(48,60,64,67),(53,60,65,69),(50,62,65,69),(55,62,65,71),(55,62,65,71),(48,60,64,67),(48,60,64,67),(53,60,65,69),(53,60,65,69),(48,60,64,67),(57,60,64,69),(50,62,65,69),(55,62,65,71),(48,60,64,67),(48,60,64,67)]
def organ(n,d):k=T(d);f=hz(n);v=1+.004*np.sin(2*np.pi*6*k);return (np.sin(2*np.pi*f*k*1)+.5*np.sin(4*np.pi*f*k)+.3*np.sin(6*np.pi*f*k)+.2*np.sin(8*np.pi*f*k))*np.minimum(1,k*60)*np.minimum(1,(d-k)*18)
def box_(n,d=1.6):k=T(d);f=hz(n);return (np.sin(2*np.pi*f*k)+.4*np.sin(2*np.pi*3*f*k)*np.exp(-8*k)+.15*np.sin(2*np.pi*6.1*f*k)*np.exp(-20*k))*np.exp(-2.6*k)*np.minimum(1,k*400)
def waltz(a,b,bpm,st,v,tr=0,slow=0):
    q=a;i=0;sp=60/bpm
    while q<b-.1:
        fo=min(1,(b-q)/1.2,(q-a)/.6+.4)*v;c=WC[i//3%16];m=WZ[i//3%16][i%3]
        if st=='o':
            if m:put(mu,q,organ(m+tr,sp*.9),.055*fo);put(mu,q,mar(m+12+tr),.06*fo)
            if i%3==0:put(mu,q,bas(c[0]-12+tr),.3*fo)
            else:[put(mu,q,organ(n+tr,sp*.35),.02*fo) for n in c[1:]]
        else:
            if m:put(mu,q,box_(m+tr),.13*fo)
            if i%3==0:put(mu,q,box_(c[0]+tr),.09*fo)
            elif i%3==2:put(mu,q,box_(c[2]+tr),.05*fo)
        q+=sp;sp*=1+slow;i+=1
MEL=[76,None,79,76,72,None,74,None,72,None,76,72,69,None,None,None,77,None,81,77,72,None,74,76,79,None,74,None,71,None,None,None]
CH=[(60,64,67),(57,60,64),(65,69,72),(67,71,74)]
def bouncy(a,b,sp,v=1.,lead=1.,tr=0,perc=1):
    q=a;i=0
    while q<b-.05:
        c=CH[i//8%4];fo=min(1,(b-q)/.6)*v
        if i%4==0:put(mu,q,bas(c[0]-24+(7 if i%8 else 0)+tr),.32*fo)
        if i%4==2:[put(mu,q,mar(n+tr),.07*fo) for n in c]
        m=MEL[i%32]
        if m and lead:put(mu,q,mar(m+tr),.15*fo*lead);put(mu,q,mar(m+12+tr),.04*fo*lead)
        if perc and i%2:put(mu,q,noise(.05,5000,12000)*np.exp(-T(.05)*80),.03*fo)
        q+=sp;i+=1
waltz(0,E['pan'],168,'o',.9);waltz(E['pan'],E['legs'],168,'o',.7)
bouncy(E['legs']+2.9,E['tut'],.25,.75);
waltz(E['tut']+.6,E['close']+2.8,92,'b',.8,-3);bouncy(E['close']+2.9,E['stilt'],.17,.8,0,2)
bouncy(E['stilt'],E['wob']+.9,.18*1.25,1.,1,2)
waltz(E['hush']+.3,E['cave'],80,'b',.9,-3,.004)
def pad(ns,d):k=T(d);return sum(np.sin(2*np.pi*hz(n)*k)+.2*np.sin(4*np.pi*hz(n)*k) for n in ns)*np.minimum(1,k*1.2)*np.minimum(1,(d-k)*1.2)
put(mu,E['light']+.1,pad((48,55,60,64),4),.035);put(mu,E['light']+3.6,pad((53,57,60,65),4),.035);put(mu,E['light']+7,pad((55,59,62,67),4.4),.04)
waltz(E['light']+.5,E['idea']+.6,104,'b',.55)
bouncy(E['planks'],E['slip']+.05,.17,1.05,1,-3);bouncy(E['slip']+2.4,E['moon']+.9,.17,.5,0,-3)
waltz(E['moon']+.9,E['pull'],150,'b',.9);bouncy(E['pull'],E['sit'],.15,.95,.6,-1)
waltz(E['sleep']-.6,E['dawn'],84,'b',.75)
bouncy(E['dawn'],E['trip'],.24,.45,0,-5,0);waltz(E['go']+1.0,E['again'],196,'o',1.05,2)
waltz(E['again']+1.4,E['ride']+.3,184,'o',1.15,2);waltz(E['ride']+.3,E['end'],150,'o',.5);waltz(E['end']+.2,DUR,120,'b',.9)
a=np.abs(vo);w=int(.25*SR);cs=np.cumsum(np.r_[a,np.zeros(w)]);act=(cs[w:w+N]-np.r_[np.zeros(w),cs[:N-w]])/(2*w);d=1-.6*np.clip(act/.03,0,1);cs=np.cumsum(np.r_[np.full(w,d[0]),d]);d=(cs[w:]-cs[:-w])/w
out=vo*1.2+sfx*.6+mu*.7*d[:N];e=int(1.2*SR);out[int(DUR*SR)-e:int(DUR*SR)]*=np.linspace(1,0,e);out=out[:int(DUR*SR)]
sf.write('mix.wav',np.tanh(out*1.1),SR)
json.dump({'dur':DUR,'ev':EV,'env':{k:[round(float(q),2) for q in v] for k,v in env.items()}},open('tl.json','w'))
exec(src[src.index('def ts('):src.index('print(DUR)')])
r=lambda x:round(float(np.sqrt((x**2).mean())),4)
for n in E:
    i=int(E[n]*SR);print(n,r(vo[i:i+SR*2]),r(sfx[i:i+SR*2]*.6),r(mu[i:i+SR*2]*.7),end=' | ')
