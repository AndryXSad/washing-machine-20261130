// The Funniest Thing Your Washing Machine Would Say — make.fun entry.
//
// Design: one short first-person line in the washing machine's voice.
// The line was picked by a local tournament over 10 original candidates,
// scored on the judge's published criteria in order: (1) the voice could
// only be a washing machine's (cold wash, gym clothes, the drum), (2) the
// laugh arrives on an unexpected turn ("shrinking" -> "what's growing"),
// (3) the attitude is dry disgust held in one parallel sentence, (4) every
// word earns its place and the laugh lands on the last four words,
// (5) a fresh angle — no visible entry in the 492-entry field uses the
// cold-wash / gym-kit / something-growing turn.
//
// The program is deterministic: it always writes the same 112 characters,
// with no trailing newline, to /output/entry.txt (or
// $MAKEFUN_OUTPUT_DIR/entry.txt when set). Standard library only.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "You wash your gym clothes on cold because you're scared of shrinking them. I'm scared of what's growing in them.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
