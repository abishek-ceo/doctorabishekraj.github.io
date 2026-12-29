// Pregnancy scans, family planning and women's health screening.
// The services named here are the ones the doctor marked "Yes" on the services list (25 Dec 2026). There is no newborn intensive care unit: do not mention one.
// General information only: no diagnosis, no doses, no prices, no promises about results. The doctor checks the wording before these pages go live.
// The scan page must keep the PC-PNDT line: sex determination is never done or disclosed.
// Tamil twins live in ta-services.mjs (the Tamil text needs a native-speaker proofread).
import { makeServicePage } from '../lib.mjs';
import { site, say } from '../site.mjs';

const P = site.phone.display;
const emergency = '<p>Emergency care is available 24 hours a day. In a life-threatening emergency, dial 108 or 112 for an ambulance.</p>';
const general = '<p>This page is general information and does not replace advice from your own doctor after an examination.</p>';
const baseFacts = (title, ic) => [
  { icon: ic, title, text: 'At Abishek Hospital, Erode Fort' },
  { icon: 'stethoscope', title: 'Dr. Jayanthi Prabakaran', text: 'Consultant Obstetrician & Gynaecologist' },
  { icon: 'clock', title: 'Clinic hours', text: site.hours.opd },
  { icon: 'pin', title: 'Erode Fort', text: 'No.18, Near Bus Stand, Bharathi Street' },
];

/* ------------------------------------------------------------ Pregnancy scans ------------------------------------------------------------ */
const scans = makeServicePage({
  slug: 'pregnancy-scan-erode',
  title: 'Best Pregnancy Scan in Erode: NT & Anomaly | Abishek Hospital',
  description: `Pregnancy scans at Abishek Hospital, Erode: dating, NT, anomaly, growth and Doppler, 4D and fetal echo. What each one checks. Call ${P}.`,
  eyebrow: 'Pregnancy scans',
  h1: 'Pregnancy Scans in <em>Erode</em>',
  tamil: 'கர்ப்பகால ஸ்கேன் பரிசோதனைகள்',
  lead: 'Scans show how your pregnancy and your baby are doing. At Abishek Hospital we do the early dating scan, NT scan, anomaly scan, growth and Doppler scan, 4D scan and fetal echo. Your doctor tells you which ones you need, and when.',
  waText: 'Hello Abishek Hospital, I would like to ask about a pregnancy scan.',
  facts: baseFacts('Scans done here', 'activity'),
  sections: [
    { id: 'scans', title: 'The scans, and when they are done', nav: 'The scans', wide: true, html: `
<div class="grid cols-2">
<div class="card flat"><h3>Early dating scan</h3><p><b>Usually 6 to 9 weeks.</b> Checks that the pregnancy is inside the womb, looks for the heartbeat and the number of babies, and helps to fix your due date.</p></div>
<div class="card flat"><h3>NT scan</h3><p><b>11 to 14 weeks.</b> Measures the fluid at the back of the baby’s neck. With a blood test, it shows whether further tests are advisable. It is a screening test, not a diagnosis.</p></div>
<div class="card flat"><h3>Anomaly scan</h3><p><b>18 to 22 weeks.</b> A detailed look at the baby’s body and organs, and at the position of the placenta. No scan can find every problem.</p></div>
<div class="card flat"><h3>Growth and Doppler scan</h3><p><b>Usually later in pregnancy, as advised.</b> Checks the baby’s growth, the water around the baby and the blood flow to the baby.</p></div>
<div class="card flat"><h3>4D scan</h3><p><b>Often around 26 to 30 weeks.</b> Shows moving pictures of your baby. It does not replace the medical scans, and how clear it is depends on the baby’s position.</p></div>
<div class="card flat"><h3>Fetal echo</h3><p><b>Usually 18 to 24 weeks, when advised.</b> A detailed scan of the baby’s heart, for example when the mother has diabetes, heart disease runs in the family or another scan needs a closer look.</p></div>
</div>` },
    { id: 'prepare', title: 'Before your scan', nav: 'Before your scan', html: `
<ul class="checks">
<li>Bring your earlier scan reports and test results.</li>
<li>Ask when you book whether you need a full bladder or anything else.</li>
<li>Ultrasound uses sound waves, not X-rays.</li>
<li>Ask your doctor to explain the report. Words in a report can sound worrying when they are not.</li></ul>` },
    { id: 'law', title: 'No sex determination', nav: 'The law', html: `
<div class="callout"><p><b>Finding out or telling the sex of a baby before birth is illegal in India and is never done here.</b> Please do not ask.</p></div>` },
    { id: 'warning-signs', title: 'Do not wait for your next scan', nav: 'Warning signs', html: `<div class="callout warn"><h3>Call ${P} or come to the hospital straight away if you have:</h3><ul>
<li>bleeding or leaking of water</li>
<li>severe tummy pain</li>
<li>your baby moving less than usual</li>
<li>a severe headache, blurred vision or sudden swelling</li></ul>
${emergency}</div>
<p>See also <a href="/maternity-hospital-erode/">pregnancy care</a> and <a href="/high-risk-pregnancy-erode/">high-risk pregnancy care</a>.</p>
${general}` },
  ],
  faqs: [
    ['Is a scan safe in pregnancy?', 'Ultrasound uses sound waves and no X-ray radiation. It is considered safe when it is done for a medical reason, as your doctor advises.'],
    ['How many scans will I need?', 'It differs from one pregnancy to another. Your doctor plans them for you, and may advise more if anything needs watching.'],
    ['Can you tell me if it is a boy or a girl?', 'No. It is illegal in India to find out or tell the sex of a baby before birth, and we never do it.'],
    ['How do I book a scan?', `${say('Message us on WhatsApp or call', 'Call')} ${P}. Clinic hours are ${site.hours.opd}.`],
  ],
  related: ['maternity-hospital-erode', 'high-risk-pregnancy-erode', 'normal-painless-delivery-erode', 'caesarean-delivery-erode'],
});

