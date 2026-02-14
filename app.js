const map = L.map("map").setView([0, 37], 6); // change to your country center

L.tileLayer("https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png", {
  maxZoom: 18
}).addTo(map);

let selectedLatLng = null;

map.on("click", function (e) {
  selectedLatLng = e.latlng;
  L.marker(e.latlng).addTo(map);
});

document.getElementById("treeForm").addEventListener("submit", function (e) {
  e.preventDefault();

  if (!selectedLatLng) {
    alert("Tap map to select location.");
    return;
  }

  const treeType = document.getElementById("treeType").value;
  const count = document.getElementById("count").value;

  console.log({
    lat: selectedLatLng.lat,
    lng: selectedLatLng.lng,
    treeType,
    count
  });

  alert("Tree record captured (mock).");

  this.reset();
});

if ("serviceWorker" in navigator) {
  navigator.serviceWorker
    .register("/sw.js")
    .then(() => console.log("Service Worker registered"))
    .catch(err => console.error("SW registration failed:", err));

  navigator.serviceWorker.addEventListener("controllerchange", () => {
    window.location.reload();
  });
}
