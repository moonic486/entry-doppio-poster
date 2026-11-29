// make.fun entry point for the Doppio poster bounty (Node 22, standard library only).
//
// The entry is the X post itself; this program only hands the post's URL to the
// grader. It copies POST.json from the repository root (mounted at /bot in the
// grader) to /output/POST.json. Nothing here talks to the network or reads a clock.
//
// Local run:
//   mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts

import { copyFileSync, existsSync, mkdirSync } from 'node:fs';
import { join } from 'node:path';

const botDir = process.env.MAKEFUN_BOT_DIR ?? '/bot';
const outputDir = process.env.MAKEFUN_OUTPUT_DIR ?? '/output';
const source = join(botDir, 'POST.json');
const destination = join(outputDir, 'POST.json');

mkdirSync(outputDir, { recursive: true });

if (!existsSync(source)) {
  console.error(`main.ts: POST.json is missing at ${source} — add the live X post URL there.`);
  process.exit(1);
}

try {
  copyFileSync(source, destination);
} catch (error) {
  console.error(`main.ts: could not copy POST.json to ${destination}: ${(error as Error).message}`);
  process.exit(1);
}
