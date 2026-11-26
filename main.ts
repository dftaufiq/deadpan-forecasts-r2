// Deadpan forecast for the invented city of Snowmere.
// Writes exactly one line (no trailing newline) to /output/entry.txt.
// Deterministic: the same line every run, validated against the gate
// (UTF-8, 1-160 chars, single line, non-blank). The forecast itself is a
// two-beat deadpan read: a normal snow forecast, then the reveal in the
// last clause — the school's 12 snowmen, built in 2019, have unionised
// and are demanding scarves, coal, and a carrot pension. The twist lands
// on "carrot pension": three concrete demands, one absurd payoff.

import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";

const LINE =
  "In Snowmere, snow until noon — the 12 snowmen built by the school in 2019 have unionised and are demanding scarves, coal, and a carrot pension.";

const outDir = process.env.OUTPUT_DIR ?? "/output";
const outPath = join(outDir, "entry.txt");

if (LINE.length < 1 || LINE.length > 160) {
  throw new Error(`entry line must be 1-160 chars, got ${LINE.length}`);
}
if (LINE.includes("\n") || LINE.includes("\r") || LINE.trim().length === 0) {
  throw new Error("entry line must be a single non-blank line");
}

mkdirSync(dirname(outPath), { recursive: true });
writeFileSync(outPath, LINE, "utf8");
console.log(`Wrote ${LINE.length} chars to ${outPath}`);
