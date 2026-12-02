// The pitch, beat by beat: Pete owns a continent of ice (the
// setup), but it's all weather (the turn — his ice is scenery,
// not a product), mine is cut into 12 cubes that fit a glass
// (the specifics — a real reason to want it), first tray free,
// the second costs his best pebble, the one for her (the
// twisted closer — pebbles are penguin courtship currency,
// so the price is the proposal he was saving up for).

import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const ENTRY =
  "Pete, you own a continent of ice — but it's all weather. Mine's the only ice in Antarctica cut into 12 cubes that fit a glass. First tray's free; the second costs your best pebble, the one for her.";

const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? "/output";
const outputPath = join(outputDir, "entry.txt");

// The gate wants 1–199 characters, no trailing newline.
if (ENTRY.length < 1 || ENTRY.length > 199) {
  throw new Error(`entry is ${ENTRY.length} characters, must be 1-199`);
}

mkdirSync(outputDir, { recursive: true });
writeFileSync(outputPath, ENTRY, "utf8");
