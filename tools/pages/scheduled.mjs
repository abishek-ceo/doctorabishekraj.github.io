// Articles that publish by themselves. Add an article here on main only once the doctor has approved its text.
// `publish: 'YYYY-MM-DD'` is the first day (India time) it appears on the website; .github/workflows/publish-guides.yml builds it that morning.
// Entries look like the ones in guides.mjs. English and Tamil twins need the same date. Preview a later day with: BUILD_DATE=2027-03-01 node tools/build.mjs
export default ({ site, P, care, list, urgent, taList }) => ({
  en: [],
  ta: [],
});
