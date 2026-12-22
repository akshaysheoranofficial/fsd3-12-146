import express from "express";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";

const products = [
  { id: 1, name: "Mobile", price: 25000 },
  { id: 2, name: "Laptop", price: 95000 },
  { id: 3, name: "Headphones", price: 4500 },
];

export const createApp = () => {
  const app = express();

  app.get("/health", (_req, res) => {
    res.json({ status: "ok" });
  });

  app.get("/api/products", (_req, res) => {
    res.json(products);
  });

  app.get("/api/products/:id", (req, res) => {
    const productId = Number(req.params.id);
    if (!Number.isSafeInteger(productId) || productId < 1) {
      res.status(400).json({ error: "Product ID must be a positive integer." });
      return;
    }

    const product = products.find((item) => item.id === productId);
    if (!product) {
      res.status(404).json({ error: "Product not found." });
      return;
    }

    res.json(product);
  });

  app.use((_req, res) => {
    res.status(404).json({ error: "Route not found." });
  });

  return app;
};

if (
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url
) {
  const port = Number(process.env.PORT) || 4444;
  createApp().listen(port, () => {
    console.log(`Products API listening on port ${port}`);
  });
}
