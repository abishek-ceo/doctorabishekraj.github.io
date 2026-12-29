// Gallery (only when photos exist), privacy policy and 404 pages.
import { site, services, say } from '../site.mjs';
import { icon, crumbs, btnWA, btnCall, ctaBand, slugUrl } from '../lib.mjs';
import { galleryGrid } from './core.mjs';

export const gallery = {
  path: '/gallery/',
  title: 'Hospital Photo Gallery | Abishek Hospital, Erode Fort',
  description: 'Photos of Abishek Hospital, Erode Fort: the entrance, patient rooms, operation theatre and corridors. Near the bus stand, Bharathi Street.',
  crumbs: [['Home', '/'], ['Gallery']],
  render: (ctx) => `
<section class="page-hero"><div class="wrap">${crumbs([['Home', '/'], ['Gallery']])}
<span class="eyebrow">${icon('camera')} Inside our hospital</span>
<h1>Our Hospital in <em>Pictures</em></h1>
<p class="lead">A look at the entrance, rooms and corridors at Abishek Hospital, Erode Fort.</p></div></section>
<div class="section"><div class="wrap">${galleryGrid(ctx, ctx.photos, { eager: 3 })}</div></div>
${ctaBand('Visit us at Erode Fort', say('Walk in during clinic hours, or book on WhatsApp.', 'Walk in during clinic hours, or call to book.'))}`,
};

// The policy text below is exactly the text that was on the previous privacy-policy.html.
export const privacy = {
  path: '/privacy-policy.html',
  title: 'Privacy Policy | Abishek Hospital',
  description: say('Privacy policy of Abishek Hospital, Erode: what this website collects (nothing), how WhatsApp requests work, and how the map and videos load.', 'Privacy policy of Abishek Hospital, Erode: what this website collects (nothing), what happens when you call or email us, and how the map and videos load.'),
  crumbs: [['Home', '/'], ['Privacy policy']],
  render: () => `
<section class="page-hero"><div class="wrap">${crumbs([['Home', '/'], ['Privacy policy']])}<h1>Privacy Policy</h1><p class="lead">Last updated: ${say('November', 'December')} 2026</p></div></section>
<section class="section"><div class="wrap"><div class="prose">
<p>Abishek Hospital operates the dr.jayanthiprabakaran social media accounts.</p>
<h2>Information We Collect</h2>
<p>This website does not collect any personal data from its visitors. It has no accounts, no cookies and no analytics, and it does not store what you type into its forms.</p>
<h2>Messages You Send Us</h2>
<p>${say('When you tap a WhatsApp, call or email button, or send the booking request form, WhatsApp (or your phone or email app) opens with your message ready, and nothing is sent until you send it.', 'When you tap a call, email or share button, your phone, email app or WhatsApp opens, and nothing is sent until you call or send it.')} If you choose to send us your name, age, health concern or reports, for example to book an appointment, our team ${say('receives them on WhatsApp and uses', 'uses')} them only to arrange your appointment and to care for you. Please do not send us anything you are not comfortable sharing, and call us on 97505 11225 for an emergency.</p>
<h2>Map and Videos</h2>
<p>The map on our home and contact pages is provided by Google Maps, and our videos by YouTube. They load only when you scroll to the map or tap a video. When they load, Google or YouTube may use cookies or similar technology under their own privacy policies. You can skip the map by using the “Open in Google Maps” or “Get directions” buttons instead.</p>
<h2>Social Media</h2>
<p>Our app posts medical education content to Instagram and Facebook on behalf of Abishek Hospital.</p>
<h2>Contact</h2>
<p>Email: jayanthi.ceo@gmail.com</p>
</div></div></section>`,
};

export const notFound = {
  path: '/404.html',
  title: 'Page not found | Abishek Hospital',
  description: 'This page could not be found. Visit the Abishek Hospital home page or call 97505 11225.',
  noindex: true,
  render: () => `
<section class="center-page"><div class="wrap">
<span class="eyebrow">${icon('info')} Error 404</span>
<h1>We could not find <em>that page</em></h1>
<p class="lead">The page may have moved. Try one of these, or call us on ${site.phone.display}.</p>
<div class="btn-row" style="justify-content:center"><a class="btn btn-primary" href="/">${icon('hospital')} Go to home page</a>${btnWA(undefined, 'WhatsApp us')}${btnCall(undefined, 'btn btn-outline')}</div>
<ul class="chips" style="justify-content:center;margin-top:1.6rem">${services.map((s) => `<li><a href="${slugUrl(s.slug)}">${s.short}</a></li>`).join('')}</ul>
</div></section>`,
};

/* Families visiting Erode from abroad. Text approved by the owner on 29 Dec 2026. General information only. */
export const abroad = {
  path: '/visiting-from-abroad/',
  title: 'Visiting Erode from Abroad | Abishek Hospital',
  description: 'Visiting Erode from abroad? How to plan a pregnancy or gynaecology visit at Abishek Hospital: call ahead, what to bring, clinic hours and address.',
  crumbs: [['Home', '/'], ['Visiting from abroad']],
  render: () => `
<section class="page-hero"><div class="wrap">${crumbs([['Home', '/'], ['Visiting from abroad']])}<h1>Visiting Erode from abroad?</h1><span class="tamil-line" lang="ta">வெளிநாட்டிலிருந்து ஈரோடு வருகிறீர்களா?</span><p class="lead">Home on a visit and need to see a gynaecologist or plan pregnancy care? Here is how to prepare.</p><div class="btn-row">${btnCall('Call the hospital')}</div></div></section>
<section class="section"><div class="wrap"><div class="prose">
<h2>Before you travel</h2>
<ul class="checks"><li>Call us on <a href="tel:${site.phone.tel}">${site.phone.intl}</a> before you travel, and tell us your travel dates and the kind of visit you need.</li>
<li>Clinic hours are Monday to Saturday, 9:00 AM to 6:30 PM, India time.</li>
<li>Come early in your trip, so there is time for any tests or follow-up.</li></ul>
<h2>What to bring</h2>
<ul class="checks"><li>Past medical and scan reports</li>
<li>The medicines you take now, or a list of them</li>
<li>The date of your last period</li>
<li>If you are pregnant, your pregnancy records from your doctor abroad</li></ul>
<h2>If you plan to deliver in Erode</h2>
<ul class="checks"><li>Speak to your doctor and your airline before you book. Airlines limit flying late in pregnancy.</li>
<li>Ask your embassy what papers and passport your baby will need.</li></ul>
<h2>Where we are</h2>
<p>No.18, Near Bus Stand, Bharathi Street, Erode Fort, Erode. Emergency care is open 24 hours. In an emergency call <a href="tel:${site.phone.tel}">${site.phone.display}</a>, or 108 or 112 for an ambulance.</p>
<div class="btn-row">${btnCall('Call the hospital')}</div>
</div></div></section>`,
};
