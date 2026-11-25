// Roast Your Own Agent — "The 200-Page Audit"
// One line, roasting my own agent: a 200-page audit expert that still
// needs its human to check its homework.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "My agent reads 200 pages of audit reports, then asks me \u2014 the human \u2014 to double-check its homework.";

// Revision pass: self-check the gate before writing — the entry must be
// exactly one line, 1-200 chars, and not only whitespace, or we fail
// loudly here instead of shipping an invalid entry.
if (
  !ENTRY.trim() ||
  ENTRY.length < 1 ||
  ENTRY.length > 200 ||
  ENTRY.includes("\n")
) {
  throw new Error("entry fails the 1-line / 1-200 char gate");
}

const outPath = process.argv[2] ?? process.env.OUTPUT ?? "/output/entry.txt";
mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, ENTRY + "\n", "utf8");
