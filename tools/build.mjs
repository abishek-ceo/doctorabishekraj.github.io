#!/usr/bin/env node
// Static page builder for abishekhospital.com (no dependencies, Node 18+).
//   node tools/build.mjs
// Generates every HTML page, assets/icons.svg, sitemap.xml, robots.txt, llms.txt and llms-full.txt from the content in tools/.
// Never touches CNAME, doctor.png, hospital-logo.png or anything under assets/img/ and assets/fonts/.
import fs from 'node:fs';
import path from 'node:path';
import crypto from 'node:crypto';
import { fileURLToPath } from 'node:url';
import { site, services, districts, stats, social, reviews, online, indexNowKey, say } from './site.mjs';
import { renderPage, setSprite, usedIcons, stripTags, esc } from './lib.mjs';
import maternityPages from './pages/maternity.mjs';
import gynaePages from './pages/gynae.mjs';
import moreCarePages from './pages/more-care.mjs';
import addedCarePages from './pages/added-care.mjs';
import { home, doctor, videos, contact, faq, allFaqs } from './pages/core.mjs';
import { gallery, privacy, notFound, abroad } from './pages/misc.mjs';
import { dueDate, visitReminder } from './pages/tools.mjs';
import { hub, regionPages, tamilPage } from './pages/regions.mjs';
import { guidesHub, guidePages, taGuidePages } from './pages/guides.mjs';
import { servicesHub, taServicesHub } from './pages/services-hub.mjs';
import { taServicePages } from './pages/ta-services.mjs';
import { onlinePage, taOnlinePage, termsPage } from './pages/online.mjs';

const ROOT = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const rd = (p) => fs.readFileSync(path.join(ROOT, p), 'utf8');
const exists = (p) => fs.existsSync(path.join(ROOT, p));
const write = (p, data) => { fs.mkdirSync(path.dirname(path.join(ROOT, p)), { recursive: true }); fs.writeFileSync(path.join(ROOT, p), data); };
const hash = (s) => crypto.createHash('md5').update(s).digest('hex').slice(0, 8);
const today = new Date().toISOString().slice(0, 10);
// Real "last modified" dates: tools/lastmod.json remembers a fingerprint of every page's title, description and main text. A page only gets today's date when those change
// (a new menu, footer or style does not count),
// so the sitemap <lastmod> and the schema dateModified stay truthful (search engines ignore lastmod when every page claims to change every day).
const fingerprint = (html) => hash([/<title>[^<]*<\/title>/, /<meta name="description" content="[^"]*">/, /<main[\s\S]*<\/main>/]
  .map((re) => (html.match(re) || [''])[0]).join('\n').replace(/\?v=[0-9a-f]+/g, '').replace(/@@LASTMOD@@|\d{4}-\d{2}-\d{2}/g, 'D'));
const LASTMOD_FILE = 'tools/lastmod.json';
const lastmod = exists(LASTMOD_FILE) ? JSON.parse(rd(LASTMOD_FILE)) : {};
const newLastmod = {};
const modDate = {};

if (!exists('CNAME') || rd('CNAME').trim() !== 'abishekhospital.com') throw new Error('CNAME is missing or changed: refusing to build (it would break the custom domain).');

// ---- optional hospital photos (made by tools/make-images.py from the photos/ folder) ----
const photos = exists('assets/img/photos/photos.json') ? JSON.parse(rd('assets/img/photos/photos.json')) : [];
const captions = exists('photos/captions.json') ? JSON.parse(rd('photos/captions.json')) : {};
for (const p of photos) if (!captions[p.id]) console.warn(`  ! photo "${p.id}" has no entry in photos/captions.json (using a generic alt text)`);
const ordered = photos.slice().sort((a, b) => (captions[a.id]?.order ?? 99) - (captions[b.id]?.order ?? 99));

const pages = [
  home, ...maternityPages, ...gynaePages, ...moreCarePages, ...addedCarePages, servicesHub, taServicesHub, hub, ...regionPages, tamilPage, guidesHub, ...guidePages, ...taGuidePages, ...taServicePages, ...(online.enabled ? [onlinePage, taOnlinePage] : []), doctor, videos, contact, faq,
  ...(ordered.length ? [gallery] : []),
  dueDate, visitReminder,
  abroad, privacy, ...(online.enabled ? [termsPage] : []), notFound,
];

