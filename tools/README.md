# Data build tools

- `build-land.mjs` builds `site/land.js`, the dot grid of land points drawn on the globe, from Natural Earth's 110m land polygons (via the `world-atlas` npm package).

  ```
  npm i world-atlas@2.0.2 topojson-client@3.1.0 d3-geo@3.1.0
  node build-land.mjs
  ```

- `site/cities.js` was built from the UN World Urbanization Prospects 2018, File 12 (`WUP2018-F12-Cities_Over_300K.xls`): every urban agglomeration of 300,000 or more, with its population every five years from 1950 to 2035. Each row is `[name, country, lat, lon, [1950…2035 in thousands], density?]`. Density (people per km² of built-up area) is an approximate estimate and is only included for 66 large cities.
