# Two directions for Doppio

## The brief in one line

Make a poster that makes someone want to try an AI note taker that works in 60+ languages, handles Bangla + English mid-sentence, needs no bot in the call, and never keeps the audio.

## A — "Mid-sentence" (recommended)

**Visual movement: Code-Switch Modernism.**

The poster is built around one sentence, not a feature list. “আমরা কি Friday-এর মধ্যে ship করতে পারব?” is set at 93 px, with the Bangla in deep purple and the two English words in orange Fraunces italic. The colour change *is* the product demo: one meaning, two languages, no seam. The question mark is peach, like a spoken aside. A small BN/EN key at the top makes the system explicit without a legend paragraph.

Under the sentence: its English translation, then a note card that looks like something you would actually receive after a call — summary, two action items with owners and due days, speaker labels, and a timestamped Ask Doppio answer. The card is warm white on cream, with a soft purple shadow rather than a generic grey one.

The bottom is a full-bleed aubergine footer, holding the trust facts in the largest type after the quote: **No bot joins. Audio isn't kept.** Free: 2 hours a month, no card. The URL and CTA sit on the baseline of the footer. Two oversized translucent circles echo the logo mark without repeating it.

Why it should travel: bilingual readers recognise the exact moment the sentence switches, and everyone else can read the English words inside the Bangla line plus the translation. It is a poster about a capability, not a poster about software.

## B — "No bot. Notes anyway."

**Visual movement: The Quiet Room.**

A full-width call stage in deep purple: four people, four discs, and a fifth dashed disc with a large orange **0** — the bot that never joins. A live waveform crosses the bottom of the stage, with four orange bars at the point where the sentence changes language. The notes sheet then slides out of the call, overlapping the stage: summary, action items, speaker labels and a timestamped Ask Doppio answer. The headline is Archivo Black against a Fraunces italic “anyway.” — the joke is in the type contrast.

This direction is clearer at a glance for a cold audience and leans on the most universal pain (the bot that joins the call). It is also the more conventional SaaS composition, which is why it is the alternate rather than the lead.

## Type and colour

| Role | Choice |
| --- | --- |
| Logo wordmark | Outfit 700 (the official SVG uses it; self-hosted woff2) |
| UI / body | Outfit 400–600 |
| A display accent | Fraunces italic, optical size 144 |
| A Bangla | Hind Siliguri 600 |
| B display | Archivo Black + Fraunces italic |
| Ink | `#3B2C56` |
| Accent | `#F0664A` |
| Warm mid | `#F4A47E` |
| Paper | `#F3EEE9` / `#F6F2EB` / `#FFFCF7` |

Only four colours carry the whole system: aubergine, orange, peach and warm paper. No gradients as decoration, no card-grid, no icon set. The only repeated graphic device is the overlapping circle from the logo, used at low opacity in the footers.

## Fact audit

| On the poster | Allowed fact |
| --- | --- |
| AI note taker for meetings, classes and calls | “AI note taker for meetings, classes and calls” |
| 60+ languages | “60+ languages” |
| Bangla + English, switched mid-sentence | “even when people switch languages mid-sentence (e.g. Bangla + English)” |
| No bot joins | “No bot needed” / the post's “No bot joins” |
| Audio isn't kept; transcribed live, never stored | “Audio isn't kept: live recordings are transcribed as they stream and never stored” |
| Summary, action items, speaker labels | listed facts |
| Ask Doppio, timestamped answer (12:04 / 10:44) | “Ask Doppio with timestamped answers” |
| Free: 2 hours a month, no card | “Free: 2 hours a month, no card” |

No MCP mention (so it cannot read as free), no invented prices, no invented integrations. The meeting names, summary and action items are illustrative UI copy, not claims about a customer.

## Logo handling

The supplied SVG is pasted byte-for-byte into both pages. Only its rendered width is set in CSS (222 px, uniform scale); no path, circle, fill, viewBox, text, weight or letter-spacing is changed. Both posters keep it on a light field, so `#3B2C56` stays the original colour. The wordmark's `font-family="Outfit"` resolves to the self-hosted Outfit variable woff2 (weight 700), so the logo renders in the correct face, not a fallback.

## Recommendation

Ship **A**. It is the one that could only be a Doppio poster: a mixed-script sentence used as the image, a product card that proves the output, and a footer that answers the two objections (a bot joining, audio being kept). B is the clearer cold-audience explainer and a good A/B test; A is the stronger poster.
