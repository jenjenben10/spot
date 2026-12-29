// SceneSpot starter collection. Add new entries to this array to expand coverage.
const PLACES = [
  {
    id:"friends-apartment", name:"Friends Apartment Building", city:"New York City",
    address:"90 Bedford Street, New York, NY, USA", lat:40.7323, lng:-74.0059,
    title:"Friends", type:"series", connection:"filming", year:"1994–2004",
    detail:"The exterior used for the apartment building where Monica, Rachel, Joey and Chandler live. The interior apartment scenes were filmed on studio sets.",
    image:"https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=500&q=80"
  },
  {
    id:"mcgees", name:"McGee's Pub", city:"New York City",
    address:"240 West 55th Street, New York, NY, USA", lat:40.7652, lng:-73.9835,
    title:"How I Met Your Mother", type:"series", connection:"inspired", year:"2005–2014",
    detail:"The pub is widely recognized as an inspiration for MacLaren's Pub, the gang's regular hangout. It was not the show's actual filming set.",
    image:"https://images.unsplash.com/photo-1514933651103-005eec06c04b?w=500&q=80"
  },
  {
    id:"sanctum", name:"Doctor Strange's Sanctum Sanctorum", city:"New York City",
    address:"177A Bleecker Street, New York, NY, USA", lat:40.7289, lng:-73.9997,
    title:"Marvel / Doctor Strange", type:"movie", connection:"inspired", year:"Marvel Cinematic Universe",
    detail:"The Bleecker Street address is associated with the fictional Sanctum Sanctorum, Doctor Strange's New York residence.",
    image:"https://images.unsplash.com/photo-1519608487953-e999c86e7455?w=500&q=80"
  },
  {
    id:"flatiron", name:"Flatiron Building", city:"New York City",
    address:"175 Fifth Avenue, New York, NY, USA", lat:40.7411, lng:-73.9897,
    title:"Spider-Man", type:"movie", connection:"featured", year:"2002 film",
    detail:"The building is associated with the Daily Bugle in the original Spider-Man film series. It is a real New York landmark.",
    image:"https://images.unsplash.com/photo-1485871981521-5b1fd3805eee?w=500&q=80"
  },
  {
    id:"hp-shop", name:"Harry Potter New York", city:"New York City",
    address:"935 Broadway, New York, NY, USA", lat:40.7391, lng:-73.9898,
    title:"Harry Potter", type:"movie", connection:"themed", year:"Wizarding World",
    detail:"An official Harry Potter flagship store with themed rooms, merchandise and Butterbeer. This is an immersive fan destination, not a filming location.",
    image:"https://images.unsplash.com/photo-1518709268805-4e9042af9f23?w=500&q=80"
  },
  {
    id:"friends-experience", name:"The FRIENDS Experience", city:"New York City",
    address:"130 East 23rd Street, New York, NY, USA", lat:40.7394, lng:-73.9852,
    title:"Friends", type:"series", connection:"recreation", year:"Interactive experience",
    detail:"A ticketed experience with recreated sets and photo opportunities inspired by Friends. Check the official site for current hours and tickets.",
    image:"https://images.unsplash.com/photo-1524758631624-e2822e304c36?w=500&q=80"
  },
  {
    id:"grand-central", name:"Grand Central Terminal", city:"New York City",
    address:"89 East 42nd Street, New York, NY, USA", lat:40.7527, lng:-73.9772,
    title:"Gossip Girl", type:"series", connection:"filming", year:"2007",
    detail:"Featured in the opening episode of Gossip Girl, when Serena returns to New York. Also appears in many other films and series.",
    image:"https://images.unsplash.com/photo-1519501025264-65ba15a82390?w=500&q=80"
  },
  {
    id:"palace", name:"Lotte New York Palace", city:"New York City",
    address:"455 Madison Avenue, New York, NY, USA", lat:40.7587, lng:-73.9743,
    title:"Gossip Girl", type:"series", connection:"filming", year:"2007–2012",
    detail:"The exterior and courtyard are associated with the Van der Woodsen family's home in Gossip Girl.",
    image:"https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=500&q=80"
  },
  {
    id:"empire-hotel", name:"The Empire Hotel", city:"New York City",
    address:"44 West 63rd Street, New York, NY, USA", lat:40.7715, lng:-73.9822,
    title:"Gossip Girl", type:"series", connection:"filming", year:"Later seasons",
    detail:"The hotel became part of Chuck Bass's storyline in Gossip Girl. Check access rules; the hotel is a working private business.",
    image:"https://images.unsplash.com/photo-1566073771259-6a8506099945?w=500&q=80"
  },
  {
    id:"met", name:"The Metropolitan Museum of Art steps", city:"New York City",
    address:"1000 Fifth Avenue, New York, NY, USA", lat:40.7794, lng:-73.9632,
    title:"Gossip Girl", type:"series", connection:"filming", year:"2007–2012",
    detail:"The museum's front steps are a recognizable Gossip Girl hangout and lunch spot. The outdoor steps can be visited without museum admission.",
    image:"https://images.unsplash.com/photo-1564399579883-451a5d44ec08?w=500&q=80"
  },
  {
    id:"blair-home", name:"Blair Waldorf's building exterior", city:"New York City",
    address:"1136 Fifth Avenue, New York, NY, USA", lat:40.7892, lng:-73.9579,
    title:"Gossip Girl", type:"series", connection:"filming", year:"2007–2012",
    detail:"The exterior is associated with the Waldorf family residence in Gossip Girl. Please be respectful: this is a residential building.",
    image:"https://images.unsplash.com/photo-1449158743715-0a90ebb6d2d8?w=500&q=80"
  },
  {
    id:"rockefeller", name:"Rockefeller Center", city:"New York City",
    address:"45 Rockefeller Plaza, New York, NY, USA", lat:40.7587, lng:-73.9787,
    title:"Marvel and many more", type:"movie", connection:"featured", year:"Various",
    detail:"A landmark that appears in many New York-set productions. Also a classic stop for a Midtown movie-location walk.",
    image:"https://images.unsplash.com/photo-1518391846015-55a9cc003b25?w=500&q=80"
  }
];

