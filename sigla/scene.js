// Sigla "Wolmuti testa in giù": tutto dipende dal tempo T, quindi ogni fotogramma è riproducibile
const W=1920,H=1080,PI=Math.PI; let now=0, V='A', BEATS=[];
const clamp=(x,a=0,b=1)=>Math.max(a,Math.min(b,x)), lerp=(a,b,k)=>a+(b-a)*k, ease=k=>{k=clamp(k);return k*k*(3-2*k)};
const back=k=>{k=clamp(k);const c=1.9;return 1+(c+1)*Math.pow(k-1,3)+c*Math.pow(k-1,2)};
const seg=(t,a,b)=>clamp((t-a)/(b-a));
const rand=s=>{let x=Math.sin(s*127.1+311.7)*43758.5453;return x-Math.floor(x)};
function bp(t){const b=BEATS;if(t<=b[0])return (t-b[0])/.46;for(let i=1;i<b.length;i++)if(t<b[i])return i-1+(t-b[i-1])/(b[i]-b[i-1]);return b.length-1+(t-b[b.length-1])/.46}
const hop=(b,o=0)=>Math.abs(Math.sin(PI*(b+o)));            // 0 sul battito, 1 a metà
const land=(b,o=0)=>{const p=Math.abs(Math.sin(PI*(b+o)));return Math.max(0,.13-p*.3)};
const F=(g,s,w=600)=>{g.font=`${w} ${s}px Fred`};
function text(g,s,x,y,size,col,o={}){F(g,size,o.w||600);g.textAlign=o.al||'center';g.textBaseline='middle';g.lineJoin='round';if(o.sw!==0){g.lineWidth=o.sw||size*.22;g.strokeStyle=o.sc||INK;g.strokeText(s,x,y)}g.fillStyle=col;g.fillText(s,x,y)}

function cloud(g,x,y,z){circ(g,x,y,z,'#fff');circ(g,x-z,y+z*.35,z*.7,'#fff');circ(g,x+z,y+z*.3,z*.75,'#fff');box(g,x-z*1.7,y+z*.3,z*3.4,z*.75,z*.37,'#fff')}
const GY=800; // terreno
const hill=(x,p)=>Math.sin(x/210+p)*16;
function world(g,p,t,o={}){ // mondo dritto: cielo in alto, prato in basso. Per capovolgerlo si ruota la telecamera
  pal=PAL[p];const sc=o.scroll||0;
  const q=g.createLinearGradient(0,0,0,H);q.addColorStop(0,pal[1]);q.addColorStop(1,pal[0]);g.fillStyle=q;g.fillRect(-W,-H,3*W,3*H);
  if(p===3)for(let i=0;i<110;i++){g.globalAlpha=.35+.5*Math.abs(Math.sin(t*1.4+i));circ(g,rand(i)*W*1.4-200,rand(i+500)*760-60,1.5+rand(i+90)*3,'#fff')}
  g.globalAlpha=p===3?.2:.72;
  for(let i=0;i<7;i++){const span=W+900,x=((i*431+rand(i+p*7)*160+t*22-sc*.25)%span+span)%span-450;g.save();if(o.flip){const y=80+(i%3)*85;g.translate(x,y);g.rotate(PI);cloud(g,0,0,64+rand(i+3)*46);g.restore()}else{cloud(g,x,90+(i%3)*95,54+rand(i+3)*40);g.restore()}}
  g.globalAlpha=1;
  const E=(h,c,ph,am)=>{g.fillStyle=c;g.beginPath();g.moveTo(-500,H+700);for(let x=-500;x<=W+500;x+=20)g.lineTo(x,h+Math.sin((x+sc)/230+ph)*am);g.lineTo(W+500,H+700);g.fill()};
  E(GY-52,mix(pal[4],pal[1],.55),1.7,26);
  if(!o.bare)for(let i=0;i<9;i++){const span=W+700,x=((i*297+80-sc*.8)%span+span)%span-300;if(i%4===2)house(g,x,GY-92,95);else tree(g,x,GY-84,95+rand(i)*40,1,{sway:Math.sin(PI*bp(t)+i)*.05})}
  E(GY,pal[2],0,14);E(GY+70,pal[3],2.1,16);
  for(let i=0;i<16;i++){const span=W+400,x=((i*151-sc)%span+span)%span-200;oval(g,x,GY+48+(i%3)*30,16,5,mix(pal[3],pal[4],.35))}
}
function roll(g,a,z=1,dx=0,dy=0){g.translate(W/2+dx,H/2+dy);g.rotate(a);g.scale(z,z);g.translate(-W/2,-H/2)}

