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
DUR=EV['stop'];N=int((DUR+.5)*SR);vo=np.zeros(N);env={k:np.zeros(int(DUR*FPS)+2) for k in 'NWSL'}
for w,_,s,e,a in LN:
    i=int(s*SR);vo[i:i+len(a)]+=a
    for f in range(int(s*FPS),int(e*FPS)+1):
        j=int((f/FPS-s)*SR);q=a[max(0,j-800):max(1,j+800)];env[w][f]=max(env[w][f],min(1,np.sqrt((q**2).mean())/.16))
rs=np.random.RandomState(4);sfx=np.zeros(N);T=lambda d:np.arange(int(d*SR))/SR
def put(b,at,x,v=1.):
    i=int(at*SR)
    if i<0 or i>=N:return
    x=x[:N-i];b[i:i+len(x)]+=x*v
def sweep(f0,f1,d,dec=4,h=.3):
    k=T(d);f=f0*(f1/f0)**(k/d);p=2*np.pi*np.cumsum(f)/SR;return (np.sin(p)+h*np.sin(2*p))*np.exp(-dec*k/d)*np.minimum(1,k*200)
def bell(f,d=1.4): k=T(d);return sum(a*np.sin(2*np.pi*f*m*k)*np.exp(-k*r) for m,a,r in((1,1,3),(2.01,.5,5),(3.9,.25,9)))*np.minimum(1,k*500)
def noise(d,lo,hi):
    n=int(d*SR);F=np.fft.rfft(rs.randn(n));q=np.fft.rfftfreq(n,1/SR);F*=np.exp(-(q/hi)**2)*(1-np.exp(-(q/lo)**2));x=np.fft.irfft(F,n);return x/np.abs(x).max()
def boing(): k=T(.9);return np.sin(2*np.pi*(150*k+9*np.sin(2*np.pi*9*k)*np.exp(-3*k)/2))*np.exp(-4*k)*np.minimum(1,k*200)
def splash(): k=T(1.3);return noise(1.3,300,3500)*np.exp(-4*k)*np.minimum(1,k*60)
def tac(): k=T(.35);return np.sin(2*np.pi*190*k)*np.exp(-22*k)+.6*np.sin(2*np.pi*820*k)*np.exp(-45*k)+.3*noise(.35,500,4000)*np.exp(-60*k)
click=lambda:sweep(520,300,.09,5)
hop=lambda:sweep(260,620,.16,3,.1)
E=EV;p=lambda n,x,v,o=0:put(sfx,E[n]+o,x,v)
p('fall',sweep(1100,240,E['land']-E['fall'],1.2,.05),.07);p('boing',boing(),.5)
for n in('bump','tap','lp1','sp3','wp3'):p(n,click(),.35);p(n,hop(),.12,-.15)
p('ring',bell(1318),.3);p('ring',bell(1760),.25,.22);p('ring',sweep(300,900,.25,2),.18,.05)
for n in('splash','ssplash','wsplash'):
    p(n,splash(),.42)
    for i in range(6):p(n,sweep(500+rs.randint(400),1300,.1,3,0),.08,.4+i*.17)
for i in range(6):p('sp1',click(),.25,i*.24)
for i in range(4):p('wp1',click(),.25,i*.3);p('mash',click(),.28,i*.27)
p('sp2',click(),.35);p('sin',sweep(200,900,.7,1,.1),.1);p('srun',sweep(300,900,.5,1,.1),.09)
for i in range(7):p('sp1',tac(),.1,.3+i*.26)
p('fail',sweep(420,180,.6,2),.16);p('fail',tac(),.2,-.3)
for n in('tac1','tac2','tac3'):
    p(n,tac(),.6);[p(n,bell(f,.9),.09,.12+i*.09) for i,f in enumerate((784,988,1175,1568))]
for i in range(12):p('flies',bell(1200*2**(rs.choice([0,2,4,7,9,12])/12),.7),.05,.2+i*.13)
for n,f in zip(('a1','a2','a3','g1','g2','g3','b1','b2','b3'),(523,587,659)*3):p(n,bell(f,1.),.13 if n[0]!='g' else .26)
for i in range(3):p('stuck',sweep(130,170,.25,1,.6),.12,i*.3)
p('pop',sweep(200,1100,.12,2),.5);p('pop',tac(),.4);[p('pop',bell(f,1.2),.1,.1+i*.08) for i,f in enumerate((523,659,784,1047,1319))]
p('saettaz' if 'saettaz' in E else 'cross',sweep(300,800,.4,1,.1),.08)
# passi
for a,b,dt in((E['tobell'],E['tobell']+1.1,.22),(E['tofount'],E['tofount']+1.3,.22),(E['together']+.3,E['door']-.3,.3)):
    q=a
    while q<b:put(sfx,q,sweep(330,240,.05,4,0),.1);q+=dt
