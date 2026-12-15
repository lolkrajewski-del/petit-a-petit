// Grammar micro-lessons. Each one is short, contrasts French with Polish and English
// (where Polish intuition helps, it says so), and ends with practice items. After the
// lesson, the practice items join the spaced-repetition reviews, so the rules are
// retrieved again and again instead of read once and forgotten.
//
// In the HTML, <b class="say">…</b> marks French that can be tapped to hear it.
// Exercise types:
//   mc    – { q, options, answer }               (answer = the correct option text)
//   cloze – { fr: 'Je {suis} ici.', en, pl, hint }
//   type  – { en, pl, answer: 'alt1 / alt2' }    (translate into French)

export const LESSONS = [
  {
    id: 'g01',
    emoji: '⚧️',
    after: 'u02',
    title: { en: 'Gender & articles: le, la, un, une', pl: 'Rodzaj i rodzajniki: le, la, un, une' },
    body: `
<p>Every French noun is <b>masculine</b> or <b>feminine</b>. There is no neuter.</p>
<div class="callout pl">🇵🇱 You already think in genders — a big head start over English speakers. But the gender often differs from Polish: <b class="say">le lait</b> (m) vs <i>mleko</i> (n), <b class="say">la table</b> (f) vs <i>stół</i> (m). So always learn the noun <b>with its article</b>.</div>
<table>
<tr><th></th><th>masculine</th><th>feminine</th><th>plural</th></tr>
<tr><td>the</td><td><b class="say">le</b> chat</td><td><b class="say">la</b> maison</td><td><b class="say">les</b> amis</td></tr>
<tr><td>a / some</td><td><b class="say">un</b> chat</td><td><b class="say">une</b> maison</td><td><b class="say">des</b> amis</td></tr>
</table>
<p>Before a vowel or a silent h, <b>le</b> and <b>la</b> become <b class="say">l'</b>: <b class="say">l'eau</b>, <b class="say">l'homme</b>.</p>
<div class="callout pl">🇵🇱 Polish has no articles at all, so this is the new habit to build. French almost never leaves a noun "naked": <b class="say">J'aime le café</b> (I like coffee — coffee in general takes <i>le</i>).</div>
<h3>Gender clues from the ending</h3>
<ul>
<li>Usually <b>feminine</b>: -tion, -sion, -té, -ure, -ette, -ence, -ance, -ie → <b class="say">la nation</b>, <b class="say">la liberté</b>, <b class="say">la voiture</b></li>
<li>Usually <b>masculine</b>: -ment, -age, -eau, -isme, -er → <b class="say">le moment</b>, <b class="say">le fromage</b>, <b class="say">le manteau</b></li>
<li>Famous exceptions: <b class="say">la plage</b>, <b class="say">l'eau</b> (f), <b class="say">le problème</b>, <b class="say">le musée</b></li>
</ul>
<div class="callout tip">👂 In speech, the plural -s is silent: <b class="say">le chat</b> and <b class="say">les chats</b> differ only by the article — [lə] vs [le]. Listen for it!</div>`,
    exercises: [
      { type: 'mc', q: '___ maison (house)', options: ['le', 'la', 'les'], answer: 'la' },
      { type: 'mc', q: '___ fromage (-age)', options: ['le', 'la'], answer: 'le' },
      { type: 'mc', q: '___ eau (water)', options: ['le', 'la', "l'"], answer: "l'" },
      { type: 'mc', q: '___ situation (-tion)', options: ['le', 'la'], answer: 'la' },
      { type: 'mc', q: '___ problème', options: ['le', 'la'], answer: 'le' },
      { type: 'mc', q: "C'est ___ bonne idée.", options: ['un', 'une'], answer: 'une' },
      { type: 'cloze', fr: "J'ai {un} chien.", en: 'I have a dog.', pl: 'Mam psa.', hint: 'a (m)' },
      { type: 'cloze', fr: "J'aime {le} café.", en: 'I like coffee.', pl: 'Lubię kawę.', hint: 'coffee in general' },
      { type: 'cloze', fr: 'Il y a {des} enfants dans le parc.', en: 'There are (some) children in the park.', pl: 'W parku są dzieci.', hint: 'some (plural)' },
      { type: 'cloze', fr: "{Les} chats dorment.", en: 'The cats are sleeping.', pl: 'Koty śpią.', hint: 'the (plural)' },
    ],
  },
  {
    id: 'g02',
    emoji: '🧍',
    after: 'u02',
    title: { en: 'Être & avoir: to be and to have', pl: 'Être i avoir: być i mieć' },
    body: `
<table>
<tr><th colspan="2">être — to be</th><th colspan="2">avoir — to have</th></tr>
<tr><td>je</td><td><b class="say">je suis</b></td><td>j'</td><td><b class="say">j'ai</b></td></tr>
<tr><td>tu</td><td><b class="say">tu es</b></td><td>tu</td><td><b class="say">tu as</b></td></tr>
<tr><td>il / elle / on</td><td><b class="say">il est</b></td><td>il / elle / on</td><td><b class="say">il a</b></td></tr>
<tr><td>nous</td><td><b class="say">nous sommes</b></td><td>nous</td><td><b class="say">nous avons</b></td></tr>
<tr><td>vous</td><td><b class="say">vous êtes</b></td><td>vous</td><td><b class="say">vous avez</b></td></tr>
<tr><td>ils / elles</td><td><b class="say">ils sont</b></td><td>ils / elles</td><td><b class="say">ils ont</b></td></tr>
</table>
<div class="callout pl">🇵🇱 In Polish the ending tells you who: <i>jestem, jesteś</i>. French endings are often silent, so the <b>pronoun is compulsory</b>: never just "suis" — always <b class="say">je suis</b>.</div>
<h3>Where French says "have" and English says "be"</h3>
<p>Polish is your friend here — it often works like French:</p>
<ul>
<li>Age: <b class="say">J'ai vingt-cinq ans.</b> — <i>Mam 25 lat.</i> (not "I am 25")</li>
<li><b class="say">J'ai froid.</b> — <i>Zimno mi.</i> · <b class="say">J'ai faim.</b> — <i>Jestem głodna</i> (lit. "I have hunger")</li>
<li><b class="say">J'ai raison.</b> — <i>Mam rację.</i> · <b class="say">J'ai peur.</b> — <i>Boję się</i> (lit. "I have fear")</li>
</ul>
<div class="callout pl">🇵🇱 Jobs take no article, as in Polish: <b class="say">Je suis médecin.</b> — <i>Jestem lekarzem.</i></div>
<div class="callout tip">👂 <b class="say">ils sont</b> [ilsɔ̃] = they are · <b class="say">ils ont</b> [ilzɔ̃] = they have. The only difference is s vs z!</div>`,
    exercises: [
      { type: 'cloze', fr: 'Je {suis} fatiguée.', en: "I'm tired.", pl: 'Jestem zmęczona.', hint: 'être' },
      { type: 'cloze', fr: 'Nous {sommes} amis.', en: "We're friends.", pl: 'Jesteśmy przyjaciółmi.', hint: 'être' },
      { type: 'cloze', fr: 'Vous {êtes} français ?', en: 'Are you French?', pl: 'Jest pan Francuzem?', hint: 'être' },
      { type: 'cloze', fr: "J'{ai} vingt-cinq ans.", en: "I'm twenty-five.", pl: 'Mam dwadzieścia pięć lat.', hint: 'avoir' },
      { type: 'cloze', fr: 'Ils {ont} un chien.', en: 'They have a dog.', pl: 'Oni mają psa.', hint: 'avoir' },
      { type: 'cloze', fr: 'Tu {as} faim ?', en: 'Are you hungry?', pl: 'Jesteś głodny?', hint: 'avoir' },
      { type: 'cloze', fr: 'Elles {sont} en retard.', en: "They're late.", pl: 'One są spóźnione.', hint: 'être' },
      { type: 'mc', q: "I'm cold.", options: ["J'ai froid.", 'Je suis froid.'], answer: "J'ai froid." },
      { type: 'mc', q: 'Elle ___ médecin.', options: ['est', 'a', 'est une'], answer: 'est' },
      { type: 'type', en: "I'm 30 years old.", pl: 'Mam 30 lat.', answer: "j'ai trente ans / j'ai 30 ans" },
    ],
  },
  {
    id: 'g03',
    emoji: '🗣️',
    after: 'u03',
    title: { en: 'Present tense of -er verbs', pl: 'Czas teraźniejszy czasowników na -er' },
    body: `
<p>90% of French verbs end in <b>-er</b> and are perfectly regular. Drop <b>-er</b> and add the endings:</p>
<table>
<tr><th colspan="2">parler — to speak</th><th>sounds like</th></tr>
<tr><td>je parl<b>e</b></td><td><b class="say">je parle</b></td><td>[paʁl]</td></tr>
<tr><td>tu parl<b>es</b></td><td><b class="say">tu parles</b></td><td>[paʁl]</td></tr>
<tr><td>il / elle parl<b>e</b></td><td><b class="say">elle parle</b></td><td>[paʁl]</td></tr>
<tr><td>nous parl<b>ons</b></td><td><b class="say">nous parlons</b></td><td>[paʁlɔ̃]</td></tr>
<tr><td>vous parl<b>ez</b></td><td><b class="say">vous parlez</b></td><td>[paʁle]</td></tr>
<tr><td>ils / elles parl<b>ent</b></td><td><b class="say">ils parlent</b></td><td>[paʁl] — the -ent is silent!</td></tr>
</table>
<div class="callout pl">🇵🇱 In Polish you <i>hear</i> the person: <i>mówię, mówisz, mówią</i>. In French, four of the six forms sound identical — the pronoun carries the information. Write the endings, but don't pronounce them.</div>
<div class="callout en">🇬🇧 One French present = both "I speak" and "I'm speaking" — just like Polish <i>mówię</i>.</div>
<ul>
<li>Before a vowel or silent h, je → j': <b class="say">j'aime</b>, <b class="say">j'habite</b></li>
<li>Small spelling tweaks: <b class="say">nous mangeons</b> (keep the g soft), <b class="say">nous commençons</b>, <b class="say">j'achète</b></li>
</ul>`,
    exercises: [
      { type: 'cloze', fr: 'Tu {parles} anglais ?', en: 'Do you speak English?', pl: 'Mówisz po angielsku?', hint: 'parler' },
      { type: 'cloze', fr: 'Nous {habitons} à Lyon.', en: 'We live in Lyon.', pl: 'Mieszkamy w Lyonie.', hint: 'habiter' },
      { type: 'cloze', fr: 'Ils {aiment} le cinéma.', en: 'They love the cinema.', pl: 'Oni uwielbiają kino.', hint: 'aimer' },
      { type: 'cloze', fr: 'Vous {travaillez} où ?', en: 'Where do you work?', pl: 'Gdzie pan pracuje?', hint: 'travailler' },
      { type: 'cloze', fr: "J'{écoute} la radio.", en: "I'm listening to the radio.", pl: 'Słucham radia.', hint: 'écouter' },
      { type: 'cloze', fr: 'Nous {mangeons} ensemble.', en: 'We eat together.', pl: 'Jemy razem.', hint: 'manger' },
      { type: 'cloze', fr: 'Elle {regarde} la télé.', en: "She's watching TV.", pl: 'Ona ogląda telewizję.', hint: 'regarder' },
      { type: 'mc', q: 'How do you pronounce "ils parlent"?', options: ['[il paʁl]', '[il paʁlɑ̃]', '[il paʁlɛnt]'], answer: '[il paʁl]' },
      { type: 'mc', q: 'Which form sounds different from the others?', options: ['parlons', 'parle', 'parles', 'parlent'], answer: 'parlons' },
      { type: 'type', en: 'I live in Warsaw.', pl: 'Mieszkam w Warszawie.', answer: "j'habite à Varsovie" },
    ],
  },
  {
    id: 'g04',
    emoji: '🚫',
    after: 'u06',
    title: { en: 'Negation: ne… pas (and friends)', pl: 'Przeczenie: ne… pas (i spółka)' },
    body: `
<p>French negation <b>wraps around the verb</b>: <b class="say">Je ne parle pas.</b> Before a vowel, ne → n': <b class="say">Je n'aime pas.</b></p>
<div class="callout pl">🇵🇱 Great news: French loves double negation, just like Polish (and unlike English).<br>
<b class="say">Je ne vois rien.</b> — <i>Nic nie widzę.</i><br>
<b class="say">Je ne bois jamais de café.</b> — <i>Nigdy nie piję kawy.</i><br>
<b class="say">Il n'y a personne.</b> — <i>Nikogo nie ma.</i></div>
<table>
<tr><td><b>ne… pas</b></td><td>not</td><td><i>nie</i></td></tr>
<tr><td><b>ne… jamais</b></td><td>never</td><td><i>nigdy nie</i></td></tr>
<tr><td><b>ne… rien</b></td><td>nothing</td><td><i>nic nie</i></td></tr>
<tr><td><b>ne… personne</b></td><td>nobody</td><td><i>nikt nie</i></td></tr>
<tr><td><b>ne… plus</b></td><td>no longer</td><td><i>już nie</i></td></tr>
</table>
<h3>un, une, des, du → de after a negative</h3>
<p><b class="say">J'ai un chien.</b> → <b class="say">Je n'ai pas de chien.</b></p>
<div class="callout pl">🇵🇱 This is the French version of the Polish genitive after negation: <i>Mam psa → Nie mam psa.</i> Same instinct, different tool.</div>
<div class="callout tip">🗣️ In casual speech the <i>ne</i> often disappears: <b class="say">Je sais pas.</b> <b class="say">C'est pas grave.</b> Understand it, but write it with <i>ne</i>.</div>`,
    exercises: [
      { type: 'type', en: "I don't understand.", pl: 'Nie rozumiem.', answer: 'je ne comprends pas' },
      { type: 'type', en: "I'm not tired.", pl: 'Nie jestem zmęczona.', answer: 'je ne suis pas fatigué / je ne suis pas fatiguée' },
      { type: 'type', en: "I don't have a car.", pl: 'Nie mam samochodu.', answer: "je n'ai pas de voiture" },
      { type: 'type', en: "I can't see anything.", pl: 'Nic nie widzę.', answer: 'je ne vois rien' },
      { type: 'mc', q: "Je n'ai pas ___ argent.", options: ["d'", "de l'", "l'"], answer: "d'" },
      { type: 'mc', q: "Il n'y a ___. (nobody)", options: ['personne', 'rien', 'jamais'], answer: 'personne' },
      { type: 'mc', q: 'Je ne fume ___. (I no longer smoke)', options: ['plus', 'jamais', 'rien'], answer: 'plus' },
      { type: 'cloze', fr: 'Je ne bois {jamais} de vin.', en: 'I never drink wine.', pl: 'Nigdy nie piję wina.', hint: 'never' },
      { type: 'cloze', fr: "Elle n'a pas {de} frère.", en: "She doesn't have a brother.", pl: 'Ona nie ma brata.', hint: 'un → ? after negation' },
    ],
  },
  {
    id: 'g05',
    emoji: '❓',
    after: 'u06',
    title: { en: 'Asking questions', pl: 'Zadawanie pytań' },
    body: `
<p>Three ways to ask "Are you coming?", from casual to formal:</p>
<ol>
<li>Just raise your voice: <b class="say">Tu viens ?</b> (the most common in speech)</li>
<li>Put <b>est-ce que</b> in front: <b class="say">Est-ce que tu viens ?</b></li>
<li>Swap verb and pronoun: <b class="say">Viens-tu ?</b> (formal / written)</li>
</ol>
<div class="callout pl">🇵🇱 <b>Est-ce que</b> works exactly like Polish <i>czy</i>: put it in front of any statement to turn it into a yes/no question. <i>Czy mówisz po francusku?</i> = <b class="say">Est-ce que tu parles français ?</b></div>
<h3>Question words</h3>
<table>
<tr><td><b class="say">qui</b></td><td>who</td><td><i>kto</i></td></tr>
<tr><td><b class="say">qu'est-ce que</b> / <b class="say">quoi</b></td><td>what</td><td><i>co</i></td></tr>
<tr><td><b class="say">où</b></td><td>where</td><td><i>gdzie</i></td></tr>
<tr><td><b class="say">quand</b></td><td>when</td><td><i>kiedy</i></td></tr>
<tr><td><b class="say">comment</b></td><td>how</td><td><i>jak</i></td></tr>
<tr><td><b class="say">pourquoi</b></td><td>why</td><td><i>dlaczego</i></td></tr>
<tr><td><b class="say">combien</b></td><td>how much / many</td><td><i>ile</i></td></tr>
<tr><td><b class="say">quel / quelle</b></td><td>which / what</td><td><i>który / która / jaki</i></td></tr>
</table>
<p>In speech, the question word often goes at the end: <b class="say">Tu habites où ?</b> <b class="say">Tu fais quoi ?</b></p>
<div class="callout pl">🇵🇱 <b>quel / quelle / quels / quelles</b> agrees with the noun, like <i>który / która / którzy</i>: <b class="say">Quelle heure est-il ?</b></div>`,
    exercises: [
      { type: 'mc', q: '"Est-ce que" at the start of a question works like Polish…', options: ['czy', 'co', 'kto'], answer: 'czy' },
      { type: 'cloze', fr: '{Est-ce que} tu parles français ?', en: 'Do you speak French?', pl: 'Czy mówisz po francusku?', hint: '= czy' },
      { type: 'mc', q: '___ tu t\'appelles ?', options: ['Comment', 'Quand', 'Où'], answer: 'Comment' },
      { type: 'mc', q: '___ est la gare ?', options: ['Où', 'Qui', 'Quand'], answer: 'Où' },
      { type: 'mc', q: '___ heure est-il ?', options: ['Quelle', 'Quel', "Qu'est-ce que"], answer: 'Quelle' },
      { type: 'cloze', fr: "{Qu'est-ce que} tu fais ce soir ?", en: 'What are you doing tonight?', pl: 'Co robisz dziś wieczorem?', hint: 'what' },
      { type: 'mc', q: 'Formal version of "Vous parlez anglais ?"', options: ['Parlez-vous anglais ?', 'Vous parlez-vous anglais ?', 'Parle-vous anglais ?'], answer: 'Parlez-vous anglais ?' },
      { type: 'type', en: 'Where do you live? (informal)', pl: 'Gdzie mieszkasz?', answer: 'tu habites où / où est-ce que tu habites / où habites-tu / où tu habites' },
    ],
  },
  {
    id: 'g06',
    emoji: '🔮',
    after: 'u03',
    title: { en: 'Future with aller, recent past with venir de', pl: 'Przyszłość z aller, niedawna przeszłość z venir de' },
    body: `
<p>The easiest way to talk about the future: <b>aller</b> (present) + <b>infinitive</b>.</p>
<p><b class="say">Je vais manger.</b> — I'm going to eat. · <b class="say">On va voir.</b> — We'll see.</p>
<table>
<tr><td>je <b class="say">vais</b></td><td>nous <b class="say">allons</b></td></tr>
<tr><td>tu <b class="say">vas</b></td><td>vous <b class="say">allez</b></td></tr>
<tr><td>il / elle <b class="say">va</b></td><td>ils / elles <b class="say">vont</b></td></tr>
</table>
<div class="callout en">🇬🇧 Exactly like English "I'm going to…". It's the most common way to express the future in spoken French.</div>
<div class="callout pl">🇵🇱 In Polish you'd often use the perfective future (<i>zjem, zobaczymy</i>) — in French, just reach for <b>aller + infinitive</b>.</div>
<h3>Just did something: venir de + infinitive</h3>
<p><b class="say">Je viens de manger.</b> — I've just eaten. (<i>Właśnie zjadłam.</i>)</p>
<p>Negative: <b class="say">Je ne vais pas partir.</b> — the ne… pas goes around <i>aller</i>.</p>`,
    exercises: [
      { type: 'cloze', fr: 'Je {vais} partir.', en: "I'm going to leave.", pl: 'Zaraz wyjdę.', hint: 'aller' },
      { type: 'cloze', fr: 'Nous {allons} voyager.', en: "We're going to travel.", pl: 'Będziemy podróżować.', hint: 'aller' },
      { type: 'cloze', fr: 'Ils {vont} acheter une maison.', en: "They're going to buy a house.", pl: 'Oni kupią dom.', hint: 'aller' },
      { type: 'cloze', fr: 'Tu {vas} aimer ce film.', en: "You're going to like this film.", pl: 'Spodoba ci się ten film.', hint: 'aller' },
      { type: 'cloze', fr: "Je {viens} d'arriver.", en: "I've just arrived.", pl: 'Właśnie przyjechałam.', hint: 'venir de' },
      { type: 'mc', q: '"Je vais partir" means…', options: ["I'm going to leave", 'I left', "I've just left"], answer: "I'm going to leave" },
      { type: 'type', en: "I'm going to eat.", pl: 'Zaraz zjem.', answer: 'je vais manger' },
      { type: 'type', en: "We're going to see. (use on)", pl: 'Zobaczymy.', answer: 'on va voir' },
    ],
  },
  {
    id: 'g07',
    emoji: '🎨',
    after: 'u12',
    title: { en: 'Adjectives: agreement and position', pl: 'Przymiotniki: zgoda i miejsce w zdaniu' },
    body: `
<p>Adjectives agree with the noun in gender and number:</p>
<table>
<tr><th></th><th>singular</th><th>plural</th></tr>
<tr><td>masculine</td><td><b class="say">petit</b></td><td><b class="say">petits</b></td></tr>
<tr><td>feminine</td><td><b class="say">petite</b></td><td><b class="say">petites</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Just like Polish <i>mały / mała / małe</i> — you do this already without thinking.</div>
<p>Often the feminine <b>-e</b> makes a silent consonant audible: <b class="say">petit</b> [pəti] → <b class="say">petite</b> [pətit], <b class="say">vert</b> → <b class="say">verte</b>.</p>
<p>Irregular pairs: beau / <b class="say">belle</b>, nouveau / <b class="say">nouvelle</b>, vieux / <b class="say">vieille</b>, blanc / <b class="say">blanche</b>, heureux / <b class="say">heureuse</b>, bon / <b class="say">bonne</b>.</p>
<h3>Position: usually AFTER the noun</h3>
<p><b class="say">un vin rouge</b>, <b class="say">une ville française</b>, <b class="say">une idée intéressante</b></p>
<div class="callout pl">🇵🇱 Polish usually puts adjectives first (<i>czerwone wino</i>) — French flips it.</div>
<p>Exceptions go <b>before</b> — remember <b>BAGS</b>: <b>B</b>eauty, <b>A</b>ge, <b>G</b>oodness, <b>S</b>ize: <b class="say">un beau jour</b>, <b class="say">une jeune femme</b>, <b class="say">un bon restaurant</b>, <b class="say">un petit chat</b>.</p>
<p>Before a masculine vowel: <b class="say">un bel homme</b>, <b class="say">un nouvel ami</b>, <b class="say">un vieil ami</b>.</p>`,
    exercises: [
      { type: 'mc', q: 'une robe ___ (green)', options: ['verte', 'vert', 'verts'], answer: 'verte' },
      { type: 'mc', q: 'a red car', options: ['une voiture rouge', 'une rouge voiture'], answer: 'une voiture rouge' },
      { type: 'mc', q: 'a small cat', options: ['un petit chat', 'un chat petit'], answer: 'un petit chat' },
      { type: 'mc', q: 'a new friend (m)', options: ['un nouvel ami', 'un nouveau ami', 'un ami nouvel'], answer: 'un nouvel ami' },
      { type: 'cloze', fr: 'Elle est très {contente}.', en: "She's very glad.", pl: 'Ona jest bardzo zadowolona.', hint: 'content' },
      { type: 'cloze', fr: "C'est une {belle} maison.", en: "It's a beautiful house.", pl: 'To piękny dom.', hint: 'beau' },
      { type: 'cloze', fr: 'Les chaussures sont {noires}.', en: 'The shoes are black.', pl: 'Buty są czarne.', hint: 'noir' },
      { type: 'cloze', fr: 'Ils sont très {heureux}.', en: "They're very happy.", pl: 'Są bardzo szczęśliwi.', hint: 'heureux' },
      { type: 'type', en: 'a French city', pl: 'francuskie miasto', answer: 'une ville française' },
    ],
  },
  {
    id: 'g08',
    emoji: '👜',
    after: 'u04',
    title: { en: 'My, your, his, her: mon, ma, mes…', pl: 'Mój, twój, jego, jej: mon, ma, mes…' },
    body: `
<table>
<tr><th></th><th>m</th><th>f</th><th>plural</th></tr>
<tr><td>my</td><td><b class="say">mon</b></td><td><b class="say">ma</b></td><td><b class="say">mes</b></td></tr>
<tr><td>your (tu)</td><td><b class="say">ton</b></td><td><b class="say">ta</b></td><td><b class="say">tes</b></td></tr>
<tr><td>his / her</td><td><b class="say">son</b></td><td><b class="say">sa</b></td><td><b class="say">ses</b></td></tr>
<tr><td>our</td><td colspan="2"><b class="say">notre</b></td><td><b class="say">nos</b></td></tr>
<tr><td>your (vous)</td><td colspan="2"><b class="say">votre</b></td><td><b class="say">vos</b></td></tr>
<tr><td>their</td><td colspan="2"><b class="say">leur</b></td><td><b class="say">leurs</b></td></tr>
</table>
<h3>The big trap: son / sa agree with the THING, not the owner</h3>
<p><b class="say">sa voiture</b> = his car <i>or</i> her car (voiture is feminine). <b class="say">son frère</b> = his <i>or</i> her brother.</p>
<div class="callout pl">🇵🇱 Polish <i>jego / jej</i> depends on the owner — French doesn't care who owns it. Think of Polish <i>swój / swoja</i> instead: it changes with the object, not the owner. <i>Anna kocha swojego brata</i> = <b class="say">Anna aime son frère.</b></div>
<p>Before a vowel, <b>ma → mon</b> (just for the sound): <b class="say">mon amie</b>, <b class="say">mon école</b>.</p>`,
    exercises: [
      { type: 'mc', q: '___ mère (my)', options: ['ma', 'mon', 'mes'], answer: 'ma' },
      { type: 'mc', q: '___ parents (my)', options: ['mes', 'mon', 'ma'], answer: 'mes' },
      { type: 'mc', q: 'Anna and her brother: Anna et ___ frère', options: ['son', 'sa'], answer: 'son' },
      { type: 'mc', q: 'Paul and his car: Paul et ___ voiture', options: ['sa', 'son'], answer: 'sa' },
      { type: 'mc', q: '___ amie Julie (my)', options: ['mon', 'ma'], answer: 'mon' },
      { type: 'cloze', fr: "C'est {notre} maison.", en: "It's our house.", pl: 'To nasz dom.', hint: 'our' },
      { type: 'cloze', fr: 'Ce sont {leurs} enfants.', en: 'They are their children.', pl: 'To ich dzieci.', hint: 'their (plural)' },
      { type: 'cloze', fr: 'Tu as {ton} passeport ?', en: 'Do you have your passport?', pl: 'Masz swój paszport?', hint: 'your (tu)' },
      { type: 'type', en: 'my family', pl: 'moja rodzina', answer: 'ma famille' },
    ],
  },
  {
    id: 'g09',
    emoji: '🥖',
    after: 'u05',
    title: { en: '"Some": du, de la, des', pl: '„Trochę”: du, de la, des' },
    body: `
<p>For an unspecified amount of something, French uses the <b>partitive</b>:</p>
<table>
<tr><td><b class="say">du</b> (m)</td><td><b class="say">Je bois du café.</b></td></tr>
<tr><td><b class="say">de la</b> (f)</td><td><b class="say">Je mange de la viande.</b></td></tr>
<tr><td><b class="say">de l'</b> (vowel)</td><td><b class="say">Je bois de l'eau.</b></td></tr>
<tr><td><b class="say">des</b> (plural)</td><td><b class="say">Je mange des pommes.</b></td></tr>
</table>
<div class="callout pl">🇵🇱 This is the French twin of the Polish <b>partitive genitive</b>: <i>Napiję się wody</i> (some water) vs <i>Wypiję wodę</i> (the water). <i>Daj mi chleba</i> = <b class="say">Donne-moi du pain.</b></div>
<p>Likes and general statements use <b>le / la / les</b>: <b class="say">J'aime le café</b> (coffee in general) but <b class="say">Je bois du café</b> (some coffee).</p>
<h3>After negatives and quantities → just de</h3>
<p><b class="say">Je ne bois pas de café.</b> · <b class="say">beaucoup de café</b> · <b class="say">un peu de sucre</b> · <b class="say">un kilo de pommes</b></p>
<div class="callout pl">🇵🇱 Again like Polish genitive: <i>nie piję kawy, dużo kawy, trochę cukru, kilo jabłek</i>.</div>`,
    exercises: [
      { type: 'mc', q: 'Je bois ___ eau.', options: ["de l'", 'du', 'de la'], answer: "de l'" },
      { type: 'mc', q: 'Je mange ___ pain.', options: ['du', 'de la', 'des'], answer: 'du' },
      { type: 'mc', q: 'Tu veux ___ soupe ?', options: ['de la', 'du', 'le'], answer: 'de la' },
      { type: 'mc', q: "J'aime ___ fromage. (in general)", options: ['le', 'du'], answer: 'le' },
      { type: 'mc', q: 'Je ne mange pas ___ viande.', options: ['de', 'de la', 'la'], answer: 'de' },
      { type: 'mc', q: 'un kilo ___ pommes', options: ['de', 'des', 'du'], answer: 'de' },
      { type: 'cloze', fr: 'Il y a beaucoup {de} gens.', en: 'There are lots of people.', pl: 'Jest dużo ludzi.', hint: 'after beaucoup' },
      { type: 'cloze', fr: 'Je voudrais {du} thé.', en: "I'd like some tea.", pl: 'Poproszę herbaty.', hint: 'some (m)' },
      { type: 'type', en: "I'm drinking (some) coffee.", pl: 'Piję kawę.', answer: 'je bois du café' },
    ],
  },
  {
    id: 'g10',
    emoji: '⏪',
    after: 'u14',
    title: { en: 'Past tense: passé composé with avoir', pl: 'Czas przeszły: passé composé z avoir' },
    body: `
<p>The everyday past tense = <b>avoir</b> (present) + <b>past participle</b>:</p>
<p><b class="say">J'ai mangé.</b> · <b class="say">Tu as fini ?</b> · <b class="say">Nous avons vu un film.</b></p>
<div class="callout en">🇬🇧 It looks like the English present perfect ("I have eaten"), but it's used for finished events: <b class="say">Hier, j'ai mangé une pizza.</b> = Yesterday I <i>ate</i> a pizza.</div>
<div class="callout pl">🇵🇱 Think of the Polish <b>perfective past</b>: <i>zjadłam, zrobiłam, kupiłam</i> → <b class="say">j'ai mangé</b>, <b class="say">j'ai fait</b>, <b class="say">j'ai acheté</b>. A completed, one-off event.</div>
<h3>Making the participle</h3>
<table>
<tr><td>-er → <b>-é</b></td><td>parler → <b class="say">parlé</b></td></tr>
<tr><td>-ir → <b>-i</b></td><td>finir → <b class="say">fini</b></td></tr>
<tr><td>-re → <b>-u</b></td><td>attendre → <b class="say">attendu</b></td></tr>
</table>
<p>Common irregulars: faire → <b class="say">fait</b>, prendre → <b class="say">pris</b>, mettre → <b class="say">mis</b>, dire → <b class="say">dit</b>, voir → <b class="say">vu</b>, boire → <b class="say">bu</b>, lire → <b class="say">lu</b>, avoir → <b class="say">eu</b>, être → <b class="say">été</b>, pouvoir → <b class="say">pu</b>, vouloir → <b class="say">voulu</b>.</p>
<p>Negation wraps around <i>avoir</i>: <b class="say">Je n'ai pas compris.</b></p>
<div class="callout tip">👂 <b class="say">parlé</b>, <b class="say">parler</b> and <b class="say">parlez</b> all sound the same: [paʁle].</div>`,
    exercises: [
      { type: 'cloze', fr: "Hier, j'{ai acheté} une robe.", en: 'Yesterday I bought a dress.', pl: 'Wczoraj kupiłam sukienkę.', hint: 'acheter' },
      { type: 'cloze', fr: 'Nous {avons fini} le travail.', en: "We've finished the work.", pl: 'Skończyliśmy pracę.', hint: 'finir' },
      { type: 'cloze', fr: 'Tu {as vu} ce film ?', en: 'Have you seen this film?', pl: 'Widziałeś ten film?', hint: 'voir' },
      { type: 'cloze', fr: 'Ils {ont pris} le train.', en: 'They took the train.', pl: 'Pojechali pociągiem.', hint: 'prendre' },
      { type: 'cloze', fr: 'Elle {a fait} un gâteau.', en: 'She made a cake.', pl: 'Upiekła ciasto.', hint: 'faire' },
      { type: 'mc', q: 'Past participle of "boire"', options: ['bu', 'bois', 'buvé'], answer: 'bu' },
      { type: 'mc', q: 'Yesterday I ate a pizza.', options: ["Hier, j'ai mangé une pizza.", 'Hier, je mange une pizza.', "Hier, j'ai manger une pizza."], answer: "Hier, j'ai mangé une pizza." },
      { type: 'type', en: "I didn't understand.", pl: 'Nie zrozumiałam.', answer: "je n'ai pas compris" },
    ],
  },
  {
    id: 'g11',
    emoji: '🏠',
    after: 'u14',
    title: { en: 'Passé composé with être', pl: 'Passé composé z être' },
    body: `
<p>About 15 verbs — mostly <b>movement</b> and <b>change of state</b> — use <b>être</b> instead of avoir:</p>
<p>aller, venir, arriver, partir, entrer, sortir, monter, descendre, naître, mourir, rester, tomber, rentrer, revenir, devenir… plus <b>all reflexive verbs</b>.</p>
<p><b class="say">Je suis allé au cinéma.</b> · <b class="say">Elle est partie hier.</b></p>
<h3>The participle agrees with the subject</h3>
<table>
<tr><td><b class="say">il est allé</b></td><td><b class="say">elle est allée</b></td></tr>
<tr><td><b class="say">ils sont allés</b></td><td><b class="say">elles sont allées</b></td></tr>
</table>
<div class="callout pl">🇵🇱 You already do this! Polish past tense agrees with gender: <i>poszedł / poszła / poszli / poszły</i>. With être, French does the same: <b class="say">il est allé</b> / <b class="say">elle est allée</b>.</div>
<div class="callout tip">👂 allé, allée, allés, allées all <i>sound</i> the same — the agreement is only visible in writing.</div>`,
    exercises: [
      { type: 'mc', q: 'Elle ___ allée au cinéma.', options: ['est', 'a'], answer: 'est' },
      { type: 'mc', q: 'Nous ___ mangé.', options: ['avons', 'sommes'], answer: 'avons' },
      { type: 'mc', q: 'Which verb takes être?', options: ['tomber', 'manger', 'voir'], answer: 'tomber' },
      { type: 'cloze', fr: 'Elle est {allée} à Paris.', en: 'She went to Paris.', pl: 'Pojechała do Paryża.', hint: 'aller (she)' },
      { type: 'cloze', fr: 'Ils sont {partis} hier.', en: 'They left yesterday.', pl: 'Wyjechali wczoraj.', hint: 'partir (they, m)' },
      { type: 'cloze', fr: 'Je suis {née} en Pologne.', en: 'I was born in Poland. (woman)', pl: 'Urodziłam się w Polsce.', hint: 'naître (I, f)' },
      { type: 'cloze', fr: 'Tu es {venu} seul ?', en: 'Did you come alone? (to a man)', pl: 'Przyszedłeś sam?', hint: 'venir (you, m)' },
      { type: 'type', en: 'She went to the beach.', pl: 'Poszła na plażę.', answer: 'elle est allée à la plage' },
    ],
  },
  {
    id: 'g12',
    emoji: '🎞️',
    after: 'u14',
    title: { en: 'Imparfait vs passé composé — your Polish superpower', pl: 'Imparfait a passé composé — twoja polska supermoc' },
    body: `
<p>The <b>imparfait</b> describes the background: habits, states, ongoing actions.</p>
<p><b class="say">Quand j'étais petite, je jouais au parc.</b> — When I was little, I used to play in the park.</p>
<p>Form: take the <i>nous</i> form, drop <b>-ons</b>, add <b>-ais, -ais, -ait, -ions, -iez, -aient</b>: nous parl<i>ons</i> → <b class="say">je parlais</b>. Only <i>être</i> is irregular: <b class="say">j'étais</b>.</p>
<div class="callout pl">🇵🇱 <b>Your secret weapon is Polish aspect.</b><br>
• imperfective (<i>niedokonany</i>): <i>robiłam, czytałam, mieszkałam</i> → <b>imparfait</b>: <b class="say">je faisais</b>, <b class="say">je lisais</b>, <b class="say">j'habitais</b><br>
• perfective (<i>dokonany</i>): <i>zrobiłam, przeczytałam</i> → <b>passé composé</b>: <b class="say">j'ai fait</b>, <b class="say">j'ai lu</b><br>
<i>Czytałam książkę, kiedy zadzwonił telefon</i> = <b class="say">Je lisais un livre quand le téléphone a sonné.</b><br>
English speakers find this the hardest part of French. You already feel it.</div>
<div class="callout tip">⚠️ Where the analogy breaks: an activity with a clear time limit uses the <b>passé composé</b>, even if Polish uses the imperfective. <i>Tańczyliśmy do północy</i> = <b class="say">Nous avons dansé jusqu'à minuit.</b> <i>Mieszkałam w Paryżu dwa lata</i> = <b class="say">J'ai habité à Paris pendant deux ans.</b></div>
<div class="callout tip">👂 -ais, -ait, -aient all sound the same: [ɛ].</div>`,
    exercises: [
      { type: 'mc', q: 'Quand j\'étais petite, je ___ au parc tous les jours.', options: ['jouais', 'ai joué'], answer: 'jouais' },
      { type: 'mc', q: "Hier, j'___ une lettre à ma mère. (once, finished)", options: ['ai écrit', 'écrivais'], answer: 'ai écrit' },
      { type: 'mc', q: 'Il ___ beau, alors on est sortis. (background)', options: ['faisait', 'a fait'], answer: 'faisait' },
      { type: 'mc', q: 'Czytałam… (imperfective, ongoing)', options: ['je lisais', "j'ai lu"], answer: 'je lisais' },
      { type: 'mc', q: 'Przeczytałam… (perfective, done)', options: ["j'ai lu", 'je lisais'], answer: "j'ai lu" },
      { type: 'cloze', fr: "Quand j'{étais} petit, j'habitais à Lyon.", en: 'When I was little, I lived in Lyon.', pl: 'Kiedy byłem mały, mieszkałem w Lyonie.', hint: 'être, imparfait' },
      { type: 'cloze', fr: 'Nous {regardions} la télé quand tu as appelé.', en: 'We were watching TV when you called.', pl: 'Oglądaliśmy telewizję, kiedy zadzwoniłeś.', hint: 'regarder, imparfait' },
      { type: 'cloze', fr: 'Avant, je {travaillais} à Paris.', en: 'I used to work in Paris.', pl: 'Kiedyś pracowałam w Paryżu.', hint: 'travailler, imparfait' },
    ],
  },
  {
    id: 'g13',
    emoji: '🪞',
    after: 'u14',
    title: { en: 'Reflexive verbs: the French "się"', pl: 'Czasowniki zwrotne: francuskie „się”' },
    body: `
<p>Reflexive verbs come with a pronoun that matches the subject:</p>
<table>
<tr><td><b class="say">je me lève</b></td><td><b class="say">nous nous levons</b></td></tr>
<tr><td><b class="say">tu te lèves</b></td><td><b class="say">vous vous levez</b></td></tr>
<tr><td><b class="say">il se lève</b></td><td><b class="say">ils se lèvent</b></td></tr>
</table>
<div class="callout pl">🇵🇱 These are the Polish <b>"się" verbs</b>: <i>myć się</i> = <b class="say">se laver</b>, <i>nazywać się</i> = <b class="say">s'appeler</b>, <i>budzić się</i> = <b class="say">se réveiller</b>, <i>kłaść się</i> = <b class="say">se coucher</b>.<br>
The difference: Polish <i>się</i> never changes, French changes it with the person — <b>me, te, se, nous, vous, se</b>.</div>
<p>Before a vowel: me → m', te → t', se → s': <b class="say">je m'appelle</b>, <b class="say">tu t'appelles</b>.</p>
<p>They don't always match: <i>uczyć się</i> = <b class="say">apprendre</b> (no se), but <b class="say">se promener</b> = <i>spacerować</i> (no się).</p>
<p>Negation: <b class="say">Je ne me lève pas.</b> Past: always with être — <b class="say">Je me suis levée tôt.</b></p>`,
    exercises: [
      { type: 'cloze', fr: 'Je {me} lève à sept heures.', en: 'I get up at seven.', pl: 'Wstaję o siódmej.', hint: 'je → ?' },
      { type: 'cloze', fr: 'Tu {te} couches tard.', en: 'You go to bed late.', pl: 'Kładziesz się późno.', hint: 'tu → ?' },
      { type: 'cloze', fr: 'Elle {se} réveille.', en: 'She wakes up.', pl: 'Ona się budzi.', hint: 'elle → ?' },
      { type: 'mc', q: 'Comment ___ appelles-tu ?', options: ["t'", 'te', 'se'], answer: "t'" },
      { type: 'mc', q: 'Which Polish "się" verb is NOT reflexive in French?', options: ['uczyć się', 'myć się', 'nazywać się'], answer: 'uczyć się' },
      { type: 'cloze', fr: 'Je me suis {levée} tôt.', en: 'I got up early. (woman)', pl: 'Wstałam wcześnie.', hint: 'se lever, past (f)' },
      { type: 'type', en: 'I wake up at six.', pl: 'Budzę się o szóstej.', answer: 'je me réveille à six heures / je me réveille à 6 heures / je me réveille à 6h' },
    ],
  },
  {
    id: 'g14',
    emoji: '🎯',
    after: 'u13',
    title: { en: 'Object pronouns: le, la, lui, leur', pl: 'Zaimki dopełnienia: le, la, lui, leur' },
    body: `
<table>
<tr><th>direct (whom? what?)</th><th>indirect (to whom?)</th></tr>
<tr><td>me, te, <b>le, la</b>, nous, vous, <b>les</b></td><td>me, te, <b>lui</b>, nous, vous, <b>leur</b></td></tr>
<tr><td><b class="say">Je le vois.</b> — I see him / it.</td><td><b class="say">Je lui parle.</b> — I talk to him / her.</td></tr>
</table>
<div class="callout pl">🇵🇱 You know this system from cases: direct = <b>biernik</b> (<i>go, ją, je</i>), indirect = <b>celownik</b> (<i>mu, jej, im</i>). <b>lui</b> = <i>mu / jej</i>, <b>leur</b> = <i>im</i>.</div>
<h3>Position: BEFORE the verb</h3>
<p><b class="say">Je t'aime.</b> (<i>Kocham cię</i>) · <b class="say">Je le connais.</b> (<i>Znam go</i>) · <b class="say">Je ne la vois pas.</b> (<i>Nie widzę jej</i>)</p>
<div class="callout pl">🇵🇱 Polish puts these after the verb; French always puts them in front of the conjugated verb. With an infinitive they go before the infinitive: <b class="say">Je vais le voir.</b></div>
<p>le / la → l' before a vowel: <b class="say">Je l'aime.</b></p>`,
    exercises: [
      { type: 'mc', q: 'I love you.', options: ["Je t'aime.", "J'aime te.", "J'aime toi."], answer: "Je t'aime." },
      { type: 'mc', q: 'Le livre ? Je ___ lis.', options: ['le', 'la', 'lui'], answer: 'le' },
      { type: 'mc', q: 'La robe ? Je ___ achète.', options: ['la', 'le', 'lui'], answer: 'la' },
      { type: 'mc', q: 'Marie ? Je ___ téléphone. (téléphoner à)', options: ['lui', 'la', 'le'], answer: 'lui' },
      { type: 'mc', q: 'Mes parents ? Je ___ parle souvent. (parler à)', options: ['leur', 'les', 'lui'], answer: 'leur' },
      { type: 'mc', q: "Je ne ___ vois pas. (her)", options: ['la', 'lui'], answer: 'la' },
      { type: 'cloze', fr: 'Tu {me} manques.', en: 'I miss you.', pl: 'Tęsknię za tobą.', hint: 'me' },
      { type: 'type', en: 'I know him.', pl: 'Znam go.', answer: 'je le connais' },
    ],
  },
  {
    id: 'g15',
    emoji: '🗺️',
    after: 'u16',
    title: { en: 'In / to places: à, en, au, aux', pl: 'W / do: à, en, au, aux' },
    body: `
<table>
<tr><td>cities</td><td><b class="say">à Paris</b>, <b class="say">à Varsovie</b></td></tr>
<tr><td>feminine countries (most end in -e)</td><td><b class="say">en France</b>, <b class="say">en Pologne</b></td></tr>
<tr><td>masculine countries</td><td><b class="say">au Canada</b>, <b class="say">au Japon</b></td></tr>
<tr><td>plural countries</td><td><b class="say">aux États-Unis</b></td></tr>
</table>
<div class="callout pl">🇵🇱 One preposition covers both <i>w</i> and <i>do</i>: <b class="say">Je suis en France</b> (<i>jestem we Francji</i>) and <b class="say">Je vais en France</b> (<i>jadę do Francji</i>).</div>
<p>Coming <b>from</b>: <b class="say">de Paris</b>, <b class="say">de Pologne</b>, <b class="say">du Canada</b>, <b class="say">des États-Unis</b>.</p>`,
    exercises: [
      { type: 'mc', q: "J'habite ___ Paris.", options: ['à', 'en', 'au'], answer: 'à' },
      { type: 'mc', q: 'Je vais ___ Pologne.', options: ['en', 'au', 'à'], answer: 'en' },
      { type: 'mc', q: 'Il travaille ___ Canada.', options: ['au', 'en', 'à'], answer: 'au' },
      { type: 'mc', q: 'Ils vivent ___ États-Unis.', options: ['aux', 'au', 'en'], answer: 'aux' },
      { type: 'mc', q: 'Je viens ___ Pologne.', options: ['de', 'du', 'en'], answer: 'de' },
      { type: 'mc', q: '"en France" means…', options: ['in France and to France', 'only "in France"', 'only "to France"'], answer: 'in France and to France' },
      { type: 'type', en: 'I live in France.', pl: 'Mieszkam we Francji.', answer: "j'habite en France" },
      { type: 'type', en: "I'm going to Paris.", pl: 'Jadę do Paryża.', answer: 'je vais à Paris' },
    ],
  },
];
