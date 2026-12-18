// Pronunciation for Polish speakers.
// Each lesson: a short explanation using the Polish sounds you already have, example words,
// and minimal-pair groups for listening drills. The drills use High Variability Phonetic
// Training: many words, and (where the device has them) several different voices, which
// is how adults learn to hear new sound contrasts (Logan, Lively & Pisoni, 1991;
// Thomson, 2018).
//
// The voice reads Spanish from Spain (Castilian); the notes say where Latin America differs.
// pairs: each entry is a group of words that differ by one sound, with short meanings.

export const SOUNDS = [
  {
    id: 's-spell',
    emoji: '🔤',
    title: { en: 'Reading Spanish: spelling → sound', pl: 'Czytanie: pisownia → wymowa' },
    ipa: 'j · ñ · ll · ch · qu · h',
    pl: 'j = ch · ñ = ń · ll, y = j · ch = cz · h nieme · v = b',
    body: `
<p>Spanish is read almost exactly as it is written — and most of its sounds already exist in Polish:</p>
<table>
<tr><th>Spanish</th><th>sounds like Polish</th><th>example</th></tr>
<tr><td>j, ge, gi</td><td><b>ch</b></td><td><b class="say">jamón</b>, <b class="say">gente</b></td></tr>
<tr><td>ñ</td><td><b>ń</b></td><td><b class="say">niño</b>, <b class="say">España</b></td></tr>
<tr><td>ll, y</td><td><b>j</b> (a bit stronger)</td><td><b class="say">calle</b>, <b class="say">yo</b></td></tr>
<tr><td>ch</td><td><b>cz</b></td><td><b class="say">chocolate</b>, <b class="say">noche</b></td></tr>
<tr><td>ca, co, cu, qu</td><td><b>k</b></td><td><b class="say">casa</b>, <b class="say">queso</b></td></tr>
<tr><td>gue, gui</td><td><b>ge, gi</b> (u is silent)</td><td><b class="say">guitarra</b>, <b class="say">guerra</b></td></tr>
<tr><td>h</td><td>silent</td><td><b class="say">hola</b>, <b class="say">hotel</b></td></tr>
<tr><td>v</td><td><b>b</b></td><td><b class="say">vino</b>, <b class="say">vaca</b></td></tr>
<tr><td>s</td><td><b>s</b> (never z)</td><td><b class="say">casa</b>, <b class="say">mesa</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Two traps for Polish readers: <b>v</b> is never [w] — <b class="say">vino</b> sounds like "bino"; and <b>h</b> is always silent — <b class="say">hola</b> is "ola", not "chola". The Polish "ch" sound is written <b>j</b>.</div>
<div class="callout tip">💡 <b>ü</b> means "pronounce the u": <b class="say">pingüino</b>, <b class="say">vergüenza</b>.</div>`,
    words: ['jamón', 'gente', 'niño', 'España', 'calle', 'yo', 'chocolate', 'queso', 'guitarra', 'hola', 'vino', 'pingüino'],
    pairs: [
      ['cana|grey hair', 'caña|small beer'],
      ['una|one', 'uña|fingernail'],
      ['pena|sorrow', 'peña|rock; group of friends'],
      ['mono|monkey', 'moño|hair bun'],
      ['higo|fig', 'hijo|son'],
      ['mago|magician', 'majo|nice'],
      ['paga|pays', 'paja|straw'],
      ['gota|drop', 'jota|the letter j'],
    ],
  },
  {
    id: 's-cz',
    emoji: '🦷',
    title: { en: 'C and Z: the Spanish "th"', pl: 'C i Z: hiszpańskie "th"' },
    ipa: 'θ — za, ce, ci, zo, zu',
    pl: 'z i c (przed e, i) = angielskie "th" w "think" · s = polskie s',
    body: `
<p>In Spain, <b>z</b> and <b>c</b> before <b>e, i</b> are pronounced like English <b>th</b> in "think": tongue lightly between the teeth.</p>
<ul>
<li><b class="say">gracias</b> [ˈgɾaθjas] · <b class="say">cerveza</b> [θeɾˈβeθa] · <b class="say">zapato</b> · <b class="say">cine</b> · <b class="say">plaza</b></li>
</ul>
<p>Plain <b>s</b> stays [s]: <b class="say">casa</b>, <b class="say">sí</b>, <b class="say">seis</b>. So these pairs sound different:</p>
<ul>
<li><b class="say">casa</b> (house) — <b class="say">caza</b> (hunting)</li>
<li><b class="say">siento</b> (I feel) — <b class="say">ciento</b> (hundred)</li>
</ul>
<div class="callout pl">🇵🇱 Polish has no [θ]. Don't replace it with <i>f</i> or <i>s</i>; put the tip of your tongue on your upper teeth and blow. And never read <b>z</b> as the buzzing Polish <i>z</i>: <b class="say">zumo</b> starts with [θ].</div>
<div class="callout en">🌎 In Latin America, the Canary Islands and parts of Andalusia, <b>z</b> and <b>c</b> are pronounced [s] (<i>seseo</i>): there, <i>casa</i> and <i>caza</i> sound the same. Both are correct — pick one and be consistent.</div>`,
    words: ['gracias', 'cerveza', 'zapato', 'cine', 'plaza', 'cena', 'once', 'diez', 'azul', 'ciudad'],
    pairs: [
      ['casa|house', 'caza|hunting'],
      ['coser|to sew', 'cocer|to cook'],
      ['siento|I feel', 'ciento|hundred'],
      ['seta|mushroom', 'zeta|the letter z'],
      ['sumo|top; highest', 'zumo|juice'],
      ['masa|dough', 'maza|club; mace'],
    ],
  },
  {
    id: 's-r',
    emoji: '🌀',
    title: { en: 'R and RR: pero or perro?', pl: 'R i RR: pero czy perro?' },
    ipa: 'ɾ (pero) · r (perro)',
    pl: 'r = jedno polskie uderzenie · rr = mocno, długo zawibrowane',
    body: `
<p>Spanish has two r sounds, and they change meaning:</p>
<ul>
<li><b>r</b> between vowels: one quick tap of the tongue — <b class="say">pero</b> (but), <b class="say">caro</b> (expensive), <b class="say">para</b></li>
<li><b>rr</b>, and <b>r</b> at the start of a word: a strong rolled trill — <b class="say">perro</b> (dog), <b class="say">carro</b>, <b class="say">rojo</b>, <b class="say">Roma</b></li>
</ul>
<div class="callout pl">🇵🇱 Good news: your Polish <i>r</i> (as in <i>rak</i>) is already the single Spanish <b>r</b>. For <b>rr</b>, just roll it longer and stronger — three or four taps instead of one: <i>pe-rrrr-o</i>.</div>
<div class="callout tip">💡 Also rolled after <b>n, l, s</b>: <b class="say">Enrique</b>, <b class="say">alrededor</b>, <b class="say">Israel</b>.</div>`,
    words: ['pero', 'perro', 'caro', 'carro', 'para', 'rojo', 'Roma', 'arroz', 'guitarra', 'tierra'],
    pairs: [
      ['pero|but', 'perro|dog'],
      ['caro|expensive', 'carro|cart'],
      ['coro|choir', 'corro|I run'],
      ['para|for', 'parra|grapevine'],
      ['cero|zero', 'cerro|hill'],
      ['foro|forum', 'forro|lining'],
    ],
  },
  {
    id: 's-soft',
    emoji: '🪶',
    title: { en: 'Soft d, b and g', pl: 'Miękkie d, b i g' },
    ipa: 'ð (cada) · β (lobo) · ɣ (lago)',
    pl: 'd między samogłoskami ≈ angielskie "th" w "this" · b = v',
    body: `
<p>Between vowels, Spanish <b>d</b>, <b>b / v</b> and <b>g</b> become soft: the lips or tongue only almost touch.</p>
<ul>
<li><b>d</b> → like English <b>th</b> in "this": <b class="say">cada</b>, <b class="say">todo</b>, <b class="say">nada</b>, <b class="say">Madrid</b></li>
<li><b>b / v</b> → lips barely touch: <b class="say">lobo</b>, <b class="say">uva</b>, <b class="say">Cuba</b></li>
<li><b>g</b> → soft, airy g: <b class="say">lago</b>, <b class="say">agua</b>, <b class="say">amigo</b></li>
</ul>
<p>At the start of a phrase or after <b>m, n</b> they stay hard: <b class="say">dos</b>, <b class="say">vino</b>, <b class="say">un beso</b>, <b class="say">tengo</b>.</p>
<div class="callout pl">🇵🇱 <b>b</b> and <b>v</b> are the same sound in Spanish: <b class="say">vaca</b> (cow) and <b class="say">baca</b> (roof rack) sound identical. The soft <b>d</b> can sound like a light <i>r</i> to Polish ears — the drill below trains exactly that difference.</div>
<div class="callout tip">💡 In Spain the <b>-ado</b> ending is often softened even more: <b class="say">cansado</b> can sound like "cansao" in relaxed speech.</div>`,
    words: ['cada', 'todo', 'nada', 'Madrid', 'lobo', 'uva', 'lago', 'agua', 'amigo', 'cansado'],
    pairs: [
      ['cada|each', 'cara|face'],
      ['todo|all', 'toro|bull'],
      ['codo|elbow', 'coro|choir'],
      ['mido|I measure', 'miro|I look'],
      ['hada|fairy', 'ara|altar'],
    ],
  },
  {
    id: 's-stress',
    emoji: '🎯',
    title: { en: 'Stress & accent marks', pl: 'Akcent i kreski nad literami' },
    ipa: 'ˈcasa · ciuˈdad · caˈfé',
    pl: 'samogłoska lub n, s na końcu → przedostatnia sylaba, jak po polsku',
    body: `
<p>Spanish stress follows two rules — and a written accent marks every exception:</p>
<ul>
<li>Word ends in a <b>vowel, n or s</b> → stress the second-to-last syllable: <b class="say">casa</b>, <b class="say">hablan</b>, <b class="say">zapatos</b></li>
<li>Word ends in any <b>other consonant</b> → stress the last syllable: <b class="say">hablar</b>, <b class="say">ciudad</b>, <b class="say">español</b></li>
<li>An <b>accent mark</b> overrides both: <b class="say">café</b>, <b class="say">árbol</b>, <b class="say">música</b>, <b class="say">canción</b></li>
</ul>
<div class="callout pl">🇵🇱 Polish always stresses the second-to-last syllable, so the first rule feels natural. Watch the accent marks: they often change the meaning — <b class="say">papa</b> (potato) vs <b class="say">papá</b> (dad), <b class="say">hablo</b> (I speak) vs <b class="say">habló</b> (he spoke).</div>
<div class="callout tip">💡 Small words use the accent to tell meanings apart without changing the sound: <b>si</b> (if) / <b>sí</b> (yes), <b>tu</b> (your) / <b>tú</b> (you), <b>el</b> (the) / <b>él</b> (he).</div>`,
    words: ['casa', 'hablan', 'hablar', 'ciudad', 'español', 'café', 'árbol', 'música', 'canción', 'papá'],
    pairs: [
      ['papa|potato', 'papá|dad'],
      ['hablo|I speak', 'habló|he spoke'],
      ['esta|this', 'está|is'],
      ['término|term', 'termino|I finish', 'terminó|he finished'],
      ['sábana|bed sheet', 'sabana|savannah'],
      ['público|public', 'publico|I publish', 'publicó|he published'],
    ],
  },
  {
    id: 's-vowels',
    emoji: '🎵',
    title: { en: 'Five pure vowels & diphthongs', pl: 'Pięć czystych samogłosek i dyftongi' },
    ipa: 'a · e · i · o · u · ie · ue · ei · au',
    pl: 'samogłoski jak po polsku · i to zawsze i (nigdy y)',
    body: `
<p>Spanish has just <b>five vowels</b> — <b>a, e, i, o, u</b> — always short, clear and never swallowed. They're almost exactly the Polish ones.</p>
<div class="callout pl">🇵🇱 Two small differences: <b>i</b> is always [i], never Polish [y] — <b class="say">mi</b>, <b class="say">di</b>, <b class="say">ti</b>; and <b>e</b> and <b>o</b> are a touch more closed than in Polish. There are no nasal vowels: <b class="say">tiempo</b> has a full [m].</div>
<p>Two vowels together often glide into one syllable (a diphthong), and that changes meaning:</p>
<ul>
<li><b class="say">reno</b> (reindeer) — <b class="say">reino</b> (kingdom)</li>
<li><b class="say">duda</b> (doubt) — <b class="say">deuda</b> (debt)</li>
<li><b class="say">casa</b> (house) — <b class="say">causa</b> (cause)</li>
</ul>
<div class="callout en">🇬🇧 Unlike English, unstressed vowels keep their full sound: <b class="say">chocolate</b> has four clear vowels — cho-co-la-te.</div>`,
    words: ['mi', 'di', 'tiempo', 'chocolate', 'bueno', 'tiene', 'seis', 'auto', 'Europa', 'veinte'],
    pairs: [
      ['reno|reindeer', 'reino|kingdom'],
      ['pena|sorrow', 'peina|combs'],
      ['duda|doubt', 'deuda|debt'],
      ['casa|house', 'causa|cause'],
      ['pasa|passes', 'pausa|pause'],
      ['vente|come along', 'veinte|twenty'],
    ],
  },
  {
    id: 's-melody',
    emoji: '🎶',
    title: { en: 'Linking words & sentence melody', pl: 'Łączenie słów i melodia zdania' },
    ipa: '↗ ?  ↘ .',
    pl: 'słowa się zlewają · pytanie = melodia w górę, jak po polsku',
    body: `
<p>Spanish sounds fast because words <b>run together</b>: a final vowel joins the next word's first vowel, and a final consonant jumps to the next word.</p>
<ul>
<li><b class="say">¿Qué hora es?</b> sounds like one word: [keˈoɾaˈes]</li>
<li><b class="say">los amigos</b> sounds like "lo-sa-mi-gos"</li>
<li><b class="say">Voy a ir</b> sounds like "bo-ja-ir"</li>
</ul>
<p>Yes/no questions are made with <b>melody alone</b>, rising at the end: <b class="say">¿Tienes hambre?</b> ↗ — <b class="say">Tienes hambre.</b> ↘</p>
<div class="callout pl">🇵🇱 Exactly like Polish <i>Jesteś głodna?</i> — no extra word, just the rising tune. The written <b>¿</b> at the start warns you to start the tune early.</div>
<div class="callout tip">🗣️ The best exercise: listen to a whole sentence and repeat it straight away, copying the melody (shadowing). You'll find it under Practice → Speaking.</div>`,
    words: ['¿Qué hora es?', 'los amigos', '¿Tienes hambre?', 'Tienes hambre.', '¡Qué bonito!', 'Me gustaría un café, por favor.', '¿Dónde está la estación?'],
    pairs: [],
  },
];
