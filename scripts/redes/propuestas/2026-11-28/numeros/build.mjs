import { chromium } from '/opt/node22/lib/node_modules/playwright/index.mjs';
const b = await chromium.launch({ executablePath: '/opt/pw-browsers/chromium', args: ['--allow-file-access-from-files'] });
const p = await b.newPage({ viewport: { width: 8640, height: 3840 } });
await p.goto('file://' + process.cwd() + '/p.html');
await p.evaluate(() => document.fonts.ready);
for (const id of ['s1','s2','s3','s4','s5','s6','s7']) {
  await (await p.$('#' + id)).screenshot({ path: 'historia-' + id.slice(1) + '.jpg', type: 'jpeg', quality: 92 });
}
for (const id of ['r1','r2','r3','r4','r5','r6','r7','r8']) {
  await (await p.$('#' + id)).screenshot({ path: 'reel-' + id.slice(1) + '.jpg', type: 'jpeg', quality: 92 });
}
await b.close();
