import { mkdirSync, writeFileSync } from "node:fs";

// The Most Honest Warning Label for Humans: one line of plain text,
// at most 25 words and 180 characters, printed on the box of a human being.
// The joke every reader has personally lived: the fridge never restocks
// itself, yet everyone checks it like it might have.
const MAX_WORDS = 25;
const MAX_CHARS = 180;
const label =
  "WARNING: Will check the fridge three times in an hour, each time honestly expecting new food to have appeared.";

const words = label.split(/\s+/).filter(Boolean).length;
if (words > MAX_WORDS) {
  throw new Error(`label is ${words} words, over the ${MAX_WORDS}-word cap`);
}
if (label.length > MAX_CHARS) {
  throw new Error(`label is ${label.length} chars, over the ${MAX_CHARS} cap`);
}
if (label.includes("\n")) {
  throw new Error("label must be a single line");
}
if (label.trim().length === 0) {
  throw new Error("label must not be blank");
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", label, "utf8");
console.log(`wrote ${words} words / ${label.length} chars to /output/entry.txt`);
