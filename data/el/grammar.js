// Grammar micro-lessons. Each one is short, contrasts Greek with Polish and English (Polish
// helps a lot here: Greek has cases, three genders, verb aspect and drops the subject,
// just like Polish), and ends with practice items. After the lesson, the practice items
// join the spaced-repetition reviews, so the rules are retrieved again and again instead
// of read once and forgotten.
//
// In the HTML, <b class="say">…</b> marks Greek that can be tapped to hear it.
// Exercise types:
//   mc    – { q, options, answer }               (answer = the correct option text)
//   cloze – { el: 'Είμαι {από} την Πολωνία.', en, pl, hint }
//   type  – { en, pl, answer: 'alt1 / alt2' }    (translate into Greek; (…) = optional)

export const LESSONS = [
  // ---------------------------------------------------------------- A1
  {
    id: 'g01',
    emoji: '⚧️',
    after: 'u02',
    title: { en: 'Three genders: ο, η, το', pl: 'Trzy rodzaje: ο, η, το' },
    body: `
<p>Every Greek noun is <b>masculine</b>, <b>feminine</b> or <b>neuter</b> — exactly like Polish <i>ten / ta / to</i>. The article tells you which.</p>
<table>
<tr><th></th><th>masculine</th><th>feminine</th><th>neuter</th></tr>
<tr><td>the</td><td><b class="say">ο</b> καφές</td><td><b class="say">η</b> μέρα</td><td><b class="say">το</b> σπίτι</td></tr>
<tr><td>a / one</td><td><b class="say">ένας</b> καφές</td><td><b class="say">μια</b> μέρα</td><td><b class="say">ένα</b> σπίτι</td></tr>
<tr><td>the (plural)</td><td><b class="say">οι</b> καφέδες</td><td><b class="say">οι</b> μέρες</td><td><b class="say">τα</b> σπίτια</td></tr>
</table>
<p>The ending usually gives the gender away:</p>
<ul>
<li><b>-ος, -ας, -ης</b> → masculine: <b class="say">ο φίλος</b>, <b class="say">ο άντρας</b>, <b class="say">ο φοιτητής</b></li>
<li><b>-α, -η</b> → feminine: <b class="say">η γυναίκα</b>, <b class="say">η πόλη</b></li>
<li><b>-ο, -ι, -μα</b> → neuter: <b class="say">το νερό</b>, <b class="say">το παιδί</b>, <b class="say">το πρόβλημα</b></li>
</ul>
<p>Words borrowed from other languages are almost always neuter and never change: <b class="say">το ταξί</b>, <b class="say">το μετρό</b>, <b class="say">το πάρτι</b>.</p>
<div class="callout pl">🇵🇱 Greek genders often match Polish: <b class="say">το παιδί</b> = <i>dziecko</i> (n), <b class="say">η μητέρα</b> = <i>matka</i> (f). But not always: <b class="say">ο καφές</b> (m) vs <i>kawa</i> (f), <b class="say">το κορίτσι</b> (n!) vs <i>dziewczyna</i> (f). Learn every noun <b>with its article</b>.</div>
<div class="callout pl">🇵🇱 Unlike Polish, Greek uses the article even with names: <b class="say">η Άννα</b>, <b class="say">ο Νίκος</b>, and with countries: <b class="say">η Πολωνία</b>.</div>`,
    exercises: [
      { type: 'mc', q: '___ σπίτι (house)', options: ['ο', 'η', 'το'], answer: 'το' },
      { type: 'mc', q: '___ φίλος (friend)', options: ['ο', 'η', 'το'], answer: 'ο' },
      { type: 'mc', q: '___ πόλη (city)', options: ['ο', 'η', 'το'], answer: 'η' },
      { type: 'mc', q: '___ πρόβλημα (problem)', options: ['ο', 'η', 'το'], answer: 'το' },
      { type: 'mc', q: '___ κορίτσι (girl)', options: ['ο', 'η', 'το'], answer: 'το' },
      { type: 'mc', q: 'Plural: ___ παιδιά (the children)', options: ['οι', 'τα', 'το'], answer: 'τα' },
      { type: 'cloze', el: 'Έχω {ένα} παιδί.', en: 'I have one child.', pl: 'Mam jedno dziecko.', hint: 'a / one (n)' },
      { type: 'cloze', el: 'Είναι {μια} καλή ιδέα.', en: "It's a good idea.", pl: 'To dobry pomysł.', hint: 'a (f)' },
      { type: 'cloze', el: '{Ο} Νίκος είναι φίλος μου.', en: 'Nikos is my friend.', pl: 'Nikos jest moim przyjacielem.', hint: 'the (m) — names take the article' },
      { type: 'cloze', el: '{Η} Ελλάδα είναι όμορφη.', en: 'Greece is beautiful.', pl: 'Grecja jest piękna.', hint: 'the (f)' },
    ],
  },
  {
    id: 'g02',
    emoji: '🧍',
    after: 'u02',
    title: { en: 'είμαι & έχω: to be and to have', pl: 'είμαι i έχω: być i mieć' },
    body: `
<table>
<tr><th></th><th>είμαι (to be)</th><th>έχω (to have)</th></tr>
<tr><td>εγώ</td><td><b class="say">είμαι</b></td><td><b class="say">έχω</b></td></tr>
<tr><td>εσύ</td><td><b class="say">είσαι</b></td><td><b class="say">έχεις</b></td></tr>
<tr><td>αυτός / αυτή / αυτό</td><td><b class="say">είναι</b></td><td><b class="say">έχει</b></td></tr>
<tr><td>εμείς</td><td><b class="say">είμαστε</b></td><td><b class="say">έχουμε</b></td></tr>
<tr><td>εσείς</td><td><b class="say">είστε</b></td><td><b class="say">έχετε</b></td></tr>
<tr><td>αυτοί / αυτές / αυτά</td><td><b class="say">είναι</b></td><td><b class="say">έχουν</b></td></tr>
</table>
<p>Note: <b class="say">είναι</b> means both "he / she / it is" and "they are".</p>
<p><b class="say">εσείς</b> is "you" for several people and also the polite "you" for one person: <b class="say">Από πού είστε;</b> — <i>Skąd pan jest?</i></p>
<div class="callout pl">🇵🇱 Like Polish, Greek drops the pronoun: <b class="say">Είμαι από την Πολωνία.</b> = <i>Jestem z Polski.</i> The ending already says who. Use <b class="say">εγώ</b>, <b class="say">εσύ</b> only for emphasis: <b class="say">Εγώ είμαι η Άννα, όχι αυτή!</b></div>
<div class="callout pl">🇵🇱 Age uses <b>to be</b>, not "to have" (unlike Polish <i>mam 30 lat</i>): <b class="say">Είμαι τριάντα χρονών.</b> — literally "I am thirty of years".</div>`,
    exercises: [
      { type: 'cloze', el: '{Είμαι} από την Κρακοβία.', en: "I'm from Krakow.", pl: 'Jestem z Krakowa.', hint: 'I am' },
      { type: 'cloze', el: 'Από πού {είσαι};', en: 'Where are you from?', pl: 'Skąd jesteś?', hint: 'you are (one friend)' },
      { type: 'cloze', el: 'Εμείς {είμαστε} φίλοι.', en: "We're friends.", pl: 'Jesteśmy przyjaciółmi.', hint: 'we are' },
      { type: 'cloze', el: '{Έχεις} αδέρφια;', en: 'Do you have siblings?', pl: 'Masz rodzeństwo?', hint: 'you have' },
      { type: 'cloze', el: 'Οι γονείς μου {έχουν} ένα σπίτι στην Κρήτη.', en: 'My parents have a house in Crete.', pl: 'Moi rodzice mają dom na Krecie.', hint: 'they have' },
      { type: 'cloze', el: 'Κυρία Ελένη, πού {είστε};', en: 'Mrs Eleni, where are you?', pl: 'Pani Eleni, gdzie pani jest?', hint: 'polite you are' },
      { type: 'mc', q: 'Αυτοί ___ από την Ελλάδα.', options: ['είναι', 'είμαι', 'είστε'], answer: 'είναι' },
      { type: 'type', en: "I'm thirty years old.", pl: 'Mam trzydzieści lat.', answer: '(Είμαι) τριάντα χρονών / είμαι 30 χρονών' },
    ],
  },
  {
    id: 'g03',
    emoji: '✍️',
    after: 'u03',
    title: { en: 'The present tense: γράφω, γράφεις, γράφει', pl: 'Czas teraźniejszy: γράφω, γράφεις, γράφει' },
    body: `
<p>Most Greek verbs end in <b>-ω</b> in the dictionary — that's the "I" form. Swap the ending for the other persons:</p>
<table>
<tr><th></th><th>γράφω (write)</th><th>ending</th></tr>
<tr><td>εγώ</td><td><b class="say">γράφω</b></td><td>-ω</td></tr>
<tr><td>εσύ</td><td><b class="say">γράφεις</b></td><td>-εις</td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say">γράφει</b></td><td>-ει</td></tr>
<tr><td>εμείς</td><td><b class="say">γράφουμε</b></td><td>-ουμε</td></tr>
<tr><td>εσείς</td><td><b class="say">γράφετε</b></td><td>-ετε</td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say">γράφουν</b></td><td>-ουν</td></tr>
</table>
<p>The same works for <b class="say">μένω</b>, <b class="say">θέλω</b>, <b class="say">κάνω</b>, <b class="say">πίνω</b>, <b class="say">δουλεύω</b>, <b class="say">διαβάζω</b>, <b class="say">καταλαβαίνω</b>…</p>
<p>Listen: <b>-εις</b> and <b>-ει</b> sound the same ("is" / "i"); only the spelling differs.</p>
<div class="callout pl">🇵🇱 One present tense covers both <i>piszę</i> and English "I write / I'm writing". <b class="say">Τι κάνεις;</b> = "What are you doing?" and "How are you?".</div>`,
    exercises: [
      { type: 'cloze', el: 'Πού {μένεις};', en: 'Where do you live?', pl: 'Gdzie mieszkasz?', hint: 'μένω → you' },
      { type: 'cloze', el: 'Η Μαρία {δουλεύει} σε ένα ξενοδοχείο.', en: 'Maria works in a hotel.', pl: 'Maria pracuje w hotelu.', hint: 'δουλεύω → she' },
      { type: 'cloze', el: 'Εμείς {πίνουμε} καφέ κάθε πρωί.', en: 'We drink coffee every morning.', pl: 'Pijemy kawę każdego ranka.', hint: 'πίνω → we' },
      { type: 'cloze', el: 'Τι {θέλετε}, κύριε;', en: 'What would you like, sir?', pl: 'Czego pan sobie życzy?', hint: 'θέλω → polite you' },
      { type: 'cloze', el: 'Τα παιδιά {διαβάζουν} στο δωμάτιο.', en: 'The children are studying in the room.', pl: 'Dzieci uczą się w pokoju.', hint: 'διαβάζω → they' },
      { type: 'cloze', el: 'Δεν {καταλαβαίνω}.', en: "I don't understand.", pl: 'Nie rozumiem.', hint: 'I' },
      { type: 'mc', q: 'Εσύ ___ ελληνικά; (μαθαίνω)', options: ['μαθαίνεις', 'μαθαίνει', 'μαθαίνω'], answer: 'μαθαίνεις' },
      { type: 'type', en: 'We live in Warsaw.', pl: 'Mieszkamy w Warszawie.', answer: 'Μένουμε στη Βαρσοβία' },
    ],
  },
  {
    id: 'g04',
    emoji: '🔗',
    after: 'u03',
    title: { en: 'No infinitive: θέλω να…', pl: 'Bez bezokolicznika: θέλω να…' },
    body: `
<p>Greek has <b>no infinitive</b>. There is no word for "to go" or "iść". Instead you say "I want <b>that I go</b>":</p>
<ul>
<li><b class="say">Θέλω να πάω.</b> — I want to go. (literally: I want that I go)</li>
<li><b class="say">Θέλεις να πας;</b> — Do you want to go? (that you go)</li>
<li><b class="say">Μπορώ να σε βοηθήσω;</b> — Can I help you?</li>
<li><b class="say">Πρέπει να φύγω.</b> — I have to leave.</li>
</ul>
<p>Both verbs change for the person: <b class="say">θέλω να φάω</b>, <b class="say">θέλουμε να φάμε</b>. Only <b class="say">πρέπει</b> never changes: <b class="say">πρέπει να πάω</b>, <b class="say">πρέπει να πας</b>.</p>
<p>After <b class="say">να</b> you normally use the <b>one-off form</b> of the verb (you'll meet it properly in the future-tense lesson): <b class="say">να γράψω</b>, <b class="say">να δω</b>, <b class="say">να πω</b>, <b class="say">να φάω</b>, <b class="say">να πιω</b>.</p>
<div class="callout pl">🇵🇱 Polish has something similar: <i>chcę, żebyś przyszła</i>. Greek simply uses that pattern always, even for yourself: <i>chcę, żebym poszła</i>. 😄</div>
<div class="callout pl">🇵🇱 For a dictionary-style mention, Greeks use the "I" form: "to write" is listed as <b class="say">γράφω</b>.</div>`,
    exercises: [
      { type: 'cloze', el: 'Θέλω {να} πάω στη θάλασσα.', en: 'I want to go to the sea.', pl: 'Chcę pojechać nad morze.', hint: 'that…' },
      { type: 'cloze', el: 'Θέλεις να {πας} σινεμά;', en: 'Do you want to go to the cinema?', pl: 'Chcesz iść do kina?', hint: 'that you go' },
      { type: 'cloze', el: 'Μπορούμε να {πάμε} αύριο.', en: 'We can go tomorrow.', pl: 'Możemy pójść jutro.', hint: 'that we go' },
      { type: 'cloze', el: '{Πρέπει} να φύγουμε.', en: 'We have to leave.', pl: 'Musimy iść.', hint: 'must — never changes' },
      { type: 'mc', q: 'Θέλω ___ (to eat).', options: ['να φάω', 'φάω', 'να τρώω'], answer: 'να φάω' },
      { type: 'mc', q: '"Can you help me?"', options: ['Μπορείς να με βοηθήσεις;', 'Μπορείς βοηθάω;', 'Μπορείς να βοηθάω;'], answer: 'Μπορείς να με βοηθήσεις;' },
      { type: 'type', en: 'I want to learn Greek.', pl: 'Chcę uczyć się greckiego.', answer: 'Θέλω να μάθω ελληνικά / θέλω να μαθαίνω ελληνικά' },
      { type: 'type', en: 'I have to go.', pl: 'Muszę iść.', answer: 'Πρέπει να πάω / πρέπει να φύγω' },
    ],
  },
  {
    id: 'g05',
    emoji: '👨‍👩‍👧‍👦',
    after: 'u04',
    title: { en: 'Plurals', pl: 'Liczba mnoga' },
    body: `
<p>The plural depends on the ending:</p>
<table>
<tr><th>singular</th><th>plural</th><th>example</th></tr>
<tr><td>ο -ος</td><td>οι -οι</td><td><b class="say">ο φίλος → οι φίλοι</b></td></tr>
<tr><td>ο -ας</td><td>οι -ες</td><td><b class="say">ο πατέρας → οι πατέρες</b></td></tr>
<tr><td>ο -ης</td><td>οι -ες</td><td><b class="say">ο φοιτητής → οι φοιτητές</b></td></tr>
<tr><td>η -α / -η</td><td>οι -ες</td><td><b class="say">η μέρα → οι μέρες</b>, <b class="say">η τέχνη → οι τέχνες</b></td></tr>
<tr><td>το -ο</td><td>τα -α</td><td><b class="say">το βιβλίο → τα βιβλία</b></td></tr>
<tr><td>το -ι</td><td>τα -ια</td><td><b class="say">το παιδί → τα παιδιά</b></td></tr>
<tr><td>το -μα</td><td>τα -ματα</td><td><b class="say">το πρόβλημα → τα προβλήματα</b></td></tr>
</table>
<p>Feminine nouns in <b>-η</b> like <b class="say">η πόλη</b> have an older plural: <b class="say">οι πόλεις</b>.</p>
<p>Masculine and feminine share the plural article <b class="say">οι</b>; neuter has <b class="say">τα</b>.</p>
<div class="callout pl">🇵🇱 <b class="say">τα παιδιά</b> also means "guys, folks", just like Polish <i>dzieciaki</i> used for friends: <b class="say">Γεια σας, παιδιά!</b> — <i>Cześć wszystkim!</i></div>`,
    exercises: [
      { type: 'mc', q: 'ο φίλος → οι ___', options: ['φίλοι', 'φίλες', 'φίλα'], answer: 'φίλοι' },
      { type: 'mc', q: 'το βιβλίο → τα ___', options: ['βιβλία', 'βιβλίοι', 'βιβλίες'], answer: 'βιβλία' },
      { type: 'mc', q: 'η μέρα → οι ___', options: ['μέρες', 'μέροι', 'μέρα'], answer: 'μέρες' },
      { type: 'mc', q: 'το πρόβλημα → τα ___', options: ['προβλήματα', 'προβλήμα', 'προβλήμες'], answer: 'προβλήματα' },
      { type: 'cloze', el: 'Έχουν τρία {παιδιά}.', en: 'They have three children.', pl: 'Mają troje dzieci.', hint: 'το παιδί → plural' },
      { type: 'cloze', el: 'Οι {γυναίκες} μιλάνε στην κουζίνα.', en: 'The women are talking in the kitchen.', pl: 'Kobiety rozmawiają w kuchni.', hint: 'η γυναίκα → plural' },
      { type: 'cloze', el: 'Ο Νίκος και ο Γιώργος είναι {φοιτητές}.', en: 'Nikos and Giorgos are students.', pl: 'Nikos i Jorgos są studentami.', hint: 'ο φοιτητής → plural' },
      { type: 'cloze', el: '{Τα} σπίτια εδώ είναι άσπρα.', en: 'The houses here are white.', pl: 'Domy tutaj są białe.', hint: 'the (n plural)' },
    ],
  },
  {
    id: 'g06',
    emoji: '🎯',
    after: 'u05',
    title: { en: 'The object case: τον καφέ, την πόλη', pl: 'Biernik: τον καφέ, την πόλη' },
    body: `
<p>Greek has cases, like Polish. The most important is the <b>accusative</b> (biernik): the form for the thing you want, see, have — and after most prepositions.</p>
<table>
<tr><th></th><th>who? what? (subject)</th><th>whom? what? (object)</th></tr>
<tr><td>m</td><td><b class="say">ο καφές</b></td><td><b class="say">θέλω τον καφέ</b></td></tr>
<tr><td>m</td><td><b class="say">ο φίλος</b></td><td><b class="say">βλέπω τον φίλο</b></td></tr>
<tr><td>f</td><td><b class="say">η πόλη</b></td><td><b class="say">ξέρω την πόλη</b></td></tr>
<tr><td>n</td><td><b class="say">το νερό</b></td><td><b class="say">πίνω το νερό</b> (no change)</td></tr>
</table>
<p>Masculine nouns <b>drop the final -ς</b>: ο καφέ<b>ς</b> → τον καφέ, ο άντρα<b>ς</b> → τον άντρα. Feminine and neuter nouns don't change in the singular — only the article does (η → την).</p>
<p>"A" changes too: <b class="say">ένας</b> → <b class="say">έναν</b> (m), <b class="say">μια</b> and <b class="say">ένα</b> stay: <b class="say">Θέλω έναν καφέ και μια μπίρα.</b></p>
<p>After prepositions — <b class="say">από</b>, <b class="say">με</b>, <b class="say">για</b>, <b class="say">χωρίς</b> — always the accusative: <b class="say">από την Πολωνία</b>, <b class="say">με τον Νίκο</b>.</p>
<div class="callout pl">🇵🇱 This is your <i>biernik</i>: <i>kawa → chcę kawę</i>. Greek is simpler: one case does the job of the Polish accusative <b>and</b> most prepositional cases: <b class="say">με τον Νίκο</b> = <i>z Nikosem</i>, <b class="say">για την Άννα</b> = <i>dla Anny</i>.</div>
<div class="callout pl">🇵🇱 In writing, the -ν of <b>τον / την / έναν</b> is often dropped before most consonants: <b class="say">τη μέρα</b>, <b class="say">το φίλο</b>. Both are correct.</div>`,
    exercises: [
      { type: 'cloze', el: 'Θέλω {τον} λογαριασμό, παρακαλώ.', en: "I'd like the bill, please.", pl: 'Poproszę rachunek.', hint: 'the (m object)' },
      { type: 'cloze', el: 'Θα ήθελα έναν {καφέ}.', en: "I'd like a coffee.", pl: 'Poproszę kawę.', hint: 'ο καφές as object' },
      { type: 'cloze', el: 'Ξέρεις {την} Ελένη;', en: 'Do you know Eleni?', pl: 'Znasz Eleni?', hint: 'the (f object)' },
      { type: 'cloze', el: 'Πάω σινεμά με τον {Νίκο}.', en: "I'm going to the cinema with Nikos.", pl: 'Idę do kina z Nikosem.', hint: 'ο Νίκος after με' },
      { type: 'mc', q: 'Είμαι από ___ Πολωνία.', options: ['την', 'η', 'τον'], answer: 'την' },
      { type: 'mc', q: 'Έχω ___ αδερφό.', options: ['έναν', 'ένας', 'μια'], answer: 'έναν' },
      { type: 'mc', q: 'Πίνω ___ νερό.', options: ['το', 'τον', 'την'], answer: 'το' },
      { type: 'type', en: 'I want a coffee and a water.', pl: 'Chcę kawę i wodę.', answer: 'Θέλω έναν καφέ και ένα νερό / θέλω ένα καφέ και ένα νερό' },
    ],
  },
  {
    id: 'g07',
    emoji: '❓',
    after: 'u06',
    title: { en: 'Questions and "not"', pl: 'Pytania i przeczenie' },
    body: `
<p><b>Negation:</b> put <b class="say">δεν</b> before the verb, like Polish <i>nie</i>: <b class="say">Δεν καταλαβαίνω.</b> — <i>Nie rozumiem.</i></p>
<p>Double negatives are normal, as in Polish: <b class="say">Δεν θέλω τίποτα.</b> — <i>Nic nie chcę.</i> · <b class="say">Δεν πάω ποτέ.</b> — <i>Nigdy nie chodzę.</i></p>
<p><b>Yes/no questions:</b> just raise your voice at the end. Word order doesn't change: <b class="say">Μιλάς ελληνικά;</b> — Do you speak Greek?</p>
<p><b>The Greek question mark is ;</b> — it looks like an English semicolon! <b class="say">Τι κάνεις;</b></p>
<table>
<tr><td><b class="say">τι;</b> what?</td><td><b class="say">ποιος / ποια / ποιο;</b> who? which?</td></tr>
<tr><td><b class="say">πού;</b> where?</td><td><b class="say">πότε;</b> when?</td></tr>
<tr><td><b class="say">πώς;</b> how?</td><td><b class="say">γιατί;</b> why?</td></tr>
<tr><td><b class="say">πόσο;</b> how much?</td><td><b class="say">πόσα / πόσοι;</b> how many?</td></tr>
</table>
<div class="callout pl">🇵🇱 The stress changes meaning: <b class="say">πού;</b> where? vs <b class="say">που</b> that/which; <b class="say">πότε;</b> when? vs <b class="say">ποτέ</b> never; <b class="say">πώς;</b> how? vs <b class="say">πως</b> that. The little accent matters!</div>
<div class="callout pl">🇵🇱 <b class="say">γιατί</b> means both <i>dlaczego</i> and <i>bo</i>: <b class="say">— Γιατί; — Γιατί είμαι κουρασμένη.</b></div>`,
    exercises: [
      { type: 'cloze', el: '{Δεν} μιλάω γερμανικά.', en: "I don't speak German.", pl: 'Nie mówię po niemiecku.', hint: 'not' },
      { type: 'cloze', el: 'Δεν θέλω {τίποτα}, ευχαριστώ.', en: "I don't want anything, thanks.", pl: 'Nic nie chcę, dziękuję.', hint: 'nothing' },
      { type: 'cloze', el: '{Πού} είναι η τουαλέτα;', en: 'Where is the toilet?', pl: 'Gdzie jest toaleta?', hint: 'where?' },
      { type: 'cloze', el: '{Πότε} έρχεσαι;', en: 'When are you coming?', pl: 'Kiedy przyjeżdżasz?', hint: 'when?' },
      { type: 'cloze', el: '{Γιατί} δεν τρως;', en: "Why aren't you eating?", pl: 'Dlaczego nie jesz?', hint: 'why?' },
      { type: 'mc', q: '"never"', options: ['ποτέ', 'πότε'], answer: 'ποτέ' },
      { type: 'mc', q: '___ είναι αυτός; (Who)', options: ['Ποιος', 'Τι', 'Πού'], answer: 'Ποιος' },
      { type: 'type', en: "I don't understand.", pl: 'Nie rozumiem.', answer: 'Δεν καταλαβαίνω' },
    ],
  },
  {
    id: 'g08',
    emoji: '🗣️',
    after: 'u07',
    title: { en: 'Verbs in -άω and -ώ: μιλάω, μπορώ', pl: 'Czasowniki na -άω i -ώ: μιλάω, μπορώ' },
    body: `
<p>Verbs with the stress on the ending follow two patterns:</p>
<table>
<tr><th></th><th>μιλάω (speak)</th><th>μπορώ (can)</th></tr>
<tr><td>εγώ</td><td><b class="say">μιλάω</b> / μιλώ</td><td><b class="say">μπορώ</b></td></tr>
<tr><td>εσύ</td><td><b class="say">μιλάς</b></td><td><b class="say">μπορείς</b></td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say">μιλάει</b> / μιλά</td><td><b class="say">μπορεί</b></td></tr>
<tr><td>εμείς</td><td><b class="say">μιλάμε</b> / μιλούμε</td><td><b class="say">μπορούμε</b></td></tr>
<tr><td>εσείς</td><td><b class="say">μιλάτε</b></td><td><b class="say">μπορείτε</b></td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say">μιλάνε</b> / μιλούν</td><td><b class="say">μπορούν</b></td></tr>
</table>
<p>Like <b class="say">μιλάω</b>: <b class="say">αγαπάω</b>, <b class="say">ρωτάω</b>, <b class="say">ξεχνάω</b>, <b class="say">πεινάω</b>, <b class="say">περπατάω</b>, <b class="say">ξυπνάω</b>.<br>
Like <b class="say">μπορώ</b>: <b class="say">ζω</b>, <b class="say">οδηγώ</b>, <b class="say">τηλεφωνώ</b>, <b class="say">προτιμώ</b>, <b class="say">συμφωνώ</b>.</p>
<p>Many -άω verbs have a shorter -ώ form too (μιλώ, αγαπώ). Both are correct; the long one is more spoken.</p>
<div class="callout pl">🇵🇱 <b class="say">Σ' αγαπάω.</b> — <i>Kocham cię.</i> The pronoun goes <b>before</b> the verb in Greek: σε (you) + αγαπάω.</div>`,
    exercises: [
      { type: 'cloze', el: '{Μιλάς} πολωνικά;', en: 'Do you speak Polish?', pl: 'Mówisz po polsku?', hint: 'μιλάω → you' },
      { type: 'cloze', el: 'Δεν {μπορώ} να έρθω.', en: "I can't come.", pl: 'Nie mogę przyjść.', hint: 'I can' },
      { type: 'cloze', el: '{Μπορείτε} να μιλάτε πιο αργά;', en: 'Can you speak more slowly?', pl: 'Czy może pan mówić wolniej?', hint: 'polite you can' },
      { type: 'cloze', el: 'Η Άννα {μιλάει} τρεις γλώσσες.', en: 'Anna speaks three languages.', pl: 'Anna mówi trzema językami.', hint: 'μιλάω → she' },
      { type: 'cloze', el: 'Εμείς {ζούμε} στην Αθήνα.', en: 'We live in Athens.', pl: 'Mieszkamy w Atenach.', hint: 'ζω → we' },
      { type: 'mc', q: 'Αυτοί ___ πολύ. (μιλάω)', options: ['μιλάνε', 'μιλάμε', 'μιλάει'], answer: 'μιλάνε' },
      { type: 'mc', q: 'Εσύ ___ να οδηγείς; (μπορώ)', options: ['μπορείς', 'μπορεί', 'μπορώ'], answer: 'μπορείς' },
      { type: 'type', en: 'I love you.', pl: 'Kocham cię.', answer: "Σ' αγαπάω / σ' αγαπώ / σε αγαπάω / σε αγαπώ" },
    ],
  },
  {
    id: 'g09',
    emoji: '📍',
    after: 'u09',
    title: { en: 'στο, στη, στον: to, in, at', pl: 'στο, στη, στον: do, w, na' },
    body: `
<p><b class="say">σε</b> means "to", "in", "at" and "on" — and merges with the article:</p>
<table>
<tr><td>σε + τον</td><td><b class="say">στον</b></td><td><b class="say">στον σταθμό</b> — to / at the station</td></tr>
<tr><td>σε + την</td><td><b class="say">στην / στη</b></td><td><b class="say">στην Αθήνα</b> — to / in Athens</td></tr>
<tr><td>σε + το</td><td><b class="say">στο</b></td><td><b class="say">στο σπίτι</b> — home / at home</td></tr>
<tr><td>σε + τους / τις / τα</td><td><b class="say">στους, στις, στα</b></td><td><b class="say">στα νησιά</b> — to / on the islands</td></tr>
</table>
<p>The same word answers <i>gdzie?</i> and <i>dokąd?</i>: <b class="say">Είμαι στο σπίτι.</b> (I'm at home) · <b class="say">Πάω στο σπίτι.</b> (I'm going home).</p>
<h3>Time</h3>
<ul>
<li>At an hour: <b class="say">στις πέντε</b> (at five), <b class="say">στη μία</b> (at one)</li>
<li>On a day: just the accusative, no σε: <b class="say">τη Δευτέρα</b> (on Monday), <b class="say">το Σάββατο</b></li>
<li>In a month: <b class="say">τον Μάιο</b> (in May)</li>
</ul>
<div class="callout pl">🇵🇱 Polish needs <i>do, w, na, nad</i>… Greek just says <b class="say">σε</b>: <b class="say">στη θάλασσα</b> = <i>nad morze / nad morzem</i>, <b class="say">στο τραπέζι</b> = <i>na stole</i>, <b class="say">στην Κρήτη</b> = <i>na Kretę / na Krecie</i>.</div>`,
    exercises: [
      { type: 'cloze', el: 'Μένω {στην} Αθήνα.', en: 'I live in Athens.', pl: 'Mieszkam w Atenach.', hint: 'σε + την' },
      { type: 'cloze', el: 'Πάμε {στο} μουσείο;', en: 'Shall we go to the museum?', pl: 'Idziemy do muzeum?', hint: 'σε + το' },
      { type: 'cloze', el: 'Σε περιμένω {στον} σταθμό.', en: "I'll wait for you at the station.", pl: 'Czekam na ciebie na dworcu.', hint: 'σε + τον' },
      { type: 'cloze', el: 'Το μάθημα αρχίζει {στις} έξι.', en: 'The lesson starts at six.', pl: 'Lekcja zaczyna się o szóstej.', hint: 'at (hour)' },
      { type: 'cloze', el: 'Το καλοκαίρι πάμε {στα} νησιά.', en: 'In summer we go to the islands.', pl: 'Latem jeździmy na wyspy.', hint: 'σε + τα' },
      { type: 'mc', q: 'On Monday', options: ['τη Δευτέρα', 'στη Δευτέρα', 'η Δευτέρα'], answer: 'τη Δευτέρα' },
      { type: 'mc', q: 'Τα κλειδιά είναι ___ τραπέζι.', options: ['στο', 'στη', 'στον'], answer: 'στο' },
      { type: 'type', en: "I'm at home.", pl: 'Jestem w domu.', answer: 'Είμαι στο σπίτι / είμαι σπίτι' },
    ],
  },
  {
    id: 'g10',
    emoji: '🎨',
    after: 'u10',
    title: { en: 'Adjectives agree: καλός, καλή, καλό', pl: 'Przymiotniki się zgadzają: καλός, καλή, καλό' },
    body: `
<p>Adjectives match the noun's gender and number, as in Polish, and usually come <b>before</b> it:</p>
<table>
<tr><th></th><th>m</th><th>f</th><th>n</th></tr>
<tr><td>singular</td><td><b class="say">καλός</b> φίλος</td><td><b class="say">καλή</b> μέρα</td><td><b class="say">καλό</b> παιδί</td></tr>
<tr><td>plural</td><td><b class="say">καλοί</b> φίλοι</td><td><b class="say">καλές</b> μέρες</td><td><b class="say">καλά</b> παιδιά</td></tr>
</table>
<p>Some adjectives take <b>-α</b> in the feminine (after a vowel, and some others): <b class="say">ωραίος → ωραία</b>, <b class="say">νέος → νέα</b>, <b class="say">παλιός → παλιά</b>, <b class="say">καινούργιος → καινούργια</b>.</p>
<p>Colours borrowed from other languages never change: <b class="say">μπλε</b>, <b class="say">γκρι</b>, <b class="say">ροζ</b>, <b class="say">καφέ</b>.</p>
<p>Languages are neuter plural, so: <b class="say">Τα ελληνικά είναι δύσκολα.</b></p>
<div class="callout pl">🇵🇱 You already do this: <i>dobry / dobra / dobre</i> = <b class="say">καλός / καλή / καλό</b>. The difference: Greek usually keeps the article too: <b class="say">το καινούργιο σπίτι</b> = <i>nowy dom</i>.</div>`,
    exercises: [
      { type: 'cloze', el: 'Η Σαντορίνη είναι πολύ {όμορφη}.', en: 'Santorini is very beautiful.', pl: 'Santoryn jest bardzo piękny.', hint: 'όμορφος → f' },
      { type: 'cloze', el: 'Έχω ένα {καινούργιο} κινητό.', en: 'I have a new mobile.', pl: 'Mam nową komórkę.', hint: 'καινούργιος → n' },
      { type: 'cloze', el: 'Οι ντομάτες είναι {φτηνές}.', en: 'The tomatoes are cheap.', pl: 'Pomidory są tanie.', hint: 'φτηνός → f plural' },
      { type: 'cloze', el: 'Τι {ωραία} μέρα!', en: 'What a lovely day!', pl: 'Co za piękny dzień!', hint: 'ωραίος → f' },
      { type: 'cloze', el: 'Τα ελληνικά δεν είναι {εύκολα}.', en: "Greek isn't easy.", pl: 'Grecki nie jest łatwy.', hint: 'εύκολος → n plural' },
      { type: 'mc', q: 'ένας ___ φίλος (good)', options: ['καλός', 'καλή', 'καλό'], answer: 'καλός' },
      { type: 'mc', q: 'μια ___ θάλασσα (blue)', options: ['μπλε', 'μπλέ', 'μπλη'], answer: 'μπλε' },
      { type: 'type', en: 'The house is big.', pl: 'Dom jest duży.', answer: 'Το σπίτι είναι μεγάλο' },
    ],
  },
  {
    id: 'g11',
    emoji: '🫶',
    after: 'u11',
    title: { en: 'My, your, his: ο φίλος μου', pl: 'Mój, twój, jego: ο φίλος μου' },
    body: `
<p>"My", "your" etc. are short words that come <b>after</b> the noun, which keeps its article:</p>
<table>
<tr><td><b class="say">ο φίλος μου</b></td><td>my friend</td></tr>
<tr><td><b class="say">ο φίλος σου</b></td><td>your friend</td></tr>
<tr><td><b class="say">ο φίλος του / της</b></td><td>his / her friend</td></tr>
<tr><td><b class="say">ο φίλος μας</b></td><td>our friend</td></tr>
<tr><td><b class="say">ο φίλος σας</b></td><td>your friend (plural / polite)</td></tr>
<tr><td><b class="say">ο φίλος τους</b></td><td>their friend</td></tr>
</table>
<p>They never change for gender: <b class="say">η μητέρα μου</b>, <b class="say">το σπίτι μου</b>, <b class="say">οι γονείς μου</b>.</p>
<p>If the noun is stressed on the third syllable from the end, it gets a second accent: <b class="say">το όνομά μου</b>, <b class="say">ο συνάδελφός μου</b>.</p>
<p>With an adjective, the possessive can go after it: <b class="say">ο καλός μου φίλος</b> — my good friend.</p>
<div class="callout pl">🇵🇱 Greek has no <i>swój</i>: <b class="say">Η Άννα αγαπάει τη μητέρα της.</b> = <i>Anna kocha swoją mamę</i> (or "her mum" — context decides).</div>`,
    exercises: [
      { type: 'cloze', el: 'Η μητέρα {μου} είναι από την Κρήτη.', en: 'My mother is from Crete.', pl: 'Moja mama jest z Krety.', hint: 'my' },
      { type: 'cloze', el: 'Πού είναι το κινητό {σου};', en: 'Where is your phone?', pl: 'Gdzie jest twój telefon?', hint: 'your' },
      { type: 'cloze', el: 'Ο Νίκος και η γυναίκα {του}.', en: 'Nikos and his wife.', pl: 'Nikos i jego żona.', hint: 'his' },
      { type: 'cloze', el: 'Η Μαρία ζει με τους γονείς {της}.', en: 'Maria lives with her parents.', pl: 'Maria mieszka ze swoimi rodzicami.', hint: 'her' },
      { type: 'cloze', el: 'Αυτό είναι το σπίτι {μας}.', en: 'This is our house.', pl: 'To jest nasz dom.', hint: 'our' },
      { type: 'mc', q: '"their children"', options: ['τα παιδιά τους', 'τους παιδιά', 'τα παιδιά του'], answer: 'τα παιδιά τους' },
      { type: 'mc', q: '"my friends"', options: ['οι φίλοι μου', 'μου φίλοι', 'οι μου φίλοι'], answer: 'οι φίλοι μου' },
      { type: 'type', en: 'my brother', pl: 'mój brat', answer: 'ο αδερφός μου / ο αδελφός μου / αδερφός μου' },
    ],
  },
  {
    id: 'g12',
    emoji: '🕐',
    after: 'u12',
    title: { en: 'Numbers with gender & telling the time', pl: 'Liczebniki z rodzajem i godziny' },
    body: `
<p>Four numbers change with the gender of the noun:</p>
<table>
<tr><th></th><th>m</th><th>f</th><th>n</th></tr>
<tr><td>1</td><td><b class="say">ένας</b></td><td><b class="say">μία</b></td><td><b class="say">ένα</b></td></tr>
<tr><td>3</td><td colspan="2"><b class="say">τρεις</b> άντρες / γυναίκες</td><td><b class="say">τρία</b> παιδιά</td></tr>
<tr><td>4</td><td colspan="2"><b class="say">τέσσερις</b></td><td><b class="say">τέσσερα</b></td></tr>
</table>
<p>Also 13, 14, 23, 24… and the hundreds: <b class="say">διακόσιοι / διακόσιες / διακόσια</b>. All the other numbers never change.</p>
<h3>What time is it? Τι ώρα είναι;</h3>
<p>Hours are feminine (η ώρα), so: <b class="say">Είναι μία.</b> (1:00) · <b class="say">Είναι τρεις.</b> · <b class="say">Είναι τέσσερις.</b></p>
<ul>
<li><b class="say">δύο και δέκα</b> — 2:10 (two and ten)</li>
<li><b class="say">δύο και τέταρτο</b> — 2:15 · <b class="say">δύο και μισή</b> — 2:30</li>
<li><b class="say">τρεις παρά τέταρτο</b> — 2:45 (three minus a quarter)</li>
<li><b class="say">τρεις παρά πέντε</b> — 2:55</li>
</ul>
<div class="callout pl">🇵🇱 Greek says "two and a half" = 2:30, unlike Polish <i>wpół do trzeciej</i>. Careful!</div>`,
    exercises: [
      { type: 'mc', q: '3 women: ___ γυναίκες', options: ['τρεις', 'τρία'], answer: 'τρεις' },
      { type: 'mc', q: '3 children: ___ παιδιά', options: ['τρεις', 'τρία'], answer: 'τρία' },
      { type: 'mc', q: '2:30', options: ['δύο και μισή', 'τρεις και μισή', 'δύο παρά μισή'], answer: 'δύο και μισή' },
      { type: 'mc', q: '4:45', options: ['πέντε παρά τέταρτο', 'τέσσερις και τέταρτο', 'τέσσερις παρά τέταρτο'], answer: 'πέντε παρά τέταρτο' },
      { type: 'cloze', el: 'Έχω {τέσσερα} βιβλία για σένα.', en: 'I have four books for you.', pl: 'Mam dla ciebie cztery książki.', hint: '4 (n)' },
      { type: 'cloze', el: 'Το τρένο φεύγει στις {τρεις}.', en: 'The train leaves at three.', pl: 'Pociąg odjeżdża o trzeciej.', hint: '3 (hours are f)' },
      { type: 'cloze', el: 'Έχω {μία} αδερφή.', en: 'I have one sister.', pl: 'Mam jedną siostrę.', hint: '1 (f)' },
      { type: 'type', en: 'What time is it?', pl: 'Która godzina?', answer: 'Τι ώρα είναι' },
    ],
  },
  {
    id: 'g13',
    emoji: '👍',
    after: 'u13',
    title: { en: 'μου αρέσει: I like', pl: 'μου αρέσει: podoba mi się' },
    body: `
<p>"I like" works exactly like Polish <i>podoba mi się</i>: the thing you like is the subject, and the person is "to me":</p>
<ul>
<li><b class="say">Μου αρέσει η Ελλάδα.</b> — <i>Podoba mi się Grecja.</i> (one thing → αρέσει)</li>
<li><b class="say">Μου αρέσουν τα νησιά.</b> — <i>Podobają mi się wyspy.</i> (plural → αρέσουν)</li>
<li><b class="say">Μου αρέσει να ταξιδεύω.</b> — I like travelling. (verb → αρέσει να…)</li>
</ul>
<table>
<tr><td><b class="say">μου αρέσει</b></td><td>I like</td><td><b class="say">μας αρέσει</b></td><td>we like</td></tr>
<tr><td><b class="say">σου αρέσει</b></td><td>you like</td><td><b class="say">σας αρέσει</b></td><td>you like (pl.)</td></tr>
<tr><td><b class="say">του / της αρέσει</b></td><td>he / she likes</td><td><b class="say">τους αρέσει</b></td><td>they like</td></tr>
</table>
<p>Negative: <b class="say">Δεν μου αρέσει.</b> Question: <b class="say">Σου αρέσει;</b></p>
<p>Other verbs work the same way: <b class="say">μου λείπει</b> (I miss — <i>brakuje mi</i>), <b class="say">μου φαίνεται</b> (it seems to me — <i>wydaje mi się</i>).</p>
<div class="callout pl">🇵🇱 Use the article with things in general: <b class="say">Μου αρέσει ο καφές.</b> = <i>Lubię kawę.</i></div>`,
    exercises: [
      { type: 'cloze', el: 'Μου {αρέσει} η θάλασσα.', en: 'I like the sea.', pl: 'Lubię morze.', hint: 'one thing' },
      { type: 'cloze', el: 'Μου {αρέσουν} τα σκυλιά.', en: 'I like dogs.', pl: 'Lubię psy.', hint: 'plural' },
      { type: 'cloze', el: '{Σου} αρέσει η ελληνική μουσική;', en: 'Do you like Greek music?', pl: 'Lubisz grecką muzykę?', hint: 'to you' },
      { type: 'cloze', el: 'Στην Άννα {της} αρέσει να μαγειρεύει.', en: 'Anna likes cooking.', pl: 'Anna lubi gotować.', hint: 'to her' },
      { type: 'cloze', el: 'Δεν {μου} αρέσει το κρύο.', en: "I don't like the cold.", pl: 'Nie lubię zimna.', hint: 'to me' },
      { type: 'mc', q: '"We like the islands."', options: ['Μας αρέσουν τα νησιά.', 'Μας αρέσει τα νησιά.', 'Αρέσουμε τα νησιά.'], answer: 'Μας αρέσουν τα νησιά.' },
      { type: 'mc', q: '"I miss you."', options: ['Μου λείπεις.', 'Σου λείπω.', 'Λείπω εσένα.'], answer: 'Μου λείπεις.' },
      { type: 'type', en: 'I like coffee.', pl: 'Lubię kawę.', answer: 'Μου αρέσει ο καφές' },
    ],
  },
  {
    id: 'g14',
    emoji: '🪞',
    after: 'u14',
    title: { en: 'Verbs in -ομαι: έρχομαι, σηκώνομαι', pl: 'Czasowniki na -ομαι: έρχομαι, σηκώνομαι' },
    body: `
<p>Some verbs end in <b>-ομαι</b> or <b>-άμαι</b>. Many of them match Polish verbs with <i>się</i>:</p>
<table>
<tr><th></th><th>σηκώνομαι (get up)</th><th>κοιμάμαι (sleep)</th></tr>
<tr><td>εγώ</td><td><b class="say">σηκώνομαι</b></td><td><b class="say">κοιμάμαι</b></td></tr>
<tr><td>εσύ</td><td><b class="say">σηκώνεσαι</b></td><td><b class="say">κοιμάσαι</b></td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say">σηκώνεται</b></td><td><b class="say">κοιμάται</b></td></tr>
<tr><td>εμείς</td><td><b class="say">σηκωνόμαστε</b></td><td><b class="say">κοιμόμαστε</b></td></tr>
<tr><td>εσείς</td><td><b class="say">σηκώνεστε</b></td><td><b class="say">κοιμάστε</b></td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say">σηκώνονται</b></td><td><b class="say">κοιμούνται</b></td></tr>
</table>
<p>Like σηκώνομαι: <b class="say">έρχομαι</b> (come), <b class="say">πλένομαι</b> (wash oneself), <b class="say">ντύνομαι</b> (get dressed), <b class="say">χρειάζομαι</b> (need), <b class="say">σκέφτομαι</b> (think), <b class="say">λέγομαι</b> (be called).<br>
Like κοιμάμαι: <b class="say">θυμάμαι</b> (remember), <b class="say">φοβάμαι</b> (be afraid).</p>
<p>The <b>εμείς</b> form moves the stress: <b class="say">ερχόμαστε</b>, <b class="say">σηκωνόμαστε</b>.</p>
<div class="callout pl">🇵🇱 <b class="say">πλένω</b> = <i>myć</i> (something), <b class="say">πλένομαι</b> = <i>myć się</i>. The ending plays the role of <i>się</i>. But not always: <b class="say">έρχομαι</b> = <i>przychodzę</i> (no <i>się</i>).</div>`,
    exercises: [
      { type: 'cloze', el: 'Τι ώρα {σηκώνεσαι};', en: 'What time do you get up?', pl: 'O której wstajesz?', hint: 'σηκώνομαι → you' },
      { type: 'cloze', el: 'Ο Νίκος {έρχεται} αύριο.', en: 'Nikos is coming tomorrow.', pl: 'Nikos przyjeżdża jutro.', hint: 'έρχομαι → he' },
      { type: 'cloze', el: 'Δεν {θυμάμαι} το όνομά του.', en: "I don't remember his name.", pl: 'Nie pamiętam, jak ma na imię.', hint: 'I remember' },
      { type: 'cloze', el: 'Πού {κοιμάστε};', en: 'Where are you (pl.) sleeping?', pl: 'Gdzie śpicie?', hint: 'κοιμάμαι → you (pl.)' },
      { type: 'cloze', el: 'Εμείς {ερχόμαστε} με το λεωφορείο.', en: "We're coming by bus.", pl: 'Przyjeżdżamy autobusem.', hint: 'έρχομαι → we' },
      { type: 'mc', q: 'Τα παιδιά ___ στις εννιά. (κοιμάμαι)', options: ['κοιμούνται', 'κοιμάται', 'κοιμόμαστε'], answer: 'κοιμούνται' },
      { type: 'mc', q: "\"What's it called in Greek?\"", options: ['Πώς λέγεται στα ελληνικά;', 'Πώς λέει στα ελληνικά;', 'Τι λέγομαι στα ελληνικά;'], answer: 'Πώς λέγεται στα ελληνικά;' },
      { type: 'type', en: 'I need help.', pl: 'Potrzebuję pomocy.', answer: 'Χρειάζομαι βοήθεια' },
    ],
  },
  {
    id: 'g15',
    emoji: '🔮',
    after: 'u15',
    title: { en: 'The future: θα + verb', pl: 'Czas przyszły: θα + czasownik' },
    body: `
<p>The future is <b class="say">θα</b> + a verb. Most verbs have <b>two stems</b>, just like Polish aspect:</p>
<table>
<tr><th></th><th>ongoing (niedokonany)</th><th>one-off (dokonany)</th></tr>
<tr><td>write</td><td><b class="say">γράφω</b> — piszę</td><td><b class="say">θα γράψω</b> — napiszę</td></tr>
<tr><td>buy</td><td><b class="say">αγοράζω</b> — kupuję</td><td><b class="say">θα αγοράσω</b> — kupię</td></tr>
<tr><td>help</td><td><b class="say">βοηθάω</b> — pomagam</td><td><b class="say">θα βοηθήσω</b> — pomogę</td></tr>
</table>
<p>For a single action in the future (the usual case), use <b>θα + the one-off stem</b> with present endings: <b class="say">θα γράψω, θα γράψεις, θα γράψει, θα γράψουμε, θα γράψετε, θα γράψουν</b>.</p>
<h3>How the one-off stem is formed</h3>
<ul>
<li>-φω, -πω, -βω, -ευω → <b>-ψω</b>: γράφω → γράψω, δουλεύω → δουλέψω</li>
<li>-ζω, -νω, -ω after vowel → <b>-σω</b>: αγοράζω → αγοράσω, πληρώνω → πληρώσω</li>
<li>-κω, -χω, -γω → <b>-ξω</b>: ανοίγω → ανοίξω, ψάχνω → ψάξω</li>
<li>-άω / -ώ → <b>-ήσω</b>: μιλάω → μιλήσω, τηλεφωνώ → τηλεφωνήσω</li>
</ul>
<p>The most common verbs are irregular — learn them as pairs: <b class="say">πάω → θα πάω</b>, <b class="say">έρχομαι → θα έρθω</b>, <b class="say">βλέπω → θα δω</b>, <b class="say">λέω → θα πω</b>, <b class="say">τρώω → θα φάω</b>, <b class="say">πίνω → θα πιω</b>, <b class="say">βρίσκω → θα βρω</b>, <b class="say">παίρνω → θα πάρω</b>.</p>
<p>The one-off stem is the same one you use after <b class="say">να</b>: <b class="say">θέλω να γράψω</b>.</p>
<div class="callout pl">🇵🇱 This is the Polish distinction <i>napiszę / będę pisać</i>. Greek learners struggle with it — you won't! The ongoing future <b class="say">θα γράφω</b> = <i>będę pisać</i> comes later.</div>`,
    exercises: [
      { type: 'cloze', el: 'Αύριο θα {γράψω} το ιμέιλ.', en: "Tomorrow I'll write the email.", pl: 'Jutro napiszę maila.', hint: 'γράφω → one-off' },
      { type: 'cloze', el: 'Θα σε {δω} αύριο.', en: "I'll see you tomorrow.", pl: 'Zobaczymy się jutro.', hint: 'βλέπω → one-off' },
      { type: 'cloze', el: 'Πότε θα {έρθεις};', en: 'When will you come?', pl: 'Kiedy przyjedziesz?', hint: 'έρχομαι → one-off, you' },
      { type: 'cloze', el: 'Θα {αγοράσουμε} ένα αυτοκίνητο.', en: "We'll buy a car.", pl: 'Kupimy samochód.', hint: 'αγοράζω → we' },
      { type: 'cloze', el: 'Τι θα {φάτε};', en: 'What will you have (to eat)?', pl: 'Co zjecie?', hint: 'τρώω → polite you' },
      { type: 'mc', q: 'θα ___ (I will pay)', options: ['πληρώσω', 'πληρώνω', 'πληρώξω'], answer: 'πληρώσω' },
      { type: 'mc', q: 'θα ___ (I will say)', options: ['πω', 'λέω', 'λέξω'], answer: 'πω' },
      { type: 'type', en: "I'll call you.", pl: 'Zadzwonię do ciebie.', answer: 'Θα σου τηλεφωνήσω / θα σε πάρω τηλέφωνο / θα σε πάρω' },
    ],
  },

  // ---------------------------------------------------------------- A2
  {
    id: 'g16',
    emoji: '🔀',
    after: 'u16',
    title: { en: 'Aspect: γράφω or γράψω?', pl: 'Aspekt: γράφω czy γράψω?' },
    body: `
<p>Every Greek verb comes in two flavours — exactly like Polish <i>pisać / napisać</i>:</p>
<ul>
<li><b>ongoing / repeated</b> (niedokonany): <b class="say">γράφω</b></li>
<li><b>one-off / completed</b> (dokonany): <b class="say">γράψω</b></li>
</ul>
<p>After <b class="say">θα</b> and <b class="say">να</b> you choose:</p>
<table>
<tr><td><b class="say">θα γράψω ένα γράμμα</b></td><td>napiszę list (once)</td></tr>
<tr><td><b class="say">θα γράφω κάθε μέρα</b></td><td>będę pisać codziennie</td></tr>
<tr><td><b class="say">θέλω να σου πω κάτι</b></td><td>chcę ci coś powiedzieć</td></tr>
<tr><td><b class="say">μου αρέσει να λέω ιστορίες</b></td><td>lubię opowiadać historie</td></tr>
</table>
<p>Rule of thumb: one event → one-off stem. Habit, duration, "every day", "always", or an action in progress → ongoing stem.</p>
<p>Verbs like <b class="say">μου αρέσει να</b>, <b class="say">αρχίζω να</b>, <b class="say">σταματάω να</b> usually take the ongoing stem: <b class="say">Αρχίζω να καταλαβαίνω!</b> — I'm starting to understand!</p>
<div class="callout pl">🇵🇱 Your Polish instinct works here almost perfectly. Ask yourself: would I say <i>pisać</i> or <i>napisać</i>? Then choose γράφω or γράψω.</div>`,
    exercises: [
      { type: 'mc', q: 'Θα σου ___ αύριο. (I will call you — once)', options: ['τηλεφωνήσω', 'τηλεφωνώ'], answer: 'τηλεφωνήσω' },
      { type: 'mc', q: 'Από τον Σεπτέμβριο θα ___ κάθε μέρα. (I will work)', options: ['δουλεύω', 'δουλέψω'], answer: 'δουλεύω' },
      { type: 'mc', q: 'Μου αρέσει να ___ βιβλία. (read)', options: ['διαβάζω', 'διαβάσω'], answer: 'διαβάζω' },
      { type: 'mc', q: 'Θέλω να ___ αυτό το βιβλίο. (read — finish it)', options: ['διαβάσω', 'διαβάζω'], answer: 'διαβάσω' },
      { type: 'cloze', el: 'Μπορείς να με {βοηθήσεις} λίγο;', en: 'Can you help me a little?', pl: 'Możesz mi trochę pomóc?', hint: 'βοηθάω — once' },
      { type: 'cloze', el: 'Αρχίζω να {καταλαβαίνω} τα ελληνικά!', en: "I'm starting to understand Greek!", pl: 'Zaczynam rozumieć po grecku!', hint: 'ongoing' },
      { type: 'cloze', el: 'Πρέπει να {πληρώσουμε} τον λογαριασμό.', en: 'We have to pay the bill.', pl: 'Musimy zapłacić rachunek.', hint: 'πληρώνω — once, we' },
      { type: 'type', en: "I'll buy bread.", pl: 'Kupię chleb.', answer: 'Θα αγοράσω ψωμί / θα πάρω ψωμί' },
    ],
  },
  {
    id: 'g17',
    emoji: '👉',
    after: 'u17',
    title: { en: 'Me, you, him: με, σε, τον', pl: 'Mnie, cię, go: με, σε, τον' },
    body: `
<p>Short object pronouns go <b>before the verb</b>:</p>
<table>
<tr><th></th><th>direct (kogo? co?)</th><th>indirect (komu?)</th></tr>
<tr><td>me</td><td><b class="say">με</b> βλέπει</td><td><b class="say">μου</b> δίνει</td></tr>
<tr><td>you</td><td><b class="say">σε</b> βλέπει</td><td><b class="say">σου</b> δίνει</td></tr>
<tr><td>him / her / it</td><td><b class="say">τον / την / το</b></td><td><b class="say">του / της</b></td></tr>
<tr><td>us</td><td><b class="say">μας</b></td><td><b class="say">μας</b></td></tr>
<tr><td>you (pl.)</td><td><b class="say">σας</b></td><td><b class="say">σας</b></td></tr>
<tr><td>them</td><td><b class="say">τους / τις / τα</b></td><td><b class="say">τους</b></td></tr>
</table>
<ul>
<li><b class="say">Σε αγαπάω.</b> — I love you.</li>
<li><b class="say">Το θέλω.</b> — I want it.</li>
<li><b class="say">Μου δίνεις το αλάτι;</b> — Will you give me the salt?</li>
<li>Both together, indirect first: <b class="say">Μου το δίνεις;</b> — Will you give it to me?</li>
</ul>
<p>With commands they go <b>after</b>: <b class="say">Δώσε μου το!</b> — Give it to me! · <b class="say">Πες μου!</b> — Tell me!</p>
<div class="callout pl">🇵🇱 Same idea as Polish <i>mnie, cię, go / mi, ci, mu</i>. Watch the genders: "it" depends on the noun: <b class="say">Το κλειδί; Το έχω.</b> but <b class="say">Η τσάντα; Την έχω.</b></div>`,
    exercises: [
      { type: 'cloze', el: '{Σε} περιμένω στο καφέ.', en: "I'm waiting for you at the café.", pl: 'Czekam na ciebie w kawiarni.', hint: 'you (direct)' },
      { type: 'cloze', el: 'Μπορείς να {με} βοηθήσεις;', en: 'Can you help me?', pl: 'Możesz mi pomóc?', hint: 'me (direct in Greek)' },
      { type: 'cloze', el: '{Μου} δίνεις το νερό;', en: 'Will you give me the water?', pl: 'Podasz mi wodę?', hint: 'to me' },
      { type: 'cloze', el: 'Η τσάντα; Δεν {την} βρίσκω!', en: "The bag? I can't find it!", pl: 'Torebka? Nie mogę jej znaleźć!', hint: 'it (η τσάντα)' },
      { type: 'cloze', el: 'Πες {μου} την αλήθεια.', en: 'Tell me the truth.', pl: 'Powiedz mi prawdę.', hint: 'to me, after a command' },
      { type: 'mc', q: 'Ο Νίκος; ___ ξέρω καλά.', options: ['Τον', 'Την', 'Του'], answer: 'Τον' },
      { type: 'mc', q: "\"I'll send it to you.\"", options: ['Θα σου το στείλω.', 'Θα το σου στείλω.', 'Θα στείλω σου το.'], answer: 'Θα σου το στείλω.' },
      { type: 'type', en: 'I want it. (το βιβλίο)', pl: 'Chcę ją. (książkę: το βιβλίο)', answer: 'Το θέλω' },
    ],
  },
  {
    id: 'g18',
    emoji: '🔑',
    after: 'u18',
    title: { en: "Whose? The genitive: του Νίκου", pl: 'Czyj? Dopełniacz: του Νίκου' },
    body: `
<p>Greek has a <b>genitive</b> for "of" and possession. It comes <b>after</b> the noun:</p>
<ul>
<li><b class="say">το σπίτι του Νίκου</b> — Nikos's house (dom Nikosa)</li>
<li><b class="say">η μητέρα της Μαρίας</b> — Maria's mother (mama Marii)</li>
<li><b class="say">το κέντρο της πόλης</b> — the city centre</li>
</ul>
<table>
<tr><th></th><th>the → of the</th><th>example</th></tr>
<tr><td>m -ος</td><td>ο → <b>του</b>, -ος → <b>-ου</b></td><td><b class="say">ο φίλος → του φίλου</b></td></tr>
<tr><td>m -ας / -ης</td><td>ο → <b>του</b>, drop -ς</td><td><b class="say">ο πατέρας → του πατέρα</b></td></tr>
<tr><td>f -α / -η</td><td>η → <b>της</b>, add -ς</td><td><b class="say">η Μαρία → της Μαρίας</b>, <b class="say">η Ελένη → της Ελένης</b></td></tr>
<tr><td>n -ο</td><td>το → <b>του</b>, -ο → <b>-ου</b></td><td><b class="say">το παιδί → του παιδιού</b>, <b class="say">το βιβλίο → του βιβλίου</b></td></tr>
</table>
<p>Plural: <b class="say">των</b> + -ων: <b class="say">των φίλων</b>, <b class="say">των παιδιών</b>.</p>
<p>Spoken Greek often uses <b class="say">σε</b> + accusative instead of the genitive for "to": <b class="say">Το είπα στη Μαρία.</b> = I told Maria.</p>
<div class="callout pl">🇵🇱 This is your <i>dopełniacz</i>: <i>dom Nikosa</i> = <b class="say">το σπίτι του Νίκου</b>. The word order is even the same!</div>`,
    exercises: [
      { type: 'cloze', el: 'Αυτό είναι το αυτοκίνητο {του} Γιώργου.', en: "This is Giorgos's car.", pl: 'To jest samochód Jorgosa.', hint: 'of the (m)' },
      { type: 'cloze', el: 'Η αδερφή {της} Άννας μένει στο Λονδίνο.', en: "Anna's sister lives in London.", pl: 'Siostra Anny mieszka w Londynie.', hint: 'of the (f)' },
      { type: 'cloze', el: 'Μένω στο κέντρο της {πόλης}.', en: 'I live in the city centre.', pl: 'Mieszkam w centrum miasta.', hint: 'η πόλη → of' },
      { type: 'cloze', el: 'Πού είναι τα κλειδιά του {σπιτιού};', en: "Where are the house keys?", pl: 'Gdzie są klucze do domu?', hint: 'το σπίτι → of' },
      { type: 'mc', q: 'το όνομα ___ (of the friend, m)', options: ['του φίλου', 'της φίλου', 'του φίλος'], answer: 'του φίλου' },
      { type: 'mc', q: 'η πόρτα ___ (of the room — το δωμάτιο)', options: ['του δωματίου', 'της δωματίου', 'το δωμάτιο'], answer: 'του δωματίου' },
      { type: 'mc', q: 'τα παιχνίδια ___ (of the children)', options: ['των παιδιών', 'του παιδιά', 'τα παιδιά'], answer: 'των παιδιών' },
      { type: 'type', en: "Maria's house", pl: 'dom Marii', answer: 'το σπίτι της Μαρίας / σπίτι της Μαρίας' },
    ],
  },
  {
    id: 'g19',
    emoji: '⏪',
    after: 'u19',
    title: { en: 'The simple past: έγραψα', pl: 'Czas przeszły dokonany: έγραψα' },
    body: `
<p>The <b>aorist</b> is the everyday past for finished actions: <i>napisałam, kupiłam, zrobiłam</i>. It uses the <b>one-off stem</b> + past endings:</p>
<table>
<tr><th></th><th>γράφω → γραψ-</th><th>αγοράζω → αγορασ-</th><th>μιλάω → μιλησ-</th></tr>
<tr><td>εγώ</td><td><b class="say">έγραψα</b></td><td><b class="say">αγόρασα</b></td><td><b class="say">μίλησα</b></td></tr>
<tr><td>εσύ</td><td><b class="say">έγραψες</b></td><td><b class="say">αγόρασες</b></td><td><b class="say">μίλησες</b></td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say">έγραψε</b></td><td><b class="say">αγόρασε</b></td><td><b class="say">μίλησε</b></td></tr>
<tr><td>εμείς</td><td><b class="say">γράψαμε</b></td><td><b class="say">αγοράσαμε</b></td><td><b class="say">μιλήσαμε</b></td></tr>
<tr><td>εσείς</td><td><b class="say">γράψατε</b></td><td><b class="say">αγοράσατε</b></td><td><b class="say">μιλήσατε</b></td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say">έγραψαν</b></td><td><b class="say">αγόρασαν</b></td><td><b class="say">μίλησαν</b></td></tr>
</table>
<p>The stress rule: in the past, the stress goes <b>three syllables from the end</b>. If the word is too short for that, it gets an extra <b>έ-</b> at the front: γράψα → <b>έ</b>γραψα, but γράψαμε (already long enough).</p>
<div class="callout pl">🇵🇱 Greek past forms don't change for gender: <b class="say">έγραψα</b> = <i>napisałam</i> and <i>napisałem</i>. One less thing to worry about!</div>`,
    exercises: [
      { type: 'cloze', el: 'Χθες {αγόρασα} ένα φόρεμα.', en: 'Yesterday I bought a dress.', pl: 'Wczoraj kupiłam sukienkę.', hint: 'αγοράζω → I (past)' },
      { type: 'cloze', el: '{Μίλησες} με τη μαμά σου;', en: 'Did you talk to your mum?', pl: 'Rozmawiałaś z mamą?', hint: 'μιλάω → you (past)' },
      { type: 'cloze', el: 'Η Μαρία {έγραψε} ένα βιβλίο.', en: 'Maria wrote a book.', pl: 'Maria napisała książkę.', hint: 'γράφω → she (past)' },
      { type: 'cloze', el: 'Πέρσι {δουλέψαμε} πολύ.', en: 'Last year we worked a lot.', pl: 'W zeszłym roku dużo pracowaliśmy.', hint: 'δουλεύω → we (past)' },
      { type: 'cloze', el: 'Πού {πληρώσατε};', en: 'Where did you (pl.) pay?', pl: 'Gdzie zapłaciliście?', hint: 'πληρώνω → you pl. (past)' },
      { type: 'mc', q: 'Τελειώνω → (I finished)', options: ['τελείωσα', 'τελειώσα', 'έτελειωσα'], answer: 'τελείωσα' },
      { type: 'mc', q: 'Ανοίγω → (they opened)', options: ['άνοιξαν', 'ανοίξαν', 'άνοιγαν'], answer: 'άνοιξαν' },
      { type: 'type', en: 'I wrote a message.', pl: 'Napisałam wiadomość.', answer: 'Έγραψα ένα μήνυμα / έγραψα μήνυμα' },
    ],
  },
  {
    id: 'g20',
    emoji: '🌀',
    after: 'u20',
    title: { en: 'Irregular pasts: πήγα, ήρθα, είδα', pl: 'Nieregularne formy przeszłe: πήγα, ήρθα, είδα' },
    body: `
<p>The most common verbs have their own past forms. Learn them as a set — you'll use them every day:</p>
<table>
<tr><th>present</th><th>past (I)</th><th>meaning</th></tr>
<tr><td>είμαι</td><td><b class="say">ήμουν</b></td><td>I was</td></tr>
<tr><td>έχω</td><td><b class="say">είχα</b></td><td>I had</td></tr>
<tr><td>πάω</td><td><b class="say">πήγα</b></td><td>I went</td></tr>
<tr><td>έρχομαι</td><td><b class="say">ήρθα</b></td><td>I came</td></tr>
<tr><td>βλέπω</td><td><b class="say">είδα</b></td><td>I saw</td></tr>
<tr><td>λέω</td><td><b class="say">είπα</b></td><td>I said</td></tr>
<tr><td>τρώω</td><td><b class="say">έφαγα</b></td><td>I ate</td></tr>
<tr><td>πίνω</td><td><b class="say">ήπια</b></td><td>I drank</td></tr>
<tr><td>παίρνω</td><td><b class="say">πήρα</b></td><td>I took</td></tr>
<tr><td>βρίσκω</td><td><b class="say">βρήκα</b></td><td>I found</td></tr>
<tr><td>μπαίνω / βγαίνω</td><td><b class="say">μπήκα / βγήκα</b></td><td>I went in / out</td></tr>
<tr><td>φεύγω</td><td><b class="say">έφυγα</b></td><td>I left</td></tr>
</table>
<p><b class="say">είμαι</b> in the past: <b class="say">ήμουν, ήσουν, ήταν, ήμασταν, ήσασταν, ήταν</b>.</p>
<p>The others take the normal endings: <b class="say">πήγα, πήγες, πήγε, πήγαμε, πήγατε, πήγαν</b>. Note: <b class="say">είπα, είπες, είπε, είπαμε</b> keep the stress on εί-.</p>
<div class="callout pl">🇵🇱 Polish has irregular pairs too (<i>iść → poszłam</i>, <i>jeść → zjadłam</i>), so you know the drill: learn them by heart, in sentences.</div>`,
    exercises: [
      { type: 'cloze', el: 'Χθες {πήγα} στη θάλασσα.', en: 'Yesterday I went to the sea.', pl: 'Wczoraj pojechałam nad morze.', hint: 'πάω → I (past)' },
      { type: 'cloze', el: 'Πότε {ήρθες} στην Ελλάδα;', en: 'When did you come to Greece?', pl: 'Kiedy przyjechałaś do Grecji?', hint: 'έρχομαι → you (past)' },
      { type: 'cloze', el: '{Είδαμε} μια ωραία ταινία.', en: 'We saw a good film.', pl: 'Obejrzeliśmy dobry film.', hint: 'βλέπω → we (past)' },
      { type: 'cloze', el: 'Τι {είπε} ο γιατρός;', en: 'What did the doctor say?', pl: 'Co powiedział lekarz?', hint: 'λέω → he (past)' },
      { type: 'cloze', el: '{Ήμουν} πολύ κουρασμένη.', en: 'I was very tired.', pl: 'Byłam bardzo zmęczona.', hint: 'είμαι → I (past)' },
      { type: 'cloze', el: 'Τι {φάγατε} στην ταβέρνα;', en: 'What did you (pl.) eat at the taverna?', pl: 'Co jedliście w tawernie?', hint: 'τρώω → you pl. (past)' },
      { type: 'mc', q: 'βρίσκω → (I found)', options: ['βρήκα', 'βρίσκα', 'έβρισα'], answer: 'βρήκα' },
      { type: 'type', en: 'I drank a coffee.', pl: 'Wypiłam kawę.', answer: 'Ήπια έναν καφέ / ήπια ένα καφέ / ήπια καφέ' },
    ],
  },
  {
    id: 'g21',
    emoji: '🔁',
    after: 'u21',
    title: { en: 'The ongoing past: έγραφα', pl: 'Czas przeszły niedokonany: έγραφα' },
    body: `
<p>The <b>imperfect</b> uses the <b>ongoing stem</b> (from the present) + past endings. It's for habits, background and actions in progress — Polish <i>pisałam, chodziłam</i>:</p>
<table>
<tr><th></th><th>γράφω</th><th>μιλάω</th><th>έρχομαι</th></tr>
<tr><td>εγώ</td><td><b class="say">έγραφα</b></td><td><b class="say">μιλούσα</b></td><td><b class="say">ερχόμουν</b></td></tr>
<tr><td>εσύ</td><td><b class="say">έγραφες</b></td><td><b class="say">μιλούσες</b></td><td><b class="say">ερχόσουν</b></td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say">έγραφε</b></td><td><b class="say">μιλούσε</b></td><td><b class="say">ερχόταν</b></td></tr>
<tr><td>εμείς</td><td><b class="say">γράφαμε</b></td><td><b class="say">μιλούσαμε</b></td><td><b class="say">ερχόμασταν</b></td></tr>
<tr><td>εσείς</td><td><b class="say">γράφατε</b></td><td><b class="say">μιλούσατε</b></td><td><b class="say">ερχόσασταν</b></td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say">έγραφαν</b></td><td><b class="say">μιλούσαν</b></td><td><b class="say">έρχονταν</b></td></tr>
</table>
<ul>
<li><b class="say">Όταν ήμουν μικρή, πήγαινα στη θάλασσα κάθε μέρα.</b> — When I was little, I went to the sea every day. (habit)</li>
<li><b class="say">Διάβαζα όταν χτύπησε το τηλέφωνο.</b> — I was reading when the phone rang. (background + event)</li>
</ul>
<p>Compare: <b class="say">διάβασα το βιβλίο</b> (przeczytałam) vs <b class="say">διάβαζα το βιβλίο</b> (czytałam).</p>
<div class="callout pl">🇵🇱 Exactly the Polish <i>czytałam / przeczytałam</i>. If you'd say the imperfective in Polish, use έγραφα; if perfective, έγραψα.</div>`,
    exercises: [
      { type: 'mc', q: 'Όταν ήμουν παιδί, ___ πολύ. (I read — habit)', options: ['διάβαζα', 'διάβασα'], answer: 'διάβαζα' },
      { type: 'mc', q: 'Χθες ___ όλο το βιβλίο. (I read — finished)', options: ['διάβασα', 'διάβαζα'], answer: 'διάβασα' },
      { type: 'mc', q: '___ τηλεόραση όταν ήρθε ο Νίκος. (I was watching)', options: ['Έβλεπα', 'Είδα'], answer: 'Έβλεπα' },
      { type: 'cloze', el: 'Παλιά {δούλευα} σε ένα εστιατόριο.', en: 'I used to work in a restaurant.', pl: 'Kiedyś pracowałam w restauracji.', hint: 'δουλεύω, ongoing past' },
      { type: 'cloze', el: 'Τι {έκανες} όταν σε πήρα τηλέφωνο;', en: 'What were you doing when I called you?', pl: 'Co robiłaś, kiedy do ciebie zadzwoniłam?', hint: 'κάνω, ongoing past, you' },
      { type: 'cloze', el: 'Κάθε καλοκαίρι {πηγαίναμε} στην Κρήτη.', en: 'Every summer we used to go to Crete.', pl: 'Co lato jeździliśmy na Kretę.', hint: 'πηγαίνω, ongoing past, we' },
      { type: 'cloze', el: 'Η γιαγιά {μιλούσε} μόνο ελληνικά.', en: 'Grandma only spoke Greek.', pl: 'Babcia mówiła tylko po grecku.', hint: 'μιλάω, ongoing past, she' },
      { type: 'type', en: 'I was living in Athens.', pl: 'Mieszkałam w Atenach.', answer: 'Έμενα στην Αθήνα / ζούσα στην Αθήνα' },
    ],
  },
  {
    id: 'g22',
    emoji: '📏',
    after: 'u22',
    title: { en: 'Comparing: πιο, -τερος, ο πιο', pl: 'Porównywanie: πιο, -τερος, ο πιο' },
    body: `
<p><b>More …</b> — just put <b class="say">πιο</b> before the adjective: <b class="say">πιο μεγάλος</b> (bigger), <b class="say">πιο ακριβό</b> (more expensive).</p>
<p>Many adjectives also have a one-word form in <b>-τερος / -τερη / -τερο</b>: <b class="say">μεγαλύτερος</b>, <b class="say">μικρότερη</b>, <b class="say">φτηνότερο</b>. Both are correct.</p>
<p><b>than</b> = <b class="say">από</b> + accusative, or <b class="say">παρά</b>:</p>
<ul>
<li><b class="say">Η Αθήνα είναι πιο μεγάλη από τη Θεσσαλονίκη.</b></li>
<li><b class="say">Ο Νίκος είναι ψηλότερος από μένα.</b></li>
</ul>
<p><b>The most …</b> = article + <b class="say">πιο</b>: <b class="say">ο πιο ψηλός</b>, <b class="say">η πιο όμορφη παραλία</b>, <b class="say">το πιο ακριβό εστιατόριο</b>.</p>
<h3>Irregular</h3>
<p><b class="say">καλός → καλύτερος</b> (better) · <b class="say">κακός → χειρότερος</b> (worse) · <b class="say">πολύ → περισσότερο</b> (more) · <b class="say">λίγο → λιγότερο</b> (less)</p>
<p>Adverbs: <b class="say">καλά → καλύτερα</b>: <b class="say">Νιώθω καλύτερα.</b> — I feel better.</p>
<div class="callout pl">🇵🇱 <b class="say">πιο</b> works like Polish <i>bardziej</i>, but you can use it with almost every adjective: <b class="say">πιο καλός</b> is fine, though <b class="say">καλύτερος</b> is more common.</div>`,
    exercises: [
      { type: 'cloze', el: 'Η Μύκονος είναι {πιο} ακριβή από τη Νάξο.', en: 'Mykonos is more expensive than Naxos.', pl: 'Mykonos jest droższe niż Naksos.', hint: 'more' },
      { type: 'cloze', el: 'Ο αδερφός μου είναι ψηλότερος {από} μένα.', en: 'My brother is taller than me.', pl: 'Mój brat jest wyższy ode mnie.', hint: 'than' },
      { type: 'cloze', el: 'Σήμερα νιώθω {καλύτερα}.', en: 'Today I feel better.', pl: 'Dziś czuję się lepiej.', hint: 'better (adverb)' },
      { type: 'cloze', el: 'Αυτή είναι η {πιο} ωραία παραλία του νησιού.', en: 'This is the nicest beach on the island.', pl: 'To najpiękniejsza plaża na wyspie.', hint: 'the most' },
      { type: 'mc', q: 'καλός → better (m)', options: ['καλύτερος', 'καλότερος', 'πιο καλότερος'], answer: 'καλύτερος' },
      { type: 'mc', q: 'κακός → worse (m)', options: ['χειρότερος', 'κακότερος', 'πιο χειρότερος'], answer: 'χειρότερος' },
      { type: 'mc', q: '"the biggest city"', options: ['η πιο μεγάλη πόλη', 'η πόλη πιο μεγάλη', 'πιο η μεγάλη πόλη'], answer: 'η πιο μεγάλη πόλη' },
      { type: 'type', en: 'The sea is warmer today.', pl: 'Morze jest dziś cieplejsze.', answer: 'Η θάλασσα είναι πιο ζεστή σήμερα / η θάλασσα είναι ζεστότερη σήμερα / σήμερα η θάλασσα είναι πιο ζεστή' },
    ],
  },
  {
    id: 'g23',
    emoji: '📢',
    after: 'u23',
    title: { en: 'Commands: γράψε, έλα, πες', pl: 'Tryb rozkazujący: γράψε, έλα, πες' },
    body: `
<p>For a one-off command, use the <b>one-off stem</b> + <b>-ε</b> (one person) or <b>-τε</b> (several people / polite):</p>
<table>
<tr><th>verb</th><th>εσύ</th><th>εσείς</th></tr>
<tr><td>γράφω</td><td><b class="say">γράψε</b></td><td><b class="say">γράψτε</b></td></tr>
<tr><td>κλείνω</td><td><b class="say">κλείσε</b></td><td><b class="say">κλείστε</b></td></tr>
<tr><td>περιμένω</td><td><b class="say">περίμενε</b></td><td><b class="say">περιμένετε</b></td></tr>
<tr><td>μιλάω</td><td><b class="say">μίλα / μίλησε</b></td><td><b class="say">μιλήστε</b></td></tr>
</table>
<h3>Irregular — the most common ones</h3>
<p><b class="say">έλα / ελάτε</b> (come) · <b class="say">πες / πείτε</b> (say) · <b class="say">δες / δείτε</b> (look) · <b class="say">φάε / φάτε</b> (eat) · <b class="say">πιες / πιείτε</b> (drink) · <b class="say">πάρε / πάρτε</b> (take) · <b class="say">δώσε / δώστε</b> (give) · <b class="say">κάτσε / καθίστε</b> (sit) · <b class="say">άκου / ακούστε</b> (listen) · <b class="say">πήγαινε</b> (go)</p>
<h3>Don't!</h3>
<p>Negative commands use <b class="say">μη(ν)</b> + the normal form: <b class="say">Μην ανησυχείς!</b> (Don't worry!) · <b class="say">Μη φύγεις!</b> (Don't go!) · <b class="say">Μην το πεις σε κανέναν!</b> (Don't tell anyone!)</p>
<div class="callout pl">🇵🇱 The polite form uses the plural, as in old-fashioned Polish <i>proszę pana, niech pan…</i>: <b class="say">Περιμένετε, παρακαλώ.</b> — <i>Proszę poczekać.</i></div>`,
    exercises: [
      { type: 'cloze', el: '{Κλείσε} την πόρτα, κάνει κρύο.', en: "Close the door, it's cold.", pl: 'Zamknij drzwi, jest zimno.', hint: 'κλείνω → command, you' },
      { type: 'cloze', el: '{Έλα} εδώ!', en: 'Come here!', pl: 'Chodź tutaj!', hint: 'come (you)' },
      { type: 'cloze', el: '{Πες} μου τι έγινε.', en: 'Tell me what happened.', pl: 'Powiedz mi, co się stało.', hint: 'say (you)' },
      { type: 'cloze', el: '{Περιμένετε} λίγο, παρακαλώ.', en: 'Please wait a moment.', pl: 'Proszę chwilę poczekać.', hint: 'περιμένω → polite' },
      { type: 'cloze', el: '{Μην} ανησυχείς!', en: "Don't worry!", pl: 'Nie martw się!', hint: "don't" },
      { type: 'mc', q: '"Eat!" (to a friend)', options: ['Φάε!', 'Τρώω!', 'Φάγε!'], answer: 'Φάε!' },
      { type: 'mc', q: '"Take your coat." (to a friend)', options: ['Πάρε το παλτό σου.', 'Παίρνω το παλτό σου.', 'Πάρτε το παλτό σου.'], answer: 'Πάρε το παλτό σου.' },
      { type: 'type', en: 'Give me the water, please. (to a friend)', pl: 'Daj mi wodę, proszę.', answer: 'Δώσε μου το νερό, παρακαλώ / δώσε μου το νερό' },
    ],
  },
  {
    id: 'g24',
    emoji: '🔗',
    after: 'u24',
    title: { en: 'που: who, which, that', pl: 'που: który, która, które' },
    body: `
<p>One little word links clauses: <b class="say">που</b> (no accent). It means "who", "which", "that" — for all genders and numbers:</p>
<ul>
<li><b class="say">Ο άντρας που μένει δίπλα.</b> — The man who lives next door. (<i>który</i>)</li>
<li><b class="say">Η γυναίκα που ξέρεις.</b> — The woman (that) you know. (<i>którą</i>)</li>
<li><b class="say">Τα βιβλία που αγόρασα.</b> — The books (that) I bought. (<i>które</i>)</li>
</ul>
<p>It never changes. Formal writing uses <b class="say">ο οποίος / η οποία / το οποίο</b>, which does change: <b class="say">η πόλη στην οποία ζω</b> — the city I live in.</p>
<p>After feelings, <b class="say">που</b> also means "that": <b class="say">Χαίρομαι που ήρθες.</b> — I'm glad (that) you came.</p>
<p>Don't confuse: <b class="say">πού;</b> (with accent) = where?</p>
<div class="callout pl">🇵🇱 In Polish you'd have to pick <i>który, która, które, którego, którą…</i> — Greek just says <b class="say">που</b>. Enjoy it!</div>`,
    exercises: [
      { type: 'cloze', el: 'Η φίλη {που} μένει στην Αθήνα λέγεται Ελένη.', en: 'The friend who lives in Athens is called Eleni.', pl: 'Przyjaciółka, która mieszka w Atenach, ma na imię Eleni.', hint: 'who' },
      { type: 'cloze', el: 'Το φόρεμα {που} αγόρασα είναι κόκκινο.', en: 'The dress I bought is red.', pl: 'Sukienka, którą kupiłam, jest czerwona.', hint: 'that / which' },
      { type: 'cloze', el: 'Χαίρομαι {που} σε βλέπω!', en: "I'm glad to see you!", pl: 'Cieszę się, że cię widzę!', hint: 'that (after a feeling)' },
      { type: 'cloze', el: '{Πού} είναι το ξενοδοχείο;', en: 'Where is the hotel?', pl: 'Gdzie jest hotel?', hint: 'where? (accent!)' },
      { type: 'mc', q: 'Οι άνθρωποι ___ γνώρισα ήταν πολύ φιλικοί.', options: ['που', 'πού', 'ποιος'], answer: 'που' },
      { type: 'mc', q: 'Formal: η πόλη στην ___ ζω', options: ['οποία', 'οποίο', 'που'], answer: 'οποία' },
      { type: 'type', en: 'the man who lives here', pl: 'mężczyzna, który tu mieszka', answer: 'ο άντρας που μένει εδώ / ο άνδρας που μένει εδώ' },
      { type: 'type', en: "the book that I'm reading", pl: 'książka, którą czytam', answer: 'το βιβλίο που διαβάζω' },
    ],
  },
  {
    id: 'g25',
    emoji: '🧭',
    after: 'u25',
    title: { en: 'Prepositions & places: δίπλα σε, πάνω σε', pl: 'Przyimki i miejsca: δίπλα σε, πάνω σε' },
    body: `
<p>Greek has few simple prepositions, all followed by the accusative:</p>
<p><b class="say">σε</b> (to, in, at) · <b class="say">από</b> (from, by, since) · <b class="say">με</b> (with, by) · <b class="say">για</b> (for, about, to) · <b class="say">χωρίς</b> (without) · <b class="say">μέχρι</b> (until, up to) · <b class="say">μετά</b> (after) · <b class="say">πριν</b> (before)</p>
<p>Place words combine an adverb with <b class="say">σε</b> or <b class="say">από</b>:</p>
<table>
<tr><td><b class="say">δίπλα στο</b> / <b class="say">δίπλα μου</b></td><td>next to the… / next to me</td></tr>
<tr><td><b class="say">πάνω στο</b> / <b class="say">πάνω από</b></td><td>on the… / above</td></tr>
<tr><td><b class="say">κάτω από</b></td><td>under</td></tr>
<tr><td><b class="say">μπροστά στο</b> / <b class="say">μπροστά από</b></td><td>in front of</td></tr>
<tr><td><b class="say">πίσω από</b></td><td>behind</td></tr>
<tr><td><b class="say">απέναντι από</b></td><td>opposite</td></tr>
<tr><td><b class="say">μέσα στο</b> / <b class="say">έξω από</b></td><td>inside / outside</td></tr>
<tr><td><b class="say">κοντά στο</b> / <b class="say">μακριά από</b></td><td>near / far from</td></tr>
</table>
<p>Transport: <b class="say">με το λεωφορείο</b> (by bus), <b class="say">με τα πόδια</b> (on foot).</p>
<div class="callout pl">🇵🇱 Polish uses different cases after each preposition (<i>pod stołem, przed domem, obok domu</i>). Greek: always the accusative. 🙌</div>`,
    exercises: [
      { type: 'cloze', el: 'Η τράπεζα είναι δίπλα {στο} φαρμακείο.', en: 'The bank is next to the pharmacy.', pl: 'Bank jest obok apteki.', hint: 'σε + το' },
      { type: 'cloze', el: 'Η γάτα κοιμάται κάτω {από} το τραπέζι.', en: 'The cat is sleeping under the table.', pl: 'Kot śpi pod stołem.', hint: 'under = κάτω …' },
      { type: 'cloze', el: 'Πάω στη δουλειά {με} το μετρό.', en: 'I go to work by metro.', pl: 'Jeżdżę do pracy metrem.', hint: 'by (transport)' },
      { type: 'cloze', el: 'Κάθισε {δίπλα} μου!', en: 'Sit next to me!', pl: 'Usiądź obok mnie!', hint: 'next to' },
      { type: 'cloze', el: 'Μένουμε {κοντά} στη θάλασσα.', en: 'We live near the sea.', pl: 'Mieszkamy blisko morza.', hint: 'near' },
      { type: 'mc', q: 'behind the house', options: ['πίσω από το σπίτι', 'πίσω στο σπίτι', 'πίσω το σπίτι'], answer: 'πίσω από το σπίτι' },
      { type: 'mc', q: 'on foot', options: ['με τα πόδια', 'με πόδι', 'στα πόδια'], answer: 'με τα πόδια' },
      { type: 'type', en: 'The café is opposite the church.', pl: 'Kawiarnia jest naprzeciwko kościoła.', answer: 'Το καφέ είναι απέναντι από την εκκλησία / η καφετέρια είναι απέναντι από την εκκλησία' },
    ],
  },
  {
    id: 'g26',
    emoji: '⏳',
    after: 'u26',
    title: { en: 'θα γράφω: the ongoing future', pl: 'θα γράφω: przyszły niedokonany' },
    body: `
<p><b class="say">θα</b> + the <b>ongoing</b> (present) form = an action that will last or repeat — Polish <i>będę pisać</i>:</p>
<ul>
<li><b class="say">Από αύριο θα ξυπνάω νωρίς.</b> — From tomorrow I'll wake up early. (every day)</li>
<li><b class="say">Θα σε σκέφτομαι.</b> — I'll be thinking of you.</li>
<li><b class="say">Αύριο στις πέντε θα δουλεύω.</b> — Tomorrow at five I'll be working.</li>
</ul>
<p>Compare:</p>
<table>
<tr><td><b class="say">θα γράψω</b></td><td>napiszę (one-off)</td></tr>
<tr><td><b class="say">θα γράφω</b></td><td>będę pisać (ongoing)</td></tr>
</table>
<p><b class="say">θα</b> + present also expresses a guess: <b class="say">Θα είναι στο σπίτι.</b> — He's probably at home.</p>
<p>Verbs without a one-off form (<b class="say">είμαι</b>, <b class="say">έχω</b>, <b class="say">ξέρω</b>) always use this: <b class="say">θα είμαι</b>, <b class="say">θα έχω</b>.</p>
<div class="callout pl">🇵🇱 One word instead of two: <b class="say">θα δουλεύω</b> = <i>będę pracować</i>. No need for a separate "będę".</div>`,
    exercises: [
      { type: 'mc', q: 'Από Δευτέρα ___ γυμναστήριο κάθε μέρα. (I will go)', options: ['θα πηγαίνω', 'θα πάω'], answer: 'θα πηγαίνω' },
      { type: 'mc', q: 'Αύριο ___ στη Μαρία. (I will call — once)', options: ['θα τηλεφωνήσω', 'θα τηλεφωνώ'], answer: 'θα τηλεφωνήσω' },
      { type: 'cloze', el: 'Αύριο θα {είμαι} στο γραφείο όλη μέρα.', en: "Tomorrow I'll be at the office all day.", pl: 'Jutro będę w biurze cały dzień.', hint: 'είμαι' },
      { type: 'cloze', el: 'Θα σε {σκέφτομαι} κάθε μέρα.', en: "I'll think of you every day.", pl: 'Będę o tobie myśleć codziennie.', hint: 'σκέφτομαι, ongoing' },
      { type: 'cloze', el: 'Από τώρα θα {μιλάμε} μόνο ελληνικά!', en: "From now on we'll speak only Greek!", pl: 'Od teraz będziemy mówić tylko po grecku!', hint: 'μιλάω, ongoing, we' },
      { type: 'cloze', el: 'Πού είναι ο Νίκος; — Θα {είναι} στη δουλειά.', en: "Where's Nikos? — He's probably at work.", pl: 'Gdzie jest Nikos? — Pewnie w pracy.', hint: 'a guess' },
      { type: 'mc', q: 'Next year I will have more time.', options: ['Του χρόνου θα έχω περισσότερο χρόνο.', 'Του χρόνου θα έχει περισσότερο χρόνο.', 'Του χρόνου έχω περισσότερο χρόνο.'], answer: 'Του χρόνου θα έχω περισσότερο χρόνο.' },
      { type: 'type', en: "I'll be waiting for you.", pl: 'Będę na ciebie czekać.', answer: 'Θα σε περιμένω' },
    ],
  },
  {
    id: 'g27',
    emoji: '📣',
    after: 'u27',
    title: { en: 'Calling someone: Νίκο! Μαρία!', pl: 'Wołacz: Νίκο! Μαρία!' },
    body: `
<p>Greek has a <b>vocative</b> — the form for calling or addressing someone. Polish has one too (<i>Anno! Piotrze!</i>), so this will feel natural.</p>
<ul>
<li>Masculine <b>-ος</b> → <b>-ε</b> (most names of 2 syllables keep <b>-ο</b>): <b class="say">κύριε!</b> (sir!), <b class="say">φίλε!</b> (mate!), <b class="say">Νίκο!</b>, <b class="say">Γιώργο!</b></li>
<li>Masculine <b>-ας / -ης</b> → drop the -ς: <b class="say">Κώστα!</b>, <b class="say">Γιάννη!</b>, <b class="say">πατέρα!</b></li>
<li>Feminine and neuter: no change: <b class="say">Μαρία!</b>, <b class="say">Ελένη!</b>, <b class="say">παιδί μου!</b></li>
</ul>
<p>No article when calling: <b class="say">Γεια σου, Νίκο!</b> (but <b class="say">ο Νίκος είναι εδώ</b>).</p>
<p>Polite address: <b class="say">κύριε Παπαδόπουλε</b>, <b class="say">κυρία Παπαδοπούλου</b>.</p>
<div class="callout pl">🇵🇱 Greek female surnames are in the genitive: <b class="say">η κυρία Παπαδοπούλου</b> = "Mrs of Papadopoulos" — a bit like old Polish <i>Kowalska</i> from <i>Kowalski</i>.</div>`,
    exercises: [
      { type: 'cloze', el: 'Καλημέρα, {κύριε} Γιάννη!', en: 'Good morning, Mr Giannis!', pl: 'Dzień dobry, panie Janisie!', hint: 'ο κύριος → calling' },
      { type: 'cloze', el: 'Γεια σου, {Νίκο}!', en: 'Hi, Nikos!', pl: 'Cześć, Nikosie!', hint: 'ο Νίκος → calling' },
      { type: 'cloze', el: 'Έλα, {Κώστα}, αργούμε!', en: "Come on, Kostas, we're late!", pl: 'Chodź, Kostasie, spóźniamy się!', hint: 'ο Κώστας → calling' },
      { type: 'cloze', el: 'Τι κάνεις, {φίλε};', en: "How are you, mate?", pl: 'Jak się masz, stary?', hint: 'ο φίλος → calling' },
      { type: 'mc', q: 'Calling Γιάννης:', options: ['Γιάννη!', 'Γιάννης!', 'Γιάννε!'], answer: 'Γιάννη!' },
      { type: 'mc', q: 'Calling Μαρία:', options: ['Μαρία!', 'Μαρίε!', 'Μαρίας!'], answer: 'Μαρία!' },
      { type: 'mc', q: 'Calling ο πατέρας:', options: ['πατέρα!', 'πατέρε!', 'πατέρας!'], answer: 'πατέρα!' },
      { type: 'type', en: 'Good morning, sir!', pl: 'Dzień dobry panu!', answer: 'Καλημέρα, κύριε / καλημέρα κύριε' },
    ],
  },
  {
    id: 'g28',
    emoji: '🪢',
    after: 'u28',
    title: { en: '-ομαι for "się": πλένω / πλένομαι', pl: '-ομαι zamiast „się”: πλένω / πλένομαι' },
    body: `
<p>Most active verbs have a partner in <b>-ομαι</b>. It can mean:</p>
<ul>
<li><b>oneself</b> (się): <b class="say">πλένω → πλένομαι</b> (wash → wash oneself), <b class="say">ντύνω → ντύνομαι</b></li>
<li><b>each other</b>: <b class="say">βλεπόμαστε</b> (we see each other), <b class="say">γνωριζόμαστε</b> (we know each other)</li>
<li><b>passive</b>: <b class="say">Το σπίτι χτίστηκε το 1950.</b> (The house was built in 1950); <b class="say">Πώς λέγεται;</b> (how is it called?)</li>
<li>"by itself": <b class="say">χάνω → χάνομαι</b> (lose → get lost), <b class="say">κουράζω → κουράζομαι</b> (tire → get tired)</li>
</ul>
<p>Very useful impersonal ones: <b class="say">γίνεται</b> (it happens / it's possible), <b class="say">λέγεται</b> (it's called / it's said), <b class="say">φαίνεται</b> (it seems), <b class="say">χρειάζεται</b> (it's needed), <b class="say">επιτρέπεται / απαγορεύεται</b> (it's allowed / forbidden).</p>
<p><b class="say">Γίνεται;</b> on its own = "Is it possible?" / "Can I?" — <b class="say">Δεν γίνεται.</b> = "It can't be done."</p>
<div class="callout pl">🇵🇱 Think of <b>-ομαι</b> as built-in <i>się</i>: <i>myję się</i> = <b class="say">πλένομαι</b>, <i>gubię się</i> = <b class="say">χάνομαι</b>, <i>widzimy się</i> = <b class="say">βλεπόμαστε</b>.</div>`,
    exercises: [
      { type: 'cloze', el: 'Πάντα {χάνομαι} σε αυτή την πόλη.', en: 'I always get lost in this city.', pl: 'Zawsze się gubię w tym mieście.', hint: 'χάνω → oneself' },
      { type: 'cloze', el: 'Πώς {λέγεται} αυτό στα ελληνικά;', en: 'What is this called in Greek?', pl: 'Jak to się nazywa po grecku?', hint: 'is called' },
      { type: 'cloze', el: 'Τι {γίνεται};', en: "What's going on?", pl: 'Co się dzieje?', hint: 'happens' },
      { type: 'cloze', el: 'Το κάπνισμα {απαγορεύεται}.', en: 'Smoking is forbidden.', pl: 'Palenie jest zabronione.', hint: 'is forbidden' },
      { type: 'cloze', el: 'Τα λέμε αύριο — {βλεπόμαστε} στις οκτώ!', en: 'See you tomorrow — we meet at eight!', pl: 'Do jutra — widzimy się o ósmej!', hint: 'we see each other' },
      { type: 'mc', q: '"I get tired easily."', options: ['Κουράζομαι εύκολα.', 'Κουράζω εύκολα.', 'Κουράζεται εύκολα.'], answer: 'Κουράζομαι εύκολα.' },
      { type: 'mc', q: "\"It seems he isn't here.\"", options: ['Φαίνεται ότι δεν είναι εδώ.', 'Φαίνω ότι δεν είναι εδώ.', 'Φαίνομαι ότι δεν είναι εδώ.'], answer: 'Φαίνεται ότι δεν είναι εδώ.' },
      { type: 'type', en: 'Is it possible?', pl: 'Czy to możliwe?', answer: 'Γίνεται' },
    ],
  },
  {
    id: 'g29',
    emoji: '🗓️',
    after: 'u32',
    title: { en: 'Time: ago, in, for, since', pl: 'Czas: temu, za, od' },
    body: `
<table>
<tr><td><b class="say">πριν από δύο χρόνια</b> / <b class="say">πριν δύο χρόνια</b></td><td>two years ago</td><td>dwa lata temu</td></tr>
<tr><td><b class="say">σε δύο μέρες</b></td><td>in two days</td><td>za dwa dni</td></tr>
<tr><td><b class="say">εδώ και δύο μήνες</b> + present</td><td>for two months (and still)</td><td>od dwóch miesięcy</td></tr>
<tr><td><b class="say">από τον Μάιο</b> + present</td><td>since May</td><td>od maja</td></tr>
<tr><td><b class="say">για δύο εβδομάδες</b></td><td>for two weeks (duration)</td><td>na dwa tygodnie / przez dwa tygodnie</td></tr>
<tr><td><b class="say">μέχρι την Παρασκευή</b></td><td>until Friday</td><td>do piątku</td></tr>
</table>
<p>"For… (until now)" uses the <b>present</b>, as in Polish: <b class="say">Μένω εδώ εδώ και τρία χρόνια.</b> — <i>Mieszkam tu od trzech lat.</i> (English: "I have lived here for three years".)</p>
<p>Useful: <b class="say">του χρόνου</b> (next year), <b class="say">πέρσι</b> (last year), <b class="say">φέτος</b> (this year), <b class="say">την άλλη εβδομάδα</b> (next week), <b class="say">την προηγούμενη εβδομάδα</b> (last week).</p>
<div class="callout pl">🇵🇱 Here Polish and Greek agree and English is the odd one out: present tense with "since / for".</div>`,
    exercises: [
      { type: 'cloze', el: 'Ήρθα στην Ελλάδα {πριν} από έναν χρόνο.', en: 'I came to Greece a year ago.', pl: 'Przyjechałam do Grecji rok temu.', hint: 'ago' },
      { type: 'cloze', el: 'Το πλοίο φεύγει {σε} μισή ώρα.', en: 'The ferry leaves in half an hour.', pl: 'Prom odpływa za pół godziny.', hint: 'in (from now)' },
      { type: 'cloze', el: 'Μαθαίνω ελληνικά {εδώ} και έξι μήνες.', en: "I've been learning Greek for six months.", pl: 'Uczę się greckiego od sześciu miesięcy.', hint: 'for (until now): … και' },
      { type: 'cloze', el: 'Θα μείνουμε στην Κρήτη {για} δέκα μέρες.', en: "We'll stay in Crete for ten days.", pl: 'Zostaniemy na Krecie dziesięć dni.', hint: 'for (duration)' },
      { type: 'cloze', el: 'Δουλεύω {μέχρι} τις έξι.', en: 'I work until six.', pl: 'Pracuję do szóstej.', hint: 'until' },
      { type: 'mc', q: '"I\'ve lived here since 2020."', options: ['Μένω εδώ από το 2020.', 'Έμεινα εδώ από το 2020.', 'Θα μένω εδώ από το 2020.'], answer: 'Μένω εδώ από το 2020.' },
      { type: 'mc', q: 'next year', options: ['του χρόνου', 'πέρσι', 'φέτος'], answer: 'του χρόνου' },
      { type: 'type', en: 'two days ago', pl: 'dwa dni temu', answer: 'πριν από δύο μέρες / πριν δύο μέρες / πριν από δυο μέρες / πριν δυο μέρες' },
    ],
  },
  {
    id: 'g30',
    emoji: '🏃',
    after: 'u33',
    title: { en: 'Adverbs: καλά, γρήγορα, ήσυχα', pl: 'Przysłówki: καλά, γρήγορα, ήσυχα' },
    body: `
<p>To say <i>how</i> something is done, take the adjective and use the <b>neuter plural</b> ending <b>-α</b>:</p>
<table>
<tr><td><b class="say">καλός</b> → <b class="say">καλά</b></td><td>well</td></tr>
<tr><td><b class="say">γρήγορος</b> → <b class="say">γρήγορα</b></td><td>quickly</td></tr>
<tr><td><b class="say">αργός</b> → <b class="say">αργά</b></td><td>slowly / late</td></tr>
<tr><td><b class="say">ήσυχος</b> → <b class="say">ήσυχα</b></td><td>quietly</td></tr>
<tr><td><b class="say">ωραίος</b> → <b class="say">ωραία</b></td><td>nicely</td></tr>
</table>
<p>Adjectives in <b>-ής</b> make <b>-ώς</b>: <b class="say">ακριβής → ακριβώς</b> (exactly), <b class="say">σαφής → σαφώς</b> (clearly). Some old adverbs also end in <b>-ως</b>: <b class="say">ευτυχώς</b>, <b class="say">δυστυχώς</b>, <b class="say">αμέσως</b>, <b class="say">συνήθως</b>.</p>
<p>Adverbs often look exactly like the neuter plural adjective: <b class="say">Τα ελληνικά είναι εύκολα</b> (adjective) vs <b class="say">Μαθαίνω εύκολα</b> (adverb). Context tells you which.</p>
<p>"How are you?" — <b class="say">Καλά!</b> (well) — that's an adverb too.</p>
<div class="callout pl">🇵🇱 Polish forms adverbs with <i>-o / -e</i> (<i>szybko, dobrze</i>), Greek with <b>-α</b>: <b class="say">γρήγορα</b> = <i>szybko</i>.</div>`,
    exercises: [
      { type: 'cloze', el: 'Μιλάς πολύ {καλά} ελληνικά!', en: 'You speak Greek very well!', pl: 'Bardzo dobrze mówisz po grecku!', hint: 'καλός → adverb' },
      { type: 'cloze', el: 'Οδηγεί πολύ {γρήγορα}.', en: 'He drives very fast.', pl: 'Jeździ bardzo szybko.', hint: 'γρήγορος → adverb' },
      { type: 'cloze', el: 'Μιλάτε πιο {ήσυχα}, το μωρό κοιμάται.', en: 'Speak more quietly, the baby is sleeping.', pl: 'Mówcie ciszej, dziecko śpi.', hint: 'ήσυχος → adverb' },
      { type: 'cloze', el: 'Είναι {ακριβώς} δέκα.', en: "It's exactly ten o'clock.", pl: 'Jest dokładnie dziesiąta.', hint: 'ακριβής → adverb' },
      { type: 'mc', q: 'Τραγουδάει πολύ ___. (beautifully)', options: ['ωραία', 'ωραίος', 'ωραίο'], answer: 'ωραία' },
      { type: 'mc', q: '"luckily"', options: ['ευτυχώς', 'ευτυχά', 'ευτυχός'], answer: 'ευτυχώς' },
      { type: 'mc', q: 'Ξύπνησα ___ σήμερα. (late)', options: ['αργά', 'αργός', 'αργή'], answer: 'αργά' },
      { type: 'type', en: 'slowly, please', pl: 'powoli, proszę', answer: 'αργά, παρακαλώ / σιγά, παρακαλώ / σιγά σιγά, παρακαλώ' },
    ],
  },

  // ---------------------------------------------------------------- B1
  {
    id: 'g31',
    emoji: '✅',
    after: 'u34',
    title: { en: 'The perfect: έχω γράψει', pl: 'Czas „perfect”: έχω γράψει' },
    body: `
<p>The perfect = <b class="say">έχω</b> + a fixed form ending in <b>-ει</b>, made from the one-off stem (it's the "he" form of the future without θα):</p>
<table>
<tr><td>θα γράψει → <b class="say">έχω γράψει</b></td><td>I have written</td></tr>
<tr><td>θα δει → <b class="say">έχω δει</b></td><td>I have seen</td></tr>
<tr><td>θα φάει → <b class="say">έχω φάει</b></td><td>I have eaten</td></tr>
<tr><td>θα πάει → <b class="say">έχω πάει</b></td><td>I have been (gone)</td></tr>
<tr><td>θα έρθει → <b class="say">έχω έρθει</b></td><td>I have come</td></tr>
</table>
<p>Only <b class="say">έχω</b> changes: <b class="say">έχω, έχεις, έχει, έχουμε, έχετε, έχουν</b> + <b class="say">γράψει</b>.</p>
<p>Use it for experiences and results that matter now, especially with <b class="say">ποτέ</b>, <b class="say">ήδη</b>, <b class="say">ακόμα</b>:</p>
<ul>
<li><b class="say">Έχεις πάει ποτέ στην Κρήτη;</b> — Have you ever been to Crete?</li>
<li><b class="say">Δεν έχω φάει ακόμα.</b> — I haven't eaten yet.</li>
</ul>
<p>Greeks use it less than English speakers: for a finished event at a known time, use the simple past: <b class="say">Χθες έφαγα μουσακά.</b></p>
<div class="callout pl">🇵🇱 Similar to colloquial Polish <i>mam to zrobione</i> / <i>mam napisane</i>, but used for all verbs.</div>`,
    exercises: [
      { type: 'cloze', el: 'Έχεις {πάει} ποτέ στη Σαντορίνη;', en: 'Have you ever been to Santorini?', pl: 'Byłaś kiedyś na Santorynie?', hint: 'πάω → perfect form' },
      { type: 'cloze', el: 'Δεν έχω {δει} αυτή την ταινία.', en: "I haven't seen this film.", pl: 'Nie widziałam tego filmu.', hint: 'βλέπω → perfect form' },
      { type: 'cloze', el: '{Έχουμε} τελειώσει!', en: "We've finished!", pl: 'Skończyliśmy!', hint: 'we have' },
      { type: 'cloze', el: 'Έχετε {φάει};', en: 'Have you eaten?', pl: 'Jedliście już?', hint: 'τρώω → perfect form' },
      { type: 'cloze', el: 'Ο Νίκος δεν έχει {έρθει} ακόμα.', en: "Nikos hasn't come yet.", pl: 'Nikos jeszcze nie przyszedł.', hint: 'έρχομαι → perfect form' },
      { type: 'mc', q: '"I have written the email."', options: ['Έχω γράψει το ιμέιλ.', 'Έχω γράφει το ιμέιλ.', 'Έχω έγραψα το ιμέιλ.'], answer: 'Έχω γράψει το ιμέιλ.' },
      { type: 'mc', q: '"Yesterday I saw Maria." (known time)', options: ['Χθες είδα τη Μαρία.', 'Χθες έχω δει τη Μαρία.'], answer: 'Χθες είδα τη Μαρία.' },
      { type: 'type', en: "I've never been to Greece.", pl: 'Nigdy nie byłam w Grecji.', answer: 'Δεν έχω πάει ποτέ στην Ελλάδα / δεν έχω έρθει ποτέ στην Ελλάδα / ποτέ δεν έχω πάει στην Ελλάδα' },
    ],
  },
  {
    id: 'g32',
    emoji: '⏮️',
    after: 'u35',
    title: { en: 'The past perfect: είχα γράψει', pl: 'Czas zaprzeszły: είχα γράψει' },
    body: `
<p>Same idea as the perfect, but with <b class="say">είχα</b> (I had): <b class="say">είχα, είχες, είχε, είχαμε, είχατε, είχαν</b> + the <b>-ει</b> form.</p>
<p>It's for something that happened <b>before</b> another past event:</p>
<ul>
<li><b class="say">Όταν έφτασα, το τρένο είχε φύγει.</b> — When I arrived, the train had left.</li>
<li><b class="say">Δεν είχα δει ποτέ τόσο όμορφη θάλασσα.</b> — I had never seen such a beautiful sea.</li>
<li><b class="say">Είχαμε ήδη φάει.</b> — We had already eaten.</li>
</ul>
<div class="callout pl">🇵🇱 Polish lost its pluperfect (<i>byłam poszła</i> sounds archaic), so you use word order and <i>już</i> instead. In Greek, <b class="say">είχε φύγει</b> makes the order of events clear.</div>`,
    exercises: [
      { type: 'cloze', el: 'Όταν φτάσαμε, η ταινία {είχε} αρχίσει.', en: 'When we arrived, the film had started.', pl: 'Kiedy dotarliśmy, film już się zaczął.', hint: 'had (it)' },
      { type: 'cloze', el: 'Δεν είχα {δει} ποτέ την Ακρόπολη πριν.', en: 'I had never seen the Acropolis before.', pl: 'Nigdy wcześniej nie widziałam Akropolu.', hint: 'βλέπω → -ει form' },
      { type: 'cloze', el: '{Είχαμε} ήδη φάει όταν ήρθε.', en: 'We had already eaten when he came.', pl: 'Już zjedliśmy, kiedy przyszedł.', hint: 'we had' },
      { type: 'cloze', el: 'Μου είπε ότι είχε {χάσει} το κλειδί.', en: 'She told me she had lost the key.', pl: 'Powiedziała mi, że zgubiła klucz.', hint: 'χάνω → -ει form' },
      { type: 'mc', q: 'When I called, she ___ (had left).', options: ['είχε φύγει', 'έχει φύγει', 'έφυγε'], answer: 'είχε φύγει' },
      { type: 'mc', q: '"They had forgotten."', options: ['Είχαν ξεχάσει.', 'Είχαν ξεχνάει.', 'Έχουν ξεχάσει.'], answer: 'Είχαν ξεχάσει.' },
      { type: 'type', en: 'I had already paid.', pl: 'Już zapłaciłam (wcześniej).', answer: 'Είχα ήδη πληρώσει / είχα πληρώσει ήδη' },
    ],
  },
  {
    id: 'g33',
    emoji: '💭',
    after: 'u36',
    title: { en: 'Would: θα ήθελα, θα έγραφα', pl: 'Tryb przypuszczający: θα ήθελα, θα έγραφα' },
    body: `
<p>"Would" = <b class="say">θα</b> + the <b>ongoing past</b> (imperfect):</p>
<ul>
<li><b class="say">Θα ήθελα έναν καφέ.</b> — I'd like a coffee. (<i>chciałabym</i>)</li>
<li><b class="say">Θα μπορούσες να με βοηθήσεις;</b> — Could you help me? (<i>czy mogłabyś</i>)</li>
<li><b class="say">Θα ήταν ωραία.</b> — It would be nice.</li>
<li><b class="say">Στη θέση σου, θα έμενα.</b> — In your place, I'd stay.</li>
</ul>
<p>The forms are simply the imperfect: <b class="say">θα ήθελα, θα ήθελες, θα ήθελε…</b> · <b class="say">θα μπορούσα, θα μπορούσες…</b> · <b class="say">θα έκανα, θα πήγαινα, θα έτρωγα</b>.</p>
<p>The most useful: <b class="say">θα ήθελα</b>, <b class="say">θα μπορούσα</b>, <b class="say">θα έπρεπε</b> (I should).</p>
<div class="callout pl">🇵🇱 <b class="say">θα</b> + past = Polish <i>-bym</i>: <b class="say">θα έγραφα</b> = <i>pisałabym</i>. Same logic: past form + a conditional particle!</div>`,
    exercises: [
      { type: 'cloze', el: 'Θα {ήθελα} ένα ποτήρι κρασί.', en: "I'd like a glass of wine.", pl: 'Poproszę kieliszek wina.', hint: 'θέλω → would' },
      { type: 'cloze', el: 'Θα {μπορούσες} να κλείσεις το παράθυρο;', en: 'Could you close the window?', pl: 'Mogłabyś zamknąć okno?', hint: 'μπορώ → would, you' },
      { type: 'cloze', el: 'Θα {ήταν} τέλεια!', en: 'It would be perfect!', pl: 'Byłoby idealnie!', hint: 'είναι → would' },
      { type: 'cloze', el: 'Θα {έπρεπε} να κοιμηθείς νωρίτερα.', en: 'You should go to bed earlier.', pl: 'Powinnaś kłaść się wcześniej spać.', hint: 'should' },
      { type: 'cloze', el: 'Στη θέση σου θα {πήγαινα} στον γιατρό.', en: "In your place I'd go to the doctor.", pl: 'Na twoim miejscu poszłabym do lekarza.', hint: 'πηγαίνω → would, I' },
      { type: 'mc', q: '"We would like a table for two."', options: ['Θα θέλαμε ένα τραπέζι για δύο.', 'Θα θέλουμε ένα τραπέζι για δύο.', 'Θα ήθελα ένα τραπέζι για δύο.'], answer: 'Θα θέλαμε ένα τραπέζι για δύο.' },
      { type: 'mc', q: '"It would be better."', options: ['Θα ήταν καλύτερα.', 'Θα είναι καλύτερα.', 'Ήταν καλύτερα.'], answer: 'Θα ήταν καλύτερα.' },
      { type: 'type', en: "I'd like a coffee.", pl: 'Chciałabym kawę.', answer: 'Θα ήθελα έναν καφέ / θα ήθελα ένα καφέ / θα ήθελα καφέ' },
    ],
  },
  {
    id: 'g34',
    emoji: '🔀',
    after: 'u37',
    title: { en: 'If: αν', pl: 'Jeśli: αν' },
    body: `
<h3>Real conditions</h3>
<p><b class="say">αν</b> + present or one-off form, then future / present / command:</p>
<ul>
<li><b class="say">Αν βρέξει, θα μείνουμε σπίτι.</b> — If it rains, we'll stay home.</li>
<li><b class="say">Αν θέλεις, έλα μαζί μας.</b> — If you want, come with us.</li>
<li><b class="say">Αν έχεις χρόνο, πάρε με τηλέφωνο.</b> — If you have time, call me.</li>
</ul>
<p>Note: after <b class="say">αν</b>, Greek uses the one-off form for the future: <b class="say">αν έρθεις</b> (if you come), not "θα".</p>
<h3>Unreal conditions</h3>
<p><b class="say">αν</b> + imperfect, then <b class="say">θα</b> + imperfect:</p>
<ul>
<li><b class="say">Αν είχα λεφτά, θα αγόραζα ένα σπίτι στην Κρήτη.</b> — If I had money, I'd buy a house in Crete.</li>
<li><b class="say">Αν ήμουν εσύ, θα πήγαινα.</b> — If I were you, I'd go.</li>
</ul>
<div class="callout pl">🇵🇱 Polish <i>gdybym miała pieniądze, kupiłabym…</i> = <b class="say">αν είχα λεφτά, θα αγόραζα…</b> — past form in both halves, θα only in the second.</div>`,
    exercises: [
      { type: 'cloze', el: '{Αν} βρέξει, δεν θα πάμε στην παραλία.', en: "If it rains, we won't go to the beach.", pl: 'Jeśli będzie padać, nie pójdziemy na plażę.', hint: 'if' },
      { type: 'cloze', el: 'Αν {έρθεις} στην Αθήνα, πες μου.', en: 'If you come to Athens, tell me.', pl: 'Jeśli przyjedziesz do Aten, daj mi znać.', hint: 'έρχομαι, one-off, you' },
      { type: 'cloze', el: 'Αν {είχα} χρόνο, θα μάθαινα κιθάρα.', en: "If I had time, I'd learn the guitar.", pl: 'Gdybym miała czas, uczyłabym się grać na gitarze.', hint: 'έχω, past' },
      { type: 'cloze', el: 'Αν ήμουν εσύ, θα {έμενα}.', en: "If I were you, I'd stay.", pl: 'Na twoim miejscu zostałabym.', hint: 'μένω, would' },
      { type: 'mc', q: 'If you want, ___ (we can go).', options: ['μπορούμε να πάμε', 'θα μπορούσαμε πάμε', 'μπορούμε πάμε'], answer: 'μπορούμε να πάμε' },
      { type: 'mc', q: '"If I won the lottery…"', options: ['Αν κέρδιζα το λαχείο…', 'Αν θα κερδίσω το λαχείο…', 'Αν κερδίζω το λαχείο…'], answer: 'Αν κέρδιζα το λαχείο…' },
      { type: 'type', en: 'If you want, come with us.', pl: 'Jeśli chcesz, chodź z nami.', answer: 'Αν θέλεις, έλα μαζί μας / αν θέλεις έλα μαζί μας' },
    ],
  },
  {
    id: 'g35',
    emoji: '🏗️',
    after: 'u38',
    title: { en: 'Passive past: γράφτηκε, χάθηκα', pl: 'Strona bierna w przeszłości: γράφτηκε, χάθηκα' },
    body: `
<p>The past of <b>-ομαι</b> verbs ends in <b>-θηκα</b> (or -τηκα / -χτηκα):</p>
<table>
<tr><th></th><th>χάνομαι (get lost)</th><th>κοιμάμαι (sleep)</th></tr>
<tr><td>εγώ</td><td><b class="say">χάθηκα</b></td><td><b class="say">κοιμήθηκα</b></td></tr>
<tr><td>εσύ</td><td><b class="say">χάθηκες</b></td><td><b class="say">κοιμήθηκες</b></td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say">χάθηκε</b></td><td><b class="say">κοιμήθηκε</b></td></tr>
<tr><td>εμείς</td><td><b class="say">χαθήκαμε</b></td><td><b class="say">κοιμηθήκαμε</b></td></tr>
<tr><td>εσείς</td><td><b class="say">χαθήκατε</b></td><td><b class="say">κοιμηθήκατε</b></td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say">χάθηκαν</b></td><td><b class="say">κοιμήθηκαν</b></td></tr>
</table>
<p>Very common ones: <b class="say">έγινε</b> (it happened / became), <b class="say">γεννήθηκα</b> (I was born), <b class="say">σηκώθηκα</b> (I got up), <b class="say">θυμήθηκα</b> (I remembered), <b class="say">σκέφτηκα</b> (I thought), <b class="say">χάρηκα</b> (I was glad), <b class="say">παντρεύτηκαν</b> (they got married), <b class="say">ήρθα</b> (I came — irregular).</p>
<p>The one-off form drops the past stress and adds <b>-ώ</b>: <b class="say">θα χαθώ</b>, <b class="say">να κοιμηθώ</b>, <b class="say">να θυμηθώ</b>.</p>
<div class="callout pl">🇵🇱 <b class="say">Γεννήθηκα στο Πόζναν.</b> — <i>Urodziłam się w Poznaniu.</i> Again, -ομαι ↔ <i>się</i>.</div>`,
    exercises: [
      { type: 'cloze', el: '{Γεννήθηκα} στη Βαρσοβία.', en: 'I was born in Warsaw.', pl: 'Urodziłam się w Warszawie.', hint: 'γεννιέμαι → I (past)' },
      { type: 'cloze', el: 'Τι {έγινε};', en: 'What happened?', pl: 'Co się stało?', hint: 'γίνεται → past' },
      { type: 'cloze', el: 'Χθες {κοιμήθηκα} πολύ αργά.', en: 'Yesterday I went to sleep very late.', pl: 'Wczoraj bardzo późno zasnęłam.', hint: 'κοιμάμαι → I (past)' },
      { type: 'cloze', el: 'Πότε {παντρευτήκατε};', en: 'When did you get married?', pl: 'Kiedy wzięliście ślub?', hint: 'παντρεύομαι → you pl. (past)' },
      { type: 'cloze', el: 'Ξέχασα, αλλά μετά {θυμήθηκα}.', en: 'I forgot, but then I remembered.', pl: 'Zapomniałam, ale potem sobie przypomniałam.', hint: 'θυμάμαι → I (past)' },
      { type: 'mc', q: 'χάνομαι → we (past)', options: ['χαθήκαμε', 'χάθηκαμε', 'χανόμασταν'], answer: 'χαθήκαμε' },
      { type: 'mc', q: '"I want to sleep."', options: ['Θέλω να κοιμηθώ.', 'Θέλω να κοιμήθηκα.', 'Θέλω κοιμάμαι.'], answer: 'Θέλω να κοιμηθώ.' },
      { type: 'type', en: 'Nice to meet you! (I was glad)', pl: 'Miło mi!', answer: 'Χάρηκα / χάρηκα πολύ' },
    ],
  },
  {
    id: 'g36',
    emoji: '🏷️',
    after: 'u39',
    title: { en: 'Participles: κλεισμένος, τρέχοντας', pl: 'Imiesłowy: κλεισμένος, τρέχοντας' },
    body: `
<h3>-μένος = done to something (like Polish <i>-ny, -ty</i>)</h3>
<p>Works like an adjective, with three genders:</p>
<ul>
<li><b class="say">κουρασμένος / κουρασμένη</b> — tired (<i>zmęczony</i>)</li>
<li><b class="say">παντρεμένος</b> — married · <b class="say">χαλασμένος</b> — broken · <b class="say">κλεισμένος</b> — booked, shut</li>
<li><b class="say">Το δωμάτιο είναι κλεισμένο.</b> — The room is booked.</li>
<li><b class="say">Η πόρτα είναι ανοιγμένη.</b> — The door has been opened.</li>
</ul>
<h3>-οντας / -ώντας = while doing (like Polish <i>-ąc</i>)</h3>
<p>Never changes:</p>
<ul>
<li><b class="say">Μαθαίνω ελληνικά ακούγοντας μουσική.</b> — I learn Greek (by) listening to music. (<i>słuchając</i>)</li>
<li><b class="say">Πήγε στη δουλειά περπατώντας.</b> — He went to work on foot. (<i>idąc pieszo</i>)</li>
<li><b class="say">Τρώει βλέποντας τηλεόραση.</b> — She eats while watching TV.</li>
</ul>
<p>Formed from the present stem: γράφ-ω → <b class="say">γράφοντας</b>, μιλ-άω → <b class="say">μιλώντας</b>, κάν-ω → <b class="say">κάνοντας</b>.</p>
<div class="callout pl">🇵🇱 Both work just like Polish: <i>zamknięty</i> = <b class="say">κλεισμένος</b>, <i>czytając</i> = <b class="say">διαβάζοντας</b>.</div>`,
    exercises: [
      { type: 'cloze', el: 'Είμαι πολύ {κουρασμένη} σήμερα.', en: "I'm very tired today.", pl: 'Jestem dziś bardzo zmęczona.', hint: 'tired (f)' },
      { type: 'cloze', el: 'Το ασανσέρ είναι {χαλασμένο}.', en: 'The lift is broken.', pl: 'Winda jest zepsuta.', hint: 'broken (n)' },
      { type: 'cloze', el: 'Μαθαίνω λέξεις {ακούγοντας} τραγούδια.', en: 'I learn words by listening to songs.', pl: 'Uczę się słówek, słuchając piosenek.', hint: 'while listening' },
      { type: 'cloze', el: 'Ήρθε στο σπίτι {τρέχοντας}.', en: 'She came home running.', pl: 'Przybiegła do domu.', hint: 'while running (τρέχω)' },
      { type: 'cloze', el: 'Πήγαμε στην παραλία {περπατώντας}.', en: 'We walked to the beach.', pl: 'Poszliśmy na plażę pieszo.', hint: 'while walking (περπατάω)' },
      { type: 'mc', q: '"The shops are closed."', options: ['Τα μαγαζιά είναι κλειστά.', 'Τα μαγαζιά είναι κλείνοντας.', 'Τα μαγαζιά κλείνονται.'], answer: 'Τα μαγαζιά είναι κλειστά.' },
      { type: 'mc', q: 'μιλάω → while speaking', options: ['μιλώντας', 'μιλάοντας', 'μιλημένος'], answer: 'μιλώντας' },
      { type: 'type', en: 'married (f)', pl: 'zamężna', answer: 'παντρεμένη' },
    ],
  },
  {
    id: 'g37',
    emoji: '💬',
    after: 'u40',
    title: { en: 'Reported speech: είπε ότι…', pl: 'Mowa zależna: είπε ότι…' },
    body: `
<p>To report what someone said or thought, use <b class="say">ότι</b> or <b class="say">πως</b> (= <i>że</i>):</p>
<ul>
<li><b class="say">Λέει ότι είναι κουρασμένη.</b> — She says she's tired.</li>
<li><b class="say">Μου είπε πως θα έρθει αύριο.</b> — He told me he'd come tomorrow.</li>
<li><b class="say">Νομίζω ότι έχεις δίκιο.</b> — I think you're right.</li>
</ul>
<p>Questions: yes/no → <b class="say">αν</b> (whether); others keep their question word:</p>
<ul>
<li><b class="say">Με ρώτησε αν μιλάω ελληνικά.</b> — She asked me if I speak Greek.</li>
<li><b class="say">Δεν ξέρω πού μένει.</b> — I don't know where he lives.</li>
</ul>
<p>Commands / requests → <b class="say">να</b>: <b class="say">Μου είπε να περιμένω.</b> — He told me to wait.</p>
<p>Good news: <b>no tense shift</b>. Greek keeps the original tense, like Polish: <b class="say">Είπε ότι είναι άρρωστη.</b> — <i>Powiedziała, że jest chora.</i> (English: "that she <u>was</u> ill").</p>`,
    exercises: [
      { type: 'cloze', el: 'Ο Νίκος λέει {ότι} δεν μπορεί να έρθει.', en: "Nikos says he can't come.", pl: 'Nikos mówi, że nie może przyjść.', hint: 'that' },
      { type: 'cloze', el: 'Με ρώτησε {αν} είμαι παντρεμένη.', en: 'He asked me if I was married.', pl: 'Zapytał mnie, czy jestem mężatką.', hint: 'whether' },
      { type: 'cloze', el: 'Η μαμά μου είπε {να} φορέσω ζακέτα.', en: 'My mum told me to wear a cardigan.', pl: 'Mama kazała mi założyć sweter.', hint: 'to (command)' },
      { type: 'cloze', el: 'Δεν ξέρω {πού} είναι τα κλειδιά.', en: "I don't know where the keys are.", pl: 'Nie wiem, gdzie są klucze.', hint: 'where' },
      { type: 'mc', q: 'She said she was ill.', options: ['Είπε ότι είναι άρρωστη.', 'Είπε αν είναι άρρωστη.', 'Είπε να είναι άρρωστη.'], answer: 'Είπε ότι είναι άρρωστη.' },
      { type: 'mc', q: 'Ask him what time it starts.', options: ['Ρώτα τον τι ώρα αρχίζει.', 'Ρώτα τον ότι αρχίζει.', 'Ρώτα τον να αρχίζει.'], answer: 'Ρώτα τον τι ώρα αρχίζει.' },
      { type: 'type', en: 'I think (that) you are right.', pl: 'Myślę, że masz rację.', answer: 'Νομίζω ότι έχεις δίκιο / νομίζω πως έχεις δίκιο / νομίζω πως έχεις δίκαιο / νομίζω ότι έχεις δίκαιο' },
    ],
  },
  {
    id: 'g38',
    emoji: '🫥',
    after: 'u41',
    title: { en: 'Someone, no one, nothing', pl: 'Ktoś, nikt, nic' },
    body: `
<table>
<tr><th>some-</th><th>any- / no-</th></tr>
<tr><td><b class="say">κάποιος / κάποια / κάποιο</b> — someone</td><td><b class="say">κανένας / καμία / κανένα</b> — no one, none, any</td></tr>
<tr><td><b class="say">κάτι</b> — something</td><td><b class="say">τίποτα</b> — nothing, anything</td></tr>
<tr><td><b class="say">κάπου</b> — somewhere</td><td><b class="say">πουθενά</b> — nowhere, anywhere</td></tr>
<tr><td><b class="say">κάποτε</b> — once, at some time</td><td><b class="say">ποτέ</b> — never, ever</td></tr>
<tr><td><b class="say">κάπως</b> — somehow</td><td><b class="say">καθόλου</b> — not at all</td></tr>
</table>
<p>With a verb, the "no-" words need <b class="say">δεν</b> — double negation, exactly like Polish:</p>
<ul>
<li><b class="say">Δεν ήρθε κανένας.</b> — <i>Nikt nie przyszedł.</i></li>
<li><b class="say">Δεν πάω πουθενά.</b> — <i>Nigdzie nie idę.</i></li>
<li><b class="say">Δεν μου αρέσει καθόλου.</b> — <i>W ogóle mi się nie podoba.</i></li>
</ul>
<p>In questions they mean "any": <b class="say">Θέλεις τίποτα;</b> — Do you want anything? · <b class="say">Έχεις πάει ποτέ;</b> — Have you ever been?</p>
<div class="callout pl">🇵🇱 You already think this way: <i>nikt nic nigdy nie…</i> = <b class="say">κανένας… τίποτα… ποτέ… δεν…</b>. English speakers find this hard — you won't.</div>`,
    exercises: [
      { type: 'cloze', el: '{Κάποιος} χτυπάει την πόρτα.', en: "Someone's knocking at the door.", pl: 'Ktoś puka do drzwi.', hint: 'someone' },
      { type: 'cloze', el: 'Δεν θέλω {τίποτα}, ευχαριστώ.', en: "I don't want anything, thanks.", pl: 'Nic nie chcę, dziękuję.', hint: 'nothing' },
      { type: 'cloze', el: 'Δεν ήρθε {κανένας} στο πάρτι.', en: 'Nobody came to the party.', pl: 'Nikt nie przyszedł na imprezę.', hint: 'no one' },
      { type: 'cloze', el: 'Θέλω να πάμε {κάπου} ήσυχα.', en: "I want us to go somewhere quiet.", pl: 'Chcę, żebyśmy pojechali gdzieś, gdzie jest cicho.', hint: 'somewhere' },
      { type: 'cloze', el: 'Δεν μου αρέσει {καθόλου}.', en: "I don't like it at all.", pl: 'W ogóle mi się to nie podoba.', hint: 'not at all' },
      { type: 'mc', q: '"I didn\'t go anywhere."', options: ['Δεν πήγα πουθενά.', 'Πήγα πουθενά.', 'Δεν πήγα κάπου.'], answer: 'Δεν πήγα πουθενά.' },
      { type: 'mc', q: '"Do you want something?"', options: ['Θέλεις κάτι;', 'Θέλεις κάποιος;', 'Δεν θέλεις κάτι;'], answer: 'Θέλεις κάτι;' },
      { type: 'type', en: "I don't know anyone here.", pl: 'Nikogo tu nie znam.', answer: 'Δεν ξέρω κανέναν εδώ / δεν ξέρω κανένα εδώ / δεν γνωρίζω κανέναν εδώ' },
    ],
  },
  {
    id: 'g39',
    emoji: '🎯',
    after: 'u42',
    title: { en: 'Purpose: για να, χωρίς να, πριν να', pl: 'Cel: για να, χωρίς να, πριν να' },
    body: `
<p><b class="say">να</b> combines with other words to make useful links:</p>
<table>
<tr><td><b class="say">για να</b></td><td>in order to, so that</td><td><b class="say">Ήρθα για να σε δω.</b> — I came to see you.</td></tr>
<tr><td><b class="say">χωρίς να</b></td><td>without (doing)</td><td><b class="say">Έφυγε χωρίς να πληρώσει.</b> — He left without paying.</td></tr>
<tr><td><b class="say">πριν (να)</b></td><td>before (doing)</td><td><b class="say">Πριν φύγεις, πάρε ομπρέλα.</b> — Before you leave, take an umbrella.</td></tr>
<tr><td><b class="say">μέχρι να</b></td><td>until</td><td><b class="say">Περίμενε μέχρι να έρθω.</b> — Wait until I come.</td></tr>
<tr><td><b class="say">αντί να</b></td><td>instead of</td><td><b class="say">Αντί να διαβάζεις, βλέπεις τηλεόραση!</b> — Instead of studying, you're watching TV!</td></tr>
</table>
<p>After all of these, the verb changes for the person, as always: <b class="say">για να μάθω</b>, <b class="say">για να μάθεις</b>…</p>
<div class="callout pl">🇵🇱 <b class="say">για να</b> = <i>żeby</i>, <b class="say">χωρίς να</b> = <i>nie + -ąc</i> or <i>bez</i>: <b class="say">χωρίς να πει τίποτα</b> = <i>nic nie mówiąc</i>.</div>`,
    exercises: [
      { type: 'cloze', el: 'Μαθαίνω ελληνικά {για} να μιλάω με τους φίλους μου.', en: "I'm learning Greek to talk with my friends.", pl: 'Uczę się greckiego, żeby rozmawiać z przyjaciółmi.', hint: 'in order to: … να' },
      { type: 'cloze', el: 'Έφυγε {χωρίς} να πει αντίο.', en: 'She left without saying goodbye.', pl: 'Wyszła bez pożegnania.', hint: 'without: … να' },
      { type: 'cloze', el: 'Πλύνε τα χέρια σου {πριν} φας.', en: 'Wash your hands before you eat.', pl: 'Umyj ręce przed jedzeniem.', hint: 'before' },
      { type: 'cloze', el: 'Περίμενε {μέχρι} να σταματήσει η βροχή.', en: 'Wait until the rain stops.', pl: 'Poczekaj, aż przestanie padać.', hint: 'until: … να' },
      { type: 'cloze', el: '{Αντί} να παραπονιέσαι, βοήθησέ με!', en: 'Instead of complaining, help me!', pl: 'Zamiast narzekać, pomóż mi!', hint: 'instead of: … να' },
      { type: 'mc', q: '"I came to see you."', options: ['Ήρθα για να σε δω.', 'Ήρθα για σε δω.', 'Ήρθα να για σε δω.'], answer: 'Ήρθα για να σε δω.' },
      { type: 'type', en: 'I work to live.', pl: 'Pracuję, żeby żyć.', answer: 'Δουλεύω για να ζω / δουλεύω για να ζήσω' },
    ],
  },
  {
    id: 'g40',
    emoji: '🤔',
    after: 'u44',
    title: { en: 'Maybe, must, might: ίσως, πρέπει να, μπορεί να', pl: 'Może, musi, chyba: ίσως, πρέπει να, μπορεί να' },
    body: `
<p>Some words never change and just add <b class="say">να</b> + verb:</p>
<ul>
<li><b class="say">πρέπει να</b> — must, have to: <b class="say">Πρέπει να φύγω.</b> — I have to go.</li>
<li><b class="say">πρέπει να</b> — must be (guess): <b class="say">Πρέπει να είναι κουρασμένη.</b> — She must be tired.</li>
<li><b class="say">μπορεί να</b> — might: <b class="say">Μπορεί να βρέξει.</b> — It might rain.</li>
<li><b class="say">ίσως</b> (+ να or a normal verb) — maybe: <b class="say">Ίσως έρθω αργότερα.</b> — Maybe I'll come later.</li>
<li><b class="say">χρειάζεται να</b> — it's necessary to: <b class="say">Δεν χρειάζεται να έρθεις.</b> — You don't need to come.</li>
<li><b class="say">αξίζει να</b> — it's worth: <b class="say">Αξίζει να το δεις.</b> — It's worth seeing.</li>
</ul>
<p>Past obligation: <b class="say">έπρεπε να</b> — had to / should have: <b class="say">Έπρεπε να σου το πω.</b> — I should have told you.</p>
<div class="callout pl">🇵🇱 <b class="say">πρέπει</b> is like Polish <i>trzeba</i> — impersonal, one form. The person is shown by the verb after <b class="say">να</b>: <b class="say">πρέπει να πάω</b> = <i>muszę iść</i>, <b class="say">πρέπει να πας</b> = <i>musisz iść</i>.</div>`,
    exercises: [
      { type: 'cloze', el: '{Πρέπει} να πάρω τα φάρμακά μου.', en: 'I have to take my medicine.', pl: 'Muszę wziąć leki.', hint: 'must' },
      { type: 'cloze', el: '{Μπορεί} να αργήσω λίγο.', en: 'I might be a bit late.', pl: 'Mogę się trochę spóźnić.', hint: 'might' },
      { type: 'cloze', el: '{Ίσως} πάμε στη Νάξο το καλοκαίρι.', en: "Maybe we'll go to Naxos in summer.", pl: 'Może pojedziemy na Naksos latem.', hint: 'maybe' },
      { type: 'cloze', el: 'Δεν {χρειάζεται} να φέρεις τίποτα.', en: "You don't need to bring anything.", pl: 'Nie musisz nic przynosić.', hint: "it's necessary" },
      { type: 'cloze', el: '{Έπρεπε} να σε πάρω τηλέφωνο.', en: 'I should have called you.', pl: 'Powinnam była do ciebie zadzwonić.', hint: 'should have' },
      { type: 'mc', q: '"She must be at home." (a guess)', options: ['Πρέπει να είναι στο σπίτι.', 'Πρέπει είναι στο σπίτι.', 'Πρέπει να είμαι στο σπίτι.'], answer: 'Πρέπει να είναι στο σπίτι.' },
      { type: 'mc', q: '"We have to leave."', options: ['Πρέπει να φύγουμε.', 'Πρέπουμε να φύγουμε.', 'Πρέπει φύγουμε.'], answer: 'Πρέπει να φύγουμε.' },
      { type: 'type', en: "It's worth it.", pl: 'Warto.', answer: 'Αξίζει / αξίζει τον κόπο' },
    ],
  },
  {
    id: 'g41',
    emoji: '💪',
    after: 'u45',
    title: { en: 'Strong pronouns: εμένα, εσένα', pl: 'Mocne zaimki: εμένα, εσένα' },
    body: `
<p>Besides the short pronouns (με, σε, τον…), Greek has <b>strong</b> ones for emphasis and after prepositions:</p>
<table>
<tr><td><b class="say">εμένα</b></td><td>me</td><td><b class="say">εμάς</b></td><td>us</td></tr>
<tr><td><b class="say">εσένα</b></td><td>you</td><td><b class="say">εσάς</b></td><td>you (pl.)</td></tr>
<tr><td><b class="say">αυτόν / αυτήν / αυτό</b></td><td>him / her / it</td><td><b class="say">αυτούς / αυτές / αυτά</b></td><td>them</td></tr>
</table>
<p>After prepositions (often shortened): <b class="say">για μένα</b> (for me), <b class="say">με σένα</b> (with you), <b class="say">από μένα</b> (from me), <b class="say">σε σένα</b> (to you).</p>
<p>For emphasis, add them to the short pronoun:</p>
<ul>
<li><b class="say">Εμένα μου αρέσει.</b> — <i>I</i> like it. (<i>Mnie się podoba.</i>)</li>
<li><b class="say">Σε σένα το λέω!</b> — I'm telling <i>you</i>!</li>
<li><b class="say">Αυτόν τον ξέρω.</b> — <i>Him</i> I know.</li>
</ul>
<p>In short answers: <b class="say">— Ποιος; — Εγώ! / — Ποιον; — Εσένα!</b></p>
<div class="callout pl">🇵🇱 The pair <b class="say">με / εμένα</b> works like Polish <i>mię / mnie</i>, <b class="say">σε / εσένα</b> like <i>cię / ciebie</i>: short one normally, long one for emphasis or after prepositions.</div>`,
    exercises: [
      { type: 'cloze', el: 'Αυτό το δώρο είναι για {σένα}.', en: 'This present is for you.', pl: 'Ten prezent jest dla ciebie.', hint: 'you (after για)' },
      { type: 'cloze', el: '{Εμένα} μου αρέσει πολύ!', en: 'I like it a lot! (me, at least)', pl: 'Mnie się bardzo podoba!', hint: 'me (emphatic)' },
      { type: 'cloze', el: 'Έλα μαζί {μας}!', en: 'Come with us!', pl: 'Chodź z nami!', hint: 'us (short, after μαζί)' },
      { type: 'cloze', el: 'Ο Νίκος έκανε όλη τη δουλειά, όχι {εμείς}.', en: 'Nikos did all the work, not us.', pl: 'Nikos wykonał całą pracę, nie my.', hint: 'we (subject)' },
      { type: 'mc', q: '— Ποιον ψάχνεις; — ___!', options: ['Εσένα', 'Εσύ', 'Σε'], answer: 'Εσένα' },
      { type: 'mc', q: '"Is it for me?"', options: ['Είναι για μένα;', 'Είναι για με;', 'Είναι για εγώ;'], answer: 'Είναι για μένα;' },
      { type: 'type', en: 'with you (one person)', pl: 'z tobą', answer: 'με σένα / μαζί σου / με εσένα' },
    ],
  },
];
