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
    after: 'u16',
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
    after: 'u17',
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
  {
    id: 'g16',
    emoji: '🧩',
    after: 'u15',
    title: { en: 'Irregular verbs in the present', pl: 'Czasowniki nieregularne w czasie teraźniejszym' },
    body: `
<p>The verbs you use most are irregular — learn them as sound patterns, not rules.</p>
<table>
<tr><th></th><th>faire (do)</th><th>prendre (take)</th><th>finir (finish)</th><th>attendre (wait)</th></tr>
<tr><td>je</td><td><b class="say">fais</b></td><td><b class="say">prends</b></td><td><b class="say">finis</b></td><td><b class="say">attends</b></td></tr>
<tr><td>tu</td><td>fais</td><td>prends</td><td>finis</td><td>attends</td></tr>
<tr><td>il / elle</td><td>fait</td><td>prend</td><td>finit</td><td>attend</td></tr>
<tr><td>nous</td><td><b class="say">faisons</b></td><td><b class="say">prenons</b></td><td><b class="say">finissons</b></td><td><b class="say">attendons</b></td></tr>
<tr><td>vous</td><td><b class="say">faites</b></td><td>prenez</td><td>finissez</td><td>attendez</td></tr>
<tr><td>ils / elles</td><td><b class="say">font</b></td><td><b class="say">prennent</b></td><td><b class="say">finissent</b></td><td><b class="say">attendent</b></td></tr>
</table>
<div class="callout tip">👂 The good news: <i>je, tu, il</i> almost always sound the same — <b class="say">je prends, tu prends, il prend</b> are all [pʁɑ̃]. Only <i>nous, vous, ils</i> need real attention, and in <i>ils prennent</i> you hear the final consonant.</div>
<div class="callout pl">🇵🇱 You are used to this from Polish: <i>móc → mogę, możesz</i>, <i>iść → idę</i>. Verbs like <b class="say">prendre, apprendre, comprendre</b> share one pattern, just as <i>brać, zabrać, wybrać</i> do in Polish.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Nous {faisons} les courses le samedi.', en: 'We do the shopping on Saturdays.', pl: 'W soboty robimy zakupy.', hint: 'faire' },
      { type: 'cloze', fr: 'Vous {faites} quoi ce soir ?', en: 'What are you doing tonight?', pl: 'Co robicie dziś wieczorem?', hint: 'faire' },
      { type: 'cloze', fr: 'Ils {prennent} le bus.', en: 'They take the bus.', pl: 'Jadą autobusem.', hint: 'prendre' },
      { type: 'cloze', fr: 'Je {finis} à six heures.', en: 'I finish at six.', pl: 'Kończę o szóstej.', hint: 'finir' },
      { type: 'cloze', fr: 'Nous {attendons} le train.', en: 'We are waiting for the train.', pl: 'Czekamy na pociąg.', hint: 'attendre' },
      { type: 'mc', q: 'Elles ___ du thé. (boire)', options: ['boivent', 'buvent', 'boient'], answer: 'boivent' },
      { type: 'mc', q: 'Tu ___ ton manteau ? (mettre)', options: ['mets', 'met', 'mettes'], answer: 'mets' },
      { type: 'type', en: 'I understand.', pl: 'Rozumiem.', answer: 'je comprends' },
    ],
  },
  {
    id: 'g17',
    emoji: '🕰️',
    after: 'u09',
    title: { en: 'Telling the time and the date', pl: 'Godziny i daty' },
    body: `
<p><b class="say">Quelle heure est-il ?</b> — <b class="say">Il est huit heures.</b></p>
<table>
<tr><td>8:00</td><td><b class="say">huit heures</b></td></tr>
<tr><td>8:15</td><td><b class="say">huit heures et quart</b></td></tr>
<tr><td>8:30</td><td><b class="say">huit heures et demie</b></td></tr>
<tr><td>8:45</td><td><b class="say">neuf heures moins le quart</b></td></tr>
<tr><td>8:50</td><td><b class="say">neuf heures moins dix</b></td></tr>
<tr><td>12:00 / 0:00</td><td><b class="say">midi</b> / <b class="say">minuit</b></td></tr>
</table>
<p>Timetables use the 24-hour clock: <b class="say">dix-huit heures trente</b> (18:30). "At" is <b>à</b>: <b class="say">à sept heures</b>.</p>
<h3>Dates</h3>
<p><b class="say">le quatorze juillet</b>, <b class="say">le vingt-cinq décembre</b> — but <b class="say">le premier mai</b>. Months and days take no capital letter.</p>
<div class="callout pl">🇵🇱 Polish uses ordinals for dates (<i>czternastego lipca</i>), French uses plain numbers: <i>le quatorze</i>, not "le quatorzième". Only the 1st is <b>premier</b>. And <i>wpół do dziewiątej</i> is <b>huit</b> heures et demie — French counts from the hour that has passed.</div>`,
    exercises: [
      { type: 'mc', q: 'Il est 8:15.', options: ['Il est huit heures et quart.', 'Il est huit heures quart.', 'Il est quart huit heures.'], answer: 'Il est huit heures et quart.' },
      { type: 'mc', q: 'Il est 7:45.', options: ['Il est huit heures moins le quart.', 'Il est sept heures moins le quart.', 'Il est sept heures et trois quarts.'], answer: 'Il est huit heures moins le quart.' },
      { type: 'mc', q: '1 May', options: ['le premier mai', 'le un mai', 'le une mai'], answer: 'le premier mai' },
      { type: 'cloze', fr: 'Le film commence {à} vingt heures.', en: 'The film starts at 8 p.m.', pl: 'Film zaczyna się o dwudziestej.', hint: 'at' },
      { type: 'cloze', fr: 'Il est une heure et {demie}.', en: 'It is half past one.', pl: 'Jest wpół do drugiej.', hint: 'half' },
      { type: 'cloze', fr: '{Quelle} heure est-il ?', en: 'What time is it?', pl: 'Która godzina?', hint: 'which' },
      { type: 'cloze', fr: 'On est {le} trois mars.', en: 'It is the third of March.', pl: 'Jest trzeci marca.', hint: 'article' },
      { type: 'type', en: "It is ten o'clock.", pl: 'Jest dziesiąta.', answer: 'il est dix heures' },
    ],
  },
  {
    id: 'g18',
    emoji: '📍',
    after: 'u15',
    title: { en: 'Where things are: sur, sous, devant…', pl: 'Gdzie co jest: sur, sous, devant…' },
    body: `
<table>
<tr><td><b class="say">sur</b></td><td>on</td><td><i>na</i></td><td><b class="say">devant</b></td><td>in front of</td><td><i>przed</i></td></tr>
<tr><td><b class="say">sous</b></td><td>under</td><td><i>pod</i></td><td><b class="say">derrière</b></td><td>behind</td><td><i>za</i></td></tr>
<tr><td><b class="say">dans</b></td><td>in</td><td><i>w</i></td><td><b class="say">entre</b></td><td>between</td><td><i>między</i></td></tr>
<tr><td><b class="say">à côté de</b></td><td>next to</td><td><i>obok</i></td><td><b class="say">en face de</b></td><td>opposite</td><td><i>naprzeciwko</i></td></tr>
<tr><td><b class="say">près de</b></td><td>near</td><td><i>blisko</i></td><td><b class="say">loin de</b></td><td>far from</td><td><i>daleko od</i></td></tr>
</table>
<p><b>de + le = du</b>, <b>de + les = des</b>: <b class="say">à côté du lit</b>, <b class="say">près des magasins</b> (but <b class="say">à côté de la gare</b>).</p>
<p><b class="say">Il y a</b> = there is / there are: <b class="say">Il y a un parc près de chez moi.</b></p>
<div class="callout pl">🇵🇱 Polish changes the noun's case after a preposition (<i>na stole, pod stołem, przed domem</i>). French never does — the noun stays the same; only <i>de + le</i> merges into <i>du</i>.</div>`,
    exercises: [
      { type: 'mc', q: 'The cat is under the table. — Le chat est ___ la table.', options: ['sous', 'sur', 'dans'], answer: 'sous' },
      { type: 'mc', q: 'next to the bed — à côté ___ lit', options: ['du', 'de le', 'de la'], answer: 'du' },
      { type: 'mc', q: 'behind = ', options: ['derrière', 'devant', 'dedans'], answer: 'derrière' },
      { type: 'cloze', fr: 'Les clés sont {sur} la table.', en: 'The keys are on the table.', pl: 'Klucze są na stole.', hint: 'on' },
      { type: 'cloze', fr: 'Il y a un café en face {de} la gare.', en: 'There is a café opposite the station.', pl: 'Naprzeciwko dworca jest kawiarnia.', hint: 'of' },
      { type: 'cloze', fr: 'La banque est {entre} la poste et la pharmacie.', en: 'The bank is between the post office and the pharmacy.', pl: 'Bank jest między pocztą a apteką.', hint: 'between' },
      { type: 'cloze', fr: 'Il y {a} deux chambres.', en: 'There are two bedrooms.', pl: 'Są dwie sypialnie.', hint: 'there are' },
      { type: 'type', en: 'The car is in front of the house.', pl: 'Samochód jest przed domem.', answer: 'la voiture est devant la maison' },
    ],
  },
  {
    id: 'g19',
    emoji: '👉',
    after: 'u12',
    title: { en: 'This and that: ce, cet, cette, ces', pl: 'Ten, ta, to: ce, cet, cette, ces' },
    body: `
<table>
<tr><td>masculine</td><td><b class="say">ce livre</b></td><td>this / that book</td></tr>
<tr><td>masculine + vowel or h</td><td><b class="say">cet homme</b>, <b class="say">cet été</b></td><td>this man, this summer</td></tr>
<tr><td>feminine</td><td><b class="say">cette maison</b></td><td>this house</td></tr>
<tr><td>plural</td><td><b class="say">ces enfants</b></td><td>these children</td></tr>
</table>
<p>To contrast "this" and "that", add <b>-ci</b> and <b>-là</b>: <b class="say">ce pull-ci ou ce pull-là ?</b></p>
<div class="callout pl">🇵🇱 <i>ten / ta / to / te</i> map neatly onto <b>ce / cette / ces</b>. French usually does not separate <i>ten</i> from <i>tamten</i> — only with -ci / -là. Useful chunks: <b class="say">ce soir</b> (<i>dziś wieczorem</i>), <b class="say">cette semaine</b> (<i>w tym tygodniu</i>), <b class="say">cet été</b> (<i>tego lata</i>).</div>`,
    exercises: [
      { type: 'mc', q: '___ livre', options: ['ce', 'cet', 'cette'], answer: 'ce' },
      { type: 'mc', q: '___ homme', options: ['ce', 'cet', 'cette'], answer: 'cet' },
      { type: 'mc', q: '___ voiture', options: ['ce', 'cet', 'cette'], answer: 'cette' },
      { type: 'mc', q: '___ chaussures', options: ['ces', 'cettes', 'ce'], answer: 'ces' },
      { type: 'cloze', fr: "Qu'est-ce que tu fais {ce} soir ?", en: 'What are you doing tonight?', pl: 'Co robisz dziś wieczorem?', hint: 'this' },
      { type: 'cloze', fr: 'On part en vacances {cet} été.', en: 'We are going on holiday this summer.', pl: 'Tego lata jedziemy na wakacje.', hint: 'this (été is masculine)' },
      { type: 'cloze', fr: "J'adore {cette} ville !", en: 'I love this town!', pl: 'Uwielbiam to miasto!', hint: 'this' },
      { type: 'type', en: 'this week', pl: 'w tym tygodniu', answer: 'cette semaine' },
    ],
  },
  {
    id: 'g20',
    emoji: '💪',
    after: 'u22',
    title: { en: 'Can, want, must: pouvoir, vouloir, devoir, il faut', pl: 'Móc, chcieć, musieć: pouvoir, vouloir, devoir, il faut' },
    body: `
<table>
<tr><th></th><th>pouvoir (can)</th><th>vouloir (want)</th><th>devoir (must)</th></tr>
<tr><td>je</td><td><b class="say">peux</b></td><td><b class="say">veux</b></td><td><b class="say">dois</b></td></tr>
<tr><td>tu</td><td>peux</td><td>veux</td><td>dois</td></tr>
<tr><td>il / elle</td><td>peut</td><td>veut</td><td>doit</td></tr>
<tr><td>nous</td><td>pouvons</td><td>voulons</td><td>devons</td></tr>
<tr><td>vous</td><td>pouvez</td><td>voulez</td><td>devez</td></tr>
<tr><td>ils / elles</td><td><b class="say">peuvent</b></td><td><b class="say">veulent</b></td><td><b class="say">doivent</b></td></tr>
</table>
<p>The next verb stays in the infinitive: <b class="say">Je peux venir.</b> <b class="say">Tu dois partir ?</b> <b class="say">Nous voulons manger.</b></p>
<div class="callout pl">🇵🇱 Exactly like Polish: <i>mogę przyjść, musisz iść, chcemy jeść</i>. And <b class="say">il faut</b> + infinitive is your old friend <i>trzeba</i>: <b class="say">Il faut acheter du pain.</b> — <i>Trzeba kupić chleb.</i> No person, no change.</div>
<div class="callout tip">💡 To ask politely, use <b class="say">Tu peux m'aider ?</b> or the softer <b class="say">Je voudrais…</b> you already know.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Je {peux} entrer ?', en: 'Can I come in?', pl: 'Mogę wejść?', hint: 'pouvoir' },
      { type: 'cloze', fr: 'Nous {voulons} partir tôt.', en: 'We want to leave early.', pl: 'Chcemy wyjechać wcześnie.', hint: 'vouloir' },
      { type: 'cloze', fr: 'Tu {dois} te reposer.', en: 'You must rest.', pl: 'Musisz odpocząć.', hint: 'devoir' },
      { type: 'cloze', fr: 'Ils {peuvent} venir demain.', en: 'They can come tomorrow.', pl: 'Mogą przyjść jutro.', hint: 'pouvoir' },
      { type: 'cloze', fr: 'Il {faut} acheter du pain.', en: 'We need to buy bread.', pl: 'Trzeba kupić chleb.', hint: 'trzeba' },
      { type: 'mc', q: 'Vous ___ un café ? (want)', options: ['voulez', 'voulons', 'veulez'], answer: 'voulez' },
      { type: 'mc', q: 'After pouvoir, vouloir and devoir, the next verb is…', options: ['in the infinitive', 'conjugated too', 'in the past'], answer: 'in the infinitive' },
      { type: 'type', en: 'I must work.', pl: 'Muszę pracować.', answer: 'je dois travailler' },
    ],
  },
  {
    id: 'g21',
    emoji: '🔮',
    after: 'u21',
    title: { en: 'The future: futur simple', pl: 'Czas przyszły: futur simple' },
    body: `
<p>Take the infinitive and add the endings of <i>avoir</i>: <b>-ai, -as, -a, -ons, -ez, -ont</b>. Verbs in -re drop the final e.</p>
<p><b class="say">je parlerai</b>, <b class="say">tu finiras</b>, <b class="say">il prendra</b>, <b class="say">nous partirons</b>, <b class="say">vous dormirez</b>, <b class="say">ils liront</b></p>
<p>Irregular stems (the endings never change): <b class="say">je serai</b> (être), <b class="say">j'aurai</b> (avoir), <b class="say">j'irai</b> (aller), <b class="say">je ferai</b> (faire), <b class="say">je viendrai</b> (venir), <b class="say">je pourrai</b> (pouvoir), <b class="say">je voudrai</b> (vouloir), <b class="say">je verrai</b> (voir), <b class="say">je saurai</b> (savoir), <b class="say">je devrai</b> (devoir), <b class="say">il faudra</b> (il faut).</p>
<p>In conversation, the near future <b class="say">je vais partir</b> is more common for things about to happen; the futur simple is for plans, promises and predictions: <b class="say">Demain, il fera beau.</b></p>
<div class="callout pl">🇵🇱 Polish has <i>będę robić</i> and <i>zrobię</i>; French has one form for both: <b class="say">je ferai</b>. And after <b>quand</b>, French uses the future just like Polish: <i>Kiedy będę duża…</i> = <b class="say">Quand je serai grande…</b> (English says "when I <i>am</i> big" — you won't make that mistake).</div>`,
    exercises: [
      { type: 'cloze', fr: 'Demain, il {fera} beau.', en: 'Tomorrow the weather will be nice.', pl: 'Jutro będzie ładna pogoda.', hint: 'faire' },
      { type: 'cloze', fr: 'Je te {téléphonerai} ce soir.', en: 'I will call you tonight.', pl: 'Zadzwonię do ciebie wieczorem.', hint: 'téléphoner' },
      { type: 'cloze', fr: 'Nous {serons} à Paris lundi.', en: 'We will be in Paris on Monday.', pl: 'W poniedziałek będziemy w Paryżu.', hint: 'être' },
      { type: 'cloze', fr: 'Tu {auras} le temps ?', en: 'Will you have time?', pl: 'Będziesz mieć czas?', hint: 'avoir' },
      { type: 'cloze', fr: 'Ils {viendront} avec nous.', en: 'They will come with us.', pl: 'Przyjdą z nami.', hint: 'venir' },
      { type: 'mc', q: 'Quand je ___ grande, je serai médecin.', options: ['serai', 'suis'], answer: 'serai' },
      { type: 'mc', q: 'Future stem of « aller »', options: ['ir-', 'all-', 'va-'], answer: 'ir-' },
      { type: 'type', en: 'I will see.', pl: 'Zobaczę.', answer: 'je verrai' },
    ],
  },
  {
    id: 'g22',
    emoji: '⚖️',
    after: 'u24',
    title: { en: 'Comparing: plus, moins, aussi, le meilleur', pl: 'Porównywanie: plus, moins, aussi, le meilleur' },
    body: `
<table>
<tr><td><b class="say">plus grand que</b></td><td>bigger than</td><td><i>większy niż</i></td></tr>
<tr><td><b class="say">moins cher que</b></td><td>less expensive than</td><td><i>tańszy niż</i></td></tr>
<tr><td><b class="say">aussi beau que</b></td><td>as beautiful as</td><td><i>tak piękny jak</i></td></tr>
<tr><td><b class="say">le plus grand</b>, <b class="say">la plus belle</b></td><td>the biggest, the most beautiful</td><td><i>największy, najpiękniejsza</i></td></tr>
</table>
<p>With nouns: <b class="say">plus de temps</b>, <b class="say">moins d'argent</b>, <b class="say">autant de livres</b> (as many books).</p>
<h3>Irregular: good and well</h3>
<p><b>bon → meilleur → le meilleur</b> (adjective): <b class="say">un meilleur film</b>.<br><b>bien → mieux → le mieux</b> (adverb): <b class="say">Elle chante mieux.</b></p>
<div class="callout pl">🇵🇱 This is exactly the Polish split: <i>dobry → lepszy</i> = <b>bon → meilleur</b>, <i>dobrze → lepiej</i> = <b>bien → mieux</b>. If Polish says <i>lepszy</i>, French says <i>meilleur</i>; if <i>lepiej</i>, then <i>mieux</i>. English speakers mix these up; you have a built-in test.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Paris est {plus} grand que Lyon.', en: 'Paris is bigger than Lyon.', pl: 'Paryż jest większy niż Lyon.', hint: 'more' },
      { type: 'cloze', fr: 'Marie est aussi grande {que} sa sœur.', en: 'Marie is as tall as her sister.', pl: 'Marie jest tak wysoka jak jej siostra.', hint: 'as' },
      { type: 'cloze', fr: "C'est le {meilleur} restaurant de la ville.", en: 'It is the best restaurant in town.', pl: 'To najlepsza restauracja w mieście.', hint: 'best (adjective)' },
      { type: 'cloze', fr: 'Elle chante {mieux} que moi.', en: 'She sings better than me.', pl: 'Ona śpiewa lepiej ode mnie.', hint: 'better (adverb)' },
      { type: 'mc', q: "Ce gâteau est ___ que l'autre. (better)", options: ['meilleur', 'mieux', 'plus bon'], answer: 'meilleur' },
      { type: 'mc', q: "J'ai ___ livres que toi. (more)", options: ['plus de', 'plus que', 'plus des'], answer: 'plus de' },
      { type: 'mc', q: 'la ville ___ belle du monde', options: ['la plus', 'le plus', 'plus'], answer: 'la plus' },
      { type: 'type', en: 'It is cheaper.', pl: 'To jest tańsze.', answer: "c'est moins cher / il est moins cher / elle est moins chère" },
    ],
  },
  {
    id: 'g23',
    emoji: '🎯',
    after: 'u25',
    title: { en: 'Little pronouns y and en', pl: 'Małe zaimki y i en' },
    body: `
<p><b>y</b> replaces <b>à + a place or a thing</b>: <b class="say">Tu vas à Paris ? — Oui, j'y vais.</b> · <b class="say">Tu penses à ton examen ? — Oui, j'y pense.</b></p>
<p><b>en</b> replaces <b>de / du / des + a thing</b>, and any quantity: <b class="say">Tu veux du café ? — Oui, j'en veux.</b> · <b class="say">Tu as des enfants ? — Oui, j'en ai deux.</b></p>
<p>Like other object pronouns they go <b>before the verb</b>. You already know two fixed phrases with them: <b class="say">il y a</b> and <b class="say">On y va !</b> (Let's go!).</p>
<div class="callout pl">🇵🇱 <b>y</b> is often Polish <i>tam</i> (<i>idę tam</i> = <b class="say">j'y vais</b>). <b>en</b> has no direct equivalent: think of it as <i>tego / ich</i> with numbers — <i>mam ich dwoje</i> = <b class="say">j'en ai deux</b>. French cannot leave the quantity hanging: <i>j'ai deux</i> alone is wrong.</div>`,
    exercises: [
      { type: 'mc', q: "Tu vas à la plage ? — Oui, j'___ vais.", options: ['y', 'en', 'le'], answer: 'y' },
      { type: 'mc', q: "Tu veux du pain ? — Oui, j'___ veux.", options: ['en', 'y', 'le'], answer: 'en' },
      { type: 'mc', q: 'Vous avez des enfants ? — Oui, nous ___ avons deux.', options: ['en', 'y', 'les'], answer: 'en' },
      { type: 'mc', q: "Tu penses à ton examen ? — Oui, j'___ pense.", options: ['y', 'en', 'lui'], answer: 'y' },
      { type: 'cloze', fr: 'On {y} va !', en: "Let's go!", pl: 'Chodźmy!', hint: 'there' },
      { type: 'cloze', fr: "Il n'{y} a plus de lait.", en: 'There is no more milk.', pl: 'Nie ma już mleka.', hint: 'il ___ a' },
      { type: 'cloze', fr: "Des pommes ? J'{en} prends un kilo.", en: "Apples? I'll take a kilo.", pl: 'Jabłka? Wezmę kilogram.', hint: 'of them' },
      { type: 'type', en: "I'm going there.", pl: 'Idę tam.', answer: "j'y vais" },
    ],
  },
  {
    id: 'g24',
    emoji: '📣',
    after: 'u26',
    title: { en: 'Giving instructions: the imperative', pl: 'Polecenia: tryb rozkazujący' },
    body: `
<p>Use the <i>tu</i>, <i>nous</i> or <i>vous</i> form of the present, without the pronoun:</p>
<table>
<tr><td>tu</td><td><b class="say">Viens !</b></td><td><b class="say">Finis !</b></td><td><b class="say">Mange !</b> (no -s for -er verbs)</td></tr>
<tr><td>nous</td><td><b class="say">Venons !</b></td><td><b class="say">Finissons !</b></td><td><b class="say">Mangeons !</b></td></tr>
<tr><td>vous</td><td><b class="say">Venez !</b></td><td><b class="say">Finissez !</b></td><td><b class="say">Mangez !</b></td></tr>
</table>
<p>Irregular: <b class="say">sois, soyons, soyez</b> (être), <b class="say">aie, ayons, ayez</b> (avoir). Formal letters use <b class="say">veuillez</b> (please…).</p>
<p>Pronouns go <b>after</b> the verb with a hyphen, and me / te become moi / toi: <b class="say">Donne-moi le sel.</b> <b class="say">Lève-toi !</b> In the negative they go back in front: <b class="say">Ne me donne pas ça.</b></p>
<div class="callout pl">🇵🇱 Polish has the same three forms: <i>chodź! chodźmy! chodźcie!</i> = <b class="say">viens ! venons ! venez !</b> The <i>nous</i> form is your <i>-my</i>: <b class="say">Allons-y !</b> — <i>Chodźmy!</i></div>`,
    exercises: [
      { type: 'cloze', fr: '{Viens} ici !', en: 'Come here!', pl: 'Chodź tutaj!', hint: 'venir, tu' },
      { type: 'cloze', fr: '{Mange} ta soupe !', en: 'Eat your soup!', pl: 'Zjedz zupę!', hint: 'manger, tu (no -s!)' },
      { type: 'cloze', fr: '{Allons}-y !', en: "Let's go!", pl: 'Chodźmy!', hint: 'aller, nous' },
      { type: 'cloze', fr: '{Soyez} patients.', en: 'Be patient.', pl: 'Bądźcie cierpliwi.', hint: 'être, vous' },
      { type: 'cloze', fr: "Donne-{moi} le sel, s'il te plaît.", en: 'Give me the salt, please.', pl: 'Podaj mi sól, proszę.', hint: 'me' },
      { type: 'mc', q: "Don't touch!", options: ['Ne touche pas !', 'Touche pas ne !', 'Ne touches pas !'], answer: 'Ne touche pas !' },
      { type: 'mc', q: 'Lève-___ ! (get up, tu)', options: ['toi', 'te', 'tu'], answer: 'toi' },
      { type: 'type', en: 'Listen! (vous)', pl: 'Słuchajcie!', answer: 'écoutez' },
    ],
  },
  {
    id: 'g25',
    emoji: '🔗',
    after: 'u27',
    title: { en: 'Who, which, where: qui, que, où', pl: 'Który, która, gdzie: qui, que, où' },
    body: `
<p>To join two sentences, French chooses the word by its <b>job</b> in the second sentence:</p>
<table>
<tr><td><b>qui</b></td><td>subject — a verb follows</td><td><b class="say">la femme qui parle</b></td></tr>
<tr><td><b>que</b></td><td>object — a subject follows</td><td><b class="say">le livre que je lis</b></td></tr>
<tr><td><b>où</b></td><td>place or time</td><td><b class="say">la ville où j'habite</b>, <b class="say">le jour où…</b></td></tr>
</table>
<p><i>que</i> becomes <i>qu'</i> before a vowel (<b class="say">le film qu'il aime</b>); <i>qui</i> never does.</p>
<div class="callout pl">🇵🇱 Polish uses one word, <i>który</i>, and shows the job with its case: <i>który</i> (mianownik) ≈ <b>qui</b>, <i>którego / którą</i> (biernik) ≈ <b>que</b>, <i>w którym</i> ≈ <b>où</b>. Ask yourself which form of <i>który</i> you would use — the case tells you the French word.</div>`,
    exercises: [
      { type: 'mc', q: 'La femme ___ parle est ma sœur.', options: ['qui', 'que', 'où'], answer: 'qui' },
      { type: 'mc', q: "Le film ___ j'ai vu était super.", options: ['que', 'qui', 'où'], answer: 'que' },
      { type: 'mc', q: "La maison ___ j'habite est vieille.", options: ['où', 'que', 'qui'], answer: 'où' },
      { type: 'mc', q: "C'est le jour ___ on s'est rencontrés.", options: ['où', 'que', 'qui'], answer: 'où' },
      { type: 'cloze', fr: "C'est un ami {qui} habite à Lyon.", en: 'He is a friend who lives in Lyon.', pl: 'To przyjaciel, który mieszka w Lyonie.', hint: 'subject' },
      { type: 'cloze', fr: 'Le gâteau {que} tu as fait est délicieux.', en: 'The cake you made is delicious.', pl: 'Ciasto, które upiekłaś, jest pyszne.', hint: 'object' },
      { type: 'cloze', fr: 'Voici la rue {où} je suis née.', en: 'This is the street where I was born.', pl: 'To ulica, przy której się urodziłam.', hint: 'where' },
      { type: 'type', en: 'the book that I am reading', pl: 'książka, którą czytam', answer: 'le livre que je lis' },
    ],
  },
  {
    id: 'g26',
    emoji: '⏳',
    after: 'u32',
    title: { en: 'Time: depuis, il y a, pendant, dans', pl: 'Czas: depuis, il y a, pendant, dans' },
    body: `
<table>
<tr><td><b class="say">depuis</b></td><td>since / for (still true)</td><td><i>od</i></td><td><b class="say">J'habite ici depuis deux ans.</b></td></tr>
<tr><td><b class="say">il y a</b></td><td>ago</td><td><i>temu</i></td><td><b class="say">Je suis arrivée il y a trois jours.</b></td></tr>
<tr><td><b class="say">pendant</b></td><td>for (finished)</td><td><i>przez</i></td><td><b class="say">J'ai dormi pendant huit heures.</b></td></tr>
<tr><td><b class="say">dans</b></td><td>in (future)</td><td><i>za</i></td><td><b class="say">Je pars dans une semaine.</b></td></tr>
<tr><td><b class="say">en</b></td><td>within (how long it takes)</td><td><i>w</i></td><td><b class="say">J'ai lu le livre en deux jours.</b></td></tr>
</table>
<div class="callout pl">🇵🇱 With <b>depuis</b>, French uses the present, exactly like Polish: <i>Mieszkam tu od dwóch lat</i> = <b class="say">J'habite ici depuis deux ans.</b> English needs "I have been living"; you don't. And <i>za tydzień</i> is <b>dans</b>, not <i>en</i> — <i>w tydzień</i> (how long it took) is <b>en</b>.</div>`,
    exercises: [
      { type: 'mc', q: "J'apprends le français ___ un an. (od roku)", options: ['depuis', 'il y a', 'pendant'], answer: 'depuis' },
      { type: 'mc', q: 'Il est parti ___ dix minutes. (temu)', options: ['il y a', 'depuis', 'dans'], answer: 'il y a' },
      { type: 'mc', q: 'Le train part ___ cinq minutes. (za)', options: ['dans', 'en', 'il y a'], answer: 'dans' },
      { type: 'mc', q: "J'ai fait le travail ___ une heure. (w godzinę)", options: ['en', 'dans', 'depuis'], answer: 'en' },
      { type: 'cloze', fr: 'Nous avons parlé {pendant} deux heures.', en: 'We talked for two hours.', pl: 'Rozmawialiśmy przez dwie godziny.', hint: 'for (finished)' },
      { type: 'cloze', fr: 'Elle habite à Paris {depuis} 2020.', en: 'She has lived in Paris since 2020.', pl: 'Mieszka w Paryżu od 2020 roku.', hint: 'since' },
      { type: 'cloze', fr: "Je l'ai vu il {y} a une semaine.", en: 'I saw him a week ago.', pl: 'Widziałam go tydzień temu.', hint: 'il ___ a' },
      { type: 'type', en: 'in two days (from now)', pl: 'za dwa dni', answer: 'dans deux jours' },
    ],
  },
  {
    id: 'g27',
    emoji: '🏃',
    after: 'u33',
    title: { en: 'How: adverbs in -ment, bien and bon', pl: 'Jak: przysłówki na -ment, bien i bon' },
    body: `
<p>Most adverbs = feminine adjective + <b>-ment</b>:</p>
<p><b class="say">lent → lente → lentement</b> · <b class="say">heureux → heureuse → heureusement</b> · <b class="say">doux → douce → doucement</b></p>
<p>Adjectives ending in a vowel use the masculine: <b class="say">vrai → vraiment</b>, <b class="say">poli → poliment</b>. Endings -ant / -ent give <b>-amment / -emment</b>, both said [amɑ̃]: <b class="say">constamment</b>, <b class="say">évidemment</b>.</p>
<p>Irregular: <b>bon → bien</b>, <b>mauvais → mal</b>. Short adverbs sit between the auxiliary and the participle: <b class="say">J'ai bien dormi.</b></p>
<div class="callout pl">🇵🇱 -ment plays the role of Polish -o / -e: <i>szybki → szybko</i>, <i>prawdziwy → prawdziwie</i>. And <i>dobry / dobrze</i> is <b>bon / bien</b>: the cake is <b class="say">bon</b> (<i>dobre</i>), she sings <b class="say">bien</b> (<i>dobrze</i>).</div>`,
    exercises: [
      { type: 'cloze', fr: "Parlez plus {lentement}, s'il vous plaît.", en: 'Speak more slowly, please.', pl: 'Proszę mówić wolniej.', hint: 'lent' },
      { type: 'cloze', fr: '{Heureusement}, il ne pleut pas.', en: 'Luckily, it is not raining.', pl: 'Na szczęście nie pada.', hint: 'heureux' },
      { type: 'cloze', fr: 'Tu parles très {bien} français !', en: 'You speak French very well!', pl: 'Bardzo dobrze mówisz po francusku!', hint: 'well' },
      { type: 'cloze', fr: "C'est {vraiment} gentil.", en: 'That is really kind.', pl: 'To naprawdę miłe.', hint: 'vrai' },
      { type: 'mc', q: 'Ce gâteau est très ___ !', options: ['bon', 'bien'], answer: 'bon' },
      { type: 'mc', q: 'Il chante ___.', options: ['bien', 'bon'], answer: 'bien' },
      { type: 'mc', q: 'évident → ', options: ['évidemment', 'évidentement', 'évidamment'], answer: 'évidemment' },
      { type: 'mc', q: "J'ai ___ dormi. (well)", options: ['bien', 'bon'], answer: 'bien' },
    ],
  },
  {
    id: 'g28',
    emoji: '🌐',
    after: 'u31',
    title: { en: 'All, every, some: tout, chaque, quelques', pl: 'Wszystko, każdy, kilka: tout, chaque, quelques' },
    body: `
<table>
<tr><td><b class="say">tout le temps</b></td><td>all the time</td><td><b class="say">toute la journée</b></td><td>all day</td></tr>
<tr><td><b class="say">tous les jours</b></td><td>every day</td><td><b class="say">toutes les semaines</b></td><td>every week</td></tr>
<tr><td><b class="say">chaque jour</b></td><td>each day</td><td><b class="say">quelques amis</b></td><td>a few friends</td></tr>
<tr><td><b class="say">quelqu'un</b></td><td>somebody</td><td><b class="say">quelque chose</b></td><td>something</td></tr>
<tr><td><b class="say">plusieurs</b></td><td>several</td><td><b class="say">certains</b></td><td>some (people)</td></tr>
</table>
<p><b>tout</b> agrees: tout / toute / tous / toutes. As a pronoun, <i>tous</i> is said [tus]: <b class="say">Ils sont tous là.</b></p>
<div class="callout pl">🇵🇱 <i>codziennie</i> = <b class="say">tous les jours</b> (literally "all the days"); <i>każdego dnia</i> = <b class="say">chaque jour</b>. <b>chaque</b> never takes a plural, just like <i>każdy</i>. "Something + adjective" needs <b>de</b>: <i>coś ciepłego</i> = <b class="say">quelque chose de chaud</b> — almost the Polish genitive.</div>`,
    exercises: [
      { type: 'mc', q: '___ les jours', options: ['tous', 'toutes', 'tout'], answer: 'tous' },
      { type: 'mc', q: '___ la journée', options: ['toute', 'tout', 'toutes'], answer: 'toute' },
      { type: 'mc', q: '___ jour (każdy)', options: ['chaque', 'chaques', 'tous'], answer: 'chaque' },
      { type: 'cloze', fr: "J'ai {quelques} questions.", en: 'I have a few questions.', pl: 'Mam kilka pytań.', hint: 'a few' },
      { type: 'cloze', fr: "Il y a {quelqu'un} ?", en: 'Is anybody there?', pl: 'Jest tu ktoś?', hint: 'somebody' },
      { type: 'cloze', fr: 'Je voudrais quelque chose {de} chaud.', en: 'I would like something hot.', pl: 'Chciałabym coś ciepłego.', hint: '+ adjective' },
      { type: 'cloze', fr: 'Ils sont {tous} venus.', en: 'They all came.', pl: 'Wszyscy przyszli.', hint: 'all' },
      { type: 'type', en: 'every week', pl: 'co tydzień', answer: 'toutes les semaines / chaque semaine' },
    ],
  },
  {
    id: 'g29',
    emoji: '🌈',
    after: 'u34',
    title: { en: 'Would: the conditional', pl: 'Tryb przypuszczający: conditionnel' },
    body: `
<p>Future stem + imparfait endings <b>-ais, -ais, -ait, -ions, -iez, -aient</b>:</p>
<p><b class="say">je parlerais</b>, <b class="say">tu finirais</b>, <b class="say">il prendrait</b>, <b class="say">nous serions</b>, <b class="say">vous auriez</b>, <b class="say">elles iraient</b></p>
<p>The irregular stems are the same as in the future: ser-, aur-, ir-, fer-, pourr-, voudr-, devr-, viendr-, verr-, saur-, <b class="say">il faudrait</b>.</p>
<table>
<tr><td>politeness</td><td><b class="say">Pourriez-vous m'aider ?</b></td></tr>
<tr><td>advice</td><td><b class="say">Tu devrais dormir.</b> <b class="say">À ta place, je partirais.</b></td></tr>
<tr><td>wishes</td><td><b class="say">J'aimerais voyager.</b></td></tr>
<tr><td>unconfirmed news</td><td><b class="say">Le ministre serait malade.</b> (reportedly)</td></tr>
</table>
<div class="callout pl">🇵🇱 This is Polish <i>-bym, -byś, -by</i> glued into one word: <i>chciałabym</i> = <b>je voudrais</b>, <i>powinnaś</i> = <b>tu devrais</b>, <i>mógłbyś</i> = <b>tu pourrais</b>, <i>trzeba by</i> = <b>il faudrait</b>.</div>
<div class="callout tip">👂 <b class="say">je parlerai</b> (future) and <b class="say">je parlerais</b> (conditional) sound almost the same. In writing, the -s matters; in speech, context does the work.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Tu {devrais} te reposer.', en: 'You should rest.', pl: 'Powinnaś odpocząć.', hint: 'devoir' },
      { type: 'cloze', fr: '{Pourriez}-vous répéter ?', en: 'Could you repeat?', pl: 'Czy mógłby pan powtórzyć?', hint: 'pouvoir, vous' },
      { type: 'cloze', fr: "J'{aimerais} vivre à Paris.", en: 'I would like to live in Paris.', pl: 'Chciałabym mieszkać w Paryżu.', hint: 'aimer' },
      { type: 'cloze', fr: 'À ta place, je {serais} prudente.', en: 'If I were you, I would be careful.', pl: 'Na twoim miejscu byłabym ostrożna.', hint: 'être' },
      { type: 'cloze', fr: 'Il {faudrait} partir plus tôt.', en: 'We ought to leave earlier.', pl: 'Trzeba by wyjechać wcześniej.', hint: 'il faut' },
      { type: 'mc', q: 'faire, nous (conditional)', options: ['nous ferions', 'nous faisions', 'nous ferons'], answer: 'nous ferions' },
      { type: 'mc', q: 'The most polite way to ask for something:', options: ['Je voudrais…', 'Je veux…', 'Je voudrai…'], answer: 'Je voudrais…' },
      { type: 'type', en: 'I would come.', pl: 'Przyszłabym.', answer: 'je viendrais' },
    ],
  },
  {
    id: 'g30',
    emoji: '🎲',
    after: 'u34',
    title: { en: 'If…: si-clauses', pl: 'Jeśli… / gdyby…: zdania z si' },
    body: `
<table>
<tr><th>real possibility</th><td><b>si + présent → futur</b></td><td><b class="say">S'il fait beau, on ira à la plage.</b></td></tr>
<tr><th>imagined</th><td><b>si + imparfait → conditionnel</b></td><td><b class="say">Si j'avais le temps, j'apprendrais le piano.</b></td></tr>
</table>
<p>Never put the future or the conditional right after <b>si</b>. <i>si + il</i> = <b>s'il</b> (but <i>si elle</i>).</p>
<p>Bonus: <b>si on</b> + imparfait makes a suggestion: <b class="say">Si on allait au cinéma ?</b> — How about going to the cinema?</p>
<div class="callout pl">🇵🇱 Polish splits these the same way: <i>jeśli</i> (real) vs <i>gdyby</i> (imagined). But Polish puts <i>-by</i> in both halves (<i>Gdybym miała czas, nauczyłabym się</i>), while French uses the imparfait after si: <b>Si j'avais</b>… — like English "if I <i>had</i>". "Si j'aurais" is the classic mistake.</div>`,
    exercises: [
      { type: 'mc', q: "S'il pleut demain, je ___ à la maison.", options: ['resterai', 'resterais', 'restais'], answer: 'resterai' },
      { type: 'mc', q: "Si j'___ riche, j'achèterais une maison.", options: ['étais', 'serais', 'suis'], answer: 'étais' },
      { type: 'mc', q: 'Si tu venais, je ___ contente.', options: ['serais', 'serai', 'suis'], answer: 'serais' },
      { type: 'cloze', fr: "Si j'{avais} le temps, je lirais plus.", en: 'If I had time, I would read more.', pl: 'Gdybym miała czas, czytałabym więcej.', hint: 'avoir' },
      { type: 'cloze', fr: "S'il fait beau, nous {irons} à la plage.", en: 'If the weather is nice, we will go to the beach.', pl: 'Jeśli będzie ładnie, pójdziemy na plażę.', hint: 'aller' },
      { type: 'cloze', fr: 'Si on {partait} ce soir ?', en: 'How about leaving tonight?', pl: 'Może wyjedziemy dziś wieczorem?', hint: 'partir' },
      { type: 'cloze', fr: "Qu'est-ce que tu {ferais} si tu gagnais au loto ?", en: 'What would you do if you won the lottery?', pl: 'Co byś zrobiła, gdybyś wygrała w totka?', hint: 'faire' },
      { type: 'type', en: 'If I could, I would come.', pl: 'Gdybym mogła, przyszłabym.', answer: 'si je pouvais, je viendrais' },
    ],
  },
  {
    id: 'g31',
    emoji: '⏮️',
    after: 'u35',
    title: { en: 'Had done: the plus-que-parfait', pl: 'Czas zaprzeszły: plus-que-parfait' },
    body: `
<p>The past before another past: <b>imparfait of avoir / être + past participle</b>.</p>
<p><b class="say">Quand je suis arrivée, le film avait déjà commencé.</b> — When I arrived, the film had already started.</p>
<table>
<tr><td><b class="say">j'avais mangé</b></td><td><b class="say">j'étais parti(e)</b></td></tr>
<tr><td><b class="say">nous avions fini</b></td><td><b class="say">nous étions rentré(e)s</b></td></tr>
</table>
<p>Same auxiliary and same agreement as in the passé composé. A very common regret: <b class="say">Si j'avais su !</b> — If only I had known!</p>
<div class="callout pl">🇵🇱 Polish has almost lost its pluperfect (<i>byłam poszła</i> sounds archaic), so it shows the order with words like <i>już</i> or <i>wcześniej</i>: <i>Kiedy przyszłam, film już się zaczął.</i> French marks it with the tense: <b>avait commencé</b>. Ask yourself: did it happen before another past moment? Then it's plus-que-parfait.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Quand je suis arrivée, il {était} déjà parti.', en: 'When I arrived, he had already left.', pl: 'Kiedy przyszłam, już wyszedł.', hint: 'être' },
      { type: 'cloze', fr: "Elle m'a dit qu'elle {avait} perdu ses clés.", en: 'She told me she had lost her keys.', pl: 'Powiedziała mi, że zgubiła klucze.', hint: 'avoir' },
      { type: 'cloze', fr: 'Nous avions {fini} avant midi.', en: 'We had finished before noon.', pl: 'Skończyliśmy przed południem.', hint: 'finir' },
      { type: 'cloze', fr: "Si j'avais {su} !", en: 'If only I had known!', pl: 'Gdybym tylko wiedziała!', hint: 'savoir' },
      { type: 'mc', q: 'Ils ___ déjà mangé quand on est arrivés.', options: ['avaient', 'étaient', 'ont'], answer: 'avaient' },
      { type: 'mc', q: "Je ne savais pas qu'elle ___ partie.", options: ['était', 'avait', 'sera'], answer: 'était' },
      { type: 'mc', q: 'The plus-que-parfait is built with…', options: ['the imparfait of avoir / être + participle', 'the present of avoir / être + participle', 'the future stem + -ais'], answer: 'the imparfait of avoir / être + participle' },
      { type: 'type', en: 'I had forgotten.', pl: 'Zapomniałam (wcześniej).', answer: "j'avais oublié" },
    ],
  },
  {
    id: 'g32',
    emoji: '🧪',
    after: 'u36',
    title: { en: 'The subjunctive: forms and il faut que', pl: 'Tryb łączący: formy i il faut que' },
    body: `
<p>The <b>subjonctif</b> is the mood for what is wanted, needed or felt rather than stated as fact. It almost always comes after <b>que</b>.</p>
<p>Take the <i>ils</i> form of the present, drop -ent, add <b>-e, -es, -e, -ions, -iez, -ent</b>: ils prennent → <b class="say">que je prenne</b>, ils finissent → <b class="say">que tu finisses</b>. For most verbs <i>nous</i> and <i>vous</i> look like the imparfait: <b class="say">que nous prenions</b>.</p>
<p>Seven irregulars to learn by heart: <b class="say">que je sois</b> (être), <b class="say">que j'aie</b> (avoir), <b class="say">que j'aille</b> (aller), <b class="say">que je fasse</b> (faire), <b class="say">que je puisse</b> (pouvoir), <b class="say">que je sache</b> (savoir), <b class="say">que je veuille</b> (vouloir).</p>
<h3>il faut que</h3>
<p><b class="say">Il faut que je parte.</b> — I have to go. <b class="say">Il faut que tu sois patiente.</b> — You have to be patient.</p>
<div class="callout pl">🇵🇱 Polish has a cousin of the subjunctive: <i>żeby</i> + past form. <i>Chcę, żebyś przyszła</i> = <b class="say">Je veux que tu viennes.</b> <i>Trzeba, żebym wyszła</i> = <b class="say">Il faut que je parte.</b> Rule of thumb: where Polish says <i>żeby</i>, French usually needs the subjonctif.</div>
<div class="callout tip">👂 For -er verbs, <i>je, tu, il, ils</i> sound exactly like the present (<i>que je parle</i>). You only hear the subjunctive in the irregulars and in nous / vous, so focus on those.</div>`,
    exercises: [
      { type: 'cloze', fr: 'Il faut que je {parte}.', en: 'I have to go.', pl: 'Muszę iść.', hint: 'partir' },
      { type: 'cloze', fr: 'Il faut que tu {sois} à l’heure.', en: 'You have to be on time.', pl: 'Musisz być na czas.', hint: 'être' },
      { type: 'cloze', fr: 'Il faut que nous {fassions} les courses.', en: 'We have to do the shopping.', pl: 'Musimy zrobić zakupy.', hint: 'faire' },
      { type: 'cloze', fr: "Il faut qu'elle {aille} chez le médecin.", en: 'She has to go to the doctor.', pl: 'Ona musi iść do lekarza.', hint: 'aller' },
      { type: 'cloze', fr: 'Il faut que vous {ayez} vos passeports.', en: 'You need to have your passports.', pl: 'Musicie mieć paszporty.', hint: 'avoir' },
      { type: 'mc', q: 'que je ___ (prendre)', options: ['prenne', 'prends', 'prendrai'], answer: 'prenne' },
      { type: 'mc', q: 'que tu ___ (finir)', options: ['finisses', 'finis', 'finiras'], answer: 'finisses' },
      { type: 'type', en: 'I have to work. (il faut que…)', pl: 'Muszę pracować.', answer: 'il faut que je travaille' },
    ],
  },
  {
    id: 'g33',
    emoji: '💞',
    after: 'u39',
    title: { en: 'Subjunctive after wishes, feelings and doubt', pl: 'Subjonctif po życzeniach, uczuciach i wątpliwościach' },
    body: `
<table>
<tr><td>wanting</td><td>vouloir que, aimer que, préférer que</td><td><b class="say">Je veux que tu viennes.</b></td></tr>
<tr><td>feelings</td><td>être content(e) que, avoir peur que, regretter que</td><td><b class="say">Je suis contente que tu sois là.</b></td></tr>
<tr><td>doubt</td><td>douter que, je ne pense pas que, je ne crois pas que</td><td><b class="say">Je ne crois pas qu'il vienne.</b></td></tr>
<tr><td>necessity, possibility</td><td>il faut que, il est possible que, il est important que</td><td><b class="say">Il est possible qu'il pleuve.</b></td></tr>
</table>
<p>Facts and beliefs take the normal indicative: <b class="say">Je pense qu'il vient.</b> <b class="say">Je sais qu'elle est là.</b> <b class="say">J'espère que tu vas bien.</b></p>
<p>Same person in both halves? Use the infinitive: <b class="say">Je veux partir.</b> (not "je veux que je parte").</p>
<div class="callout pl">🇵🇱 Polish makes the same split: <i>Chcę, <b>żebyś</b> przyszła</i> → subjonctif; <i>Myślę, <b>że</b> przyjdzie</i> → indicative. Watch out for <b>espérer</b>: <i>mam nadzieję, że…</i> uses <i>że</i>, and French uses the indicative too.</div>`,
    exercises: [
      { type: 'mc', q: 'Je veux que tu ___ avec moi.', options: ['viennes', 'viens', 'viendras'], answer: 'viennes' },
      { type: 'mc', q: "Je pense qu'il ___ raison.", options: ['a', 'ait'], answer: 'a' },
      { type: 'mc', q: "Je ne pense pas qu'il ___ raison.", options: ['ait', 'a'], answer: 'ait' },
      { type: 'mc', q: 'J’espère que tu ___ bien.', options: ['vas', 'ailles'], answer: 'vas' },
      { type: 'cloze', fr: 'Je suis contente que tu {sois} là.', en: "I'm glad you're here.", pl: 'Cieszę się, że jesteś.', hint: 'être' },
      { type: 'cloze', fr: "J'ai peur qu'il {fasse} froid.", en: "I'm afraid it will be cold.", pl: 'Boję się, że będzie zimno.', hint: 'faire' },
      { type: 'cloze', fr: 'Mes parents veulent que je {sache} conduire.', en: 'My parents want me to know how to drive.', pl: 'Rodzice chcą, żebym umiała prowadzić.', hint: 'savoir' },
      { type: 'type', en: 'I want to leave.', pl: 'Chcę wyjść.', answer: 'je veux partir' },
    ],
  },
  {
    id: 'g34',
    emoji: '🪢',
    after: 'u44',
    title: { en: 'Linking ideas: cause, contrast, purpose', pl: 'Łączenie myśli: przyczyna, kontrast, cel' },
    body: `
<table>
<tr><th>cause</th><td><b class="say">parce que</b> (because), <b class="say">puisque</b> (since), <b class="say">grâce à</b> (thanks to), <b class="say">à cause de</b> (because of)</td></tr>
<tr><th>contrast</th><td><b class="say">pourtant</b> (yet), <b class="say">alors que</b> (whereas), <b class="say">malgré</b> + noun (despite), <b class="say">bien que</b> + subjonctif (although)</td></tr>
<tr><th>purpose</th><td><b class="say">pour</b> + infinitive, <b class="say">pour que</b> + subjonctif, <b class="say">afin de</b> (in order to, formal)</td></tr>
<tr><th>consequence</th><td><b class="say">donc</b>, <b class="say">alors</b>, <b class="say">c'est pourquoi</b> (that's why)</td></tr>
</table>
<p><b class="say">Bien qu'il soit tard, je travaille encore.</b> · <b class="say">Je t'explique pour que tu comprennes.</b></p>
<div class="callout pl">🇵🇱 The same pairs exist in Polish: <i>dzięki</i> = <b>grâce à</b> (a good result), <i>przez / z powodu</i> = <b>à cause de</b> (a bad one); <i>skoro</i> = <b>puisque</b>; <i>chociaż</i> = <b>bien que</b>; <i>żeby</i> = <b>pour que</b>. The last two take the subjonctif, just as <i>żeby</i> takes its special form in Polish.</div>`,
    exercises: [
      { type: 'mc', q: '___ la pluie, on est sortis.', options: ['Malgré', 'Bien que', 'Pourtant'], answer: 'Malgré' },
      { type: 'mc', q: "Bien qu'il ___ tard, je travaille encore.", options: ['soit', 'est'], answer: 'soit' },
      { type: 'mc', q: "J'ai réussi ___ toi !", options: ['grâce à', 'à cause de'], answer: 'grâce à' },
      { type: 'mc', q: 'Le train est en retard ___ la neige.', options: ['à cause de', 'grâce à', 'parce que'], answer: 'à cause de' },
      { type: 'cloze', fr: 'Je parle lentement {pour} que tu comprennes.', en: 'I speak slowly so that you understand.', pl: 'Mówię powoli, żebyś zrozumiała.', hint: 'so that' },
      { type: 'cloze', fr: "Il est riche, {pourtant} il n'est pas heureux.", en: "He is rich, yet he isn't happy.", pl: 'Jest bogaty, a jednak nie jest szczęśliwy.', hint: 'yet' },
      { type: 'cloze', fr: '{Puisque} tu es là, aide-moi.', en: "Since you're here, help me.", pl: 'Skoro tu jesteś, pomóż mi.', hint: 'since' },
      { type: 'type', en: 'thanks to you', pl: 'dzięki tobie', answer: 'grâce à toi' },
    ],
  },
  {
    id: 'g35',
    emoji: '🔍',
    after: 'u38',
    title: { en: 'dont, ce qui, ce que', pl: 'dont, ce qui, ce que' },
    body: `
<p><b>dont</b> replaces <b>de + something</b>. Parler de → <b class="say">le film dont je parle</b>; avoir besoin de → <b class="say">le livre dont j'ai besoin</b>. It also means "whose": <b class="say">une amie dont le frère est médecin</b>.</p>
<p><b>ce qui / ce que</b> = "what" when there is no noun to refer to. The qui / que choice works as before:</p>
<p><b class="say">Ce qui m'intéresse, c'est l'histoire.</b> (subject — a verb follows)<br><b class="say">Je ne sais pas ce que tu veux.</b> (object — a subject follows)</p>
<div class="callout pl">🇵🇱 <b>dont</b> ≈ every <i>który</i> that Polish pairs with <i>o</i> or a genitive: <i>film, o którym mówię</i>; <i>przyjaciółka, której brat…</i>. And <b>ce que / ce qui</b> = <i>to, co</i>: <i>Nie wiem, czego chcesz</i> = <b>Je ne sais pas ce que tu veux</b>; <i>To, co mnie interesuje…</i> = <b>Ce qui m'intéresse…</b></div>`,
    exercises: [
      { type: 'mc', q: 'Le livre ___ je t’ai parlé.', options: ['dont', 'que', 'où'], answer: 'dont' },
      { type: 'mc', q: "Voilà l'outil ___ j'ai besoin.", options: ['dont', 'que', 'qui'], answer: 'dont' },
      { type: 'mc', q: '___ me plaît, c’est le calme.', options: ['Ce qui', 'Ce que', 'Qui'], answer: 'Ce qui' },
      { type: 'mc', q: 'Dis-moi ___ tu penses.', options: ['ce que', 'ce qui', 'que'], answer: 'ce que' },
      { type: 'cloze', fr: "J'ai une amie {dont} le père est pilote.", en: 'I have a friend whose father is a pilot.', pl: 'Mam przyjaciółkę, której tata jest pilotem.', hint: 'whose' },
      { type: 'cloze', fr: 'Fais ce {que} tu veux.', en: 'Do what you want.', pl: 'Rób, co chcesz.', hint: 'object' },
      { type: 'cloze', fr: "C'est la ville {dont} je rêve.", en: 'It is the town I dream of.', pl: 'To miasto, o którym marzę.', hint: 'rêver de' },
      { type: 'type', en: 'what I want', pl: 'to, czego chcę', answer: 'ce que je veux' },
    ],
  },
  {
    id: 'g36',
    emoji: '🏃‍♀️',
    after: 'u37',
    title: { en: 'While doing: the gérondif (en + -ant)', pl: 'Robiąc coś: gérondif (en + -ant)' },
    body: `
<p>Take the <i>nous</i> form, replace -ons with <b>-ant</b>, put <b>en</b> in front:</p>
<p>nous parlons → <b class="say">en parlant</b> · nous finissons → <b class="say">en finissant</b> · nous faisons → <b class="say">en faisant</b><br>Three irregulars: <b class="say">en étant</b>, <b class="say">en ayant</b>, <b class="say">en sachant</b>.</p>
<table>
<tr><td>while</td><td><b class="say">Je chante en cuisinant.</b></td></tr>
<tr><td>by (how)</td><td><b class="say">On apprend en pratiquant.</b></td></tr>
<tr><td>when / on</td><td><b class="say">En arrivant, j'ai vu Paul.</b></td></tr>
</table>
<div class="callout pl">🇵🇱 The gérondif is your <i>-ąc</i>: <i>śpiewam, gotując</i> = <b>je chante en cuisinant</b>; <i>ucząc się</i> = <b>en apprenant</b>. And the rule is the same as in Polish: both actions must be done by the same person.</div>`,
    exercises: [
      { type: 'cloze', fr: "J'écoute de la musique en {travaillant}.", en: 'I listen to music while working.', pl: 'Słucham muzyki, pracując.', hint: 'travailler' },
      { type: 'cloze', fr: 'On apprend en {faisant} des erreurs.', en: 'You learn by making mistakes.', pl: 'Uczymy się, popełniając błędy.', hint: 'faire' },
      { type: 'cloze', fr: "En {arrivant} à Paris, j'ai appelé ma mère.", en: 'When I arrived in Paris, I called my mum.', pl: 'Po przyjeździe do Paryża zadzwoniłam do mamy.', hint: 'arriver' },
      { type: 'cloze', fr: 'Ne parle pas en {mangeant} !', en: "Don't talk while eating!", pl: 'Nie mów z pełnymi ustami!', hint: 'manger (nous mangeons)' },
      { type: 'mc', q: 'en ___ (être)', options: ['étant', 'êtant', 'soyant'], answer: 'étant' },
      { type: 'mc', q: 'en ___ (finir)', options: ['finissant', 'finant', 'finisant'], answer: 'finissant' },
      { type: 'mc', q: 'en ___ (avoir)', options: ['ayant', 'avant', 'avoyant'], answer: 'ayant' },
      { type: 'type', en: 'while reading', pl: 'czytając', answer: 'en lisant' },
    ],
  },
  {
    id: 'g37',
    emoji: '🗨️',
    after: 'u46',
    title: { en: 'Reported speech: he said that…', pl: 'Mowa zależna: powiedział, że…' },
    body: `
<p>« Je suis fatigué. » → <b class="say">Il dit qu'il est fatigué.</b></p>
<table>
<tr><td>yes / no question</td><td><b>si</b></td><td><b class="say">Elle me demande si je viens.</b></td></tr>
<tr><td>question word</td><td>stays</td><td><b class="say">Il demande où tu habites.</b></td></tr>
<tr><td>qu'est-ce que</td><td><b>ce que</b></td><td><b class="say">Je me demande ce qu'il veut.</b></td></tr>
<tr><td>order</td><td><b>de</b> + infinitive</td><td><b class="say">Il m'a dit de partir.</b></td></tr>
</table>
<h3>After a past verb (il a dit, elle a demandé), the tenses step back</h3>
<table>
<tr><td>présent → imparfait</td><td><b class="say">Il a dit qu'il était fatigué.</b></td></tr>
<tr><td>passé composé → plus-que-parfait</td><td><b class="say">Il a dit qu'il avait fini.</b></td></tr>
<tr><td>futur → conditionnel</td><td><b class="say">Il a dit qu'il viendrait.</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Polish keeps the original tense: <i>Powiedział, że jest zmęczony.</i> French shifts it back, like English: <b>Il a dit qu'il était fatigué.</b> Polish <i>czy</i> in an indirect question is <b>si</b>: <i>Pyta, czy przyjdę</i> = <b>Il demande si je viens</b>.</div>`,
    exercises: [
      { type: 'mc', q: '« Tu viens ? » → Il me demande ___ je viens.', options: ['si', 'que', 'ce que'], answer: 'si' },
      { type: 'mc', q: '« Je suis malade. » → Hier, elle a dit qu’elle ___ malade.', options: ['était', 'sera', 'soit'], answer: 'était' },
      { type: 'mc', q: '« Je viendrai. » → Il a dit qu’il ___.', options: ['viendrait', 'venait', 'vienne'], answer: 'viendrait' },
      { type: 'mc', q: '« Qu’est-ce que tu veux ? » → Il demande ___ je veux.', options: ['ce que', "qu'est-ce que", 'si'], answer: 'ce que' },
      { type: 'cloze', fr: "Il m'a dit {de} fermer la porte.", en: 'He told me to close the door.', pl: 'Kazał mi zamknąć drzwi.', hint: '+ infinitive' },
      { type: 'cloze', fr: "Elle a dit qu'elle {avait} fini.", en: 'She said she had finished.', pl: 'Powiedziała, że skończyła.', hint: 'avoir' },
      { type: 'cloze', fr: 'Je me demande {où} il habite.', en: 'I wonder where he lives.', pl: 'Zastanawiam się, gdzie on mieszka.', hint: 'where' },
      { type: 'type', en: "She's asking if I'm coming.", pl: 'Pyta, czy przyjdę.', answer: 'elle demande si je viens' },
    ],
  },
  {
    id: 'g38',
    emoji: '🏗️',
    after: 'u35',
    title: { en: 'The passive, and how French avoids it', pl: 'Strona bierna i jak Francuzi jej unikają' },
    body: `
<p><b>être + past participle</b> (agreeing with the subject) + <b>par</b>:</p>
<p><b class="say">La maison a été construite en 1900.</b> · <b class="say">Le président est élu par les citoyens.</b> · <b class="say">Les résultats seront publiés demain.</b></p>
<p>The tense sits on <i>être</i>: est construit (present), a été construit (past), sera construit (future).</p>
<p>French uses the passive less than English. In speech, <b>on</b> is the usual choice: <b class="say">On m'a volé mon vélo.</b> (My bike was stolen.) A reflexive verb also works: <b class="say">Ça se mange froid.</b> (It's eaten cold.)</p>
<div class="callout pl">🇵🇱 Polish has the same <i>został zbudowany</i>, and French <b>on</b> often matches the Polish impersonal forms: <i>Ukradziono mi rower</i> = <b class="say">On m'a volé mon vélo.</b> <i>Mówi się, że…</i> = <b class="say">On dit que…</b></div>`,
    exercises: [
      { type: 'cloze', fr: 'Ce livre a été {écrit} par Victor Hugo.', en: 'This book was written by Victor Hugo.', pl: 'Ta książka została napisana przez Victora Hugo.', hint: 'écrire' },
      { type: 'cloze', fr: 'La ville a été fondée {par} les Romains.', en: 'The town was founded by the Romans.', pl: 'Miasto zostało założone przez Rzymian.', hint: 'by' },
      { type: 'cloze', fr: 'Les résultats {seront} publiés demain.', en: 'The results will be published tomorrow.', pl: 'Wyniki zostaną opublikowane jutro.', hint: 'être, future' },
      { type: 'cloze', fr: "{On} m'a volé mon portefeuille.", en: 'My wallet was stolen.', pl: 'Ukradziono mi portfel.', hint: 'impersonal' },
      { type: 'mc', q: 'La lettre a été ___ hier.', options: ['envoyée', 'envoyé', 'envoyer'], answer: 'envoyée' },
      { type: 'mc', q: 'The passive is built with…', options: ['être + participle', 'avoir + participle', 'aller + infinitive'], answer: 'être + participle' },
      { type: 'mc', q: 'Ce vin ___ boit frais. (is drunk)', options: ['se', 'est', 'a'], answer: 'se' },
      { type: 'type', en: 'It is said that…', pl: 'Mówi się, że…', answer: 'on dit que' },
    ],
  },
  {
    id: 'g39',
    emoji: '🎁',
    after: 'u43',
    title: { en: 'Two pronouns together: je te le donne', pl: 'Dwa zaimki naraz: je te le donne' },
    body: `
<p>Before the verb the order is fixed:</p>
<p><b>me / te / se / nous / vous</b> → <b>le / la / les</b> → <b>lui / leur</b> → <b>y</b> → <b>en</b></p>
<p><b class="say">Je te le donne.</b> · <b class="say">Je le lui donne.</b> · <b class="say">Il y en a.</b> · <b class="say">Je vous en prie.</b></p>
<p>In a positive command they go after the verb, direct object first: <b class="say">Donne-le-moi !</b> <b class="say">Dis-le-lui.</b></p>
<div class="callout pl">🇵🇱 Polish lets you shuffle these (<i>daję ci go / daję go ci</i>); French has one order only. Learn three chunks and the rest follows: <b class="say">je te le dis</b>, <b class="say">je le lui dis</b>, <b class="say">il y en a</b>.</div>`,
    exercises: [
      { type: 'mc', q: 'Le livre, je ___ donne. (to you)', options: ['te le', 'le te', 'te lui'], answer: 'te le' },
      { type: 'mc', q: "La lettre, je ___ envoie. (to her)", options: ['la lui', 'lui la', 'la leur'], answer: 'la lui' },
      { type: 'mc', q: 'Du pain ? Il ___ a encore.', options: ['y en', 'en y', 'en'], answer: 'y en' },
      { type: 'mc', q: 'Give it to me!', options: ['Donne-le-moi !', 'Donne-moi-le !', 'Me le donne !'], answer: 'Donne-le-moi !' },
      { type: 'cloze', fr: 'Ton secret, je ne le {lui} dirai pas.', en: "Your secret — I won't tell him.", pl: 'Twojego sekretu mu nie powiem.', hint: 'to him' },
      { type: 'cloze', fr: 'Les photos ? Je {vous} les envoie ce soir.', en: "The photos? I'll send them to you tonight.", pl: 'Zdjęcia? Wyślę je wam dziś wieczorem.', hint: 'to you (plural)' },
      { type: 'cloze', fr: "Je t'{en} prie.", en: "You're welcome. / Go ahead.", pl: 'Proszę bardzo.', hint: 'fixed phrase' },
      { type: 'type', en: "I'm giving it to him.", pl: 'Daję mu to.', answer: 'je le lui donne' },
    ],
  },
  {
    id: 'g40',
    emoji: '🫴',
    after: 'u42',
    title: { en: 'The one, mine: celui, le mien', pl: 'Ten, mój: celui, le mien' },
    body: `
<table>
<tr><th></th><th>the one(s)</th><th>mine</th><th>yours (tu)</th><th>ours</th></tr>
<tr><td>m</td><td><b class="say">celui</b></td><td><b class="say">le mien</b></td><td><b class="say">le tien</b></td><td><b class="say">le nôtre</b></td></tr>
<tr><td>f</td><td><b class="say">celle</b></td><td><b class="say">la mienne</b></td><td><b class="say">la tienne</b></td><td><b class="say">la nôtre</b></td></tr>
<tr><td>pl</td><td><b class="say">ceux</b> / <b class="say">celles</b></td><td><b class="say">les miens</b> / <b class="say">les miennes</b></td><td>les tiens / les tiennes</td><td><b class="say">les nôtres</b></td></tr>
</table>
<p>Also <b>le sien</b> (his / hers), <b>le vôtre</b>, <b>le leur</b>. <b>celui</b> needs something after it: <b class="say">celui-ci</b>, <b class="say">celle de Paul</b>, <b class="say">ceux qui veulent</b>.</p>
<p><b class="say">Ce n'est pas mon sac, c'est le tien.</b> · <b class="say">Votre maison est plus grande que la nôtre.</b></p>
<div class="callout pl">🇵🇱 The form follows the thing owned, not the owner — as in Polish: <i>jego walizka</i> → <b>la sienne</b>. Just watch the gender, which can differ from Polish: <i>moja książka</i> but <b>le mien</b> (le livre). <i>Ten Pawła</i> = <b class="say">celui de Paul</b>; <i>ten, który…</i> = <b class="say">celui qui…</b></div>`,
    exercises: [
      { type: 'mc', q: "Ce n'est pas ta valise, c'est ___. (mine)", options: ['la mienne', 'le mien', 'ma'], answer: 'la mienne' },
      { type: 'mc', q: 'Mes enfants et ___ de ma sœur', options: ['ceux', 'celles', 'celui'], answer: 'ceux' },
      { type: 'mc', q: 'Quelle robe ? ___-ci.', options: ['Celle', 'Celui', 'Ceux'], answer: 'Celle' },
      { type: 'cloze', fr: 'Ton vélo est plus rapide que le {mien}.', en: 'Your bike is faster than mine.', pl: 'Twój rower jest szybszy niż mój.', hint: 'mine' },
      { type: 'cloze', fr: "J'ai oublié mon livre. Tu me prêtes le {tien} ?", en: 'I forgot my book. Can you lend me yours?', pl: 'Zapomniałam książki. Pożyczysz mi swoją?', hint: 'yours' },
      { type: 'cloze', fr: '{Celui} qui parle est mon frère.', en: 'The one who is speaking is my brother.', pl: 'Ten, który mówi, to mój brat.', hint: 'the one (m)' },
      { type: 'cloze', fr: "C'est la voiture de Marie ? — Non, c'est {celle} de Luc.", en: "Is it Marie's car? — No, it's Luc's.", pl: 'To samochód Marie? — Nie, Luca.', hint: 'the one (f)' },
      { type: 'type', en: "It's not mine. (le livre)", pl: 'To nie moja (książka).', answer: "ce n'est pas le mien" },
    ],
  },
  {
    id: 'g41',
    emoji: '🙅‍♀️',
    after: 'u47',
    title: { en: 'More negatives: ne… que, ni… ni, aucun', pl: 'Więcej przeczeń: ne… que, ni… ni, aucun' },
    body: `
<table>
<tr><td><b>ne… que</b></td><td>only</td><td><b class="say">Je n'ai que dix euros.</b></td></tr>
<tr><td><b>ne… ni… ni</b></td><td>neither… nor</td><td><b class="say">Je ne bois ni thé ni café.</b></td></tr>
<tr><td><b>ne… aucun(e)</b></td><td>not a single</td><td><b class="say">Je n'ai aucune idée.</b></td></tr>
<tr><td><b>ne… nulle part</b></td><td>nowhere</td><td><b class="say">Je ne le trouve nulle part.</b></td></tr>
<tr><td><b>ne… toujours pas</b></td><td>still not</td><td><b class="say">Il n'est toujours pas là.</b></td></tr>
</table>
<p>As the subject: <b class="say">Personne n'est venu.</b> <b class="say">Rien n'a changé.</b></p>
<p>In the passé composé, <i>pas, jamais, rien</i> come before the participle, but <i>personne, nulle part, que</i> after it: <b class="say">Je n'ai rien vu.</b> but <b class="say">Je n'ai vu personne.</b></p>
<div class="callout pl">🇵🇱 Stacking negatives is natural to you: <i>Nikt nigdy nic nie powiedział</i> = <b class="say">Personne n'a jamais rien dit.</b> But <b>ne… que</b> isn't negative at all — it means <i>tylko</i>. Never add <i>pas</i> to it.</div>`,
    exercises: [
      { type: 'mc', q: "Je n'ai ___ cinq euros. (only)", options: ['que', 'pas', 'rien'], answer: 'que' },
      { type: 'mc', q: "Il n'aime ___ le thé ni le café.", options: ['ni', 'pas', 'ou'], answer: 'ni' },
      { type: 'mc', q: "Je n'ai vu ___. (nobody)", options: ['personne', 'rien', 'aucun'], answer: 'personne' },
      { type: 'mc', q: "___ n'a changé. (nothing)", options: ['Rien', 'Personne', 'Aucun'], answer: 'Rien' },
      { type: 'cloze', fr: "Je n'ai {aucune} idée.", en: 'I have no idea.', pl: 'Nie mam pojęcia.', hint: 'not a single (f)' },
      { type: 'cloze', fr: 'Je ne trouve mes clés {nulle} part.', en: "I can't find my keys anywhere.", pl: 'Nigdzie nie mogę znaleźć kluczy.', hint: 'nowhere' },
      { type: 'cloze', fr: "Il n'est {toujours} pas arrivé.", en: "He still hasn't arrived.", pl: 'Wciąż nie przyszedł.', hint: 'still' },
      { type: 'type', en: 'I only have one sister.', pl: 'Mam tylko jedną siostrę.', answer: "je n'ai qu'une sœur" },
    ],
  },
];
