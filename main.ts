// One Line, One Excuse — make.fun bounty u-gendhis-one-line-one-excuse-cf344000
//
// The entry is a single funny sentence excusing yet another delay of a
// studio's biggest game. The joke's angle: instead of the usual
// "polish / bugs / difficult year" excuses, the delay is blamed on a
// dragon that ate the master build — and then the excuse escalates one
// absurd step further, because the studio's own lawyers confirm that
// under draconic law the dragon now legally owns the studio, the IP,
// and Gary from accounting. The corporate voice stays deadpan while the
// situation quietly falls apart around it, which is what makes the line
// land as a studio statement rather than a random gag.
//
// The program is deterministic: it always writes this exact line, so
// every run produces byte-identical output.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const EXCUSE =
  "We're pushing the launch back again because the dragon ate the master build, and our lawyers confirm that under draconic law he now owns the studio, the IP, and Gary from accounting.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
