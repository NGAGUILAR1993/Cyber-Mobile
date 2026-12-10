import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
const b=await chromium.launch({executablePath:'/opt/pw-browsers/chromium',args:['--allow-file-access-from-files']});
const p=await b.newPage({viewport:{width:2160,height:1350}});
await p.goto('file://'+process.cwd()+'/c.html');await p.waitForSelector('html[data-listo]');
await p.screenshot({path:'placa-1.png',clip:{x:0,y:0,width:1080,height:1350}});
await p.screenshot({path:'placa-2.png',clip:{x:1080,y:0,width:1080,height:1350}});
await p.screenshot({path:'hoja.jpg',type:'jpeg',quality:80});await b.close();
