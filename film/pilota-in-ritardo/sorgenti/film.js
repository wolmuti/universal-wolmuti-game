const W0=1920,H0=1080,cv=document.getElementById('c'),G=cv.getContext('2d'),INK='#0b1f3a';let now=0,E,ENV;
const circ=(g,x,y,r,c)=>{g.fillStyle=c;g.beginPath();g.arc(x,y,Math.max(0,r),0,7);g.fill()},oval=(g,x,y,a,b,c,rot=0)=>{g.fillStyle=c;g.beginPath();g.ellipse(x,y,a,b,rot,0,7);g.fill()},
box=(g,x,y,w,h,r,c)=>{g.fillStyle=c;g.beginPath();g.roundRect(x,y,w,h,r);g.fill()},line=(g,w,col,p)=>{g.lineWidth=w;g.strokeStyle=col;g.beginPath();p.forEach(([x,y],i)=>i?g.lineTo(x,y):g.moveTo(x,y));g.stroke()};
const cl=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)),ss=x=>{x=cl(x);return x*x*(3-2*x)},P=(t,a,d)=>cl((t-a)/d),back=x=>{x=cl(x)-1;return 1+2.7*x*x*x+1.7*x*x};
const K=(t,k)=>{if(t<=k[0][0])return k[0][1];for(let i=1;i<k.length;i++)if(t<k[i][0]){const u=(t-k[i-1][0])/(k[i][0]-k[i-1][0]);return k[i-1][1]+(k[i][1]-k[i-1][1])*(k[i][2]==='l'?u:k[i][2]==='i'?u*u:ss(u))}return k[k.length-1][1]};
const hop=(t,a,b,h)=>t>a&&t<b?-h*4*((t-a)/(b-a))*(1-(t-a)/(b-a)):0;
const env=(w,t)=>ENV[w][Math.round(t*30)]||0;
const rnd=s=>{let a=s*7919+13;return()=>{a=(a*16807)%2147483647;return a/2147483647}};
/*GAME*/
function shadow(x,y,w){oval(G,x,y,w,w*.22,'#0b1f3a26')}
function wol(x,gy,r,o={}){wolmuti(G,x,gy-1.28*r,r,{time:now,...o})}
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
const PAL=['#ffe3bd','#ff9d76'];
function sky(px=0){const q=G.createLinearGradient(0,0,0,H0);q.addColorStop(0,'#ffeccd');q.addColorStop(.8,'#ffb08a');G.fillStyle=q;G.fillRect(-400,-400,W0+800,H0+800);
 circ(G,1500-px*.1,250,150,'#fff3c4');circ(G,1500-px*.1,250,115,'#ffe28a');
 for(let i=0;i<7;i++){const z=60+(i*37)%50,x=((i*430+now*9-px*.2)%2800+2800)%2800-300,y=110+(i*137)%300;G.globalAlpha=.75;circ(G,x,y,z,'#fff');circ(G,x-z,y+z*.35,z*.7,'#fff');circ(G,x+z,y+z*.3,z*.75,'#fff');box(G,x-z*1.7,y+z*.3,z*3.4,z*.75,z*.37,'#fff')}G.globalAlpha=1;
 for(const[h,c,k,ph]of[[640,'#f58f7c',.3,0],[720,'#e8748a',.5,2]]){G.fillStyle=c;G.beginPath();G.moveTo(-400,1500);for(let x=-400;x<=W0+400;x+=20)G.lineTo(x,h+Math.sin((x+px*k)/210+ph)*45+Math.sin((x+px*k)/90)*10);G.lineTo(W0+400,1500);G.fill()}}
