// Where words come from, shown when a word is tapped in the follow-along text (dotted underline).
//   en:    what the whole word means (the meaning to learn)
//   parts: the pieces it is built from: [Dutch, pronunciation (null: made from the spelling), meaning of the piece]
//   note:  optional; the story behind it, or other words built the same way
// Dutch loves to build long words out of short ones, so many entries are simply their pieces.
window.ETYMOLOGY = {
  'alsjeblieft': { en: 'please; here you are', parts: [['als', null, 'if'], ['je', null, 'you'], ['blieft', null, 'pleases (old)']], note: 'If it pleases you. English please has the same story.' },
  'alstublieft': { en: 'please; here you are (polite)', parts: [['als', null, 'if'], ['het', null, 'it'], ['u', null, 'you (polite)'], ['blieft', null, 'pleases (old)']] },
  'welterusten': { en: 'good night, sleep well', parts: [['wel', null, 'well'], ['te', null, 'to'], ['rusten', null, 'rest']], note: 'Rest well.' },
  'ziekenhuis': { en: 'hospital', parts: [['zieken', null, 'sick people'], ['huis', null, 'house']], note: 'House of the sick.' },
  'hoofdpijn': { en: 'headache', parts: [['hoofd', null, 'head'], ['pijn', null, 'pain']], note: 'Buikpijn is belly pain, a stomach ache; keelpijn, throat pain.' },
  'buikpijn': { en: 'stomach ache', parts: [['buik', null, 'belly'], ['pijn', null, 'pain']] },
  'fietspad': { en: 'bike path', parts: [['fiets', null, 'bicycle'], ['pad', null, 'path']], note: 'A voetpad is a path for feet.' },
  'fietsslot': { en: 'bike lock', parts: [['fiets', null, 'bicycle'], ['slot', null, 'lock']], note: 'Slot is a lock, and also a castle.' },
  'luchthaven': { en: 'airport', parts: [['lucht', null, 'air'], ['haven', null, 'harbour, port']], note: 'An air harbour: air port, piece by piece.' },
  'appeltaart': { en: 'apple pie', parts: [['appel', null, 'apple'], ['taart', null, 'cake, pie']] },
  'slagroom': { en: 'whipped cream', parts: [['slag', null, 'beating'], ['room', null, 'cream']], note: 'Room is cream; the room you sleep in is kamer.' },
  'aardappels': { en: 'potatoes', parts: [['aard', null, 'earth'], ['appels', null, 'apples']], note: 'Earth apples, just like French pommes de terre.' },
  'wachtwoord': { en: 'password', parts: [['wacht', null, 'guard, watch'], ['woord', null, 'word']], note: 'The word you tell the guard.' },
  'verjaardag': { en: 'birthday', parts: [['ver', null, '(change)'], ['jaar', null, 'year'], ['dag', null, 'day']], note: 'The day your year changes.' },
  'Koningsdag': { en: "King's Day", parts: [['konings', null, "king's"], ['dag', null, 'day']] },
  'lievelingseten': { en: 'favourite food', parts: [['lievelings', null, 'favourite (from lief, dear)'], ['eten', null, 'food']], note: 'Lieveling is darling. Put it in front of any word: lievelingskleur, favourite colour.' },
  'Nederland': { en: 'the Netherlands', parts: [['neder', null, 'low'], ['land', null, 'land']], note: 'The low land: about a quarter of it lies below sea level.' },
  'goedkoop': { en: 'cheap', parts: [['goed', null, 'good'], ['koop', null, 'buy']], note: 'A good buy. English cheap comes from the same old word as koop.' },
  'natuurlijk': { en: 'of course, naturally', parts: [['natuur', null, 'nature'], ['-lijk', 'luhk', '-ly']], note: 'Naturally.' },
  'supermarkt': { en: 'supermarket', parts: [['super', null, 'super'], ['markt', null, 'market']] },
  'stoomboot': { en: 'steamboat', parts: [['stoom', null, 'steam'], ['boot', null, 'boat']] },
  'thuis': { en: 'at home', parts: [['te', null, 'at'], ['huis', null, 'house']], note: 'Te huis, at house, grown together.' },
  'kletsnat': { en: 'soaking wet', parts: [['klets', null, 'splash'], ['nat', null, 'wet']], note: 'Dutch makes a word stronger with a picture in front: ijskoud, ice cold; doodmoe, dead tired.' },
  'uitchecken': { en: 'to check out', parts: [['uit', null, 'out'], ['checken', null, 'to check']], note: 'The pieces come apart: ik check uit, I check out.' },
  'portemonnee': { en: 'wallet', parts: [['porte', 'port', 'carries (French)'], ['monnaie', 'mo-NAY', 'money (French)']], note: 'Borrowed from French: it carries the money.' },
  'bioscoop': { en: 'cinema', parts: [['bio', 'BEE-oh', 'life (Greek)'], ['scoop', null, 'viewer (Greek)']], note: 'An early name for the film projector: it shows life.' },
};

