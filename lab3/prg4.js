import http from "http";

const server = http.createServer((req, res) => {
<<<<<<< HEAD
  res.writeHead(200, { "content-type": "application/json" });
=======
  res.writeHead(200, { "content-type": "text/json" });
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
  console.log("Client ULR:", req.url);

  const product = [
    {
      name: "Iphone",
      price: 85000,
      qty: 2,
      discount: 15,
    },
    {
      name: "HP Laptop",
      price: 95000,
      qty: 1,
      discount: 25,
    },
  ];
  res.end(JSON.stringify(product));
});

<<<<<<< HEAD
server.listen(3000, () => console.log("Server is running at 3000..."));
=======
server.listen(3000, () => console.log("prg4 is running at 3000..."));
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
