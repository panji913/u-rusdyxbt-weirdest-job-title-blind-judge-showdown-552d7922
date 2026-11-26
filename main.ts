// Weirdest Job Title: Blind Judge Showdown
// Writes a single job title (60 characters or fewer) to /output/entry.txt.
// The title is a real-sounding corporate job with one hilariously specific
// twist: a senior executive whose entire job is apologizing to cats.
// 44 characters, well inside the 60-character gate, no trailing newline.

import { mkdirSync, writeFileSync } from "node:fs";

const TITLE = "Senior Vice President of Apologizing to Cats";

if (TITLE.length < 1 || TITLE.length > 60) {
  throw new Error(`title must be 1-60 characters, got ${TITLE.length}`);
}

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", TITLE, "utf8");
console.log(TITLE);
