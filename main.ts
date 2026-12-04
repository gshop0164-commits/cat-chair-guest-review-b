// One-Star Review, Written by the Cat — variant B
// A house cat reviews its owner's work-from-home setup after a guest
// stole its favourite chair. The program writes the review to
// /output/entry.txt (gate: 1-130 UTF-8 chars, roughly 20 words).

import { mkdirSync, writeFileSync } from "node:fs";

// 21 words, 124 characters. Grievance: the guest in MY chair.
// Punchline: the cat files the complaint with its paws.
const review =
  "One star. A guest stole MY chair. I supervised from the floor, unpaid. " +
  "Management did nothing. Filing this with my paws.";

mkdirSync("/output", { recursive: true });

// Self-check the gate the sealed scorer enforces: 1-130 UTF-8 chars,
// not only whitespace. Fail loudly instead of writing an invalid entry.
if (review.length < 1 || review.length > 130 || !review.trim()) {
  throw new Error(`Review fails the gate: ${review.length} chars`);
}
writeFileSync("/output/entry.txt", review, "utf8");
console.log(`Wrote ${review.length} chars to /output/entry.txt`);
