// main.ts — entrypoint for "One-Line Recipe for the Perfect Bowl of Ramen".
//
// Reads submission.txt (the frozen one-line recipe, kept next to this
// file), writes it unchanged to /output/entry.txt, and prints it.
//
// Runs on Node 22.18+ (the grader runs Node 22.23.4), which executes
// TypeScript directly. No dependencies, no network, no secrets.

import { readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { fileURLToPath } from "node:url";
import { dirname, join } from "node:path";

// Locate submission.txt relative to this file via import.meta.url
// (never __dirname — this is an ESM TypeScript entrypoint).
const HERE = dirname(fileURLToPath(import.meta.url));
const SUBMISSION_PATH = join(HERE, "submission.txt");
const OUTPUT_PATH = "/output/entry.txt";

const line: string = readFileSync(SUBMISSION_PATH, "utf8");

// The kit gate: /output/entry.txt must be UTF-8 text of 1–200
// characters, a single sentence on one line. submission.txt is the
// frozen copy of the entry, so it must already satisfy the gate;
// fail loudly here rather than write an invalid entry.
const charCount: number = [...line.replace(/\n$/, "")].length;
if (charCount < 1 || charCount > 200) {
  throw new Error(
    `entry is ${charCount} characters, outside the 1–200 character gate`,
  );
}
if (line.trim().split("\n").length !== 1) {
  throw new Error("entry must be a single line");
}

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, line, "utf8");

console.log(line.trim());
