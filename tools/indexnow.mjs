// Tell Bing and other IndexNow search engines about new pages once they are live:  node tools/indexnow.mjs /path/ /path/
import { site, indexNowKey } from './site.mjs';

const urlList = process.argv.slice(2).map((p) => site.url + p);
for (let i = 0; i < 40 && !(await fetch(urlList[0], { cache: 'no-store' })).ok; i++) await new Promise((r) => setTimeout(r, 15000));
const res = await fetch('https://api.indexnow.org/indexnow', {
  method: 'POST', headers: { 'Content-Type': 'application/json' },
  body: JSON.stringify({ host: new URL(site.url).host, key: indexNowKey, keyLocation: `${site.url}/${indexNowKey}.txt`, urlList }),
});
console.log('IndexNow answered', res.status);
