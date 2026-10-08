import { createReadStream } from "fs";
import http from "http";

const server = http.createServer((req, res) => {
<<<<<<< HEAD
=======
  res.setHeader("content-type", "text/html");
  
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
  if (req.url === "/") {
    res.write("<h1>Home Page</h1>");
    res.end(`
      <a href="/product">Product</a>
<<<<<<< HEAD
      <a href="/contact">Contact Us</a>`)
=======
      <a href="/contact">Contact Us</a>
      `);
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
  } else if (req.url === "/product") {
    const stream = createReadStream("product.html", { encoding: "utf-8" });
    stream.pipe(res);
  } else if (req.url === "/contact") {
    const stream = createReadStream("contact.html", { encoding: "utf-8" });
    stream.pipe(res);
  } else {
    res.statusCode = 404;
    res.end("Not found");
  }
});

<<<<<<< HEAD
server.listen(3000, () => console.log("prg6 is running..."));
=======
server.listen(3000, () => console.log("prg6 is running..."));
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
