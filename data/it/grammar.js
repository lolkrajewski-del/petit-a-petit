// Italian grammar lessons, written in Polish for a Polish speaker. Each one opens with its rule
// in a sentence or two ("Najkrócej"), so that it can be read in ten seconds. Then it says why it
// works like that, gives every form she has to produce in a table, and puts the two things that
// get mixed up side by side. It builds on Polish grammar where that helps (gender in the past
// tense, aspect, "podoba mi się", double negation), explains the grammar words it uses, and ends
// with practice items that then join the spaced-repetition reviews. (B2 and C1: b2.js, c1.js.)
//
// In the HTML, <b class="say">…</b> marks Italian that can be tapped to hear it; "say quiet" does the
// same without the icon, for single words in tables, where it would drop to a line of its own.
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
<div class="callout tip">📌 <b>Najkrócej:</b> Każdy włoski rzeczownik jest męski albo żeński, a przed nim stoi małe słówko, <b>rodzajnik</b>: męskie <b class="say">il</b>, żeńskie <b class="say">la</b>. Ucz się ich razem, jak jednego słowa: <b class="say">il libro</b>, <b class="say">la casa</b>.</div>
<h3>Po czym poznać rodzaj</h3>
<ul>
<li><b>-o</b> → prawie zawsze męski: <b class="say">il libro</b> (książka), <b class="say">il vino</b> (wino)</li>
<li><b>-a</b> → prawie zawsze żeński: <b class="say">la casa</b> (dom), <b class="say">la pizza</b></li>
<li><b>-e</b> → może być taki albo taki: <b class="say">il pane</b> (chleb), <b class="say">la notte</b> (noc). Podpowiada zakończenie: <b>-zione</b> i <b>-tà</b> są żeńskie (<b class="say">la stazione</b>, <b class="say">la città</b>), a <b>-ore</b> zwykle męskie (<b class="say">il dottore</b>).</li>
</ul>
<div class="callout pl">🇵🇱 Rodzaj bywa inny niż po polsku: dom jest „on”, ale <b class="say">la casa</b> jest żeńska, a mleko jest „ono”, ale <b class="say">il latte</b> jest męskie. Rodzaju nijakiego włoski w ogóle nie ma.</div>
<h3>Il czy un? „Ten” czy „jakiś”</h3>
<p>Po polsku mówisz po prostu „książka”. Włoch musi jeszcze zaznaczyć, czy wiadomo, o którą chodzi:</p>
<ul>
<li><b class="say">Ho un libro.</b> — <i>Mam książkę.</i> (jakąś; mówisz o niej pierwszy raz)</li>
<li><b class="say">Il libro è bello.</b> — <i>Książka jest piękna.</i> (ta, o której już mowa)</li>
<li><b class="say">Mi piace il caffè.</b> — <i>Lubię kawę.</i> (kawę w ogóle: też <b class="say">il</b>)</li>
</ul>
<h3>Dlaczego form jest tyle</h3>
<p>Rodzajnik dopasowuje się do <b>pierwszej litery</b> następnego słowa, żeby całość łatwo się wymawiała.</p>
<table>
<tr><th>męski</th><th>jeden</th><th>kilka</th><th>jakiś</th></tr>
<tr><td>spółgłoska</td><td><b class="say quiet">il libro</b></td><td><b class="say quiet">i libri</b></td><td><b class="say quiet">un libro</b></td></tr>
<tr><td>samogłoska</td><td><b class="say quiet">l’amico</b></td><td><b class="say quiet">gli amici</b></td><td><b class="say quiet">un amico</b></td></tr>
<tr><td>z, s + spółgłoska</td><td><b class="say quiet">lo studente</b></td><td><b class="say quiet">gli studenti</b></td><td><b class="say quiet">uno studente</b></td></tr>
</table>
<table>
<tr><th>żeński</th><th>jedna</th><th>kilka</th><th>jakaś</th></tr>
<tr><td>spółgłoska</td><td><b class="say quiet">la casa</b></td><td><b class="say quiet">le case</b></td><td><b class="say quiet">una casa</b></td></tr>
<tr><td>samogłoska</td><td><b class="say quiet">l’amica</b></td><td><b class="say quiet">le amiche</b></td><td><b class="say quiet">un’amica</b></td></tr>
</table>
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
<div class="callout tip">📌 <b>Najkrócej:</b> <b class="say">Essere</b> to „być”, <b class="say">avere</b> to „mieć”. Oba są nieregularne i potrzebne w co drugim zdaniu, dlatego tych dwunastu form warto po prostu nauczyć się na pamięć.</div>
<table>
<tr><th></th><th>essere, być</th><th>avere, mieć</th></tr>
<tr><td>io</td><td><b class="say">sono</b> — jestem</td><td><b class="say">ho</b> — mam</td></tr>
<tr><td>tu</td><td><b class="say">sei</b> — jesteś</td><td><b class="say">hai</b> — masz</td></tr>
<tr><td>lui / lei</td><td><b class="say">è</b> — jest</td><td><b class="say">ha</b> — ma</td></tr>
<tr><td>noi</td><td><b class="say">siamo</b> — jesteśmy</td><td><b class="say">abbiamo</b> — mamy</td></tr>
<tr><td>voi</td><td><b class="say">siete</b> — jesteście</td><td><b class="say">avete</b> — macie</td></tr>
<tr><td>loro</td><td><b class="say">sono</b> — są</td><td><b class="say">hanno</b> — mają</td></tr>
</table>
<div class="callout pl">🇵🇱 Forma czasownika sama mówi, o kim mowa, więc „ja, ty” się pomija, jak po polsku: <b class="say">Sono stanca.</b> — <i>Jestem zmęczona.</i> Zaimek dodajesz tylko dla nacisku: <b class="say">Io sono polacca, lui è italiano.</b> Litera <b>h</b> jest niema: <b class="say">ho</b> czytasz [o].</div>
<h3>Kiedy „być”, a kiedy „mieć”</h3>
<p><b>Być</b>: kim, jaka, skąd, gdzie. <b class="say">Siamo a casa.</b> — <i>Jesteśmy w domu.</i></p>
<p><b>Mieć</b>: to, co masz, a także wiek i to, co czujesz w ciele:</p>
<table>
<tr><td><b class="say">Ho sessant’anni.</b></td><td>Mam sześćdziesiąt lat.</td></tr>
<tr><td><b class="say">Ho fame.</b></td><td>Jestem głodna. (dosłownie: mam głód)</td></tr>
<tr><td><b class="say">Ho sete.</b></td><td>Chce mi się pić. (mam pragnienie)</td></tr>
<tr><td><b class="say">Ho freddo.</b></td><td>Zimno mi.</td></tr>
<tr><td><b class="say">Ho ragione.</b></td><td>Mam rację.</td></tr>
</table>
<h3>Grzecznie: Lei</h3>
<p>„Pani” i „pan” to <b class="say">Lei</b>, to samo słowo co „ona”. Czasownik też stoi jak przy „ona”, dokładnie jak w polskim „czy pani <b>jest</b>…”:</p>
<ul>
<li><b class="say">Lei è italiana?</b> — <i>Czy pani jest Włoszką?</i></li>
<li><b class="say">Lei è italiano?</b> — <i>Czy pan jest Włochem?</i></li>
</ul>
<h3>„Jest” na dwa sposoby: è i c’è</h3>
<p>Gdy mówisz, że coś <b>gdzieś się znajduje</b>, potrzebujesz <b class="say">c’è</b>, a przy kilku rzeczach <b class="say">ci sono</b>:</p>
<ul>
<li><b class="say">C’è un bar qui?</b> — <i>Czy jest tu jakiś bar?</i></li>
<li><b class="say">Ci sono due bar.</b> — <i>Są dwa bary.</i></li>
<li><b class="say">Il bar è qui.</b> — <i>Bar jest tutaj.</i> (o konkretnym barze: zwykłe <b class="say">è</b>)</li>
</ul>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Zdejmij z czasownika końcówkę <b>-are, -ere</b> albo <b>-ire</b> i dodaj nową. Ona mówi, kto to robi, więc „ja, ty, on” nie jest już potrzebne.</div>
<p>W słowniku znajdziesz <b>bezokolicznik</b>, czyli formę typu „mówić, brać, spać”. Po jego końcówce poznasz grupę:</p>
<table>
<tr><th></th><th>parlare, mówić</th><th>prendere, brać</th><th>dormire, spać</th></tr>
<tr><td>io</td><td><b class="say quiet">parlo</b></td><td><b class="say quiet">prendo</b></td><td><b class="say quiet">dormo</b></td></tr>
<tr><td>tu</td><td><b class="say quiet">parli</b></td><td><b class="say quiet">prendi</b></td><td><b class="say quiet">dormi</b></td></tr>
<tr><td>lui / lei</td><td><b class="say quiet">parla</b></td><td><b class="say quiet">prende</b></td><td><b class="say quiet">dorme</b></td></tr>
<tr><td>noi</td><td><b class="say quiet">parliamo</b></td><td><b class="say quiet">prendiamo</b></td><td><b class="say quiet">dormiamo</b></td></tr>
<tr><td>voi</td><td><b class="say quiet">parlate</b></td><td><b class="say quiet">prendete</b></td><td><b class="say quiet">dormite</b></td></tr>
<tr><td>loro</td><td><b class="say quiet">parlano</b></td><td><b class="say quiet">prendono</b></td><td><b class="say quiet">dormono</b></td></tr>
</table>
<p>Trzy osoby są takie same we wszystkich grupach: „ja” ma <b>-o</b>, „ty” ma <b>-i</b>, „my” ma <b>-iamo</b>. Uważać trzeba tylko przy „on”, „wy” i „oni”.</p>
<ul>
<li><b class="say">Parlo italiano.</b> — <i>Mówię po włosku.</i></li>
<li><b class="say">Prendiamo un caffè?</b> — <i>Napijemy się kawy?</i></li>
<li><b class="say">I bambini dormono.</b> — <i>Dzieci śpią.</i></li>
</ul>
<div class="callout pl">🇵🇱 To działa jak polskie <i>mówię, mówisz, mówi</i>: zmienia się koniec słowa, a zaimek jest zbędny.</div>
<h3>Wstawka -isc-</h3>
<p>Część czasowników na -ire wstawia przed końcówkę <b>-isc-</b>, wszędzie poza „my” i „wy”: <b class="say">capisco</b> (rozumiem), <b class="say">capisci</b>, <b class="say">capisce</b>, <b class="say">capiamo</b>, <b class="say">capite</b>, <b class="say">capiscono</b>. Tak samo: <b class="say">finire</b> (kończyć), <b class="say">pulire</b> (sprzątać), <b class="say">preferire</b> (woleć).</p>
<h3>Trzy nieregularne, bez których się nie obejdzie</h3>
<table>
<tr><th></th><th>andare, iść, jechać</th><th>fare, robić</th><th>venire, przychodzić</th></tr>
<tr><td>io</td><td><b class="say quiet">vado</b></td><td><b class="say quiet">faccio</b></td><td><b class="say quiet">vengo</b></td></tr>
<tr><td>tu</td><td><b class="say quiet">vai</b></td><td><b class="say quiet">fai</b></td><td><b class="say quiet">vieni</b></td></tr>
<tr><td>lui / lei</td><td><b class="say quiet">va</b></td><td><b class="say quiet">fa</b></td><td><b class="say quiet">viene</b></td></tr>
<tr><td>noi</td><td><b class="say quiet">andiamo</b></td><td><b class="say quiet">facciamo</b></td><td><b class="say quiet">veniamo</b></td></tr>
<tr><td>voi</td><td><b class="say quiet">andate</b></td><td><b class="say quiet">fate</b></td><td><b class="say quiet">venite</b></td></tr>
<tr><td>loro</td><td><b class="say quiet">vanno</b></td><td><b class="say quiet">fanno</b></td><td><b class="say quiet">vengono</b></td></tr>
</table>
<div class="callout tip">👂 Przy „oni” akcent pada daleko od końca: <b class="say">parlano</b> (PAR-la-no), <b class="say">dormono</b> (DOR-mo-no), a nie „parlAno”.</div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Włoski nie dokleja końcówki, tylko <b>zmienia ostatnią samogłoskę</b>: <b class="say">libro</b> → <b class="say">libri</b>. Przymiotnik zmienia się razem z rzeczownikiem.</div>
<table>
<tr><th>zmiana</th><th>jeden</th><th>kilka</th></tr>
<tr><td><b>-o</b> → <b>-i</b></td><td><b class="say">il libro</b> — książka</td><td><b class="say">i libri</b> — książki</td></tr>
<tr><td><b>-a</b> → <b>-e</b></td><td><b class="say">la casa</b> — dom</td><td><b class="say">le case</b> — domy</td></tr>
<tr><td><b>-e</b> → <b>-i</b></td><td><b class="say">la notte</b> — noc</td><td><b class="say">le notti</b> — noce</td></tr>
</table>
<p>Nic się nie zmienia, gdy słowo kończy się <b>samogłoską z akcentem</b> albo <b>spółgłoską</b>. O liczbie mówi wtedy tylko rodzajnik: <b class="say">il caffè</b> → <b class="say">i caffè</b>, <b class="say">la città</b> → <b class="say">le città</b>, <b class="say">il bar</b> → <b class="say">i bar</b>.</p>
<p>Słowa na <b>-io</b> mają w liczbie mnogiej jedno „i”: <b class="say">il figlio</b> → <b class="say">i figli</b> (synowie, dzieci).</p>
<h3>Przymiotniki: dwa typy</h3>
<table>
<tr><th></th><th>typ na -o</th><th>typ na -e</th></tr>
<tr><td>męski</td><td><b class="say">rosso</b> — czerwony</td><td><b class="say">grande</b> — duży</td></tr>
<tr><td>żeński</td><td><b class="say">rossa</b> — czerwona</td><td><b class="say">grande</b> — duża</td></tr>
<tr><td>męski, kilka</td><td><b class="say quiet">rossi</b></td><td><b class="say quiet">grandi</b></td></tr>
<tr><td>żeński, kilka</td><td><b class="say quiet">rosse</b></td><td><b class="say quiet">grandi</b></td></tr>
</table>
<p>Przymiotnik zgadza się z rzeczownikiem rodzajem i liczbą, ale końcówki <b>nie muszą się rymować</b>: każde słowo trzyma się swojego typu.</p>
<ul>
<li><b class="say">le case grandi</b> — <i>duże domy</i></li>
<li><b class="say">i fiori rossi</b> — <i>czerwone kwiaty</i></li>
<li><b class="say">Marco e Anna sono stanchi.</b> — <i>Marco i Anna są zmęczeni.</i> (w mieszanej grupie wygrywa męski)</li>
</ul>
<div class="callout pl">🇵🇱 Po polsku przymiotnik stoi zwykle <b>przed</b> rzeczownikiem, po włosku zwykle <b>po</b>: <i>czerwony samochód</i> — <b class="say">una macchina rossa</b>. Kilka krótkich i częstych (<b class="say">bello, buono, piccolo, nuovo</b>) lubi stać przed: <b class="say">una bella giornata</b> — <i>piękny dzień</i>.</div>
<h3>„H”, które pilnuje dźwięku</h3>
<p>Bez „h” litery „ce, ci” czytałoby się [cze, czi]. Dlatego <b class="say">amica</b> → <b class="say">amiche</b> (przyjaciółki), <b class="say">stanca</b> → <b class="say">stanche</b> (zmęczone). W żeńskich na -ca „h” jest zawsze. W męskich bywa różnie: <b class="say">stanco</b> → <b class="say">stanchi</b>, ale <b class="say">amico</b> → <b class="say">amici</b> [amiczi].</p>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Po włosku mówisz jakby „ten mój dom”: przed „mój” stoi rodzajnik, <b class="say">la mia casa</b>. Znika tylko wtedy, gdy mowa o <b>jednej osobie z rodziny</b>: <b class="say">mia madre</b>.</div>
<table>
<tr><th></th><th>męski</th><th>żeński</th><th>męski, kilka</th><th>żeński, kilka</th></tr>
<tr><td>mój</td><td><b class="say quiet">il mio</b></td><td><b class="say quiet">la mia</b></td><td><b class="say quiet">i miei</b></td><td><b class="say quiet">le mie</b></td></tr>
<tr><td>twój</td><td><b class="say quiet">il tuo</b></td><td><b class="say quiet">la tua</b></td><td><b class="say quiet">i tuoi</b></td><td><b class="say quiet">le tue</b></td></tr>
<tr><td>jego, jej, pana, pani</td><td><b class="say quiet">il suo</b></td><td><b class="say quiet">la sua</b></td><td><b class="say quiet">i suoi</b></td><td><b class="say quiet">le sue</b></td></tr>
<tr><td>nasz</td><td><b class="say quiet">il nostro</b></td><td><b class="say quiet">la nostra</b></td><td><b class="say quiet">i nostri</b></td><td><b class="say quiet">le nostre</b></td></tr>
<tr><td>wasz</td><td><b class="say quiet">il vostro</b></td><td><b class="say quiet">la vostra</b></td><td><b class="say quiet">i vostri</b></td><td><b class="say quiet">le vostre</b></td></tr>
<tr><td>ich</td><td><b class="say quiet">il loro</b></td><td><b class="say quiet">la loro</b></td><td><b class="say quiet">i loro</b></td><td><b class="say quiet">le loro</b></td></tr>
</table>
<h3>Zgadza się z rzeczą, nie z właścicielem</h3>
<p>To samo robisz po polsku: „mój dom”, ale „moja torebka”. Pamiętaj tylko, że liczy się <b>włoski</b> rodzaj:</p>
<ul>
<li><b class="say">la mia casa</b> — <i>mój dom</i> (<b class="say">casa</b> jest żeńska)</li>
<li><b class="say">il mio lavoro</b> — <i>moja praca</i> (<b class="say">lavoro</b> jest męskie)</li>
<li><b class="say">la sua macchina</b> — <i>jego samochód</i> albo <i>jej samochód</i>. Polskie „jego, jej” się nie zmienia, a włoskie „suo, sua” tak: tu jest „sua”, bo <b class="say">macchina</b> jest żeńska.</li>
</ul>
<h3>Rodzina</h3>
<table>
<tr><th>jedna osoba: bez rodzajnika</th><th>kilka osób: z rodzajnikiem</th></tr>
<tr><td><b class="say">mia madre</b> — moja matka</td><td><b class="say">i miei genitori</b> — moi rodzice</td></tr>
<tr><td><b class="say">tuo fratello</b> — twój brat</td><td><b class="say">i tuoi fratelli</b> — twoi bracia</td></tr>
<tr><td><b class="say">mio marito</b> — mój mąż</td><td><b class="say">le mie figlie</b> — moje córki</td></tr>
</table>
<p>Tylko <b class="say">loro</b> trzyma rodzajnik zawsze: <b class="say">la loro figlia</b> — <i>ich córka</i>.</p>
<div class="callout pl">🇵🇱 Osobnego słowa na „swój” na co dzień się nie używa. Mówisz po prostu „mój, twój, jego”: <b class="say">Prendo la mia borsa.</b> — <i>Biorę swoją torebkę.</i></div>
<div class="callout tip">💡 Przydatne na co dzień: <b class="say">È mio.</b> — <i>To moje.</i> · <b class="say">È un mio amico.</b> — <i>To mój znajomy.</i> (jeden z wielu)</div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> <b class="say">Non</b> przed czasownikiem to „nie”. Pytanie powstaje od samej melodii głosu. Jedno i drugie działa jak po polsku.</div>
<h3>Przeczenie</h3>
<ul>
<li><b class="say">Non capisco.</b> — <i>Nie rozumiem.</i></li>
<li><b class="say">Non sono stanca.</b> — <i>Nie jestem zmęczona.</i></li>
</ul>
<p>„Nigdy, nic, nikt” dodajesz <b>po</b> czasowniku, a <b class="say">non</b> zostaje:</p>
<table>
<tr><td><b class="say quiet">mai</b></td><td>nigdy</td><td><b class="say">Non bevo mai il caffè.</b> — <i>Nigdy nie piję kawy.</i></td></tr>
<tr><td><b class="say quiet">niente</b></td><td>nic</td><td><b class="say">Non vedo niente.</b> — <i>Nic nie widzę.</i></td></tr>
<tr><td><b class="say quiet">nessuno</b></td><td>nikt</td><td><b class="say">Non c’è nessuno.</b> — <i>Nikogo nie ma.</i></td></tr>
<tr><td><b class="say quiet">più</b></td><td>już nie</td><td><b class="say">Non lavoro più.</b> — <i>Już nie pracuję.</i></td></tr>
</table>
<div class="callout pl">🇵🇱 Podwójne przeczenie masz za darmo. Inny jest tylko szyk: my mówimy „<b>nigdy</b> nie piję”, a Włoch „nie piję <b>nigdy</b>”.</div>
<h3>Pytanie bez słówka</h3>
<p>Włoski nie ma „czy”. Zdanie zostaje takie samo, tylko głos idzie w górę: <b class="say">Parli italiano.</b> — <i>Mówisz po włosku.</i> <b class="say">Parli italiano?</b> — <i>Czy mówisz po włosku?</i></p>
<h3>Pytanie ze słówkiem</h3>
<table>
<tr><td><b class="say quiet">chi?</b></td><td>kto?</td><td><b class="say">Chi è?</b> — <i>Kto to?</i></td></tr>
<tr><td><b class="say quiet">che cosa?</b></td><td>co?</td><td><b class="say">Che cosa fai?</b> — <i>Co robisz?</i></td></tr>
<tr><td><b class="say quiet">dove?</b></td><td>gdzie?</td><td><b class="say">Dove abiti?</b> — <i>Gdzie mieszkasz?</i></td></tr>
<tr><td><b class="say quiet">quando?</b></td><td>kiedy?</td><td><b class="say">Quando arrivi?</b> — <i>Kiedy przyjeżdżasz?</i></td></tr>
<tr><td><b class="say quiet">come?</b></td><td>jak?</td><td><b class="say">Come stai?</b> — <i>Jak się masz?</i></td></tr>
<tr><td><b class="say quiet">perché?</b></td><td>dlaczego?</td><td><b class="say">Perché ridi?</b> — <i>Dlaczego się śmiejesz?</i></td></tr>
<tr><td><b class="say quiet">quanto?</b></td><td>ile?</td><td><b class="say">Quanto costa?</b> — <i>Ile to kosztuje?</i></td></tr>
<tr><td><b class="say quiet">quale?</b></td><td>który?</td><td><b class="say">Quale vuoi?</b> — <i>Który chcesz?</i></td></tr>
</table>
<p>Zamiast <b class="say">che cosa</b> usłyszysz też samo <b class="say">che</b> albo samo <b class="say">cosa</b>. Znaczą to samo.</p>
<div class="callout tip">💡 <b class="say">Perché</b> to i „dlaczego”, i „bo”: <b class="say">Perché non mangi? Perché non ho fame.</b> — <i>Dlaczego nie jesz? Bo nie jestem głodna.</i></div>
<div class="callout tip">👂 „H” zmienia czytanie: <b class="say">chi</b> = [ki], <b class="say">che</b> = [ke]. Bez „h” byłoby [czi], [cze].</div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Pięć małych słów, <b class="say">a, di, da, in, su</b>, zrasta się z rodzajnikiem w jedno: a + il = <b class="say">al</b>. Najpierw wybierz przyimek, potem sklej.</div>
<h3>Który przyimek?</h3>
<table>
<tr><td><b class="say quiet">di</b></td><td>czyj, czego</td><td><b class="say">la casa della nonna</b> — <i>dom babci</i></td></tr>
<tr><td><b class="say quiet">in</b></td><td>w środku</td><td><b class="say">Il latte è nel frigorifero.</b> — <i>Mleko jest w lodówce.</i></td></tr>
<tr><td><b class="say quiet">su</b></td><td>na</td><td><b class="say">Il pane è sul tavolo.</b> — <i>Chleb jest na stole.</i></td></tr>
<tr><td><b class="say quiet">a</b></td><td>do miejsca, w miejscu</td><td><b class="say">Vado al bar.</b> — <i>Idę do baru.</i></td></tr>
<tr><td><b class="say quiet">da</b></td><td>do osoby, u osoby; od, z</td><td><b class="say">Vado dal medico.</b> — <i>Idę do lekarza.</i></td></tr>
</table>
<h3>Jak się skleja</h3>
<table>
<tr><th></th><th>a</th><th>di</th><th>da</th><th>in</th><th>su</th></tr>
<tr><td>il</td><td>al</td><td>del</td><td>dal</td><td>nel</td><td>sul</td></tr>
<tr><td>lo</td><td>allo</td><td>dello</td><td>dallo</td><td>nello</td><td>sullo</td></tr>
<tr><td>l’</td><td>all’</td><td>dell’</td><td>dall’</td><td>nell’</td><td>sull’</td></tr>
<tr><td>la</td><td>alla</td><td>della</td><td>dalla</td><td>nella</td><td>sulla</td></tr>
<tr><td>i</td><td>ai</td><td>dei</td><td>dai</td><td>nei</td><td>sui</td></tr>
<tr><td>gli</td><td>agli</td><td>degli</td><td>dagli</td><td>negli</td><td>sugli</td></tr>
<tr><td>le</td><td>alle</td><td>delle</td><td>dalle</td><td>nelle</td><td>sulle</td></tr>
</table>
<p>Nie ucz się tej tabeli na pamięć. Zobacz wzór: koniec jest zawsze taki jak rodzajnik, a początek jak przyimek. Tylko <b>di</b> zmienia się w <b>de-</b>, a <b>in</b> w <b>ne-</b>.</p>
<h3>„Do” i „w” to jedno słowo</h3>
<p>Po polsku mówisz „jadę <b>do</b>” i „jestem <b>w</b>”. Włoski używa tego samego przyimka, a różnicę robi czasownik:</p>
<ul>
<li><b class="say">Vado al mare.</b> — <i>Jadę nad morze.</i> · <b class="say">Sono al mare.</b> — <i>Jestem nad morzem.</i></li>
<li>Miasto: <b class="say">a</b>, bez rodzajnika: <b class="say">a Roma</b> — <i>w Rzymie, do Rzymu</i></li>
<li>Kraj: <b class="say">in</b>, bez rodzajnika: <b class="say">in Italia</b> — <i>we Włoszech, do Włoch</i></li>
</ul>
<div class="callout pl">🇵🇱 Tam, gdzie polski zmienia końcówkę (<i>w lodówce, na stole, babci</i>), włoski zmienia przyimek i rodzajnik. Sam rzeczownik zostaje bez zmian, bo przypadków nie ma!</div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Mówisz „kawa mi się podoba”, a nie „ja lubię kawę”. Jedna rzecz <b class="say">piace</b>, kilka rzeczy <b class="say">piacciono</b>, a ty stoisz w „komu?”: <b class="say">mi</b>.</div>
<table>
<tr><th>po polsku</th><th>Włoch myśli</th><th>i mówi</th></tr>
<tr><td>Lubię kawę.</td><td>kawa mi się podoba</td><td><b class="say">Mi piace il caffè.</b></td></tr>
<tr><td>Lubię kwiaty.</td><td>kwiaty mi się podobają</td><td><b class="say">Mi piacciono i fiori.</b></td></tr>
<tr><td>Lubię gotować.</td><td>gotowanie mi się podoba</td><td><b class="say">Mi piace cucinare.</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Zdanie „podoba mi się” budujesz tak samo, więc zasadę już znasz. Różnica: po włosku mówi się tak o wszystkim, także o jedzeniu, ludziach i zajęciach, gdzie my wolimy „lubię”.</div>
<h3>Komu?</h3>
<table>
<tr><th>komu?</th><th>jedna rzecz</th><th>kilka rzeczy</th></tr>
<tr><td>mnie</td><td><b class="say quiet">mi piace</b></td><td><b class="say quiet">mi piacciono</b></td></tr>
<tr><td>tobie</td><td><b class="say quiet">ti piace</b></td><td><b class="say quiet">ti piacciono</b></td></tr>
<tr><td>jemu, im</td><td><b class="say quiet">gli piace</b></td><td><b class="say quiet">gli piacciono</b></td></tr>
<tr><td>jej, pani, panu</td><td><b class="say quiet">le piace</b></td><td><b class="say quiet">le piacciono</b></td></tr>
<tr><td>nam</td><td><b class="say quiet">ci piace</b></td><td><b class="say quiet">ci piacciono</b></td></tr>
<tr><td>wam</td><td><b class="say quiet">vi piace</b></td><td><b class="say quiet">vi piacciono</b></td></tr>
</table>
<ul>
<li><b class="say">Ti piace la pizza?</b> — <i>Lubisz pizzę?</i></li>
<li><b class="say">Ci piacciono gli animali.</b> — <i>Lubimy zwierzęta.</i></li>
<li><b class="say">Non mi piace il tè.</b> — <i>Nie lubię herbaty.</i> (<b class="say">non</b> idzie na sam początek)</li>
</ul>
<h3>Gdy podajesz imię</h3>
<p>Zamiast „jemu, jej” wstawiasz <b class="say">a</b> i osobę: <b class="say">A Marco piace il calcio.</b> — <i>Marco lubi piłkę nożną.</i> Po polsku to „Marcowi podoba się piłka”.</p>
<h3>Podobało mi się</h3>
<p>Końcówka zgadza się z rzeczą: <b class="say">Il film mi è piaciuto.</b> — <i>Film mi się podobał.</i> <b class="say">La cena mi è piaciuta.</b> — <i>Kolacja mi smakowała.</i></p>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Włoch mówi jakby „mam zjedzone”: <b class="say">ho mangiato</b>. Pierwsza część mówi <b>kto</b>, druga <b>co zostało zrobione</b>.</div>
<div class="callout pl">🇵🇱 Znasz to z polskiego: „mam już ugotowane”, „mam wszystko zapisane”. Po włosku tak wygląda zwykły czas przeszły, <b>passato prossimo</b>.</div>
<h3>Część pierwsza: avere</h3>
<table>
<tr><td>io</td><td><b class="say quiet">ho mangiato</b></td><td>jadłam, zjadłam</td></tr>
<tr><td>tu</td><td><b class="say quiet">hai mangiato</b></td><td>jadłaś, zjadłaś</td></tr>
<tr><td>lui / lei</td><td><b class="say quiet">ha mangiato</b></td><td>zjadł, zjadła</td></tr>
<tr><td>noi</td><td><b class="say quiet">abbiamo mangiato</b></td><td>zjedliśmy</td></tr>
<tr><td>voi</td><td><b class="say quiet">avete mangiato</b></td><td>zjedliście</td></tr>
<tr><td>loro</td><td><b class="say quiet">hanno mangiato</b></td><td>zjedli</td></tr>
</table>
<h3>Część druga: imiesłów</h3>
<p><b>Imiesłów</b> to forma typu „zjedzony, kupiony”. Zmieniasz tylko końcówkę bezokolicznika:</p>
<table>
<tr><td><b>-are</b> → <b>-ato</b></td><td><b class="say">comprare</b> → <b class="say">comprato</b></td><td>kupić</td></tr>
<tr><td><b>-ere</b> → <b>-uto</b></td><td><b class="say">avere</b> → <b class="say">avuto</b></td><td>mieć</td></tr>
<tr><td><b>-ire</b> → <b>-ito</b></td><td><b class="say">dormire</b> → <b class="say">dormito</b></td><td>spać</td></tr>
</table>
<p>Z <b class="say">avere</b> imiesłów zostaje bez zmian. <b class="say">Ho comprato il pane</b> powie i kobieta (<i>kupiłam chleb</i>), i mężczyzna (<i>kupiłem chleb</i>).</p>
<h3>Nieregularne, za to bardzo częste</h3>
<ul>
<li>na <b>-tto</b>: <b class="say">fatto</b> (fare, robić), <b class="say">detto</b> (dire, powiedzieć), <b class="say">letto</b> (leggere, czytać), <b class="say">scritto</b> (scrivere, pisać)</li>
<li>na <b>-so, -sso</b>: <b class="say">preso</b> (prendere, brać), <b class="say">chiuso</b> (chiudere, zamykać), <b class="say">messo</b> (mettere, kłaść)</li>
<li>osobno: <b class="say">visto</b> (vedere, widzieć), <b class="say">bevuto</b> (bere, pić), <b class="say">aperto</b> (aprire, otwierać)</li>
</ul>
<h3>W zdaniu</h3>
<ul>
<li><b class="say">Ieri ho lavorato molto.</b> — <i>Wczoraj dużo pracowałam.</i></li>
<li><b class="say">Non ho dormito.</b> — <i>Nie spałam.</i> (<b class="say">non</b> stoi przed „ho”, a nie w środku)</li>
<li><b class="say">Hai finito?</b> — <i>Skończyłaś?</i></li>
</ul>
<div class="callout tip">💡 Są też czasowniki, które zamiast <b class="say">ho</b> biorą <b class="say">sono</b>, np. <b class="say">sono andata</b> — <i>poszłam</i>. O nich opowiada osobna lekcja.</div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> To czasowniki z „się”. Po włosku „się” zmienia się z osobą (<b class="say">mi, ti, si, ci, vi, si</b>) i stoi <b>przed</b> czasownikiem: <b class="say">mi lavo</b> — myję się.</div>
<p>W słowniku poznasz je po <b>-si</b> na końcu: <b class="say">lavare</b> to „myć”, a <b class="say">lavarsi</b> „myć się”.</p>
<table>
<tr><td>io</td><td><b class="say quiet">mi lavo</b></td><td>myję się</td></tr>
<tr><td>tu</td><td><b class="say quiet">ti lavi</b></td><td>myjesz się</td></tr>
<tr><td>lui / lei</td><td><b class="say quiet">si lava</b></td><td>myje się</td></tr>
<tr><td>noi</td><td><b class="say quiet">ci laviamo</b></td><td>myjemy się</td></tr>
<tr><td>voi</td><td><b class="say quiet">vi lavate</b></td><td>myjecie się</td></tr>
<tr><td>loro</td><td><b class="say quiet">si lavano</b></td><td>myją się</td></tr>
</table>
<p>Sam czasownik odmienia się zwyczajnie. Porównaj: <b class="say">Lavo la macchina.</b> — <i>Myję samochód.</i> <b class="say">Mi lavo.</b> — <i>Myję się.</i></p>
<h3>Gdzie stoi „się”</h3>
<ul>
<li>przed odmienionym czasownikiem: <b class="say">Mi alzo alle sette.</b> — <i>Wstaję o siódmej.</i></li>
<li><b class="say">non</b> idzie jeszcze wcześniej: <b class="say">Non mi ricordo.</b> — <i>Nie pamiętam.</i></li>
<li>przy bezokoliczniku przykleja się na końcu i nadal pokazuje osobę: <b class="say">Devo alzarmi presto.</b> — <i>Muszę wcześnie wstać.</i> <b class="say">Vuoi riposarti?</b> — <i>Chcesz odpocząć?</i></li>
</ul>
<h3>W przeszłości</h3>
<p>Zamiast <b class="say">ho</b> stoi <b class="say">sono</b>, a końcówka mówi o tobie: <b class="say">Mi sono alzata presto.</b> — <i>Wstałam wcześnie.</i> Mężczyzna powie <b class="say">Mi sono alzato</b>.</p>
<h3>Nie wszystko się pokrywa</h3>
<table>
<tr><th>„się” tylko po włosku</th><th>„się” tylko po polsku</th></tr>
<tr><td><b class="say">alzarsi</b> — wstawać</td><td><b class="say">studiare</b> — uczyć się</td></tr>
<tr><td><b class="say">riposarsi</b> — odpoczywać</td><td><b class="say">ridere</b> — śmiać się</td></tr>
<tr><td><b class="say">addormentarsi</b> — zasypiać</td><td><b class="say">giocare</b> — bawić się</td></tr>
</table>
<div class="callout pl">🇵🇱 <b class="say">Mi chiamo Anna</b> to dosłownie „nazywam się Anna”. Pytanie „Jak się nazywasz?” to <b class="say">Come ti chiami?</b> Tu włoski i polski idą krok w krok.</div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Gdy ktoś się <b>przemieszcza</b> albo coś się w nim <b>zmienia</b>, zamiast <b class="say">ho</b> mówisz <b class="say">sono</b>. Końcówka pokazuje, kto to był: kobieta <b>-a</b>, mężczyzna <b>-o</b>.</div>
<table>
<tr><td>io</td><td><b class="say">sono andato</b> / <b class="say">sono andata</b></td><td>poszedłem / poszłam</td></tr>
<tr><td>tu</td><td><b class="say">sei andato</b> / <b class="say">sei andata</b></td><td>poszedłeś / poszłaś</td></tr>
<tr><td>lui / lei</td><td><b class="say">è andato</b> / <b class="say">è andata</b></td><td>poszedł / poszła</td></tr>
<tr><td>noi</td><td><b class="say">siamo andati</b> / <b class="say">siamo andate</b></td><td>poszliśmy / poszłyśmy</td></tr>
<tr><td>voi</td><td><b class="say">siete andati</b> / <b class="say">siete andate</b></td><td>poszliście / poszłyście</td></tr>
<tr><td>loro</td><td><b class="say">sono andati</b> / <b class="say">sono andate</b></td><td>poszli / poszły</td></tr>
</table>
<div class="callout pl">🇵🇱 Tu masz ogromną przewagę, bo polski robi to samo: <i>poszedłem / poszłam</i> to <b class="say">sono andato</b> / <b class="say">sono andata</b>. Mówisz o sobie? Końcówka <b>-a</b>.</div>
<h3>Ho czy sono? Jedno pytanie</h3>
<p>Zapytaj: „zrobiłam <b>co?</b>”. Da się odpowiedzieć? Wtedy <b class="say">ho</b>. Pasuje raczej „dokąd? skąd? gdzie?”? Wtedy <b class="say">sono</b>. A gdy nie pasuje żadne, bo mowa o samej czynności (spałam, pracowałam), też <b class="say">ho</b>: <b class="say">ho dormito</b>, <b class="say">ho lavorato</b>.</p>
<table>
<tr><th>co? → ho</th><th>dokąd? gdzie? → sono</th></tr>
<tr><td><b class="say">Ho mangiato una mela.</b><br>Zjadłam (co?) jabłko.</td><td><b class="say">Sono andata a casa.</b><br>Poszłam (dokąd?) do domu.</td></tr>
<tr><td><b class="say">Ho comprato il pane.</b><br>Kupiłam (co?) chleb.</td><td><b class="say">Sono stata a Roma.</b><br>Byłam (gdzie?) w Rzymie.</td></tr>
</table>
<h3>Najważniejsze z „sono”, parami</h3>
<table>
<tr><td><b class="say">sono arrivata</b> — przyjechałam</td><td><b class="say">sono partita</b> — wyjechałam</td></tr>
<tr><td><b class="say">sono entrata</b> — weszłam</td><td><b class="say">sono uscita</b> — wyszłam</td></tr>
<tr><td><b class="say">sono andata</b> — poszłam</td><td><b class="say">sono venuta</b> — przyszłam</td></tr>
<tr><td><b class="say">sono tornata</b> — wróciłam</td><td><b class="say">sono rimasta</b> — zostałam</td></tr>
<tr><td><b class="say">sono nata</b> — urodziłam się</td><td><b class="say">è morto</b> — umarł</td></tr>
<tr><td><b class="say">sono stata</b> — byłam</td><td><b class="say">sono diventata</b> — stałam się</td></tr>
</table>
<p>Należą tu też wszystkie czasowniki z „się”: <b class="say">Mi sono svegliata tardi.</b> — <i>Obudziłam się późno.</i></p>
<div class="callout tip">💡 Kilka osób: <b class="say">Le ragazze sono uscite.</b> — <i>Dziewczyny wyszły.</i> Jeśli w grupie jest choć jeden mężczyzna, końcówka to <b>-i</b>: <b class="say">Io e mio marito siamo tornati.</b> — <i>Mąż i ja wróciliśmy.</i></div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> „Będę mówić” to po włosku jedno słowo: <b class="say">parlerò</b>. Bierzesz bezokolicznik bez ostatniego <b>-e</b> i dodajesz końcówkę, tę samą we wszystkich grupach.</div>
<table>
<tr><th></th><th>parlare, mówić</th><th>prendere, brać</th><th>dormire, spać</th></tr>
<tr><td>io</td><td><b class="say quiet">parlerò</b></td><td><b class="say quiet">prenderò</b></td><td><b class="say quiet">dormirò</b></td></tr>
<tr><td>tu</td><td><b class="say quiet">parlerai</b></td><td><b class="say quiet">prenderai</b></td><td><b class="say quiet">dormirai</b></td></tr>
<tr><td>lui / lei</td><td><b class="say quiet">parlerà</b></td><td><b class="say quiet">prenderà</b></td><td><b class="say quiet">dormirà</b></td></tr>
<tr><td>noi</td><td><b class="say quiet">parleremo</b></td><td><b class="say quiet">prenderemo</b></td><td><b class="say quiet">dormiremo</b></td></tr>
<tr><td>voi</td><td><b class="say quiet">parlerete</b></td><td><b class="say quiet">prenderete</b></td><td><b class="say quiet">dormirete</b></td></tr>
<tr><td>loro</td><td><b class="say quiet">parleranno</b></td><td><b class="say quiet">prenderanno</b></td><td><b class="say quiet">dormiranno</b></td></tr>
</table>
<p>Jedna niespodzianka: w grupie -are „a” zmienia się w „e”. Z „parlar-” robi się <b>parler-</b>. Pisownia dopasowuje się przy tym do wymowy: <b class="say">mangiare</b> → <b class="say">mangerò</b> (bez „i”), <b class="say">cercare</b> → <b class="say">cercherò</b> (z „h”).</p>
<h3>Nieregularne: końcówki te same, początek krótszy</h3>
<table>
<tr><td><b class="say">sarò</b> — będę</td><td><b class="say">avrò</b> — będę mieć</td></tr>
<tr><td><b class="say">andrò</b> — pójdę, pojadę</td><td><b class="say">verrò</b> — przyjdę</td></tr>
<tr><td><b class="say">farò</b> — zrobię</td><td><b class="say">vedrò</b> — zobaczę</td></tr>
<tr><td><b class="say">potrò</b> — będę mogła</td><td><b class="say">dovrò</b> — będę musiała</td></tr>
<tr><td><b class="say">vorrò</b> — będę chciała</td><td><b class="say">saprò</b> — będę wiedziała</td></tr>
</table>
<p>Dalej idą zwyczajnie: <b class="say">sarò, sarai, sarà, saremo, sarete, saranno</b>.</p>
<div class="callout pl">🇵🇱 Włoski nie rozróżnia „będę pisać” i „napiszę”: na oba ma jedno <b class="say">scriverò</b>.</div>
<h3>Kiedy go używać</h3>
<ul>
<li>dalsze plany, obietnice, pogoda: <b class="say">L’anno prossimo andrò in Italia.</b> — <i>W przyszłym roku pojadę do Włoch.</i></li>
<li>o czymś bliskim i pewnym wystarcza czas teraźniejszy, jak u nas: <b class="say">Domani vado a Roma.</b> — <i>Jutro jadę do Rzymu.</i></li>
<li>zgadywanie, co jest <b>teraz</b>: <b class="say">Non risponde, sarà stanco.</b> — <i>Nie odbiera, pewnie jest zmęczony.</i></li>
</ul>
<div class="callout tip">👂 Akcent na końcu odróżnia go od teraźniejszego: <b class="say">parlo</b> (mówię), ale <b class="say">parlerò</b> (będę mówić).</div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Powiedz to po polsku. „Robiłam” → <b>imperfetto</b>: <b class="say">leggevo</b> — czytałam. „Zrobiłam” → <b>passato prossimo</b>: <b class="say">ho letto</b> — przeczytałam.</div>
<h3>Jak zrobić imperfetto</h3>
<p>Zdejmij <b>-re</b> i dodaj końcówkę. Jest taka sama dla wszystkich grup:</p>
<table>
<tr><th></th><th>parlare, mówić</th><th>avere, mieć</th><th>essere, być</th></tr>
<tr><td>io</td><td><b class="say quiet">parlavo</b></td><td><b class="say quiet">avevo</b></td><td><b class="say quiet">ero</b></td></tr>
<tr><td>tu</td><td><b class="say quiet">parlavi</b></td><td><b class="say quiet">avevi</b></td><td><b class="say quiet">eri</b></td></tr>
<tr><td>lui / lei</td><td><b class="say quiet">parlava</b></td><td><b class="say quiet">aveva</b></td><td><b class="say quiet">era</b></td></tr>
<tr><td>noi</td><td><b class="say quiet">parlavamo</b></td><td><b class="say quiet">avevamo</b></td><td><b class="say quiet">eravamo</b></td></tr>
<tr><td>voi</td><td><b class="say quiet">parlavate</b></td><td><b class="say quiet">avevate</b></td><td><b class="say quiet">eravate</b></td></tr>
<tr><td>loro</td><td><b class="say quiet">parlavano</b></td><td><b class="say quiet">avevano</b></td><td><b class="say quiet">erano</b></td></tr>
</table>
<p>Naprawdę nieregularne jest tylko <b class="say">essere</b>. Trzy inne mają dłuższy początek: <b class="say">facevo</b> (fare), <b class="say">dicevo</b> (dire), <b class="say">bevevo</b> (bere).</p>
<h3>Dwa czasy, dwa pytania</h3>
<table>
<tr><th>jak było? → imperfetto</th><th>co się stało? → passato prossimo</th></tr>
<tr><td>tło: <b class="say">Faceva freddo.</b><br>Było zimno.</td><td>zdarzenie: <b class="say">È arrivato Marco.</b><br>Przyszedł Marco.</td></tr>
<tr><td>zwyczaj: <b class="say">Ogni estate andavamo al mare.</b><br>Co roku latem jeździliśmy nad morze.</td><td>jeden raz: <b class="say">Ieri siamo andati al mare.</b><br>Wczoraj pojechaliśmy nad morze.</td></tr>
<tr><td>w trakcie: <b class="say">Scrivevo una lettera.</b><br>Pisałam list.</td><td>gotowe: <b class="say">Ho scritto una lettera.</b><br>Napisałam list.</td></tr>
</table>
<p>W jednym zdaniu widać to najlepiej. Jedna rzecz trwa, druga się wydarza: <b class="say">Mentre leggevo, è arrivato Marco.</b> — <i>Kiedy czytałam, przyszedł Marco.</i></p>
<div class="callout pl">🇵🇱 To prawie to samo co polski <b>aspekt</b>, dlatego masz tu przewagę. Czasem włoski zmienia tylko czas tam, gdzie my mamy inne słowo: <b class="say">sapevo</b> — <i>wiedziałam</i>, <b class="say">ho saputo</b> — <i>dowiedziałam się</i>; <b class="say">conoscevo</b> — <i>znałam</i>, <b class="say">ho conosciuto</b> — <i>poznałam</i>.</div>
<div class="callout tip">⚠️ Jedna pułapka: gdy podajesz, <b>jak długo</b> coś trwało, i to się skończyło, wybierz passato prossimo, choć po polsku czasownik jest niedokonany: <b class="say">Ho abitato a Roma per tre anni.</b> — <i>Mieszkałam w Rzymie trzy lata.</i></div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Nie powtarzaj rzeczy, o której już mowa. Wstaw <b class="say">lo, la, li</b> albo <b class="say">le</b> <b>przed</b> czasownik: <b class="say">La gonna? La compro.</b> — Spódnica? Kupuję ją.</div>
<h3>Który zaimek?</h3>
<p>Popatrz na rodzajnik tej rzeczy, bo zaimek jest do niego podobny:</p>
<table>
<tr><th>rzecz</th><th>zaimek</th><th>zdanie</th></tr>
<tr><td><b class="say quiet">il libro</b></td><td><b class="say quiet">lo</b></td><td><b class="say">Lo leggo.</b> — <i>Czytam ją.</i> (książkę)</td></tr>
<tr><td><b class="say quiet">la gonna</b></td><td><b class="say quiet">la</b></td><td><b class="say">La compro.</b> — <i>Kupuję ją.</i></td></tr>
<tr><td><b class="say quiet">i fiori</b></td><td><b class="say quiet">li</b></td><td><b class="say">Li prendo.</b> — <i>Biorę je.</i></td></tr>
<tr><td><b class="say quiet">le scarpe</b></td><td><b class="say quiet">le</b></td><td><b class="say">Le provo.</b> — <i>Przymierzam je.</i></td></tr>
</table>
<p>Dla osób są jeszcze <b class="say">mi</b> (mnie), <b class="say">ti</b> (ciebie), <b class="say">ci</b> (nas), <b class="say">vi</b> (was): <b class="say">Ti chiamo domani.</b> — <i>Zadzwonię do ciebie jutro.</i> Do pani i do pana mówisz <b class="say">La</b>: <b class="say">La ringrazio.</b> — <i>Dziękuję pani / panu.</i></p>
<div class="callout pl">🇵🇱 Rodzaj bierze się z <b>włoskiego</b> słowa. Książka to po polsku „ją”, ale <b class="say">il libro</b> jest męskie: <b class="say">lo leggo</b>. Dom to „go”, ale <b class="say">la casa</b> jest żeńska: <b class="say">la vendo</b> — <i>sprzedaję go</i>.</div>
<h3>Gdzie stoi</h3>
<ul>
<li>przed odmienionym czasownikiem: <b class="say">Lo conosco.</b> — <i>Znam go.</i></li>
<li>z przeczeniem: <b class="say">Non lo conosco.</b> — <i>Nie znam go.</i> (non, zaimek, czasownik)</li>
<li>przy bezokoliczniku na końcu, w miejscu ostatniego -e: <b class="say">Voglio vederla.</b> — <i>Chcę ją zobaczyć.</i></li>
</ul>
<h3>W czasie przeszłym</h3>
<p><b class="say">Lo</b> i <b class="say">la</b> skracają się do <b>l’</b>, a końcówka imiesłowu zdradza, o czym mowa: <b class="say">La gonna? L’ho comprata.</b> · <b class="say">Il libro? L’ho comprato.</b> · <b class="say">Le scarpe? Le ho comprate.</b></p>
<div class="callout tip">💡 <b class="say">Lo</b> znaczy też „to”: <b class="say">Lo so.</b> — <i>Wiem.</i> <b class="say">Non lo so.</b> — <i>Nie wiem.</i> Włoch nie zostawia „wiem” bez „to”.</div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> „Właśnie jem” to <b class="say">sto mangiando</b>. Odmieniasz <b class="say">stare</b>, a drugi czasownik dostaje <b>-ando</b> albo <b>-endo</b>.</div>
<table>
<tr><th></th><th>stare</th><th>przykład</th></tr>
<tr><td>io</td><td><b class="say quiet">sto</b></td><td><b class="say">Sto mangiando.</b> — <i>Właśnie jem.</i></td></tr>
<tr><td>tu</td><td><b class="say quiet">stai</b></td><td><b class="say">Stai leggendo?</b> — <i>Czytasz teraz?</i></td></tr>
<tr><td>lui / lei</td><td><b class="say quiet">sta</b></td><td><b class="say">Sta dormendo.</b> — <i>Właśnie śpi.</i></td></tr>
<tr><td>noi</td><td><b class="say quiet">stiamo</b></td><td><b class="say">Stiamo uscendo.</b> — <i>Właśnie wychodzimy.</i></td></tr>
<tr><td>voi</td><td><b class="say quiet">state</b></td><td><b class="say">State lavorando?</b> — <i>Pracujecie teraz?</i></td></tr>
<tr><td>loro</td><td><b class="say quiet">stanno</b></td><td><b class="say">Stanno arrivando.</b> — <i>Już nadjeżdżają.</i></td></tr>
</table>
<h3>Druga część: gerundio</h3>
<p>Odpowiada polskiemu „jedząc, czytając” i <b>nigdy się nie zmienia</b>, ktokolwiek to robi:</p>
<table>
<tr><td><b>-are</b> → <b>-ando</b></td><td><b class="say">parlare</b> → <b class="say">parlando</b></td></tr>
<tr><td><b>-ere</b> → <b>-endo</b></td><td><b class="say">leggere</b> → <b class="say">leggendo</b></td></tr>
<tr><td><b>-ire</b> → <b>-endo</b></td><td><b class="say">dormire</b> → <b class="say">dormendo</b></td></tr>
</table>
<p>Trzy wyjątki mają dłuższy początek: <b class="say">facendo</b> (fare, robić), <b class="say">dicendo</b> (dire, mówić), <b class="say">bevendo</b> (bere, pić).</p>
<h3>Kiedy tak, a kiedy nie</h3>
<table>
<tr><th>w tej chwili: tak</th><th>zwyczaj albo plan: nie</th></tr>
<tr><td><b class="say">Sto cucinando.</b><br>Właśnie gotuję.</td><td><b class="say">Cucino ogni giorno.</b><br>Gotuję codziennie.</td></tr>
<tr><td><b class="say">Sta piovendo.</b><br>Teraz pada.</td><td><b class="say">Domani cucino io.</b><br>Jutro ja gotuję.</td></tr>
</table>
<div class="callout pl">🇵🇱 Po polsku robi to słówko „właśnie”. Zwykłe <b class="say">Cucino</b> też może znaczyć „gotuję teraz” i jest poprawne. Forma ze <b class="say">stare</b> tylko mocniej pokazuje: <b>w tym momencie</b>.</div>
<h3>Właśnie robiłam</h3>
<p>Z imperfetto od <b class="say">stare</b> przenosisz to w przeszłość: <b class="say">Stavo cucinando quando hai chiamato.</b> — <i>Właśnie gotowałam, kiedy zadzwoniłaś.</i></p>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> „Poproszę chleba” to po włosku jakby „z tego chleba”: <b class="say">del pane</b>. A gdy mówisz już tylko, <b>ile</b>, nazwę rzeczy zastępuje <b class="say">ne</b>.</div>
<h3>Trochę, kilka: di + rodzajnik</h3>
<table>
<tr><th>rzecz</th><th>trochę, kilka</th><th></th></tr>
<tr><td><b class="say quiet">il pane</b></td><td><b class="say quiet">del pane</b></td><td>trochę chleba</td></tr>
<tr><td><b class="say quiet">la frutta</b></td><td><b class="say quiet">della frutta</b></td><td>trochę owoców</td></tr>
<tr><td><b class="say quiet">l’acqua</b></td><td><b class="say quiet">dell’acqua</b></td><td>trochę wody</td></tr>
<tr><td><b class="say quiet">i pomodori</b></td><td><b class="say quiet">dei pomodori</b></td><td>kilka pomidorów</td></tr>
<tr><td><b class="say quiet">gli zucchini</b></td><td><b class="say quiet">degli zucchini</b></td><td>kilka cukinii</td></tr>
<tr><td><b class="say quiet">le mele</b></td><td><b class="say quiet">delle mele</b></td><td>kilka jabłek</td></tr>
</table>
<ul>
<li><b class="say">Vorrei del pane.</b> — <i>Poproszę (trochę) chleba.</i></li>
<li><b class="say">C’è della frutta?</b> — <i>Są jakieś owoce?</i></li>
</ul>
<div class="callout pl">🇵🇱 Po polsku robi to dopełniacz: <i>chleba, wody, sera</i>. Włoski nie ma przypadków, więc radzi sobie słówkiem <b class="say">del, della, dei</b>.</div>
<h3>Kiedy rodzajnik znika</h3>
<ul>
<li>po mierze i po <b class="say">un po’</b> stoi samo <b class="say">di</b>: <b class="say">un chilo di mele</b> — <i>kilogram jabłek</i>, <b class="say">un po’ di sale</b> — <i>trochę soli</i></li>
<li>w przeczeniu nie ma nic: <b class="say">Non ho pane.</b> — <i>Nie mam chleba.</i></li>
</ul>
<h3>Ne: „tego”, gdy podajesz ilość</h3>
<p>Na pytanie „ile jabłek?” odpowiadasz po polsku „wezmę sześć”. Po włosku po jabłkach zostaje puste miejsce i trzeba je wypełnić: <b class="say">Ne prendo sei.</b></p>
<ul>
<li><b class="say">Quanti figli hai? — Ne ho due.</b> — <i>Ile masz dzieci? — Dwoje.</i></li>
<li><b class="say">Non ne voglio.</b> — <i>Nie chcę tego (ani trochę).</i></li>
</ul>
<table>
<tr><th>podajesz ilość: ne</th><th>bierzesz całość: lo, la, li, le</th></tr>
<tr><td><b class="say">Le mele? Ne prendo due.</b><br>Jabłka? Wezmę dwa.</td><td><b class="say">Le mele? Le prendo.</b><br>Jabłka? Biorę je.</td></tr>
</table>
<div class="callout tip">💡 Na targu wystarczą dwa zdania: <b class="say">Ne vorrei mezzo chilo.</b> — <i>Poproszę pół kilo.</i> <b class="say">Ne prendo due.</b> — <i>Wezmę dwa.</i></div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Zamiast końcówki „-szy” stawiasz przed przymiotnikiem <b class="say">più</b>: <b class="say">più grande</b> — większy. „Niż” to zwykle <b class="say">di</b>.</div>
<ul>
<li><b class="say">più</b> = bardziej: <b class="say">Roma è più grande di Bologna.</b> — <i>Rzym jest większy od Bolonii.</i></li>
<li><b class="say">meno</b> = mniej: <b class="say">Questa borsa è meno cara.</b> — <i>Ta torebka jest tańsza.</i> (dosłownie: mniej droga)</li>
<li><b class="say">come</b> = tak jak: <b class="say">Sono stanca come te.</b> — <i>Jestem tak samo zmęczona jak ty.</i></li>
</ul>
<h3>„Niż”: di czy che?</h3>
<p>Pomoże ci polskie „od”. Powiedz zdanie z „od”: brzmi dobrze? Wtedy <b class="say">di</b>. Nie da się? Wtedy <b class="say">che</b>.</p>
<table>
<tr><th>z „od” brzmi dobrze: di</th><th>z „od” się nie da: che</th></tr>
<tr><td><b class="say">Marco è più alto di me.</b><br>Marco jest wyższy ode mnie.</td><td><b class="say">Mi piace più leggere che scrivere.</b><br>Bardziej lubię czytać niż pisać.</td></tr>
<tr><td><b class="say">La mia casa è più piccola della tua.</b><br>Mój dom jest mniejszy od twojego.</td><td><b class="say">Fa più caldo a Roma che a Milano.</b><br>W Rzymie jest cieplej niż w Mediolanie.</td></tr>
</table>
<p><b class="say">Di</b> skleja się z rodzajnikiem jak zawsze: di + la tua = <b class="say">della tua</b>.</p>
<h3>Lepszy i lepiej</h3>
<table>
<tr><th>jaki?</th><th>jak?</th></tr>
<tr><td><b class="say">buono</b> → <b class="say">migliore</b><br>dobry → lepszy</td><td><b class="say">bene</b> → <b class="say">meglio</b><br>dobrze → lepiej</td></tr>
<tr><td><b class="say">cattivo</b> → <b class="say">peggiore</b><br>zły → gorszy</td><td><b class="say">male</b> → <b class="say">peggio</b><br>źle → gorzej</td></tr>
</table>
<ul>
<li><b class="say">Questo vino è migliore.</b> — <i>To wino jest lepsze.</i></li>
<li><b class="say">Oggi sto meglio.</b> — <i>Dziś czuję się lepiej.</i></li>
</ul>
<div class="callout pl">🇵🇱 Różnicę <i>lepszy / lepiej</i> słyszysz od razu, a po włosku jest dokładnie ta sama. Pytaj „jaki?” albo „jak?”.</div>
<h3>Najlepszy, najpiękniejszy</h3>
<p>„Naj-” to rodzajnik + <b class="say">più</b>, a „w” zmienia się w <b class="say">di</b>: <b class="say">la città più bella del mondo</b> — <i>najpiękniejsze miasto świata</i>.</p>
<p>„Bardzo, przeogromnie” to końcówka <b>-issimo</b>: <b class="say">bellissima</b> — <i>prześliczna</i>, <b class="say">buonissimo</b> — <i>przepyszny</i>.</p>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Do kogoś bliskiego <b class="say">gira!</b>, do pani i pana <b class="say">giri!</b>. Samogłoski zamieniają się miejscami: gdzie „ty” ma <b>-a</b>, tam „pani” ma <b>-i</b>, i na odwrót.</div>
<table>
<tr><th></th><th>ty</th><th>pani, pan</th><th>wy</th></tr>
<tr><td>girare, skręcać</td><td><b class="say quiet">gira!</b></td><td><b class="say quiet">giri!</b></td><td><b class="say quiet">girate!</b></td></tr>
<tr><td>aspettare, czekać</td><td><b class="say quiet">aspetta!</b></td><td><b class="say quiet">aspetti!</b></td><td><b class="say quiet">aspettate!</b></td></tr>
<tr><td>prendere, brać</td><td><b class="say quiet">prendi!</b></td><td><b class="say quiet">prenda!</b></td><td><b class="say quiet">prendete!</b></td></tr>
<tr><td>aprire, otwierać</td><td><b class="say quiet">apri!</b></td><td><b class="say quiet">apra!</b></td><td><b class="say quiet">aprite!</b></td></tr>
</table>
<h3>Skąd się biorą te formy</h3>
<ul>
<li><b>ty</b>: zwykłe „ty” z czasu teraźniejszego (<b class="say">prendi, apri, vieni</b>). Tylko grupa -are ma <b>-a</b>: <b class="say">gira, parla, aspetta</b>.</li>
<li><b>wy</b>: zawsze tak jak w czasie teraźniejszym: <b class="say">girate, prendete, venite</b>.</li>
<li><b>pani, pan</b>: weź „ja” i zmień ostatnią literę: <b class="say">prendo</b> → <b class="say">prenda</b>, <b class="say">vengo</b> → <b class="say">venga</b>. W grupie -are na <b>-i</b>: <b class="say">giro</b> → <b class="say">giri</b>.</li>
</ul>
<h3>Nieregularne, potrzebne co dzień</h3>
<table>
<tr><th></th><th>ty</th><th>pani, pan</th><th>wy</th></tr>
<tr><td>andare, iść</td><td><b class="say quiet">vai!</b></td><td><b class="say quiet">vada!</b></td><td><b class="say quiet">andate!</b></td></tr>
<tr><td>venire, przyjść</td><td><b class="say quiet">vieni!</b></td><td><b class="say quiet">venga!</b></td><td><b class="say quiet">venite!</b></td></tr>
<tr><td>fare, robić</td><td><b class="say quiet">fai!</b></td><td><b class="say quiet">faccia!</b></td><td><b class="say quiet">fate!</b></td></tr>
<tr><td>dire, mówić</td><td><b class="say quiet">di’!</b></td><td><b class="say quiet">dica!</b></td><td><b class="say quiet">dite!</b></td></tr>
</table>
<ul>
<li><b class="say">Anna, aspetta un momento!</b> — <i>Anno, poczekaj chwilę!</i></li>
<li><b class="say">Signora, aspetti un momento!</b> — <i>Proszę chwilę poczekać!</i></li>
<li><b class="say">Vada sempre dritto.</b> — <i>Proszę iść cały czas prosto.</i></li>
</ul>
<div class="callout pl">🇵🇱 „Proszę” jest już ukryte w formie grzecznościowej. <b class="say">Giri a destra</b> to po prostu <i>„proszę skręcić w prawo”</i> i brzmi uprzejmie nawet bez „per favore”.</div>
<div class="callout tip">💡 „Zróbmy!” to zwykła forma „my”: <b class="say">Andiamo!</b> — <i>Chodźmy!</i> A <b class="say">scusa</b> (ty) i <b class="say">scusi</b> (pani, pan) to też ta para: „przepraszam”.</div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Pytanie „komu?” ma własne zaimki: <b class="say">gli</b> — jemu, <b class="say">le</b> — jej, pani, panu. Znasz je już z „mi piace”. Stoją przed czasownikiem.</div>
<table>
<tr><th></th><th>kogo? co?</th><th>komu?</th></tr>
<tr><td>ja</td><td><b class="say quiet">mi</b></td><td><b class="say quiet">mi</b></td></tr>
<tr><td>ty</td><td><b class="say quiet">ti</b></td><td><b class="say quiet">ti</b></td></tr>
<tr><td>on</td><td><b class="say quiet">lo</b></td><td><b class="say quiet">gli</b></td></tr>
<tr><td>ona, pani, pan</td><td><b class="say quiet">la</b></td><td><b class="say quiet">le</b></td></tr>
<tr><td>my</td><td><b class="say quiet">ci</b></td><td><b class="say quiet">ci</b></td></tr>
<tr><td>wy</td><td><b class="say quiet">vi</b></td><td><b class="say quiet">vi</b></td></tr>
<tr><td>oni</td><td><b class="say quiet">li</b></td><td><b class="say quiet">gli</b></td></tr>
<tr><td>one</td><td><b class="say quiet">le</b></td><td><b class="say quiet">gli</b></td></tr>
</table>
<p>Różnica jest więc tylko przy „on, ona, oni, one”. Przy „mi, ti, ci, vi” nie musisz się zastanawiać.</p>
<ul>
<li><b class="say">Gli scrivo una lettera.</b> — <i>Piszę do niego list.</i></li>
<li><b class="say">Le ho detto tutto.</b> — <i>Powiedziałam jej wszystko.</i></li>
<li><b class="say">Ci hanno mandato una cartolina.</b> — <i>Przysłali nam kartkę.</i></li>
<li><b class="say">Signora, Le piace il vino?</b> — <i>Lubi pani wino?</i></li>
</ul>
<div class="callout pl">🇵🇱 To polski <b>celownik</b>: <i>widzę <b>ją</b></i> — <b class="say">la vedo</b>, ale <i>mówię <b>jej</b></i> — <b class="say">le parlo</b>. Najczęściej wystarczy zapytać po polsku „kogo?” czy „komu?”.</div>
<h3>Kiedy polskie pytanie myli</h3>
<p>Decyduje włoski czasownik. Kilka bardzo częstych działa inaczej niż polskie:</p>
<table>
<tr><th>po polsku</th><th>po włosku</th></tr>
<tr><td><b>pomagam jej</b> (komu?)</td><td><b class="say">La aiuto.</b> (kogo?)</td></tr>
<tr><td><b>dziękuję jej</b> (komu?)</td><td><b class="say">La ringrazio.</b> (kogo?)</td></tr>
<tr><td><b>pytam ją</b> (kogo?)</td><td><b class="say">Le chiedo.</b> (komu?)</td></tr>
<tr><td><b>dzwonię do niej</b></td><td><b class="say">Le telefono.</b> albo <b class="say">La chiamo.</b></td></tr>
</table>
<div class="callout tip">💡 W słowniku patrz na małe „a” po czasowniku. <b class="say">Telefonare a qualcuno</b> (do kogoś): <b class="say">gli, le</b>. <b class="say">Chiamare qualcuno</b> (kogoś): <b class="say">lo, la</b>.</div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Po <b class="say">posso, devo, voglio, so</b> stoi zwykły bezokolicznik, tak jak po polsku: <b class="say">Posso entrare?</b> — Mogę wejść?</div>
<table>
<tr><th></th><th>potere, móc</th><th>dovere, musieć</th><th>volere, chcieć</th></tr>
<tr><td>io</td><td><b class="say quiet">posso</b></td><td><b class="say quiet">devo</b></td><td><b class="say quiet">voglio</b></td></tr>
<tr><td>tu</td><td><b class="say quiet">puoi</b></td><td><b class="say quiet">devi</b></td><td><b class="say quiet">vuoi</b></td></tr>
<tr><td>lui / lei</td><td><b class="say quiet">può</b></td><td><b class="say quiet">deve</b></td><td><b class="say quiet">vuole</b></td></tr>
<tr><td>noi</td><td><b class="say quiet">possiamo</b></td><td><b class="say quiet">dobbiamo</b></td><td><b class="say quiet">vogliamo</b></td></tr>
<tr><td>voi</td><td><b class="say quiet">potete</b></td><td><b class="say quiet">dovete</b></td><td><b class="say quiet">volete</b></td></tr>
<tr><td>loro</td><td><b class="say quiet">possono</b></td><td><b class="say quiet">devono</b></td><td><b class="say quiet">vogliono</b></td></tr>
</table>
<ul>
<li><b class="say">Devo studiare.</b> — <i>Muszę się uczyć.</i></li>
<li><b class="say">Vogliamo restare.</b> — <i>Chcemy zostać.</i></li>
<li><b class="say">Bisogna prenotare.</b> — <i>Trzeba zarezerwować.</i> „Bisogna” to „trzeba”: zawsze ta sama forma, bez osoby.</li>
</ul>
<h3>Umieć czy móc?</h3>
<p><b class="say">Sapere</b> to „umieć”, bo się tego nauczyłaś: <b class="say">so, sai, sa, sappiamo, sapete, sanno</b>. <b class="say">Potere</b> to „móc”, bo masz możliwość albo pozwolenie.</p>
<table>
<tr><td><b class="say">Non so nuotare.</b><br>Nie umiem pływać. (nigdy się nie uczyłam)</td><td><b class="say">Non posso nuotare.</b><br>Nie mogę pływać. (mam gorączkę)</td></tr>
</table>
<h3>Wiedzieć czy znać?</h3>
<table>
<tr><th>sapere + całe zdanie</th><th>conoscere + osoba, miejsce, rzecz</th></tr>
<tr><td><b class="say">So dov’è la stazione.</b><br>Wiem, gdzie jest dworzec.</td><td><b class="say">Conosco Marco.</b><br>Znam Marca.</td></tr>
<tr><td><b class="say">So che arrivi domani.</b><br>Wiem, że jutro przyjeżdżasz.</td><td><b class="say">Conosco bene Roma.</b><br>Dobrze znam Rzym.</td></tr>
</table>
<div class="callout pl">🇵🇱 Te same pary masz po polsku: <i>umieć / móc</i> i <i>wiedzieć / znać</i>. Jedyna nowość: „umieć” i „wiedzieć” to po włosku jedno słowo, <b class="say">sapere</b>.</div>
<div class="callout tip">💡 Mały zaimek może stać przed całością albo przykleić się na końcu: <b class="say">Lo devo fare.</b> = <b class="say">Devo farlo.</b> — <i>Muszę to zrobić.</i></div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> <b class="say">Da</b> — od (i trwa dalej). <b class="say">Per</b> — przez jakiś czas (i koniec). <b class="say">Fa</b> — temu. <b class="say">Tra</b> albo <b class="say">fra</b> — za.</div>
<table>
<tr><td><b class="say quiet">da</b></td><td>od</td><td><b class="say">Studio l’italiano da due anni.</b> — <i>Uczę się włoskiego od dwóch lat.</i></td></tr>
<tr><td><b class="say quiet">per</b></td><td>przez</td><td><b class="say">Ho studiato per due anni.</b> — <i>Uczyłam się przez dwa lata.</i></td></tr>
<tr><td><b class="say quiet">fa</b></td><td>temu</td><td><b class="say">Sono arrivata due giorni fa.</b> — <i>Przyjechałam dwa dni temu.</i></td></tr>
<tr><td><b class="say quiet">tra, fra</b></td><td>za</td><td><b class="say">Torno tra due giorni.</b> — <i>Wracam za dwa dni.</i></td></tr>
</table>
<h3>Na osi czasu</h3>
<table>
<tr><th>przeszłość</th><th>dziś</th><th>przyszłość</th></tr>
<tr><td><b class="say">due giorni fa</b><br>dwa dni temu</td><td><b class="say">oggi</b><br>dziś</td><td><b class="say">tra due giorni</b><br>za dwa dni</td></tr>
</table>
<p><b class="say">Fa</b> stoi <b>za</b> okresem, jak „temu”. <b class="say">Tra</b> stoi <b>przed</b> nim, jak „za”.</p>
<h3>Da czy per? Sprawdź, czy to jeszcze trwa</h3>
<table>
<tr><th>trwa nadal: da + czas teraźniejszy</th><th>skończyło się: per + czas przeszły</th></tr>
<tr><td><b class="say">Abito a Roma da tre anni.</b><br>Mieszkam w Rzymie od trzech lat.</td><td><b class="say">Ho abitato a Roma per tre anni.</b><br>Mieszkałam w Rzymie trzy lata.</td></tr>
<tr><td><b class="say">Aspetto da un’ora.</b><br>Czekam od godziny.</td><td><b class="say">Ho aspettato per un’ora.</b><br>Czekałam godzinę.</td></tr>
</table>
<div class="callout pl">🇵🇱 Po <b class="say">da</b> mówisz w czasie teraźniejszym, dokładnie jak po polsku: <i>mieszk<b>am</b> od trzech lat</i>.</div>
<h3>Inne przydatne „od” i „w”</h3>
<ul>
<li>od konkretnej chwili: <b class="say">da ieri</b> — <i>od wczoraj</i>, <b class="say">dal 2010</b> — <i>od 2010 roku</i></li>
<li>od… do…: <b class="say">dalle nove alle cinque</b> — <i>od dziewiątej do piątej</i></li>
<li>ile coś zajęło: <b class="say">Ho letto il libro in due giorni.</b> — <i>Przeczytałam książkę w dwa dni.</i></li>
</ul>
<div class="callout tip">💡 Dwa pytania: <b class="say">Da quanto tempo abiti qui?</b> — <i>Od jak dawna tu mieszkasz?</i> <b class="say">Quanto tempo fa?</b> — <i>Jak dawno temu?</i></div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> „Który, która, które, których, którą…” to po włosku jedno słowo: <b class="say">che</b>. Nigdy się nie odmienia!</div>
<h3>Do czego służy</h3>
<p>Łączy dwa zdania w jedno, żeby nie powtarzać rzeczownika: <i>Mam przyjaciółkę. Przyjaciółka mieszka w Mediolanie.</i> Razem: <b class="say">Ho un’amica che abita a Milano.</b> — <i>Mam przyjaciółkę, <b>która</b> mieszka w Mediolanie.</i></p>
<table>
<tr><td>która</td><td><b class="say">La donna che parla è mia zia.</b><br>Kobieta, która mówi, to moja ciocia.</td></tr>
<tr><td>którą</td><td><b class="say">Il libro che leggo è bello.</b><br>Książka, którą czytam, jest piękna.</td></tr>
<tr><td>których</td><td><b class="say">Gli amici che ho invitato arrivano alle otto.</b><br>Przyjaciele, których zaprosiłam, przyjdą o ósmej.</td></tr>
</table>
<h3>Trzy sąsiednie słowa</h3>
<table>
<tr><td><b class="say quiet">dove</b></td><td>gdzie, w którym</td><td><b class="say">Il paese dove sono nata è piccolo.</b> — <i>Wioska, w której się urodziłam, jest mała.</i></td></tr>
<tr><td><b class="say quiet">chi</b></td><td>(ten) kto</td><td><b class="say">Chi cerca, trova.</b> — <i>Kto szuka, ten znajduje.</i></td></tr>
<tr><td><b class="say quiet">quello che</b></td><td>to, co</td><td><b class="say">Fai quello che vuoi.</b> — <i>Rób to, co chcesz.</i></td></tr>
</table>
<div class="callout tip">⚠️ <b class="say">Che</b> czy <b class="say">chi</b>? Spójrz, co stoi przed nim. Jest tam rzeczownik, do którego się odnosi (<b class="say">la donna…</b>)? Wtedy <b class="say">che</b>. Nie ma go, a mowa o jakimś człowieku? Wtedy <b class="say">chi</b>.</div>
<div class="callout pl">🇵🇱 Dwie różnice: przed <b class="say">che</b> zwykle <b>nie ma przecinka</b>, a samo <b class="say">che</b> musi być zawsze. Podpowiedź: jeśli po polsku przed „który” stoi przyimek (<i>z którą, o którym</i>), <b class="say">che</b> nie wystarczy. Tym zajmuje się lekcja o <b class="say">cui</b>.</div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> To polskie „-bym, -byś, -by”: <b class="say">parlerei</b> — mówiłabym. Początek bierzesz z czasu przyszłego, zmieniasz tylko końcówkę: <b class="say">parlerò</b> → <b class="say">parlerei</b>.</div>
<table>
<tr><td>io</td><td><b class="say quiet">parlerei</b></td><td>mówiłabym</td></tr>
<tr><td>tu</td><td><b class="say quiet">parleresti</b></td><td>mówiłabyś</td></tr>
<tr><td>lui / lei</td><td><b class="say quiet">parlerebbe</b></td><td>mówiłby / mówiłaby</td></tr>
<tr><td>noi</td><td><b class="say quiet">parleremmo</b></td><td>mówilibyśmy</td></tr>
<tr><td>voi</td><td><b class="say quiet">parlereste</b></td><td>mówilibyście</td></tr>
<tr><td>loro</td><td><b class="say quiet">parlerebbero</b></td><td>mówiliby</td></tr>
</table>
<h3>Nieregularne: te same co w czasie przyszłym</h3>
<table>
<tr><td><b class="say">vorrei</b> — chciałabym</td><td><b class="say">potrei</b> — mogłabym</td></tr>
<tr><td><b class="say">sarei</b> — byłabym</td><td><b class="say">avrei</b> — miałabym</td></tr>
<tr><td><b class="say">dovrei</b> — powinnam</td><td><b class="say">farei</b> — zrobiłabym</td></tr>
<tr><td><b class="say">andrei</b> — poszłabym</td><td><b class="say">verrei</b> — przyszłabym</td></tr>
</table>
<p>Wszystkie dalej idą tak samo: <b class="say">potrei, potresti, potrebbe…</b></p>
<h3>Do czego się przydaje</h3>
<p>Najczęściej, żeby zabrzmieć milej. Porównaj:</p>
<table>
<tr><th>wprost</th><th>uprzejmie</th></tr>
<tr><td><b class="say">Voglio un caffè.</b><br>Chcę kawę.</td><td><b class="say">Vorrei un caffè.</b><br>Chciałabym kawę.</td></tr>
<tr><td><b class="say">Mi può aiutare?</b><br>Może mi pani pomóc?</td><td><b class="say">Potrebbe aiutarmi?</b><br>Czy mogłaby mi pani pomóc?</td></tr>
<tr><td><b class="say">Devi riposarti.</b><br>Musisz odpocząć.</td><td><b class="say">Dovresti riposarti.</b><br>Powinnaś odpocząć.</td></tr>
</table>
<ul>
<li>marzenie: <b class="say">Mi piacerebbe vedere Venezia.</b> — <i>Chciałabym zobaczyć Wenecję.</i></li>
<li>na czyimś miejscu: <b class="say">Al tuo posto non direi niente.</b> — <i>Na twoim miejscu nic bym nie mówiła.</i></li>
</ul>
<div class="callout pl">🇵🇱 Uważaj na jedną literę: <b class="say">parleremo</b> (jedno m) to <i>będziemy mówić</i>, a <b class="say">parleremmo</b> (dwa m) — <i>mówilibyśmy</i>. W mowie przytrzymaj to „mm” dłużej.</div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> To „przeszłość przeszłości”: jedna rzecz stała się, <b>zanim</b> stała się druga. Tę wcześniejszą mówisz z <b class="say">avevo</b> albo <b class="say">ero</b>: <b class="say">avevo mangiato</b> — zjadłam wcześniej.</div>
<h3>Co było pierwsze?</h3>
<table>
<tr><th>najpierw</th><th>potem</th></tr>
<tr><td>pociąg odjechał</td><td>dotarłam na dworzec</td></tr>
</table>
<p><b class="say">Quando sono arrivata alla stazione, il treno era già partito.</b> — <i>Kiedy dotarłam na dworzec, pociąg już odjechał.</i> Z samym <b class="say">è partito</b> zdanie znaczyłoby, że odjechał dopiero wtedy, gdy przyszłaś.</p>
<h3>Jak to zbudować</h3>
<p>Weź znane <b class="say">ho mangiato</b>, <b class="say">sono andata</b> i cofnij pierwszą część do imperfetto: <b class="say">ho</b> → <b class="say">avevo</b>, <b class="say">sono</b> → <b class="say">ero</b>. Druga część się nie zmienia.</p>
<table>
<tr><th></th><th>z avere</th><th>z essere</th></tr>
<tr><td>io</td><td><b class="say quiet">avevo mangiato</b></td><td><b class="say quiet">ero andata</b></td></tr>
<tr><td>tu</td><td><b class="say quiet">avevi mangiato</b></td><td><b class="say quiet">eri andata</b></td></tr>
<tr><td>lui / lei</td><td><b class="say quiet">aveva mangiato</b></td><td><b class="say quiet">era andata</b></td></tr>
<tr><td>noi</td><td><b class="say quiet">avevamo mangiato</b></td><td><b class="say quiet">eravamo andati</b></td></tr>
<tr><td>voi</td><td><b class="say quiet">avevate mangiato</b></td><td><b class="say quiet">eravate andati</b></td></tr>
<tr><td>loro</td><td><b class="say quiet">avevano mangiato</b></td><td><b class="say quiet">erano andati</b></td></tr>
</table>
<p>Czasowniki, które mają <b class="say">sono</b> (ruch, zmiana, „się”), tutaj mają <b class="say">ero</b>. Reszta ma <b class="say">avevo</b>.</p>
<ul>
<li><b class="say">Ero stanca perché non avevo dormito.</b> — <i>Byłam zmęczona, bo (wcześniej) nie spałam.</i></li>
<li><b class="say">Ho ritrovato il libro che avevo perso.</b> — <i>Znalazłam książkę, którą (wcześniej) zgubiłam.</i></li>
</ul>
<div class="callout pl">🇵🇱 Dziś po polsku wystarczy „już” albo „wcześniej”. Dawniej mówiło się u nas „odjechał był” i to jest właśnie ten czas, zaprzeszły. We włoskim wciąż jest żywy.</div>
<div class="callout tip">💡 Często stoją przy nim <b class="say">già</b> (już) i <b class="say">mai</b> (nigdy): <b class="say">Non avevo mai visto il mare.</b> — <i>Nigdy wcześniej nie widziałam morza.</i> Oba wchodzą do środka, zaraz po <b class="say">avevo</b>, <b class="say">ero</b>.</div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> To osobna forma czasownika na to, czego <b>nie podajesz jako fakt</b>: życzenie, obawę, przypuszczenie. Prawie zawsze stoi po <b class="say">che</b>.</div>
<table>
<tr><th>fakt</th><th>nie fakt</th></tr>
<tr><td><b class="say">Marco viene.</b><br>Marco przyjdzie. (wiem to)</td><td><b class="say">Spero che Marco venga.</b><br>Mam nadzieję, że Marco przyjdzie.</td></tr>
</table>
<p>Tutaj poznasz same formy, a w dwóch następnych lekcjach zobaczysz, kiedy ich użyć.</p>
<table>
<tr><th></th><th>parlare</th><th>prendere</th><th>capire</th></tr>
<tr><td>io, tu, lui / lei</td><td><b class="say quiet">parli</b></td><td><b class="say quiet">prenda</b></td><td><b class="say quiet">capisca</b></td></tr>
<tr><td>noi</td><td><b class="say quiet">parliamo</b></td><td><b class="say quiet">prendiamo</b></td><td><b class="say quiet">capiamo</b></td></tr>
<tr><td>voi</td><td><b class="say quiet">parliate</b></td><td><b class="say quiet">prendiate</b></td><td><b class="say quiet">capiate</b></td></tr>
<tr><td>loro</td><td><b class="say quiet">parlino</b></td><td><b class="say quiet">prendano</b></td><td><b class="say quiet">capiscano</b></td></tr>
</table>
<h3>Przepis</h3>
<p>Zacznij od „ja” w czasie teraźniejszym i zmień ostatnie <b>-o</b>:</p>
<ul>
<li>grupa -are na <b>-i</b>: <b class="say">parlo</b> → <b class="say">parli</b></li>
<li>pozostałe na <b>-a</b>: <b class="say">prendo</b> → <b class="say">prenda</b>, <b class="say">dormo</b> → <b class="say">dorma</b>, <b class="say">capisco</b> → <b class="say">capisca</b></li>
</ul>
<p>Ta jedna forma służy dla „ja, ty, on, ona”. Dodaj do niej <b>-no</b> i masz „oni”: <b class="say">prenda</b> → <b class="say">prendano</b>. „My” jest takie jak w czasie teraźniejszym, a „wy” ma zawsze <b>-iate</b>.</p>
<h3>Przepis działa też dla wielu nieregularnych</h3>
<p>Tu ostatnią literą jest zawsze <b>-a</b>:</p>
<table>
<tr><td><b class="say">vengo</b> → <b class="say">venga</b></td><td><b class="say">faccio</b> → <b class="say">faccia</b></td></tr>
<tr><td><b class="say">vado</b> → <b class="say">vada</b></td><td><b class="say">posso</b> → <b class="say">possa</b></td></tr>
<tr><td><b class="say">dico</b> → <b class="say">dica</b></td><td><b class="say">voglio</b> → <b class="say">voglia</b></td></tr>
</table>
<p>Na pamięć zostaje sześć: <b class="say">sia</b> (essere), <b class="say">abbia</b> (avere), <b class="say">stia</b> (stare), <b class="say">dia</b> (dare), <b class="say">sappia</b> (sapere), <b class="say">debba</b> (dovere).</p>
<div class="callout tip">💡 Część z nich już znasz! To grzeczne polecenia do pani i pana: <b class="say">vada</b>, <b class="say">prenda</b>, <b class="say">faccia</b>, <b class="say">scusi</b>.</div>
<div class="callout pl">🇵🇱 „Ja, ty, on” mają tu jedną formę, więc zaimek warto powiedzieć: <b class="say">Spero che tu stia bene.</b> — <i>Mam nadzieję, że masz się dobrze.</i></div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Policz osoby. <b>Dwie</b> (ja chcę, ty robisz): <b class="say">che</b> + congiuntivo. <b>Jedna</b> (ja chcę i ja robię): bezokolicznik.</div>
<table>
<tr><th>jedna osoba</th><th>dwie osoby</th></tr>
<tr><td><b class="say">Voglio venire.</b><br>Chcę przyjść.</td><td><b class="say">Voglio che tu venga.</b><br>Chcę, żebyś przyszła.</td></tr>
<tr><td><b class="say">Spero di vederti.</b><br>Mam nadzieję, że cię zobaczę.</td><td><b class="say">Spero che tu stia bene.</b><br>Mam nadzieję, że dobrze się czujesz.</td></tr>
<tr><td><b class="say">Ho paura di sbagliare.</b><br>Boję się pomylić.</td><td><b class="say">Ho paura che sia tardi.</b><br>Boję się, że jest późno.</td></tr>
</table>
<h3>Jakie słowa to uruchamiają</h3>
<ul>
<li><b>chcę, wolę</b>: <b class="say">Preferisco che restiate qui.</b> — <i>Wolę, żebyście tu zostali.</i></li>
<li><b>cieszę się, przykro mi, boję się</b>: <b class="say">Sono contenta che voi siate qui.</b> — <i>Cieszę się, że tu jesteście.</i> <b class="say">Mi dispiace che tu sia malata.</b> — <i>Przykro mi, że jesteś chora.</i></li>
<li><b>ważne, lepiej, trzeba</b>: <b class="say">È importante che tu dorma.</b> — <i>Ważne, żebyś spała.</i></li>
</ul>
<div class="callout pl">🇵🇱 Najlepszy sygnał to polskie <b>żeby</b>: <i>chcę, <b>żebyś</b> wiedziała</i> — <b class="say">voglio che tu lo sappia</b>. Zapamiętaj jedną różnicę: po uczuciach polski mówi zwyczajnie „że jesteś”, a włoski nadal chce congiuntivo.</div>
<h3>Z „di” czy bez?</h3>
<p>Przy jednej osobie po <b class="say">voglio, preferisco</b> bezokolicznik stoi od razu. Po <b class="say">spero, ho paura, sono contenta</b> wchodzi <b class="say">di</b>: <b class="say">Sono contenta di essere qui.</b> — <i>Cieszę się, że tu jestem.</i></p>
<div class="callout tip">💡 „Oby” na początku zdania to <b class="say">che</b>: <b class="say">Che tu possa guarire presto!</b> — <i>Obyś szybko wyzdrowiała!</i></div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Opinia czy wiedza? <b class="say">Penso che <u>sia</u> vero</b> — myślę (opinia). <b class="say">So che <u>è</u> vero</b> — wiem (fakt). Opinia chce congiuntivo.</div>
<table>
<tr><th>opinia, przypuszczenie: congiuntivo</th><th>wiedza, pewność: zwykły tryb</th></tr>
<tr><td><b class="say">Penso che abbia ragione.</b><br>Myślę, że ma rację.</td><td><b class="say">So che ha ragione.</b><br>Wiem, że ma rację.</td></tr>
<tr><td><b class="say">Credo che il film sia bello.</b><br>Sądzę, że film jest ładny.</td><td><b class="say">Sono sicura che il film è bello.</b><br>Jestem pewna, że film jest ładny.</td></tr>
<tr><td><b class="say">Sembra che debba piovere.</b><br>Wygląda na to, że będzie padać.</td><td><b class="say">Vedo che piove.</b><br>Widzę, że pada.</td></tr>
</table>
<h3>Co uruchamia congiuntivo</h3>
<p><b class="say">Penso, credo</b> (myślę, sądzę), <b class="say">mi sembra</b> (wydaje mi się), <b class="say">è possibile</b> (możliwe), <b class="say">non sono sicura</b> (nie jestem pewna):</p>
<ul>
<li><b class="say">Non credo che arrivino in tempo.</b> — <i>Nie sądzę, żeby zdążyli.</i></li>
<li><b class="say">È possibile che io sbagli.</b> — <i>Możliwe, że się mylę.</i></li>
</ul>
<div class="callout pl">🇵🇱 Po polsku „żeby” pojawia się dopiero przy zaprzeczeniu: <i>myślę, <b>że</b> zdążą</i>, ale <i>nie sądzę, <b>żeby</b> zdążyli</i>. Włoski jest ostrożny już od samego „myślę”.</div>
<h3>Gdy myślisz o sobie</h3>
<p>Jedna osoba, więc bez <b class="say">che</b>. Wystarczy <b class="say">di</b> + bezokolicznik: <b class="say">Penso di avere ragione.</b> — <i>Myślę, że mam rację.</i></p>
<div class="callout tip">💡 Nie pamiętasz formy? Zacznij od <b class="say">secondo me</b> (moim zdaniem). Nie ma po nim „che”, więc nie ma też congiuntivo: <b class="say">Secondo me il film è bello.</b></div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> <b class="say">Ci</b> zastępuje miejsce i wszystko, co stoi po <b class="say">a</b>. <b class="say">Ne</b> zastępuje ilość i wszystko, co stoi po <b class="say">di</b>. Oba stoją przed czasownikiem.</div>
<h3>Zobacz, co znika</h3>
<table>
<tr><th>całe zdanie</th><th>krócej</th></tr>
<tr><td><b class="say">Vado <u>a Roma</u>.</b><br>Jadę do Rzymu.</td><td><b class="say">Ci vado.</b><br>Jadę <b>tam</b>.</td></tr>
<tr><td><b class="say">Penso <u>al problema</u>.</b><br>Myślę o problemie.</td><td><b class="say">Ci penso.</b><br>Myślę <b>o tym</b>.</td></tr>
<tr><td><b class="say">Parlo <u>di Anna</u>.</b><br>Mówię o Annie.</td><td><b class="say">Ne parlo.</b><br>Mówię <b>o niej</b>.</td></tr>
<tr><td><b class="say">Prendo <u>due mele</u>.</b><br>Biorę dwa jabłka.</td><td><b class="say">Ne prendo due.</b><br>Biorę dwa.</td></tr>
</table>
<div class="callout pl">🇵🇱 Polskie „o tym” tłumaczy się raz tak, raz tak. Decyduje włoski czasownik: pensare <b>a</b> → <b class="say">ci</b>, parlare <b>di</b> → <b class="say">ne</b>. Dlatego ucz się czasownika od razu z przyimkiem.</div>
<h3>Gotowe zwroty z „ci”</h3>
<ul>
<li>ile potrzeba: <b class="say">Ci vuole un’ora.</b> — <i>Potrzeba godziny.</i> <b class="say">Ci vogliono due ore.</b> — <i>Potrzeba dwóch godzin.</i></li>
<li>ile to zajmuje <b>mnie</b>: <b class="say">Ci metto dieci minuti.</b> — <i>Zajmuje mi to dziesięć minut.</i></li>
<li><b class="say">Ci penso io.</b> — <i>Ja się tym zajmę.</i> · <b class="say">Non ci credo!</b> — <i>Nie wierzę!</i></li>
<li>mam (coś, o czym mowa): <b class="say">Il biglietto? Ce l’ho.</b> — <i>Bilet? Mam.</i></li>
</ul>
<h3>Gotowe zwroty z „ne”</h3>
<ul>
<li><b class="say">Non ne ho bisogno.</b> — <i>Nie potrzebuję tego.</i> (bo <b class="say">avere bisogno <u>di</u></b>)</li>
<li><b class="say">Che ne pensi?</b> — <i>Co o tym myślisz?</i> · <b class="say">Che ne dici?</b> — <i>Co ty na to?</i></li>
<li><b class="say">Non ne posso più!</b> — <i>Mam tego dość!</i></li>
</ul>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Zakaz na „ty” to <b class="say">non</b> + <b>bezokolicznik</b>: <b class="say">Non correre!</b> Małe słówka (<b class="say">mi, ti, lo</b>) na „ty” przyklejasz na końcu, a do pani stawiasz z przodu.</div>
<h3>Rób! — Nie rób!</h3>
<table>
<tr><th></th><th>rób</th><th>nie rób</th></tr>
<tr><td>ty</td><td><b class="say">Corri!</b> — Biegnij!</td><td><b class="say quiet">Non correre!</b></td></tr>
<tr><td>pani, pan</td><td><b class="say quiet">Corra!</b></td><td><b class="say quiet">Non corra!</b></td></tr>
<tr><td>wy</td><td><b class="say quiet">Correte!</b></td><td><b class="say quiet">Non correte!</b></td></tr>
</table>
<p>Inna forma pojawia się więc tylko przy „ty”. U pani i u „wy” wystarczy dodać <b class="say">non</b>.</p>
<div class="callout pl">🇵🇱 Po polsku też czasem zakazujemy bezokolicznikiem: <i>„Nie dotykać!”</i>. Po włosku to zwykły sposób mówienia do kogoś bliskiego i wcale nie brzmi ostro.</div>
<h3>Gdzie stoi małe słówko</h3>
<table>
<tr><th></th><th>ty: na końcu</th><th>pani, pan: z przodu</th></tr>
<tr><td>zadzwonić do mnie</td><td><b class="say quiet">Chiamami!</b></td><td><b class="say quiet">Mi chiami!</b></td></tr>
<tr><td>powiedzieć mi</td><td><b class="say quiet">Dimmi!</b></td><td><b class="say quiet">Mi dica!</b></td></tr>
<tr><td>przeczytać to</td><td><b class="say quiet">Leggilo!</b></td><td><b class="say quiet">Lo legga!</b></td></tr>
<tr><td>rozgościć się, usiąść</td><td><b class="say quiet">Accomodati!</b></td><td><b class="say quiet">Si accomodi!</b></td></tr>
</table>
<p>„Wy” robi tak jak „ty”: <b class="say">Sbrigatevi!</b> — <i>Pospieszcie się!</i></p>
<h3>Krótkie formy podwajają literę</h3>
<p>Pięć poleceń ma tylko jedną sylabę (<b class="say">di’, da’, fa’, sta’, va’</b>). Słówko dokleja się wtedy z podwójną spółgłoską: <b class="say">dimmi</b> (powiedz mi), <b class="say">dammi</b> (daj mi), <b class="say">fallo</b> (zrób to), <b class="say">stammi bene</b> (trzymaj się), <b class="say">vacci</b> (idź tam).</p>
<h3>W zakazie na „ty” masz wybór</h3>
<p><b class="say">Non ti preoccupare!</b> i <b class="say">Non preoccuparti!</b> znaczą to samo: <i>nie martw się</i>. Do pani tylko z przodu: <b class="say">Non si preoccupi!</b></p>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> „Mówię ci to” ma dwa zaimki. Najpierw <b>komu</b>, potem <b>co</b>, a „mi, ti, ci, vi” zmieniają się w „me, te, ce, ve”: <b class="say">te lo dico</b>.</div>
<h3>Jak dojść do dwóch zaimków</h3>
<table>
<tr><td><b class="say">Ti presto il libro.</b><br>Pożyczam ci książkę.</td><td><b class="say">Te lo presto.</b><br>Pożyczam ci ją.</td></tr>
<tr><td><b class="say">Porto il conto alla signora.</b><br>Przynoszę pani rachunek.</td><td><b class="say">Glielo porto.</b><br>Przynoszę go pani.</td></tr>
</table>
<p>Wybierz „komu”, wybierz „co” (według włoskiego rodzaju rzeczy) i postaw oba przed czasownikiem.</p>
<table>
<tr><th>komu?</th><th>il libro</th><th>la penna</th><th>i fiori</th><th>le chiavi</th></tr>
<tr><td>mnie</td><td><b class="say quiet">me lo</b></td><td><b class="say quiet">me la</b></td><td><b class="say quiet">me li</b></td><td><b class="say quiet">me le</b></td></tr>
<tr><td>tobie</td><td><b class="say quiet">te lo</b></td><td><b class="say quiet">te la</b></td><td><b class="say quiet">te li</b></td><td><b class="say quiet">te le</b></td></tr>
<tr><td>jemu, jej, pani, im</td><td><b class="say quiet">glielo</b></td><td><b class="say quiet">gliela</b></td><td><b class="say quiet">glieli</b></td><td><b class="say quiet">gliele</b></td></tr>
<tr><td>nam</td><td><b class="say quiet">ce lo</b></td><td><b class="say quiet">ce la</b></td><td><b class="say quiet">ce li</b></td><td><b class="say quiet">ce le</b></td></tr>
<tr><td>wam</td><td><b class="say quiet">ve lo</b></td><td><b class="say quiet">ve la</b></td><td><b class="say quiet">ve li</b></td><td><b class="say quiet">ve le</b></td></tr>
</table>
<p><b class="say">Glielo</b> pisze się razem i pasuje do wszystkich: <i>mu to, jej to, pani to, im to</i>.</p>
<ul>
<li><b class="say">Te lo dico domani.</b> — <i>Powiem ci to jutro.</i></li>
<li><b class="say">Me la presti?</b> — <i>Pożyczysz mi ją?</i></li>
<li><b class="say">Il conto? Glielo porto subito, signora.</b> — <i>Rachunek? Już pani przynoszę.</i></li>
</ul>
<div class="callout pl">🇵🇱 Kolejność jest taka jak w „dam <b>ci to</b>”: najpierw komu, potem co.</div>
<h3>W przeszłości i w poleceniach</h3>
<ul>
<li>przed „ho” zostaje samo l’: <b class="say">Me l’ha detto Anna.</b> — <i>Powiedziała mi to Anna.</i></li>
<li>przy kilku rzeczach zmienia się końcówka: <b class="say">Le chiavi? Me le ha date Anna.</b> — <i>Klucze? Dała mi je Anna.</i></li>
<li>w poleceniu na „ty” wszystko się skleja: <b class="say">Dammelo!</b> — <i>Daj mi to!</i></li>
</ul>
<div class="callout tip">💡 Z <b class="say">ne</b> działa to tak samo: <b class="say">Te ne do due.</b> — <i>Dam ci dwa.</i></div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Czy po polsku przed „który” stoi przyimek (<i>z, o, w, dla, do</i>)? Tak: <b class="say">cui</b>. Nie: <b class="say">che</b>. Oba są nieodmienne.</div>
<table>
<tr><th>bez przyimka: che</th><th>z przyimkiem: cui</th></tr>
<tr><td><b class="say">La ragazza che canta…</b><br>Dziewczyna, która śpiewa…</td><td><b class="say">La ragazza con cui parlo…</b><br>Dziewczyna, z którą rozmawiam…</td></tr>
<tr><td><b class="say">Il film che ho visto…</b><br>Film, który widziałam…</td><td><b class="say">Il film di cui ti ho parlato…</b><br>Film, o którym ci mówiłam…</td></tr>
</table>
<div class="callout pl">🇵🇱 Polskie „który” ma kilkanaście form (<i>którą, którego, którym…</i>). Włoskie ma dwie, a resztę mówi przyimek: <i>z którą, z którym, z którymi</i> to zawsze <b class="say">con cui</b>.</div>
<h3>Najczęstsze połączenia</h3>
<table>
<tr><td><b class="say quiet">con cui</b></td><td>z którym, z którą</td><td><b class="say">le persone con cui lavoro</b> — <i>ludzie, z którymi pracuję</i></td></tr>
<tr><td><b class="say quiet">di cui</b></td><td>o którym</td><td><b class="say">il libro di cui parlo</b> — <i>książka, o której mówię</i></td></tr>
<tr><td><b class="say quiet">a cui</b></td><td>do którego, któremu</td><td><b class="say">l’amica a cui telefono</b> — <i>koleżanka, do której dzwonię</i></td></tr>
<tr><td><b class="say quiet">in cui</b></td><td>w którym (= <b class="say">dove</b>)</td><td><b class="say">la città in cui sono nata</b> — <i>miasto, w którym się urodziłam</i></td></tr>
<tr><td><b class="say quiet">per cui</b></td><td>dla którego</td><td><b class="say">il motivo per cui ti chiamo</b> — <i>powód, dla którego dzwonię</i></td></tr>
</table>
<div class="callout tip">⚠️ Przyimek dyktuje <b>włoski</b> czasownik. „Mówię <b>o</b>” to <b class="say">parlare <u>di</u></b>, więc <b class="say">di cui</b>. „Dzwonię <b>do</b>” to <b class="say">telefonare <u>a</u></b>, więc <b class="say">a cui</b>.</div>
<h3>„Którego” = czyj</h3>
<p>Rodzajnik + <b class="say">cui</b> mówi, do kogo coś należy: <b class="say">lo scrittore il cui romanzo ha vinto il premio</b> — <i>pisarz, <b>którego powieść</b> zdobyła nagrodę</i>. Rodzajnik jest od powieści (<b class="say">il romanzo</b>), nie od pisarza.</p>
<h3>„To, co”</h3>
<p><b class="say">Quello che dici è vero.</b> = <b class="say">Ciò che dici è vero.</b> — <i>To, co mówisz, jest prawdą.</i> <b class="say">Ciò che</b> jest bardziej eleganckie.</p>
<div class="callout tip">💡 W oficjalnych tekstach zamiast <b class="say">cui</b> spotkasz <b class="say">il quale, la quale, i quali, le quali</b>: <b class="say">la persona con la quale parlo</b>. Znaczy to samo, wystarczy rozpoznawać.</div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Gdy nieważne, <b>kto</b> coś robi, wstaw <b class="say">si</b> i czasownik jak przy „on”: <b class="say">Qui si mangia bene.</b> — Tu dobrze się je.</div>
<ul>
<li><b class="say">Come si dice?</b> — <i>Jak się mówi?</i></li>
<li><b class="say">Qui si parla polacco.</b> — <i>Tu mówi się po polsku.</i></li>
<li><b class="say">Non si può entrare.</b> — <i>Nie można wejść.</i></li>
</ul>
<div class="callout pl">🇵🇱 Polskie „się” działa tu tak samo, więc możesz tłumaczyć słowo po słowie. Do pilnowania zostaje jedna rzecz: liczba.</div>
<h3>Jedna rzecz czy kilka?</h3>
<p>Czasownik dopasowuje się do rzeczy, którą się je, sprzedaje, widzi:</p>
<table>
<tr><td><b class="say">Qui si vende il pane.</b><br>Tu sprzedaje się chleb.</td><td><b class="say">Qui si vendono le scarpe.</b><br>Tu sprzedaje się buty.</td></tr>
<tr><td><b class="say">Si beve il vino.</b><br>Pije się wino.</td><td><b class="say">Si bevono molti caffè.</b><br>Pije się dużo kawy.</td></tr>
</table>
<h3>Strona bierna: ktoś coś zrobił, ale ważna jest rzecz</h3>
<table>
<tr><td><b class="say">Marco prepara la cena.</b><br>Marco przygotowuje kolację.</td><td><b class="say">La cena è preparata da Marco.</b><br>Kolacja jest przygotowywana przez Marca.</td></tr>
</table>
<p>Budowa: <b class="say">essere</b> + imiesłów, a „przez” to <b class="say">da</b>. Czas pokazuje samo <b class="say">essere</b>:</p>
<table>
<tr><td>teraz</td><td><b class="say">Il museo è visitato da molti turisti.</b> — <i>Muzeum odwiedza wielu turystów.</i></td></tr>
<tr><td>przeszłość</td><td><b class="say">La chiesa è stata costruita nel Medioevo.</b> — <i>Kościół zbudowano w średniowieczu.</i></td></tr>
<tr><td>przyszłość</td><td><b class="say">La casa sarà venduta.</b> — <i>Dom zostanie sprzedany.</i></td></tr>
</table>
<p>Końcówki zgadzają się z rzeczą: <b class="say">la chiesa</b> jest żeńska, więc <b class="say">stat<u>a</u> costruit<u>a</u></b>.</p>
<div class="callout tip">💡 Na tabliczkach „si” ląduje na końcu słowa: <b class="say">Affittasi</b> — <i>do wynajęcia</i>, <b class="say">Vendesi</b> — <i>na sprzedaż</i>.</div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Niektóre spójniki zawsze zamawiają congiuntivo: <b class="say">benché</b> (chociaż), <b class="say">perché</b> w znaczeniu „żeby”, <b class="say">prima che</b> (zanim), <b class="say">purché</b> (pod warunkiem że), <b class="say">a meno che non</b> (chyba że).</div>
<table>
<tr><td><b class="say quiet">benché, sebbene</b></td><td>chociaż</td><td><b class="say">Benché piova, esco.</b> — <i>Chociaż pada, wychodzę.</i></td></tr>
<tr><td><b class="say quiet">perché, affinché</b></td><td>żeby</td><td><b class="say">Te lo dico perché tu lo sappia.</b> — <i>Mówię ci to, żebyś wiedziała.</i></td></tr>
<tr><td><b class="say quiet">prima che</b></td><td>zanim</td><td><b class="say">Torna prima che faccia buio.</b> — <i>Wróć, zanim się ściemni.</i></td></tr>
<tr><td><b class="say quiet">purché</b></td><td>pod warunkiem że</td><td><b class="say">Vengo, purché venga anche tu.</b> — <i>Przyjdę, pod warunkiem że ty też.</i></td></tr>
<tr><td><b class="say quiet">a meno che non</b></td><td>chyba że</td><td><b class="say">Usciamo, a meno che non piova.</b> — <i>Wyjdziemy, chyba że będzie padać.</i></td></tr>
</table>
<h3>Skąd to wiedzieć</h3>
<p>Większość z nich mówi o czymś, co <b>jeszcze się nie stało</b> albo jest tylko celem czy warunkiem: „zanim”, „żeby”, „chyba że”. To nie fakt, więc congiuntivo. Osobno zapamiętaj <b class="say">benché</b>: tu deszcz naprawdę pada, a congiuntivo i tak jest.</p>
<h3>Te zostają w zwykłym trybie</h3>
<p><b class="say">anche se</b> (chociaż), <b class="say">siccome</b> (ponieważ), <b class="say">mentre</b> (podczas gdy), <b class="say">quando</b> (kiedy), <b class="say">dopo che</b> (po tym, jak): <b class="say">Siccome è tardi, prendo un taxi.</b> — <i>Ponieważ jest późno, biorę taksówkę.</i></p>
<div class="callout tip">💡 „Chociaż” ma więc łatwiejszą wersję. <b class="say">Esco anche se piove</b> znaczy to samo co <b class="say">Esco benché piova</b>.</div>
<h3>Perché: bo czy żeby?</h3>
<table>
<tr><td>bo</td><td><b class="say">Parlo piano perché dorme.</b><br>Mówię cicho, <b>bo śpi</b>.</td></tr>
<tr><td>żeby</td><td><b class="say">Parlo piano perché dorma.</b><br>Mówię cicho, <b>żeby spał</b>.</td></tr>
</table>
<div class="callout pl">🇵🇱 Jedna litera zmienia sens, a po polsku robi to słówko „bo” albo „żeby”.</div>
<h3>Ta sama osoba w obu częściach</h3>
<p>Wtedy bez <b class="say">che</b>, z bezokolicznikiem: <b class="say">Telefono prima di uscire.</b> — <i>Zadzwonię, zanim wyjdę.</i> <b class="say">Studio per imparare.</b> — <i>Uczę się, żeby umieć.</i></p>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> <b>Możliwe</b>: <b class="say">se</b> i zwykły czas. <b>Wymyślone</b> („gdybym”): po <b class="say">se</b> końcówka <b>-ssi</b>, a w drugiej części <b>-rei</b>.</div>
<table>
<tr><th>możliwe: jeśli</th><th>wymyślone: gdyby</th></tr>
<tr><td><b class="say">Se ho tempo, vengo.</b><br>Jeśli będę miała czas, przyjdę.</td><td><b class="say">Se avessi tempo, verrei.</b><br>Gdybym miała czas, przyszłabym. (ale nie mam)</td></tr>
<tr><td><b class="say">Se domani piove, restiamo a casa.</b><br>Jeśli jutro będzie padać, zostaniemy w domu.</td><td><b class="say">Se piovesse, resteremmo a casa.</b><br>Gdyby padało, zostalibyśmy w domu.</td></tr>
</table>
<p>W „możliwym” może stać też czas przyszły, najlepiej w obu częściach: <b class="say">Se avrò tempo, verrò.</b></p>
<h3>Forma po „gdyby”</h3>
<p>To <b>congiuntivo imperfetto</b>. Zdejmij z bezokolicznika <b>-re</b> i dodaj końcówkę: <b>parla-</b> → <b class="say">parlassi</b>, <b>pote-</b> → <b class="say">potessi</b>.</p>
<table>
<tr><th></th><th>avere</th><th>essere</th><th>parlare</th></tr>
<tr><td>io, tu</td><td><b class="say quiet">avessi</b></td><td><b class="say quiet">fossi</b></td><td><b class="say quiet">parlassi</b></td></tr>
<tr><td>lui / lei</td><td><b class="say quiet">avesse</b></td><td><b class="say quiet">fosse</b></td><td><b class="say quiet">parlasse</b></td></tr>
<tr><td>noi</td><td><b class="say quiet">avessimo</b></td><td><b class="say quiet">fossimo</b></td><td><b class="say quiet">parlassimo</b></td></tr>
<tr><td>voi</td><td><b class="say quiet">aveste</b></td><td><b class="say quiet">foste</b></td><td><b class="say quiet">parlaste</b></td></tr>
<tr><td>loro</td><td><b class="say quiet">avessero</b></td><td><b class="say quiet">fossero</b></td><td><b class="say quiet">parlassero</b></td></tr>
</table>
<p>Własny początek mają: <b class="say">fossi</b> (essere), <b class="say">facessi</b> (fare), <b class="say">dicessi</b> (dire), <b class="say">stessi</b> (stare), <b class="say">dessi</b> (dare).</p>
<div class="callout pl">🇵🇱 Po polsku „-by” słychać dwa razy: <i>gdy<b>bym</b> miała, kupiła<b>bym</b></i>. Po włosku każda część ma <b>inną</b> formę. Zapamiętaj: w części z <b class="say">se</b> nigdy nie ma końcówki <b>-rei</b>.</div>
<div class="callout tip">💡 Gotowe zwroty: <b class="say">Se fossi in te…</b> — <i>Na twoim miejscu…</i> · <b class="say">Se potessi…</b> — <i>Gdybym mogła…</i> · <b class="say">Magari fosse vero!</b> — <i>Oby to była prawda!</i></div>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> Gdy opowiadasz, co ktoś <b>powiedział</b> (<b class="say">ha detto che</b>), czas cofa się o krok: „jestem” zmienia się w „byłam”.</div>
<table>
<tr><th>powiedziała</th><th>ty powtarzasz</th></tr>
<tr><td><b class="say">Sono stanca.</b><br>Jestem zmęczona.</td><td><b class="say">Ha detto che era stanca.</b><br>Powiedziała, że jest zmęczona.</td></tr>
<tr><td><b class="say">Ho perso le chiavi.</b><br>Zgubiłam klucze.</td><td><b class="say">Ha detto che aveva perso le chiavi.</b><br>Powiedziała, że zgubiła klucze.</td></tr>
<tr><td><b class="say">Verrò domani.</b><br>Przyjdę jutro.</td><td><b class="say">Ha detto che sarebbe venuta il giorno dopo.</b><br>Powiedziała, że przyjdzie następnego dnia.</td></tr>
</table>
<p>Trzy kroki do zapamiętania: <b class="say">sono</b> → <b class="say">era</b>, <b class="say">ho perso</b> → <b class="say">aveva perso</b>, <b class="say">verrò</b> → <b class="say">sarebbe venuta</b>. Zamiast tej ostatniej formy w luźnej rozmowie często usłyszysz samo imperfetto: <b class="say">Ha detto che veniva il giorno dopo.</b></p>
<div class="callout pl">🇵🇱 Polski tu nic nie zmienia: <i>powiedziała, że <b>jest</b> zmęczona</i>. Dlatego przy tłumaczeniu trzeba się pilnować. Wyjątek: po <b class="say">dice</b> (teraz) włoski też zostawia czas w spokoju: <b class="say">Dice che è stanca.</b></div>
<h3>Zmienia się też punkt widzenia</h3>
<table>
<tr><td><b class="say">io</b> → <b class="say">lui, lei</b></td><td>ja → on, ona</td></tr>
<tr><td><b class="say">mio</b> → <b class="say">suo</b></td><td>mój → jego, jej</td></tr>
<tr><td><b class="say">qui</b> → <b class="say">lì</b></td><td>tu → tam</td></tr>
<tr><td><b class="say">oggi</b> → <b class="say">quel giorno</b></td><td>dziś → tego dnia</td></tr>
<tr><td><b class="say">domani</b> → <b class="say">il giorno dopo</b></td><td>jutro → następnego dnia</td></tr>
<tr><td><b class="say">ieri</b> → <b class="say">il giorno prima</b></td><td>wczoraj → poprzedniego dnia</td></tr>
</table>
<h3>Pytania i prośby</h3>
<ul>
<li>„czy” to <b class="say">se</b>: <b class="say">Mi ha chiesto se avevo fame.</b> — <i>Zapytał, <b>czy</b> jestem głodna.</i></li>
<li>„gdzie, kiedy, co” zostaje: <b class="say">Mi ha chiesto dove abitavo.</b> — <i>Zapytał, <b>gdzie</b> mieszkam.</i></li>
<li>„żeby” to <b class="say">di</b> + bezokolicznik: <b class="say">Il medico mi ha detto di riposare.</b> — <i>Lekarz powiedział, <b>żebym</b> odpoczywała.</i></li>
</ul>`,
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
<div class="callout tip">📌 <b>Najkrócej:</b> „Powinnam była, chętnie bym wtedy…”: <b class="say">avrei</b> albo <b class="say">sarei</b> + imiesłów. Mówi o tym, co <b>mogło się zdarzyć, ale się nie zdarzyło</b>.</div>
<table>
<tr><th>jeszcze możliwe</th><th>już po wszystkim</th></tr>
<tr><td><b class="say">Verrei volentieri.</b><br>Chętnie bym przyszła. (np. jutro)</td><td><b class="say">Sarei venuta volentieri.</b><br>Chętnie bym przyszła. (wtedy)</td></tr>
<tr><td><b class="say">Dovresti dirmelo.</b><br>Powinnaś mi to powiedzieć.</td><td><b class="say">Avresti dovuto dirmelo!</b><br>Trzeba mi było powiedzieć!</td></tr>
<tr><td><b class="say">Vorrei vederti.</b><br>Chciałabym cię zobaczyć.</td><td><b class="say">Avrei voluto vederti.</b><br>Chciałam cię zobaczyć, ale nie wyszło.</td></tr>
</table>
<div class="callout pl">🇵🇱 Po polsku „przyszłabym” może dotyczyć i jutra, i zeszłego roku. Włoski to rozróżnia. Dawne polskie <i>„byłabym przyszła”</i> to dokładnie ta druga forma.</div>
<h3>Jak to zbudować</h3>
<p>Tam, gdzie masz <b class="say">ho</b>, weź <b class="say">avrei</b>. Tam, gdzie masz <b class="say">sono</b>, weź <b class="say">sarei</b>: <b class="say">ho comprato</b> → <b class="say">avrei comprato</b>, <b class="say">sono andata</b> → <b class="say">sarei andata</b>, <b class="say">mi è piaciuto</b> → <b class="say">mi sarebbe piaciuto</b>. Dalej odmieniasz zwyczajnie: <b class="say">avrei, avresti, avrebbe, avremmo, avreste, avrebbero</b> i <b class="say">sarei, saresti, sarebbe, saremmo, sareste, sarebbero</b>.</p>
<p>„Powinnam była, mogłam” to <b class="say">avrei dovuto</b>, <b class="say">avrei potuto</b> + bezokolicznik: <b class="say">Avrei dovuto chiamare.</b> — <i>Powinnam była zadzwonić.</i></p>
<h3>Trzy „jeśli” obok siebie</h3>
<table>
<tr><td>możliwe</td><td><b class="say">Se ho tempo, vengo.</b><br>Jeśli będę miała czas, przyjdę.</td></tr>
<tr><td>wymyślone, o dziś</td><td><b class="say">Se avessi tempo, verrei.</b><br>Gdybym miała czas, przyszłabym.</td></tr>
<tr><td>za późno</td><td><b class="say">Se avessi avuto tempo, sarei venuta.</b><br>Gdybym (wtedy) miała czas, przyszłabym.</td></tr>
</table>
<p>W trzecim wierszu obie części są złożone: <b class="say">avessi</b> albo <b class="say">fossi</b> + imiesłów, a dalej <b class="say">avrei</b> albo <b class="say">sarei</b> + imiesłów. <b class="say">Se avessi saputo, sarei venuta.</b> — <i>Gdybym wiedziała, przyszłabym.</i></p>
<p>Tę samą formę znasz już z powtarzania cudzych słów: <b class="say">Ha detto che avrebbe chiamato.</b> — <i>Powiedział, że zadzwoni.</i></p>
<div class="callout tip">💡 W książkach i bajkach spotkasz jeszcze jeden czas przeszły, <b>passato remoto</b>: <b class="say">fu</b> (był), <b class="say">disse</b> (powiedział), <b class="say">andò</b> (poszedł). Na razie wystarczy go rozpoznawać. W rozmowie użyj <b class="say">è stato, ha detto, è andato</b>.</div>`,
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
