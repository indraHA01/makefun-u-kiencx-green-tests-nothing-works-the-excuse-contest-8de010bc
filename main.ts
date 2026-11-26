// Green Tests, Nothing Works: The Excuse Contest
// Writes the entry — one line, 1-140 chars — to /output/entry.txt
// (or $OUTPUT_PATH when set, for local testing).
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname } from "node:path";

const ENTRY =
  "Every test is green because the tests check what the code does, and the code does nothing, so we agree perfectly.";

const MAX_CHARS = 140;

function validate(entry: string): void {
  if (entry.length < 1 || entry.length > MAX_CHARS) {
    throw new Error(
      `entry must be 1–${MAX_CHARS} characters, got ${entry.length}`,
    );
  }
  if (entry.trim().length === 0) {
    throw new Error("entry must not be only white space");
  }
  if (entry.includes("\n") || entry.includes("\r")) {
    throw new Error("entry must be a single line");
  }
}

const outputPath = process.env.OUTPUT_PATH ?? "/output/entry.txt";

validate(ENTRY);
mkdirSync(dirname(outputPath), { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
console.log(`wrote ${ENTRY.length} chars to ${outputPath}`);