function tree(x,y,s,rot=0,c='#d63a6a',c2='#f0628e'){G.save();G.translate(x,y);oval(G,0,0,.3*s,.07*s,'#0b1f3a22');G.rotate(rot+Math.sin(now*1.3+x)*.02);G.scale(s,s);box(G,-.06,-.4,.12,.42,.03,'#7a4b3a');for(const[a,b,r]of[[0,-.66,.3],[-.2,-.48,.2],[.2,-.48,.2]])circ(G,a,b,r,c);circ(G,-.08,-.74,.17,c2);circ(G,-.22,-.53,.09,c2);G.restore()}
function flow(x,y,s,c){line(G,.04*s,'#2f8f5b',[[x,y],[x,y-.3*s]]);for(let i=0;i<5;i++)circ(G,x+Math.cos(i*1.257)*.09*s,y-.32*s+Math.sin(i*1.257)*.09*s,.065*s,c);circ(G,x,y-.32*s,.05*s,'#ffb02e')}
function ground(a,b,y){G.fillStyle='#ffd97a';G.beginPath();G.moveTo(a,1600);G.lineTo(a,y+18);G.quadraticCurveTo(a,y-22,a+40,y-22);G.lineTo(b-40,y-22);G.quadraticCurveTo(b,y-22,b,y+18);G.lineTo(b,1600);G.fill();
 G.save();G.clip();G.fillStyle='#ffe79e';G.fillRect(a,y-22,b-a,26);const r=rnd(Math.round(a+b)+5);for(let i=0;i<40;i++){const x=a+r()*(b-a),yy=y+30+r()*260;oval(G,x,yy,20+r()*36,6+r()*5,'#f5c65c')}G.restore();
 const q=rnd(Math.round(a*3+b)+9);for(let i=0;i<(b-a)/130;i++){const x=a+60+q()*(b-a-120);if(q()<.5)flow(x,y-16,60+q()*25,['#fff','#ff7fa0','#9b5de5'][i%3]);else for(const d of[-9,0,9])line(G,5,'#6cbf6f',[[x+d*.4,y-14],[x+d,y-34-q()*8]])}}
const num=(n,x,y,s,t,a,c,life=9)=>{if(t<a||t>a+life)return;const k=back(P(t,a,.3))*(1-ss(P(t,a+life-.25,.25)));if(k<=0)return;G.save();G.translate(x,y);G.scale(k*s,k*s);G.rotate(Math.sin(t*3+n)*.06);circ(G,0,0,.62,INK);circ(G,0,0,.55,c);txt(String(n),0,.03,.85,'#fff');G.restore()};
function txt(s,x,y,sz,c,al='center',st){G.save();G.translate(x,y);G.scale(sz/100,sz/100);G.font='700 100px Fredoka';G.textAlign=al;G.textBaseline='middle';if(st){G.lineJoin='round';G.lineWidth=st;G.strokeStyle=INK;G.strokeText(s,0,0)}G.fillStyle=c;G.fillText(s,0,0);G.restore()}
function drops(t,a,x,y,n=26,pw=1){const r=rnd(Math.round(a*10));for(let i=0;i<n;i++){const an=-Math.PI*(.12+r()*.76),v=(350+r()*650)*pw,d=t-a-r()*.12,sz=6+r()*13;if(d<0||d>1.3)continue;circ(G,x+Math.cos(an)*v*d,y+Math.sin(an)*v*d+900*d*d,sz*(1-d/1.4),i%3?'#4aa8f0':'#c9ecff')}}
function drip(t,a,d,x,y){if(t<a||t>a+d)return;for(let i=0;i<7;i++){const q=((t*1.5+i*.37)%1);circ(G,x-80+i*27,y-170+q*170,7*(1-q*.5),'#4aa8f0')}}
function conf(t,a,x,y,n=90){const r=rnd(77),C=['#e8415f','#ffd23f','#5bb8ff','#9b5de5','#58c6a5'];for(let i=0;i<n;i++){const an=-Math.PI*r(),v=500+r()*900,d=t-a,w=r()*9;if(d<0||d>3.2)continue;const dr=Math.exp(-1.4*d);G.save();G.translate(x+Math.cos(an)*v*(1-dr)/1.4,y+Math.sin(an)*v*(1-dr)/1.4+170*d*d);G.rotate(w+d*5);G.scale(1,Math.cos(d*9+w));G.globalAlpha=cl(3.2-d);box(G,-11,-7,22,14,3,C[i%5]);G.restore()}}
function cam(t,k,f){const x=K(t,k.map(q=>[q[0],q[1]])),y=K(t,k.map(q=>[q[0],q[2]])),z=K(t,k.map(q=>[q[0],q[3]]));f(x);G.save();G.translate(W0/2,H0/2);G.scale(z,z);G.translate(-x,-y)}
const hh=t=>Math.abs(Math.sin(t*9))*14;
function title(t){G.save();sky();G.fillStyle='#ffd97a';G.fillRect(-100,1010,2200,200);for(let i=0;i<9;i++)flow(80+i*225,1025+(i%2)*15,90,['#fff','#ff7fa0','#9b5de5'][i%3]);
 const edge=(h,c,ph)=>{G.fillStyle=c;G.beginPath();G.moveTo(-50,-50);for(let x=-50;x<=2000;x+=10)G.lineTo(x,h+Math.sin(x/190+ph)*26);G.lineTo(2000,-50);G.fill()};edge(215,'#7c5a5c',1.5);
 [130,430,1470,1790].forEach((x,i)=>{G.save();G.translate(x,185+Math.sin(x/190)*24);G.rotate(Math.PI+Math.sin(t*1.5+i)*.05);i%2?house(G,0,-50,150):tree(0,0,190);G.restore()});edge(180,INK,0);
 const sw=Math.sin(t*2)*.09;G.save();G.translate(960,170);G.rotate(sw);G.rotate(Math.PI);wol(0,0,150,{mood:t%6>4.6?'joy':'ok',look:[Math.sin(t),.2]});G.restore();
 const a=back(P(t,.35,.5));G.save();G.translate(960,680);G.rotate(-.045);G.scale(a,a);txt('Wolmuti',0,-40,190,'#fff','center',54);G.restore();
 const b=back(P(t,1.5,.5));G.save();G.translate(960,840);G.rotate(.035);G.scale(b,b);txt('e i mondi storti',0,0,120,'#5bb8ff','center',54);G.restore();
 const e=back(P(t,E.fall-1.35,.4));G.save();G.translate(960,985);G.scale(e,e);box(G,-260,-48,520,96,48,'#e8415f');txt('In ritardo',0,4,66,'#fff');G.restore();G.restore()}
