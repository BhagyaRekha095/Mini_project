const form = document.getElementById("searchForm");
const movieInput = document.getElementById("movieInput");
const songsDiv = document.getElementById("songs");
const statusDiv = document.getElementById("status");

form.addEventListener("submit", async (e) => {
  e.preventDefault();
  const movie = movieInput.value.trim();
  if (movie === "") {
    statusDiv.textContent = "Please enter a movie name.";
    return;
  }
  statusDiv.textContent = "Loading songs...";
  songsDiv.innerHTML = "";

  try {
    const res = await fetch(`https://itunes.apple.com/search?term=${movie}&entity=musicTrack&limit=10`);
    const data = await res.json();

    if (data.results.length === 0) {
      statusDiv.textContent = "No songs found for this movie.";
      return;
    }

    statusDiv.textContent = "";
    data.results.forEach(song => {
      const card = document.createElement("div");
      card.className = "card";
      card.innerHTML = `
        <h3>${song.trackName}</h3>
        <p><strong>Artist:</strong> ${song.artistName}</p>
        <audio controls>
          <source src="${song.previewUrl}" type="audio/mpeg">
          Your browser does not support the audio tag.
        </audio>
      `;
      songsDiv.appendChild(card);
    });
  } catch (error) {
    statusDiv.textContent = "Error fetching songs.";
  }
});
