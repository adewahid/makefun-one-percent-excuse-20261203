import { mkdirSync, writeFileSync } from "node:fs";

// The One Percent Excuse — a laptop's final line as it dies at one percent battery.
// First person, in the machine's own voice: it budgeted its last percent on the
// exit line itself instead of on the user's tabs. The joke's turn is the budget:
// ninety-nine percent wasted on tabs, the final percent spent on the goodbye.
function finalLine(): string {
  return "I spent ninety-nine percent on your tabs and saved the last one for my exit line.";
}

const line = finalLine();

// Gate: /output/entry.txt must be UTF-8 text of 1 to 200 characters, exactly one
// line. The line is 81 characters, so one trailing newline keeps it well inside.
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line + "\n", "utf8");
