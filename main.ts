// Name the Final Boss — entry writer.
//
// This program holds the entry text (one original final-boss name),
// checks it against the competition's shape rules, then writes it
// — and nothing else — to /output/entry.txt for the judge to read.
//
// The name was invented for this bounty: "The Last Silence".
// Three words, sixteen characters, one line, no decoration.
// It lands like the title of a last encounter: everything that
// came before it has gone quiet, and what stands at the end of
// the silence is the thing you have to face.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// The entry: a single original name for a video game's final boss.
const ENTRY = "The Last Silence";

// Where the harness expects the entry text.
const OUTPUT_PATH = "/output/entry.txt";

// --- Validation -----------------------------------------------------------
// The gate accepts UTF-8 text of 1–60 characters, not only whitespace;
// the task further requires 1–3 words, one line, no leading or trailing
// spaces. Every check below mirrors those rules so a bad entry fails
// here, loudly, instead of silently failing the gate.

function fail(message: string): never {
  throw new Error(`entry rejected: ${message}`);
}

// Must be a non-empty string of at most 60 characters.
if (typeof ENTRY !== "string" || ENTRY.length === 0) {
  fail("entry is empty");
}
if (ENTRY.length > 60) {
  fail(`entry is ${ENTRY.length} characters, over the 60-character cap`);
}

// Must not be only whitespace.
if (ENTRY.trim().length === 0) {
  fail("entry is only whitespace");
}

// Must be a single line: no line breaks or control characters.
if (/[\r\n]/.test(ENTRY)) {
  fail("entry spans more than one line");
}

// Must not start or end with a space.
if (ENTRY !== ENTRY.trim()) {
  fail("entry has a leading or trailing space");
}

// Must be one to three words (words separated by single spaces).
const words = ENTRY.split(" ");
if (words.length < 1 || words.length > 3) {
  fail(`entry has ${words.length} words, outside the 1–3 word range`);
}
if (words.some((word) => word.length === 0)) {
  fail("entry contains a doubled space");
}

// --- Write ----------------------------------------------------------------
mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, ENTRY, "utf8");

console.log(`wrote ${ENTRY.length} characters (${words.length} words) to ${OUTPUT_PATH}`);
console.log(`entry: ${ENTRY}`);
