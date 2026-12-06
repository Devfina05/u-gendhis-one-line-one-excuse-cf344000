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

// The entry is a single line, a single sentence, and at most 200 chars.
const MAX_CHARS = 200;

function validateEntry(text) {
  const problems = [];
  if (typeof text !== "string" || text.length === 0) {
    problems.push("entry must be a non-empty string");
    return problems;
  }
  if (Buffer.from(text, "utf8").toString("utf8") !== text) {
    problems.push("entry is not valid UTF-8");
  }
  if (text.length > MAX_CHARS) {
    problems.push(`entry is ${text.length} chars, over the ${MAX_CHARS}-char limit`);
  }
  if (text.includes("\n") || text.includes("\r")) {
    problems.push("entry must be exactly one line");
  }
  const sentenceEnds = (text.match(/[.!?]/g) ?? []).length;
  if (sentenceEnds !== 1 || !text.endsWith(".")) {
    problems.push("entry must be exactly one sentence ending with a period");
  }
  return problems;
}

// Input validation guard: only --verify is accepted; anything else is a
// usage error, never silently ignored.
const args = process.argv.slice(2);
const unknown = args.filter((a) => a !== "--verify");
if (unknown.length > 0) {
  console.error(`error: unknown argument(s): ${unknown.join(" ")}`);
  console.error("usage: node main.ts [--verify]");
  process.exit(2);
}

if (args.includes("--verify")) {
  const problems = validateEntry(EXCUSE);
  if (problems.length > 0) {
    for (const p of problems) console.error(`invalid entry: ${p}`);
    process.exit(1);
  }
  console.log(`entry OK: ${EXCUSE.length} chars, one line, one sentence`);
  process.exit(0);
}

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (outputDir.length === 0 || outputDir.includes("\0")) {
  console.error("error: MAKEFUN_OUTPUT_DIR must be a non-empty path");
  process.exit(2);
}
mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), EXCUSE, "utf8");
