// 1. Find Places Logic
function findPlaces(vibe) {
  const categories = {
    happy: [
      "botanical+garden",
      "cat+cafe",
      "dog+park",
      "ice+cream+shop",
      "sunny+park",
    ],
    sad: [
      "public+library",
      "quiet+lake",
      "art+museum",
      "cathedral",
      "scenic+viewpoint",
    ],
  };

  const list = categories[vibe];
  const searchTerm = list[Math.floor(Math.random() * list.length)];

  if (navigator.geolocation) {
    navigator.geolocation.getCurrentPosition(
      (position) => {
        const lat = position.coords.latitude;
        const lon = position.coords.longitude;
        const mapUrl = `https://www.google.com/maps/search/${searchTerm}/@${lat},${lon}`;
        window.open(mapUrl, "_blank");
      },
      () => {
        window.open(
          `https://www.google.com/maps/search/${searchTerm}/`,
          "_blank",
        );
      },
    );
  }
}

// 2. Journal Persistence Logic
window.onload = () => {
  const savedNote = localStorage.getItem("vibe_journal");
  if (savedNote) {
    document.getElementById("journalInput").value = savedNote;
  }
};

function saveNote() {
  const content = document.getElementById("journalInput").value;
  localStorage.setItem("vibe_journal", content);
  const status = document.getElementById("statusMessage");
  status.innerText = "Saved privately to your device.";
  status.style.color = "#10b981";
  setTimeout(() => {
    status.innerText = "";
  }, 3000);
}

function clearNote() {
  if (confirm("Delete your notes? This cannot be undone.")) {
    localStorage.removeItem("vibe_journal");
    document.getElementById("journalInput").value = "";
  }
}

// 3. Modal UI Logic
function toggleModal() {
  const modal = document.getElementById("infoModal");
  modal.style.display = modal.style.display === "block" ? "none" : "block";
}

window.onclick = function (event) {
  const modal = document.getElementById("infoModal");
  if (event.target == modal) modal.style.display = "none";
};
