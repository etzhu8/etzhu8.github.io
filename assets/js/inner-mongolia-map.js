/* ==========================================================================
   inner-mongolia-map.js: proportional circles for the Inner Mongolia project.

   Each circle's AREA is proportional to the city's impervious area. Because
   area = pi * radius^2, the radius has to scale with the SQUARE ROOT of the
   area. Scaling the radius directly would exaggerate big cities.

   The numbers come from Table 1 in the paper.
   ========================================================================== */
(function () {
  'use strict';

  const mapElement = document.getElementById('city-map');
  if (!mapElement || typeof L === 'undefined') return;

  const cities = [
    { name: 'Hohhot',  lat: 40.842, lng: 111.749, y1985: 78.8,   y2025: 291.38, relative: 369.78 },
    { name: 'Baotou',  label: 'left', lat: 40.657, lng: 109.840, y1985: 125.92, y2025: 454.36, relative: 360.82 },
    { name: 'Chifeng', lat: 42.258, lng: 118.889, y1985: 47.81,  y2025: 228.37, relative: 477.64 }
  ];

  const PIXELS_PER_ROOT_KM2 = 1.25;   // tweak this to make all circles bigger or smaller
  function radiusFor(km2) { return PIXELS_PER_ROOT_KM2 * Math.sqrt(km2); }

  const map = L.map(mapElement, { scrollWheelZoom: false });
  L.tileLayer('https://tile.openstreetmap.org/{z}/{x}/{y}.png', {
    attribution: '&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors',
    maxZoom: 19
  }).addTo(map);

  // A layer group is a folder of layers: clearLayers() empties it in one call,
  // which makes redrawing when the year changes simple.
  const circleLayer = L.layerGroup().addTo(map);
  const status = document.getElementById('city-map-status');

  function draw(year) {
    circleLayer.clearLayers();
    cities.forEach(function (city) {
      const area = city['y' + year];
      const radius = radiusFor(area);
      const side = city.label || 'right';   // Baotou's label goes on the left so it does not sit on Hohhot
      L.circleMarker([city.lat, city.lng], {
        radius: radius, color: '#15231F', weight: 1.5, fillColor: '#BF6F24', fillOpacity: 0.65
      })
        .bindTooltip(city.name, { permanent: true, direction: side, offset: [(side === 'left' ? -1 : 1) * (radius + 2), 0], className: 'city-label' })
        .bindPopup('<h3>' + city.name + '</h3>' +
          '<p>' + city.y1985 + ' km&sup2; of impervious surface in 1985, ' + city.y2025 + ' km&sup2; in 2025 (' +
          city.relative + '% of the 1985 area).</p>')
        .addTo(circleLayer);
    });
    status.textContent = 'Circle area shows impervious surface in ' + year + '.';
  }

  // Frame the three cities once, then redraw circles when a button is pressed.
  map.fitBounds(L.latLngBounds(cities.map(function (c) { return [c.lat, c.lng]; })).pad(0.35));
  draw('2025');

  document.querySelectorAll('[data-year]').forEach(function (button) {
    button.addEventListener('click', function () {
      document.querySelectorAll('[data-year]').forEach(function (b) { b.setAttribute('aria-pressed', 'false'); });
      button.setAttribute('aria-pressed', 'true');
      draw(button.dataset.year);
    });
  });
})();