/* ------------------------------------------------------------ Family planning ------------------------------------------------------------ */
const planning = makeServicePage({
  slug: 'family-planning-erode',
  title: 'Best Family Planning Operation & Copper-T, Erode | Abishek',
  description: `Family planning in Erode: advice, Copper-T and other devices, open or keyhole family planning operation, and reversal. Call ${P}.`,
  eyebrow: 'Family planning',
  h1: 'Family Planning in <em>Erode</em>',
  tamil: 'குடும்பக் கட்டுப்பாடு ஆலோசனை மற்றும் சிகிச்சை',
  lead: 'There is no single best method. The right one depends on your age, your health and whether you want a child later. We advise you in private, fit Copper-T and other devices, do the family planning operation by open or keyhole surgery, and offer surgery to reverse it.',
  waText: 'Hello Abishek Hospital, I would like advice about family planning.',
  facts: baseFacts('Private advice', 'users'),
  sections: [
    { id: 'temporary', title: 'Methods you can stop when you wish', nav: 'Temporary', html: `
<ul class="checks">
<li><b>Condoms.</b> Used each time. They also lower the chance of infections.</li>
<li><b>Pills.</b> Taken regularly, as your doctor advises.</li>
<li><b>Injections.</b> Repeated on time. Fertility may take some months to return.</li>
<li><b>Copper-T.</b> Works for several years and can be removed at any time.</li>
<li><b>Hormonal device in the womb.</b> Also removable, and often makes periods lighter.</li></ul>
<p>Some methods do not suit women with high blood pressure, migraine, a past blood clot, heart or liver disease, breast disease or a smoking habit. Tell your doctor about your health before choosing.</p>` },
    { id: 'operation', title: 'The family planning operation', nav: 'Operation', html: `
<p>The operation closes or removes part of the tubes that carry the egg to the womb. It can be done by open or <a href="/laparoscopic-surgery-erode/">keyhole (laparoscopic) surgery</a>. It is meant to be permanent, so choose it only when you are sure your family is complete. No method is perfect, and your doctor explains the benefits and risks before you give consent.</p>` },
    { id: 'reversal', title: 'Reversing a family planning operation', nav: 'Reversal', html: `
<p>Some women wish to have a child again after the operation. Surgery to join the tubes again is offered here. It does not work for everyone: it depends on how the first operation was done, the length of healthy tube left, your age and your partner’s fertility. Bring the details of your earlier operation. Your doctor explains your options, including <a href="/infertility-treatment-erode/">fertility treatment</a>.</p>` },
    { id: 'after-delivery', title: 'After a delivery', nav: 'After delivery', html: `
<p>You can become pregnant again before your periods return, even while breastfeeding. Talk about family planning during your pregnancy, so that you have decided before you need it. Read about <a href="/postnatal-care-erode/#family-planning">family planning after delivery</a>.</p>
<p>If sex was unprotected or a condom broke, ask a doctor quickly: emergency methods work better the sooner they are used.</p>
${general}` },
  ],
  faqs: [
    ['Can a Copper-T be removed if I want a baby?', 'Yes. A doctor can remove it at any time, and you can try to conceive afterwards.'],
    ['Is the family planning operation permanent?', 'It is meant to be. Reversal surgery is possible for some women, but it does not work for everyone.'],
    ['Do pills stop me from having a baby later?', 'No. Fertility returns after stopping them.'],
    ['Is the advice private?', 'Yes. Your consultation and medical information are kept private.'],
  ],
  related: ['gynecologist-erode', 'postnatal-care-erode', 'laparoscopic-surgery-erode', 'maternity-hospital-erode'],
});

