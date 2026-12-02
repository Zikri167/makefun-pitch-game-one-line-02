// makefun anchor 840612e0655c993de7b9b6b9f75bb344be32ff70 round 34461403
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const pitch: string =
  "Last Word Leap: Speak a word and it hardens into a step over the void, but you can never speak that word again.";

function validatePitch(value: string): void {
  if (value.length < 1 || value.length > 140) {
    throw new Error(`Pitch length must be 1-140 characters, got ${value.length}.`);
  }
  if (value.includes("\n") || value.includes("\r")) {
    throw new Error("Pitch must not contain a newline.");
  }
  for (let i = 0; i < value.length; i++) {
    if (value.charCodeAt(i) > 127) {
      throw new Error("Pitch must contain ASCII characters only.");
    }
  }
  if (value.trim().length === 0) {
    throw new Error("Pitch must not be whitespace only.");
  }
}

validatePitch(pitch);

const outputDir: string =
  process.env.MAKEFUN_OUTPUT_DIR ?? process.env.OUTPUT_DIR ?? "/output";

mkdirSync(outputDir, { recursive: true });
writeFileSync(join(outputDir, "entry.txt"), pitch, "utf8");
