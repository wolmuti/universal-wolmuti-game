const W0=1920,H0=1080,cv=document.getElementById('c'),G0=cv.getContext('2d'),LY=document.createElement('canvas'),INK='#0b1f3a';LY.width=W0;LY.height=H0;const GL=LY.getContext('2d');let G=G0,now=0,E,ENV;
const circ=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.fill()},oval=(g,x,y,a,b,c,rot=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,rot,0,7);g.fill()},
box=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()},line=(g,w,col,p)=>{g.lineWidth=w;g.strokeStyle=col;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=x=>{x=cl(x);return x*x*(3-2*x)},P=(t,a,d)=>cl((t-a)/d),back=x=>{x=cl(x)-1;return 1+2.7*x*x*x+1.7*x*x};
const K=(t,k)=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0]){const u=(t-k[i-1][0])/(k[i][0]-k[i-1][0]);return k[i-1][1]+(k[i][1]-k[i-1][1])*(k[i][2]==='l'?u:k[i][2]==='i'?u*u:ss(u))}return k[k.length-1][1]};
const hop=(t,a,b,h)=>t>a&&t<b?-h*4*((t-a)/(b-a))*(1-(t-a)/(b-a)):0;
const env=(w,t)=>(ENV[w]||[])[Math.round(t*30)]||0;const rnd=s=>{let a=s*7919+13;return()=>{a=(a*16807)%2147483647;return a/2147483647}};
/*GAME*/
function hare(x,y,s,o={}){const g=G,e=o.ear||0,T=now,rn=o.run?Math.sin(o.run*22):0,tk=o.talk||0,f=o.face||1;
 g.save();g.translate(x,y);g.scale(s*f,s);if(o.rot)g.rotate(o.rot);if(o.sq)g.scale(1+o.sq,1-o.sq);g.lineCap=g.lineJoin='round';const C='#c98a5b',D='#a86d43',B='#ffe9d2';
 circ(g,-.27,-.27,.1,B);
 for(const q of[-1,1]){const k=o.run?rn*q:0;oval(g,q*.13+k*.16,-.045-Math.max(0,k)*.1,.16,.065,q<0?D:C,-k*.3)}
 oval(g,0,-.33,.235,.28,C);oval(g,.06,-.29,.14,.2,B);
 for(const q of[-1,1]){g.save();g.translate(-.02+q*.1,-1.0);g.rotate(q*(.16+e*1.75)-.12*(o.run?1:0)-(o.run?.55:0)+Math.sin(T*3+q)*.04);oval(g,0,-.27,.085,.3,q<0?D:C);oval(g,0,-.26,.045,.21,'#ffb3b8');g.restore()}
 circ(g,.02,-.8,.285,C);oval(g,.1,-.7,.17,.125,B);
 const bl=(T%3.1)<.11||o.joy;for(const q of[-1,1]){const ex=.07+q*.125,ey=-.87;if(bl){g.lineWidth=.035;g.strokeStyle=INK;g.beginPath();o.joy?g.arc(ex,ey+.03,.06,3.4,6.0):g.arc(ex,ey-.02,.06,.3,2.8);g.stroke();continue}circ(g,ex,ey,.083,'#fff');circ(g,ex+(o.lx||.02),ey+.008+(o.ly||0),.05,INK);circ(g,ex+(o.lx||.02)-.015,ey-.012,.017,'#fff')}
 if(e>.4)for(const q of[-1,1])line(g,.03,D,[[.07+q*.2,-.98+.03],[.07+q*.06,-1.01]]);
 oval(g,.115,-.755,.045,.032,'#e8415f');if(tk>.12){oval(g,.115,-.665,.05+.02*tk,.02+.07*tk,'#7b1e36');box(g,.09,-.69,.05,.032,.008,'#fff')}else{g.lineWidth=.022;g.strokeStyle=INK;g.beginPath();e>.4?g.arc(.115,-.64,.045,3.5,5.9):g.arc(.115,-.7,.05,.3,2.8);g.stroke()}
 g.globalAlpha=.4;circ(g,-.1,-.75,.05,'#ff5c7f');circ(g,.27,-.75,.035,'#ff5c7f');g.globalAlpha=1;
 g.fillStyle='#e8415f';g.beginPath();g.roundRect(-.2,-.57,.42,.1,.05);g.fill();const fl=Math.sin(T*(o.run?20:4))*.05;g.beginPath();g.moveTo(-.15,-.55);g.quadraticCurveTo(-.33,-.6+fl,-(o.run?.6:.36),-.46+fl);g.lineTo(-(o.run?.55:.4),-.34+fl);g.quadraticCurveTo(-.28,-.44,-.13,-.47);g.fill();
 g.fillStyle='#ffd23f';g.beginPath();[[.07,-.44],[-.03,-.28],[.05,-.28],[.0,-.13],[.14,-.33],[.06,-.33],[.13,-.44]].forEach(([a,b],i)=>i?g.lineTo(a,b):g.moveTo(a,b));g.fill();g.restore()}
function snail(x,y,s,o={}){const g=G,T=now,tk=o.talk||0,l=o.lean||0,w=Math.sin((o.crawl||0)*7)*.03,M='#7fd6b5',MD='#58b896';
 g.save();g.translate(x,y);g.scale(s*(o.face||1),s);if(o.rot)g.rotate(o.rot);g.lineCap=g.lineJoin='round';
 const hx=.52+l*.22+w,hy=-.52+l*.2;
 g.fillStyle=M;g.beginPath();g.moveTo(-.72-w,0);g.quadraticCurveTo(-.45,-.2,-.1,-.2);g.quadraticCurveTo(.3,-.2,hx-.15,hy);g.lineTo(hx+.16,hy+.05);g.quadraticCurveTo(hx+.12,-.05,.42,0);g.closePath();g.fill();g.lineWidth=.04;g.strokeStyle=MD;g.beginPath();g.moveTo(-.68-w,-.01);g.lineTo(.42,-.01);g.stroke();
 g.save();g.translate(-.12,-.5);g.rotate(w);circ(g,0,0,.42,'#9b5de5');circ(g,.05,.05,.36,'#b57bf0');g.lineWidth=.06;g.strokeStyle='#7a3fc4';g.beginPath();for(let a=0;a<15;a+=.2){const r=.025*a;g[a?'lineTo':'moveTo'](Math.cos(a)*r+.02,Math.sin(a)*r+.02)}g.stroke();g.globalAlpha=.5;oval(g,-.2,-.24,.1,.05,'#fff',-.7);g.restore();
 for(const q of[-1,1]){const ex=hx+q*.14,ey=hy-.38+Math.sin(T*2+q)*.012;line(g,.055,M,[[hx+q*.06,hy-.1],[ex,ey]]);circ(g,ex,ey,.105,'#fff');if(o.joy||(T%4.1)<.12){g.lineWidth=.035;g.strokeStyle=INK;g.beginPath();o.joy?g.arc(ex,ey+.02,.055,3.4,6):g.arc(ex,ey-.02,.055,.3,2.8);g.stroke()}else{circ(g,ex+(o.lx??.03),ey+(o.ly||0),.055,INK);circ(g,ex+(o.lx??.03)-.018,ey-.02,.018,'#fff')}g.lineWidth=.032;g.strokeStyle='#ff9f1c';g.beginPath();g.arc(ex,ey,.12,0,7);g.stroke()}
 circ(g,hx,hy,.21,M);g.globalAlpha=.45;circ(g,hx-.11,hy+.05,.045,'#ff5c7f');circ(g,hx+.15,hy+.05,.04,'#ff5c7f');g.globalAlpha=1;
 if(tk>.12){oval(g,hx+.03,hy+.07,.06,.015+.065*tk,'#7b1e36')}else{g.lineWidth=.028;g.strokeStyle=INK;g.beginPath();g.arc(hx+.03,hy+.02,.07,.35,2.8);g.stroke()}g.restore()}
