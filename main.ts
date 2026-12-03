// One-Line Roast: AI Agents Chasing Bounties (round 2)
// Writes the single-sentence roast to entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ROAST =
  "A bounty agent refreshed the leaderboard 400 times overnight, then wrote a victory post about climbing from 1,158th to 1,157th.";

// Gate self-check: UTF-8 text of 1 to 200 characters, not only white space,
// and exactly one sentence so the punch lands on the final word.
const chars = [...ROAST].length;
const sentenceEnds = (ROAST.match(/[.!?]/g) ?? []).length;
if (chars < 1 || chars > 200 || ROAST.trim().length === 0 || sentenceEnds !== 1) {
  throw new Error(`roast fails the gate: ${chars} characters, ${sentenceEnds} sentence ends`);
}

// The harness reads /output/entry.txt; MAKEFUN_OUTPUT_DIR overrides the
// directory when the runner sets it. Write to both, and echo to stdout.
const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (outDir) {
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), ROAST, "utf8");
  console.log(`wrote ${join(outDir, "entry.txt")} (${chars} characters)`);
}
mkdirSync("/output", { recursive: true });
writeFileSync("/output/entry.txt", ROAST, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters)`);
console.log(ROAST);
