// Home, doctor, videos, contact and FAQ pages.
import { site, social, stats, services, areas, districts, tamil, reviews, online, say, WHATSAPP_ENABLED } from '../site.mjs';
import { icon, esc, ratingLine, btnWA, btnCall, btnDir, btnReview, socialList, faqBlock, serviceCards, ctaBand, crumbs, wa, tel, doctorUrl, slugUrl, videoCard, videoTile, videoSection, statusLine, hubUrl, regionUrl } from '../lib.mjs';
import { videoList, videoGroups, placements } from '../videos.mjs';

const P = site.phone.display;
const D = site.doctor.name;
const YT = social[0].url, IG = social[1].url;

/* ---------- shared blocks ---------- */
const photoImg = (p, alt, sizes, eager = false) => {
  const widths = Object.keys(p.files).map(Number).sort((a, b) => a - b);
  const w0 = widths[0];
  const srcset = widths.map((w) => `/assets/img/photos/${p.files[w]} ${w}w`).join(', ');
  return `<img src="/assets/img/photos/${p.files[w0]}" srcset="${srcset}" sizes="${sizes}" width="${w0}" height="${Math.round(w0 * p.height / p.width)}" ${eager ? 'fetchpriority="high"' : 'loading="lazy" decoding="async"'} alt="${alt}">`;
};

// Photos keep their natural shape (masonry columns) and are shown at natural size: the supplied files are small thumbnails.
export function galleryGrid(ctx, items, { uniform = false, eager = 0 } = {}) {
  const cls = uniform ? `gallery uniform${items.length % 2 ? ' odd' : ''}" style="--n:${Math.min(items.length, 4)}` : 'gallery';
  return `<div class="${cls}">` + items.map((p, i) => {
    const cap = ctx.captions[p.id] || {};
    const img = photoImg(p, esc(cap.alt || 'Abishek Hospital, Erode Fort'), '(min-width:1100px) 360px, (min-width:600px) 33vw, 50vw', i < eager);
    return `<figure>${img}${cap.caption ? `<figcaption>${esc(cap.caption)}</figcaption>` : ''}</figure>`;
  }).join('') + `</div>`;
}

export function lookForPhoto(ctx) {
  const p = ctx.photos.find((x) => x.id === 'hospital-entrance');
  if (!p) return '';
  const cap = ctx.captions[p.id] || {};
  return `<figure class="look-for">${photoImg(p, esc(cap.alt || 'Abishek Hospital entrance'), '(min-width:768px) 520px, 100vw')}<figcaption>Look for the Abishek Hospital signboard above the entrance at Erode Fort.</figcaption></figure>`;
}

export const mapCard = (lang) => {
  const ta = lang === 'ta';
  const address = ta
    ? `எண்.18, பேருந்து நிலையம் அருகில், பாரதி தெரு,<br>ஈரோடு கோட்டை, ஈரோடு – ${site.address.pin}`
    : `${site.address.line1},<br>${site.address.area}, ${site.address.city} – ${site.address.pin}`;
  return `<div class="map-card"${ta ? ' lang="ta"' : ''}><div><span class="pin">${icon('pin')}</span><p>${address}</p>
<div class="btn-row" style="justify-content:center;margin-top:0"><button class="btn btn-primary btn-sm" type="button" data-map="${site.maps.frame}" data-title="${ta ? 'அபிஷேக் மருத்துவமனை வரைபடம்' : 'Map showing Abishek Hospital, Erode Fort'}">${icon('pin')} ${ta ? 'வரைபடத்தைக் காட்டு' : 'Show map'}</button>
<a class="btn btn-outline btn-sm" href="${site.maps.view}" target="_blank" rel="noopener">${ta ? 'கூகுள் மேப்ஸில் திற' : 'Open in Google Maps'} ${icon('external')}</a></div></div></div>`;
};

const infoList = () => `<ul class="info-list">
<li><span class="ico">${icon('pin')}</span><div><b>Address</b> <span>${site.address.line1},<br>${site.address.area}, ${site.address.city} – ${site.address.pin}, ${site.address.state}</span><br><a href="${site.maps.directions}" target="_blank" rel="noopener">Get directions on Google Maps</a></div></li>
<li><span class="ico">${icon('phone')}</span><div><b>${say('Phone &amp; WhatsApp', 'Phone')}</b> <a href="${tel}">${site.phone.intl}</a></div></li>
<li><span class="ico">${icon('mail')}</span><div><b>Email</b> <a href="mailto:${site.email}">${site.email}</a></div></li>
<li><span class="ico">${icon('clock')}</span><div><b>Clinic hours</b> <span>${site.hours.opd}</span><br><span><b style="display:inline">Emergency care:</b> ${site.hours.emergency}</span></div></li>
</ul>`;

const socialCards = (fb = social[2]) => `<div class="soc-cards">
<a class="soc-card" href="${YT}" target="_blank" rel="noopener"><span class="ico ico-yt">${icon('youtube')}</span><span><b>YouTube</b><small>${social[0].handle}<br>New health videos in Tamil, daily</small></span></a>
<a class="soc-card" href="${IG}" target="_blank" rel="noopener"><span class="ico ico-ig">${icon('instagram')}</span><span><b>Instagram</b><small>@${social[1].handle}<br>Reels, tips and updates</small></span></a>
<a class="soc-card" href="${fb.url}" target="_blank" rel="noopener"><span class="ico ico-fb">${icon('facebook')}</span><span><b>Facebook</b><small>${fb.handle}<br>Health education and news</small></span></a>
${say(`<a class="soc-card" href="${wa('Hello Abishek Hospital')}" target="_blank" rel="noopener"><span class="ico ico-wa">${icon('whatsapp')}</span><span><b>WhatsApp</b><small>${site.phone.intl}<br>Book or ask a question</small></span></a>`, '')}
</div>`;

const statsBand = () => `<div class="stats">${stats.map((s) => `<div class="stat"><b>${s.n}</b><span>${s.label}</span></div>`).join('')}</div>`;

/* ---------- HOME ---------- */
const homeFaqs = [
  ['Where is Abishek Hospital in Erode?', `We are at ${site.address.line1}, ${site.address.area}, ${site.address.city} – ${site.address.pin}. <a href="/contact/">See the map and directions</a>.`],
  ['What are your clinic timings?', `${site.hours.opd}. Emergency care is available ${site.hours.emergency}.`],
  ['Do I need an appointment?', `You can book ${say('on WhatsApp or ', '')}by phone at ${P}, or walk in during clinic hours.`],
  ...(!online.enabled ? [] : [['Can I consult the doctor online?', `Yes. ${D} sees women by audio or video call. The fee is ₹${online.fee} for up to ${online.minutes} minutes, and we give you a slot based on the doctor’s availability. <a href="${slugUrl(online.slug)}">See how online consultation works</a>.`]]),
  ['Who is the doctor?', `${D}, Consultant Obstetrician & Gynaecologist, is an Academic Topper from Coimbatore Medical College, with over 40,000 safe deliveries. <a href="${doctorUrl}">Know more about Dr. Jayanthi Prabakaran</a>.`],
  ['Which services do you offer?', 'Pregnancy and delivery care, normal and painless (epidural) delivery, caesarean delivery, high-risk pregnancy care, postnatal care, gynaecology and lady doctor consultations, fibroid and ovarian cyst treatment, PCOS and PCOD treatment, fertility and IUI treatment, laparoscopic (keyhole) surgery, menopause care and family planning.'],
  ['Which is the best women’s hospital in Erode?', `Abishek Hospital at ${site.address.area}, ${site.address.city} is a women’s hospital offering pregnancy and delivery care, gynaecology and lady doctor consultations, PCOS and fertility treatment, and keyhole surgery, all under ${D}, Consultant Obstetrician & Gynaecologist. It is rated ${reviews.rating} on Google from ${reviews.count} reviews, and emergency care is available ${site.hours.emergency}. Please read the reviews and visit before you decide.`],
];

