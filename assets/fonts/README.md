# Fonts

Self-hosted woff2 files used by the two poster pages. All are unmodified
downloads from Google Fonts (served through `fonts.googleapis.com` on
2026-11-29). They are licensed under the SIL Open Font License 1.1; the full
licences and copyright lines are in `OFL.txt`.

| File | Family / axis | Used by |
| --- | --- | --- |
| `outfit-latin.woff2` | Outfit, variable `wght` 100–900 | Logo wordmark (700), UI and body |
| `fraunces-latin.woff2` | Fraunces, variable `opsz` 9–144, `wght` 100–900 | Poster A accent; poster B “anyway.” |
| `fraunces-latin-italic.woff2` | Fraunces Italic, same axes | Poster A English words and quotes |
| `hind-siliguri-600-bengali.woff2` | Hind Siliguri 600, Bengali subset | Poster A Bangla |
| `hind-siliguri-600-latin.woff2` | Hind Siliguri 600, Latin subset | Hyphen/punctuation fallback |
| `archivo-black-latin.woff2` | Archivo Black 400 | Poster B headline |

Google Fonts serves the same Outfit variable file for every weight request,
including the 700 request used by the official logo. `base.css` declares it as
`font-weight: 100 900`, so the SVG's `font-weight="700"` resolves to the real
700 instance rather than a synthetic bold. No font file was edited.
