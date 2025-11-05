// server.js

// Import http module
const http = require("http");

// Create an HTTP server
const server = http.createServer((req, res) => {
  console.log("Client request received:", req.url);

  // Set the response header (status + content type)
  res.writeHead(200, { "Content-Type": "text/plain" });

  // Send data (transfer over HTTP protocol)
  res.write("Hello! This is data sent from Node.js server over HTTP.\n");
  res.write("Request URL: " + req.url + "\n");
  res.write("Method: " + req.method + "\n");

  // End response
  res.end("=== End of Response ===");
});

// Listen on port 3000
server.listen(3000, () => {
  console.log("Server running at http://localhost:3000/");
});