// Seven service pages plus the two women's-wellness services that live as sections of the gynaecology page.
const homeCards = [
  ...services.filter((s) => !s.online),   // the online consultation has its own band above the cards
  { href: `${slugUrl('gynecologist-erode')}#menopause`, short: 'Menopause Care', icon: 'sparkles', blurb: 'Guidance and treatment through perimenopause and menopause: hot flushes, sleep, mood and bone health.' },
  { href: `${slugUrl('gynecologist-erode')}#family-planning`, short: 'Family Planning', icon: 'pill', blurb: 'Personalised, affordable counselling and contraception advice for every family.' },
];

export const home = {
  path: '/',
  title: 'Best Gynecologist & Maternity Hospital, Erode | Abishek Hospital',
  description: `Gynecologist & maternity hospital in Erode, led by ${D}. Normal & painless delivery, PCOS, IUI, laparoscopy, 24/7 emergency.`,
  schemaType: 'WebPage',
  withDoctor: true,
  geo: true,
  alternates: [['en-IN', '/'], ['ta-IN', '/ta/']],
  faqs: homeFaqs,
  preload: `<link rel="preload" as="image" href="/assets/img/doctor-480.webp" imagesrcset="/assets/img/doctor-240.webp 240w, /assets/img/doctor-480.webp 480w, /assets/img/doctor-698.webp 698w" imagesizes="360px" media="(min-width:960px)" fetchpriority="high">\n`,
  render: (ctx) => `
<section class="hero"><svg class="kolam" aria-hidden="true" focusable="false"><defs><pattern id="kolam" width="120" height="120" patternUnits="userSpaceOnUse"><g fill="#C2185B"><circle cx="60" cy="12" r="2.3"/><circle cx="36" cy="36" r="2.3"/><circle cx="60" cy="36" r="2.3"/><circle cx="84" cy="36" r="2.3"/><circle cx="12" cy="60" r="2.3"/><circle cx="36" cy="60" r="2.3"/><circle cx="60" cy="60" r="2.3"/><circle cx="84" cy="60" r="2.3"/><circle cx="108" cy="60" r="2.3"/><circle cx="36" cy="84" r="2.3"/><circle cx="60" cy="84" r="2.3"/><circle cx="84" cy="84" r="2.3"/><circle cx="60" cy="108" r="2.3"/></g><g fill="none" stroke="#C2185B" stroke-width="1.6" stroke-linecap="round"><path d="M60 22C75 22 98 45 98 60C98 75 75 98 60 98C45 98 22 75 22 60C22 45 45 22 60 22Z"/><path d="M60 40C69 40 80 51 80 60C80 69 69 80 60 80C51 80 40 69 40 60C40 51 51 40 60 40Z"/></g></pattern></defs><rect width="100%" height="100%" fill="url(#kolam)"/></svg><span class="petals" aria-hidden="true"><i></i><i></i><i></i><i></i><i></i><i></i></span><div class="wrap split">
<div>
<p class="greet rise" lang="ta">${icon('heart')}<span><b>வணக்கம்!</b> அபிஷேக் மருத்துவமனைக்கு உங்களை வரவேற்கிறோம்</span></p>
${statusLine('rise')}
<div class="pill-row rise"><span class="pill">${icon('pin')} Erode Fort, Tamil Nadu</span><span class="pill">${icon('syringe')} Painless delivery</span><span class="pill">${icon('user')} Lady doctor</span></div>
<h1 class="rise d1">Gynecologist &amp; Maternity Hospital in <em>Erode</em></h1>
<span class="tamil-line rise d1" lang="ta">${tamil.hero}</span>
<p class="lead rise d2">Trusted care for every woman, at every stage. Led by ${D}, Academic Topper from Coimbatore Medical College, with over 40,000 safe deliveries, and honest, upfront pricing.</p>
<div class="btn-row rise d3">${online.enabled ? `<a class="btn btn-primary" href="${slugUrl(online.slug)}">${icon('video')} Online consultation</a>${btnWA()}${btnCall(undefined, say('btn btn-outline', 'btn btn-primary'))}` : `${btnWA(undefined, undefined, 'btn btn-primary')}${btnCall(undefined, say('btn btn-outline', 'btn btn-primary'))}`}</div>
${ratingLine('rise d3')}
<div class="trust rise d3">${[[stats[0].n, 'Safe deliveries'], [stats[1].n, 'Painless deliveries'], [stats[3].n, 'Keyhole surgeries']].map(([n, l]) => `<div><b>${n}</b><span>${l}</span></div>`).join('')}</div>
</div>
<div class="portrait rise d2">
<div class="portrait-frame"><img src="/assets/img/doctor-480.webp" srcset="/assets/img/doctor-240.webp 240w, /assets/img/doctor-480.webp 480w, /assets/img/doctor-698.webp 698w" sizes="(min-width:960px) 360px, 80vw" width="480" height="481" fetchpriority="high" alt="${D}, gynecologist and obstetrician in Erode"></div>
<div class="portrait-badge pb-1">${icon('award')}<span>Academic Topper<small>Coimbatore Medical College</small></span></div>
</div></div></section>

<div class="wrap"><div class="quick">
${say(`<a href="${wa('Hello Abishek Hospital, I would like to book an appointment.')}" target="_blank" rel="noopener"><span class="ico wa">${icon('whatsapp')}</span><span>Book on WhatsApp<small>Quick reply</small></span></a>`, '')}
<a href="${tel}"><span class="ico">${icon('phone')}</span><span>Call ${P}<small>${site.hours.opd.split(',')[0]}</small></span></a>
${say('', `<a href="/services/"><span class="ico">${icon('hospital')}</span><span>Our services<small>Pregnancy and women’s care</small></span></a>
`)}<a href="${site.maps.directions}" target="_blank" rel="noopener"><span class="ico">${icon('navigation')}</span><span>Get directions<small>Erode Fort, near bus stand</small></span></a>
<a href="${tel}"><span class="ico">${icon('siren')}</span><span>Emergency 24/7<small>Call any time</small></span></a>
</div></div>

<section class="section" id="at-a-glance"><div class="wrap">
<div class="sec-head"><span class="eyebrow">${icon('hospital')} At a glance</span><h2>Abishek Hospital, Erode: the key facts</h2>
<p class="lead">${site.name} is a women’s health and maternity hospital at ${site.address.area}, ${site.address.city}, ${site.address.state}, led by ${D}, ${site.doctor.role}.</p></div>
<dl class="glance">
<div><dt>Care offered</dt> <dd>Pregnancy and delivery care (normal, painless/epidural and caesarean), high-risk pregnancy care, postnatal care, gynaecology, PCOS and PCOD, fertility and IUI, laparoscopic (keyhole) surgery, menopause care and family planning.</dd></div>
<div><dt>Doctor</dt> <dd><a href="${doctorUrl}">${D}</a>, ${site.doctor.role}, Academic Topper from ${site.doctor.college}, with over 40,000 safe deliveries.</dd></div>
<div><dt>Address</dt> <dd>${site.address.line1}, ${site.address.area}, ${site.address.city} – ${site.address.pin}, ${site.address.state}. One hospital, with no branches in other cities.</dd></div>
<div><dt>Clinic hours</dt> <dd>${site.hours.opd}. Emergency care ${site.hours.emergency}.</dd></div>
${online.enabled ? `<div><dt>Online consultation</dt> <dd>Audio or video call with the doctor, ₹${online.fee} for up to ${online.minutes} minutes, slot confirmed on WhatsApp. <a href="${slugUrl(online.slug)}">How it works</a>.</dd></div>
` : ''}<div><dt>Languages</dt> <dd>Tamil and English. <a href="/ta/" lang="ta">தமிழில் படிக்க</a>.</dd></div>
<div><dt>Contact</dt> <dd><a href="${tel}">${site.phone.intl}</a> (phone${say(' and WhatsApp', '')}) · <a href="mailto:${site.email}">${site.email}</a></dd></div>
<div><dt>Google reviews</dt> <dd>${reviews.rating} · ${reviews.count} reviews on Google.</dd></div>
</dl>
</div></section>

${online.enabled ? `<section class="section section-soft" id="online"><div class="wrap split two">
<div><span class="eyebrow">${icon('video')} Online consultation</span>
<h2>Cannot travel? Talk to the doctor <em>from home</em></h2>
<p class="lead">Speak with ${D} by audio or video call. ₹${online.fee} for a consultation of up to ${online.minutes} minutes, with a slot based on the doctor’s availability.</p>
<div class="btn-row"><a class="btn btn-primary" href="${slugUrl(online.slug)}">Book an online consultation ${icon('arrow')}</a></div></div>
<ul class="info-list">
<li><span class="ico">${icon('video')}</span><div><b>Audio or video call</b><span>Your choice, from your own phone</span></div></li>
<li><span class="ico">${icon('timer')}</span><div><b>₹${online.fee} · up to ${online.minutes} minutes</b><span>For all gynaecology concerns</span></div></li>
<li><span class="ico">${icon('clock')}</span><div><b>Slot based on availability</b><span>Confirmed on WhatsApp</span></div></li>
</ul>
</div></section>` : ''}

<section class="section" id="services"><div class="wrap">
<div class="sec-head"><span class="eyebrow">${icon('stethoscope')} Our services</span><h2>Complete women’s healthcare <em>in Erode</em></h2>
<p class="lead">From your first antenatal visit to menopause, expert care for every stage of a woman’s life, with modern techniques and clear, honest pricing.</p></div>
${serviceCards(homeCards)}
<p style="margin-top:1.2rem"><a class="link-arrow" href="/services/">See all our services ${icon('arrow')}</a></p>
</div></section>

<section class="section section-soft"><div class="wrap split two">
<div><span class="eyebrow">${icon('hand-heart')} Why Abishek Hospital</span>
<h2>Expert care that every family can <em>afford</em></h2>
<p class="lead">We believe exceptional medical care should never be a privilege. Senior, experienced care meets transparent, compassionate pricing.</p>
<ul class="checks">
<li><b>Experienced, senior care.</b> ${D} is an Academic Topper from Coimbatore Medical College, with over 40,000 safe deliveries.</li>
<li><b>Transparent pricing.</b> Costs are discussed upfront, before any procedure, with no hidden fees.</li>
<li><b>Open day and night.</b> Emergency care is available 24/7.</li>
<li><b>Modern, clean and hygienic.</b> Modern equipment and a safe, hygienic environment.</li>
<li><b>Personalised care.</b> Every woman is heard, and every plan is explained in plain language.</li></ul>
<div class="btn-row">${say(btnWA(undefined, 'Book on WhatsApp'), btnCall(undefined, 'btn btn-primary'))}<a class="btn btn-outline" href="/contact/">Contact &amp; directions</a></div></div>
<div class="card" style="padding:clamp(22px,3vw,34px)">${videoCard()}<span class="eyebrow" style="margin-top:1.3rem">${icon('video')} Free health education</span>
<h3>Watch. Learn. Stay well.</h3>
<p>${D} shares women’s health videos in Tamil every day, completely free: pregnancy tips, gynaecology, PCOS, fertility, periods and menopause.</p>
<div class="btn-row" style="margin-top:.4rem"><a class="btn btn-primary" href="${YT}" target="_blank" rel="noopener">${icon('youtube')} Watch on YouTube</a><a class="btn btn-outline" href="/videos/">About the videos</a></div></div>
</div></section>

<section class="section section-dark"><div class="wrap">
<div class="sec-head center"><span class="eyebrow">${icon('badge-check')} Our experience</span><h2>Trusted by families <em>across Erode</em></h2></div>
${statsBand()}
</div></section>

<section class="section" id="doctor"><div class="wrap doc-card">
<div class="doc-photo"><div class="portrait-frame"><img src="/assets/img/doctor-480.webp" srcset="/assets/img/doctor-240.webp 240w, /assets/img/doctor-480.webp 480w, /assets/img/doctor-698.webp 698w" sizes="(min-width:768px) 380px, 80vw" width="480" height="481" loading="lazy" decoding="async" alt="${D}, Consultant Obstetrician and Gynaecologist at Abishek Hospital, Erode"></div></div>
<div><span class="eyebrow">${icon('user')} Meet your doctor</span>
<h2>${D}</h2>
<span class="role">${site.doctor.role}</span>
<p>An Academic Topper from ${site.doctor.college}, ${D} has over 40,000 safe deliveries, 7,000+ laparoscopic surgeries and 500+ conceptions through IUI to her name. She is also a high-risk pregnancy specialist, with experience in epidural (painless) delivery.</p>
<blockquote class="quote">“Expert care should be accessible to all, not just a few.”<small>${D}</small></blockquote>
<div class="btn-row"><a class="btn btn-primary" href="${doctorUrl}">About Dr. Jayanthi ${icon('arrow')}</a>${say(btnWA(undefined, 'Book appointment'), btnCall('Call to book', 'btn btn-outline'))}</div></div>
</div></section>
<section class="section section-soft" id="reviews"><div class="wrap split two">
<div><span class="eyebrow">${icon('star')} Patient reviews</span>
<h2>What patients <em>say</em></h2>
<p class="lead">Our patients write their reviews on Google, in their own words. Read them there and decide for yourself.</p>
<div class="btn-row"><a class="btn btn-primary" href="${reviews.view}" target="_blank" rel="noopener">Read our Google reviews<span class="sr-only"> (opens Google Maps)</span> ${icon('arrow')}</a>${btnReview('Share your experience', 'btn btn-outline')}</div></div>
<ul class="info-list">
<li><span class="ico">${icon('star')}</span><div><b>${reviews.rating} on Google</b><span>From ${reviews.count} reviews</span></div></li>
<li><span class="ico">${icon('users')}</span><div><b>Written by patients</b><span>Not edited by the hospital</span></div></li>
<li><span class="ico">${icon('info')}</span><div><b>Every case is different</b><span>A review is not a promise of any result</span></div></li>
</ul>
</div></section>
${ctx.photos.length ? `
<section class="section"><div class="wrap"><div class="sec-head"><span class="eyebrow">${icon('camera')} Our hospital</span><h2>A look <em>inside</em> our hospital</h2></div>
${galleryGrid(ctx, (ctx.photos.filter((p) => p.width / p.height > 1.2).length >= 3 ? ctx.photos.filter((p) => p.width / p.height > 1.2) : ctx.photos).slice(0, 4), { uniform: true })}
<p style="margin-top:1.2rem"><a class="link-arrow" href="/gallery/">See all photos ${icon('arrow')}</a></p></div></section>` : ''}

<section class="section section-soft"><div class="wrap">
<div class="sec-head"><span class="eyebrow">${icon('heart-pulse')} Care for every stage</span><h2>What can we help you <em>with?</em></h2>
<p class="lead">Women in Erode come to us for these concerns and more. Choose one to learn more.</p></div>
<ul class="chips">
<li><a href="${slugUrl('normal-painless-delivery-erode')}">Normal delivery in Erode</a></li>
<li><a href="${slugUrl('normal-painless-delivery-erode')}#epidural">Painless (epidural) delivery</a></li>
<li><a href="${slugUrl('maternity-hospital-erode')}">Pregnancy care</a></li>
<li><a href="${slugUrl('high-risk-pregnancy-erode')}">High-risk pregnancy</a></li>
<li><a href="${slugUrl('gynecologist-erode')}">Lady doctor in Erode</a></li>
<li><a href="${slugUrl('gynecologist-erode')}">Irregular or painful periods</a></li>
<li><a href="${slugUrl('pcos-treatment-erode')}">PCOS / PCOD treatment</a></li>
<li><a href="${slugUrl('gynecologist-erode')}">Fibroids and ovarian cysts</a></li>
<li><a href="${slugUrl('infertility-treatment-erode')}">Infertility and IUI</a></li>
<li><a href="${slugUrl('laparoscopic-surgery-erode')}">Laparoscopic surgery</a></li>
<li><a href="${slugUrl('gynecologist-erode')}#menopause">Menopause care</a></li>
<li><a href="${slugUrl('gynecologist-erode')}#family-planning">Family planning</a></li>
</ul></div></section>

<section class="section"><div class="wrap">
<div class="sec-head"><span class="eyebrow">${icon('pin')} From other towns</span><h2>Coming from another town in <em>Tamil Nadu?</em></h2>
<p class="lead">Erode is an easy trip by rail or road. Salem, Tiruppur, Namakkal, Karur, Coimbatore and Gobichettipalayam are all within about two hours. We are one hospital, at Erode Fort, and we will help you plan your visit.</p></div>
<ul class="chips">${districts.map((d) => `<li><a href="${regionUrl(d.slug)}">${d.name} · ${d.km} km</a></li>`).join('')}</ul>
<p style="margin-top:1.2rem"><a class="link-arrow" href="${hubUrl}">Women’s hospital for patients across Tamil Nadu ${icon('arrow')}</a> &nbsp; <a class="link-arrow" href="/ta/" lang="ta">தமிழில் படிக்க ${icon('arrow')}</a></p>
</div></section>

<section class="section section-soft"><div class="wrap">
<div class="sec-head"><span class="eyebrow">${icon('clipboard')} Free guides</span><h2>Women’s health questions, <em>answered simply</em></h2>
<p class="lead">Periods, discharge, early pregnancy, delivery and recovery, in plain words. Some in Tamil too.</p></div>
<ul class="chips">
<li><a href="/women-health-guides/irregular-periods/">Irregular periods</a></li>
<li><a href="/women-health-guides/white-discharge/">White discharge</a></li>
<li><a href="/women-health-guides/early-pregnancy-symptoms/">Early pregnancy symptoms</a></li>
<li><a href="/women-health-guides/normal-delivery-vs-caesarean/">Normal delivery or caesarean?</a></li>
<li><a href="/women-health-guides/food-and-care-in-early-pregnancy/">Food in early pregnancy</a></li>
<li><a href="/women-health-guides/care-after-delivery/">Care after delivery</a></li>
<li><a href="/women-health-guides/sugar-in-pregnancy/">Sugar in pregnancy</a></li>
<li><a href="/women-health-guides/anaemia-in-pregnancy/">Low haemoglobin in pregnancy</a></li>
<li><a href="/ta/white-discharge/" lang="ta">வெள்ளைப்படுதல்</a></li>
<li><a href="/ta/irregular-periods/" lang="ta">ஒழுங்கற்ற மாதவிடாய்</a></li>
<li><a href="/ta/early-pregnancy-symptoms/" lang="ta">கர்ப்பத்தின் ஆரம்ப அறிகுறிகள்</a></li>
<li><a href="/ta/sugar-in-pregnancy/" lang="ta">கர்ப்பகால சர்க்கரை நோய்</a></li>
<li><a href="/ta/anaemia-in-pregnancy/" lang="ta">கர்ப்பகால ரத்தசோகை</a></li>
</ul>
<p style="margin-top:1.2rem"><a class="link-arrow" href="/women-health-guides/">All women’s health guides ${icon('arrow')}</a></p>
</div></section>

<section class="section"><div class="wrap">
<div class="sec-head"><span class="eyebrow">${icon('message')} Stay connected</span><h2>Follow us for daily <em>health tips</em></h2>
<p class="lead">Learn from ${D} wherever you are, and ${say('message', 'call')} us any time.</p></div>
${socialCards()}
<div class="callout" style="margin-top:1.6rem;max-width:820px"><p><b>Been treated at Abishek Hospital?</b> Your honest review on Google helps other families in Erode choose the right care. <a href="${reviews.write}" target="_blank" rel="noopener">Write a Google review</a>.</p></div>
</div></section>

<section class="section section-soft"><div class="wrap">
<div class="sec-head"><span class="eyebrow">${icon('calendar')} Simple to start</span><h2>How to book your <em>visit</em></h2></div>
<div class="split two" style="align-items:start">
<ol class="steps">
<li><b>${say('Message or call us', 'Call us')}</b><span>${say('WhatsApp or call', 'Call')} ${P}, or simply walk in during clinic hours.</span></li>
<li><b>Visit us at Erode Fort</b><span>${site.address.line1}, ${site.address.area}.</span></li>
<li><b>Meet the doctor and get a clear plan</b><span>Your concerns are heard, tests are explained, and costs are discussed upfront.</span></li>
</ol>
<div class="sos"><span class="eyebrow">${icon('siren')} Emergency care 24/7</span>
<h3>Pregnancy or gynaecological emergency?</h3>
<p>Do not wait for clinic hours. Call us at any time of day or night, or come straight to the hospital.</p>
<a class="big" href="${tel}">${site.phone.intl}</a>
<p style="margin:0;font-size:.92rem">In a life-threatening emergency, dial 108 or 112 for an ambulance.</p></div>
</div>
<div class="callout" style="margin-top:1.6rem;max-width:820px"><p><b>Free tools:</b> <a href="/pregnancy-due-date-calculator/">Pregnancy due date calculator</a> · <a href="/visit-reminder/">Add your next visit to your calendar</a></p></div>
</div></section>

<section class="section"><div class="wrap split faq-split">
<div><span class="eyebrow">${icon('help')} Quick answers</span><h2>Frequently asked <em>questions</em></h2>
<p class="lead">Quick answers about visiting us. Need something else? ${say('Message us on WhatsApp.', 'Call us.')}</p>
<p><a class="link-arrow" href="/faq/">More questions and answers ${icon('arrow')}</a></p></div>
${faqBlock(homeFaqs)}</div></section>

<section class="section section-soft" id="contact"><div class="wrap">
<div class="sec-head"><span class="eyebrow">${icon('pin')} Find us</span><h2>Visit Abishek Hospital, <em>Erode Fort</em></h2></div>
<div class="contact-grid">${infoList()}${mapCard()}</div></div></section>

<section class="section"><div class="wrap split two" style="align-items:start"><div class="prose">
<h2>Gynecologist and maternity hospital in Erode</h2>
<p>${site.name} is a women’s health and maternity hospital at Erode Fort, close to the bus stand. Under ${D}, we provide <a href="${slugUrl('maternity-hospital-erode')}">pregnancy care and delivery</a>, <a href="${slugUrl('normal-painless-delivery-erode')}">normal and painless delivery</a>, <a href="${slugUrl('high-risk-pregnancy-erode')}">high-risk pregnancy care</a>, <a href="${slugUrl('gynecologist-erode')}">gynaecology and lady doctor consultations</a>, <a href="${slugUrl('pcos-treatment-erode')}">PCOS and PCOD treatment</a>, <a href="${slugUrl('infertility-treatment-erode')}">infertility and IUI treatment</a> and <a href="${slugUrl('laparoscopic-surgery-erode')}">laparoscopic surgery</a> to women and families in ${areas.join(', ')} and nearby towns.</p></div>
<div class="card flat"><span class="eyebrow">தமிழில்</span><p lang="ta">அபிஷேக் மருத்துவமனை, ஈரோடு கோட்டையில் மகப்பேறு மற்றும் மகளிர் நல சிகிச்சைகளை வழங்கும் மருத்துவமனை. டாக்டர் ஜெயந்தி பிரபாகரன் தலைமையில் கர்ப்பகால பராமரிப்பு, சுகப்பிரசவம், வலியில்லா பிரசவம் (எபிடியூரல்), அதிக ஆபத்துள்ள கர்ப்பம், பி.சி.ஓ.எஸ் சிகிச்சை, குழந்தையின்மை சிகிச்சை (ஐ.யூ.ஐ), லேப்ராஸ்கோபி அறுவை சிகிச்சை ஆகியவை கிடைக்கின்றன. 24 மணி நேர அவசர சிகிச்சை உண்டு. முன்பதிவுக்கு ${P} என்ற எண்ணில் அழைக்கவும்${say(' அல்லது வாட்ஸ்அப் செய்யவும்', '')}.</p></div>
</div></section>
${ctaBand()}`,
};