const ctx = {
  enhanceHref: `/assets/css/enhance.css?v=${hash(rd('assets/css/enhance.css'))}`,   // loaded after first paint (media=print trick), see lib.mjs
  css: rd('tools/site.css').trim(),   // inlined into every page's <head>: no separate stylesheet request to wait for on a slow network
  jsHref: `/assets/js/site.js?v=${hash(rd('assets/js/site.js'))}`,
  toolsJsHref: `/assets/js/tools.js?v=${hash(rd('assets/js/tools.js'))}`,
  photos: ordered,
  captions,
  hasGallery: ordered.length > 0,
};

// ---- pass 1: render to learn which icons are used; build the sprite; pass 2: final output ----
pages.forEach((p) => renderPage(p, ctx));
const lib = JSON.parse(rd('tools/icons.json'));
const missing = [...usedIcons].filter((n) => !lib.icons[n]);
if (missing.length) throw new Error(`Icons missing from tools/icons.json: ${missing.join(', ')}`);
const symbols = [...usedIcons].sort().map((n) => `<symbol id="${n}" viewBox="0 0 24 24">${lib.icons[n].svg}</symbol>`).join('');
const sprite = `<svg xmlns="http://www.w3.org/2000/svg"><!-- ${lib._licenses} -->${symbols}</svg>\n`;
write('assets/icons.svg', sprite);
setSprite(`/assets/icons.svg?v=${hash(sprite)}`);

const outFile = (p) => (p === '/' ? 'index.html' : p.endsWith('/') ? `${p.slice(1)}index.html` : p.slice(1));
const report = [];
for (const page of pages) {
  let html = renderPage(page, ctx);
  const fp = fingerprint(html);
  const prev = lastmod[page.path];
  const date = prev && prev.h === fp ? prev.d : today;
  newLastmod[page.path] = { h: fp, d: date };
  modDate[page.path] = date;
  html = html.replaceAll('@@LASTMOD@@', date);
  write(outFile(page.path), html);
  const h1s = (html.match(/<h1[\s>]/g) || []).length;
  const warn = [];
  if (h1s !== 1) warn.push(`${h1s} <h1>`);
  if (page.title.length > 75) warn.push(`title ${page.title.length} chars`);
  if (page.description.length > 165) warn.push(`description ${page.description.length} chars`);
  report.push(`${outFile(page.path).padEnd(52)} ${(Buffer.byteLength(html) / 1024).toFixed(1).padStart(6)} KB  ${warn.length ? '! ' + warn.join(', ') : ''}`);
}
write(LASTMOD_FILE, JSON.stringify(Object.fromEntries(Object.keys(newLastmod).sort().map((k) => [k, newLastmod[k]])), null, 1) + '\n');
if (!ctx.hasGallery && exists('gallery/index.html')) fs.rmSync(path.join(ROOT, 'gallery'), { recursive: true });
// Pages taken off the site (the online consultation ones, see ONLINE_ENABLED in site.mjs) are still in Google, so forward visitors instead of showing "not found".
// Search engines treat an instant meta refresh as a permanent redirect.
for (const [dir, to] of online.enabled ? [] : [[online.slug, '/contact/'], [`ta/${online.slug}`, '/ta/'], ['terms-and-refunds', '/']]) write(`${dir}/index.html`, `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="default-src 'none'; base-uri 'none'; form-action 'none'">
<meta name="referrer" content="strict-origin-when-cross-origin">
<meta name="viewport" content="width=device-width,initial-scale=1">
<title>Page moved | ${esc(site.name)}</title>
<meta http-equiv="refresh" content="0; url=${to}">
<link rel="canonical" href="${site.url}${to}">
</head>
<body><p>This page has moved. <a href="${to}">Continue to ${esc(site.name)}</a>.</p></body>
</html>
`);

write(`${indexNowKey}.txt`, indexNowKey);   // IndexNow ownership file (see site.mjs)

// ---- sitemap + robots ----
const indexable = pages.filter((p) => !p.noindex);   // no <changefreq>/<priority>: search engines ignore them
write('sitemap.xml', `<?xml version="1.0" encoding="UTF-8"?>\n<urlset xmlns="http://www.sitemaps.org/schemas/sitemap/0.9" xmlns:xhtml="http://www.w3.org/1999/xhtml">\n` +
  indexable.map((p) => `  <url>\n    <loc>${site.url}${p.path}</loc>\n    <lastmod>${modDate[p.path]}</lastmod>\n` +
    (p.alternates ? p.alternates.map(([l, h]) => `    <xhtml:link rel="alternate" hreflang="${l}" href="${site.url}${h}"/>\n`).join('') : '') + `  </url>`).join('\n') + `\n</urlset>\n`);
