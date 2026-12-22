// Italian grammar micro-lessons, written in Polish for a Polish speaker. Each one is
// short, builds on Polish grammar where it helps (gender in the past tense, aspect,
// "podoba mi się", double negation) and ends with practice items that then join the
// spaced-repetition reviews.
//
// In the HTML, <b class="say">…</b> marks Italian that can be tapped to hear it.
// Exercise types:
//   mc    – { q, options, answer }             (answer = the correct option text)
//   cloze – { it: 'Io {sono} qui.', pl, hint, options }   (options: choices for quick mode and the placement test)
//   type  – { pl, answer: 'alt1 / alt2' }      (translate into Italian)

export const LESSONS = [
  {
    id: 'g01',
    emoji: '⚧️',
    after: 'u02',
    title: { pl: 'Rodzaj i rodzajniki: il, la, un, una', en: 'Gender & articles' },
    body: `
<p>Każdy włoski rzeczownik jest <b>męski</b> albo <b>żeński</b> — rodzaju nijakiego nie ma. Najczęściej widać to po końcówce:</p>
<ul>
<li><b>-o</b> → zwykle męski: <b class="say">il libro</b> (książka), <b class="say">il vino</b></li>
<li><b>-a</b> → zwykle żeński: <b class="say">la casa</b> (dom), <b class="say">la pizza</b></li>
<li><b>-e</b> → męski albo żeński: <b class="say">il pane</b>, <b class="say">la notte</b> — tych trzeba się nauczyć</li>
</ul>
<div class="callout pl">🇵🇱 Masz przewagę: po polsku też myślisz rodzajami. Ale rodzaj bywa inny niż w polskim: <b class="say">la casa</b> (ż) — <i>dom</i> (m), <b class="say">il latte</b> (m) — <i>mleko</i> (n). Dlatego zawsze ucz się słowa <b>razem z rodzajnikiem</b>.</div>
<h3>Rodzajnik określony („ten”)</h3>
<table>
<tr><th></th><th>męski</th><th>żeński</th></tr>
<tr><td>zwykle</td><td><b class="say">il libro</b> → <b class="say">i libri</b></td><td><b class="say">la casa</b> → <b class="say">le case</b></td></tr>
<tr><td>przed samogłoską</td><td><b class="say">l'amico</b> → <b class="say">gli amici</b></td><td><b class="say">l'amica</b> → <b class="say">le amiche</b></td></tr>
<tr><td>przed s + spółgłoska, z</td><td><b class="say">lo studente</b> → <b class="say">gli studenti</b></td><td><b class="say">la studentessa</b></td></tr>
</table>
<h3>Rodzajnik nieokreślony („jakiś, jeden”)</h3>
<p>męski: <b class="say">un libro</b>, <b class="say">uno studente</b> · żeński: <b class="say">una casa</b>, <b class="say">un'amica</b></p>
<div class="callout pl">🇵🇱 Po polsku rodzajników nie ma, więc to nowy nawyk. Włoski prawie nigdy nie zostawia rzeczownika „gołego”: <b class="say">Mi piace il caffè.</b> — Lubię kawę.</div>
<div class="callout tip">💡 W aplikacji kolor słowa podpowiada rodzaj: <span class="fr g-m">niebieski = męski</span>, <span class="fr g-f">czerwony = żeński</span>.</div>`,
    exercises: [
      { type: 'mc', q: '___ casa (dom)', options: ['il', 'la', 'lo'], answer: 'la' },
      { type: 'mc', q: '___ vino (wino)', options: ['il', 'la', 'lo'], answer: 'il' },
      { type: 'mc', q: '___ amico (przyjaciel)', options: ['il', 'lo', "l'"], answer: "l'" },
      { type: 'mc', q: '___ studente (student)', options: ['il', 'lo', 'la'], answer: 'lo' },
      { type: 'mc', q: '___ amici (przyjaciele)', options: ['i', 'gli', 'le'], answer: 'gli' },
      { type: 'mc', q: 'Ho ___ cane. (psa)', options: ['un', 'uno', 'una'], answer: 'un' },
      { type: 'cloze', it: 'Mi piace {il} caffè.', pl: 'Lubię kawę.', hint: 'rodzaj męski', options: ['il', 'la', 'lo', 'i'] },
      { type: 'cloze', it: '{Le} case sono grandi.', pl: 'Domy są duże.', hint: 'liczba mnoga, żeński', options: ['Le', 'I', 'La', 'Gli'] },
      { type: 'cloze', it: 'Ho {una} figlia.', pl: 'Mam córkę.', hint: 'jakaś, żeński', options: ['una', 'un', 'uno', 'le'] },
    ],
  },
  {
    id: 'g02',
    emoji: '🧍',
    after: 'u02',
    title: { pl: 'Essere i avere: być i mieć', en: 'Essere & avere' },
    body: `
<table>
<tr><th colspan="2">essere — być</th><th colspan="2">avere — mieć</th></tr>
<tr><td>io</td><td><b class="say">sono</b></td><td>io</td><td><b class="say">ho</b></td></tr>
<tr><td>tu</td><td><b class="say">sei</b></td><td>tu</td><td><b class="say">hai</b></td></tr>
<tr><td>lui / lei</td><td><b class="say">è</b></td><td>lui / lei</td><td><b class="say">ha</b></td></tr>
<tr><td>noi</td><td><b class="say">siamo</b></td><td>noi</td><td><b class="say">abbiamo</b></td></tr>
<tr><td>voi</td><td><b class="say">siete</b></td><td>voi</td><td><b class="say">avete</b></td></tr>
<tr><td>loro</td><td><b class="say">sono</b></td><td>loro</td><td><b class="say">hanno</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Jak po polsku, końcówka mówi, kto coś robi, więc zaimek zwykle się pomija: <b class="say">Sono stanca.</b> — Jestem zmęczona (nie „ja jestem”). Litera <b>h</b> w <i>ho, hai, ha, hanno</i> jest nieme.</div>
<h3>Tam, gdzie polski i włoski mówią tak samo</h3>
<ul>
<li>Wiek: <b class="say">Ho sessant'anni.</b> — <i>Mam sześćdziesiąt lat.</i> (Anglik powie „jestem”, my i Włosi — „mam”!)</li>
<li><b class="say">Ho fame.</b> — <i>Jestem głodna</i> (dosł. „mam głód”) · <b class="say">Ho sete.</b> — <i>Chce mi się pić</i></li>
<li><b class="say">Ho freddo.</b> — <i>Zimno mi</i> · <b class="say">Ho ragione.</b> — <i>Mam rację</i></li>
</ul>
<h3>Grzecznie: Lei</h3>
<p>Do pana lub pani mówi się <b class="say">Lei</b> + 3. osoba — dokładnie jak po polsku „Czy pani jest…?”: <b class="say">Lei è italiana?</b> — <i>Czy pani jest Włoszką?</i></p>
<div class="callout tip">💡 <b class="say">C'è</b> = jest (gdzieś), <b class="say">ci sono</b> = są: <b class="say">C'è un bar?</b> — <i>Czy jest tu bar?</i></div>`,
    exercises: [
      { type: 'cloze', it: 'Io {sono} polacca.', pl: 'Jestem Polką.', hint: 'essere', options: ['sono', 'è', 'sei', 'ho'] },
      { type: 'cloze', it: 'Noi {siamo} in vacanza.', pl: 'Jesteśmy na wakacjach.', hint: 'essere', options: ['siamo', 'siete', 'sono', 'abbiamo'] },
      { type: 'cloze', it: 'Lei {è} di Roma?', pl: 'Czy pani jest z Rzymu?', hint: 'essere, grzecznie', options: ['è', 'sei', 'ha', 'sono'] },
      { type: 'cloze', it: 'Voi {siete} stanchi?', pl: 'Jesteście zmęczeni?', hint: 'essere', options: ['siete', 'siamo', 'sono', 'avete'] },
      { type: 'cloze', it: 'Tu {hai} fame?', pl: 'Jesteś głodna?', hint: 'avere', options: ['hai', 'sei', 'ha', 'ho'] },
      { type: 'cloze', it: 'Loro {hanno} due figli.', pl: 'Oni mają dwoje dzieci.', hint: 'avere', options: ['hanno', 'sono', 'ha', 'avete'] },
      { type: 'cloze', it: 'Quanti anni {hai}?', pl: 'Ile masz lat?', hint: 'avere', options: ['hai', 'sei', 'ha', 'ho'] },
      { type: 'cloze', it: '{Ci} sono molti turisti.', pl: 'Jest dużo turystów.', hint: 'są (gdzieś)', options: ['Ci', "C'è", 'Si', 'Loro'] },
      { type: 'type', pl: 'Mam sześćdziesiąt lat.', answer: "Ho sessant'anni / Io ho sessant'anni / Ho sessanta anni" },
    ],
  },
  {
    id: 'g03',
    emoji: '🗣️',
    after: 'u03',
    title: { pl: 'Czas teraźniejszy: -are, -ere, -ire', en: 'Present tense' },
    body: `
<p>Włoskie czasowniki dzielą się na trzy grupy według końcówki bezokolicznika. Odcinasz <b>-are / -ere / -ire</b> i dodajesz końcówkę osoby:</p>
<table>
<tr><th></th><th>parlare (mówić)</th><th>prendere (brać)</th><th>dormire (spać)</th></tr>
<tr><td>io</td><td><b class="say">parlo</b></td><td><b class="say">prendo</b></td><td><b class="say">dormo</b></td></tr>
<tr><td>tu</td><td><b class="say">parli</b></td><td><b class="say">prendi</b></td><td><b class="say">dormi</b></td></tr>
<tr><td>lui / lei</td><td><b class="say">parla</b></td><td><b class="say">prende</b></td><td><b class="say">dorme</b></td></tr>
<tr><td>noi</td><td><b class="say">parliamo</b></td><td><b class="say">prendiamo</b></td><td><b class="say">dormiamo</b></td></tr>
<tr><td>voi</td><td><b class="say">parlate</b></td><td><b class="say">prendete</b></td><td><b class="say">dormite</b></td></tr>
<tr><td>loro</td><td><b class="say">parlano</b></td><td><b class="say">prendono</b></td><td><b class="say">dormono</b></td></tr>
</table>
<div class="callout pl">🇵🇱 To działa jak po polsku: <i>mówię, mówisz, mówi</i> — <b class="say">parlo, parli, parla</b>. Końcówka mówi wszystko, więc zaimki (io, tu…) są niepotrzebne. Końcówki -o, -i, -iamo są wspólne dla wszystkich grup.</div>
<h3>Grupa z -isc-</h3>
<p>Część czasowników na -ire dodaje <b>-isc-</b> (poza „noi” i „voi”): <b class="say">capisco, capisci, capisce, capiamo, capite, capiscono</b>. Tak samo <b class="say">finire</b>, <b class="say">pulire</b>, <b class="say">preferire</b>.</p>
<div class="callout tip">👂 Akcent w 3. osobie liczby mnogiej pada daleko od końca: <b class="say">parlano</b> (PAR-la-no), <b class="say">dormono</b> (DOR-mo-no) — nie „parlAno”.</div>`,
    exercises: [
      { type: 'cloze', it: 'Io {parlo} italiano.', pl: 'Mówię po włosku.', hint: 'parlare', options: ['parlo', 'parla', 'parli', 'parlano'] },
      { type: 'cloze', it: 'Tu {lavori} oggi?', pl: 'Pracujesz dziś?', hint: 'lavorare', options: ['lavori', 'lavora', 'lavoro', 'lavorate'] },
      { type: 'cloze', it: 'Noi {prendiamo} un caffè.', pl: 'Bierzemy kawę.', hint: 'prendere', options: ['prendiamo', 'prendete', 'prendono', 'prendo'] },
      { type: 'cloze', it: 'Loro {dormono} molto.', pl: 'Oni dużo śpią.', hint: 'dormire', options: ['dormono', 'dormano', 'dorme', 'dormite'] },
      { type: 'cloze', it: 'Lei {capisce} tutto.', pl: 'Ona wszystko rozumie.', hint: 'capire', options: ['capisce', 'capisci', 'capisco', 'cape'] },
      { type: 'cloze', it: 'Voi {abitate} a Roma?', pl: 'Mieszkacie w Rzymie?', hint: 'abitare', options: ['abitate', 'abitiamo', 'abitano', 'abiti'] },
      { type: 'cloze', it: 'Io {finisco} alle cinque.', pl: 'Kończę o piątej.', hint: 'finire', options: ['finisco', 'fino', 'finisce', 'finisci'] },
      { type: 'mc', q: 'Marco ___ la pasta.', options: ['mangio', 'mangia', 'mangiano'], answer: 'mangia' },
      { type: 'type', pl: 'Nie rozumiem.', answer: 'Non capisco / Io non capisco' },
    ],
  },
  {
    id: 'g04',
    emoji: '👨‍👩‍👧',
    after: 'u04',
    title: { pl: 'Liczba mnoga i przymiotniki', en: 'Plurals & adjectives' },
    body: `
<p>Liczbę mnogą tworzy się, zmieniając ostatnią samogłoskę:</p>
<table>
<tr><th>pojedyncza</th><th>mnoga</th><th>przykład</th></tr>
<tr><td>-o</td><td>-i</td><td><b class="say">il libro</b> → <b class="say">i libri</b></td></tr>
<tr><td>-a</td><td>-e</td><td><b class="say">la casa</b> → <b class="say">le case</b></td></tr>
<tr><td>-e</td><td>-i</td><td><b class="say">il fiore</b> → <b class="say">i fiori</b>, <b class="say">la notte</b> → <b class="say">le notti</b></td></tr>
</table>
<p>Słowa zakończone akcentem lub obce się nie zmieniają: <b class="say">il caffè → i caffè</b>, <b class="say">la città → le città</b>, <b class="say">il bar → i bar</b>.</p>
<h3>Przymiotniki</h3>
<p>Przymiotnik zgadza się z rzeczownikiem — tak jak po polsku. Są dwa typy:</p>
<ul>
<li><b class="say">rosso, rossa, rossi, rosse</b> (czerwony / czerwona / czerwoni / czerwone)</li>
<li><b class="say">grande, grande, grandi, grandi</b> (-e dla obu rodzajów)</li>
</ul>
<div class="callout pl">🇵🇱 Różnica: po polsku przymiotnik stoi zwykle <b>przed</b> rzeczownikiem, po włosku zwykle <b>po</b>: <i>czerwony samochód</i> — <b class="say">una macchina rossa</b>. Kilka krótkich, częstych przymiotników stoi przed: <b class="say">una bella giornata</b>, <b class="say">un piccolo paese</b>.</div>
<div class="callout tip">💡 -co / -ca: <b class="say">amico → amici</b> (ci = [czi]), ale <b class="say">amica → amiche</b> („h” zachowuje dźwięk [k]).</div>`,
    exercises: [
      { type: 'cloze', it: 'Due {libri}, per favore.', pl: 'Dwie książki, proszę.', hint: 'libro', options: ['libri', 'libro', 'libre', 'libra'] },
      { type: 'cloze', it: 'Le {case} sono belle.', pl: 'Domy są ładne.', hint: 'casa', options: ['case', 'casa', 'casi', 'caso'] },
      { type: 'cloze', it: 'Ho due {figli}.', pl: 'Mam dwoje dzieci.', hint: 'figlio', options: ['figli', 'figlio', 'figlia', 'figlie'] },
      { type: 'cloze', it: 'Una macchina {rossa}.', pl: 'Czerwony samochód.', hint: 'rosso', options: ['rossa', 'rosso', 'rossi', 'rosse'] },
      { type: 'cloze', it: 'I ragazzi sono {stanchi}.', pl: 'Chłopcy są zmęczeni.', hint: 'stanco', options: ['stanchi', 'stanci', 'stanco', 'stanche'] },
      { type: 'cloze', it: 'Le città italiane sono {grandi}?', pl: 'Czy włoskie miasta są duże?', hint: 'grande', options: ['grandi', 'grande', 'granda', 'grando'] },
      { type: 'mc', q: 'Due ___, per favore. (kawy)', options: ['caffè', 'caffei', 'caffi'], answer: 'caffè' },
      { type: 'mc', q: 'Le mie ___ (przyjaciółki)', options: ['amice', 'amiche', 'amici'], answer: 'amiche' },
    ],
  },
  {
    id: 'g05',
    emoji: '🫶',
    after: 'u04',
    title: { pl: 'Mój, twój: il mio, la mia', en: 'Possessives' },
    body: `
<table>
<tr><th></th><th>męski</th><th>żeński</th><th>męski lm</th><th>żeński lm</th></tr>
<tr><td>mój</td><td><b class="say">il mio</b></td><td><b class="say">la mia</b></td><td><b class="say">i miei</b></td><td><b class="say">le mie</b></td></tr>
<tr><td>twój</td><td><b class="say">il tuo</b></td><td><b class="say">la tua</b></td><td><b class="say">i tuoi</b></td><td><b class="say">le tue</b></td></tr>
<tr><td>jego / jej / pana / pani</td><td><b class="say">il suo</b></td><td><b class="say">la sua</b></td><td><b class="say">i suoi</b></td><td><b class="say">le sue</b></td></tr>
<tr><td>nasz</td><td><b class="say">il nostro</b></td><td><b class="say">la nostra</b></td><td><b class="say">i nostri</b></td><td><b class="say">le nostre</b></td></tr>
<tr><td>wasz</td><td><b class="say">il vostro</b></td><td><b class="say">la vostra</b></td><td><b class="say">i vostri</b></td><td><b class="say">le vostre</b></td></tr>
<tr><td>ich</td><td><b class="say">il loro</b></td><td><b class="say">la loro</b></td><td><b class="say">i loro</b></td><td><b class="say">le loro</b></td></tr>
</table>
<p>Dwie rzeczy są nowe dla Polaka:</p>
<ul>
<li>Przed zaimkiem stoi <b>rodzajnik</b>: <b class="say">la mia casa</b> — <i>mój dom</i>, <b class="say">i miei amici</b> — <i>moi przyjaciele</i>.</li>
<li><b>Wyjątek: rodzina w liczbie pojedynczej</b> — bez rodzajnika: <b class="say">mia madre</b>, <b class="say">tuo fratello</b>, <b class="say">mio marito</b>. Ale w liczbie mnogiej znów z rodzajnikiem: <b class="say">i miei figli</b>.</li>
</ul>
<div class="callout pl">🇵🇱 Zaimek zgadza się z rzeczą, nie z właścicielem — jak polskie „mój / moja”. Dlatego <b class="say">la sua macchina</b> to <i>jego</i> albo <i>jej</i> samochód: „sua”, bo „macchina” jest żeńska.</div>`,
    exercises: [
      { type: 'mc', q: '___ madre (moja matka)', options: ['Mia', 'La mia', 'Il mio'], answer: 'Mia' },
      { type: 'mc', q: '___ amici (moi przyjaciele)', options: ['I miei', 'Miei', 'Le mie'], answer: 'I miei' },
      { type: 'mc', q: 'Marco e ___ macchina (jego samochód)', options: ['il suo', 'la sua', 'la loro'], answer: 'la sua' },
      { type: 'cloze', it: '{La} mia casa è piccola.', pl: 'Mój dom jest mały.', hint: 'rodzajnik', options: ['La', 'Il', 'Le', 'Lo'] },
      { type: 'cloze', it: 'Questo è il {tuo} libro?', pl: 'Czy to twoja książka?', hint: 'twój', options: ['tuo', 'tua', 'tuoi', 'mio'] },
      { type: 'cloze', it: 'Le {mie} scarpe sono nere.', pl: 'Moje buty są czarne.', hint: 'moje', options: ['mie', 'miei', 'mia', 'mio'] },
      { type: 'cloze', it: 'I {nostri} figli abitano a Londra.', pl: 'Nasze dzieci mieszkają w Londynie.', hint: 'nasze', options: ['nostri', 'nostre', 'nostro', 'vostri'] },
      { type: 'type', pl: 'Mój mąż jest Włochem.', answer: 'Mio marito è italiano' },
    ],
  },
  {
    id: 'g06',
    emoji: '🚫',
    after: 'u06',
    title: { pl: 'Przeczenia i pytania', en: 'Negation & questions' },
    body: `
<h3>Przeczenie: non</h3>
<p><b class="say">non</b> stawiamy przed czasownikiem — dokładnie tak jak polskie „nie”: <b class="say">Non capisco.</b> — <i>Nie rozumiem.</i></p>
<div class="callout pl">🇵🇱 Podwójne przeczenie? Dla Polaka to nic nowego! Po włosku też mówi się „nie… nigdy”, „nie… nic”:
<ul>
<li><b class="say">Non bevo mai il caffè.</b> — <i>Nigdy nie piję kawy.</i></li>
<li><b class="say">Non vedo niente.</b> — <i>Nic nie widzę.</i></li>
<li><b class="say">Non c'è nessuno.</b> — <i>Nikogo nie ma.</i></li>
</ul>Anglicy się tu mylą, a ty powiesz to naturalnie.</div>
<h3>Pytania</h3>
<p>Pytanie tworzy się samą intonacją — jak w polskim pytaniu bez „czy”: <b class="say">Parli italiano?</b> — <i>Mówisz po włosku?</i></p>
<table>
<tr><td><b class="say">chi?</b></td><td>kto?</td><td><b class="say">dove?</b></td><td>gdzie?</td></tr>
<tr><td><b class="say">che cosa?</b></td><td>co?</td><td><b class="say">quando?</b></td><td>kiedy?</td></tr>
<tr><td><b class="say">come?</b></td><td>jak?</td><td><b class="say">perché?</b></td><td>dlaczego?</td></tr>
<tr><td><b class="say">quanto?</b></td><td>ile?</td><td><b class="say">quale?</b></td><td>który?</td></tr>
</table>
<div class="callout tip">👂 Uważaj na wymowę: <b class="say">chi</b> = [ki], <b class="say">che</b> = [ke].</div>`,
    exercises: [
      { type: 'cloze', it: '{Non} parlo tedesco.', pl: 'Nie mówię po niemiecku.', hint: 'nie', options: ['Non', 'No', 'Niente', 'Nessuno'] },
      { type: 'cloze', it: 'Non bevo {mai} il vino.', pl: 'Nigdy nie piję wina.', hint: 'nigdy', options: ['mai', 'niente', 'nessuno', 'ancora'] },
      { type: 'cloze', it: 'Non vedo {niente}.', pl: 'Nic nie widzę.', hint: 'nic', options: ['niente', 'nessuno', 'mai', 'non'] },
      { type: 'cloze', it: 'Non c’è {nessuno}.', pl: 'Nikogo nie ma.', hint: 'nikt', options: ['nessuno', 'niente', 'mai', 'no'] },
      { type: 'mc', q: '___ arrivi? (Kiedy)', options: ['Quando', 'Dove', 'Come'], answer: 'Quando' },
      { type: 'mc', q: '___ abiti? (Gdzie)', options: ['Dove', 'Chi', 'Perché'], answer: 'Dove' },
      { type: 'mc', q: '___ è? (Kto)', options: ['Che', 'Chi', 'Come'], answer: 'Chi' },
      { type: 'type', pl: 'Nie rozumiem.', answer: 'Non capisco / Io non capisco' },
    ],
  },
  {
    id: 'g07',
    emoji: '📍',
    after: 'u06',
    title: { pl: 'al, nel, sul: przyimek + rodzajnik', en: 'Prepositions + articles' },
    body: `
<p>Pięć przyimków łączy się z rodzajnikiem w jedno słowo:</p>
<table>
<tr><th></th><th>il</th><th>lo</th><th>l'</th><th>la</th><th>i</th><th>gli</th><th>le</th></tr>
<tr><td>a (do, w)</td><td>al</td><td>allo</td><td>all'</td><td>alla</td><td>ai</td><td>agli</td><td>alle</td></tr>
<tr><td>di (czyj, z)</td><td>del</td><td>dello</td><td>dell'</td><td>della</td><td>dei</td><td>degli</td><td>delle</td></tr>
<tr><td>da (od, u)</td><td>dal</td><td>dallo</td><td>dall'</td><td>dalla</td><td>dai</td><td>dagli</td><td>dalle</td></tr>
<tr><td>in (w)</td><td>nel</td><td>nello</td><td>nell'</td><td>nella</td><td>nei</td><td>negli</td><td>nelle</td></tr>
<tr><td>su (na)</td><td>sul</td><td>sullo</td><td>sull'</td><td>sulla</td><td>sui</td><td>sugli</td><td>sulle</td></tr>
</table>
<ul>
<li><b class="say">Vado al bar.</b> — <i>Idę do kawiarni.</i></li>
<li><b class="say">Il latte è nel frigorifero.</b> — <i>Mleko jest w lodówce.</i></li>
<li><b class="say">Il pane è sul tavolo.</b> — <i>Chleb jest na stole.</i></li>
<li><b class="say">Vado dal medico.</b> — <i>Idę do lekarza.</i> (da = do kogoś, u kogoś)</li>
<li><b class="say">la casa della nonna</b> — <i>dom babci</i></li>
</ul>
<div class="callout pl">🇵🇱 Tam, gdzie polski zmienia końcówkę (<i>w lodówce, na stole, babci</i>), włoski zmienia przyimek i rodzajnik. Rzeczownik się nie odmienia — przypadków nie ma!</div>`,
    exercises: [
      { type: 'cloze', it: 'Vado {al} bar.', pl: 'Idę do kawiarni.', hint: 'a + il', options: ['al', 'nel', 'dal', 'sul'] },
      { type: 'cloze', it: 'Il latte è {nel} frigorifero.', pl: 'Mleko jest w lodówce.', hint: 'in + il', options: ['nel', 'sul', 'al', 'dal'] },
      { type: 'cloze', it: 'Il pane è {sul} tavolo.', pl: 'Chleb jest na stole.', hint: 'su + il', options: ['sul', 'nel', 'al', 'del'] },
      { type: 'cloze', it: 'Vado {dal} medico.', pl: 'Idę do lekarza.', hint: 'da + il', options: ['dal', 'al', 'nel', 'del'] },
      { type: 'cloze', it: 'La casa {della} nonna.', pl: 'Dom babci.', hint: 'di + la', options: ['della', 'alla', 'dalla', 'nella'] },
      { type: 'cloze', it: 'Le chiavi sono {nella} borsa.', pl: 'Klucze są w torebce.', hint: 'in + la', options: ['nella', 'alla', 'sulla', 'della'] },
      { type: 'cloze', it: 'Andiamo {alla} stazione.', pl: 'Idziemy na dworzec.', hint: 'a + la', options: ['alla', 'nella', 'dalla', 'sulla'] },
      { type: 'mc', q: 'Il gatto dorme ___ letto. (na łóżku)', options: ['sul', 'nel', 'al'], answer: 'sul' },
    ],
  },
  {
    id: 'g08',
    emoji: '❤️',
    after: 'u13',
    title: { pl: 'Mi piace: podoba mi się', en: 'Mi piace' },
    body: `
<p>„Lubię” po włosku buduje się tak jak polskie <b>„podoba mi się”</b>: to rzecz „się podoba”, a osoba stoi w celowniku.</p>
<div class="callout pl">🇵🇱 <b class="say">Mi piace il caffè.</b> = dosłownie <i>„Podoba mi się kawa”</i> → lubię kawę. Polakowi ta konstrukcja przychodzi łatwo — Anglicy muszą się jej uczyć od zera.</div>
<table>
<tr><th>komu?</th><th>jedna rzecz / czynność</th><th>wiele rzeczy</th></tr>
<tr><td>mi (mnie)</td><td><b class="say">mi piace</b></td><td><b class="say">mi piacciono</b></td></tr>
<tr><td>ti (tobie)</td><td><b class="say">ti piace</b></td><td><b class="say">ti piacciono</b></td></tr>
<tr><td>gli (jemu)</td><td><b class="say">gli piace</b></td><td><b class="say">gli piacciono</b></td></tr>
<tr><td>le (jej, pani)</td><td><b class="say">le piace</b></td><td><b class="say">le piacciono</b></td></tr>
<tr><td>ci (nam)</td><td><b class="say">ci piace</b></td><td><b class="say">ci piacciono</b></td></tr>
<tr><td>vi (wam)</td><td><b class="say">vi piace</b></td><td><b class="say">vi piacciono</b></td></tr>
</table>
<ul>
<li><b class="say">Mi piace cucinare.</b> — <i>Lubię gotować.</i> (czynność = liczba pojedyncza)</li>
<li><b class="say">Mi piacciono i fiori.</b> — <i>Lubię kwiaty.</i></li>
<li><b class="say">Non mi piace il tè.</b> — <i>Nie lubię herbaty.</i></li>
<li><b class="say">A Marco piace il calcio.</b> — <i>Marco lubi piłkę nożną.</i></li>
</ul>`,
    exercises: [
      { type: 'cloze', it: 'Mi {piace} il caffè.', pl: 'Lubię kawę.', hint: 'jedna rzecz', options: ['piace', 'piacciono', 'piaccio', 'piaci'] },
      { type: 'cloze', it: 'Mi {piacciono} i fiori.', pl: 'Lubię kwiaty.', hint: 'wiele rzeczy', options: ['piacciono', 'piace', 'piaccio', 'piacete'] },
      { type: 'cloze', it: '{Ti} piace la pizza?', pl: 'Lubisz pizzę?', hint: 'tobie', options: ['Ti', 'Tu', 'Mi', 'Vi'] },
      { type: 'cloze', it: 'Non mi {piace} il tè.', pl: 'Nie lubię herbaty.', hint: 'jedna rzecz', options: ['piace', 'piacciono', 'piaccio', 'piaci'] },
      { type: 'cloze', it: 'Ci {piacciono} gli animali.', pl: 'Lubimy zwierzęta.', hint: 'wiele rzeczy', options: ['piacciono', 'piace', 'piacciamo', 'piacete'] },
      { type: 'mc', q: '___ piace viaggiare. (Jemu)', options: ['Gli', 'Le', 'Mi'], answer: 'Gli' },
      { type: 'mc', q: '___ piace la musica? (Pani)', options: ['Gli', 'Le', 'Ti'], answer: 'Le' },
      { type: 'type', pl: 'Lubię gotować.', answer: 'Mi piace cucinare' },
    ],
  },
  {
    id: 'g09',
    emoji: '✅',
    after: 'u14',
    title: { pl: 'Przeszły (1): ho mangiato', en: 'Past tense with avere' },
    body: `
<p>Najczęstszy czas przeszły, <b>passato prossimo</b>, składa się z dwóch części: <b>avere</b> w czasie teraźniejszym + imiesłów.</p>
<table>
<tr><th>bezokolicznik</th><th>imiesłów</th><th>przykład</th></tr>
<tr><td>-are</td><td>-ato</td><td><b class="say">ho mangiato</b> — jadłam / zjadłam</td></tr>
<tr><td>-ere</td><td>-uto</td><td><b class="say">ho avuto</b> — miałam</td></tr>
<tr><td>-ire</td><td>-ito</td><td><b class="say">ho dormito</b> — spałam</td></tr>
</table>
<p>Częste nieregularne: <b class="say">fatto</b> (fare), <b class="say">detto</b> (dire), <b class="say">preso</b> (prendere), <b class="say">visto</b> (vedere), <b class="say">letto</b> (leggere), <b class="say">scritto</b> (scrivere), <b class="say">bevuto</b> (bere).</p>
<div class="callout pl">🇵🇱 Z „avere” imiesłów się <b>nie zmienia</b>: <b class="say">ho mangiato</b> to i <i>jadłam</i>, i <i>jadłem</i>. Rodzaj pojawia się dopiero z „essere” — o tym w następnej lekcji.</div>
<div class="callout tip">💡 <b class="say">Ieri ho lavorato molto.</b> — <i>Wczoraj dużo pracowałam.</i> Słowa czasu (ieri, stamattina, l'anno scorso) pomagają rozpoznać przeszłość.</div>`,
    exercises: [
      { type: 'cloze', it: 'Ieri {ho} lavorato molto.', pl: 'Wczoraj dużo pracowałam.', hint: 'avere', options: ['ho', 'sono', 'ha', 'hai'] },
      { type: 'cloze', it: 'Abbiamo {mangiato} la pizza.', pl: 'Zjedliśmy pizzę.', hint: 'mangiare', options: ['mangiato', 'mangiare', 'mangiamo', 'mangiati'] },
      { type: 'cloze', it: 'Hai {finito}?', pl: 'Skończyłaś?', hint: 'finire', options: ['finito', 'finisci', 'finire', 'finuto'] },
      { type: 'cloze', it: 'Ho {fatto} la spesa.', pl: 'Zrobiłam zakupy.', hint: 'fare', options: ['fatto', 'faciuto', 'fare', 'faccio'] },
      { type: 'cloze', it: 'Ho {letto} un bel libro.', pl: 'Przeczytałam dobrą książkę.', hint: 'leggere', options: ['letto', 'leggiuto', 'leggere', 'leggo'] },
      { type: 'cloze', it: 'Avete {visto} il film?', pl: 'Widzieliście ten film?', hint: 'vedere', options: ['visto', 'vedere', 'vedete', 'vista'] },
      { type: 'cloze', it: 'Hanno {preso} il treno.', pl: 'Pojechali pociągiem.', hint: 'prendere', options: ['preso', 'prenduto', 'prendono', 'prendere'] },
      { type: 'type', pl: 'Kupiłam chleb.', answer: 'Ho comprato il pane / Ho comprato del pane' },
    ],
  },
  {
    id: 'g10',
    emoji: '🪞',
    after: 'u14',
    title: { pl: 'Czasowniki zwrotne: mi lavo', en: 'Reflexive verbs' },
    body: `
<p>Czasowniki z <b>-si</b> na końcu (<b class="say">lavarsi</b>, <b class="say">alzarsi</b>, <b class="say">chiamarsi</b>) to polskie czasowniki z „się”.</p>
<table>
<tr><td>io</td><td><b class="say">mi lavo</b></td><td>myję się</td></tr>
<tr><td>tu</td><td><b class="say">ti lavi</b></td><td>myjesz się</td></tr>
<tr><td>lui / lei</td><td><b class="say">si lava</b></td><td>myje się</td></tr>
<tr><td>noi</td><td><b class="say">ci laviamo</b></td><td>myjemy się</td></tr>
<tr><td>voi</td><td><b class="say">vi lavate</b></td><td>myjecie się</td></tr>
<tr><td>loro</td><td><b class="say">si lavano</b></td><td>myją się</td></tr>
</table>
<div class="callout pl">🇵🇱 Różnica: polskie „się” jest zawsze takie samo, a włoskie zmienia się z osobą: <b>mi</b>, <b>ti</b>, <b>si</b>, <b>ci</b>, <b>vi</b>, <b>si</b> — i stoi <b>przed</b> czasownikiem. <b class="say">Mi chiamo Anna</b> = dosłownie „siebie nazywam Anna”.</div>
<p>W czasie przeszłym zwrotne idą z <b>essere</b>: <b class="say">Mi sono alzata presto.</b> — <i>Wstałam wcześnie.</i></p>
<div class="callout tip">💡 Nie wszystko się pokrywa: <b class="say">studiare</b> = uczyć się (bez „si”), a <b class="say">riposarsi</b> = odpoczywać (z „si”).</div>`,
    exercises: [
      { type: 'cloze', it: '{Mi} chiamo Anna.', pl: 'Nazywam się Anna.', hint: 'ja', options: ['Mi', 'Si', 'Ti', 'Io'] },
      { type: 'cloze', it: 'Come {ti} chiami?', pl: 'Jak się nazywasz?', hint: 'ty', options: ['ti', 'tu', 'si', 'mi'] },
      { type: 'cloze', it: 'Noi {ci} alziamo presto.', pl: 'Wstajemy wcześnie.', hint: 'my', options: ['ci', 'si', 'vi', 'noi'] },
      { type: 'cloze', it: 'Lei si {sveglia} alle sette.', pl: 'Ona budzi się o siódmej.', hint: 'svegliarsi', options: ['sveglia', 'svegli', 'sveglio', 'svegliano'] },
      { type: 'cloze', it: 'Voi {vi} riposate?', pl: 'Odpoczywacie?', hint: 'wy', options: ['vi', 'ci', 'si', 'voi'] },
      { type: 'cloze', it: 'Stamattina mi sono {alzata} tardi.', pl: 'Dziś rano wstałam późno.', hint: 'alzarsi, kobieta', options: ['alzata', 'alzare', 'alzo', 'alza'] },
      { type: 'mc', q: 'Loro ___ vestono.', options: ['si', 'ci', 'vi'], answer: 'si' },
    ],
  },
  {
    id: 'g11',
    emoji: '🚶',
    after: 'u16',
    title: { pl: 'Przeszły (2): sono andata', en: 'Past tense with essere' },
    body: `
<p>Czasowniki ruchu i zmiany (<b>iść, przyjść, wyjechać, wrócić, wyjść, zostać, urodzić się</b>) i samo <b>essere</b> tworzą czas przeszły z <b>essere</b>:</p>
<table>
<tr><td>io</td><td><b class="say">sono andato</b> / <b class="say">sono andata</b></td><td>poszedłem / poszłam</td></tr>
<tr><td>tu</td><td><b class="say">sei andato / andata</b></td><td>poszedłeś / poszłaś</td></tr>
<tr><td>lui / lei</td><td><b class="say">è andato / andata</b></td><td>poszedł / poszła</td></tr>
<tr><td>noi</td><td><b class="say">siamo andati / andate</b></td><td>poszliśmy / poszłyśmy</td></tr>
<tr><td>voi</td><td><b class="say">siete andati / andate</b></td><td>poszliście / poszłyście</td></tr>
<tr><td>loro</td><td><b class="say">sono andati / andate</b></td><td>poszli / poszły</td></tr>
</table>
<div class="callout pl">🇵🇱 Tu masz ogromną przewagę: po polsku czas przeszły też ma rodzaj — <i>poszłam / poszedłem</i>. Włoski robi dokładnie to samo: <b class="say">sono andata</b> (kobieta), <b class="say">sono andato</b> (mężczyzna). Anglicy muszą o tym pamiętać, ty robisz to odruchowo.</div>
<p>Najczęstsze z essere: <b class="say">andare</b>, <b class="say">venire</b>, <b class="say">arrivare</b>, <b class="say">partire</b>, <b class="say">tornare</b>, <b class="say">uscire</b>, <b class="say">entrare</b>, <b class="say">restare</b>, <b class="say">nascere</b> (sono nata = urodziłam się), <b class="say">essere</b> (sono stata = byłam).</p>`,
    exercises: [
      { type: 'cloze', it: 'Ieri {sono} andata al mare.', pl: 'Wczoraj pojechałam nad morze.', hint: 'essere', options: ['sono', 'ho', 'è', 'hai'] },
      { type: 'cloze', it: 'Anna è {arrivata} ieri.', pl: 'Anna przyjechała wczoraj.', hint: 'arrivare', options: ['arrivata', 'arrivato', 'arrivate', 'arriva'] },
      { type: 'cloze', it: 'Marco è {partito} stamattina.', pl: 'Marco wyjechał dziś rano.', hint: 'partire', options: ['partito', 'partita', 'partiti', 'parte'] },
      { type: 'cloze', it: 'Siamo {tornati} a casa tardi.', pl: 'Wróciliśmy do domu późno.', hint: 'tornare', options: ['tornati', 'tornato', 'tornata', 'torniamo'] },
      { type: 'cloze', it: 'Le ragazze sono {uscite}.', pl: 'Dziewczyny wyszły.', hint: 'uscire', options: ['uscite', 'usciti', 'uscita', 'uscito'] },
      { type: 'mc', q: 'Io ___ andata a Roma.', options: ['ho', 'sono'], answer: 'sono' },
      { type: 'mc', q: 'Io ___ mangiato bene.', options: ['ho', 'sono'], answer: 'ho' },
      { type: 'type', pl: 'Byłam w Rzymie.', answer: 'Sono stata a Roma / Io sono stata a Roma' },
    ],
  },
  {
    id: 'g12',
    emoji: '🔮',
    after: 'u16',
    title: { pl: 'Czas przyszły: farò, andrò', en: 'Future tense' },
    body: `
<p>Futuro to jedno słowo: temat + końcówki <b>-ò, -ai, -à, -emo, -ete, -anno</b>. W czasownikach na -are „a” zmienia się w „e”:</p>
<table>
<tr><td>io</td><td><b class="say">parlerò</b></td><td>będę mówić</td></tr>
<tr><td>tu</td><td><b class="say">parlerai</b></td><td>będziesz mówić</td></tr>
<tr><td>lui / lei</td><td><b class="say">parlerà</b></td><td>będzie mówić</td></tr>
<tr><td>noi</td><td><b class="say">parleremo</b></td><td>będziemy mówić</td></tr>
<tr><td>voi</td><td><b class="say">parlerete</b></td><td>będziecie mówić</td></tr>
<tr><td>loro</td><td><b class="say">parleranno</b></td><td>będą mówić</td></tr>
</table>
<p>Najczęstsze nieregularne: <b class="say">sarò</b> (będę), <b class="say">avrò</b> (będę mieć), <b class="say">andrò</b>, <b class="say">farò</b>, <b class="say">verrò</b>, <b class="say">potrò</b>, <b class="say">dovrò</b>, <b class="say">vorrò</b>.</p>
<div class="callout pl">🇵🇱 Jak po polsku, o najbliższej przyszłości często mówi się czasem teraźniejszym: <b class="say">Domani vado a Roma.</b> — <i>Jutro jadę do Rzymu.</i> Futuro służy też do zgadywania: <b class="say">Sarà stanco.</b> — <i>Pewnie jest zmęczony.</i></div>
<div class="callout tip">👂 Akcent jest na końcu: <b class="say">parlerò</b>, <b class="say">parlerà</b> — tak odróżnisz go od teraźniejszego „parlo, parla”.</div>`,
    exercises: [
      { type: 'cloze', it: 'Domani {andrò} al mare.', pl: 'Jutro pojadę nad morze.', hint: 'andare', options: ['andrò', 'andrà', 'andrai', 'andavo'] },
      { type: 'cloze', it: 'L’anno prossimo {parlerò} bene l’italiano.', pl: 'W przyszłym roku będę dobrze mówić po włosku.', hint: 'parlare', options: ['parlerò', 'parlerà', 'parlerai', 'parlavo'] },
      { type: 'cloze', it: 'Che tempo {farà} domani?', pl: 'Jaka będzie jutro pogoda?', hint: 'fare', options: ['farà', 'farò', 'farai', 'faceva'] },
      { type: 'cloze', it: '{Saremo} a casa alle otto.', pl: 'Będziemy w domu o ósmej.', hint: 'essere, my', options: ['Saremo', 'Sarete', 'Saranno', 'Eravamo'] },
      { type: 'cloze', it: 'Quando {verrai} in Italia?', pl: 'Kiedy przyjedziesz do Włoch?', hint: 'venire', options: ['verrai', 'verrà', 'verrò', 'venivi'] },
      { type: 'cloze', it: 'Lo {comprerò} domani.', pl: 'Kupię to jutro.', hint: 'comprare', options: ['comprerò', 'comprerà', 'comprerai', 'compravo'] },
      { type: 'mc', q: 'Marco non risponde… ___ stanco. (pewnie jest)', options: ['Sarà', 'È stato', 'Era'], answer: 'Sarà' },
    ],
  },
  {
    id: 'g13',
    emoji: '⏳',
    after: 'u20',
    title: { pl: 'Imperfetto czy passato prossimo? (aspekt!)', en: 'Imperfetto vs passato prossimo' },
    body: `
<p>Włoski ma dwa główne czasy przeszłe. Imperfetto tworzy się łatwo: odcinasz -re i dodajesz <b>-vo, -vi, -va, -vamo, -vate, -vano</b>: <b class="say">parlavo</b>, <b class="say">avevo</b>, <b class="say">dormivo</b>. Nieregularne jest głównie <b class="say">ero, eri, era…</b> (byłam / byłem).</p>
<div class="callout pl">🇵🇱 Masz tu wielką przewagę: to prawie to samo co polski <b>aspekt</b>!
<ul>
<li><b>imperfetto</b> ≈ niedokonany — tło, opis, zwyczaj, coś w trakcie: <b class="say">leggevo</b> — <i>czytałam</i></li>
<li><b>passato prossimo</b> ≈ dokonany — konkretne, zakończone zdarzenie: <b class="say">ho letto</b> — <i>przeczytałam</i></li>
</ul>
<b class="say">Mentre leggevo, è arrivato Marco.</b> — <i>Kiedy czytałam, przyszedł Marco.</i></div>
<ul>
<li>Zwyczaj: <b class="say">Da bambina abitavo in campagna.</b> — <i>Jako dziecko mieszkałam na wsi.</i></li>
<li>Opis: <b class="say">Faceva freddo e pioveva.</b> — <i>Było zimno i padało.</i></li>
<li>Zdarzenie: <b class="say">Ieri ho fatto una torta.</b> — <i>Wczoraj upiekłam ciasto.</i></li>
</ul>
<div class="callout tip">⚠️ Jedna pułapka: zamknięty okres czasu („przez trzy lata”, „cały dzień”) to passato prossimo, chociaż po polsku powiesz to niedokonanym: <b class="say">Ho abitato a Roma per tre anni.</b> — <i>Mieszkałam w Rzymie trzy lata.</i> Ważne jest, że okres się skończył.</div>`,
    exercises: [
      { type: 'mc', q: 'Da bambina ___ in campagna. (mieszkałam)', options: ['abitavo', 'ho abitato'], answer: 'abitavo' },
      { type: 'mc', q: 'Ieri ___ una torta. (upiekłam)', options: ['facevo', 'ho fatto'], answer: 'ho fatto' },
      { type: 'mc', q: 'Mentre ___, è suonato il telefono. (spałam)', options: ['dormivo', 'ho dormito'], answer: 'dormivo' },
      { type: 'mc', q: '___ a Roma per tre anni. (mieszkałam — zamknięty okres)', options: ['Abitavo', 'Ho abitato'], answer: 'Ho abitato' },
      { type: 'mc', q: 'Ogni estate ___ al mare. (jeździliśmy)', options: ['andavamo', 'siamo andati'], answer: 'andavamo' },
      { type: 'cloze', it: 'Quando ero giovane, {lavoravo} molto.', pl: 'Kiedy byłam młoda, dużo pracowałam.', hint: 'lavorare, zwyczaj', options: ['lavoravo', 'lavorerò', 'lavorava', 'lavoravi'] },
      { type: 'cloze', it: 'Da bambina {ero} molto timida.', pl: 'Jako dziecko byłam bardzo nieśmiała.', hint: 'essere', options: ['ero', 'era', 'sarò', 'eri'] },
      { type: 'cloze', it: 'Faceva freddo e {pioveva}.', pl: 'Było zimno i padało.', hint: 'piovere, opis', options: ['pioveva', 'pioverà', 'piovere', 'piovevano'] },
    ],
  },
];