/* ---------- DOCTOR ---------- */
const doctorFaqs = [
  ['How can I book an appointment with Dr. Jayanthi Prabakaran?', `${say('Message us on WhatsApp or call', 'Call')} ${P}, or walk in during clinic hours (${site.hours.opd}).`],
  ['Where does Dr. Jayanthi Prabakaran consult?', `At ${site.name}, ${site.address.line1}, ${site.address.area}, ${site.address.city} – ${site.address.pin}. <a href="/contact/">Get directions</a>.`],
  ['Does Dr. Jayanthi Prabakaran share health videos?', `Yes. Women’s health videos in Tamil are shared every day on the <a href="${YT}" target="_blank" rel="noopener">${social[0].handle}</a> YouTube channel, free for everyone.`],
  ['Who is the best obstetrician in Erode?', `${D} is a Consultant Obstetrician & Gynaecologist at Abishek Hospital, Erode Fort. She is an Academic Topper from Coimbatore Medical College and has over 40,000 safe deliveries to her name. The hospital is rated ${reviews.rating} on Google from ${reviews.count} reviews. <a href="/maternity-hospital-erode/">See our pregnancy and delivery care</a>.`],
];
export const doctor = {
  path: doctorUrl,
  title: 'Dr. Jayanthi Prabakaran | Gynecologist & Obstetrician in Erode',
  description: `${D}, Obstetrician-Gynaecologist at Abishek Hospital, Erode. Academic Topper, Coimbatore Medical College. 40,000+ safe deliveries.`,
  schemaType: 'AboutPage',
  withDoctor: true,
  ogType: 'profile',
  crumbs: [['Home', '/'], [D]],
  faqs: doctorFaqs,
  render: () => `
<section class="page-hero"><div class="wrap split">
<div>${crumbs([['Home', '/'], [D]])}
<span class="eyebrow">${icon('award')} Meet your doctor</span>
<h1>Dr. Jayanthi <em>Prabakaran</em></h1>
<span class="tamil-line" lang="ta">டாக்டர் ஜெயந்தி பிரபாகரன் — மகப்பேறு மற்றும் மகளிர் நோய் மருத்துவ நிபுணர்</span>
<p><b>MBBS, Obstetrics &amp; Gynaecology</b></p>
<p class="lead">${site.doctor.role} at ${site.name}, Erode Fort. Academic Topper from ${site.doctor.college}, with over 40,000 safe deliveries.</p>
${site.doctor.reg ? `<p class="note" style="margin:-.4rem 0 1rem">${site.doctor.reg.body} (${site.doctor.reg.short}) registration no. <b>${site.doctor.reg.no}</b></p>` : ''}
<div class="btn-row">${btnWA('Hello Abishek Hospital, I would like to book an appointment with Dr. Jayanthi Prabakaran.')}${btnCall(undefined, say('btn btn-outline', 'btn btn-primary'))}</div></div>
<div class="doc-photo"><div class="portrait-frame"><img src="/assets/img/doctor-480.webp" srcset="/assets/img/doctor-240.webp 240w, /assets/img/doctor-480.webp 480w, /assets/img/doctor-698.webp 698w" sizes="(min-width:960px) 340px, 80vw" width="480" height="481" fetchpriority="high" alt="${D}, gynecologist and obstetrician in Erode"></div></div>
</div></section>

<section class="section" id="about"><div class="wrap"><div class="prose">
<h2>About ${D}</h2>
<p>${D} completed her MBBS and studies in Obstetrics and Gynaecology at ${site.doctor.college}, one of Tamil Nadu’s well-known medical institutions, where she was an Academic Topper. Her academic strength and years of dedicated clinical practice have made her a trusted obstetrician and gynaecologist for families in Erode and beyond.</p>
<p>With over 40,000 safe deliveries, more than 7,000 laparoscopic surgeries and over 500 conceptions through IUI, she has made expert women’s healthcare accessible in Erode. She also shares free health education videos in Tamil every day on YouTube (${social[0].handle}), so that every woman can learn from trusted medical knowledge.</p>
</div></div></section>

<section class="section section-soft" id="expertise"><div class="wrap">
<div class="sec-head"><span class="eyebrow">${icon('stethoscope')} Areas of expertise</span><h2>What ${D.replace('Dr. ', 'Dr. ')} <em>treats</em></h2></div>
<ul class="chips">
<li><a href="${slugUrl('maternity-hospital-erode')}">Obstetrics and safe delivery</a></li>
<li><a href="${slugUrl('normal-painless-delivery-erode')}">Epidural (painless) delivery</a></li>
<li><a href="${slugUrl('high-risk-pregnancy-erode')}">High-risk pregnancy</a></li>
<li><a href="${slugUrl('laparoscopic-surgery-erode')}">Laparoscopic gynaecological surgery</a></li>
<li><a href="${slugUrl('infertility-treatment-erode')}">Infertility and IUI treatment</a></li>
<li><a href="${slugUrl('pcos-treatment-erode')}">PCOS and hormonal care</a></li>
<li><a href="${slugUrl('gynecologist-erode')}">Menopause, family planning and adolescent health</a></li>
<li><span>Gynaecological oncology</span></li>
</ul></div></section>

<section class="section section-dark"><div class="wrap">
<div class="sec-head center"><span class="eyebrow">${icon('badge-check')} Experience</span><h2>A career built on <em>safe births</em></h2></div>
${statsBand()}</div></section>

<section class="section"><div class="wrap split two">
<div><span class="eyebrow">${icon('hand-heart')} Philosophy</span><h2>Excellence without <em>compromise</em></h2>
<blockquote class="quote">“Expert care should be accessible to all, not just a few.”<small>${D}</small></blockquote>
<p style="margin-top:1.2rem">Every woman deserves the same gold-standard care, whatever her background. Treatment costs are discussed upfront, before any procedure, and consultation fees are kept affordable for all income groups.</p></div>
<div><div class="card flat"><span class="ico">${icon('cap')}</span><h3>Education and recognition</h3><ul class="checks" style="margin-bottom:0"><li>Academic Topper, ${site.doctor.college}</li><li>${site.doctor.role}</li>${site.doctor.reg ? `<li>Registered with the ${site.doctor.reg.body}, no. ${site.doctor.reg.no}</li>` : ''}<li>High-risk pregnancy specialist</li></ul></div></div>
</div></section>

<section class="section section-soft"><div class="wrap">
<div class="sec-head"><span class="eyebrow">${icon('video')} Learn from ${D}</span><h2>Follow Dr. Jayanthi <em>online</em></h2></div>
${socialCards(social[2].doctor)}</div></section>
${videoSection(placements.doctor)}
<section class="section"><div class="wrap">
<div class="sec-head"><span class="eyebrow">${icon('help')} Quick answers</span><h2>Frequently asked <em>questions</em></h2></div>
${faqBlock(doctorFaqs)}</div></section>
${ctaBand()}`,
};

