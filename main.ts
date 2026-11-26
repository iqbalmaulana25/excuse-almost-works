// The Excuse That Almost Works
// Writes the one line a gamer texts the boss to skip work on GTA 6 launch week
// to /output/entry.txt (MAKEFUN_OUTPUT_DIR overrides /output outside the grader).
// Gate: UTF-8 text of 1..140 characters, not only whitespace; at most 20 words.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "Boss, my car won't start. The mechanic says the part arrives Friday, which is coincidentally also GTA 6 launch day.";

// Gate guard: single line, file content (entry + newline) within 1..140 chars,
// and at most 20 words (this line is exactly 20 words: the excuse only just
// fits, which is the joke — it runs out of room exactly where the lie does).
const wordCount = entry.trim().split(/\s+/).length;
if (entry.includes("\n") || entry.trim().length === 0 || entry.length + 1 > 140 || wordCount > 20) {
  throw new Error(`entry breaks the gate: ${entry.length} characters, ${wordCount} words`);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(`${outDir}/entry.txt`, entry + "\n", "utf8");
console.log(entry);
