// The Funniest One-Line Resignation Letter — a cron job resigns.
// The line is a fixed string: the program is deterministic by construction.
// Voice of the joke: flat, tired, passive-aggressive. The cron job is not
// quitting because the work was hard — it is quitting because the only
// human attention it ever got, in months of firing every minute, was
// someone muting its alerts. That is the whole resignation: noticed at
// last, and only to be silenced.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I have run every minute since March, and the only person who ever noticed me was the one who muted my alerts. I quit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} characters)`);
