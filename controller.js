// controller.js
// Routes requests, serves the static files and answers the /countries data route.

const fs = require("fs");
const path = require("path");
const { fetchCountries } = require("./countries-services");

const ROOT = __dirname;

// Callback given to http.createServer() in server.js
function handleRequest(req, res) {
  // Ignore any query string (for example detail.html?name=Italy)
  const urlPath = req.url.split("?")[0];
  let filePath = "." + urlPath;

  if (filePath === "./") {
    filePath = "./index.html";
  } else if (filePath.startsWith("./detail.html")) {
    filePath = "./detail.html";
  } else if (filePath === "./countries" && req.method === "GET") {
    fetchCountries().then(
      function (data) {
        if (data) {
          // console.log("Countries returned:", data.length);
          res.writeHead(200, { "Content-Type": "application/json" });
          res.end(JSON.stringify(data));
        } else {
          res.writeHead(500, { "Content-Type": "text/plain" });
          res.end("Response data is null");
        }
      },
      function (error) {
        console.error(error);
        res.writeHead(500, { "Content-Type": "text/plain" });
        res.end("Failed to fetch data");
      }
    );
    return;
  }

  const extname = path.extname(filePath);

  if (extname) {
    readAndServe(filePath, extname, res);
  } else {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("File not found");
  }
}

// Returns the Content-Type header value for a file extension
function getContentType(extname) {
  let contentType = "";

  switch (extname.toLowerCase()) {
    case ".html":
      contentType = "text/html";
      break;
    case ".js":
      contentType = "text/javascript";
      break;
    case ".css":
      contentType = "text/css";
      break;
    case ".png":
      contentType = "image/png";
      break;
    case ".svg":
      contentType = "image/svg+xml";
      break;
    case ".json":
      contentType = "application/json";
      break;
    default:
      contentType = "text/plain";
  }

  return contentType;
}

// Reads a file from disk and sends it back in the response
function readAndServe(filePath, extname, res) {
  // console.log(extname);

  // Turn %20 and similar back into normal characters
  filePath = decodeURIComponent(filePath);

  // Stop requests such as /../secret.txt from leaving the project folder
  const fullPath = path.resolve(ROOT, filePath);
  if (!fullPath.startsWith(ROOT + path.sep)) {
    res.writeHead(403, { "Content-Type": "text/plain" });
    res.end("Forbidden");
    return;
  }

  if (!fs.existsSync(fullPath)) {
    res.writeHead(404, { "Content-Type": "text/plain" });
    res.end("File not found");
    return;
  }

  fs.readFile(fullPath, function (error, content) {
    if (error) {
      res.writeHead(500, { "Content-Type": "text/plain" });
      res.end("Server error: " + error.code);
      return;
    }

    // If the file is found, return 200 and the content
    res.writeHead(200, { "Content-Type": getContentType(extname) });
    res.end(content);
  });
}

module.exports = { handleRequest, getContentType, readAndServe };
