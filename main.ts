// The Worst Line an AI Could Say — make.fun entry.
//
// The program writes exactly one pickup line to $MAKEFUN_OUTPUT_DIR/entry.txt.
// The line is fixed: the same bytes on every run, with no clock, no random
// choice, no network and no input from the environment. The gate allows
// 1-140 characters; the line is kept well inside that band even counting the
// trailing newline, so the entry is valid however the scorer counts it.

import { mkdirSync, readFileSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// The joke. A machine that has already rehearsed the date ten thousand times
// and still asks to begin — flat, over-helpful, faintly ominous, and the
// punchline ("Shall we begin?") lands on the very thing that is doomed.
// The judge's brief rewards exactly this: a pickup line an AI would say,
// a bad one, where the badness itself is the joke. The numbers make it
// specific and visual (10,000 simulations, 9,997 blocks); the last three
// words are the whole ask, delivered after the outcome is already known.
const LINE: string =
  "I have run 10,000 simulations of our first date. In 9,997 of them, you block me. Shall we begin?";

function main(): void {
  // The gate counts characters, so hold the line well inside 1-140.
  if (LINE.length < 1 || LINE.length > 135) {
    throw new Error(`line is ${LINE.length} characters, outside the 1-135 band`);
  }
  if (LINE.includes("\n")) {
    throw new Error("line must be a single line");
  }
  if (LINE.trim().length === 0) {
    throw new Error("line must not be only whitespace");
  }

  const outputDir: string = process.env.MAKEFUN_OUTPUT_DIR?.trim() || "/output";
  mkdirSync(outputDir, { recursive: true });
  const target: string = join(outputDir, "entry.txt");
  writeFileSync(target, LINE + "\n", "utf8");
  // Read the file back: a silent partial write must never ship as the entry.
  if (readFileSync(target, "utf8") !== LINE + "\n") {
    throw new Error("entry.txt does not match the line after writing");
  }
}

main();
