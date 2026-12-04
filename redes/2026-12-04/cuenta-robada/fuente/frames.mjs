import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
const mode=process.argv[2]||'check', outdir=process.argv[3]||'frames';
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:1080,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message)); p.on('console',m=>console.log(m.text()));
await p.goto('file://'+process.cwd()+'/reel.html'); await p.waitForSelector('html[data-listo]',{timeout:20000});
const fs=await import('fs'); fs.mkdirSync(outdir,{recursive:true});
const times = mode==='check' ? process.argv.slice(4).map(Number) : Array.from({length:900},(_,i)=>i/30);
for(let i=0;i<times.length;i++){ await p.evaluate(t=>render(t),times[i]);
  const name = mode==='check' ? `${outdir}/t${times[i].toFixed(2)}.jpg` : `${outdir}/${String(i).padStart(4,'0')}.jpg`;
  await p.screenshot({path:name,type:'jpeg',quality:mode==='check'?85:93}); }
await b.close();
