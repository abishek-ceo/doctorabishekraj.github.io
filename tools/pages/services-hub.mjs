// "Our Services": one page that lists every service in one place, with a short summary of each and a link to its own page (English, plus a Tamil twin at /ta/services/).
// The summaries are the same blurbs used on the home page and in llms.txt (tools/site.mjs), and the Tamil cards reuse the existing Tamil service page names and
// descriptions, so no new medical or business claims are made here. The few new Tamil lines (title, lead, headings) need the native-speaker proofread.
import { site, services, say } from '../site.mjs';
import { icon, serviceCards, servicePage, btnWA, btnCall, btnDir, doctorUrl } from '../lib.mjs';
import { taPage } from './guides.mjs';
import { taServiceData } from './ta-services.mjs';

const P = site.phone.display;
export const servicesUrl = '/services/';
const obstetric = services.filter((s) => s.specialty === 'Obstetric');
const gynae = services.filter((s) => s.specialty === 'Gynecologic');
const crumbArr = [['Home', '/'], ['Services']];

const data = {
  icon: 'hospital', crumbs: crumbArr, eyebrow: 'Everything in one place',
  h1: 'Our <em>Services</em> at Abishek Hospital, Erode',
  tamil: 'எங்கள் சேவைகள் · ஈரோடு அபிஷேக் மருத்துவமனை',
  lead: `${site.name}, at Erode Fort, is a women's health and maternity hospital led by ${site.doctor.name}, ${site.doctor.role}. Here is everything we offer, with a short summary of each service and a link to read more.`,
  waText: 'Hello Abishek Hospital, I would like to know more about your services.',
  facts: [
    { icon: 'siren', title: 'Emergency care 24/7', text: `Call ${P} at any hour` },
    { icon: 'clock', title: 'Clinic hours', text: site.hours.opd },
    { icon: 'pin', title: 'One hospital, Erode Fort', text: `${site.address.line1}` },
  ],
  sections: [
    { id: 'pregnancy', title: 'Pregnancy and delivery care', nav: 'Pregnancy & delivery', wide: true, html: serviceCards(obstetric) },
    { id: 'gynaecology', title: 'Gynaecology, fertility and surgery', nav: 'Gynaecology & surgery', wide: true, html: serviceCards(gynae) },
    { id: 'visit', title: 'Visit or contact us', nav: 'Visit us', html:
      `<p>${site.name}, ${site.address.line1}, ${site.address.area}, ${site.address.city} – ${site.address.pin}, ${site.address.state}.</p>` +
      `<ul class="checks"><li>Clinic hours: ${site.hours.opd}</li><li>Emergency care: ${site.hours.emergency}</li><li>${say('Phone and WhatsApp', 'Phone')}: ${site.phone.intl}</li></ul>` +
      `<div class="btn-row">${btnWA('Hello Abishek Hospital, I would like to book an appointment.')}${btnCall(`Call ${P}`, say('btn btn-outline', 'btn btn-primary'))}${btnDir()}</div>` +
      `<p>New here? Read our <a href="/women-health-guides/">women’s health guides</a>, try the <a href="/pregnancy-due-date-calculator/">due date calculator</a> or see the <a href="/faq/">FAQs</a>. Coming from another town? See <a href="/womens-hospital-tamil-nadu/">women from across Tamil Nadu</a>.</p>` },
  ],
  faqs: [
    ['What services does Abishek Hospital offer?', `We offer pregnancy and delivery care (antenatal checkups, normal and painless/epidural delivery, caesarean delivery, high-risk pregnancy care, pregnancy scans and postnatal care) and gynaecology care (periods, fibroids and ovarian cysts, PCOS/PCOD, fertility evaluation and IUI treatment, family planning, women’s health check-ups, and laparoscopic keyhole surgery). Each service above has its own page with more detail.`],
    ['Which doctor will I see?', `${site.doctor.name}, ${site.doctor.role}, leads ${site.name}. <a href="${doctorUrl}">Read about the doctor</a>.`],
    ['Is emergency care available at night?', `Yes. Emergency care is available ${site.hours.emergency}. Call ${P}.`],
    ['How do I book an appointment?', `${say('Message us on WhatsApp or call', 'Call')} ${P}. Clinic hours are ${site.hours.opd}.`],
  ],
  related: [],
};