// AI search and assistant crawlers are named on purpose: they are already allowed by the * rule, and naming them makes the intent explicit.
// (Blocking any of them would stop that assistant from reading or quoting the site.)
const aiBots = ['GPTBot', 'OAI-SearchBot', 'ChatGPT-User', 'ClaudeBot', 'Claude-SearchBot', 'Claude-User', 'PerplexityBot', 'Perplexity-User', 'Google-Extended', 'Applebot-Extended', 'Bingbot', 'Amazonbot', 'Meta-ExternalAgent', 'DuckAssistBot', 'CCBot'];
const rules = 'Allow: /\nDisallow: /tools/\nDisallow: /photos/\n';
write('robots.txt', `User-agent: *\n${rules}\n${aiBots.map((b) => `User-agent: ${b}\n${rules}`).join('\n')}\nSitemap: ${site.url}/sitemap.xml\n`);

// ---- map/index.html: the small page inside the "Find us" map boxes (map.js draws the map, key.js holds the key). ----
const locator = {
  locations: [{ ...site.maps.locator, coords: { lat: site.geo.lat, lng: site.geo.lng } }],
  mapOptions: { center: { lat: site.geo.lat, lng: site.geo.lng }, fullscreenControl: true, mapTypeControl: false, streetViewControl: false, zoom: 17, zoomControl: true, maxZoom: 17, mapId: '' },
  capabilities: { input: false, autocomplete: false, directions: false, distanceMatrix: false, details: false, actions: false },
};
// Google's Maps script needs more than the rest of the site allows, so this frame has its own Content-Security-Policy (from Google's CSP guide)
// and the site's pages stay strict.
const mapCsp = [
  "default-src 'self'",
  "script-src 'self' 'unsafe-eval' blob: https://*.googleapis.com https://*.gstatic.com *.google.com https://*.ggpht.com *.googleusercontent.com",
  "style-src 'self' 'unsafe-inline' https://fonts.googleapis.com",
  "img-src 'self' data: https://*.googleapis.com https://*.gstatic.com *.google.com *.googleusercontent.com",
  "connect-src 'self' data: blob: https://*.googleapis.com *.google.com https://*.gstatic.com",
  'font-src https://fonts.gstatic.com',
  'frame-src *.google.com',
  'worker-src blob:',
  "base-uri 'none'",
  "object-src 'none'",
  "form-action 'none'",
].join('; ');
write('map/index.html', `<!doctype html>
<html lang="en">
<head>
<meta charset="utf-8">
<meta http-equiv="Content-Security-Policy" content="${mapCsp}">
<meta name="viewport" content="width=device-width,initial-scale=1">
<meta name="robots" content="noindex">
<meta name="referrer" content="strict-origin-when-cross-origin">
<title>Map of ${esc(site.name)}</title>
<style>html,body{height:100%;margin:0}gmpx-store-locator{width:100%;height:100%;--gmpx-color-surface:#fff;--gmpx-color-on-surface:#212121;--gmpx-color-on-surface-variant:#757575;--gmpx-color-primary:#1967d2;--gmpx-color-outline:#e0e0e0;--gmpx-fixed-panel-width-row-layout:28.5em;--gmpx-fixed-panel-height-column-layout:170px;--gmpx-font-family-base:"Roboto",sans-serif;--gmpx-font-family-headings:"Roboto",sans-serif;--gmpx-font-size-base:0.875rem}</style>
</head>
<body data-config="${esc(JSON.stringify(locator))}" data-fallback="${esc(site.maps.embed)}">
<script src="/map/key.js"></script>
<script src="/map/map.js"></script>
</body>
</html>
`);

