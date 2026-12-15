// Italian pronunciation for Polish speakers, in Polish.
// Good news first: Italian sounds are close to Polish (a clear r, pure vowels, no nasal
// vowels), so the work is mostly reading rules (c, g, gn, gli, sc), double consonants
// and stress. Minimal-pair drills use several voices where the device has them
// (High Variability Phonetic Training: Logan, Lively & Pisoni, 1991; Thomson, 2018).
//
// pairs: each entry is a group of real words that differ by one sound, "word|meaning".

export const SOUNDS = [
  {
    id: 's-spell',
    emoji: '🔤',
    title: { pl: 'Czytanie: pisownia → wymowa', en: 'Reading Italian: spelling → sound' },
    ipa: 'ch · gn · gli · sc · z',
    pl: 'ch = k · gn = ń · gli = li · sce/sci = sz · z = c / dz',
    body: `
<p>Włoski czyta się prawie tak, jak się pisze — a większość dźwięków znasz z polskiego. Trzeba tylko poznać kilka zasad:</p>
<table>
<tr><th>pisownia</th><th>po polsku brzmi jak</th><th>przykład</th></tr>
<tr><td>ce, ci</td><td><b>cze, czi</b></td><td><b class="say">cena</b>, <b class="say">ciao</b></td></tr>
<tr><td>che, chi</td><td><b>ke, ki</b></td><td><b class="say">che</b>, <b class="say">chiesa</b></td></tr>
<tr><td>ge, gi</td><td><b>dże, dżi</b></td><td><b class="say">gelato</b>, <b class="say">giorno</b></td></tr>
<tr><td>ghe, ghi</td><td><b>ge, gi</b></td><td><b class="say">spaghetti</b>, <b class="say">ghiaccio</b></td></tr>
<tr><td>sce, sci</td><td><b>sze, szi</b></td><td><b class="say">pesce</b>, <b class="say">sciare</b></td></tr>
<tr><td>gn</td><td><b>ń</b></td><td><b class="say">bagno</b>, <b class="say">montagna</b></td></tr>
<tr><td>gli</td><td><b>li</b> (miękkie, jak „liść”)</td><td><b class="say">figlio</b>, <b class="say">famiglia</b></td></tr>
<tr><td>z, zz</td><td><b>c</b> albo <b>dz</b></td><td><b class="say">pizza</b>, <b class="say">zero</b></td></tr>
<tr><td>qu</td><td><b>kł</b></td><td><b class="say">quattro</b>, <b class="say">quando</b></td></tr>
<tr><td>h</td><td>nieme</td><td><b class="say">ho</b>, <b class="say">hotel</b></td></tr>
<tr><td>r</td><td><b>r</b> — jak po polsku!</td><td><b class="say">Roma</b>, <b class="say">grazie</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Włoskie <b>r</b> jest takie samo jak polskie — wiele osób uczących się włoskiego bardzo ci go zazdrości.</div>`,
    words: ['ciao', 'chiesa', 'gelato', 'spaghetti', 'pesce', 'bagno', 'figlio', 'pizza', 'quattro', 'grazie'],
    pairs: [
      ['pesce|ryba', 'pesche|brzoskwinie'],
      ['sono|jestem', 'sogno|sen'],
      ['campana|dzwon', 'campagna|wieś'],
      ['fili|nici', 'figli|dzieci'],
    ],
  },
  {
    id: 's-c',
    emoji: '☕',
    title: { pl: 'C i G: cz czy k? dż czy g?', en: 'C and G' },
    ipa: 'ca co cu · ce ci · cia cio',
    pl: 'ca = ka · ce = cze · cia = cza · ga = ga · ge = dże · gia = dża',
    body: `
<p>To najważniejsza zasada czytania i największa pułapka dla Polaków, bo polskie „c” czyta się zupełnie inaczej:</p>
<table>
<tr><th></th><th>+ a, o, u</th><th>+ e, i</th></tr>
<tr><td><b>c</b></td><td>[k]: <b class="say">casa</b>, <b class="say">come</b>, <b class="say">cucina</b></td><td>[cz]: <b class="say">cena</b>, <b class="say">cinema</b></td></tr>
<tr><td><b>g</b></td><td>[g]: <b class="say">gatto</b>, <b class="say">gola</b></td><td>[dż]: <b class="say">gelato</b>, <b class="say">giro</b></td></tr>
</table>
<ul>
<li>Chcesz [k] przed e, i? Dodaj <b>h</b>: <b class="say">che</b>, <b class="say">chi</b>, <b class="say">spaghetti</b>.</li>
<li>Chcesz [cz] lub [dż] przed a, o, u? Dodaj <b>i</b>, którego się nie czyta: <b class="say">ciao</b> = [czao], <b class="say">giorno</b> = [dżorno], <b class="say">Giulia</b>.</li>
</ul>
<div class="callout pl">🇵🇱 Uwaga na odruch: <b class="say">cena</b> to [CZE-na] (kolacja), a nie polska „cena”. <b class="say">Ciao</b> to [czao], nie „ciao” z polskim „ci”.</div>`,
    words: ['casa', 'cena', 'chiesa', 'ciao', 'gatto', 'gelato', 'giorno', 'spaghetti', 'cucina', 'cioccolato'],
    pairs: [
      ['ci|nam; tam', 'chi|kto'],
      ['Cina|Chiny', 'china|stok'],
      ['giro|przejażdżka', 'ghiro|popielica'],
      ['getto|strumień', 'ghetto|getto'],
    ],
  },
  {
    id: 's-double',
    emoji: '✌️',
    title: { pl: 'Podwójne spółgłoski: nono czy nonno?', en: 'Double consonants' },
    ipa: 'nn · tt · ll · pp',
    pl: 'nonno = non-no · fatto = fat-to · palla = pal-la',
    body: `
<p>Podwójną spółgłoskę wymawia się <b>dłużej</b> — z małym zatrzymaniem. To nie ozdoba pisowni: zmienia znaczenie słowa!</p>
<ul>
<li><b class="say">nono</b> (dziewiąty) — <b class="say">nonno</b> (dziadek)</li>
<li><b class="say">sete</b> (pragnienie) — <b class="say">sette</b> (siedem)</li>
<li><b class="say">pala</b> (łopata) — <b class="say">palla</b> (piłka)</li>
<li><b class="say">caro</b> (drogi) — <b class="say">carro</b> (wóz)</li>
</ul>
<div class="callout pl">🇵🇱 Polski też to zna: porównaj <i>lekki</i> i <i>leki</i>, <i>Anna</i> i <i>Ana</i>, <i>wanna</i>. Przy „tt”, „pp”, „cc” zatrzymaj się na moment przed spółgłoską: <b class="say">fatto</b> = [fat-to], <b class="say">pappa</b> = [pap-pa].</div>`,
    words: ['nonno', 'sette', 'palla', 'carro', 'fatto', 'notte', 'penna', 'mamma', 'cappuccino', 'bello'],
    pairs: [
      ['nono|dziewiąty', 'nonno|dziadek'],
      ['sete|pragnienie', 'sette|siedem'],
      ['pala|łopata', 'palla|piłka'],
      ['caro|drogi', 'carro|wóz'],
      ['papa|papież', 'pappa|papka'],
      ['fato|los', 'fatto|fakt; zrobiony'],
      ['casa|dom', 'cassa|kasa'],
      ['pena|kara', 'penna|długopis'],
      ['sono|jestem', 'sonno|senność'],
      ['copia|kopia', 'coppia|para'],
    ],
  },
  {
    id: 's-stress',
    emoji: '🎯',
    title: { pl: 'Akcent: papa czy papà?', en: 'Stress' },
    ipa: 'ˈcasa · ˈmusica · città',
    pl: 'zwykle przedostatnia sylaba — jak po polsku!',
    body: `
<p>Dobra wiadomość: najczęściej akcent pada na <b>przedostatnią sylabę</b> — tak jak po polsku: <b class="say">casa</b> (CA-sa), <b class="say">amico</b> (a-MI-co), <b class="say">italiano</b> (ita-LIA-no).</p>
<p>Są dwa wyjątki, na które warto uważać:</p>
<ul>
<li><b>Akcent na końcu</b> — wtedy jest zapisany kreską: <b class="say">città</b>, <b class="say">caffè</b>, <b class="say">perché</b>, <b class="say">papà</b>. Zmienia znaczenie: <b class="say">papa</b> (papież) — <b class="say">papà</b> (tata).</li>
<li><b>Akcent na trzeciej sylabie od końca</b> — nie jest zapisany, trzeba go zapamiętać ze słuchu: <b class="say">musica</b> (MU-si-ca), <b class="say">macchina</b> (MAC-chi-na), <b class="say">telefono</b> (te-LE-fo-no), <b class="say">parlano</b> (PAR-la-no).</li>
</ul>
<div class="callout pl">🇵🇱 Polski odruch to akcent na przedostatniej sylabie, więc „muZYka” i „maCHIna” brzmią po polsku dobrze, ale po włosku źle. Dlatego słuchaj i powtarzaj na głos.</div>`,
    words: ['musica', 'macchina', 'telefono', 'città', 'caffè', 'perché', 'papà', 'parlano', 'tavolo', 'università'],
    pairs: [
      ['papa|papież', 'papà|tata'],
      ['parlo|mówię', 'parlò|powiedział (dawno)'],
      ['compro|kupuję', 'comprò|kupił (dawno)'],
      ['mangio|jem', 'mangiò|zjadł (dawno)'],
      ['ballo|taniec', 'ballò|tańczył (dawno)'],
    ],
  },
  {
    id: 's-vowels',
    emoji: '🎵',
    title: { pl: 'Samogłoski: czyste i pełne', en: 'Pure vowels' },
    ipa: 'a · e · i · o · u',
    pl: 'i to zawsze i (nigdy y) · końcówki wymawiaj w pełni',
    body: `
<p>Włoskie samogłoski są proste: <b>a, e, i, o, u</b> — bez nosowych, bez redukcji. Trzy rady dla Polaka:</p>
<ul>
<li><b>„i” to zawsze [i], nigdy [y].</b> Polski odruch to „dy, ty”, ale po włosku <b class="say">di</b>, <b class="say">ti</b>, <b class="say">vini</b> mają czyste [i].</li>
<li><b>Wymawiaj końcówki w pełni.</b> To one niosą znaczenie: <b class="say">ragazzo</b> (chłopak) — <b class="say">ragazza</b> (dziewczyna) — <b class="say">ragazzi</b> (chłopcy).</li>
<li><b>„u” to polskie [u]</b>, a „o” jest jak polskie „o”: <b class="say">uno</b>, <b class="say">luna</b>, <b class="say">sole</b>.</li>
</ul>
<div class="callout pl">🇵🇱 Włosi rozróżniają e i o „otwarte” i „zamknięte” (<i>bèllo</i>, <i>séra</i>), ale nawet sami Włosi z różnych regionów mówią tu różnie. Na początek nie musisz się tym przejmować — mów czysto i wyraźnie.</div>`,
    words: ['di', 'ti', 'vini', 'ragazzo', 'ragazza', 'ragazzi', 'uno', 'luna', 'sole', 'bello'],
    pairs: [],
  },
  {
    id: 's-melody',
    emoji: '🎶',
    title: { pl: 'Melodia zdania i pytania', en: 'Sentence melody' },
    ipa: '↗ ?  ↘ .',
    pl: 'pytanie = ta sama melodia co po polsku, w górę na końcu',
    body: `
<p>Włoski brzmi „śpiewnie”, bo samogłoski są pełne, a słowa łączą się w płynne frazy. Kilka rzeczy jest jak po polsku:</p>
<ul>
<li>Pytanie tak/nie robi się <b>samą melodią</b>, bez „czy”: <b class="say">Parli italiano?</b> ↗ — <b class="say">Parli italiano.</b> ↘</li>
<li>Słowa się łączą: <b class="say">Come stai?</b> brzmi jak jedno słowo [komestai].</li>
<li>Emocje słychać w melodii: <b class="say">Che bello!</b>, <b class="say">Mamma mia!</b></li>
</ul>
<div class="callout tip">🗣️ Najlepsze ćwiczenie: słuchaj całego zdania i powtarzaj je od razu, naśladując melodię (shadowing). Znajdziesz to w zakładce Ćwiczenia → Mówienie.</div>`,
    words: ['Parli italiano?', 'Parli italiano.', 'Come stai?', 'Che bello!', 'Mamma mia!', 'Vorrei un caffè, per favore.', 'Dov’è la stazione?'],
    pairs: [],
  },
];
