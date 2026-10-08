<<<<<<< HEAD
import express from 'express';
import path from 'path';
import { fileURLToPath } from "node:url";

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

const app = express();

app.get("/", (req, res) => {
    res.sendFile(path.join(dirname, "pages", "product.html"));
})

app.use((req, res) => {
    res.status(404).sendFile("<h1>Page Not Found</h1>");
})
app.listen(4000, () => console.log("Server is running on port 4000"));
=======
import express from "express";
import path from "path";
import { fileURLToPath } from "node:url";

const app = express();

const filename = fileURLToPath(import.meta.url);
const dirname = path.dirname(filename);

app.get("/", (req, res) => {
    // response
});

app.listen(4444, () => console.log("prg2 is running at 4444"));
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