/* ---------- VIDEOS ---------- */
const videoFaqs = [
  ['Are the health videos free?', 'Yes. All videos on our YouTube channel are free to watch, and a new video is shared every day.'],
  ['Which language are the videos in?', 'The videos are in Tamil, so every woman and family can understand them easily.'],
  ['Can a video replace a visit to the doctor?', `No. The videos are for general education. If you have symptoms or a medical concern, please book a consultation. ${say('Call or WhatsApp', 'Call')} ${P}.`],
];
/* Every video on the channel, grouped by topic (data in tools/videos.mjs). Tiles load nothing from YouTube until tapped. */
const videoLibrary = () => {
  const groups = Object.entries(videoGroups).map(([key, label]) => [key, label, videoList.filter((v) => v.group === key)]).filter(([, , list]) => list.length);
  return `<section class="section" id="library"><div class="wrap">
<div class="sec-head"><span class="eyebrow">${icon('play')} All videos</span><h2>Watch by <em>topic</em></h2><p class="lead">${videoList.length} videos from our YouTube channel. Tap one to play it right here.</p></div>
<ul class="chips vnav" aria-label="Video topics">${groups.map(([key, label, list]) => `<li><a href="#v-${key}">${label} (${list.length})</a></li>`).join('')}</ul>
${groups.map(([key, label, list]) => `<h3 class="vgroup" id="v-${key}">${label}</h3><div class="vgrid">${list.map((v) => videoTile(v)).join('')}</div>`).join('\n')}
<p class="vnote">Videos are general health education, not a replacement for a consultation. To see Dr. Jayanthi Prabakaran, ${say('call or WhatsApp', 'call')} ${P}.</p>
</div></section>`;
};
export const videos = {
  path: '/videos/',
  title: 'Women’s Health Videos in Tamil | Dr. Jayanthi Prabakaran',
  description: `Women’s health videos in Tamil by ${D}: pregnancy tips, PCOS, fertility, periods and menopause. YouTube ${social[0].handle}.`,
  crumbs: [['Home', '/'], ['Daily health videos']],
  faqs: videoFaqs,
  render: () => `
<section class="page-hero"><div class="wrap split">
<div>${crumbs([['Home', '/'], ['Daily health videos']])}
<span class="eyebrow">${icon('youtube')} Free health education, every day</span>
<h1>Women’s Health Videos <em>in Tamil</em></h1>
<span class="tamil-line" lang="ta">தமிழில் மகளிர் ஆரோக்கிய வீடியோக்கள்</span>
<p class="lead">${D} shares expert women’s health videos in Tamil every single day, completely free. Pregnancy tips, gynaecology, fertility and more, explained clearly.</p>
<div class="btn-row"><a class="btn btn-primary" href="${YT}?sub_confirmation=1" target="_blank" rel="noopener">${icon('youtube')} Subscribe, it’s free</a><a class="btn btn-outline" href="${YT}/videos" target="_blank" rel="noopener">${icon('play')} Watch latest videos</a></div></div>
<aside class="facts"><h2>Our channel</h2><ul>
<li>${icon('youtube')}<span><b>${social[0].handle}</b><small>YouTube channel</small></span></li>
<li>${icon('calendar')}<span><b>A new video every day</b><small>Consistent, reliable, free</small></span></li>
<li>${icon('languages')}<span><b>In Tamil</b><small>Clear and easy to follow</small></span></li></ul></aside>
</div></section>

<section class="section"><div class="wrap split two">
${videoCard()}
<div><span class="eyebrow">${icon('play')} Featured video</span><h2>Tips for a <em>healthy pregnancy</em></h2>
<p class="lead">${D} shares her tips for a healthy pregnancy. Watch it here, then subscribe for a new video every day.</p>
<div class="btn-row"><a class="btn btn-outline" href="${YT}/videos" target="_blank" rel="noopener">${icon('youtube')} More videos on YouTube</a></div>
<p style="margin-top:1rem"><a class="link-arrow" href="${slugUrl('maternity-hospital-erode')}">Pregnancy care in Erode ${icon('arrow')}</a></p></div>
</div></section>

${videoLibrary()}

<section class="section"><div class="wrap"><div class="prose">
<span class="eyebrow">${icon('clipboard')} Start here</span>
<h2>Which video, guide or visit is <em>right for you?</em></h2>
<p>Our videos explain women’s health in simple Tamil. A video is a good place to start, and when you want the details written down, or when you need to see a doctor, these pages take you the next step.</p>
<ul class="checks">
<li><b>You have just found out you are pregnant.</b> Read <a href="/women-health-guides/early-pregnancy-symptoms/">early pregnancy symptoms</a> and <a href="/women-health-guides/food-and-care-in-early-pregnancy/">food and care in early pregnancy</a>, then see <a href="${slugUrl('maternity-hospital-erode')}">pregnancy care in Erode</a>.</li>
<li><b>You are preparing for delivery.</b> Compare <a href="/women-health-guides/normal-delivery-vs-caesarean/">normal delivery and caesarean</a>, then read about <a href="${slugUrl('normal-painless-delivery-erode')}">painless delivery</a> or <a href="${slugUrl('caesarean-delivery-erode')}">caesarean delivery</a>.</li>
<li><b>You have just had your baby.</b> See <a href="/women-health-guides/care-after-delivery/">care after delivery</a> and <a href="${slugUrl('postnatal-care-erode')}">postnatal care</a>.</li>
<li><b>Your periods are irregular or you have discharge.</b> Read <a href="/women-health-guides/irregular-periods/">irregular periods</a>, <a href="/women-health-guides/white-discharge/">white discharge</a> and <a href="${slugUrl('pcos-treatment-erode')}">PCOS treatment</a>.</li>
<li><b>You have heavy periods, pelvic pain or a scan report you do not understand.</b> See <a href="${slugUrl('fibroids-ovarian-cyst-treatment-erode')}">fibroids and ovarian cysts</a>.</li>
<li><b>You are finding it hard to conceive.</b> See <a href="${slugUrl('infertility-treatment-erode')}">fertility and IUI treatment</a>.</li>
${online.enabled ? `<li><b>You live far away, or abroad.</b> Start with an <a href="${slugUrl(online.slug)}">online consultation</a> with ${D}.</li>
` : ''}</ul>
<p class="note">Videos are general education. They are not a diagnosis and do not replace an examination by your own doctor. For heavy bleeding, severe pain, or any danger sign in pregnancy, do not wait to watch a video: go to the nearest hospital or call 108 or 112 in India.</p>
</div></div></section>

<section class="section section-soft"><div class="wrap">
<div class="sec-head"><span class="eyebrow">${icon('play')} What you will learn</span><h2>Topics <em>we cover</em></h2></div>
<div class="grid cards">
<div class="card flat"><span class="ico">${icon('baby')}</span><h3>Pregnancy and maternity guidance</h3><p>From conception to postnatal care: antenatal checkups, diet, delivery and newborn care.</p><a class="link-arrow" href="${slugUrl('maternity-hospital-erode')}">Pregnancy care in Erode ${icon('arrow')}</a></div>
<div class="card flat"><span class="ico">${icon('flower')}</span><h3>PCOS and hormonal health</h3><p>Irregular periods, weight, acne and thyroid, explained in Tamil.</p><a class="link-arrow" href="${slugUrl('pcos-treatment-erode')}">PCOS treatment ${icon('arrow')}</a></div>
<div class="card flat"><span class="ico">${icon('microscope')}</span><h3>Fertility and conception</h3><p>When to seek help, what tests are done, and what IUI involves.</p><a class="link-arrow" href="${slugUrl('infertility-treatment-erode')}">Fertility and IUI ${icon('arrow')}</a></div>
<div class="card flat"><span class="ico">${icon('droplets')}</span><h3>Menstrual health</h3><p>Normal and abnormal periods, period pain and when to see a doctor.</p><a class="link-arrow" href="${slugUrl('gynecologist-erode')}">Gynaecology ${icon('arrow')}</a></div>
<div class="card flat"><span class="ico">${icon('sparkles')}</span><h3>Menopause</h3><p>Understanding symptoms and staying healthy through the change.</p><a class="link-arrow" href="${slugUrl('gynecologist-erode')}#menopause">Menopause care ${icon('arrow')}</a></div>
</div></div></section>

<section class="section section-soft"><div class="wrap">
<div class="sec-head"><span class="eyebrow">${icon('message')} Watch and follow</span><h2>Find us on <em>social media</em></h2></div>
${socialCards()}
<div class="callout" style="margin-top:1.6rem;max-width:820px"><p><b>Have a topic you would like covered?</b> ${say(`<a href="${wa('Hello Abishek Hospital, I have a health topic suggestion for your videos: ')}" target="_blank" rel="noopener">Send us a message on WhatsApp</a>`, `Call us on <a href="${tel}">${P}</a> and tell us`)}.</p></div></div></section>

<section class="section"><div class="wrap">
<div class="sec-head"><span class="eyebrow">${icon('help')} Quick answers</span><h2>Video <em>FAQs</em></h2></div>
${faqBlock(videoFaqs)}</div></section>
${ctaBand()}`,
};

