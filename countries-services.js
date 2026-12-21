// countries-services.js
// Gets country data from the REST Countries API.
//
// Order of sources:
//   1. REST Countries v3.1 (the endpoint used in the course). Redirects are followed.
//   2. REST Countries v5, only if the REST_COUNTRIES_API_KEY environment variable is set.
//      v5 data is converted to the v3.1 shape, so the front end does not change.
//   3. The local data.js file, so the app still works offline or if the API is down.

const https = require("https");

const API_URL =
  "https://restcountries.com/v3.1/all?fields=name,capital,flags,currencies,languages,region,subregion,population&fullText=True";

const V5_URL = "https://api.restcountries.com/countries/v5";
const V5_FIELDS = "names,capitals,flag,currencies,languages,region,subregion,population";
const API_KEY = process.env.REST_COUNTRIES_API_KEY || "";

// Cache the result for 10 minutes so every page load does not call the API again
const CACHE_TIME_MS = 10 * 60 * 1000;
let cache = { data: null, time: 0 };

// Makes an HTTPS GET request and returns { status, body } with the body parsed as JSON
function getJSON(url, headers, redirectsLeft) {
  if (headers === undefined) headers = {};
  if (redirectsLeft === undefined) redirectsLeft = 5;

  return new Promise(function (resolve, reject) {
    const req = https.get(url, { headers: headers }, function (res) {
      // Follow redirects (the v3.1 endpoint now answers with 302)
      if (res.statusCode >= 300 && res.statusCode < 400 && res.headers.location) {
        res.resume();
        if (redirectsLeft <= 0) {
          reject(new Error("Too many redirects"));
          return;
        }
        const nextUrl = new URL(res.headers.location, url).toString();
        resolve(getJSON(nextUrl, headers, redirectsLeft - 1));
        return;
      }

      let data = "";
      res.setEncoding("utf8");

      // A chunk of data has been received.
      res.on("data", function (chunk) {
        data += chunk;
      });

      // The whole response has been received.
      res.on("end", function () {
        try {
          resolve({ status: res.statusCode, body: JSON.parse(data) });
        } catch (error) {
          reject(new Error("The API did not return valid JSON (status " + res.statusCode + ")"));
        }
      });
    });

    // Handle errors in the request
    req.on("error", function (error) {
      reject(error);
    });

    req.setTimeout(15000, function () {
      req.destroy(new Error("The request to the API timed out"));
    });
  });
}

// Source 1: REST Countries v3.1
async function fetchFromV3() {
  const result = await getJSON(API_URL);

  if (Array.isArray(result.body)) {
    return result.body;
  }

  const body = result.body || {};
  const message =
    (body.errors && body.errors[0] && (body.errors[0].message || body.errors[0].code)) ||
    body.message ||
    "Unexpected response (status " + result.status + ")";
  throw new Error("REST Countries v3.1: " + message);
}

// Source 2: REST Countries v5 (needs an API key)
async function fetchFromV5() {
  const headers = { Authorization: "Bearer " + API_KEY };
  const countries = [];
  const limit = 100;
  let offset = 0;

  // Read every page until the API says there are no more
  for (let page = 0; page < 10; page++) {
    const url = V5_URL + "?limit=" + limit + "&offset=" + offset + "&response_fields=" + V5_FIELDS;
    const result = await getJSON(url, headers);
    const body = result.body || {};

    if (!body.data || !Array.isArray(body.data.objects)) {
      const message = (body.errors && body.errors[0] && body.errors[0].message) || "status " + result.status;
      throw new Error("REST Countries v5: " + message);
    }

    body.data.objects.forEach(function (country) {
      countries.push(toV3Shape(country));
    });

    const meta = body.data.meta || {};
    if (!meta.more) break;
    offset += limit;
  }

  return countries;
}

// Converts one v5 country object into the v3.1 shape the front end expects
function toV3Shape(c) {
  const names = c.names || {};

  const nativeName = {};
  Object.entries(names.native || {}).forEach(function ([code, n]) {
    nativeName[code] = { official: (n && n.official) || "", common: (n && n.common) || "" };
  });

  // Currencies can come back as an object keyed by code or as an array
  const currencies = {};
  const rawCurrencies = c.currencies || {};
  const currencyList = Array.isArray(rawCurrencies)
    ? rawCurrencies
    : Object.entries(rawCurrencies).map(function ([code, value]) {
        return typeof value === "object" && value !== null
          ? Object.assign({ code: code }, value)
          : { code: code, name: value };
      });
  currencyList.forEach(function (cur) {
    const code = cur.code || cur.iso_4217 || cur.alpha_3 || cur.name;
    if (code) {
      currencies[code] = { name: cur.name || cur.name_en || code, symbol: cur.symbol || "" };
    }
  });

  // Languages can come back as an array or as an object keyed by code
  const languages = {};
  const rawLanguages = c.languages || [];
  const languageList = Array.isArray(rawLanguages)
    ? rawLanguages
    : Object.entries(rawLanguages).map(function ([code, value]) {
        return typeof value === "object" && value !== null
          ? Object.assign({ code: code }, value)
          : { code: code, name: value };
      });
  languageList.forEach(function (lang, i) {
    if (typeof lang === "string") {
      languages["lang" + i] = lang;
      return;
    }
    const code = lang.iso_639_3 || lang.iso639_3 || lang.code || lang.iso_639_1 || "lang" + i;
    const name = lang.name_en || lang.english_name || lang.name || lang.native_name || code;
    languages[code] = name;
  });

  const capital = (c.capitals || [])
    .map(function (cap) {
      return typeof cap === "string" ? cap : cap && cap.name;
    })
    .filter(Boolean);

  const flag = c.flag || {};

  return {
    name: {
      common: names.common || "",
      official: names.official || names.common || "",
      nativeName: nativeName,
    },
    capital: capital,
    flags: {
      png: flag.url_png || "",
      svg: flag.url_svg || flag.url_png || "",
      alt: flag.description || "",
    },
    currencies: currencies,
    languages: languages,
    region: c.region || "",
    subregion: c.subregion || "",
    population: Number(c.population) || 0,
  };
}

// Source 3: the local data.js file
function fetchFromLocalFile() {
  delete require.cache[require.resolve("./data.js")];
  const localData = require("./data.js");
  return Array.isArray(localData) ? localData : null;
}

// Main function used by controller.js. Returns a Promise with the array of countries.
function fetchCountries() {
  return new Promise(function (resolve, reject) {
    if (cache.data && Date.now() - cache.time < CACHE_TIME_MS) {
      resolve(cache.data);
      return;
    }

    fetchFromV3()
      .catch(function (error) {
        console.warn("[countries] v3.1 failed:", error.message);
        if (!API_KEY) throw error;
        return fetchFromV5();
      })
      .then(function (data) {
        cache = { data: data, time: Date.now() };
        resolve(data);
      })
      .catch(function (error) {
        console.warn("[countries] Using local data.js instead. Reason:", error.message);
        try {
          resolve(fetchFromLocalFile());
        } catch (fileError) {
          reject(fileError);
        }
      });
  });
}

module.exports = { fetchCountries };
