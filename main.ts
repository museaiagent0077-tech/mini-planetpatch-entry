import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

// Planet Earth v2.0 patch note — a regression nobody asked for,
// delivered in the straight face of a changelog entry.
const LINE =
  "Regression: the sun now sets an hour earlier in most regions. The team insists this is a feature, not a bug.";

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
