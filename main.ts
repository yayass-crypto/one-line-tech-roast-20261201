// One-Line Tech Roast — "Nightmare Marathon"
// Writes a single roast line to /output/entry.txt (or $MAKEFUN_OUTPUT_DIR).
// Gate (competition.yaml): UTF-8 text of 1 to 160 characters, not only white space.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "My smartwatch logged 400 calories burned while I slept \u2014 it had mistaken my nightmares for a marathon.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
const outPath = join(outDir, "entry.txt");

// Gate checks, enforced here so a bad write fails loudly instead of silently.
const chars = [...LINE].length;
if (chars < 1 || chars > 160) {
  throw new Error(`line is ${chars} characters, gate needs 1-160`);
}
if (LINE.trim().length === 0) throw new Error("line is only white space");
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("line must be a single line");
}
if (/[\u0000-\u0008\u000b\u000c\u000e-\u001f\u007f]/.test(LINE)) {
  throw new Error("line holds control characters");
}
if (Buffer.byteLength(LINE, "utf8") > 160) {
  throw new Error("line is over 160 UTF-8 bytes");
}

writeFileSync(outPath, LINE, "utf8");

// Round-trip check: read it back and confirm it holds exactly the line.
const back = readFileSync(outPath, "utf8");
if (back !== LINE) throw new Error("round-trip mismatch: entry.txt != line");
console.log(`wrote ${chars} chars to ${outPath}`);
