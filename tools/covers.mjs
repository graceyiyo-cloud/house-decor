// 重拍房型選單的圖（img/）：npm run build → npm i --no-save playwright-core → node tools/covers.mjs
import { chromium } from 'playwright-core';
import { mkdirSync, writeFileSync } from 'node:fs';
import { fileURLToPath } from 'node:url';
import { TEMPLATES } from '../src/templates.js';

const root = new URL('../', import.meta.url), list = TEMPLATES.filter((t) => t.im !== 'empty').flatMap((t) => [[t, 0], [t, 1]]);
mkdirSync(fileURLToPath(new URL('img/', root)), { recursive: true });
const b = await chromium.launch({ channel: 'msedge', args: ['--enable-unsafe-swiftshader', '--ignore-gpu-blocklist'] });
await Promise.all([0, 1, 2, 3].map(async () => {
  const p = await (await b.newContext({ viewport: { width: 560, height: 420 }, reducedMotion: 'reduce' })).newPage(), cdp = await p.context().newCDPSession(p);
  await p.goto(new URL('index.html', root).href); await p.addStyleTag({ content: 'body>:not(canvas){display:none!important}' });
  const click = (s, t = '') => p.evaluate(([s, t]) => [...document.querySelectorAll(s)].find((x) => x.textContent.startsWith(t)).click(), [s, t]);
  for (let j; (j = list.shift());) {
    const [t, bare] = j; await click('#plans'); await click('.pickrow .chip', bare ? '空屋' : '附家具'); await click('.plans button', t.n);
    await click('#floors button', t.f().floors.length + 'F'); await click('#view'); await p.waitForTimeout(150); await click('#view');
    let data = '', last; for (let i = 0; i < 24 && (!i || data !== last); i++) { last = data; await p.waitForTimeout(i ? 700 : 2600); ({ data } = await cdp.send('Page.captureScreenshot', { format: 'webp', quality: 82 })); } // 等柔光疊完、畫面不再變化
    writeFileSync(fileURLToPath(new URL(`img/${t.im}${bare ? '-0' : ''}.webp`, root)), Buffer.from(data, 'base64'));
  }
}));
await b.close();