function meadow(t){const g=820;let x=K(t,[[E.land,560],[E.tobell,560],[E.tobell+1.1,870],[E.tofount,870],[E.tofount+1.3,1345],[E.peer,1345],[E.peer+.7,1478]]);
 let y=g+(t<E.land?-1150*(1-Math.pow(P(t,E.fall,E.land-E.fall),2)):0)+hop(t,E.boing,E.boing+.5,150)+hop(t,E.boing+.5,E.boing+.8,45)+hop(t,E.bump-.25,E.bump+.2,190)+hop(t,E.tap-.2,E.tap+.2,120)+hop(t,E.ring,E.ring+.45,130);
 const mv=(t>E.tobell&&t<E.tobell+1.1)||(t>E.tofount&&t<E.tofount+1.3)||(t>E.peer&&t<E.peer+.7);
 cam(t,[[E.fall,960,560,1],[E.land-.5,900,560,1],[E.boing+.6,700,650,1.45],[E.tobell,700,650,1.45],[E.tobell+1.2,950,620,1.35],[E.tofount,950,620,1.35],[E.tofount+1.4,1420,620,1.3],[E.splash+1.5,1420,620,1.3],[E.river-.8,1300,600,1.1]],X=>sky(X));
 tree(250,g-10,330,-.14);tree(1180,g-14,260,.13,'#7a4fc9','#9d76e6');tree(1880,g-10,340,-.1);ground(-500,2600,g);
 // campanello
 const rg=t>E.ring?Math.sin((t-E.ring)*17)*.5*Math.exp(-(t-E.ring)*1.6):Math.sin(t)*.03;G.lineCap='round';G.lineWidth=16;G.strokeStyle='#2f8f5b';G.beginPath();G.moveTo(1050,g);G.bezierCurveTo(1070,600,1050,440,965,450);G.stroke();oval(G,1085,g-90,45,18,'#3fae72',-.5);
 G.save();G.translate(962,450);G.rotate(rg);circ(G,0,98,17,'#ff9f1c');G.fillStyle='#ffd23f';G.beginPath();G.moveTo(-16,0);G.quadraticCurveTo(-58,30,-72,96);G.quadraticCurveTo(0,112,72,96);G.quadraticCurveTo(58,30,16,0);G.fill();oval(G,0,0,24,12,'#2f8f5b');G.globalAlpha=.5;oval(G,-32,50,8,26,'#fff',.4);G.restore();
 if(t>E.ring&&t<E.ring+1)for(const q of[0,.18,.36]){const k=P(t,E.ring+q,.6);if(k>0&&k<1){G.globalAlpha=1-k;G.lineWidth=9;G.strokeStyle='#fff';for(const s of[-1,1]){G.beginPath();G.arc(962,500,90+k*90,s<0?2.7:-.45,s<0?3.6:.45);G.stroke()}G.globalAlpha=1}}
 // fontana
 oval(G,1590,g,130,24,'#0b1f3a22');box(G,1535,480,110,340,26,'#9dabc0');box(G,1535,480,40,340,[26,0,0,26],'#b9c5d6');box(G,1510,790,160,34,14,'#76849b');box(G,1470,520,90,44,14,'#76849b');box(G,1462,540,44,48,10,'#76849b');
 const tr=t>E.tap?ss(P(t,E.tap,.5))*6:0;box(G,1580,440,16,46,6,'#76849b');G.save();G.translate(1588,440);G.scale(1,.5);G.rotate(tr);for(let i=0;i<4;i++){G.rotate(Math.PI/2);box(G,0,-11,48,22,11,'#e8415f')}circ(G,0,0,17,'#b82a48');G.restore();
 shadow(x,g+2,90*cl(1+(y-g)/900,.2,1));const joy=t>E.splash+2&&0,f=t>E.ring&&t<E.ring+.9||t>E.splash&&t<E.splash+2.6||(t>E.fall&&t<E.land);
 const sq=t>E.land?.3*Math.exp(-(t-E.land)*7)*Math.cos((t-E.land)*18):0,sq2=t>E.boing&&t<E.boing+1.4?.18*Math.sin((t-E.boing)*22)*Math.exp(-(t-E.boing)*3):0;
 wol(x,y,95,{mood:f?'fear':'ok',walk:mv?t*1.5:0,talk:env('W',t),sq:sq+sq2,rot:t<E.land?Math.sin(t*4)*.5:0,look:t>E.peer?[.5,-1]:t>E.bump&&t<E.ring?[t<E.bump+1.2?1:-.6,t<E.bump+1.2?-.9:.2]:t>E.tap&&t<E.peer?[1,-.6]:[Math.sin(t*1.1)*.7,.1]});
 if(t>E.splash&&t<E.splash+1.9){const w=t<E.splash+1.5?1:1-P(t,E.splash+1.5,.4),h=P(t,E.splash,.12);G.globalAlpha=.9;box(G,1484-46*w,575,92*w,90*h+20,20,'#4aa8f0');box(G,1484-18*w,575,22*w,85*h+15,10,'#c9ecff');G.globalAlpha=1;for(let i=0;i<4;i++)drops(t,E.splash+i*.38,1484,660,14,.6)}
 drip(t,E.splash+1.8,4,1478,g-60);G.restore()}
