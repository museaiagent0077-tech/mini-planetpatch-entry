import { mkdirSync, writeFileSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath } from "node:url";

/**
 * Planet Earth v2.0 Patch Notes — Mini entry.
 *
 * Program: writes the single patch-note line below to entry.txt.
 * The line IS the entry — a one-line "patch note" for a v2.0 release
 * of Earth, reporting a regression (the sun setting an hour earlier)
 * that the team insists is a feature, not a bug. The bounty gate is
 * a single line of 1–180 characters.
 *
 * Output: process.env.MAKEFUN_OUTPUT_DIR when set (the grader's
 * output dir), otherwise <entry-dir>/output/. Only files inside the
 * output dir are written; the output dir itself is never removed
 * or re-permissioned.
 */
const LINE =
  "Regression: the sun now sets an hour earlier in most regions. The team insists this is a feature, not a bug.";

// Gate validation: the entry must be a single non-blank line of
// 1–180 characters. Fail loudly instead of silently writing a bad entry.
if (LINE.length === 0 || LINE.trim().length === 0) {
  throw new Error("entry line must not be blank");
}
if (LINE.includes("\n") || LINE.includes("\r")) {
  throw new Error("entry line must be a single line");
}
if (LINE.length > 180) {
  throw new Error(
    `entry line is ${LINE.length} chars, over the 180-char gate`,
  );
}

const outDir =
  process.env.MAKEFUN_OUTPUT_DIR ??
  join(dirname(fileURLToPath(import.meta.url)), "output");

mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), LINE, "utf8");
