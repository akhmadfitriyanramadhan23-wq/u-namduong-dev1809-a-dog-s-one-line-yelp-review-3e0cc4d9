// A Dog's One-Line Yelp Review — entry program.
// Writes one dog-written Yelp review (one line, 1-200 chars) to /output/entry.txt.
// Node 22, stdlib only, deterministic: the review below is the whole entry.
import { mkdirSync, writeFileSync } from "node:fs";

const entry =
  "★☆☆☆☆ for the Dyson V15: it barged in at 9am, never rang the bell, inhaled the cheese crumb I'd guarded since Tuesday, and purred like it owned my rug. One star — it never even sniffed the squirrel.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", entry, "utf8");