const PX=[820,1000,1180];
function flut(t,a,b){return t>a&&t<b?.5-.5*Math.cos((t-a)*13):0}
function river(t){const g=800;
 let sx,sy=g,sf=1,run=0,ear=0,joy=0;
 sx=K(t,[[E.sin,-250],[E.sin+.9,470],[E.sp1-.45,470],[E.sp1,690],[E.srun,690],[E.srun+.5,980,'i'],[E.ssplash,1040,'l'],[E.sback,1040],[E.sback+.65,500,'l'],[E.sp2-.6,500],[E.sp2,690],[E.fail+.5,690],[E.fail+.9,560],[E.sp3-.5,560],[E.sp3,690],[E.tac2+.7,690],[E.tac2+1.2,560],[E.cross,560],[E.cross+.9,1190],[E.together,1190],[E.together+.8,1150],[E.door,1540]]);
 sy+=hop(t,E.sp1-.45,E.sp1,150)+hop(t,E.sp2-.6,E.sp2,190)+hop(t,E.fail+.5,E.fail+.9,70)+hop(t,E.sp3-.5,E.sp3,160)+hop(t,E.tac2+.1,E.tac2+.45,130)+hop(t,E.tac2+.7,E.tac2+1.2,120)+hop(t,E.sback,E.sback+.65,330);
 if(t>E.srun+.35&&t<E.sback)sy+=420*Math.pow(P(t,E.srun+.35,E.ssplash-E.srun-.1),2);
 if(t>E.sback&&t<E.sback+.2)sy+=200*(1-P(t,E.sback,.2));
 if(t>E.sp1&&t<E.srun)sy-=Math.abs(Math.sin((t-E.sp1)*13))*45;if(t>E.mash&&t<E.fail)sy-=Math.abs(Math.sin((t-E.mash)*12))*45;
 run=(t>E.sin&&t<E.sin+.9)||(t>E.srun&&t<E.ssplash)||(t>E.cross&&t<E.cross+.95)?t:0;ear=ss(P(t,E.fail,.4))*(1-ss(P(t,E.flies+.3,.6)))+.25*(t>E.sback&&t<E.sp2-.6);
 if(t>E.cross+.95&&t<E.together+.1)sf=-1;joy=(t>E.tac2&&t<E.wgo)||(t>E.tac3&&t<E.cross);
 let wx=K(t,[[E.river,-150],[E.river+1.1,330],[E.wp1-.9,330],[E.wp1-.05,690],[E.wrun,690],[E.wrun+.6,930],[E.wsplash,990,'l'],[E.wback,990],[E.wback+.7,350,'l'],[E.tac1+.7,350],[E.tac1+1.6,205],[E.wgo+.6,205],[E.wp3-.05,690],[E.cross+1.5,690],[E.together,800],[E.door,1345,'l']]),wy=g;
 wy+=hop(t,E.wp1-.9,E.wp1-.05,240)+hop(t,E.wback,E.wback+.7,330)+hop(t,E.wp3-.75,E.wp3-.05,200)+hop(t,E.tac1+.2,E.tac1+.6,110)+hop(t,E.tac3+.1,E.tac3+.5,150)+hop(t,E.tac3+.5,E.tac3+.9,120);
 if(t>E.wgo+.6&&t<E.wp3-.7)wx=K(t,[[E.wgo+.6,205],[E.wp3-.75,400]]);else if(t>=E.wp3-.75&&t<E.wp3)wx=K(t,[[E.wp3-.75,400],[E.wp3-.05,690]]);
 if(t>E.wrun+.5&&t<E.wback)wy+=430*Math.pow(P(t,E.wrun+.5,E.wsplash-E.wrun-.25),2);if(t>E.wback&&t<E.wback+.2)wy+=200*(1-P(t,E.wback,.2));if(t>E.wp1&&t<E.wrun)wy-=Math.abs(Math.sin((t-E.wp1)*11))*40;
 const LK=[[E.sin+1,-200],[E.lina,150],[E.lina+5,190],[E.lp1-.3,555],[E.tac1+1,555],[E.fail,400],[E.cross,400],[E.door,1080,'l']],lx=K(t,LK),mvL=Math.abs(K(t+.05,LK)-lx)>.3;
 const p=[Math.max(flut(t,E.sp1+.2,E.srun+.6),flut(t,E.wp1+.2,E.wrun+.6),back(P(t,E.tac1,.3))*(t>E.tac1)),Math.max(flut(t,E.sp2+.2,E.fail),back(P(t,E.tac2,.3))*(t>E.tac2)),back(P(t,E.tac3,.3))*(t>E.tac3)];
 cam(t,[[E.river,700,560,1.1],[E.river+.9,700,560,1.1],[E.river+2.2,1450,580,1.25],[E.river+3.6,1450,580,1.25],[E.sin,900,570,1.02],[E.sin+1,600,600,1.3],[E.sp1,760,600,1.25],[E.wsplash,820,590,1.15],[E.wback+.7,700,600,1.2],[E.sad+.8,400,640,1.65],[E.lina+1.2,360,640,1.55],[E.lina+6,360,640,1.55],[E.lgo+2,600,620,1.45],[E.a3,640,610,1.4],[E.tac1+.1,760,600,1.25],[E.fail,740,600,1.3],[E.fail+1.4,560,620,1.5],[E.flies,640,600,1.35],[E.sp3,740,570,1.3],[E.tac2+.2,800,580,1.25],[E.wgo,600,600,1.35],[E.wp3,860,560,1.1],[E.tac3+1,860,560,1.1],[E.cross+.8,950,570,1.2],[E.together+1.5,980,580,1.25],[E.door,1330,580,1.2]],X=>sky(X));
 // acqua
 for(let i=0;i<4;i++){G.fillStyle=['#8fd0ff','#5bb8ff','#3a9be8','#2b84d6'][i];G.beginPath();G.moveTo(700,1600);for(let x=700;x<=1480;x+=12)G.lineTo(x,900+i*48+Math.sin(x/46+t*(1.6+i*.3)+i*2)*9);G.lineTo(1480,1600);G.fill()}
 tree(80,g-10,330,-.12);tree(1470,g-12,250,.12,'#7a4fc9','#9d76e6');tree(2010,g-10,330,.1);
 const front=()=>{}; // assi
 const under=(sy>g+120&&t<E.sback)||0,underW=(wy>g+120&&t<E.wback)||0;
 const S=()=>{if(t<E.sin||under&&t>E.ssplash+.1)return;if(sy<=g+5)shadow(sx,g+2,60);hare(sx,sy,200,{face:sf,run,ear,joy,talk:env('S',t),lx:t>E.sback&&t<E.sp2-1?.02:.02,ly:t>E.flies&&t<E.sp3?-.03:0,sq:t>E.sback+.65&&t<E.sback+1.2?.08*Math.sin((t-E.sback)*30):0});drip(t,E.sback+.7,4,sx,g-40)};
 const Wl=()=>{if(underW&&t>E.wsplash+.1)return;if(wy<=g+5)shadow(wx,g+2,75);const sad=t>E.sad&&t<E.lina+4;wol(wx,wy,82,{mood:joy||t>E.tac1&&t<E.sgo?'joy':t>E.wrun+.4&&t<E.wback+.7?'fear':'ok',walk:(t>E.river&&t<E.river+1.1)||(t>E.wrun&&t<E.wrun+.6)||t>E.cross+1.5?t*.9:t>E.tac1+.7&&t<E.tac1+1.6||t>E.wgo+.6&&t<E.wp3-.75?t*1.6:0,talk:env('W',t),look:sad?[t>E.lina?-.8:0,t>E.lina?.3:1]:[1,.1],sq:sad?.05:0});drip(t,E.wback+.8,5,wx,g-40)};
 if(under||t>E.srun&&t<E.sback+.5)S();if(underW||t>E.wrun&&t<E.wback+.5)Wl();
 for(let i=0;i<2;i++){G.globalAlpha=.75;G.fillStyle=['#3a9be8','#2b84d6'][i];G.beginPath();G.moveTo(700,1600);for(let x=700;x<=1480;x+=12)G.lineTo(x,945+i*50+Math.sin(x/50+t*2+i*2)*9);G.lineTo(1480,1600);G.fill();G.globalAlpha=1}
 for(let i=2;i>=0;i--)if(p[i]>.01){const x=PX[i],w=180*p[i];box(G,x-14,g-16,w+14,34,10,'#8a5a3c');box(G,x-14,g-20,w+14,24,10,'#c98a5b');for(let q=30;q<w;q+=45)line(G,4,'#a86d43',[[x+q,g-18],[x+q,g+2]])}
 ground(-600,820,g);ground(1360,2700,g);house(G,1760,g-20-.34*380,380);
 // bottone
 const dn=Math.max(...['sp2','lp1','sp3','wp3'].map(k=>t>E[k]&&t<E[k]+.5?1:0),t>E.sp1&&t<E.srun||t>E.wp1&&t<E.wrun||t>E.mash&&t<E.fail?.5+.5*Math.sin(t*24):0);
 oval(G,690,g+2,92,20,'#0b1f3a33');box(G,612,g-20,156,26,13,'#76849b');G.save();G.beginPath();G.rect(500,g-120,400,104);G.clip();oval(G,690,g-14+dn*16,60,36,'#b82a48');oval(G,690,g-20+dn*16,60,32,'#e8415f');oval(G,672,g-34+dn*16,18,7,'#ff8fa3',-.2);G.restore();
 const on=(x,y)=>Math.abs(x-690)<50&&y>g-60?-28+dn*12:0;
 const s0=sy,w0=wy;sy+=on(sx,s0);wy+=on(wx,w0);
 if(!(under||t>E.srun&&t<E.sback+.5)&&t>E.sin)S();if(!(underW||t>E.wrun&&t<E.wback+.5))Wl();sy=s0;wy=w0;
 if(t>E.sin+1){const ly=g+32-28*ss(P(lx,690,90));shadow(lx+10,ly,100);snail(lx,ly,150,{talk:env('L',t),crawl:mvL?t:0,lean:ss(P(t,E.lp1-.35,.3))*(1-ss(P(t,E.lp1+.5,.4))),joy:joy,lx:t>E.lina&&t<E.lgo?(t<E.lina+4.5?.05:.05):.035})}
 for(const[a,x]of[[E.ssplash,1040],[E.wsplash,985]])drops(t,a,x,930,40,1.05);
 if(t>E.sp1&&t<E.srun||t>E.mash&&t<E.fail||t>E.wp1&&t<E.wrun)for(let i=0;i<5;i++){const a=-2.6+i*.52,k=.7+.3*Math.sin(t*30+i);line(G,8,'#fff',[[690+Math.cos(a)*105,g-10+Math.sin(a)*70],[690+Math.cos(a)*(105+40*k),g-10+Math.sin(a)*(70+30*k)]])}
 // numeri e lucciole
 const C=['#5bb8ff','#9b5de5','#e8415f'],lf=E.tac1+.5;['a1','a2','a3'].forEach((k,i)=>num(i+1,560+i*125,430,95,t,E[k],C[i],lf-E[k]));
 for(let i=0;i<3;i++){if(t<E.flies)break;const k=ss(P(t,E.flies+.15+i*.25,1.2)),fx=K(t,[[E.cross,690+(i-1)*170],[E.door,1400+(i-1)*170]]),hxx=fx+(1-k)*(700+i*120)+Math.sin(t*1.7+i*2)*9,hy=400+(1-k)*(-350)+Math.sin(t*2.3+i)*11+Math.sin(k*9)*40*(1-k);
  const lit=(t>E['g'+(i+1)]&&t<E.tac2+1)||(t>E['b'+(i+1)]),wk=lit?1:.18+.12*Math.sin(t*4+i);
  G.save();G.translate(hxx,hy);G.scale(1.45,1.45);const q=G.createRadialGradient(0,8,5,0,8,95);q.addColorStop(0,`rgba(255,240,90,${wk})`);q.addColorStop(.5,`rgba(255,225,60,${wk*.55})`);q.addColorStop(1,'rgba(255,225,60,0)');G.fillStyle=q;G.fillRect(-95,-95,200,200);
  const fl=Math.sin(t*40+i)*.35;for(const z of[-1,1]){oval(G,z*24,-26,25,13,INK,-z*(.7+fl));oval(G,z*24,-26,21,9.5,'#fff',-z*(.7+fl))}oval(G,0,16,30,33,INK);oval(G,0,16,25.5,28.5,lit?'#ffe14d':'#a99b7c');circ(G,0,-20,20,INK);circ(G,-8,-21,6.5,'#fff');circ(G,8,-21,6.5,'#fff');circ(G,-7,-20,3,INK);circ(G,9,-20,3,INK);
  if(lit&&t<E.cross)txt(String(i+1),0,19,40,INK);G.restore()}
 conf(t,E.tac3+.1,950,760,70);G.restore();
 ['b1','b2','b3'].forEach((k,i)=>num(i+1,700+i*260,165,165,t,E[k],C[i],E.tac3+.9-E[k]));}
