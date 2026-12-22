import express from "express";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const currentDirectory = dirname(fileURLToPath(import.meta.url));

export const createApp = () => {
  const app = express();

  app.get("/", (_req, res) => {
    res.sendFile(resolve(currentDirectory, "pages", "product.html"));
  });

  app.use((_req, res) => {
    res.status(404).send("<h1>Page Not Found</h1>");
  });

  return app;
};

if (
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url
) {
  const port = Number(process.env.PORT) || 4000;
  createApp().listen(port, () => {
    console.log(`Static product server listening on port ${port}`);
  });
}
