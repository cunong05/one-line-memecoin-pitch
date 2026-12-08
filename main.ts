// One-Line Memecoin Pitch — make.fun entry
// Writes the single-line pitch to $MAKEFUN_OUTPUT_DIR/entry.txt
// (falls back to /output/entry.txt when the env var is unset).
// Node 22 stdlib only, no dependencies.
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "LEFTSOCK ($SOCK): every pair loses one by design — scarcity you can feel in the drawer.";

const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), ENTRY, "utf8");
