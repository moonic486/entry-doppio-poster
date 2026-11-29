# Doppio — the note taker that isn't in the room

[![Doppio poster bounty](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?ref=caski)
[![Rank](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/moonic486/entry-doppio-poster/rank.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?ref=caski)
[![Reward](https://make.fun/badge/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401/moonic486/entry-doppio-poster/reward.svg)](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?ref=caski)

Two original 1080×1350 posters for **Doppio**, the AI note taker for meetings, classes and calls. The idea is the product's own difference: Doppio takes notes in 60+ languages, even when a sentence changes language halfway through, and it does it without a bot joining — and without keeping the audio.

**Recommended: `poster-a.png` — "Mid-sentence."** One real code-switched sentence is the whole hero: Bangla in ink, English in orange italic, one meaning. Below it, a note card shows the everyday payoff — summary, action items, speaker labels and a timestamped Ask Doppio answer. A deep-purple footer carries the trust facts and the CTA.

**`poster-b.png` — "No bot. Notes anyway."** A quieter, structural direction: four people on a call stage, an empty dashed seat for the bot that never joins, a live waveform, and the notes sheet sliding out of the call.

Both are built from the brief's allowed facts only. The official logo is the supplied SVG, unaltered, on a light field. Its "Doppio" wordmark uses Outfit 700 — the variable woff2 Google Fonts serves for the 700 request, self-hosted via `@font-face`. Display type: Fraunces, Archivo Black and Hind Siliguri; UI: Outfit.

## Files

| Path | What it is |
| --- | --- |
| `poster-a.png` | 1080×1350, sRGB, 319 KB |
| `poster-b.png` | 1080×1350, sRGB, 382 KB |
| `src/poster-a.html`, `src/poster-b.html` | Poster sources, with the logo SVG inline |
| `src/base.css` | Self-hosted fonts and shared tokens |
| `src/wave.svg` | Deterministic waveform for poster B |
| `assets/fonts/` | The woff2 files used by the pages |
| `render.mjs` | Renders each poster in a fresh headless Chromium, one at a time, then checks dimensions and size |
| `main.ts` | Entry program: copies `POST.json` from the repo root to `/output/POST.json` |
| `DESIGN.md` | The two directions, the type/colour system and the fact audit |

## Render

```sh
node render.mjs          # both posters, sequentially
node render.mjs --only=a # just poster A
```

Chromium defaults to `/usr/bin/chromium`; set `CHROME_BIN` to use another binary. The script removes its temporary profile after each render and fails if a PNG is not exactly 1080×1350 or is over 5 MB.

## Entry program

```sh
mkdir -p out && MAKEFUN_BOT_DIR=. MAKEFUN_OUTPUT_DIR=out node main.ts
```

`POST.json` will be added with the live X post's URL. Until then the program exits with a clear message saying the file is missing; the grader run has the file.

## The post text

The post carries the sponsor's line as written, plus one play code:

```text
AI note taker in 60+ languages. No bot joins. Try free: heydoppio.com/?ref=makefun @heydoppio
```

Append one of your own `makefun-` play codes to the post text; the poster itself is already attached.

## Bounty

[make.fun bounty page](https://make.fun/bounty/u-tarekujjaman-make-a-doppio-poster-post-it-on-x-win-2-3ed42401?ref=caski)
