import express from 'express';
import path from 'path';
import { fileURLToPath } from 'node:url';


const app = express();

const urlPath = fileURLToPath(import.meta.url);
const rootfolder = path.dirname(urlPath);

app.use((req,res) => {
    res.status(404).sendFile(path.join(rootfolder, "pages", "404.html"));
});
app.gate/api/products/:
app.listen(4444, () => {
  console.log('prg4 is running on http://localhost:4444');
});