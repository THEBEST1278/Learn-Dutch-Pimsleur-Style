// Spelling and sounds for the Letters tab. The Latin alphabet is already known: this is how Dutch says
// it, grouped in the order the sounds are learned. Dutch spelling is very regular: once these spellings
// are known, almost any word can be read aloud.
//
// Each item is one spelling and the sound it makes.
//   th      – the spelling, shown big on screen
//   name    – a key word with that sound, said by the voice (stands in for a letter's name)
//   rom     – the key word's pronunciation guide (null: made from the spelling, app/lang.js)
//   kind    – 'vowel' (short), 'long' (doubled), 'team' (two letters, one new sound), 'consonant' or 'ending'
//   sound   – the sound, short: shown big on the Sounds card
//   say     – what the English narrator says about the sound
//   example – another word with it {th, rom, en}
//   also    – other spellings of the same sound, lit up in words too (ei for ij)
//   end     – true: only at the end of a word (-en, -ig)
//   note    – optional, shown and said
// Every key word and example should be checked by a native speaker (docs/REVIEW.md).

(() => {
  const S = (kind, th, name, sound, say, example, more = {}) => ({ id: 'L:' + th, th, name, rom: null, kind, sound, say, example, ...more });
  const ex = (th, en) => ({ th, rom: null, en });

  window.LETTERS = {
    groups: [
      {
        key: 'vowels', title: 'Sounds 1 · Short vowels',
        items: [
          S('vowel', 'a', 'man', 'ah', 'short a is ah, said quickly, further back than in father', ex('dag', 'day')),
          S('vowel', 'e', 'bed', 'e', 'short e is eh, as in bed. In a syllable without stress it is a soft uh: water', ex('zes', 'six')),
          S('vowel', 'i', 'vis', 'i', 'short i is i, as in sit', ex('ik', 'I')),
          S('vowel', 'o', 'zon', 'o', 'short o is o, as in British hot', ex('bos', 'forest')),
          S('vowel', 'u', 'bus', 'uh', 'short u is a quick uh with your lips a little rounded', ex('zus', 'sister')),
        ],
      },
      {
        key: 'long', title: 'Sounds 2 · Long vowels',
        items: [
          S('long', 'aa', 'kaas', 'aa', 'aa is a long, open aa, brighter than in father. A single a that ends its syllable sounds the same: water', ex('straat', 'street')),
          S('long', 'ee', 'nee', 'ay', 'ee is ay, as in day. A single e that ends its syllable sounds the same: beter', ex('twee', 'two')),
          S('long', 'oo', 'brood', 'oh', 'oo is oh, as in boat, never the oo of food. A single o that ends its syllable sounds the same: open', ex('groot', 'big')),
          S('long', 'uu', 'uur', 'ew', 'uu is a new sound: say ee, then round your lips as if for oo, and keep your tongue where it was', ex('duur', 'expensive')),
        ],
      },
      {
        key: 'teams', title: 'Sounds 3 · Vowel teams',
        items: [
          S('team', 'ie', 'drie', 'ee', 'ie is ee, as in see', ex('fiets', 'bicycle')),
          S('team', 'oe', 'goed', 'oo', 'oe is oo, as in food', ex('moe', 'tired')),
          S('team', 'eu', 'leuk', 'eu', 'eu is a new sound: say ay, then round your lips as if for oh', ex('deur', 'door')),
          S('team', 'ij', 'mijn', 'ey', 'ij is one sound, between ay and eye. Ei is said exactly the same', ex('trein', 'train'), { also: ['ei'] }),
          S('team', 'ui', 'huis', 'uy', 'ui is the famous Dutch sound: start to say house, but round your lips and push the sound forward', ex('uit', 'out')),
          S('team', 'ou', 'oud', 'ow', 'ou is ow, as in cow. Au is said exactly the same', ex('blauw', 'blue'), { also: ['au'] }),
        ],
      },
      {
        key: 'consonants', title: 'Sounds 4 · g, sch, w, j, r',
        items: [
          S('consonant', 'g', 'graag', 'kh', 'g is a scrape at the back of the throat, like the ch in Scottish loch. Ch is said the same. In the south it is softer', ex('acht', 'eight'), { also: ['ch'] }),
          S('consonant', 'sch', 'school', 'skh', 'sch is s, then the throaty g: s-khohl', ex('schip', 'ship')),
          S('consonant', 'w', 'water', 'w', 'w is between w and v: the top teeth lightly touch the bottom lip', ex('wat', 'what')),
          S('consonant', 'v', 'vier', 'v', 'v is a soft v, so soft that many people say f', ex('vrouw', 'woman')),
          S('consonant', 'j', 'ja', 'y', 'j is y, as in yes', ex('jaar', 'year')),
          S('consonant', 'r', 'rood', 'r', 'r is rolled with the tongue or made in the throat: both are fine. At the end of a word it is often soft, a little like American r', ex('groen', 'green')),
        ],
      },
      {
        key: 'endings', title: 'Sounds 5 · Endings',
        items: [
          S('ending', '-en', 'lopen', 'uh', 'at the end of a word, e n is just a soft uh: most people do not say the n', ex('eten', 'to eat; food'), { end: true }),
          S('ending', '-d', 'goed', 't', 'd at the end of a word is said t', ex('brood', 'bread'), { end: true }),
          S('ending', '-ig', 'twintig', 'uhkh', 'i g at the end of a word is a soft uh and the throaty g', ex('gezellig', 'cosy'), { end: true }),
          S('ending', '-lijk', 'natuurlijk', 'luhk', 'l i j k at the end of a word is a quick luhk, not leyk', ex('eindelijk', 'finally'), { end: true }),
          S('ending', '-tje', 'biertje', 'tyuh', 't j e makes things little and friendly. It is said tyuh', ex('beetje', 'a little bit'), { end: true }),
        ],
      },
    ],
  };

  // The pronunciation guide comes from the spelling (app/lang.js: romanize).
  for (const g of window.LETTERS.groups) for (const it of g.items) {
    it.rom = it.rom || window.LANG.romanize(it.name);
    if (it.example && !it.example.rom) it.example.rom = window.LANG.romanize(it.example.th);
  }
})();
