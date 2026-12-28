/* ==========================================================================
   home-map.js: the map on the home page.

   How a Leaflet map is built, in four steps:
     1. L.map(element)        create a map inside an HTML element
     2. L.tileLayer(url)      add a basemap: a grid of small picture "tiles"
     3. L.marker(latlng)      add points
     4. map.fitBounds(...)    point the camera so everything is visible
   ========================================================================== */
(function () {
  'use strict';

  // If Leaflet or the data failed to load, stop quietly instead of throwing errors.
  const mapElement = document.getElementById('hero-map');
  if (!mapElement || typeof L === 'undefined' || typeof PLACES === 'undefined') return;

  // 1. Create the map.
  //    scrollWheelZoom is off so scrolling down the page never gets "stuck"
  //    zooming the map. The +/- buttons and double-click still zoom.
  const map = L.map(mapElement, { scrollWheelZoom: false, worldCopyJump: true, minZoom: 2 });

  // 2. Add a basemap. OpenStreetMap tiles need no account or API key.
  //    {z}/{x}/{y} are filled in by Leaflet for each tile it needs.
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
  }).addTo(map);

  // 3. Markers. A divIcon is a marker drawn with HTML and CSS (see .pin in style.css)
  //    instead of an image file, so we can restyle it without editing pictures.
  const pin = L.divIcon({ className: 'pin', iconSize: [18, 18], iconAnchor: [9, 9], popupAnchor: [0, -12] });
  const markers = [];

  Object.keys(PLACES).forEach(function (id) {
    const place = PLACES[id];
    const projectsHere = PROJECTS.filter(function (p) { return p.place === id; });
    if (projectsHere.length === 0) return;   // no projects here, so no marker

    const links = projectsHere.map(function (p) {
      return '<li><a href="projects/' + p.slug + '.html">' + p.title + '</a></li>';
    }).join('');

    const marker = L.marker([place.lat, place.lng], { icon: pin, title: place.name })
      .bindPopup('<h3>' + place.name + '</h3><ul>' + links + '</ul>')
      .addTo(map);
    markers.push(marker);
  });

  // 4. Frame all markers with some breathing room (pad(0.3) adds 30% on each side).
  map.fitBounds(L.featureGroup(markers).getBounds().pad(0.3));
})();
