// Songs for the Song tab. Only songs whose words are free to use: traditional Dutch songs (public
// domain) and a Bible verse from the old States Bible. (A modern song needs its writer's permission;
// one without it can still be "words only", with sections: [], teaching its vocabulary while the lyrics
// are read at the source.)
//   sections: lines of th (Dutch; spaces mark the pieces used for reverse building), en (meaning),
//             gloss: [English, Dutch] pairs in English order, so the meaning lights up word by word.
//             rom is left out: it is made from the spelling (app/lang.js: romanize).
//   words: key vocabulary, taught at the start of the song lesson (also added to Words as a unit)
//   source, sourceLabel: where to hear it sung
// Traditional songs are sung with small differences from place to place; these are common versions.
// node tools/check_course.js checks these too. Every line should be checked by a native speaker.
const yt = q => 'https://www.youtube.com/results?search_query=' + encodeURIComponent(q);
const Ln = (th, en, gloss) => ({ th, en, gloss });
window.SONGS = [
  {
    id: 'vader-jacob',
    title: 'Vader Jacob',
    titleEn: 'Father Jacob',
    artist: 'Traditional · a children\'s round',
    source: yt('Vader Jacob kinderliedje'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'You already know the tune: Frère Jacques, Are you sleeping, Brother John? This is how Dutch children sing it. The easiest place to start. Gij is an old word for you.',
    sections: [
      { name: 'Song', lines: [
        Ln('Vader Jacob, Vader Jacob', 'Father Jacob, Father Jacob', [['Father', 'Vader'], ['Jacob', 'Jacob']]),
        Ln('slaapt gij nog? slaapt gij nog?', 'are you still sleeping? are you still sleeping?', [['are', 'slaapt'], ['you', 'gij'], ['still', 'nog'], ['sleeping', 'slaapt']]),
        Ln('alle klokken luiden, alle klokken luiden', 'all the bells are ringing, all the bells are ringing', [['all', 'alle'], ['bells', 'klokken'], ['ringing', 'luiden']]),
        Ln('bim, bam, bom, bim, bam, bom', 'ding, dang, dong', [['ding', 'bim'], ['dang', 'bam'], ['dong', 'bom']]),
      ] },
    ],
    words: [
      { id: 'song-slaapt', en: 'are you still sleeping?', th: 'slaap je nog?' },
      { id: 'song-klokken', en: 'the bells', th: 'de klokken' },
      { id: 'song-alle', en: 'all', th: 'alle' },
    ],
  },
  {
    id: 'slaap-kindje',
    title: 'slaap, kindje, slaap',
    titleEn: 'Sleep, Little Child, Sleep',
    artist: 'Traditional lullaby',
    source: yt('Slaap kindje slaap liedje'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'The lullaby Dutch parents have sung for centuries: outside walks a sheep with little white feet. Listen for the long aa: slaap, schaap.',
    sections: [
      { name: 'Song', lines: [
        Ln('slaap, kindje, slaap', 'sleep, little child, sleep', [['sleep', 'slaap'], ['little child', 'kindje']]),
        Ln('daar buiten loopt een schaap', 'there outside walks a sheep', [['there', 'daar'], ['outside', 'buiten'], ['walks', 'loopt'], ['a', 'een'], ['sheep', 'schaap']]),
        Ln('een schaap met witte voetjes', 'a sheep with little white feet', [['a', 'een'], ['sheep', 'schaap'], ['with', 'met'], ['little', 'voetjes'], ['white', 'witte'], ['feet', 'voetjes']]),
        Ln('die drinkt zijn melk zo zoetjes', 'who drinks its milk so sweetly', [['who', 'die'], ['drinks', 'drinkt'], ['its', 'zijn'], ['milk', 'melk'], ['so', 'zo'], ['sweetly', 'zoetjes']]),
      ] },
    ],
    words: [
      { id: 'song-kindje', en: 'the little child, the baby', th: 'het kindje' },
      { id: 'song-buiten', en: 'outside', th: 'buiten' },
      { id: 'song-schaap', en: 'the sheep', th: 'het schaap' },
      { id: 'song-wit', en: 'white', th: 'wit' },
    ],
  },
  {
    id: 'alle-eendjes',
    title: 'alle eendjes zwemmen in het water',
    titleEn: 'All the Little Ducks',
    artist: 'Traditional · children\'s song',
    source: yt('Alle eendjes zwemmen in het water kinderliedje'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'All the little ducks swim in the water. The rest is just for the fun of singing it, like tra-la-la, and it is a fine tongue workout.',
    sections: [
      { name: 'Song', lines: [
        Ln('alle eendjes zwemmen in het water', 'all the little ducks swim in the water', [['all', 'alle'], ['little ducks', 'eendjes'], ['swim', 'zwemmen'], ['in', 'in'], ['the', 'het'], ['water', 'water']]),
        Ln('falderalderiere, falderalderare', 'tra-la-la, tra-la-la', [['tra-la-la', 'falderalderiere']]),
        Ln('alle eendjes zwemmen in het water', 'all the little ducks swim in the water', [['all', 'alle'], ['little ducks', 'eendjes'], ['swim', 'zwemmen'], ['in', 'in'], ['the', 'het'], ['water', 'water']]),
      ] },
    ],
    words: [
      { id: 'song-eend', en: 'the duck', th: 'de eend' },
      { id: 'song-eendjes', en: 'the little ducks', th: 'de eendjes' },
      { id: 'song-zwemmen', en: 'to swim', th: 'zwemmen' },
    ],
  },
  {
    id: 'stoomboot',
    title: 'zie ginds komt de stoomboot',
    titleEn: 'See, There Comes the Steamboat',
    artist: 'Traditional Sinterklaas song · 19th century',
    source: yt('Zie ginds komt de stoomboot Sinterklaaslied'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Every November Saint Nicholas arrives by steamboat from Spain, with his horse on deck, and the whole country sings this.',
    sections: [
      { name: 'Verse', lines: [
        Ln('zie ginds komt de stoomboot uit Spanje weer aan', 'see, there comes the steamboat from Spain again', [['see', 'zie'], ['there', 'ginds'], ['comes', 'komt'], ['the', 'de'], ['steamboat', 'stoomboot'], ['from', 'uit'], ['Spain', 'Spanje'], ['again', 'weer']]),
        Ln('hij brengt ons Sint Nicolaas, ik zie hem al staan', 'it brings us Saint Nicholas, I see him standing already', [['it', 'hij'], ['brings', 'brengt'], ['us', 'ons'], ['Saint', 'Sint'], ['Nicholas', 'Nicolaas'], ['I', 'ik'], ['see', 'zie'], ['him', 'hem'], ['standing', 'staan'], ['already', 'al']]),
        Ln('hoe huppelt zijn paardje het dek op en neer', 'how his little horse hops up and down the deck', [['how', 'hoe'], ['his', 'zijn'], ['little horse', 'paardje'], ['hops', 'huppelt'], ['up', 'op'], ['and', 'en'], ['down', 'neer'], ['the', 'het'], ['deck', 'dek']]),
        Ln('hoe waaien de wimpels al heen en al weer', 'how the streamers flutter to and fro', [['how', 'hoe'], ['the', 'de'], ['streamers', 'wimpels'], ['flutter', 'waaien'], ['to', 'heen'], ['and', 'en'], ['fro', 'weer']]),
      ] },
    ],
    words: [
      { id: 'song-stoomboot', en: 'the steamboat', th: 'de stoomboot' },
      { id: 'song-paard', en: 'the horse', th: 'het paard' },
      { id: 'song-op-neer', en: 'up and down', th: 'op en neer' },
      { id: 'song-heen-weer', en: 'to and fro, back and forth', th: 'heen en weer' },
    ],
  },
  {
    id: 'psalm-23',
    title: 'de Heer is mijn herder',
    titleEn: 'The Lord Is My Shepherd',
    artist: 'Psalm 23 · after the States Bible, 1637',
    source: yt('De Heer is mijn herder psalm 23 lied'),
    sourceLabel: 'Hear it sung on YouTube',
    video: '',
    about: 'Psalm 23:1: the Lord is my shepherd, I shall not want, in the words of the old Dutch States Bible.',
    sections: [
      { name: 'Song', lines: [
        Ln('de Heer is mijn herder', 'the Lord is my shepherd', [['the', 'de'], ['Lord', 'Heer'], ['is', 'is'], ['my', 'mijn'], ['shepherd', 'herder']]),
        Ln('mij zal niets ontbreken', 'I shall lack nothing', [['I', 'mij'], ['shall', 'zal'], ['lack', 'ontbreken'], ['nothing', 'niets']]),
      ] },
    ],
    words: [
      { id: 'song-heer', en: 'the Lord', th: 'de Heer' },
      { id: 'song-herder', en: 'the shepherd', th: 'de herder' },
      { id: 'song-niets', en: 'nothing', th: 'niets' },
    ],
  },
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize).
for (const song of window.SONGS) {
  for (const sec of song.sections) for (const l of sec.lines) if (!l.rom) l.rom = window.LANG.romanize(l.th);
  for (const w of [...song.words, ...(song.more || [])]) if (!w.rom) w.rom = window.LANG.romanize(w.th);
}

// Each song's words become a Words unit (key words first), so they get spaced repetition like everything else.
for (const song of window.SONGS) {
  song.more = song.more || [];
  window.COURSE.units.push({ key: `song-${song.id}`, title: `Song · ${song.titleEn}`, items: [...song.words, ...song.more], song: song.id });
}
