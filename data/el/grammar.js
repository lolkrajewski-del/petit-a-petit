// Grammar lessons. Each one contrasts Greek with Polish and English (Polish
// helps a lot here: Greek has cases, three genders, verb aspect and drops the subject,
// just like Polish), and ends with practice items. After the lesson, the practice items
// join the spaced-repetition reviews, so the rules are retrieved again and again instead
// of read once and forgotten.
//
// Each one opens with its rule in a sentence or two ("In short"), so that it can be read in ten
// seconds. Then it says why it works like that, gives the forms in full tables and puts the
// things that get mixed up side by side. (B2 and C1: b2.js, c1.js.) A test checks this structure
// and compares the verb tables with the conjugation data.
//
// In the HTML, <b class="say">…</b> marks Greek that can be tapped to hear it; "say quiet" does
// the same without the icon, for single words in tables, where it would drop to a line of its own.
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
<div class="callout tip">📌 <b>In short:</b> Greek has three genders, like Polish, and the <b>article</b> in front shows which: <b class="say">ο</b> (<i>ten</i>), <b class="say">η</b> (<i>ta</i>), <b class="say">το</b> (<i>to</i>). Learn the two as one piece: <b class="say">ο καφές, η μέρα, το σπίτι</b>.</div>
<table>
<tr><th></th><th>masculine</th><th>feminine</th><th>neuter</th></tr>
<tr><td>the</td><td><b class="say quiet">ο φίλος</b></td><td><b class="say quiet">η μέρα</b></td><td><b class="say quiet">το σπίτι</b></td></tr>
<tr><td>a, one</td><td><b class="say quiet">ένας φίλος</b></td><td><b class="say quiet">μια μέρα</b></td><td><b class="say quiet">ένα σπίτι</b></td></tr>
<tr><td>the, several</td><td><b class="say quiet">οι φίλοι</b></td><td><b class="say quiet">οι μέρες</b></td><td><b class="say quiet">τα σπίτια</b></td></tr>
</table>
<h3>The ending gives the gender away</h3>
<table>
<tr><td>masculine</td><td><b>-ος, -ας, -ης</b></td><td><b class="say">ο φίλος, ο άντρας, ο φοιτητής</b></td></tr>
<tr><td>feminine</td><td><b>-α, -η</b></td><td><b class="say quiet">η γυναίκα, η πόλη</b></td></tr>
<tr><td>neuter</td><td><b>-ο, -ι, -μα</b></td><td><b class="say">το νερό, το παιδί, το πρόβλημα</b></td></tr>
</table>
<p>A handy rule: a masculine noun nearly always ends in <b>-ς</b>. Words borrowed from other languages are neuter and never change: <b class="say">το ταξί, το μετρό, το πάρτι</b>.</p>
<div class="callout pl">🇵🇱 The genders often match: <i>dziecko</i> and <b class="say">το παιδί</b> are both neuter. But not always: <i>kawa</i> is feminine and <b class="say">ο καφές</b> masculine, and <b class="say">το κορίτσι</b> (girl) is neuter, just like Polish <i>dziewczę</i>.</div>
<h3>The or a?</h3>
<table>
<tr><th>new, "some": ένας, μια, ένα</th><th>known, or in general: ο, η, το</th></tr>
<tr><td><b class="say">Έχω ένα παιδί.</b><br>I have a child.</td><td><b class="say">Το παιδί κοιμάται.</b><br>The child is asleep.</td></tr>
<tr><td><b class="say">Είναι μια καλή ιδέα.</b><br>It's a good idea.</td><td><b class="say">Μου αρέσει ο καφές.</b><br>I like coffee.</td></tr>
</table>
<div class="callout pl">🇵🇱 Polish has no articles, and Greek uses them even more than English does. They stand before names too: <b class="say">η Άννα, ο Νίκος</b>, and before countries: <b class="say">η Πολωνία, η Ελλάδα</b>. A bare <b class="say">Άννα</b> you only say when you call her.</div>
<div class="callout tip">⚠️ "The" and "a" also have to agree. <s>Ο σπίτι</s> → <b class="say">το σπίτι</b>, <s>ένα φίλος</s> → <b class="say">ένας φίλος</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Είμαι</b> is "I am", <b class="say">έχω</b> is "I have". The ending says who it is, so the pronoun can stay out, as in Polish: <b class="say">Είμαι από την Πολωνία</b> — Jestem z Polski.</div>
<table>
<tr><th></th><th>είμαι, być</th><th>έχω, mieć</th></tr>
<tr><td>εγώ</td><td><b class="say">είμαι</b> — jestem</td><td><b class="say">έχω</b> — mam</td></tr>
<tr><td>εσύ</td><td><b class="say">είσαι</b> — jesteś</td><td><b class="say">έχεις</b> — masz</td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say">είναι</b> — jest</td><td><b class="say">έχει</b> — ma</td></tr>
<tr><td>εμείς</td><td><b class="say">είμαστε</b> — jesteśmy</td><td><b class="say">έχουμε</b> — mamy</td></tr>
<tr><td>εσείς</td><td><b class="say">είστε</b> — jesteście</td><td><b class="say">έχετε</b> — macie</td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say">είναι</b> — są</td><td><b class="say">έχουν</b> — mają</td></tr>
</table>
<p><b class="say">Είναι</b> does two jobs, "is" and "are". The rest of the sentence tells you which.</p>
<div class="callout pl">🇵🇱 Say <b class="say">εγώ, εσύ</b> only to stress or contrast, just like <i>ja, ty</i>: <b class="say">Εγώ είμαι η Άννα, όχι αυτή!</b> — <i>To ja jestem Anna, nie ona!</i></div>
<h3>Polite "you": εσείς</h3>
<p>To a stranger you use the "you all" form, also for one person: <b class="say">Από πού είστε;</b> — <i>Skąd pan / pani jest?</i> There is no separate word for <i>pan</i> or <i>pani</i> in the verb, the plural does the job.</p>
<h3>How old are you?</h3>
<table>
<tr><th>Greek: "I am"</th><th>Polish: "I have"</th></tr>
<tr><td><b class="say">Είμαι τριάντα χρονών.</b></td><td>Mam trzydzieści lat.</td></tr>
<tr><td><b class="say">Πόσων χρονών είσαι;</b></td><td>Ile masz lat?</td></tr>
</table>
<div class="callout tip">⚠️ For once Polish misleads you and English helps: <s>έχω τριάντα χρόνια</s> is wrong. You <b>are</b> thirty, "of thirty years".</div>
<p>Hunger, thirst and cold are separate verbs, not "to have": <b class="say">πεινάω</b> (I'm hungry), <b class="say">διψάω</b> (I'm thirsty), <b class="say">κρυώνω</b> (I'm cold).</p>`,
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
<div class="callout tip">📌 <b>In short:</b> Greek verbs are listed in the "I" form, and most of them end in <b>-ω</b>: <b class="say">γράφω</b>. Change the ending and you change the person: <b class="say">γράφεις</b> — you write.</div>
<table>
<tr><th></th><th>γράφω, write</th><th>μένω, live</th><th>ending</th></tr>
<tr><td>εγώ</td><td><b class="say quiet">γράφω</b></td><td><b class="say quiet">μένω</b></td><td><b>-ω</b></td></tr>
<tr><td>εσύ</td><td><b class="say quiet">γράφεις</b></td><td><b class="say quiet">μένεις</b></td><td><b>-εις</b></td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say quiet">γράφει</b></td><td><b class="say quiet">μένει</b></td><td><b>-ει</b></td></tr>
<tr><td>εμείς</td><td><b class="say quiet">γράφουμε</b></td><td><b class="say quiet">μένουμε</b></td><td><b>-ουμε</b></td></tr>
<tr><td>εσείς</td><td><b class="say quiet">γράφετε</b></td><td><b class="say quiet">μένετε</b></td><td><b>-ετε</b></td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say quiet">γράφουν</b></td><td><b class="say quiet">μένουν</b></td><td><b>-ουν</b></td></tr>
</table>
<p>One table is enough for dozens of verbs: <b class="say">θέλω</b> (want), <b class="say">κάνω</b> (do), <b class="say">πίνω</b> (drink), <b class="say">δουλεύω</b> (work), <b class="say">διαβάζω</b> (read), <b class="say">καταλαβαίνω</b> (understand). The stress stays where it was: <b class="say">καταλαβαίνω, καταλαβαίνεις</b>.</p>
<ul>
<li><b class="say">Πού μένεις;</b> — <i>Where do you live?</i></li>
<li><b class="say">Πίνουμε καφέ κάθε πρωί.</b> — <i>We drink coffee every morning.</i></li>
<li><b class="say">Δεν καταλαβαίνω.</b> — <i>I don't understand.</i></li>
</ul>
<div class="callout pl">🇵🇱 It works like <i>piszę, piszesz, pisze</i>: the person is in the ending. Only the dictionary is different. Polish lists <i>pisać</i>, Greek lists "I write", because it has no form like <i>pisać</i> at all.</div>
<h3>One present for two English ones</h3>
<p><b class="say">Γράφω</b> is both "I write" and "I'm writing". That's why <b class="say">Τι κάνεις;</b> is both "What are you doing?" and "How are you?".</p>
<div class="callout tip">👂 <b>-εις</b> [is] and <b>-ει</b> [i] differ only in the final s. The spelling (ει, not ι) is something to remember for writing. When you listen, wait for the <b>s</b>: with it "you", without it "he, she".</div>`,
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
<div class="callout tip">📌 <b>In short:</b> There is no infinitive in Greek, no word for <i>iść</i> or "to go". You say "I want <b>that I go</b>": <b class="say">θέλω να πάω</b>. Both verbs show the person.</div>
<table>
<tr><th></th><th>want to go</th><th>can go</th></tr>
<tr><td>εγώ</td><td><b class="say quiet">θέλω να πάω</b></td><td><b class="say quiet">μπορώ να πάω</b></td></tr>
<tr><td>εσύ</td><td><b class="say quiet">θέλεις να πας</b></td><td><b class="say quiet">μπορείς να πας</b></td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say quiet">θέλει να πάει</b></td><td><b class="say quiet">μπορεί να πάει</b></td></tr>
<tr><td>εμείς</td><td><b class="say quiet">θέλουμε να πάμε</b></td><td><b class="say quiet">μπορούμε να πάμε</b></td></tr>
<tr><td>εσείς</td><td><b class="say quiet">θέλετε να πάτε</b></td><td><b class="say quiet">μπορείτε να πάτε</b></td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say quiet">θέλουν να πάνε</b></td><td><b class="say quiet">μπορούν να πάνε</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Think of <i>żebym, żebyś</i>: <i>chcę, <b>żebyś poszła</b></i> is <b class="say">θέλω να πας</b>. Greek uses this pattern always, even about yourself, as if you said <i>chcę, żebym poszła</i>. The little word <b class="say">να</b> is your <i>żeby</i>.</div>
<h3>One person or two</h3>
<p>Because the second verb has a person of its own, you can change just one of them:</p>
<ul>
<li><b class="say">Θέλω να πάω.</b> — <i>I want to go.</i> (I want, I go)</li>
<li><b class="say">Θέλω να πας.</b> — <i>I want you to go.</i> (I want, you go)</li>
</ul>
<h3>Must: πρέπει να</h3>
<p><b class="say">Πρέπει</b> never changes, like <i>trzeba</i>. Only the verb after <b class="say">να</b> tells who must: <b class="say">Πρέπει να φύγω.</b> — <i>I have to leave.</i> <b class="say">Πρέπει να φύγουμε.</b> — <i>We have to leave.</i></p>
<h3>A second form after να</h3>
<p>Many verbs look different here: <b class="say">τρώω</b> but <b class="say">να φάω</b> (eat), <b class="say">πίνω</b> but <b class="say">να πιω</b> (drink), <b class="say">βλέπω</b> but <b class="say">να δω</b> (see), <b class="say">λέω</b> but <b class="say">να πω</b> (say), <b class="say">γράφω</b> but <b class="say">να γράψω</b> (write). This is the form for doing something <b>once</b>. It gets its own lessons. For now learn these few as they are.</p>
<div class="callout tip">⚠️ <s>Θέλω πάω</s> and <s>θέλω να πάει</s> (for yourself) are wrong. Never without <b class="say">να</b>, and the ending must match the person.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> The plural changes both the article and the ending: <b class="say">ο φίλος</b> → <b class="say">οι φίλοι</b>, <b class="say">το βιβλίο</b> → <b class="say">τα βιβλία</b>. The last letters tell you which pattern to use.</div>
<table>
<tr><th>ending</th><th>becomes</th><th>example</th></tr>
<tr><td>ο <b>-ος</b></td><td>οι <b>-οι</b></td><td><b class="say">ο φίλος</b> → <b class="say">οι φίλοι</b><br>friend</td></tr>
<tr><td>ο <b>-ας, -ης</b></td><td>οι <b>-ες</b></td><td><b class="say">ο φοιτητής</b> → <b class="say">οι φοιτητές</b><br>student</td></tr>
<tr><td>η <b>-α, -η</b></td><td>οι <b>-ες</b></td><td><b class="say">η μέρα</b> → <b class="say">οι μέρες</b><br>day</td></tr>
<tr><td>το <b>-ο</b></td><td>τα <b>-α</b></td><td><b class="say">το βιβλίο</b> → <b class="say">τα βιβλία</b><br>book</td></tr>
<tr><td>το <b>-ι</b></td><td>τα <b>-ια</b></td><td><b class="say">το παιδί</b> → <b class="say">τα παιδιά</b><br>child</td></tr>
<tr><td>το <b>-μα</b></td><td>τα <b>-ματα</b></td><td><b class="say">το πρόβλημα</b> → <b class="say">τα προβλήματα</b><br>problem</td></tr>
</table>
<h3>Easier than it looks</h3>
<ul>
<li>Articles: masculine and feminine share <b class="say">οι</b>, neuter has <b class="say">τα</b>.</li>
<li>Endings: people and feminine things mostly end in <b>-ες</b>, neuter always ends in <b>-α</b>.</li>
</ul>
<div class="callout pl">🇵🇱 Neuter plurals in <b>-α</b> are your own: <i>okno, okna</i> and <b class="say">βιβλίο, βιβλία</b>. It's the same old ending.</div>
<h3>Small surprises</h3>
<ul>
<li><b class="say">η πόλη</b> (city) and similar words have an older plural: <b class="say">οι πόλεις</b></li>
<li>the stress can move: <b class="say">το πρόβλημα</b>, but <b class="say">τα προβλήματα</b>, because it can't be further back than the third syllable from the end</li>
<li>borrowed words don't change: <b class="say">το ταξί</b>, <b class="say">τα ταξί</b>. Only the article shows the number.</li>
</ul>
<div class="callout tip">👂 <b>-οι</b> is pronounced [i], so <b class="say">οι φίλοι</b> sounds [i FI-li].</div>
<div class="callout tip">💡 <b class="say">Παιδιά!</b> is also how you address friends of any age: <b class="say">Γεια σας, παιδιά!</b> — <i>Cześć wszystkim!</i></div>`,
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
<div class="callout tip">📌 <b>In short:</b> Greek has cases too, but far fewer than Polish. The thing you want, see or have takes the <b>accusative</b> (biernik): <b class="say">ο καφές</b> is here, but <b class="say">θέλω <u>τον καφέ</u></b>.</div>
<table>
<tr><th></th><th>who? what?</th><th>whom? what?</th></tr>
<tr><td>masculine</td><td><b class="say quiet">ο καφές, ο φίλος</b></td><td><b class="say">τον καφέ, τον φίλο</b></td></tr>
<tr><td>feminine</td><td><b class="say quiet">η πόλη, η Άννα</b></td><td><b class="say">την πόλη, την Άννα</b></td></tr>
<tr><td>neuter</td><td><b class="say quiet">το νερό</b></td><td><b class="say quiet">το νερό</b></td></tr>
<tr><td>a (masculine)</td><td><b class="say quiet">ένας καφές</b></td><td><b class="say quiet">έναν καφέ</b></td></tr>
</table>
<p>Two things to do, and only one of them is new:</p>
<ul>
<li>change the article: <b class="say">ο</b> → <b class="say">τον</b>, <b class="say">η</b> → <b class="say">την</b>, <b class="say">ένας</b> → <b class="say">έναν</b>. The rest stays as it was.</li>
<li>with a masculine noun, <b>take off the final -ς</b>: <b class="say">καφές</b> → <b class="say">καφέ</b>, <b class="say">φίλος</b> → <b class="say">φίλο</b></li>
</ul>
<table>
<tr><th>the subject</th><th>the object</th></tr>
<tr><td><b class="say">Ο Νίκος είναι εδώ.</b><br>Nikos is here.</td><td><b class="say">Βλέπω τον Νίκο.</b><br>I can see Nikos.</td></tr>
<tr><td><b class="say">Η μπίρα είναι κρύα.</b><br>The beer is cold.</td><td><b class="say">Θέλω μια μπίρα.</b><br>I'd like a beer.</td></tr>
</table>
<div class="callout pl">🇵🇱 It's <i>kawa</i> and <i>chcę kaw<b>ę</b></i>. In Polish the ending of the noun changes, in Greek mainly the article does, so that is where to look.</div>
<h3>After prepositions: always this case</h3>
<p><b class="say">Από, με, για, χωρίς</b> and all the others take the accusative: <b class="say">από την Πολωνία</b> (from Poland), <b class="say">με τον Νίκο</b> (with Nikos), <b class="say">για την Άννα</b> (for Anna), <b class="say">χωρίς ζάχαρη</b> (without sugar).</p>
<div class="callout pl">🇵🇱 Polish needs a different case after each of them (<i>z Nikosem, dla Anny, bez cukru</i>). Greek has one answer for all.</div>
<div class="callout tip">💡 The -ν of <b class="say">την</b> and <b class="say">τον</b> often drops before a consonant, mostly with <b class="say">την</b>: <b class="say">τη μέρα</b>. You'll see both, and neither is a mistake for you.</div>
<div class="callout tip">⚠️ <s>Θέλω ένας καφές</s> is the most common slip in a café. <b class="say">Θέλω <u>έναν καφέ</u>.</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Δεν</b> before the verb is Polish <i>nie</i>: <b class="say">Δεν καταλαβαίνω.</b> A yes / no question is just your voice going up, and the Greek question mark looks like <b>;</b></div>
<h3>Saying no</h3>
<ul>
<li><b class="say">Δεν μιλάω γερμανικά.</b> — <i>I don't speak German.</i></li>
<li><b class="say">Δεν είμαι κουρασμένη.</b> — <i>I'm not tired.</i></li>
</ul>
<table>
<tr><td><b class="say quiet">τίποτα</b></td><td>nothing, nic</td><td><b class="say">Δεν θέλω τίποτα.</b> — <i>I don't want anything.</i></td></tr>
<tr><td><b class="say quiet">ποτέ</b></td><td>never, nigdy</td><td><b class="say">Δεν πάω ποτέ.</b> — <i>I never go.</i></td></tr>
<tr><td><b class="say quiet">κανένας</b></td><td>nobody, nikt</td><td><b class="say">Δεν είναι κανένας εδώ.</b> — <i>There's nobody here.</i></td></tr>
<tr><td><b class="say quiet">πια</b></td><td>no longer, już nie</td><td><b class="say">Δεν δουλεύω πια.</b> — <i>I don't work any more.</i></td></tr>
</table>
<div class="callout pl">🇵🇱 Two negatives together are correct: <i>nic nie chcę</i> = <b class="say">δεν θέλω τίποτα</b>. Your Polish instinct works, English doesn't.</div>
<h3>Asking</h3>
<p><b class="say">Μιλάς ελληνικά.</b> is "You speak Greek", <b class="say">Μιλάς ελληνικά;</b> is "Do you speak Greek?". No word for <i>czy</i>, no "do".</p>
<table>
<tr><td><b class="say quiet">τι;</b></td><td>what, co</td><td><b class="say">Τι θέλεις;</b> — <i>What do you want?</i></td></tr>
<tr><td><b class="say quiet">πού;</b></td><td>where, gdzie</td><td><b class="say">Πού μένεις;</b> — <i>Where do you live?</i></td></tr>
<tr><td><b class="say quiet">πότε;</b></td><td>when, kiedy</td><td><b class="say">Πότε έρχεσαι;</b> — <i>When are you coming?</i></td></tr>
<tr><td><b class="say quiet">πώς;</b></td><td>how, jak</td><td><b class="say">Πώς σε λένε;</b> — <i>What's your name?</i></td></tr>
<tr><td><b class="say quiet">γιατί;</b></td><td>why, dlaczego</td><td><b class="say">Γιατί δεν τρως;</b> — <i>Why aren't you eating?</i></td></tr>
<tr><td><b class="say">ποιος; ποια; ποιο;</b></td><td>who, which</td><td><b class="say">Ποιος είναι;</b> — <i>Who is it?</i></td></tr>
<tr><td><b class="say quiet">πόσο;</b></td><td>how much, ile</td><td><b class="say">Πόσο κάνει;</b> — <i>How much is it?</i></td></tr>
</table>
<p><b class="say">Ποιος</b> agrees like an adjective, and so does <b class="say">πόσοι, πόσες, πόσα</b> (how many): <b class="say">Πόσα παιδιά έχεις;</b></p>
<h3>The accent makes the question</h3>
<table>
<tr><th>with accent</th><th>without, or elsewhere</th></tr>
<tr><td><b class="say">πού;</b><br>where?</td><td><b class="say">που</b><br>who, which, that</td></tr>
<tr><td><b class="say">πώς;</b><br>how?</td><td><b class="say">πως</b><br>that (że)</td></tr>
<tr><td><b class="say">πότε;</b><br>when?</td><td><b class="say">ποτέ</b><br>never</td></tr>
</table>
<div class="callout tip">💡 <b class="say">Γιατί</b> is both <i>dlaczego</i> and <i>bo</i>: <b class="say">Γιατί δεν έρχεσαι; — Γιατί είμαι κουρασμένη.</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> When the dictionary form is stressed <b>on the ending</b>, the verb follows one of two patterns: <b class="say">μιλάω</b> with <b>-ας, -άει</b>, or <b class="say">μπορώ</b> with <b>-είς, -εί</b>.</div>
<table>
<tr><th></th><th>μιλάω, speak</th><th>μπορώ, can</th></tr>
<tr><td>εγώ</td><td><b class="say quiet">μιλάω</b></td><td><b class="say quiet">μπορώ</b></td></tr>
<tr><td>εσύ</td><td><b class="say quiet">μιλάς</b></td><td><b class="say quiet">μπορείς</b></td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say quiet">μιλάει</b></td><td><b class="say quiet">μπορεί</b></td></tr>
<tr><td>εμείς</td><td><b class="say quiet">μιλάμε</b></td><td><b class="say quiet">μπορούμε</b></td></tr>
<tr><td>εσείς</td><td><b class="say quiet">μιλάτε</b></td><td><b class="say quiet">μπορείτε</b></td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say quiet">μιλάνε</b></td><td><b class="say quiet">μπορούν</b></td></tr>
</table>
<h3>Who belongs where</h3>
<ul>
<li>like <b class="say">μιλάω</b>: <b class="say">αγαπάω</b> (love), <b class="say">ρωτάω</b> (ask), <b class="say">ξεχνάω</b> (forget), <b class="say">πεινάω</b> (be hungry), <b class="say">περπατάω</b> (walk), <b class="say">ξυπνάω</b> (wake up)</li>
<li>like <b class="say">μπορώ</b>: <b class="say">ζω</b> (live), <b class="say">οδηγώ</b> (drive), <b class="say">τηλεφωνώ</b> (phone), <b class="say">προτιμώ</b> (prefer), <b class="say">συμφωνώ</b> (agree)</li>
</ul>
<p>The second pattern is nearly the same as <b class="say">γράφω</b>: <b class="say">γράφεις, γράφει, γράφουμε</b> and <b class="say">μπορείς, μπορεί, μπορούμε</b>. Only the stress has moved to the end.</p>
<div class="callout tip">💡 The -άω verbs have a short twin: <b class="say">μιλάω</b> or <b class="say">μιλώ</b>, <b class="say">μιλάει</b> or <b class="say">μιλά</b>, <b class="say">μιλάνε</b> or <b class="say">μιλούν</b>. All are correct. The long ones are more common in conversation.</div>
<div class="callout pl">🇵🇱 Polish has such groups too: <i>czytam, czytasz</i> and <i>piszę, piszesz</i>. The dictionary form tells you the group: does it end in <b>-άω</b> or in <b>-ώ</b>?</div>
<ul>
<li><b class="say">Μιλάς πολωνικά;</b> — <i>Do you speak Polish?</i></li>
<li><b class="say">Μπορείτε να μιλάτε πιο αργά;</b> — <i>Could you speak more slowly?</i></li>
<li><b class="say">Ζούμε στην Αθήνα.</b> — <i>We live in Athens.</i></li>
</ul>
<div class="callout tip">⚠️ The accent is part of the word. <b class="say">Μιλάμε</b> with the stress in the wrong place is hard to understand, so learn each verb aloud.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> One little word, <b class="say">σε</b>, covers "in, at, on, to". Before an article the two melt together: σε + το = <b class="say">στο</b>. <b class="say">Είμαι στο σπίτι</b>, <b class="say">πάω στο σπίτι</b>.</div>
<table>
<tr><th>σε +</th><th>becomes</th><th>example</th></tr>
<tr><td>τον</td><td><b class="say quiet">στον</b></td><td><b class="say">στον σταθμό</b> — <i>at, to the station</i></td></tr>
<tr><td>την</td><td><b class="say quiet">στην, στη</b></td><td><b class="say">στην Αθήνα</b> — <i>in, to Athens</i></td></tr>
<tr><td>το</td><td><b class="say quiet">στο</b></td><td><b class="say">στο σπίτι</b> — <i>at home, home</i></td></tr>
<tr><td>τους</td><td><b class="say quiet">στους</b></td><td><b class="say">στους φίλους μου</b> — <i>to my friends</i></td></tr>
<tr><td>τις</td><td><b class="say quiet">στις</b></td><td><b class="say">στις πέντε</b> — <i>at five</i></td></tr>
<tr><td>τα</td><td><b class="say quiet">στα</b></td><td><b class="say">στα νησιά</b> — <i>on, to the islands</i></td></tr>
</table>
<p>The noun after it stands in the object case, so masculine words lose their -ς: <b class="say">ο σταθμός</b>, but <b class="say">στον σταθμό</b>.</p>
<div class="callout pl">🇵🇱 Polish has <i>w, na, do, nad</i>, and changes the case as well: <i><b>w</b> Atenach, <b>do</b> Aten, <b>na</b> Krecie, <b>nad</b> morzem</i>. Greek says <b class="say">σε</b> for all of them. Whether you are there or on your way is clear from the verb: <b class="say">Είμαι στη θάλασσα.</b> <b class="say">Πάω στη θάλασσα.</b></div>
<p>"From" is <b class="say">από</b>: <b class="say">από την Αθήνα</b> — <i>z Aten</i>.</p>
<h3>Time</h3>
<table>
<tr><th>when?</th><th>Greek</th><th>note</th></tr>
<tr><td>at five</td><td><b class="say quiet">στις πέντε</b></td><td>hours are feminine, several</td></tr>
<tr><td>at one</td><td><b class="say quiet">στη μία</b></td><td>only one, so singular</td></tr>
<tr><td>on Monday</td><td><b class="say quiet">τη Δευτέρα</b></td><td>no <b class="say">σε</b>, just the article</td></tr>
<tr><td>in May</td><td><b class="say quiet">τον Μάιο</b></td><td>no <b class="say">σε</b> either</td></tr>
<tr><td>in the morning</td><td><b class="say quiet">το πρωί</b></td><td></td></tr>
</table>
<div class="callout tip">⚠️ <s>Στη Δευτέρα</s>, <s>στον Μάιο</s>: for days, months and parts of the day leave <b class="say">σε</b> out.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> An adjective agrees with its noun and usually stands <b>before</b> it, as in Polish: <b class="say">καλός φίλος, καλή μέρα, καλό παιδί</b> — dobry, dobra, dobre.</div>
<table>
<tr><th></th><th>masculine</th><th>feminine</th><th>neuter</th></tr>
<tr><td>one</td><td><b class="say quiet">καλός</b></td><td><b class="say quiet">καλή</b></td><td><b class="say quiet">καλό</b></td></tr>
<tr><td>several</td><td><b class="say quiet">καλοί</b></td><td><b class="say quiet">καλές</b></td><td><b class="say quiet">καλά</b></td></tr>
</table>
<p>The endings are the same as those of the nouns: <b class="say">καλ<u>ός</u> φίλ<u>ος</u></b>, <b class="say">καλ<u>ά</u> παιδι<u>ά</u></b>. But they don't have to rhyme: <b class="say">ο καλός φοιτητής</b>, <b class="say">η μεγάλη πόρτα</b>.</p>
<div class="callout pl">🇵🇱 You do this without thinking: <i>dobry, dobra, dobre, dobrzy, dobre</i>. Greek is even simpler, because there are only three plural forms and "good" for men and boys is just <b class="say">καλοί</b>.</div>
<h3>Feminine in -α</h3>
<p>After a vowel the feminine ends in <b>-α</b>: <b class="say">ωραίος</b> → <b class="say">ωραία</b> (beautiful), <b class="say">νέος</b> → <b class="say">νέα</b> (new, young), <b class="say">παλιός</b> → <b class="say">παλιά</b> (old). After a consonant it is usually <b>-η</b>: <b class="say">μεγάλος</b> → <b class="say">μεγάλη</b>.</p>
<h3>With an article</h3>
<p>The article stays in front of both: <b class="say">το καινούργιο σπίτι</b> — <i>the new house</i>. After "to be" there's no article: <b class="say">Το σπίτι είναι καινούργιο.</b> — <i>The house is new.</i></p>
<h3>The object case</h3>
<p>Masculine adjectives lose their -ς together with the noun: <b class="say">ο καλός φίλος</b>, but <b class="say">έχω έναν καλ<u>ό</u> φίλ<u>ο</u></b>.</p>
<h3>Never changing</h3>
<p>Borrowed colours stay as they are: <b class="say">μπλε</b> (blue), <b class="say">γκρι</b> (grey), <b class="say">ροζ</b> (pink), <b class="say">καφέ</b> (brown): <b class="say">μια μπλε θάλασσα</b>.</p>
<div class="callout tip">⚠️ Languages are neuter plural, so the adjective is too: <b class="say">Τα ελληνικά είναι <u>δύσκολα</u>.</b> — <i>Greek is difficult.</i></div>`,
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
<div class="callout tip">📌 <b>In short:</b> "My, your, his" stand <b>after</b> the noun, and the noun keeps its article: <b class="say">ο φίλος μου</b> — literally "the friend of me".</div>
<table>
<tr><td><b class="say">ο φίλος μου</b></td><td>my friend</td></tr>
<tr><td><b class="say">ο φίλος σου</b></td><td>your friend</td></tr>
<tr><td><b class="say">ο φίλος του</b></td><td>his friend</td></tr>
<tr><td><b class="say">ο φίλος της</b></td><td>her friend</td></tr>
<tr><td><b class="say">ο φίλος μας</b></td><td>our friend</td></tr>
<tr><td><b class="say">ο φίλος σας</b></td><td>your friend (several people, or polite)</td></tr>
<tr><td><b class="say">ο φίλος τους</b></td><td>their friend</td></tr>
</table>
<p>These words never change, whatever the noun is: <b class="say">η μητέρα μου</b> (my mother), <b class="say">το σπίτι μου</b> (my house), <b class="say">οι γονείς μου</b> (my parents).</p>
<div class="callout pl">🇵🇱 <i>Mój, moja, moje, moi</i>: four forms and more. In Greek there's one <b class="say">μου</b>. Compare it with <i>brat <b>mi</b> pomógł</i> or <i>dom <b>jego</b> matki</i>: a small word that depends on the person, not on the thing.</div>
<h3>Whose mother is it?</h3>
<p>Greek has no word like <i>swój</i>. <b class="say">Η Άννα αγαπάει τη μητέρα της.</b> is both <i>Anna kocha <b>swoją</b> mamę</i> and <i>…<b>jej</b> mamę</i> (somebody else's). The situation decides.</p>
<h3>With an adjective</h3>
<p>It can slip in between: <b class="say">ο καλός μου φίλος</b> or <b class="say">ο καλός φίλος μου</b> — <i>my good friend</i>.</p>
<div class="callout tip">👂 The little word leans on the noun and has no stress of its own. If the noun is stressed on the third syllable from the end, it gets a <b>second</b> accent: <b class="say">το όνομα</b>, but <b class="say">το όνομά μου</b> (my name).</div>
<div class="callout tip">⚠️ Two typical slips: leaving out the article (<s>φίλος μου είναι</s> → <b class="say">ο φίλος μου είναι</b>) and putting "my" in front (<s>μου φίλος</s>).</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Only <b>one, three</b> and <b>four</b> change with the gender of the noun. For the time, hours are feminine, "past" is <b class="say">και</b> and "to" is <b class="say">παρά</b>.</div>
<table>
<tr><th></th><th>masculine</th><th>feminine</th><th>neuter</th></tr>
<tr><td>1</td><td><b class="say quiet">ένας</b></td><td><b class="say quiet">μία</b></td><td><b class="say quiet">ένα</b></td></tr>
<tr><td>3</td><td><b class="say quiet">τρεις</b></td><td><b class="say quiet">τρεις</b></td><td><b class="say quiet">τρία</b></td></tr>
<tr><td>4</td><td><b class="say quiet">τέσσερις</b></td><td><b class="say quiet">τέσσερις</b></td><td><b class="say quiet">τέσσερα</b></td></tr>
</table>
<ul>
<li><b class="say">τρεις γυναίκες</b> — <i>three women</i> · <b class="say">τρία παιδιά</b> — <i>three children</i></li>
<li><b class="say">τέσσερις μέρες</b> — <i>four days</i> · <b class="say">τέσσερα βιβλία</b> — <i>four books</i></li>
</ul>
<p>The same happens in 13, 14, 23, 24, and in the hundreds: <b class="say">διακόσιοι, διακόσιες, διακόσια</b> (200). All the others never change: <b class="say">πέντε μέρες, πέντε παιδιά</b>.</p>
<div class="callout pl">🇵🇱 Polish has <i>dwaj, dwie, dwa</i> and <i>trzej, trzy</i>, so this will feel modest. And after a number Greek has the ordinary plural, with nothing like <i>pięć dom<b>ów</b>, pięcioro dzieci</i>.</div>
<h3>What time is it?</h3>
<p><b class="say">Τι ώρα είναι;</b> The word <b class="say">ώρα</b> is feminine, so 1, 3 and 4 are too: <b class="say">Είναι μία.</b> <b class="say">Είναι τρεις.</b> <b class="say">Είναι τέσσερις.</b></p>
<table>
<tr><td>2:10</td><td><b class="say quiet">δύο και δέκα</b></td><td>two <b>and</b> ten</td></tr>
<tr><td>2:15</td><td><b class="say quiet">δύο και τέταρτο</b></td><td>two and a quarter</td></tr>
<tr><td>2:30</td><td><b class="say quiet">δύο και μισή</b></td><td>two and a half</td></tr>
<tr><td>2:45</td><td><b class="say">τρεις παρά τέταρτο</b></td><td>three <b>minus</b> a quarter</td></tr>
<tr><td>2:55</td><td><b class="say quiet">τρεις παρά πέντε</b></td><td>three minus five</td></tr>
</table>
<p>"At" is <b class="say">στις</b>, and for one o'clock <b class="say">στη</b>: <b class="say">στις τρεις</b>, <b class="say">στη μία</b>.</p>
<div class="callout tip">⚠️ The half is a trap. <i>Wpół do trzeciej</i> looks ahead to three, Greek looks back to two: <b class="say">δύο και μισή</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> You don't say "I like coffee", you say <i>podoba <b>mi się</b> kawa</i>: <b class="say">μου αρέσει ο καφές</b>. One thing → <b class="say">αρέσει</b>, several → <b class="say">αρέσουν</b>.</div>
<table>
<tr><th>Polish</th><th>Greek thinks</th><th>and says</th></tr>
<tr><td>Lubię kawę.</td><td>coffee pleases me</td><td><b class="say">Μου αρέσει ο καφές.</b></td></tr>
<tr><td>Lubię psy.</td><td>dogs please me</td><td><b class="say">Μου αρέσουν τα σκυλιά.</b></td></tr>
<tr><td>Lubię podróżować.</td><td>to travel pleases me</td><td><b class="say">Μου αρέσει να ταξιδεύω.</b></td></tr>
</table>
<div class="callout pl">🇵🇱 You know this sentence already: <i><b>podoba mi się</b> wyspa, <b>podobają mi się</b> wyspy</i>. Greek uses it for everything, also for food and hobbies, where Polish has <i>lubię</i>.</div>
<h3>To whom?</h3>
<table>
<tr><th></th><th>one thing, an activity</th><th>several things</th></tr>
<tr><td>mnie</td><td><b class="say quiet">μου αρέσει</b></td><td><b class="say quiet">μου αρέσουν</b></td></tr>
<tr><td>tobie</td><td><b class="say quiet">σου αρέσει</b></td><td><b class="say quiet">σου αρέσουν</b></td></tr>
<tr><td>jemu</td><td><b class="say quiet">του αρέσει</b></td><td><b class="say quiet">του αρέσουν</b></td></tr>
<tr><td>jej</td><td><b class="say quiet">της αρέσει</b></td><td><b class="say quiet">της αρέσουν</b></td></tr>
<tr><td>nam</td><td><b class="say quiet">μας αρέσει</b></td><td><b class="say quiet">μας αρέσουν</b></td></tr>
<tr><td>wam</td><td><b class="say quiet">σας αρέσει</b></td><td><b class="say quiet">σας αρέσουν</b></td></tr>
<tr><td>im</td><td><b class="say quiet">τους αρέσει</b></td><td><b class="say quiet">τους αρέσουν</b></td></tr>
</table>
<p>They're the same small words as in <b class="say">ο φίλος μου</b>. Here they stand before the verb.</p>
<ul>
<li><b class="say">Σου αρέσει;</b> — <i>Do you like it?</i> · <b class="say">Δεν μου αρέσει.</b> — <i>I don't like it.</i> (<b class="say">δεν</b> comes first)</li>
<li>with a name: <b class="say">Στην Άννα της αρέσει ο χορός.</b> — <i>Anna likes dancing.</i> You say both "to Anna" and "to her".</li>
</ul>
<h3>Others that work the same way</h3>
<ul>
<li><b class="say">Μου λείπεις.</b> — <i>I miss you. (brakuje mi ciebie)</i></li>
<li><b class="say">Μου φαίνεται ότι…</b> — <i>It seems to me that… (wydaje mi się, że…)</i></li>
</ul>
<div class="callout tip">⚠️ The liked thing is the subject, so it keeps its article and its basic form: <b class="say">μου αρέσει <u>ο καφές</u></b>, not <s>τον καφέ</s>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Verbs in <b>-ομαι</b> and <b>-άμαι</b> have endings of their own: <b class="say">έρχομαι, έρχεσαι, έρχεται</b>. Many of them correspond to Polish verbs with <i>się</i>.</div>
<table>
<tr><th></th><th>σηκώνομαι, get up</th><th>κοιμάμαι, sleep</th></tr>
<tr><td>εγώ</td><td><b class="say quiet">σηκώνομαι</b></td><td><b class="say quiet">κοιμάμαι</b></td></tr>
<tr><td>εσύ</td><td><b class="say quiet">σηκώνεσαι</b></td><td><b class="say quiet">κοιμάσαι</b></td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say quiet">σηκώνεται</b></td><td><b class="say quiet">κοιμάται</b></td></tr>
<tr><td>εμείς</td><td><b class="say quiet">σηκωνόμαστε</b></td><td><b class="say quiet">κοιμόμαστε</b></td></tr>
<tr><td>εσείς</td><td><b class="say quiet">σηκώνεστε</b></td><td><b class="say quiet">κοιμάστε</b></td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say quiet">σηκώνονται</b></td><td><b class="say quiet">κοιμούνται</b></td></tr>
</table>
<p>Listen for the ends: <b>-μαι, -σαι, -ται</b> for "I, you, he". They come back in every verb of this kind, and in <b class="say">είμαι, είσαι</b> too.</p>
<h3>Who belongs where</h3>
<ul>
<li>like <b class="say">σηκώνομαι</b>: <b class="say">έρχομαι</b> (come), <b class="say">πλένομαι</b> (wash), <b class="say">ντύνομαι</b> (get dressed), <b class="say">χρειάζομαι</b> (need), <b class="say">σκέφτομαι</b> (think), <b class="say">λέγομαι</b> (be called)</li>
<li>like <b class="say">κοιμάμαι</b>: <b class="say">θυμάμαι</b> (remember), <b class="say">φοβάμαι</b> (be afraid)</li>
</ul>
<h3>What the ending adds</h3>
<table>
<tr><th>to something: -ω</th><th>to yourself: -ομαι</th></tr>
<tr><td><b class="say">Πλένω το αυτοκίνητο.</b><br>I wash the car.<br>Myję samochód.</td><td><b class="say">Πλένομαι.</b><br>I wash.<br>Myję się.</td></tr>
<tr><td><b class="say">Ντύνω το παιδί.</b><br>I dress the child.<br>Ubieram dziecko.</td><td><b class="say">Ντύνομαι.</b><br>I get dressed.<br>Ubieram się.</td></tr>
</table>
<div class="callout pl">🇵🇱 The ending does the work of <i>się</i>: <i>myję</i> → <b class="say">πλένω</b>, <i>myję <b>się</b></i> → <b class="say">πλένομαι</b>. But don't rely on it blindly. <b class="say">Έρχομαι</b> (<i>przychodzę</i>) and <b class="say">χρειάζομαι</b> (<i>potrzebuję</i>) have no <i>się</i> in Polish. Learn those just as they are.</div>
<div class="callout tip">👂 With "we" the stress moves: <b class="say">σηκώνομαι</b>, but <b class="say">σηκωνόμαστε</b>; <b class="say">έρχομαι</b>, but <b class="say">ερχόμαστε</b>.</div>
<div class="callout tip">💡 <b class="say">Χρειάζομαι</b> takes a plain object: <b class="say">Χρειάζομαι βοήθεια.</b> — <i>I need help.</i> <b class="say">Πώς λέγεται;</b> — <i>What's it called?</i></div>`,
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
<div class="callout tip">📌 <b>In short:</b> The future is <b class="say">θα</b> + verb, and for one single action the verb has a <b>second stem</b>: <b class="say">γράφω</b> → <b class="say">θα γράψω</b>. It is exactly <i>piszę</i> and <i>napiszę</i>.</div>
<table>
<tr><th>ongoing, <i>niedokonany</i></th><th>once, <i>dokonany</i></th></tr>
<tr><td><b class="say">γράφω</b><br>piszę</td><td><b class="say">θα γράψω</b><br>napiszę</td></tr>
<tr><td><b class="say">αγοράζω</b><br>kupuję</td><td><b class="say">θα αγοράσω</b><br>kupię</td></tr>
<tr><td><b class="say">βοηθάω</b><br>pomagam</td><td><b class="say">θα βοηθήσω</b><br>pomogę</td></tr>
<tr><td><b class="say">ανοίγω</b><br>otwieram</td><td><b class="say">θα ανοίξω</b><br>otworzę</td></tr>
</table>
<p>The endings are those of the present. <b class="say">Θα</b> never changes:</p>
<table>
<tr><td>εγώ</td><td><b class="say quiet">θα γράψω</b></td><td>napiszę</td></tr>
<tr><td>εσύ</td><td><b class="say quiet">θα γράψεις</b></td><td>napiszesz</td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say quiet">θα γράψει</b></td><td>napisze</td></tr>
<tr><td>εμείς</td><td><b class="say quiet">θα γράψουμε</b></td><td>napiszemy</td></tr>
<tr><td>εσείς</td><td><b class="say quiet">θα γράψετε</b></td><td>napiszecie</td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say quiet">θα γράψουν</b></td><td>napiszą</td></tr>
</table>
<h3>Making the second stem: listen for an s</h3>
<p>Almost always an <b>s</b> sound slips in before the ending and melts with the last consonant:</p>
<table>
<tr><td>-φω, -πω, -βω, -εύω</td><td><b>-ψω</b></td><td><b class="say">γράφω</b> → <b class="say">γράψω</b>, <b class="say">δουλεύω</b> → <b class="say">δουλέψω</b></td></tr>
<tr><td>-γω, -κω, -χω</td><td><b>-ξω</b></td><td><b class="say">ανοίγω</b> → <b class="say">ανοίξω</b>, <b class="say">ψάχνω</b> → <b class="say">ψάξω</b></td></tr>
<tr><td>-ζω, -νω</td><td><b>-σω</b></td><td><b class="say">αγοράζω</b> → <b class="say">αγοράσω</b>, <b class="say">πληρώνω</b> → <b class="say">πληρώσω</b></td></tr>
<tr><td>-άω, -ώ</td><td><b>-ήσω</b></td><td><b class="say">μιλάω</b> → <b class="say">μιλήσω</b>, <b class="say">τηλεφωνώ</b> → <b class="say">τηλεφωνήσω</b></td></tr>
</table>
<h3>The most common ones are irregular</h3>
<table>
<tr><td><b class="say">έρχομαι</b> → <b class="say">θα έρθω</b></td><td>come</td><td><b class="say">βλέπω</b> → <b class="say">θα δω</b></td><td>see</td></tr>
<tr><td><b class="say">λέω</b> → <b class="say">θα πω</b></td><td>say</td><td><b class="say">τρώω</b> → <b class="say">θα φάω</b></td><td>eat</td></tr>
<tr><td><b class="say">πίνω</b> → <b class="say">θα πιω</b></td><td>drink</td><td><b class="say">παίρνω</b> → <b class="say">θα πάρω</b></td><td>take</td></tr>
<tr><td><b class="say">βρίσκω</b> → <b class="say">θα βρω</b></td><td>find</td><td><b class="say">πάω</b> → <b class="say">θα πάω</b></td><td>go</td></tr>
</table>
<div class="callout pl">🇵🇱 Learners from the West suffer over these pairs. You've had them all your life: <i>brać, wezmę</i>; <i>mówić, powiem</i>; <i>widzieć, zobaczę</i>. So learn a Greek verb as you would a Polish one, both forms at once.</div>
<div class="callout tip">💡 You use this same form after <b class="say">να</b>: <b class="say">θέλω να γράψω</b> — <i>chcę napisać</i>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> After <b class="say">θα</b> and <b class="say">να</b> you choose: once and done → <b class="say">γράψω</b> (<i>napisać</i>). Repeated, lasting, in general → <b class="say">γράφω</b> (<i>pisać</i>).</div>
<table>
<tr><th>again and again, or lasting</th><th>once, finished</th></tr>
<tr><td><b class="say">Θα γράφω κάθε μέρα.</b><br>Będę pisać codziennie.</td><td><b class="say">Θα γράψω ένα γράμμα.</b><br>Napiszę list.</td></tr>
<tr><td><b class="say">Θέλω να διαβάζω περισσότερο.</b><br>Chcę więcej czytać.</td><td><b class="say">Θέλω να διαβάσω αυτό το βιβλίο.</b><br>Chcę przeczytać tę książkę.</td></tr>
<tr><td><b class="say">Μου αρέσει να λέω ιστορίες.</b><br>Lubię opowiadać historie.</td><td><b class="say">Θέλω να σου πω κάτι.</b><br>Chcę ci coś powiedzieć.</td></tr>
</table>
<div class="callout pl">🇵🇱 This is the one place where you're far ahead of everybody else. Ask yourself: would I say <i>pisać</i> or <i>napisać</i>? <i>Będę pisać</i> or <i>napiszę</i>? The answer gives you the Greek stem.</div>
<h3>Words that decide for you</h3>
<table>
<tr><th>→ ongoing</th><th>→ once</th></tr>
<tr><td><b class="say">κάθε μέρα</b> (every day), <b class="say">πάντα</b> (always)</td><td><b class="say">αύριο</b> (tomorrow), <b class="say">σήμερα</b> (today)</td></tr>
<tr><td><b class="say">όλη μέρα</b> (all day), <b class="say">συχνά</b> (often)</td><td><b class="say">μια φορά</b> (once), <b class="say">τώρα</b> (now)</td></tr>
<tr><td><b class="say">μου αρέσει να, αρχίζω να, σταματάω να</b></td><td><b class="say">πρέπει να, μπορώ να</b> (for one occasion)</td></tr>
</table>
<p>After "like, start, stop" you mean the activity as such, so the ongoing form follows: <b class="say">Αρχίζω να καταλαβαίνω!</b> — <i>I'm starting to understand!</i> In Polish too: <i>zaczynam <b>rozumieć</b></i>, never <i>zaczynam zrozumieć</i>.</p>
<h3>In the present there's no choice</h3>
<p>What is happening now can't be finished, so the present has only the ongoing form: <b class="say">γράφω</b>. <b class="say">Γράψω</b> never stands alone. It needs <b class="say">θα, να</b> or a similar word in front.</p>
<div class="callout tip">⚠️ <s>Θα γράφω το ιμέιλ αύριο</s> sounds as if you'd be writing it the whole day. One e-mail: <b class="say">Θα γράψω το ιμέιλ αύριο.</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> "Me, him, it" are small words <b>before</b> the verb. <i>Kogo? co?</i>: <b class="say">με, σε, τον, την, το</b>. <i>Komu?</i>: <b class="say">μου, σου, του, της</b>. <b class="say">Σε αγαπάω</b>, <b class="say">μου δίνει</b>.</div>
<table>
<tr><th></th><th>kogo? co?</th><th>komu?</th></tr>
<tr><td>me</td><td><b class="say quiet">με</b></td><td><b class="say quiet">μου</b></td></tr>
<tr><td>you</td><td><b class="say quiet">σε</b></td><td><b class="say quiet">σου</b></td></tr>
<tr><td>him</td><td><b class="say quiet">τον</b></td><td><b class="say quiet">του</b></td></tr>
<tr><td>her</td><td><b class="say quiet">την</b></td><td><b class="say quiet">της</b></td></tr>
<tr><td>it</td><td><b class="say quiet">το</b></td><td><b class="say quiet">του</b></td></tr>
<tr><td>us</td><td><b class="say quiet">μας</b></td><td><b class="say quiet">μας</b></td></tr>
<tr><td>you all</td><td><b class="say quiet">σας</b></td><td><b class="say quiet">σας</b></td></tr>
<tr><td>them</td><td><b class="say quiet">τους, τις, τα</b></td><td><b class="say quiet">τους</b></td></tr>
</table>
<ul>
<li><b class="say">Σε περιμένω.</b> — <i>I'm waiting for you.</i></li>
<li><b class="say">Τον ξέρω καλά.</b> — <i>I know him well.</i></li>
<li><b class="say">Μου δίνεις το αλάτι;</b> — <i>Will you give me the salt?</i></li>
</ul>
<div class="callout pl">🇵🇱 The same split as <i>mnie, cię, go</i> and <i>mi, ci, mu</i>. And the <i>komu?</i> words look exactly like "my, your, his", which are <b class="say">μου, σου, του</b> too. Position tells them apart: before a verb "to me", after a noun "my".</div>
<h3>"It" has a gender</h3>
<table>
<tr><th>the thing</th><th>it</th></tr>
<tr><td><b class="say">Το κλειδί;</b><br>The key?</td><td><b class="say">Το έχω.</b><br>I've got it.</td></tr>
<tr><td><b class="say">Η τσάντα;</b><br>The bag?</td><td><b class="say">Την έχω.</b><br>I've got it.</td></tr>
<tr><td><b class="say">Ο λογαριασμός;</b><br>The bill?</td><td><b class="say">Τον έχω.</b><br>I've got it.</td></tr>
</table>
<p>They look like the articles in the object case, so <b class="say">την τσάντα</b> gives <b class="say">την</b>.</p>
<h3>Order</h3>
<ul>
<li><b class="say">δεν</b> and <b class="say">θα</b> come first: <b class="say">Δεν την βρίσκω.</b> — <i>I can't find it.</i> <b class="say">Θα σε δω.</b> — <i>I'll see you.</i></li>
<li>two together: first <b>komu</b>, then <b>co</b>: <b class="say">Μου το δίνεις;</b> — <i>Dasz mi to?</i></li>
<li>after a command they follow: <b class="say">Πες μου!</b> — <i>Tell me!</i> <b class="say">Δώσε μου το!</b> — <i>Give it to me!</i></li>
</ul>
<div class="callout tip">⚠️ In Polish <i>kocham cię</i> has the pronoun after the verb. In Greek that's wrong: <s>αγαπάω σε</s> → <b class="say">σ' αγαπάω</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> "Whose? of what?" is the <b>genitive</b> (dopełniacz), and it stands after the noun as in Polish: <b class="say">το σπίτι του Νίκου</b> — dom Nikosa.</div>
<table>
<tr><th></th><th>basic form</th><th>genitive</th></tr>
<tr><td>masculine -ος</td><td><b class="say quiet">ο φίλος</b></td><td><b class="say quiet">του φίλου</b></td></tr>
<tr><td>masculine -ας, -ης</td><td><b class="say quiet">ο πατέρας</b></td><td><b class="say quiet">του πατέρα</b></td></tr>
<tr><td>feminine</td><td><b class="say quiet">η Μαρία, η Ελένη</b></td><td><b class="say">της Μαρίας, της Ελένης</b></td></tr>
<tr><td>neuter -ο</td><td><b class="say quiet">το βιβλίο</b></td><td><b class="say quiet">του βιβλίου</b></td></tr>
<tr><td>neuter -ι</td><td><b class="say quiet">το παιδί</b></td><td><b class="say quiet">του παιδιού</b></td></tr>
<tr><td>several</td><td><b class="say">οι φίλοι, τα παιδιά</b></td><td><b class="say">των φίλων, των παιδιών</b></td></tr>
</table>
<p>What to remember: the article is <b class="say">του</b> for masculine and neuter, <b class="say">της</b> for feminine, <b class="say">των</b> for all plurals. After it the ending is mostly <b>-ου</b>, feminine <b>adds</b> an -ς, and the plural is always <b>-ων</b>.</p>
<p>A nice trick: masculine nouns lose their -ς (<b class="say">ο πατέρας, του πατέρα</b>), feminine ones gain it (<b class="say">η Μαρία, της Μαρίας</b>).</p>
<ul>
<li><b class="say">η μητέρα της Μαρίας</b> — <i>mama Marii</i></li>
<li><b class="say">το κέντρο της πόλης</b> — <i>centrum miasta</i></li>
<li><b class="say">η πόρτα του δωματίου</b> — <i>drzwi pokoju</i></li>
</ul>
<div class="callout pl">🇵🇱 The word order is yours, word for word: <i>dom Nikosa, mama Marii</i>. English turns it round (Nikos's house). What's different is that the Greek article changes along with the noun.</div>
<h3>But not for "to someone"</h3>
<p><i>Mówię Marii</i> is celownik in Polish. In spoken Greek it's <b class="say">σε</b> + the object case: <b class="say">Το είπα στη Μαρία.</b> — <i>I told Maria.</i></p>
<div class="callout tip">👂 The stress often moves one syllable to the right in the genitive: <b class="say">το δωμάτιο</b>, but <b class="say">του δωματίου</b>; <b class="say">το παιδί</b>, but <b class="say">του παιδιού</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> The past for things that are <b>done</b>: <i>napisałam, kupiłam</i>. Second stem (the one after <b class="say">θα</b>) + <b>-α, -ες, -ε, -αμε, -ατε, -αν</b>.</div>
<table>
<tr><th></th><th>γράφω, write</th><th>αγοράζω, buy</th><th>μιλάω, speak</th></tr>
<tr><td>εγώ</td><td><b class="say quiet">έγραψα</b></td><td><b class="say quiet">αγόρασα</b></td><td><b class="say quiet">μίλησα</b></td></tr>
<tr><td>εσύ</td><td><b class="say quiet">έγραψες</b></td><td><b class="say quiet">αγόρασες</b></td><td><b class="say quiet">μίλησες</b></td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say quiet">έγραψε</b></td><td><b class="say quiet">αγόρασε</b></td><td><b class="say quiet">μίλησε</b></td></tr>
<tr><td>εμείς</td><td><b class="say quiet">γράψαμε</b></td><td><b class="say quiet">αγοράσαμε</b></td><td><b class="say quiet">μιλήσαμε</b></td></tr>
<tr><td>εσείς</td><td><b class="say quiet">γράψατε</b></td><td><b class="say quiet">αγοράσατε</b></td><td><b class="say quiet">μιλήσατε</b></td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say quiet">έγραψαν</b></td><td><b class="say quiet">αγόρασαν</b></td><td><b class="say quiet">μίλησαν</b></td></tr>
</table>
<h3>From the future to the past</h3>
<p>If you know the future, you're nearly there: <b class="say">θα αγοράσω</b> → <b class="say">αγόρασα</b>, <b class="say">θα μιλήσω</b> → <b class="say">μίλησα</b>, <b class="say">θα ανοίξω</b> → <b class="say">άνοιξα</b>, <b class="say">θα πληρώσω</b> → <b class="say">πλήρωσα</b>.</p>
<h3>Where the stress goes</h3>
<p>In the past it sits on the <b>third syllable from the end</b>: <i>α-ΓΌ-ρα-σα</i>, <i>α-γο-ΡΆ-σα-με</i>. If the word has only two syllables, there's no third one, so Greek adds an <b>έ-</b> in front: <i>γράψα</i> → <b class="say">έγραψα</b>. When the ending gets longer, it isn't needed any more: <b class="say">γράψαμε</b>.</p>
<ul>
<li><b class="say">Χθες αγόρασα ένα φόρεμα.</b> — <i>Yesterday I bought a dress.</i></li>
<li><b class="say">Πού πληρώσατε;</b> — <i>Where did you pay?</i></li>
<li><b class="say">Μίλησες με τη μαμά σου;</b> — <i>Did you talk to your mum?</i></li>
</ul>
<div class="callout pl">🇵🇱 <i>Pisałam</i> or <i>napisałam</i>? This tense is only for the second one. And there's something missing that you're used to: the past has <b>no gender</b>. <b class="say">Έγραψα</b> is said by a woman and by a man.</div>
<div class="callout tip">⚠️ Don't take the present stem: <s>έγραφα</s> isn't wrong Greek, but it means <i>pisałam</i>. The <b>ψ, ξ, σ</b> is what makes it "done".</div>`,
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
<div class="callout tip">📌 <b>In short:</b> The verbs you use most have a past of their own: <b class="say">πάω</b> → <b class="say">πήγα</b>, <b class="say">βλέπω</b> → <b class="say">είδα</b>. Learn "I", and the rest takes the usual endings: <b class="say">πήγα, πήγες, πήγε</b>.</div>
<table>
<tr><th>present</th><th>past</th><th>meaning</th></tr>
<tr><td><b class="say quiet">πάω</b></td><td><b class="say quiet">πήγα</b></td><td>poszłam, pojechałam</td></tr>
<tr><td><b class="say quiet">έρχομαι</b></td><td><b class="say quiet">ήρθα</b></td><td>przyszłam</td></tr>
<tr><td><b class="say quiet">βλέπω</b></td><td><b class="say quiet">είδα</b></td><td>zobaczyłam</td></tr>
<tr><td><b class="say quiet">λέω</b></td><td><b class="say quiet">είπα</b></td><td>powiedziałam</td></tr>
<tr><td><b class="say quiet">τρώω</b></td><td><b class="say quiet">έφαγα</b></td><td>zjadłam</td></tr>
<tr><td><b class="say quiet">πίνω</b></td><td><b class="say quiet">ήπια</b></td><td>wypiłam</td></tr>
<tr><td><b class="say quiet">παίρνω</b></td><td><b class="say quiet">πήρα</b></td><td>wzięłam</td></tr>
<tr><td><b class="say quiet">βρίσκω</b></td><td><b class="say quiet">βρήκα</b></td><td>znalazłam</td></tr>
<tr><td><b class="say quiet">μπαίνω</b></td><td><b class="say quiet">μπήκα</b></td><td>weszłam</td></tr>
<tr><td><b class="say quiet">βγαίνω</b></td><td><b class="say quiet">βγήκα</b></td><td>wyszłam</td></tr>
<tr><td><b class="say quiet">φεύγω</b></td><td><b class="say quiet">έφυγα</b></td><td>wyjechałam</td></tr>
<tr><td><b class="say quiet">έχω</b></td><td><b class="say quiet">είχα</b></td><td>miałam</td></tr>
</table>
<h3>To be: ήμουν</h3>
<p>This one goes its own way:</p>
<table>
<tr><th></th><th>είμαι</th><th>πάω</th></tr>
<tr><td>εγώ</td><td><b class="say quiet">ήμουν</b></td><td><b class="say quiet">πήγα</b></td></tr>
<tr><td>εσύ</td><td><b class="say quiet">ήσουν</b></td><td><b class="say quiet">πήγες</b></td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say quiet">ήταν</b></td><td><b class="say quiet">πήγε</b></td></tr>
<tr><td>εμείς</td><td><b class="say quiet">ήμασταν</b></td><td><b class="say quiet">πήγαμε</b></td></tr>
<tr><td>εσείς</td><td><b class="say quiet">ήσασταν</b></td><td><b class="say quiet">πήγατε</b></td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say quiet">ήταν</b></td><td><b class="say quiet">πήγαν</b></td></tr>
</table>
<p>As in the present, "he was" and "they were" are the same word, <b class="say">ήταν</b>.</p>
<ul>
<li><b class="say">Ήμουν πολύ κουρασμένη.</b> — <i>I was very tired.</i></li>
<li><b class="say">Είδαμε μια ωραία ταινία.</b> — <i>We saw a nice film.</i></li>
<li><b class="say">Πότε ήρθες στην Ελλάδα;</b> — <i>When did you come to Greece?</i></li>
</ul>
<div class="callout pl">🇵🇱 Polish does the same with exactly these verbs: <i>idę</i> but <i>poszłam</i>, <i>biorę</i> but <i>wzięłam</i>, <i>mówię</i> but <i>powiedziałam</i>. A dozen words, and you'll hear all of them on your first day in Greece.</div>
<div class="callout tip">💡 They're easier in pairs with the future: <b class="say">θα δω, είδα</b> · <b class="say">θα πω, είπα</b> · <b class="say">θα φάω, έφαγα</b> · <b class="say">θα βρω, βρήκα</b> · <b class="say">θα πάρω, πήρα</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> The past that <b>went on</b> or used to happen: <i>pisałam, chodziłam</i>. Take the ordinary present stem and the past endings: <b class="say">έγραφα</b>.</div>
<table>
<tr><th></th><th>γράφω</th><th>μιλάω</th><th>έρχομαι</th></tr>
<tr><td>εγώ</td><td><b class="say quiet">έγραφα</b></td><td><b class="say quiet">μιλούσα</b></td><td><b class="say quiet">ερχόμουν</b></td></tr>
<tr><td>εσύ</td><td><b class="say quiet">έγραφες</b></td><td><b class="say quiet">μιλούσες</b></td><td><b class="say quiet">ερχόσουν</b></td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say quiet">έγραφε</b></td><td><b class="say quiet">μιλούσε</b></td><td><b class="say quiet">ερχόταν</b></td></tr>
<tr><td>εμείς</td><td><b class="say quiet">γράφαμε</b></td><td><b class="say quiet">μιλούσαμε</b></td><td><b class="say quiet">ερχόμασταν</b></td></tr>
<tr><td>εσείς</td><td><b class="say quiet">γράφατε</b></td><td><b class="say quiet">μιλούσατε</b></td><td><b class="say quiet">ερχόσασταν</b></td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say quiet">έγραφαν</b></td><td><b class="say quiet">μιλούσαν</b></td><td><b class="say quiet">έρχονταν</b></td></tr>
</table>
<p>Verbs stressed on the ending (<b class="say">μιλάω, μπορώ</b>) insert <b>-ούσ-</b>: <b class="say">μιλούσα, μπορούσα</b>. The stress rule is the same as before: third syllable from the end, with <b>έ-</b> added if the word is too short.</p>
<h3>Two pasts, two questions</h3>
<table>
<tr><th>what was going on? <i>czytałam</i></th><th>what happened? <i>przeczytałam</i></th></tr>
<tr><td><b class="say">Διάβαζα ένα βιβλίο.</b><br>Czytałam książkę.</td><td><b class="say">Διάβασα το βιβλίο.</b><br>Przeczytałam książkę.</td></tr>
<tr><td><b class="say">Κάθε καλοκαίρι πηγαίναμε στην Κρήτη.</b><br>Co lato jeździliśmy na Kretę.</td><td><b class="say">Πέρσι πήγαμε στην Κρήτη.</b><br>W zeszłym roku pojechaliśmy na Kretę.</td></tr>
<tr><td><b class="say">Έμενα στην Αθήνα.</b><br>Mieszkałam w Atenach.</td><td><b class="say">Έμεινα δύο χρόνια στην Αθήνα.</b><br>Mieszkałam w Atenach dwa lata.</td></tr>
</table>
<p>In one sentence, something is going on and something else cuts in: <b class="say">Διάβαζα όταν χτύπησε το τηλέφωνο.</b> — <i>Czytałam, kiedy zadzwonił telefon.</i></p>
<div class="callout pl">🇵🇱 One small letter does what your prefix does: <b class="say">διάβα<u>ζ</u>α</b> is <i>czytałam</i>, <b class="say">διάβα<u>σ</u>α</b> is <i><b>prze</b>czytałam</i>. Say the Polish sentence first and you'll nearly always choose correctly.</div>
<div class="callout tip">⚠️ Look at the last row. When you say <b>how long</b> it lasted and it's over, Greek prefers the "done" past, although Polish stays with <i>mieszkałam</i>.</div>
<div class="callout tip">💡 <b class="say">Είμαι</b> and <b class="say">έχω</b> have only one past, <b class="say">ήμουν</b> and <b class="say">είχα</b>. No choice to make.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> "More" is <b class="say">πιο</b> before the adjective: <b class="say">πιο μεγάλος</b> — bigger. "Than" is <b class="say">από</b>. "The most" is the article + <b class="say">πιο</b>: <b class="say">ο πιο μεγάλος</b>.</div>
<table>
<tr><td><b class="say quiet">πιο ακριβό από</b></td><td>more expensive than</td><td><b class="say">Το ψάρι είναι πιο ακριβό από το κρέας.</b> — <i>Fish is more expensive than meat.</i></td></tr>
<tr><td><b class="say">λιγότερο ακριβό από</b></td><td>less expensive than</td><td><b class="say">Αυτό είναι λιγότερο ακριβό.</b> — <i>This one is less expensive.</i></td></tr>
<tr><td><b class="say quiet">τόσο ακριβό όσο</b></td><td>as expensive as</td><td><b class="say">Δεν είναι τόσο ακριβό όσο νόμιζα.</b> — <i>It isn't as expensive as I thought.</i></td></tr>
</table>
<p>After <b class="say">από</b> comes the object case: <b class="say">Ο Νίκος είναι πιο ψηλός από <u>τον Γιώργο</u>.</b> With a pronoun, the strong form: <b class="say">από μένα</b> (than me), <b class="say">από σένα</b>.</p>
<h3>One word instead of two</h3>
<p>Many short adjectives also have <b>-ότερος</b> or <b>-ύτερος</b>, which agrees as usual:</p>
<table>
<tr><td><b class="say quiet">πιο μεγάλος</b></td><td><b class="say quiet">μεγαλύτερος</b></td><td>bigger</td></tr>
<tr><td><b class="say quiet">πιο μικρή</b></td><td><b class="say quiet">μικρότερη</b></td><td>smaller</td></tr>
<tr><td><b class="say quiet">πιο φτηνό</b></td><td><b class="say quiet">φτηνότερο</b></td><td>cheaper</td></tr>
</table>
<p>Both are correct. <b class="say">Πιο</b> always works, so start with that.</p>
<div class="callout pl">🇵🇱 <b class="say">Πιο</b> is like <i>bardziej</i>, and <b>-ότερος</b> like <i>-szy</i>. The difference: in Greek you may choose freely, "more big" isn't a mistake. But never both at once: <s>πιο μεγαλύτερος</s>.</div>
<h3>Better, worse, more, less</h3>
<table>
<tr><td><b class="say">καλός</b> → <b class="say">καλύτερος</b></td><td>dobry → lepszy</td></tr>
<tr><td><b class="say">κακός</b> → <b class="say">χειρότερος</b></td><td>zły → gorszy</td></tr>
<tr><td><b class="say">καλά</b> → <b class="say">καλύτερα</b></td><td>dobrze → lepiej</td></tr>
<tr><td><b class="say">πολύ</b> → <b class="say">περισσότερο</b></td><td>dużo → więcej</td></tr>
<tr><td><b class="say">λίγο</b> → <b class="say">λιγότερο</b></td><td>mało → mniej</td></tr>
</table>
<table>
<tr><th>what kind?</th><th>how?</th></tr>
<tr><td><b class="say">Αυτό το κρασί είναι καλύτερο.</b><br>To wino jest lepsze.</td><td><b class="say">Νιώθω καλύτερα.</b><br>Czuję się lepiej.</td></tr>
</table>
<h3>The most</h3>
<p><b class="say">η πιο όμορφη παραλία του νησιού</b> — <i>the most beautiful beach on the island</i>. "In, on" the group is the genitive, as in Polish <i>najpiękniejsza plaża wyspy</i>.</p>`,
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
<div class="callout tip">📌 <b>In short:</b> To make somebody do something <b>once</b>, take the "once" stem and add <b>-ε</b> for one friend, <b>-τε</b> for several people or politely: <b class="say">γράψε!</b>, <b class="say">γράψτε!</b></div>
<table>
<tr><th>verb</th><th>εσύ</th><th>εσείς</th></tr>
<tr><td>γράφω, write</td><td><b class="say quiet">γράψε!</b></td><td><b class="say quiet">γράψτε!</b></td></tr>
<tr><td>κλείνω, close</td><td><b class="say quiet">κλείσε!</b></td><td><b class="say quiet">κλείστε!</b></td></tr>
<tr><td>ανοίγω, open</td><td><b class="say quiet">άνοιξε!</b></td><td><b class="say quiet">ανοίξτε!</b></td></tr>
<tr><td>μιλάω, speak</td><td><b class="say quiet">μίλησε!</b></td><td><b class="say quiet">μιλήστε!</b></td></tr>
<tr><td>περιμένω, wait</td><td><b class="say quiet">περίμενε!</b></td><td><b class="say quiet">περιμένετε!</b></td></tr>
</table>
<h3>Short and irregular: you'll hear them all day</h3>
<table>
<tr><th></th><th>εσύ</th><th>εσείς</th></tr>
<tr><td>come</td><td><b class="say quiet">έλα!</b></td><td><b class="say quiet">ελάτε!</b></td></tr>
<tr><td>tell</td><td><b class="say quiet">πες!</b></td><td><b class="say quiet">πείτε!</b></td></tr>
<tr><td>look</td><td><b class="say quiet">δες!</b></td><td><b class="say quiet">δείτε!</b></td></tr>
<tr><td>take</td><td><b class="say quiet">πάρε!</b></td><td><b class="say quiet">πάρτε!</b></td></tr>
<tr><td>give</td><td><b class="say quiet">δώσε!</b></td><td><b class="say quiet">δώστε!</b></td></tr>
<tr><td>eat</td><td><b class="say quiet">φάε!</b></td><td><b class="say quiet">φάτε!</b></td></tr>
<tr><td>drink</td><td><b class="say quiet">πιες!</b></td><td><b class="say quiet">πιείτε!</b></td></tr>
<tr><td>listen</td><td><b class="say quiet">άκου!</b></td><td><b class="say quiet">ακούστε!</b></td></tr>
<tr><td>sit</td><td><b class="say quiet">κάτσε!</b></td><td><b class="say quiet">καθίστε!</b></td></tr>
</table>
<p>"Me, him, it" come <b>after</b> the command: <b class="say">Πες μου τι έγινε.</b> — <i>Tell me what happened.</i></p>
<div class="callout pl">🇵🇱 <i>Napisz!</i> is <i>dokonany</i> in Polish too, so the stem will feel natural. The polite form is the plural, where Polish says <i>proszę poczekać, niech pani poczeka</i>: <b class="say">Περιμένετε, παρακαλώ.</b></div>
<h3>Don't!</h3>
<p>"Don't" has its own word, <b class="say">μη(ν)</b>, never <b class="say">δεν</b>. After it comes an ordinary verb form with a person:</p>
<table>
<tr><th>do it</th><th>don't</th></tr>
<tr><td><b class="say">Φύγε!</b><br>Go!</td><td><b class="say">Μη φύγεις!</b><br>Don't go!</td></tr>
<tr><td><b class="say">Πες το!</b><br>Say it!</td><td><b class="say">Μην το πεις!</b><br>Don't say it!</td></tr>
<tr><td></td><td><b class="say">Μην ανησυχείς!</b><br>Don't worry!</td></tr>
</table>
<div class="callout tip">⚠️ <s>Μη φύγε</s> doesn't exist. After <b class="say">μη</b> there's no command form, but "you leave": <b class="say">φύγεις, φύγετε</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Που</b> (without an accent) is "who, which, that", for people and things, and it <b>never changes</b>: <b class="say">ο άντρας που μένει δίπλα</b>, <b class="say">το βιβλίο που διαβάζω</b>.</div>
<table>
<tr><td>który</td><td><b class="say">Ο άντρας που μένει δίπλα.</b><br>The man who lives next door.</td></tr>
<tr><td>którą</td><td><b class="say">Η γυναίκα που ξέρω.</b><br>The woman I know.</td></tr>
<tr><td>które</td><td><b class="say">Τα βιβλία που αγόρασα.</b><br>The books I bought.</td></tr>
<tr><td>którzy</td><td><b class="say">Οι άνθρωποι που γνώρισα.</b><br>The people I met.</td></tr>
</table>
<div class="callout pl">🇵🇱 <i>Który, której, którego, którą, którzy…</i> are all <b class="say">που</b>. Enjoy it: Greek has cases, but not here.</div>
<div class="callout en">🇬🇧 English often drops the word: "the woman I know". In Greek it must stay: <b class="say">η γυναίκα <u>που</u> ξέρω</b>.</div>
<h3>After feelings: glad that…</h3>
<table>
<tr><th>after a feeling: που</th><th>after saying, thinking: ότι</th></tr>
<tr><td><b class="say">Χαίρομαι που ήρθες.</b><br>I'm glad you came.</td><td><b class="say">Ξέρω ότι ήρθες.</b><br>I know that you came.</td></tr>
<tr><td><b class="say">Λυπάμαι που δεν μπορώ.</b><br>I'm sorry that I can't.</td><td><b class="say">Λέει ότι δεν μπορεί.</b><br>He says that he can't.</td></tr>
</table>
<div class="callout pl">🇵🇱 Polish has <i>że</i> in both columns, so ask whether there is an emotion in the first part.</div>
<h3>With a preposition</h3>
<p><b class="say">Που</b> can't stand after a preposition. For places say <b class="say">όπου</b> or <b class="say">που</b>: <b class="say">το σπίτι που μένω</b>. In careful Greek there's <b class="say">ο οποίος, η οποία, το οποίο</b>, which does change, just like <i>który</i>: <b class="say">η πόλη στην οποία ζω</b> — <i>miasto, w którym mieszkam</i>. For now recognise it. A later lesson comes back to it.</p>
<div class="callout tip">⚠️ One accent, another word: <b class="say">πού;</b> is "where?", <b class="say">που</b> is "which". <b class="say">Πού είναι το βιβλίο που αγόρασα;</b> — <i>Where's the book I bought?</i></div>`,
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
<div class="callout tip">📌 <b>In short:</b> After every Greek preposition comes the <b>same</b> case, the accusative. Only the little word after "next to, under, behind" has to be learnt: <b class="say">δίπλα <u>σε</u></b>, <b class="say">κάτω <u>από</u></b>.</div>
<h3>The simple ones</h3>
<table>
<tr><td><b class="say quiet">από</b></td><td>from, since, than</td><td><b class="say">από την Πολωνία</b> — <i>from Poland</i></td></tr>
<tr><td><b class="say quiet">με</b></td><td>with, by</td><td><b class="say">με τον Νίκο</b> — <i>with Nikos</i>, <b class="say">με το μετρό</b> — <i>by metro</i></td></tr>
<tr><td><b class="say quiet">για</b></td><td>for, about, to</td><td><b class="say">για σένα</b> — <i>for you</i></td></tr>
<tr><td><b class="say quiet">σε</b></td><td>in, at, on, to</td><td><b class="say">στο σπίτι</b> — <i>at home</i></td></tr>
<tr><td><b class="say quiet">χωρίς</b></td><td>without</td><td><b class="say">χωρίς ζάχαρη</b> — <i>without sugar</i></td></tr>
<tr><td><b class="say quiet">μέχρι</b></td><td>until, as far as</td><td><b class="say">μέχρι τις έξι</b> — <i>until six</i></td></tr>
<tr><td><b class="say quiet">μετά</b></td><td>after</td><td><b class="say">μετά τη δουλειά</b> — <i>after work</i></td></tr>
<tr><td><b class="say quiet">πριν</b></td><td>before</td><td><b class="say">πριν το φαγητό</b> — <i>before the meal</i></td></tr>
</table>
<h3>Where things are: two words</h3>
<table>
<tr><th>with σε: touching or close</th><th>with από: apart, on the other side</th></tr>
<tr><td><b class="say">δίπλα στο φαρμακείο</b><br>next to the pharmacy</td><td><b class="say">κάτω από το τραπέζι</b><br>under the table</td></tr>
<tr><td><b class="say">πάνω στο τραπέζι</b><br>on the table</td><td><b class="say">πάνω από το τραπέζι</b><br>above the table</td></tr>
<tr><td><b class="say">μέσα στην τσάντα</b><br>inside the bag</td><td><b class="say">έξω από το σπίτι</b><br>outside the house</td></tr>
<tr><td><b class="say">κοντά στη θάλασσα</b><br>near the sea</td><td><b class="say">μακριά από τη θάλασσα</b><br>far from the sea</td></tr>
<tr><td><b class="say">μπροστά στο σπίτι</b><br>in front of the house</td><td><b class="say">πίσω από το σπίτι</b><br>behind the house</td></tr>
<tr><td></td><td><b class="say">απέναντι από την εκκλησία</b><br>opposite the church</td></tr>
</table>
<p>The headings are a memory aid, and they work for nearly all of them.</p>
<p>With "me, you" you need neither: <b class="say">δίπλα μου</b> (next to me), <b class="say">μαζί σου</b> (with you), <b class="say">πίσω του</b> (behind him).</p>
<div class="callout pl">🇵🇱 <i>Pod stoł<b>em</b>, przed dom<b>em</b>, obok dom<b>u</b>, na st<b>ole</b></i>: Polish makes you pick a case each time. Greek has one for all of them, so you can put all your attention on <b class="say">σε</b> or <b class="say">από</b>.</div>
<div class="callout tip">💡 Transport takes <b class="say">με</b>: <b class="say">με το λεωφορείο, με το αεροπλάνο</b>. On foot is <b class="say">με τα πόδια</b>, literally "with the feet".</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Θα γράψω</b> is <i>napiszę</i> (once). <b class="say">Θα γράφω</b> is <i>będę pisać</i> (lasting or repeated). The second one is just <b class="say">θα</b> + the ordinary present.</div>
<table>
<tr><th>once: <i>napiszę</i></th><th>lasting, repeated: <i>będę pisać</i></th></tr>
<tr><td><b class="say">Θα τηλεφωνήσω στη Μαρία.</b><br>Zadzwonię do Marii.</td><td><b class="say">Θα τηλεφωνώ κάθε μέρα.</b><br>Będę dzwonić codziennie.</td></tr>
<tr><td><b class="say">Αύριο θα ξυπνήσω νωρίς.</b><br>Jutro wstanę wcześnie.</td><td><b class="say">Από αύριο θα ξυπνάω νωρίς.</b><br>Od jutra będę wstawać wcześnie.</td></tr>
<tr><td><b class="say">Θα πάω στο γυμναστήριο.</b><br>Pójdę na siłownię.</td><td><b class="say">Θα πηγαίνω στο γυμναστήριο.</b><br>Będę chodzić na siłownię.</td></tr>
</table>
<p>There are no new forms to learn. You only decide which of the two stems goes after <b class="say">θα</b>.</p>
<div class="callout pl">🇵🇱 You need one word where Polish has two: <b class="say">θα δουλεύω</b> = <i>będę pracować</i>. <b class="say">Θα</b> isn't "będę", it has no person. The person is in the verb: <b class="say">θα δουλεύω, θα δουλεύεις, θα δουλεύει</b>.</div>
<h3>Three uses</h3>
<ul>
<li>a new habit: <b class="say">Από τώρα θα μιλάμε μόνο ελληνικά!</b> — <i>From now on we'll speak only Greek!</i></li>
<li>something in progress at a certain time: <b class="say">Αύριο στις πέντε θα δουλεύω.</b> — <i>Tomorrow at five I'll be working.</i></li>
<li>a long state of mind: <b class="say">Θα σε σκέφτομαι.</b> — <i>I'll be thinking of you.</i></li>
</ul>
<h3>Verbs with one form only</h3>
<p><b class="say">Είμαι, έχω, ξέρω, περιμένω</b> don't have a "once" form, so there is nothing to choose: <b class="say">θα είμαι, θα έχω, θα ξέρω, θα περιμένω</b>.</p>
<div class="callout tip">💡 <b class="say">Θα είναι</b> can also be a guess about now: <b class="say">Πού είναι ο Νίκος; — Θα είναι στη δουλειά.</b> — <i>Pewnie jest w pracy.</i></div>`,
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
<div class="callout tip">📌 <b>In short:</b> When you <b>call</b> someone, a masculine name loses its -ς: <b class="say">ο Νίκος</b>, but <b class="say">Νίκο!</b> Women's names and neuter words don't change: <b class="say">Μαρία!</b> And the article drops.</div>
<table>
<tr><th>talking about them</th><th>calling them</th></tr>
<tr><td><b class="say">ο Νίκος, ο Γιώργος</b></td><td><b class="say">Νίκο! Γιώργο!</b></td></tr>
<tr><td><b class="say">ο Κώστας, ο Γιάννης</b></td><td><b class="say">Κώστα! Γιάννη!</b></td></tr>
<tr><td><b class="say">ο πατέρας</b></td><td><b class="say">πατέρα!</b></td></tr>
<tr><td><b class="say">ο κύριος, ο φίλος</b></td><td><b class="say">κύριε! φίλε!</b></td></tr>
<tr><td><b class="say">η Μαρία, η Ελένη</b></td><td><b class="say">Μαρία! Ελένη!</b></td></tr>
<tr><td><b class="say">το παιδί μου</b></td><td><b class="say">παιδί μου!</b></td></tr>
</table>
<h3>Only -ος has two answers</h3>
<ul>
<li>short names (two syllables) end in <b>-ο</b>: <b class="say">Νίκο, Γιώργο, Πέτρο, Παύλο</b></li>
<li>ordinary nouns, and longer names, end in <b>-ε</b>: <b class="say">κύριε, φίλε, γιατρέ, Αλέξανδρε</b></li>
</ul>
<div class="callout pl">🇵🇱 Polish has this case as well, <i>wołacz</i>: <i>Anno! Piotrze! Panie doktorze!</i> In Polish you can get by without it (<i>cześć, Piotrek</i>). In Greek you can't: <s>Γεια σου, Νίκος</s> sounds like a mistake at once.</div>
<table>
<tr><th>about him</th><th>to him</th></tr>
<tr><td><b class="say">Ο Νίκος είναι εδώ.</b><br>Nikos is here.</td><td><b class="say">Γεια σου, Νίκο!</b><br>Hi, Nikos!</td></tr>
<tr><td><b class="say">Ο κύριος Παπαδόπουλος</b><br>Mr Papadopoulos</td><td><b class="say">Κύριε Παπαδόπουλε!</b><br>Mr Papadopoulos!</td></tr>
</table>
<h3>Mr and Mrs</h3>
<p>A woman's surname is often different from her husband's or father's: <b class="say">ο κύριος Παπαδόπουλος</b>, but <b class="say">η κυρία Παπαδοπούλου</b>. It's a genitive, "of Papadopoulos", and it stays the same when you call her: <b class="say">Κυρία Παπαδοπούλου!</b></p>
<div class="callout tip">💡 <b class="say">Κύριε</b> and <b class="say">κυρία</b> alone are "sir" and "madam": <b class="say">Καλημέρα, κύριε!</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> Turning <b>-ω</b> into <b>-ομαι</b> does what <i>się</i> does in Polish: <b class="say">πλένω</b> — myję, <b class="say">πλένομαι</b> — myję się. It has four meanings, and <i>się</i> has all four too.</div>
<table>
<tr><td>oneself</td><td><b class="say">Πλένομαι.</b></td><td>I wash.<br>Myję się.</td></tr>
<tr><td>each other</td><td><b class="say">Βλεπόμαστε αύριο!</b></td><td>We'll see each other tomorrow!<br>Widzimy się jutro!</td></tr>
<tr><td>it is done</td><td><b class="say quiet">Πώς γράφεται;</b></td><td>How is it spelled?<br>Jak to się pisze?</td></tr>
<tr><td>by itself</td><td><b class="say">Πάντα χάνομαι εδώ.</b></td><td>I always get lost here.<br>Zawsze się tu gubię.</td></tr>
</table>
<div class="callout pl">🇵🇱 You can translate the ending with <i>się</i> almost every time: <i>gubię się</i> = <b class="say">χάνομαι</b>, <i>ubieram się</i> = <b class="say">ντύνομαι</b>, <i>męczę się</i> = <b class="say">κουράζομαι</b>, <i>znamy się</i> = <b class="say">γνωριζόμαστε</b>. English has to use "get", "each other" or "is done".</div>
<h3>Pairs worth knowing</h3>
<table>
<tr><th>I do it to something</th><th>it happens to me</th></tr>
<tr><td><b class="say">χάνω τα κλειδιά</b><br>I lose the keys</td><td><b class="say">χάνομαι</b><br>I get lost</td></tr>
<tr><td><b class="say">κουράζω</b><br>I tire someone</td><td><b class="say">κουράζομαι</b><br>I get tired</td></tr>
<tr><td><b class="say">ντύνω το παιδί</b><br>I dress the child</td><td><b class="say">ντύνομαι</b><br>I get dressed</td></tr>
</table>
<h3>Without a person</h3>
<p>You'll hear these, on their own, every day:</p>
<table>
<tr><td><b class="say quiet">γίνεται</b></td><td>it's possible, it happens</td><td><b class="say">Γίνεται; — Δεν γίνεται.</b> — <i>Da się? — Nie da się.</i></td></tr>
<tr><td><b class="say quiet">λέγεται</b></td><td>it's called, it's said</td><td><b class="say">Πώς λέγεται αυτό;</b> — <i>What's this called?</i></td></tr>
<tr><td><b class="say quiet">φαίνεται</b></td><td>it seems</td><td><b class="say">Φαίνεται ότι δεν είναι εδώ.</b> — <i>It seems he isn't here.</i></td></tr>
<tr><td><b class="say quiet">χρειάζεται</b></td><td>it's needed</td><td><b class="say">Δεν χρειάζεται.</b> — <i>There's no need.</i></td></tr>
<tr><td><b class="say quiet">απαγορεύεται</b></td><td>it's forbidden</td><td><b class="say">Απαγορεύεται το κάπνισμα.</b> — <i>No smoking.</i></td></tr>
</table>
<div class="callout tip">💡 <b class="say">Τι γίνεται;</b> is a friendly "How's it going?", and <b class="say">Τι έγινε;</b> is "What happened?".</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Still going on? <b>Present</b> + <b class="say">εδώ και</b>: <b class="say">Μένω εδώ <u>εδώ και</u> τρία χρόνια.</b> "Ago" is <b class="say">πριν (από)</b>, "in two days" is <b class="say">σε δύο μέρες</b>.</div>
<table>
<tr><td><b class="say">πριν από δύο χρόνια</b></td><td>dwa lata temu</td><td>two years ago</td></tr>
<tr><td><b class="say">εδώ και δύο χρόνια</b></td><td>od dwóch lat</td><td>for two years (and still)</td></tr>
<tr><td><b class="say quiet">από τον Μάιο</b></td><td>od maja</td><td>since May</td></tr>
<tr><td><b class="say quiet">για δύο χρόνια</b></td><td>przez dwa lata, na dwa lata</td><td>for two years (a length of time)</td></tr>
<tr><td><b class="say quiet">σε δύο χρόνια</b></td><td>za dwa lata</td><td>in two years</td></tr>
<tr><td><b class="say">μέχρι την Παρασκευή</b></td><td>do piątku</td><td>until Friday</td></tr>
</table>
<h3>On a timeline</h3>
<table>
<tr><th>past</th><th>now</th><th>future</th></tr>
<tr><td><b class="say">πριν από δύο μέρες</b><br>two days ago</td><td><b class="say quiet">τώρα</b></td><td><b class="say">σε δύο μέρες</b><br>in two days</td></tr>
</table>
<h3>Is it still true?</h3>
<table>
<tr><th>yes: present</th><th>no: past</th></tr>
<tr><td><b class="say">Μαθαίνω ελληνικά εδώ και έναν χρόνο.</b><br>Uczę się greckiego od roku.</td><td><b class="say">Έκανα ελληνικά για έναν χρόνο.</b><br>Uczyłam się greckiego przez rok.</td></tr>
<tr><td><b class="say">Μένω εδώ από το 2020.</b><br>Mieszkam tu od 2020 roku.</td><td><b class="say">Έμεινα εκεί για έναν χρόνο.</b><br>Mieszkałam tam rok.</td></tr>
</table>
<div class="callout pl">🇵🇱 Follow your Polish, not your English. <i>Mieszk<b>am</b> tu <b>od</b> trzech lat</i> is present tense, and so is <b class="say">μένω</b>. English "I <b>have lived</b>" would lead you astray.</div>
<p><b class="say">Εδώ και</b> is literally "here and". Learn it as one block. It just happens to look funny after another <b class="say">εδώ</b>.</p>
<h3>This year, last year</h3>
<table>
<tr><td><b class="say quiet">φέτος</b></td><td>this year</td><td><b class="say quiet">πέρσι</b></td><td>last year</td><td><b class="say quiet">του χρόνου</b></td><td>next year</td></tr>
</table>
<p>"Next week" is <b class="say">την άλλη εβδομάδα</b>, "last week" is <b class="say">την προηγούμενη εβδομάδα</b>. No preposition, only the article.</p>
<div class="callout tip">⚠️ <b class="say">Σε δύο μέρες</b> is <i>za dwa dni</i> (from now). How long something takes is <b class="say">μέσα σε δύο μέρες</b>: <i>w dwa dni</i>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> "How?" takes an <b>adverb</b>, and it usually looks like the neuter plural of the adjective, in <b>-α</b>: <b class="say">γρήγορος</b> → <b class="say">γρήγορα</b> — szybko.</div>
<table>
<tr><th>adjective: what kind?</th><th>adverb: how?</th></tr>
<tr><td><b class="say">καλός</b><br>dobry</td><td><b class="say">καλά</b><br>dobrze</td></tr>
<tr><td><b class="say">γρήγορος</b><br>szybki</td><td><b class="say">γρήγορα</b><br>szybko</td></tr>
<tr><td><b class="say">αργός</b><br>powolny</td><td><b class="say">αργά</b><br>powoli; późno</td></tr>
<tr><td><b class="say">ήσυχος</b><br>cichy</td><td><b class="say">ήσυχα</b><br>cicho</td></tr>
<tr><td><b class="say">ωραίος</b><br>piękny</td><td><b class="say">ωραία</b><br>pięknie, fajnie</td></tr>
<tr><td><b class="say">εύκολος</b><br>łatwy</td><td><b class="say">εύκολα</b><br>łatwo</td></tr>
</table>
<div class="callout pl">🇵🇱 Polish has <b>-o</b> and <b>-e</b> for this (<i>szybko, dobrze</i>), Greek has <b>-α</b>. As in Polish, an adverb never changes: <b class="say">Μιλάω καλά, μιλάμε καλά.</b></div>
<h3>Adjective or adverb? They can look the same</h3>
<table>
<tr><th>describes a thing</th><th>describes an action</th></tr>
<tr><td><b class="say">Τα ελληνικά είναι εύκολα.</b><br>Grecki jest łatwy.</td><td><b class="say">Μαθαίνω εύκολα.</b><br>Uczę się łatwo.</td></tr>
</table>
<p>Ask what it goes with: a noun or a verb.</p>
<h3>A few in -ως</h3>
<p>Adjectives in <b>-ής</b> give <b>-ώς</b>: <b class="say">ακριβής</b> → <b class="say">ακριβώς</b> (exactly). Some very common words also end this way: <b class="say">ευτυχώς</b> (luckily), <b class="say">δυστυχώς</b> (unfortunately), <b class="say">αμέσως</b> (at once), <b class="say">συνήθως</b> (usually).</p>
<ul>
<li><b class="say">Είναι ακριβώς δέκα.</b> — <i>It's exactly ten.</i></li>
<li><b class="say">Ευτυχώς δεν βρέχει.</b> — <i>Luckily it isn't raining.</i></li>
</ul>
<h3>Where it stands</h3>
<p>Usually after the verb: <b class="say">Μιλάς πολύ καλά ελληνικά!</b> — <i>You speak very good Greek!</i> Notice that English has "good" there, while Greek and Polish have "well": <i>mówisz <b>dobrze</b> po grecku</i>.</p>
<div class="callout tip">💡 <b class="say">Αργά</b> means both "slowly" and "late": <b class="say">Μιλήστε αργά!</b> (speak slowly), <b class="say">Ξύπνησα αργά</b> (I woke up late).</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Έχω</b> + a fixed form in <b>-ει</b> is "I have done": <b class="say">έχω γράψει</b>. Only <b class="say">έχω</b> changes. Use it for experience and for results that count now.</div>
<table>
<tr><td>εγώ</td><td><b class="say quiet">έχω γράψει</b></td><td>I have written</td></tr>
<tr><td>εσύ</td><td><b class="say quiet">έχεις γράψει</b></td><td>you have written</td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say quiet">έχει γράψει</b></td><td>he, she has written</td></tr>
<tr><td>εμείς</td><td><b class="say quiet">έχουμε γράψει</b></td><td>we have written</td></tr>
<tr><td>εσείς</td><td><b class="say quiet">έχετε γράψει</b></td><td>you have written</td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say quiet">έχουν γράψει</b></td><td>they have written</td></tr>
</table>
<h3>Where the fixed form comes from</h3>
<p>Take the future "he will…" and drop <b class="say">θα</b>. You know them all already:</p>
<table>
<tr><td><b class="say">θα γράψει</b> → <b class="say">έχω γράψει</b></td><td>write</td><td><b class="say">θα δει</b> → <b class="say">έχω δει</b></td><td>see</td></tr>
<tr><td><b class="say">θα φάει</b> → <b class="say">έχω φάει</b></td><td>eat</td><td><b class="say">θα πάει</b> → <b class="say">έχω πάει</b></td><td>go</td></tr>
<tr><td><b class="say">θα έρθει</b> → <b class="say">έχω έρθει</b></td><td>come</td><td><b class="say">θα πει</b> → <b class="say">έχω πει</b></td><td>say</td></tr>
</table>
<p>It looks like "he", but it stays the same for everybody: <b class="say">έχουμε φάει</b> — <i>we have eaten</i>.</p>
<h3>When</h3>
<table>
<tr><th>experience, result: perfect</th><th>when it happened: simple past</th></tr>
<tr><td><b class="say">Έχω πάει στην Κρήτη.</b><br>I've been to Crete.</td><td><b class="say">Πήγα στην Κρήτη πέρσι.</b><br>I went to Crete last year.</td></tr>
<tr><td><b class="say">Δεν έχω φάει ακόμα.</b><br>I haven't eaten yet.</td><td><b class="say">Έφαγα στις δύο.</b><br>I ate at two.</td></tr>
</table>
<p>Its friends are <b class="say">ποτέ</b> (ever, never), <b class="say">ήδη</b> (already), <b class="say">ακόμα</b> (yet): <b class="say">Έχεις πάει ποτέ στη Σαντορίνη;</b></p>
<div class="callout pl">🇵🇱 Polish has only a shadow of it, <i>mam to napisane, mam ugotowane</i>. In doubt take the simple past, <b class="say">έφαγα</b>. Greeks use the perfect less than the English do.</div>
<div class="callout tip">⚠️ Nothing comes between the two parts except short words like <b class="say">ποτέ</b> or <b class="say">ήδη</b>. The "me, him, it" goes in front of <b class="say">έχω</b>: <b class="say">Δεν <u>την</u> έχω δει.</b> — <i>I haven't seen her.</i></div>`,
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
<div class="callout tip">📌 <b>In short:</b> Before another past moment something had <b>already</b> happened: <b class="say">είχα</b> + the form in <b>-ει</b>. <b class="say">Όταν έφτασα, το τρένο είχε φύγει</b> — pociąg już odjechał.</div>
<table>
<tr><th>first</th><th>then</th></tr>
<tr><td>the train left</td><td>I arrived</td></tr>
</table>
<table>
<tr><th>has, now</th><th>had, back then</th></tr>
<tr><td><b class="say">έχω φάει</b><br>I have eaten</td><td><b class="say">είχα φάει</b><br>I had eaten</td></tr>
<tr><td><b class="say">έχει φύγει</b><br>she has left</td><td><b class="say">είχε φύγει</b><br>she had left</td></tr>
<tr><td><b class="say">έχουμε τελειώσει</b><br>we have finished</td><td><b class="say">είχαμε τελειώσει</b><br>we had finished</td></tr>
</table>
<p>You change only <b class="say">έχω</b> into its past: <b class="say">είχα, είχες, είχε, είχαμε, είχατε, είχαν</b>. The second word stays as it was.</p>
<ul>
<li><b class="say">Είχαμε ήδη φάει όταν ήρθε.</b> — <i>We had already eaten when he came.</i></li>
<li><b class="say">Δεν είχα δει ποτέ τόσο όμορφη θάλασσα.</b> — <i>I had never seen such a beautiful sea.</i></li>
<li><b class="say">Μου είπε ότι είχε χάσει το κλειδί.</b> — <i>She told me she had lost the key.</i></li>
</ul>
<h3>What the choice changes</h3>
<table>
<tr><th>one after the other</th><th>already over</th></tr>
<tr><td><b class="say">Όταν έφτασα, έφυγε.</b><br>When I arrived, she left.</td><td><b class="say">Όταν έφτασα, είχε φύγει.</b><br>When I arrived, she had left.</td></tr>
</table>
<p>On the left you met her, on the right you didn't.</p>
<div class="callout pl">🇵🇱 Polish lost this tense (<i>byłam poszła</i> is only in old books) and says <i>już</i>: <i>kiedy przyszłam, <b>już</b> wyszła</i>. In Greek you may add <b class="say">ήδη</b>, but the verb has to show the order as well.</div>
<div class="callout tip">💡 If the order is clear from the sentence, Greeks often use the simple past, so you won't make a mistake by keeping it simple. The form matters when "already" is the point.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <i>Chciałabym, mogłabym</i>: <b class="say">θα</b> + the past that went on. <b class="say">Ήθελα</b> is "I wanted", <b class="say">θα ήθελα</b> is "I would like".</div>
<table>
<tr><th>past</th><th>would</th></tr>
<tr><td><b class="say">ήθελα</b><br>chciałam</td><td><b class="say">θα ήθελα</b><br>chciałabym</td></tr>
<tr><td><b class="say">μπορούσα</b><br>mogłam</td><td><b class="say">θα μπορούσα</b><br>mogłabym</td></tr>
<tr><td><b class="say">έπρεπε</b><br>trzeba było</td><td><b class="say">θα έπρεπε</b><br>trzeba by, powinno się</td></tr>
<tr><td><b class="say">ήταν</b><br>było</td><td><b class="say">θα ήταν</b><br>byłoby</td></tr>
<tr><td><b class="say">πήγαινα</b><br>chodziłam</td><td><b class="say">θα πήγαινα</b><br>poszłabym</td></tr>
</table>
<div class="callout pl">🇵🇱 The logic is Polish: past form + a little word. <i>Chciała + <b>by</b> + m</i> is <b class="say">θα</b> + <b class="say">ήθελα</b>. If you know the ongoing past, you know every "would" in the language.</div>
<table>
<tr><td>εγώ</td><td><b class="say quiet">θα ήθελα</b></td><td><b class="say quiet">θα μπορούσα</b></td></tr>
<tr><td>εσύ</td><td><b class="say quiet">θα ήθελες</b></td><td><b class="say quiet">θα μπορούσες</b></td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say quiet">θα ήθελε</b></td><td><b class="say quiet">θα μπορούσε</b></td></tr>
<tr><td>εμείς</td><td><b class="say quiet">θα θέλαμε</b></td><td><b class="say quiet">θα μπορούσαμε</b></td></tr>
<tr><td>εσείς</td><td><b class="say quiet">θα θέλατε</b></td><td><b class="say quiet">θα μπορούσατε</b></td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say quiet">θα ήθελαν</b></td><td><b class="say quiet">θα μπορούσαν</b></td></tr>
</table>
<h3>What it's for</h3>
<table>
<tr><th>direct</th><th>polite</th></tr>
<tr><td><b class="say">Θέλω έναν καφέ.</b><br>I want a coffee.</td><td><b class="say">Θα ήθελα έναν καφέ.</b><br>I'd like a coffee.</td></tr>
<tr><td><b class="say">Μπορείς να με βοηθήσεις;</b><br>Can you help me?</td><td><b class="say">Θα μπορούσες να με βοηθήσεις;</b><br>Could you help me?</td></tr>
<tr><td><b class="say">Πρέπει να κοιμηθείς.</b><br>You must sleep.</td><td><b class="say">Θα έπρεπε να κοιμηθείς.</b><br>You should sleep.</td></tr>
</table>
<ul>
<li>in someone's place: <b class="say">Στη θέση σου, θα έμενα.</b> — <i>If I were you, I'd stay.</i></li>
<li><b class="say">Θα ήταν ωραία!</b> — <i>That would be nice!</i></li>
</ul>
<div class="callout tip">⚠️ <b class="say">Θα</b> has three jobs, and the verb after it decides: <b class="say">θα γράψω</b> (I'll write), <b class="say">θα γράφω</b> (I'll be writing), <b class="say">θα έγραφα</b> (I would write). Hear a <b>past</b> form after <b class="say">θα</b>? Then it's "would".</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b>Jeśli</b> (possible): <b class="say">αν</b> + present or the "once" form. <b>Gdyby</b> (imagined): <b class="say">αν</b> + past, then <b class="say">θα</b> + past. There's never a <b class="say">θα</b> right after <b class="say">αν</b>.</div>
<table>
<tr><th>possible: jeśli</th><th>imagined: gdyby</th></tr>
<tr><td><b class="say">Αν έχω χρόνο, θα έρθω.</b><br>If I have time, I'll come.</td><td><b class="say">Αν είχα χρόνο, θα ερχόμουν.</b><br>If I had time, I'd come. (but I don't)</td></tr>
<tr><td><b class="say">Αν βρέξει, θα μείνουμε σπίτι.</b><br>If it rains, we'll stay at home.</td><td><b class="say">Αν έβρεχε, θα μέναμε σπίτι.</b><br>If it were raining, we'd stay at home.</td></tr>
</table>
<h3>Possible</h3>
<p>After <b class="say">αν</b> use the same two forms as after <b class="say">να</b>: <b class="say">αν βρέξει</b> (once), <b class="say">αν έχεις χρόνο</b> (a state). In the second half anything can stand, a command too: <b class="say">Αν θέλεις, έλα μαζί μας.</b> — <i>If you like, come with us.</i></p>
<div class="callout pl">🇵🇱 Polish has the future after <i>jeśli</i>: <i>jeśli <b>przyjdziesz</b></i>. That's why <s>αν θα έρθεις</s> is so tempting. Drop the <b class="say">θα</b>: <b class="say">αν έρθεις</b>. The form itself is the one you know from <b class="say">θα έρθεις</b>.</div>
<h3>Imagined</h3>
<p>Both halves have the ongoing past, and only the second one has <b class="say">θα</b>:</p>
<ul>
<li><b class="say">Αν είχα λεφτά, θα αγόραζα ένα σπίτι.</b> — <i>If I had money, I'd buy a house.</i></li>
<li><b class="say">Αν ήμουν εσύ, θα πήγαινα.</b> — <i>If I were you, I'd go.</i></li>
</ul>
<div class="callout pl">🇵🇱 <i><b>Gdybym</b> miała pieniądze, kupiła<b>bym</b> dom</i>: a past form in both halves, exactly like Greek. Polish puts <i>by</i> in both, Greek puts <b class="say">θα</b> only in the result.</div>
<h3>When and if</h3>
<table>
<tr><th>αν: maybe</th><th>όταν: for certain</th></tr>
<tr><td><b class="say">Αν έρθεις, πες μου.</b><br>If you come, tell me.</td><td><b class="say">Όταν έρθεις, πες μου.</b><br>When you come, tell me.</td></tr>
</table>
<p><b class="say">Όταν</b> follows the same rule: no <b class="say">θα</b> after it.</p>
<div class="callout tip">💡 <b class="say">Αν</b> is also <i>czy</i> in indirect questions: <b class="say">Δεν ξέρω αν θα έρθει.</b> — <i>Nie wiem, czy przyjdzie.</i> There, and only there, <b class="say">θα</b> may follow.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Verbs in <b>-ομαι</b> have their own past: <b>-θηκα, -θηκες, -θηκε</b>. <b class="say">Κοιμάμαι</b> → <b class="say">κοιμήθηκα</b> — I slept.</div>
<table>
<tr><th></th><th>κοιμάμαι, sleep</th><th>σκέφτομαι, think</th></tr>
<tr><td>εγώ</td><td><b class="say quiet">κοιμήθηκα</b></td><td><b class="say quiet">σκέφτηκα</b></td></tr>
<tr><td>εσύ</td><td><b class="say quiet">κοιμήθηκες</b></td><td><b class="say quiet">σκέφτηκες</b></td></tr>
<tr><td>αυτός / αυτή</td><td><b class="say quiet">κοιμήθηκε</b></td><td><b class="say quiet">σκέφτηκε</b></td></tr>
<tr><td>εμείς</td><td><b class="say quiet">κοιμηθήκαμε</b></td><td><b class="say quiet">σκεφτήκαμε</b></td></tr>
<tr><td>εσείς</td><td><b class="say quiet">κοιμηθήκατε</b></td><td><b class="say quiet">σκεφτήκατε</b></td></tr>
<tr><td>αυτοί / αυτές</td><td><b class="say quiet">κοιμήθηκαν</b></td><td><b class="say quiet">σκέφτηκαν</b></td></tr>
</table>
<p>After some consonants the θ hardens into τ, because it's easier to say: <b class="say">σκέφτηκα</b>. The endings after <b>-ηκ-</b> are the ones you know from every past.</p>
<h3>The ones you'll need</h3>
<table>
<tr><td><b class="say">γεννήθηκα</b></td><td>urodziłam się</td></tr>
<tr><td><b class="say">σηκώθηκα</b></td><td>wstałam</td></tr>
<tr><td><b class="say">θυμήθηκα</b></td><td>przypomniałam sobie</td></tr>
<tr><td><b class="say">χάθηκα</b></td><td>zgubiłam się</td></tr>
<tr><td><b class="say">παντρεύτηκα</b></td><td>wyszłam za mąż</td></tr>
<tr><td><b class="say">χάρηκα</b></td><td>ucieszyłam się</td></tr>
<tr><td><b class="say">έγινε</b></td><td>stało się</td></tr>
</table>
<p>Two are irregular: <b class="say">έρχομαι</b> → <b class="say">ήρθα</b>, <b class="say">γίνομαι</b> → <b class="say">έγινα</b>.</p>
<div class="callout pl">🇵🇱 Again the ending carries the <i>się</i>: <i>urodziłam <b>się</b> w Poznaniu</i> = <b class="say">γεννή<u>θηκα</u> στο Πόζναν</b>.</div>
<h3>After θα and να</h3>
<p>The "once" form ends in a stressed <b>-ώ</b>, and it has the endings of <b class="say">μπορώ</b>:</p>
<table>
<tr><th>past</th><th>θα, να</th></tr>
<tr><td><b class="say">κοιμήθηκα</b></td><td><b class="say">θα κοιμηθώ, να κοιμηθώ</b><br>I'll sleep, to sleep</td></tr>
<tr><td><b class="say">σηκώθηκα</b></td><td><b class="say">θα σηκωθώ</b><br>I'll get up</td></tr>
<tr><td><b class="say">χάθηκα</b></td><td><b class="say">θα χαθώ</b><br>I'll get lost</td></tr>
</table>
<ul>
<li><b class="say">Θέλω να κοιμηθώ.</b> — <i>I want to sleep.</i> · <b class="say">Δεν θα χαθείς.</b> — <i>You won't get lost.</i></li>
</ul>
<div class="callout tip">💡 <b class="say">Χάρηκα!</b> (literally "I was glad") is what you say when you meet someone: <i>Miło mi!</i></div>`,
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
<div class="callout tip">📌 <b>In short:</b> Two forms made from verbs. <b>-μένος</b> is <i>-ony, -ty</i>: <b class="say">κουρασμένος</b> — zmęczony. <b>-οντας</b> is <i>-ąc</i>: <b class="say">τρέχοντας</b> — biegnąc.</div>
<h3>-μένος: what has been done to it</h3>
<p>It is an ordinary adjective with three genders:</p>
<table>
<tr><th></th><th>man, woman, thing</th></tr>
<tr><td>tired</td><td><b class="say">κουρασμένος, κουρασμένη, κουρασμένο</b></td></tr>
<tr><td>married</td><td><b class="say">παντρεμένος, παντρεμένη</b></td></tr>
<tr><td>broken</td><td><b class="say">χαλασμένος, χαλασμένη, χαλασμένο</b></td></tr>
<tr><td>booked, shut</td><td><b class="say">κλεισμένος, κλεισμένη, κλεισμένο</b></td></tr>
</table>
<ul>
<li><b class="say">Είμαι κουρασμένη.</b> — <i>I'm tired.</i> (a woman)</li>
<li><b class="say">Το δωμάτιο είναι κλεισμένο.</b> — <i>The room is booked.</i></li>
</ul>
<div class="callout tip">💡 "Open" and "closed" for shops are plain adjectives: <b class="say">ανοιχτό, κλειστό</b>: <b class="say">Τα μαγαζιά είναι κλειστά.</b> — <i>The shops are closed.</i></div>
<h3>-οντας: while doing, by doing</h3>
<p>Take the ordinary "I" form, swap <b>-ω</b> for <b>-οντας</b>. If the stress is on the ending, it's <b>-ώντας</b>:</p>
<table>
<tr><td><b class="say">διαβάζω</b> → <b class="say">διαβάζοντας</b></td><td>czytając</td></tr>
<tr><td><b class="say">ακούω</b> → <b class="say">ακούγοντας</b></td><td>słuchając (a γ slips in)</td></tr>
<tr><td><b class="say">τρέχω</b> → <b class="say">τρέχοντας</b></td><td>biegnąc</td></tr>
<tr><td><b class="say">μιλάω</b> → <b class="say">μιλώντας</b></td><td>mówiąc</td></tr>
<tr><td><b class="say">περπατάω</b> → <b class="say">περπατώντας</b></td><td>idąc pieszo</td></tr>
</table>
<p>It never changes, whoever does it:</p>
<ul>
<li><b class="say">Μαθαίνω ελληνικά ακούγοντας μουσική.</b> — <i>I learn Greek by listening to music.</i></li>
<li><b class="say">Τρώει βλέποντας τηλεόραση.</b> — <i>She eats while watching TV.</i></li>
</ul>
<div class="callout pl">🇵🇱 Both are your own: <i>zmęczon<b>y</b>, zmęczon<b>a</b></i> agrees, <i>czytaj<b>ąc</b></i> doesn't. And the school rule applies here too: the same person must do both things.</div>
<div class="callout en">🇬🇧 English "-ing" covers much more. "I'm reading" is simply <b class="say">διαβάζω</b>, and "I like reading" is <b class="say">μου αρέσει να διαβάζω</b>. The form in <b>-οντας</b> only answers "how?" or "while doing what?".</div>`,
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
<div class="callout tip">📌 <b>In short:</b> "He says <b>that</b>" is <b class="say">ότι</b> (or <b class="say">πως</b>), "whether" is <b class="say">αν</b>, "to" is <b class="say">να</b>. And the tense stays as it was said, exactly as in Polish.</div>
<table>
<tr><th>what was said</th><th>how you report it</th></tr>
<tr><td>statement: <b class="say">«Είμαι κουρασμένη.»</b></td><td><b class="say">Λέει ότι είναι κουρασμένη.</b><br>She says she's tired.</td></tr>
<tr><td>yes / no question: <b class="say">«Μιλάς ελληνικά;»</b></td><td><b class="say">Με ρώτησε αν μιλάω ελληνικά.</b><br>She asked me if I speak Greek.</td></tr>
<tr><td>question word: <b class="say">«Πού μένει;»</b></td><td><b class="say">Δεν ξέρω πού μένει.</b><br>I don't know where he lives.</td></tr>
<tr><td>command: <b class="say">«Περίμενε!»</b></td><td><b class="say">Μου είπε να περιμένω.</b><br>He told me to wait.</td></tr>
</table>
<h3>No tense shift</h3>
<table>
<tr><th>said then</th><th>reported now</th></tr>
<tr><td><b class="say">«Είμαι άρρωστη.»</b></td><td><b class="say">Είπε ότι <u>είναι</u> άρρωστη.</b><br>Powiedziała, że <b>jest</b> chora.</td></tr>
<tr><td><b class="say">«Θα έρθω.»</b></td><td><b class="say">Είπε ότι <u>θα έρθει</u>.</b><br>Powiedział, że <b>przyjdzie</b>.</td></tr>
</table>
<div class="callout pl">🇵🇱 This is a gift. English has "she said she <b>was</b> ill", French, Spanish and Italian shift too. Greek and Polish simply keep the original tense. Only the person changes: <i>jestem</i> → <i>jest</i>, <b class="say">είμαι</b> → <b class="say">είναι</b>.</div>
<h3>Which word?</h3>
<table>
<tr><th>Polish</th><th>Greek</th></tr>
<tr><td>że</td><td><b class="say">ότι, πως</b></td></tr>
<tr><td>czy</td><td><b class="say">αν</b></td></tr>
<tr><td>żeby</td><td><b class="say">να</b></td></tr>
<tr><td>gdzie, kiedy, kto…</td><td><b class="say">πού, πότε, ποιος…</b></td></tr>
</table>
<p><b class="say">Ότι</b> and <b class="say">πως</b> mean the same. <b class="say">Πως</b> sounds a bit more spoken.</p>
<ul>
<li><b class="say">Νομίζω ότι έχεις δίκιο.</b> — <i>I think you're right.</i></li>
<li><b class="say">Ρώτα τον τι ώρα αρχίζει.</b> — <i>Ask him what time it starts.</i></li>
</ul>
<div class="callout tip">⚠️ Watch the look-alikes: <b class="say">ότι</b> (that), <b class="say">ό,τι</b> with a comma (whatever), <b class="say">πως</b> (that), <b class="say">πώς</b> with an accent (how).</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Words in <b>κά-</b> mean "some": <b class="say">κάποιος, κάτι, κάπου</b>. For "no-" there is a second set, and with a verb it needs <b class="say">δεν</b>: <b class="say">Δεν ήρθε κανένας</b> — Nikt nie przyszedł.</div>
<table>
<tr><th></th><th>some-</th><th>no-, any-</th></tr>
<tr><td>person</td><td><b class="say">κάποιος</b><br>ktoś</td><td><b class="say">κανένας</b><br>nikt</td></tr>
<tr><td>thing</td><td><b class="say">κάτι</b><br>coś</td><td><b class="say">τίποτα</b><br>nic</td></tr>
<tr><td>place</td><td><b class="say">κάπου</b><br>gdzieś</td><td><b class="say">πουθενά</b><br>nigdzie</td></tr>
<tr><td>time</td><td><b class="say">κάποτε</b><br>kiedyś</td><td><b class="say">ποτέ</b><br>nigdy</td></tr>
<tr><td>degree</td><td><b class="say">κάπως</b><br>jakoś</td><td><b class="say">καθόλου</b><br>wcale</td></tr>
</table>
<ul>
<li><b class="say">Κάποιος χτυπάει την πόρτα.</b> — <i>Someone's knocking at the door.</i></li>
<li><b class="say">Δεν πάω πουθενά.</b> — <i>I'm not going anywhere.</i></li>
<li><b class="say">Δεν μου αρέσει καθόλου.</b> — <i>I don't like it at all.</i></li>
</ul>
<div class="callout pl">🇵🇱 <i><b>Nikt nigdy nic nie</b>…</i>: you may pile them up in Greek just as in Polish, with one <b class="say">δεν</b>: <b class="say">Κανένας δεν λέει ποτέ τίποτα.</b> English allows only one negative and changes the others to "any".</div>
<h3>In a question they mean "any, ever"</h3>
<table>
<tr><th>statement: no-</th><th>question: any-</th></tr>
<tr><td><b class="say">Δεν θέλω τίποτα.</b><br>I don't want anything.</td><td><b class="say">Θέλεις τίποτα;</b><br>Do you want anything?</td></tr>
<tr><td><b class="say">Δεν έχω πάει ποτέ.</b><br>I've never been.</td><td><b class="say">Έχεις πάει ποτέ;</b><br>Have you ever been?</td></tr>
</table>
<div class="callout pl">🇵🇱 Here Polish switches to <i>coś, kiedyś</i>: <i>chcesz <b>coś</b>? byłaś <b>kiedyś</b>?</i> Greek keeps the same word, and only <b class="say">δεν</b> makes it negative.</div>
<h3>They change</h3>
<p><b class="say">Κάποιος</b> and <b class="say">κανένας</b> agree like adjectives: <b class="say">κάποιος, κάποια, κάποιο</b> · <b class="say">κανένας, καμία, κανένα</b>. As an object, <b class="say">κανένας</b> becomes <b class="say">κανέναν</b>: <b class="say">Δεν ξέρω κανέναν εδώ.</b> — <i>I don't know anyone here.</i></p>
<div class="callout tip">💡 As a one-word answer they need no <b class="say">δεν</b>: <b class="say">Ποιος ήρθε; — Κανένας.</b> <b class="say">Τι θέλεις; — Τίποτα.</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> Put a small word before <b class="say">να</b> and you get "in order to, without, until, instead of": <b class="say">για να, χωρίς να, μέχρι να, αντί να</b>. The verb after it still shows the person.</div>
<table>
<tr><td><b class="say quiet">για να</b></td><td>żeby</td><td><b class="say">Ήρθα για να σε δω.</b> — <i>I came to see you.</i></td></tr>
<tr><td><b class="say quiet">χωρίς να</b></td><td>bez, nie …-ąc</td><td><b class="say">Έφυγε χωρίς να πληρώσει.</b> — <i>He left without paying.</i></td></tr>
<tr><td><b class="say quiet">πριν (να)</b></td><td>zanim</td><td><b class="say">Πριν φύγεις, πάρε ομπρέλα.</b> — <i>Before you leave, take an umbrella.</i></td></tr>
<tr><td><b class="say quiet">μέχρι να</b></td><td>aż</td><td><b class="say">Περίμενε μέχρι να έρθω.</b> — <i>Wait until I come.</i></td></tr>
<tr><td><b class="say quiet">αντί να</b></td><td>zamiast</td><td><b class="say">Αντί να διαβάζεις, βλέπεις τηλεόραση!</b> — <i>Instead of studying, you're watching TV!</i></td></tr>
</table>
<h3>Να or για να?</h3>
<table>
<tr><th>να: what I want, can, must</th><th>για να: what for?</th></tr>
<tr><td><b class="say">Θέλω να μάθω ελληνικά.</b><br>Chcę się nauczyć greckiego.</td><td><b class="say">Ήρθα για να μάθω ελληνικά.</b><br>Przyjechałam, żeby nauczyć się greckiego.</td></tr>
<tr><td><b class="say">Πρέπει να δουλέψω.</b><br>Muszę popracować.</td><td><b class="say">Δουλεύω για να ζω.</b><br>Pracuję, żeby żyć.</td></tr>
</table>
<p>Ask "what for?". If the second part answers that, you need <b class="say">για να</b>.</p>
<div class="callout pl">🇵🇱 English and Polish change the shape of the verb here ("without <b>paying</b>", <i>bez <b>płacenia</b>, nic nie <b>mówiąc</b></i>). Greek never does. It says "without that he pays": <b class="say">χωρίς να πληρώσει</b>.</div>
<h3>Once or ongoing?</h3>
<p>The usual choice of stem applies: <b class="say">για να σε δω</b> (once), but <b class="say">για να ζω</b> (all the time). With <b class="say">αντί να</b> you often mean something in progress, so the ongoing form is common: <b class="say">Αντί να παραπονιέσαι, βοήθησέ με!</b> — <i>Instead of complaining, help me!</i></p>
<div class="callout tip">⚠️ <s>Χωρίς πληρώνω</s> → <b class="say">χωρίς να πληρώσω</b>. After <b class="say">πριν</b> the <b class="say">να</b> may drop: <b class="say">πριν φας</b> = <b class="say">πριν να φας</b>. After the others it has to stay.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Πρέπει να, μπορεί να, χρειάζεται να, αξίζει να</b> have <b>one form for everybody</b>, like <i>trzeba, można, warto</i>. The verb after <b class="say">να</b> says who it's about.</div>
<table>
<tr><td><b class="say quiet">πρέπει να</b></td><td>must, have to</td><td><b class="say">Πρέπει να φύγω.</b> — <i>I have to go.</i></td></tr>
<tr><td><b class="say quiet">έπρεπε να</b></td><td>had to; should have</td><td><b class="say">Έπρεπε να σου το πω.</b> — <i>I should have told you.</i></td></tr>
<tr><td><b class="say quiet">μπορεί να</b></td><td>may, might</td><td><b class="say">Μπορεί να βρέξει.</b> — <i>It might rain.</i></td></tr>
<tr><td><b class="say quiet">ίσως</b></td><td>maybe</td><td><b class="say">Ίσως έρθω αργότερα.</b> — <i>Maybe I'll come later.</i></td></tr>
<tr><td><b class="say quiet">χρειάζεται να</b></td><td>need to</td><td><b class="say">Δεν χρειάζεται να έρθεις.</b> — <i>You don't need to come.</i></td></tr>
<tr><td><b class="say quiet">αξίζει να</b></td><td>be worth</td><td><b class="say">Αξίζει να το δεις.</b> — <i>It's worth seeing.</i></td></tr>
</table>
<div class="callout pl">🇵🇱 <b class="say">Πρέπει</b> is <i>trzeba</i>, but it covers <i>muszę, musisz, musi</i> too: <b class="say">πρέπει να πάω</b> is <i>muszę iść</i>, <b class="say">πρέπει να πας</b> is <i>musisz iść</i>. <b class="say">Αξίζει</b> is <i>warto</i>.</div>
<h3>Can or might? One letter</h3>
<table>
<tr><th>μπορώ: I can, I'm able</th><th>μπορεί να: perhaps</th></tr>
<tr><td><b class="say">Μπορώ να έρθω.</b><br>I can come.<br>Mogę przyjść.</td><td><b class="say">Μπορεί να έρθω.</b><br>I might come.<br>Może przyjdę.</td></tr>
<tr><td><b class="say">Μπορείς να αργήσεις;</b><br>Can you be late?</td><td><b class="say">Μπορεί να αργήσω λίγο.</b><br>I might be a bit late.</td></tr>
</table>
<p>On the left <b class="say">μπορώ</b> changes with the person. On the right <b class="say">μπορεί</b> is frozen.</p>
<h3>Must be: a guess</h3>
<p><b class="say">Πρέπει να είναι κουρασμένη.</b> is "She must be tired", a conclusion, not a duty. Polish <i>musi być zmęczona</i> has the same two meanings.</p>
<h3>In the negative</h3>
<table>
<tr><th>you mustn't</th><th>you don't have to</th></tr>
<tr><td><b class="say">Δεν πρέπει να το πεις.</b><br>Nie wolno ci tego powiedzieć.</td><td><b class="say">Δεν χρειάζεται να το πεις.</b><br>Nie musisz tego mówić.</td></tr>
</table>
<div class="callout tip">⚠️ <b class="say">Δεν πρέπει</b> isn't <i>nie musisz</i>. It's a ban. For "you don't have to" use <b class="say">δεν χρειάζεται</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Greek has short pronouns (<b class="say">με, σε, τον</b>) and <b>strong</b> ones (<b class="say">εμένα, εσένα, αυτόν</b>). The strong ones are for stress, for short answers, and after prepositions.</div>
<table>
<tr><th></th><th>short</th><th>strong</th><th>Polish</th></tr>
<tr><td>me</td><td><b class="say quiet">με</b></td><td><b class="say quiet">εμένα</b></td><td>mnie</td></tr>
<tr><td>you</td><td><b class="say quiet">σε</b></td><td><b class="say quiet">εσένα</b></td><td>ciebie</td></tr>
<tr><td>him</td><td><b class="say quiet">τον</b></td><td><b class="say quiet">αυτόν</b></td><td>jego</td></tr>
<tr><td>her</td><td><b class="say quiet">την</b></td><td><b class="say quiet">αυτήν</b></td><td>ją</td></tr>
<tr><td>us</td><td><b class="say quiet">μας</b></td><td><b class="say quiet">εμάς</b></td><td>nas</td></tr>
<tr><td>you all</td><td><b class="say quiet">σας</b></td><td><b class="say quiet">εσάς</b></td><td>was</td></tr>
<tr><td>them</td><td><b class="say quiet">τους</b></td><td><b class="say quiet">αυτούς</b></td><td>ich</td></tr>
</table>
<div class="callout pl">🇵🇱 You have the same pairs: <i>widzę <b>cię</b></i>, but <i><b>ciebie</b> widzę</i>, and <i>dla <b>ciebie</b></i>, never <i>dla cię</i>.</div>
<h3>After a preposition</h3>
<p>The first ε is swallowed: <b class="say">για μένα</b> (for me), <b class="say">με σένα</b> (with you), <b class="say">από μένα</b> (from me, than me), <b class="say">χωρίς εσένα</b> (without you).</p>
<ul>
<li><b class="say">Αυτό το δώρο είναι για σένα.</b> — <i>This present is for you.</i></li>
<li><b class="say">Έλα μαζί μας!</b> — <i>Come with us!</i> (after <b class="say">μαζί</b> the short form)</li>
</ul>
<h3>For stress: say it twice</h3>
<p>The strong form comes in front, and the short one <b>stays</b>:</p>
<table>
<tr><th>neutral</th><th>stressed</th></tr>
<tr><td><b class="say">Μου αρέσει.</b><br>Podoba mi się.</td><td><b class="say">Εμένα μου αρέσει.</b><br><b>Mnie</b> się podoba.</td></tr>
<tr><td><b class="say">Τον ξέρω.</b><br>Znam go.</td><td><b class="say">Αυτόν τον ξέρω.</b><br><b>Jego</b> znam.</td></tr>
<tr><td><b class="say">Σου το λέω.</b><br>Mówię ci to.</td><td><b class="say">Σε σένα το λέω!</b><br><b>Tobie</b> to mówię!</td></tr>
</table>
<h3>Short answers</h3>
<p><b class="say">Ποιος το έκανε; — Εγώ.</b> — <i>Who did it? — Me.</i> <b class="say">Ποιον ψάχνεις; — Εσένα.</b> — <i>Who are you looking for? — You.</i> The case follows the question, just as in Polish: <i>kto? — ja</i>, <i>kogo? — ciebie</i>.</p>
<div class="callout tip">⚠️ <s>Για με</s>, <s>με σε</s> are impossible. After a preposition only the strong form: <b class="say">για μένα, με σένα</b>.</div>`,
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
