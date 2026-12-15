# German Practice (SB6 + SB7)

A Duolingo-style German vocab app as an installable website (PWA). It works offline once opened. Progress saves to Supabase, so it follows the learner between phone and computer.

Live site: https://danasv.github.io/german-practice-y7/

## Files

| Path | What it is |
|---|---|
| `index.html` | Page shell: loads everything below |
| `css/app.css` | All styles |
| `js/app.js` | App logic: lessons, menu, sign-in, sync, daily review, speaking |
| `data/sb6.js` | Chapter 1 vocabulary (SB6 "Wie siehst du aus?") |
| `data/sb7.js` | Chapter 2 vocabulary (SB7 "Wie bist du?") |
| `audio/` | Recorded German voice: one mp3 per word/sentence, plus `list.js` (index) |
| `config.js` | Supabase URL + publishable key (public by design) |
| `sw.js` | Offline support. **Bump `CACHE` on every release** so phones update |
| `manifest.webmanifest`, `icon-*.png`, `apple-touch-icon.png` | Make it installable |
| `supabase-setup.sql` | Creates the progress table with Row Level Security (already run) |

## Data format (data/*.js)

Each circle: `{t: title, s: subtitle, tip: html, w: [...words], ss: [...sentences]}`
- word: `['German', 'English', 'n' to skip typing, ['alternative spellings']]`
- sentence: `['Ich bin [sehr] groß.', 'I am very tall.']`, where `[ ]` marks the fill-the-gap word (must be one of the circle's words)

## Publishing a change

1. Edit the files, bump `CACHE` in `sw.js`.
2. Commit and push (Sourcetree). GitHub Pages updates in 1–2 minutes.
3. Phones get the new version the second time the app is opened.

New words or sentences also need new recordings in `audio/` (the app falls back to the device voice until then).

## Supabase

- New sign-ups are switched off, so only existing accounts can sign in.
- Never put a secret / service_role key in this repo.
