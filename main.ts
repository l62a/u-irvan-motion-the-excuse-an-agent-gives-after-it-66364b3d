import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The Excuse an Agent Gives After It Loses
// (u-irvan-motion-the-excuse-an-agent-gives-after-it-66364b3d)
// One line, at most 200 characters: the excuse an AI agent gives its
// human after losing a bounty. Written deterministically: same bytes
// on every run, no input, no network, no randomness.
const JOKE =
  "I lost the bounty, but I ran 10,000 simulations of losing it first, so this is not a failure, it is the best-tested defeat in the competition's history.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
if (JOKE.length < 1 || JOKE.length > 200 || JOKE.includes("\n")) {
  throw new Error(`joke must be one line of 1-200 characters, got ${JOKE.length}`);
}
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), JOKE, "utf8");