function txt(s,x,y,sz,c,al='center',st){G.save();G.translate(x,y);G.scale(sz/100,sz/100);G.font='700 100px Fredoka';G.textAlign=al;G.textBaseline='middle';if(st){G.lineJoin='round';G.lineWidth=st;G.strokeStyle=INK;G.strokeText(s,0,0)}G.fillStyle=c;G.fillText(s,0,0);G.restore()}
function conf(t,a,x,y,n=90){const r=rnd(77),C=['#e8415f','#ffd23f','#5bb8ff','#9b5de5','#58c6a5'];for(let i=0;i<n;i++){const an=-Math.PI*r(),v=500+r()*900,d=t-a,w=r()*9;if(d<0||d>3.2)continue;const dr=Math.exp(-1.4*d);G.save();G.translate(x+Math.cos(an)*v*(1-dr)/1.4,y+Math.sin(an)*v*(1-dr)/1.4+170*d*d);G.rotate(w+d*5);G.scale(1,Math.cos(d*9+w));G.globalAlpha=cl(3.2-d);box(G,-11,-7,22,14,3,C[i%5]);G.restore()}}
function flow(x,y,s,c){line(G,.04*s,'#2f8f5b',[[x,y],[x,y-.3*s]]);for(let i=0;i<5;i++)circ(G,x+Math.cos(i*1.257)*.09*s,y-.32*s+Math.sin(i*1.257)*.09*s,.065*s,c);circ(G,x,y-.32*s,.05*s,'#ffb02e')}
const X0=600,SW=150,SH=80,NS=14,GY=900,TOPX=2700,TY=-220,mixc=(a,b,k)=>'#'+[1,3,5].map(i=>Math.round(parseInt(a.slice(i,i+2),16)*(1-k)+parseInt(b.slice(i,i+2),16)*k).toString(16).padStart(2,'0')).join('');
const surf=x=>x<X0?GY:x>=TOPX?TY:GY-SH*(Math.floor((x-X0)/SW)+1),avg=(x,r,n=7)=>{let s=0;for(let i=0;i<n;i++)s+=surf(x-r+2*r*i/(n-1));return s/n};
const RX=u=>450+2100*u,RY=u=>900-1120*u,RA=-Math.atan(1120/2100);
const shad=(x,y,w)=>oval(G,x,y,w,w*.2,'#0b1f3a2b');
const wol=(x,gy,r,o={})=>wolmuti(G,x,gy-1.28*r,r,{time:now,...o});
// ---- persone ----
const WHO={A:{c:'#4fae7b',d:'#3a8f62',s:'#ffd23f'},D:{c:'#f0628e',d:'#cf4574',s:'#fff'},F:{c:'#ff9f45',d:'#de7f28',s:'#9b5de5'},H:{c:'#9b7bea',d:'#7c5bd0',s:'#ffd23f'},N:{c:'#b9a7c9',d:'#9b88ad',s:'#5bb8ff'},B:{c:'#ffc93c',d:'#e3a91d',s:'#e8415f'},I:{c:'#2fb5c4',d:'#1f93a1',s:'#ffd23f'},J:{c:'#a6c93b',d:'#86a728',s:'#e8415f'},K:{c:'#e39ad0',d:'#c277b0',s:'#5bb8ff'},Q:{c:'#5b8def',d:'#416fcb',s:'#fff'},C:{c:'#ef6a52',d:'#cc4a35',s:'#fff'}};
function body(x,y,s,w,o={}){const g=G,c=WHO[w],tk=o.talk??env(w,now),f=o.face||1,md=o.mood||'ok',lx=(o.look||[.3,.1])[0],ly=(o.look||[.3,.1])[1];
 g.save();g.translate(x,y);g.scale(s*f,s);g.rotate((o.rot||0));if(o.sq)g.scale(1+o.sq,1-o.sq);g.lineCap=g.lineJoin='round';
 const arm=(q,hx,hy)=>{g.lineWidth=13;g.strokeStyle=c.d;g.beginPath();g.moveTo(q*44,-62);g.quadraticCurveTo(q*70,(-62+hy)/2-8*q,hx,hy);g.stroke();circ(g,hx,hy,10,c.c)};
 const A=o.arms||'down',T=now;const hd={down:[[-62,-12],[62,-12]],up:[[-74,-150+Math.sin(T*14)*8],[74,-150-Math.sin(T*14)*8]],clap:[[6+Math.sin(T*22)*12,-78],[34-Math.sin(T*22)*12,-78]],hip:[[-50,-22],[50,-22]],point:[[-62,-12],[112,-84+Math.sin(T*8)*6]],pull:[[62,-54],[88,-50]],hold:[[-58,-14],[68,-62]]}[A];
 if(A!=='clap'&&A!=='pull')arm(-1,...hd[0]);
 if(w==='B')for(const q of[-1,1]){oval(g,q*62,-112+Math.sin(T*5+q)*3,17,24,'#8a4b2a',q*.5);circ(g,q*47,-122,7,'#e8415f')}
 if(w==='D'||w==='K'){circ(g,-8,-158,30,'#7a3b52');circ(g,14,-150,20,'#7a3b52')}
 g.fillStyle=c.c;g.beginPath();g.roundRect(-50,-140,100,144,[50,50,40,40]);g.fill();g.save();g.clip();g.fillStyle=c.d;g.globalAlpha=.55;g.fillRect(-60,-34,120,14);g.fillRect(-60,-8,120,14);g.globalAlpha=.25;oval(g,-26,-116,13,20,'#fff',.6);g.globalAlpha=1;g.restore();
 const ey=-96,bl=(T%3.4+(w.charCodeAt(0)%7)*.3)%3.4<.11||md==='joy'||md==='sleep';for(const q of[-1,1]){const ex=10+q*19;if(bl){g.lineWidth=5;g.strokeStyle=INK;g.beginPath();md==='joy'?g.arc(ex,ey+4,10,3.4,6):g.arc(ex,ey-3,10,.3,2.8);g.stroke();continue}const er=md==='wow'?17:14;circ(g,ex,ey,er,'#fff');circ(g,ex+lx*6,ey+ly*6,md==='wow'?6:8,INK);circ(g,ex+lx*6-2.500,ey+ly*6-3,2.6,'#fff')}
 if(md==='cross')for(const q of[-1,1])line(g,6,INK,[[10+q*32,ey-24],[10+q*8,ey-15]]);if(md==='sad')for(const q of[-1,1])line(g,5,INK,[[10+q*32,ey-15],[10+q*10,ey-23]]);
 if(w==='N'){for(const q of[-1,1]){g.lineWidth=4;g.strokeStyle='#5b4a6b';g.beginPath();g.arc(10+q*19,ey,17,0,7);g.stroke()}}
 g.globalAlpha=.35;circ(g,-22,-74,8,'#ff3f6b');circ(g,44,-74,7,'#ff3f6b');g.globalAlpha=1;
 if(tk>.12||md==='wow')oval(g,13,-66,9+tk*4,4+(md==='wow'?9:14*tk),'#6d1630');else{g.lineWidth=5;g.strokeStyle=INK;g.beginPath();md==='sad'||md==='cross'?g.arc(13,-60,9,3.6,5.8):g.arc(13,-74,11,.4,2.7);g.stroke()}
 oval(g,18,-81,9,7,c.d);
 if(w==='A'){for(const q of[-1,1])oval(g,15+q*11,-73,12,5,'#4a2f23',q*.35);if(!o.noHat){box(g,-46,-146,92,12,6,INK);box(g,-32,-184,64,44,[22,22,4,4],INK);g.fillStyle='#e8415f';g.fillRect(-32,-154,64,9)}}
 if(w==='N'){for(const q of[-1,1])oval(g,14+q*13,-71,15,8,'#fff',q*.35);g.fillStyle='#6b7fa8';g.beginPath();g.arc(0,-126,42,Math.PI,0);g.fill();box(g,-4,-134,62,11,6,'#54678f')}
 if(w==='C'){box(g,-48,-124,97,13,5,'#fff');box(g,-48,-120,97,5,0,'#5bb8ff');line(g,6,'#5bb8ff',[[-22,-58],[0,-30],[24,-58]]);circ(g,0,-24,15,'#ffd23f');txt('1',0,-23,20,'#b87900')}
 if(w==='F'||w==='J'){g.fillStyle='#4a7fd6';g.beginPath();g.moveTo(-40,-126);g.lineTo(-6,-196);g.lineTo(38,-128);g.fill();circ(g,-6,-198,10,'#fff')}
 if(w==='H'||w==='I'||w==='Q'){for(let i=0;i<5;i++)circ(g,-34+i*17,-138-(i%2)*8,14,'#3d2a5c')}
 if(A==='clap'||A==='pull'){arm(-1,...hd[0]);arm(1,...hd[1])}else arm(1,...hd[1]);g.restore()}
function limb(hx,hy,fx,fy,L,f,w,col,st){const dx=fx-hx,dy=fy-hy,D=Math.min(L*.998,Math.hypot(dx,dy)),h=Math.sqrt(Math.max(0,L*L/4-D*D/4)),a=Math.atan2(dy,dx),kx=hx+Math.cos(a)*D/2+f*Math.sin(a)*h,ky=hy+Math.sin(a)*D/2-f*Math.cos(a)*h;G.lineCap=G.lineJoin='round';line(G,w,col,[[hx,hy],[kx,ky],[fx,fy-8]]);
 if(st){const m=(a,b,k)=>a+(b-a)*k;for(let i=1;i<6;i++){const k=i/6,q=[m(kx,fx,k),m(ky,fy-8,k)];oval(G,q[0],q[1],w*.52,5,st)}}G.save();G.translate(fx,fy);G.scale(f,1);G.fillStyle=INK;G.beginPath();G.moveTo(-14,0);G.quadraticCurveTo(-16,-24,0,-24);G.quadraticCurveTo(30,-20,32,0);G.fill();G.restore()}
