mapboxgl.accessToken = mapToken;

const map = new mapboxgl.Map({
    container: 'map', // container ID
    style: "mapbox://styles/mapbox/streets-v12",
    center: listing.geometry.coordinates, // starting position [lng, lat]. Note that lat must be set between -90 and 90
    zoom: 9 // starting zoom
});


// creating a custom marker
const markerElement = document.createElement("div");
markerElement.innerHTML = `<i class="fa-regular fa-compass"></i>`;
markerElement.className = "custom-marker";

const marker = new mapboxgl.Marker({ 
    // color: "red" 
    element: markerElement,
    anchor: "bottom"
})
    .setLngLat(listing.geometry.coordinates)
    .setPopup(new mapboxgl.Popup({offset: 25}).setHTML(
        `<h4>${listing.title}</h4>
        <p>Exact Location provided after booking</p>`
    ))
    .addTo(map);