export const servicesHub = {
  path: servicesUrl,
  title: 'Our Services: Maternity & Women’s Health Care in Erode | Abishek Hospital',
  description: `All services at Abishek Hospital, Erode Fort: pregnancy and delivery care, painless delivery, caesarean, high-risk pregnancy, PCOS, fertility, keyhole surgery.`,
  schemaType: 'CollectionPage',
  alternates: [['en-IN', servicesUrl], ['ta-IN', '/ta/services/']],
  crumbs: crumbArr,
  faqs: data.faqs,
  render: () => servicePage(data),
};

/* ---------------- Tamil twin ---------------- */
// Same order as the English cards (the order of `services` in tools/site.mjs); only the Tamil name and description come from ta-services.mjs.
const taCard = (s, d) => `<a class="card" href="/ta/${d.slug}/" lang="ta"><span class="ico">${icon(s.icon)}</span><h3>${d.crumb}</h3><p>${d.description}</p><span class="link-arrow">மேலும் அறிக ${icon('arrow')}</span></a>`;
const taCards = (specialty) => `<div class="grid cards">${services.filter((s) => s.specialty === specialty).map((s) => taCard(s, taServiceData.find((d) => d.slug === s.slug))).join('')}</div>`;

export const taServicesHub = taPage({
  slug: 'services', en: 'services', enPath: servicesUrl, enLabel: 'Our services (in English)',
  title: 'எங்கள் சேவைகள் | ஈரோடு அபிஷேக் மருத்துவமனை',
  description: 'ஈரோடு அபிஷேக் மருத்துவமனையின் சேவைகள் ஒரே இடத்தில்: கர்ப்பகால பராமரிப்பு, சுகப்பிரசவம், வலியில்லா பிரசவம், சிசேரியன், பிசிஓஎஸ், குழந்தையின்மை சிகிச்சை, லேப்ராஸ்கோபி.',
  crumb: 'எங்கள் சேவைகள்',
  h1: '<em>எங்கள் சேவைகள்</em>: ஈரோடு அபிஷேக் மருத்துவமனை',
  lead: 'கர்ப்பகால பராமரிப்பு, ஸ்கேன் பரிசோதனைகள், சுகப்பிரசவம், வலியில்லா பிரசவம், சிசேரியன், மகளிர் நல சிகிச்சை, குடும்பக் கட்டுப்பாடு, பெண்கள் உடல் பரிசோதனை, குழந்தையின்மை சிகிச்சை மற்றும் லேப்ராஸ்கோபி அறுவை சிகிச்சை: அனைத்தும் ஈரோடு கோட்டை அபிஷேக் மருத்துவமனையில் ஒரே இடத்தில்.',
  sections: [
    ['கர்ப்பகால மற்றும் பிரசவ பராமரிப்பு', taCards('Obstetric')],
    ['மகளிர் நலம், குழந்தையின்மை மற்றும் லேப்ராஸ்கோபி', taCards('Gynecologic')],
  ],
  faqs: [
    ['அபிஷேக் மருத்துவமனையில் என்னென்ன சேவைகள் உள்ளன?', 'கர்ப்பகால பராமரிப்பு, சுகப்பிரசவம், வலியில்லா (எபிடியூரல்) பிரசவம், சிசேரியன், அதிக ஆபத்துள்ள கர்ப்ப பராமரிப்பு, பிரசவத்திற்குப் பிந்தைய பராமரிப்பு, மகளிர் நல சிகிச்சை, கட்டிகள் & நீர்க்கட்டிகள், பிசிஓஎஸ் சிகிச்சை, கர்ப்பகால ஸ்கேன் பரிசோதனை, குடும்பக் கட்டுப்பாடு, பெண்கள் உடல் பரிசோதனை, குழந்தையின்மை சிகிச்சை மற்றும் லேப்ராஸ்கோபி அறுவை சிகிச்சை.'],
    ['அவசர சிகிச்சை 24 மணி நேரமும் உண்டா?', `ஆம். அவசர சிகிச்சை 24 மணி நேரமும் உண்டு. ${P} என்ற எண்ணில் அழைக்கவும்.`],
  ],
});
