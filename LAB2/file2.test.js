import assert from "node:assert/strict";
import { mkdtemp, readFile, rm } from "node:fs/promises";
import { tmpdir } from "node:os";
import { join } from "node:path";
import { after, before, test } from "node:test";
import { appendData, deleteData, readData, writeData } from "./file2.js";

let directory;
let filename;

before(async () => {
  directory = await mkdtemp(join(tmpdir(), "lab2-file-"));
  filename = join(directory, "data.txt");
});

after(async () => {
  await rm(directory, { recursive: true, force: true });
});

test("reads, writes, appends, and deletes files", async () => {
  await writeData(filename, "first");
  assert.equal(await readData(filename), "first");

  await appendData(filename, " second");
  assert.equal(await readFile(filename, "utf8"), "first second");

  await deleteData(filename);
  await assert.rejects(readData(filename), { code: "ENOENT" });
});
