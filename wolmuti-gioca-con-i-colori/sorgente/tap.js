// Doppio tocco in ogni schermata: lo schermo non deve ingrandirsi e ogni elemento deve avere touch-action che lo impedisce.
const {chromium,devices}=require('/opt/node-tools/node_modules/playwright');
(async()=>{const b=await chromium.launch();let bad=0;for(const d of ['iPhone 13','Pixel 7']){const c=await b.newContext({...devices[d],locale:'it-IT'}),p=await c.newPage(),s=await c.newCDPSession(p);await p.goto('file://'+(process.argv[2]||__dirname+'/out/index.html'));
const tap=async(x,y)=>{for(let i=0;i<2;i++){await s.send('Input.dispatchTouchEvent',{type:'touchStart',touchPoints:[{x,y}]});await s.send('Input.dispatchTouchEvent',{type:'touchEnd',touchPoints:[]});await p.waitForTimeout(60);}await p.waitForTimeout(350);};
const check=async(n,pts)=>{for(const q of pts)await tap(...q);const r=await p.evaluate(()=>({z:visualViewport.scale,t:[...document.querySelectorAll('*')].filter(e=>!['manipulation','pinch-zoom','none'].includes(getComputedStyle(e).touchAction)).length,demo:/\bdemo\b/i.test(document.body.innerText),games:document.body.innerText.includes('Wolmuti Games')}));if(r.z!==1||r.t||r.demo)bad++;console.log(d,n,JSON.stringify(r));};
await check('inizio',[[200,120],[195,330],[60,60]]);await p.evaluate(()=>goPick());await p.waitForTimeout(300);await check('scelta titolo',[[250,30]]);
await p.evaluate(()=>open('trex',true));await p.waitForFunction(()=>!__game.loading);const bx=async q=>{const r=await p.locator(q).first().boundingBox();return[r.x+r.width/2,r.y+r.height/2]};
await check('foglio',[await bx('#paper'),await bx('#colors button'),await bx('#colors button:nth-child(3)'),await bx('#tools button:nth-child(2)'),await bx('#bubble')]);
await p.evaluate(()=>document.querySelector('#top .bGrown').click());await p.waitForTimeout(300);await check('menu',[[195,200],[195,420]]);await c.close();}
await b.close();console.log(bad?'NON VA '+bad:'ok');process.exit(bad?1:0)})()