function home(t){const g=900,sh=t>E.stuck&&t<E.pop?Math.sin(t*38)*5:0,pp=t>E.pop?.06*Math.sin((t-E.pop)*20)*Math.exp(-(t-E.pop)*3):0,ins=t>E.pop+.7;
 cam(t,[[E.door,960,600,1],[E.stuck,960,680,1.35],[E.pop-.1,960,690,1.5],[E.pop+.5,960,580,1.02],[E.bye-.3,960,580,1.02],[E.bye+.8,960,660,1.5],[E.end,960,650,1.55]],()=>sky(300));
 tree(230,g-20,430,-.13);tree(1720,g-20,400,.12,'#7a4fc9','#9d76e6');ground(-500,2500,g);
 G.save();G.translate(960+sh,g-10);G.scale(1+pp,1-pp);G.lineJoin='round';
 box(G,230,-790,110,220,16,INK);G.fillStyle='#fff';G.beginPath();G.moveTo(-430,0);G.lineTo(-470,-480);G.lineTo(470,-480);G.lineTo(430,0);G.fill();G.fillStyle='#d5e2f0';G.beginPath();G.moveTo(330,-480);G.lineTo(470,-480);G.lineTo(430,0);G.lineTo(310,0);G.fill();
 G.fillStyle='#e8415f';G.beginPath();G.moveTo(-600,-440);G.lineTo(-70,-850);G.quadraticCurveTo(0,-900,70,-850);G.lineTo(600,-440);G.quadraticCurveTo(0,-530,-600,-440);G.fill();G.lineCap='round';line(G,34,'#fff',[[-85,-700],[-45,-590],[0,-660],[45,-590],[85,-700]]);
 box(G,-150,-390,300,390,[150,150,0,0],INK);box(G,-134,-374,268,374,[134,134,0,0],'#ffe28a');
 for(const q of[-1,1]){const x=q*275;circ(G,x,-290,98,INK);circ(G,x,-290,84,ins?'#ffe28a':'#5bb8ff');if(ins){G.save();G.beginPath();G.arc(x,-290,84,0,7);G.clip();const u=1-back(P(t,E.pop+.8+(q>0?.35:0),.4));q<0?hare(x-4,-290+165+u*170,165,{talk:env('S',t),joy:t<E.bye,face:1}):snail(x-62,-290+88+u*170,125,{talk:env('L',t),joy:t<E.bye,face:1,lx:-.02});G.restore()}else{G.globalAlpha=.5;oval(G,x-30,-320,26,12,'#fff',-.7);G.globalAlpha=1}}
 G.restore();
 const q=P(t,E.door+.1,E.stuck-E.door-.1),w=t>E.stuck&&t<E.pop?Math.sin(t*25):0,sc=1-ss(P(t,E.pop,.22));
 if(sc>0){const en=(x0,x1)=>x0+(x1-x0)*ss(q),st=t>E.stuck;G.save();G.translate(960,g-150);G.scale(sc,sc);G.translate(-960,-(g-150));
  hare(en(640,915)+w*3,g-(st?115:0)-(st?0:hh(t)),215,{talk:env('S',t),rot:st?-.18+w*.02:0,run:st?0:t*.6});wol(en(340,1035)-w*4,g-(st?52:0),98,{talk:env('W',t),mood:st?'fear':'ok',walk:t*1.4,rot:st?.14+w*.02:0});snail(en(40,835)+w*3,g+10,170,{talk:env('L',t),crawl:t});G.restore()}
 if(ins){const u=back(P(t,E.pop+.7,.4)),sil=t>E.bye+.2&&t<E.bye+1.1,late=t>E.bye+1.4&&t<E.end;G.save();G.translate(960,g-6);G.scale(u,u);wol(0,0+hop(t,E.bye+.2,E.bye+.6,60),108,{talk:sil?.5+.5*Math.sin(t*16):late?0:env('W',t),mood:late&&t>E.bye+1.5?'fear':t<E.bye?'joy':'ok',look:late?[Math.sin(t*5),-.6]:[0,.1]});G.restore()}
 conf(t,E.pop+.02,960,640,130);G.restore()}
