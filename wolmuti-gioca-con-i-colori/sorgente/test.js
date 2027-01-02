const {chromium,devices}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const W=await require('./server.js')(__dirname+'/out');const b=await chromium.launch();const O=__dirname+'/out/';const err=[];
const run=async(name,opt)=>{const c=await b.newContext({locale:'it-IT',...opt});const p=await c.newPage();p.on('pageerror',e=>err.push(name+' '+e.message));p.on('console',m=>m.type()==='error'&&err.push(name+' '+m.text()));
 await p.goto(W.url);await p.waitForTimeout(500);await p.screenshot({path:O+name+'-1.png'});
 await p.click('#bPlay');await p.waitForTimeout(300);await p.screenshot({path:O+name+'-2.png'});
 await p.click('#cards [data-id=elephant]');await p.waitForFunction(()=>!__game.loading);
 const r=await p.locator('#paper').boundingBox();const P=(x,y)=>[r.x+x/1000*r.width,r.y+y/1000*r.height];
 const scrib=async(t,c,pts)=>{await p.click(`#tools [data-i=${t}]`);await p.click(`#colors [data-i="${c}"]`);await p.mouse.move(...P(...pts[0]));await p.mouse.down();for(const q of pts.slice(1))await p.mouse.move(...P(...q),{steps:6});await p.mouse.up();};
 const zig=(x0,y0,x1,y1,n)=>Array.from({length:n},(_,i)=>[i%2?x1:x0,y0+(y1-y0)*i/(n-1)]);
 await scrib('fill',2,[[850,150]]);await scrib('crayon',6,zig(450,360,830,720,16));await scrib('pencil',10,zig(420,320,590,560,22));await scrib('marker',8,zig(160,300,480,600,9));
 await scrib('brush',4,zig(30,860,970,980,6));await scrib('glitter',17,[[60,300],[120,500],[60,620]]);await scrib('stamp',0,[[900,350],[930,520]]);await scrib('fill',17,[[330,200]]);
 await p.waitForTimeout(900);await p.screenshot({path:O+name+'-3.png'});
 const sc=await p.evaluate(()=>[document.documentElement.scrollWidth,innerWidth,__game.undo,__game.talking,__game.audio&&__game.audio.state,__game.tale]);console.log(name,JSON.stringify(sc));
 return {c,p,P};};
const a=await run('tel',{...devices['iPhone 13']});
const p=a.p;
// colore solo dentro la zona: sole pieno, fuori vuoto
const px=(x,y)=>p.evaluate(([x,y])=>[...document.getElementById('cPaint').getContext('2d').getImageData(x,y,1,1).data],[x,y]);
console.log('sole',await px(850,150),'cielo',await px(700,150),'sfondo accanto al pastello',await px(850,700));
await p.click('#bUndo');await p.click('#bRedo');
await p.click('#bSave');await p.waitForTimeout(300);await p.screenshot({path:O+'tel-4.png'});await p.click('#dSave [data-x]');
await p.click('#top .bGrown');await p.screenshot({path:O+'tel-5.png'});
for(const l of ['en','fr','pt','es','it']){await p.selectOption('#lang',l);}
await p.click('#dMenu [data-x]');
await p.click('#bBack');await p.waitForTimeout(500);await p.screenshot({path:O+'tel-6.png'});
await p.reload();await p.click('#bPlay');await p.click('#cards [data-id=elephant]');await p.waitForTimeout(700);console.log('dopo riapertura, sole',await px(850,150));
// tastiera
await p.evaluate(()=>{__game.S.tool='marker'});await p.focus('#paper');await p.keyboard.press('Space');for(let i=0;i<5;i++)await p.keyboard.press('ArrowRight');await p.keyboard.press('Space');console.log('annulla disponibili dopo tastiera',await p.evaluate(()=>__game.undo));
await p.click('#bClear');await p.click('#bYes');console.log('pulito',await px(850,150));await p.click('#bUndo');console.log('ripreso',await px(850,150));
// ogni disegno ha zone chiuse
for(const id of await p.evaluate(()=>Object.keys(ART))){await p.evaluate(i=>open(i,true),id);await p.waitForFunction(()=>!__game.loading);process.stdout.write(id+':'+await p.evaluate(()=>{const n={};for(const v of labels)n[v]=(n[v]||0)+1;return Object.entries(n).filter(([k,v])=>k!='0'&&v>300).length+'/'+Object.entries(n).filter(([k,v])=>k!='0'&&v<=300).length})+' ');}
console.log();
if(process.argv[2]!=='tel'){await run('pc',{viewport:{width:1280,height:800}});await run('oriz',{viewport:{width:844,height:390},hasTouch:true});await run('tablet',{viewport:{width:768,height:1024}});}
console.log('errori',err);await b.close();W.close()})()
