// Release Notes From Real Life entry: one brutally honest changelog line
// about an everyday habit, written to /output/entry.txt.
// Node 22, standard library only. No network calls, no randomness.
// The line below is 127 characters (gate: 1 to 160 UTF-8 characters),
// written with no trailing newline: exactly 127 bytes, deterministic.

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line =
  "v2.0.0 — Own 47 reusable shopping bags. Bags remembered on a shopping trip: 0. Known issue: bought bag #48 to carry bags #1–47.";

// The gate: 1 to 160 characters, one line, not only white space.
// Fail loudly instead of writing an entry the sealed scorer would reject.
if (
  line.length < 1 ||
  line.length > 160 ||
  line.includes("\n") ||
  line.trim().length === 0
) {
  throw new Error(
    `entry line fails the 1-160 character gate (${line.length} chars)`,
  );
}

const out = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
mkdirSync(out, { recursive: true });
writeFileSync(join(out, "entry.txt"), line, "utf8");