function wol(g,x,base,r,b,o={}){const h=(o.h??.35)*r*hop(b),s=land(b);oval(g,x,base+4,r*.6*(1-h/r*.5),r*.12,'#0b1f3a33');wolmuti(g,x,base-1.25*r*(1-s*.6)-h,r,{time:now,sq:s,mood:'joy',...o,rot:(o.rot||0)+Math.sin(PI*b)*(o.sw??.12)})}
function eyes(g,x,y,d,r,look=[0,0],mood='ok'){for(const s of[-1,1]){if(mood==='joy'||mood==='sleep'){g.lineWidth=r*.45;g.strokeStyle=INK;g.lineCap='round';g.beginPath();mood==='joy'?g.arc(x+s*d,y+r*.3,r*.8,PI*1.1,PI*1.9):g.arc(x+s*d,y-r*.2,r*.8,.2,PI-.2);g.stroke();continue}circ(g,x+s*d,y,r,'#fff');circ(g,x+s*d+look[0]*r*.35,y+look[1]*r*.35,r*.58,INK);circ(g,x+s*d+look[0]*r*.35-r*.2,y+look[1]*r*.35-r*.22,r*.2,'#fff')}}
function casa(g,x,base,s,b,o={}){const h=(o.h??.1)*s*hop(b),q=land(b)*.7;oval(g,x,base+4,s*.36,s*.06,'#0b1f3a33');g.save();g.translate(x,base-h);g.rotate((o.rot||0)+Math.sin(PI*b)*(o.sw??.06));g.scale(1+q,1-q);g.translate(0,-.46*s);house(g,0,0,s,{legs:o.legs??(b*PI/9)});
  // finestre che diventano occhi: la casa è timida
  eyes(g,0,.08*s,.2*s,.068*s,o.look||[0,.2],o.mood);g.globalAlpha=.45;for(const k of[-1,1])oval(g,k*.24*s,.19*s,.05*s,.03*s,'#ff5c7f');g.globalAlpha=1;g.restore()}
function albero(g,x,base,s,b,o={}){const k=o.k??(1-land(b)*.8+hop(b)*.05);g.save();g.translate(x,base);oval(g,0,4,s*.34,s*.07,'#0b1f3a33');g.scale(1/Math.sqrt(k),k);g.rotate((o.rot||0)+Math.sin(PI*b)*(o.sw??.08));
  box(g,-.07*s,-.36*s,.14*s,.38*s,.03*s,'#7a4b3a');const c1=o.c1||'#1c74bd',c2=o.c2||'#3d97de';circ(g,0,-.6*s,.32*s,c1);circ(g,-.23*s,-.42*s,.21*s,c1);circ(g,.23*s,-.42*s,.21*s,c1);circ(g,-.09*s,-.7*s,.17*s,c2);circ(g,-.26*s,-.47*s,.09*s,c2);
  eyes(g,0,-.52*s,.12*s,.055*s,[0,.2],o.mood||'joy');line(g,.028*s,INK,[]);g.beginPath();if(o.mood==='sleep'){g.fillStyle=INK;const m=.035+.03*Math.abs(Math.sin(now*2.6));g.ellipse(0,-.4*s,.045*s,m*s,0,0,7);g.fill()}else{g.lineCap='round';g.arc(0,-.44*s,.07*s,.25,PI-.25);g.stroke()}
  for(const q of[-1,1]){g.globalAlpha=.4;oval(g,q*.21*s,-.43*s,.045*s,.028*s,'#ff5c7f');g.globalAlpha=1}g.restore()}
function fiore(g,x,base,s,b,o={}){const cr=o.mood==='grumpy',sw=Math.sin(PI*b)*(o.sw??.1);g.save();g.translate(x,base);oval(g,0,4,s*.2,s*.05,'#0b1f3a33');g.rotate(sw);const h=.62*s*(1-land(b)*.7);
  g.lineCap='round';line(g,.06*s,'#2f8f5b',[[0,0],[0,-h]]);oval(g,.13*s,-.2*s,.14*s,.055*s,'#2f8f5b',-.5);oval(g,-.13*s,-.28*s,.14*s,.055*s,'#2f8f5b',.5);
  g.translate(0,-h-.08*s);g.rotate(cr?Math.sin(now*24)*.025:sw*.8);for(let i=0;i<8;i++){const a=i*PI/4+(o.spin||0);circ(g,Math.cos(a)*.21*s,Math.sin(a)*.21*s,.115*s,i%2?'#ff7fa0':'#ff94b0')}circ(g,0,0,.2*s,'#ffd257');
  eyes(g,0,-.03*s,.075*s,.045*s,[0,.3],cr?'ok':'joy');g.lineCap='round';if(cr){line(g,.024*s,INK,[[-.14*s,-.12*s],[-.04*s,-.075*s]]);line(g,.024*s,INK,[[.14*s,-.12*s],[.04*s,-.075*s]]);g.beginPath();g.arc(0,.13*s,.055*s,PI*1.15,PI*1.85);g.stroke()}else{g.lineWidth=.024*s;g.strokeStyle=INK;g.beginPath();g.arc(0,.05*s,.06*s,.2,PI-.2);g.stroke()}g.restore()}
