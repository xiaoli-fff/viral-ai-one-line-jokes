// Viral AI One-Line Jokes — one original one-line joke, written to entry.txt.
//
// The entry is a single line of plain text (at most 280 characters, no
// control characters). Everything is validated up front: if the line ever
// broke a rule, the program would fail instead of writing a bad entry.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const MAX_CHARS = 280;

const JOKE =
  "My neighbour's doorbell camera greets the delivery driver by name, grades his parking, and has started a neighbourhood watch group without telling anyone.";

function validateEntry(text) {
  const problems = [];
  if (text.length < 1 || text.length > MAX_CHARS) {
    problems.push("entry must be between 1 and 280 characters");
  }
  if (text.trim().length === 0) {
    problems.push("entry must not be only whitespace");
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("entry must be a single line");
  }
  for (const ch of text) {
    const code = ch.codePointAt(0);
    if (code !== undefined && (code < 0x20 || code === 0x7f)) {
      problems.push("entry must not contain control characters");
      break;
    }
  }
  return problems;
}

function main() {
  const problems = validateEntry(JOKE);
  if (problems.length > 0) {
    throw new Error(problems.join("; "));
  }
  const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), JOKE + "\n", "utf8");
}

main();
