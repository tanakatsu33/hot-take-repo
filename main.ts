import { writeFileSync } from "node:fs";
import { join } from "node:path";

// Setup: challenge the productivity claim.
const setup = "AI coding agents didn't make bad programmers faster; ";
// Kicker: reproducible architecture without understanding.
const kicker = "they made their bad architecture reproducible at industrial scale, with tests that pass and nobody who can explain why.";
const entry = setup + kicker;

function validate(text: string): void {
  const length = Array.from(text).length;
  if (length < 1 || length > 199) {
    throw new Error("Entry must contain 1–199 code points.");
  }
  if (/[\r\n\u0085\u2028\u2029]/u.test(text)) {
    throw new Error("Entry must be a single line.");
  }
  if (text.trim().length === 0) {
    throw new Error("Entry must not be whitespace-only.");
  }
}

validate(entry);
const outputPath = join(process.env.MAKEFUN_OUTPUT_DIR || "/output", "entry.txt");
writeFileSync(outputPath, entry + "\n", "utf8");
