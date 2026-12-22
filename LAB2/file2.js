import { appendFile, readFile, unlink, writeFile } from "node:fs/promises";
import { resolve, dirname } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

export const readData = (filename) => readFile(filename, "utf8");

export const writeData = (filename, content) => writeFile(filename, content);

export const appendData = (filename, content) => appendFile(filename, content);

export const deleteData = (filename) => unlink(filename);

const main = async () => {
  const filename = resolve(dirname(fileURLToPath(import.meta.url)), "file4.js");
  console.log(await readData(filename));
};

if (
  process.argv[1] &&
  pathToFileURL(resolve(process.argv[1])).href === import.meta.url
) {
  main().catch((error) => {
    console.error("File operation failed:", error.message);
    process.exitCode = 1;
  });
}
