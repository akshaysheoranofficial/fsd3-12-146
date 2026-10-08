<<<<<<< HEAD
import http from 'http';

const server = http.createServer((req, res) => {
    res.writeHead(200, { "Content-Type": "text/html" });
    res.end("<h1>Hello again.</h1>");
    console.log("Server hit by client.");
});

server.listen(4444, () => {
    console.log("Server is running on port 4444");
});
=======
import http from "http";

const server = http.createServer((req, res) => {

  res.writeHead(200, { "content-type": "text/html" });
  
  res.end("<h2>Hello Client</h2>");
  
  console.log("Server hit");
});

server.listen(4444, () => console.log("Server is running..."));
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
