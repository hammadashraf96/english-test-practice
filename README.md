# English Test Practice

**Free Duolingo English Test practice for all 13 question types, with about 12,000 practice questions, a full timed mock test, and an estimated 10–160 score.**

**Live site: https://hammadashraf96.github.io/english-test-practice/**

![Landing page](docs/landing.png)

## Features

- **Full mock test.** All 13 current question types in 8 sections, with the question counts, order and timers of the 2026 test (about an hour, up to 80 minutes). No pausing and no going back, like the real exam.
- **Estimated score.** An overall score on the 10–160 scale, four skill scores (Reading, Writing, Listening, Speaking) and four combined scores (Literacy, Comprehension, Conversation, Production).
- **Grading on every task.** Objective tasks are marked right or wrong, with the correct answer shown. Writing and speaking are graded by a rubric covering length, vocabulary, sentence structure, linking words, mechanics and relevance, with a breakdown and tips after each answer.
- **Practice one question type at a time,** with new questions on every attempt.
- **Listen and Type practice** with 1,200 sentences in four levels, including a test-style set with contractions and questions, replay at normal or slow speed, and a review list of the ones you missed.
- **Interactive Listening and Interactive Speaking like the real test:** finish the situation, reply in a conversation where each line plays once, then summarize it; and answer six spoken questions on two topics, with no replays.
- **Screens laid out like the real test:** timer on top, one instruction in the middle, Continue at the bottom, letter boxes for missing letters, and the passage beside each reading question.
- **Adaptive Fill in the Blanks** that gets harder as you improve.
- **Score-higher tips** on every current task, with links to free lessons.
- **674 grammar questions** in 22 topics: articles, prepositions, phrasal verbs, irregular verbs and more.
- **Progress dashboard.** Your last 12 mock tests as a chart, the four skill scores for any test you pick, your weakest skill to practice next, and your best score on every question type.
- **Private by design.** No account required and no server. Guest progress lasts for the tab; an optional on-device profile saves progress, mock history, and seen-question tracking in this browser.

| Interactive Reading | Mock test results |
|---|---|
| ![Interactive Reading task](docs/interactive-reading.png) | ![Mock test results](docs/mock-results.png) |

![Progress dashboard, with sample scores](docs/progress.png)

<img src="docs/mobile.png" alt="The site on a phone" width="260" align="right">

## Question types

- **Reading:** Read and Select, Fill in the Blanks, Read and Complete, Interactive Reading
- **Listening:** Listen and Type, Interactive Listening
- **Writing:** Write About the Photo, Interactive Writing, Writing Sample
- **Speaking:** Read, Then Speak, Speak About the Photo, Interactive Speaking, Speaking Sample
- **Extra practice (older formats):** Listen and Select, Read Aloud, Listen then Speak, Read then Write

Listening tasks play natural American voices made ahead of time with [Kokoro](https://huggingface.co/hexgrad/Kokoro-82M). If a clip can't load, the browser's own voice is used. Speaking tasks are transcribed by [Whisper](https://github.com/openai/whisper) running inside your browser, so recordings never leave your device. The model downloads once, the first time you open a speaking task or the mock test (about 77 MB, or 41 MB on phones). If it can't load, the browser's own speech recognition is used where there is one. In some browsers, that fallback sends audio to the browser maker.

## How scoring works

Each task gets a percentage, and a skill's score is the weighted average of its tasks on the 10–160 scale. Writing and Speaking use the weights in the official 2026 scoring guide: for example, Interactive Speaking is 40% of Speaking, and the three photo descriptions are 33% of Writing. The Writing and Speaking Samples count, as in the real test. No weights are published for Reading and Listening, so there each task type counts equally. The overall score is the average of the four skills, rounded up to the nearest 5.

This is an estimate from the site's own questions and grading, not an official score. The rubric doesn't check full grammar or pronunciation.

<br clear="right">

## Built with

Plain HTML, CSS and JavaScript, with no framework, no build step and no backend. It's hosted on GitHub Pages and runs Whisper in the browser with [Transformers.js](https://github.com/huggingface/transformers.js).

| File | What it is |
|---|---|
| `index.html` | Page shell: navigation and footer |
| `app.js` | Pages, routing, every task type, grading and the mock test |
| `data.js`, `data2.js`, `data3.js`, `data4.js` | Test-style questions, one list per task type, and the tips |
| `listening.js` | Listen and Type sentences by level |
| `speech.js`, `audio/` | Audio player and the Kokoro voice clips |
| `whisper.js`, `whisper-worker.js` | Microphone recording and speech recognition |
| `tools/make_audio.mjs` | Makes the voice clips with a local Kokoro server |
| `grammar.js` | Grammar exercises |
| `style.css` | Styling, including dark mode and mobile layouts |
| `images/` | Photos for the picture tasks |

## Run locally

Open `index.html` in a browser, or run `python3 -m http.server` and go to http://localhost:8000.

To add questions (they fall under the copyright in COPYRIGHT.md), edit `data.js`, `data2.js`, `data3.js`, `data4.js` and `listening.js`. If you add or change spoken text, run `node tools/make_audio.mjs` to make the new clips.

## Disclaimer

The test-style questions are original and written for practice. They are not real exam questions. This project is an independent practice site and is not affiliated with, endorsed by or connected to Duolingo or any testing organization. "Duolingo English Test" is a trademark of Duolingo, Inc.

## Credits and license

**Questions are copyrighted.** All practice questions (`data.js`, `data2.js`, `data3.js`, `data4.js`, `listening.js`, `bank/`), their audio in `audio/` and the tips are original works, © 2026 hammadashraf96, all rights reserved. They are not covered by the AGPL. Don't copy or republish them without permission. See [COPYRIGHT.md](COPYRIGHT.md).

**Code is open source.** The site's code is licensed under the [GNU AGPL v3.0](LICENSE). The grammar exercises in `grammar.js` are adapted from [English-exercises](https://github.com/Areso/English-exercises) by Areso and stay under the GNU AGPL v3.0.

Photos in `images/` are CC0 or public domain, from Wikimedia Commons. Each photographer and source link is listed on the site's photo credits page.

The voice clips in `audio/` were generated with [Kokoro-82M](https://huggingface.co/hexgrad/Kokoro-82M) (Apache-2.0). Speech recognition uses [Whisper](https://github.com/openai/whisper) (the [base.en](https://huggingface.co/onnx-community/whisper-base.en) and [tiny.en](https://huggingface.co/onnx-community/whisper-tiny.en) models, Apache-2.0) and Transformers.js (Apache-2.0), loaded from Hugging Face and jsDelivr.

Task formats, timings and score weights follow the facts published in the official 2026 scoring guide. The tips are written in our own words and draw on the free lessons of [Teacher Luke](https://www.youtube.com/@TeacherLuke-DET), who isn't connected to this project.

## Design

The page theme is adapted from Hum in [Hallmark](https://github.com/Nutlope/hallmark) (MIT). The token scale follows [Astryx](https://github.com/meta/astryx) (MIT). The line drawing on the home page is [Hairline](https://github.com/lucasmarkes/hairline) (MIT, in `vendor/`). The progress panel and section filter are plain JavaScript versions of two ideas from 21st.dev, [Traffic Bars](https://21st.dev/@louisstudios/components/traffic-bars) and [Glide Pill Tabs](https://21st.dev/@henriquegpb/components/microkit-glide-pill-tabs). The typeface is [Lexend](https://fonts.google.com/specimen/Lexend) (SIL OFL, in `fonts/`). Colors, spacing and type sizes are CSS variables at the top of `style.css`. Task screens reset them to plain white so they stay close to the real test.
