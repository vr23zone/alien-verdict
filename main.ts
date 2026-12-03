import { mkdirSync, writeFileSync } from "node:fs";

// One-Star Earth: a disappointed alien tourist files his review.
// Final version: the complaint is sharpened — the nightly dreams are
// "complimentary" yet assembled without consent from his own anxieties —
// and the review closes on a flat, publishable verdict with an alien twist.
const review =
  "The room included eight hours of compulsory unconsciousness nightly, with complimentary dreams assembled, without consent, from my own unresolved anxieties. I checked out three days early and would not return, even as an invader.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");

console.log(`Wrote ${review.length} characters to /output/entry.txt`);
