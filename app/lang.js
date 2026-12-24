// The language this app teaches. Everything the engine (app.js) needs to know about Dutch is here.
(function () {
  // ---- The pronunciation guide, made from the spelling --------------------------------------------
  // Dutch spelling is regular, so the guide is worked out from it: syllables split by hyphens, the
  // stressed syllable of a longer word in CAPITALS (WAA-tuhr).
  //   short vowels (closed syllable):  a = ah, e = e, i = i, o = o, u = uh
  //   long vowels (doubled, or a single one ending its syllable): aa = aa, ee = ay, oo = oh, uu = ew
  //   ie = ee, oe = oo, eu = eu, ui = uy, ij and ei = ey, ou and au = ow, an unstressed e = uh
  //   g and ch = kh, sch = skh, j = y, final b and d = p and t, -en = uh, -ig = uhkh, -lijk = luhk
  // Words the rules get wrong are in EXCEPT (the whole guide for the word).
  const EXCEPT = {
    een: 'uhn', 'één': 'ayn', de: 'duh', het: 'hut', je: 'yuh', we: 'wuh', ze: 'zuh', me: 'muh', te: 'tuh', er: 'uhr',
    u: 'ew', nu: 'new', 'hè': 'heh', 'oké': 'oh-KAY', sorry: 'SOR-ee', hallo: 'hah-LOH', hoi: 'hoy', doei: 'dooy',
    euro: 'EU-roh', sam: 'sem', robin: 'ROB-in', emma: 'EM-ah', daan: 'daan', amsterdam: 'ahm-stuhr-DAHM', utrecht: 'EW-trekht',
    rotterdam: 'rot-uhr-DAHM', groningen: 'KHROH-ning-uh', maastricht: 'maa-STRIKHT', haag: 'haakh', amerika: 'aa-MAY-ree-kaa',
    amerikaan: 'aa-may-ree-KAAN', amerikaanse: 'aa-may-ree-KAAN-suh', nederland: 'NAY-duhr-lahnt', nederlands: 'NAY-duhr-lahnts',
    nederlander: 'NAY-duhr-lahn-duhr', nederlandse: 'NAY-duhr-lahnt-suh', 'belgië': 'BEL-khee-uh', engels: 'ENG-uhls',
    alsjeblieft: 'ahl-shuh-BLEEFT', alstublieft: 'ahl-stew-BLEEFT', welterusten: 'wel-tuh-RUHS-tuh',
    goedemorgen: 'khoo-duh-MOR-khuh', goedemiddag: 'khoo-duh-MI-dahkh', goedenavond: 'khoo-duh-NAA-vont',
    vanavond: 'vahn-AA-vont', vandaag: 'vahn-DAAKH', vandaan: 'vahn-DAAN', waarvandaan: 'waar-vahn-DAAN', waarheen: 'waar-HAYN',
    waarom: 'waa-ROM', wanneer: 'wah-NAYR', hoeveel: 'hoo-VAYL', naartoe: 'naar-TOO', natuurlijk: 'naa-TEWR-luhk',
    probleem: 'proh-BLAYM', koffie: 'KO-fee', wifi: 'WEE-fee', apart: 'ah-PAHRT', contant: 'kon-TAHNT', middag: 'MI-dahkh', bidden: 'BI-duh', goedkoop: 'khoot-KOHP', terug: 'tuh-RUHKH', probeer: 'proh-BAYR', broodje: 'BROH-tyuh', suiker: 'SUY-kuhr', mayonaise: 'maa-yoh-NE-zuh',
    patat: 'pah-TAHT', vegetarisch: 'vay-khuh-TAA-rees', smakelijk: 'SMAA-kuh-luhk', aardappels: 'AART-ah-puhls',
    station: 'staa-SHON', toilet: 'twah-LET', supermarkt: 'SEW-puhr-mahrkt', rechtdoor: 'rekht-DOHR', dichtbij: 'dikht-BEY',
    achterop: 'ahkh-tuhr-OP', retour: 'ruh-TOOR', enkele: 'ENG-kuh-luh', tram: 'trem', vertraging: 'vuhr-TRAA-khing',
    paspoort: 'PAHS-pohrt', bagage: 'baa-KHAA-zhuh', vakantie: 'vaa-KAHN-see', reservering: 'ray-zuhr-VAY-ring',
    inbegrepen: 'IN-buh-khray-puh', wachtwoord: 'WAHKHT-wohrt', douche: 'doosh', verdieping: 'vuhr-DEE-ping', student: 'stew-DENT',
    studente: 'stew-DEN-tuh', lerares: 'lay-raa-RES', familie: 'faa-MEE-lee', vriendin: 'vreen-DIN', muziek: 'mew-ZEEK',
    "hobby's": 'HO-bees', weekend: 'WEE-kent', bioscoop: 'bee-os-KOHP', idee: 'ee-DAY', gezellig: 'khuh-ZEL-uhkh',
    paraplu: 'paa-raa-PLEW', verdrietig: 'vuhr-DREE-tuhkh', zenuwachtig: 'ZAY-new-ahkh-tuhkh', apotheek: 'aa-poh-TAYK',
    allergisch: 'ah-LER-khees', gezondheid: 'khuh-ZONT-heyt', ergens: 'ER-khuhns', berichtje: 'buh-RIKH-tyuh', app: 'ep',
    batterij: 'bah-tuh-REY', gefeliciteerd: 'khuh-fay-lee-see-TAYRT', koningsdag: 'KOH-nings-dahkh', sinterklaas: 'sin-tuhr-KLAAS',
    vrolijk: 'VROH-luhk', kerstfeest: 'KERST-fayst', gelukkig: 'khuh-LUH-kuhkh', nieuwjaar: 'neew-YAAR', cadeautje: 'kaa-DOH-tyuh',
    plezier: 'pluh-ZEER', succes: 'suhk-SES', bijbel: 'BEY-buhl', jezus: 'YAY-zuhs', amen: 'AA-muhn', geweldig: 'khuh-WEL-duhkh',
    precies: 'pruh-SEES', misschien: 'mis-KHEEN', centrum: 'SEN-truhm', museum: 'mew-ZAY-uhm', restaurant: 'res-toh-RAHNT',
    portemonnee: 'por-tuh-mo-NAY', politie: 'poh-LEET-see', kapot: 'kaa-POT', interessant: 'in-tuh-ruh-SAHNT',
    lievelingseten: 'LEE-vuh-lings-ay-tuh', normaal: 'nor-MAAL', film: 'film', thuis: 'tuys', thuisgekomen: 'TUYS-khuh-koh-muh',
    thuisgebleven: 'TUYS-khuh-blay-vuh', geleden: 'khuh-LAY-duh', binnenkort: 'bin-uh-KORT', bezoeken: 'buh-ZOO-kuh',
    omdat: 'om-DAHT', gelijk: 'khuh-LEYK', eindelijk: 'EYN-duh-luhk', plotseling: 'PLOT-suh-ling', altijd: 'AHL-teyt',
    daarna: 'daar-NAA', uitrusten: 'UYT-ruhs-tuh', uitchecken: 'UYT-chek-uh', checken: 'CHEK-uh', afrekenen: 'AHF-ray-kuh-nuh',
    overstappen: 'OH-vuhr-stah-puh', neerzetten: 'NAYR-ze-tuh', herhalen: 'her-HAA-luh', binnenkomen: 'BIN-uh-koh-muh',
    luchthaven: 'LUHKHT-haa-vuh', langzamer: 'LAHNG-zaa-muhr', eenentwintig: 'AYN-en-twin-tuhkh', twintig: 'TWIN-tuhkh', dertig: 'DER-tuhkh',
    begrijp: 'buh-KHREYP', begint: 'buh-KHINT', beetje: 'BAY-tyuh', beter: 'BAY-tuhr', geen: 'khayn', geven: 'KHAY-vuh', wc: 'way-SAY',
    maandag: 'MAAN-dahkh', dinsdag: 'DINS-dahkh', woensdag: 'WOONS-dahkh', donderdag: 'DON-duhr-dahkh', vrijdag: 'VREY-dahkh',
    zaterdag: 'ZAA-tuhr-dahkh', zondag: 'ZON-dahkh', vader: 'VAA-duhr', jacob: 'YAA-kop', herder: 'HER-duhr', heere: 'HAY-ruh', heer: 'hayr',
    minuten: 'mee-NEW-tuh', seconde: 'suh-KON-duh', dichterbij: 'dikh-tuhr-BEY', beterschap: 'BAY-tuhr-skhahp', verjaardag: 'vuhr-YAAR-dahkh',
    verkeerd: 'vuhr-KAYRT', tasje: 'TAH-shuh', falderalderiere: 'fahl-duhr-ahl-duh-REE-ruh', falderalderare: 'fahl-duhr-ahl-duh-RAA-ruh',
    stoomboot: 'STOHM-boht', sint: 'sint', nicolaas: 'nee-koh-LAAS', spanje: 'SPAHN-yuh', huppelt: 'HUH-puhlt', ontbreken: 'ont-BRAY-kuh',
    alleen: 'ah-LAYN', garage: 'khaa-RAA-zhuh', fietsslot: 'FEETS-slot', slagroom: 'SLAHKH-rohm', oma: 'OH-maa', opa: 'OH-paa',
    ouders: 'OW-duhrs', reis: 'reys', hoofdpijn: 'HOHFT-peyn', ontbijt: 'ont-BEYT', kletsnat: 'klets-NAHT', chocola: 'shoh-koh-LAA',
    interessante: 'in-tuh-ruh-SAHN-tuh', 'ideeën': 'ee-DAY-uh', vergeet: 'vuhr-KHAYT', niets: 'neets', o: 'oh', bijna: 'BEY-naa',
    koken: 'KOH-kuh', open: 'OH-puh', smaakt: 'smaakt', welkom: 'WEL-kom', aangenaam: 'AAN-khuh-naam', ja: 'yaa', heeft: 'hayft', bent: 'bent',
  };
  const PREFIX = /^(be|ge|ver|ont)(?=[bcdfghjklmnpqrstvwxz]{1,3}[aeiouy])/;
  const PREFIX_SAY = { be: 'buh', ge: 'khuh', ver: 'vuhr', ont: 'ont' };
  // Consonants that go to the next syllable together.
  const ONSETS = ['schr', 'sch', 'bl', 'br', 'dr', 'fl', 'fr', 'gr', 'gl', 'kl', 'kr', 'kn', 'pl', 'pr', 'tr', 'tw', 'vr', 'vl', 'zw', 'kw', 'wr', 'str'];
  const PIECES = ['aai', 'ooi', 'oei', 'eeuw', 'ieuw', 'ouw', 'auw', 'uw', 'sch', 'aa', 'ee', 'oo', 'uu', 'ie', 'oe', 'eu', 'ui', 'ij', 'ei', 'ou', 'au',
    'ch', 'ng', 'nk', 'ck', 'sj', 'tj', 'th', 'dt', 'bb', 'cc', 'dd', 'ff', 'gg', 'kk', 'll', 'mm', 'nn', 'pp', 'rr', 'ss', 'tt', 'vv', 'zz']
    .sort((a, b) => b.length - a.length);
  const isV = x => /^[aeiouyéèëêïöü]/.test(x) && x !== 'y';
  const SHORT = { a: 'ah', e: 'e', i: 'i', o: 'o', u: 'uh', 'é': 'ay', 'è': 'e', 'ë': 'uh', 'ê': 'e', 'ï': 'ee' };
  const LONG = { a: 'aa', e: 'ay', i: 'ee', o: 'oh', u: 'ew', 'é': 'ay', 'è': 'e', 'ë': 'uh', 'ê': 'e', 'ï': 'ee' };
  const TEAM = { aai: 'aay', ooi: 'ohy', oei: 'ooy', eeuw: 'ayw', ieuw: 'eew', ouw: 'ow', auw: 'ow', uw: 'ew', aa: 'aa', ee: 'ay', oo: 'oh', uu: 'ew',
    ie: 'ee', oe: 'oo', eu: 'eu', ui: 'uy', ij: 'ey', ei: 'ey', ou: 'ow', au: 'ow' };
  const CONS = { sch: 'skh', ch: 'kh', g: 'kh', gg: 'kh', ng: 'ng', nk: 'nk', ck: 'k', sj: 'sh', tj: 'ty', th: 't', dt: 't', j: 'y', c: 'k', x: 'ks', q: 'k',
    bb: 'b', cc: 'k', dd: 'd', ff: 'f', kk: 'k', ll: 'l', mm: 'm', nn: 'n', pp: 'p', rr: 'r', ss: 's', tt: 't', vv: 'v', zz: 'z' };

  function guideWord(w0, inner) {
    const w = w0.toLowerCase().replace(/[’]/g, "'");
    if (EXCEPT[w]) return EXCEPT[w];
    const pm = !inner && w.match(PREFIX);
    if (pm) {
      const rest = guideWord(w.slice(pm[1].length), true);
      return PREFIX_SAY[pm[1]] + '-' + (rest.includes('-') ? rest : rest.toUpperCase());
    }
    // 1. The sounds: spellings of several letters first.
    const u = [];
    for (let i = 0; i < w.length;) {
      if (w[i] === "'") { i++; continue; }
      const m = PIECES.find(x => w.startsWith(x, i) && !(x === 'uw' && isV(w[i + 2] || '')));
      u.push(m || w[i]); i += (m || w[i]).length;
    }
    // 2. Syllables: one consonant starts the next one; of several, the longest group that can start one.
    const syl = []; let cur = [];
    for (let k = 0; k < u.length; k++) {
      cur.push(u[k]);
      if (!isV(u[k])) continue;
      let j = k + 1; const cons = [];
      while (j < u.length && !isV(u[j])) cons.push(u[j++]);
      if (j >= u.length) { cur.push(...cons); syl.push(cur); cur = []; break; }
      let keep = cons.length <= 1 ? 0 : cons.length - 1;
      if (cons.length === 1 && (cons[0] === 'ng' || cons[0] === 'nk' || cons[0] === 'ck' || (cons[0].length === 2 && cons[0][0] === cons[0][1]))) keep = 1;
      if (cons.length === 1 && cons[0] === 'ch') keep = 1;
      for (let n = cons.length; n >= 2; n--) if (ONSETS.includes(cons.slice(-n).join(''))) { keep = cons.length - n; break; }
      cur.push(...cons.slice(0, keep)); syl.push(cur); cur = cons.slice(keep); k = j - 1;
    }
    if (cur.length) { if (syl.length) syl[syl.length - 1].push(...cur); else syl.push(cur); }
    // 3. Each syllable to the guide; the first one is stressed.
    const out = syl.map((s, si) => {
      const last = si === syl.length - 1, many = syl.length > 1, vi = s.findIndex(isV), str = s.join('');
      if (many && si > 0) {
        const on = s.slice(0, Math.max(vi, 0)).map(x => CONS[x] ?? x).join('');
        if (last && /[^aeiou]?en$/.test(str) && s[vi] === 'e') return on + 'uh';          // -en: the n is not said
        if (last && s.slice(vi).join('') === 'ig') return on + 'uhkh';
        if (s.slice(vi).join('') === 'ijk') return on + 'uhk';
        if (last && str.endsWith('isch')) return on + 'ees';
      }
      let r = '';
      s.forEach((x, xi) => {
        if (xi === vi) {
          if (TEAM[x]) { r += TEAM[x]; return; }
          const open = xi === s.length - 1;
          if (x === 'e' && many && si > 0) { r += 'uh'; return; }
          r += (open ? LONG : SHORT)[x] ?? x; return;
        }
        let c = CONS[x] ?? x;
        if (x === 'c' && /^[eiy]/.test(s[xi + 1] || '')) c = 's';
        if (x === 'w' && s[xi + 1] === 'r') c = 'v';
        if (xi > vi && (x === 'd' || x === 'dd')) c = 't';
        if (xi > vi && x === 'b') c = 'p';
        if (xi > vi && x === 'y') c = 'ee';
        r += c;
      });
      return si === 0 && many ? r.toUpperCase() : r;
    });
    return out.join('-');
  }

  const TEAMS = ['aai', 'ooi', 'oei', 'aa', 'ee', 'oo', 'uu', 'ie', 'oe', 'eu', 'ui', 'ij', 'ei', 'ou', 'au'];
  const api = {
    code: 'nl',
    bcp47: 'nl-NL',           // browser speech and speech recognition
    name: 'Dutch',
    dir: 'ltr',
    // The two people in every conversation (the voices are Microsoft's Maarten and Colette, from the
    // Netherlands; the app calls them Daan and Emma).
    speakers: { male: 'Daan', female: 'Emma' },
    testPhrase: 'hallo, hoe gaat het?',
    // Anything that is not part of a word: accented letters stay, and so does the apostrophe (hobby's).
    notLetters: /[^A-Za-zÀ-ÖØ-öø-ÿ'’]/g,
    // A word, for counting words and spotting text in the language.
    wordRe: /[A-Za-zÀ-ÖØ-öø-ÿ]/,
    // The pronunciation guide has one guide word per Dutch word, syllables split by hyphens, the
    // stressed syllable in capitals: WAA-tuhr. A whole word is one unit when lighting it up.
    romUnit: /[^\s]+/g,
    plainReading: false,
    stripPoints: s => s,
    // Speech recognition: compare loosely, without capitals, accents, apostrophes or punctuation.
    speechNorm: s => s.toLowerCase().normalize('NFD').replace(/[\u0300-\u036f]/g, '').replace(/[\s.,!?…'’"„“«»-]/g, ''),
    // Where synced progress is stored. Empty: sync is off.
    syncUrl: 'https://learn-dutch-sync.businessempire767.workers.dev',

    // The guide for a whole text: each word by the rules above (marks like {student|studente} stay).
    romanize(text) {
      return text.replace(/[A-Za-zÀ-ÖØ-öø-ÿ’']+/g, w => guideWord(w));
    },

    // Letters › Sounds: which characters of `text` make the sound of the card `it`, so they can stand out
    // and light up: the ui in huis, the sch in school.
    //   a vowel: its first place in the word that is not part of a team (aa, ie, ui, ij…)
    //   an ending (it.end): only at the end of the word
    //   anything else: everywhere it is, and everywhere its other spellings are (it.also)
    part(it, text) {
      const chars = [...text], low = chars.map(c => c.toLowerCase()), on = chars.map(() => false), s = low.join('');
      const inTeam = i => TEAMS.some(t => { for (let k = 0; k < t.length; k++) if (i - k >= 0 && s.startsWith(t, i - k)) return true; return false; });
      if (it.kind === 'vowel') {
        const v = it.th.toLowerCase();
        let i = low.findIndex((c, k) => c === v && !inTeam(k));
        if (i < 0) i = low.indexOf(v);
        if (i >= 0) on[i] = true;
        return on;
      }
      for (const sp of [it.th, ...(it.also || [])].map(x => [...x.toLowerCase().replace(/^-/, '')])) {
        for (let i = 0; i + sp.length <= chars.length; i++) {
          if (!sp.every((c, k) => low[i + k] === c)) continue;
          if (it.end && /\p{L}/u.test(low[i + sp.length] || '')) continue;
          if (sp.join('') === 'g' && low[i - 1] === 'n') continue;                       // ng is another sound
          if (sp.join('') === 'ch' && it.th !== 'sch' && low[i - 1] === 's') continue;   // not the ch of sch
          sp.forEach((c, k) => { on[i + k] = true; });
        }
      }
      return on;
    },

    // The Letters tab: spelling and sounds (the Latin alphabet is already known).
    letters: {
      tab: 'Sounds of the letters',
      kinds: { vowel: 'short vowel', long: 'long vowel', team: 'vowel team', consonant: 'spelling', ending: 'ending' },
      intro: k => `This ${k} sounds like this:`,
      ask: k => `How do you say this ${k}?`,
      which: k => `Which spelling makes this sound? Picture it, or write it in the air.`,
      soundAsk: it => 'How is this said?',
      soundIntro: n => `${n} cards: the short and long vowels, the vowel teams, and the spellings that sound different from English, a few new ones each round`,
      spoken: false,            // a card's name is a key word, not the letter's name: "same as" shows the spelling
      today: 'Five minutes on spelling and sounds.',
    },

    // Gendered words, written inline in the course text:
    //   {student|studente}       the speaker's form: male | female
    //   {>student|studente}      the listener's form: to a man | to a woman
    // speakerFemale / listenerFemale pick the side. The pronunciation guide uses the same marks.
    fillForms(s, speakerFemale, listenerFemale) {
      return s
        .replace(/\{>([^|{}]*)\|([^|{}]*)\}/g, (m, man, woman) => (listenerFemale ? woman : man))
        .replace(/\{([^|{}>]*)\|([^|{}]*)\}/g, (m, man, woman) => (speakerFemale ? woman : man));
    },
  };
  if (typeof window !== 'undefined') window.LANG = api;
  if (typeof module !== 'undefined') module.exports = api;
})();
