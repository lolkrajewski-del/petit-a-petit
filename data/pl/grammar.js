// Grammar lessons for Greek speakers learning Polish. Each one is written in
// English and compares Polish with Greek, which helps a lot: both languages have cases,
// three genders, verb aspect and drop the subject pronoun. After the lesson, the practice
// items join the spaced-repetition reviews, so the rules are retrieved again and again.
//
// Each one opens with its rule in a sentence or two ("In short"), so that it can be read in ten
// seconds. Then it says why it works like that, gives the forms in full tables and puts the
// things that get mixed up side by side. (B2 and C1: b2.js, c1.js.) A test checks this structure
// and compares the verb tables with the conjugation data.
//
// In the HTML, <b class="say">…</b> marks Polish that can be tapped to hear it; "say quiet" does
// the same without the icon, for single words in tables, where it would drop to a line of its own.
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
<div class="callout tip">📌 <b>In short:</b> Polish nouns are masculine, feminine or neuter, like Greek ones, but there are <b>no articles</b>. Look at the last letter: consonant → <b class="say">ten</b>, <b>-a</b> → <b class="say">ta</b>, <b>-o, -e, -ę, -um</b> → <b class="say">to</b>.</div>
<table>
<tr><th>ending</th><th>gender</th><th>examples</th></tr>
<tr><td>consonant</td><td>masculine</td><td><b class="say quiet">ten dom, ten stół</b></td></tr>
<tr><td>-a</td><td>feminine</td><td><b class="say quiet">ta kawa, ta ulica</b></td></tr>
<tr><td>-o, -e</td><td>neuter</td><td><b class="say quiet">to okno, to morze</b></td></tr>
<tr><td>-ę, -um</td><td>neuter</td><td><b class="say">to imię, to muzeum</b></td></tr>
</table>
<p><b class="say">Ten, ta, to</b> mean "this", and they show the gender the way an article would. That's why the app uses them for practice. In a normal sentence the noun stands alone: <b class="say">Lubię kawę.</b> — <i>I like coffee.</i></p>
<div class="callout pl">🇬🇷 <b class="say">Ten, ta, to</b> look like τον, τα, το, but they are αυτός, αυτή, αυτό. There is no word for ο, η, το at all: <b class="say">kawa</b> is <i>ο καφές, ένας καφές</i> and just <i>καφές</i>. The sentence tells you which.</div>
<h3>When the ending misleads</h3>
<ul>
<li>men ending in -a are still masculine: <b class="say">ten mężczyzna</b> (man), <b class="say">ten kierowca</b> (driver)</li>
<li>some feminine nouns end in a soft consonant: <b class="say">ta noc</b> (night), <b class="say">ta miłość</b> (love), <b class="say">ta wiadomość</b> (message). Everything in <b>-ość</b> is feminine.</li>
</ul>
<h3>Don't trust Greek for the gender</h3>
<table>
<tr><th>the same gender</th><th>a different one</th></tr>
<tr><td><b class="say">to dziecko</b><br>το παιδί</td><td><b class="say">ta kawa</b><br>ο καφές</td></tr>
<tr><td><b class="say">ta ulica</b><br>η οδός</td><td><b class="say">to morze</b><br>η θάλασσα</td></tr>
</table>
<div class="callout tip">💡 The good news: in Greek you have to learn the gender with the article. In Polish the word itself nearly always tells you.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Być</b> is "to be", <b class="say">mieć</b> is "to have". The ending says who it is, so the pronoun usually stays out: <b class="say">Jestem z Grecji</b> — Είμαι από την Ελλάδα.</div>
<table>
<tr><th></th><th>być, είμαι</th><th>mieć, έχω</th></tr>
<tr><td>ja</td><td><b class="say quiet">jestem</b></td><td><b class="say quiet">mam</b></td></tr>
<tr><td>ty</td><td><b class="say quiet">jesteś</b></td><td><b class="say quiet">masz</b></td></tr>
<tr><td>on / ona / ono</td><td><b class="say quiet">jest</b></td><td><b class="say quiet">ma</b></td></tr>
<tr><td>my</td><td><b class="say quiet">jesteśmy</b></td><td><b class="say quiet">mamy</b></td></tr>
<tr><td>wy</td><td><b class="say quiet">jesteście</b></td><td><b class="say quiet">macie</b></td></tr>
<tr><td>oni / one</td><td><b class="say quiet">są</b></td><td><b class="say quiet">mają</b></td></tr>
</table>
<p><b class="say">Oni</b> is "they" for a group with at least one man. <b class="say">One</b> is for women only, and for children and things.</p>
<div class="callout pl">🇬🇷 Exactly your habit: <b class="say">Jestem zmęczony.</b> (man), <b class="say">Jestem zmęczona.</b> (woman) — <i>Είμαι κουρασμένος, κουρασμένη</i>, without εγώ. Say <b class="say">ja</b> or <b class="say">ty</b> only for contrast: <b class="say">Ja jestem z Aten, a ona z Krakowa.</b></div>
<h3>How old are you?</h3>
<table>
<tr><th>Polish: have</th><th>Greek: be</th></tr>
<tr><td><b class="say">Mam trzydzieści lat.</b></td><td>Είμαι τριάντα χρονών.</td></tr>
<tr><td><b class="say">Ile masz lat?</b></td><td>Πόσων χρονών είσαι;</td></tr>
</table>
<div class="callout tip">⚠️ Greek and English both say "I am thirty". Polish says "I <b>have</b> thirty years". <s>Jestem trzydzieści lat</s> doesn't work.</div>
<h3>He is, they are</h3>
<p>Greek has one είναι for both. Polish has two words: <b class="say">Marek jest w domu.</b> — <i>Marek is at home.</i> <b class="say">Marek i Ania są w domu.</b> — <i>Marek and Ania are at home.</i></p>`,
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
<div class="callout tip">📌 <b>In short:</b> There are three patterns, and the <b class="say">ja</b> and <b class="say">ty</b> forms tell you which one it is: <b class="say">czytam, czytasz</b> · <b class="say">mówię, mówisz</b> · <b class="say">piszę, piszesz</b>. The rest can be worked out.</div>
<table>
<tr><th></th><th>czytać, read</th><th>mówić, speak</th><th>pisać, write</th></tr>
<tr><td>ja</td><td><b class="say quiet">czytam</b></td><td><b class="say quiet">mówię</b></td><td><b class="say quiet">piszę</b></td></tr>
<tr><td>ty</td><td><b class="say quiet">czytasz</b></td><td><b class="say quiet">mówisz</b></td><td><b class="say quiet">piszesz</b></td></tr>
<tr><td>on / ona</td><td><b class="say quiet">czyta</b></td><td><b class="say quiet">mówi</b></td><td><b class="say quiet">pisze</b></td></tr>
<tr><td>my</td><td><b class="say quiet">czytamy</b></td><td><b class="say quiet">mówimy</b></td><td><b class="say quiet">piszemy</b></td></tr>
<tr><td>wy</td><td><b class="say quiet">czytacie</b></td><td><b class="say quiet">mówicie</b></td><td><b class="say quiet">piszecie</b></td></tr>
<tr><td>oni / one</td><td><b class="say quiet">czytają</b></td><td><b class="say quiet">mówią</b></td><td><b class="say quiet">piszą</b></td></tr>
</table>
<h3>How to get all six from two</h3>
<p>Start from <b class="say">ty</b> and take off <b>-sz</b>: that's "he, she" (<b class="say">czytasz</b> → <b class="say">czyta</b>). Add <b>-my</b> for "we" and <b>-cie</b> for "you all" (<b class="say">czytamy, czytacie</b>). "They" always ends in <b>-ą</b>.</p>
<div class="callout pl">🇬🇷 It works like <i>διαβάζω, διαβάζεις, διαβάζει</i>: one word, and the person is in the ending. The dictionary form is different, though. Greek lists "I read" (διαβάζω). Polish lists <b class="say">czytać</b>, "to read", a form that Greek doesn't have.</div>
<h3>Learn two forms, not one</h3>
<p>From <b class="say">pisać</b> alone you can't guess <b class="say">piszę</b>. So learn every new verb as a little chain: <b class="say">pisać, piszę, piszesz</b> · <b class="say">pracować, pracuję, pracujesz</b> (work) · <b class="say">pić, piję, pijesz</b> (drink) · <b class="say">mieszkać, mieszkam, mieszkasz</b> (live).</p>
<p>All verbs in <b>-ować</b> change to <b>-uję</b>: <b class="say">kupować</b> → <b class="say">kupuję</b>, <b class="say">gotować</b> → <b class="say">gotuję</b>.</p>
<h3>One present</h3>
<p><b class="say">Czytam</b> is "I read" and "I'm reading", just like <i>διαβάζω</i>.</p>
<ul>
<li><b class="say">Mieszkamy w Krakowie.</b> — <i>We live in Kraków.</i></li>
<li><b class="say">Czy mówicie po grecku?</b> — <i>Do you speak Greek?</i></li>
</ul>
<div class="callout tip">⚠️ "Speak a language" is <b class="say">po</b> + an adverb: <b class="say">mówię <u>po polsku</u></b>, not <s>mówię polski</s>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Nie</b> goes right before the verb: <b class="say">Nie rozumiem.</b> — Δεν καταλαβαίνω. For a yes / no question put <b class="say">czy</b> in front, or just raise your voice.</div>
<h3>Saying no</h3>
<ul>
<li><b class="say">Nie mam czasu.</b> — <i>I don't have time.</i></li>
<li><b class="say">Nie mówię po polsku.</b> — <i>I don't speak Polish.</i></li>
</ul>
<div class="callout pl">🇬🇷 Greek has two words, <i>όχι</i> and <i>δεν</i>. Polish has one for both: <b class="say">Nie, nie mam czasu.</b> — <i>Όχι, δεν έχω χρόνο.</i></div>
<div class="callout tip">⚠️ "Yes" is <b class="say">tak</b>. Greek <i>ναι</i> sounds almost like Polish <b class="say">nie</b>, and it means the opposite! For the first weeks, nod and say <b class="say">tak</b>.</div>
<h3>Yes / no questions</h3>
<table>
<tr><th>statement</th><th>question</th></tr>
<tr><td><b class="say">Mówisz po angielsku.</b></td><td><b class="say">Mówisz po angielsku?</b><br>the voice goes up</td></tr>
<tr><td></td><td><b class="say">Czy mówisz po angielsku?</b><br>with <b class="say">czy</b>, a bit more careful</td></tr>
</table>
<p><b class="say">Czy</b> has no translation. It only tells the listener: a question is coming. The word order stays the same.</p>
<h3>Question words</h3>
<table>
<tr><td><b class="say quiet">co?</b></td><td>what, τι</td><td><b class="say">Co robisz?</b> — <i>What are you doing?</i></td></tr>
<tr><td><b class="say quiet">kto?</b></td><td>who, ποιος</td><td><b class="say">Kto to jest?</b> — <i>Who's that?</i></td></tr>
<tr><td><b class="say quiet">gdzie?</b></td><td>where, πού</td><td><b class="say">Gdzie jest dworzec?</b> — <i>Where's the station?</i></td></tr>
<tr><td><b class="say quiet">dokąd?</b></td><td>where to, προς τα πού</td><td><b class="say">Dokąd idziesz?</b> — <i>Where are you going?</i></td></tr>
<tr><td><b class="say quiet">skąd?</b></td><td>where from, από πού</td><td><b class="say">Skąd jesteś?</b> — <i>Where are you from?</i></td></tr>
<tr><td><b class="say quiet">kiedy?</b></td><td>when, πότε</td><td><b class="say">Kiedy masz czas?</b> — <i>When do you have time?</i></td></tr>
<tr><td><b class="say quiet">jak?</b></td><td>how, πώς</td><td><b class="say">Jak się masz?</b> — <i>How are you?</i></td></tr>
<tr><td><b class="say quiet">dlaczego?</b></td><td>why, γιατί</td><td><b class="say">Dlaczego nie jesz?</b> — <i>Why aren't you eating?</i></td></tr>
<tr><td><b class="say quiet">ile?</b></td><td>how much, πόσο</td><td><b class="say">Ile to kosztuje?</b> — <i>How much is it?</i></td></tr>
</table>
<p>Greek <i>πού</i> is three words in Polish: <b class="say">gdzie</b> (where something is), <b class="say">dokąd</b> (where to), <b class="say">skąd</b> (where from).</p>
<div class="callout tip">💡 "Because" isn't the same word as "why", as it is in Greek (γιατί). It's <b class="say">bo</b> or <b class="say">ponieważ</b>: <b class="say">Dlaczego? Bo nie mam czasu.</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> The adjective stands <b>before</b> the noun and copies its gender: <b class="say">dobry dom, dobra kawa, dobre wino</b> — καλός, καλή, καλό.</div>
<table>
<tr><th>masculine</th><th>feminine</th><th>neuter</th></tr>
<tr><td><b class="say quiet">dobry dom</b></td><td><b class="say quiet">dobra kawa</b></td><td><b class="say quiet">dobre wino</b></td></tr>
<tr><td><b class="say quiet">duży pokój</b></td><td><b class="say quiet">duża rodzina</b></td><td><b class="say quiet">duże miasto</b></td></tr>
<tr><td><b class="say quiet">mój brat</b></td><td><b class="say quiet">moja siostra</b></td><td><b class="say quiet">moje dziecko</b></td></tr>
</table>
<p>The three endings are <b>-y, -a, -e</b>. After <b>k</b> and <b>g</b> the masculine has <b>-i</b>, because Poles don't say "ky, gy": <b class="say">wysoki, drogi, polski</b>. There the neuter is <b>-ie</b>: <b class="say">drogie wino</b>.</p>
<h3>My, your, our</h3>
<table>
<tr><th></th><th>masculine</th><th>feminine</th><th>neuter</th></tr>
<tr><td>my</td><td><b class="say quiet">mój</b></td><td><b class="say quiet">moja</b></td><td><b class="say quiet">moje</b></td></tr>
<tr><td>your</td><td><b class="say quiet">twój</b></td><td><b class="say quiet">twoja</b></td><td><b class="say quiet">twoje</b></td></tr>
<tr><td>our</td><td><b class="say quiet">nasz</b></td><td><b class="say quiet">nasza</b></td><td><b class="say quiet">nasze</b></td></tr>
<tr><td>your (several people)</td><td><b class="say quiet">wasz</b></td><td><b class="say quiet">wasza</b></td><td><b class="say quiet">wasze</b></td></tr>
<tr><td>his, her, their</td><td><b class="say quiet">jego, jej, ich</b></td><td><b class="say quiet">jego, jej, ich</b></td><td><b class="say quiet">jego, jej, ich</b></td></tr>
</table>
<p>The last row never changes: <b class="say">jego brat, jego siostra, jego dziecko</b>.</p>
<div class="callout pl">🇬🇷 Two things are different from Greek. The possessive comes <b>first</b> (<i>ο αδερφός μου</i> → <b class="say">mój brat</b>), and it agrees with the noun, while <i>μου</i> never does. So think of <i>ο δικός μου, η δική μου</i>: that one agrees too.</div>
<h3>After "is"</h3>
<p>The adjective agrees there as well: <b class="say">Dom jest duży.</b> <b class="say">Kawa jest dobra.</b> <b class="say">Mój brat jest wysoki.</b></p>
<div class="callout tip">⚠️ Take the gender from the <b>Polish</b> noun. <i>Καλός καφές</i>, but <b class="say">dobr<u>a</u> kawa</b>, because <b class="say">kawa</b> is feminine.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> The object of the sentence takes the <b>accusative</b> (αιτιατική). Only two things change: feminine <b>-a → -ę</b>, and living masculine nouns add <b>-a</b>: <b class="say">kawę, brata</b>.</div>
<table>
<tr><th></th><th>basic form</th><th>as the object</th></tr>
<tr><td>feminine</td><td><b class="say quiet">kawa</b></td><td><b class="say">Poproszę kawę.</b></td></tr>
<tr><td>masculine, a thing</td><td><b class="say quiet">sok</b></td><td><b class="say">Poproszę sok.</b> (no change)</td></tr>
<tr><td>masculine, a person or animal</td><td><b class="say quiet">brat</b></td><td><b class="say">Mam brata.</b></td></tr>
<tr><td>neuter</td><td><b class="say quiet">piwo</b></td><td><b class="say">Poproszę piwo.</b> (no change)</td></tr>
</table>
<div class="callout pl">🇬🇷 You know why it's there: <i>η Μαρία</i> but <i>ξέρω <b>τη</b> Μαρία</i>. In Greek the article changes. Polish has no article, so the ending of the noun has to do the job: <b class="say">Maria</b>, but <b class="say">Znam Mari<u>ę</u></b>.</div>
<h3>With an adjective</h3>
<table>
<tr><th></th><th>basic form</th><th>as the object</th></tr>
<tr><td>feminine</td><td><b class="say quiet">dobra kawa</b></td><td><b class="say quiet">dobrą kawę</b></td></tr>
<tr><td>masculine, a thing</td><td><b class="say quiet">dobry sok</b></td><td><b class="say quiet">dobry sok</b></td></tr>
<tr><td>masculine, living</td><td><b class="say quiet">dobry brat</b></td><td><b class="say quiet">dobrego brata</b></td></tr>
<tr><td>neuter</td><td><b class="say quiet">dobre piwo</b></td><td><b class="say quiet">dobre piwo</b></td></tr>
</table>
<h3>Living or not</h3>
<p>Polish asks "is it alive?" only for masculine nouns. People and animals are alive: <b class="say">Mam psa</b> (dog), <b class="say">Mam kota</b> (cat), <b class="say">Znam Marka</b> (Marek). A telephone isn't: <b class="say">Mam telefon</b>. In <b class="say">pies</b> → <b class="say">psa</b> and <b class="say">Marek</b> → <b class="say">Marka</b> the <b>e</b> drops out, a small thing you'll meet often.</p>
<ul>
<li><b class="say">Kupuję chleb i zupę.</b> — <i>I'm buying bread and soup.</i></li>
<li><b class="say">Mam siostrę i brata.</b> — <i>I have a sister and a brother.</i></li>
</ul>
<div class="callout tip">💡 Which verbs want this case? Nearly all the ordinary ones: <b class="say">mieć, lubić, kupować, znać, widzieć, poproszę</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> After <b class="say">nie</b> the object changes to the <b>genitive</b>: <b class="say">Mam czas</b> → <b class="say">Nie mam czasu</b>. Think of <b class="say">nie</b> as a switch.</div>
<table>
<tr><th>yes: accusative</th><th>no: genitive</th></tr>
<tr><td><b class="say">Mam czas.</b><br>I have time.</td><td><b class="say">Nie mam czasu.</b><br>I don't have time.</td></tr>
<tr><td><b class="say">Piję kawę.</b><br>I drink coffee.</td><td><b class="say">Nie piję kawy.</b><br>I don't drink coffee.</td></tr>
<tr><td><b class="say">Lubię mleko.</b><br>I like milk.</td><td><b class="say">Nie lubię mleka.</b><br>I don't like milk.</td></tr>
<tr><td><b class="say">Mam brata.</b><br>I have a brother.</td><td><b class="say">Nie mam brata.</b><br>I don't have a brother.</td></tr>
</table>
<p>In the last row nothing seems to happen: for living masculine nouns the two cases look alike.</p>
<h3>The endings</h3>
<table>
<tr><td>feminine</td><td><b>-a → -y</b></td><td><b class="say">kawa</b> → <b class="say">kawy</b></td></tr>
<tr><td>feminine after k, g, or soft</td><td><b>-a → -i</b></td><td><b class="say">ręka</b> → <b class="say">ręki</b>, <b class="say">Kasia</b> → <b class="say">Kasi</b></td></tr>
<tr><td>neuter</td><td><b>-o, -e → -a</b></td><td><b class="say">mleko</b> → <b class="say">mleka</b>, <b class="say">morze</b> → <b class="say">morza</b></td></tr>
<tr><td>masculine, living</td><td><b>+ -a</b></td><td><b class="say">brat</b> → <b class="say">brata</b></td></tr>
<tr><td>masculine, a thing</td><td><b>+ -u</b> or <b>-a</b></td><td><b class="say">czas</b> → <b class="say">czasu</b>, <b class="say">chleb</b> → <b class="say">chleba</b></td></tr>
</table>
<p>For things you have to learn whether it's -u or -a. When in doubt, <b>-u</b> is right more often.</p>
<div class="callout pl">🇬🇷 The case itself isn't new: <i>του χρόνου, της Μαρίας</i>. What's new is the switch. Greek <i>δεν έχω χρόνο</i> stays in the accusative, while Polish says something like "I don't have <b>of time</b>".</div>
<h3>There isn't any: nie ma</h3>
<p>"There is" is <b class="say">jest</b>, "there isn't" is <b class="say">nie ma</b> + genitive:</p>
<table>
<tr><th>there is</th><th>there isn't</th></tr>
<tr><td><b class="say">Jest chleb.</b><br>There's bread.</td><td><b class="say">Nie ma chleba.</b><br>There's no bread.</td></tr>
<tr><td><b class="say">Marek jest w domu.</b><br>Marek is at home.</td><td><b class="say">Marka nie ma w domu.</b><br>Marek isn't at home.</td></tr>
</table>
<p><b class="say">Nie ma problemu!</b> — <i>No problem!</i></p>
<div class="callout tip">⚠️ The switch is only for objects in the accusative. <b class="say">Jestem</b> has no object, so nothing changes: <b class="say">Nie jestem lekarzem.</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> To be polite, don't say "you". Say <b class="say">pan</b> to a man, <b class="say">pani</b> to a woman, <b class="say">państwo</b> to a couple or a group, with the verb for "he, she" or "they".</div>
<table>
<tr><th>to a friend</th><th>politely</th></tr>
<tr><td><b class="say">Skąd jesteś?</b><br>Where are you from?</td><td><b class="say">Skąd pani jest?</b><br>the same, to a woman</td></tr>
<tr><td><b class="say">Mówisz po angielsku?</b><br>Do you speak English?</td><td><b class="say">Czy pan mówi po angielsku?</b><br>the same, to a man</td></tr>
<tr><td><b class="say">Macie czas?</b><br>Do you all have time?</td><td><b class="say">Czy państwo mają czas?</b><br>the same, to a couple</td></tr>
</table>
<p>It is literally "Where is madam from?". The person in front of you is spoken to as if they were a "he" or "she".</p>
<div class="callout pl">🇬🇷 Greek uses the plural for politeness: <i>Από πού <b>είστε</b>;</i> Polish doesn't. <b class="say">Skąd jesteście?</b> is only "you all", said to several friends. One stranger is always <b class="say">pan</b> or <b class="say">pani</b> + "he, she".</div>
<h3>When do you need it?</h3>
<table>
<tr><th>pan, pani</th><th>ty</th></tr>
<tr><td>shop, office, doctor, police</td><td>family, friends</td></tr>
<tr><td>anyone older you don't know well</td><td>children, young people among themselves</td></tr>
<tr><td>neighbours, your friend's parents</td><td>colleagues, once you've agreed on it</td></tr>
</table>
<p>Poles change to <b class="say">ty</b> much later than Greeks do. If you're not sure, stay with <b class="say">pan, pani</b> and wait until the other person suggests it.</p>
<h3>Calling somebody</h3>
<p>To catch someone's attention, say <b class="say">proszę pana!</b> (to a man), <b class="say">proszę pani!</b> (to a woman): <b class="say">Ile to kosztuje, proszę pani?</b> — <i>How much is it?</i> With a first name: <b class="say">panie Tomku, pani Aniu</b>.</p>
<div class="callout tip">⚠️ Don't mix the two halves: <s>Skąd pani jesteś?</s> sounds rude in Polish. With <b class="say">pani</b> the verb is <b class="say">jest</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> After 2, 3, 4 the noun is in the ordinary plural: <b class="say">dwa piwa</b>. From <b>5</b> on it's in the genitive plural, "five <b>of</b> beers": <b class="say">pięć piw</b>.</div>
<table>
<tr><th>1</th><th>2, 3, 4</th><th>5 and more</th></tr>
<tr><td><b class="say quiet">jedno piwo</b></td><td><b class="say quiet">dwa piwa</b></td><td><b class="say quiet">pięć piw</b></td></tr>
<tr><td><b class="say quiet">jedna kawa</b></td><td><b class="say quiet">trzy kawy</b></td><td><b class="say quiet">sześć kaw</b></td></tr>
<tr><td><b class="say quiet">jeden dzień</b></td><td><b class="say quiet">cztery dni</b></td><td><b class="say quiet">siedem dni</b></td></tr>
<tr><td><b class="say quiet">jeden rok</b></td><td><b class="say quiet">dwa lata</b></td><td><b class="say quiet">pięć lat</b></td></tr>
<tr><td><b class="say quiet">jeden złoty</b></td><td><b class="say quiet">dwa złote</b></td><td><b class="say quiet">pięć złotych</b></td></tr>
</table>
<h3>Which column?</h3>
<ul>
<li>11 to 19 belong to the last one: <b class="say">dwanaście piw</b>.</li>
<li>Above twenty look at the <b>last word</b>: <b class="say">dwadzieścia dwa piwa</b> (22), but <b class="say">dwadzieścia pięć piw</b> (25).</li>
<li>Words of quantity work like 5: <b class="say">dużo piw</b> (a lot), <b class="say">mało czasu</b> (little time), <b class="say">ile kaw?</b> (how many coffees?).</li>
</ul>
<div class="callout pl">🇬🇷 Greek counts simply: <i>δύο μπίρες, πέντε μπίρες</i>. Think of <i>πέντε <b>από τις</b> μπίρες</i>, "five out of the beers", and the genitive starts to make sense.</div>
<h3>Two is dwa or dwie</h3>
<table>
<tr><th>masculine, neuter</th><th>feminine</th></tr>
<tr><td><b class="say">dwa piwa, dwa domy</b></td><td><b class="say">dwie kawy, dwie kobiety</b></td></tr>
</table>
<div class="callout pl">🇬🇷 You already change a number for gender in <i>τρεις / τρία</i>. In Polish it's the two that changes: <b class="say">dwie</b> for feminine nouns. <b class="say">Trzy, cztery</b> stay the same.</div>
<h3>Two phrases you need every day</h3>
<ul>
<li>age: <b class="say">Mam dwadzieścia dwa <u>lata</u>.</b> but <b class="say">Mam trzydzieści <u>lat</u>.</b></li>
<li>money: <b class="say">Trzy <u>złote</u>.</b> but <b class="say">Dziesięć <u>złotych</u>.</b></li>
</ul>
<div class="callout tip">💡 For men there are special numbers (<b class="say">dwóch mężczyzn</b>). They get a lesson of their own.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> On a day: <b class="say">w</b> + accusative, <b class="say">w sobotę</b>. At a time: <b class="say">o</b> + "the third (hour)", <b class="say">o trzeciej</b>. From… to…: <b class="say">od… do…</b></div>
<h3>Days</h3>
<table>
<tr><td>Monday</td><td><b class="say quiet">w poniedziałek</b></td><td>Friday</td><td><b class="say quiet">w piątek</b></td></tr>
<tr><td>Tuesday</td><td><b class="say quiet">we wtorek</b></td><td>Saturday</td><td><b class="say quiet">w sobotę</b></td></tr>
<tr><td>Wednesday</td><td><b class="say quiet">w środę</b></td><td>Sunday</td><td><b class="say quiet">w niedzielę</b></td></tr>
<tr><td>Thursday</td><td><b class="say quiet">w czwartek</b></td><td></td><td></td></tr>
</table>
<p>The feminine days show the accusative: <b class="say">sobota</b> → <b class="say">w sobotę</b>. Before <b class="say">wtorek</b> the <b class="say">w</b> becomes <b class="say">we</b>, because "w wt…" can't be said.</p>
<h3>Hours</h3>
<p>Polish counts hours with "first, second, third", in the feminine, because <b class="say">godzina</b> (hour) is feminine:</p>
<table>
<tr><th>what time is it?</th><th>at what time?</th></tr>
<tr><td><b class="say">Która godzina?</b></td><td><b class="say">O której?</b></td></tr>
<tr><td><b class="say">Jest trzecia.</b><br>It's three.</td><td><b class="say">O trzeciej.</b><br>At three.</td></tr>
<tr><td><b class="say">Jest ósma.</b><br>It's eight.</td><td><b class="say">O ósmej.</b><br>At eight.</td></tr>
<tr><td><b class="say">Jest wpół do dziewiątej.</b><br>It's half past eight.</td><td><b class="say">O wpół do dziewiątej.</b><br>At half past eight.</td></tr>
</table>
<div class="callout pl">🇬🇷 Greek uses plain numbers: <i>στις τρεις</i>. Polish says "at the third". Imagine <i>στην τρίτη (ώρα)</i>.</div>
<div class="callout tip">⚠️ The half looks <b>forward</b>: <b class="say">wpół do dziewiątej</b> is "half to nine", so 8:30, not 9:30. Greek <i>οκτώ και μισή</i> looks back to eight. Many a date has been missed because of this!</div>
<h3>From… to…</h3>
<p><b class="say">Od</b> and <b class="say">do</b> take the genitive, and the hours look the same as after <b class="say">o</b>: <b class="say">Pracuję od dziewiątej do piątej.</b> — <i>I work from nine to five.</i> <b class="say">od poniedziałku do piątku</b> — <i>from Monday to Friday</i></p>
<div class="callout tip">💡 On timetables Poles use 24 hours: <b class="say">o osiemnastej</b> is 18:00.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Polish has an <b>infinitive</b>, the form in <b>-ć</b>. After "want, can, must" it follows directly and never changes: <b class="say">Chcę spać</b> — Θέλω να κοιμηθώ.</div>
<table>
<tr><th></th><th>chcieć, want</th><th>móc, can</th><th>musieć, must</th></tr>
<tr><td>ja</td><td><b class="say quiet">chcę</b></td><td><b class="say quiet">mogę</b></td><td><b class="say quiet">muszę</b></td></tr>
<tr><td>ty</td><td><b class="say quiet">chcesz</b></td><td><b class="say quiet">możesz</b></td><td><b class="say quiet">musisz</b></td></tr>
<tr><td>on / ona</td><td><b class="say quiet">chce</b></td><td><b class="say quiet">może</b></td><td><b class="say quiet">musi</b></td></tr>
<tr><td>my</td><td><b class="say quiet">chcemy</b></td><td><b class="say quiet">możemy</b></td><td><b class="say quiet">musimy</b></td></tr>
<tr><td>wy</td><td><b class="say quiet">chcecie</b></td><td><b class="say quiet">możecie</b></td><td><b class="say quiet">musicie</b></td></tr>
<tr><td>oni / one</td><td><b class="say quiet">chcą</b></td><td><b class="say quiet">mogą</b></td><td><b class="say quiet">muszą</b></td></tr>
</table>
<div class="callout pl">🇬🇷 Greek has no infinitive, so both verbs change: <i>θέλ<b>ω</b> να κοιμηθ<b>ώ</b>, θέλ<b>εις</b> να κοιμηθ<b>είς</b></i>. In Polish only the first one does: <b class="say">chc<u>ę</u> spać, chc<u>esz</u> spać</b>. There is nothing for <i>να</i>, and nothing in between.</div>
<table>
<tr><th>Greek</th><th>Polish</th></tr>
<tr><td><i>Θέλω να φάω.</i></td><td><b class="say">Chcę jeść.</b></td></tr>
<tr><td><i>Μπορείς να με βοηθήσεις;</i></td><td><b class="say">Możesz mi pomóc?</b></td></tr>
<tr><td><i>Πρέπει να φύγουμε.</i></td><td><b class="say">Musimy iść.</b></td></tr>
</table>
<p><i>Πρέπει</i> never changes, but <b class="say">musieć</b> does: <b class="say">muszę, musisz, musimy</b>.</p>
<h3>Others that work the same way</h3>
<p><b class="say">lubić</b> (like): <b class="say">Lubię gotować.</b> — <i>I like cooking.</i> · <b class="say">umieć</b> (know how to): <b class="say">Umiem pływać.</b> — <i>I can swim.</i> · <b class="say">woleć</b> (prefer): <b class="say">Wolę zostać.</b> — <i>I'd rather stay.</i></p>
<h3>Can: móc or umieć?</h3>
<table>
<tr><th>móc: it's possible, it's allowed</th><th>umieć: you've learnt it</th></tr>
<tr><td><b class="say">Czy mogę tu zapalić?</b><br>May I smoke here?</td><td><b class="say">Umiesz prowadzić?</b><br>Can you drive?</td></tr>
</table>
<div class="callout tip">⚠️ This works only when <b>one</b> person wants and does it. "I want <b>you</b> to sleep" is built differently: <b class="say">Chcę, żebyś spał / spała</b>. That comes later.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> To say <b>where</b> something is, use <b class="say">w</b> (in) or <b class="say">na</b> (on, at) + the <b>locative</b>, a case that exists only after prepositions: <b class="say">w Krakowie, na poczcie</b>.</div>
<table>
<tr><th></th><th>basic form</th><th>where?</th></tr>
<tr><td>hard consonant</td><td><b class="say quiet">Kraków, sklep</b></td><td><b class="say">w Krakowie, w sklepie</b></td></tr>
<tr><td>-t, -d, -r soften</td><td><b class="say">uniwersytet, ogród, teatr</b></td><td><b class="say">na uniwersytecie, w ogrodzie, w teatrze</b></td></tr>
<tr><td>-a</td><td><b class="say quiet">Warszawa, poczta</b></td><td><b class="say">w Warszawie, na poczcie</b></td></tr>
<tr><td>k, g, or soft consonant</td><td><b class="say quiet">Gdańsk, hotel</b></td><td><b class="say">w Gdańsku, w hotelu</b></td></tr>
<tr><td>-cja, -ja, -ia</td><td><b class="say">Grecja, restauracja</b></td><td><b class="say">w Grecji, w restauracji</b></td></tr>
<tr><td>neuter</td><td><b class="say quiet">miasto, morze</b></td><td><b class="say">w mieście, w morzu</b></td></tr>
</table>
<p>So there are really two endings to expect: <b>-e</b>, which softens the letter before it, and <b>-u</b>. <b class="say">W domu</b> (at home) is one to learn by heart.</p>
<div class="callout pl">🇬🇷 Greek needs one word and one case: <i><b>στην</b> Αθήνα, <b>στο</b> σπίτι</i>. In Polish you choose the preposition <b>and</b> change the noun.</div>
<h3>W or na?</h3>
<table>
<tr><th>w: inside, closed in</th><th>na: open, on top, events</th></tr>
<tr><td><b class="say">w domu, w sklepie, w Polsce</b></td><td><b class="say">na ulicy, na stole, na plaży</b></td></tr>
<tr><td><b class="say">w szkole, w pracy</b></td><td><b class="say">na koncercie, na lekcji</b></td></tr>
<tr><td></td><td><b class="say">na poczcie, na dworcu, na uniwersytecie</b></td></tr>
</table>
<p>The last row has to be learnt. Islands take <b class="say">na</b> too: <b class="say">na Krecie, na Santorini</b>, just as you stand <b>on</b> them.</p>
<h3>How to learn it</h3>
<p>Don't try to calculate the ending while you speak. Learn places as ready phrases: <b class="say">w Warszawie, w Krakowie, na dworcu, w domu, w pracy</b>. After twenty of them the endings come by themselves.</p>
<div class="callout tip">⚠️ This case answers "where is it?". For "where to?" you need other words: <b class="say">Idę <u>do</u> sklepu</b>, not <s>idę w sklepie</s>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Plural endings: <b>-y / -i</b> after most consonants and for -a, <b>-e</b> after soft consonants, <b>-a</b> for neuter: <b class="say">koty, kobiety, ulice, okna</b>.</div>
<table>
<tr><th>singular</th><th>plural</th><th>why</th></tr>
<tr><td><b class="say quiet">kot, kobieta</b></td><td><b class="say quiet">koty, kobiety</b></td><td>the usual ending: <b>-y</b></td></tr>
<tr><td><b class="say quiet">bank, noga</b></td><td><b class="say quiet">banki, nogi</b></td><td>after k, g: <b>-i</b></td></tr>
<tr><td><b class="say quiet">hotel, ulica</b></td><td><b class="say quiet">hotele, ulice</b></td><td>after a soft (or once soft) consonant: <b>-e</b></td></tr>
<tr><td><b class="say quiet">okno, morze</b></td><td><b class="say quiet">okna, morza</b></td><td>neuter: <b>-a</b></td></tr>
</table>
<div class="callout pl">🇬🇷 Neuter <b>-a</b> is the same old ending as yours: <i>το βιβλίο, <b>τα</b> βιβλί<b>α</b></i> and <b class="say">okno, okn<u>a</u></b>.</div>
<h3>Men are special</h3>
<p>Polish divides the plural in two: groups with a <b>man</b> in them, and everything else.</p>
<table>
<tr><th>everything else</th><th>with at least one man</th></tr>
<tr><td><b class="say">nowe koty, nowe kobiety</b></td><td><b class="say">nowi studenci</b></td></tr>
<tr><td><b class="say">te domy, te dzieci</b></td><td><b class="say">ci panowie</b></td></tr>
<tr><td><b class="say">dobre książki</b></td><td><b class="say">dobrzy koledzy</b></td></tr>
</table>
<p>Notice that the noun changes as well: <b class="say">student</b> → <b class="say">studenci</b>, <b class="say">kolega</b> → <b class="say">koledzy</b>. The consonant softens, t → c, g → dz.</p>
<h3>Irregular, and very common</h3>
<table>
<tr><td><b class="say">człowiek</b> → <b class="say">ludzie</b></td><td>person → people</td></tr>
<tr><td><b class="say">dziecko</b> → <b class="say">dzieci</b></td><td>child → children</td></tr>
<tr><td><b class="say">rok</b> → <b class="say">lata</b></td><td>year → years</td></tr>
<tr><td><b class="say">ręka</b> → <b class="say">ręce</b></td><td>hand → hands</td></tr>
<tr><td><b class="say">oko</b> → <b class="say">oczy</b></td><td>eye → eyes</td></tr>
<tr><td><b class="say">brat</b> → <b class="say">bracia</b></td><td>brother → brothers</td></tr>
</table>
<div class="callout pl">🇬🇷 <i>Άνθρωπος → άνθρωποι</i> is regular. Polish takes a completely different word, like English "person, people".</div>
<div class="callout tip">⚠️ Children and women are "everything else": <b class="say">Dzieci są zmęczo<u>ne</u></b>, not <s>zmęczeni</s>. Only with a man in the group do you say <b class="say">zmęczeni</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Się</b> turns an action back on the person: <b class="say">myję</b> — πλένω, <b class="say">myję się</b> — πλένομαι. The word never changes, whoever it is about.</div>
<table>
<tr><td>ja</td><td><b class="say quiet">myję się</b></td><td>πλένομαι</td></tr>
<tr><td>ty</td><td><b class="say quiet">myjesz się</b></td><td>πλένεσαι</td></tr>
<tr><td>on / ona</td><td><b class="say quiet">myje się</b></td><td>πλένεται</td></tr>
<tr><td>my</td><td><b class="say quiet">myjemy się</b></td><td>πλενόμαστε</td></tr>
<tr><td>wy</td><td><b class="say quiet">myjecie się</b></td><td>πλένεστε</td></tr>
<tr><td>oni / one</td><td><b class="say quiet">myją się</b></td><td>πλένονται</td></tr>
</table>
<div class="callout pl">🇬🇷 What Greek does with the ending <b>-ομαι</b>, Polish does with a separate little word. The verb keeps its ordinary endings: <b class="say">myję</b>, and then <b class="say">się</b>.</div>
<h3>Do they match?</h3>
<table>
<tr><th>się = -ομαι</th><th>się, but no -ομαι</th><th>-ομαι, but no się</th></tr>
<tr><td><b class="say">myć się</b><br>πλένομαι</td><td><b class="say">uczyć się</b><br>μαθαίνω</td><td><b class="say">przychodzić</b><br>έρχομαι</td></tr>
<tr><td><b class="say">ubierać się</b><br>ντύνομαι</td><td><b class="say">śmiać się</b><br>γελάω</td><td><b class="say">pracować</b><br>εργάζομαι</td></tr>
<tr><td><b class="say">bać się</b><br>φοβάμαι</td><td><b class="say">nazywać się</b><br>με λένε</td><td><b class="say">myśleć</b><br>σκέφτομαι</td></tr>
<tr><td><b class="say">spieszyć się</b><br>βιάζομαι</td><td><b class="say">opalać się</b><br>μαυρίζω</td><td><b class="say">spać</b><br>κοιμάμαι</td></tr>
<tr><td><b class="say">cieszyć się</b><br>χαίρομαι</td><td><b class="say">psuć się</b><br>χαλάω</td><td><b class="say">siedzieć</b><br>κάθομαι</td></tr>
</table>
<p>So use Greek as a first guess, and learn <b class="say">się</b> together with the verb.</p>
<h3>Where it stands</h3>
<p><b class="say">Się</b> likes the <b>second</b> place in the sentence and never comes first:</p>
<ul>
<li><b class="say">Myję się rano.</b> — <i>I wash in the morning.</i></li>
<li><b class="say">Jak się nazywasz?</b> — <i>What's your name?</i></li>
<li><b class="say">Nie spiesz się!</b> — <i>Don't hurry!</i></li>
<li><b class="say">Bardzo się cieszę.</b> — <i>I'm very glad.</i></li>
</ul>
<div class="callout tip">⚠️ <b class="say">Uczyć się</b> is followed by the <b>genitive</b>: <b class="say">Uczę się polskiego</b>, not <s>polski</s>. <b class="say">Uczyć</b> without <b class="say">się</b> is "to teach".</div>`,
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
<div class="callout tip">📌 <b>In short:</b> The <b>instrumental</b> says "with whom, by what, as what". Endings: <b>-em</b> (masculine, neuter), <b>-ą</b> (feminine), <b>-ami</b> (plural): <b class="say">z bratem, z siostrą</b>.</div>
<table>
<tr><th></th><th>basic form</th><th>instrumental</th></tr>
<tr><td>masculine</td><td><b class="say quiet">brat, autobus</b></td><td><b class="say quiet">bratem, autobusem</b></td></tr>
<tr><td>neuter</td><td><b class="say quiet">mleko</b></td><td><b class="say quiet">mlekiem</b></td></tr>
<tr><td>feminine</td><td><b class="say quiet">siostra, cytryna</b></td><td><b class="say quiet">siostrą, cytryną</b></td></tr>
<tr><td>plural</td><td><b class="say quiet">koledzy</b></td><td><b class="say quiet">kolegami</b></td></tr>
</table>
<p>After k and g an <b>i</b> slips in: <b class="say">mlekiem, Markiem</b>. An adjective has <b>-ym / -im</b> and <b>-ą</b>: <b class="say">z dobrym kolegą, z moją siostrą</b>.</p>
<h3>Three uses</h3>
<table>
<tr><th>meaning</th><th>Polish</th><th>Greek</th></tr>
<tr><td>with (together)</td><td><b class="say">kawa z mlekiem, z mamą</b></td><td>με γάλα, με τη μαμά</td></tr>
<tr><td>by (transport, tools)</td><td><b class="say">jadę autobusem, piszę długopisem</b></td><td>με το λεωφορείο, με στυλό</td></tr>
<tr><td>being something</td><td><b class="say">Jestem studentem. Ona jest lekarką.</b></td><td>είμαι φοιτητής</td></tr>
</table>
<div class="callout pl">🇬🇷 All three are <b>με</b> in Greek, except the last. Notice the difference between the first two: together <b>with</b> somebody has <b class="say">z</b>, but <b>by means of</b> something has no preposition at all. <b class="say">Jadę <u>z</u> bratem</b> (with my brother), <b class="say">jadę autobusem</b> (by bus).</div>
<h3>"I am a…"</h3>
<p>This is the surprising one. After <b class="say">być</b> a <b>noun</b> goes into the instrumental, an adjective doesn't:</p>
<table>
<tr><th>noun: instrumental</th><th>adjective: basic form</th></tr>
<tr><td><b class="say">Jestem studentem.</b><br>I'm a student. (man)</td><td><b class="say">Jestem zmęczony.</b><br>I'm tired. (man)</td></tr>
<tr><td><b class="say">Jestem studentką.</b><br>I'm a student. (woman)</td><td><b class="say">Jestem zmęczona.</b><br>I'm tired. (woman)</td></tr>
</table>
<div class="callout tip">⚠️ <s>Jestem student</s> is the mistake every foreigner makes. But with <b class="say">to jest</b> the noun stays as it is: <b class="say">To jest mój brat.</b> — <i>This is my brother.</i></div>
<div class="callout tip">💡 Irregular, but you'll need them: <b class="say">z dziećmi</b> (children), <b class="say">z ludźmi</b> (people), <b class="say">z przyjaciółmi</b> (friends).</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Two questions before you say "I go". On foot or by vehicle? <b class="say">iść / jechać</b>. Now, or regularly? <b class="say">idę / chodzę</b>, <b class="say">jadę / jeżdżę</b>.</div>
<table>
<tr><th></th><th>now, one way</th><th>regularly, or there and back</th></tr>
<tr><td>on foot</td><td><b class="say">iść</b>: <b class="say">Idę do pracy.</b></td><td><b class="say">chodzić</b>: <b class="say">Codziennie chodzę do pracy.</b></td></tr>
<tr><td>by vehicle</td><td><b class="say">jechać</b>: <b class="say">Jadę do Gdańska.</b></td><td><b class="say">jeździć</b>: <b class="say">Często jeżdżę do Gdańska.</b></td></tr>
</table>
<table>
<tr><th></th><th>iść</th><th>chodzić</th><th>jechać</th><th>jeździć</th></tr>
<tr><td>ja</td><td><b class="say quiet">idę</b></td><td><b class="say quiet">chodzę</b></td><td><b class="say quiet">jadę</b></td><td><b class="say quiet">jeżdżę</b></td></tr>
<tr><td>ty</td><td><b class="say quiet">idziesz</b></td><td><b class="say quiet">chodzisz</b></td><td><b class="say quiet">jedziesz</b></td><td><b class="say quiet">jeździsz</b></td></tr>
<tr><td>on / ona</td><td><b class="say quiet">idzie</b></td><td><b class="say quiet">chodzi</b></td><td><b class="say quiet">jedzie</b></td><td><b class="say quiet">jeździ</b></td></tr>
<tr><td>my</td><td><b class="say quiet">idziemy</b></td><td><b class="say quiet">chodzimy</b></td><td><b class="say quiet">jedziemy</b></td><td><b class="say quiet">jeździmy</b></td></tr>
<tr><td>wy</td><td><b class="say quiet">idziecie</b></td><td><b class="say quiet">chodzicie</b></td><td><b class="say quiet">jedziecie</b></td><td><b class="say quiet">jeździcie</b></td></tr>
<tr><td>oni / one</td><td><b class="say quiet">idą</b></td><td><b class="say quiet">chodzą</b></td><td><b class="say quiet">jadą</b></td><td><b class="say quiet">jeżdżą</b></td></tr>
</table>
<div class="callout pl">🇬🇷 Greek <i>πάω</i> and <i>πηγαίνω</i> give you a start: <i>τώρα <b>πάω</b></i> is <b class="say">idę</b>, <i>κάθε μέρα <b>πηγαίνω</b></i> is <b class="say">chodzę</b>. What Greek never asks is <b>how</b> you get there. In Polish you can't "walk" to Greece, so <b class="say">iść do Grecji</b> makes people laugh.</div>
<h3>Where to: do or na?</h3>
<table>
<tr><th>do + genitive</th><th>na + accusative</th></tr>
<tr><td><b class="say">do domu, do sklepu, do kina</b></td><td><b class="say">na koncert, na mecz, na lekcję</b></td></tr>
<tr><td><b class="say">do Polski, do Krakowa</b></td><td><b class="say">na plażę, na pocztę, na Kretę</b></td></tr>
</table>
<p>Buildings, towns and countries take <b class="say">do</b>. Events, open places and islands take <b class="say">na</b>, the same ones that have <b class="say">na</b> for "where?".</p>
<ul>
<li><b class="say">Idziemy do kina.</b> — <i>We're going to the cinema.</i></li>
<li><b class="say">Co lato jeździmy do Grecji.</b> — <i>We go to Greece every summer.</i></li>
</ul>
<div class="callout tip">⚠️ "I'm going home" is <b class="say">Idę do domu</b>, not <s>idę dom</s> and not <s>idę w domu</s>.</div>
<div class="callout tip">💡 By plane it's <b class="say">lecieć</b> (now) and <b class="say">latać</b> (regularly): <b class="say">Jutro lecę do Aten.</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> "To whom?" is the <b>dative</b>, and mostly you need only the small words: <b class="say">mi, ci, mu, jej, nam, wam, im</b> — μου, σου, του, της, μας, σας, τους.</div>
<table>
<tr><th></th><th>short</th><th>long, for stress</th></tr>
<tr><td>ja</td><td><b class="say quiet">mi</b></td><td><b class="say quiet">mnie</b></td></tr>
<tr><td>ty</td><td><b class="say quiet">ci</b></td><td><b class="say quiet">tobie</b></td></tr>
<tr><td>on / ono</td><td><b class="say quiet">mu</b></td><td><b class="say quiet">jemu</b></td></tr>
<tr><td>ona</td><td><b class="say quiet">jej</b></td><td><b class="say quiet">jej</b></td></tr>
<tr><td>my</td><td><b class="say quiet">nam</b></td><td><b class="say quiet">nam</b></td></tr>
<tr><td>wy</td><td><b class="say quiet">wam</b></td><td><b class="say quiet">wam</b></td></tr>
<tr><td>oni / one</td><td><b class="say quiet">im</b></td><td><b class="say quiet">im</b></td></tr>
</table>
<ul>
<li><b class="say">Daj mi to.</b> — <i>Δώσε μου αυτό.</i></li>
<li><b class="say">Powiedz mu prawdę.</b> — <i>Tell him the truth.</i></li>
<li><b class="say">Pomóż nam!</b> — <i>Help us!</i></li>
<li><b class="say">Tobie też?</b> — <i>For you too?</i> (long, because it's stressed)</li>
</ul>
<div class="callout pl">🇬🇷 Greek had a dative too and lost it, but <i>μου, σου, του</i> do its job. So wherever Greek has <i>μου</i> next to a verb, try <b class="say">mi</b>.</div>
<h3>It is … to me</h3>
<table>
<tr><th>Polish</th><th>Greek</th><th>English</th></tr>
<tr><td><b class="say">Podoba mi się Kraków.</b></td><td>Μου αρέσει η Κρακοβία.</td><td>I like Kraków.</td></tr>
<tr><td><b class="say">Jest mi zimno.</b></td><td>Κρυώνω.</td><td>I'm cold.</td></tr>
<tr><td><b class="say">Jest mi gorąco.</b></td><td>Ζεσταίνομαι.</td><td>I'm hot.</td></tr>
<tr><td><b class="say">Jest mi miło.</b></td><td>Χαίρομαι.</td><td>I'm pleased.</td></tr>
</table>
<p><b class="say">Podoba mi się</b> is exactly <i>μου αρέσει</i>: the thing is the subject. One thing: <b class="say">podoba się</b>. Several: <b class="say">podobają się</b>: <b class="say">Podobają mi się te buty.</b></p>
<h3>Verbs that want the dative</h3>
<p><b class="say">pomagać</b> (help), <b class="say">dziękować</b> (thank), <b class="say">dawać</b> (give), <b class="say">mówić</b> (tell), <b class="say">kupować</b> (buy for): <b class="say">Dziękuję ci.</b> — <i>Thank you.</i> <b class="say">Kupię jej kwiaty.</b> — <i>I'll buy her flowers.</i></p>
<div class="callout tip">⚠️ <s>Jestem zimny</s> doesn't mean "I'm cold". It means you're a cold person. The feeling is always <b class="say">jest mi zimno</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> The past shows whether a <b>man</b> or a <b>woman</b> is speaking: <b class="say">byłem / byłam</b>. Take the "he" form in <b>-ł</b> or the "she" form in <b>-ła</b>, and add the person.</div>
<table>
<tr><th></th><th>a man</th><th>a woman</th></tr>
<tr><td>ja</td><td><b class="say quiet">byłem</b></td><td><b class="say quiet">byłam</b></td></tr>
<tr><td>ty</td><td><b class="say quiet">byłeś</b></td><td><b class="say quiet">byłaś</b></td></tr>
<tr><td>on / ona</td><td><b class="say quiet">był</b></td><td><b class="say quiet">była</b></td></tr>
<tr><td>ono (child, thing)</td><td><b class="say quiet">było</b></td><td><b class="say quiet">było</b></td></tr>
</table>
<h3>How to make it</h3>
<p>Take off <b>-ć</b> and add the ending. It works for nearly all verbs:</p>
<table>
<tr><td><b class="say">czytać</b> → <b class="say">czytał, czytała</b></td><td><b class="say">czytałem / czytałam</b></td></tr>
<tr><td><b class="say">robić</b> → <b class="say">robił, robiła</b></td><td><b class="say">robiłem / robiłam</b></td></tr>
<tr><td><b class="say">mieszkać</b> → <b class="say">mieszkał, mieszkała</b></td><td><b class="say">mieszkałem / mieszkałam</b></td></tr>
<tr><td><b class="say">mieć</b> → <b class="say">miał, miała</b></td><td><b class="say">miałem / miałam</b></td></tr>
</table>
<div class="callout pl">🇬🇷 In Greek <i>ήμουν</i> and <i>διάβαζα</i> are the same for everybody. In Polish every past verb tells who you are, just as <i>κουρασμένος / κουρασμένη</i> does in Greek. Choose your column and stay in it.</div>
<h3>Talking to somebody</h3>
<p>Look at the other person now, not at yourself:</p>
<table>
<tr><th>to a man</th><th>to a woman</th></tr>
<tr><td><b class="say">Gdzie byłeś?</b><br>Where were you?</td><td><b class="say">Gdzie byłaś?</b></td></tr>
<tr><td><b class="say">Co robiłeś wczoraj?</b><br>What did you do yesterday?</td><td><b class="say">Co robiłaś wczoraj?</b></td></tr>
<tr><td><b class="say">Czy był pan w Grecji?</b><br>Have you been to Greece, sir?</td><td><b class="say">Czy była pani w Grecji?</b></td></tr>
</table>
<h3>A few surprises</h3>
<table>
<tr><td><b class="say quiet">iść</b></td><td><b class="say quiet">szedł, szła</b></td><td><b class="say quiet">szedłem / szłam</b></td></tr>
<tr><td><b class="say quiet">móc</b></td><td><b class="say quiet">mógł, mogła</b></td><td><b class="say quiet">mogłem / mogłam</b></td></tr>
<tr><td><b class="say quiet">jeść</b></td><td><b class="say quiet">jadł, jadła</b></td><td><b class="say quiet">jadłem / jadłam</b></td></tr>
</table>
<div class="callout tip">💡 When you type, the app accepts both, so <b class="say">byłem</b> and <b class="say">byłam</b> are equally right.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> In the plural Polish asks one question: is there <b>a man</b> in the group? Yes: <b>-li</b>, <b class="say">oni byli</b>. No: <b>-ły</b>, <b class="say">one były</b>.</div>
<table>
<tr><th></th><th>with at least one man</th><th>without a man</th></tr>
<tr><td>my</td><td><b class="say quiet">byliśmy</b></td><td><b class="say quiet">byłyśmy</b></td></tr>
<tr><td>wy</td><td><b class="say quiet">byliście</b></td><td><b class="say quiet">byłyście</b></td></tr>
<tr><td>oni / one</td><td><b class="say quiet">byli</b></td><td><b class="say quiet">były</b></td></tr>
</table>
<ul>
<li><b class="say">Rodzice byli w kinie.</b> — <i>My parents were at the cinema.</i> (a man is there)</li>
<li><b class="say">Ania i Kasia były w kinie.</b> — <i>Ania and Kasia were at the cinema.</i></li>
<li><b class="say">Dzieci były zmęczone.</b> — <i>The children were tired.</i></li>
<li><b class="say">Sklepy były zamknięte.</b> — <i>The shops were closed.</i></li>
</ul>
<p>The second column is not "feminine". It's for everything that isn't a group with a man: women, children, animals, things.</p>
<div class="callout pl">🇬🇷 Greek makes a similar choice in <i>αυτοί</i> or <i>αυτές</i>, but the verb doesn't care: <i>ήταν</i>. In Polish it goes right into the verb. Ten women and one man? <b class="say">Byli.</b> Ten women and a dog? <b class="say">Były.</b></div>
<h3>The adjective follows</h3>
<table>
<tr><th>with a man</th><th>without</th></tr>
<tr><td><b class="say">Oni byli zmęczeni.</b><br>They were tired.</td><td><b class="say">One były zmęczone.</b></td></tr>
<tr><td><b class="say">Byliśmy głodni.</b><br>We were hungry.</td><td><b class="say">Byłyśmy głodne.</b></td></tr>
</table>
<h3>With other verbs</h3>
<p>It is always the same: <b class="say">czytać</b> → <b class="say">czytali, czytały</b> · <b class="say">robić</b> → <b class="say">robili, robiły</b> · <b class="say">mieć</b> → <b class="say">mieli, miały</b> · <b class="say">iść</b> → <b class="say">szli, szły</b>.</p>
<div class="callout tip">👂 <b>-li</b> has a clear, light L. <b>-ły</b> has the "w" sound of ł: <b class="say">były</b> [BI-wi]. The difference is easy to hear, so listen for it.</div>
<div class="callout tip">⚠️ For "we", think who is in <b>your</b> group. A woman says <b class="say">byłyśmy</b> with her girlfriends, but <b class="say">byliśmy</b> as soon as her husband or brother is there.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Nearly every Polish verb is a <b>pair</b>: <b class="say">pisać</b> for the process (έγραφα), <b class="say">napisać</b> for the finished job (έγραψα). First decide which of the two you mean.</div>
<table>
<tr><th>process, habit: imperfective</th><th>done, with a result: perfective</th></tr>
<tr><td><b class="say">Pisałem / pisałam list.</b><br>Έγραφα ένα γράμμα.</td><td><b class="say">Napisałem / napisałam list.</b><br>Έγραψα ένα γράμμα.</td></tr>
<tr><td><b class="say">Codziennie robię obiad.</b><br>Κάθε μέρα φτιάχνω φαγητό.</td><td><b class="say">Wczoraj zrobiłem / zrobiłam obiad.</b><br>Χθες έφτιαξα φαγητό.</td></tr>
<tr><td><b class="say">Długo czytałem / czytałam.</b><br>Διάβαζα πολλή ώρα.</td><td><b class="say">Przeczytałem / przeczytałam książkę.</b><br>Διάβασα το βιβλίο.</td></tr>
</table>
<div class="callout pl">🇬🇷 This is the hardest thing in Polish for an English speaker, and you already have it: <i>έγραφα</i> or <i>έγραψα</i>, <i>να γράφω</i> or <i>να γράψω</i>. Say it in Greek first. The Greek stem tells you which Polish verb to take.</div>
<p>The difference: Greek changes the <b>stem</b> of one verb (γραφ-, γραψ-). Polish has two separate words, and the dictionary lists them side by side.</p>
<h3>What the pairs look like</h3>
<table>
<tr><td>a prefix is added</td><td><b class="say">robić / zrobić</b>, <b class="say">pisać / napisać</b>, <b class="say">czytać / przeczytać</b>, <b class="say">gotować / ugotować</b></td></tr>
<tr><td>the ending changes</td><td><b class="say">kupować / kupić</b>, <b class="say">dawać / dać</b>, <b class="say">wracać / wrócić</b></td></tr>
<tr><td>two different words</td><td><b class="say">mówić / powiedzieć</b>, <b class="say">brać / wziąć</b>, <b class="say">widzieć / zobaczyć</b></td></tr>
</table>
<p>Which prefix a verb takes can't be guessed. Learn the two together, like a married couple.</p>
<h3>Words that help</h3>
<table>
<tr><th>→ imperfective</th><th>→ perfective</th></tr>
<tr><td><b class="say">codziennie</b> (every day), <b class="say">często</b> (often)</td><td><b class="say">wczoraj o piątej</b> (yesterday at five)</td></tr>
<tr><td><b class="say">długo</b> (for a long time), <b class="say">zawsze</b> (always)</td><td><b class="say">nagle</b> (suddenly), <b class="say">już</b> (already), <b class="say">w końcu</b> (finally)</td></tr>
</table>
<div class="callout tip">⚠️ A perfective verb can't describe something in progress. So there is no "I'm doing it now" with <b class="say">zrobić</b>. What <b class="say">zrobię</b> means instead is in the next lesson.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Lasting or repeated: <b class="say">będę</b> + infinitive, <b class="say">będę pisać</b> (θα γράφω). Once and done: the present form of the perfective verb, <b class="say">napiszę</b> (θα γράψω).</div>
<table>
<tr><th>θα γράφω: lasting</th><th>θα γράψω: once</th></tr>
<tr><td><b class="say">Będę pracować cały dzień.</b><br>I'll be working all day.</td><td><b class="say">Zrobię to jutro.</b><br>I'll do it tomorrow.</td></tr>
<tr><td><b class="say">Będę dzwonić codziennie.</b><br>I'll call every day.</td><td><b class="say">Zadzwonię wieczorem.</b><br>I'll call this evening.</td></tr>
<tr><td><b class="say">Będziemy mieszkać w Krakowie.</b><br>We'll be living in Kraków.</td><td><b class="say">Kupimy chleb.</b><br>We'll buy bread.</td></tr>
</table>
<table>
<tr><th></th><th>będę + infinitive</th><th>perfective</th></tr>
<tr><td>ja</td><td><b class="say quiet">będę robić</b></td><td><b class="say quiet">zrobię</b></td></tr>
<tr><td>ty</td><td><b class="say quiet">będziesz robić</b></td><td><b class="say quiet">zrobisz</b></td></tr>
<tr><td>on / ona</td><td><b class="say quiet">będzie robić</b></td><td><b class="say quiet">zrobi</b></td></tr>
<tr><td>my</td><td><b class="say quiet">będziemy robić</b></td><td><b class="say quiet">zrobimy</b></td></tr>
<tr><td>wy</td><td><b class="say quiet">będziecie robić</b></td><td><b class="say quiet">zrobicie</b></td></tr>
<tr><td>oni / one</td><td><b class="say quiet">będą robić</b></td><td><b class="say quiet">zrobią</b></td></tr>
</table>
<p><b class="say">Będę</b> alone is also "I will be": <b class="say">Będę w domu.</b> — <i>I'll be at home.</i></p>
<div class="callout pl">🇬🇷 Your own two futures, one to one. Greek puts <i>θα</i> in front of both. Polish needs <b class="say">będę</b> only for the lasting one. The other needs nothing at all, because <b class="say">napiszę</b> can't mean the present.</div>
<h3>Why napiszę is the future</h3>
<p>A perfective verb shows the action as finished. What you're doing <b>now</b> isn't finished, so the form that looks like a present is free to mean the future:</p>
<table>
<tr><th>now</th><th>future</th></tr>
<tr><td><b class="say">piszę</b><br>I'm writing</td><td><b class="say">napiszę</b><br>I'll write</td></tr>
<tr><td><b class="say">kupuję</b><br>I'm buying</td><td><b class="say">kupię</b><br>I'll buy</td></tr>
<tr><td><b class="say">robię</b><br>I'm doing</td><td><b class="say">zrobię</b><br>I'll do</td></tr>
</table>
<div class="callout tip">⚠️ Never put the two together: <s>będę napisać</s>, <s>będę zrobię</s>. After <b class="say">będę</b> comes only the imperfective.</div>
<div class="callout tip">💡 You may also hear <b class="say">będę pisał / będę pisała</b>. It means the same as <b class="say">będę pisać</b>, and it shows whether a man or a woman is speaking.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> After any word of quantity the noun is in the <b>genitive</b>: <b class="say">butelka wody</b>, <b class="say">kilo jabłek</b>, <b class="say">dużo czasu</b> — literally "a bottle <b>of</b> water".</div>
<table>
<tr><th>things you can't count: genitive singular</th><th>things you can count: genitive plural</th></tr>
<tr><td><b class="say">butelka wody</b><br>a bottle of water</td><td><b class="say">kilo jabłek</b><br>a kilo of apples</td></tr>
<tr><td><b class="say">filiżanka kawy</b><br>a cup of coffee</td><td><b class="say">dużo pomidorów</b><br>a lot of tomatoes</td></tr>
<tr><td><b class="say">kawałek ciasta</b><br>a piece of cake</td><td><b class="say">pięć truskawek</b><br>five strawberries</td></tr>
<tr><td><b class="say">trochę cukru</b><br>a little sugar</td><td><b class="say">mało ludzi</b><br>few people</td></tr>
</table>
<div class="callout pl">🇬🇷 Greek just puts the words side by side: <i>ένα μπουκάλι <b>νερό</b>, ένα κιλό <b>μήλα</b></i>. In Polish the second word always changes. It's like the learned Greek <i>ένα ποτήρι <b>νερού</b></i> that nobody says.</div>
<h3>The genitive plural</h3>
<p>This is the hardest ending in Polish, so take it step by step:</p>
<table>
<tr><td>masculine</td><td><b>-ów</b></td><td><b class="say">pomidor</b> → <b class="say">pomidorów</b>, <b class="say">ziemniak</b> → <b class="say">ziemniaków</b></td></tr>
<tr><td>masculine, soft consonant</td><td><b>-i, -y</b></td><td><b class="say">hotel</b> → <b class="say">hoteli</b>, <b class="say">lekarz</b> → <b class="say">lekarzy</b></td></tr>
<tr><td>feminine, neuter</td><td><b>nothing</b>: the vowel falls off</td><td><b class="say">kawa</b> → <b class="say">kaw</b>, <b class="say">piwo</b> → <b class="say">piw</b></td></tr>
<tr><td>… and an <b>e</b> slips in</td><td>to make it easier to say</td><td><b class="say">truskawka</b> → <b class="say">truskawek</b>, <b class="say">jabłko</b> → <b class="say">jabłek</b></td></tr>
</table>
<p>You've met this form already after 5 and more: <b class="say">pięć kaw, sześć piw</b>.</p>
<div class="callout tip">⚠️ "Without -s" feels wrong at first, as if the word were unfinished. But <b class="say">dużo kobiet</b> (kobieta) and <b class="say">dużo okien</b> (okno) are complete.</div>
<div class="callout tip">💡 In a shop you can get by with <b class="say">Poproszę</b> + amount: <b class="say">Poproszę kilo jabłek i butelkę wody.</b> Only the first word is in the accusative (<b class="say">butelkę</b>), the second is always genitive.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Take "they", drop the ending, and you have the command to a friend: <b class="say">czytają</b> → <b class="say">czytaj!</b> Add <b>-cie</b> for several people and <b>-my</b> for "let's".</div>
<table>
<tr><th>they…</th><th>you!</th><th>you all!</th><th>let's!</th></tr>
<tr><td><b class="say quiet">czytają</b></td><td><b class="say quiet">czytaj!</b></td><td><b class="say quiet">czytajcie!</b></td><td><b class="say quiet">czytajmy!</b></td></tr>
<tr><td><b class="say quiet">piszą</b></td><td><b class="say quiet">pisz!</b></td><td><b class="say quiet">piszcie!</b></td><td><b class="say quiet">piszmy!</b></td></tr>
<tr><td><b class="say quiet">zrobią</b></td><td><b class="say quiet">zrób!</b></td><td><b class="say quiet">zróbcie!</b></td><td><b class="say quiet">zróbmy!</b></td></tr>
<tr><td><b class="say quiet">kupią</b></td><td><b class="say quiet">kup!</b></td><td><b class="say quiet">kupcie!</b></td><td><b class="say quiet">kupmy!</b></td></tr>
</table>
<h3>Irregular, and you'll need them</h3>
<table>
<tr><td><b class="say quiet">daj!</b></td><td>give!</td><td><b class="say quiet">weź!</b></td><td>take!</td></tr>
<tr><td><b class="say quiet">chodź!</b></td><td>come!</td><td><b class="say quiet">idź!</b></td><td>go!</td></tr>
<tr><td><b class="say quiet">jedz!</b></td><td>eat!</td><td><b class="say quiet">bądź!</b></td><td>be!</td></tr>
<tr><td><b class="say quiet">powiedz!</b></td><td>tell!</td><td><b class="say quiet">zobacz!</b></td><td>look!</td></tr>
</table>
<h3>Which verb of the pair?</h3>
<table>
<tr><th>do it: usually perfective</th><th>don't: imperfective</th></tr>
<tr><td><b class="say">Zrób to!</b><br>Do it!<br>Κάν' το!</td><td><b class="say">Nie rób tego!</b><br>Don't do it!<br>Μην το κάνεις!</td></tr>
<tr><td><b class="say">Otwórz okno!</b><br>Open the window!</td><td><b class="say">Nie otwieraj okna!</b><br>Don't open the window!</td></tr>
<tr><td><b class="say">Powiedz mu!</b><br>Tell him!</td><td><b class="say">Nie mów mu!</b><br>Don't tell him!</td></tr>
</table>
<div class="callout pl">🇬🇷 Greek can choose in the negative: <i>μη γράψεις</i> (this once), <i>μη γράφεις</i> (stop, in general). Polish nearly always takes the imperfective after <b class="say">nie</b>, also for a single moment. Remember also that after <b class="say">nie</b> the object goes into the genitive: <b class="say">Zrób <u>to</u></b>, but <b class="say">Nie rób <u>tego</u></b>.</div>
<h3>Politely</h3>
<p>To a stranger say <b class="say">proszę</b> + infinitive: <b class="say">Proszę usiąść.</b> — <i>Please sit down.</i> <b class="say">Proszę poczekać.</b> — <i>Please wait.</i> Or <b class="say">niech pan / pani</b> + "he, she": <b class="say">Niech pani usiądzie.</b></p>
<div class="callout tip">💡 <b class="say">Chodźmy!</b> is "let's go!", and in conversation people just say <b class="say">Idziemy!</b> or <b class="say">Chodź!</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b>Where</b> something is and <b>where it's going</b> are never the same in Polish: <b class="say">w domu</b> — at home, <b class="say">do domu</b> — home. Ask first: <b class="say">gdzie?</b> or <b class="say">dokąd?</b></div>
<table>
<tr><th>gdzie? where?</th><th>dokąd? where to?</th><th>skąd? where from?</th></tr>
<tr><td><b class="say quiet">w domu</b></td><td><b class="say quiet">do domu</b></td><td><b class="say quiet">z domu</b></td></tr>
<tr><td><b class="say quiet">w pracy</b></td><td><b class="say quiet">do pracy</b></td><td><b class="say quiet">z pracy</b></td></tr>
<tr><td><b class="say quiet">w Polsce</b></td><td><b class="say quiet">do Polski</b></td><td><b class="say quiet">z Polski</b></td></tr>
<tr><td><b class="say quiet">na plaży</b></td><td><b class="say quiet">na plażę</b></td><td><b class="say quiet">z plaży</b></td></tr>
<tr><td><b class="say quiet">na koncercie</b></td><td><b class="say quiet">na koncert</b></td><td><b class="say quiet">z koncertu</b></td></tr>
<tr><td><b class="say quiet">u lekarza</b></td><td><b class="say quiet">do lekarza</b></td><td><b class="say quiet">od lekarza</b></td></tr>
</table>
<div class="callout pl">🇬🇷 In Greek <i>στο σπίτι</i> is both "at home" and "home", and the verb makes it clear. Polish shows it twice: with the verb and with a different word and ending. The third column you know: <i>από το σπίτι</i>.</div>
<h3>Three little families</h3>
<ul>
<li><b>w → do → z</b>: buildings, towns, countries</li>
<li><b>na → na → z</b>: events, open places, islands. Here only the <b>case</b> changes: <b class="say">na plaż<u>y</u></b> (locative, I'm there), <b class="say">na plaż<u>ę</u></b> (accusative, I'm going)</li>
<li><b>u → do → od</b>: people: <b class="say">Byłem / byłam u babci.</b> — <i>I was at my grandmother's.</i></li>
</ul>
<h3>In a sentence</h3>
<table>
<tr><th>I'm there</th><th>I'm going</th></tr>
<tr><td><b class="say">Jestem w szkole.</b><br>I'm at school.</td><td><b class="say">Idę do szkoły.</b><br>I'm going to school.</td></tr>
<tr><td><b class="say">Byliśmy na Krecie.</b><br>We were on Crete.</td><td><b class="say">Lecimy na Kretę.</b><br>We're flying to Crete.</td></tr>
<tr><td><b class="say">Jestem u dentysty.</b><br>I'm at the dentist's.</td><td><b class="say">Idę do dentysty.</b><br>I'm going to the dentist.</td></tr>
</table>
<div class="callout tip">⚠️ The verb decides, so listen to it: <b class="say">być, mieszkać, pracować, czekać</b> → where? <b class="say">Iść, jechać, lecieć, wracać</b> → where to? <s>Idę w domu</s> would mean that you're walking around inside the house.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> "More" is <b>-szy</b> or <b>-ejszy</b> on the adjective, "the most" is the same word with <b>naj-</b> in front: <b class="say">tani, tańszy, najtańszy</b>. "Than" is <b class="say">niż</b>.</div>
<table>
<tr><th></th><th>more</th><th>the most</th></tr>
<tr><td><b class="say">tani</b>, cheap</td><td><b class="say quiet">tańszy</b></td><td><b class="say quiet">najtańszy</b></td></tr>
<tr><td><b class="say">stary</b>, old</td><td><b class="say quiet">starszy</b></td><td><b class="say quiet">najstarszy</b></td></tr>
<tr><td><b class="say">ładny</b>, pretty</td><td><b class="say quiet">ładniejszy</b></td><td><b class="say quiet">najładniejszy</b></td></tr>
<tr><td><b class="say">ciepły</b>, warm</td><td><b class="say quiet">cieplejszy</b></td><td><b class="say quiet">najcieplejszy</b></td></tr>
</table>
<p>If the adjective ends in one consonant + -y, it's <b>-szy</b>. If there are two that are hard to say together, it's <b>-ejszy</b>.</p>
<h3>Four that change completely</h3>
<table>
<tr><td><b class="say quiet">dobry</b></td><td><b class="say quiet">lepszy</b></td><td><b class="say quiet">najlepszy</b></td><td>good</td></tr>
<tr><td><b class="say quiet">zły</b></td><td><b class="say quiet">gorszy</b></td><td><b class="say quiet">najgorszy</b></td><td>bad</td></tr>
<tr><td><b class="say quiet">duży</b></td><td><b class="say quiet">większy</b></td><td><b class="say quiet">największy</b></td><td>big</td></tr>
<tr><td><b class="say quiet">mały</b></td><td><b class="say quiet">mniejszy</b></td><td><b class="say quiet">najmniejszy</b></td><td>small</td></tr>
</table>
<div class="callout pl">🇬🇷 They're the same words that are irregular in Greek: <i>καλός, καλύτερος · κακός, χειρότερος · μεγάλος, μεγαλύτερος</i>. And <b>naj-</b> does what the article does in <i><b>ο</b> καλύτερος</i>.</div>
<p>The new word is still an adjective, so it agrees: <b class="say">lepszy hotel, lepsza kawa, lepsze wino</b>.</p>
<h3>Than</h3>
<table>
<tr><th>niż + basic form</th><th>od + genitive</th></tr>
<tr><td><b class="say">Kraków jest mniejszy niż Warszawa.</b></td><td><b class="say">Kraków jest mniejszy od Warszawy.</b></td></tr>
</table>
<p>Both mean "Kraków is smaller than Warsaw". <b class="say">Od</b> is like Greek <i>από</i>: <i>μικρότερη <b>από</b> τη Βαρσοβία</i>.</p>
<p>Long adjectives take <b class="say">bardziej</b> (πιο): <b class="say">bardziej interesujący</b> — <i>more interesting</i>.</p>
<h3>Better and worse, as adverbs</h3>
<table>
<tr><th>what kind?</th><th>how?</th></tr>
<tr><td><b class="say">To wino jest lepsze.</b><br>This wine is better.</td><td><b class="say">Czuję się lepiej.</b><br>I feel better.</td></tr>
<tr><td><b class="say">gorszy film</b><br>a worse film</td><td><b class="say">Śpię gorzej.</b><br>I sleep worse.</td></tr>
</table>
<div class="callout tip">⚠️ Never both at once: <s>bardziej lepszy</s>. "Much better" is <b class="say">dużo lepszy</b> or <b class="say">o wiele lepszy</b>, not <s>bardzo lepszy</s>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> "Me, you, him" as an object: <b class="say">mnie, cię, go, ją, nas, was, ich</b>. They come <b>after</b> the verb, not before it as in Greek: <b class="say">Kocham cię</b> — Σ' αγαπώ.</div>
<table>
<tr><th></th><th>object</th><th>after "nie"</th><th>after a preposition</th></tr>
<tr><td>ja</td><td><b class="say quiet">mnie</b></td><td><b class="say quiet">mnie</b></td><td><b class="say quiet">dla mnie</b></td></tr>
<tr><td>ty</td><td><b class="say quiet">cię</b></td><td><b class="say quiet">cię</b></td><td><b class="say quiet">dla ciebie</b></td></tr>
<tr><td>on</td><td><b class="say quiet">go</b></td><td><b class="say quiet">go</b></td><td><b class="say quiet">dla niego</b></td></tr>
<tr><td>ona</td><td><b class="say quiet">ją</b></td><td><b class="say quiet">jej</b></td><td><b class="say quiet">dla niej</b></td></tr>
<tr><td>my</td><td><b class="say quiet">nas</b></td><td><b class="say quiet">nas</b></td><td><b class="say quiet">dla nas</b></td></tr>
<tr><td>wy</td><td><b class="say quiet">was</b></td><td><b class="say quiet">was</b></td><td><b class="say quiet">dla was</b></td></tr>
<tr><td>oni (with a man)</td><td><b class="say quiet">ich</b></td><td><b class="say quiet">ich</b></td><td><b class="say quiet">dla nich</b></td></tr>
<tr><td>one</td><td><b class="say quiet">je</b></td><td><b class="say quiet">ich</b></td><td><b class="say quiet">dla nich</b></td></tr>
</table>
<h3>What to notice</h3>
<ul>
<li>Only "she" and "they" change after <b class="say">nie</b>: <b class="say">Widzę <u>ją</u>.</b> → <b class="say">Nie widzę <u>jej</u>.</b></li>
<li>After a preposition "he, she, they" begin with <b>n-</b>: <b class="say">go</b> → <b class="say">niego</b>, <b class="say">jej</b> → <b class="say">niej</b>, <b class="say">ich</b> → <b class="say">nich</b>. And "you" is long: <b class="say">ciebie</b>.</li>
</ul>
<div class="callout pl">🇬🇷 Greek has the same split between short and strong: <i>σε</i> and <i>για <b>σένα</b></i>, <i>τον</i> and <i>για <b>αυτόν</b></i>. So <b class="say">cię, go</b> are your <i>σε, τον</i>, and <b class="say">ciebie, niego</b> your <i>εσένα, αυτόν</i>.</div>
<h3>With "with"</h3>
<p>After <b class="say">z</b> there is another set (instrumental): <b class="say">ze mną, z tobą, z nim, z nią, z nami, z wami, z nimi</b>: <b class="say">Idę do kina z nią.</b> — <i>I'm going to the cinema with her.</i></p>
<h3>Where they stand</h3>
<p>Like <b class="say">się</b>, the short ones like the second place and never come first:</p>
<ul>
<li><b class="say">Znasz go?</b> — <i>Do you know him?</i></li>
<li><b class="say">Bardzo cię lubię.</b> — <i>I like you a lot.</i></li>
<li>for stress take the long form and put it in front: <b class="say">Ciebie kocham, nie jego!</b> — <i>It's <b>you</b> I love, not him!</i></li>
</ul>
<div class="callout tip">⚠️ <s>Cię kocham</s> → <b class="say">Kocham cię</b>. A short pronoun can't open the sentence.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> These words have <b>no person</b> at all: <b class="say">trzeba</b> (one must), <b class="say">można</b> (one can), <b class="say">nie wolno</b> (it's forbidden), <b class="say">warto</b> (it's worth it). An infinitive follows.</div>
<table>
<tr><td><b class="say quiet">trzeba</b></td><td>πρέπει</td><td><b class="say">Trzeba kupić bilet.</b> — <i>You have to buy a ticket.</i></td></tr>
<tr><td><b class="say quiet">można</b></td><td>μπορεί κανείς</td><td><b class="say">Czy można tu usiąść?</b> — <i>Can one sit here?</i></td></tr>
<tr><td><b class="say quiet">nie można</b></td><td>δεν γίνεται</td><td><b class="say">Nie można tam wejść.</b> — <i>You can't go in there.</i></td></tr>
<tr><td><b class="say quiet">wolno</b></td><td>επιτρέπεται</td><td><b class="say">Czy wolno tu parkować?</b> — <i>Is parking allowed here?</i></td></tr>
<tr><td><b class="say quiet">nie wolno</b></td><td>απαγορεύεται</td><td><b class="say">Tu nie wolno palić.</b> — <i>No smoking here.</i></td></tr>
<tr><td><b class="say quiet">warto</b></td><td>αξίζει</td><td><b class="say">Warto zobaczyć Wawel.</b> — <i>Wawel is worth seeing.</i></td></tr>
</table>
<div class="callout pl">🇬🇷 You know such words from Greek: <i>πρέπει, αξίζει, απαγορεύεται</i>. Greek then adds a person (<i>πρέπει να <b>πας</b></i>). Polish doesn't: <b class="say">trzeba iść</b> is for everybody and nobody.</div>
<h3>With or without a person</h3>
<table>
<tr><th>in general</th><th>about somebody</th></tr>
<tr><td><b class="say">Trzeba czekać.</b><br>One has to wait.</td><td><b class="say">Musisz czekać.</b><br>You have to wait.</td></tr>
<tr><td><b class="say">Tu można płacić kartą.</b><br>You can pay by card here.</td><td><b class="say">Mogę zapłacić kartą?</b><br>Can I pay by card?</td></tr>
</table>
<p>English says "you" in both. Ask yourself whether you mean a particular person.</p>
<h3>Yesterday and tomorrow</h3>
<table>
<tr><th>past: było</th><th>now</th><th>future: będzie</th></tr>
<tr><td><b class="say">Trzeba było czekać.</b></td><td><b class="say">Trzeba czekać.</b></td><td><b class="say">Trzeba będzie czekać.</b></td></tr>
<tr><td><b class="say">Można było wejść.</b></td><td><b class="say">Można wejść.</b></td><td><b class="say">Można będzie wejść.</b></td></tr>
</table>
<p><b class="say">Trzeba było</b> + infinitive is also a reproach: <b class="say">Trzeba było zadzwonić!</b> — <i>You should have called!</i> (<i>Έπρεπε να τηλεφωνήσεις!</i>)</p>
<div class="callout tip">⚠️ Don't add <b class="say">jest</b>: <s>jest trzeba</s>, <s>jest można</s>. In the present the word stands alone.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Some verbs simply want the <b>instrumental</b>: <b class="say">interesuję się muzyką</b>, <b class="say">zajmuję się domem</b>, <b class="say">chcę zostać lekarzem</b>. Learn the verb with its question: <b class="say">czym? kim?</b></div>
<table>
<tr><th>verb</th><th>example</th><th>Greek</th></tr>
<tr><td><b class="say quiet">interesować się</b></td><td><b class="say">Interesuję się muzyką.</b></td><td>ενδιαφέρομαι <b>για</b> τη μουσική</td></tr>
<tr><td><b class="say quiet">zajmować się</b></td><td><b class="say">Czym się zajmujesz?</b></td><td><b>με</b> τι ασχολείσαι;</td></tr>
<tr><td><b class="say quiet">opiekować się</b></td><td><b class="say">Opiekuję się babcią.</b></td><td>φροντίζω <b>τη</b> γιαγιά</td></tr>
<tr><td><b class="say">zostać</b> (become)</td><td><b class="say">Chcę zostać aktorem / aktorką.</b></td><td>θέλω να γίνω ηθοποιός</td></tr>
<tr><td><b class="say">być</b> (as a noun)</td><td><b class="say">Jestem inżynierem.</b></td><td>είμαι μηχανικός</td></tr>
</table>
<div class="callout pl">🇬🇷 Greek uses a preposition, and each verb has its own. Polish has one ending for all of them and no preposition: <s>interesuję się o muzyce</s> is wrong.</div>
<h3>Places: in front, behind, above, under, between</h3>
<table>
<tr><th></th><th>example</th><th>Greek</th></tr>
<tr><td><b class="say quiet">przed</b></td><td><b class="say quiet">przed domem</b></td><td>μπροστά στο σπίτι</td></tr>
<tr><td><b class="say quiet">za</b></td><td><b class="say quiet">za domem</b></td><td>πίσω από το σπίτι</td></tr>
<tr><td><b class="say quiet">nad</b></td><td><b class="say quiet">nad stołem</b></td><td>πάνω από το τραπέζι</td></tr>
<tr><td><b class="say quiet">pod</b></td><td><b class="say quiet">pod stołem</b></td><td>κάτω από το τραπέζι</td></tr>
<tr><td><b class="say quiet">między</b></td><td><b class="say">między bankiem a pocztą</b></td><td>ανάμεσα στην τράπεζα και το ταχυδρομείο</td></tr>
</table>
<p><b class="say">Nad</b> is also "by the water": <b class="say">Mieszkam nad morzem.</b> — <i>I live by the sea.</i> <b class="say">Byliśmy nad jeziorem.</b> — <i>We were at the lake.</i></p>
<h3>It is there, or it's going there?</h3>
<table>
<tr><th>it is there: instrumental</th><th>it's going there: accusative</th></tr>
<tr><td><b class="say">Jesteśmy nad morzem.</b><br>We're at the seaside.</td><td><b class="say">Jedziemy nad morze.</b><br>We're going to the seaside.</td></tr>
<tr><td><b class="say">Kot śpi pod stołem.</b><br>The cat is asleep under the table.</td><td><b class="say">Kot idzie pod stół.</b><br>The cat is going under the table.</td></tr>
</table>
<p>It's the same split as <b class="say">na plaży</b> and <b class="say">na plażę</b>: the preposition stays, the case tells whether something moves.</p>
<div class="callout tip">💡 <b class="say">Czym się zajmujesz?</b> is the usual way to ask what someone does for a living. You answer with <b class="say">Jestem…</b> + instrumental.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> When you <b>call</b> someone, the name changes: <b class="say">Marek</b>, but <b class="say">Marku!</b> <b class="say">Mama</b>, but <b class="say">Mamo!</b> It's the vocative (κλητική), and you have it in Greek too.</div>
<table>
<tr><th>talking about them</th><th>calling them</th><th>pattern</th></tr>
<tr><td><b class="say quiet">mama, Anna</b></td><td><b class="say quiet">Mamo! Anno!</b></td><td>-a → <b>-o</b></td></tr>
<tr><td><b class="say">Kasia, Ania, babcia</b></td><td><b class="say">Kasiu! Aniu! Babciu!</b></td><td>-ia → <b>-iu</b></td></tr>
<tr><td><b class="say quiet">Marek, Tomek</b></td><td><b class="say quiet">Marku! Tomku!</b></td><td>after k → <b>-u</b></td></tr>
<tr><td><b class="say quiet">Piotr, Adam</b></td><td><b class="say">Piotrze! Adamie!</b></td><td>hard consonant → <b>-e</b>, and it softens</td></tr>
<tr><td><b class="say quiet">Tomasz, Andrzej</b></td><td><b class="say">Tomaszu! Andrzeju!</b></td><td>soft consonant → <b>-u</b></td></tr>
<tr><td><b class="say quiet">tata</b></td><td><b class="say quiet">Tato!</b></td><td></td></tr>
</table>
<div class="callout pl">🇬🇷 <i>Ο Γιώργος, <b>Γιώργο!</b> Ο κύριος, <b>κύριε!</b></i> You do it every day. In Greek only masculine names change. In Polish nearly every name does, women's too: <b class="say">Aniu!</b></div>
<h3>With pan, pani</h3>
<table>
<tr><th>to a man</th><th>to a woman</th></tr>
<tr><td><b class="say">Panie Tomku!</b><br>Tomek (polite)</td><td><b class="say">Pani Aniu!</b><br>Ania (polite)</td></tr>
<tr><td><b class="say">Panie doktorze!</b><br>Doctor!</td><td><b class="say">Pani doktor!</b><br>Doctor! (no change)</td></tr>
<tr><td><b class="say">Proszę pana!</b><br>Sir!</td><td><b class="say">Proszę pani!</b><br>Madam!</td></tr>
</table>
<h3>Do people really say it?</h3>
<p>In titles, letters and for close family always: <b class="say">mamo, tato, babciu, panie doktorze</b>. With first names many Poles today just say <b class="say">Marek!</b> in conversation. That's normal, but <b class="say">Marku!</b> sounds warmer. In a letter only the vocative will do: <b class="say">Droga Kasiu!</b> (Dear Kasia), <b class="say">Drogi Marku!</b></p>
<div class="callout tip">⚠️ After a greeting use it as well: <b class="say">Cześć, Aniu!</b> <b class="say">Dzień dobry, panie doktorze!</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Temu</b> — ago. <b class="say">Za</b> — in (the future). <b class="say">Od</b> — for, since (and still). <b class="say">Przez</b> — for (and over). <b class="say">Na</b> — for a planned time.</div>
<table>
<tr><td><b class="say quiet">temu</b></td><td>πριν</td><td><b class="say">Przyjechałem / przyjechałam tydzień temu.</b> — <i>I came a week ago.</i></td></tr>
<tr><td><b class="say quiet">za</b></td><td>σε</td><td><b class="say">Pociąg odjeżdża za pięć minut.</b> — <i>The train leaves in five minutes.</i></td></tr>
<tr><td><b class="say quiet">od</b></td><td>εδώ και</td><td><b class="say">Mieszkam tu od roku.</b> — <i>I've lived here for a year.</i></td></tr>
<tr><td><b class="say quiet">przez</b></td><td>για, επί</td><td><b class="say">Czekałem / czekałam przez godzinę.</b> — <i>I waited for an hour.</i></td></tr>
<tr><td><b class="say quiet">na</b></td><td>για</td><td><b class="say">Jadę do Grecji na tydzień.</b> — <i>I'm going to Greece for a week.</i></td></tr>
</table>
<h3>On a timeline</h3>
<table>
<tr><th>past</th><th>now</th><th>future</th></tr>
<tr><td><b class="say">dwa dni temu</b><br>two days ago</td><td><b class="say">dzisiaj</b><br>today</td><td><b class="say">za dwa dni</b><br>in two days</td></tr>
</table>
<p><b class="say">Temu</b> stands <b>after</b> the time, <b class="say">za</b> before it.</p>
<h3>English "for" is three words</h3>
<table>
<tr><th>still going on: od</th><th>finished: przez</th><th>planned: na</th></tr>
<tr><td><b class="say">Uczę się polskiego od roku.</b><br>I've been learning Polish for a year.</td><td><b class="say">Uczyłem / uczyłam się przez rok.</b><br>I studied for a year.</td><td><b class="say">Jadę na rok.</b><br>I'm going for a year.</td></tr>
</table>
<div class="callout pl">🇬🇷 With <b class="say">od</b> follow your Greek: <i><b>μένω</b> εδώ εδώ και έναν χρόνο</i> is present tense, and so is <b class="say">mieszkam tu od roku</b>. English "I <b>have lived</b>" would mislead you.</div>
<p>The cases: <b class="say">od</b> + genitive (<b class="say">od roku, od dwóch lat</b>), the others + accusative (<b class="say">przez godzinę, za tydzień</b>).</p>
<h3>Months</h3>
<p><b class="say">W</b> + locative: <b class="say">w styczniu</b> (January), <b class="say">w maju</b> (May), <b class="say">w grudniu</b> (December). A season: <b class="say">latem</b> or <b class="say">w lecie</b> (in summer), <b class="say">zimą</b> or <b class="say">w zimie</b> (in winter).</p>
<div class="callout tip">💡 <b class="say">Przez</b> is often left out: <b class="say">Czekałem godzinę.</b> It means the same.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Nikt, nic, nigdy, nigdzie</b> need <b class="say">nie</b> before the verb as well: <b class="say">Nic nie rozumiem</b> — Δεν καταλαβαίνω τίποτα. You may pile up as many as you like.</div>
<table>
<tr><th>some- (-ś)</th><th>no- (ni-)</th><th>Greek</th></tr>
<tr><td><b class="say">ktoś</b><br>someone</td><td><b class="say">nikt</b><br>nobody</td><td>κάποιος, κανένας</td></tr>
<tr><td><b class="say">coś</b><br>something</td><td><b class="say">nic</b><br>nothing</td><td>κάτι, τίποτα</td></tr>
<tr><td><b class="say">kiedyś</b><br>some time</td><td><b class="say">nigdy</b><br>never</td><td>κάποτε, ποτέ</td></tr>
<tr><td><b class="say">gdzieś</b><br>somewhere</td><td><b class="say">nigdzie</b><br>nowhere</td><td>κάπου, πουθενά</td></tr>
<tr><td><b class="say">jakiś</b><br>some, a certain</td><td><b class="say">żaden</b><br>no, not any</td><td>κάποιος, κανένας</td></tr>
</table>
<p>There's a system in it: the question word (<b class="say">kto, co, gdzie</b>) + <b>-ś</b> is "some-", and <b>ni-</b> in front is "no-".</p>
<ul>
<li><b class="say">Nikt nie wie.</b> — <i>Nobody knows.</i></li>
<li><b class="say">Nigdy nie byłem / byłam w Rzymie.</b> — <i>I've never been to Rome.</i></li>
<li><b class="say">Nikt nigdy nic nie mówi.</b> — <i>Nobody ever says anything.</i></li>
</ul>
<div class="callout pl">🇬🇷 Exactly your logic: <i>Κανείς <b>δεν</b> λέει ποτέ τίποτα.</i> English allows only one negative. The one difference: Greek says <i>κανείς</i> in questions too (<i>ήρθε κανείς;</i>), while Polish then needs <b class="say">ktoś</b>: <b class="say">Czy ktoś przyszedł?</b></div>
<h3>They have cases</h3>
<p><b class="say">Nikt</b> and <b class="say">nic</b> change, and after <b class="say">nie</b> you need the genitive:</p>
<table>
<tr><th>subject</th><th>object after nie</th><th>with "with"</th></tr>
<tr><td><b class="say quiet">nikt</b></td><td><b class="say quiet">nikogo</b></td><td><b class="say quiet">z nikim</b></td></tr>
<tr><td><b class="say quiet">nic</b></td><td><b class="say quiet">niczego, nic</b></td><td><b class="say quiet">z niczym</b></td></tr>
</table>
<ul>
<li><b class="say">Nikogo nie znam.</b> — <i>I don't know anyone.</i></li>
<li><b class="say">Z nikim nie rozmawiałem / rozmawiałam.</b> — <i>I didn't talk to anybody.</i></li>
</ul>
<p><b class="say">Żaden</b> agrees like an adjective: <b class="say">Nie mam żadnego problemu.</b> — <i>I have no problem at all.</i></p>
<div class="callout tip">⚠️ <s>Nic rozumiem</s> without <b class="say">nie</b> isn't Polish. <b class="say">Nic <u>nie</u> rozumiem.</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> "Would" is the past form + <b>-by-</b> + the person: <i>chciał + by + m</i> → <b class="say">chciałbym</b> (man), <b class="say">chciałabym</b> (woman) — θα ήθελα.</div>
<table>
<tr><th></th><th>a man</th><th>a woman</th></tr>
<tr><td>ja</td><td><b class="say quiet">chciałbym</b></td><td><b class="say quiet">chciałabym</b></td></tr>
<tr><td>ty</td><td><b class="say quiet">chciałbyś</b></td><td><b class="say quiet">chciałabyś</b></td></tr>
<tr><td>on / ona</td><td><b class="say quiet">chciałby</b></td><td><b class="say quiet">chciałaby</b></td></tr>
</table>
<table>
<tr><th></th><th>with a man</th><th>without</th></tr>
<tr><td>my</td><td><b class="say quiet">chcielibyśmy</b></td><td><b class="say quiet">chciałybyśmy</b></td></tr>
<tr><td>wy</td><td><b class="say quiet">chcielibyście</b></td><td><b class="say quiet">chciałybyście</b></td></tr>
<tr><td>oni / one</td><td><b class="say quiet">chcieliby</b></td><td><b class="say quiet">chciałyby</b></td></tr>
</table>
<div class="callout pl">🇬🇷 Greek does it with <i>θα</i> + past (<i><b>θα</b> ήθελα</i>), Polish with past + <b>by</b>. Both languages say "would" by taking the past and adding a little signal.</div>
<h3>What it's for</h3>
<table>
<tr><th>direct</th><th>polite</th></tr>
<tr><td><b class="say">Chcę kawę.</b><br>I want a coffee.</td><td><b class="say">Chciałbym / chciałabym kawę.</b><br>I'd like a coffee.</td></tr>
<tr><td><b class="say">Możesz mi pomóc?</b><br>Can you help me?</td><td><b class="say">Mógłbyś / mogłabyś mi pomóc?</b><br>Could you help me?</td></tr>
</table>
<ul>
<li>advice: <b class="say">Powinieneś odpocząć.</b> (to a man), <b class="say">Powinnaś odpocząć.</b> (to a woman) — <i>You should rest.</i></li>
<li><b class="say">Na twoim miejscu poszedłbym / poszłabym do lekarza.</b> — <i>If I were you, I'd see a doctor.</i></li>
</ul>
<h3>If I had…: gdyby</h3>
<p>In an imagined "if", <b>-by-</b> moves to the word "if" and takes the person along: <i>gdy + by + m</i>. The other half has it on the verb:</p>
<table>
<tr><td><b class="say">Gdybym miał czas, pojechałbym do Grecji.</b></td><td>If I had time, I'd go to Greece. (man)</td></tr>
<tr><td><b class="say">Gdybym miała czas, pojechałabym do Grecji.</b></td><td>the same (woman)</td></tr>
</table>
<table>
<tr><th>real: jeśli</th><th>imagined: gdyby</th></tr>
<tr><td><b class="say">Jeśli będę miał czas, przyjdę.</b><br>Αν έχω χρόνο, θα έρθω.</td><td><b class="say">Gdybym miał czas, przyszedłbym.</b><br>Αν είχα χρόνο, θα ερχόμουν.</td></tr>
</table>
<div class="callout tip">⚠️ In Greek <i>θα</i> stands only in the second half. In Polish <b>by</b> is in <b>both</b>: <b class="say">gdy<u>bym</u> miał…, pojechał<u>bym</u>…</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Że</b> reports a fact (ότι), <b class="say">żeby</b> expresses a wish or a purpose (να, για να), <b class="say">który</b> is "who, which" (ο οποίος, που). All three need a <b>comma</b> in front.</div>
<table>
<tr><th>że: it is so</th><th>żeby: I want it so</th></tr>
<tr><td><b class="say">Wiem, że przyszedłeś.</b><br>I know that you came.</td><td><b class="say">Chcę, żebyś przyszedł.</b><br>I want you to come.</td></tr>
<tr><td><b class="say">Mówi, że dzwoni.</b><br>He says he's calling.</td><td><b class="say">Powiedz mu, żeby zadzwonił.</b><br>Tell him to call.</td></tr>
</table>
<h3>How żeby works</h3>
<p>It takes the person endings, and the verb after it looks like the <b>past</b>, although the meaning is future:</p>
<table>
<tr><td><b class="say quiet">żebym</b></td><td><b class="say">Chce, żebym przyszedł / przyszła.</b></td><td>He wants me to come.</td></tr>
<tr><td><b class="say quiet">żebyś</b></td><td><b class="say">Chcę, żebyś przyszedł / przyszła.</b></td><td>I want you to come.</td></tr>
<tr><td><b class="say quiet">żeby</b></td><td><b class="say">Chcę, żeby przyszedł.</b></td><td>I want him to come.</td></tr>
<tr><td><b class="say quiet">żebyśmy</b></td><td><b class="say">Chce, żebyśmy przyszli.</b></td><td>He wants us to come.</td></tr>
<tr><td><b class="say quiet">żebyście</b></td><td><b class="say">Chcę, żebyście przyszli.</b></td><td>I want you all to come.</td></tr>
</table>
<div class="callout pl">🇬🇷 <i>Θέλω <b>να</b> έρθεις</i> → <b class="say">Chcę, <u>żebyś</u> przyszedł</b>. In Greek the person is in the verb (έρθ<b>εις</b>), in Polish in the little word (żeby<b>ś</b>).</div>
<table>
<tr><th>one person: infinitive</th><th>two people: żeby</th></tr>
<tr><td><b class="say">Chcę spać.</b><br>I want to sleep.</td><td><b class="say">Chcę, żebyś spał / spała.</b><br>I want you to sleep.</td></tr>
</table>
<p>For a purpose with one person you say <b class="say">żeby</b> + infinitive: <b class="say">Uczę się, żeby rozumieć.</b> — <i>I study in order to understand.</i></p>
<h3>Który</h3>
<p>It takes its gender from the noun in front, and its case from its own sentence:</p>
<ul>
<li><b class="say">To jest kobieta, która mieszka obok.</b> — <i>This is the woman who lives next door.</i></li>
<li><b class="say">Książka, którą czytam, jest świetna.</b> — <i>The book I'm reading is great.</i></li>
<li><b class="say">Pan, który mi pomógł.</b> — <i>The man who helped me.</i></li>
</ul>
<div class="callout pl">🇬🇷 Greek <i>που</i> never changes, but <i>ο οποίος, την οποία</i> does. <b class="say">Który</b> works like the second one, only everybody uses it every day.</div>
<div class="callout tip">⚠️ The comma isn't optional in Polish: <b class="say">Wiem<u>,</u> że…</b>, <b class="say">kobieta<u>,</u> która…</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Jest zamknięty</b> — it's closed (a state). <b class="say">Został zbudowany</b> — it was built (an event). And when nobody is named, <b class="say">zbudowano</b> or <b class="say">mówi się</b>.</div>
<table>
<tr><th>state: być</th><th>event: zostać</th></tr>
<tr><td><b class="say">Sklep jest zamknięty.</b><br>The shop is closed.</td><td><b class="say">Sklep został zamknięty.</b><br>The shop was closed down.</td></tr>
<tr><td><b class="say">List jest napisany.</b><br>The letter is (already) written.</td><td><b class="say">List został napisany wczoraj.</b><br>The letter was written yesterday.</td></tr>
</table>
<div class="callout pl">🇬🇷 <i>Είναι κλειστό</i> and <i>έκλεισε</i>: Greek separates them too. For the event Greek has an ending of its own (<i>χτίσ<b>τηκε</b></i>), Polish needs <b class="say">został</b> + participle.</div>
<h3>The participle</h3>
<p>It comes from the verb and agrees like an adjective:</p>
<table>
<tr><td>verbs in -ać</td><td><b>-any</b></td><td><b class="say">napisać</b> → <b class="say">napisany, napisana, napisane</b></td></tr>
<tr><td>verbs in -ić, -yć</td><td><b>-ony</b></td><td><b class="say">zrobić</b> → <b class="say">zrobiony, zrobiona, zrobione</b></td></tr>
<tr><td>some short ones</td><td><b>-ty</b></td><td><b class="say">zamknąć</b> → <b class="say">zamknięty</b>, <b class="say">otworzyć</b> → <b class="say">otwarty</b></td></tr>
</table>
<p>"By" is <b class="say">przez</b> + accusative: <b class="say">Książka została napisana przez Miłosza.</b> — <i>The book was written by Miłosz.</i></p>
<h3>Nobody named: -no, -to</h3>
<p>Swap the ending for <b>-no</b> or <b>-to</b>, and you get "they did it, it was done". It never changes, and it's always past:</p>
<table>
<tr><td><b class="say">Zbudowano most.</b></td><td>A bridge was built.</td></tr>
<tr><td><b class="say">Zamknięto drogę.</b></td><td>The road was closed.</td></tr>
<tr><td><b class="say">Zrobiono wszystko.</b></td><td>Everything was done.</td></tr>
</table>
<p>The object stays in the accusative (<b class="say">drogę</b>), because it is still an object: "(they) closed the road".</p>
<h3>In general: się</h3>
<p><b class="say">Mówi się, że…</b> — <i>People say that…</i> (<i>λέγεται ότι</i>) <b class="say">Tu się nie pali.</b> — <i>No smoking here.</i></p>
<div class="callout tip">💡 In conversation Poles avoid the passive. They say "they": <b class="say">Zbudowali nowy most.</b> — <i>They've built a new bridge.</i> Greeks do exactly the same.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Any verb can become a <b>noun</b> in <b>-nie</b> or <b>-cie</b>: <b class="say">czytać</b> → <b class="say">czytanie</b> — reading, το διάβασμα. All of them are neuter.</div>
<table>
<tr><th>verb in</th><th>noun</th><th>examples</th></tr>
<tr><td>-ać</td><td><b>-anie</b></td><td><b class="say">czytać</b> → <b class="say">czytanie</b>, <b class="say">pływać</b> → <b class="say">pływanie</b></td></tr>
<tr><td>-ić, -yć, -eć</td><td><b>-enie</b></td><td><b class="say">palić</b> → <b class="say">palenie</b>, <b class="say">uczyć</b> → <b class="say">uczenie</b></td></tr>
<tr><td>short verbs</td><td><b>-cie</b></td><td><b class="say">pić</b> → <b class="say">picie</b>, <b class="say">żyć</b> → <b class="say">życie</b>, <b class="say">myć</b> → <b class="say">mycie</b></td></tr>
</table>
<div class="callout pl">🇬🇷 Greek has several endings for this (<i>διάβα<b>σμα</b>, κάπνι<b>σμα</b>, κολύ<b>μπι</b></i>), and you have to know the word. In Polish you can build it from every verb, so if you know <b class="say">gotować</b>, you know <b class="say">gotowanie</b> (<i>μαγείρεμα</i>).</div>
<h3>They have cases like any noun</h3>
<table>
<tr><th>case</th><th>form</th><th>example</th></tr>
<tr><td>basic form</td><td><b class="say quiet">czytanie</b></td><td><b class="say">Czytanie to moje hobby.</b> — <i>Reading is my hobby.</i></td></tr>
<tr><td>genitive</td><td><b class="say quiet">czytania</b></td><td><b class="say">Nie lubię czytania.</b> — <i>I don't like reading.</i></td></tr>
<tr><td>instrumental</td><td><b class="say quiet">czytaniem</b></td><td><b class="say">Interesuję się gotowaniem.</b> — <i>I'm interested in cooking.</i></td></tr>
<tr><td>locative</td><td><b class="say quiet">czytaniu</b></td><td><b class="say">Po czytaniu idę spać.</b> — <i>After reading I go to sleep.</i></td></tr>
</table>
<h3>Noun or infinitive?</h3>
<table>
<tr><th>the activity as a thing: noun</th><th>what you do, want, like: infinitive</th></tr>
<tr><td><b class="say">Palenie szkodzi zdrowiu.</b><br>Smoking is bad for your health.</td><td><b class="say">Nie chcę palić.</b><br>I don't want to smoke.</td></tr>
<tr><td><b class="say">Lubię to gotowanie.</b><br>I like this cooking (this food, this style).</td><td><b class="say">Lubię gotować.</b><br>I like cooking.</td></tr>
</table>
<div class="callout en">🇬🇧 English "-ing" is both. "I like cooking" is <b class="say">lubię gotować</b>, with the infinitive. "Cooking is fun" can be <b class="say">gotowanie</b>.</div>
<h3>Very useful: do + noun</h3>
<p><b class="say">coś do picia</b> — <i>something to drink</i>, <b class="say">coś do jedzenia</b> — <i>something to eat</i>, <b class="say">nic do zrobienia</b> — <i>nothing to do</i>.</p>
<div class="callout pl">🇬🇷 <i>Κάτι <b>να πιω</b></i> → <b class="say">coś <u>do picia</u></b>. Where Greek has <i>να</i> after "something, nothing", Polish has <b class="say">do</b> + this noun.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b>-ąc</b> is "while doing" and never changes (διαβάζοντας): <b class="say">czytając</b>. <b>-ący</b> is "who is doing" and agrees like an adjective: <b class="say">czytający, czytająca</b>.</div>
<p>Both start from "they": <b class="say">czytają</b> → <b class="say">czytając, czytający</b> · <b class="say">mówią</b> → <b class="say">mówiąc, mówiący</b> · <b class="say">idą</b> → <b class="say">idąc, idący</b>.</p>
<table>
<tr><th>-ąc: while doing, by doing</th><th>-ący: who does</th></tr>
<tr><td><b class="say">Czytając, piję kawę.</b><br>While reading, I drink coffee.</td><td><b class="say">czytający człowiek</b><br>a person who is reading</td></tr>
<tr><td><b class="say">Idąc do pracy, słucham muzyki.</b><br>On my way to work I listen to music.</td><td><b class="say">ludzie idący do pracy</b><br>people going to work</td></tr>
<tr><td><b class="say">Uczę się, słuchając.</b><br>I learn by listening.</td><td><b class="say">płacząca dziewczynka</b><br>a crying girl</td></tr>
</table>
<div class="callout pl">🇬🇷 <b>-ąc</b> is your <b>-οντας</b>: <i>διαβάζ<b>οντας</b></i>, <b class="say">czytaj<u>ąc</u></b>. For <b>-ący</b> modern Greek uses <i>που</i>: <i>άνθρωποι <b>που</b> δουλεύουν</i> = <b class="say">ludzie pracujący</b>. In words like <i>ο εργαζόμενος</i> you still have the old form.</div>
<h3>One and the same person</h3>
<p>With <b>-ąc</b> both actions belong to the same person:</p>
<table>
<tr><th>right</th><th>wrong</th></tr>
<tr><td><b class="say">Wracając do domu, spotkałem Anię.</b><br>On my way home I met Ania.</td><td><s>Wracając do domu, padał deszcz.</s><br>(the rain was going home!)</td></tr>
<tr><td><b class="say">Kiedy wracałem do domu, padał deszcz.</b><br>When I was going home, it was raining.</td><td></td></tr>
</table>
<p>You know the same rule, and the same mistake, from Greek.</p>
<h3>After it was done</h3>
<p>From perfective verbs there's a form in <b>-wszy, -łszy</b>: <b class="say">Zjadłszy obiad, wyszedł.</b> — <i>Having eaten lunch, he went out.</i> It's only for books. In conversation people say <b class="say">Po obiedzie wyszedł</b> or <b class="say">Zjadł obiad i wyszedł.</b></p>
<div class="callout tip">💡 Many ordinary words are forms in -ący: <b class="say">następujący</b> (following), <b class="say">gorący</b> (hot), <b class="say">obecny, bieżący</b> (current), <b class="say">interesujący</b> (interesting).</div>
<div class="callout tip">⚠️ Always a comma with <b>-ąc</b>: <b class="say">Czytając<u>,</u> piję kawę.</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> When you report what someone said, the <b>tense stays as it was</b>, as in Greek: <b class="say">Powiedziała, że <u>jest</u> zmęczona</b> — Είπε ότι <b>είναι</b> κουρασμένη.</div>
<table>
<tr><th>what was said</th><th>how you report it</th><th>link</th></tr>
<tr><td><b class="say">„Jestem zmęczona.”</b></td><td><b class="say">Powiedziała, że jest zmęczona.</b></td><td>że = ότι</td></tr>
<tr><td><b class="say">„Przyjdę.”</b></td><td><b class="say">Powiedział, że przyjdzie.</b></td><td>że = ότι</td></tr>
<tr><td><b class="say">„Mówisz po polsku?”</b></td><td><b class="say">Zapytał, czy mówię po polsku.</b></td><td>czy = αν</td></tr>
<tr><td><b class="say">„Gdzie mieszkasz?”</b></td><td><b class="say">Zapytała, gdzie mieszkam.</b></td><td>the question word stays</td></tr>
<tr><td><b class="say">„Zadzwoń!”</b></td><td><b class="say">Poprosiła, żebym zadzwonił / zadzwoniła.</b></td><td>żeby = να</td></tr>
</table>
<p>Only the <b>person</b> changes: <b class="say">jestem</b> → <b class="say">jest</b>, <b class="say">przyjdę</b> → <b class="say">przyjdzie</b>.</p>
<div class="callout en">🇬🇧 English moves everything back: "She said she <b>was</b> tired, he <b>would</b> come". Forget that here. In Polish <b class="say">powiedziała, że <u>była</u> zmęczona</b> means that she was tired <b>earlier</b>.</div>
<div class="callout pl">🇬🇷 You can translate straight from Greek, word by word: <i>ρώτησε <b>αν</b> έχω χρόνο</i> → <b class="say">zapytał, <u>czy</u> mam czas</b>.</div>
<h3>Αν is two words in Polish</h3>
<table>
<tr><th>whether: czy</th><th>condition: jeśli</th></tr>
<tr><td><b class="say">Nie wiem, czy przyjdzie.</b><br>I don't know if he'll come.</td><td><b class="say">Jeśli przyjdzie, zadzwonię.</b><br>If he comes, I'll call.</td></tr>
<tr><td><i>Δεν ξέρω <b>αν</b> θα έρθει.</i></td><td><i><b>Αν</b> έρθει, θα πάρω τηλέφωνο.</i></td></tr>
</table>
<p>The test: can you say "whether"? Then <b class="say">czy</b>.</p>
<div class="callout tip">⚠️ <s>Nie wiem, jeśli przyjdzie</s> is the typical mistake of both Greeks and English speakers. After <b class="say">nie wiem, zapytaj, ciekawe</b> it's always <b class="say">czy</b>.</div>
<div class="callout tip">💡 To ask and to ask <b>for</b> are different verbs: <b class="say">zapytać</b> (ρωτάω) + <b class="say">czy</b>, <b class="say">poprosić</b> (ζητάω, παρακαλώ) + <b class="say">żeby</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> A prefix gives <b class="say">iść</b> and <b class="say">jechać</b> a <b>direction</b>: <b>przy-</b> arrive, <b>wy-</b> go out, <b>w-</b> go in, <b>prze-</b> cross. Learn the prefixes, and you know two verbs for each.</div>
<table>
<tr><th>prefix</th><th>idea</th><th>on foot</th><th>by vehicle</th><th>Greek</th></tr>
<tr><td><b>przy-</b></td><td>arrive</td><td><b class="say quiet">przyjść</b></td><td><b class="say quiet">przyjechać</b></td><td>έρχομαι, φτάνω</td></tr>
<tr><td><b>wy-</b></td><td>out</td><td><b class="say quiet">wyjść</b></td><td><b class="say quiet">wyjechać</b></td><td>βγαίνω, φεύγω</td></tr>
<tr><td><b>w-, wej-</b></td><td>in</td><td><b class="say quiet">wejść</b></td><td><b class="say quiet">wjechać</b></td><td>μπαίνω</td></tr>
<tr><td><b>prze-</b></td><td>across, through</td><td><b class="say quiet">przejść</b></td><td><b class="say quiet">przejechać</b></td><td>περνάω</td></tr>
<tr><td><b>do-</b></td><td>as far as</td><td><b class="say quiet">dojść</b></td><td><b class="say quiet">dojechać</b></td><td>φτάνω μέχρι</td></tr>
<tr><td><b>od-</b></td><td>away</td><td><b class="say quiet">odejść</b></td><td><b class="say quiet">odjechać</b></td><td>φεύγω</td></tr>
<tr><td><b>z-, zej-</b></td><td>down</td><td><b class="say quiet">zejść</b></td><td><b class="say quiet">zjechać</b></td><td>κατεβαίνω</td></tr>
</table>
<div class="callout pl">🇬🇷 Greek uses a different verb for each direction. Polish keeps one verb and changes the front, like Greek <i><b>εισ</b>έρχομαι, <b>εξ</b>έρχομαι, <b>δι</b>έρχομαι</i> in formal language. That's exactly the idea.</div>
<h3>Conjugated like iść</h3>
<p><b class="say">Przyjść</b> goes like <b class="say">iść</b>: <b class="say">przyjdę, przyjdziesz, przyjdzie</b>. The past follows <b class="say">szedł, szła</b>: <b class="say">przyszedł, przyszła, przyszli</b>. These verbs are <b>perfective</b>, so <b class="say">przyjdę</b> is "I <b>will</b> come".</p>
<h3>The other half of the pair</h3>
<p>For "usually" and "right now" you need the partner in <b>-chodzić</b> or <b>-jeżdżać</b>:</p>
<table>
<tr><th>once, or in the future</th><th>regularly, or now</th></tr>
<tr><td><b class="say">Przyjdę o piątej.</b><br>I'll come at five.</td><td><b class="say">Zawsze przychodzę o piątej.</b><br>I always come at five.</td></tr>
<tr><td><b class="say">Wyjechał wczoraj.</b><br>He left yesterday.</td><td><b class="say">Pociąg odjeżdża o szóstej.</b><br>The train leaves at six.</td></tr>
<tr><td><b class="say">Wejdź!</b><br>Come in! (this once)</td><td><b class="say">Nie wchodź!</b><br>Don't come in!</td></tr>
</table>
<h3>With a preposition</h3>
<p>The preposition often repeats the prefix: <b class="say">wejść <u>do</u> domu</b> (go into the house), <b class="say">wyjść <u>z</u> domu</b> (go out of the house), <b class="say">przejść <u>przez</u> ulicę</b> (cross the street), <b class="say">dojść <u>do</u> dworca</b> (get to the station).</p>
<div class="callout tip">⚠️ <b class="say">Wyjść</b> and <b class="say">wyjechać</b> aren't the same. <b class="say">Wyszedł</b> — he went out (he's round the corner). <b class="say">Wyjechał</b> — he left (he's in another town).</div>`,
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
<div class="callout tip">📌 <b>In short:</b> "First, second, third" are adjectives: <b class="say">pierwszy, drugi, trzeci</b>. In dates day and month are both in the <b>genitive</b>: <b class="say">piątego maja</b> — "of the fifth of May".</div>
<table>
<tr><td>1</td><td><b class="say quiet">pierwszy</b></td><td>11</td><td><b class="say quiet">jedenasty</b></td></tr>
<tr><td>2</td><td><b class="say quiet">drugi</b></td><td>12</td><td><b class="say quiet">dwunasty</b></td></tr>
<tr><td>3</td><td><b class="say quiet">trzeci</b></td><td>13</td><td><b class="say quiet">trzynasty</b></td></tr>
<tr><td>4</td><td><b class="say quiet">czwarty</b></td><td>20</td><td><b class="say quiet">dwudziesty</b></td></tr>
<tr><td>5</td><td><b class="say quiet">piąty</b></td><td>21</td><td><b class="say">dwudziesty pierwszy</b></td></tr>
<tr><td>6</td><td><b class="say quiet">szósty</b></td><td>30</td><td><b class="say quiet">trzydziesty</b></td></tr>
<tr><td>7</td><td><b class="say quiet">siódmy</b></td><td>40</td><td><b class="say quiet">czterdziesty</b></td></tr>
<tr><td>8</td><td><b class="say quiet">ósmy</b></td><td>100</td><td><b class="say quiet">setny</b></td></tr>
<tr><td>9</td><td><b class="say quiet">dziewiąty</b></td><td></td><td></td></tr>
<tr><td>10</td><td><b class="say quiet">dziesiąty</b></td><td></td><td></td></tr>
</table>
<p>They agree like <b class="say">dobry</b>: <b class="say">drugi dom, druga ulica, drugie piętro</b>. In 21, 32 and so on <b>both</b> parts change: <b class="say">dwudziesta pierwsza ulica</b>.</p>
<h3>Two ways to say a date</h3>
<table>
<tr><th>what's the date?</th><th>on what date?</th></tr>
<tr><td><b class="say">Którego dzisiaj jest?</b></td><td><b class="say">Kiedy? Którego?</b></td></tr>
<tr><td><b class="say">Dzisiaj jest piąty maja.</b><br>Today is the fifth of May.</td><td><b class="say">Urodziłem / urodziłam się piątego maja.</b><br>I was born on the fifth of May.</td></tr>
</table>
<p>On the left the day is the subject, <b class="say">piąty</b>. On the right it answers "when?", and the genitive <b class="say">piątego</b> does the job of "on". There is no preposition.</p>
<div class="callout pl">🇬🇷 Greek counts with plain numbers, <i>στις πέντε Μαΐου</i>, except for the first: <i><b>πρώτη</b> Μαΐου</i>. In Polish every day of the month works like that first one. The month is in the genitive in both languages: <i>Μαΐ<b>ου</b></i>, <b class="say">maj<u>a</u></b>.</div>
<h3>The months, as you need them in a date</h3>
<table>
<tr><td><b class="say quiet">stycznia</b></td><td>January</td><td><b class="say quiet">lipca</b></td><td>July</td></tr>
<tr><td><b class="say quiet">lutego</b></td><td>February</td><td><b class="say quiet">sierpnia</b></td><td>August</td></tr>
<tr><td><b class="say quiet">marca</b></td><td>March</td><td><b class="say quiet">września</b></td><td>September</td></tr>
<tr><td><b class="say quiet">kwietnia</b></td><td>April</td><td><b class="say quiet">października</b></td><td>October</td></tr>
<tr><td><b class="say quiet">maja</b></td><td>May</td><td><b class="say quiet">listopada</b></td><td>November</td></tr>
<tr><td><b class="say quiet">czerwca</b></td><td>June</td><td><b class="say quiet">grudnia</b></td><td>December</td></tr>
</table>
<div class="callout tip">⚠️ "In May" without a day is another case: <b class="say">w maju</b>. With a day: <b class="say">piątego maja</b>. Never <s>w piątego maja</s>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> For <b>men</b> the numbers are different: <b class="say">dwa domy, dwie kobiety</b>, but <b class="say">dwóch mężczyzn</b>. For children and mixed couples there is a third set: <b class="say">dwoje dzieci</b>.</div>
<table>
<tr><th></th><th>things</th><th>women</th><th>men</th><th>children, mixed</th></tr>
<tr><td>2</td><td><b class="say quiet">dwa domy</b></td><td><b class="say quiet">dwie kobiety</b></td><td><b class="say quiet">dwóch mężczyzn</b></td><td><b class="say quiet">dwoje dzieci</b></td></tr>
<tr><td>3</td><td><b class="say quiet">trzy domy</b></td><td><b class="say quiet">trzy kobiety</b></td><td><b class="say quiet">trzech mężczyzn</b></td><td><b class="say quiet">troje dzieci</b></td></tr>
<tr><td>4</td><td><b class="say quiet">cztery domy</b></td><td><b class="say quiet">cztery kobiety</b></td><td><b class="say quiet">czterech mężczyzn</b></td><td><b class="say quiet">czworo dzieci</b></td></tr>
<tr><td>5</td><td><b class="say quiet">pięć domów</b></td><td><b class="say quiet">pięć kobiet</b></td><td><b class="say quiet">pięciu mężczyzn</b></td><td><b class="say quiet">pięcioro dzieci</b></td></tr>
</table>
<h3>Men</h3>
<p>The number ends in <b>-ch</b> (2, 3, 4) or <b>-u</b> (from 5), and the noun is in the genitive plural, already from two on: <b class="say">dwóch braci, trzech kolegów, pięciu studentów</b>.</p>
<p>The verb then stands in the singular, neuter in the past, as if it were "a number of men":</p>
<table>
<tr><th>women, things 2–4</th><th>men; and everything from 5</th></tr>
<tr><td><b class="say">Przyszły dwie kobiety.</b><br>Two women came.</td><td><b class="say">Przyszło dwóch mężczyzn.</b><br>Two men came.</td></tr>
<tr><td><b class="say">Były trzy domy.</b><br>There were three houses.</td><td><b class="say">Było pięć domów.</b><br>There were five houses.</td></tr>
</table>
<div class="callout pl">🇬🇷 Greek changes only 1, 3 and 4 (<i>τρεις, τρία</i>), and the verb is always plural. So this is truly new. But notice how often you have met the idea "is there a man in it?": <b class="say">oni</b> and <b class="say">one</b>, <b class="say">byli</b> and <b class="say">były</b>, <b class="say">nowi</b> and <b class="say">nowe</b>. It's the same line every time.</div>
<h3>The way out</h3>
<p>Most Poles say <b class="say">dwójka, trójka, czwórka</b> + genitive for children and groups in conversation: <b class="say">Mam dwójkę dzieci.</b> — <i>I have two children.</i> It's correct, easy, and works for everybody.</p>
<div class="callout tip">💡 Start with what you need most: <b class="say">dwoje dzieci</b> if you have children, <b class="say">dwóch braci</b> if you have brothers, <b class="say">dwie siostry</b> if you have sisters. Learn your own family first.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Chociaż</b> + sentence, <b class="say">mimo</b> + noun: although, despite. <b class="say">Jeśli</b> is a real "if", <b class="say">gdyby</b> an imagined one, <b class="say">chyba że</b> is "unless".</div>
<table>
<tr><th></th><th>link</th><th>example</th></tr>
<tr><td>contrast</td><td><b class="say quiet">chociaż, choć</b></td><td><b class="say">Chociaż padało, poszliśmy na spacer.</b> — <i>Although it was raining, we went for a walk.</i></td></tr>
<tr><td></td><td><b class="say quiet">mimo że</b></td><td><b class="say">Mimo że był zmęczony, pracował dalej.</b> — <i>Even though he was tired, he went on working.</i></td></tr>
<tr><td></td><td><b class="say">mimo</b> + genitive</td><td><b class="say">Mimo deszczu poszliśmy na spacer.</b> — <i>Despite the rain we went for a walk.</i></td></tr>
<tr><td>condition</td><td><b class="say quiet">jeśli, jeżeli</b></td><td><b class="say">Jeśli będzie ładnie, pojedziemy nad jezioro.</b> — <i>If it's nice, we'll go to the lake.</i></td></tr>
<tr><td></td><td><b class="say quiet">chyba że</b></td><td><b class="say">Przyjdę, chyba że będę chory / chora.</b> — <i>I'll come, unless I'm ill.</i></td></tr>
<tr><td>cause</td><td><b class="say quiet">bo, ponieważ</b></td><td><b class="say">Zostaję, bo pada.</b> — <i>I'm staying because it's raining.</i></td></tr>
<tr><td>result</td><td><b class="say quiet">więc, dlatego</b></td><td><b class="say">Pada, więc zostaję.</b> — <i>It's raining, so I'm staying.</i></td></tr>
</table>
<div class="callout pl">🇬🇷 <i>Αν και</i> is <b class="say">chociaż</b>, <i>παρά</i> + noun is <b class="say">mimo</b> + genitive, <i>εκτός αν</i> is <b class="say">chyba że</b>, <i>γι' αυτό</i> is <b class="say">dlatego</b>. The logic is the same, only the words are new.</div>
<h3>If: which tense?</h3>
<table>
<tr><th>Greek</th><th>Polish</th><th>English</th></tr>
<tr><td><i><b>Αν έρθεις</b>, θα χαρώ.</i></td><td><b class="say">Jeśli przyjdziesz, ucieszę się.</b></td><td>If you come, I'll be glad.</td></tr>
</table>
<p>Greek uses the "once" form without θα. Polish uses the perfective future, <b class="say">przyjdziesz</b>. English has a present here, and that's the one to forget.</p>
<h3>Jeśli or gdyby?</h3>
<table>
<tr><th>real: jeśli + future</th><th>imagined: gdyby + past</th></tr>
<tr><td><b class="say">Jeśli będę miał czas, zadzwonię.</b><br>If I have time, I'll call.</td><td><b class="say">Gdybym miał czas, zadzwoniłbym.</b><br>If I had time, I'd call.</td></tr>
</table>
<h3>Bo or ponieważ?</h3>
<p><b class="say">Bo</b> is for conversation and can't open a sentence. <b class="say">Ponieważ</b> is a bit more formal and can: <b class="say">Ponieważ padało, zostaliśmy w domu.</b></p>
<div class="callout tip">⚠️ Don't use <b class="say">chociaż</b> and <b class="say">ale</b> together: <s>Chociaż padało, ale poszliśmy</s>. One of the two is enough. And every one of these links has a comma.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Swój</b> means "one's own", and it always points back to the <b>subject</b>: <b class="say">Marek kocha swoją żonę</b> — his own wife. <b class="say">Jego żonę</b> would be another man's.</div>
<table>
<tr><th>swój: the subject's own</th><th>jego, jej, ich: somebody else's</th></tr>
<tr><td><b class="say">Marek kocha swoją żonę.</b><br>Marek loves his (own) wife.</td><td><b class="say">Marek kocha jego żonę.</b><br>Marek loves his (another man's) wife.</td></tr>
<tr><td><b class="say">Ania sprzedała swój samochód.</b><br>Ania sold her (own) car.</td><td><b class="say">Ania sprzedała jej samochód.</b><br>Ania sold her (friend's) car.</td></tr>
</table>
<div class="callout pl">🇬🇷 <i>Ο Μάρεκ αγαπάει τη γυναίκα <b>του</b></i> can mean both, and only the situation tells. Polish makes you choose. If Greek could add <i>τη <b>δική</b> του</i>, it's <b class="say">swój</b>.</div>
<h3>It changes like mój</h3>
<p><b class="say">swój pies, swoja siostra, swoje dziecko</b> · object: <b class="say">swojego psa, swoją siostrę, swoje dziecko</b>. With <b class="say">ja</b> and <b class="say">ty</b> you may say either: <b class="say">Mam swój pokój</b> = <b class="say">Mam mój pokój</b>.</p>
<div class="callout tip">⚠️ It can't be part of the subject, because it has nothing to point back to: <s>Swój brat mieszka w Krakowie</s> → <b class="say">Mój / jego brat mieszka w Krakowie.</b></div>
<h3>Siebie: oneself</h3>
<table>
<tr><th>case</th><th>form</th><th>example</th></tr>
<tr><td>object</td><td><b class="say quiet">siebie, się</b></td><td><b class="say">Widzę siebie w lustrze.</b> — <i>I see myself in the mirror.</i></td></tr>
<tr><td>for, to</td><td><b class="say quiet">sobie</b></td><td><b class="say">Kupiłem / kupiłam sobie telefon.</b> — <i>I bought myself a phone.</i></td></tr>
<tr><td>with</td><td><b class="say quiet">ze sobą</b></td><td><b class="say">Weź to ze sobą.</b> — <i>Take it with you.</i></td></tr>
<tr><td>about</td><td><b class="say quiet">o sobie</b></td><td><b class="say">Opowiedz o sobie.</b> — <i>Tell me about yourself.</i></td></tr>
</table>
<p>It is the same for every person: <b class="say">ja kupuję sobie, ty kupujesz sobie, oni kupują sobie</b>. Greek says <i>ο εαυτός <b>μου</b>, <b>σου</b></i>, Polish leaves the person out.</p>
<h3>Each other</h3>
<p>The same words also mean "one another": <b class="say">Rozmawiamy ze sobą.</b> — <i>We talk to each other.</i> <b class="say">Lubią się.</b> — <i>They like each other.</i> <b class="say">Pomagamy sobie.</b> — <i>We help each other.</i></p>
<div class="callout tip">💡 The little <b class="say">sobie</b> also makes things sound relaxed: <b class="say">Siedzę sobie i czytam.</b> — <i>I'm just sitting here reading.</i></div>`,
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
<div class="callout tip">📌 <b>In short:</b> A formal letter has fixed parts: <b class="say">Szanowna Pani</b> / <b class="say">Szanowny Panie</b> to open, <b class="say">Uprzejmie proszę o…</b> to ask, <b class="say">Z poważaniem</b> to close.</div>
<table>
<tr><th>part</th><th>formal</th><th>to someone you know</th></tr>
<tr><td>to a woman</td><td><b class="say quiet">Szanowna Pani,</b></td><td><b class="say">Droga Aniu, Cześć, Aniu!</b></td></tr>
<tr><td>to a man</td><td><b class="say quiet">Szanowny Panie,</b></td><td><b class="say">Drogi Marku, Cześć, Marku!</b></td></tr>
<tr><td>to a company</td><td><b class="say quiet">Szanowni Państwo,</b></td><td></td></tr>
<tr><td>closing</td><td><b class="say quiet">Z poważaniem</b></td><td><b class="say">Pozdrawiam, Uściski</b></td></tr>
<tr><td>very formal closing</td><td><b class="say">Z wyrazami szacunku</b></td><td></td></tr>
</table>
<div class="callout pl">🇬🇷 <i>Αξιότιμε κύριε</i> is <b class="say">Szanowny Panie</b>, <i>Με εκτίμηση</i> is <b class="say">Z poważaniem</b>, <i>Ευχαριστώ εκ των προτέρων</i> is <b class="say">Z góry dziękuję</b>. Even the capital letter is the same: Greek <i>Σας</i>, Polish <b class="say">Pan, Pani, Państwa</b>.</div>
<h3>Sentences you can copy</h3>
<table>
<tr><td><b class="say">Zwracam się z prośbą o informację.</b></td><td>I am writing to ask for information.</td></tr>
<tr><td><b class="say">Uprzejmie proszę o odpowiedź.</b></td><td>I would be grateful for a reply.</td></tr>
<tr><td><b class="say">W załączniku przesyłam dokumenty.</b></td><td>Please find the documents attached.</td></tr>
<tr><td><b class="say">Z góry dziękuję za pomoc.</b></td><td>Thank you in advance for your help.</td></tr>
<tr><td><b class="say">W razie pytań proszę o kontakt.</b></td><td>If you have any questions, please contact me.</td></tr>
</table>
<p>Notice <b class="say">proszę</b> <b>o</b> + accusative: <b class="say">o informację, o odpowiedź, o kontakt</b>.</p>
<h3>Asking politely</h3>
<table>
<tr><th>to a friend</th><th>to a stranger</th></tr>
<tr><td><b class="say">Możesz mi pomóc?</b></td><td><b class="say">Czy mógłby Pan mi pomóc?</b><br>to a man</td></tr>
<tr><td><b class="say">Wyślij mi dokumenty.</b></td><td><b class="say">Czy mogłaby Pani wysłać mi dokumenty?</b><br>to a woman</td></tr>
<tr><td><b class="say">Napisz, proszę.</b></td><td><b class="say">Czy mogliby Państwo napisać?</b><br>to a company</td></tr>
</table>
<p>The pattern: <b class="say">czy</b> + "could" + <b class="say">Pan / Pani / Państwo</b> + infinitive.</p>
<div class="callout tip">⚠️ <b class="say">Pozdrawiam</b> is friendly and neutral, fine for a colleague. In a first letter to an office choose <b class="say">Z poważaniem</b>.</div>
<div class="callout tip">💡 Unlike in Greek, after the opening comma the first line normally begins with a small letter: <b class="say">Szanowna Pani, / uprzejmie proszę o…</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> Seven cases, seven questions. Don't recite tables while you speak. Ask the <b>question</b>, and it gives you the case: <b class="say">z kim?</b> → <b class="say">z bratem</b>, <b class="say">o czym?</b> → <b class="say">o kawie</b>.</div>
<table>
<tr><th>case</th><th>question</th><th>when you need it</th></tr>
<tr><td>nominative</td><td><b class="say quiet">kto? co?</b></td><td>the subject: <b class="say">Kawa jest gorąca.</b></td></tr>
<tr><td>genitive</td><td><b class="say quiet">kogo? czego?</b></td><td>after <b class="say">nie</b>, quantity, <b class="say">do, od, z, bez, dla, u</b>: <b class="say">Nie piję kawy.</b></td></tr>
<tr><td>dative</td><td><b class="say quiet">komu? czemu?</b></td><td>"to someone": <b class="say">Daj bratu.</b></td></tr>
<tr><td>accusative</td><td><b class="say quiet">kogo? co?</b></td><td>the object: <b class="say">Piję kawę.</b></td></tr>
<tr><td>instrumental</td><td><b class="say quiet">kim? czym?</b></td><td>with, by, as: <b class="say">kawa z mlekiem</b></td></tr>
<tr><td>locative</td><td><b class="say quiet">o kim? o czym?</b></td><td>only after <b class="say">w, na, o, po, przy</b>: <b class="say">Mówimy o kawie.</b></td></tr>
<tr><td>vocative</td><td></td><td>calling: <b class="say">Mamo!</b></td></tr>
</table>
<h3>The forms side by side</h3>
<table>
<tr><th></th><th>kawa</th><th>dom</th><th>brat</th><th>okno</th></tr>
<tr><td>nominative</td><td><b class="say quiet">kawa</b></td><td><b class="say quiet">dom</b></td><td><b class="say quiet">brat</b></td><td><b class="say quiet">okno</b></td></tr>
<tr><td>genitive</td><td><b class="say quiet">kawy</b></td><td><b class="say quiet">domu</b></td><td><b class="say quiet">brata</b></td><td><b class="say quiet">okna</b></td></tr>
<tr><td>dative</td><td><b class="say quiet">kawie</b></td><td><b class="say quiet">domowi</b></td><td><b class="say quiet">bratu</b></td><td><b class="say quiet">oknu</b></td></tr>
<tr><td>accusative</td><td><b class="say quiet">kawę</b></td><td><b class="say quiet">dom</b></td><td><b class="say quiet">brata</b></td><td><b class="say quiet">okno</b></td></tr>
<tr><td>instrumental</td><td><b class="say quiet">kawą</b></td><td><b class="say quiet">domem</b></td><td><b class="say quiet">bratem</b></td><td><b class="say quiet">oknem</b></td></tr>
<tr><td>locative</td><td><b class="say quiet">kawie</b></td><td><b class="say quiet">domu</b></td><td><b class="say quiet">bracie</b></td><td><b class="say quiet">oknie</b></td></tr>
<tr><td>vocative</td><td><b class="say quiet">kawo!</b></td><td><b class="say quiet">domu!</b></td><td><b class="say quiet">bracie!</b></td><td><b class="say quiet">okno!</b></td></tr>
</table>
<div class="callout pl">🇬🇷 Greek has four of these: nominative, genitive, accusative, vocative. The dative lives on in <i>μου, σου, του</i> and in phrases like <i>εν τάξει</i>. Instrumental and locative do what Greek prepositions do: <i><b>με</b> γάλα</i> → <b class="say">z mlekiem</b>, <i><b>για</b> τον καφέ</i> → <b class="say">o kawie</b>.</div>
<h3>Less than it seems</h3>
<ul>
<li>feminine: dative and locative are the same (<b class="say">kawie</b>)</li>
<li>neuter: nominative, accusative and vocative are the same (<b class="say">okno</b>)</li>
<li>masculine: the accusative looks like the genitive for living things (<b class="say">brata</b>) and like the nominative for things (<b class="say">dom</b>)</li>
</ul>
<div class="callout tip">💡 The way to learn them isn't the table but the <b>pair</b>: verb + case, preposition + case. <b class="say">Czekać na kogo? szukać kogo? bez czego? z kim?</b></div>`,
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
