// detail.js
// Details page: reads ?name= from the URL and shows that country's information.

const statusText = document.getElementById("status");
const detail = document.getElementById("countryDetail");
const detailFlag = document.getElementById("detailFlag");
const detailName = document.getElementById("detailName");
const detailList = document.getElementById("detailList");

document.addEventListener("DOMContentLoaded", loadCountry);

async function loadCountry() {
  const params = new URLSearchParams(window.location.search);
  const name = params.get("name");

  if (!name) {
    statusText.textContent = "No country was selected. Go back and pick a country.";
    return;
  }

  try {
    const response = await fetch("/countries");
    if (!response.ok) {
      throw new Error(await response.text());
    }

    const countries = await response.json();
    const country = countries.find(function (c) {
      return c.name.common.toLowerCase() === name.toLowerCase();
    });

    if (!country) {
      statusText.textContent = "Country \"" + name + "\" was not found.";
      return;
    }

    showCountry(country);
  } catch (error) {
    console.error(error);
    statusText.textContent = "Could not load the country. " + error.message;
  }
}

function showCountry(country) {
  document.title = country.name.common + " | Country Explorer";

  detailFlag.src = country.flags.svg || country.flags.png;
  detailFlag.alt = country.flags.alt || "Flag of " + country.name.common;
  detailName.textContent = country.name.official;

  const nativeNames = Object.values(country.name.nativeName || {});
  const nativeName = nativeNames.length > 0 ? nativeNames[0].official : "N/A";

  const currencies = Object.values(country.currencies || {})
    .map(function (cur) {
      return cur.symbol ? cur.name + " (" + cur.symbol + ")" : cur.name;
    })
    .join(", ");

  const languages = Object.values(country.languages || {}).join(", ");

  addRow("Common Name", country.name.common);
  addRow("Native Name", nativeName);
  addRow("Capital", (country.capital || []).join(", ") || "N/A");
  addRow("Population", (country.population || 0).toLocaleString());
  addRow("Region", country.region || "N/A");
  addRow("Subregion", country.subregion || "N/A");
  addRow("Currencies", currencies || "N/A");
  addRow("Languages", languages || "N/A");

  statusText.hidden = true;
  detail.hidden = false;
}

function addRow(label, value) {
  const dt = document.createElement("dt");
  dt.textContent = label;
  const dd = document.createElement("dd");
  dd.textContent = value;
  detailList.appendChild(dt);
  detailList.appendChild(dd);
}
