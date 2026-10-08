<<<<<<< HEAD
import http from 'http';

const server = http.createServer();

server.on('request', (req, res) => {
    res.write("Hello from server 2.");
    res.end();

});

server.listen(4444, () => {
    console.log("Server is running on port 4444");
})
=======
import http from "http";

const server = http.createServer();

server.on("request", (req, res) => {
  res.write("Hello from server");
  res.end();
});

server.listen(4444, () => {
  console.log("Server is running...");
});
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
