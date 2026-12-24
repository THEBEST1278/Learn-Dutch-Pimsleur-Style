# Checking the Dutch: a guide for native speakers

The course was written by a non-native speaker, so every phrase needs a native speaker's eye before
learners rely on it. The phrases are in [app/course.js](../app/course.js), and the conversations for the
Talk lessons are in [app/dialogues.js](../app/dialogues.js).

## What to look for

For each phrase, please check:

1. **Would a Dutch speaker actually say it this way?** The course teaches everyday spoken Dutch, not
   textbook Dutch. If people would say it differently, change it.
2. **Gender forms.** Some phrases have a male and a female version, written like `{student|studente}`
   (the speaker) or `{>student|studente}` (the person spoken to). Please check both.
3. **The pronunciation guide.** It is made from the spelling, with the stressed syllable in capitals:
   *WAA-tuhr*, *buh-KHREYP*. Does it give a fair idea of the sound? A wrong word can be fixed in
   `EXCEPT` in [app/lang.js](../app/lang.js).
4. **The English meaning** and the short notes the narrator reads.

Edit the file on GitHub (the pencil icon) or open an issue with the phrase id (like `how-are-you`) and the
correction. After changing a phrase, run `node tools/check_course.js` and `python tools/generate_audio.py`.

Also worth a look:

- **Spelling and sounds** in [app/letters.js](../app/letters.js): the key words and how each sound is described.
- **New sentences** in [app/drills.js](../app/drills.js): short sentences built from known words.
- **Sound pairs** in [app/tones.js](../app/tones.js): pairs of words one sound apart (*zon* / *zoon*).
- **Word patterns** in [app/etymology.js](../app/etymology.js): English and Dutch words that match.
- **Songs** in [app/songs.js](../app/songs.js): traditional lyrics, and their translations.

## Please check these first

These are the phrases the author is least sure of:

| Phrase id | Question |
|---|---|
| `speak-dutch-please` | *praat maar Nederlands met me*: natural and friendly? |
| `cash` | *kan ik contant betalen?*: or *kan ik ook cash betalen?* |
| `fries` | The course says *patat*. Should it teach *friet* as well? |
| `on-the-back` | *spring maar achterop*: what a friend would say? |
| `platform` | *welk spoor?*: or *welk perron?* |
| `airport` | *de luchthaven*: or *het vliegveld* first? |
| `free-room` | *heeft u een kamer vrij?*: natural at a hotel desk? |
| `american` | *ik ben Amerikaanse* for a woman: used, or *ik ben Amerikaans*? |
| `are-you-dutch` | *ben je Nederlandse?*: or *ben je Nederlands?* |
| `happy-birthday` | *fijne verjaardag*: or only *gefeliciteerd*? |
| `half-three` | The note explains *half drie* as 2:30. Clear enough? |
| Pronunciation | The guide writes *g* and *ch* as *kh*, *ui* as *uy*, *uu* as *ew* and *ij* as *ey*. Good defaults? |
