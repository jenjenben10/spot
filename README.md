# SceneSpot 🎬

A small, editable movie and TV location discovery website. Built with HTML, CSS, JavaScript, Leaflet and OpenStreetMap.

## Features
- Search an address, city or landmark.
- Use the browser's current location (with permission).
- See curated locations on an interactive map.
- Filter by movies, TV series, actual filming locations, inspired/featured places, and saved places.
- Choose a search radius.
- Save favourite places in the browser.

## Run locally
You can open `index.html` in a browser. For the most reliable experience, use a local server or GitHub Pages.

## Publish with GitHub Pages
1. Create a GitHub repository (for example, `scenespot`).
2. Upload `index.html`, `style.css`, `app.js`, and `README.md` to the repository root.
3. Open **Settings → Pages**.
4. Under **Build and deployment**, choose **Deploy from a branch**.
5. Select `main` and `/ (root)`, then save.
6. Wait for GitHub Pages to publish your site.

## Add more movie / TV locations
Open `app.js` and add an object to the `PLACES` array. Each place needs:
- `id`: unique short identifier
- `name`: place name shown on the website
- `city`: city
- `address`: full address
- `lat` and `lng`: coordinates
- `title`: movie or TV show
- `type`: `"movie"` or `"series"`
- `connection`: `"filming"`, `"inspired"`, `"featured"`, `"themed"` or `"recreation"`
- `year`: release years or context
- `detail`: short explanation
- `image`: image URL

Example:
```js
{
  id: "example-location",
  name: "Example filming location",
  city: "Toronto",
  address: "Toronto, ON, Canada",
  lat: 43.6532,
  lng: -79.3832,
  title: "Example Series",
  type: "series",
  connection: "filming",
  year: "2020",
  detail: "Explain how this place connects to the production.",
  image: "https://example.com/image.jpg"
}
```

## Important notes
- The included starter data is focused on New York City. Searching another city moves the map, but it will not automatically discover film locations there until you add them to `PLACES`.
- Address search uses the public Nominatim geocoding service. Please use it respectfully; it is not intended for high-volume production traffic.
- Map tiles are provided by OpenStreetMap. Follow the provider's usage policies and attribution requirements.
- The sample image links are illustrative. Replace them with properly licensed images you have permission to use.
- Verify opening hours, access rules, and filming-location claims before visiting. Some addresses are private residences or working businesses.
- Saved places use browser local storage on the device. They are not synced across devices.
