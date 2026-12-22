import http from "node:http";
import { resolve } from "node:path";
import { pathToFileURL } from "node:url";
import {
  addUser,
  deleteUser,
  getAllUsers,
  getUserById,
  updateUser,
} from "./users.js";

const MAX_BODY_BYTES = 1024 * 1024;

class ApiError extends Error {
  constructor(status, message) {
    super(message);
    this.status = status;
  }
}

const sendJson = (res, status, data) => {
  res.writeHead(status, { "Content-Type": "application/json; charset=utf-8" });
  res.end(data === undefined ? undefined : JSON.stringify(data));
};

const readJsonBody = async (req) => {
  const contentType = req.headers["content-type"]
    ?.split(";", 1)[0]
    .trim()
    .toLowerCase();
  if (
    contentType !== "application/json" &&
    !(contentType?.startsWith("application/") && contentType.endsWith("+json"))
  ) {
    throw new ApiError(415, "Content-Type must be application/json.");
  }

  const chunks = [];
  let size = 0;

  for await (const chunk of req) {
    size += chunk.length;
    if (size > MAX_BODY_BYTES) {
      throw new ApiError(413, "Request body is too large.");
    }
    chunks.push(chunk);
  }

  if (size === 0) {
    throw new ApiError(400, "A JSON request body is required.");
  }

  try {
    return JSON.parse(Buffer.concat(chunks).toString("utf8"));
  } catch (error) {
    if (error instanceof SyntaxError) {
      throw new ApiError(400, "Request body must contain valid JSON.");
    }
    throw error;
  }
};

const validateUser = (value) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new ApiError(400, "User data must be a JSON object.");
  }

  const name = typeof value.name === "string" ? value.name.trim() : "";
  const mob = typeof value.mob === "string" ? value.mob.trim() : "";
  const email = typeof value.email === "string" ? value.email.trim() : "";

  if (!name || !mob || !email) {
    throw new ApiError(400, "Name, mobile number, and email are required.");
  }

  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
    throw new ApiError(400, "Email address is invalid.");
  }

  return { name, mob, email };
};

const validateUserPatch = (value) => {
  if (!value || typeof value !== "object" || Array.isArray(value)) {
    throw new ApiError(400, "User data must be a JSON object.");
  }

  const updates = {};
  for (const field of ["name", "mob", "email"]) {
    if (!Object.prototype.hasOwnProperty.call(value, field)) {
      continue;
    }

    if (typeof value[field] !== "string" || !value[field].trim()) {
      throw new ApiError(400, `${field} must be a non-empty string.`);
    }
    updates[field] = value[field].trim();
  }

  if (Object.keys(updates).length === 0) {
    throw new ApiError(400, "At least one user field must be provided.");
  }

  if (updates.email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(updates.email)) {
    throw new ApiError(400, "Email address is invalid.");
  }

  return updates;
};

const parseUserId = (value) => {
  const userId = Number(value);
  if (!Number.isSafeInteger(userId) || userId < 1) {
    throw new ApiError(400, "User ID must be a positive integer.");
  }
  return userId;
};

const handleRequest = async (req, res) => {
  const pathname = new URL(req.url || "/", "http://localhost").pathname.replace(/\/+$/, "") || "/";
  const userMatch = pathname.match(/^\/api\/users\/([^/]+)$/);

  if (req.method === "GET" && pathname === "/") {
    res.writeHead(200, { "Content-Type": "text/html; charset=utf-8" });
    res.end(`
      <html>
        <head><title>My Node Server</title></head>
        <body>
          <h1>Hello from Node.js!</h1>
          <p>My server is working successfully.</p>
        </body>
      </html>
    `);
    return;
  }

  if (req.method === "GET" && pathname === "/api/users") {
    sendJson(res, 200, getAllUsers());
    return;
  }

  if (req.method === "POST" && pathname === "/api/users") {
    const user = validateUser(await readJsonBody(req));
    sendJson(res, 201, { user: addUser(user) });
    return;
  }

  if (userMatch && req.method === "GET") {
    const user = getUserById(parseUserId(userMatch[1]));
    if (!user) {
      throw new ApiError(404, "User not found.");
    }
    sendJson(res, 200, user);
    return;
  }

  if (userMatch && req.method === "PUT") {
    const userId = parseUserId(userMatch[1]);
    const user = updateUser(userId, validateUser(await readJsonBody(req)));
    if (!user) {
      throw new ApiError(404, "User not found.");
    }
    sendJson(res, 200, { user });
    return;
  }

  if (userMatch && req.method === "PATCH") {
    const userId = parseUserId(userMatch[1]);
    const updates = validateUserPatch(await readJsonBody(req));
    const currentUser = getUserById(userId);
    if (!currentUser) {
      throw new ApiError(404, "User not found.");
    }

    const user = updateUser(userId, { ...currentUser, ...updates });
    sendJson(res, 200, { user });
    return;
  }

  if (userMatch && req.method === "DELETE") {
    const userId = parseUserId(userMatch[1]);
    if (!deleteUser(userId)) {
      throw new ApiError(404, "User not found.");
    }
    sendJson(res, 204);
    return;
  }

  const allowedMethods =
    pathname === "/api/users"
      ? "GET, POST"
      : userMatch
        ? "GET, PUT, PATCH, DELETE"
        : undefined;
  if (allowedMethods && !allowedMethods.split(", ").includes(req.method)) {
    res.setHeader("Allow", allowedMethods);
    sendJson(res, 405, { error: "Method not allowed." });
    return;
  }

  sendJson(res, 404, { error: "Route not found." });
};

export const createServer = () => {
  const server = http.createServer((req, res) => {
    void handleRequest(req, res).catch((error) => {
      if (res.headersSent) {
        res.destroy(error);
        return;
      }

      const status = error instanceof ApiError ? error.status : 500;
      if (status === 500) {
        console.error(error);
      }
      sendJson(res, status, {
        error: status === 500 ? "Internal server error." : error.message,
      });
    });
  });

  return server;
};

if (
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url
) {
  const port = Number(process.env.PORT) || 2000;
  createServer().listen(port, () => {
    console.log(`Server is running on port ${port}`);
  });
}
