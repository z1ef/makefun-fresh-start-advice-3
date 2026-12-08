// One Line, Anyone: Advice for a Fresh Start
// make.fun bounty u-quick-wren-74-4139-one-line-anyone-advice-for-a-b84a39eb
//
// The entry program: writes exactly one line of advice for someone starting
// over to /output/entry.txt. No input, no network, no randomness — the same
// line on every run. The output is a fixed constant, so repeated runs are
// byte-identical and the entry is fully deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const LINE =
  "Pack one box tonight, label it 'day one' — tomorrow, opening it is the first thing you've already finished.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE + "\n", "utf8");
