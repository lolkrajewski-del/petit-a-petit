// Polish spelling and pronunciation, for Greek speakers.
// Each lesson: a short explanation using the Greek (and English) sounds you already have,
// example words, and minimal-pair groups for listening drills. The drills use High
// Variability Phonetic Training: many words, and (where the device has them) several
// different voices, which is how adults learn to hear new sound contrasts (Logan, Lively &
// Pisoni, 1991; Thomson, 2018).
//
// Good news first: Polish is read the way it is written, and the stress almost always
// falls on the second-to-last syllable. The work is in the "hushing" sounds and two vowels.
// pairs: each entry is a group of words that differ by one sound, with short meanings.
// el: the one-line comparison with Greek (index.js moves it to the learner's-language slot).

export const SOUNDS = [
  {
    id: 's-abc',
    emoji: '🔤',
    title: { en: 'Letters that sound different', el: 'Γράμματα που προφέρονται αλλιώς' },
    ipa: 'c · j · w · ch / h · ó / u · ł',
    el: 'c = τσ · j = γι · w = β · ch = χ · ó = ου · ł = ου (όπως στο αγγλικό w)',
    body: `
<p>Polish uses the Latin alphabet plus a few accented letters. Most letters sound as you'd expect, but these are different:</p>
<table>
<tr><th>letter</th><th>sounds like</th><th>example</th></tr>
<tr><td>c</td><td><b>ts</b>, Greek τσ</td><td><b class="say">co</b>, <b class="say">noc</b></td></tr>
<tr><td>j</td><td><b>y</b> in "yes", Greek γι</td><td><b class="say">jestem</b>, <b class="say">ja</b></td></tr>
<tr><td>w</td><td><b>v</b>, Greek β</td><td><b class="say">woda</b>, <b class="say">wino</b></td></tr>
<tr><td>ch, h</td><td>Greek <b>χ</b> (both the same)</td><td><b class="say">chleb</b>, <b class="say">herbata</b></td></tr>
<tr><td>ó, u</td><td>Greek <b>ου</b> (both the same)</td><td><b class="say">góra</b>, <b class="say">ulica</b></td></tr>
<tr><td>ł</td><td>English <b>w</b> in "water"</td><td><b class="say">łóżko</b>, <b class="say">mały</b></td></tr>
<tr><td>e</td><td>always <b>ε</b>, never silent</td><td><b class="say">dobre</b></td></tr>
</table>
<p>At the end of a word, voiced consonants lose their voice: <b class="say">chleb</b> sounds like "chlep", <b class="say">róg</b> like "ruk", <b class="say">mąż</b> like "monsz".</p>
<div class="callout pl">🇬🇷 Three Greek sounds you already have: <b class="say">c</b> = τσ (<b class="say">cena</b> ≈ τσένα), <b class="say">ch</b> = χ (<b class="say">chata</b> ≈ χάτα), <b class="say">w</b> = β (<b class="say">wazon</b> ≈ βάζον). And <b>j</b> is the γι of <i>γιαγιά</i>: <b class="say">jajo</b> ≈ γιάγιο.</div>`,
    words: ['co', 'noc', 'jestem', 'woda', 'chleb', 'herbata', 'góra', 'ulica', 'łóżko', 'mały', 'dobre', 'róg'],
    pairs: [
      ['lata|years', 'łata|patch'],
      ['laska|walking stick', 'łaska|grace'],
      ['kosa|scythe', 'koza|goat'],
    ],
  },
  {
    id: 's-sz',
    emoji: '🤫',
    title: { en: 'The hard hushing sounds: sz, cz, ż / rz, dż', el: 'Τα «σκληρά» συριστικά: sz, cz, ż / rz, dż' },
    ipa: 'sz · cz · ż = rz · dż',
    el: 'sz = αγγλικό sh · cz = αγγλικό ch · ż / rz = ζ με στρογγυλά χείλη (σαν το s στο «measure»)',
    body: `
<p>Polish has two families of "hushing" sounds. Greek has neither, but English helps. First the <b>hard</b> family: say them with the tongue tip <b>raised</b> and slightly back, lips a little rounded.</p>
<table>
<tr><th>letters</th><th>sound</th><th>example</th></tr>
<tr><td>sz</td><td>English <b>sh</b> in "shop"</td><td><b class="say">szkoła</b>, <b class="say">kasza</b></td></tr>
<tr><td>cz</td><td>English <b>ch</b> in "church"</td><td><b class="say">czas</b>, <b class="say">człowiek</b></td></tr>
<tr><td>ż = rz</td><td>the <b>s</b> in "measure"</td><td><b class="say">żona</b>, <b class="say">rzeka</b></td></tr>
<tr><td>dż</td><td>English <b>j</b> in "jam"</td><td><b class="say">dżem</b>, <b class="say">dżungla</b></td></tr>
</table>
<p><b>ż</b> and <b>rz</b> sound exactly the same; only the spelling differs (like Greek ι, η, υ). After p, t, k, ch, <b>rz</b> loses its voice and sounds like sz: <b class="say">przepraszam</b>, <b class="say">trzy</b>.</p>
<p>The famous one: <b class="say">szcz</b> = sh + ch, as in "fre<b>sh ch</b>eese": <b class="say">szczęście</b> (happiness), <b class="say">Szczecin</b>.</p>
<div class="callout pl">🇬🇷 Greek speakers tend to say all of these as σ or ζ: <i>σκόλα</i> instead of <b class="say">szkoła</b>. Exaggerate at first: round your lips and pull the tongue back, as if you were saying "shhh!" to a child.</div>`,
    words: ['szkoła', 'kasza', 'czas', 'człowiek', 'żona', 'rzeka', 'dżem', 'przepraszam', 'trzy', 'szczęście'],
    pairs: [
      ['sok|juice', 'szok|shock'],
      ['car|tsar', 'czar|charm'],
      ['zupa|soup', 'żupa|salt mine'],
    ],
  },
  {
    id: 's-si',
    emoji: '🪶',
    title: { en: 'The soft hushing sounds: ś, ć, ź, dź', el: 'Τα «μαλακά» συριστικά: ś, ć, ź, dź' },
    ipa: 'ś = si · ć = ci · ź = zi · dź = dzi',
    el: 'ś ≈ σι στο «σιωπή» · ć ≈ τσι στο «τσιγάρο» · ź ≈ ζι · dź ≈ ντζι',
    body: `
<p>The <b>soft</b> family is made with the middle of the tongue <b>pressed against the palate</b>, lips spread as for a smile. They're softer and "thinner" than sz, cz, ż.</p>
<table>
<tr><th>before a consonant / at the end</th><th>before a vowel</th><th>sound</th><th>example</th></tr>
<tr><td>ś</td><td>si</td><td>a soft sh</td><td><b class="say">środa</b>, <b class="say">siostra</b></td></tr>
<tr><td>ć</td><td>ci</td><td>a soft ch</td><td><b class="say">być</b>, <b class="say">ciepło</b></td></tr>
<tr><td>ź</td><td>zi</td><td>a soft zh</td><td><b class="say">źle</b>, <b class="say">zima</b></td></tr>
<tr><td>dź</td><td>dzi</td><td>a soft j</td><td><b class="say">dźwięk</b>, <b class="say">dziecko</b></td></tr>
<tr><td>ń</td><td>ni</td><td>Greek νι in "νιάτα"</td><td><b class="say">koń</b>, <b class="say">nie</b></td></tr>
</table>
<p>The same sound is spelled two ways: with an accent (<b>ś</b>) before a consonant or at the end, and with <b>i</b> (<b>si</b>) before a vowel. In <b class="say">siostra</b> the i is not a separate vowel, it just softens the s.</p>
<div class="callout pl">🇬🇷 Good news: Greek σ, τσ, ζ, ν before ι + vowel are already close to these: <i>νιάτα</i> has a real Polish ń, and the τσι of <i>τσιγάρο</i> is close to the ci of <b class="say">ciasto</b>. The challenge is hearing ś (soft) vs sz (hard): <b class="say">Kasia</b> vs <b class="say">kasza</b>.</div>`,
    words: ['środa', 'siostra', 'być', 'ciepło', 'źle', 'zima', 'dźwięk', 'dziecko', 'koń', 'nie'],
    pairs: [
      ['kasa|cash desk', 'kasza|groats', 'Kasia|Kasia (name)'],
      ['kos|blackbird', 'kosz|basket', 'koś|mow!'],
      ['ci|to you', 'czy|whether'],
    ],
  },
  {
    id: 's-y',
    emoji: '😬',
    title: { en: 'Two kinds of i: i and y', el: 'Δύο είδη ι: i και y' },
    ipa: 'i · y',
    el: 'i = ελληνικό ι · y = ένα πιο «σκοτεινό» ι, με τη γλώσσα πιο πίσω (κάτι ανάμεσα σε ι και ε)',
    body: `
<p>Polish has two i-like vowels, and they change meaning:</p>
<ul>
<li><b>i</b> — exactly Greek <b>ι</b>: <b class="say">mi</b>, <b class="say">pić</b>, <b class="say">ile</b></li>
<li><b>y</b> — a darker vowel: say ι, then pull your tongue <b>back</b> without moving your lips. It's close to the i in English "b<b>i</b>t": <b class="say">my</b>, <b class="say">być</b>, <b class="say">syn</b></li>
</ul>
<p>After sz, cz, ż, rz, c, dz, Polish writes <b>y</b>, never i: <b class="say">szybko</b>, <b class="say">czy</b>, <b class="say">życie</b>, <b class="say">ryba</b>, <b class="say">cytryna</b>.</p>
<div class="callout pl">🇬🇷 Greek ι, η, υ, ει, οι are all one sound. Polish has two, so listen carefully: <b class="say">my</b> (we) vs <b class="say">mi</b> (to me), <b class="say">pył</b> (dust) vs <b class="say">pił</b> (he drank). If in doubt, a Greek ι is understood, but y makes you sound much more Polish.</div>`,
    words: ['mi', 'pić', 'ile', 'my', 'być', 'syn', 'szybko', 'czy', 'życie', 'ryba', 'cytryna'],
    pairs: [
      ['my|we', 'mi|to me'],
      ['pył|dust', 'pił|he drank'],
      ['był|he was', 'bił|he hit'],
    ],
  },
  {
    id: 's-nasal',
    emoji: '👃',
    title: { en: 'The nasal vowels ą and ę', el: 'Τα έρρινα φωνήεντα ą και ę' },
    ipa: 'ą ≈ on · ę ≈ en',
    el: 'ą ≈ ον (όπως στο γαλλικό «bon») · ę ≈ εν · στο τέλος της λέξης το ę ακούγεται σαν απλό ε',
    body: `
<p>Two vowels are said <b>through the nose</b>:</p>
<ul>
<li><b>ą</b> ≈ "on", like French <i>bon</i>: <b class="say">są</b>, <b class="say">mąż</b>, <b class="say">wąski</b></li>
<li><b>ę</b> ≈ "en": <b class="say">ręka</b>, <b class="say">język</b>, <b class="say">często</b></li>
</ul>
<p>Before <b>p, b</b> they become "om / em": <b class="say">ząb</b>, <b class="say">zęby</b>. Before <b>t, d, k, g</b> they become "on / en": <b class="say">kąt</b>, <b class="say">ręka</b>.</p>
<p>At the end of a word, <b>ę</b> is usually just a plain <b>e</b>: <b class="say">idę</b>, <b class="say">proszę</b>, <b class="say">dziękuję</b>. But <b>ą</b> stays nasal: <b class="say">idą</b>, <b class="say">robią</b>.</p>
<div class="callout pl">🇬🇷 Greek has no nasal vowels, but you have <i>καμπάνα</i> and <i>κέντρο</i>, where a vowel meets μ / ν: <b class="say">kąt</b> sounds a bit like "κοντ", <b class="say">ręka</b> like "ρένκα". That's a fine start.</div>`,
    words: ['są', 'mąż', 'wąski', 'ręka', 'język', 'często', 'ząb', 'kąt', 'idę', 'proszę', 'idą'],
    pairs: [
      ['kąt|corner', 'kot|cat'],
      ['wąs|moustache', 'was|you all'],
      ['mąka|flour', 'męka|torment'],
    ],
  },
  {
    id: 's-stress',
    emoji: '🎯',
    title: { en: 'Stress: always the second-to-last syllable', el: 'Ο τόνος: πάντα στην παραλήγουσα' },
    ipa: 'Kra-KÓW · War-SZA-wa · dzię-KU-ję',
    el: 'Ο τόνος πέφτει σχεδόν πάντα στην παραλήγουσα, και δεν σημειώνεται ποτέ',
    body: `
<p>Here Polish is easier than Greek: the stress falls on the <b>second-to-last syllable</b>, almost always, and it's never written.</p>
<ul>
<li><b class="say">Polska</b> (POL-ska) · <b class="say">Warszawa</b> (war-SZA-wa) · <b class="say">dziękuję</b> (dzię-KU-ję)</li>
<li>When the word grows, the stress moves: <b class="say">Kraków</b> (KRA-ków) → <b class="say">Krakowie</b> (kra-KO-wie)</li>
</ul>
<p>Some exceptions put it one syllable earlier: Greek and Latin loanwords like <b class="say">muzyka</b> (MU-zy-ka), <b class="say">fizyka</b>, <b class="say">matematyka</b>, and past forms like <b class="say">byliśmy</b> (BY-li-śmy).</p>
<div class="callout pl">🇬🇷 Don't carry the Greek stress over: <i>μουσική</i> is stressed at the end, but Polish says <b class="say">muzyka</b>; <i>τηλέφωνο</i> is <i>τη-ΛΕ-φω-νο</i>, Polish <b class="say">telefon</b> is te-LE-fon. Count syllables from the end and stress the second one.</div>`,
    words: ['Polska', 'Warszawa', 'dziękuję', 'Kraków', 'Krakowie', 'muzyka', 'telefon', 'uniwersytet', 'restauracja', 'byliśmy'],
    pairs: [],
  },
  {
    id: 's-clusters',
    emoji: '🧩',
    title: { en: 'Consonant clusters and the famous tongue-twisters', el: 'Συμπλέγματα συμφώνων και γλωσσοδέτες' },
    ipa: 'prz · wsz · chrz · szcz',
    el: 'Πολλά σύμφωνα μαζί: πες τα ένα ένα, αργά, χωρίς να βάζεις φωνήεν ανάμεσα',
    body: `
<p>Polish happily puts three or four consonants together: <b class="say">pstrąg</b> (trout), <b class="say">wszystko</b> (everything), <b class="say">chrzan</b> (horseradish).</p>
<p>The trick: say each consonant clearly, and <b>don't add a vowel</b> between them. Remember that <b>sz, cz, rz, ch</b> are each one sound, so <b class="say">wszystko</b> is only "v-sh-y-s-t-k-o".</p>
<p>The most famous Polish tongue-twister:</p>
<p><b class="say">W Szczebrzeszynie chrząszcz brzmi w trzcinie.</b><br>In Szczebrzeszyn a beetle buzzes in the reeds.</p>
<div class="callout pl">🇬🇷 Greek has clusters too (<i>στρώμα</i>, <i>σχολείο</i>, <i>εχθρός</i>), so you're better prepared than most learners. Practise slowly: <b class="say">chrząszcz</b> = χ + ρ + ζ (hard) + ον + σ (hard) + τσ (hard).</div>`,
    words: ['pstrąg', 'wszystko', 'chrzan', 'chrząszcz', 'źdźbło', 'pszczoła', 'Szczecin', 'bezwzględny'],
    pairs: [],
  },
];
