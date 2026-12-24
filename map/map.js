/* The map inside the "Find us" boxes: one pin on the hospital, using Google Maps with the key in key.js.
   With no key, or if Google refuses it, the free Google map of the hospital's listing is shown instead. */
(function () {
  var d = document.body.dataset;
  var key = String(window.HOSPITAL_MAPS_KEY || '').trim();
  function freeMap() { location.replace(d.fallback); }
  if (!key) { freeMap(); return; }

  window.gm_authFailure = freeMap;   /* Google calls this when the key is wrong, locked to another site or has no billing */
  window.initHospitalMap = function () {
    var at = { lat: Number(d.lat), lng: Number(d.lng) };
    var map = new google.maps.Map(document.getElementById('map'), { center: at, zoom: 17, mapTypeControl: false, streetViewControl: false });
    var marker = new google.maps.Marker({ position: at, map: map, title: d.name });
    var card = document.createElement('div');
    var name = document.createElement('strong');
    var address = document.createElement('p');
    var link = document.createElement('a');
    name.textContent = d.name;
    address.textContent = d.address;
    link.textContent = 'Open in Google Maps';
    link.href = d.view;
    link.target = '_blank';
    link.rel = 'noopener';
    card.appendChild(name);
    card.appendChild(address);
    card.appendChild(link);
    var info = new google.maps.InfoWindow({ content: card, ariaLabel: d.name });
    function show() { info.open({ anchor: marker, map: map }); }
    marker.addListener('click', show);
    show();
  };

  var script = document.createElement('script');
  script.src = 'https://maps.googleapis.com/maps/api/js?key=' + encodeURIComponent(key) + '&loading=async&callback=initHospitalMap';
  script.async = true;
  script.onerror = freeMap;
  document.head.appendChild(script);
})();
