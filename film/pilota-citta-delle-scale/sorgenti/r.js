const{chromium}=require('playwright'),fs=require('fs'),{spawn}=require('child_process');
(async()=>{const[,,mode,a,b,out]=process.argv,tl=JSON.parse(fs.readFileSync('tl.json'));
const br=await chromium.launch(),pg=await br.newPage({viewport:{width:1920,height:1080}});pg.on('pageerror',e=>console.log('ERR',e.message));
await pg.setContent(`<style>${fs.readFileSync('font.css')}</style><body style="margin:0;font-family:Fredoka">x<canvas id=c width=1920 height=1080></canvas>`);
await pg.addScriptTag({content:fs.readFileSync('film.js','utf8').replace('/*GAME*/',()=>fs.readFileSync('lib_game.js','utf8'))+`;E=${JSON.stringify(tl.ev)};ENV=${JSON.stringify(tl.env)};`});
await pg.evaluate(()=>document.fonts.load('700 100px Fredoka'));
const shot=(t,q=.95)=>pg.evaluate(([t,q])=>{render(t);return cv.toDataURL('image/jpeg',q).slice(23)},[t,q]).then(s=>Buffer.from(s,'base64'));
if(mode==='s'){for(const k of a.split(',')){const[e,o]=k.replace('-','+-').split('+'),t=(tl.ev[e]??+e)+(+o||0);fs.writeFileSync(`shots/${b}_${String(a.split(',').indexOf(k)).padStart(2,'0')}.jpg`,await shot(t,.9))}}
else{const ff=spawn('ffmpeg',['-y','-loglevel','error','-f','image2pipe','-framerate','30','-c:v','mjpeg','-i','-','-c:v','libx264','-threads','1','-preset','fast','-crf','21','-tune','animation','-pix_fmt','yuv420p',out]);ff.stderr.pipe(process.stderr);ff.on('exit',c=>{if(c)process.exit(1)});
for(let f=+a;f<+b;f++)if(!ff.stdin.write(await shot(f/30)))await new Promise(r=>ff.stdin.once('drain',r));ff.stdin.end();await new Promise(r=>ff.on('close',r))}
await br.close()})()
