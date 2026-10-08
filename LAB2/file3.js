import { stat } from "fs/promises";

const fstat = await stat("file1.js");

<<<<<<< HEAD
console.log("filesize", fstat.size, "bytes");
console.log(`is file: ${fstat.isFile()}`);
console.log(`is folder: ${fstat.isDirectory()}`);
console.log(`is symbolic link: ${fstat.isSymbolicLink()}`);
=======
console.log("file size", fstat.size, "bytes");
console.log(`is file: ${fstat.isFile()}`);
console.log(`is folder: ${fstat.isDirectory()}`);
console.log(`is syslink: ${fstat.isSymbolicLink()}`);
console.log(`Created on: ${fstat.birthtime}`);
console.log(`Last Used: ${fstat.atime}`);
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