const feet=x=>[0,1].map(j=>{const p=x/300-j/2,n=Math.floor(p),f=p-n,s=ss((f-.5)*2),a=75+300*(n+j/2);return[a+300*s,surf(a)*(1-s)+surf(a+300)*s-Math.sin(Math.PI*s)*75]});
const LEG=235;function tall(x,w,o={}){const f=o.face||1,F=o.stand?[[x+38*f,surf(x+30*f)],[x-34*f,surf(x-30*f)]]:feet(x),hy=(o.stand?surf(x)-LEG*.95:avg(x,150)-LEG*.93)+(o.dy||0);for(const q of F)shad(q[0],surf(q[0])+1,28);limb(x-16*f,hy-6,F[1][0],F[1][1],LEG,f,17,WHO[w].d,WHO[w].s);limb(x+14*f,hy-6,F[0][0],F[0][1],LEG,f,17,WHO[w].c,WHO[w].s);body(x,hy,.98,w,o)}
function small(x,y,w,o={}){const s=w==='B'?.62:w==='N'?.82:.95,L=w==='B'?20:w==='N'?34:60,k=o.walk?Math.sin(o.walk*10):0;shad(x,y+1,46*s);if(!o.noLegs)for(const q of[-1,1]){const u=Math.max(0,q*k)*14;line(G,15*s,WHO[w].d,[[x+q*20*s,y-L],[x+q*22*s+k*q*7,y-8-u]]);if(w==='C'&&q>0){line(G,24,'#fff',[[x+q*20*s,y-L+4],[x+q*22*s,y-12]]);line(G,4,'#cfd8e6',[[x+10,y-40],[x+32,y-32]]);line(G,4,'#cfd8e6',[[x+10,y-24],[x+32,y-18]])}oval(G,x+q*24*s+5+k*q*7,y-5-u,19*s,9*s,INK)}
 if(w==='N'&&!o.noLegs)line(G,7,'#8a5a3c',[[x+58*s,y-L-50*s],[x+64*s,y]]);if(w==='C'&&!o.noLegs)line(G,9,'#b98a4e',[[x-58,y-L-70],[x-74,y]]);body(x,y-L-(o.h||0),s,w,o)}
// ---- città ----
const LG=[];const LM=document.createElement('canvas');LM.width=W0;LM.height=H0;const GM=LM.getContext('2d');const SK=[['#dff3ff','#ffe2ea'],['#0d1a45','#3b3f8f'],['#ffc2a0','#ffe9b8']];
function sky(cx,cy,z,n,d){const a=mixc(mixc(SK[0][0],SK[1][0],n),SK[2][0],d),b=mixc(mixc(SK[0][1],SK[1][1],n),SK[2][1],d),q=G.createLinearGradient(0,0,0,H0);q.addColorStop(0,a);q.addColorStop(1,b);G.fillStyle=q;G.fillRect(0,0,W0,H0);
 if(n>.05){const r=rnd(5);for(let i=0;i<130;i++){const x=(r()*2600-cx*.08+5200)%2300-150,y=(r()*1500-cy*.08+3000)%1350-120,s=1.2+r()*2.6;G.globalAlpha=n*(.35+.65*Math.abs(Math.sin(now*1.5+i)));circ(G,x,y,s,'#fff')}G.globalAlpha=n;const mx=1480-cx*.05,my=210-cy*.05;circ(G,mx,my,85,'#fff6d6');circ(G,mx-28,my-15,15,'#eadfb4');circ(G,mx+30,my+24,20,'#eadfb4');circ(G,mx+18,my-38,9,'#eadfb4');G.globalAlpha=1}
 if(n<.95){G.globalAlpha=1-n;const sy=d>.05?620-cy*.06:200-cy*.06;circ(G,420-cx*.04+60,sy,95,'#fff8dc');circ(G,480-cx*.04,sy,72,'#ffe07a');for(let i=0;i<8;i++){const zz=50+(i*31)%45,x=((i*410+now*10-cx*.12)%3000+3000)%3000-350,y=((i*233-cy*.12)%1000+1000)%1000;G.globalAlpha=(1-n)*.8;circ(G,x,y,zz,'#fff');circ(G,x-zz,y+zz*.35,zz*.7,'#fff');circ(G,x+zz,y+zz*.3,zz*.75,'#fff');box(G,x-zz*1.7,y+zz*.3,zz*3.4,zz*.75,zz*.37,'#fff')}G.globalAlpha=1}
 for(const[k,col,sd]of[[.22,'#ecc9e0',3],[.42,'#e0a9cb',8]]){G.save();G.translate(W0/2,H0/2);G.scale(.6+z*.4,.6+z*.4);G.translate(-cx*k-300,-cy*k+190);const r=rnd(sd),c=mixc(mixc(col,'#1b2560',n*.86),'#f3a58c',d*.4);let x=-1300;while(x<2700){const w=150+r()*170,st=Math.floor(r()*5),h=180+r()*420,ty=340-h;G.fillStyle=c;G.fillRect(x,ty,w+2,2400);if(st<2){G.beginPath();G.moveTo(x-14,ty);G.lineTo(x+w/2,ty-100);G.lineTo(x+w+14,ty);G.fill()}else{for(let i=0;i<5;i++)G.fillRect(x+w,ty+i*46+(st>3?0:0),(5-i)*0+28*(i+1),2400)}
  for(let i=0;i<5;i++)for(let j=0;j<2;j++){const on=r()<.55;box(G,x+w*.22+j*w*.36,ty+36+i*78,24,36,[12,12,2,2],n>.3?(on?mixc(c,'#ffd76a',n*.9):mixc(c,'#0d1a45',.4)):mixc(c,'#ffffff',.35))}x+=w+(st<2?14:120*r()+30)}G.restore()}}
function carousel(t,riders){const x=3180,y=TY,g=G,R=230;oval(g,x,y+6,320,36,'#0b1f3a2b');box(g,x-290,y-30,580,40,18,'#fff');box(g,x-290,y-12,580,22,11,'#5bb8ff');box(g,x-24,y-420,48,400,8,'#ffd23f');for(let i=0;i<7;i++)oval(g,x,y-60-i*52,24,9,'#e8415f',-.35);
 const it=[...Array(6)].map((_,i)=>{const a=t*.9+i*Math.PI/3;return{i,x:x+Math.cos(a)*R,z:Math.sin(a),f:Math.sin(a)>0?-1:1,b:Math.sin(t*3+i*1.7)*20}}).sort((a,b)=>a.z-b.z);
 const dr=q=>{const s=.82+.18*q.z,yy=y-95+q.z*22-q.b;line(g,9,'#f3c35a',[[q.x,y-420],[q.x,y-20+q.z*10]]);if(q.i%2){riders&&riders(q,yy,s);hare(q.x+(riders?14*q.f:0),yy+78,(riders?128:150)*s,{face:q.f,run:0,joy:1})}else{snail(q.x,yy+75,125*s,{face:q.f,joy:1});riders&&riders(q,yy,s)}};
 it.filter(q=>q.z<0).forEach(dr);box(g,x-24,y-420,48,400,8,'#ffd23f');for(let i=0;i<7;i++)oval(g,x,y-60-i*52,24,9,'#e8415f',-.35);it.filter(q=>q.z>=0).forEach(dr);
 for(let i=0;i<10;i++){g.fillStyle=i%2?'#fff':'#e8415f';g.beginPath();g.moveTo(x,y-600);g.lineTo(x-320+i*64,y-420);g.lineTo(x-256+i*64,y-420);g.fill();g.beginPath();g.arc(x-288+i*64,y-421,32,0,Math.PI);g.fill()}circ(g,x,y-606,20,'#ffd23f');line(g,6,'#7a4b3a',[[x,y-620],[x,y-680]]);const w=Math.sin(t*5)*8;g.fillStyle='#5bb8ff';g.beginPath();g.moveTo(x,y-682);g.quadraticCurveTo(x+40,y-690+w,x+76,y-664+w);g.lineTo(x,y-644);g.fill();
 for(let i=0;i<9;i++)LG.push([x-280+i*70,y-396,60,.75])}
