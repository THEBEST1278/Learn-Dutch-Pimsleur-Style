# Contributing

Corrections and new phrases are welcome. Open an issue or a pull request.

## Conventions

- **Audience:** English-speaking beginners. Keep explanations short and concrete.
- **Everyday Dutch:** standard Dutch as people in the Netherlands say it today, in everyday situations.
  Use *je* and *jij* with friends, family and people your age, *u* (*kunt u me helpen?*) with strangers,
  in shops and hotels.
- **Capitals:** names keep their capital (*Amsterdam*, *Nederlands*). Everything else is lowercase, even
  at the start of a phrase, so a tapped word always finds its meaning in `app/lexicon.js`.
- **Pronunciation guide:** leave `rom` out: it is made from the spelling (`LANG.romanize` in
  `app/lang.js`). If the guide for a word is wrong, add the word to `EXCEPT` there.
- **Gender:** write both forms inline, `{male|female}` for the speaker and `{>to a man|to a woman}` for
  the listener (see `app/course.js`): `ik ben {student|studente}`, `ben je {>student|studente}?`.
- **Check your work:** `node tools/check_course.js` catches mismatches and missing word meanings.
- **Accuracy:** if you're not a native speaker, say so in your pull request so a native speaker can review.
