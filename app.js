// Load the full dataset
let mastersData = [];

// Fetch JSON file
fetch("masters.json")
  .then(res => res.json())
  .then(data => {
    mastersData = data;
    displayResults(mastersData);
  })
  .catch(err => console.error("Error loading JSON:", err));

// DOM elements
const searchInput = document.getElementById("searchText");
const licenceSelect = document.getElementById("licenceSelect");
const wilayaSelect = document.getElementById("wilayaSelect");
const searchBtn = document.getElementById("searchBtn");
const resultsContainer = document.getElementById("results");

// Search + Filter action
searchBtn.addEventListener("click", applyFilters);

// Also filter live when typing
searchInput.addEventListener("input", applyFilters);

function applyFilters() {
  const text = searchInput.value.toLowerCase();
  const licence = licenceSelect.value;
  const wilaya = wilayaSelect.value;

  let filtered = [];

  mastersData.forEach(univ => {
    let matchedMasters = univ.masters.filter(m => {
      const matchText = m.name.toLowerCase().includes(text);
      const matchLicence = licence ? m.licence === licence : true;
      const matchWilaya = wilaya ? univ.wilaya === wilaya : true;
      return matchText && matchLicence && matchWilaya;
    });

    if (matchedMasters.length > 0) {
      filtered.push({
        university: univ.university,
        wilaya: univ.wilaya,
        url: univ.url,
        masters: matchedMasters
      });
    }
  });

  displayResults(filtered);
}

function displayResults(data) {
  resultsContainer.innerHTML = "";

  if (data.length === 0) {
    resultsContainer.innerHTML = `<p class="no-results">No matching Master programs found.</p>`;
    return;
  }

  data.forEach(univ => {
    univ.masters.forEach(m => {
      const card = document.createElement("div");
      card.className = "card";

      card.innerHTML = `
        <h3>${m.name}</h3>
        <p><strong>Licence:</strong> ${m.licence}</p>
        <p><strong>University:</strong> ${univ.university}</p>
        <p><strong>Wilaya:</strong> ${univ.wilaya}</p>
        <a href="${univ.url}" target="_blank" class="card-btn">Visit University</a>
      `;

      resultsContainer.appendChild(card);
    });
  });
}