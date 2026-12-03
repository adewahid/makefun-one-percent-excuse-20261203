import { mkdirSync, writeFileSync } from "node:fs";

// The One Percent Excuse — a laptop's final line as it dies at one percent battery.
// First person, in the machine's own voice: it budgeted its last percent on the
// exit line itself instead of on the user's tabs.
const line =
  "I spent ninety-nine percent on your tabs and saved the last one for my exit line.";

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
