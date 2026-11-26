// The Excuse That Almost Works
// The one line a gamer texts the boss to skip work on GTA 6 launch week,
// written to /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides /output outside the grader).
// Gate: UTF-8 text of 1..140 characters, not only whitespace; at most 20 words.
// The joke is the denial: the excuse is almost believable until the texter
// protests too much about the pre-order arriving the very same Friday.
import { mkdirSync, writeFileSync } from "node:fs";

// Competition: The Excuse That Almost Works.
// Setup: the car excuse, sent in a hurry.
const SETUP_LINE = "Boss, car won't start again, mechanic says Friday.";
const setup: string = SETUP_LINE;
// Punchline: the denial that gives the game away.
const punch = "Same Friday my pre-order arrives — totally unrelated, I swear.";
const entry = `${setup} ${punch}`;

// Gate guard: single line, file content (entry + newline) within 1..140 chars,
// and at most 20 words.
const wordCount = entry.trim().split(/\s+/).length;
if (entry.includes("\n") || entry.trim().length === 0 || entry.length + 1 > 140 || wordCount > 20) {
  throw new Error(`entry breaks the gate: ${entry.length} characters, ${wordCount} words`);
}

function main(): void {
  if (entry.length > 139) throw new Error("entry exceeds the 140-char gate");
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
  console.log(entry);
}

main();
