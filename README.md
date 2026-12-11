# 3dglobe.live

**A live world population clock on an interactive 3D globe.** 1,860 cities stand as 3D bars, sized by population and colored by how fast each one is growing.

**Live site:** https://www.3dglobe.live

![3dglobe.live: a 3D globe with glowing bars on the world's cities and a live world population counter](site/og.jpg)

## Features

- **Live world population clock.** It ticks up in real time, with births and deaths since midnight in your time zone.
- **1,860 cities in 3D.** Every urban agglomeration of 300,000 people or more gets a bar on the globe.
- **Three views.** Bars show population, yearly growth rate or density, and animate between them.
- **Growth colors.** Blue for shrinking cities, through violet, to coral for cities adding 5% a year or more.
- **Search and rankings.** Search any city or country and see ranked lists of the largest, fastest-growing and most crowded cities.
- **City detail.** A live population count, the world rank and a 1950 to 2035 population chart for each city.
- **Interactive globe.** Drag to spin, scroll to zoom, hover a bar for figures, click to select. It auto-rotates when idle.
- **Search-engine ready.** Meta and Open Graph tags, schema.org structured data, a crawlable top-20 table and FAQ, a sitemap and robots.txt.

## Data

| What | Source |
|---|---|
| World population clock | UN World Population Prospects 2024, medium variant (8.266 billion on 1 Jan 2026; about 132.5M births and 63.6M deaths a year) |
| City populations, 1950 to 2035 | UN World Urbanization Prospects 2018, urban agglomerations of 300,000+, projected to the current date on the UN's 2025 to 2030 trend |
| City density | Approximate built-up-area estimates for 66 large cities |
| Land outline | Natural Earth 110m land, via `world-atlas` |

Cities are defined differently from country to country, so every figure is an estimate.

## Tech

Plain HTML, CSS and JavaScript with no build step. The 3D view uses [three.js](https://threejs.org/) r128 from cdnjs, the bars are drawn as a single instanced mesh, and the data ships as two small script files.

```
site/
  index.html        page, styles and app code
  cities.js         1,860 cities (UN WUP 2018)
  land.js           land dot grid
  og.jpg            social share image
  favicon.svg, apple-touch-icon.png, site.webmanifest
  robots.txt, sitemap.xml
deploy/             nginx config and Proxmox LXC notes
tools/              data build notes and script
```

## Run it locally

```
cd site
python3 -m http.server 8080
```

Then open http://localhost:8080. A browser with WebGL is required.

## Deploy

See [deploy/README.md](deploy/README.md). It runs in a small nginx LXC container on Proxmox.

## License

Code is released under the MIT License (see [LICENSE](LICENSE)). Population data belongs to the United Nations, Department of Economic and Social Affairs, Population Division, and is used under the [UN terms of use](https://www.un.org/en/about-us/terms-of-use). Natural Earth data is in the public domain.

Built by N2UGS.
