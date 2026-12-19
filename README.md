# French 5000

**Learn the 5,000 most common French words at your own pace.** A free, single-page study app with 7 units, 154 short lessons, spaced-repetition flashcards, audio, a speaking lab, unit tests and a final exam. No account, no install, no tracking.

**▶ [Open the app](https://bshaeralzubidi.github.io/french/)**

![French 5000 home screen](screenshot.png)

## What you get

| | |
|---|---|
| **Path** | 7 units and 154 lessons, free to jump around. Tick lessons off as you own them. |
| **Flashcards** | Spaced repetition. You choose how many new cards and reviews per session. |
| **Audio** | Every word and sentence, with a slow mode. |
| **Speaking lab** | Say words, sentences and dialogues aloud and get a score. |
| **Verbs** | Conjugation tables for ~850 verbs plus a typing trainer. |
| **Quizzes** | Meaning, listening, dictation and gender, per lesson or per unit. |
| **Reading & grammar** | 7 graded texts with tap-to-translate, a grammar reference and exercises. |
| **Phrasebook** | Survival phrases grouped by situation. |
| **Unit tests and final exam** | The Workbook's 20-word unit tests (80% rule) and the 40-word final exam, marked against the Answer Key. |
| **Writing and self-check** | A writing task with checklist for every unit, a 10-minute shadowing timer, dialogue repetitions and the can-do self-check. |
| **Quick sheets** | Sounds, gender and articles, the 12 key verbs, tenses, questions and connectors, numbers and dates, false friends. |
| **Me** | Progress chart and unit results, stats and daily goal, mistake notebook, review log, dark mode and text size, and a guide to the course books. |

## Quick start

**Online:** open the link above.
**Offline:** download this repo and open `index.html` in Chrome, Edge or Safari.
**Host your own:** Settings → Pages → deploy from `main`, root folder.

Your progress is saved in your browser. Use **Path → Export my progress** to back it up or move devices.

## Requirements

- A modern browser. Audio uses its built-in French voice.
- Speaking scores need a microphone and Chrome, Edge or Safari over HTTPS.

## Known limits

- Progress lives in one browser; export it to move it.
- Example sentences cover about 330 words, not all 5,000.
- Tests are typed and marked by matching your answer to the Answer Key; if yours is right but worded differently, tap "My answer is also right".
- Tips, texts, grammar and exercises were written for this project, not taken from a published textbook, and may contain mistakes. [Open an issue](../../issues) if you find one.
- Speech scoring depends on your browser's recognition and is a guide, not an exam.

## Develop

```
style.css, app1.js ... app5.js   the app (plain JavaScript, no dependencies)
fonts/                           Roboto Condensed (woff2), inlined into index.html by build.py
data.json                        words, verbs, texts, exercises
build.py                         python3 build.py  ->  regenerates index.html
```
Contributions and corrections are welcome.

## Credits and licence

| Part | Source | Licence |
|---|---|---|
| Word list and frequencies | Lexique 3.83, via linguafolks.com | CC BY-SA 4.0 |
| Pronunciations | Wiktionary | CC BY-SA |
| Gender, parts of speech, verb forms | Lefff lexicon | see Lefff licence |
| Data (`data.json`) and built page | derived from the above | **CC BY-SA 4.0** |
| Code (`app1-5.js`, `style.css`, `build.py`) | this project | **MIT** |
| Font: Roboto Condensed (`fonts/`) | Google Fonts, via Fontsource | SIL OFL 1.1 |