// Word patterns: Dutch is one of the closest sisters English has. Many words differ by one regular
// sound change: learn the change and you can guess the word.
window.ROOTS = [
  { root: 'd = th', en: 'English th', note: 'Where English has th, Dutch often has d.', words: [['dat', null, 'that'], ['drie', null, 'three'], ['denk', null, 'think'], ['dank', null, 'thank'], ['bad', null, 'bath']] },
  { root: 'ui = ou', en: 'English ou', note: 'Where English has ou, Dutch often has ui.', words: [['huis', null, 'house'], ['uit', null, 'out'], ['muis', null, 'mouse'], ['bruin', null, 'brown'], ['duizend', null, 'thousand']] },
  { root: 'ij = i', en: 'English long i', note: 'Where English says eye, Dutch often has ij.', words: [['mijn', null, 'my, mine'], ['tijd', null, 'time (tide)'], ['wijn', null, 'wine'], ['rijst', null, 'rice'], ['ijs', null, 'ice']] },
  { root: 'ch = gh', en: 'English gh', note: 'English still writes gh where Dutch still says it.', words: [['acht', null, 'eight'], ['nacht', null, 'night'], ['licht', null, 'light'], ['dochter', null, 'daughter'], ['lachen', null, 'to laugh']] },
  { root: 'sch = sh', en: 'English sh', words: [['schip', null, 'ship'], ['schaap', null, 'sheep'], ['schijnt', null, 'shines'], ['school', null, 'school'], ['schouder', null, 'shoulder']] },
  { root: 'g = y', en: 'English y', note: 'Where English has y, Dutch often kept the g.', words: [['gisteren', null, 'yesterday'], ['dag', null, 'day'], ['weg', null, 'way, road'], ['regen', null, 'rain'], ['zeggen', null, 'to say']] },
  { root: 'oe = oo', en: 'English oo', words: [['goed', null, 'good'], ['boek', null, 'book'], ['voet', null, 'foot'], ['koel', null, 'cool'], ['bloed', null, 'blood']] },
  { root: 'v = f', en: 'English f', note: 'Many Dutch v words are English f words.', words: [['vader', null, 'father'], ['vier', null, 'four'], ['vis', null, 'fish'], ['vol', null, 'full'], ['vergeten', null, 'to forget']] },
  { root: '-tje, -je', en: 'little', note: 'Makes anything small and friendly. These words are always het.', words: [['biertje', null, 'a beer'], ['broodje', null, 'a roll, a sandwich'], ['kaartje', null, 'a ticket (little card)'], ['beetje', null, 'a little bit (little bite)'], ['meisje', 'MEY-shuh', 'girl (little maid)']] },
  { root: '-ing', en: 'English -ing, -ion', note: 'Words ending in -ing like these are always de.', words: [['rekening', null, 'bill'], ['reservering', null, 'reservation'], ['vertraging', null, 'delay'], ['verdieping', null, 'floor, storey'], ['woning', null, 'home, dwelling']] },
];

// The pronunciation guide comes from the spelling (app/lang.js: romanize).
for (const e of Object.values(window.ETYMOLOGY)) for (const p of e.parts) if (!p[1]) p[1] = window.LANG.romanize(p[0].replace(/^-|-$/g, ''));
for (const r of window.ROOTS) for (const w of r.words) if (!w[1]) w[1] = window.LANG.romanize(w[0]);
