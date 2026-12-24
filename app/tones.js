// Dutch has no tones, so the engine's tone tools (from the Thai course) stay switched off: check()
// never finds a tone. What is used here is SOUNDS, the pairs for Listen › Tricky sounds: words that
// differ in one sound an English speaker easily mixes up, and KINDS, their labels on the Listen page.
//   { key, kind, title, words: [[Dutch, pronunciation, meaning], ...] }  (pronunciation made from the
//   spelling, app/lang.js)
// Every pair should be checked by a native speaker (docs/REVIEW.md).
(function () {
  const LANG = typeof window !== 'undefined' && window.LANG ? window.LANG : require('./lang.js');
  const W = (th, en) => [th, LANG.romanize(th), en];
  const SOUNDS = [
    { key: 'long-1', kind: 'long', title: 'short a or long aa', words: [W('man', 'man'), W('maan', 'moon')] },
    { key: 'long-2', kind: 'long', title: 'short o or long oo', words: [W('zon', 'sun'), W('zoon', 'son')] },
    { key: 'long-3', kind: 'long', title: 'short e or long ee', words: [W('pen', 'pen'), W('peen', 'carrot')] },
    { key: 'long-4', kind: 'long', title: 'short i or ie', words: [W('vis', 'fish'), W('vies', 'dirty')] },
    { key: 'round-1', kind: 'round', title: 'oe or uu', words: [W('boer', 'farmer'), W('buur', 'neighbour')] },
    { key: 'round-2', kind: 'round', title: 'eu or uu', words: [W('deur', 'door'), W('duur', 'expensive')] },
    { key: 'round-3', kind: 'round', title: 'eu or oo', words: [W('keus', 'choice'), W('koos', 'chose')] },
    { key: 'ui-1', kind: 'ui', title: 'ui or ou', words: [W('huid', 'skin'), W('hout', 'wood')] },
    { key: 'ui-2', kind: 'ui', title: 'ui or ij', words: [W('buit', 'loot'), W('bijt', 'bites')] },
    { key: 'ui-3', kind: 'ui', title: 'ij or ee', words: [W('wijn', 'wine'), W('ween', 'weep!')] },
    { key: 'g-1', kind: 'g', title: 'g or h', words: [W('goed', 'good'), W('hoed', 'hat')] },
    { key: 'g-2', kind: 'g', title: 'g or h', words: [W('gaan', 'to go'), W('haan', 'rooster')] },
  ];
  const KINDS = { long: 'Short or long', round: 'oe, uu, eu', ui: 'ui, ou, ij', g: 'The throaty g' };
  const api = {
    check: () => null,
    CONTRASTS: [], SOUNDS, KINDS,
    CHART: { rows: {}, cols: [] },
    SIGN_NAMES: {}, CLASS_NAMES: {}, MARK_NAMES: {},
  };
  if (typeof window !== 'undefined') window.TONES = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
