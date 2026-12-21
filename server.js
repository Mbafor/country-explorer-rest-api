// server.js
// Creates the HTTP server and hands every request to handleRequest() in controller.js.

const http = require("http");
const { handleRequest } = require("./controller");

const PORT = 3000;

const server = http.createServer(handleRequest);

server.listen(PORT, function () {
  console.log("Country Explorer is running at http://localhost:" + PORT);
});
