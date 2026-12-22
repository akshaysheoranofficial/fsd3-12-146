import assert from "node:assert/strict";
import { createServer as createHttpServer } from "node:http";
import { after, before, test } from "node:test";
import { createApp } from "./prg4.js";

let server;
let baseUrl;

before(async () => {
  server = createHttpServer(createApp());
  await new Promise((resolve) => {
    server.listen(0, "127.0.0.1", resolve);
  });
  baseUrl = `http://127.0.0.1:${server.address().port}`;
});

after(async () => {
  await new Promise((resolve, reject) => {
    server.close((error) => (error ? reject(error) : resolve()));
  });
});

test("health endpoint reports readiness", async () => {
  const response = await fetch(`${baseUrl}/health`);
  assert.equal(response.status, 200);
  assert.deepEqual(await response.json(), { status: "ok" });
});

test("products API lists products and reports invalid or missing IDs", async () => {
  const listResponse = await fetch(`${baseUrl}/api/products`);
  assert.equal(listResponse.status, 200);
  const products = await listResponse.json();
  assert.equal(products.length, 3);

  const productResponse = await fetch(`${baseUrl}/api/products/2`);
  assert.equal(productResponse.status, 200);
  assert.deepEqual(await productResponse.json(), {
    id: 2,
    name: "Laptop",
    price: 95000,
  });

  const invalidIdResponse = await fetch(`${baseUrl}/api/products/not-a-number`);
  assert.equal(invalidIdResponse.status, 400);

  const missingProductResponse = await fetch(`${baseUrl}/api/products/99`);
  assert.equal(missingProductResponse.status, 404);
});
