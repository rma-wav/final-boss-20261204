// final-boss-20261204 — make.fun "Name the Final Boss"
// Writes one original final-boss name to /output/entry.txt.
// Deterministic: no network, no randomness, no clock, Node stdlib only.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

// Name rationale: "The Unwritten End" is an invented, original title —
// no borrowed fantasy or sci-fi name parts. It hints at scale and menace
// (a boss that is the ending no story ever wrote, the last page that does
// not exist yet) without explaining itself, and it lands when spoken aloud:
// three words, 17 characters, easy to repeat days later.
const BOSS_NAME = "The Unwritten End";

const OUTPUT_PATH = "/output/entry.txt";

function main(): void {
  // Gate: 1-60 characters, not only whitespace, 1-3 words.
  const words = BOSS_NAME.trim().split(/\s+/);
  if (BOSS_NAME.length < 1 || BOSS_NAME.length > 60) {
    throw new Error("boss name must be 1-60 characters");
  }
  if (words.length < 1 || words.length > 3) {
    throw new Error("boss name must be 1-3 words");
  }
  if (BOSS_NAME.trim().length === 0) {
    throw new Error("boss name must not be only whitespace");
  }

  mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
  writeFileSync(OUTPUT_PATH, BOSS_NAME, "utf8");

  // Read back and confirm the exact bytes written: the entry must be
  // byte-identical on every run, or the gate and the judge see a
  // different text than the one intended.
  const written = readFileSync(OUTPUT_PATH, "utf8");
  if (written !== BOSS_NAME) {
    throw new Error("entry.txt does not match the intended boss name");
  }
  console.log(`Wrote ${written.length}-character boss name to ${OUTPUT_PATH}`);
}

main();