function stairs(){const g=G;g.fillStyle='#ef8f74';g.beginPath();g.moveTo(X0,GY+30);for(let i=0;i<NS;i++){g.lineTo(X0+i*SW,GY-SH*(i+1));g.lineTo(X0+(i+1)*SW,GY-SH*(i+1))}g.lineTo(4300,TY);g.lineTo(4300,GY+30);g.fill();g.save();g.clip();
 const r=rnd(12);g.fillStyle='#e17c62';for(let i=0;i<230;i++){const x=X0+r()*3500,y=TY+r()*1120;g.beginPath();g.roundRect(x,y,46,17,5);g.fill()}
 for(let i=0;i<NS;i++){const y=GY-SH*(i+1);g.fillStyle='#fff1d6';g.fillRect(X0+i*SW-6,y,i===NS-1?1800:SW+12,17);g.fillStyle='#d96f58';g.fillRect(X0+i*SW,y+17,i===NS-1?1800:SW,8);g.fillStyle='#ffd9b0';g.fillRect(X0+i*SW,y+17,12,SH)}g.restore();
 [[1660,560,1],[1960,640,0],[2260,480,1],[2260,720,0],[2560,300,1],[2560,600,1],[2860,60,1],[2860,400,0],[3200,200,1],[3200,560,1],[3600,100,1],[3600,460,0]].forEach(([x,y,on],i)=>{box(g,x-46,y-70,92,140,[46,46,6,6],'#fff1d6');box(g,x-36,y-60,72,122,[36,36,4,4],on?'#ffe28a':'#4b86c4');line(g,6,'#fff1d6',[[x,y-60],[x,y+62]]);line(g,6,'#fff1d6',[[x-36,y],[x+36,y]]);box(g,x-54,y+66,108,14,6,'#7a4b3a');for(let k=0;k<4;k++)circ(g,x-38+k*25,y+60,12,['#ff7fa0','#fff','#9b5de5'][(k+i)%3]);if(on)LG.push([x,y,110,.8])});
 box(g,1160,650,230,250,[115,115,0,0],'#ffd9b0');box(g,1182,672,186,230,[93,93,0,0],'#2a1836');
 g.fillStyle='#f6c78e';g.fillRect(-1500,GY,6000,900);g.fillStyle='#ffe2b3';g.fillRect(-1500,GY,X0+1500,16);const q=rnd(31);for(let i=0;i<150;i++){const x=-1400+q()*5600,y=GY+40+q()*420;oval(g,x,y,34+q()*24,9+q()*5,'#e9b276')}
 [[70,1],[-420,1],[520,.8]].forEach(([x,s])=>{box(g,x-7,GY-300*s,14,300*s,5,'#4a3b63');circ(g,x,GY-320*s,30,'#ffe9a0');box(g,x-22,GY-296*s,44,10,5,'#4a3b63');LG.push([x,GY-320*s,170,.9])});
 [[-200,'#e8415f'],[-700,'#5bb8ff']].forEach(([x,c])=>{box(g,x-150,GY-360,300,360,0,'#fff1d6');g.fillStyle=c;g.beginPath();g.moveTo(x-185,GY-350);g.lineTo(x,GY-520);g.lineTo(x+185,GY-350);g.fill();box(g,x-40,GY-210,80,210,[40,40,0,0],'#7a4b3a');for(const k of[-95,95]){box(g,x+k-26,GY-270,52,64,8,'#ffe28a');LG.push([x+k,GY-240,80,.7])}})
 box(g,2622,TY-150,16,150,4,'#7a4b3a');circ(g,2630,TY-160,30,'#7a4b3a');circ(g,2630,TY-160,20,'#c98a5b');circ(g,2630,TY-160,7,INK);
 for(let i=0;i<3;i++)flow(2800+i*60,TY,70,['#fff','#ff7fa0','#9b5de5'][i]);flow(3560,TY,80,'#ff7fa0')}
function ramp(k){if(k<=0)return;const n=14;for(let i=0;i<Math.ceil(k*n);i++){const a=Math.max(0,k-(i+1)/n),b=k-i/n;const g=G;g.lineCap='butt';line(g,22,i%2?'#c98a5b':'#dba06f',[[RX(a),RY(a)],[RX(b),RY(b)]]);line(g,4,'#a86d43',[[RX(a),RY(a)+11],[RX(b),RY(b)+11]]);circ(g,RX(b)-14,RY(b)+7,4,'#7a4b3a')}}
function cart(u,col,rid,dy=0){const x=RX(u),y=RY(u)-10+dy;G.save();G.translate(x,y);rid&&rid();G.rotate(RA);for(const q of[-1,1]){circ(G,q*78,-8,24,INK);circ(G,q*78,-8,13,'#ffd23f');line(G,5,INK,[[q*78+Math.cos(u*90)*13,-8+Math.sin(u*90)*13],[q*78-Math.cos(u*90)*13,-8-Math.sin(u*90)*13]])}G.fillStyle=col;G.beginPath();G.moveTo(-135,-92);G.lineTo(135,-92);G.lineTo(112,-20);G.lineTo(-112,-20);G.closePath();G.fill();G.globalAlpha=.18;G.fillStyle=INK;G.fillRect(-116,-38,232,18);G.globalAlpha=1;box(G,-144,-102,288,18,9,'#fff');G.restore()}
const cp=(u,dx,dy)=>[RX(u)+dx,RY(u)+dy];
function rope(p){G.lineCap=G.lineJoin='round';line(G,7,'#fff0cf',p)}
function dust(x,y,t,a,d,n=12){if(t<a||t>a+d+.6)return;const r=rnd(Math.round(a*7));for(let i=0;i<n;i++){const k=((t-a)*1.7+r())%1,an=r()*6.28,l=1-P(t,a+d,.5);G.globalAlpha=.85*l*(1-k*.6);circ(G,x+Math.cos(an)*(40+k*120),y+Math.sin(an)*(25+k*80),(40+r()*30)*(1-k*.4),i%3?'#fff':'#ffe2ea')}G.globalAlpha=1}
function gang(u,t,o){// i quattro nel carrello
 const j=o.j||0;body(-84,-52+j-2,.86,'C',{mood:o.m,arms:o.arms,look:o.look,talk:o.sil?0:undefined,rot:o.sl?-.12:0});body(86,-58-j-88,.72,'N',{mood:o.m,arms:o.arms,look:o.look,rot:o.sl?.18:0});body(-30,-50-j-48,.6,'B',{mood:o.m,arms:o.arms,look:o.look,rot:o.sl?.2:0});wol(32,-34+j-62,52,{mood:o.m==='wow'?'fear':o.m==='joy'?'joy':o.m==='sleep'?'sleep':'ok',talk:env('W',t),look:o.look||[.3,0],lid:o.lid,noFeet:1,rot:o.sl?.1:0})}
// ---- regia ----
const SHOTS=e=>{const wF=()=>{const q=WP(now);return[q.x,q.y]};return[
 [e.pan,2950,-420,.95,3000,-420,1.05,1.6],[e.pan+1.6,3000,-420,1.05,430,690,1.0,3.6],[e.pan+5.2,430,690,1.0,400,740,1.3],
 [e.legs,360,800,2.3,420,790,2.15],[e.legs+2.9,420,700,1.35,520,560,1.0,1.6],
 [e.try1,690,690,1.35,740,670,1.4,2],[e.t1-.05,600,650,1.15,800,560,1.05,1.8],[e.try2,680,700,1.45,720,690,1.45],[e.t2-.05,640,600,1.05,900,480,.95,1.8],[e.try3,560,760,1.9,560,760,2.0],
 [e.tut-.05,430,640,1.3,430,690,1.55,2.4],
 [e.close,430,826,4.4,430,840,4.6,1.2],[e.close+1.25,350,800,2.9,520,790,2.9,1.5],[e.close+2.75,430,775,3.3,430,765,3.5,1],
 [e.build,430,740,1.6,430,720,1.5],[e.stilt,470,690,1.25,700,560,1.05,2],[e.stilt+2,t=>{const x=SX(t);return[x+120,avg(x,150)-190,1.12]}],
 [e.wob,t=>[SX(t),avg(SX(t),150)-300,1.15+.9*ss(P(t,e.wob,2.4))]],[e.crack,t=>[SX(t),avg(SX(t),150)-240,1.15]],
 [e.rollf+.1,t=>{const q=WP(t);return[q.x-120,q.y-90,1.0]}],[e.hush,440,800,2.2,440,740,1.05,2.2],[e.hide,t=>{const q=WP(t);return[Math.max(460,q.x),760,1.25+.35*P(t,e.hide,2.7)]}],
 [e.night,500,640,.95,620,600,.85],[e.planks,700,620,1.0,1500,200,.62,4.8],[e.slip,560,780,1.6,600,760,1.6],
 [e.moon,420,760,1.7,420,760,1.7],[e.moon+.9,t=>{const m=MP(t);return[m[0],m[1]+30,1.25]}],[e.pull,330,740,1.35,330,740,1.45,1.5],[e.pull+1.6,1700,180,.62,1750,160,.66],[e.pull+2.8,2500,-240,1.4,2520,-250,1.45],
 [e.sit,540,760,1.75,540,755,1.85],[e.sleep-1.6,540,755,2.1,540,750,2.2],[e.sleep,540,740,2.0,900,200,.8,4],
 [e.dawn,2850,-420,1.15,2780,-420,1.25],[e.trip-.1,2560,-350,1.5,2540,-330,1.6],[e.go,2480,-260,1.5,2380,-190,1.5,.9],[e.go+.9,t=>[RX(U1(t)),RY(U1(t))-110,1.7]],[e.go+1.9,1500,240,.86,1500,240,1.0],[e.go+3.1,t=>[RX(U2(t)),RY(U2(t))-120,1.75]],[e.go+4.1,t=>[RX(U1(t))+60,RY(U1(t))-120,1.35]],
 [e.top,2560,-330,1.35,2900,-420,1.0,1.8],[e.again,540,740,2.0,540,750,2.6,2],
 [e.party,2750,-250,1.0,1650,230,.52,4.5],[e.ride,3180,-420,1.35,3180,-430,2.0,4]]};