/* ------------------------------------------------------------ Women's health screening ------------------------------------------------------------ */
const screening = makeServicePage({
  slug: 'womens-health-checkup-erode',
  title: 'Best Women’s Health Check-up in Erode | Abishek Hospital',
  description: `Women’s health check-up in Erode: Pap smear, HPV vaccine, colposcopy, breast check and mammogram. Abishek Hospital, Erode Fort. Call ${P}.`,
  eyebrow: 'Women’s health check-up',
  h1: 'Women’s Health Check-up in <em>Erode</em>',
  tamil: 'பெண்களுக்கான உடல் பரிசோதனை',
  lead: 'Several common problems give no warning early on. We offer a women’s health check-up package, the Pap smear, HPV vaccine, colposcopy, breast check and mammogram, so that changes can be found while they are easier to treat.',
  waText: 'Hello Abishek Hospital, I would like to ask about a women’s health check-up.',
  facts: baseFacts('Screening and check-ups', 'shield'),
  sections: [
    { id: 'package', title: 'Health check-up package', nav: 'Package', html: `
<p>We offer a check-up package for women. ${say('Call or WhatsApp', 'Call')} ${P} to ask what it includes, what it costs and whether you should come fasting.</p>` },
    { id: 'cervix', title: 'Pap smear, HPV vaccine and colposcopy', nav: 'Cervix', html: `
<ul class="checks">
<li><b>Pap smear.</b> A small brush takes cells from the mouth of the womb (cervix) to look for changes. It takes a few minutes. Screening is usually advised from about age 30, or earlier if your doctor advises.</li>
<li><b>HPV vaccine.</b> Protects against the types of virus that cause most cervical cancers. It works best for girls of 9 to 14. Older girls and women may still benefit; ask your doctor. Screening is still needed later.</li>
<li><b>Colposcopy.</b> A closer look at the cervix with a magnifying instrument, usually after an abnormal screening result. A tiny sample may be taken for testing.</li></ul>` },
    { id: 'breast', title: 'Breast check and mammogram', nav: 'Breast', html: `
<p>Most breast lumps are not cancer, but every new one needs a check. A doctor examines your breasts, and may advise a scan or a mammogram (an X-ray of the breast). Ask when you should start mammograms.</p>` },
    { id: 'when', title: 'Do not wait for a yearly check', nav: 'Do not wait', html: `<div class="callout warn"><h3>See a doctor soon if you have:</h3><ul>
<li>bleeding between periods, after sex or after menopause</li>
<li>a new lump in the breast or armpit, or bleeding from the nipple</li>
<li>a swollen tummy, or feeling full quickly for weeks</li>
<li>weight loss you cannot explain, or unusual tiredness</li></ul></div>
<p>See also <a href="/gynecologist-erode/">gynaecology care</a>.</p>
${general}` },
  ],
  faqs: [
    ['I feel well. Do I still need a check?', 'Yes. High blood pressure, high sugar and early changes in the cervix often cause no symptoms.'],
    ['Is a Pap smear painful?', 'It is quick. Most women feel some pressure or mild discomfort rather than pain.'],
    ['Does an abnormal result mean I have cancer?', 'Usually not. It means some cells need a closer look or a repeat test.'],
    ['How do I book?', `${say('Message us on WhatsApp or call', 'Call')} ${P}. Clinic hours are ${site.hours.opd}.`],
  ],
  related: ['gynecologist-erode', 'family-planning-erode', 'fibroids-ovarian-cyst-treatment-erode', 'maternity-hospital-erode'],
});

export default [scans, planning, screening];
