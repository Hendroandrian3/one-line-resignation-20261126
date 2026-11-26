// The Funniest One-Line Resignation Letter — a cron job resigns.
// The line is a fixed string: the program is deterministic by construction.
import { mkdirSync, writeFileSync } from "node:fs";

const LINE =
  "I have run every minute since March, and the only person who ever noticed me was the one who muted my alerts. I quit.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", LINE, "utf8");
console.log(`wrote /output/entry.txt (${LINE.length} characters)`);
