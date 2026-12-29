# SceneSpot

A personal movie and TV filming-location discovery website for New York City.

## What is included

- `index.html` — page structure, hero, map container and About section
- `style.css` — warm cream, charcoal and terracotta design; responsive layout
- `app.js` — 50+ curated locations, Leaflet map, search and filters
- `README.md` — this guide

## Run locally

No build step is needed. Open `index.html` in a browser, or serve the folder:

```bash
python3 -m http.server 8000
```

Then visit `http://localhost:8000`.

## Publish with GitHub Pages

1. Open your repository: https://github.com/jenjenben10/spot
2. Upload `index.html`, `style.css`, `app.js` and `README.md` to the root of the repository.
3. Commit the changes.
4. Go to **Settings → Pages**.
5. Under **Build and deployment**, choose **Deploy from a branch**.
6. Select the `main` branch and the `/ (root)` folder, then click **Save**.
7. Wait 1–2 minutes. The site will be published at:
   https://jenjenben10.github.io/spot/

If you prefer the command line:

```bash
git add index.html style.css app.js README.md
git commit -m "Add expanded NYC SceneSpot"
git push origin main
```

## How the location data works

Each entry in `app.js` has:

```js
{
  name: "Location name",
  production: "Friends",
  format: "TV",             // Movie, TV or Experience
  borough: "Manhattan",
  neighborhood: "Greenwich Village",
  type: "Filming location", // Filming location, Inspired setting or Fan experience
  genres: ["Comedy", "Romance"],
  address: "90 Bedford St, New York, NY 10014",
  lat: 40.7327,
  lng: -74.0055,
  description: "Why this place matters on screen.",
  source: "https://en.wikipedia.org/wiki/Friends"
}
```

To add a location, copy an entry inside the `locations` array, change the fields, and keep the comma between objects.

## Accuracy and privacy

- **Filming location** means scenes were actually shot there.
- **Inspired setting** means the place inspired or is associated with the story, even if filming happened elsewhere.
- **Fan experience** means an exhibition, studio, tour or themed shop.

Several locations are private residences or working businesses. Do not trespass, block sidewalks or disturb residents. Check opening hours and tour availability before travelling.

## Map credits

Map tiles and data © OpenStreetMap contributors. Mapping library: Leaflet.
