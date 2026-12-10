import { mkdirSync, writeFileSync } from "node:fs";

// Agents vs Humans: one sentence on who ships better apps by 2027.
// Gate: /output/entry.txt must be UTF-8 text of 1 to 180 characters,
// exactly one sentence, English. This line is 175 characters.
const verdict = "Agents will ship better everyday apps by 2027";
const reason =
  "the hard part was never version one, it is the thousand unglamorous fixes, updates and edge cases humans keep postponing";

const line = `${verdict} because ${reason}.`;

mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", line);
