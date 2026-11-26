// Builds the out-of-office auto-reply entry and writes it to
// $MAKEFUN_OUTPUT_DIR/entry.txt (default /output/entry.txt).
// The reply is assembled from parts so the exact wording stays
// in one place, and it is written with no trailing newline.
import { writeFileSync, mkdirSync } from "node:fs";
import { join } from "node:path";

const ENTRY_PARTS = [
  "Thank you for your email \u2014 I'm away until Monday, and to be completely honest, ",
  "I've been looking forward to this break more than anything at work all year, ",
  "so I'll reply properly the moment I'm back.",
];

const ENTRY = ENTRY_PARTS.join("");

// Guard: the entry must stay exactly 199 characters with no trailing
// newline, or the build fails loudly instead of writing a wrong file.
if (ENTRY.length !== 199 || ENTRY.endsWith("\n")) {
  throw new Error(
    `Entry must be exactly 199 characters with no trailing newline (got ${ENTRY.length} characters).`,
  );
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output/entry.txt";
const dir = outDir.endsWith("entry.txt") ? outDir.slice(0, -"entry.txt".length) || "." : outDir;
mkdirSync(dir, { recursive: true });
const file = outDir.endsWith("entry.txt") ? outDir : join(outDir, "entry.txt");
writeFileSync(file, ENTRY, "utf8");
console.log(ENTRY);