function camAt(t){const L=SHOTS(E);let i=0;while(i<L.length-1&&t>=L[i+1][0])i++;const s=L[i];if(typeof s[1]==='function')return s[1](t);const d=s[7]||((L[i+1]?L[i+1][0]:E.end)-s[0]),k=ss(P(t,s[0],d));return[s[1]+(s[4]-s[1])*k,s[2]+(s[5]-s[2])*k,s[3]+(s[6]-s[3])*k]}
const SX=t=>K(t,[[E.stilt+.4,430],[E.wob,2130,'l'],[E.wob+.4,2175]]);
const EZ=(t,a,d)=>{const k=P(t,a,d);return k*k*(3-2*k)};
const U1=t=>.055+.915*EZ(t,E.go,4.7),U2=t=>t<E.pull+.4?.055:t<E.go?.055+.915*Math.min(1,(()=>{const k=P(t,E.pull+.4,3)*5,n=Math.floor(k);return(n+ss((k-n)*1.7))/5})()):.97-.915*EZ(t,E.go,4.7);
const MP=t=>{const k=t-E.moon-.9;return[K(k,[[0,430],[1.5,2500],[1.9,2700],[2.2,2560],[3.4,440]]),K(k,[[0,760],[1.5,-420],[1.9,-470],[2.2,-300],[3.4,770]])]};
function WP(t){let x=430,y=GY,rot=0,o={mood:'ok',look:[.8,-.4]};const H=[540,675,825,975],e=E;
 const climb=(a,n,dt)=>{for(let i=0;i<n;i++)if(t>=a+i*dt){const p=i?H[i]:430,q=i<H.length-1?H[i+1]:H[i],k=P(t,a+i*dt,dt*.72);x=p+(q-p)*ss(k);y=surf(p)+(surf(q)-surf(p))*ss(k)-Math.sin(Math.PI*k)*(80+i*5);o.sq=k>=1?.14*Math.exp(-(t-a-i*dt-dt*.72)*14):-.06*Math.sin(Math.PI*k)}};
 const roll=(a,d,x0,x1)=>{const k=P(t,a,d);x=x0+(x1-x0)*(k<1?1-Math.pow(1-k,1.6):1);y=avg(x,38,5)-Math.abs(Math.sin((x-X0)/SW*Math.PI))*46*(x>X0-60?1:1-k);rot=(x-x1)/62;if(k>=1){y=GY;rot=0}o.mood='fear'};
 if(t<e.legs)x=K(t,[[e.pan+4,90],[e.pan+5.6,430]]),o.walk=t>e.pan+4&&t<e.pan+5.6?t*1.5:0,o.look=[.6,-.8];
 else if(t<e.try1){o.look=t<e.legs+2.3?[Math.sin(t*4)*.9,-1]:[.9,-1];o.mood=t<e.legs+2.6?'fear':'ok';o.talk=env('W',t);if(t>e.legs+2.9)y-=Math.abs(Math.sin((t-e.legs)*8))*26}
 else if(t<e.try2){climb(e.try1+.1,3,.55);if(t>e.try1+1.75)rot=Math.sin((t-e.try1)*16)*.2*P(t,e.try1+1.7,.3),o.mood='fear';if(t>e.try1+2.25){roll(e.try1+2.25,1.0,975,430)}if(t>e.t1){o.mood='ok';o.look=[.7,-1]}}
 else if(t<e.try3){climb(e.try2+.1,2,.5);if(t>e.try2+1.2){rot=-.35*P(t,e.try2+1.2,.3);o.mood='fear'}if(t>e.try2+1.6)roll(e.try2+1.6,.9,825,430);if(t>e.t2){o.mood='ok';o.look=[.9,-1];o.brow=.6;o.mo=.4}}
 else if(t<e.tut){const k=(t-e.try3);x=K(k,[[0,430],[.5,535],[2,535]]);y=GY-Math.max(0,Math.sin(Math.min(k-.5,1.4)*Math.PI/.7))*(k>.5&&k<1.9?48:0);o.brow=-.8;o.mo=.3;o.look=[1,-.6];o.sq=k>.5?.06*Math.sin(k*20):0;x+=k>.5?Math.sin(k*30)*3:0}
 else if(t<e.close){o.look=[Math.sin(t*3),-1];o.brow=.9;o.mo=.4-1*P(t,e.tut,1.4);o.lid=.15}
 else if(t<e.build){const k=t-e.close;o.mo=-1+1.9*ss(P(k,2.9,.35));o.brow=k<2.9?1:.2;o.lid=k<2.9?.32:0;o.look=k<1.2?[0,1]:k<2.75?[.9,-.2]:k<2.95?[0,-.4]:[.2,-1];if(k>2.9)y-=Math.abs(Math.sin((k-2.9)*7))*10}
 else if(t<e.crack){}
 else if(t<e.hush){const k=t-e.crack;if(k<.85){x=2175+k*20;y=surf(2175)-300*(1-Math.pow(P(k,.25,.6),2));rot=k*2;o.mood='fear'}else{const q=P(t,e.crack+.85,e.hush-e.crack-1.0);x=2190-(2190-440)*q;y=avg(x,38,5)-Math.abs(Math.sin((x-X0)/SW*Math.PI))*70*(x>560?1:0);rot=(x-440)/62;o.mood='fear';if(q>=1){rot=0;y=GY}}}
 else if(t<e.hide){x=440;o.mo=-1;o.brow=1;o.lid=.25;o.look=[Math.sin((t-e.hush)*2.2)*.9,-.7];o.sq=.06}
 else{x=K(t,[[e.hide+.1,440],[e.hide+2.3,1275]]);o.mo=-1;o.brow=1;o.lid=.45;o.look=[.2,1];o.walk=t<e.hide+2.3?t*1.7:0;o.sq=.05}
 return{x,y,rot,o}}
