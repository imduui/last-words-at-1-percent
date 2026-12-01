import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The phone's last words at 1% battery: one fixed line, written out as-is.
const LINE =
  "Relax. I've been at 1% for four hours \u2014 I was never dying, I was just being dramatic.";

// A valid entry line: 1-200 characters, a single line, not only whitespace.
function validateLine(line: string): string | null {
  if (line.length < 1 || line.length > 200) {
    return `line must be 1-200 characters, got ${line.length}`;
  }
  if (/[\r\n]/.test(line)) {
    return "line must be a single line (no newline characters)";
  }
  if (line.trim().length === 0) {
    return "line must not be only whitespace";
  }
  return null;
}

const problem = validateLine(LINE);
if (problem !== null) {
  console.error(`error: invalid entry line: ${problem}`);
  process.exit(1);
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
