<<<<<<< HEAD
import { writeFile, appendFile, readFile } from "fs/promises";
=======
import { readFile, appendFile, writeFile, unlink } from "fs/promises";
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1

const readData = async (filename) => {
  try {
    const content = await readFile(filename, "utf-8");
    return content;
  } catch (e) {
    console.log(e.message);
    console.log("File not found");
<<<<<<< HEAD
  }
  finally {
    console.log("Read data finished")
=======
  } finally {
    console.log("Read data finished");
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
  }
};

const writeData = async (filename, content) => {
<<<<<<< HEAD
    try {
        await writeFile(filename, content);
    } catch (e) {
        console.log(e.message);
    }
}

const appendData = async (filename, content) => {
  try {
    await appendFile(filename, content);
  } catch (e) {
    console.log(e.message);
  }
};

const deleteData = async (filename) => {
  try {
    await unlink(filename);
  } catch (e) {
    console.log(e.message);
  }
};
// If a function uses await keyword then the function must be asynchronous.

const data = await readData("file4.js");
=======
  try {
    await writeFile(filename, content);
  } catch (error) {
    console.log(error.message);
  }
};
const appendData = async (filename, content) => {
  try {
    await appendFile(filename, content);
  } catch (error) {
    console.log(error.message);
  }
};
const deleteFile = async (filename) => {
  try {
    await unlink(filename);
  } catch (error) {
    console.log("File not found");
  }
};

const data = await readData("file1.js");
>>>>>>> 9d7d59f0d251f28eb1204b877413a21009d560e1
console.log(data);