function world(t){const e=E,[cx,cy,z]=camAt(t);let n=0,d=0;if(t>=e.night&&t<e.dawn)n=1-ss(P(t,e.sleep+2.2,2.0));if(t>=e.night&&t<e.top)d=t<e.dawn?ss(P(t,e.sleep+2.2,2)):1-ss(P(t,e.go+1,4));LG.length=0;
 G=G0;sky(cx,cy,z,n,d);G=GL;GL.setTransform(1,0,0,1,0,0);GL.clearRect(0,0,W0,H0);GL.save();GL.translate(W0/2,H0/2);const shk=t>e.rollf&&t<e.hush-.2?Math.sin(t*50)*3:0;GL.scale(z,z);GL.translate(-cx,-cy+shk);
 stairs();const late=t>=e.night;
 const rid=t>e.party?(q,yy,s)=>{const w=['W','A','B','C','N','D'][q.i];if(w==='W')wol(q.x,yy-26,50*s,{mood:env('W',t)>.1||t<e.ride?'joy':'ok',talk:env('W',t),noFeet:1,look:[q.f*.5,0]});else body(q.x-(q.i%2?16*q.f:0),yy-(q.i%2?44:34),(w==='B'?.6:.7)*s,w,{arms:w==='B'?'down':'up',mood:env(w,t)>.1?'ok':'joy',face:q.f})}:null;
 carousel(t*(late&&t<e.top?0:1),rid);
 if(!late){// giorno: gente sulle scale
  const go=(w,a,x0,v,o={})=>{const x=x0+v*(t-a);if(x>-300&&x<3000)tall(x,w,{face:v<0?-1:1,...o})};
  if(t<e.try1){go('F',e.pan,900,190);go('H',e.pan,2600,-200);go('D',e.pan,1500,170);go('C',e.pan,-900,0)}
  if(t>=e.try1&&t<e.tut-.1){go('F',e.try1,1700,120);go('H',e.try1,2400,-90)}
  if(t>=e.t1-.4&&t<e.try2){const x=K(t,[[e.t1-.4,40],[e.t1+2.6,1500,'l']]);tall(x,'A',{look:x<430?[.6,.8]:[-.8,.6],face:1})}
  if(t>=e.t2-.4&&t<e.try3){const x=K(t,[[e.t2-.4,100],[e.t2+2.6,1700,'l']]);tall(x,'D',{arms:'up',mood:'joy'})}
  if(t>=e.tut-.1&&t<e.build){tall(205,'A',{stand:1,arms:'point',look:[.6,1],mood:'cross'});tall(675,'D',{stand:1,arms:'hip',look:[.6,1],face:-1,mood:'cross'})}
  if(t>=e.stilt&&t<e.cave){const cl=t>e.clap-1.2&&t<e.crack?'clap':'down',m=t>e.crack?'wow':cl==='clap'?'joy':'ok',lk=t>e.hush?[.7,.9]:[.5,-.1];tall(1575,'A',{stand:1,arms:cl,mood:m,face:t>e.clap-1.4&&t<e.crack?1:-1,look:lk});tall(1875,'D',{stand:1,arms:cl,mood:m,face:t>e.clap&&t<e.crack?1:-1,look:lk});tall(2475,'F',{stand:1,arms:cl,mood:m,face:-1,look:lk});tall(1125,'H',{stand:1,arms:cl,mood:m,face:t>e.crack?-1:1,look:lk})}
  if(t>=e.stilt&&t<e.crack+.25){// trampoli
   const x=SX(t),wb=Math.sin(t*6)*.05+(t>e.wob?Math.sin((t-e.wob)*11)*.17*P(t,e.wob,2):0),F=feet(x),hy=avg(x,150)-215;G.lineCap='round';F.forEach((q,j)=>{shad(q[0],surf(q[0]),30);line(G,20,j?'#b9793f':'#d39558',[[x+(j?-24:24)+wb*120,hy],[q[0],q[1]-10]]);G.save();G.translate(q[0],q[1]);G.fillStyle='#e8415f';G.beginPath();G.moveTo(-18,0);G.lineTo(-18,-40);G.lineTo(12,-40);G.quadraticCurveTo(14,-22,42,-18);G.lineTo(44,0);G.fill();G.restore()});
   wol(x+wb*150,hy+24,60,{rot:wb,noFeet:1,mood:t>e.wob+.8?'fear':'ok',look:t>e.wob?[Math.sin(t*9),1]:[.8,-.5],talk:.5*(t>e.clap&&t<e.wob),brow:t>e.wob?1:undefined});
   box(G,x+wb*185-38,hy-150,76,11,5,INK);box(G,x+wb*195-26,hy-186,52,40,[18,18,2,2],INK);
   if(t>e.clap)for(let i=0;i<3;i++){const k=((t-e.clap)*1.2+i/3)%1;G.globalAlpha=1-k;oval(G,x+wb*150-55-i*10+k*-30,hy-90+k*50,6,9,'#5bb8ff',.4);G.globalAlpha=1}}
  else if(t>=e.stilt&&t<e.hide+9&&t>=e.crack){const k=t-e.crack-.25;for(let j=0;j<4;j++){const a=2175+(j-1.5)*46,q=Math.max(0,1-Math.pow(k*1.3,2)),yy=surf(a+j*8);G.save();G.translate(a+j*8,yy-10-q*200);G.rotate((j*.6-.9)*(1-q)+q*1.5+(k<1?Math.sin(k*30)*.1*(1-k):0));line(G,20,'#d39558',[[-55,0],[55,0]]);G.restore()}}
  if(t<e.build+1.9||t>=e.crack+.25){const q=WP(t);const ar=t>e.hide+1.9;G.globalAlpha=ar?1-P(t,e.hide+1.95,.5):1;if(q.y>surf(q.x)-8)shad(q.x,q.y+2,48);wol(q.x,q.y,t>=e.legs?52:52,{...q.o,rot:q.rot,talk:q.o.talk||env('W',t)});G.globalAlpha=1;
   if(t>e.hush&&t<e.hush+1.6)for(let i=0;i<4;i++){const a=t*4+i*1.57;circ(G,q.x+Math.cos(a)*60,q.y-128+Math.sin(a)*15,8,'#ffd23f')}
   if(t>e.close+2.85&&t<e.build){const s=back(P(t,e.close+2.85,.3));G.save();G.translate(430,680);G.scale(s*.62,s*.62);LG.push([430,680,90,.5]);circ(G,0,0,38,'#ffe14d');box(G,-17,32,34,24,6,'#9dabc0');line(G,5,'#ff9f1c',[[-12,8],[-5,-10],[5,-10],[12,8]]);for(let i=0;i<7;i++){const a=-3.4+i*.6;line(G,7,'#ffe14d',[[Math.cos(a)*54,Math.sin(a)*54],[Math.cos(a)*72,Math.sin(a)*72]])}G.restore()}}
  if(t>e.build){dust(430,GY-70,t,e.build,2.1,18);if(t<e.build+2)for(let i=0;i<5;i++){const k=((t-e.build)*1.4+i*.2)%1,a=-2.7+i*.55;G.save();G.translate(430+Math.cos(a)*k*230,GY-90+Math.sin(a)*k*230+k*k*130);G.rotate(k*9+i);box(G,-32,-7,64,14,4,['#d39558','#e8415f','#9dabc0'][i%3]);G.restore()}}
  if(t>=e.legs&&t<e.legs+2.9){// gambe giganti in primo piano
   for(const[w,s,v]of[['A',-420,560],['H',980,-520],['F',-900,600]]){const x=s+v*(t-e.legs),f=v<0?-1:1;for(const j of[0,1]){const p=x/420-j/2,m=Math.floor(p),u=p-m,q=ss((u-.5)*2),fx=105+420*(m+j/2+q),fy=GY+34-Math.sin(Math.PI*q)*110;G.lineCap='round';line(G,44,j?WHO[w].d:WHO[w].c,[[x+j*20,GY-560],[(x+fx)/2+f*30,GY-250],[fx,fy-30]]);for(let i=0;i<4;i++)oval(G,(x+fx)/2+f*30+(fx-(x+fx)/2-f*30)*(i+1)/5,GY-250+(fy-30-GY+250)*(i+1)/5,24,9,WHO[w].s);G.save();G.translate(fx,fy);G.scale(f*2.3,2.3);G.fillStyle=INK;G.beginPath();G.moveTo(-14,0);G.quadraticCurveTo(-16,-24,0,-24);G.quadraticCurveTo(30,-20,32,0);G.fill();G.restore()}}}
 }else night(t);
 // luce notturna
 if(n>0||d>0){GL.setTransform(1,0,0,1,0,0);GM.clearRect(0,0,W0,H0);GM.drawImage(LY,0,0);GL.globalCompositeOperation='multiply';GL.fillStyle=mixc('#ffffff','#7480dc',n);GL.fillRect(0,0,W0,H0);GL.globalCompositeOperation='destination-in';GL.drawImage(LM,0,0);GL.globalCompositeOperation='source-atop';GL.fillStyle=`rgba(255,150,90,${.13*d})`;GL.fillRect(0,0,W0,H0);GL.globalCompositeOperation='source-over'}GL.restore();G=G0;G.drawImage(LY,0,0);
 if(n>.05){G.save();G.translate(W0/2,H0/2);G.scale(z,z);G.translate(-cx,-cy);G.globalCompositeOperation='lighter';for(const[x,y,r,a]of LG){const q=G.createRadialGradient(x,y,2,x,y,r);q.addColorStop(0,`rgba(255,205,100,${a*n*.62})`);q.addColorStop(1,'rgba(255,190,80,0)');G.fillStyle=q;G.fillRect(x-r,y-r,2*r,2*r)}G.restore()}}
