import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:3240,height:1920}});
p.on('pageerror',e=>console.log('ERR',e.message));
await p.goto('file://'+process.cwd()+'/historia.html'); await p.waitForSelector('html[data-listo]');
await p.waitForTimeout(300);
for(let i=0;i<3;i++) await p.screenshot({path:`../historia-${i+1}.png`,clip:{x:i*1080,y:0,width:1080,height:1920}});
await p.screenshot({path:'hist-all.jpg',type:'jpeg',quality:85});
await b.close();
