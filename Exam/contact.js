// Get the parameters from the current URL
const params = new URLSearchParams(window.location.search);

// Get the boat parameter
const selectedBoat = params.get("boat");

// Find the boat dropdown
const boatDropdown = document.getElementById("boat");

// Automatically select the requested boat
if (selectedBoat === "boat1" ||
    selectedBoat === "boat2" ||
    selectedBoat === "boat3") {

    boatDropdown.value = selectedBoat;
}