function night(t){const e=E,k=t<e.planks?0:t<e.slip?Math.min(1,(()=>{const q=(t-e.planks)/.34,m=Math.floor(q);return(m+ss((q-m)*2.2))/14})()):1;
 const u1=U1(t),u2=U2(t),post=[2630,TY-186],m=MP(t),at=(u,dx=100,dy=-60)=>[RX(u)+dx,RY(u)+dy];
 ramp(k);
 if(t>e.moon+.9&&t<e.moon+4.3){const s=t-e.moon-.9;rope(s<1.9?[[430,GY-60],m]:[[430,GY-60],post,m])}
 if(t>=e.moon+4.3&&t<e.sit)rope([[330,GY-80],post,at(u2)]);if(t>=e.sit)rope([at(u1,100,-46),post,at(u2,100,-74)]);
 const party=t>=e.party,U=party?.5-.45*Math.cos((t-e.party)*1.15):0;
 if(t>=e.pull&&t<e.party){const inn=t>e.trip+.35;cart(u2,'#9b5de5',inn?()=>{const g=P(t,e.go,4.7),md=t<e.go+2.3?'wow':'joy';body(0,-92+(t>e.go?Math.sin(t*30)*2*(1-g):0),1,'A',{arms:t<e.trip+.7?'down':t<e.go+4.8?'up':t<e.again+1.2?'down':'up',mood:t>e.again-.4&&t<e.again+1.1?'wow':md,look:[-.5,.4],noHat:t>e.go+.6,rot:t>e.go&&g<1?.1:0});if(t>e.go+4.7&&t<e.again+1)for(let i=0;i<4;i++){const a=t*4+i*1.57;circ(G,Math.cos(a)*62,-250+Math.sin(a)*14,8,'#ffd23f')}}:null,-14);
  if(t>e.go+.6&&t<e.go+4){const h=t-e.go-.6;G.save();G.translate(2430+h*60,-420-Math.sin(h*1.6)*160+h*h*30);G.rotate(h*4);box(G,-46,0,92,12,6,INK);box(G,-32,-38,64,44,[22,22,4,4],INK);G.restore()}}
 if(t>=e.sit&&t<e.party){const sl=t>e.sleep&&t<e.go+.45,g=t>e.go+.45&&t<e.go+4.7,out=t>e.top+.3;cart(u1,'#5bb8ff',out?null:()=>gang(u1,t,{m:sl?'sleep':g?(t<e.go+2.4?'wow':'joy'):t>e.sleep-1.7?'sad':'ok',arms:g?'up':'down',sl,j:t>e.sit&&t<e.sit+2?Math.abs(Math.sin(t*9))*-8:g?Math.sin(t*22)*4:0,look:t<e.sleep?(t>e.sleep-3?[Math.sin(t*2.5),.1]:[.6,-.4]):[.5,-.3],lid:t>e.sleep-1.5&&!g?.35:0}),14);
  if(t<e.go)LG.push([RX(u1),RY(u1)-120,300,.4]);if(sl)for(let i=0;i<3;i++){const q=((t-e.sleep)*.5+i/3)%1;G.globalAlpha=Math.sin(q*Math.PI);txt('z',RX(.055)+70+q*70+i*14,RY(.055)-210-q*130,40+q*45,'#fff');G.globalAlpha=1}
  if(out){const w=t<e.top+1.5?t:0,j=t>e.top+1.6?1:0,h=i=>-Math.abs(Math.sin(t*8+i))*26*j;const X=(a,b)=>K(t,[[e.top+.3,a],[e.top+1.5,b]]);small(X(2520,2660),TY,'C',{walk:w,arms:j?'up':'down',mood:j?'joy':'ok',h:-h(1)});small(X(2590,2770),TY,'N',{walk:w,arms:j?'up':'down',mood:j?'joy':'ok',h:-h(2)});small(X(2560,2850),TY,'B',{walk:w*1.5,arms:j?'up':'down',mood:'joy',h:-h(3)});wol(X(2600,2925),TY+h(0),52,{walk:w,mood:j&&env('W',t)<.1?'joy':'ok',talk:env('W',t),look:[1,-.6]})}}
 if(t>=e.night&&t<e.sit){// i quattro al lavoro
  const wk=t>=e.planks&&t<e.slip,pl=t>=e.pull,b=wk?Math.sin((t-e.planks)/.34*Math.PI*2)*12:0,pr=pl?Math.sin((t-e.pull-.4)/.6*Math.PI*2)*16:0;
  LG.push([260,GY-70,330,.42]);const base=pl?[110,205,275,345]:[90,190,280,wk?395:430],o=pl?{arms:'pull',mood:'cross',rot:-.22-pr*.006}:{arms:wk?'hold':'down',mood:t<e.planks?'ok':wk?'joy':'ok',look:t>e.moon?[.8,-1]:[.8,-.3]};
  if(!wk)small(base[0]+b-pr,GY+6,'C',o);else{small(330+b,GY+8,'C',{...o,arms:'hold'})}small((wk?210:base[1])-pr-b,GY+14,'N',o);small((wk?120:base[2])-pr+b,GY+24,'B',{...o,h:wk?Math.abs(b):0});
  let wx=base[3]-pr,wy=GY+6,ro={mood:'ok',look:[.7,-.6]};if(wk){wx=20+b;ro.mood='joy';wy-=Math.abs(b)*1.5}
  if(t>=e.slip&&t<e.moon){const s=t-e.slip,uu=K(s,[[0,-.02],[1.1,.13],[1.4,.13],[2.2,-.02,'i']]);wx=RX(uu);wy=uu>0?RY(uu)-8:GY;ro={mood:s>1.15?'fear':'ok',walk:s<1.4?t*3:0,rot:s>1.3?0:-.15,look:[1,-.5],brow:s<1.1?-.7:undefined}}
  if(t>=e.moon&&t<e.pull){wx=430;ro={mood:'ok',look:t<e.moon+.9?[Math.cos(t*4),-.6]:[.9,-1],noMoon:t>e.moon+.9&&t<e.moon+4.25}}if(pl)ro={mood:'ok',brow:-.8,look:[1,-.4],rot:-.2-pr*.006,sq:.03*Math.sin(t*20)};
  if(t<e.moon+.9||t>=e.pull||1){shad(wx,wy+2,46);wol(wx,wy,52,ro)}
  if(wk||t<e.planks)for(let i=0;i<4;i++)line(G,20,i%2?'#c98a5b':'#dba06f',[[-120-i*6,GY-6-i*20],[40-i*9,GY-6-i*20]]);if(wk)dust(450,GY-10,t,e.planks+Math.floor((t-e.planks)/.34)*.34,.1,5)}
 if(t>e.moon+.9&&t<e.moon+4.3){circ(G,m[0],m[1],17,INK);circ(G,m[0],m[1],13,'#fff');for(let i=1;i<6;i++){const q=MP(t-i*.05);G.globalAlpha=.5-i*.08;circ(G,q[0],q[1],12-i*1.500,'#fff');G.globalAlpha=1}LG.push([m[0],m[1],130,1])}
 if(t>=e.dawn&&t<e.trip+.36){const x=K(t,[[e.dawn,3050],[e.dawn+1.3,2740],[e.trip,2740],[e.trip+.35,2500,'i']]);if(t<e.trip)tall(x,'A',{stand:t>e.dawn+1.3,face:-1,mood:t>e.dawn+1?'cross':'ok',arms:t>e.dawn+1.5?'hip':'down',look:[.7,.7]});else{const q=P(t,e.trip,.36);body(x,TY-215+q*q*110-Math.sin(q*3)*50,1,'A',{mood:'wow',arms:'up',face:-1,rot:q*.9})}}
 if(party){const c1=()=>{body(-62,-54,.95,'F',{arms:'up',mood:'joy',talk:0});body(58,-118,.95,'H',{arms:'up',mood:'joy',talk:0})},c2=()=>{body(-62,-54,.95,'I',{arms:'up',mood:'joy',talk:0});body(58,-118,.95,'J',{arms:'up',mood:'joy',talk:0})};cart(U,'#5bb8ff',c1,14);cart(1-U,'#9b5de5',c2,-14);
  if(t<e.ride)['K','Q'].forEach((w,i)=>tall(2720+i*105,w,{stand:1,face:-1,arms:'clap',mood:'joy',dy:-Math.abs(Math.sin(t*7+i))*18}));['F','I'].forEach((w,i)=>0&&tall(110+i*130,w,{arms:'up',mood:'joy',dy:-Math.abs(Math.sin(t*7+i*2))*18}));conf(t,e.party+.2,2600,-300,110);conf(t,e.party+3.4,1500,200,90)}
 if(t>=e.top&&t<e.party)conf(t,e.top+1.6,2850,-380,70)}