function cact(g,x,base,s,b,o={}){const q=land(b)*.7,h=(o.h??.12)*s*hop(b);oval(g,x,base+4,s*.26,s*.05,'#0b1f3a33');g.save();g.translate(x,base-h);g.rotate(Math.sin(PI*b)*(o.sw??.1));g.scale(1+q,1-q);g.translate(0,-.33*s);
  g.lineCap=g.lineJoin='round';line(g,.26*s,'#2f8f5b',[[0,.2*s],[0,-.24*s]]);const A=Math.sin(PI*b)*.06;for(const k of[-1,1])line(g,.12*s,'#2f8f5b',[[0,.08*s],[k*.27*s,.06*s],[k*.29*s,(-.14-A*k)*s]]);
  for(const[a,c]of[[-.08,-.3],[.08,-.24],[-.09,.18],[.09,.12],[-.27,-.02],[.28,-.04],[0,.24]])line(g,.02*s,'#d8ffe4',[[(a-.02)*s,c*s],[(a+.02)*s,(c-.04)*s]]);
  for(let i=0;i<5;i++)circ(g,Math.cos(i*1.257)*.05*s,-.39*s+Math.sin(i*1.257)*.05*s,.04*s,'#ff7fa0');circ(g,0,-.39*s,.035*s,'#ffe169');
  eyes(g,0,-.13*s,.06*s,.04*s,[0,.2],o.mood||'joy');g.lineWidth=.022*s;g.strokeStyle=INK;g.beginPath();g.arc(0,-.05*s,.05*s,.2,PI-.2);g.stroke();for(const k of[-1,1])oval(g,k*.095*s,-.06*s,.025*s,.017*s,'#ff7fa0');g.restore()}
function sun(g,x,y,r,rot,o={}){g.save();g.translate(x,y);g.rotate(rot);for(let i=0;i<12;i++){g.save();g.rotate(i*PI/6);box(g,r*1.15,-r*.09,r*.34,r*.18,r*.09,'#ffc93c');g.restore()}circ(g,0,0,r,'#ffd94f');circ(g,-r*.1,-r*.1,r*.8,'#ffe57d');g.rotate(-rot+(o.tilt||0));eyes(g,0,-r*.12,r*.32,r*.17,[0,.6],o.mood);g.strokeStyle=INK;g.lineWidth=r*.08;g.lineCap='round';g.beginPath();g.arc(0,r*.12,r*.3,.2,PI-.2);g.stroke();for(const k of[-1,1]){g.globalAlpha=.5;oval(g,k*r*.58,r*.16,r*.14,r*.09,'#ff5c7f');g.globalAlpha=1}g.restore()}
function sign(g,x,base,s,lines,rot=0){g.save();g.translate(x,base);g.rotate(rot);box(g,-.05*s,-.75*s,.1*s,.78*s,.03*s,'#7a4b3a');box(g,-.62*s,-1.3*s,1.24*s,.68*s,.09*s,'#a86a48');box(g,-.57*s,-1.25*s,1.14*s,.58*s,.07*s,'#ffe9c4');lines.forEach((l,i)=>text(g,l[0],0,(-.96+(i-(lines.length-1)/2)*.24)*s,l[1]*s,l[2]||INK,{sw:0}));g.restore()}
function arrowR(g,x,y,s,col,k){g.save();g.translate(x,y);g.scale(s*k,s);g.lineJoin='round';g.beginPath();g.moveTo(-1,-.32);g.lineTo(.15,-.32);g.lineTo(.15,-.75);g.lineTo(1.05,0);g.lineTo(.15,.75);g.lineTo(.15,.32);g.lineTo(-1,.32);g.closePath();g.lineWidth=.22;g.strokeStyle=INK;g.stroke();g.fillStyle=col;g.fill();g.restore()}
function bubble(g,s,x,y,size,col,k){if(k<=0)return;g.save();g.translate(x,y);g.scale(k,k);g.rotate(-.06);F(g,size,700);const w=g.measureText(s).width+size*.9;box(g,-w/2-8,-size*.8-8,w+16,size*1.6+16,size*.6,INK);g.fillStyle=INK;g.beginPath();g.moveTo(-w*.32-10,size*.6);g.lineTo(-w*.38,size*1.5);g.lineTo(-w*.08+10,size*.6);g.fill();box(g,-w/2,-size*.8,w,size*1.6,size*.55,'#fff');g.fillStyle='#fff';g.beginPath();g.moveTo(-w*.3,size*.7);g.lineTo(-w*.35,size*1.32);g.lineTo(-w*.1,size*.7);g.fill();text(g,s,0,size*.05,size,col,{sw:0,w:700});g.restore()}
function notes(g,t,n=9,seed=0){for(let i=0;i<n;i++){const k=((t*.32+rand(i+seed))%1),x=rand(i*3+seed)*W+Math.sin(t*2+i)*40,y=H*.95-k*H*.95;g.globalAlpha=Math.sin(k*PI)*.9;const c=['#ffe169','#ff7fa0','#fff','#8fd0ff'][i%4],s=26+rand(i+7)*18;g.save();g.translate(x,y);g.rotate(Math.sin(t*3+i)*.3);oval(g,0,0,s*.55,s*.4,c,-.4);line(g,s*.16,c,[[s*.46,-2],[s*.46,-s*1.7],[s*1.05,-s*1.25]]);g.restore()}g.globalAlpha=1}
function confetti(g,t,t0,n=130){const d=t-t0;if(d<0||d>5)return;for(let i=0;i<n;i++){const a=-PI/2+(rand(i)-.5)*2.6,v=700+rand(i+40)*1100,x=W/2+(i%2?1:-1)*W*.3+Math.cos(a)*v*d*.7,y=H*.95+Math.sin(a)*v*d+620*d*d;g.save();g.translate(x,y);g.rotate(d*(3+rand(i)*6)+i);g.scale(1,Math.cos(d*6+i));box(g,-11,-7,22,14,4,['#ffe169','#ff7fa0','#fff','#5bb8ff','#58c6a5','#e8415f'][i%6]);g.restore()}}