/* ---------- CONTACT ---------- */
const contactFaqs = [
  ['What are the clinic hours?', `${site.hours.opd}. Emergency care is available ${site.hours.emergency}.`],
  ['Is there a landmark near the hospital?', `${site.name} is at ${site.address.line1}, ${site.address.area}, close to the bus stand.`],
  ['Is emergency care available at night?', `Yes. Call ${P} at any hour, or come straight to the hospital. In a life-threatening emergency, dial 108 or 112 for an ambulance.`],
];
export const contact = {
  path: '/contact/',
  title: 'Contact & Directions | Abishek Hospital, Erode Fort',
  description: `Visit Abishek Hospital at ${site.address.line1}, Erode Fort. ${site.hours.opd}; emergency 24/7. ${say('Call or WhatsApp', 'Call')} ${P}.`,
  schemaType: 'ContactPage',
  geo: true,
  crumbs: [['Home', '/'], ['Contact & directions']],
  faqs: contactFaqs,
  render: (ctx) => `
<section class="page-hero"><div class="wrap">
${crumbs([['Home', '/'], ['Contact & directions']])}
<span class="eyebrow">${icon('pin')} Find us</span>
<h1>Visit <em>Abishek Hospital</em></h1>
<span class="tamil-line" lang="ta">அபிஷேக் மருத்துவமனை, ஈரோடு கோட்டை</span>
<p class="lead">Book your appointment by ${say('WhatsApp or ', '')}phone, or walk in during clinic hours. Emergency care is available 24 hours a day.</p>
${statusLine()}
<div class="btn-row">${btnWA()}${btnCall(undefined, say('btn btn-outline', 'btn btn-primary'))}${btnDir()}</div>
</div></section>

<div class="section"><div class="wrap"><div class="contact-grid">
<div>${infoList()}<div style="margin-top:1.4rem"><b>Follow us</b><div style="margin-top:10px">${socialList()}</div></div>
<div style="margin-top:1.4rem"><b>Been treated here?</b>${ratingLine()}<p style="margin:.5rem 0 .8rem;max-width:34rem">Your honest review on Google helps other families in Erode choose the right care.</p>${btnReview()}</div>
<p style="margin-top:1.4rem"><b>Visiting from abroad?</b> <a href="/visiting-from-abroad/">How to plan your visit</a></p></div>
<div>${mapCard()}${lookForPhoto(ctx)}</div>
</div></div></div>

${WHATSAPP_ENABLED ? `<section class="section section-soft"><div class="wrap"><div class="contact-grid" style="align-items:start">
<div><span class="eyebrow">${icon('send')} Book an appointment</span><h2>Tell us how we can <em>help</em></h2>
<p class="lead">Fill in your details and we will open WhatsApp with your message ready to send. Prefer to talk? Call ${P}.</p>
<p>Serving women and families in ${areas.join(', ')} and nearby towns.</p>
${online.enabled ? `<p>Prefer not to travel? <a href="${slugUrl(online.slug)}">Book an online consultation</a> (₹${online.fee}, up to ${online.minutes} minutes, with a slot based on the doctor’s availability).</p>
` : ''}<p>Already have a visit? <a href="/visit-reminder/">Add it to your phone's calendar</a> with a reminder.</p></div>
<div>
<form class="form form-card" data-wa-form data-wa="${site.phone.wa}" data-mail="${site.email}" novalidate>
<div class="field"><label for="f-name">Your name <span aria-hidden="true">*</span></label><input id="f-name" name="name" type="text" autocomplete="name" required><span class="err">Please enter your name.</span></div>
<div class="field"><label for="f-phone">Phone or WhatsApp number <span aria-hidden="true">*</span></label><input id="f-phone" name="phone" type="tel" inputmode="tel" autocomplete="tel" required><span class="err">Please enter your phone number.</span></div>
<div class="field"><label for="f-service">Service needed <span aria-hidden="true">*</span></label><select id="f-service" name="service" required><option value="">Select a service</option>${services.map((s) => `<option>${s.short}</option>`).join('')}<option>Menopause care and family planning</option><option>General query</option></select><span class="err">Please choose a service.</span></div>
<div class="field"><label for="f-msg">Message (optional)</label><textarea id="f-msg" name="message" placeholder="Preferred date and time, or your question"></textarea></div>
<div class="btn-row" style="margin-top:0"><button class="btn btn-wa" type="submit">${icon('whatsapp')} Send on WhatsApp</button><button class="btn btn-outline" type="button" data-mail-btn>${icon('mail')} Send by email</button></div>
<p class="note" role="status" aria-live="polite" data-status></p>
<p class="note">For emergencies, call ${P} (24/7). Please do not include medical reports or sensitive details in this message.</p>
</form>
<noscript><div class="callout"><p>Please book by <a href="${wa('Hello Abishek Hospital, I would like to book an appointment.')}">WhatsApp</a>, call <a href="${tel}">${P}</a> or email <a href="mailto:${site.email}">${site.email}</a>.</p></div></noscript>
</div></div></div></section>` : `<section class="section section-soft"><div class="wrap"><div class="prose">
<span class="eyebrow">${icon('phone')} Book an appointment</span><h2>Tell us how we can <em>help</em></h2>
<p class="lead">Call ${P} to book, or walk in during clinic hours (${site.hours.opd}). Emergency care is available 24 hours a day.</p>
<p>Serving women and families in ${areas.join(', ')} and nearby towns.</p>
<p>Already have a visit? <a href="/visit-reminder/">Add it to your phone's calendar</a> with a reminder.</p>
<div class="btn-row">${btnCall()}</div>
</div></div></section>`}

<section class="section"><div class="wrap">
<div class="sec-head"><span class="eyebrow">${icon('help')} Quick answers</span><h2>Visiting <em>us</em></h2></div>
${faqBlock(contactFaqs)}</div></section>`,
};