const map = L.map("map", { scrollWheelZoom:true }).setView([40.7505, -73.9857], 12);
L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom:19, attribution:'&copy; <a href="https://www.openstreetmap.org/copyright">OpenStreetMap</a> contributors'
}).addTo(map);

const markerLayer = L.featureGroup().addTo(map);
let userMarker = null;
let userLocation = null;
let activeFilter = "all";
let searchCenter = { lat:40.7505, lng:-73.9857 };
let saved = new Set(JSON.parse(localStorage.getItem("scenespot-saved") || "[]"));

const $ = (id) => document.getElementById(id);
const escapeHtml = (str) => String(str).replace(/[&<>"']/g, c => ({"&":"&amp;","<":"&lt;",">":"&gt;",'"':"&quot;","'":"&#39;"}[c]));
const distanceKm = (a,b) => {
  const rad = n => n * Math.PI / 180;
  const dLat = rad(b.lat-a.lat), dLng = rad(b.lng-a.lng);
  const x = Math.sin(dLat/2)**2 + Math.cos(rad(a.lat))*Math.cos(rad(b.lat))*Math.sin(dLng/2)**2;
  return 6371 * 2 * Math.atan2(Math.sqrt(x), Math.sqrt(1-x));
};
const connectionLabel = value => ({
  filming:"Actual filming location", inspired:"Real-life inspiration",
  featured:"Featured location", themed:"Fan experience", recreation:"Recreated sets"
}[value] || value);

function visiblePlaces() {
  const radius = Number($("radius-select").value);
  return PLACES.map(p => ({...p, distance:distanceKm(searchCenter,p)}))
    .filter(p => p.distance <= radius)
    .filter(p => {
      if (activeFilter === "all") return true;
      if (activeFilter === "movie" || activeFilter === "series") return p.type === activeFilter;
      if (activeFilter === "filming") return p.connection === "filming";
      if (activeFilter === "inspired") return ["inspired","featured","themed","recreation"].includes(p.connection);
      if (activeFilter === "saved") return saved.has(p.id);
      return true;
    }).sort((a,b) => a.distance-b.distance);
}

function render() {
  const places = visiblePlaces();
  markerLayer.clearLayers();
  $("place-list").innerHTML = "";
  $("count-pill").textContent = places.length;
  $("results-title").textContent = userLocation ? "Places near your location" : "Nearby discoveries";
  $("results-count").textContent = places.length ? `Within ${$("radius-select").value} km · closest first` : "Try a wider search radius or another city";
  places.forEach(p => {
    const marker = L.marker([p.lat,p.lng]).addTo(markerLayer);
    marker.bindPopup(`<div class="popup-title">${escapeHtml(p.name)}</div><div class="popup-sub">${escapeHtml(p.title)} · ${p.distance.toFixed(1)} km away</div>`);
    marker.on("click", () => highlightCard(p.id));
    const card = document.createElement("article");
    card.className = "place-card";
    card.dataset.id = p.id;
    card.innerHTML = `
      <img class="place-thumb" src="${escapeHtml(p.image)}" alt="" loading="lazy" onerror="this.style.visibility='hidden'">
      <div class="place-info">
        <button class="save-button ${saved.has(p.id)?"saved":""}" type="button" aria-label="${saved.has(p.id)?"Unsave":"Save"} ${escapeHtml(p.name)}">${saved.has(p.id)?"♥":"♡"}</button>
        <div class="place-meta">${escapeHtml(connectionLabel(p.connection))}</div>
        <h4 class="place-name">${escapeHtml(p.name)}</h4>
        <p class="place-show">${escapeHtml(p.title)} · ${escapeHtml(p.year)}</p>
        <div class="place-distance">${p.distance.toFixed(1)} km away</div>
      </div>`;
    card.addEventListener("click", e => {
      if (e.target.closest(".save-button")) return;
      map.setView([p.lat,p.lng], 16);
      marker.openPopup();
      showPlace(p);
    });
    card.querySelector(".save-button").addEventListener("click", e => {
      e.stopPropagation();
      if (saved.has(p.id)) saved.delete(p.id); else saved.add(p.id);
      localStorage.setItem("scenespot-saved", JSON.stringify([...saved]));
      render();
    });
    $("place-list").appendChild(card);
  });
  if (!places.length) {
    $("place-list").innerHTML = `<div class="empty-state">No saved locations match this search yet.<br><br>SceneSpot's starter collection is currently focused on New York City. Add locations for more cities in <code>app.js</code>.</div>`;
  }
  if (places.length) {
    const bounds = L.latLngBounds(places.map(p => [p.lat,p.lng]));
    if (userLocation) bounds.extend([userLocation.lat,userLocation.lng]);
    map.fitBounds(bounds.pad(.15), {maxZoom:14});
  }
}

function showPlace(p) {
  const popup = L.popup().setLatLng([p.lat,p.lng]).setContent(
    `<div class="popup-title">${escapeHtml(p.name)}</div>
     <div class="popup-sub"><strong>${escapeHtml(p.title)}</strong><br>${escapeHtml(connectionLabel(p.connection))}<br>${escapeHtml(p.address)}<br><br>${escapeHtml(p.detail)}</div>`
  );
  popup.openOn(map);
}
function highlightCard(id) {
  const card = document.querySelector(`.place-card[data-id="${CSS.escape(id)}"]`);
  if (card) { card.scrollIntoView({block:"nearest",behavior:"smooth"}); card.style.background="#f7f2e9"; setTimeout(()=>card.style.background="",900); }
}

async function searchAddress(address) {
  $("status").textContent = "Finding your location…";
  try {
    const url = `https://nominatim.openstreetmap.org/search?format=jsonv2&limit=1&q=${encodeURIComponent(address)}`;
    const response = await fetch(url, {headers:{"Accept":"application/json"}});
    if (!response.ok) throw new Error("Geocoding request failed");
    const results = await response.json();
    if (!results.length) throw new Error("We couldn't find that address. Try a nearby landmark or city.");
    searchCenter = {lat:Number(results[0].lat), lng:Number(results[0].lon)};
    userLocation = searchCenter;
    setUserPin(searchCenter, results[0].display_name || address);
    $("status").textContent = `Showing locations near ${results[0].name || address}.`;
    render();
  } catch (err) {
    $("status").textContent = err.message || "Something went wrong. Please try again.";
  }
}
function setUserPin(coords, label) {
  if (userMarker) map.removeLayer(userMarker);
  userMarker = L.circleMarker([coords.lat,coords.lng], {
    radius:8, color:"#fffefa", weight:3, fillColor:"#75816c", fillOpacity:1
  }).addTo(map).bindPopup(`<strong>Your search location</strong><br>${escapeHtml(label)}`);
  map.setView([coords.lat,coords.lng],13);
}

$("search-form").addEventListener("submit", e => {
  e.preventDefault();
  const address = $("address-input").value.trim();
  if (address) searchAddress(address);
});
$("locate-btn").addEventListener("click", () => {
  if (!navigator.geolocation) { $("status").textContent = "Your browser doesn't support location sharing."; return; }
  $("status").textContent = "Requesting your location…";
  navigator.geolocation.getCurrentPosition(pos => {
    searchCenter = {lat:pos.coords.latitude,lng:pos.coords.longitude};
    userLocation = searchCenter;
    setUserPin(searchCenter,"Your current location");
    $("status").textContent = "Showing locations near you.";
    render();
  }, () => $("status").textContent = "Location access wasn't available. You can enter an address instead.", {enableHighAccuracy:true,timeout:10000});
});
$("radius-select").addEventListener("change", render);
document.querySelectorAll(".filter").forEach(btn => btn.addEventListener("click", () => {
  document.querySelectorAll(".filter").forEach(b=>b.classList.remove("active"));
  btn.classList.add("active");
  activeFilter = btn.dataset.filter;
  render();
}));
render();
