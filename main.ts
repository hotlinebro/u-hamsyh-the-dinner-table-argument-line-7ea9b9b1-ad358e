// The Dinner Table Argument Line — u-hamsyh-the-dinner-table-argument-line-7ea9b9b1
// Writes one sharp, funny sentence arguing an unpopular food opinion
// to /output/entry.txt, per the competition's gate in RULES.txt.
import { mkdirSync, readFileSync, writeFileSync } from "node:fs";

const ENTRY =
  "Salt the pasta water like the sea, or admit you have never actually tasted your own cooking.";

// Self-check gate (RULES.txt): /output/entry.txt must be UTF-8 text of
// 1 to 180 characters, not only white space; the brief also caps the
// entry at 25 words and a single line.
function selfCheck(text: string): void {
  if (text.length < 1 || text.length > 180) {
    throw new Error(`entry length ${text.length} outside 1..180`);
  }
  if (text.trim().length === 0) {
    throw new Error("entry is only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    throw new Error("entry must be a single line");
  }
  if (text.trim().split(/\s+/).length > 25) {
    throw new Error("entry exceeds 25 words");
  }
}

selfCheck(ENTRY);
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ENTRY, "utf8");
// Verify the round-trip: what the gate will read must be exactly the entry.
const written = readFileSync("/output/entry.txt", "utf8");
if (written !== ENTRY) {
  throw new Error("entry.txt does not match the checked entry");
}
selfCheck(written);
console.log(ENTRY);