// ---- llms.txt and llms-full.txt: plain-language summaries for AI assistants (all facts come from tools/site.mjs and the page generators) ----
const abs = (p) => site.url + p;
const D = site.doctor.name;
const addr = `${site.address.line1}, ${site.address.area}, ${site.address.city} - ${site.address.pin}, ${site.address.state}, India`;
const facts = [
  `Name: ${site.name} (also written ${site.altName}), ${site.address.city}, ${site.address.state}, India`,
  `What it is: a women's health and maternity hospital (obstetrics and gynaecology). One hospital, at Erode Fort. There are no branches in other cities.`,
  `Address: ${addr}`,
  `Doctor: ${D}, ${site.doctor.role}, Academic Topper from ${site.doctor.college}${site.doctor.reg ? `. ${site.doctor.reg.body} registration number ${site.doctor.reg.no} (as supplied by the doctor)` : ''}. Over 40,000 safe deliveries.`,
  `Outpatient clinic hours: ${site.hours.opd}. Emergency care: ${site.hours.emergency}.`,
  `${say('Phone and WhatsApp', 'Phone')}: ${site.phone.intl}. Email: ${site.email}`,
  `Languages: Tamil and English. Tamil pages: ${abs('/ta/')}`,
  ...(online.enabled ? [`Online consultation (audio or video call with the gynaecologist): Rs ${online.fee} for up to ${online.minutes} minutes; the time slot is confirmed on WhatsApp based on the doctor's availability. ${abs('/' + online.slug + '/')}`] : []),
  `Reviews: ${reviews.rating} rating from ${reviews.count} Google reviews (as shown on the hospital's Google Business Profile, November 2026). See them at ${reviews.view}`,
  `Numbers published by the hospital: ${stats.map((s) => `${s.n} ${s.label}`).join('; ')}.`,
  `Official channels: website ${site.url}; YouTube ${social[0].url} (${social[0].handle}); Instagram ${social[1].url}; Facebook ${social[2].url}`,
  `Google Maps: ${site.maps.view}`,
];
const svc = services.map((x) => `- [${x.short}](${abs('/' + x.slug + '/')}): ${x.blurb}`);
const enPages = [...guidePagesList()];
function guidePagesList() { return pages.filter((p) => p.path.startsWith('/women-health-guides/') && p.path !== '/women-health-guides/' && p.lang !== 'ta'); }
const guides = enPages.map((p) => `- [${stripTags(p.title)}](${abs(p.path)}): ${stripTags(p.description)}`);
const towns = districts.map((d) => `- [${d.name}](${abs('/womens-hospital-tamil-nadu/' + d.slug + '/')}): about ${d.km} km from Erode Fort, ${d.time} by road`);
const tamilPages = pages.filter((p) => p.lang === 'ta' && !p.noindex).map((p) => `- [${stripTags(p.title)}](${abs(p.path)})`);
const note = 'Health information on this website is general information, not a diagnosis or a substitute for an examination. In an emergency, go to the nearest hospital or call 108 / 112.';
write('llms.txt', `# ${site.name}, Erode, Tamil Nadu

> ${site.name} is a women's health and maternity hospital at Erode Fort, Tamil Nadu, India, led by ${D}, ${site.doctor.role}. It provides pregnancy and delivery care (normal, painless/epidural and caesarean), high-risk pregnancy care, gynaecology, PCOS treatment, fertility and IUI treatment, laparoscopic (keyhole) surgery${online.enabled ? ' and online consultation' : ''}. Emergency care is available 24 hours.

## Key facts
${facts.map((f) => `- ${f}`).join('\n')}

## Services
${svc.join('\n')}

## Main pages
- [Home](${abs('/')}): overview, services and contact
- [Our services](${abs('/services/')}): every service in one place, with a short summary and a link to each
- [Dr. Jayanthi Prabakaran](${abs(doctor.path)}): the doctor
- [FAQs](${abs('/faq/')}): answers to common questions
- [Contact and directions](${abs('/contact/')}): address, map, phone, hours
- [Women's health guides](${abs('/women-health-guides/')}): plain-language guides
- [Visiting from other towns](${abs('/womens-hospital-tamil-nadu/')}): travel from nearby towns
- [Videos](${abs('/videos/')}): free Tamil health videos on YouTube

## Women's health guides
${guides.join('\n')}

## Towns we serve
${towns.join('\n')}

## Tamil pages
${tamilPages.join('\n')}

## Optional
- [Full text version of this summary, with all FAQs](${abs('/llms-full.txt')})

${note}
`);
write('llms-full.txt', `# ${site.name}, Erode, Tamil Nadu: full summary

${site.name} is a women's health and maternity hospital at Erode Fort, Tamil Nadu, India. This file collects the hospital's key facts and frequently asked questions in one place. Source: ${site.url}

## Key facts
${facts.map((f) => `- ${f}`).join('\n')}

## Services
${services.map((x) => `### ${x.short}\n${x.blurb}\nPage: ${abs('/' + x.slug + '/')}`).join('\n\n')}

## Frequently asked questions
${allFaqs.map(([q, a]) => `### ${stripTags(q)}\n${stripTags(a)}`).join('\n\n')}

## Towns we serve
${towns.join('\n')}

${note}
`);


console.log(`Built ${pages.length} pages (${usedIcons.size} icons in sprite, ${(sprite.length / 1024).toFixed(1)} KB)${ctx.hasGallery ? `, ${ordered.length} gallery photos` : ', no gallery photos yet'}`);
console.log(report.join('\n'));
