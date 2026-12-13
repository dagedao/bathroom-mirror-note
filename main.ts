// Bathroom-mirror note entry.
// Writes exactly one short line to entry.txt in the output directory,
// then exits immediately. The line is validated before writing: it must
// be a single line of 1-140 characters and not only whitespace, matching
// the competition gate. The note itself is written the way a real partner
// would leave it on the mirror: it teases the morning hair and last
// night's snoring, then lands on choosing them anyway, coffee ready.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const note =
  "Morning, love. Yes, that's your hair. No, I don't care. You snored like a chainsaw and I still chose you — coffee's ready.";

if (note.includes("\n") || note.includes("\r")) {
  throw new Error("note must be a single line");
}
if (note.length < 1 || note.length > 140) {
  throw new Error(`note must be 1-140 characters, got ${note.length}`);
}
if (note.trim().length === 0) {
  throw new Error("note must not be only whitespace");
}

const outputDir = process.env.OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), note + "\n", "utf8");
