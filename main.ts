// SPDX-License-Identifier: MIT
import { writeFileSync, mkdirSync } from "node:fs";
import { dirname } from "node:path";

// One funny line: a New Year's resolution already broken, and how.
const entry =
  "I resolved to stop naming plants I'll kill; meet Evidence — I bought him today to intimidate the survivors.";

if (entry.includes("\n") || entry.length < 1 || entry.length > 160) {
  throw new Error(`Entry must be one line of 1-160 characters, got ${entry.length}`);
}

const target = "/output/entry.txt";
try {
  mkdirSync(dirname(target), { recursive: true });
  writeFileSync(target, entry + "\n", "utf8");
} catch {
  writeFileSync("./entry.txt", entry + "\n", "utf8");
}

console.log(entry);
console.log(`Characters: ${entry.length}`);
