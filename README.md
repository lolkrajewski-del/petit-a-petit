# Petit à petit · Piano piano

Two small, science-based language courses for Polish speakers, in one offline web app:

| Course | Levels | For | Interface |
|---|---|---|---|
| 🇫🇷 **Petit à petit** — French | A1 → B1 | someone who speaks Polish and English | English or Polish, translations in Polish, English or both |
| 🇮🇹 **Piano piano** — Italian | A1 → A2 | someone who speaks only Polish | everything in Polish |

It runs in the browser, installs to the home screen like an app, works offline, and keeps every course's progress separately on the device. There is no account, no server and no tracking.

## What is inside

- **Daily session** of about 10–20 minutes: new words plus the reviews due today, interleaved with grammar and verb forms.
- **CEFR levels**: units, lessons, stories and tenses are grouped into A1, A2 and B1. The home screen shows the level you are on, how far into it you are, and the way ahead (A1 ✓ → A2 → B1); the Course lists mark "You are here". A level counts as reached when 90% of its words and grammar exercises have passed a spaced review, and reaching one is celebrated once.
- **Vocabulary**: 1,028 French words in 47 units (A1 343, A2 374, B1 311) and 395 Italian words in 20 units, ordered by frequency and topic. Each word has an emoji, an example sentence with audio, and a note pointing out what Polish (and English) already give you: cognates, false friends, grammar that works the same way.
- **Exercises that get harder as a word gets stronger, and vary along the way**: match pairs, choose, listen, put a sentence together, pick the article, understand a spoken sentence, type, fill the gap, dictation, say it out loud. The same kind of question never comes twice in a row.
- **Answer checking that explains the mistake**: missing accent, a small typo, a missing article and a wrong gender are all told apart, and graded differently.
- **Grammar**: 41 French micro-lessons (up to the subjunctive, si-clauses, reported speech and the passive) and 13 Italian ones, all comparing the language with Polish. Once a unit is finished, the daily session brings in its lesson (once a day, skippable) and mixes the exercises in with the words; they then join the spaced reviews.
- **Verbs**: 50 French verbs in seven tenses (présent to subjonctif and plus-que-parfait) and 30 Italian verbs in four, each tense labelled with its level, with a conjugation drill.
- **Pronunciation**: lessons that explain new sounds through Polish ones, with minimal-pair listening drills (*nono* / *nonno*, *u* / *ou*) and a speaking check.
- **Numbers**: a listening drill (prices, years, phone numbers, and French *quatre-vingt-dix-neuf*).
- **Reading and listening**: graded stories (15 French, 7 Italian) with audio, tap-a-word glossary, sentence translations and comprehension questions.
- **Shadowing**: listen to a sentence, repeat it, see which words were recognised.
- **Progress**: streak, reviews per day, forecast, a study calendar, and how much everyday speech the known words cover.

## The science

Each design choice comes from well-replicated research; the app's *Why this works* page explains them in English or Polish, with references.

| Method | What the app does | Key references |
|---|---|---|
| Spaced repetition | Schedules every item with **FSRS-5**, aiming for 90% recall at each review (adjustable) | Cepeda et al., 2006; Ye, Su & Cao, 2022 |
| Retrieval practice | Almost every step asks you to produce the answer, not reread it | Roediger & Karpicke, 2006; Karpicke & Roediger, 2008 |
| Desirable difficulties, feedback | Harder exercise types as memory strengthens; immediate, specific corrections | Bjork & Bjork, 2011; Pashler et al., 2005 |
| Interleaving | Sessions mix units, grammar and verbs | Rohrer, 2012 |
| Frequency first | The most frequent words and ready-made phrases come first | Nation, 2006 |
| Cross-linguistic transfer | Notes point out cognates, loanwords, false friends and shared grammar | de Groot & Keijzer, 2000; Otwinowska, 2015 |
| High-variability phonetic training | Minimal-pair drills with several voices | Logan, Lively & Pisoni, 1991; Thomson, 2018 |
| Production effect | Saying answers aloud, speaking checks, shadowing | MacLeod et al., 2010 |
| Dual coding | Every word has a picture (emoji) and an example | Paivio, 1991 |
| Comprehensible input | Graded stories built from course words | Krashen, 1985 |
| Habit formation | A small daily goal, a streak, and short tips on how to study | Lally et al., 2010 |

## Using it

Open the site, choose a course, and add it to the home screen:

- **iPhone / iPad**: Safari → Share → *Add to Home Screen*.
- **Android**: Chrome → ⋮ → *Install app* / *Add to Home screen*.

Each course installs as its own app with its own icon (`?course=fr` and `?course=it`), and the course can be changed in Settings.

Audio uses the voices built into the device. If there is no French or Italian voice, the app says how to add one (iOS: Settings → Accessibility → Spoken Content → Voices).

## Privacy

- Progress is stored only in the browser on that device (`localStorage`). Settings has export and import for a backup or to move to another device.
- Safari may delete data of websites not opened for a week; installing the app to the home screen avoids that. Exporting a backup now and then is still a good idea.
- Text-to-speech runs on the device. **Speech recognition** (the optional speaking exercises) uses the browser's service: Chrome sends the audio to Google for recognition, Safari to Apple. It can be turned off in Settings.

## Development

No build step and no dependencies: plain ES modules, HTML and CSS.

```bash
npm start      # serves the app at http://127.0.0.1:8080
npm test       # node --test: scheduler, answer checking, numbers, verbs, content and text checks
```

```
index.html, sw.js, manifest*.webmanifest   app shell, offline cache, one manifest per course
js/                                        engine: fsrs.js, srs.js, check.js, speech.js, store.js, i18n.js, course.js…
js/views/                                  screens
data/<course>/                             course content: vocab, grammar, sounds, stories, verbs, numbers, index.js
data/science.js                            the "Why this works" page
tests/                                     node:test suites
```

### Adding a course

1. Copy `data/it/` to `data/<id>/` and replace the content. `index.js` holds everything course-specific: language code, voice, accents, article rules, verb conjugation, interface strings that name the language, and the storage key.
2. Add the course to `COURSES` in `js/course.js`, a manifest and icons, and its files to `CORE` in `sw.js`.
3. Run `npm test`: the content checks catch most mistakes (missing gaps, wrong answer indexes, articles that contradict the gender).

### Deployment

`.github/workflows/pages.yml` runs the tests on every push and pull request. It can also publish `main` to GitHub Pages: enable Pages (Settings → Pages → Source: *GitHub Actions*) and set the repository variable `DEPLOY_PAGES` to `true`. GitHub Pages for a private repository needs a paid plan, and the published site is public even when the repository is private. On deploy, the service worker's cache version is set to the commit, so installed apps pick up new versions.

## License

MIT
