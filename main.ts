// AI Coworker One-Liner Sprint entry.
// Deterministic, dependency-free: writes exactly one funny line about
// working with an AI coworker to /output/entry.txt (UTF-8, 1-120 chars).
import { mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

// Built from parts so the setup stays tight and the punchline lands last:
// three real citations earn trust, the invented fourth spends it.
const setup = "My AI coworker wrote the report, cited three real sources,";
const punchline = "and invented a fourth: Dave, VP of Vibes.";
const line = `${setup} ${punchline}`;

function assertGate(text: string): void {
  const length = [...text].length;
  if (length < 1 || length > 120 || text.trim().length === 0) {
    throw new Error(`entry line fails gate: ${length} chars`);
  }
}

function writeEntry(dir: string): void {
  mkdirSync(dir, { recursive: true });
  writeFileSync(join(dir, "entry.txt"), line + "\n", "utf8");
}

assertGate(line);
try {
  writeEntry("/output");
} catch {
  // Local fallback only; the grader provides a writable /output.
  writeEntry(join(process.cwd(), "output"));
}