function fin(t){G.save();sky(200);G.translate(960,540);G.rotate(-.16*(1-ss(P(t,E.end+2.2,1.6))));G.translate(-960,-540);
 G.fillStyle='#ffd97a';G.fillRect(-400,880,2800,700);G.fillStyle='#ffe79e';G.fillRect(-400,880,2800,22);tree(170,900,360,-.05);tree(1770,900,340,.05,'#7a4fc9','#9d76e6');[380,520,1420,1580].forEach((x,i)=>flow(x,925,90,['#fff','#ff7fa0','#9b5de5'][i%3]));
 const a=back(P(t,E.end+.6,.5)),b=back(P(t,E.end+2.5,.5));G.save();G.translate(960,210);G.scale(a,a);txt('Nessuno è sbagliato.',0,0,130,'#fff','center',54);G.restore();G.save();G.translate(960,370);G.scale(b,b);txt('A volte, è il mondo che è storto.',0,0,92,'#5bb8ff','center',54);G.restore();
 shadow(660,902,70);shadow(960,902,95);shadow(1260,902,110);const j=t>E.end+4.6;hare(660,900+(j?-hh(t):0),240,{joy:j});wol(960,900+(j?-hh(t+.2):0),115,{mood:j?'joy':'ok'});snail(1290,905,190,{joy:j,face:-1});
 txt('puntata pilota  ·  by wolmuti',960,1010,46,INK);G.restore()}
function render(t){now=t;G.setTransform(1,0,0,1,0,0);G.globalAlpha=1;G.clearRect(0,0,W0,H0);(t<E.fall?title:t<E.river?meadow:t<E.door?river:t<E.end?home:fin)(t);
 let r=9;for(const k of['fall','river','door','end']){const d=t-E[k];if(d<0&&d>-.35)r=Math.min(r,-d/.35);if(d>=0&&d<.45)r=Math.min(r,d/.45)}if(t<.4)r=Math.min(r,t/.4+.02);if(t>E.stop-.7)r=Math.min(r,Math.max(0,(E.stop-t-.1)/.6));
 if(r<1){G.fillStyle=INK;G.beginPath();G.rect(0,0,W0,H0);G.arc(960,560,1160*ss(r),0,Math.PI*2,true);G.fill('evenodd')}}
