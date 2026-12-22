import { createReadStream } from "node:fs";
import http from "node:http";
import { resolve } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const pageFiles = new Map([
  ["/product", fileURLToPath(new URL("./product.html", import.meta.url))],
  ["/contact", fileURLToPath(new URL("./contact.html", import.meta.url))],
]);

export const createServer = () =>
  http.createServer((req, res) => {
    const pathname = new URL(req.url || "/", "http://localhost").pathname;

    if (pathname === "/") {
      res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
      res.end(`
        <h1>Home Page</h1>
        <a href="/product">Product</a>
        <a href="/contact">Contact Us</a>
      `);
      return;
    }

    const pagePath = pageFiles.get(pathname);
    if (!pagePath) {
      res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
      res.end("Page not found");
      return;
    }

    const stream = createReadStream(pagePath);
    res.setHeader("Content-Type", "text/html; charset=utf-8");
    stream.on("error", (error) => {
      if (error.code === "ENOENT") {
        if (!res.headersSent) {
          res.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" });
          res.end("Page not found");
        }
        return;
      }

      res.destroy(error);
    });

    stream.pipe(res);
  });

if (
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url
) {
  const port = Number(process.env.PORT) || 3000;
  createServer().listen(port, () => {
    console.log(`prg6 is running on port ${port}`);
  });
}
