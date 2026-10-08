<<<<<<< HEAD
import http from 'http';

const server = http.createServer((req, res) => {
    console.log("Server hit by client.");
    res.write("<h1>Hello from server.</h1>");
    res.end();
});

server.listen(4444, () => {
    console.log("Server is running on port 4444");
});
=======
import http from "http";

const server = http.createServer((req, res) => {
  console.log("Server hit by client");
  //   res.write("<h1>Hello Client</h1>");
  res.end("<h1>Hello Client</h1>");
});

server.listen(4444, () => console.log("Server is running..."));
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
