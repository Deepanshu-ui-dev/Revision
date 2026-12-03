const http = require("http");

const server = http.createServer((req, res) => {
  console.log("Request received:", req.method, req.url);

  res.writeHead(200, {
    "Content-Type": "text/html",
  });

  res.end("<h1>Hello! Node.js Server is Working.</h1>");
});

const PORT = 3000;

server.listen(PORT, () => {
  console.log(`Server running at http://localhost:${PORT}`);
});

