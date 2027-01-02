const {chromium}=require('/opt/node-tools/node_modules/playwright');const only=process.argv[2];
(async()=>{const W=await require('./server.js')(__dirname+'/out');const b=await chromium.launch();
await Promise.all((only?[only]:['it','en','fr','pt','es']).map(async l=>{const c=await b.newContext({viewport:{width:1200,height:630},locale:l});const p=await c.newPage();await p.goto(W.url);await p.waitForTimeout(700);
await p.screenshot({path:`shots/anteprima-${l}.png`});await p.setViewportSize({width:1280,height:720});await p.waitForTimeout(400);await p.screenshot({path:`shots/${l}-1.png`});
await p.click('#bPlay');await p.waitForTimeout(400);await p.click('#themes [data-id=animals]');await p.waitForTimeout(500);await p.screenshot({path:`shots/${l}-2.png`});
let n=3;for(const [th,id,tool,keep] of [['dinos','trex','crayon',.72],['sea','octopus','fill',.85],['party','easteregg','marker',.8]]){
 if(n>3){await p.click('#bBack');await p.waitForTimeout(500);}await p.click(`#themes [data-id=${th}]`);await p.waitForTimeout(300);await p.click(`#cards [data-id=${id}]`);await p.waitForFunction(()=>!__game.loading);
 const todo=await p.evaluate(async([id,keep])=>{const im=await art(id,true,1000),cv=mk(1000),g=cv.getContext('2d');g.drawImage(im,0,0,1000,1000);const d=g.getImageData(0,0,1000,1000).data;const R={};for(let y=20;y<980;y+=6)for(let x=20;x<980;x+=6){const k=labels[y*1000+x];if(!k)continue;let ok=1;for(const [a,b] of [[-9,0],[9,0],[0,-9],[0,9]])if(labels[(y+b)*1000+x+a]!==k)ok=0;if(ok)(R[k]=R[k]||[]).push([x,y]);}
  const pal=[...document.querySelectorAll('#colors [data-i]')].map(e=>{const m=getComputedStyle(e).getPropertyValue('--c')||'';return m.trim()});return {pal,r:Object.values(R).filter(a=>a.length>2).map((a,i)=>{const q=a[a.length>>1],o=(q[1]*1000+q[0])*4;return{q,n:a.length,c:[d[o],d[o+1],d[o+2],d[o+3]]}}).sort((a,b)=>b.n-a.n)}},[id,keep]);
 const COL=await p.evaluate(()=>typeof COLORS!=='undefined'?COLORS:null);if(!COL){console.log('tavolozza?',todo.pal);break;}
 const rgb=h=>[1,3,5].map(i=>parseInt(h.substr(i,2),16));const bx=await p.locator('#paper').boundingBox();const at=(x,y)=>[bx.x+x/1000*bx.width,bx.y+y/1000*bx.height];
 await p.click('#tools [data-i=fill]');let i=0;for(const r of todo.r){if(i++/todo.r.length>keep)break;if(r.c[3]<9&&tool!=='fill')continue;const c=r.c[3]<9?[200,235,255]:r.c;let bi=0,bd=1e9;COL.forEach((h,j)=>{if(!/^#/.test(h)||(j>13&&j<17))return;const d=rgb(h).reduce((s,v,k)=>s+(v-c[k])**2,0);if(d<bd){bd=d;bi=j}});await p.click(`#colors [data-i="${bi}"]`);await p.mouse.click(...at(...r.q));}
 await p.click('#colors [data-i="17"]');await p.click('#tools [data-i=glitter]');await p.mouse.move(...at(60,80));await p.mouse.down();for(let k=0;k<9;k++)await p.mouse.move(...at(60+k*35,80+(k%2)*60),{steps:4});await p.mouse.up();
 await p.click('#tools [data-i='+tool+']');await p.waitForTimeout(700);await p.screenshot({path:`shots/${l}-${n++}.png`});}
await c.close();}));await b.close();W.close()})()
