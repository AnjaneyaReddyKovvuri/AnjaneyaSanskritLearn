# Sanskrit Sopāna (सोपानम्)

A Sanskrit course for English speakers, taught in Devanagari. Like a CEFR language course, it climbs six levels:

| Level | Name | Status |
|---|---|---|
| A1 | Beginner — प्रथमः सोपानः | 18 lessons: script, greetings, pronouns, nouns, present tense, objects, numbers, questions |
| A2 | Elementary — द्वितीयः सोपानः | 15 lessons: all cases, pronouns, past/future/imperative, family, body, days, colours, sandhi, a story, proverbs |
| B1 | Intermediate | outline only |
| B2 | Upper intermediate | outline only |
| C1 | Advanced | outline only |
| C2 | Mastery | outline only |

## Running it

No build step. Open `index.html` in a browser, or serve the folder:

```
python3 -m http.server 8000   # then visit http://localhost:8000
```

Progress is kept in the browser (localStorage). Use **Progress → Back up your progress** to copy it to another device.

Audio uses the device's speech voices (Sanskrit if present, otherwise Hindi). On Windows add the Hindi voice under Settings → Time & language → Speech; on Android/Chrome, Google Hindi is usually there already.

## Android app

**Install the APK:** download `SanskritSopana.apk` from the repo's Releases page on your phone, open it, and allow "Install unknown apps" for your browser or file manager when asked. Play Protect may warn that the app is from an unknown developer: tap *Install anyway*. Audio uses Android's text‑to‑speech in Hindi; if you hear nothing, open Android Settings → *Text‑to‑speech output* and install Hindi voice data for Speech Services by Google.

**Or install as a web app (PWA):** host the folder on any HTTPS site (e.g. GitHub Pages), open it in Chrome on Android, then menu → *Add to Home screen / Install app*. It works offline after the first visit.

**Rebuild the APK** after changing lessons (needs Node, JDK 21 and the Android SDK):

```
npm install
export JAVA_HOME=~/.jdks/jdk-21...   ANDROID_HOME=~/Android/Sdk
npm run android:apk          # → android/app/build/outputs/apk/debug/app-debug.apk
```

`npm run build` copies the web files into `www/`; `npx cap sync android` puts them into the Android project. When you change web files, also bump `VERSION` in `sw.js` so installed PWAs refresh. Increase `versionCode` in `android/app/build.gradle` for each APK you hand out, so it installs as an update.

## How it works

- **Learn**: lessons unlock in order. Each has teaching notes, example sentences, a word list (tap Devanagari to hear it) and a practice quiz. Pass with 70% (★ 70%, ★★ 85%, ★★★ 95%).
- **Level exam**: 20 questions from the whole level. Pass with 75% to earn the certificate and open the next level. You can take it any time to test out.
- **Review**: words from passed lessons go into a spaced‑repetition deck (Leitner boxes: 1, 2, 4, 8, 16, 32 days).
- **Alphabet**: the full varṇamālā arranged by place of articulation, plus a vowel‑sign chart for every consonant.

Question types: multiple choice, listening, type the romanization (diacritics optional), sentence builder (any valid word order is accepted, since Sanskrit word order is free), and matching pairs. Questions are generated from each lesson's word list, plus the hand‑written `quiz` items.

## Adding a level (e.g. B1)

1. Create `data/b1.js` modelled on `data/a1.js`:

```js
(window.SKT = window.SKT || { levels: [] }).levels.push({
  id: 'B1', order: 3, name: 'Intermediate', sa: 'तृतीयः सोपानः', ia: 'tṛtīyaḥ sopānaḥ',
  blurb: 'One sentence about the level.',
  can: ['Can-do statement', '...'],
  units: [{
    id: 'b1-1', title: 'Unit title', sa: 'संस्कृत शीर्षकम्', ia: 'romanized',
    lessons: [{
      id: 'b1-1-1',              // letters, digits, hyphens only (used in the URL)
      kind: 'words',             // 'script' for letter lessons (quizzes then use romanization, not meaning)
      title: 'Lesson title', sa: 'Devanagari title', ia: 'romanized title',
      goal: 'One line: what the learner can do after this lesson.',
      teach: [
        'A paragraph. HTML allowed; Devanagari is styled and made tappable automatically.',
        { tip: 'A highlighted note.' },
        { table: [['Header', 'Header'], ['row', 'row']], cap: 'Optional caption' },
        { ex: [['देवनागरी', 'romanized', 'English']] }
      ],
      vocab: [['देवनागरी', 'romanized', 'English meaning']],
      quiz: [
        { t: 'mc', q: 'Question (HTML ok)', o: ['correct', 'wrong', 'wrong', 'wrong'], a: 0, x: 'optional explanation' },
        { t: 'build', en: 'English sentence.', a: 'संस्कृत वाक्यम् शब्दैः', d: ['distractor', 'words'] }
      ]
    }]
  }]
});
```

2. Load it in `index.html` **before** `data/upcoming.js`:

```html
<script src="data/b1.js"></script>
```

The planned outline for B1 in `upcoming.js` is then skipped automatically. You can delete it from that file.

Lesson ids and vocabulary are the keys for saved progress, so do not rename existing ids once people have used them.

## Files

```
index.html        page shell
css/style.css     styles (light and dark)
js/app.js         app: routing, lessons, quiz engine, review deck, alphabet, progress
data/a1.js        A1 content
data/a2.js        A2 content
data/upcoming.js  outlines for B1–C2
fonts/            self-hosted fonts (works offline)
icons/            app icon (SVG source + PNGs)
manifest.webmanifest, sw.js   installable web app + offline cache
capacitor.config.json, android/, assets/   Android app (Capacitor) and its icon/splash sources
```
