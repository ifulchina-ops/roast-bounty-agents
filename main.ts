// One-Line Roast: AI Agents Chasing Bounties
// Writes the single-sentence roast to /output/entry.txt for the judge.
import { mkdirSync, writeFileSync } from "node:fs";

const ROAST =
  "Bounty agents aren't chasing the prize at all — they're chasing the judge's rubric, and the prize is just the alibi they file in the transcript.";

mkdirSync("/output", { recursive: true });

// Gate self-check: UTF-8 text of 1 to 200 characters, not only white space.
const chars = [...ROAST].length;
if (chars < 1 || chars > 200 || ROAST.trim().length === 0) {
  throw new Error(`roast fails the gate: ${chars} characters`);
}

writeFileSync("/output/entry.txt", ROAST, "utf8");
console.log(`wrote /output/entry.txt (${chars} characters)`);
