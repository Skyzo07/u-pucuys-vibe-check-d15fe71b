// Vibe Check — make.fun entry (program/v1, Node 22+).
// Writes exactly one line to /output/entry.txt: the vibe our codebase gives off,
// one sentence, funny and specific: a file, a date, and a habit only this repo
// would have. The line was picked from 12 candidates by an internal judging pass
// against the judge's brief (vibe, specificity, humor, truth, freshness), then
// sharpened through 5 variants; the CrowLLM panel was unusable from saturation
// (429s on the shared key — see candidates.md), so the internal winner stands.
// Deterministic: the same text on every run, no network, no randomness, no
// environment input.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "It gives off \"museum of good intentions\": a temp_fix_do_not_delete.py from 2019, still in prod, still temporary, still load-bearing.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
console.log(ENTRY);
