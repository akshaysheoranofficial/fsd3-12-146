import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createServer } from "./prg6.js";

let server;
let baseUrl;

before(async () => {
  server = createServer();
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

test("static page server serves known pages and rejects unknown paths", async () => {
  const homeResponse = await fetch(`${baseUrl}/`);
  assert.equal(homeResponse.status, 200);
  assert.match(await homeResponse.text(), /href="\/product"/);

  const productResponse = await fetch(`${baseUrl}/product?source=test`);
  assert.equal(productResponse.status, 200);
  assert.match(productResponse.headers.get("content-type"), /text\/html/);
  assert.match(await productResponse.text(), /PlayStation 5/);

  const contactResponse = await fetch(`${baseUrl}/contact`);
  assert.equal(contactResponse.status, 200);
  assert.match(await contactResponse.text(), /Product Enquiry/);

  const missingResponse = await fetch(`${baseUrl}/missing`);
  assert.equal(missingResponse.status, 404);
  assert.equal(await missingResponse.text(), "Page not found");
});
