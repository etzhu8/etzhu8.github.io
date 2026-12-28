/* ==========================================================================
   projects-data.js: the facts the home-page map needs.

   Keeping data separate from code is a habit worth building: to move a
   marker or add a project, you edit this file and never touch the map code.

   PLACES   one entry per marker on the map. lat and lng are decimal degrees
            (longitude is negative west of Greenwich). Leaflet wants them in
            the order [latitude, longitude].
   PROJECTS one entry per project. "place" must match a key in PLACES.
            A project with place: null simply has no marker yet.
   ========================================================================== */

const PLACES = {
  "inner-mongolia": { name: "Inner Mongolia, China", lat: 41.25, lng: 113.5 },
  "chapel-hill": { name: "Chapel Hill area, North Carolina", lat: 35.99, lng: -79.09 },
  "michigan": { name: "Michigan", lat: 44.31, lng: -85.6 }
};

const PROJECTS = [
  { slug: "missing-links", title: "Missing Links", place: "chapel-hill" },
  { slug: "inner-mongolia-urban-growth", title: "Forty years of urban growth in Inner Mongolia", place: "inner-mongolia" },
  { slug: "orange-county-forest-health", title: "Forest health near new development in Orange County", place: "chapel-hill" },
  { slug: "hospital-access-michigan", title: "Hospital access in Michigan", place: "michigan" }
];
