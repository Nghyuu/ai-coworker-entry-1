import { chmodSync, mkdirSync, writeFileSync } from "node:fs";
import { join } from "node:path";

const line: string =
  "My AI coworker joined standup, summarized yesterday, assigned tomorrow, and somehow I'm now its direct report.";

function writeEntry(): void {
  const outputDir = process.env.MAKEFUN_OUTPUT_DIR;
  if (!outputDir) {
    throw new Error("MAKEFUN_OUTPUT_DIR is not set");
  }
  if (line.length < 1 || line.length > 120 || line.trim().length === 0) {
    throw new Error("entry line must be 1 to 120 non-whitespace characters");
  }

  mkdirSync(outputDir, { recursive: true });
  const outputPath = join(outputDir, "entry.txt");
  writeFileSync(outputPath, line + "\n", "utf8");
  chmodSync(outputPath, 0o644);
}

writeEntry();
