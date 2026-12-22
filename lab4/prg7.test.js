import assert from "node:assert/strict";
import { after, before, test } from "node:test";
import { createServer } from "./prg7.js";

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

test("user API validates input and supports a CRUD lifecycle", async () => {
  const listResponse = await fetch(`${baseUrl}/api/users`);
  assert.equal(listResponse.status, 200);
  assert.equal((await listResponse.json()).length, 2);

  const unsupportedMethodResponse = await fetch(`${baseUrl}/api/users`, {
    method: "DELETE",
  });
  assert.equal(unsupportedMethodResponse.status, 405);
  assert.equal(unsupportedMethodResponse.headers.get("allow"), "GET, POST");

  const unsupportedMediaTypeResponse = await fetch(`${baseUrl}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "text/plain" },
    body: JSON.stringify({
      name: "Test User",
      mob: "5550100",
      email: "test@example.com",
    }),
  });
  assert.equal(unsupportedMediaTypeResponse.status, 415);

  const oversizedBodyResponse = await fetch(`${baseUrl}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "x".repeat(1024 * 1024),
      mob: "5550100",
      email: "test@example.com",
    }),
  });
  assert.equal(oversizedBodyResponse.status, 413);
  assert.deepEqual(await oversizedBodyResponse.json(), {
    error: "Request body is too large.",
  });

  const invalidJsonResponse = await fetch(`${baseUrl}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: "{",
  });
  assert.equal(invalidJsonResponse.status, 400);

  const invalidUserResponse = await fetch(`${baseUrl}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Incomplete user" }),
  });
  assert.equal(invalidUserResponse.status, 400);

  const createResponse = await fetch(`${baseUrl}/api/users`, {
    method: "POST",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Test User",
      mob: "5550100",
      email: "test@example.com",
    }),
  });
  assert.equal(createResponse.status, 201);
  const { user: createdUser } = await createResponse.json();
  assert.equal(createdUser.id, 3);

  const getResponse = await fetch(`${baseUrl}/api/users/${createdUser.id}`);
  assert.equal(getResponse.status, 200);
  const originalUser = await getResponse.json();
  assert.equal(originalUser.name, "Test User");

  const patchResponse = await fetch(`${baseUrl}/api/users/${createdUser.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({ name: "Patched User" }),
  });
  assert.equal(patchResponse.status, 200);
  assert.deepEqual((await patchResponse.json()).user, {
    ...originalUser,
    name: "Patched User",
  });

  const emptyPatchResponse = await fetch(`${baseUrl}/api/users/${createdUser.id}`, {
    method: "PATCH",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({}),
  });
  assert.equal(emptyPatchResponse.status, 400);

  const invalidEmailPatchResponse = await fetch(
    `${baseUrl}/api/users/${createdUser.id}`,
    {
      method: "PATCH",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ email: "not-an-email" }),
    },
  );
  assert.equal(invalidEmailPatchResponse.status, 400);

  const updateResponse = await fetch(`${baseUrl}/api/users/${createdUser.id}`, {
    method: "PUT",
    headers: { "Content-Type": "application/json" },
    body: JSON.stringify({
      name: "Updated User",
      mob: "5550101",
      email: "updated@example.com",
    }),
  });
  assert.equal(updateResponse.status, 200);
  assert.equal((await updateResponse.json()).user.name, "Updated User");

  const deleteResponse = await fetch(`${baseUrl}/api/users/${createdUser.id}`, {
    method: "DELETE",
  });
  assert.equal(deleteResponse.status, 204);

  const missingUserResponse = await fetch(`${baseUrl}/api/users/${createdUser.id}`);
  assert.equal(missingUserResponse.status, 404);
  assert.deepEqual(await missingUserResponse.json(), { error: "User not found." });

  const invalidIdResponse = await fetch(`${baseUrl}/api/users/not-a-number`);
  assert.equal(invalidIdResponse.status, 400);
});
