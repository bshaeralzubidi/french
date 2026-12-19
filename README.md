# French 5000: study app

A single-page, offline-capable study app for the 5,000 most common French words, organised in 7 units and 154 lessons. You choose the pace.

Features: Path (units and lessons), spaced-repetition flashcards, audio, speaking lab, conjugation tables for ~850 verbs with a typing trainer, quizzes and dictation, 7 reading texts with tap-to-translate, grammar reference and exercises, phrasebook.

## Use it
Open `index.html` in a browser, or host the folder with GitHub Pages (Settings → Pages → deploy from the `main` branch, root). No server or build step is needed. Progress is saved in the browser's localStorage (use Export on the Path tab to back it up).

Audio uses the browser's French voice (Web Speech API). Speaking scores need a microphone and Chrome, Edge or Safari, over HTTPS (GitHub Pages is HTTPS).

## Edit it
Source is in `src/` (`style.css`, `app1-4.js`, `data.json`). Run `python3 build.py` to regenerate `index.html`.

## Credits and licence
- Word list and frequencies: Lexique 3.83 (CC BY-SA 4.0), via linguafolks.com.
- Pronunciations: Wiktionary (CC BY-SA). Gender, parts of speech and verb forms: Lefff lexicon.
- Tips, sentences, texts, grammar and exercises were written for this project and may contain mistakes.
- Because the data derives from CC BY-SA sources, `src/data.json` and the built page are shared under **CC BY-SA 4.0**. Code in `src/*.js`, `src/style.css` and `build.py` is MIT.
