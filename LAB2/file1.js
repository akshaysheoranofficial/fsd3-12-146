import { writeFile, appendFile, readFile } from "fs/promises";

// await writeFile("hello.txt", "JS is easy");

<<<<<<< HEAD
// await appendFile("hello.txt", "\nFS is much easy than others");
=======
await appendFile("hello.txt", "\nFS is much easy than others 😃");
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1

const content = await readFile("hello.txt", "utf-8");
console.log(content);