// ---------- Scene ----------
const S={
 count(g,t,T,b){const c=CUE.count;const k=ease(seg(T,c[3]-.12,c[3]+.42)); // "giù!": il mondo si capovolge
  g.save();roll(g,PI*k,1+.35*Math.sin(PI*k));world(g,1,T,{flip:k>.5});
  wol(g,W/2,GY+20,170,b,{mood:T<c[3]?'ok':'fear',look:[Math.sin(T*2)*.6,.2],h:.2});g.restore();
  ['1','2','3'].forEach((s,i)=>{const a=T-c[i];if(a<0||a>.75||T>c[3])return;const q=back(a/.2)*(1-seg(a,.42,.7)*.9);g.save();g.translate(W*(.22+.28*i),i===1?200:330);g.scale(q,q);g.rotate((i-1)*.12);g.globalAlpha=1-seg(a,.5,.72);text(g,s,0,0,300,['#fae46d','#ff94b0','#8fd0ff'][i],{w:700,sw:44});g.restore()});
  const a=T-c[3];if(a>0){const q=back(a/.22);g.save();g.translate(W/2,H*.66+a*120);g.rotate(PI*k);g.scale(q,q);g.globalAlpha=1;g.restore()}},
 giu(g,t,T,b){g.save();roll(g,PI+Math.sin(PI*b/2)*.018,1.04);world(g,1,T,{flip:1,scroll:T*30});wol(g,W/2,GY+18,215,b,{h:.42});
   if(V2)[[-620,0],[620,1]].forEach(([d,i])=>i?albero(g,W/2+d,GY+20,430,b+1):casa(g,W/2+d,GY+20,400,b+1,{mood:'joy'}));g.restore();notes(g,T,8,1)},
 prato(g,t,T,b,d){const p=V2?0:1;const k=ease(seg(t,d*.42,d*.58)); // telecamera: prima il prato in alto, poi le nuvole in basso
   g.save();g.translate(0,lerp(190,-250,k));g.save();roll(g,PI,1.28);world(g,p,T,{flip:1,scroll:T*30});
   wol(g,W/2,GY+18,150,b,{look:[0,k>.5?-1:1],mood:k>.2&&k<.8?'fear':'ok'});
   for(const[x,o]of[[430,0],[1490,1]])fiore(g,x,GY+22,230,b+o);g.restore();g.restore();
   const up=back(seg(t,.15,.5))*(1-seg(t,d*.4,d*.48)),dn=back(seg(t,d*.52,d*.68));
   const ar=(x,y,q,dir,c)=>{if(q<=0)return;g.save();g.translate(x,y+dir*18*hop(b));g.rotate(dir*PI/2);arrowR(g,0,0,95*q,c,1);g.restore()};
   for(const x of[230,W-230]){ar(x,560,up,-1,'#94e08a');ar(x,480,dn,1,'#fff')}},
 gira(g,t,T,b,d){const k=ease(seg(t,.9,2.6));g.save();g.fillStyle=PAL[V2?4:0][1];g.fillRect(0,0,W,H);
   for(let i=0;i<20;i++){g.save();g.translate(W/2,H/2);g.rotate(i*PI/10+T*.35);g.globalAlpha=.16;g.fillStyle='#fff';g.beginPath();g.moveTo(0,0);g.lineTo(1300,-105);g.lineTo(1300,105);g.fill();g.restore()}g.globalAlpha=1;
   const R=275,cy=H*.47,a0=k*PI*2+T*.12;g.translate(W/2,cy);
   g.save();g.rotate(a0);circ(g,0,0,R+22,INK);circ(g,0,0,R+12,PAL[V2?4:0][2]);circ(g,0,0,R-28,PAL[V2?4:0][3]);
   const cast=[()=>casa(g,0,0,215,b,{mood:'joy'}),()=>albero(g,0,0,215,b+1),()=>fiore(g,0,0,225,b),()=>cact(g,0,0,225,b+1),()=>albero(g,0,0,185,b,{c1:'#d63a4a',c2:'#f0626a'}),()=>fiore(g,0,0,190,b+1)];
   cast.forEach((f,i)=>{g.save();g.rotate(i*PI/3);g.translate(0,-R-8);f();g.restore()});g.restore();
   const s=land(b);wolmuti(g,0,-6,165,{time:T,mood:k>0&&k<1?'joy':'ok',rot:-k*PI*4+PI,sq:s});g.restore();g.restore();notes(g,T,8,20)},
 regola(g,t,T,b,d){g.save();roll(g,Math.sin(PI*b/2)*.012);world(g,V2?0:2,T,{scroll:260});const q=back(seg(t,0,.35)),k=seg(t,d*.45,d*.55);
   g.save();g.translate(1240,GY+30);g.scale(q,q);sign(g,0,0,440,k<.5?[['LA REGOLA',.15],['ASSURDA',.2,'#e8415f']]:[['?',.56,'#1c74bd']],Math.sin(PI*b)*.03);g.restore();
   const x=lerp(-200,640,ease(seg(t,.1,1.3)));wol(g,x,GY+25,185,b,{look:[.9,-.3],mood:k<.5?'ok':'joy',h:.25});
   for(let i=0;i<5;i++){const z=back(seg(t,d*.5+i*.09,d*.5+i*.09+.25));if(z>0){g.save();g.translate([170,430,900,1640,1790][i],[330,170,250,210,520][i]+hop(b,i*.5)*22);g.rotate((i%2?1:-1)*.2);g.scale(z,z);text(g,'?',0,0,170,['#fae46d','#ff94b0','#8fd0ff','#fff','#fae46d'][i],{w:700});g.restore()}}g.restore()},
 casa(g,t,T,b,d){g.save();world(g,0,T,{scroll:T*430});const x=lerp(1180,1330,Math.sin(t*1.7)*.5+.5);casa(g,x,GY+38,520,b*1,{legs:T*2.1,h:.07,look:[-1,.1],rot:.05});
   for(let i=0;i<4;i++){const k=(T*2.2+i*.25)%1;g.globalAlpha=.55*(1-k);circ(g,x-190-k*170,GY+25-k*45,16+k*34,'#fff')}g.globalAlpha=1;
   wol(g,lerp(330,560,ease(t/d)),GY+42,165,b,{walk:T*1.6,mood:'ok',look:[1,0],h:.28,rot:.12});g.restore();if(t>.35)bubble(g,'Iiih!',1500,205,74,'#e8415f',back(seg(t,.5,.75))*(1-seg(t,1.35,1.5)))},
 fiore(g,t,T,b,d){g.save();const u=CUE.uffa-CUE.fiore,z=1+.12*ease(seg(t,u-.1,u+.15));roll(g,0,z,0,40*(z-1)*8);world(g,2,T,{scroll:900,bare:1});cact(g,1530,GY+15,330,b,{});fiore(g,330,GY+15,330,b);wol(g,1240,GY+40,130,b,{look:[-1,0],mood:t>u?'fear':'ok',h:.15});fiore(g,790,GY+40,760,t>u?0:b,{mood:'grumpy'});g.restore();
   bubble(g,'UFFA!',1190,220,150,'#e8415f',back(seg(t,u,u+.2)))},
 albero(g,t,T,b,d){g.save();world(g,3,T,{scroll:1500,bare:1});circ(g,1600,190,95,'#fff4d8');circ(g,1560,165,85,PAL[3][1]);
   const br=.62+.1*Math.sin(now*2.6);albero(g,900,GY+45,820,0,{mood:'sleep',k:br,sw:0,c1:'#f0a028',c2:'#ffc25c'});albero(g,250,GY+10,420,0,{mood:'sleep',k:.6+.1*Math.sin(now*2.6+1.5),sw:0,c1:'#d9527f',c2:'#f07ba0'});albero(g,1690,GY+10,430,0,{mood:'sleep',k:.6+.1*Math.sin(now*2.6+3),sw:0,c1:'#2f978c',c2:'#53bbae'});
   wol(g,lerp(1230,1440,ease(t/d)),GY+60,120,b,{mood:'ok',look:[-1,-.2],h:.1,walk:T*.7});
   for(let i=0;i<4;i++){const k=((t*.55+i*.25)%1);g.save();g.globalAlpha=Math.sin(k*PI);g.translate(1010+k*330+Math.sin(k*7)*24,430-k*310);g.rotate(.15);text(g,'Z',0,0,70+k*110,'#fff',{w:700});g.restore()}g.restore()},
 sole(g,t,T,b,d){g.save();world(g,4,T,{scroll:300,bare:1});const j=CUE.sole2-CUE.sole,k=seg(t,.1,j+.35);const x=lerp(520,1130,k),y=k<1?760-1950*k*(1-k)*.9-(1-k)*200+k*60:0; // tuffo nel mare di nuvole
   if(k<1)sun(g,x,y,150,T*2.5,{tilt:k*PI*1.15});const s=t-j-.3;
   const sea=(yy,r,al,ph)=>{g.globalAlpha=al;for(let i=0;i<13;i++)circ(g,i*165-30+Math.sin(T*1.2+i+ph)*18,yy+Math.sin(T*2+i*1.3+ph)*14,r,'#fff');g.fillStyle='#fff';g.fillRect(0,yy,W,500);g.globalAlpha=1};sea(790,105,.75,0);
   if(s>0&&s<1.3)for(let i=0;i<26;i++){const a=-PI/2+(rand(i)-.5)*1.7,v=650+rand(i+9)*700;circ(g,1130+Math.cos(a)*v*s,780+Math.sin(a)*v*s+1100*s*s,(14+rand(i+3)*30)*(1-s*.5),i%3?'#fff':'#ffe57d')}
   sea(860,115,1,2);wolmuti(g,330,650+Math.sin(T*3)*12,125,{time:T,mood:s>0?'joy':'ok',look:[1,-.4],rot:Math.sin(PI*b)*.1});circ(g,250,800,90,'#fff');circ(g,360,815,100,'#fff');circ(g,440,820,80,'#fff');if(s>0)bubble(g,'SPLASH!',1350,330,120,'#1c74bd',back(seg(s,0,.2)));g.restore()},
 diqua(g,t,T,b,d){const j=CUE.dila-CUE.diqua,k=ease(seg(t,j-.1,j+.95));g.save();world(g,0,T,{scroll:T*40,bare:1});for(const[x,s]of[[200,300],[1720,300]])albero(g,x,GY+12,s,b);
   const pop=back(seg(t,.35,.6)),pop2=back(seg(t,j+.15,j+.4));if(pop>0){g.save();g.translate(1390+hop(b)*30,340);arrowR(g,0,0,190*pop,'#fae46d',1);if(pop>.6)text(g,'DI QUA!',-30,4,74,INK,{sw:0,w:700});g.restore()}
   if(pop2>0){g.save();g.translate(530-hop(b)*30,340);arrowR(g,0,0,190*pop2,'#ff94b0',-1);if(pop2>.6)text(g,'DI LÀ!',30,4,78,INK,{sw:0,w:700});g.restore()}
   const x=W/2-k*640;wol(g,x,GY+45,190,b,{walk:k>0&&k<1?T*2:0,look:[t<j?1:-1,-.2],mood:t<j?'ok':'joy',rot:k>0&&k<1?-.2:0,h:.22});if(k>0&&k<1)for(let i=0;i<4;i++){const q=(T*3+i*.25)%1;g.globalAlpha=.6*(1-q);circ(g,x+170+q*150,GY+30-q*40,14+q*30,'#fff')}g.globalAlpha=1;g.restore()},
 mondo(g,t,T,b,d){g.save();const a=lerp(0,PI*2,ease(t/d));world(g,3,T,{bare:1,scroll:0});g.fillStyle='#152f5c';g.fillRect(0,0,W,H);for(let i=0;i<120;i++){g.globalAlpha=.3+.6*Math.abs(Math.sin(T*1.4+i));circ(g,rand(i+70)*W,rand(i+20)*H,2+rand(i)*3,'#fff')}g.globalAlpha=1;
   wolmuti(g,W/2,H*.45,260,{time:T*1.5,mood:'ok',look:[Math.sin(T*4),Math.cos(T*4)],rot:Math.sin(PI*b/2)*.18});
   const it=[g=>casa(g,0,0,230,b),g=>albero(g,0,0,240,b),g=>fiore(g,0,0,250,b,{mood:'grumpy'}),g=>cact(g,0,0,240,b)];it.forEach((f,i)=>{const q=a+i*PI/2-.6;g.save();g.translate(W/2+Math.cos(q)*640,H*.5+Math.sin(q)*270);g.rotate(a*1.0+i);g.translate(0,95);f(g);g.restore()});g.restore()},
 chissa(g,t,T,b,d){const j=CUE.chissa2-CUE.chissa,two=t>=j,q=two?t-j:t;g.save();g.fillStyle=two?'#e8577a':'#2b84d6';g.fillRect(0,0,W,H);for(let i=0;i<14;i++)for(let k=0;k<8;k++){g.globalAlpha=.13;text(g,'?',i*150+(k%2)*75-20,k*150+20,90,'#fff',{sw:0,w:700})}g.globalAlpha=1;
   const z=back(q/.22);g.translate(W/2,H*.47);g.scale(z,z);wolmuti(g,0,0,300,{time:1,mood:two?'fear':'ok',look:[two?-.9:.9,-.7],rot:two?PI-.16:.16});g.restore();
   const m=back(seg(q,.08,.3));for(const s of[-1,1]){g.save();g.translate(W/2+s*640,H*.42);g.rotate(s*.18*(two?-1:1)+(two?PI:0));g.scale(m,m);text(g,'?',0,0,380,'#fae46d',{w:700,sw:50});g.restore()}},
 tutti(g,t,T,b){g.save();roll(g,PI+Math.sin(PI*b/2)*.02,1.03);world(g,0,T,{flip:1,scroll:T*30,bare:1});
   casa(g,235,GY+16,350,b,{mood:'joy'});albero(g,585,GY+16,360,b+1);wol(g,W/2,GY+24,175,b,{h:.45});fiore(g,1330,GY+16,380,b+1);cact(g,1670,GY+16,370,b);g.restore();notes(g,T,10,3)},
 titolo(g,t,T,b,d){const j=CUE.mondo2-CUE.titolo;g.fillStyle='#0D1F39';g.fillRect(0,0,W,H);for(let i=0;i<70;i++){g.globalAlpha=.25+.45*Math.abs(Math.sin(T*1.5+i));circ(g,rand(i)*W,rand(i+33)*H,1.5+rand(i+5)*3,'#fff')}g.globalAlpha=1;
   const ws=['UNIVERSAL','WOLMUTI','MOVIES'];F(g,98,700);const sp=34,wd=ws.map(s=>g.measureText(s).width),tot=wd[0]+wd[1]+wd[2]+2*sp;let x=W/2-tot/2;const kk=ease(seg(t,j-.3,j+.05));g.save();g.translate(W/2,lerp(400,150,kk));g.scale(lerp(1.25,1,kk),lerp(1.25,1,kk));g.translate(-W/2,-150);ws.forEach((s,i)=>{const at=CUE.uwm[i]-CUE.titolo,q=back(seg(t,at,at+.25));if(q>0){g.save();g.translate(x+wd[i]/2,150);g.scale(q,q);text(g,s,0,0,98,'#FAE46D',{sw:0,w:700});g.restore()}x+=wd[i]+sp});g.restore();
   const q1=back(seg(t,j,j+.3)),q2=back(seg(t,CUE.contrario-CUE.titolo,CUE.contrario-CUE.titolo+.4));
   if(q1>0){g.save();g.translate(W/2,310);g.scale(q1,q1);text(g,'Il mondo al',0,0,170,'#fff',{sw:0,w:700});g.restore()}
   if(q2>0){g.save();g.translate(W/2,470);g.rotate(PI*clamp(q2,0,1.15));g.scale(clamp(q2),clamp(q2));text(g,'contrario',0,0,170,'#5bb8ff',{sw:0,w:700});g.restore()}
   g.globalAlpha=seg(t,CUE.contrario-CUE.titolo+.7,CUE.contrario-CUE.titolo+1.1);text(g,'by wolmuti',W/2,600,58,'#fff',{sw:0,w:500});g.globalAlpha=1;
   const up=back(seg(t,.1,.7));g.save();g.translate(0,(1-up)*420);const f=1090;g.fillStyle=PAL[1][2];g.beginPath();g.moveTo(0,H);for(let i=0;i<=W;i+=20)g.lineTo(i,1000+Math.sin(i/230)*12);g.lineTo(W,H);g.fill();
   casa(g,290,1012,270,b,{mood:'joy'});albero(g,560,1012,280,b+1);fiore(g,1350,1012,290,b+1);cact(g,1630,1012,290,b);wol(g,W/2,1020,125,b,{h:.32,rot:PI*2*ease(seg(t,CUE.contrario-CUE.titolo,CUE.contrario-CUE.titolo+.8))});g.restore();confetti(g,T,CUE.contrario+.1)}
};
let CUE,V2=false,LIST,CAP;
function setup(v,beats){V=v;BEATS=beats;
 CUE={count:v==='A'?[2.25,2.7,3.17,3.62]:[.38,.88,1.34,1.8],giu:v==='A'?4.05:2.25,prato:7.2,gira:11.0,regola:14.45,casa:18.1,fiore:19.8,uffa:20.6,albero:21.8,sole:23.6,sole2:24.45,diqua:25.4,dila:27.25,mondo:29.0,chissa:30.3,chissa2:31.38,tutti:32.35,prato2:36.55,gira2:40.35,regola2:43.75,titolo:v==='A'?46.75:46.65,mondo2:v==='A'?49.9:50.2,contrario:v==='A'?50.8:50.85,
  uwm:[47.0,48.0,v==='A'?48.75:49.0],end:v==='A'?55.68:56.12};
 LIST=[['count',0],['giu',CUE.giu],['prato',CUE.prato],['gira',CUE.gira],['regola',CUE.regola],['casa',CUE.casa],['fiore',CUE.fiore],['albero',CUE.albero],['sole',CUE.sole],['diqua',CUE.diqua],['mondo',CUE.mondo],['chissa',CUE.chissa],['tutti',CUE.tutti,1],['prato',CUE.prato2,1],['gira',CUE.gira2,1],['regola',CUE.regola2,1],['titolo',CUE.titolo]];
 const ch=(o,x)=>[[[['Wolmuti, ',3.85],['Wolmuti, ',4.75],['testa in giù!',5.5]],o,7.0],[[['Il prato è in alto, ',7.3],['il cielo è quaggiù!',8.7]],o,10.7],[[['Wolmuti, ',11.2],['Wolmuti, ',12.1],['gira con me,',12.95]],o,14.35],[[['la regola assurda, ',14.5],['scopri qual è!',16.05]],o,17.7]].map(([p,o,e])=>({p:p.map(([s,t])=>[s,t+o]),e:e+o}));
 CAP=[...ch(0),{p:[['La casa cammina, ',18.2],['il fiore fa «uffa!»',19.85]],e:21.6},{p:[['Un albero russa, ',21.85],['il sole si tuffa!',23.65]],e:25.25},{p:[['Se dici «di qua», ',25.5],['lui corre di là:',27.3]],e:28.9},{p:[['che mondo è mai questo? ',29.05],['Chissà, ',30.35],['chissà!',31.4]],e:32.3},...ch(29.45)];
 CAP[11].e=46.55;CAP[8].x=[['(Giù! Giù!)',35.8]];CAP[8].e=36.5;CAP[9].x=[['(Quaggiù!)',39.15]];}
