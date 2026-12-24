// Which scheduled articles are due today but not yet on the site? Prints "due=/path/ /path/" for the publish workflow.
import fs from 'node:fs';
import { guidePages, taGuidePages } from './pages/guides.mjs';

const root = new URL('..', import.meta.url);
const due = [...guidePages, ...taGuidePages].map((p) => p.path).filter((p) => !fs.existsSync(new URL(`.${p}index.html`, root)));
console.log(`due=${due.join(' ')}`);
