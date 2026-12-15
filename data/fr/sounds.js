// Pronunciation for Polish speakers.
// Each lesson: a short explanation using the Polish sounds you already have, example words,
// and minimal-pair groups for listening drills. The drills use High Variability Phonetic
// Training: many words, and (where the device has them) several different voices, which
// is how adults learn to hear new sound contrasts (Logan, Lively & Pisoni, 1991;
// Thomson, 2018).
//
// pairs: each entry is a group of words that differ by one sound, with short meanings.

export const SOUNDS = [
  {
    id: 's-spell',
    emoji: '🔤',
    title: { en: 'Reading French: spelling → sound', pl: 'Czytanie: pisownia → wymowa' },
    ipa: 'oi · ou · ch · j · gn',
    pl: 'oi = ła · ou = u · ch = sz · j = ż · gn = ń',
    body: `
<p>French spelling looks chaotic, but it is surprisingly regular — and many sounds already exist in Polish:</p>
<table>
<tr><th>French</th><th>sounds like Polish</th><th>example</th></tr>
<tr><td>ou</td><td><b>u</b></td><td><b class="say">vous</b>, <b class="say">rouge</b></td></tr>
<tr><td>oi</td><td><b>ła</b> [wa]</td><td><b class="say">moi</b> ("mła"), <b class="say">trois</b></td></tr>
<tr><td>ch</td><td><b>sz</b></td><td><b class="say">chat</b> ("sza"), <b class="say">chocolat</b></td></tr>
<tr><td>j, ge, gi</td><td><b>ż</b></td><td><b class="say">je</b> ("żə"), <b class="say">rouge</b></td></tr>
<tr><td>gn</td><td><b>ń</b></td><td><b class="say">montagne</b>, <b class="say">Pologne</b></td></tr>
<tr><td>ill, -il</td><td><b>j</b></td><td><b class="say">famille</b>, <b class="say">travail</b></td></tr>
<tr><td>au, eau, ô</td><td><b>o</b> (closed)</td><td><b class="say">beau</b>, <b class="say">chaud</b></td></tr>
<tr><td>ai, è, ê</td><td><b>e</b> (open)</td><td><b class="say">lait</b>, <b class="say">mère</b></td></tr>
<tr><td>é, -er, -ez</td><td><b>e</b> (closed, smile)</td><td><b class="say">café</b>, <b class="say">parler</b></td></tr>
<tr><td>qu</td><td><b>k</b></td><td><b class="say">qui</b>, <b class="say">quatre</b></td></tr>
<tr><td>ç, ce, ci</td><td><b>s</b></td><td><b class="say">ça</b>, <b class="say">merci</b></td></tr>
<tr><td>h</td><td>silent</td><td><b class="say">hôtel</b>, <b class="say">homme</b></td></tr>
</table>`,
    words: ['moi', 'toi', 'trois', 'vous', 'rouge', 'chat', 'chocolat', 'je', 'montagne', 'famille', 'beau', 'café', 'merci'],
    pairs: [
      ['moi|me', 'mou|soft'],
      ['toi|you', 'tout|all'],
      ['loi|law', 'loup|wolf'],
      ['roi|king', 'roue|wheel'],
      ['foi|faith', 'fou|crazy'],
      ['soi|oneself', 'sous|under'],
      ['chou|cabbage', 'joue|cheek'],
      ['chant|song', 'gens|people'],
    ],
  },
  {
    id: 's-silent',
    emoji: '🤫',
    title: { en: 'Silent letters', pl: 'Nieme litery' },
    ipa: 'petit [pəti] · petite [pətit]',
    pl: 'Końcówki zwykle nieme',
    body: `
<p>Most <b>final consonants are silent</b>: <b class="say">petit</b>, <b class="say">grand</b>, <b class="say">trop</b>, <b class="say">vous</b>, <b class="say">nez</b>, <b class="say">beaucoup</b>. So is the final <b>-e</b> and the verb ending <b>-ent</b>: <b class="say">ils parlent</b> = [il paʁl].</p>
<p>Mostly pronounced: final <b>c, r, f, l</b> — think "<b>CaReFuL</b>": <b class="say">avec</b>, <b class="say">bonjour</b>, <b class="say">neuf</b>, <b class="say">sel</b>. (But not the r in -er verbs: <b class="say">parler</b>.)</p>
<div class="callout pl">🇵🇱 Polish pronounces every letter, so your instinct will be to say them all. Train your ear: adding an -e at the end "wakes up" the consonant. That's how you hear masculine vs feminine: <b class="say">petit</b> / <b class="say">petite</b>, <b class="say">grand</b> / <b class="say">grande</b>.</div>`,
    words: ['petit', 'petite', 'grand', 'grande', 'trop', 'beaucoup', 'avec', 'bonjour', 'neuf', 'parler', 'ils parlent'],
    pairs: [
      ['petit|small (m)', 'petite|small (f)'],
      ['grand|big (m)', 'grande|big (f)'],
      ['vert|green (m)', 'verte|green (f)'],
      ['gris|grey (m)', 'grise|grey (f)'],
      ['chaud|hot (m)', 'chaude|hot (f)'],
      ['français|French (m)', 'française|French (f)'],
      ['content|glad (m)', 'contente|glad (f)'],
      ['froid|cold (m)', 'froide|cold (f)'],
    ],
  },
  {
    id: 's-u-ou',
    emoji: '😗',
    title: { en: 'u vs ou', pl: 'u kontra ou' },
    ipa: '[y] vs [u]',
    pl: 'ou = polskie u · u = „i” z zaokrąglonymi ustami',
    body: `
<p>This is the most important French vowel contrast — it changes meaning all the time.</p>
<ul>
<li><b>ou</b> [u] = Polish <b>u / ó</b>: <b class="say">tout</b>, <b class="say">vous</b>, <b class="say">roue</b></li>
<li><b>u</b> [y] doesn't exist in Polish. Say Polish <b>"i"</b>, keep your tongue there, and round your lips as if for "u" (like German ü): <b class="say">tu</b>, <b class="say">vu</b>, <b class="say">rue</b></li>
</ul>
<div class="callout pl">🇵🇱 Typical Polish mistake: saying "tu" as Polish <i>tu</i> — that's French <b class="say">tout</b> (all). And "rue" as <i>ru</i> — that's <b class="say">roue</b> (wheel).</div>`,
    words: ['tu', 'tout', 'rue', 'roue', 'vu', 'vous', 'sur', 'sous', 'du', 'doux'],
    pairs: [
      ['tu|you', 'tout|all'],
      ['vu|seen', 'vous|you'],
      ['rue|street', 'roue|wheel'],
      ['dessus|on top', 'dessous|underneath'],
      ['sur|on', 'sous|under'],
      ['bu|drunk', 'bout|end'],
      ['lu|read', 'loup|wolf'],
      ['pur|pure', 'pour|for'],
      ['du|some', 'doux|soft'],
      ['jus|juice', 'joue|cheek'],
    ],
  },
  {
    id: 's-nasal',
    emoji: '👃',
    title: { en: 'The three nasal vowels', pl: 'Trzy samogłoski nosowe' },
    ipa: '[ɑ̃] an · [ɔ̃] on · [ɛ̃] in',
    pl: 'on ≈ ą · in ≈ ę · an = „a” przez nos',
    body: `
<p>Polish speakers have a head start: you already have nasal vowels!</p>
<ul>
<li><b>on / om</b> [ɔ̃] ≈ Polish <b>ą</b> — but without the "ł" glide at the end: <b class="say">bon</b>, <b class="say">non</b>, <b class="say">pont</b></li>
<li><b>in / ain / ein / un</b> [ɛ̃] ≈ Polish <b>ę</b> (as in <i>węch</i>): <b class="say">vin</b>, <b class="say">pain</b>, <b class="say">plein</b></li>
<li><b>an / en / am / em</b> [ɑ̃] — no Polish equivalent: an open "a" with the mouth wide, through the nose: <b class="say">vent</b>, <b class="say">blanc</b>, <b class="say">temps</b></li>
</ul>
<div class="callout tip">💡 Never pronounce an "n" or "m" after a nasal vowel. <b class="say">bon</b> is [bɔ̃], not "bon".</div>`,
    words: ['vin', 'vent', 'vont', 'bain', 'banc', 'bon', 'saint', 'sans', 'son', 'pain', 'pont'],
    pairs: [
      ['vin|wine', 'vent|wind', 'vont|they go'],
      ['bain|bath', 'banc|bench', 'bon|good'],
      ['saint|saint', 'sans|without', 'son|sound'],
      ['pain|bread', 'pan|panel', 'pont|bridge'],
      ['plein|full', 'plan|map'],
      ['lent|slow', 'long|long'],
      ['blanc|white', 'blond|blond'],
      ['temps|time', 'thon|tuna'],
      ['dans|in', 'dont|of which'],
      ['cent|hundred', 'son|sound'],
    ],
  },
  {
    id: 's-nasal-oral',
    emoji: '🍷',
    title: { en: 'Nasal or not? bon vs bonne', pl: 'Nosowa czy nie? bon kontra bonne' },
    ipa: '[bɔ̃] vs [bɔn]',
    pl: 'Samogłoska + n + samogłoska = bez nosowania',
    body: `
<p>When a vowel follows the n or m, the nasal <b>disappears</b> and you pronounce a normal vowel + n:</p>
<p><b class="say">bon</b> [bɔ̃] → <b class="say">bonne</b> [bɔn] · <b class="say">fin</b> [fɛ̃] → <b class="say">fine</b> [fin] · <b class="say">italien</b> → <b class="say">italienne</b></p>
<div class="callout pl">🇵🇱 Exactly like Polish: <i>ą</i> in <i>są</i> is nasal, but <i>ona</i> has a clear "o" + "n".</div>`,
    words: ['bon', 'bonne', 'fin', 'fine', 'plein', 'pleine', 'italien', 'italienne'],
    pairs: [
      ['bon|good (m)', 'bonne|good (f)'],
      ['fin|end', 'fine|thin'],
      ['plein|full (m)', 'pleine|full (f)'],
      ['italien|Italian (m)', 'italienne|Italian (f)'],
      ['américain|American (m)', 'américaine|American (f)'],
      ['brun|brown-haired (m)', 'brune|brown-haired (f)'],
      ['an|year', 'âne|donkey'],
      ['son|sound', 'sonne|rings'],
    ],
  },
  {
    id: 's-e',
    emoji: '😁',
    title: { en: 'é vs è: two kinds of e', pl: 'é kontra è: dwa rodzaje e' },
    ipa: '[e] vs [ɛ]',
    pl: 'é: zamknięte, uśmiech · è: otwarte, szczęka w dół',
    body: `
<ul>
<li><b>é, -er, -ez, -es (in les, mes)</b> [e]: closed — smile and keep the jaw high: <b class="say">été</b>, <b class="say">parler</b>, <b class="say">les</b></li>
<li><b>è, ê, ai, -ais, -ait</b> [ɛ]: open — drop the jaw, like Polish <i>e</i> in <i>ten</i>: <b class="say">mère</b>, <b class="say">tête</b>, <b class="say">lait</b></li>
</ul>
<div class="callout tip">💡 This contrast separates two past tenses: <b class="say">j'ai parlé</b> (passé composé, [e]) vs <b class="say">je parlais</b> (imparfait, [ɛ]). In everyday Paris speech it is fading, but it helps you understand.</div>`,
    words: ['été', 'était', 'les', 'lait', 'parlé', 'parlais', 'mère', 'tête', 'café'],
    pairs: [
      ['les|the (pl)', 'lait|milk'],
      ['été|summer', 'était|was'],
      ['fée|fairy', 'fait|done'],
      ['parlé|spoken', 'parlais|was speaking'],
      ['allé|gone', 'allait|was going'],
      ['mangé|eaten', 'mangeait|was eating'],
      ['thé|tea', 'taie|pillowcase'],
    ],
  },
  {
    id: 's-le-les',
    emoji: '1️⃣',
    title: { en: 'le vs les: hearing singular and plural', pl: 'le kontra les: liczba pojedyncza i mnoga na ucho' },
    ipa: '[lə] vs [le]',
    pl: '[ə] = krótkie, neutralne „y” z zaokrąglonymi ustami',
    body: `
<p>Since the plural -s is silent, the article is often the <b>only</b> way to hear singular vs plural:</p>
<p><b class="say">le chat</b> [lə ʃa] — one cat · <b class="say">les chats</b> [le ʃa] — cats</p>
<ul>
<li><b>e</b> [ə] in le, de, ce, me, je: a short, relaxed sound — like Polish <i>y</i> said with slightly rounded lips</li>
<li><b>es</b> [e] in les, des, ces, mes: a closed é</li>
</ul>`,
    words: ['le', 'les', 'de', 'des', 'ce', 'ces', 'le chat', 'les chats'],
    pairs: [
      ['le chat|the cat', 'les chats|the cats'],
      ['le livre|the book', 'les livres|the books'],
      ['de|of', 'des|some'],
      ['ce|this', 'ces|these'],
      ['me|me', 'mes|my (pl)'],
      ['te|you', 'tes|your (pl)'],
      ['se|oneself', 'ses|his/her (pl)'],
    ],
  },
  {
    id: 's-eu',
    emoji: '🫧',
    title: { en: 'eu: the sound Polish doesn\'t have', pl: 'eu: dźwięk, którego nie ma w polskim' },
    ipa: '[ø] / [œ]',
    pl: 'Powiedz „e” i zaokrąglij usta jak do „o”',
    body: `
<p><b>eu / œu</b>: say Polish <b>e</b>, then round your lips as if for <b>o</b> without moving your tongue: <b class="say">deux</b>, <b class="say">peu</b>, <b class="say">bleu</b>, <b class="say">sœur</b>, <b class="say">heure</b>.</p>
<div class="callout pl">🇵🇱 Polish speakers often replace it with <i>u</i> or <i>e</i>. That turns <b class="say">deux</b> (two) into <b class="say">doux</b> (soft)!</div>`,
    words: ['deux', 'peu', 'bleu', 'feu', 'jeu', 'sœur', 'heure', 'fleur'],
    pairs: [
      ['deux|two', 'doux|soft'],
      ['peu|little', 'pou|louse'],
      ['feu|fire', 'fou|crazy'],
      ['ceux|those', 'sous|under'],
      ['jeu|game', 'joue|cheek'],
      ['vœu|wish', 'vous|you'],
      ['deux|two', 'des|some'],
    ],
  },
  {
    id: 's-sz',
    emoji: '🐍',
    title: { en: 's or z? ils sont vs ils ont', pl: 's czy z? ils sont kontra ils ont' },
    ipa: '[s] vs [z]',
    pl: 's między samogłoskami = z · ss = s',
    body: `
<p>A single <b>s between vowels</b> sounds like <b>z</b>: <b class="say">poison</b>, <b class="say">maison</b>. Double <b>ss</b> stays <b>s</b>: <b class="say">poisson</b>.</p>
<p>A final s is silent — but it is pronounced as <b>z</b> when the next word starts with a vowel (<i>liaison</i>): <b class="say">vous avez</b> [vuzave], <b class="say">les amis</b> [lezami].</p>
<div class="callout tip">💡 <b class="say">ils sont</b> [ilsɔ̃] = they <b>are</b> · <b class="say">ils ont</b> [ilzɔ̃] = they <b>have</b>. Hearing this one difference unlocks a lot of everyday French.</div>`,
    words: ['poison', 'poisson', 'maison', 'les amis', 'vous avez', 'ils ont', 'ils sont'],
    pairs: [
      ['ils sont|they are', 'ils ont|they have'],
      ['elles sont|they are (f)', 'elles ont|they have (f)'],
      ['nous savons|we know', 'nous avons|we have'],
      ['poisson|fish', 'poison|poison'],
      ['dessert|dessert', 'désert|desert'],
      ['coussin|cushion', 'cousin|cousin'],
    ],
  },
  {
    id: 's-r',
    emoji: '🦁',
    title: { en: 'The French R', pl: 'Francuskie R' },
    ipa: '[ʁ]',
    pl: 'Jak dźwięczne „ch”, z tyłu gardła',
    body: `
<p>The French <b>r</b> is made at the <b>back of the throat</b>, not with the tip of the tongue.</p>
<ol>
<li>Say Polish <b>ch</b> (as in <i>chleb</i>) — feel where it is made.</li>
<li>Now add voice, softly, like a gentle gargle: that's the French r.</li>
<li>Keep the tip of your tongue resting behind your lower teeth.</li>
</ol>
<div class="callout pl">🇵🇱 The rolled Polish <i>r</i> is perfectly understood, but the French r makes you sound much more natural. Practise with <b class="say">rouge</b>, <b class="say">Paris</b>, <b class="say">merci</b>, <b class="say">très</b>, <b class="say">frère</b>.</div>`,
    words: ['rouge', 'Paris', 'merci', 'très', 'rue', 'frère', 'travail', 'gare', 'Robert', 'rire'],
    pairs: [
      ['rire|laugh', 'lire|read'],
      ['roi|king', 'loi|law'],
      ['rond|round', 'long|long'],
      ['riz|rice', 'lit|bed'],
      ['roue|wheel', 'loup|wolf'],
      ['gare|station', 'gale|scabies'],
    ],
  },
  {
    id: 's-stress',
    emoji: '🎵',
    title: { en: 'Rhythm: stress the last syllable', pl: 'Rytm: akcent na ostatnią sylabę' },
    ipa: 'pa-RIS · res-tau-RANT',
    pl: 'Polski: przedostatnia sylaba · francuski: ostatnia',
    body: `
<p>French has a very even rhythm, with a slight stress (and lengthening) on the <b>last syllable of a word group</b>.</p>
<div class="callout pl">🇵🇱 Polish stresses the second-to-last syllable: <i>PA-ryż, res-taU-ra-cja</i>. In French it's the last: <b class="say">Paris</b> [pa-RI], <b class="say">restaurant</b> [res-to-RÃ], <b class="say">chocolat</b>. Moving the stress is the quickest way to lose a Polish accent.</div>
<p>In a sentence, words flow together and only the end of each group is stressed: <b class="say">Je voudrais un café, s'il vous plaît.</b></p>`,
    words: ['Paris', 'restaurant', 'chocolat', 'important', 'université', 'Varsovie', 'Je voudrais un café', 'Comment tu t\'appelles ?'],
    pairs: [],
  },
];

/** Parse "word|meaning" into an object. */
export function parsePairWord(s) {
  const [word, meaning = ''] = s.split('|');
  return { word, meaning };
}
