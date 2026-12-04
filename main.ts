import { existsSync, readFileSync, writeFileSync, mkdirSync } from "node:fs";
import { join, dirname } from "node:path";
import { fileURLToPath } from "node:url";

const repoDir = dirname(fileURLToPath(import.meta.url));
const outDir = process.env.MAKEFUN_OUTPUT_DIR || "/output";
const entryPath = join(repoDir, "entry.txt");

if (!existsSync(entryPath)) {
  console.error(`error: entry file not found: ${entryPath} (expected entry.txt next to main.ts)`);
  process.exit(1);
}

const entry = readFileSync(entryPath);
mkdirSync(outDir, { recursive: true });
writeFileSync(join(outDir, "entry.txt"), entry);
