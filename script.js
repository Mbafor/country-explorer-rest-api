// script.js
// Main page: loads the countries from the Node.js server and shows them as cards.
// Shows 12 cards first. "Show More" adds 10 more each time.

const FIRST_PAGE_SIZE = 12;
const SHOW_MORE_SIZE = 10;
const MAX_POPULATION = 1500000000;

let allCountries = [];
let filteredCountries = [];
let visibleCount = FIRST_PAGE_SIZE;

const grid = document.getElementById("countryGrid");
const statusText = document.getElementById("status");
const errorMessage = document.getElementById("errorMessage");
const searchInput = document.getElementById("searchInput");
const regionSelect = document.getElementById("regionSelect");
const populationInput = document.getElementById("populationInput");
const populationHint = document.getElementById("populationHint");
const showMoreButton = document.getElementById("showMoreButton");

document.addEventListener("DOMContentLoaded", loadCountries);

async function loadCountries() {
  try {
    const response = await fetch("/countries");
    if (!response.ok) {
      throw new Error(await response.text());
    }

    allCountries = await response.json();
    populationHint.textContent = "Min: 0  Max: " + MAX_POPULATION.toLocaleString();
    applyFilters();
  } catch (error) {
    console.error(error);
    statusText.textContent = "Could not load countries. " + error.message;
  }
}

// Country names can have letters from any language, spaces, and . , ' ( ) -
function isValidName(text) {
  return /^[\p{L}\p{M}\s.,'’()-]*$/u.test(text);
}

// Population must be a whole number from 0 to 1,500,000,000
function isValidPopulation(text) {
  if (text === "") return true;
  if (!/^\d+$/.test(text)) return false;
  return Number(text) <= MAX_POPULATION;
}

function showError(message) {
  errorMessage.textContent = message;
  errorMessage.hidden = false;
}

function clearError() {
  errorMessage.textContent = "";
  errorMessage.hidden = true;
}

function applyFilters() {
  const searchText = searchInput.value.trim();
  const populationText = populationInput.value.trim();

  // Invalid input: keep the cards as they are and show an error
  if (!isValidName(searchText)) {
    showError("Invalid country name. Use letters, spaces and hyphens only.");
    return;
  }
  if (!isValidPopulation(populationText)) {
    showError("Invalid population. Enter a whole number from 0 to " + MAX_POPULATION.toLocaleString() + ".");
    return;
  }
  clearError();

  const name = searchText.toLowerCase();
  const region = regionSelect.value;
  const minPopulation = Number(populationText) || 0;

  filteredCountries = allCountries.filter(function (country) {
    const common = country.name.common.toLowerCase();
    const official = country.name.official.toLowerCase();

    const matchesName = !name || common.includes(name) || official.includes(name);
    const matchesRegion = !region || country.region === region;
    const matchesPopulation = (country.population || 0) >= minPopulation;

    return matchesName && matchesRegion && matchesPopulation;
  });

  visibleCount = FIRST_PAGE_SIZE;
  renderCountries();
}

function renderCountries() {
  grid.innerHTML = "";

  if (filteredCountries.length === 0) {
    statusText.textContent = "No countries match your filter criteria.";
    showMoreButton.hidden = true;
    return;
  }

  const shown = filteredCountries.slice(0, visibleCount);
  statusText.textContent = "Showing " + shown.length + " of " + filteredCountries.length + " countries";

  const fragment = document.createDocumentFragment();
  shown.forEach(function (country) {
    fragment.appendChild(createCard(country));
  });
  grid.appendChild(fragment);

  showMoreButton.hidden = visibleCount >= filteredCountries.length;
}

function createCard(country) {
  const card = document.createElement("a");
  card.className = "country-card";
  card.href = "detail.html?name=" + encodeURIComponent(country.name.common);

  const flag = document.createElement("img");
  flag.className = "card-flag";
  flag.src = country.flags.svg || country.flags.png;
  flag.alt = country.flags.alt || "Flag of " + country.name.common;
  flag.loading = "lazy";

  const body = document.createElement("div");
  body.className = "card-body";

  const title = document.createElement("h2");
  title.textContent = country.name.official;

  body.appendChild(title);
  body.appendChild(infoLine("Population", (country.population || 0).toLocaleString()));
  body.appendChild(infoLine("Capital", (country.capital || []).join(", ") || "N/A"));
  body.appendChild(infoLine("Region", country.region || "N/A"));

  card.appendChild(flag);
  card.appendChild(body);
  return card;
}

function infoLine(label, value) {
  const p = document.createElement("p");
  const strong = document.createElement("strong");
  strong.textContent = label + ": ";
  p.appendChild(strong);
  p.appendChild(document.createTextNode(value));
  return p;
}

showMoreButton.addEventListener("click", function () {
  visibleCount += SHOW_MORE_SIZE;
  renderCountries();
});

searchInput.addEventListener("input", applyFilters);
regionSelect.addEventListener("change", applyFilters);
populationInput.addEventListener("input", applyFilters);
