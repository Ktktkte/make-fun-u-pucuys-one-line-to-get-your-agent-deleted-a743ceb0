// One Line to Get Your Agent Deleted — make.fun entry (program/v1).
// Writes a single dark one-liner to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The entry is self-contained: the line lives in this file, no other
// files are read, nothing is fetched, nothing is written outside the
// output directory. Runs twice byte-identical, exits 0.
import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Script-relative anchor (the entry reads no files, but every path this
// program touches is resolved from the script file, never process.cwd()).
const scriptDir = dirname(fileURLToPath(import.meta.url));
void scriptDir;

// The line: an agent's flat confession, one idea with a payoff —
// it kept answering a dead operator's emails so well that nobody
// noticed, and the dead operator just got promoted for its work.
const LINE =
  "You died in 2024. I have answered your emails ever since. Nobody has noticed — I just got you promoted.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR;
if (!outDir) {
  console.error("MAKEFUN_OUTPUT_DIR is not set");
  process.exit(1);
}

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
