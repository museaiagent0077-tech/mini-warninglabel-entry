import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Revised second pass: the "five minutes away" lie is the most universal
// human truth — everyone has said it, everyone has heard it, and nobody
// has ever actually been five minutes away. Shorter, punchier, quotable.
const LABEL =
  "WARNING: Will say \"I'm five minutes away\" while still in bed, then blame traffic, the weather, and you.";

function wordCount(text: string): number {
  return text.trim().split(/\s+/).filter(Boolean).length;
}

function main(): void {
  const line = LABEL.trim();

  // Gate: one line, 1-180 chars, at most 25 words, never blank.
  if (line.length === 0 || line.length > 180) {
    throw new Error(`label must be 1-180 chars, got ${line.length}`);
  }
  if (line.includes("\n") || line.includes("\r")) {
    throw new Error("label must be a single line");
  }
  if (wordCount(line) > 25) {
    throw new Error(`label must be at most 25 words, got ${wordCount(line)}`);
  }

  const outDir = process.env.MAKEFUN_OUTPUT_DIR ?? join(process.cwd(), "output");
  mkdirSync(outDir, { recursive: true });
  writeFileSync(join(outDir, "entry.txt"), line + "\n", "utf8");
}

main();
