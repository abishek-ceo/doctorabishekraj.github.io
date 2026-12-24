/* The map inside the "Find us" boxes: Google's own "Locator Plus" map from its Quick Builder, holding only the hospital,
   with the key in key.js. With no key, or if Google refuses it, the free Google map of the hospital's listing is shown instead.
   The set-up below follows Google's exported starter code (Copyright Google LLC, Apache License 2.0,
   https://www.apache.org/licenses/LICENSE-2.0); changed to take the key from key.js and the location from this page. */
(function () {
  var d = document.body.dataset;
  var key = String(window.HOSPITAL_MAPS_KEY || '').trim();
  function freeMap() { location.replace(d.fallback); }
  if (!key) { freeMap(); return; }

  window.gm_authFailure = freeMap;   /* Google calls this when the key is wrong, locked to another site or has no billing */

  var config = JSON.parse(d.config);
  config.mapsApiKey = key;

  var library = document.createElement('script');
  library.type = 'module';
  library.src = 'https://ajax.googleapis.com/ajax/libs/@googlemaps/extended-component-library/0.6.15/index.min.js';
  library.onerror = freeMap;
  document.head.appendChild(library);

  var loader = document.createElement('gmpx-api-loader');
  loader.setAttribute('key', key);
  loader.setAttribute('solution-channel', 'GMP_QB_locatorplus_v11_cX');
  var locator = document.createElement('gmpx-store-locator');
  locator.setAttribute('map-id', 'DEMO_MAP_ID');
  document.body.appendChild(loader);
  document.body.appendChild(locator);
  customElements.whenDefined('gmpx-store-locator').then(function () { locator.configureFromQuickBuilder(config); });
})();