function caption(g,T){for(const c of CAP){const a=c.p[0][1]-.2;if(T<a||T>c.e)continue;const all=[...c.p,...(c.x||[]).map(q=>[' '+q[0],q[1],1])],o=Math.min(seg(T,a,a+.15),1-seg(T,c.e-.15,c.e));F(g,72,700);const wd=all.map(p=>g.measureText(p[0]).width);let x=W/2-wd.reduce((p,q)=>p+q)/2;g.globalAlpha=o;
  let xx=x;all.forEach((p,i)=>{text(g,p[0],xx,1000,72,'#fff',{al:'left',w:700,sw:20});xx+=wd[i]});xx=x;
  all.forEach((p,i)=>{const nx=all[i+1]?.[1]??c.e,on=T>=p[1];if(on){const k=T<nx?back(seg(T,p[1],p[1]+.16)):1,now_=T<nx;g.save();g.translate(xx+wd[i]/2,1000-(now_?10*k:0));text(g,p[0],-wd[i]/2,0,72,p[2]?'#ff94b0':'#FAE46D',{al:'left',w:700,sw:20});g.restore()}xx+=wd[i]});g.globalAlpha=1}}
function iris(g,k,x=W/2,y=H/2){if(k>=1)return;g.fillStyle='#0D1F39';g.beginPath();const R=Math.max(0,k)*1180;g.rect(0,0,W,H);g.moveTo(x+R,y);g.arc(x,y,R,0,PI*2,true);g.closePath();g.fill('evenodd')}
function draw(g,T){now=T;const b=bp(T);let i=LIST.length-1;while(i&&T<LIST[i][1])i--;const[n,t0,v]=LIST[i],t1=LIST[i+1]?.[1]??CUE.end;V2=!!v;g.save();g.setTransform(1,0,0,1,0,0);g.globalAlpha=1;S[n](g,T-t0,T,b,t1-t0);g.restore();caption(g,T);
 if(T<.8)iris(g,ease(T/.7));if(T>CUE.end-.95)iris(g,1-ease(seg(T,CUE.end-.95,CUE.end-.25)),W/2,H/2)}
