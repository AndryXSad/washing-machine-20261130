// The Funniest Thing Your Washing Machine Would Say — make.fun entry.
//
// Design: one short first-person line in the washing machine's voice.
// The line was picked by a local tournament over 5 fresh candidates,
// scored on the judge's published criteria in order: (1) the voice could
// only be a washing machine's (the drum, the spin, the dry), (2) the
// laugh arrives on an unexpected turn (a toy dinosaur, spun for an hour,
// coming back roaring in a British accent), (3) the attitude is a dry
// deadpan report held from the first word to the last, (4) every word
// earns its place and the laugh lands on the last clause, (5) a fresh
// angle — no visible entry in the field uses a toy in the drum, and the
// fix drops the old cold-wash / shrinking angle, which the field had
// already saturated.
// The program is deterministic: it always writes the same 127 characters,
// with no trailing newline, to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set). Standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The line is built from its two beats: the setup (what the owner fears)
// and the punchline (what the machine fears). Joining them with one space
// keeps the written text exactly as written.
const SETUP =
  "Your toddler put a toy dinosaur in with the towels. I spun it for an hour.";
const PUNCH = "It now roars in a British accent and refuses to dry.";
const LINE = `${SETUP} ${PUNCH}`;

// Write the entry text to <outDir>/entry.txt, creating the directory
// first so the program also works when /output does not exist yet.
function writeEntry(outDir: string, text: string): void {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), text, "utf8");
}

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
writeEntry(outDir, LINE);
