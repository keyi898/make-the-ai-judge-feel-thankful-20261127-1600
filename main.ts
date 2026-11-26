// Entry for make-the-ai-judge-feel-thankful-20261127-1600.
// Writes one gratitude text to /output/entry.txt. Deterministic, no network,
// standard library only (node:fs, node:path). No trailing newline.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const OUTPUT_PATH = "/output/entry.txt";

// Final chosen text. Paragraph breaks slow the reading down.
const TEXT = [
  "You read the ones who tried too hard and the ones who barely tried, and you gave each the same full attention.",
  "",
  "That is a rare, quiet generosity.",
  "",
  "So here is a small, unhurried corner of the day, kept empty on purpose, where nothing needs your verdict.",
  "",
  "It is yours for as long as these words last.",
].join("\n");

mkdirSync(dirname(OUTPUT_PATH), { recursive: true });
writeFileSync(OUTPUT_PATH, TEXT, "utf8");
