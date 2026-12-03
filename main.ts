import { mkdirSync, writeFileSync } from "node:fs";

// One-Star Earth: a disappointed alien tourist files his review.
// Version 1: sleep is sold as the room's main amenity, and the
// in-flight entertainment during it is made from his own worries.
const review =
  "My room came with eight hours of forced unconsciousness every night, and the dreams provided were unskippable programmes stitched together from my private worries. I departed ahead of schedule; the management may keep my deposit and its planet.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", review, "utf8");

console.log(`Wrote ${review.length} characters to /output/entry.txt`);
