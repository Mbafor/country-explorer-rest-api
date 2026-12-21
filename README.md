# Country Explorer (REST API version)

A Node.js app that shows country data from the REST Countries API.

## Run it

```bash
npm install -g nodemon     # once
npm start                  # runs: nodemon server.js -e ejs,js,css,html,jpg,png,scss
# or, without nodemon:
node server.js
```

Then open http://localhost:3000

## Files

| File | What it does |
|---|---|
| server.js | Creates the HTTP server on port 3000 and passes requests to `handleRequest()` |
| controller.js | `handleRequest()`, `getContentType()`, `readAndServe()` and the `/countries` route |
| countries-services.js | `fetchCountries()`: gets the data from REST Countries and returns a Promise |
| index.html + script.js | Main page with search, region filter and population filter |
| detail.html + detail.js | Details page for one country (`detail.html?name=Italy`) |
| style.css | Styles for both pages |
| data.js | Backup data in the same shape as the API |
| assets/logo.svg | Logo |

## Note about the API

The course endpoint (`https://restcountries.com/v3.1/all?...`) was retired by REST Countries
(it now redirects and returns a "version deprecated" error). `fetchCountries()` handles this:

1. It tries the v3.1 endpoint first and follows redirects.
2. If that fails and you set `REST_COUNTRIES_API_KEY`, it uses the new v5 API and converts the
   result to the v3.1 shape. Get a free key at https://restcountries.com/sign-up

   ```bash
   # macOS / Linux
   REST_COUNTRIES_API_KEY=your_key npm start
   # Windows PowerShell
   $env:REST_COUNTRIES_API_KEY="your_key"; npm start
   ```
3. If both fail, it falls back to `data.js`, so the app still runs.