# musica: marimba e pizzicato, con un'atmosfera per ogni parte
mu=np.zeros(N);hz=lambda n:440*2**((n-69)/12)
def mar(n,d=.7):k=T(d);f=hz(n);return (np.sin(2*np.pi*f*k)*np.exp(-6*k)+.3*np.sin(2*np.pi*4*f*k)*np.exp(-22*k))*np.minimum(1,k*400)
def bas(n):k=T(.6);f=hz(n);return (np.sin(2*np.pi*f*k)+.35*np.sin(4*np.pi*f*k))*np.exp(-5*k)*np.minimum(1,k*200)
def pad(ns,d):k=T(d);return sum(np.sin(2*np.pi*hz(n)*k+.4*np.sin(2*np.pi*4.5*k)*.3)+.2*np.sin(4*np.pi*hz(n)*k) for n in ns)*np.minimum(1,k*1.5)*np.minimum(1,(d-k)*1.5)
mc={};
def M(n):
    if n not in mc:mc[n]=mar(n)
    return mc[n]
CH=[(60,64,67),(57,60,64),(65,69,72),(67,71,74)]
MEL=[76,None,79,76,72,None,74,None,72,None,76,72,69,None,None,None,77,None,81,77,72,None,74,76,79,None,74,None,71,None,None,None,
 76,None,79,84,79,None,76,None,72,74,76,None,69,None,72,None,77,76,74,None,81,None,79,77,79,None,83,None,79,None,None,None]
sp=60/112/2
def bouncy(a,b,v=1.,lead=1.):
    q=a;i=0
    while q<b-.05:
        c=CH[i//8%4];fo=min(1,(b-q)/.8)*v;tt=q+(sp*.14 if i%2 else 0)
        if i%4==0:put(mu,tt,bas(c[0]-24+(7 if i%8 else 0)),.3*fo)
        if i%4==2:[put(mu,tt,M(n),.07*fo) for n in c]
        m=MEL[i%64]
        if m and lead:put(mu,tt,M(m),.15*fo*lead);put(mu,tt,M(m+12),.035*fo*lead)
        if i%2:put(mu,tt,noise(.05,5000,12000)*np.exp(-T(.05)*80),.02*fo)
        q+=sp;i+=1
def soft(a,b,chs,v=.035):
    q=a;i=0
    while q<b-.3:
        d=min(3.4,b-q+.6);put(mu,q,pad(chs[i%len(chs)],d),v);[put(mu,q+.4*j,M(n+12),.06) for j,n in enumerate(chs[i%len(chs)])];q+=3;i+=1
bouncy(0,E['fall']);bouncy(E['land']+2.4,E['splash'],.8,.7);bouncy(E['splash']+1,E['sad']-.2,.9,.8)
soft(E['sad'],E['lgo'],[(57,60,64),(53,57,60),(60,64,67),(55,59,62)])
bouncy(E['tac1'],E['sp2'],.8);soft(E['fail']+.5,E['sp3'],[(60,64,67),(65,69,72),(57,60,64),(55,59,62)],.03)
bouncy(E['tac2'],E['wp3'],.8,.8);bouncy(E['tac3'],E['door']+.5);bouncy(E['pop'],E['bye']+.2,.9);bouncy(E['bye']+2.6,E['end']+1,.7);soft(E['end']+.6,DUR,[(60,64,67),(65,69,72),(60,64,67)],.04)
# abbassa la musica sotto le voci
a=np.abs(vo);w=int(.25*SR);cs=np.cumsum(np.r_[a,np.zeros(w)]);act=np.zeros(N)
act[:]=(cs[w:w+N]-np.r_[np.zeros(w),cs[:N-w]])/(2*w);d=1-.62*np.clip(act/.03,0,1)
cs=np.cumsum(np.r_[np.full(w,d[0]),d]);d=(cs[w:]-cs[:-w])/w
out=vo*1.15+sfx*.62+mu*.62*d[:N];e=int(1.2*SR);out[int(DUR*SR)-e:int(DUR*SR)]*=np.linspace(1,0,e);out=out[:int(DUR*SR)]
sf.write('mix.wav',np.tanh(out*1.1),SR)
json.dump({'dur':DUR,'ev':EV,'env':{k:[round(float(q),2) for q in v] for k,v in env.items()}},open('tl.json','w'))
def ts(s,c=','):return f"{int(s//3600):02}:{int(s//60%60):02}:{int(s%60):02}{c}{int(s%1*1000):03}"
open('sub.srt','w').write(''.join(f"{i+1}\n{ts(s)} --> {ts(e+.2)}\n{x.replace('Uolmuti','Wolmuti')}\n\n" for i,(w,x,s,e,_) in enumerate(LN)))
print(DUR);print(EV);print('picco',np.abs(out).max(),'voce rms',np.sqrt((vo[np.abs(vo)>.02]**2).mean()),'musica',np.sqrt(((mu*.62*d[:N])**2).mean()))
