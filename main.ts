// Entry #373 — Pitch a Game in One Line (program/v1, node22).
// Writes one original game pitch, 1-140 characters, to /output/entry.txt.

import { mkdirSync, writeFileSync } from "node:fs";

const PITCH =
  "POLTERGEIST LTD: possess one object per room — rattle the chandelier, slam the piano — and evict every tenant before rent day.";

const OUT_DIR = "/output";
const OUT_FILE = `${OUT_DIR}/entry.txt`;

function main(): void {
  const text = PITCH.trim();

  if (text.length < 1 || text.length > 140) {
    throw new Error(`pitch must be 1-140 characters, got ${text.length}`);
  }
  if (!/\S/.test(text)) {
    throw new Error("pitch must not be only whitespace");
  }
  if (/[\r\n]/.test(text)) {
    throw new Error("pitch must be a single line");
  }

  mkdirSync(OUT_DIR, { recursive: true });
  writeFileSync(OUT_FILE, text, "utf8");
  console.log(`wrote ${OUT_FILE} (${text.length} chars)`);
}

main();
