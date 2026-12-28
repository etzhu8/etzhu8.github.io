# Learning Leaflet with this site

Leaflet is a JavaScript library for interactive web maps. It is small, widely
used, and the same idea behind many web maps you have seen. Your supervisor at the
Ancient World Mapping Center suggested it, so this site doubles as a practice
workbook. Official docs and tutorials: https://leafletjs.com/examples.html and the
reference at https://leafletjs.com/reference.html. For JavaScript itself, MDN's
"Learn web development" at https://developer.mozilla.org is free and excellent.

## First, read two files

1. `assets/js/home-map.js` (about 40 lines, commented step by step).
2. `assets/js/inner-mongolia-map.js` (adds a layer group, a toggle, and sized circles).

Then try the exercises below in order. Change one thing at a time, save, and refresh.

## Exercises

1. **Change the basemap.** In `home-map.js`, replace `light_all` in the tile URL with
   `dark_all` or `rastertiles/voyager`. What changes? Why does the marker color still work?
2. **Move and add a marker.** Edit `projects-data.js`: move Michigan, then add a new
   place and give a project that place.
3. **Change the camera.** Replace `map.fitBounds(...)` with
   `map.setView([36, -79], 9)`. What do the two numbers and the 9 mean?
4. **Style a circle.** In `inner-mongolia-map.js`, change `fillColor`, `weight`, and
   `fillOpacity`. Find the options list in the Leaflet reference under `Path`.
5. **Add a GeoJSON layer.** Export a small layer from QGIS as GeoJSON (Layer, Export,
   Save Features As, choose GeoJSON and CRS EPSG:4326). Put it in `assets/data/`,
   then load it with `fetch()` and `L.geoJSON(data).addTo(map)`. Note that `fetch`
   needs the local server from the README, not a double-clicked file.
6. **Add a popup from data.** Use `onEachFeature` in `L.geoJSON` to show a property
   (such as a name) in a popup.
7. **Add a layer control.** Create two tile layers or two overlays and add
   `L.control.layers(baseMaps, overlays).addTo(map)`.
8. **Make an ancient-world map.** Plot a route from Livy Book 26 as an `L.polyline`
   of place coordinates, with a popup for each stop. This is exactly the kind of
   small interactive you could show your supervisor.

## Concepts you will meet

- **Coordinates:** Leaflet uses [latitude, longitude]. GeoJSON files use
  [longitude, latitude]. This trips up everyone once.
- **Tiles:** the basemap is hundreds of small images, fetched as you pan and zoom.
- **Layers:** everything you add (markers, circles, GeoJSON) is a layer. A layer
  group lets you add, remove, or clear several at once.
- **Events:** `button.addEventListener('click', ...)` is how a page responds to a click.
- **Projections:** web maps use Web Mercator (EPSG:3857) for display and degrees
  (EPSG:4326) for coordinates you type. You already know why that matters.

## A good resume project

Once you can build a map like exercise 8 (or with the Ancient World Mapping Center),
list it as a project: what the map shows, the data source, and that you built it in
JavaScript with Leaflet. A link to a live map says more than any bullet.
