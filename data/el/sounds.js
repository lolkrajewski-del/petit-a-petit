// The Greek alphabet and pronunciation, for Polish speakers.
// Each lesson: a short explanation using the Polish sounds you already have, example words,
// and minimal-pair groups for listening drills. The drills use High Variability Phonetic
// Training: many words, and (where the device has them) several different voices, which
// is how adults learn to hear new sound contrasts (Logan, Lively & Pisoni, 1991;
// Thomson, 2018).
//
// Good news first: almost every Greek sound exists in Polish, and Greek is read the way it
// is written. The real work is learning the letters.
// pairs: each entry is a group of words that differ by one sound, with short meanings.

export const SOUNDS = [
  {
    id: 's-abc',
    emoji: '🔤',
    title: { en: 'The alphabet 1: familiar letters and false friends', pl: 'Alfabet 1: znajome litery i fałszywi przyjaciele' },
    ipa: 'α ε ι κ μ ο τ ζ · η ρ υ ν χ β',
    pl: 'η, υ = i · ρ = r · ν = n · χ = ch · β = w',
    body: `
<p>Greek has 24 letters. About half look and sound like ours:</p>
<table>
<tr><th>letter</th><th>sound</th><th>example</th></tr>
<tr><td>Α α</td><td>a</td><td><b class="say">μαμά</b></td></tr>
<tr><td>Ε ε</td><td>e</td><td><b class="say">εδώ</b></td></tr>
<tr><td>Ι ι</td><td>i</td><td><b class="say">ιδέα</b></td></tr>
<tr><td>Κ κ</td><td>k</td><td><b class="say">καλά</b></td></tr>
<tr><td>Μ μ</td><td>m</td><td><b class="say">μόνο</b></td></tr>
<tr><td>Ο ο</td><td>o</td><td><b class="say">όχι</b></td></tr>
<tr><td>Τ τ</td><td>t</td><td><b class="say">τώρα</b></td></tr>
<tr><td>Ζ ζ</td><td>z</td><td><b class="say">ζω</b></td></tr>
</table>
<h3>⚠️ False friends: they look Latin, but aren't</h3>
<table>
<tr><th>letter</th><th>looks like</th><th>but sounds</th><th>example</th></tr>
<tr><td>Η η</td><td>H / n</td><td><b>i</b></td><td><b class="say">η μέρα</b></td></tr>
<tr><td>Ρ ρ</td><td>P / p</td><td><b>r</b> (Polish r)</td><td><b class="say">ρούχα</b></td></tr>
<tr><td>Υ υ</td><td>Y / u</td><td><b>i</b></td><td><b class="say">υγεία</b></td></tr>
<tr><td>Ν ν</td><td>v</td><td><b>n</b></td><td><b class="say">νερό</b></td></tr>
<tr><td>Χ χ</td><td>X / x</td><td><b>ch</b> (Polish ch)</td><td><b class="say">χέρι</b></td></tr>
<tr><td>Β β</td><td>B</td><td><b>w</b> (never b!)</td><td><b class="say">βιβλίο</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Read <b class="say">ΡΕΣΤΟΡΑΝ</b> letter by letter: it's <i>restoran</i>, not "pectopah". The two most common slips: <b>ρ</b> = r and <b>ν</b> = n.</div>
<div class="callout tip">💡 Three letters say "i": <b>ι</b>, <b>η</b> and <b>υ</b>. They sound exactly the same; only the spelling differs.</div>`,
    words: ['μαμά', 'εδώ', 'ιδέα', 'καλά', 'όχι', 'τώρα', 'ζω', 'ρούχα', 'υγεία', 'νερό', 'χέρι', 'βιβλίο'],
    pairs: [],
  },
  {
    id: 's-new',
    emoji: '🆕',
    title: { en: 'The alphabet 2: the new letters', pl: 'Alfabet 2: nowe litery' },
    ipa: 'γ δ θ λ ξ π σ ς φ ψ ω',
    pl: 'γ = h dźwięczne / j · δ = th w "this" · θ = th w "think" · ξ = ks · ψ = ps · φ = f · ω = o',
    body: `
<table>
<tr><th>letter</th><th>name</th><th>sound</th><th>example</th></tr>
<tr><td>Γ γ</td><td>γάμα</td><td>a soft, voiced <b>h</b> (before a, o, u); <b>j</b> (before e, i)</td><td><b class="say">γάλα</b>, <b class="say">γεια</b></td></tr>
<tr><td>Δ δ</td><td>δέλτα</td><td>English <b>th</b> in "<b>th</b>is"</td><td><b class="say">δέκα</b></td></tr>
<tr><td>Θ θ</td><td>θήτα</td><td>English <b>th</b> in "<b>th</b>ink"</td><td><b class="say">θάλασσα</b></td></tr>
<tr><td>Λ λ</td><td>λάμδα</td><td>l</td><td><b class="say">λάθος</b></td></tr>
<tr><td>Ξ ξ</td><td>ξι</td><td>ks</td><td><b class="say">ξέρω</b></td></tr>
<tr><td>Π π</td><td>πι</td><td>p</td><td><b class="say">πόλη</b></td></tr>
<tr><td>Σ σ ς</td><td>σίγμα</td><td>s (ς only at the end of a word)</td><td><b class="say">σπίτι</b>, <b class="say">καφές</b></td></tr>
<tr><td>Φ φ</td><td>φι</td><td>f</td><td><b class="say">φίλος</b></td></tr>
<tr><td>Ψ ψ</td><td>ψι</td><td>ps</td><td><b class="say">ψωμί</b></td></tr>
<tr><td>Ω ω</td><td>ωμέγα</td><td>o (same as ο)</td><td><b class="say">ώρα</b></td></tr>
</table>
<p>Many of these you know from maths and science: π, Σ, Δ, θ, λ, ω.</p>
<div class="callout pl">🇵🇱 <b>δ</b> and <b>θ</b> are the only sounds Polish doesn't have. Put your tongue lightly between your teeth: θ is voiceless (like <i>s</i>), δ is voiced (like <i>z</i>). Don't replace them with <i>d</i> and <i>t</i>: <b class="say">θέμα</b> (topic) and <b class="say">δέμα</b> (parcel) are different words!</div>
<div class="callout tip">💡 Typing Greek: add the Greek keyboard on your phone. The letters sit where their Latin look-alikes are: θ is on U, ω on V, ψ on C, ς on W.</div>`,
    words: ['γάλα', 'γεια', 'δέκα', 'θάλασσα', 'λάθος', 'ξέρω', 'πόλη', 'σπίτι', 'καφές', 'φίλος', 'ψωμί', 'ώρα'],
    pairs: [
      ['φως|light', 'πως|that'],
      ['ψάρι|fish', 'σάρι|sari'],
      ['θέμα|topic', 'δέμα|parcel'],
    ],
  },
  {
    id: 's-pairs',
    emoji: '👯',
    title: { en: 'Letter pairs: ου, αι, ει, μπ, ντ…', pl: 'Pary liter: ου, αι, ει, μπ, ντ…' },
    ipa: 'ου αι ει οι · αυ ευ · μπ ντ γκ γγ · τσ τζ',
    pl: 'ου = u · αι = e · ει, οι = i · μπ = b · ντ = d · γκ, γγ = g / ng · τσ = c · τζ = dz',
    body: `
<p>Some sounds are written with two letters. Learn these and you can read anything:</p>
<table>
<tr><th>letters</th><th>sound</th><th>example</th></tr>
<tr><td>ου</td><td><b>u</b></td><td><b class="say">πού</b>, <b class="say">ούζο</b></td></tr>
<tr><td>αι</td><td><b>e</b></td><td><b class="say">και</b>, <b class="say">παιδί</b></td></tr>
<tr><td>ει, οι, υι</td><td><b>i</b></td><td><b class="say">είμαι</b>, <b class="say">οικογένεια</b></td></tr>
<tr><td>αυ, ευ</td><td><b>aw, ew</b> (before vowels and voiced sounds) / <b>af, ef</b> (before voiceless)</td><td><b class="say">αύριο</b>, <b class="say">αυτός</b>, <b class="say">ευχαριστώ</b></td></tr>
<tr><td>μπ</td><td><b>b</b> (at the start) / <b>mb</b> (inside)</td><td><b class="say">μπίρα</b>, <b class="say">λάμπα</b></td></tr>
<tr><td>ντ</td><td><b>d</b> / <b>nd</b></td><td><b class="say">ντομάτα</b>, <b class="say">πέντε</b></td></tr>
<tr><td>γκ, γγ</td><td><b>g</b> / <b>ng</b></td><td><b class="say">γκαράζ</b>, <b class="say">αγγλικά</b></td></tr>
<tr><td>τσ</td><td><b>c</b> (Polish c)</td><td><b class="say">τσάι</b></td></tr>
<tr><td>τζ</td><td><b>dz</b></td><td><b class="say">τζάμι</b></td></tr>
</table>
<p>Greek has no letter for b, d or g, so foreign words use μπ, ντ and γκ: <b class="say">μπαρ</b>, <b class="say">ντους</b>, <b class="say">γκρι</b>.</p>
<div class="callout pl">🇵🇱 <b>ου</b> is a single sound, Polish <i>u</i>: <b class="say">πουλί</b> (bird) vs <b class="say">πολύ</b> (very). And <b>αι</b> = <i>e</i>: <b class="say">και</b> is "ke", not "kai".</div>
<div class="callout tip">💡 Two dots split a pair: <b class="say">τσάι</b> (ά and ι apart: tsá·i), <b class="say">Ευρωπαϊκή</b> (a·i).</div>`,
    words: ['ούζο', 'παιδί', 'είμαι', 'οικογένεια', 'αύριο', 'αυτός', 'ευχαριστώ', 'μπίρα', 'ντομάτα', 'πέντε', 'αγγλικά', 'τσάι', 'τζάμι'],
    pairs: [
      ['πουλί|bird', 'πολύ|very'],
      ['ντάμα|queen (cards)', 'τάμα|vow'],
      ['μπάρα|bar', 'πάρα|very (πάρα πολύ)'],
      ['γκάμα|range', 'γάμα|gamma (letter)'],
    ],
  },
  {
    id: 's-stress',
    emoji: '🎯',
    title: { en: 'The stress mark: πότε or ποτέ?', pl: 'Akcent: πότε czy ποτέ?' },
    ipa: 'ά έ ή ί ό ύ ώ',
    pl: 'akcent pokazuje, którą sylabę akcentować — i zmienia znaczenie',
    body: `
<p>Every Greek word of two or more syllables has an accent mark (<b>τόνος</b>) on the stressed vowel. Stress the syllable with the mark — it's that simple.</p>
<p>Stress can be on any of the last three syllables, and it can <b>change the meaning</b>:</p>
<table>
<tr><td><b class="say">πότε;</b> — when?</td><td><b class="say">ποτέ</b> — never</td></tr>
<tr><td><b class="say">γέρος</b> — old man</td><td><b class="say">γερός</b> — strong, sturdy</td></tr>
<tr><td><b class="say">νόμος</b> — law</td><td><b class="say">νομός</b> — prefecture</td></tr>
<tr><td><b class="say">άλλα</b> — other things</td><td><b class="say">αλλά</b> — but</td></tr>
</table>
<p>Words of one syllable have no mark (<b class="say">και</b>, <b class="say">θα</b>, <b class="say">να</b>), except a few that need one to tell them apart: <b class="say">πού;</b> (where?) vs <b class="say">που</b> (that), <b class="say">ή</b> (or) vs <b class="say">η</b> (the).</p>
<p>Capital letters at the start of a word carry the mark before them: <b class="say">Άννα</b>, <b class="say">Έλα</b>. Words in ALL CAPS have no marks at all.</p>
<div class="callout pl">🇵🇱 Polish stress is (almost) always on the second-to-last syllable. Greek stress moves — so trust the mark, not your instinct: <b class="say">θάλασσα</b> (THA·la·sa), <b class="say">μουσική</b> (mu·si·KI), <b class="say">Αθήνα</b> (a·THI·na).</div>`,
    words: ['πότε', 'ποτέ', 'γέρος', 'γερός', 'νόμος', 'νομός', 'άλλα', 'αλλά', 'θάλασσα', 'μουσική', 'Αθήνα'],
    pairs: [
      ['πότε|when?', 'ποτέ|never'],
      ['γέρος|old man', 'γερός|strong'],
      ['νόμος|law', 'νομός|prefecture'],
      ['άλλα|other things', 'αλλά|but'],
      ['κάλος|corn (on a foot)', 'καλός|good'],
    ],
  },
  {
    id: 's-th',
    emoji: '👅',
    title: { en: 'θ and δ: the two "th" sounds', pl: 'θ i δ: dwa dźwięki „th”' },
    ipa: 'θ (θέμα) · δ (δέμα)',
    pl: 'θ = bezdźwięczne „th” (think) · δ = dźwięczne „th” (this) · język między zębami',
    body: `
<p>These are the only two Greek sounds that Polish doesn't have:</p>
<ul>
<li><b>θ</b> — like English "<b>th</b>ink": <b class="say">θάλασσα</b>, <b class="say">θέλω</b>, <b class="say">Αθήνα</b></li>
<li><b>δ</b> — like English "<b>th</b>is": <b class="say">δέκα</b>, <b class="say">εδώ</b>, <b class="say">δρόμος</b></li>
</ul>
<p>How: put the tip of your tongue lightly between your teeth and blow. For θ no voice (like <i>s</i>); for δ add voice (like <i>z</i>).</p>
<p>They matter: <b class="say">θέμα</b> (topic) ≠ <b class="say">δέμα</b> (parcel) ≠ <b class="say">τέμα</b>… And <b class="say">θα</b> (will) ≠ <b class="say">τα</b> (the).</p>
<div class="callout pl">🇵🇱 The typical Polish replacement is <i>t</i> / <i>d</i> (or <i>f</i> / <i>w</i>). Greeks will understand you, but you'll sound much more natural with real θ and δ. Practise: <b class="say">Θέλω να πάω στην Αθήνα.</b></div>`,
    words: ['θάλασσα', 'θέλω', 'Αθήνα', 'δέκα', 'εδώ', 'δρόμος', 'θέμα', 'δέμα', 'θα', 'τα'],
    pairs: [
      ['θέμα|topic', 'δέμα|parcel'],
      ['θα|will', 'τα|the (plural)'],
      ['θόλος|dome', 'δόλος|deceit'],
    ],
  },
  {
    id: 's-gch',
    emoji: '🌬️',
    title: { en: 'γ and χ: soft and hard "h"', pl: 'γ i χ: miękkie i twarde „h”' },
    ipa: 'γ (γάλα, γεια) · χ (χέρι, χαρά)',
    pl: 'χ = polskie ch · γ = dźwięczne ch przed a, o, u · γ = j przed e, i',
    body: `
<p><b>χ</b> is your Polish <b>ch</b>: <b class="say">χαρά</b>, <b class="say">όχι</b>, <b class="say">ευχαριστώ</b>. Before e and i it's softer, like in <i>chi</i>: <b class="say">χέρι</b>, <b class="say">χιόνι</b>.</p>
<p><b>γ</b> is the same sound, but <b>voiced</b> (with your voice on), like the Ukrainian <i>h</i>: <b class="say">γάλα</b>, <b class="say">γορίλας</b>, <b class="say">γυναίκα</b>…</p>
<p>…except before <b>e</b> and <b>i</b> sounds, where γ becomes a Polish <b>j</b>: <b class="say">γεια</b> (ja), <b class="say">γιαγιά</b> (jaja), <b class="say">γυναίκα</b> (jinéka).</p>
<p>Remember: <b>γκ</b> = g, <b>γγ</b> = ng, <b>γχ</b> = nch: <b class="say">άγχος</b> (stress).</p>
<div class="callout pl">🇵🇱 Don't say γ as a hard Polish <i>g</i>: <b class="say">γάλα</b> is not "gala". And χ is never English <i>x</i> or <i>k</i>: <b class="say">χώμα</b> (soil) ≠ <b class="say">κώμα</b> (coma).</div>`,
    words: ['χαρά', 'όχι', 'ευχαριστώ', 'χέρι', 'χιόνι', 'γάλα', 'γυναίκα', 'γεια', 'γιαγιά', 'άγχος'],
    pairs: [
      ['χώμα|soil', 'κώμα|coma'],
      ['γάμα|gamma (letter)', 'γκάμα|range'],
      ['χάλι|mess', 'κάλι|potassium'],
    ],
  },
  {
    id: 's-melody',
    emoji: '🎶',
    title: { en: 'Sentence melody: questions and statements', pl: 'Melodia zdania: pytania i twierdzenia' },
    ipa: 'Είσαι Ελληνίδα. ↘ · Είσαι Ελληνίδα; ↗',
    pl: 'pytanie bez słowa pytającego = głos w górę na akcentowanej sylabie ostatniego słowa',
    body: `
<p>A yes/no question has exactly the same words as a statement. Only the melody changes:</p>
<ul>
<li><b class="say">Είσαι Ελληνίδα.</b> — You're Greek. (voice falls)</li>
<li><b class="say">Είσαι Ελληνίδα;</b> — Are you Greek? (voice rises on the stressed syllable of the last word, then falls a little)</li>
</ul>
<p>Questions with a question word (<b class="say">πού</b>, <b class="say">τι</b>, <b class="say">πότε</b>) start high and fall: <b class="say">Πού μένεις;</b></p>
<p>Greek vowels are short and clear — there are only five: a, e, i, o, u. No long vowels, no reduced vowels. Every vowel is said fully, even unstressed: <b class="say">καλημέρα</b> = ka·li·MÉ·ra.</p>
<div class="callout pl">🇵🇱 Greek vowels are almost identical to Polish ones. That's one of the reasons Greeks often say Poles have a good accent in Greek!</div>`,
    words: ['Είσαι Ελληνίδα.', 'Είσαι Ελληνίδα;', 'Πού μένεις;', 'καλημέρα', 'Θέλεις καφέ;', 'Θέλεις καφέ.'],
    pairs: [],
  },
];
