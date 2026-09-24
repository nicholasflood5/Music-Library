// - Calls backend API using fetch()
// - Displays data in table

const API = "http://localhost:5000/artists";

async function loadArtists() {
  const res = await fetch(API);
  const data = await res.json();

  const table = document.getElementById("artistTable");
  table.innerHTML = "";

  data.forEach(a => {
    const row = `
      <tr>
        <td>${a.name}</td>
        <td>${a.genre}</td>
        <td>${a.monthly_listeners}</td>
        <td>
          <button onclick="deleteArtist(${a.id})">Delete</button>
        </td>
      </tr>
    `;
    table.innerHTML += row;
  });
}

async function createArtist() {
  const name = document.getElementById("name").value;
  const genre = document.getElementById("genre").value;
  const monthly_listeners = document.getElementById("listeners").value;

  await fetch(API, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name, genre, monthly_listeners })
  });

  loadArtists();
}

async function deleteArtist(id) {
  await fetch(`${API}/${id}`, { method: "DELETE" });
  loadArtists();
}

loadArtists();