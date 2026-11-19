// 953261 Lab 1 — My first Node.js server
// Run:  npm start   then open http://localhost:3000

import http from "node:http";

const PORT = 3000;

const server = http.createServer((req, res) => {
  console.log(req.method, req.url);


  if (req.method === "GET" && req.url === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end("<h1>Hello, 953261!</h1><p>My name is Auto (student ID 692115018)</p>");
    return;
  }


  if (req.method === "GET" && req.url === "/api/me") {
    const me = {
      name: "Thanaphat Kongchuen",
      studentId: "692115018",
      favouriteLanguage: "JavaScript"
    };
    res.writeHead(200, { "Content-Type": "application/json; charset=utf-8" });
    res.end(JSON.stringify(me));
    return;
  }

 
  res.writeHead(404, { "Content-Type": "text/html; charset=utf-8" });
  res.end("<h1>404 Not Found</h1><p>The page you are looking for does not exist.</p>");
});

server.listen(PORT, () => console.log(`Running at http://localhost:${PORT}`));