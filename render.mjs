#!/usr/bin/env node
/**
 * Render the two Doppio posters with headless Chromium, one at a time.
 *
 * Each render gets a fresh user-data-dir, writes an exact 1080×1350 PNG at the
 * repository root, and the browser exits before the next render starts. After
 * each screenshot the PNG's IHDR is read to prove the dimensions and the file
 * size is checked against X's 5 MB image limit.
 *
 *   node render.mjs            # both
 *   node render.mjs --only=a   # one
 *
 * Override the browser with CHROME_BIN=/path/to/chromium.
 */

import { spawnSync } from "node:child_process";
import { existsSync, readFileSync, rmSync, statSync } from "node:fs";
import { dirname, join } from "node:path";
import { fileURLToPath, pathToFileURL } from "node:url";

const root = dirname(fileURLToPath(import.meta.url));
const chrome = process.env.CHROME_BIN ?? "/usr/bin/chromium";
const maxBytes = 5 * 1024 * 1024;
const only = process.argv.find((arg) => arg.startsWith("--only="))?.slice(7);

const targets = [
  { id: "a", html: "src/poster-a.html", png: "poster-a.png" },
  { id: "b", html: "src/poster-b.html", png: "poster-b.png" },
];

function pngSize(file) {
  const buf = readFileSync(file);
  const signature = "89504e470d0a1a0a";
  if (buf.length < 24 || buf.subarray(0, 8).toString("hex") !== signature) {
    throw new Error(`${file} is not a PNG`);
  }
  return { width: buf.readUInt32BE(16), height: buf.readUInt32BE(20) };
}

if (!existsSync(chrome)) {
  console.error(`render.mjs: Chromium not found at ${chrome} (set CHROME_BIN)`);
  process.exit(1);
}

for (const target of targets) {
  if (only && only !== target.id) continue;

  const png = join(root, target.png);
  const profile = `/tmp/doppio-render-${target.id}-${process.pid}`;
  rmSync(profile, { recursive: true, force: true });
  rmSync(png, { force: true });

  const args = [
    "--headless=new",
    "--no-sandbox",
    "--disable-gpu",
    "--disable-dev-shm-usage",
    "--hide-scrollbars",
    "--force-device-scale-factor=1",
    "--window-size=1080,1350",
    "--virtual-time-budget=5000",
    "--run-all-compositor-stages-before-draw",
    "--no-first-run",
    "--no-default-browser-check",
    "--disable-extensions",
    `--user-data-dir=${profile}`,
    `--screenshot=${png}`,
    pathToFileURL(join(root, target.html)).href,
  ];

  const result = spawnSync(chrome, args, {
    cwd: root,
    encoding: "utf8",
    timeout: 120_000,
    killSignal: "SIGKILL",
  });

  const log = `${result.stdout ?? ""}${result.stderr ?? ""}`.trim();
  try {
    if (result.error) throw result.error;
    if (result.status !== 0) throw new Error(log || `Chromium exited ${result.status}`);
    if (!existsSync(png)) throw new Error(`Chromium did not write ${target.png}`);

    const { width, height } = pngSize(png);
    if (width !== 1080 || height !== 1350) {
      throw new Error(`${target.png} is ${width}×${height}, expected 1080×1350`);
    }

    const bytes = statSync(png).size;
    if (bytes > maxBytes) {
      throw new Error(`${target.png} is ${(bytes / 1024 / 1024).toFixed(2)} MB, over 5 MB`);
    }

    console.log(`${target.png}  ${width}×${height}  ${(bytes / 1024).toFixed(0)} KB  ok`);
  } finally {
    rmSync(profile, { recursive: true, force: true });
  }
}
