// Grammar micro-lessons for Greek speakers learning Polish. Each one is short, written in
// English, and compares Polish with Greek, which helps a lot: both languages have cases,
// three genders, verb aspect and drop the subject pronoun. After the lesson, the practice
// items join the spaced-repetition reviews, so the rules are retrieved again and again.
//
// In the HTML, <b class="say">…</b> marks Polish that can be tapped to hear it.
// Exercise types (index.js maps el → the learner's-language slot):
//   mc    – { q, options, answer }               (answer = the correct option text)
//   cloze – { fr: 'Jestem {z} Grecji.', en, el, hint }
//   type  – { en, el, answer: 'alt1 / alt2' }    (translate into Polish; (…) = optional)

export const LESSONS = [
  // ---------------------------------------------------------------- A1
  {
    id: 'g01',
    emoji: '⚧️',
    after: 'u02',
    title: { en: 'Three genders without articles', el: 'Τρία γένη χωρίς άρθρα' },
    body: `
<p>Like Greek, Polish has three genders: <b>masculine</b>, <b>feminine</b> and <b>neuter</b>. But Polish has <b>no articles</b> at all: no ο / η / το, no ένας / μια / ένα. <b class="say">kawa</b> means "coffee", "the coffee" and "a coffee".</p>
<p>The <b>ending</b> of the noun tells you the gender:</p>
<table>
<tr><th>ending</th><th>gender</th><th>examples</th></tr>
<tr><td>consonant</td><td>masculine</td><td><b class="say">dom</b>, <b class="say">stół</b>, <b class="say">telefon</b></td></tr>
<tr><td>-a</td><td>feminine</td><td><b class="say">kawa</b>, <b class="say">mama</b>, <b class="say">ulica</b></td></tr>
<tr><td>-o, -e, -ę, -um</td><td>neuter</td><td><b class="say">okno</b>, <b class="say">morze</b>, <b class="say">imię</b>, <b class="say">muzeum</b></td></tr>
</table>
<p>To point at something, Polish uses <b class="say">ten</b> (m), <b class="say">ta</b> (f), <b class="say">to</b> (n): "this". That's how this app practises gender: <b class="say">ten dom</b>, <b class="say">ta kawa</b>, <b class="say">to okno</b>.</p>
<p>Exceptions to watch: men's words ending in -a are masculine (<b class="say">ten mężczyzna</b>, <b class="say">ten kierowca</b>), and some feminine nouns end in a soft consonant (<b class="say">ta noc</b>, <b class="say">ta miłość</b>, <b class="say">ta wiadomość</b>).</p>
<div class="callout pl">🇬🇷 Polish <i>ten / ta / to</i> look like Greek <i>τον / τα / το</i>, but they mean "this", not "the". Genders sometimes match Greek (<b class="say">dziecko</b> and το παιδί are both neuter) and sometimes don't: <b class="say">morze</b> is neuter but η θάλασσα is feminine; <b class="say">kawa</b> is feminine but ο καφές is masculine. Learn each noun with <i>ten / ta / to</i>, as you learned Greek nouns with their article.</div>`,
    exercises: [
      { type: 'mc', q: '___ dom (house)', options: ['ten', 'ta', 'to'], answer: 'ten' },
      { type: 'mc', q: '___ kawa (coffee)', options: ['ten', 'ta', 'to'], answer: 'ta' },
      { type: 'mc', q: '___ okno (window)', options: ['ten', 'ta', 'to'], answer: 'to' },
      { type: 'mc', q: '___ mężczyzna (man)', options: ['ten', 'ta', 'to'], answer: 'ten' },
      { type: 'mc', q: '___ noc (night)', options: ['ten', 'ta', 'to'], answer: 'ta' },
      { type: 'mc', q: '___ muzeum (museum)', options: ['ten', 'ta', 'to'], answer: 'to' },
      { type: 'cloze', fr: '{Ta} kawa jest zimna.', en: 'This coffee is cold.', el: 'Αυτός ο καφές είναι κρύος.', hint: 'this (f)' },
      { type: 'cloze', fr: '{To} dziecko jest małe.', en: 'This child is small.', el: 'Αυτό το παιδί είναι μικρό.', hint: 'this (n)' },
    ],
  },
  {
    id: 'g02',
    emoji: '🧍',
    after: 'u02',
    title: { en: 'być and mieć: to be and to have', el: 'być και mieć: είμαι και έχω' },
    body: `
<table>
<tr><th></th><th>być (to be)</th><th>mieć (to have)</th></tr>
<tr><td>ja</td><td><b class="say">jestem</b></td><td><b class="say">mam</b></td></tr>
<tr><td>ty</td><td><b class="say">jesteś</b></td><td><b class="say">masz</b></td></tr>
<tr><td>on / ona / ono</td><td><b class="say">jest</b></td><td><b class="say">ma</b></td></tr>
<tr><td>my</td><td><b class="say">jesteśmy</b></td><td><b class="say">mamy</b></td></tr>
<tr><td>wy</td><td><b class="say">jesteście</b></td><td><b class="say">macie</b></td></tr>
<tr><td>oni / one</td><td><b class="say">są</b></td><td><b class="say">mają</b></td></tr>
</table>
<p><b class="say">oni</b> = "they" for groups with at least one man; <b class="say">one</b> = "they" for everything else (women, children, things).</p>
<div class="callout pl">🇬🇷 Just like Greek, Polish drops the pronoun: <b class="say">Jestem z Grecji.</b> = Είμαι από την Ελλάδα. The ending already says who. Use <b class="say">ja</b>, <b class="say">ty</b> only for emphasis.</div>
<div class="callout pl">🇬🇷 Age uses <b>to have</b> in Polish, not "to be" as in Greek: <b class="say">Mam trzydzieści lat.</b> — literally "I have thirty years" (Είμαι τριάντα χρονών).</div>`,
    exercises: [
      { type: 'cloze', fr: '{Jestem} z Aten.', en: "I'm from Athens.", el: 'Είμαι από την Αθήνα.', hint: 'I am' },
      { type: 'cloze', fr: 'Skąd {jesteś}?', en: 'Where are you from?', el: 'Από πού είσαι;', hint: 'you are (one friend)' },
      { type: 'cloze', fr: 'My {jesteśmy} przyjaciółmi.', en: "We're friends.", el: 'Είμαστε φίλοι.', hint: 'we are' },
      { type: 'cloze', fr: '{Masz} rodzeństwo?', en: 'Do you have siblings?', el: 'Έχεις αδέρφια;', hint: 'you have' },
      { type: 'cloze', fr: 'Moi rodzice {mają} dom na Krecie.', en: 'My parents have a house in Crete.', el: 'Οι γονείς μου έχουν ένα σπίτι στην Κρήτη.', hint: 'they have' },
      { type: 'mc', q: 'Oni ___ w domu.', options: ['są', 'jest', 'jesteście'], answer: 'są' },
      { type: 'mc', q: 'Wy ___ dzieci?', options: ['macie', 'mają', 'mamy'], answer: 'macie' },
      { type: 'type', en: "I'm thirty years old.", el: 'Είμαι τριάντα χρονών.', answer: '(Ja) mam trzydzieści lat / mam 30 lat' },
    ],
  },
  {
    id: 'g03',
    emoji: '🔁',
    after: 'u03',
    title: { en: 'The present tense: three patterns', el: 'Ο ενεστώτας: τρία μοτίβα' },
    body: `
<p>Polish verbs follow three main patterns. Learn the <b>ja</b> and <b>ty</b> forms: they tell you the pattern, and the rest follows.</p>
<table>
<tr><th></th><th>-am, -asz</th><th>-ę, -isz / -ysz</th><th>-ę, -esz</th></tr>
<tr><td></td><td>czytać (read)</td><td>mówić (speak)</td><td>pisać (write)</td></tr>
<tr><td>ja</td><td><b class="say">czytam</b></td><td><b class="say">mówię</b></td><td><b class="say">piszę</b></td></tr>
<tr><td>ty</td><td><b class="say">czytasz</b></td><td><b class="say">mówisz</b></td><td><b class="say">piszesz</b></td></tr>
<tr><td>on / ona</td><td><b class="say">czyta</b></td><td><b class="say">mówi</b></td><td><b class="say">pisze</b></td></tr>
<tr><td>my</td><td><b class="say">czytamy</b></td><td><b class="say">mówimy</b></td><td><b class="say">piszemy</b></td></tr>
<tr><td>wy</td><td><b class="say">czytacie</b></td><td><b class="say">mówicie</b></td><td><b class="say">piszecie</b></td></tr>
<tr><td>oni / one</td><td><b class="say">czytają</b></td><td><b class="say">mówią</b></td><td><b class="say">piszą</b></td></tr>
</table>
<p>The trick: take the <b>ty</b> form, drop <b>-sz</b>, and you have <b>on / ona</b>. Add <b>-my</b> for "we" and <b>-cie</b> for "you all".</p>
<div class="callout pl">🇬🇷 It works like Greek: <b class="say">czytam, czytasz, czyta</b> ≈ διαβάζω, διαβάζεις, διαβάζει. One word, the person is in the ending. Polish has only one present tense: <b class="say">czytam</b> = I read / I'm reading.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Ja {mówię} trochę po polsku.', en: 'I speak a little Polish.', el: 'Μιλάω λίγα πολωνικά.', hint: 'mówić, ja' },
      { type: 'cloze', fr: 'Co {czytasz}?', en: 'What are you reading?', el: 'Τι διαβάζεις;', hint: 'czytać, ty' },
      { type: 'cloze', fr: 'Ona {pisze} list.', en: "She's writing a letter.", el: 'Γράφει ένα γράμμα.', hint: 'pisać, ona' },
      { type: 'cloze', fr: 'My {mieszkamy} w Krakowie.', en: 'We live in Kraków.', el: 'Μένουμε στην Κρακοβία.', hint: 'mieszkać, my' },
      { type: 'cloze', fr: 'Czy wy {mówicie} po grecku?', en: 'Do you (all) speak Greek?', el: 'Μιλάτε ελληνικά;', hint: 'mówić, wy' },
      { type: 'mc', q: 'Oni ___ dużo. (pracować)', options: ['pracują', 'pracuje', 'pracujemy'], answer: 'pracują' },
      { type: 'mc', q: 'Ty ___ kawę? (pić)', options: ['pijesz', 'pije', 'piję'], answer: 'pijesz' },
      { type: 'type', en: 'I live in Athens.', el: 'Μένω στην Αθήνα.', answer: '(Ja) mieszkam w Atenach' },
    ],
  },
  {
    id: 'g04',
    emoji: '❓',
    after: 'u03',
    title: { en: 'Questions and nie', el: 'Ερωτήσεις και nie' },
    body: `
<p><b>Negation:</b> put <b class="say">nie</b> right before the verb, like Greek δεν: <b class="say">Nie rozumiem.</b> = Δεν καταλαβαίνω.</p>
<p><b>Yes / no questions:</b> just raise your voice, or start with <b class="say">czy</b>, a little "question flag" with no translation: <b class="say">Czy mówisz po angielsku?</b> = Μιλάς αγγλικά;</p>
<p>Question words:</p>
<ul>
<li><b class="say">co?</b> what? · <b class="say">kto?</b> who? · <b class="say">gdzie?</b> where?</li>
<li><b class="say">kiedy?</b> when? · <b class="say">jak?</b> how? · <b class="say">dlaczego?</b> why?</li>
<li><b class="say">ile?</b> how much / many? · <b class="say">skąd?</b> where from? · <b class="say">dokąd?</b> where to?</li>
</ul>
<div class="callout pl">🇬🇷 <b class="say">nie</b> is both "no" and "not": <b class="say">Nie, nie mam czasu.</b> = Όχι, δεν έχω χρόνο. "Yes" is <b class="say">tak</b>. Careful: Greek ναι sounds like Polish <b class="say">nie</b>, which means the opposite!</div>`,
    exercises: [
      { type: 'cloze', fr: '{Nie} rozumiem.', en: "I don't understand.", el: 'Δεν καταλαβαίνω.', hint: 'not' },
      { type: 'cloze', fr: '{Czy} masz czas?', en: 'Do you have time?', el: 'Έχεις χρόνο;', hint: 'yes/no question word' },
      { type: 'cloze', fr: '{Gdzie} jest dworzec?', en: 'Where is the station?', el: 'Πού είναι ο σταθμός;', hint: 'where' },
      { type: 'cloze', fr: '{Dlaczego} nie jesz?', en: "Why aren't you eating?", el: 'Γιατί δεν τρως;', hint: 'why' },
      { type: 'mc', q: '___ to kosztuje? (How much)', options: ['Ile', 'Kto', 'Skąd'], answer: 'Ile' },
      { type: 'mc', q: 'Greek "ναι" in Polish is…', options: ['tak', 'nie', 'no'], answer: 'tak' },
      { type: 'type', en: "I don't speak Polish.", el: 'Δεν μιλάω πολωνικά.', answer: '(Ja) nie mówię po polsku' },
    ],
  },
  {
    id: 'g05',
    emoji: '🎨',
    after: 'u04',
    title: { en: 'Adjectives and "my": -y, -a, -e', el: 'Επίθετα και «μου»: -y, -a, -e' },
    body: `
<p>Adjectives agree with the noun, like in Greek. In the dictionary form:</p>
<table>
<tr><th>masculine</th><th>feminine</th><th>neuter</th></tr>
<tr><td><b class="say">dobry</b> dom</td><td><b class="say">dobra</b> kawa</td><td><b class="say">dobre</b> wino</td></tr>
<tr><td><b class="say">duży</b> pokój</td><td><b class="say">duża</b> rodzina</td><td><b class="say">duże</b> miasto</td></tr>
<tr><td><b class="say">mój</b> brat</td><td><b class="say">moja</b> siostra</td><td><b class="say">moje</b> dziecko</td></tr>
</table>
<p>After k and g, masculine ends in <b>-i</b>: <b class="say">wysoki</b>, <b class="say">drogi</b>, <b class="say">polski</b>.</p>
<p>Possessives: <b class="say">mój</b> (my), <b class="say">twój</b> (your), <b class="say">nasz</b> (our), <b class="say">wasz</b> (your, plural) change like adjectives. <b class="say">jego</b> (his), <b class="say">jej</b> (her), <b class="say">ich</b> (their) never change.</p>
<div class="callout pl">🇬🇷 In Greek the possessive comes after: <i>ο αδερφός μου</i>. In Polish it comes <b>before</b>, like English: <b class="say">mój brat</b>. And the adjective normally comes before the noun too: <b class="say">nowy samochód</b> = καινούργιο αυτοκίνητο.</div>`,
    exercises: [
      { type: 'mc', q: '___ siostra (my)', options: ['moja', 'mój', 'moje'], answer: 'moja' },
      { type: 'mc', q: '___ dziecko (my)', options: ['moje', 'moja', 'mój'], answer: 'moje' },
      { type: 'mc', q: 'To jest ___ dom. (big)', options: ['duży', 'duża', 'duże'], answer: 'duży' },
      { type: 'cloze', fr: 'To jest {nasza} córka.', en: 'This is our daughter.', el: 'Αυτή είναι η κόρη μας.', hint: 'our (f)' },
      { type: 'cloze', fr: 'Ta kawa jest {dobra}.', en: 'This coffee is good.', el: 'Αυτός ο καφές είναι καλός.', hint: 'good (f)' },
      { type: 'cloze', fr: 'Mam {nowy} telefon.', en: 'I have a new phone.', el: 'Έχω καινούργιο τηλέφωνο.', hint: 'new (m)' },
      { type: 'cloze', fr: 'To jest {jej} mąż.', en: 'This is her husband.', el: 'Αυτός είναι ο άντρας της.', hint: 'her' },
      { type: 'type', en: 'My brother is tall.', el: 'Ο αδερφός μου είναι ψηλός.', answer: 'Mój brat jest wysoki' },
    ],
  },
  {
    id: 'g06',
    emoji: '☕',
    after: 'u05',
    title: { en: 'The accusative: Poproszę kawę', el: 'Η αιτιατική: Poproszę kawę' },
    body: `
<p>Polish has <b>seven cases</b>. Don't panic: Greek has four, and you already think in cases! The first new one is the <b>accusative</b> (biernik), used for the direct object, just like Greek αιτιατική.</p>
<table>
<tr><th>gender</th><th>nominative</th><th>accusative</th></tr>
<tr><td>feminine</td><td><b class="say">kawa</b></td><td>Poproszę <b class="say">kawę</b>. (-a → -ę)</td></tr>
<tr><td>masculine thing</td><td><b class="say">sok</b></td><td>Poproszę <b class="say">sok</b>. (no change)</td></tr>
<tr><td>masculine person / animal</td><td><b class="say">brat</b></td><td>Mam <b class="say">brata</b>. (+a)</td></tr>
<tr><td>neuter</td><td><b class="say">piwo</b></td><td>Poproszę <b class="say">piwo</b>. (no change)</td></tr>
</table>
<p>So really only <b>two</b> things change: feminine <b>-a → -ę</b>, and living masculine nouns add <b>-a</b>. Adjectives follow: <b class="say">dobrą kawę</b>, <b class="say">dobrego brata</b>.</p>
<div class="callout pl">🇬🇷 Compare: <i>η Μαρία → τη Μαρία</i>. Polish does the same with the ending: <b class="say">Maria → Znam Marię.</b> No article, so the ending does all the work.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Poproszę {kawę}.', en: 'A coffee, please.', el: 'Έναν καφέ, παρακαλώ.', hint: 'kawa' },
      { type: 'cloze', fr: 'Mam {siostrę}.', en: 'I have a sister.', el: 'Έχω μια αδερφή.', hint: 'siostra' },
      { type: 'cloze', fr: 'Znasz {Marka}?', en: 'Do you know Marek?', el: 'Ξέρεις τον Μάρεκ;', hint: 'Marek — a person' },
      { type: 'cloze', fr: 'Poproszę {herbatę} z cytryną.', en: 'Tea with lemon, please.', el: 'Ένα τσάι με λεμόνι, παρακαλώ.', hint: 'herbata' },
      { type: 'mc', q: 'Kupuję ___. (chleb, m. thing)', options: ['chleb', 'chleba', 'chlebę'], answer: 'chleb' },
      { type: 'mc', q: 'Mam ___. (pies, dog)', options: ['psa', 'pies', 'psę'], answer: 'psa' },
      { type: 'mc', q: 'Lubię ___. (zupa)', options: ['zupę', 'zupa', 'zupy'], answer: 'zupę' },
      { type: 'type', en: 'A beer, please.', el: 'Μια μπίρα, παρακαλώ.', answer: 'Poproszę piwo / piwo, proszę' },
    ],
  },
  {
    id: 'g07',
    emoji: '🚫',
    after: 'u06',
    title: { en: 'The genitive after "nie"', el: 'Η γενική μετά το «nie»' },
    body: `
<p>Here's a very Polish rule: after <b>nie</b>, the object goes into the <b>genitive</b> (dopełniacz).</p>
<table>
<tr><th>yes</th><th>no</th></tr>
<tr><td>Mam <b class="say">czas</b>.</td><td>Nie mam <b class="say">czasu</b>.</td></tr>
<tr><td>Mam <b class="say">kawę</b>.</td><td>Nie mam <b class="say">kawy</b>.</td></tr>
<tr><td>Mam <b class="say">brata</b>.</td><td>Nie mam <b class="say">brata</b>.</td></tr>
<tr><td>Lubię <b class="say">mleko</b>.</td><td>Nie lubię <b class="say">mleka</b>.</td></tr>
</table>
<p>Genitive endings: feminine <b>-a → -y</b> (or <b>-i</b> after k, g and soft consonants: <b class="say">ręki</b>, <b class="say">ulicy</b>), neuter <b>-o → -a</b>, masculine <b>+a</b> or <b>+u</b> (you learn which one with the word).</p>
<p><b class="say">Nie ma</b> + genitive = "there isn't": <b class="say">Nie ma problemu!</b> = Κανένα πρόβλημα!</p>
<div class="callout pl">🇬🇷 Greek has nothing like this: <i>δεν έχω χρόνο</i> keeps the accusative. In Polish, think of <b class="say">nie</b> as a switch that flips the object to the genitive.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Nie mam {czasu}.', en: "I don't have time.", el: 'Δεν έχω χρόνο.', hint: 'czas' },
      { type: 'cloze', fr: 'Nie piję {kawy}.', en: "I don't drink coffee.", el: 'Δεν πίνω καφέ.', hint: 'kawa' },
      { type: 'cloze', fr: 'Nie ma {problemu}!', en: 'No problem!', el: 'Κανένα πρόβλημα!', hint: 'problem' },
      { type: 'cloze', fr: 'Nie lubię {mleka}.', en: "I don't like milk.", el: 'Δεν μου αρέσει το γάλα.', hint: 'mleko' },
      { type: 'mc', q: 'Nie mam ___. (siostra)', options: ['siostry', 'siostrę', 'siostra'], answer: 'siostry' },
      { type: 'mc', q: 'Mam ___. (siostra)', options: ['siostrę', 'siostry', 'siostra'], answer: 'siostrę' },
      { type: 'mc', q: 'Nie ma ___. (no bread: chleb)', options: ['chleba', 'chleb', 'chlebem'], answer: 'chleba' },
      { type: 'type', en: "I don't have a car.", el: 'Δεν έχω αυτοκίνητο.', answer: '(Ja) nie mam samochodu' },
    ],
  },
  {
    id: 'g08',
    emoji: '🎩',
    after: 'u07',
    title: { en: 'Polite "you": pan, pani, państwo', el: 'Ευγενικός πληθυντικός: pan, pani, państwo' },
    body: `
<p>To be polite, Polish does not use "you". It uses <b class="say">pan</b> (sir), <b class="say">pani</b> (madam) or <b class="say">państwo</b> (ladies and gentlemen) with the <b>third person</b> of the verb:</p>
<ul>
<li><b class="say">Czy pan mówi po angielsku?</b> — Do you speak English? (to a man)</li>
<li><b class="say">Skąd pani jest?</b> — Where are you from? (to a woman)</li>
<li><b class="say">Czy państwo mają rezerwację?</b> — Do you have a reservation? (to a couple or group)</li>
</ul>
<p>Use it with shop staff, officials, older people and anyone you don't know. Friends, family, children and young people use <b class="say">ty</b>.</p>
<div class="callout pl">🇬🇷 Greek uses the plural for politeness: <i>Από πού είστε;</i> Polish uses "sir / madam" + "he / she": literally "Where is madam from?". It sounds odd at first, but it's the standard, even on the phone and in e-mails.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Skąd {pani} jest?', en: 'Where are you from? (to a woman)', el: 'Από πού είστε; (σε γυναίκα)', hint: 'madam' },
      { type: 'cloze', fr: 'Czy {pan} mówi po grecku?', en: 'Do you speak Greek? (to a man)', el: 'Μιλάτε ελληνικά; (σε άντρα)', hint: 'sir' },
      { type: 'cloze', fr: 'Czy pani {ma} czas?', en: 'Do you have time? (to a woman)', el: 'Έχετε χρόνο; (σε γυναίκα)', hint: 'mieć, 3rd person' },
      { type: 'cloze', fr: 'Czego {państwo} szukają?', en: 'What are you looking for? (to a couple)', el: 'Τι ψάχνετε; (σε ζευγάρι)', hint: 'ladies and gentlemen' },
      { type: 'mc', q: 'To a shop assistant (woman): "Ile to kosztuje, ___?"', options: ['proszę pani', 'ty', 'proszę cię'], answer: 'proszę pani' },
      { type: 'mc', q: 'Czy pan ___ kawy? (want)', options: ['chce', 'chcesz', 'chcecie'], answer: 'chce' },
      { type: 'type', en: 'Where do you live? (to a man, politely)', el: 'Πού μένετε; (σε άντρα)', answer: 'Gdzie pan mieszka' },
    ],
  },
  {
    id: 'g09',
    emoji: '🔢',
    after: 'u08',
    title: { en: 'Numbers and nouns: 2, 3, 4 vs 5+', el: 'Αριθμοί και ουσιαστικά: 2, 3, 4 και 5+' },
    body: `
<p>After numbers, Polish nouns change in a way that surprises everyone:</p>
<table>
<tr><th>1</th><th>2, 3, 4 (and 22, 23, 24…)</th><th>5 and more (also 11–19)</th></tr>
<tr><td>jedno <b class="say">piwo</b></td><td>dwa <b class="say">piwa</b></td><td>pięć <b class="say">piw</b></td></tr>
<tr><td>jeden <b class="say">dzień</b></td><td>trzy <b class="say">dni</b></td><td>siedem <b class="say">dni</b></td></tr>
<tr><td>jedna <b class="say">kawa</b></td><td>dwie <b class="say">kawy</b></td><td>sześć <b class="say">kaw</b></td></tr>
<tr><td>jeden <b class="say">rok</b></td><td>dwa <b class="say">lata</b></td><td>pięć <b class="say">lat</b></td></tr>
</table>
<p>With 2–4, the noun is in the normal plural. From 5 on, it's in the <b>genitive plural</b>: "five of coffees". The same goes for <b class="say">dużo</b> (a lot), <b class="say">mało</b> (little) and <b class="say">ile?</b> (how many).</p>
<p>"Two" has a feminine form: <b class="say">dwa</b> (m, n) but <b class="say">dwie</b> (f): <b class="say">dwie kobiety</b>.</p>
<div class="callout pl">🇬🇷 Greek also changes the number with gender (<i>τρεις / τρία</i>, <i>τέσσερις / τέσσερα</i>), but never the noun. Polish does both. Just remember the money and age phrases: <b class="say">dwa złote</b>, <b class="say">pięć złotych</b>; <b class="say">dwa lata</b>, <b class="say">pięć lat</b>.</div>`,
    exercises: [
      { type: 'mc', q: 'dwa ___ (beer)', options: ['piwa', 'piw', 'piwo'], answer: 'piwa' },
      { type: 'mc', q: 'pięć ___ (beer)', options: ['piw', 'piwa', 'piwo'], answer: 'piw' },
      { type: 'mc', q: '___ kobiety (two)', options: ['dwie', 'dwa', 'dwoje'], answer: 'dwie' },
      { type: 'mc', q: 'Mam trzydzieści ___.', options: ['lat', 'lata', 'roku'], answer: 'lat' },
      { type: 'cloze', fr: 'Mój syn ma dwa {lata}.', en: 'My son is two.', el: 'Ο γιος μου είναι δύο χρονών.', hint: 'years, after 2' },
      { type: 'cloze', fr: 'To kosztuje pięć {złotych}.', en: 'It costs five zlotys.', el: 'Κοστίζει πέντε ζλότι.', hint: 'zlotys, after 5' },
      { type: 'cloze', fr: 'Poproszę {dwie} kawy.', en: 'Two coffees, please.', el: 'Δύο καφέδες, παρακαλώ.', hint: 'two (f)' },
      { type: 'type', en: 'I have two sisters.', el: 'Έχω δύο αδερφές.', answer: '(Ja) mam dwie siostry' },
    ],
  },
  {
    id: 'g10',
    emoji: '📅',
    after: 'u09',
    title: { en: 'Days and times: w, o, od, do', el: 'Μέρες και ώρες: w, o, od, do' },
    body: `
<ul>
<li>On a day: <b class="say">w</b> + accusative: <b class="say">w poniedziałek</b>, <b class="say">w sobotę</b>, <b class="say">w niedzielę</b>. (Before w-: <b class="say">we wtorek</b>, <b class="say">we czwartek</b>.)</li>
<li>At a time: <b class="say">o</b> + ordinal: <b class="say">o pierwszej</b>, <b class="say">o ósmej</b>, <b class="say">o wpół do dziewiątej</b> (half past eight).</li>
<li>From… to…: <b class="say">od dziewiątej do piątej</b>.</li>
<li><b class="say">Która godzina?</b> — What time is it? <b class="say">Jest trzecia.</b> — It's three.</li>
<li><b class="say">O której?</b> — At what time?</li>
</ul>
<p>Times use the feminine ordinal because <b class="say">godzina</b> (hour) is feminine: "the third (hour)".</p>
<div class="callout pl">🇬🇷 Greek says <i>στις τρεις</i> with the normal number. Polish says "at the third": <b class="say">o trzeciej</b>. And "half past eight" is "half to nine": <b class="say">wpół do dziewiątej</b>.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Spotkajmy się {w} piątek.', en: "Let's meet on Friday.", el: 'Ας βρεθούμε την Παρασκευή.', hint: 'on (a day)' },
      { type: 'cloze', fr: 'Lekcja jest {o} dziesiątej.', en: 'The lesson is at ten.', el: 'Το μάθημα είναι στις δέκα.', hint: 'at (a time)' },
      { type: 'cloze', fr: 'Pracuję od dziewiątej {do} piątej.', en: 'I work from nine to five.', el: 'Δουλεύω από τις εννιά μέχρι τις πέντε.', hint: 'until' },
      { type: 'cloze', fr: 'W {sobotę} odpoczywam.', en: 'On Saturday I rest.', el: 'Το Σάββατο ξεκουράζομαι.', hint: 'sobota, after w' },
      { type: 'mc', q: '___ wtorek', options: ['we', 'w', 'o'], answer: 'we' },
      { type: 'mc', q: 'O ___? (At what time?)', options: ['której', 'który', 'kiedy'], answer: 'której' },
      { type: 'type', en: 'What time is it?', el: 'Τι ώρα είναι;', answer: 'Która (jest) godzina / która godzina' },
    ],
  },
  {
    id: 'g11',
    emoji: '💪',
    after: 'u10',
    title: { en: 'chcieć, móc, musieć + infinitive', el: 'chcieć, móc, musieć + απαρέμφατο' },
    body: `
<p>Polish has an <b>infinitive</b> (ending in <b>-ć</b>), and it comes after "want, can, must", like in English:</p>
<table>
<tr><th></th><th>chcieć (want)</th><th>móc (can)</th><th>musieć (must)</th></tr>
<tr><td>ja</td><td><b class="say">chcę</b></td><td><b class="say">mogę</b></td><td><b class="say">muszę</b></td></tr>
<tr><td>ty</td><td><b class="say">chcesz</b></td><td><b class="say">możesz</b></td><td><b class="say">musisz</b></td></tr>
<tr><td>on / ona</td><td><b class="say">chce</b></td><td><b class="say">może</b></td><td><b class="say">musi</b></td></tr>
<tr><td>my</td><td><b class="say">chcemy</b></td><td><b class="say">możemy</b></td><td><b class="say">musimy</b></td></tr>
<tr><td>wy</td><td><b class="say">chcecie</b></td><td><b class="say">możecie</b></td><td><b class="say">musicie</b></td></tr>
<tr><td>oni</td><td><b class="say">chcą</b></td><td><b class="say">mogą</b></td><td><b class="say">muszą</b></td></tr>
</table>
<p><b class="say">Chcę spać.</b> — I want to sleep. <b class="say">Możesz mi pomóc?</b> — Can you help me? <b class="say">Muszę iść.</b> — I have to go.</p>
<p><b class="say">lubić</b> (to like) also takes an infinitive: <b class="say">Lubię gotować.</b></p>
<div class="callout pl">🇬🇷 Modern Greek lost its infinitive and uses <i>να</i> + verb: <i>θέλω να κοιμηθώ</i>. In Polish, no <i>να</i> and no second person ending: <b class="say">Chcę spać.</b> — "I want to-sleep".</div>`,
    exercises: [
      { type: 'cloze', fr: '{Chcę} kupić bilet.', en: 'I want to buy a ticket.', el: 'Θέλω να αγοράσω εισιτήριο.', hint: 'I want' },
      { type: 'cloze', fr: '{Możesz} mi pomóc?', en: 'Can you help me?', el: 'Μπορείς να με βοηθήσεις;', hint: 'you can' },
      { type: 'cloze', fr: 'Muszę już {iść}.', en: 'I have to go now.', el: 'Πρέπει να φύγω τώρα.', hint: 'to go (infinitive)' },
      { type: 'cloze', fr: 'Oni {chcą} zostać.', en: 'They want to stay.', el: 'Θέλουν να μείνουν.', hint: 'they want' },
      { type: 'mc', q: 'Czy ___ tu zapalić? (may I)', options: ['mogę', 'może', 'możemy'], answer: 'mogę' },
      { type: 'mc', q: 'Lubię ___. (to cook)', options: ['gotować', 'gotuję', 'gotuje'], answer: 'gotować' },
      { type: 'type', en: 'I have to work.', el: 'Πρέπει να δουλέψω.', answer: '(Ja) muszę pracować' },
      { type: 'type', en: 'We want to sleep.', el: 'Θέλουμε να κοιμηθούμε.', answer: '(My) chcemy spać' },
    ],
  },
  {
    id: 'g12',
    emoji: '📍',
    after: 'u11',
    title: { en: 'Where? The locative after w and na', el: 'Πού; Η τοπική μετά τα w και na' },
    body: `
<p>To say <b>where</b> something is, Polish uses <b class="say">w</b> (in) or <b class="say">na</b> (on, at) + the <b>locative</b> (miejscownik). This case only ever appears after prepositions.</p>
<table>
<tr><th>nominative</th><th>where?</th></tr>
<tr><td><b class="say">Kraków</b></td><td><b class="say">w Krakowie</b></td></tr>
<tr><td><b class="say">Warszawa</b></td><td><b class="say">w Warszawie</b></td></tr>
<tr><td><b class="say">sklep</b></td><td><b class="say">w sklepie</b></td></tr>
<tr><td><b class="say">poczta</b></td><td><b class="say">na poczcie</b></td></tr>
<tr><td><b class="say">dom</b></td><td><b class="say">w domu</b></td></tr>
<tr><td><b class="say">Grecja</b></td><td><b class="say">w Grecji</b></td></tr>
</table>
<p>The common ending is <b>-e</b>, and it often softens the consonant before it: t → <b>cie</b>, d → <b>dzie</b>, r → <b>rze</b>, k → <b>ku</b>. Feminine nouns in -ja, -la, -ca take <b>-i / -y</b>.</p>
<p><b class="say">na</b> is used for open places, events and some fixed words: <b class="say">na ulicy</b>, <b class="say">na koncercie</b>, <b class="say">na uniwersytecie</b>, <b class="say">na dworcu</b>.</p>
<div class="callout pl">🇬🇷 Greek uses <i>σε</i> + accusative for everything: <i>στην Αθήνα, στο σπίτι</i>. Polish picks w or na, and a special case. A useful start: islands take <b class="say">na</b>: <b class="say">na Krecie</b>, <b class="say">na Santorini</b>.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Mieszkam w {Warszawie}.', en: 'I live in Warsaw.', el: 'Μένω στη Βαρσοβία.', hint: 'Warszawa' },
      { type: 'cloze', fr: 'Jestem w {domu}.', en: "I'm at home.", el: 'Είμαι στο σπίτι.', hint: 'dom' },
      { type: 'cloze', fr: 'Czekam na {dworcu}.', en: "I'm waiting at the station.", el: 'Περιμένω στον σταθμό.', hint: 'dworzec' },
      { type: 'cloze', fr: 'Mój brat mieszka {na} Krecie.', en: 'My brother lives in Crete.', el: 'Ο αδερφός μου μένει στην Κρήτη.', hint: 'islands take…' },
      { type: 'mc', q: 'Pracuję w ___. (sklep)', options: ['sklepie', 'sklep', 'sklepu'], answer: 'sklepie' },
      { type: 'mc', q: 'Jestem w ___. (Grecja)', options: ['Grecji', 'Grecja', 'Grecję'], answer: 'Grecji' },
      { type: 'type', en: 'I live in Kraków.', el: 'Μένω στην Κρακοβία.', answer: '(Ja) mieszkam w Krakowie' },
    ],
  },
  {
    id: 'g13',
    emoji: '👥',
    after: 'u12',
    title: { en: 'Plurals', el: 'Πληθυντικός' },
    body: `
<p>Most plurals end in <b>-y</b>, <b>-i</b>, <b>-e</b> or <b>-a</b>:</p>
<table>
<tr><th>singular</th><th>plural</th><th>rule</th></tr>
<tr><td><b class="say">kot</b>, <b class="say">kobieta</b></td><td><b class="say">koty</b>, <b class="say">kobiety</b></td><td>hard consonant / -a → -y</td></tr>
<tr><td><b class="say">ręka</b>, <b class="say">noga</b></td><td><b class="say">ręce</b>, <b class="say">nogi</b></td><td>after k, g → -i (with exceptions)</td></tr>
<tr><td><b class="say">pokój</b>, <b class="say">ulica</b></td><td><b class="say">pokoje</b>, <b class="say">ulice</b></td><td>soft consonant → -e</td></tr>
<tr><td><b class="say">okno</b>, <b class="say">morze</b></td><td><b class="say">okna</b>, <b class="say">morza</b></td><td>neuter → -a</td></tr>
</table>
<p>Adjectives in the plural: <b class="say">nowe</b> for things and women, <b class="say">nowi</b> for groups with men: <b class="say">nowe samochody</b>, but <b class="say">nowi koledzy</b>.</p>
<p>Some irregulars: <b class="say">człowiek → ludzie</b>, <b class="say">dziecko → dzieci</b>, <b class="say">rok → lata</b>, <b class="say">oko → oczy</b>.</p>
<div class="callout pl">🇬🇷 Neuter plural in <b>-a</b> works like Greek: <i>το βιβλίο → τα βιβλία</i>, <b class="say">okno → okna</b>. Polish even shares the "people / children" irregularity: <i>άνθρωπος → άνθρωποι</i> is regular, but <b class="say">człowiek → ludzie</b> isn't!</div>`,
    exercises: [
      { type: 'mc', q: 'jeden kot, dwa ___', options: ['koty', 'kota', 'koti'], answer: 'koty' },
      { type: 'mc', q: 'jedno okno, dwa ___', options: ['okna', 'okny', 'okno'], answer: 'okna' },
      { type: 'mc', q: 'jeden człowiek, wielu ___', options: ['ludzi', 'człowieków', 'człowieki'], answer: 'ludzi' },
      { type: 'cloze', fr: 'Moje {dzieci} są w szkole.', en: 'My children are at school.', el: 'Τα παιδιά μου είναι στο σχολείο.', hint: 'dziecko, plural' },
      { type: 'cloze', fr: 'Te {ulice} są bardzo stare.', en: 'These streets are very old.', el: 'Αυτοί οι δρόμοι είναι πολύ παλιοί.', hint: 'ulica, plural' },
      { type: 'cloze', fr: 'To są {nowi} studenci.', en: 'These are the new students.', el: 'Αυτοί είναι οι καινούργιοι φοιτητές.', hint: 'new, group with men' },
      { type: 'type', en: 'The children are tired.', el: 'Τα παιδιά είναι κουρασμένα.', answer: 'Dzieci są zmęczone' },
    ],
  },
  {
    id: 'g14',
    emoji: '🪞',
    after: 'u14',
    title: { en: 'Reflexive verbs with się', el: 'Αυτοπαθή ρήματα με się' },
    body: `
<p>Many Polish verbs come with the little word <b class="say">się</b> ("oneself"):</p>
<ul>
<li><b class="say">myć się</b> — to wash (oneself): <b class="say">Myję się.</b></li>
<li><b class="say">nazywać się</b> — to be called: <b class="say">Nazywam się Eleni.</b></li>
<li><b class="say">uczyć się</b> — to learn: <b class="say">Uczę się polskiego.</b></li>
<li><b class="say">spieszyć się</b> — to be in a hurry · <b class="say">bać się</b> — to be afraid · <b class="say">śmiać się</b> — to laugh</li>
</ul>
<p><b class="say">się</b> never changes for the person: <b class="say">myję się, myjesz się, myje się</b>. It likes to stand <b>second</b> in the sentence, so it often moves forward: <b class="say">Jak się nazywasz?</b>, <b class="say">Czy się spieszysz?</b></p>
<div class="callout pl">🇬🇷 This is the Polish version of Greek passive-form verbs in <i>-ομαι</i>: <i>πλένομαι</i> = <b class="say">myję się</b>, <i>φοβάμαι</i> = <b class="say">boję się</b>, <i>γελάω</i> = <b class="say">śmieję się</b>. Not always the same verbs, but the same idea.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Nazywam {się} Nikos.', en: 'My name is Nikos.', el: 'Με λένε Νίκο.', hint: 'oneself' },
      { type: 'cloze', fr: 'Jak się {nazywasz}?', en: "What's your name?", el: 'Πώς σε λένε;', hint: 'nazywać się, ty' },
      { type: 'cloze', fr: '{Uczę} się polskiego.', en: "I'm learning Polish.", el: 'Μαθαίνω πολωνικά.', hint: 'uczyć się, ja' },
      { type: 'cloze', fr: 'Nie {spiesz} się!', en: "Don't hurry!", el: 'Μη βιάζεσαι!', hint: 'command form: spiesz' },
      { type: 'mc', q: 'Rano ___ się i jem śniadanie.', options: ['myję', 'myje', 'myć'], answer: 'myję' },
      { type: 'mc', q: 'Greek "φοβάμαι" is…', options: ['boję się', 'śmieję się', 'myję się'], answer: 'boję się' },
      { type: 'type', en: 'We are learning Polish.', el: 'Μαθαίνουμε πολωνικά.', answer: '(My) uczymy się polskiego' },
    ],
  },
  {
    id: 'g15',
    emoji: '👩‍🏫',
    after: 'u15',
    title: { en: 'The instrumental: with and as', el: 'Η οργανική: με και ως' },
    body: `
<p>The <b>instrumental</b> (narzędnik) is used:</p>
<ul>
<li>after <b class="say">z</b> (with): <b class="say">kawa z mlekiem</b>, <b class="say">z mamą</b>, <b class="say">z przyjaciółmi</b></li>
<li>for jobs and roles after <b class="say">być</b>: <b class="say">Jestem nauczycielką.</b> <b class="say">On jest lekarzem.</b></li>
<li>for means of transport: <b class="say">jadę autobusem</b>, <b class="say">tramwajem</b>, <b class="say">pociągiem</b></li>
</ul>
<table>
<tr><th>gender</th><th>ending</th><th>examples</th></tr>
<tr><td>masculine, neuter</td><td>-em</td><td><b class="say">z bratem</b>, <b class="say">z mlekiem</b></td></tr>
<tr><td>feminine</td><td>-ą</td><td><b class="say">z siostrą</b>, <b class="say">z cytryną</b></td></tr>
<tr><td>plural</td><td>-ami</td><td><b class="say">z dziećmi</b> (irregular), <b class="say">z kolegami</b></td></tr>
</table>
<div class="callout pl">🇬🇷 Greek needs a preposition for all of this: <i>με το λεωφορείο</i>, <i>είμαι δάσκαλος</i>. Polish puts the noun in a special case. Remember: "<b class="say">Jestem</b> + job" always takes the instrumental: <b class="say">Jestem studentem / studentką.</b></div>`,
    exercises: [
      { type: 'cloze', fr: 'Poproszę kawę z {mlekiem}.', en: 'Coffee with milk, please.', el: 'Έναν καφέ με γάλα, παρακαλώ.', hint: 'mleko' },
      { type: 'cloze', fr: 'Jestem {studentem}.', en: "I'm a student. (man)", el: 'Είμαι φοιτητής.', hint: 'student' },
      { type: 'cloze', fr: 'Moja mama jest {lekarką}.', en: 'My mum is a doctor.', el: 'Η μαμά μου είναι γιατρός.', hint: 'lekarka' },
      { type: 'cloze', fr: 'Jadę do pracy {autobusem}.', en: 'I go to work by bus.', el: 'Πηγαίνω στη δουλειά με το λεωφορείο.', hint: 'autobus' },
      { type: 'mc', q: 'Idę do kina z ___. (siostra)', options: ['siostrą', 'siostrę', 'siostry'], answer: 'siostrą' },
      { type: 'mc', q: 'On jest ___. (inżynier)', options: ['inżynierem', 'inżynier', 'inżyniera'], answer: 'inżynierem' },
      { type: 'type', en: 'Tea with lemon, please.', el: 'Ένα τσάι με λεμόνι, παρακαλώ.', answer: 'Poproszę herbatę z cytryną / herbatę z cytryną, proszę' },
    ],
  },
  // ---------------------------------------------------------------- A2
  {
    id: 'g16',
    emoji: '🚶',
    after: 'u16',
    title: { en: 'Going: iść / chodzić, jechać / jeździć', el: 'Πηγαίνω: iść / chodzić, jechać / jeździć' },
    body: `
<p>Polish has two verbs for "go", depending on <b>how</b> you go:</p>
<ul>
<li><b class="say">iść</b> — to go <b>on foot</b>: <b class="say">Idę do sklepu.</b></li>
<li><b class="say">jechać</b> — to go <b>by vehicle</b>: <b class="say">Jadę do Gdańska.</b></li>
</ul>
<p>And each has a second form for going <b>regularly</b> or <b>without one direction</b>:</p>
<table>
<tr><th></th><th>now, one direction</th><th>regularly, back and forth</th></tr>
<tr><td>on foot</td><td><b class="say">idę, idziesz, idzie</b></td><td><b class="say">chodzę, chodzisz, chodzi</b></td></tr>
<tr><td>by vehicle</td><td><b class="say">jadę, jedziesz, jedzie</b></td><td><b class="say">jeżdżę, jeździsz, jeździ</b></td></tr>
</table>
<p><b class="say">Teraz idę do pracy.</b> — I'm walking to work now. <b class="say">Codziennie chodzę do pracy.</b> — I walk to work every day.</p>
<p>Where to? <b class="say">do</b> + genitive for most places (<b class="say">do domu</b>, <b class="say">do Polski</b>), <b class="say">na</b> + accusative for events and open places (<b class="say">na koncert</b>, <b class="say">na plażę</b>).</p>
<div class="callout pl">🇬🇷 Greek <i>πάω</i> covers everything. In Polish, ask yourself two questions: on foot or by vehicle? Now or in general? Going to Greece from Poland is always <b class="say">jechać</b> or <b class="say">lecieć</b> (to fly), never <b class="say">iść</b>!</div>`,
    exercises: [
      { type: 'cloze', fr: 'Teraz {idę} do sklepu.', en: "I'm going to the shop now. (on foot)", el: 'Τώρα πάω στο μαγαζί. (με τα πόδια)', hint: 'on foot, now' },
      { type: 'cloze', fr: 'Jutro {jadę} do Gdańska.', en: "Tomorrow I'm going to Gdańsk. (by train)", el: 'Αύριο πάω στο Γκντανσκ. (με τρένο)', hint: 'by vehicle, one trip' },
      { type: 'cloze', fr: 'Codziennie {chodzę} na spacer.', en: 'I go for a walk every day.', el: 'Κάθε μέρα πηγαίνω βόλτα.', hint: 'on foot, regularly' },
      { type: 'cloze', fr: 'Często {jeździsz} do Grecji?', en: 'Do you often go to Greece?', el: 'Πηγαίνεις συχνά στην Ελλάδα;', hint: 'by vehicle, regularly, ty' },
      { type: 'mc', q: 'Idziemy ___ kino. (to the cinema)', options: ['do', 'na', 'w'], answer: 'do' },
      { type: 'mc', q: 'Idziemy ___ koncert. (to a concert)', options: ['na', 'do', 'w'], answer: 'na' },
      { type: 'type', en: "I'm going home. (on foot)", el: 'Πάω σπίτι. (με τα πόδια)', answer: '(Ja) idę do domu' },
      { type: 'type', en: 'We go to Greece every summer.', el: 'Πηγαίνουμε στην Ελλάδα κάθε καλοκαίρι.', answer: '(My) jeździmy do Grecji co lato / każdego lata jeździmy do Grecji / co roku latem jeździmy do Grecji' },
    ],
  },
  {
    id: 'g17',
    emoji: '🎁',
    after: 'u17',
    title: { en: 'The dative: to me, to you', el: 'Η δοτική: σε μένα, σε σένα' },
    body: `
<p>The <b>dative</b> (celownik) is the "to someone" case. You'll mostly need the pronouns:</p>
<table>
<tr><th>ja</th><th>ty</th><th>on / ono</th><th>ona</th><th>my</th><th>wy</th><th>oni / one</th></tr>
<tr><td><b class="say">mi</b> (mnie)</td><td><b class="say">ci</b> (tobie)</td><td><b class="say">mu</b> (jemu)</td><td><b class="say">jej</b></td><td><b class="say">nam</b></td><td><b class="say">wam</b></td><td><b class="say">im</b></td></tr>
</table>
<ul>
<li><b class="say">Daj mi to.</b> — Give it to me.</li>
<li><b class="say">Jest mi zimno.</b> — I'm cold. (literally "it is cold to me")</li>
<li><b class="say">Podoba mi się.</b> — I like it. (literally "it pleases me")</li>
<li><b class="say">Dziękuję ci.</b> — Thank you. (thanking takes the dative)</li>
</ul>
<p>The long forms (<b class="say">mnie, tobie, jemu</b>) are for emphasis and after prepositions: <b class="say">Tobie też?</b> — You too?</p>
<div class="callout pl">🇬🇷 This is very Greek! <i>Μου αρέσει</i> = <b class="say">Podoba mi się</b>, <i>κάνει κρύο</i> + <i>μου</i> = <b class="say">Jest mi zimno</b>. Greek short pronouns <i>μου, σου, του</i> are your Polish <b class="say">mi, ci, mu</b>.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Daj {mi} ten długopis.', en: 'Give me that pen.', el: 'Δώσε μου αυτό το στυλό.', hint: 'to me' },
      { type: 'cloze', fr: 'Jest {mi} zimno.', en: "I'm cold.", el: 'Κρυώνω.', hint: 'to me' },
      { type: 'cloze', fr: 'Podoba {ci} się Kraków?', en: 'Do you like Kraków?', el: 'Σου αρέσει η Κρακοβία;', hint: 'to you' },
      { type: 'cloze', fr: 'Kupię {jej} kwiaty.', en: "I'll buy her flowers.", el: 'Θα της αγοράσω λουλούδια.', hint: 'to her' },
      { type: 'mc', q: 'Pomóż ___! (help us)', options: ['nam', 'nas', 'my'], answer: 'nam' },
      { type: 'mc', q: 'Powiedz ___ prawdę. (tell him)', options: ['mu', 'go', 'jego'], answer: 'mu' },
      { type: 'type', en: 'I like it here.', el: 'Μου αρέσει εδώ.', answer: 'Podoba mi się tutaj / podoba mi się tu / tu mi się podoba / tutaj mi się podoba' },
      { type: 'type', en: "I'm hot.", el: 'Ζεσταίνομαι.', answer: '(Jest) mi gorąco' },
    ],
  },
  {
    id: 'g18',
    emoji: '⏮️',
    after: 'u18',
    title: { en: 'The past tense: byłem, byłam', el: 'Ο αόριστος: byłem, byłam' },
    body: `
<p>The Polish past tense tells you the <b>gender</b> of the person. Start from the <b>on / ona</b> form, which ends in <b>-ł / -ła</b>:</p>
<table>
<tr><th></th><th>man</th><th>woman</th></tr>
<tr><td>ja</td><td><b class="say">byłem</b></td><td><b class="say">byłam</b></td></tr>
<tr><td>ty</td><td><b class="say">byłeś</b></td><td><b class="say">byłaś</b></td></tr>
<tr><td>on / ona</td><td><b class="say">był</b></td><td><b class="say">była</b></td></tr>
</table>
<p>The same works for every verb: <b class="say">czytać → czytał, czytała → czytałem, czytałam</b>. Neuter: <b class="say">było</b>, <b class="say">dziecko spało</b>.</p>
<p>A few have a vowel change in the masculine: <b class="say">mógł → mogłem</b>, <b class="say">jadł → jadłem</b> (but she: <b class="say">mogła, jadła</b>), and <b class="say">iść → szedł, szła</b>.</p>
<div class="callout pl">🇬🇷 In Greek, <i>ήμουν</i> is the same for men and women. In Polish, every past verb shows who you are: a man says <b class="say">byłem</b>, a woman says <b class="say">byłam</b>. This app accepts both when you type.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Wczoraj ona {była} w Gdańsku.', en: 'Yesterday she was in Gdańsk.', el: 'Χθες ήταν στο Γκντανσκ.', hint: 'była / był' },
      { type: 'cloze', fr: 'On {czytał} gazetę.', en: 'He was reading the paper.', el: 'Διάβαζε την εφημερίδα.', hint: 'czytać, he' },
      { type: 'cloze', fr: 'Gdzie {byłaś}, Kasiu?', en: 'Where were you, Kasia?', el: 'Πού ήσουν, Κάσια;', hint: 'you were (to a woman)' },
      { type: 'cloze', fr: 'Marek, co {robiłeś} wczoraj?', en: 'Marek, what did you do yesterday?', el: 'Μάρεκ, τι έκανες χθες;', hint: 'robić, you (to a man)' },
      { type: 'mc', q: 'Anna: "Wczoraj ___ w kinie."', options: ['byłam', 'byłem', 'był'], answer: 'byłam' },
      { type: 'mc', q: 'Tomek: "Nie ___ przyjść."', options: ['mogłem', 'mógłem', 'mogłam'], answer: 'mogłem' },
      { type: 'type', en: 'I was at home.', el: 'Ήμουν στο σπίτι.', answer: '(Ja) byłem w domu / (ja) byłam w domu' },
      { type: 'type', en: 'Were you in Poland?', el: 'Ήσουν στην Πολωνία;', answer: '(Czy) byłeś w Polsce / (czy) byłaś w Polsce' },
    ],
  },
  {
    id: 'g19',
    emoji: '👨‍👩‍👧',
    after: 'u19',
    title: { en: 'Past tense plural: byli or były?', el: 'Αόριστος πληθυντικός: byli ή były;' },
    body: `
<p>In the plural, Polish splits groups in two:</p>
<ul>
<li><b>virile</b> ("men"): any group with at least one man → <b>-li</b>: <b class="say">byli</b>, <b class="say">czytali</b></li>
<li><b>non-virile</b>: women, children, animals, things → <b>-ły</b>: <b class="say">były</b>, <b class="say">czytały</b></li>
</ul>
<table>
<tr><th></th><th>with a man</th><th>no men</th></tr>
<tr><td>my</td><td><b class="say">byliśmy</b></td><td><b class="say">byłyśmy</b></td></tr>
<tr><td>wy</td><td><b class="say">byliście</b></td><td><b class="say">byłyście</b></td></tr>
<tr><td>oni / one</td><td><b class="say">oni byli</b></td><td><b class="say">one były</b></td></tr>
</table>
<p>Note the soft sound: <b>-li</b> is a plain L, but <b>-ły</b> has the "w" sound of ł.</p>
<div class="callout pl">🇬🇷 Greek splits <i>αυτοί / αυτές / αυτά</i> by gender too, but the verb stays the same: <i>ήταν</i>. Polish puts it into the verb. Ten women and one man? <b class="say">Byli.</b> Ten women and a dog? <b class="say">Były.</b></div>`,
    exercises: [
      { type: 'mc', q: 'Mama i tata ___ w kinie.', options: ['byli', 'były', 'był'], answer: 'byli' },
      { type: 'mc', q: 'Ania i Kasia ___ w kinie.', options: ['były', 'byli', 'była'], answer: 'były' },
      { type: 'mc', q: 'Dzieci ___ zmęczone.', options: ['były', 'byli', 'było'], answer: 'były' },
      { type: 'cloze', fr: 'Moi rodzice {mieszkali} w Atenach.', en: 'My parents lived in Athens.', el: 'Οι γονείς μου έμεναν στην Αθήνα.', hint: 'mieszkać, a group with a man' },
      { type: 'cloze', fr: 'Koleżanki {śpiewały} całą noc.', en: 'The girls sang all night.', el: 'Οι φίλες τραγουδούσαν όλη νύχτα.', hint: 'śpiewać, women only' },
      { type: 'cloze', fr: 'My {byliśmy} w Grecji w lipcu.', en: 'We were in Greece in July.', el: 'Ήμασταν στην Ελλάδα τον Ιούλιο.', hint: 'we were (mixed group)' },
      { type: 'type', en: 'We were tired. (mixed group)', el: 'Ήμασταν κουρασμένοι.', answer: '(My) byliśmy zmęczeni' },
    ],
  },
  {
    id: 'g20',
    emoji: '🔀',
    after: 'u20',
    title: { en: 'Aspect: robić or zrobić?', el: 'Ποιόν ενέργειας: robić ή zrobić;' },
    body: `
<p>Almost every Polish verb comes in a <b>pair</b>:</p>
<ul>
<li><b>imperfective</b>: the action as a process, habit, or in progress: <b class="say">robić</b>, <b class="say">pisać</b>, <b class="say">kupować</b></li>
<li><b>perfective</b>: one complete action, with a result: <b class="say">zrobić</b>, <b class="say">napisać</b>, <b class="say">kupić</b></li>
</ul>
<p><b class="say">Pisałam list.</b> — I was writing a letter (maybe not finished). <b class="say">Napisałam list.</b> — I wrote the letter (it's done).</p>
<p>Perfectives are often made with a prefix (<b>z-, na-, prze-, po-, u-</b>), sometimes with a different stem (<b class="say">kupować / kupić</b>, <b class="say">brać / wziąć</b>, <b class="say">mówić / powiedzieć</b>). That's why this app shows verbs as pairs.</p>
<div class="callout pl">🇬🇷 Good news: Greek has aspect too! <i>έγραφα</i> (imperfective) vs <i>έγραψα</i> (perfective), <i>να γράφω</i> vs <i>να γράψω</i>. Same idea: <b class="say">pisałem</b> ≈ έγραφα, <b class="say">napisałem</b> ≈ έγραψα. The difference is that Polish changes the whole verb instead of the stem.</div>`,
    exercises: [
      { type: 'mc', q: 'Codziennie ___ obiad. (habit)', options: ['robię', 'zrobię', 'zrobiłem'], answer: 'robię' },
      { type: 'mc', q: 'Wczoraj ___ ten list i wysłałem go. (finished)', options: ['napisałem', 'pisałem', 'piszę'], answer: 'napisałem' },
      { type: 'mc', q: 'Perfective partner of "kupować":', options: ['kupić', 'zakupować', 'pokupować'], answer: 'kupić' },
      { type: 'mc', q: 'Perfective partner of "mówić":', options: ['powiedzieć', 'zmówić', 'namówić'], answer: 'powiedzieć' },
      { type: 'cloze', fr: 'Już {zrobiłam} zakupy.', en: "I've already done the shopping.", el: 'Έχω ήδη ψωνίσει.', hint: 'robić, perfective, a woman' },
      { type: 'cloze', fr: 'Kiedy byłem mały, często {czytałem} komiksy.', en: 'When I was little, I often read comics.', el: 'Όταν ήμουν μικρός, διάβαζα συχνά κόμικς.', hint: 'czytać / przeczytać, habit' },
      { type: 'cloze', fr: '{Przeczytałeś} już tę książkę?', en: 'Have you finished reading this book?', el: 'Το διάβασες ήδη αυτό το βιβλίο;', hint: 'read to the end, to a man' },
    ],
  },
  {
    id: 'g21',
    emoji: '⏭️',
    after: 'u21',
    title: { en: 'The future: będę robić or zrobię?', el: 'Ο μέλλοντας: będę robić ή zrobię;' },
    body: `
<p>Polish has two futures, matching the two aspects:</p>
<ul>
<li><b>Imperfective</b>: <b class="say">będę</b> + infinitive: <b class="say">Będę pracować cały dzień.</b> — I'll be working all day.</li>
<li><b>Perfective</b>: the <b>present forms</b> of a perfective verb already mean the future: <b class="say">Zrobię to jutro.</b> — I'll do it tomorrow.</li>
</ul>
<table>
<tr><th></th><th>być (future)</th></tr>
<tr><td>ja</td><td><b class="say">będę</b></td></tr>
<tr><td>ty</td><td><b class="say">będziesz</b></td></tr>
<tr><td>on / ona</td><td><b class="say">będzie</b></td></tr>
<tr><td>my</td><td><b class="say">będziemy</b></td></tr>
<tr><td>wy</td><td><b class="say">będziecie</b></td></tr>
<tr><td>oni</td><td><b class="say">będą</b></td></tr>
</table>
<p>So <b class="say">zrobię</b> can never mean "I'm doing": perfective verbs have no present tense.</p>
<div class="callout pl">🇬🇷 Exactly like Greek: <i>θα γράφω</i> (continuous) = <b class="say">będę pisać</b>, <i>θα γράψω</i> (once) = <b class="say">napiszę</b>. Polish doesn't need a <i>θα</i> for the perfective one.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Jutro {będę} pracować w domu.', en: "Tomorrow I'll be working from home.", el: 'Αύριο θα δουλεύω από το σπίτι.', hint: 'I will (być)' },
      { type: 'cloze', fr: '{Zadzwonię} do ciebie wieczorem.', en: "I'll call you in the evening.", el: 'Θα σου τηλεφωνήσω το βράδυ.', hint: 'zadzwonić, ja' },
      { type: 'cloze', fr: 'Co {będziesz} robić w weekend?', en: 'What will you do at the weekend?', el: 'Τι θα κάνεις το Σαββατοκύριακο;', hint: 'you will (być)' },
      { type: 'cloze', fr: 'Kupię chleb i {wrócę}.', en: "I'll buy bread and come back.", el: 'Θα αγοράσω ψωμί και θα γυρίσω.', hint: 'wrócić, ja' },
      { type: 'mc', q: '"Napiszę" means…', options: ["I'll write", "I'm writing", 'I wrote'], answer: "I'll write" },
      { type: 'mc', q: 'Oni ___ mieszkać w Warszawie.', options: ['będą', 'będzie', 'będziemy'], answer: 'będą' },
      { type: 'type', en: "I'll do it tomorrow.", el: 'Θα το κάνω αύριο.', answer: '(Ja) zrobię to jutro / jutro to zrobię' },
    ],
  },
  {
    id: 'g22',
    emoji: '🧺',
    after: 'u22',
    title: { en: 'Quantities: kilo jabłek, butelka wody', el: 'Ποσότητες: kilo jabłek, butelka wody' },
    body: `
<p>Words of quantity are followed by the <b>genitive</b>:</p>
<ul>
<li><b class="say">butelka wody</b> — a bottle of water</li>
<li><b class="say">kawałek ciasta</b> — a piece of cake</li>
<li><b class="say">filiżanka kawy</b> — a cup of coffee</li>
<li><b class="say">kilo jabłek</b>, <b class="say">dużo pomidorów</b>, <b class="say">mało czasu</b>, <b class="say">trochę cukru</b></li>
</ul>
<p>Genitive plural endings: masculine <b>-ów</b> (<b class="say">pomidorów</b>, <b class="say">ziemniaków</b>), feminine and neuter usually <b>drop the ending</b> (<b class="say">truskawka → truskawek</b>, <b class="say">jabłko → jabłek</b>, <b class="say">piwo → piw</b>), often with an extra <b>e</b> to help pronunciation.</p>
<div class="callout pl">🇬🇷 Greek just puts the nouns side by side: <i>ένα μπουκάλι νερό</i>, <i>ένα κιλό μήλα</i>. Polish says "a bottle <b>of</b> water" with a case, like old Greek <i>ποτήριον ὕδατος</i>.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Poproszę butelkę {wody}.', en: 'A bottle of water, please.', el: 'Ένα μπουκάλι νερό, παρακαλώ.', hint: 'woda' },
      { type: 'cloze', fr: 'Kupiłam kilo {jabłek}.', en: 'I bought a kilo of apples.', el: 'Αγόρασα ένα κιλό μήλα.', hint: 'jabłka, genitive plural' },
      { type: 'cloze', fr: 'Mam mało {czasu}.', en: "I don't have much time.", el: 'Έχω λίγο χρόνο.', hint: 'czas' },
      { type: 'cloze', fr: 'Dodaj trochę {soli}.', en: 'Add a little salt.', el: 'Πρόσθεσε λίγο αλάτι.', hint: 'sól' },
      { type: 'mc', q: 'dużo ___ (tomatoes)', options: ['pomidorów', 'pomidory', 'pomidor'], answer: 'pomidorów' },
      { type: 'mc', q: 'kawałek ___ (cake)', options: ['ciasta', 'ciasto', 'ciastem'], answer: 'ciasta' },
      { type: 'type', en: 'A cup of tea, please.', el: 'Ένα φλιτζάνι τσάι, παρακαλώ.', answer: 'Poproszę filiżankę herbaty / filiżankę herbaty, proszę' },
    ],
  },
  {
    id: 'g23',
    emoji: '📢',
    after: 'u23',
    title: { en: 'Commands: Daj! Zróbcie!', el: 'Προστακτική: Daj! Zróbcie!' },
    body: `
<p>To make a command, take the <b>oni</b> form and drop the ending:</p>
<table>
<tr><th>oni</th><th>ty</th><th>wy</th><th>my (let's)</th></tr>
<tr><td>czytają</td><td><b class="say">czytaj!</b></td><td><b class="say">czytajcie!</b></td><td><b class="say">czytajmy!</b></td></tr>
<tr><td>piszą</td><td><b class="say">pisz!</b></td><td><b class="say">piszcie!</b></td><td><b class="say">piszmy!</b></td></tr>
<tr><td>zrobią</td><td><b class="say">zrób!</b></td><td><b class="say">zróbcie!</b></td><td><b class="say">zróbmy!</b></td></tr>
</table>
<p>Common irregulars: <b class="say">daj</b> (give), <b class="say">weź</b> (take), <b class="say">chodź</b> (come), <b class="say">jedz</b> (eat), <b class="say">bądź</b> (be), <b class="say">powiedz</b> (say).</p>
<p>Negative commands normally use the <b>imperfective</b>: <b class="say">Nie rób tego!</b> — Don't do that! (not <i>nie zrób</i>).</p>
<p>To be polite: <b class="say">Proszę</b> + infinitive: <b class="say">Proszę usiąść.</b> — Please sit down.</p>
<div class="callout pl">🇬🇷 Same logic as Greek <i>γράφε!</i> (keep writing) vs <i>γράψε!</i> (write it): <b class="say">pisz!</b> vs <b class="say">napisz!</b>. And Greek <i>μη γράφεις</i> also uses the imperfective, like <b class="say">nie pisz!</b></div>`,
    exercises: [
      { type: 'cloze', fr: '{Daj} mi chwilę.', en: 'Give me a moment.', el: 'Δώσε μου ένα λεπτό.', hint: 'give (ty)' },
      { type: 'cloze', fr: '{Chodź} tutaj!', en: 'Come here!', el: 'Έλα εδώ!', hint: 'come (ty)' },
      { type: 'cloze', fr: 'Nie {rób} tego!', en: "Don't do that!", el: 'Μην το κάνεις αυτό!', hint: 'robić, negative command' },
      { type: 'cloze', fr: 'Dzieci, {umyjcie} ręce!', en: 'Children, wash your hands!', el: 'Παιδιά, πλύνετε τα χέρια σας!', hint: 'umyć, wy' },
      { type: 'cloze', fr: '{Chodźmy} do kina!', en: "Let's go to the cinema!", el: 'Πάμε σινεμά!', hint: "let's go (on foot)" },
      { type: 'mc', q: 'Polite: "___ usiąść."', options: ['Proszę', 'Siadaj', 'Usiądź'], answer: 'Proszę' },
      { type: 'type', en: "Don't worry!", el: 'Μην ανησυχείς!', answer: 'Nie martw się' },
    ],
  },
  {
    id: 'g24',
    emoji: '🧭',
    after: 'u24',
    title: { en: 'Where vs where to: w domu or do domu?', el: 'Πού και προς τα πού: w domu ή do domu;' },
    body: `
<p>Polish carefully separates <b>where something is</b> from <b>where it's going</b>:</p>
<table>
<tr><th>where? (gdzie?)</th><th>where to? (dokąd?)</th></tr>
<tr><td><b class="say">w domu</b> (w + locative)</td><td><b class="say">do domu</b> (do + genitive)</td></tr>
<tr><td><b class="say">w Polsce</b></td><td><b class="say">do Polski</b></td></tr>
<tr><td><b class="say">na plaży</b> (na + locative)</td><td><b class="say">na plażę</b> (na + accusative)</td></tr>
<tr><td><b class="say">u lekarza</b> (u + genitive, at someone's)</td><td><b class="say">do lekarza</b></td></tr>
</table>
<p>So: <b class="say">Jestem w szkole.</b> but <b class="say">Idę do szkoły.</b> <b class="say">Byłam na koncercie.</b> but <b class="say">Idę na koncert.</b></p>
<p>And coming back: <b class="say">z</b> + genitive (<b class="say">z domu</b>, <b class="say">z Polski</b>), or <b class="say">od</b> for people (<b class="say">od lekarza</b>).</p>
<div class="callout pl">🇬🇷 Greek <i>στο σπίτι</i> means both "at home" and "(to) home". Polish never mixes them: <b class="say">w domu</b> ≠ <b class="say">do domu</b>.</div>`,
    exercises: [
      { type: 'mc', q: 'Jestem ___ pracy.', options: ['w', 'do', 'z'], answer: 'w' },
      { type: 'mc', q: 'Idę ___ pracy.', options: ['do', 'w', 'na'], answer: 'do' },
      { type: 'mc', q: 'Jedziemy na ___. (plaża, where to)', options: ['plażę', 'plaży', 'plaża'], answer: 'plażę' },
      { type: 'cloze', fr: 'Wracam {z} pracy o piątej.', en: 'I come back from work at five.', el: 'Γυρίζω από τη δουλειά στις πέντε.', hint: 'from' },
      { type: 'cloze', fr: 'Byłam dzisiaj {u} lekarza.', en: "I was at the doctor's today.", el: 'Ήμουν σήμερα στον γιατρό.', hint: "at someone's" },
      { type: 'cloze', fr: 'Jutro lecimy do {Grecji}.', en: "Tomorrow we're flying to Greece.", el: 'Αύριο πετάμε για Ελλάδα.', hint: 'Grecja, where to' },
      { type: 'type', en: "I'm going home.", el: 'Πάω σπίτι.', answer: '(Ja) idę do domu / jadę do domu / wracam do domu' },
    ],
  },
  {
    id: 'g25',
    emoji: '🏆',
    after: 'u25',
    title: { en: 'Comparing: większy, największy', el: 'Συγκριτικός: większy, największy' },
    body: `
<p>Comparatives add <b>-szy</b> (or <b>-ejszy</b>); superlatives add <b>naj-</b> in front:</p>
<table>
<tr><th>adjective</th><th>more</th><th>the most</th></tr>
<tr><td><b class="say">tani</b> (cheap)</td><td><b class="say">tańszy</b></td><td><b class="say">najtańszy</b></td></tr>
<tr><td><b class="say">ładny</b> (pretty)</td><td><b class="say">ładniejszy</b></td><td><b class="say">najładniejszy</b></td></tr>
<tr><td><b class="say">dobry</b></td><td><b class="say">lepszy</b></td><td><b class="say">najlepszy</b></td></tr>
<tr><td><b class="say">zły</b></td><td><b class="say">gorszy</b></td><td><b class="say">najgorszy</b></td></tr>
<tr><td><b class="say">duży</b></td><td><b class="say">większy</b></td><td><b class="say">największy</b></td></tr>
<tr><td><b class="say">mały</b></td><td><b class="say">mniejszy</b></td><td><b class="say">najmniejszy</b></td></tr>
</table>
<p>"Than" = <b class="say">niż</b>: <b class="say">Kraków jest mniejszy niż Warszawa.</b> Long adjectives use <b class="say">bardziej</b> (more): <b class="say">bardziej interesujący</b>.</p>
<div class="callout pl">🇬🇷 Like Greek <i>πιο</i> + adjective = <b class="say">bardziej</b>, and the one-word <i>καλύτερος</i>, <i>χειρότερος</i>, <i>μεγαλύτερος</i> = <b class="say">lepszy</b>, <b class="say">gorszy</b>, <b class="say">większy</b>. Polish <b class="say">naj-</b> works like Greek <i>ο πιο</i>.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Ten hotel jest {tańszy} niż tamten.', en: 'This hotel is cheaper than that one.', el: 'Αυτό το ξενοδοχείο είναι φθηνότερο από εκείνο.', hint: 'tani → more' },
      { type: 'cloze', fr: 'To jest {najlepsza} pizza w mieście.', en: "It's the best pizza in town.", el: 'Είναι η καλύτερη πίτσα στην πόλη.', hint: 'dobra → the most' },
      { type: 'cloze', fr: 'Warszawa jest większa {niż} Kraków.', en: 'Warsaw is bigger than Kraków.', el: 'Η Βαρσοβία είναι μεγαλύτερη από την Κρακοβία.', hint: 'than' },
      { type: 'mc', q: 'dobry → ___', options: ['lepszy', 'dobrzejszy', 'dobryszy'], answer: 'lepszy' },
      { type: 'mc', q: 'zły → ___', options: ['gorszy', 'złejszy', 'najzły'], answer: 'gorszy' },
      { type: 'mc', q: 'mały → the smallest', options: ['najmniejszy', 'najmałszy', 'mniejszy'], answer: 'najmniejszy' },
      { type: 'type', en: 'Greece is warmer than Poland.', el: 'Η Ελλάδα είναι πιο ζεστή από την Πολωνία.', answer: 'Grecja jest cieplejsza niż Polska / w Grecji jest cieplej niż w Polsce' },
    ],
  },
  {
    id: 'g26',
    emoji: '🫵',
    after: 'u27',
    title: { en: 'Pronouns: mnie, cię, go, ją', el: 'Αντωνυμίες: mnie, cię, go, ją' },
    body: `
<p>Object pronouns (accusative and genitive):</p>
<table>
<tr><th>ja</th><th>ty</th><th>on</th><th>ona</th><th>ono</th><th>my</th><th>wy</th><th>oni / one</th></tr>
<tr><td><b class="say">mnie</b></td><td><b class="say">cię</b></td><td><b class="say">go</b></td><td><b class="say">ją</b> (acc.) / <b class="say">jej</b> (gen.)</td><td><b class="say">je</b></td><td><b class="say">nas</b></td><td><b class="say">was</b></td><td><b class="say">ich</b> / <b class="say">je</b></td></tr>
</table>
<ul>
<li><b class="say">Kocham cię.</b> — I love you.</li>
<li><b class="say">Znasz go?</b> — Do you know him?</li>
<li><b class="say">Nie widzę jej.</b> — I don't see her. (after nie → genitive)</li>
</ul>
<p>After prepositions, he / she / it take an <b>n-</b>: <b class="say">dla niego</b> (for him), <b class="say">z nią</b> (with her), <b class="say">do nich</b> (to them).</p>
<div class="callout pl">🇬🇷 Like Greek <i>με, σε, τον, την</i>, these short forms sit near the verb: <i>Σ' αγαπώ</i> = <b class="say">Kocham cię</b>. But in Polish they come <b>after</b> the verb.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Kocham {cię}.', en: 'I love you.', el: "Σ' αγαπώ.", hint: 'you' },
      { type: 'cloze', fr: 'Znasz {go}?', en: 'Do you know him?', el: 'Τον ξέρεις;', hint: 'him' },
      { type: 'cloze', fr: 'Widzisz {ją}?', en: 'Do you see her?', el: 'Τη βλέπεις;', hint: 'her (accusative)' },
      { type: 'cloze', fr: 'To prezent dla {niego}.', en: "It's a present for him.", el: 'Είναι δώρο για αυτόν.', hint: 'him, after a preposition' },
      { type: 'mc', q: 'Idę do kina z ___. (with her)', options: ['nią', 'ją', 'jej'], answer: 'nią' },
      { type: 'mc', q: 'Nie znam ___. (her, after nie)', options: ['jej', 'ją', 'nią'], answer: 'jej' },
      { type: 'type', en: 'Do you understand me?', el: 'Με καταλαβαίνεις;', answer: '(Czy) rozumiesz mnie' },
    ],
  },
  {
    id: 'g27',
    emoji: '🚦',
    after: 'u29',
    title: { en: 'trzeba, można, nie wolno', el: 'trzeba, można, nie wolno' },
    body: `
<p>Impersonal words with an infinitive, no person needed:</p>
<ul>
<li><b class="say">trzeba</b> — you have to / one must: <b class="say">Trzeba kupić bilet.</b></li>
<li><b class="say">można</b> — you can / it's allowed: <b class="say">Czy można tu usiąść?</b></li>
<li><b class="say">nie wolno</b> — you mustn't: <b class="say">Tu nie wolno palić.</b></li>
<li><b class="say">warto</b> — it's worth: <b class="say">Warto zobaczyć Wawel.</b></li>
<li><b class="say">nie można</b> — you can't, it's impossible</li>
</ul>
<p>Past: add <b class="say">było</b>: <b class="say">Trzeba było zadzwonić!</b> — You should have called! Future: <b class="say">będzie</b>: <b class="say">Trzeba będzie poczekać.</b></p>
<div class="callout pl">🇬🇷 These are like Greek impersonal <i>πρέπει να</i>, <i>μπορεί κανείς να</i>, <i>απαγορεύεται να</i>, <i>αξίζει να</i>. Polish just adds the infinitive: <b class="say">Warto spróbować.</b> = Αξίζει να δοκιμάσεις.</div>`,
    exercises: [
      { type: 'cloze', fr: '{Trzeba} kupić bilet w automacie.', en: 'You have to buy a ticket from the machine.', el: 'Πρέπει να αγοράσεις εισιτήριο από το μηχάνημα.', hint: 'one must' },
      { type: 'cloze', fr: 'Czy {można} tu zapłacić kartą?', en: 'Can you pay by card here?', el: 'Μπορεί κανείς να πληρώσει με κάρτα εδώ;', hint: 'it is possible' },
      { type: 'cloze', fr: 'W kościele nie {wolno} rozmawiać przez telefon.', en: "You mustn't talk on the phone in church.", el: 'Στην εκκλησία απαγορεύεται να μιλάς στο τηλέφωνο.', hint: 'not allowed' },
      { type: 'cloze', fr: '{Warto} odwiedzić Gdańsk.', en: "Gdańsk is worth visiting.", el: 'Αξίζει να επισκεφτείς το Γκντανσκ.', hint: "it's worth" },
      { type: 'mc', q: '"You should have said!" = Trzeba ___ powiedzieć!', options: ['było', 'będzie', 'jest'], answer: 'było' },
      { type: 'type', en: "You can't smoke here.", el: 'Δεν επιτρέπεται το κάπνισμα εδώ.', answer: 'Tu nie wolno palić / tutaj nie wolno palić / nie wolno tu palić / nie można tu palić' },
    ],
  },
  {
    id: 'g28',
    emoji: '🎭',
    after: 'u30',
    title: { en: 'More instrumental: zostać, interesować się', el: 'Κι άλλη οργανική: zostać, interesować się' },
    body: `
<p>Besides "with" and jobs, the instrumental appears after these verbs:</p>
<ul>
<li><b class="say">zostać</b> (to become): <b class="say">Chcę zostać aktorką.</b></li>
<li><b class="say">interesować się</b> (to be interested in): <b class="say">Interesuję się muzyką.</b></li>
<li><b class="say">zajmować się</b> (to deal with, to do): <b class="say">Czym się zajmujesz?</b> — What do you do (for a living)?</li>
<li><b class="say">opiekować się</b> (to look after): <b class="say">Opiekuję się babcią.</b></li>
</ul>
<p>And with place prepositions: <b class="say">przed</b> (in front of), <b class="say">za</b> (behind), <b class="say">nad</b> (above, by water), <b class="say">pod</b> (under), <b class="say">między</b> (between): <b class="say">nad morzem</b> — by the sea, <b class="say">przed domem</b> — in front of the house.</p>
<div class="callout pl">🇬🇷 Greek: <i>ασχολούμαι με</i>, <i>ενδιαφέρομαι για</i>, <i>γίνομαι</i> + nominative. Polish: verb + instrumental, no preposition. <b class="say">nad morzem</b> = <i>δίπλα στη θάλασσα</i>, the Polish holiday phrase!</div>`,
    exercises: [
      { type: 'cloze', fr: 'Chcę zostać {lekarzem}.', en: 'I want to become a doctor. (man)', el: 'Θέλω να γίνω γιατρός.', hint: 'lekarz' },
      { type: 'cloze', fr: 'Interesuję się {historią}.', en: "I'm interested in history.", el: 'Ενδιαφέρομαι για την ιστορία.', hint: 'historia' },
      { type: 'cloze', fr: 'Czym się {zajmujesz}?', en: 'What do you do?', el: 'Με τι ασχολείσαι;', hint: 'zajmować się, ty' },
      { type: 'cloze', fr: 'Latem jeździmy nad {morze}.', en: 'In summer we go to the seaside.', el: 'Το καλοκαίρι πάμε στη θάλασσα.', hint: 'nad + where to = accusative!' },
      { type: 'mc', q: 'Mieszkamy nad ___. (by the sea)', options: ['morzem', 'morze', 'morza'], answer: 'morzem' },
      { type: 'mc', q: 'Kot śpi pod ___. (stół)', options: ['stołem', 'stół', 'stołu'], answer: 'stołem' },
      { type: 'type', en: "I'm interested in sport.", el: 'Ενδιαφέρομαι για τον αθλητισμό.', answer: '(Ja) interesuję się sportem' },
    ],
  },
  {
    id: 'g29',
    emoji: '📣',
    after: 'u31',
    title: { en: 'The vocative: Aniu! Panie Tomku!', el: 'Η κλητική: Aniu! Panie Tomku!' },
    body: `
<p>When you <b>call</b> or address someone, Polish uses the <b>vocative</b> (wołacz):</p>
<table>
<tr><th>name</th><th>calling them</th></tr>
<tr><td><b class="say">Anna / Ania</b></td><td><b class="say">Anno! / Aniu!</b></td></tr>
<tr><td><b class="say">Kasia</b></td><td><b class="say">Kasiu!</b></td></tr>
<tr><td><b class="say">Marek</b></td><td><b class="say">Marku!</b></td></tr>
<tr><td><b class="say">Piotr</b></td><td><b class="say">Piotrze!</b></td></tr>
<tr><td><b class="say">mama</b></td><td><b class="say">mamo!</b></td></tr>
<tr><td><b class="say">pan / pani</b></td><td><b class="say">proszę pana! / proszę pani!</b></td></tr>
</table>
<p>Rule of thumb: <b>-a → -o</b> (<b class="say">mamo</b>), but diminutives in <b>-ia → -iu</b> (<b class="say">Kasiu</b>, <b class="say">Basiu</b>); men's names <b>-e</b> or <b>-u</b> (<b class="say">Piotrze</b>, <b class="say">Marku</b>, <b class="say">Tomku</b>).</p>
<p>In e-mails: <b class="say">Droga Kasiu</b>, <b class="say">Drogi Marku</b> (Dear…).</p>
<div class="callout pl">🇬🇷 Greek has a vocative too: <i>Γιώργο!</i>, <i>κύριε Νίκο!</i>. Polish works the same way, just with more endings. <i>κύριε</i> = <b class="say">panie</b>: <b class="say">Panie Tomku!</b></div>`,
    exercises: [
      { type: 'mc', q: 'Calling "mama": ___!', options: ['Mamo', 'Mama', 'Mamu'], answer: 'Mamo' },
      { type: 'mc', q: 'Calling "Kasia": ___!', options: ['Kasiu', 'Kasio', 'Kasia'], answer: 'Kasiu' },
      { type: 'mc', q: 'Calling "Marek": ___!', options: ['Marku', 'Marek', 'Marko'], answer: 'Marku' },
      { type: 'cloze', fr: 'Dzień dobry, {panie} doktorze!', en: 'Good morning, doctor!', el: 'Καλημέρα, γιατρέ!', hint: 'sir (vocative)' },
      { type: 'cloze', fr: 'Droga {Aniu}, dziękuję za list.', en: 'Dear Ania, thanks for the letter.', el: 'Αγαπητή Άνια, ευχαριστώ για το γράμμα.', hint: 'Ania, addressed' },
      { type: 'cloze', fr: '{Tato}, pomożesz mi?', en: 'Dad, will you help me?', el: 'Μπαμπά, θα με βοηθήσεις;', hint: 'tata, addressed' },
    ],
  },
  {
    id: 'g30',
    emoji: '⏳',
    after: 'u32',
    title: { en: 'Time words: temu, za, przez, od', el: 'Λέξεις χρόνου: temu, za, przez, od' },
    body: `
<ul>
<li><b class="say">… temu</b> — ago (after the time): <b class="say">dwa dni temu</b></li>
<li><b class="say">za …</b> — in (the future): <b class="say">za tydzień</b>, <b class="say">za pięć minut</b></li>
<li><b class="say">przez …</b> — for (a duration): <b class="say">przez godzinę</b>, <b class="say">przez rok</b></li>
<li><b class="say">od …</b> — since / for (still going): <b class="say">Mieszkam tu od roku.</b> — I've lived here for a year.</li>
<li><b class="say">na …</b> — for (planned time): <b class="say">Jadę na tydzień.</b> — I'm going for a week.</li>
</ul>
<p>Months take <b class="say">w</b> + locative: <b class="say">w styczniu</b>, <b class="say">w maju</b>, <b class="say">w grudniu</b>. Years: <b class="say">w dwa tysiące dwudziestym szóstym roku</b> (usually just written: w 2026 r.).</p>
<div class="callout pl">🇬🇷 Polish <b class="say">od</b> + present works like Greek <i>εδώ και</i>: <i>Μένω εδώ εδώ και έναν χρόνο</i> = <b class="say">Mieszkam tu od roku.</b> Use the <b>present</b> tense, as in Greek, not "I have lived".</div>`,
    exercises: [
      { type: 'cloze', fr: 'Przyjechałem tydzień {temu}.', en: 'I arrived a week ago.', el: 'Ήρθα πριν από μια εβδομάδα.', hint: 'ago' },
      { type: 'cloze', fr: 'Pociąg odjeżdża {za} pięć minut.', en: 'The train leaves in five minutes.', el: 'Το τρένο φεύγει σε πέντε λεπτά.', hint: 'in (future)' },
      { type: 'cloze', fr: 'Uczę się polskiego {od} roku.', en: "I've been learning Polish for a year.", el: 'Μαθαίνω πολωνικά εδώ και έναν χρόνο.', hint: 'since / for (still going)' },
      { type: 'cloze', fr: 'Czekałam {przez} godzinę!', en: 'I waited for an hour!', el: 'Περίμενα μία ώρα!', hint: 'for (duration, finished)' },
      { type: 'mc', q: 'Jadę do Grecji ___ dwa tygodnie. (planned)', options: ['na', 'od', 'temu'], answer: 'na' },
      { type: 'mc', q: 'Urodziny mam w ___. (maj)', options: ['maju', 'maj', 'maja'], answer: 'maju' },
      { type: 'type', en: "I've lived here for two years.", el: 'Μένω εδώ εδώ και δύο χρόνια.', answer: '(Ja) mieszkam tu od dwóch lat / mieszkam tutaj od dwóch lat / od dwóch lat mieszkam tu' },
    ],
  },
  {
    id: 'g31',
    emoji: '🙅',
    after: 'u33',
    title: { en: 'Nobody, nothing, never: double negation', el: 'Κανείς, τίποτα, ποτέ: διπλή άρνηση' },
    body: `
<p>Polish loves double (even triple!) negation. With <b>nikt</b> (nobody), <b>nic</b> (nothing), <b>nigdy</b> (never), <b>nigdzie</b> (nowhere), you still need <b class="say">nie</b> before the verb:</p>
<ul>
<li><b class="say">Nikt nie wie.</b> — Nobody knows.</li>
<li><b class="say">Nic nie rozumiem.</b> — I don't understand anything.</li>
<li><b class="say">Nigdy nie byłam w Rzymie.</b> — I've never been to Rome.</li>
<li><b class="say">Nikt nigdy nic nie mówi.</b> — Nobody ever says anything.</li>
</ul>
<p>The positive ones: <b class="say">ktoś</b> (someone), <b class="say">coś</b> (something), <b class="say">kiedyś</b> (some time), <b class="say">gdzieś</b> (somewhere). The <b>-ś</b> means "some-".</p>
<div class="callout pl">🇬🇷 Exactly like Greek! <i>Κανείς δεν ξέρει</i> = <b class="say">Nikt nie wie</b>; <i>Δεν καταλαβαίνω τίποτα</i> = <b class="say">Nic nie rozumiem</b>. Here Greek and Polish agree, and English is the odd one out.</div>`,
    exercises: [
      { type: 'cloze', fr: '{Nikt} nie odbiera.', en: 'Nobody is answering.', el: 'Κανείς δεν απαντάει.', hint: 'nobody' },
      { type: 'cloze', fr: 'Nic {nie} widzę.', en: "I can't see anything.", el: 'Δεν βλέπω τίποτα.', hint: 'not' },
      { type: 'cloze', fr: '{Nigdy} nie jadłam pierogów.', en: "I've never eaten pierogi.", el: 'Δεν έχω φάει ποτέ πιερόγκι.', hint: 'never' },
      { type: 'cloze', fr: 'Czy {ktoś} tu mówi po grecku?', en: 'Does anyone here speak Greek?', el: 'Μιλάει κανείς εδώ ελληνικά;', hint: 'someone' },
      { type: 'mc', q: 'Nic ___ wiem.', options: ['nie', 'tak', 'nic'], answer: 'nie' },
      { type: 'mc', q: '"somewhere" =', options: ['gdzieś', 'nigdzie', 'gdzie'], answer: 'gdzieś' },
      { type: 'type', en: "I don't know anything.", el: 'Δεν ξέρω τίποτα.', answer: 'Nic nie wiem / nie wiem nic' },
    ],
  },
  // ---------------------------------------------------------------- B1
  {
    id: 'g32',
    emoji: '🌈',
    after: 'u34',
    title: { en: 'The conditional: chciałbym, gdybym', el: 'Η υποθετική: chciałbym, gdybym' },
    body: `
<p>The conditional = the past form + <b>-by-</b> + a person ending:</p>
<table>
<tr><th></th><th>man</th><th>woman</th></tr>
<tr><td>ja</td><td><b class="say">chciałbym</b></td><td><b class="say">chciałabym</b></td></tr>
<tr><td>ty</td><td><b class="say">chciałbyś</b></td><td><b class="say">chciałabyś</b></td></tr>
<tr><td>on / ona</td><td><b class="say">chciałby</b></td><td><b class="say">chciałaby</b></td></tr>
<tr><td>my</td><td><b class="say">chcielibyśmy</b></td><td><b class="say">chciałybyśmy</b></td></tr>
<tr><td>oni / one</td><td><b class="say">chcieliby</b></td><td><b class="say">chciałyby</b></td></tr>
</table>
<p>It's used for polite requests (<b class="say">Chciałabym zarezerwować stolik.</b>), wishes and advice (<b class="say">Powinieneś odpocząć.</b> / <b class="say">Na twoim miejscu poszedłbym do lekarza.</b>).</p>
<p>Unreal "if": <b class="say">gdyby</b> + the same <b>-m, -ś</b> endings: <b class="say">Gdybym miał czas, pojechałbym do Grecji.</b> — If I had time, I'd go to Greece.</p>
<div class="callout pl">🇬🇷 Greek uses <i>θα</i> + imperfect: <i>θα ήθελα</i> = <b class="say">chciałbym / chciałabym</b>; <i>αν είχα χρόνο, θα πήγαινα</i> = <b class="say">gdybym miał czas, pojechałbym</b>. Both languages build it from the past!</div>`,
    exercises: [
      { type: 'cloze', fr: '{Chciałabym} zamówić taksówkę.', en: "I'd like to order a taxi. (woman)", el: 'Θα ήθελα να καλέσω ταξί.', hint: 'chcieć, I (woman)' },
      { type: 'cloze', fr: 'Czy {mógłbyś} mi pomóc?', en: 'Could you help me? (to a man)', el: 'Θα μπορούσες να με βοηθήσεις;', hint: 'móc, you (man)' },
      { type: 'cloze', fr: '{Gdybym} była bogata, kupiłabym dom nad morzem.', en: "If I were rich, I'd buy a house by the sea.", el: 'Αν ήμουν πλούσια, θα αγόραζα ένα σπίτι δίπλα στη θάλασσα.', hint: 'if (unreal), I' },
      { type: 'cloze', fr: 'Na twoim miejscu {poszedłbym} do lekarza.', en: "If I were you, I'd go to the doctor.", el: 'Στη θέση σου θα πήγαινα στον γιατρό.', hint: 'pójść, I (man)' },
      { type: 'mc', q: 'My ___ zostać dłużej. (we would like, mixed)', options: ['chcielibyśmy', 'chciałybyśmy', 'chcemy'], answer: 'chcielibyśmy' },
      { type: 'mc', q: 'Oni ___ przyjść. (they could)', options: ['mogliby', 'mogłyby', 'mógłby'], answer: 'mogliby' },
      { type: 'type', en: "I'd like a coffee.", el: 'Θα ήθελα έναν καφέ.', answer: '(Ja) chciałbym kawę / (ja) chciałabym kawę / chciałbym kawy / chciałabym kawy' },
    ],
  },
  {
    id: 'g33',
    emoji: '🔗',
    after: 'u35',
    title: { en: 'że, żeby and który', el: 'że, żeby και który' },
    body: `
<ul>
<li><b class="say">że</b> = that (a fact): <b class="say">Wiem, że jesteś zmęczony.</b></li>
<li><b class="say">żeby</b> = so that / that (a wish, a purpose): <b class="say">Chcę, żebyś przyszła.</b> — I want you to come.</li>
</ul>
<p><b class="say">żeby</b> takes the person ending (<b class="say">żebym, żebyś, żeby, żebyśmy, żebyście</b>) and the verb goes into the past form: <b class="say">Powiedz mu, żeby zadzwonił.</b></p>
<p><b class="say">który / która / które</b> = who, which (relative): <b class="say">To jest kobieta, która mieszka obok.</b> <b class="say">Książka, którą czytam, jest świetna.</b> It changes for gender and case, like an adjective.</p>
<p>Always put a <b>comma</b> before <b class="say">że</b>, <b class="say">żeby</b>, <b class="say">który</b>: it's compulsory in Polish.</p>
<div class="callout pl">🇬🇷 <b class="say">że</b> = <i>ότι / πως</i>, <b class="say">żeby</b> = <i>να / για να</i>, <b class="say">który</b> = <i>ο οποίος</i> (it declines the same way!) or simply <i>που</i>. Greek <i>Θέλω να έρθεις</i> = <b class="say">Chcę, żebyś przyszedł.</b></div>`,
    exercises: [
      { type: 'cloze', fr: 'Myślę, {że} masz rację.', en: "I think you're right.", el: 'Νομίζω ότι έχεις δίκιο.', hint: 'that (fact)' },
      { type: 'cloze', fr: 'Chcę, {żebyś} był szczęśliwy.', en: 'I want you to be happy.', el: 'Θέλω να είσαι ευτυχισμένος.', hint: 'that (wish), you' },
      { type: 'cloze', fr: 'To jest pan, {który} mi pomógł.', en: "This is the man who helped me.", el: 'Αυτός είναι ο κύριος που με βοήθησε.', hint: 'who (m)' },
      { type: 'cloze', fr: 'Gdzie jest książka, {którą} kupiłeś?', en: 'Where is the book you bought?', el: 'Πού είναι το βιβλίο που αγόρασες;', hint: 'which (f, accusative)' },
      { type: 'mc', q: 'Powiedz jej, ___ zadzwoniła.', options: ['żeby', 'że', 'który'], answer: 'żeby' },
      { type: 'mc', q: 'Wiem, ___ on jest w domu.', options: ['że', 'żeby', 'która'], answer: 'że' },
      { type: 'type', en: 'I know that you are tired.', el: 'Ξέρω ότι είσαι κουρασμένος.', answer: 'Wiem, że jesteś zmęczony / wiem, że jesteś zmęczona' },
    ],
  },
  {
    id: 'g34',
    emoji: '🏗️',
    after: 'u36',
    title: { en: 'Passive and impersonal: został zbudowany, zrobiono', el: 'Παθητική: został zbudowany, zrobiono' },
    body: `
<p>Polish passive = <b class="say">być</b> or <b class="say">zostać</b> + a <b>passive participle</b> (often ending in <b>-ny, -ony, -ty</b>):</p>
<ul>
<li><b class="say">Zamek został zbudowany w XIV wieku.</b> — The castle was built in the 14th century. (one event: zostać)</li>
<li><b class="say">Sklep jest zamknięty.</b> — The shop is closed. (a state: być)</li>
</ul>
<p>Participles agree like adjectives: <b class="say">zamknięty / zamknięta / zamknięte</b>.</p>
<p>More common in everyday Polish is the <b>impersonal -no / -to</b> form: "it was done", no one named:</p>
<ul>
<li><b class="say">Zrobiono wszystko.</b> — Everything was done.</li>
<li><b class="say">Mówi się, że…</b> — People say that… / It's said that…</li>
<li><b class="say">Tu się nie pali.</b> — One doesn't smoke here.</li>
</ul>
<div class="callout pl">🇬🇷 Greek uses its <i>-ηκε</i> passive: <i>Το κάστρο χτίστηκε</i>. Polish prefers <b class="say">został zbudowany</b>. And <i>λέγεται ότι</i> is <b class="say">mówi się, że</b>: here Polish <b class="say">się</b> works like the Greek passive ending.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Kościół {został} zbudowany w 1350 roku.', en: 'The church was built in 1350.', el: 'Η εκκλησία χτίστηκε το 1350.', hint: 'was (event)' },
      { type: 'cloze', fr: 'Apteka jest {zamknięta} w niedzielę.', en: 'The pharmacy is closed on Sunday.', el: 'Το φαρμακείο είναι κλειστό την Κυριακή.', hint: 'closed (f)' },
      { type: 'cloze', fr: 'Mówi {się}, że będzie zimna zima.', en: "They say it'll be a cold winter.", el: 'Λέγεται ότι θα είναι κρύος χειμώνας.', hint: 'impersonal word' },
      { type: 'cloze', fr: 'Ta książka została {przetłumaczona} na grecki.', en: 'This book has been translated into Greek.', el: 'Αυτό το βιβλίο μεταφράστηκε στα ελληνικά.', hint: 'translated (f)' },
      { type: 'mc', q: 'Okno jest ___. (open)', options: ['otwarte', 'otwarty', 'otwarta'], answer: 'otwarte' },
      { type: 'mc', q: 'Everything was done. =', options: ['Zrobiono wszystko.', 'Zrobiłem wszystko.', 'Robią wszystko.'], answer: 'Zrobiono wszystko.' },
    ],
  },
  {
    id: 'g35',
    emoji: '🏊',
    after: 'u37',
    title: { en: 'Verbal nouns: czytanie, palenie', el: 'Ρηματικά ουσιαστικά: czytanie, palenie' },
    body: `
<p>Almost any verb can become a <b>neuter noun</b> ending in <b>-nie</b> or <b>-cie</b>: the "-ing" of Polish.</p>
<table>
<tr><th>verb</th><th>noun</th></tr>
<tr><td><b class="say">czytać</b></td><td><b class="say">czytanie</b> — reading</td></tr>
<tr><td><b class="say">palić</b></td><td><b class="say">palenie</b> — smoking</td></tr>
<tr><td><b class="say">pływać</b></td><td><b class="say">pływanie</b> — swimming</td></tr>
<tr><td><b class="say">żyć</b></td><td><b class="say">życie</b> — life</td></tr>
<tr><td><b class="say">pić</b></td><td><b class="say">picie</b> — drinking</td></tr>
</table>
<p>They decline like neuter nouns: <b class="say">Rzuciłam palenie.</b> <b class="say">Interesuję się gotowaniem.</b> <b class="say">Coś do picia?</b> — Something to drink?</p>
<p>The ending follows the passive participle: <b class="say">zamknięty → zamknięcie</b>, <b class="say">zrobiony → zrobienie</b>.</p>
<div class="callout pl">🇬🇷 Like Greek nouns from verbs: <i>διάβασμα, κάπνισμα, κολύμπι, φαγητό</i>. Polish makes them all with one regular ending, which makes them easy to guess: <b class="say">gotowanie</b> = <i>μαγείρεμα</i>.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Moje hobby to {czytanie}.', en: 'My hobby is reading.', el: 'Το χόμπι μου είναι το διάβασμα.', hint: 'czytać → noun' },
      { type: 'cloze', fr: '{Palenie} szkodzi zdrowiu.', en: 'Smoking damages your health.', el: 'Το κάπνισμα βλάπτει την υγεία.', hint: 'palić → noun' },
      { type: 'cloze', fr: 'Chcesz coś do {picia}?', en: 'Do you want something to drink?', el: 'Θέλεις κάτι να πιεις;', hint: 'pić → noun, genitive' },
      { type: 'cloze', fr: 'Interesuję się {gotowaniem}.', en: "I'm interested in cooking.", el: 'Ενδιαφέρομαι για τη μαγειρική.', hint: 'gotować → noun, instrumental' },
      { type: 'mc', q: 'pływać → ___', options: ['pływanie', 'pływacie', 'pływność'], answer: 'pływanie' },
      { type: 'mc', q: 'żyć → ___ (life)', options: ['życie', 'żyćnie', 'żywanie'], answer: 'życie' },
    ],
  },
  {
    id: 'g36',
    emoji: '🏃‍♀️',
    after: 'u38',
    title: { en: 'Participles: czytający, czytając', el: 'Μετοχές: czytający, czytając' },
    body: `
<p>From the <b>oni</b> form of an imperfective verb (<b>czytają</b>):</p>
<ul>
<li><b>-ąc</b> = while doing (never changes): <b class="say">Czytając, piję kawę.</b> — While reading, I drink coffee.</li>
<li><b>-ący / -ąca / -ące</b> = who is doing (an adjective): <b class="say">płacząca dziewczynka</b> — a crying girl, <b class="say">pracujący ludzie</b> — working people.</li>
</ul>
<p>From perfective verbs, <b>-wszy / -łszy</b> = having done: <b class="say">Zjadłszy obiad, wyszedł.</b> — Having eaten lunch, he went out. (bookish: in speech, use <b class="say">Po obiedzie wyszedł.</b>)</p>
<p>Careful: the <b>-ąc</b> clause must have the <b>same subject</b> as the main verb.</p>
<div class="callout pl">🇬🇷 <b>-ąc</b> is the Greek gerund in <i>-οντας</i>: <i>διαβάζοντας</i> = <b class="say">czytając</b>, <i>περπατώντας</i> = <b class="say">idąc</b>. Same rule about the same subject!</div>`,
    exercises: [
      { type: 'cloze', fr: '{Idąc} do pracy, słucham muzyki.', en: 'Walking to work, I listen to music.', el: 'Πηγαίνοντας στη δουλειά, ακούω μουσική.', hint: 'iść → while…' },
      { type: 'cloze', fr: 'Nie rozmawiaj, {jedząc}.', en: "Don't talk while eating.", el: 'Μη μιλάς ενώ τρως.', hint: 'jeść → while…' },
      { type: 'cloze', fr: 'To jest książka dla {mówiących} po polsku.', en: "It's a book for people who speak Polish.", el: 'Είναι βιβλίο για όσους μιλάνε πολωνικά.', hint: 'mówić → those speaking (genitive pl.)' },
      { type: 'mc', q: 'pracować → working (people) ___ ludzie', options: ['pracujący', 'pracując', 'pracowani'], answer: 'pracujący' },
      { type: 'mc', q: 'Greek "διαβάζοντας" =', options: ['czytając', 'czytający', 'przeczytawszy'], answer: 'czytając' },
      { type: 'cloze', fr: 'Uczę się, {słuchając} podcastów.', en: 'I learn by listening to podcasts.', el: 'Μαθαίνω ακούγοντας podcast.', hint: 'słuchać → while…' },
    ],
  },
  {
    id: 'g37',
    emoji: '🗨️',
    after: 'u39',
    title: { en: 'Reported speech and czy', el: 'Πλάγιος λόγος και czy' },
    body: `
<p>Reporting in Polish is easy: <b>the tense doesn't change</b>.</p>
<ul>
<li>"Jestem zmęczona." → <b class="say">Powiedziała, że jest zmęczona.</b> — She said she <i>was</i> tired (literally "is").</li>
<li>"Przyjdę." → <b class="say">Powiedział, że przyjdzie.</b> — He said he would come.</li>
</ul>
<p>Yes / no questions are reported with <b class="say">czy</b> (= whether / if): <b class="say">Zapytał, czy mówię po polsku.</b> — He asked if I spoke Polish.</p>
<p>Question words stay: <b class="say">Nie wiem, gdzie on mieszka.</b> <b class="say">Zapytaj, ile to kosztuje.</b></p>
<p>Requests use <b class="say">żeby</b>: <b class="say">Poprosiła, żebym zadzwonił.</b> — She asked me to call.</p>
<div class="callout pl">🇬🇷 Same as Greek: <i>Είπε ότι είναι κουρασμένη</i>, <i>Ρώτησε αν μιλάω πολωνικά</i>. Greek <i>αν</i> here = <b class="say">czy</b>, never <b class="say">jeśli</b>.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Powiedział, {że} jest chory.', en: 'He said he was ill.', el: 'Είπε ότι είναι άρρωστος.', hint: 'that' },
      { type: 'cloze', fr: 'Zapytała, {czy} mam czas.', en: 'She asked if I had time.', el: 'Ρώτησε αν έχω χρόνο.', hint: 'whether' },
      { type: 'cloze', fr: 'Nie wiem, {gdzie} jest dworzec.', en: "I don't know where the station is.", el: 'Δεν ξέρω πού είναι ο σταθμός.', hint: 'where' },
      { type: 'cloze', fr: 'Mama prosi, {żebyś} kupił chleb.', en: 'Mum is asking you to buy bread.', el: 'Η μαμά ζητάει να αγοράσεις ψωμί.', hint: 'so that, you' },
      { type: 'mc', q: '"Mieszkam w Atenach." → Powiedział, że ___ w Atenach.', options: ['mieszka', 'mieszkał', 'mieszkam'], answer: 'mieszka' },
      { type: 'mc', q: 'He asked whether… = Zapytał, ___', options: ['czy', 'jeśli', 'że'], answer: 'czy' },
      { type: 'type', en: "I don't know if he'll come.", el: 'Δεν ξέρω αν θα έρθει.', answer: 'Nie wiem, czy (on) przyjdzie' },
    ],
  },
  {
    id: 'g38',
    emoji: '🚪',
    after: 'u41',
    title: { en: 'Prefixes on motion verbs: przyjść, wyjść, wejść', el: 'Προθέματα στα ρήματα κίνησης: przyjść, wyjść, wejść' },
    body: `
<p>Add a prefix to <b class="say">iść</b> (walk) or <b class="say">jechać</b> (ride), and you get a precise direction (and a perfective verb):</p>
<table>
<tr><th>prefix</th><th>meaning</th><th>on foot</th><th>by vehicle</th></tr>
<tr><td>przy-</td><td>arrive</td><td><b class="say">przyjść</b></td><td><b class="say">przyjechać</b></td></tr>
<tr><td>wy-</td><td>go out, leave</td><td><b class="say">wyjść</b></td><td><b class="say">wyjechać</b></td></tr>
<tr><td>w- / wej-</td><td>go in</td><td><b class="say">wejść</b></td><td><b class="say">wjechać</b></td></tr>
<tr><td>prze-</td><td>cross, go through</td><td><b class="say">przejść</b></td><td><b class="say">przejechać</b></td></tr>
<tr><td>do-</td><td>reach</td><td><b class="say">dojść</b></td><td><b class="say">dojechać</b></td></tr>
<tr><td>od-</td><td>go away</td><td><b class="say">odejść</b></td><td><b class="say">odjechać</b></td></tr>
<tr><td>z- / zej-</td><td>go down</td><td><b class="say">zejść</b></td><td><b class="say">zjechać</b></td></tr>
</table>
<p>The imperfective partners use <b>-chodzić</b> and <b>-jeżdżać</b>: <b class="say">przychodzić</b>, <b class="say">wyjeżdżać</b>.</p>
<p><b class="say">Jak dojść do dworca?</b> — How do I get to the station? <b class="say">Pociąg odjeżdża o szóstej.</b></p>
<div class="callout pl">🇬🇷 Greek uses separate verbs or adverbs: <i>φτάνω, βγαίνω, μπαίνω, περνάω, φεύγω, κατεβαίνω</i>. Polish uses one verb + a prefix. Learn the seven prefixes and you know 14 verbs!</div>`,
    exercises: [
      { type: 'cloze', fr: 'O której {przyjdziesz}?', en: 'What time will you come?', el: 'Τι ώρα θα έρθεις;', hint: 'arrive (on foot), ty' },
      { type: 'cloze', fr: 'Pociąg {odjeżdża} z peronu drugiego.', en: 'The train leaves from platform two.', el: 'Το τρένο φεύγει από την αποβάθρα δύο.', hint: 'leave (vehicle), imperfective' },
      { type: 'cloze', fr: 'Jak {dojść} do rynku?', en: 'How do I get to the main square?', el: 'Πώς θα πάω στην κεντρική πλατεία;', hint: 'reach (on foot)' },
      { type: 'cloze', fr: 'Uwaga, {przejdź} przez ulicę na zielonym!', en: 'Careful, cross the street on green!', el: 'Προσοχή, πέρνα τον δρόμο με πράσινο!', hint: 'cross, command' },
      { type: 'mc', q: 'Proszę ___! (come in)', options: ['wejść', 'wyjść', 'zejść'], answer: 'wejść' },
      { type: 'mc', q: 'Jutro ___ do Grecji na miesiąc. (leave, by vehicle)', options: ['wyjeżdżam', 'przyjeżdżam', 'dojeżdżam'], answer: 'wyjeżdżam' },
      { type: 'type', en: 'He left the house.', el: 'Βγήκε από το σπίτι.', answer: '(On) wyszedł z domu' },
    ],
  },
  {
    id: 'g39',
    emoji: '🗓️',
    after: 'u42',
    title: { en: 'Ordinals and dates: piątego maja', el: 'Τακτικά αριθμητικά και ημερομηνίες: piątego maja' },
    body: `
<p>Ordinal numbers are adjectives: <b class="say">pierwszy</b>, <b class="say">drugi</b>, <b class="say">trzeci</b>, <b class="say">czwarty</b>, <b class="say">piąty</b>, <b class="say">szósty</b>, <b class="say">siódmy</b>, <b class="say">ósmy</b>, <b class="say">dziewiąty</b>, <b class="say">dziesiąty</b>…</p>
<p>Dates use the <b>genitive</b> for both day and month: "of the fifth of May".</p>
<ul>
<li><b class="say">Którego dzisiaj jest?</b> — What's the date today?</li>
<li><b class="say">Dzisiaj jest piąty maja.</b> — Today is the 5th of May. (day in nominative here)</li>
<li><b class="say">Urodziłam się piątego maja.</b> — I was born on the 5th of May. (on a date: genitive)</li>
</ul>
<p>Months in the genitive: <b class="say">stycznia, lutego, marca, kwietnia, maja, czerwca, lipca, sierpnia, września, października, listopada, grudnia</b>.</p>
<div class="callout pl">🇬🇷 Greek says <i>στις πέντε Μαΐου</i> with a normal number. Polish says "of the fifth of May": <b class="say">piątego maja</b>. And Polish centuries are ordinal, as in Greek: <b class="say">dwudziesty wiek</b> = <i>ο εικοστός αιώνας</i>.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Moje urodziny są {trzeciego} marca.', en: 'My birthday is on the 3rd of March.', el: 'Τα γενέθλιά μου είναι στις τρεις Μαρτίου.', hint: '3rd, on a date' },
      { type: 'cloze', fr: 'Dzisiaj jest {pierwszy} czerwca.', en: "Today is the 1st of June.", el: 'Σήμερα είναι πρώτη Ιουνίου.', hint: '1st, nominative' },
      { type: 'cloze', fr: 'Wigilia jest dwudziestego czwartego {grudnia}.', en: 'Christmas Eve is on the 24th of December.', el: 'Η παραμονή των Χριστουγέννων είναι στις 24 Δεκεμβρίου.', hint: 'December, genitive' },
      { type: 'cloze', fr: 'Mieszkam na {drugim} piętrze.', en: 'I live on the second floor.', el: 'Μένω στον δεύτερο όροφο.', hint: '2nd, locative' },
      { type: 'mc', q: '"What\'s the date today?" = ___ dzisiaj jest?', options: ['Którego', 'Który', 'Ile'], answer: 'Którego' },
      { type: 'mc', q: 'Genitive of "maj":', options: ['maja', 'maju', 'majem'], answer: 'maja' },
    ],
  },
  {
    id: 'g40',
    emoji: '👬',
    after: 'u43',
    title: { en: 'Numbers with people: dwóch panów, dwie panie', el: 'Αριθμοί με ανθρώπους: dwóch panów, dwie panie' },
    body: `
<p>Numbers change with gender, and groups of <b>men</b> are special again:</p>
<table>
<tr><th></th><th>things, masc. & neuter</th><th>women, fem. nouns</th><th>men</th><th>mixed groups, children</th></tr>
<tr><td>2</td><td><b class="say">dwa samochody</b></td><td><b class="say">dwie kobiety</b></td><td><b class="say">dwóch mężczyzn</b></td><td><b class="say">dwoje dzieci</b></td></tr>
<tr><td>3</td><td><b class="say">trzy domy</b></td><td><b class="say">trzy siostry</b></td><td><b class="say">trzech braci</b></td><td><b class="say">troje dzieci</b></td></tr>
<tr><td>5</td><td><b class="say">pięć domów</b></td><td><b class="say">pięć sióstr</b></td><td><b class="say">pięciu braci</b></td><td><b class="say">pięcioro dzieci</b></td></tr>
</table>
<p>With men, the number takes <b>-ch / -u</b> and the noun goes into the genitive plural (even after 2!), and the verb is singular neuter: <b class="say">Przyszło dwóch panów.</b></p>
<p><b class="say">dwoje, troje, czworo</b> are for children, mixed couples and some plural-only nouns: <b class="say">Mamy dwoje dzieci.</b></p>
<div class="callout pl">🇬🇷 Greek only changes 1, 3 and 4 by gender (<i>ένας / μία / ένα</i>, <i>τρεις / τρία</i>). Polish has four systems. In everyday speech, people often say <b class="say">dwójka dzieci</b>, <b class="say">trójka dzieci</b> instead, which is easier.</div>`,
    exercises: [
      { type: 'mc', q: 'Mam ___ siostry. (2)', options: ['dwie', 'dwa', 'dwóch'], answer: 'dwie' },
      { type: 'mc', q: 'W pokoju jest ___ mężczyzn. (2)', options: ['dwóch', 'dwa', 'dwie'], answer: 'dwóch' },
      { type: 'mc', q: 'Mają ___ dzieci. (3)', options: ['troje', 'trzy', 'trzech'], answer: 'troje' },
      { type: 'cloze', fr: 'Mam {trzech} braci.', en: 'I have three brothers.', el: 'Έχω τρία αδέρφια (αγόρια).', hint: '3, men' },
      { type: 'cloze', fr: 'Mamy {dwoje} dzieci.', en: 'We have two children.', el: 'Έχουμε δύο παιδιά.', hint: '2, children' },
      { type: 'cloze', fr: 'Kupiłem {dwa} bilety.', en: 'I bought two tickets.', el: 'Αγόρασα δύο εισιτήρια.', hint: '2, masculine things' },
    ],
  },
  {
    id: 'g41',
    emoji: '⚖️',
    after: 'u44',
    title: { en: 'Although, even though, unless', el: 'Αν και, παρόλο που, εκτός αν' },
    body: `
<p>Linking ideas at B1:</p>
<ul>
<li>Contrast: <b class="say">chociaż / choć</b>, <b class="say">mimo że</b>: <b class="say">Chociaż padało, poszliśmy na spacer.</b></li>
<li><b class="say">mimo</b> + genitive (= despite): <b class="say">Mimo deszczu poszliśmy.</b></li>
<li>Condition: <b class="say">jeśli / jeżeli</b> (real), <b class="say">gdyby</b> (unreal): <b class="say">Jeśli będzie ładnie, pojedziemy nad jezioro.</b></li>
<li>Unless: <b class="say">chyba że</b>: <b class="say">Przyjdę, chyba że będę chory.</b></li>
<li>Cause and result: <b class="say">ponieważ</b>, <b class="say">bo</b>, <b class="say">więc</b>, <b class="say">dlatego</b>.</li>
</ul>
<p>Careful: after <b class="say">jeśli</b>, Polish uses the <b>future</b> when the meaning is future: <b class="say">Jeśli przyjdziesz</b> — If you come (lit. "will come").</p>
<div class="callout pl">🇬🇷 After <i>αν</i>, Greek uses the perfective form <i>έρθεις</i>; Polish uses the perfective future <b class="say">przyjdziesz</b>: the same idea. <i>αν και</i> = <b class="say">chociaż</b>, <i>εκτός αν</i> = <b class="say">chyba że</b>.</div>`,
    exercises: [
      { type: 'cloze', fr: '{Chociaż} był zmęczony, pracował dalej.', en: 'Although he was tired, he kept working.', el: 'Αν και ήταν κουρασμένος, συνέχισε να δουλεύει.', hint: 'although' },
      { type: 'cloze', fr: 'Mimo {deszczu} poszliśmy na plażę.', en: 'Despite the rain we went to the beach.', el: 'Παρά τη βροχή πήγαμε στην παραλία.', hint: 'deszcz, genitive' },
      { type: 'cloze', fr: '{Jeśli} będziesz miała czas, zadzwoń.', en: 'If you have time, call.', el: 'Αν έχεις χρόνο, πάρε τηλέφωνο.', hint: 'if (real)' },
      { type: 'cloze', fr: 'Przyjdę, {chyba} że będę chory.', en: "I'll come, unless I'm ill.", el: 'Θα έρθω, εκτός αν είμαι άρρωστος.', hint: 'unless = … że' },
      { type: 'mc', q: '___ byłbym bogaty, kupiłbym jacht.', options: ['Gdybym', 'Jeśli', 'Chociaż'], answer: 'Gdybym' },
      { type: 'mc', q: 'Pada, ___ zostaję w domu.', options: ['więc', 'chociaż', 'mimo'], answer: 'więc' },
    ],
  },
  {
    id: 'g42',
    emoji: '🪞',
    after: 'u45',
    title: { en: 'swój and siebie: one\'s own', el: 'swój και siebie: δικός του' },
    body: `
<p><b class="say">swój / swoja / swoje</b> means "my / your / his / her… own" when it refers back to the <b>subject</b> of the sentence:</p>
<ul>
<li><b class="say">Marek kocha swoją żonę.</b> — Marek loves his (own) wife.</li>
<li><b class="say">Marek kocha jego żonę.</b> — Marek loves his (someone else's!) wife. 😳</li>
</ul>
<p>With ja and ty, both are possible: <b class="say">Mam swój pokój</b> = <b class="say">Mam mój pokój</b>. But with on / ona / oni, <b class="say">swój</b> matters.</p>
<p><b class="say">siebie / sobie / sobą</b> = oneself, each other: <b class="say">Kupiłam sobie sukienkę.</b> — I bought myself a dress. <b class="say">Rozmawiamy ze sobą.</b> — We talk to each other. <b class="say">Weź to ze sobą.</b> — Take it with you.</p>
<div class="callout pl">🇬🇷 Greek <i>Ο Μάρεκ αγαπάει τη γυναίκα του</i> is ambiguous; Polish isn't: <b class="say">swoją</b> = his own, <b class="say">jego</b> = another man's. <i>Τον εαυτό μου / του</i> = <b class="say">siebie</b>, and <i>μεταξύ μας</i> often = <b class="say">między sobą</b>.</div>`,
    exercises: [
      { type: 'mc', q: 'Ania kocha ___ psa. (her own)', options: ['swojego', 'jej', 'jego'], answer: 'swojego' },
      { type: 'mc', q: 'Oni sprzedali ___ samochód. (their own)', options: ['swój', 'ich', 'jego'], answer: 'swój' },
      { type: 'cloze', fr: 'Kupiłem {sobie} nowy telefon.', en: 'I bought myself a new phone.', el: 'Αγόρασα στον εαυτό μου καινούργιο τηλέφωνο.', hint: 'for myself (dative)' },
      { type: 'cloze', fr: 'Weź parasol ze {sobą}.', en: 'Take an umbrella with you.', el: 'Πάρε ομπρέλα μαζί σου.', hint: 'with oneself' },
      { type: 'cloze', fr: 'Ona mieszka ze {swoją} mamą.', en: 'She lives with her (own) mum.', el: 'Μένει με τη μαμά της.', hint: 'own (f, instrumental)' },
      { type: 'cloze', fr: 'Oni dobrze się ze {sobą} dogadują.', en: 'They get on well with each other.', el: 'Τα πάνε καλά μεταξύ τους.', hint: 'each other' },
    ],
  },
  {
    id: 'g43',
    emoji: '✉️',
    after: 'u46',
    title: { en: 'Formal Polish: Państwo, uprzejmie proszę', el: 'Επίσημα πολωνικά: Państwo, uprzejmie proszę' },
    body: `
<p>Formal letters and e-mails follow a fixed pattern:</p>
<ul>
<li>Opening: <b class="say">Szanowna Pani</b>, <b class="say">Szanowny Panie</b>, <b class="say">Szanowni Państwo</b> (Dear Madam / Sir / Sir or Madam)</li>
<li>Requests: <b class="say">Uprzejmie proszę o informację.</b> — I kindly ask for information. <b class="say">Zwracam się z prośbą o…</b> — I am writing to ask for…</li>
<li>Thanks: <b class="say">Z góry dziękuję.</b> — Thank you in advance.</li>
<li>Closing: <b class="say">Z poważaniem</b> (formal), <b class="say">Z wyrazami szacunku</b> (very formal), <b class="say">Pozdrawiam</b> (neutral)</li>
</ul>
<p>Pronouns for the reader are capitalised in letters: <b class="say">Pan</b>, <b class="say">Pani</b>, <b class="say">Państwa</b>, and in friendly letters even <b class="say">Ty</b>, <b class="say">Ciebie</b>.</p>
<p>Use the polite verb form: <b class="say">Czy mogłaby Pani…?</b> — Could you…? (to a woman)</p>
<div class="callout pl">🇬🇷 <i>Αξιότιμε κύριε</i> = <b class="say">Szanowny Panie</b>, <i>Με εκτίμηση</i> = <b class="say">Z poważaniem</b>, <i>Ευχαριστώ εκ των προτέρων</i> = <b class="say">Z góry dziękuję</b>. Greek capitalises <i>Σας</i> in formal letters too!</div>`,
    exercises: [
      { type: 'cloze', fr: '{Szanowni} Państwo,', en: 'Dear Sir or Madam,', el: 'Αξιότιμοι κύριοι,', hint: 'dear (formal, plural)' },
      { type: 'cloze', fr: 'Uprzejmie {proszę} o odpowiedź.', en: 'I kindly ask for a reply.', el: 'Παρακαλώ θερμά για απάντηση.', hint: 'I ask' },
      { type: 'cloze', fr: 'Z {góry} dziękuję za pomoc.', en: 'Thank you in advance for your help.', el: 'Ευχαριστώ εκ των προτέρων για τη βοήθεια.', hint: 'in advance: z …' },
      { type: 'cloze', fr: 'Czy {mógłby} Pan przesłać dokumenty?', en: 'Could you send the documents? (to a man)', el: 'Θα μπορούσατε να στείλετε τα έγγραφα;', hint: 'could (he → you, sir)' },
      { type: 'mc', q: 'Closing a formal letter:', options: ['Z poważaniem', 'Buziaki', 'Na razie'], answer: 'Z poważaniem' },
      { type: 'mc', q: 'Opening to a woman:', options: ['Szanowna Pani', 'Szanowny Panie', 'Cześć Pani'], answer: 'Szanowna Pani' },
    ],
  },
  {
    id: 'g44',
    emoji: '🧩',
    after: 'u47',
    title: { en: 'The seven cases at a glance', el: 'Οι επτά πτώσεις με μια ματιά' },
    body: `
<p>You've met all seven cases. Here they are side by side with <b class="say">kawa</b> (f), <b class="say">dom</b> (m) and <b class="say">brat</b> (m, a person):</p>
<table>
<tr><th>case</th><th>question</th><th>kawa</th><th>dom</th><th>brat</th></tr>
<tr><td>nominative</td><td>kto? co?</td><td>kawa</td><td>dom</td><td>brat</td></tr>
<tr><td>genitive</td><td>kogo? czego?</td><td>kawy</td><td>domu</td><td>brata</td></tr>
<tr><td>dative</td><td>komu? czemu?</td><td>kawie</td><td>domowi</td><td>bratu</td></tr>
<tr><td>accusative</td><td>kogo? co?</td><td>kawę</td><td>dom</td><td>brata</td></tr>
<tr><td>instrumental</td><td>z kim? z czym?</td><td>kawą</td><td>domem</td><td>bratem</td></tr>
<tr><td>locative</td><td>o kim? o czym?</td><td>kawie</td><td>domu</td><td>bracie</td></tr>
<tr><td>vocative</td><td>o!</td><td>kawo!</td><td>domu!</td><td>bracie!</td></tr>
</table>
<p>Ask the question words in your head: they tell you the case. <b class="say">O czym myślisz?</b> → locative: <b class="say">O kawie.</b></p>
<div class="callout pl">🇬🇷 Greek has nominative, genitive, accusative and vocative. Polish adds dative (which Greek lost, keeping it in <i>μου, σου</i>), instrumental and locative. You've already done the hardest part: thinking in cases.</div>`,
    exercises: [
      { type: 'mc', q: 'Rozmawiam z ___. (brat)', options: ['bratem', 'brata', 'bratu'], answer: 'bratem' },
      { type: 'mc', q: 'Myślę o ___. (brat)', options: ['bracie', 'bratem', 'brat'], answer: 'bracie' },
      { type: 'mc', q: 'Dałam prezent ___. (brat)', options: ['bratu', 'brata', 'bratem'], answer: 'bratu' },
      { type: 'cloze', fr: 'Nie lubię {kawy}.', en: "I don't like coffee.", el: 'Δεν μου αρέσει ο καφές.', hint: 'kawa after nie' },
      { type: 'cloze', fr: 'Ciastko z {kawą}, proszę.', en: 'A cake with a coffee, please.', el: 'Ένα γλυκό με καφέ, παρακαλώ.', hint: 'kawa with z' },
      { type: 'cloze', fr: 'Wracam do {domu}.', en: "I'm going back home.", el: 'Γυρίζω σπίτι.', hint: 'dom after do' },
      { type: 'type', en: "I'm talking about my brother.", el: 'Μιλάω για τον αδερφό μου.', answer: '(Ja) mówię o moim bracie / rozmawiam o moim bracie / mówię o swoim bracie' },
    ],
  },
];