/* ---------- FAQ ---------- */
const group = (title, id, faqs) => `<section class="section${id === 'pregnancy' || id === 'fertility' ? ' section-soft' : ''}" id="${id}"><div class="wrap"><div class="sec-head"><h2>${title}</h2></div>${faqBlock(faqs)}</div></section>`;
const faqAbout = [
  ['Where is Abishek Hospital in Erode?', `${site.name} is at ${site.address.line1}, ${site.address.area}, ${site.address.city} – ${site.address.pin}, ${site.address.state}. <a href="/contact/">See the map and directions</a>.`],
  ['What are your clinic hours?', `${site.hours.opd}. Emergency care is available ${site.hours.emergency}.`],
  ['Do I need an appointment?', `You can book ${say('on WhatsApp or ', '')}by phone at ${P}, or walk in during clinic hours.`],
  ['Is emergency care available 24/7?', `Yes. Call ${P} at any hour or come straight to the hospital. In a life-threatening emergency, dial 108 or 112 for an ambulance.`],
  ['How do I choose a gynecologist in Erode?', `Look for a registered obstetrician and gynaecologist with the qualifications and experience for the care you need, a hospital with emergency and delivery facilities available at all hours, clear and upfront pricing, and a doctor you feel comfortable talking to. ${D} is an Academic Topper from ${site.doctor.college} with over 40,000 safe deliveries, and ${site.name} offers emergency care 24/7. You are welcome to visit and meet us before you decide.`],
  ...(!online.enabled ? [] : [['Do you offer online consultations?', `Yes. Talk to ${D} by audio or video call for ₹${online.fee} per consultation of up to ${online.minutes} minutes. We give you a slot based on the doctor’s availability, confirmed on WhatsApp. <a href="${slugUrl(online.slug)}">How online consultation works</a>.`]]),
];
const faqPregnancy = [
  ['When should I first see a doctor in pregnancy?', 'As soon as you have a positive pregnancy test, ideally in the first trimester. <a href="/maternity-hospital-erode/">Read about antenatal care</a>.'],
  ['Do you offer normal and painless delivery?', 'Yes. We support normal delivery, and epidural (painless) labour is available. <a href="/normal-painless-delivery-erode/">Read about normal and painless delivery</a>.'],
  ['What makes a pregnancy high-risk?', 'Conditions such as diabetes, high blood pressure, twins, previous caesarean or pregnancy loss, thyroid disease or age under 18 or over 35. <a href="/high-risk-pregnancy-erode/">Read about high-risk pregnancy care</a>.'],
  ['Can I have a normal delivery after a caesarean?', 'Sometimes. It depends on your earlier surgery, your scar and your current pregnancy, and your doctor will assess you individually.'],
];
const faqGynae = [
  ['Which doctor should I see for period problems?', 'A gynaecologist. Irregular, heavy, painful or missed periods are common reasons to visit. <a href="/gynecologist-erode/">Read about gynaecology care</a>.'],
  ['Is PCOS curable?', 'PCOS cannot be cured, but symptoms can be controlled very well with the right treatment and lifestyle changes. <a href="/pcos-treatment-erode/">Read about PCOS treatment</a>.'],
  ['What is the difference between PCOD and PCOS?', 'The names are often used for the same problem in everyday talk. Doctors use PCOS, and the care is tailored to your symptoms and goals.'],
  ['Do you offer menopause care and family planning?', 'Yes. We offer counselling and care for menopause and perimenopause, and personalised, affordable family planning and contraception advice.'],
];
const faqFertility = [
  ['How long should we try before seeing a doctor?', 'Twelve months if the woman is under 35, and six months if she is 35 or older. <a href="/infertility-treatment-erode/">Read about infertility treatment</a>.'],
  ['What is IUI?', 'Intrauterine insemination places specially prepared sperm in the uterus around ovulation. It is short, simple and does not need anaesthesia.'],
  ['Does my husband also need tests?', 'Yes. A male factor contributes in about half of couples, and a semen analysis is a simple, painless first test.'],
];
const faqSurgery = [
  ['What is laparoscopic surgery?', 'Surgery through a few small cuts using a camera and fine instruments, with less pain, a shorter stay and faster recovery. <a href="/laparoscopic-surgery-erode/">Read about laparoscopic surgery</a>.'],
  ['Can fibroids and ovarian cysts be treated by keyhole surgery?', 'Often yes, depending on their size, number and position. Your doctor will advise you after an ultrasound.'],
];
const faqTowns = [
  ['I live in another town. Can I still visit Abishek Hospital?', `Yes. Women come to us from Salem, Tiruppur, Namakkal, Karur, Coimbatore, Gobichettipalayam and other towns. ${say('Message us on WhatsApp or call', 'Call')} ${P} to book, and see <a href="${hubUrl}">how to reach us from your town</a>.`],
  ['Do you have a branch in my city?', 'No. We have one hospital, at Erode Fort. We do not have branches in other cities.'],
  ['Is there a Tamil page?', 'Yes. <a href="/ta/" lang="ta">தமிழில் படிக்க</a>.'],
];
export const allFaqs = [...faqAbout, ...faqPregnancy, ...faqGynae, ...faqFertility, ...faqSurgery, ...faqTowns];
export const faq = {
  path: '/faq/',
  title: 'FAQs: Pregnancy, Delivery, PCOS & IUI | Abishek Hospital',
  description: `Answers to common questions about pregnancy, painless delivery, PCOS, fertility, IUI and laparoscopic surgery at Abishek Hospital, Erode. Call ${P}.`,
  schemaType: 'FAQPage',
  crumbs: [['Home', '/'], ['FAQs']],
  faqs: allFaqs,
  render: () => `
<section class="page-hero"><div class="wrap">${crumbs([['Home', '/'], ['FAQs']])}
<span class="eyebrow">${icon('help')} Your questions, answered</span>
<h1>Frequently Asked <em>Questions</em></h1>
<p class="lead">Quick answers about visiting Abishek Hospital in Erode and the care we offer. Cannot find what you need? ${say('Message us on WhatsApp or call', 'Call')} ${P}.</p>
<div class="btn-row">${btnWA('Hello Abishek Hospital, I have a question.', 'Ask on WhatsApp')}${btnCall(undefined, say('btn btn-outline', 'btn btn-primary'))}</div></div></section>
${group('About the hospital', 'hospital', faqAbout)}
${group('Pregnancy and delivery', 'pregnancy', faqPregnancy)}
${group('Gynaecology, PCOS and menopause', 'gynaecology', faqGynae)}
${group('Fertility and IUI', 'fertility', faqFertility)}
${group('Laparoscopic surgery', 'surgery', faqSurgery)}
${group('Visiting from other towns', 'towns', faqTowns)}
${ctaBand()}`,
};