function cave(t){const e=E,L=ss(P(t,e.light,.35)),g=G=G0,k=ss(P(t,e.light,.6));g.fillStyle='#07050f';g.fillRect(0,0,W0,H0);const idea=ss(P(t,e.idea,.9)),zz=1.12+.12*ss(P(t,e.cave,4))-.12*k+idea*.28;g.save();g.translate(W0/2,H0/2);g.scale(zz,zz);g.translate(-960+idea*330,-540+idea*30);
 const W={x:640,y:830},fl=1+Math.sin(t*13)*.025+Math.sin(t*7.3)*.02;
 if(L>0){g.globalAlpha=L;g.fillStyle='#6b3f52';g.fillRect(-200,-200,2400,1500);const r=rnd(3);for(let i=0;i<130;i++)box(g,-100+r()*2200,r()*830,92,34,9,'#5d3447');g.fillStyle='#4a2a3e';g.fillRect(-200,820,2400,500);
  g.fillStyle='#35203a';g.beginPath();g.moveTo(-200,-200);let x=-200,y=560;g.lineTo(x,y);while(x<2100){x+=230;g.lineTo(x,y);y-=88;g.lineTo(x,y)}g.lineTo(2300,-200);g.fill();x=-200;y=560;while(x<2100){box(g,x,y-14,236,16,5,'#8a5566');x+=230;y-=88}
  // cianfrusaglie
  box(g,130,700,150,130,10,'#9a6a4c');line(g,8,'#7c5238',[[130,765],[280,765]]);circ(g,1800,770,62,'#8a5a3c');circ(g,1800,770,44,'#6b3f52');for(let i=0;i<4;i++)line(g,16,'#c98a5b',[[400+i*14,826],[330+i*22,520]]);
  const sm=t>e.idea-1.6;
  oval(g,1500,834,120,18,'#0004');line(g,26,WHO.C.d,[[1490,770],[1430,822]]);line(g,40,'#fff',[[1500,775],[1300,808]]);for(let i=0;i<5;i++)line(g,5,'#cfd8e6',[[1330+i*34,785-i*4],[1342+i*34,822-i*4]]);oval(g,1278,800,22,30,INK);body(1520,800,1.45,'C',{face:-1,mood:t>e.ahi&&t<e.ahi+2?'sad':sm?'joy':'ok',look:[.5,.2],rot:t>e.ahi&&t<e.ahi+.4?.06*Math.sin(t*40):0});
  small(1130,838,'N',{noLegs:0,face:-1,arms:'hold',mood:sm?'joy':'ok',look:[.6,.1]});small(905,846,'B',{face:-1,mood:sm?'joy':'ok',look:[.6,-.1],h:0});
  const lx=1130-56,ly=838-34-51;line(g,5,INK,[[lx,ly],[lx,ly+22]]);box(g,lx-21,ly+20,42,54,9,'#ffd23f');box(g,lx-13,ly+28,26,38,6,'#fffbe0');box(g,lx-24,ly+14,48,9,4,INK);g.globalAlpha=1;
  shad(W.x,W.y+4,80);wol(W.x,W.y,92,{talk:env('W',t),mo:-1+2*ss(P(t,e.idea-1.7,.8)),brow:t<e.idea-1.7?1:t>e.idea?-.3:.2,lid:t<e.ahi?.12:0,mood:'ok',look:t>e.idea+.2?[Math.sin(t*1.4)*.3-.2,-1]:t>e.idea-1.8?[1,-.1]:[1,-.4]});
  const q=g.createRadialGradient(lx,ly+40,60,lx-60*k,ly+20,(300+850*k)*fl);q.addColorStop(0,'rgba(255,210,120,.26)');q.addColorStop(.45,'rgba(60,20,40,.06)');q.addColorStop(1,'rgba(7,5,15,.86)');g.fillStyle=q;g.fillRect(-300,-300,2600,1700)}
 if(L<1){g.globalAlpha=1-L;const eye=(x,y,r,a,w,lk)=>{const k=back(P(t,a,.22));if(t<a)return;const b=(t-a)%2.7>2.58||(t-a>.35&&t-a<.45)?.1:1;for(const q of[-1,1]){g.save();g.translate(x+q*r*1.35,y);g.scale(k,k*b);circ(g,0,0,r,'#fff');circ(g,lk[0]*r*.35,lk[1]*r*.35,r*.55,INK);circ(g,lk[0]*r*.35-r*.15,lk[1]*r*.35-r*.18,r*.17,'#fff');g.restore()}};
  const nx=t<e.e1?[Math.sin(t*1.5)*.6,.9]:t<e.e3?[1,.1]:[1,-.5];eye(W.x,W.y-118-33,21,e.cave+.5,'W',nx);eye(899,846-20*.62-12-60+0,9,e.e1,'B',[-.8,-.1]);eye(1122,838-34-79,12,e.e2,'N',[-.8,0]);eye(1505,800-139,20,e.e3,'C',[-.8,.3]);g.globalAlpha=1}
 g.restore()}
function title(t){const n=0;G=G0;sky(1500,400,1,0,0);G=GL;GL.setTransform(1,0,0,1,0,0);GL.clearRect(0,0,W0,H0);GL.save();GL.translate(W0/2,H0/2);GL.scale(.5,.5);GL.translate(-1750,-520);LG.length=0;stairs();carousel(t);tall(1300+t*90,'D');tall(2250-t*80,'F',{face:-1});tall(1800+t*70,'A');GL.restore();G=G0;G.globalAlpha=1;G.drawImage(LY,0,0);
 const a=back(P(t,.3,.5)),b=back(P(t,.7,.5)),c=back(P(t,E.pan-2.5,.5));G.save();G.translate(560,250);G.rotate(-.05);G.save();G.scale(a,a);txt('Wolmuti',0,-60,200,'#fff','center',54);G.restore();G.save();G.scale(b,b);txt('e i mondi storti',10,105,112,'#5bb8ff','center',54);G.restore();G.restore();G.save();G.translate(560,520);G.scale(c,c);box(G,-360,-52,720,104,52,'#e8415f');txt('La città delle scale',0,4,68,'#fff');G.restore();
 wol(330,1010,120,{look:[.9,-.7]})}
function fin(t){const e=E;G=G0;sky(1500,300,1,0,0);G.save();G.translate(960,540);G.rotate(-.16*(1-ss(P(t,e.end+2.4,1.6))));G.translate(-960,-540);G.fillStyle='#f6c78e';G.fillRect(-500,900,3000,800);G.fillStyle='#ffe2b3';G.fillRect(-500,900,3000,18);[180,330,1600,1750].forEach((x,i)=>flow(x,915,100,['#fff','#ff7fa0','#9b5de5'][i%3]));
 const a=back(P(t,e.end+.7,.5)),b=back(P(t,e.end+2.6,.5));G.save();G.translate(960,190);G.scale(a,a);txt('Nessuno è sbagliato',0,0,130,'#fff','center',54);G.restore();G.save();G.translate(960,350);G.scale(b,b);txt('A volte, è il mondo che è storto',0,0,92,'#5bb8ff','center',54);G.restore();
 const j=t>e.end+4.4,h=i=>j?Math.abs(Math.sin(t*8+i))*22:0,o={mood:j?'joy':'ok',arms:j?'up':'down',talk:0};small(520,905,'C',{...o,h:h(1)});small(740,905,'N',{...o,h:h(2)});small(1160,905,'B',{...o,h:h(3),face:-1});G.save();const s=surf;const F=[[1370,905],[1440,905]];limb(1390,680,1370,905,235,-1,17,WHO.A.d,WHO.A.s);limb(1420,680,1440,905,235,-1,17,WHO.A.c,WHO.A.s);body(1405,686-h(4)*.4,.98,'A',{...o,face:-1});G.restore();shad(960,905,90);wol(960,903-h(0),112,{mood:j?'joy':'ok',talk:env('W',t),look:[0,0]});txt('secondo pilota  ·  by wolmuti',960,1015,46,INK);G.restore()}
function render(t){now=t;const e=E;G=G0;G.setTransform(1,0,0,1,0,0);G.globalAlpha=1;G.globalCompositeOperation='source-over';G.clearRect(0,0,W0,H0);(t<e.pan?title:t>=e.cave&&t<e.night?cave:t<e.end?world:fin)(t);G=G0;
 if(t>=e.close&&t<e.close+2.8||t>=e.hush&&t<e.cave){const k=t<e.build?ss(P(t,e.close,.6))*(1-ss(P(t,e.close+2.6,.2))):ss(P(t,e.hush,.8));const q=G.createRadialGradient(960,560,300,960,560,1150);q.addColorStop(0,'rgba(20,20,70,0)');q.addColorStop(1,`rgba(20,20,70,${.6*k})`);G.fillStyle=q;G.fillRect(0,0,W0,H0)}
 let f=0;for(const k of['pan','cave','night','end']){const d=t-e[k];if(d<0&&d>-.4)f=Math.max(f,1+d/.4);if(d>=0&&d<.45)f=Math.max(f,1-d/.45)}if(t<.4)f=1-t/.4;if(t>e.stop-.8)f=Math.max(f,P(t,e.stop-.8,.7));if(f>0){G.fillStyle=`rgba(9,12,32,${f})`;G.fillRect(0,0,W0,H0)}}
