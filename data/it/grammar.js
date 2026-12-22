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
  {
    id: 'g14',
    emoji: '👉',
    after: 'u18',
    title: { pl: 'Go, ją, je: lo, la, li, le', en: 'Direct object pronouns' },
    body: `
<p>Zamiast powtarzać rzeczownik, wstawiasz krótki zaimek: <b class="say">Compro la gonna.</b> → <b class="say">La compro.</b> — <i>Kupuję ją.</i></p>
<table>
<tr><td><b class="say">mi</b></td><td>mnie</td><td><b class="say">ci</b></td><td>nas</td></tr>
<tr><td><b class="say">ti</b></td><td>cię, ciebie</td><td><b class="say">vi</b></td><td>was</td></tr>
<tr><td><b class="say">lo</b></td><td>go (rodzaj męski)</td><td><b class="say">li</b></td><td>ich, je (męski)</td></tr>
<tr><td><b class="say">la</b></td><td>ją; panią / pana</td><td><b class="say">le</b></td><td>je (żeński)</td></tr>
</table>
<p>Zaimek stoi <b>przed</b> czasownikiem: <b class="say">Non lo conosco.</b> — <i>Nie znam go.</i> Do bezokolicznika przykleja się na końcu: <b class="say">Voglio vederla.</b> — <i>Chcę ją zobaczyć.</i></p>
<div class="callout pl">🇵🇱 Rodzaj bierze się z włoskiego słowa, nie z polskiego: <i>książka</i> to „ją”, ale <b class="say">il libro</b> → <b class="say">lo leggo</b>. <i>Dom</i> to „go”, ale <b class="say">la casa</b> → <b class="say">la vendo</b>.</div>
<div class="callout tip">💡 W czasie przeszłym „lo” i „la” skracają się do <b>l’</b>, a imiesłów zgadza się z rzeczą: <b class="say">La gonna? L’ho comprata.</b></div>`,
    exercises: [
      { type: 'cloze', it: 'Che bella gonna! {La} compro.', pl: 'Jaka ładna spódnica! Kupuję ją.', hint: 'la gonna', options: ['La', 'Lo', 'Le', 'Li'] },
      { type: 'cloze', it: 'Il caffè? {Lo} prendo senza zucchero.', pl: 'Kawa? Piję ją bez cukru.', hint: 'il caffè', options: ['Lo', 'La', 'Li', 'Gli'] },
      { type: 'cloze', it: 'Queste scarpe sono belle, {le} prendo.', pl: 'Te buty są ładne, biorę je.', hint: 'le scarpe', options: ['le', 'li', 'la', 'gli'] },
      { type: 'cloze', it: 'I pantaloni? {Li} provo subito.', pl: 'Spodnie? Zaraz je przymierzę.', hint: 'i pantaloni', options: ['Li', 'Le', 'Lo', 'Gli'] },
      { type: 'cloze', it: 'Anna, {ti} chiamo domani!', pl: 'Anno, zadzwonię do ciebie jutro!', hint: 'ciebie', options: ['ti', 'te', 'tu', 'si'] },
      { type: 'mc', q: 'Conosci Marco? — Sì, ___ conosco bene.', options: ['lo', 'la', 'gli'], answer: 'lo' },
      { type: 'mc', q: 'Dove sono le chiavi? Non ___ trovo.', options: ['le', 'li', 'la'], answer: 'le' },
      { type: 'mc', q: 'Voglio ___. (zobaczyć ją)', options: ['vederla', 'la vedere', 'vederle'], answer: 'vederla' },
      { type: 'type', pl: 'Nie widzę go.', answer: 'Non lo vedo / Io non lo vedo' },
    ],
  },
  {
    id: 'g15',
    emoji: '🎬',
    after: 'u19',
    title: { pl: 'Właśnie teraz: sto mangiando', en: 'Happening now: stare + gerundio' },
    body: `
<p>O czymś, co dzieje się dokładnie w tej chwili, mówi się: <b>stare + gerundio</b>.</p>
<table>
<tr><th>bezokolicznik</th><th>gerundio</th><th>przykład</th></tr>
<tr><td>-are</td><td>-ando</td><td><b class="say">Sto mangiando.</b> — Właśnie jem.</td></tr>
<tr><td>-ere</td><td>-endo</td><td><b class="say">Stai leggendo?</b> — Czytasz teraz?</td></tr>
<tr><td>-ire</td><td>-endo</td><td><b class="say">Sta dormendo.</b> — Właśnie śpi.</td></tr>
</table>
<p>Nieregularne są tylko: <b class="say">facendo</b> (fare), <b class="say">dicendo</b> (dire), <b class="say">bevendo</b> (bere).</p>
<div class="callout pl">🇵🇱 Po polsku wystarcza „właśnie”: <i>właśnie gotuję</i>. Zwykły czas teraźniejszy też jest poprawny: <b class="say">Cucino.</b> Forma ze „stare” tylko podkreśla, że to dzieje się <b>teraz</b>. Nie używaj jej do zwyczajów.</div>
<p>W przeszłości: <b class="say">Stavo cucinando quando hai chiamato.</b> — <i>Właśnie gotowałam, kiedy zadzwoniłaś.</i></p>`,
    exercises: [
      { type: 'cloze', it: 'Che cosa stai {facendo}?', pl: 'Co teraz robisz?', hint: 'fare', options: ['facendo', 'fando', 'fare', 'fatto'] },
      { type: 'cloze', it: '{Sta} piovendo.', pl: 'Właśnie pada.', hint: 'stare', options: ['Sta', 'È', 'Fa', 'Stai'] },
      { type: 'cloze', it: 'Il bambino sta {dormendo}.', pl: 'Dziecko właśnie śpi.', hint: 'dormire', options: ['dormendo', 'dormando', 'dormire', 'dormito'] },
      { type: 'cloze', it: 'Sto {leggendo} un libro.', pl: 'Właśnie czytam książkę.', hint: 'leggere', options: ['leggendo', 'leggando', 'leggere', 'letto'] },
      { type: 'cloze', it: 'Noi {stiamo} mangiando.', pl: 'Właśnie jemy.', hint: 'stare', options: ['stiamo', 'siamo', 'stanno', 'state'] },
      { type: 'mc', q: 'Silenzio! Sofia ___ studiando.', options: ['sta', 'è', 'ha'], answer: 'sta' },
      { type: 'mc', q: 'bere → sto ___', options: ['bevendo', 'berendo', 'bevando'], answer: 'bevendo' },
      { type: 'mc', q: 'Quando hai chiamato, ___ cucinando. (właśnie gotowałam)', options: ['stavo', 'sono stata', 'ho stato'], answer: 'stavo' },
      { type: 'type', pl: 'Właśnie jem.', answer: 'Sto mangiando / Io sto mangiando' },
    ],
  },
  {
    id: 'g16',
    emoji: '🥖',
    after: 'u21',
    title: { pl: 'Trochę chleba: del, della, ne', en: 'Some & of it: del, della, ne' },
    body: `
<p>„Trochę czegoś” albo „kilka” to <b>di + rodzajnik</b>:</p>
<ul>
<li><b class="say">Vorrei del pane.</b> — <i>Poproszę (trochę) chleba.</i></li>
<li><b class="say">C’è della frutta?</b> — <i>Są jakieś owoce?</i></li>
<li><b class="say">Compro dei pomodori e delle mele.</b> — <i>Kupuję trochę pomidorów i jabłek.</i></li>
</ul>
<p>Można też powiedzieć <b class="say">un po’ di pane</b> — wtedy samo <b>di</b>, bez rodzajnika.</p>
<div class="callout pl">🇵🇱 Po polsku robi to dopełniacz: <i>poproszę chleba, wody, sera</i>. Włoski nie ma przypadków, więc używa „del, della, dei…”. W przeczeniu to słówko znika: <b class="say">Non ho pane.</b> — <i>Nie mam chleba.</i></div>
<h3>Ne = tego, z tego</h3>
<p>Gdy podajesz ilość, a rzeczy już nie nazywasz, wstaw <b>ne</b>:</p>
<ul>
<li><b class="say">Quante mele vuole? — Ne prendo sei.</b> — <i>Ile jabłek? — Wezmę sześć (ich).</i></li>
<li><b class="say">Quanti figli hai? — Ne ho due.</b> — <i>Ile masz dzieci? — Mam dwoje.</i></li>
</ul>
<div class="callout tip">💡 Na targu wystarczą dwa zdania: <b class="say">Ne vorrei mezzo chilo.</b> i <b class="say">Ne prendo due.</b></div>`,
    exercises: [
      { type: 'cloze', it: 'Vorrei {del} pane.', pl: 'Poproszę chleba.', hint: 'di + il', options: ['del', 'della', 'dei', 'dello'] },
      { type: 'cloze', it: 'Compro {della} frutta.', pl: 'Kupuję trochę owoców.', hint: 'di + la', options: ['della', 'del', 'delle', 'dei'] },
      { type: 'cloze', it: 'Ho comprato {delle} mele.', pl: 'Kupiłam kilka jabłek.', hint: 'di + le', options: ['delle', 'dei', 'della', 'degli'] },
      { type: 'cloze', it: 'Ci sono {degli} zucchini?', pl: 'Czy są cukinie?', hint: 'di + gli, bo słowo zaczyna się na z-', options: ['degli', 'dei', 'delle', 'del'] },
      { type: 'cloze', it: 'Quante mele vuole? {Ne} vorrei sei.', pl: 'Ile jabłek pani chce? Poproszę sześć.', hint: 'tego, ich', options: ['Ne', 'Le', 'Ci', 'Li'] },
      { type: 'mc', q: 'Un po’ ___ sale, per favore.', options: ['di', 'del', 'da'], answer: 'di' },
      { type: 'mc', q: 'Hai dei pomodori? — Sì, ___ ho tre.', options: ['ne', 'li', 'ci'], answer: 'ne' },
      { type: 'mc', q: 'Quanti nipoti hai? — ___ ho tre.', options: ['Ne', 'Li', 'Gli'], answer: 'Ne' },
      { type: 'type', pl: 'Poproszę trochę wody.', answer: "Vorrei dell'acqua / Vorrei un po' d'acqua / Vorrei un po' di acqua / Dell'acqua, per favore / Un po' d'acqua, per favore" },
    ],
  },
  {
    id: 'g17',
    emoji: '⚖️',
    after: 'u22',
    title: { pl: 'Porównania: più, meno, meglio', en: 'Comparisons' },
    body: `
<p>Zamiast końcówki „-szy” włoski używa słówka <b>più</b> (bardziej) albo <b>meno</b> (mniej):</p>
<ul>
<li><b class="say">Roma è più grande di Bologna.</b> — <i>Rzym jest większy od Bolonii.</i></li>
<li><b class="say">Questa borsa è meno cara.</b> — <i>Ta torebka jest tańsza.</i></li>
<li><b class="say">Sono stanca come te.</b> — <i>Jestem tak zmęczona jak ty.</i></li>
</ul>
<h3>„Niż” to di albo che</h3>
<ul>
<li><b>di</b> — przed osobą lub rzeczą, z którą porównujesz: <b class="say">più alto di Marco</b>, <b class="say">più piccola della tua</b></li>
<li><b>che</b> — gdy zestawiasz dwie czynności lub cechy: <b class="say">Mi piace più leggere che scrivere.</b></li>
</ul>
<h3>Lepszy i najlepszy</h3>
<table>
<tr><td>dobry → lepszy</td><td><b class="say">buono → migliore</b></td></tr>
<tr><td>dobrze → lepiej</td><td><b class="say">bene → meglio</b></td></tr>
<tr><td>zły → gorszy</td><td><b class="say">cattivo → peggiore</b></td></tr>
<tr><td>źle → gorzej</td><td><b class="say">male → peggio</b></td></tr>
</table>
<p>„Naj-” to rodzajnik + più: <b class="say">la città più bella del mondo</b> — <i>najpiękniejsze miasto świata</i>. A „bardzo, przepięknie” to końcówka <b>-issimo</b>: <b class="say">bellissima</b>, <b class="say">buonissimo</b>.</p>
<div class="callout pl">🇵🇱 Różnica <i>lepszy / lepiej</i> działa tak samo: <b class="say">Questo vino è migliore.</b> — <i>To wino jest lepsze.</i> <b class="say">Oggi sto meglio.</b> — <i>Dziś czuję się lepiej.</i></div>`,
    exercises: [
      { type: 'cloze', it: 'Roma è più grande {di} Bologna.', pl: 'Rzym jest większy od Bolonii.', hint: 'niż, od', options: ['di', 'che', 'come', 'da'] },
      { type: 'cloze', it: 'Questa borsa è {meno} cara.', pl: 'Ta torebka jest mniej droga.', hint: 'mniej', options: ['meno', 'più', 'molto', 'troppo'] },
      { type: 'cloze', it: 'La mia casa è più piccola {della} tua.', pl: 'Mój dom jest mniejszy od twojego.', hint: 'di + la', options: ['della', 'che', 'dalla', 'alla'] },
      { type: 'cloze', it: 'È la città {più} bella del mondo.', pl: 'To najpiękniejsze miasto świata.', hint: 'naj-', options: ['più', 'meno', 'molto', 'tanto'] },
      { type: 'cloze', it: 'Oggi sto {meglio}.', pl: 'Dziś czuję się lepiej.', hint: 'lepiej', options: ['meglio', 'migliore', 'bene', 'buono'] },
      { type: 'mc', q: 'Il tuo caffè è ___ del mio. (lepsza)', options: ['migliore', 'meglio', 'più bene'], answer: 'migliore' },
      { type: 'mc', q: 'Mi piace più leggere ___ guardare la televisione.', options: ['che', 'di', 'come'], answer: 'che' },
      { type: 'mc', q: 'Sono stanca ___ te. (tak samo jak ty)', options: ['come', 'che', 'di'], answer: 'come' },
      { type: 'type', pl: 'Włoski jest łatwiejszy niż polski.', answer: "L'italiano è più facile del polacco" },
    ],
  },
  {
    id: 'g18',
    emoji: '📣',
    after: 'u23',
    title: { pl: 'Polecenia: gira! / giri!', en: 'Commands: tu & Lei' },
    body: `
<p>Do znajomej osoby mówisz inaczej niż do pani lub pana. Końcówki zamieniają się miejscami:</p>
<table>
<tr><th></th><th>ty</th><th>pani / pan</th><th>wy</th></tr>
<tr><td>girare</td><td><b class="say">gira!</b></td><td><b class="say">giri!</b></td><td><b class="say">girate!</b></td></tr>
<tr><td>prendere</td><td><b class="say">prendi!</b></td><td><b class="say">prenda!</b></td><td><b class="say">prendete!</b></td></tr>
<tr><td>sentire</td><td><b class="say">senti!</b></td><td><b class="say">senta!</b></td><td><b class="say">sentite!</b></td></tr>
<tr><td>andare</td><td><b class="say">vai!</b></td><td><b class="say">vada!</b></td><td><b class="say">andate!</b></td></tr>
<tr><td>venire</td><td><b class="say">vieni!</b></td><td><b class="say">venga!</b></td><td><b class="say">venite!</b></td></tr>
<tr><td>fare</td><td><b class="say">fai!</b></td><td><b class="say">faccia!</b></td><td><b class="say">fate!</b></td></tr>
</table>
<div class="callout pl">🇵🇱 <b class="say">Giri a destra.</b> to po prostu <i>„Proszę skręcić w prawo”</i>. „Proszę” jest już ukryte w formie grzecznościowej, więc brzmi to uprzejmie nawet bez „per favore”.</div>
<p>„Zróbmy!” to zwykła forma „noi”: <b class="say">Andiamo!</b> — <i>Chodźmy!</i></p>
<div class="callout tip">💡 Znasz już kilka takich form: <b class="say">scusa</b> (ty) i <b class="say">scusi</b> (pani), <b class="say">dai!</b>, <b class="say">senta</b> (proszę posłuchać).</div>`,
    exercises: [
      { type: 'cloze', it: 'Anna, {aspetta} un momento!', pl: 'Anno, poczekaj chwilę!', hint: 'aspettare, ty', options: ['aspetta', 'aspetti', 'aspettare', 'aspetto'] },
      { type: 'cloze', it: 'Signora, {giri} a destra.', pl: 'Proszę pani, proszę skręcić w prawo.', hint: 'girare, pani', options: ['giri', 'gira', 'girare', 'giro'] },
      { type: 'cloze', it: '{Prendi} l’autobus numero cinque!', pl: 'Wsiądź do autobusu numer pięć!', hint: 'prendere, ty', options: ['Prendi', 'Prenda', 'Prendere', 'Prendo'] },
      { type: 'cloze', it: '{Scusi}, signora, dov’è la fermata?', pl: 'Przepraszam panią, gdzie jest przystanek?', hint: 'scusare, pani', options: ['Scusi', 'Scusa', 'Scusare', 'Scuso'] },
      { type: 'cloze', it: 'Ragazzi, {venite} qui!', pl: 'Dzieciaki, chodźcie tutaj!', hint: 'venire, wy', options: ['venite', 'vieni', 'venga', 'venire'] },
      { type: 'mc', q: 'Signore, ___ sempre dritto. (andare)', options: ['vada', 'vai', 'andare'], answer: 'vada' },
      { type: 'mc', q: 'Sofia, ___ la porta! (aprire)', options: ['apri', 'apra', 'apre'], answer: 'apri' },
      { type: 'mc', q: '___ piano, nonna! (parlare, ty)', options: ['Parla', 'Parli', 'Parlare'], answer: 'Parla' },
      { type: 'type', pl: 'Chodź tutaj!', answer: 'Vieni qui / Vieni qua' },
    ],
  },
  {
    id: 'g19',
    emoji: '💌',
    after: 'u25',
    title: { pl: 'Mu, jej, nam: gli, le, ci', en: 'Indirect object pronouns' },
    body: `
<p>Na pytanie „komu?” odpowiadają zaimki, które znasz już z „mi piace”:</p>
<table>
<tr><td><b class="say">mi</b></td><td>mi</td><td><b class="say">ci</b></td><td>nam</td></tr>
<tr><td><b class="say">ti</b></td><td>ci (tobie)</td><td><b class="say">vi</b></td><td>wam</td></tr>
<tr><td><b class="say">gli</b></td><td>mu (jemu)</td><td><b class="say">gli</b></td><td>im</td></tr>
<tr><td><b class="say">le</b></td><td>jej; pani / panu</td><td></td><td></td></tr>
</table>
<ul>
<li><b class="say">Gli scrivo una lettera.</b> — <i>Piszę do niego list.</i></li>
<li><b class="say">Le ho detto tutto.</b> — <i>Powiedziałam jej wszystko.</i></li>
<li><b class="say">Signora, le piace il vino?</b> — <i>Lubi pani wino?</i></li>
</ul>
<div class="callout pl">🇵🇱 To polski <b>celownik</b>: <i>komu?</i> Porównaj: <b class="say">la vedo</b> — <i>widzę <b>ją</b></i> (kogo?), ale <b class="say">le parlo</b> — <i>mówię <b>jej</b></i> (komu?).</div>
<div class="callout tip">⚠️ Uważaj na „dzwonić”: <b class="say">le telefono</b> (telefonare <b>a</b> qualcuno), ale <b class="say">la chiamo</b> (chiamare qualcuno). Oba znaczą <i>dzwonię do niej</i>.</div>`,
    exercises: [
      { type: 'cloze', it: 'Domani {le} telefono.', pl: 'Jutro do niej zadzwonię.', hint: 'telefonare a…', options: ['le', 'la', 'gli', 'lo'] },
      { type: 'cloze', it: '{Gli} ho scritto una lettera.', pl: 'Napisałam do niego list.', hint: 'jemu', options: ['Gli', 'Lo', 'Le', 'La'] },
      { type: 'cloze', it: '{Mi} puoi dare il sale?', pl: 'Możesz mi podać sól?', hint: 'mnie', options: ['Mi', 'Me', 'Io', 'Si'] },
      { type: 'cloze', it: '{Ci} hanno mandato una cartolina.', pl: 'Wysłali nam pocztówkę.', hint: 'nam', options: ['Ci', 'Noi', 'Vi', 'Si'] },
      { type: 'cloze', it: 'Signora, {le} piace il vino?', pl: 'Lubi pani wino?', hint: 'pani (komu?)', options: ['le', 'la', 'gli', 'ti'] },
      { type: 'mc', q: 'Ho visto Paolo e ___ ho dato le chiavi. (jemu)', options: ['gli', 'lo', 'le'], answer: 'gli' },
      { type: 'mc', q: 'Chiamo Maria e ___ dico tutto. (jej)', options: ['le', 'la', 'gli'], answer: 'le' },
      { type: 'mc', q: 'Arrivano i bambini: ___ compro un gelato. (im)', options: ['gli', 'li', 'le'], answer: 'gli' },
      { type: 'type', pl: 'Napiszę do ciebie jutro.', answer: 'Ti scrivo domani / Ti scriverò domani / Domani ti scrivo / Domani ti scriverò' },
    ],
  },
  {
    id: 'g20',
    emoji: '🔑',
    after: 'u26',
    title: { pl: 'Móc, musieć, umieć: posso, devo, so', en: 'Can, must, know how to' },
    body: `
<p>Po tych czasownikach stoi zwykły bezokolicznik, tak jak po polsku:</p>
<ul>
<li><b class="say">Posso entrare?</b> — <i>Mogę wejść?</i></li>
<li><b class="say">Devo studiare.</b> — <i>Muszę się uczyć.</i></li>
<li><b class="say">Vogliamo restare.</b> — <i>Chcemy zostać.</i></li>
<li><b class="say">Bisogna prenotare.</b> — <i>Trzeba zarezerwować.</i> (nieosobowe, zawsze ta sama forma)</li>
</ul>
<h3>Umieć, wiedzieć, znać</h3>
<table>
<tr><td><b class="say">So nuotare.</b></td><td>Umiem pływać.</td></tr>
<tr><td><b class="say">So dov’è.</b></td><td>Wiem, gdzie to jest.</td></tr>
<tr><td><b class="say">Conosco Marco.</b></td><td>Znam Marca.</td></tr>
</table>
<div class="callout pl">🇵🇱 „Umieć” i „móc” rozróżniasz bez wysiłku: <b class="say">Non so nuotare.</b> — <i>Nie umiem pływać</i> (nigdy się nie nauczyłam). <b class="say">Non posso nuotare.</b> — <i>Nie mogę pływać</i> (mam gorączkę).</div>
<div class="callout tip">💡 Zaimek może stać przed całością albo przykleić się na końcu: <b class="say">Lo devo fare.</b> = <b class="say">Devo farlo.</b></div>`,
    exercises: [
      { type: 'cloze', it: 'Domani {devo} lavorare.', pl: 'Jutro muszę pracować.', hint: 'dovere, ja', options: ['devo', 'deve', 'devi', 'dovere'] },
      { type: 'cloze', it: 'Non {so} guidare.', pl: 'Nie umiem prowadzić samochodu.', hint: 'umieć', options: ['so', 'posso', 'conosco', 'sa'] },
      { type: 'cloze', it: '{Possiamo} entrare?', pl: 'Możemy wejść?', hint: 'potere, my', options: ['Possiamo', 'Potiamo', 'Possono', 'Potete'] },
      { type: 'cloze', it: '{Conosco} bene Roma.', pl: 'Dobrze znam Rzym.', hint: 'znać', options: ['Conosco', 'So', 'Posso', 'Conosce'] },
      { type: 'cloze', it: '{Bisogna} prenotare un tavolo.', pl: 'Trzeba zarezerwować stolik.', hint: 'trzeba', options: ['Bisogna', 'Bisogno', 'Bisognano', 'Ha'] },
      { type: 'mc', q: '___ dov’è la stazione? (Czy pan wie…)', options: ['Sa', 'Conosce', 'Può'], answer: 'Sa' },
      { type: 'mc', q: 'Non ___ uscire: ho la febbre. (nie mogę)', options: ['posso', 'so', 'conosco'], answer: 'posso' },
      { type: 'mc', q: 'Voi ___ venire con noi? (chcecie)', options: ['volete', 'vogliete', 'vogliono'], answer: 'volete' },
      { type: 'type', pl: 'Umiem pływać.', answer: 'So nuotare / Io so nuotare' },
    ],
  },
  {
    id: 'g21',
    emoji: '🕰️',
    after: 'u27',
    title: { pl: 'Od, temu, przez, za: da, fa, per, tra', en: 'Since, ago, for, in' },
    body: `
<table>
<tr><td><b>da</b></td><td>od (i trwa nadal)</td><td><b class="say">Studio l’italiano da due anni.</b></td></tr>
<tr><td><b>fa</b></td><td>temu</td><td><b class="say">Sono arrivata due giorni fa.</b></td></tr>
<tr><td><b>per</b></td><td>przez (okres zamknięty)</td><td><b class="say">Ho vissuto a Roma per tre anni.</b></td></tr>
<tr><td><b>tra / fra</b></td><td>za (w przyszłości)</td><td><b class="say">Torno tra dieci minuti.</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Po <b>da</b> używasz czasu teraźniejszego, dokładnie jak po polsku: <i>Uczę się od dwóch lat</i> — <b class="say">Studio da due anni.</b> „Fa” stoi za okresem, tak samo jak „temu”: <b class="say">un anno fa</b> — <i>rok temu</i>.</div>
<p>Dwa pytania, które warto znać:</p>
<ul>
<li><b class="say">Da quanto tempo abiti qui?</b> — <i>Od jak dawna tu mieszkasz?</i></li>
<li><b class="say">Quanto tempo fa?</b> — <i>Jak dawno temu?</i></li>
</ul>
<div class="callout tip">💡 „Od… do…” to <b>da… a…</b>: <b class="say">dalle nove alle cinque</b> — <i>od dziewiątej do piątej</i>.</div>`,
    exercises: [
      { type: 'cloze', it: 'Studio l’italiano {da} due anni.', pl: 'Uczę się włoskiego od dwóch lat.', hint: 'od', options: ['da', 'per', 'fa', 'tra'] },
      { type: 'cloze', it: 'Sono arrivata due giorni {fa}.', pl: 'Przyjechałam dwa dni temu.', hint: 'temu', options: ['fa', 'da', 'tra', 'per'] },
      { type: 'cloze', it: 'Il film comincia {tra} dieci minuti.', pl: 'Film zaczyna się za dziesięć minut.', hint: 'za', options: ['tra', 'fa', 'per', 'da'] },
      { type: 'cloze', it: 'Ho vissuto a Roma {per} tre anni.', pl: 'Mieszkałam w Rzymie przez trzy lata.', hint: 'przez', options: ['per', 'da', 'fa', 'tra'] },
      { type: 'cloze', it: '{Da} quanto tempo abiti qui?', pl: 'Od jak dawna tu mieszkasz?', hint: 'od', options: ['Da', 'Fa', 'Tra', 'Di'] },
      { type: 'mc', q: 'Ci siamo conosciuti molti anni ___.', options: ['fa', 'da', 'tra'], answer: 'fa' },
      { type: 'mc', q: 'Aspetto ___ mezz’ora e il medico non arriva! (od)', options: ['da', 'fa', 'tra'], answer: 'da' },
      { type: 'mc', q: '___ un mese vado in pensione. (za)', options: ['Tra', 'Da', 'Fa'], answer: 'Tra' },
      { type: 'type', pl: 'Mieszkam tutaj od roku.', answer: 'Abito qui da un anno / Vivo qui da un anno / Abito qua da un anno / Vivo qua da un anno' },
    ],
  },
  {
    id: 'g22',
    emoji: '🧷',
    after: 'u28',
    title: { pl: 'Który, gdzie, kto: che, dove, chi', en: 'Relative words: che, dove, chi' },
    body: `
<p>Polskie „który, która, które, którzy, których…” to po włosku jedno słowo: <b>che</b>. Nigdy się nie odmienia!</p>
<ul>
<li><b class="say">La donna che parla è mia zia.</b> — <i>Kobieta, <b>która</b> mówi, to moja ciocia.</i></li>
<li><b class="say">Il libro che leggo è bello.</b> — <i>Książka, <b>którą</b> czytam, jest piękna.</i></li>
<li><b class="say">Gli amici che ho invitato arrivano alle otto.</b> — <i>Przyjaciele, <b>których</b> zaprosiłam, przyjdą o ósmej.</i></li>
</ul>
<p>Miejsce: <b>dove</b> — <b class="say">Il paese dove sono nata è piccolo.</b> — <i>Wioska, gdzie się urodziłam, jest mała.</i></p>
<p>„Ten, kto” albo „kto”: <b>chi</b> — <b class="say">Chi cerca, trova.</b> — <i>Kto szuka, ten znajdzie.</i></p>
<p>„To, co”: <b>quello che</b> — <b class="say">Fai quello che vuoi.</b> — <i>Rób, co chcesz.</i></p>
<div class="callout pl">🇵🇱 Dwie różnice: przed „che” zwykle <b>nie ma przecinka</b>, a samego „che” <b>nie wolno opuścić</b>.</div>`,
    exercises: [
      { type: 'cloze', it: 'La donna {che} parla è mia zia.', pl: 'Kobieta, która mówi, to moja ciocia.', hint: 'która', options: ['che', 'chi', 'dove', 'cosa'] },
      { type: 'cloze', it: 'Il libro {che} leggo è bello.', pl: 'Książka, którą czytam, jest piękna.', hint: 'którą', options: ['che', 'chi', 'dove', 'quale'] },
      { type: 'cloze', it: 'Il paese {dove} sono nata è piccolo.', pl: 'Miasteczko, gdzie się urodziłam, jest małe.', hint: 'miejsce', options: ['dove', 'che', 'chi', 'cosa'] },
      { type: 'cloze', it: 'Fai {quello} che vuoi.', pl: 'Rób, co chcesz.', hint: 'to, co', options: ['quello', 'chi', 'dove', 'quale'] },
      { type: 'cloze', it: '{Chi} cerca, trova.', pl: 'Kto szuka, ten znajdzie.', hint: 'kto', options: ['Chi', 'Che', 'Cosa', 'Quello'] },
      { type: 'mc', q: 'Ho un amico ___ abita a Milano.', options: ['che', 'chi', 'dove'], answer: 'che' },
      { type: 'mc', q: 'La città ___ vivo è bella.', options: ['dove', 'che', 'chi'], answer: 'dove' },
      { type: 'mc', q: 'Gli amici ___ ho invitato arrivano alle otto.', options: ['che', 'chi', 'quali'], answer: 'che' },
      { type: 'type', pl: 'Kobieta, która śpiewa, jest Włoszką.', answer: 'La donna che canta è italiana' },
    ],
  },
  {
    id: 'g23',
    emoji: '🙏',
    after: 'u30',
    title: { pl: 'Chciałabym, mogłabym: condizionale', en: 'Conditional' },
    body: `
<p>Włoskie „-łabym” to <b>condizionale</b>. Bierzesz temat czasu przyszłego i dodajesz: <b>-ei, -esti, -ebbe, -emmo, -este, -ebbero</b>.</p>
<table>
<tr><td>io</td><td><b class="say">parlerei</b></td><td>mówiłabym</td></tr>
<tr><td>tu</td><td><b class="say">parleresti</b></td><td>mówiłabyś</td></tr>
<tr><td>lui / lei</td><td><b class="say">parlerebbe</b></td><td>mówiłby / mówiłaby</td></tr>
<tr><td>noi</td><td><b class="say">parleremmo</b></td><td>mówilibyśmy</td></tr>
<tr><td>voi</td><td><b class="say">parlereste</b></td><td>mówilibyście</td></tr>
<tr><td>loro</td><td><b class="say">parlerebbero</b></td><td>mówiliby</td></tr>
</table>
<p>Nieregularne tematy są te same co w czasie przyszłym: <b class="say">sarei</b>, <b class="say">avrei</b>, <b class="say">andrei</b>, <b class="say">farei</b>, <b class="say">verrei</b>, <b class="say">potrei</b>, <b class="say">dovrei</b>, <b class="say">vorrei</b>.</p>
<h3>Do czego się przydaje</h3>
<ul>
<li>Uprzejma prośba: <b class="say">Potrebbe aiutarmi?</b> — <i>Czy mogłaby mi pani pomóc?</i></li>
<li>Rada: <b class="say">Dovresti riposarti.</b> — <i>Powinnaś odpocząć.</i></li>
<li>Marzenie: <b class="say">Mi piacerebbe vedere Venezia.</b> — <i>Chciałabym zobaczyć Wenecję.</i></li>
</ul>
<div class="callout pl">🇵🇱 „Vorrei” znasz od pierwszych lekcji — to właśnie ta forma: <i>chciałabym</i>. Uwaga na jedną literę: <b class="say">parleremo</b> (jedno m) to <i>będziemy mówić</i>, a <b class="say">parleremmo</b> (dwa m) — <i>mówilibyśmy</i>.</div>`,
    exercises: [
      { type: 'cloze', it: '{Vorrei} un’informazione.', pl: 'Chciałabym o coś zapytać.', hint: 'volere, ja', options: ['Vorrei', 'Volerei', 'Vorrò', 'Vorrebbe'] },
      { type: 'cloze', it: '{Potresti} aiutarmi?', pl: 'Mogłabyś mi pomóc?', hint: 'potere, ty', options: ['Potresti', 'Poteresti', 'Potrei', 'Potrai'] },
      { type: 'cloze', it: '{Dovresti} riposarti un po’.', pl: 'Powinnaś trochę odpocząć.', hint: 'dovere, ty', options: ['Dovresti', 'Dovrai', 'Dovrei', 'Dovessi'] },
      { type: 'cloze', it: 'Al tuo posto non {direi} niente.', pl: 'Na twoim miejscu nic bym nie mówiła.', hint: 'dire, ja', options: ['direi', 'dirò', 'direbbe', 'dicerei'] },
      { type: 'cloze', it: 'Mi {piacerebbe} vedere Venezia.', pl: 'Chciałabym zobaczyć Wenecję.', hint: 'piacere', options: ['piacerebbe', 'piacerei', 'piacerà', 'piacesse'] },
      { type: 'mc', q: 'Con più soldi noi ___ di più. (podróżowalibyśmy)', options: ['viaggeremmo', 'viaggeremo', 'viaggiamo'], answer: 'viaggeremmo' },
      { type: 'mc', q: 'Io ___ una pizza. (zjadłabym)', options: ['mangerei', 'mangerò', 'mangiavo'], answer: 'mangerei' },
      { type: 'mc', q: 'Signora, ___ ripetere? (czy mogłaby pani)', options: ['potrebbe', 'potresti', 'potrà'], answer: 'potrebbe' },
      { type: 'type', pl: 'Chciałabym szklankę wody.', answer: "Vorrei un bicchiere d'acqua / Vorrei un bicchiere di acqua" },
    ],
  },
  {
    id: 'g24',
    emoji: '⏮️',
    after: 'u31',
    title: { pl: 'Jeszcze wcześniej: avevo mangiato', en: 'Past perfect' },
    body: `
<p>Gdy opowiadasz o przeszłości i chcesz powiedzieć, że coś stało się <b>jeszcze wcześniej</b>, używasz <b>trapassato prossimo</b>: „avere” albo „essere” w imperfetto + imiesłów.</p>
<table>
<tr><th>z avere</th><th>z essere</th></tr>
<tr><td><b class="say">avevo mangiato</b></td><td><b class="say">ero andata</b></td></tr>
<tr><td><b class="say">avevi mangiato</b></td><td><b class="say">eri andata</b></td></tr>
<tr><td><b class="say">aveva mangiato</b></td><td><b class="say">era andata</b></td></tr>
<tr><td><b class="say">avevamo mangiato</b></td><td><b class="say">eravamo andati</b></td></tr>
<tr><td><b class="say">avevate mangiato</b></td><td><b class="say">eravate andati</b></td></tr>
<tr><td><b class="say">avevano mangiato</b></td><td><b class="say">erano andati</b></td></tr>
</table>
<p><b class="say">Quando sono arrivata alla stazione, il treno era già partito.</b> — <i>Kiedy dotarłam na dworzec, pociąg już odjechał.</i></p>
<div class="callout pl">🇵🇱 Po polsku wystarczy „już” albo „wcześniej”: <i>pociąg już odjechał</i>. Dawniej mówiło się u nas „odjechał był” — to dokładnie ten sam czas zaprzeszły, tylko we włoskim wciąż żywy.</div>
<div class="callout tip">💡 Często towarzyszą mu <b class="say">già</b> (już), <b class="say">non… ancora</b> (jeszcze nie) i <b class="say">mai</b>: <b class="say">Non avevo mai visto il mare.</b> — <i>Nigdy wcześniej nie widziałam morza.</i></div>`,
    exercises: [
      { type: 'cloze', it: 'Quando sono arrivata, il treno {era} già partito.', pl: 'Kiedy dotarłam, pociąg już odjechał.', hint: 'partire łączy się z essere', options: ['era', 'aveva', 'ha', 'fosse'] },
      { type: 'cloze', it: 'Non avevo mai {visto} il mare.', pl: 'Nigdy wcześniej nie widziałam morza.', hint: 'vedere', options: ['visto', 'vista', 'vedere', 'vedevo'] },
      { type: 'cloze', it: '{Avevo} dimenticato le chiavi in ufficio.', pl: 'Zostawiłam (wcześniej) klucze w biurze.', hint: 'avere, ja', options: ['Avevo', 'Ero', 'Avessi', 'Sono'] },
      { type: 'cloze', it: 'Mi ha detto che {aveva} comprato i biglietti.', pl: 'Powiedział mi, że kupił bilety.', hint: 'avere, on', options: ['aveva', 'era', 'avesse', 'fosse'] },
      { type: 'cloze', it: 'Anna era già {uscita}.', pl: 'Anna już wyszła.', hint: 'uscire, kobieta', options: ['uscita', 'uscito', 'uscire', 'usciva'] },
      { type: 'mc', q: 'Quando ho telefonato, loro ___ già usciti.', options: ['erano', 'avevano', 'hanno'], answer: 'erano' },
      { type: 'mc', q: 'Ero stanca perché non ___ bene. (nie spałam)', options: ['avevo dormito', 'ero dormita', 'avevo dormire'], answer: 'avevo dormito' },
      { type: 'mc', q: 'Ho ritrovato il libro che ___. (zgubiłam wcześniej)', options: ['avevo perso', 'ero persa', 'perderei'], answer: 'avevo perso' },
      { type: 'type', pl: 'Już (wcześniej) zjadłam.', answer: 'Avevo già mangiato / Io avevo già mangiato' },
    ],
  },
  {
    id: 'g25',
    emoji: '🌫️',
    after: 'u32',
    title: { pl: 'Congiuntivo: formy trybu łączącego', en: 'Subjunctive: the forms' },
    body: `
<p><b>Congiuntivo</b> to tryb życzeń, obaw i przypuszczeń — tego, co nie jest pewnym faktem. Najpierw formy, a w dwóch następnych lekcjach zastosowanie.</p>
<table>
<tr><th></th><th>parlare</th><th>prendere</th><th>capire</th></tr>
<tr><td>io, tu, lui / lei</td><td><b class="say">parli</b></td><td><b class="say">prenda</b></td><td><b class="say">capisca</b></td></tr>
<tr><td>noi</td><td><b class="say">parliamo</b></td><td><b class="say">prendiamo</b></td><td><b class="say">capiamo</b></td></tr>
<tr><td>voi</td><td><b class="say">parliate</b></td><td><b class="say">prendiate</b></td><td><b class="say">capiate</b></td></tr>
<tr><td>loro</td><td><b class="say">parlino</b></td><td><b class="say">prendano</b></td><td><b class="say">capiscano</b></td></tr>
</table>
<p>Prosta zasada: -are dostaje <b>i</b>, a -ere i -ire dostają <b>a</b> (także <i>dormire</i>: <b class="say">dorma</b>, <b class="say">dormano</b>). Trzy pierwsze osoby są takie same.</p>
<p>Najważniejsze nieregularne: <b class="say">sia</b> (essere) · <b class="say">abbia</b> (avere) · <b class="say">vada</b> (andare) · <b class="say">faccia</b> (fare) · <b class="say">stia</b> (stare) · <b class="say">venga</b> (venire) · <b class="say">possa</b> (potere) · <b class="say">sappia</b> (sapere) · <b class="say">debba</b> (dovere) · <b class="say">voglia</b> (volere)</p>
<div class="callout tip">💡 Te formy już znasz! To grzeczne polecenia dla pani lub pana: <b class="say">vada</b>, <b class="say">prenda</b>, <b class="say">faccia</b>, <b class="say">scusi</b>.</div>
<div class="callout pl">🇵🇱 Ponieważ „io, tu, lui” mają tę samą formę, tutaj zaimek warto powiedzieć: <b class="say">Spero che tu stia bene.</b> — <i>Mam nadzieję, że masz się dobrze.</i></div>`,
    exercises: [
      { type: 'mc', q: 'essere → che lui ___', options: ['sia', 'è', 'sii'], answer: 'sia' },
      { type: 'mc', q: 'parlare → che io ___', options: ['parli', 'parla', 'parlo'], answer: 'parli' },
      { type: 'mc', q: 'finire → che loro ___', options: ['finiscano', 'finiscono', 'finiscino'], answer: 'finiscano' },
      { type: 'mc', q: 'fare → che tu ___', options: ['faccia', 'fai', 'facci'], answer: 'faccia' },
      { type: 'cloze', it: 'Spero che tu {stia} bene.', pl: 'Mam nadzieję, że masz się dobrze.', hint: 'stare', options: ['stia', 'stai', 'stare', 'stiano'] },
      { type: 'cloze', it: 'È importante che voi {beviate} molta acqua.', pl: 'To ważne, żebyście pili dużo wody.', hint: 'bere', options: ['beviate', 'bevete', 'beviamo', 'bevano'] },
      { type: 'cloze', it: 'Credo che Marco {abbia} ragione.', pl: 'Sądzę, że Marco ma rację.', hint: 'avere', options: ['abbia', 'ha', 'abbiano', 'avere'] },
      { type: 'cloze', it: 'Bisogna che io {vada} dal medico.', pl: 'Muszę iść do lekarza.', hint: 'andare', options: ['vada', 'vado', 'andare', 'vadano'] },
      { type: 'type', pl: 'Mam nadzieję, że masz rację.', answer: 'Spero che tu abbia ragione / Spero che abbia ragione' },
    ],
  },
  {
    id: 'g26',
    emoji: '🌠',
    after: 'u33',
    title: { pl: 'Chcę, żebyś…: voglio che tu…', en: 'Subjunctive after wishes & feelings' },
    body: `
<p>Gdy jedna osoba <b>chce, prosi, cieszy się lub boi</b>, a coś robi <b>ktoś inny</b>, po „che” stoi congiuntivo:</p>
<ul>
<li><b class="say">Voglio che tu venga con me.</b> — <i>Chcę, żebyś ze mną poszła.</i></li>
<li><b class="say">Sono contenta che voi siate qui.</b> — <i>Cieszę się, że tu jesteście.</i></li>
<li><b class="say">Ho paura che sia tardi.</b> — <i>Boję się, że jest późno.</i></li>
<li><b class="say">Mi dispiace che tu sia malata.</b> — <i>Przykro mi, że jesteś chora.</i></li>
</ul>
<div class="callout pl">🇵🇱 Najprostszy sygnał to polskie <b>żeby</b>: <i>chcę, <b>żebyś</b> wiedziała</i> → <b class="say">voglio che tu lo sappia</b>. Różnica: po „cieszę się, że…” polski ma zwykły tryb, a włoski nadal congiuntivo.</div>
<h3>Ta sama osoba? Bezokolicznik!</h3>
<ul>
<li><b class="say">Voglio venire.</b> — <i>Chcę przyjść.</i></li>
<li><b class="say">Spero di vederti presto.</b> — <i>Mam nadzieję, że wkrótce cię zobaczę.</i></li>
</ul>
<div class="callout tip">💡 Życzenia zaczynające się od „oby”: <b class="say">Che tu possa guarire presto!</b> — <i>Obyś szybko wyzdrowiała!</i></div>`,
    exercises: [
      { type: 'cloze', it: 'Voglio che tu {venga} con me.', pl: 'Chcę, żebyś ze mną poszła.', hint: 'venire', options: ['venga', 'vieni', 'venire', 'vengano'] },
      { type: 'cloze', it: 'Voglio {venire} con te.', pl: 'Chcę iść z tobą.', hint: 'ta sama osoba', options: ['venire', 'venga', 'vengo', 'venuta'] },
      { type: 'cloze', it: 'Sono contenta che voi {siate} qui.', pl: 'Cieszę się, że tu jesteście.', hint: 'essere', options: ['siate', 'siete', 'siamo', 'essere'] },
      { type: 'cloze', it: 'Spero {di} vederti presto.', pl: 'Mam nadzieję, że wkrótce cię zobaczę.', hint: 'przed bezokolicznikiem', options: ['di', 'che', 'a', 'da'] },
      { type: 'cloze', it: 'Ho paura che {sia} tardi.', pl: 'Boję się, że jest późno.', hint: 'essere', options: ['sia', 'è', 'siano', 'essere'] },
      { type: 'mc', q: 'Mio figlio vuole che io ___ il computer. (usare)', options: ['usi', 'uso', 'usare'], answer: 'usi' },
      { type: 'mc', q: 'Mi dispiace che Anna non ___ venire. (potere)', options: ['possa', 'può', 'potere'], answer: 'possa' },
      { type: 'mc', q: 'Preferisco che loro ___ qui. (dormire)', options: ['dormano', 'dormono', 'dormire'], answer: 'dormano' },
      { type: 'type', pl: 'Chcę, żebyś ty to wiedziała.', answer: 'Voglio che tu lo sappia / Voglio che tu sappia questo' },
    ],
  },
  {
    id: 'g27',
    emoji: '🤔',
    after: 'u34',
    title: { pl: 'Myślę, że…: penso che sia…', en: 'Subjunctive after opinions & doubts' },
    body: `
<p>Po polsku „myślę, że to prawda” brzmi zwyczajnie. Po włosku zdanie, które jest tylko <b>opinią lub przypuszczeniem</b>, dostaje congiuntivo:</p>
<ul>
<li><b class="say">Penso che sia vero.</b> — <i>Myślę, że to prawda.</i></li>
<li><b class="say">Non credo che arrivino in tempo.</b> — <i>Nie sądzę, żeby zdążyli.</i></li>
<li><b class="say">Sembra che debba piovere.</b> — <i>Wygląda na to, że będzie padać.</i></li>
<li><b class="say">È possibile che io sbagli.</b> — <i>Możliwe, że się mylę.</i></li>
</ul>
<h3>Fakt zostaje w zwykłym trybie</h3>
<table>
<tr><th>congiuntivo</th><th>zwykły tryb</th></tr>
<tr><td><b class="say">Penso che abbia ragione.</b></td><td><b class="say">So che ha ragione.</b></td></tr>
<tr><td><b class="say">Credo che il film sia bello.</b></td><td><b class="say">Secondo me il film è bello.</b></td></tr>
</table>
<div class="callout tip">💡 Sprytny sposób: jeśli nie jesteś pewna formy, zacznij od <b class="say">secondo me</b> — po nim congiuntivo nie jest potrzebne.</div>
<div class="callout pl">🇵🇱 Gdy mówisz o sobie, używasz <b>di</b> + bezokolicznik: <b class="say">Penso di avere ragione.</b> — <i>Myślę, że mam rację.</i></div>`,
    exercises: [
      { type: 'cloze', it: 'Penso che {sia} una buona idea.', pl: 'Myślę, że to dobry pomysł.', hint: 'essere', options: ['sia', 'è', 'siano', 'essere'] },
      { type: 'cloze', it: 'So che lui {abita} qui.', pl: 'Wiem, że on tu mieszka.', hint: 'abitare, fakt', options: ['abita', 'abiti', 'abitare', 'abitasse'] },
      { type: 'cloze', it: 'Secondo me il film {è} bello.', pl: 'Moim zdaniem film jest dobry.', hint: 'essere', options: ['è', 'sia', 'sono', 'fosse'] },
      { type: 'cloze', it: 'Non credo che loro {arrivino} in tempo.', pl: 'Nie sądzę, żeby zdążyli.', hint: 'arrivare', options: ['arrivino', 'arrivano', 'arrivare', 'arrivi'] },
      { type: 'cloze', it: 'Penso {di} avere ragione.', pl: 'Myślę, że mam rację.', hint: 'mówię o sobie', options: ['di', 'che', 'a', 'da'] },
      { type: 'mc', q: 'Sembra che ___ piovere. (dovere)', options: ['debba', 'deve', 'dovere'], answer: 'debba' },
      { type: 'mc', q: 'So che tu ___ ragione.', options: ['hai', 'abbia', 'avere'], answer: 'hai' },
      { type: 'mc', q: 'È possibile che io ___. (sbagliare)', options: ['sbagli', 'sbaglio', 'sbagliare'], answer: 'sbagli' },
      { type: 'type', pl: 'Myślę, że to prawda.', answer: 'Penso che sia vero / Credo che sia vero' },
    ],
  },
  {
    id: 'g28',
    emoji: '🪄',
    after: 'u35',
    title: { pl: 'Małe słówka ci i ne', en: 'Ci & ne' },
    body: `
<h3>Ci = tam; o tym (po „a”)</h3>
<ul>
<li>Miejsce: <b class="say">Vai spesso a Roma? — Ci vado ogni anno.</b> — <i>Jeżdżę <b>tam</b> co roku.</i></li>
<li>Czasowniki z „a”: <b class="say">Ci penso io.</b> — <i>Ja o tym pomyślę, ja się tym zajmę.</i> · <b class="say">Non ci credo!</b> — <i>Nie wierzę w to!</i></li>
<li>Ile potrzeba: <b class="say">Ci vuole un’ora.</b> · <b class="say">Ci vogliono due ore.</b> — <i>Potrzeba godziny / dwóch godzin.</i></li>
<li>Ile mi to zajmuje: <b class="say">Ci metto dieci minuti.</b> — <i>Zajmuje mi to dziesięć minut.</i></li>
</ul>
<h3>Ne = tego; o tym (po „di”)</h3>
<ul>
<li>Ilość: <b class="say">Ne vorrei due.</b> — <i>Poproszę dwa.</i></li>
<li>Czasowniki z „di”: <b class="say">Ne parliamo domani.</b> — <i>Porozmawiamy <b>o tym</b> jutro.</i> · <b class="say">Non ne ho bisogno.</b> — <i>Nie potrzebuję <b>tego</b>.</i></li>
<li>Opinia: <b class="say">Che ne pensi?</b> — <i>Co <b>o tym</b> myślisz?</i></li>
</ul>
<div class="callout pl">🇵🇱 Polskie „o tym” tłumaczy się raz tak, raz tak. Decyduje włoski czasownik: pensare <b>a</b> → <b>ci</b>, parlare <b>di</b> → <b>ne</b>.</div>`,
    exercises: [
      { type: 'cloze', it: 'Vai spesso a Roma? {Ci} vado ogni anno.', pl: 'Często jeździsz do Rzymu? Jeżdżę tam co roku.', hint: 'tam', options: ['Ci', 'Ne', 'La', 'Lo'] },
      { type: 'cloze', it: 'Non {ne} voglio parlare.', pl: 'Nie chcę o tym rozmawiać.', hint: 'parlare di…', options: ['ne', 'lo', 'la', 'si'] },
      { type: 'cloze', it: 'Tranquilla, {ci} penso io!', pl: 'Spokojnie, ja się tym zajmę!', hint: 'pensare a…', options: ['ci', 'ne', 'si', 'mi'] },
      { type: 'cloze', it: '{Ci} vogliono due ore.', pl: 'Potrzeba dwóch godzin.', hint: 'potrzeba', options: ['Ci', 'Ne', 'Si', 'Le'] },
      { type: 'cloze', it: 'Un ombrello? No, non {ne} ho bisogno.', pl: 'Parasol? Nie, nie potrzebuję.', hint: 'avere bisogno di…', options: ['ne', 'ci', 'lo', 'gli'] },
      { type: 'mc', q: 'Quanto tempo ___ metti per arrivare?', options: ['ci', 'ne', 'lo'], answer: 'ci' },
      { type: 'mc', q: 'Credi ai fantasmi? — No, non ___ credo.', options: ['ci', 'ne', 'li'], answer: 'ci' },
      { type: 'mc', q: 'Andiamo al mare, che ___ dici?', options: ['ne', 'ci', 'lo'], answer: 'ne' },
      { type: 'type', pl: 'Jutro tam pojadę.', answer: 'Ci vado domani / Domani ci vado / Ci andrò domani / Domani ci andrò' },
    ],
  },
  {
    id: 'g29',
    emoji: '✋',
    after: 'u36',
    title: { pl: 'Nie rób tego! Powiedz mi!', en: 'Negative commands & pronouns' },
    body: `
<h3>Zakazy</h3>
<table>
<tr><td>do „ty”</td><td>non + <b>bezokolicznik</b></td><td><b class="say">Non correre!</b> — Nie biegnij!</td></tr>
<tr><td>do pani / pana</td><td>non + forma Lei</td><td><b class="say">Non si preoccupi!</b> — Proszę się nie martwić!</td></tr>
<tr><td>do „wy”</td><td>non + forma voi</td><td><b class="say">Non gridate!</b> — Nie krzyczcie!</td></tr>
</table>
<h3>Gdzie stoi zaimek</h3>
<ul>
<li>Do „ty” i „wy” przykleja się na końcu: <b class="say">Chiamami!</b> — <i>Zadzwoń do mnie!</i> · <b class="say">Leggilo!</b> — <i>Przeczytaj to!</i> · <b class="say">Sbrigatevi!</b> — <i>Pospieszcie się!</i></li>
<li>Do pani i pana stoi z przodu: <b class="say">Mi dica.</b> — <i>Słucham panią.</i> · <b class="say">Si accomodi.</b> — <i>Proszę usiąść.</i></li>
</ul>
<p>Pięć krótkich form podwaja spółgłoskę: <b class="say">dimmi</b> (powiedz mi), <b class="say">dammi</b> (daj mi), <b class="say">fallo</b> (zrób to), <b class="say">stammi bene</b> (trzymaj się), <b class="say">vacci</b> (idź tam).</p>
<div class="callout pl">🇵🇱 Po polsku też czasem zakazujemy bezokolicznikiem: <i>„Nie dotykać!”</i>. We włoskim to po prostu zwykły sposób mówienia do kogoś bliskiego i wcale nie brzmi ostro.</div>`,
    exercises: [
      { type: 'cloze', it: 'Sofia, non {correre}!', pl: 'Sofio, nie biegnij!', hint: 'correre, ty', options: ['correre', 'corri', 'corre', 'corra'] },
      { type: 'cloze', it: 'Non {preoccuparti}, tesoro!', pl: 'Nie martw się, skarbie!', hint: 'preoccuparsi, ty', options: ['preoccuparti', 'preoccupati', 'preoccuparsi', 'preoccupi'] },
      { type: 'cloze', it: 'Signora, non si {preoccupi}!', pl: 'Proszę się nie martwić!', hint: 'preoccuparsi, pani', options: ['preoccupi', 'preoccupa', 'preoccupare', 'preoccupati'] },
      { type: 'cloze', it: '{Dimmi} la verità!', pl: 'Powiedz mi prawdę!', hint: 'dire + mi, ty', options: ['Dimmi', 'Dicimi', 'Dirmi', 'Dicami'] },
      { type: 'cloze', it: '{Chiamami} stasera!', pl: 'Zadzwoń do mnie wieczorem!', hint: 'chiamare + mi, ty', options: ['Chiamami', 'Chiamimi', 'Chiamarmi', 'Chiamarsi'] },
      { type: 'mc', q: 'Ragazzi, non ___! (gridare)', options: ['gridate', 'gridare', 'grida'], answer: 'gridate' },
      { type: 'mc', q: 'Signora, ___! (proszę usiąść)', options: ['si accomodi', 'accomodati', 'accomodarsi'], answer: 'si accomodi' },
      { type: 'mc', q: 'Questo libro è bello: ___! (przeczytaj go)', options: ['leggilo', 'leggerlo', 'leggila'], answer: 'leggilo' },
      { type: 'type', pl: 'Nie płacz!', answer: 'Non piangere' },
    ],
  },
  {
    id: 'g30',
    emoji: '🧲',
    after: 'u37',
    title: { pl: 'Dwa zaimki naraz: te lo dico', en: 'Combined pronouns' },
    body: `
<p>„Mówię ci to” ma dwa zaimki. Najpierw idzie osoba (komu?), potem rzecz (co?), a <b>-i zmienia się w -e</b>:</p>
<table>
<tr><th>komu?</th><th>+ lo</th><th>+ la</th><th>+ li</th><th>+ le</th></tr>
<tr><td>mi</td><td><b class="say">me lo</b></td><td><b class="say">me la</b></td><td><b class="say">me li</b></td><td><b class="say">me le</b></td></tr>
<tr><td>ti</td><td><b class="say">te lo</b></td><td><b class="say">te la</b></td><td><b class="say">te li</b></td><td><b class="say">te le</b></td></tr>
<tr><td>gli / le</td><td><b class="say">glielo</b></td><td><b class="say">gliela</b></td><td><b class="say">glieli</b></td><td><b class="say">gliele</b></td></tr>
<tr><td>ci</td><td><b class="say">ce lo</b></td><td><b class="say">ce la</b></td><td><b class="say">ce li</b></td><td><b class="say">ce le</b></td></tr>
<tr><td>vi</td><td><b class="say">ve lo</b></td><td><b class="say">ve la</b></td><td><b class="say">ve li</b></td><td><b class="say">ve le</b></td></tr>
</table>
<ul>
<li><b class="say">Te lo dico domani.</b> — <i>Powiem ci to jutro.</i></li>
<li><b class="say">Il conto? Glielo porto subito, signora.</b> — <i>Rachunek? Już pani przynoszę.</i></li>
<li><b class="say">Me la presti?</b> — <i>Pożyczysz mi ją?</i></li>
</ul>
<div class="callout pl">🇵🇱 Kolejność jest taka jak w polskim „dam <b>ci to</b>”: najpierw komu, potem co. „Glielo” to jedno słowo na <i>mu to, jej to, pani to</i> i <i>im to</i>.</div>
<div class="callout tip">💡 Z „ne” działa to tak samo: <b class="say">Te ne do due.</b> — <i>Dam ci dwa.</i> Na końcu polecenia zaimki się sklejają: <b class="say">Dammelo!</b> — <i>Daj mi to!</i></div>`,
    exercises: [
      { type: 'cloze', it: 'Il libro? {Te} lo presto volentieri.', pl: 'Książka? Chętnie ci ją pożyczę.', hint: 'tobie', options: ['Te', 'Ti', 'Tu', 'Tua'] },
      { type: 'cloze', it: 'Le chiavi? {Me} le ha date Anna.', pl: 'Klucze? Dała mi je Anna.', hint: 'mnie', options: ['Me', 'Mi', 'Io', 'Ma'] },
      { type: 'cloze', it: 'Marco non lo sa: {glielo} dico io.', pl: 'Marco o tym nie wie: ja mu to powiem.', hint: 'mu + to', options: ['glielo', 'gli lo', 'lo gli', 'gliela'] },
      { type: 'cloze', it: '{Ce} l’hanno detto ieri.', pl: 'Powiedzieli nam to wczoraj.', hint: 'nam', options: ['Ce', 'Ci', 'Noi', 'Se'] },
      { type: 'cloze', it: 'Se vuoi la ricetta, te {la} mando.', pl: 'Jeśli chcesz przepis, wyślę ci go.', hint: 'la ricetta', options: ['la', 'lo', 'le', 'li'] },
      { type: 'mc', q: 'Il conto, signora? ___ porto subito.', options: ['Glielo', 'Te lo', 'Le lo'], answer: 'Glielo' },
      { type: 'mc', q: 'Dammi la penna! → ___!', options: ['Dammela', 'Dammila', 'Dammelo'], answer: 'Dammela' },
      { type: 'mc', q: 'I fiori per Maria? ___ compro io.', options: ['Glieli', 'Gliele', 'Le li'], answer: 'Glieli' },
      { type: 'type', pl: 'Powiem ci to jutro.', answer: 'Te lo dico domani / Te lo dirò domani / Domani te lo dico / Domani te lo dirò' },
    ],
  },
  {
    id: 'g31',
    emoji: '🪢',
    after: 'u38',
    title: { pl: 'O którym, z którą: di cui, con cui', en: 'Relative pronouns: cui' },
    body: `
<p>Po przyimku „który” to już nie „che”, tylko <b>cui</b>. Też się nie odmienia:</p>
<ul>
<li><b class="say">La ragazza con cui parlo è polacca.</b> — <i>Dziewczyna, <b>z którą</b> rozmawiam, jest Polką.</i></li>
<li><b class="say">Il film di cui ti ho parlato è uscito.</b> — <i>Film, <b>o którym</b> ci mówiłam, wszedł do kin.</i></li>
<li><b class="say">La città in cui sono nata…</b> — <i>Miasto, <b>w którym</b> się urodziłam…</i> (= dove)</li>
<li><b class="say">Il motivo per cui ti chiamo…</b> — <i>Powód, <b>dla którego</b> dzwonię…</i></li>
</ul>
<div class="callout pl">🇵🇱 Prosta wskazówka: jeśli po polsku przed „który” stoi przyimek (<i>z, o, w, dla, do</i>), po włosku będzie <b>cui</b>. Jeśli nie — <b>che</b>.</div>
<h3>„Którego” = czyj</h3>
<p>Z rodzajnikiem „cui” oznacza posiadacza: <b class="say">lo scrittore il cui romanzo ha vinto il premio</b> — <i>pisarz, <b>którego</b> powieść zdobyła nagrodę</i>.</p>
<h3>„To, co”</h3>
<p><b class="say">Quello che dici è vero.</b> = <b class="say">Ciò che dici è vero.</b> — <i>To, co mówisz, jest prawdą.</i> „Ciò che” jest bardziej eleganckie.</p>
<div class="callout tip">💡 W oficjalnych tekstach spotkasz też <b class="say">il quale, la quale, i quali, le quali</b>. Znaczą to samo; wystarczy je rozpoznawać.</div>`,
    exercises: [
      { type: 'cloze', it: 'La ragazza con {cui} parlo è polacca.', pl: 'Dziewczyna, z którą rozmawiam, jest Polką.', hint: 'po przyimku', options: ['cui', 'che', 'chi', 'dove'] },
      { type: 'cloze', it: 'Il film di {cui} ti ho parlato è bellissimo.', pl: 'Film, o którym ci mówiłam, jest przepiękny.', hint: 'po przyimku', options: ['cui', 'che', 'chi', 'quale'] },
      { type: 'cloze', it: 'Il quadro {che} ho visto è famoso.', pl: 'Obraz, który widziałam, jest sławny.', hint: 'bez przyimka', options: ['che', 'cui', 'chi', 'dove'] },
      { type: 'cloze', it: '{Quello} che dici è vero.', pl: 'To, co mówisz, jest prawdą.', hint: 'to, co', options: ['Quello', 'Chi', 'Quale', 'Cui'] },
      { type: 'cloze', it: 'È lo scrittore il {cui} romanzo ha vinto il premio.', pl: 'To pisarz, którego powieść zdobyła nagrodę.', hint: 'czyj', options: ['cui', 'che', 'chi', 'quale'] },
      { type: 'mc', q: 'L’amica ___ ho telefonato è malata. (do której)', options: ['a cui', 'che', 'chi'], answer: 'a cui' },
      { type: 'mc', q: 'Il motivo ___ sono qui è semplice. (dla którego)', options: ['per cui', 'che', 'con cui'], answer: 'per cui' },
      { type: 'mc', q: 'È la canzone ___ mi piace di più.', options: ['che', 'cui', 'di cui'], answer: 'che' },
      { type: 'type', pl: 'To jest to, czego chcę.', answer: 'È quello che voglio / Questo è quello che voglio / È ciò che voglio / Questo è ciò che voglio' },
    ],
  },
  {
    id: 'g32',
    emoji: '🍽️',
    after: 'u39',
    title: { pl: 'Tu dobrze się je: si mangia bene', en: 'Impersonal si & the passive' },
    body: `
<p>Kiedy nieważne, <b>kto</b> coś robi, włoski używa <b>si</b> — zupełnie jak polskie „się”:</p>
<ul>
<li><b class="say">Qui si mangia bene.</b> — <i>Tu dobrze się je.</i></li>
<li><b class="say">Come si dice?</b> — <i>Jak się mówi?</i></li>
<li><b class="say">Non si può entrare.</b> — <i>Nie można wejść.</i></li>
</ul>
<p>Jeśli mowa o wielu rzeczach, czasownik jest w liczbie mnogiej: <b class="say">Qui si vende il pane.</b> → <b class="say">Qui si vendono le scarpe.</b></p>
<div class="callout pl">🇵🇱 Masz to za darmo: <i>„tu się mówi po polsku”</i> → <b class="say">qui si parla polacco</b>. Jedyna nowość to zgoda z liczbą: <i>sprzedaje się buty</i> → <b class="say">si vendono scarpe</b>.</div>
<h3>Strona bierna</h3>
<p>„Zostać zrobionym” to <b>essere + imiesłów</b>, a wykonawcę wprowadza <b>da</b>: <b class="say">La cena è preparata da Marco.</b> — <i>Kolację przygotowuje Marco.</i> Imiesłów zgadza się z rzeczą: <b class="say">La chiesa è stata costruita nel Medioevo.</b> — <i>Kościół zbudowano w średniowieczu.</i></p>
<div class="callout tip">💡 Na tabliczkach i w ogłoszeniach: <b class="say">Affittasi</b> — <i>do wynajęcia</i>, <b class="say">Vendesi</b> — <i>na sprzedaż</i>.</div>`,
    exercises: [
      { type: 'cloze', it: 'Qui si {mangia} bene.', pl: 'Tu dobrze się je.', hint: 'mangiare', options: ['mangia', 'mangiano', 'mangi', 'mangiare'] },
      { type: 'cloze', it: 'In Italia si {bevono} molti caffè.', pl: 'We Włoszech pije się dużo kaw.', hint: 'bere, wiele rzeczy', options: ['bevono', 'beve', 'bevete', 'bere'] },
      { type: 'cloze', it: 'Qui non si {può} fumare.', pl: 'Tu nie można palić.', hint: 'potere', options: ['può', 'possono', 'puoi', 'potere'] },
      { type: 'cloze', it: 'Qui {si} parla polacco.', pl: 'Tu się mówi po polsku.', hint: 'się', options: ['si', 'ci', 'ne', 'se'] },
      { type: 'cloze', it: 'Il romanzo è stato {scritto} da una donna.', pl: 'Powieść została napisana przez kobietę.', hint: 'scrivere', options: ['scritto', 'scritta', 'scrivere', 'scriveva'] },
      { type: 'mc', q: 'In questo negozio si ___ scarpe. (vendere)', options: ['vendono', 'vendete', 'vendere'], answer: 'vendono' },
      { type: 'mc', q: 'Questa chiesa è ___ costruita nel Medioevo.', options: ['stata', 'stato', 'essere'], answer: 'stata' },
      { type: 'mc', q: 'La cena è preparata ___ Marco. (przez)', options: ['da', 'di', 'per'], answer: 'da' },
      { type: 'type', pl: 'Tu dobrze się je.', answer: 'Qui si mangia bene / Si mangia bene qui' },
    ],
  },
  {
    id: 'g33',
    emoji: '🌉',
    after: 'u40',
    title: { pl: 'Chociaż, żeby, zanim: benché, perché, prima che', en: 'Connectors with the subjunctive' },
    body: `
<p>Niektóre spójniki zawsze pociągają za sobą congiuntivo:</p>
<table>
<tr><td><b class="say">benché, sebbene, nonostante</b></td><td>chociaż</td><td><b class="say">Benché piova, esco.</b></td></tr>
<tr><td><b class="say">affinché, perché</b></td><td>żeby</td><td><b class="say">Te lo dico perché tu lo sappia.</b></td></tr>
<tr><td><b class="say">prima che</b></td><td>zanim</td><td><b class="say">Torna prima che faccia buio.</b></td></tr>
<tr><td><b class="say">purché</b></td><td>pod warunkiem że</td><td><b class="say">Vengo, purché venga anche tu.</b></td></tr>
<tr><td><b class="say">a meno che non</b></td><td>chyba że</td><td><b class="say">Usciamo, a meno che non piova.</b></td></tr>
</table>
<p>A te zostają w zwykłym trybie: <b class="say">anche se</b> (chociaż), <b class="say">siccome</b> (ponieważ), <b class="say">mentre</b> (podczas gdy), <b class="say">quando</b> (kiedy).</p>
<div class="callout tip">💡 „Chociaż” ma więc łatwiejszą wersję: <b class="say">Esco anche se piove.</b> znaczy to samo co <b class="say">Esco benché piova.</b></div>
<div class="callout pl">🇵🇱 Uwaga na „perché”: ze zwykłym trybem to <i>bo</i>, z congiuntivo — <i>żeby</i>. <b class="say">Parlo piano perché dorme.</b> — <i>Mówię cicho, bo śpi.</i> <b class="say">Parlo piano perché dorma.</b> — <i>Mówię cicho, żeby spał.</i></div>
<p>Ta sama osoba w obu częściach? Wtedy <b>prima di</b> lub <b>per</b> + bezokolicznik: <b class="say">Telefono prima di uscire.</b> — <i>Zadzwonię, zanim wyjdę.</i></p>`,
    exercises: [
      { type: 'cloze', it: 'Benché {piova}, esco.', pl: 'Chociaż pada, wychodzę.', hint: 'piovere', options: ['piova', 'piove', 'piovere', 'pioverà'] },
      { type: 'cloze', it: 'Anche se {piove}, esco.', pl: 'Chociaż pada, wychodzę.', hint: 'piovere', options: ['piove', 'piova', 'piovere', 'piovuto'] },
      { type: 'cloze', it: 'Te lo dico perché tu lo {sappia}.', pl: 'Mówię ci to, żebyś wiedziała.', hint: 'sapere', options: ['sappia', 'sai', 'sapere', 'sappiano'] },
      { type: 'cloze', it: 'Torna prima che {faccia} buio.', pl: 'Wróć, zanim się ściemni.', hint: 'fare', options: ['faccia', 'fa', 'fare', 'fatto'] },
      { type: 'cloze', it: 'Telefono prima {di} uscire.', pl: 'Zadzwonię, zanim wyjdę.', hint: 'ta sama osoba', options: ['di', 'che', 'a', 'da'] },
      { type: 'mc', q: 'Vengo, purché ___ anche tu. (venire)', options: ['venga', 'vieni', 'venire'], answer: 'venga' },
      { type: 'mc', q: 'Siccome ___ tardi, prendo un taxi.', options: ['è', 'sia', 'essere'], answer: 'è' },
      { type: 'mc', q: '___ non sia ricca, è molto generosa.', options: ['Benché', 'Anche se', 'Siccome'], answer: 'Benché' },
      { type: 'type', pl: 'Wychodzę, chociaż pada.', answer: 'Esco anche se piove / Esco benché piova / Anche se piove, esco / Benché piova, esco / Esco nonostante piova' },
    ],
  },
  {
    id: 'g34',
    emoji: '🔀',
    after: 'u41',
    title: { pl: 'Jeśli i gdyby: se ho… / se avessi…', en: 'If-clauses' },
    body: `
<h3>Jeśli — realne</h3>
<p>Zwykły tryb w obu częściach: <b class="say">Se domani piove, restiamo a casa.</b> — <i>Jeśli jutro będzie padać, zostaniemy w domu.</i> Można też użyć przyszłego: <b class="say">Se avrò tempo, verrò.</b></p>
<h3>Gdyby — wyobrażone</h3>
<p><b>se + congiuntivo imperfetto</b>, a w drugiej części <b>condizionale</b>:</p>
<p><b class="say">Se avessi tempo, viaggerei di più.</b> — <i>Gdybym miała czas, więcej bym podróżowała.</i></p>
<table>
<tr><th></th><th>avere</th><th>essere</th><th>parlare</th></tr>
<tr><td>io, tu</td><td><b class="say">avessi</b></td><td><b class="say">fossi</b></td><td><b class="say">parlassi</b></td></tr>
<tr><td>lui / lei</td><td><b class="say">avesse</b></td><td><b class="say">fosse</b></td><td><b class="say">parlasse</b></td></tr>
<tr><td>noi</td><td><b class="say">avessimo</b></td><td><b class="say">fossimo</b></td><td><b class="say">parlassimo</b></td></tr>
<tr><td>voi</td><td><b class="say">aveste</b></td><td><b class="say">foste</b></td><td><b class="say">parlaste</b></td></tr>
<tr><td>loro</td><td><b class="say">avessero</b></td><td><b class="say">fossero</b></td><td><b class="say">parlassero</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Po polsku „-by” pojawia się dwa razy: <i>gdy<b>bym</b> miała, kupiła<b>bym</b></i>. Po włosku każda część ma inną formę. Zapamiętaj: po „se” <b>nigdy</b> nie ma końcówki <b>-rei</b>!</div>
<div class="callout tip">💡 Gotowe zwroty: <b class="say">Se fossi in te…</b> — <i>Na twoim miejscu…</i> · <b class="say">Magari fosse vero!</b> — <i>Oby to była prawda!</i> · <b class="say">Se potessi…</b> — <i>Gdybym mogła…</i></div>`,
    exercises: [
      { type: 'cloze', it: 'Se {avessi} tempo, verrei.', pl: 'Gdybym miała czas, przyszłabym.', hint: 'avere, ja', options: ['avessi', 'avrei', 'ho', 'avrò'] },
      { type: 'cloze', it: 'Se {avrò} tempo, verrò.', pl: 'Jeśli będę miała czas, przyjdę.', hint: 'avere, realne', options: ['avrò', 'avrei', 'avessi', 'avere'] },
      { type: 'cloze', it: 'Se fossi in te, {accetterei}.', pl: 'Na twoim miejscu bym się zgodziła.', hint: 'accettare, ja', options: ['accetterei', 'accettassi', 'accetterò', 'accetti'] },
      { type: 'cloze', it: 'Se {potessi}, vivrei al mare.', pl: 'Gdybym mogła, mieszkałabym nad morzem.', hint: 'potere, ja', options: ['potessi', 'potrei', 'posso', 'potrò'] },
      { type: 'cloze', it: 'Se vincessimo, {faremmo} il giro del mondo.', pl: 'Gdybyśmy wygrali, objechalibyśmy świat dookoła.', hint: 'fare, my', options: ['faremmo', 'faremo', 'facessimo', 'facciamo'] },
      { type: 'mc', q: 'Se ___ ricca, comprerei una villa in Toscana.', options: ['fossi', 'sarei', 'sono'], answer: 'fossi' },
      { type: 'mc', q: 'Se domani ___, restiamo a casa.', options: ['piove', 'piovesse', 'pioverebbe'], answer: 'piove' },
      { type: 'mc', q: 'Magari ___ vero! (oby to była prawda)', options: ['fosse', 'sarebbe', 'era'], answer: 'fosse' },
      { type: 'type', pl: 'Gdybym miała czas, czytałabym więcej.', answer: 'Se avessi tempo, leggerei di più / Leggerei di più se avessi tempo' },
    ],
  },
  {
    id: 'g35',
    emoji: '💬',
    after: 'u42',
    title: { pl: 'Powiedziała, że…: ha detto che…', en: 'Reported speech' },
    body: `
<p>Gdy powtarzasz czyjeś słowa po <b>ha detto che…</b> (powiedział, że…), czas cofa się o krok:</p>
<table>
<tr><th>słowa tej osoby</th><th>ty powtarzasz</th></tr>
<tr><td><b class="say">Sono stanca.</b></td><td><b class="say">Ha detto che era stanca.</b></td></tr>
<tr><td><b class="say">Ho perso le chiavi.</b></td><td><b class="say">Ha detto che aveva perso le chiavi.</b></td></tr>
<tr><td><b class="say">Verrò domani.</b></td><td><b class="say">Ha detto che sarebbe venuta il giorno dopo.</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Tu polski jest prostszy: <i>powiedziała, że <b>jest</b> zmęczona</i> — czas się nie zmienia. Po włosku cofamy go: <b class="say">ha detto che <b>era</b> stanca</b>. Ale po czasie teraźniejszym nic się nie zmienia: <b class="say">Dice che è stanca.</b></div>
<h3>Pytania i prośby</h3>
<ul>
<li>„Czy” to <b>se</b>: <b class="say">Mi ha chiesto se avevo fame.</b> — <i>Zapytał, <b>czy</b> jestem głodna.</i></li>
<li>„Żeby” to <b>di</b> + bezokolicznik: <b class="say">Il medico mi ha detto di riposare.</b> — <i>Lekarz powiedział, <b>żebym</b> odpoczywała.</i></li>
</ul>
<p>Zmieniają się też słowa czasu i miejsca: <b class="say">domani → il giorno dopo</b>, <b class="say">ieri → il giorno prima</b>, <b class="say">qui → lì</b>.</p>`,
    exercises: [
      { type: 'cloze', it: 'Anna ha detto che {era} stanca.', pl: 'Anna powiedziała, że jest zmęczona.', hint: 'essere', options: ['era', 'sia', 'fosse', 'essere'] },
      { type: 'cloze', it: 'Mi ha chiesto {se} ero pronta.', pl: 'Zapytał mnie, czy jestem gotowa.', hint: 'czy', options: ['se', 'che', 'di', 'cosa'] },
      { type: 'cloze', it: 'Il medico mi ha detto {di} riposare.', pl: 'Lekarz powiedział mi, żebym odpoczywała.', hint: 'żeby', options: ['di', 'che', 'se', 'da'] },
      { type: 'cloze', it: 'Ha detto che {aveva} già mangiato.', pl: 'Powiedział, że już jadł.', hint: 'avere', options: ['aveva', 'era', 'avesse', 'avere'] },
      { type: 'cloze', it: 'Dice che {è} malata.', pl: 'Mówi, że jest chora.', hint: 'essere, po czasie teraźniejszym', options: ['è', 'sia', 'fosse', 'sarebbe'] },
      { type: 'mc', q: '«Ho perso le chiavi.» → Ha detto che ___ le chiavi.', options: ['aveva perso', 'perderebbe', 'perda'], answer: 'aveva perso' },
      { type: 'mc', q: '«Vengo domani.» → Ha detto che veniva ___.', options: ['il giorno dopo', 'ieri', 'il giorno prima'], answer: 'il giorno dopo' },
      { type: 'mc', q: '«Hai fame?» → Mi ha chiesto ___ avevo fame.', options: ['se', 'che', 'di'], answer: 'se' },
      { type: 'type', pl: 'Powiedział mi, żebym zaczekała.', answer: 'Mi ha detto di aspettare' },
    ],
  },
  {
    id: 'g36',
    emoji: '🕊️',
    after: 'u43',
    title: { pl: 'Trzeba było!: avrei dovuto…', en: 'What might have been' },
    body: `
<p>O tym, co <b>mogło się zdarzyć, ale się nie zdarzyło</b>, mówi się <b>condizionale passato</b>: „avrei” albo „sarei” + imiesłów.</p>
<ul>
<li><b class="say">Avrei voluto vederti.</b> — <i>Tak chciałam cię zobaczyć (ale nie wyszło).</i></li>
<li><b class="say">Avresti dovuto dirmelo!</b> — <i>Trzeba było mi powiedzieć!</i></li>
<li><b class="say">Sarei venuta volentieri.</b> — <i>Chętnie bym przyszła.</i></li>
</ul>
<h3>Gdyby wtedy…</h3>
<p><b>se + avessi / fossi + imiesłów</b>, a dalej condizionale passato:</p>
<p><b class="say">Se avessi saputo, sarei venuta.</b> — <i>Gdybym (wtedy) wiedziała, przyszłabym.</i></p>
<div class="callout pl">🇵🇱 Po polsku „przyszłabym” może dotyczyć i jutra, i zeszłego roku. Włoski rozróżnia: <b class="say">verrei</b> (jeszcze mogę przyjść) i <b class="say">sarei venuta</b> (już po wszystkim). Dawne polskie <i>„byłabym przyszła”</i> to dokładnie ta druga forma.</div>
<div class="callout tip">📖 W książkach i bajkach spotkasz jeszcze jeden czas przeszły, <b>passato remoto</b>: <b class="say">fu</b> (był), <b class="say">disse</b> (powiedział), <b class="say">andò</b> (poszedł), <b class="say">nacque</b> (urodził się). Wystarczy go rozpoznawać — w rozmowie użyj „è stato, ha detto, è andato”.</div>`,
    exercises: [
      { type: 'cloze', it: '{Avrei} voluto vederti.', pl: 'Chciałam cię zobaczyć, ale nie wyszło.', hint: 'avere, ja', options: ['Avrei', 'Sarei', 'Avessi', 'Fossi'] },
      { type: 'cloze', it: 'Avresti {dovuto} dirmelo!', pl: 'Trzeba było mi powiedzieć!', hint: 'dovere', options: ['dovuto', 'dovere', 'dovresti', 'dovuta'] },
      { type: 'cloze', it: 'Se avessi saputo, {sarei} venuta.', pl: 'Gdybym wiedziała, przyszłabym.', hint: 'venire łączy się z essere', options: ['sarei', 'avrei', 'fossi', 'avessi'] },
      { type: 'cloze', it: 'Se {avessi} studiato, avresti superato l’esame.', pl: 'Gdybyś się uczyła, zdałabyś egzamin.', hint: 'avere, ty', options: ['avessi', 'avresti', 'fossi', 'saresti'] },
      { type: 'cloze', it: 'Non l’{avrei} mai immaginato.', pl: 'Nigdy bym sobie tego nie wyobraziła.', hint: 'avere, ja', options: ['avrei', 'sarei', 'avessi', 'avrebbero'] },
      { type: 'mc', q: 'Noi ___ partiti prima, ma c’era lo sciopero.', options: ['saremmo', 'avremmo', 'fossimo'], answer: 'saremmo' },
      { type: 'mc', q: 'Mi ___ piaciuto restare. (chętnie bym została)', options: ['sarebbe', 'avrebbe', 'fosse'], answer: 'sarebbe' },
      { type: 'mc', q: 'Ha detto che ___ il giorno dopo. (że zadzwoni)', options: ['avrebbe chiamato', 'chiamasse', 'chiami'], answer: 'avrebbe chiamato' },
      { type: 'type', pl: 'Powinnam była zadzwonić.', answer: 'Avrei dovuto chiamare / Avrei dovuto telefonare' },
    ],
  },
];
