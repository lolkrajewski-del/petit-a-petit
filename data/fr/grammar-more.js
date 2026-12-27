// French grammar lessons that the exams of each level ask for and the first lists did not have
// (same format as grammar.js).

export const LESSONS = [
  {
    id: 'g58',
    emoji: '🔗',
    after: 'n25',
    title: { en: 'Verb + à or de + verb: commencer à, arrêter de', pl: 'Czasownik + à lub de + czasownik: commencer à, arrêter de' },
    body: `
<div class="callout tip">📌 <b>In short:</b> When one verb leads to another, some first verbs take nothing (<b class="say">je veux partir</b>), some take <b>à</b> (<b class="say">je commence à comprendre</b>) and some take <b>de</b> (<b class="say">j'arrête de fumer</b>). Learn the little word together with the verb.</div>
<p>There is no rule that tells you which one it is. But a few families help you to remember.</p>
<table>
<tr><th>nothing</th><th>à: towards something</th><th>de: the rest</th></tr>
<tr><td><b class="say">vouloir, pouvoir, devoir</b></td><td><b class="say">commencer à</b></td><td><b class="say">arrêter de</b></td></tr>
<tr><td><b class="say">aimer, préférer, détester</b></td><td><b class="say">continuer à</b></td><td><b class="say">finir de</b></td></tr>
<tr><td><b class="say">aller, venir</b> (to go and do)</td><td><b class="say">apprendre à</b></td><td><b class="say">essayer de</b></td></tr>
<tr><td><b class="say">espérer, penser</b></td><td><b class="say">réussir à</b></td><td><b class="say">décider de</b></td></tr>
<tr><td><b class="say">savoir</b></td><td><b class="say">aider quelqu'un à</b></td><td><b class="say">oublier de</b></td></tr>
</table>
<p>With <b>à</b> you are often moving into something: starting, learning, managing. With <b>de</b> you are often stepping back from it: stopping, finishing, forgetting. It works most of the time, not always.</p>
<ul>
<li><b class="say">Elle apprend à conduire.</b> — <i>She's learning to drive.</i></li>
<li><b class="say">J'ai oublié d'acheter du pain.</b> — <i>I forgot to buy bread.</i></li>
<li><b class="say">Il m'aide à faire la cuisine.</b> — <i>He helps me to cook.</i></li>
</ul>
<div class="callout pl">🇵🇱 Polish puts nothing in between: <i>zaczynam rozumieć, zapomniałam kupić</i>. That is why the little word is so easy to forget in French.</div>
<h3>The same with a noun</h3>
<p>Some verbs keep their little word in front of a noun too: <b class="say">Je pense à toi.</b> — <i>Myślę o tobie.</i> <b class="say">J'ai besoin de vacances.</b> — <i>Potrzebuję wakacji.</i> <b class="say">Elle s'occupe des enfants.</b> — <i>Zajmuje się dziećmi.</i></p>
<div class="callout tip">💡 <b class="say">venir de</b> + verb is a tense of its own: <b class="say">Je viens de manger.</b> — <i>I've just eaten.</i> Without <b>de</b> it is movement: <b class="say">Je viens manger.</b> — <i>I'm coming to eat.</i></div>`,
    how: [
      { en: 'Look at the first verb and recall its little word: nothing, *à* or *de*.', pl: 'Spójrz na pierwszy czasownik i przypomnij sobie jego słówko: nic, *à* albo *de*.' },
      { en: 'Put the second verb in the infinitive after it: *j’essaie de comprendre*.', pl: 'Drugi czasownik postaw po nim w bezokoliczniku: *j’essaie de comprendre*.' },
      { en: 'Before a vowel, *de* becomes *d’*: *j’ai décidé d’attendre*. *À* never changes.', pl: 'Przed samogłoską *de* zmienia się w *d’*: *j’ai décidé d’attendre*. *À* się nie zmienia.' },
    ],
    traps: [
      { no: 'Je commence comprendre.', yes: 'Je commence à comprendre.', en: '*Commencer* needs *à*, although _zacząć_ needs nothing.', pl: '*Commencer* wymaga *à*, choć _zacząć_ nie wymaga niczego.' },
      { no: 'Je veux de partir.', yes: 'Je veux partir.', en: 'After *vouloir, pouvoir, devoir* there is never a little word.', pl: 'Po *vouloir, pouvoir, devoir* nigdy nie ma słówka.' },
      { no: 'J’ai arrêté à fumer.', yes: 'J’ai arrêté de fumer.', en: 'You start *à*, but you stop *de*.', pl: 'Zaczyna się z *à*, ale przestaje z *de*.' },
    ],
    exercises: [
      { type: 'cloze', fr: 'Elle apprend {à} conduire.', en: "She's learning to drive.", pl: 'Uczy się prowadzić.',
        why: { en: '*Apprendre à* + infinitive: learning moves you towards something new.', pl: '*Apprendre à* + bezokolicznik: nauka prowadzi ku czemuś nowemu.' } },
      { type: 'cloze', fr: "J'ai arrêté {de} fumer.", en: "I've stopped smoking.", pl: 'Przestałam palić.',
        why: { en: '*Arrêter de* + infinitive. Its opposite, *commencer*, takes *à*.', pl: '*Arrêter de* + bezokolicznik. Przeciwny czasownik, *commencer*, ma *à*.' } },
      { type: 'cloze', fr: 'Il a oublié {de} fermer la porte.', en: 'He forgot to close the door.', pl: 'Zapomniał zamknąć drzwi.',
        why: { en: '*Oublier de* + infinitive, like *décider de* and *essayer de*.', pl: '*Oublier de* + bezokolicznik, jak *décider de* i *essayer de*.' } },
      { type: 'cloze', fr: 'Nous avons réussi {à} trouver une place.', en: 'We managed to find a seat.', pl: 'Udało nam się znaleźć miejsce.',
        why: { en: '*Réussir à* + infinitive: to manage to do something.', pl: '*Réussir à* + bezokolicznik: udało się coś zrobić.' } },
      { type: 'mc', q: 'Je veux ___ partir maintenant.', options: ['nothing', 'à', 'de'], answer: 'nothing',
        why: { en: '*Vouloir* is followed directly by the infinitive: *je veux partir*.', pl: 'Po *vouloir* bezokolicznik stoi od razu: *je veux partir*.' } },
      { type: 'mc', q: "J'ai décidé ___ attendre.", options: ["d'", 'à', 'de'], answer: "d'",
        why: { en: '*Décider de*, and *de* loses its e before the vowel of *attendre*.', pl: '*Décider de*, a *de* traci e przed samogłoską w *attendre*.' } },
      { type: 'mc', q: 'I’ve just eaten =', options: ['Je viens de manger.', 'Je viens manger.', 'Je viens à manger.'], answer: 'Je viens de manger.',
        why: { en: '*Venir de* + infinitive is the recent past. *Je viens manger* means “I’m coming to eat”.', pl: '*Venir de* + bezokolicznik to niedawna przeszłość. *Je viens manger* znaczy „idę jeść”.' } },
      { type: 'type', en: "I'm starting to understand.", pl: 'Zaczynam rozumieć.', answer: 'je commence à comprendre',
        why: { en: '*Commencer à* + the infinitive *comprendre*.', pl: '*Commencer à* + bezokolicznik *comprendre*.' } },
    ],
  },
  {
    id: 'g59',
    emoji: '🧶',
    after: 'n24',
    title: { en: 'Holding a story together: d’abord, parce que, donc, pour', pl: 'Spójna opowieść: d’abord, parce que, donc, pour' },
    body: `
<div class="callout tip">📌 <b>In short:</b> Order your story with <b class="say">d'abord, ensuite, enfin</b>, give reasons with <b class="say">parce que</b> or <b class="say">à cause de</b>, results with <b class="say">donc</b>, and aims with <b class="say">pour</b> + infinitive. Without them, examiners see a list, not a text.</div>
<h3>In order</h3>
<table>
<tr><th>first</th><th>then</th><th>at last</th></tr>
<tr><td><b class="say">d'abord</b></td><td><b class="say">ensuite, puis, après</b></td><td><b class="say">enfin, à la fin</b></td></tr>
<tr><td><i>najpierw</i></td><td><i>potem, następnie</i></td><td><i>w końcu, na końcu</i></td></tr>
</table>
<p><b class="say">D'abord, on a visité le château. Ensuite, on a déjeuné. À la fin, il a plu.</b></p>
<h3>Why: parce que or à cause de?</h3>
<table>
<tr><th>parce que + a sentence</th><th>à cause de + a noun</th></tr>
<tr><td><b class="say">Je reste ici parce qu'il pleut.</b></td><td><b class="say">Je reste ici à cause de la pluie.</b></td></tr>
<tr><td><i>…bo pada.</i></td><td><i>…z powodu deszczu.</i></td></tr>
</table>
<p>When the cause is a good one, say <b class="say">grâce à</b>: <b class="say">J'ai trouvé grâce à toi.</b> — <i>Znalazłam dzięki tobie.</i></p>
<h3>What for: pour</h3>
<p>The same person does both things: <b>pour</b> + infinitive. <b class="say">Je travaille pour gagner de l'argent.</b> — <i>Pracuję, żeby zarabiać.</i> In front of a noun it is <i>dla</i> or <i>na</i>: <b class="say">un cadeau pour toi</b>.</p>
<div class="callout pl">🇵🇱 <i>Żeby</i> + bezokolicznik works the same way: <i>żeby zarabiać</i> = <b class="say">pour gagner</b>. And <i>dlatego</i> is <b class="say">c'est pour ça que</b>, while <i>więc</i> is <b class="say">donc</b>.</div>
<h3>The other side</h3>
<p><b class="say">mais</b> — <i>ale</i>; <b class="say">par contre</b> — <i>za to, natomiast</i>; <b class="say">pourtant</b> — <i>a jednak</i>. One of them in every text you write is enough to show that you can.</p>`,
    how: [
      { en: 'What comes next, a whole sentence or only a noun? Sentence: *parce que*. Noun: *à cause de* or *grâce à*.', pl: 'Co jest dalej: całe zdanie czy tylko rzeczownik? Zdanie: *parce que*. Rzeczownik: *à cause de* lub *grâce à*.' },
      { en: 'For an aim, use *pour* + infinitive when the person stays the same.', pl: 'Cel wyraź przez *pour* + bezokolicznik, gdy osoba jest ta sama.' },
      { en: 'Before a vowel: *parce qu’il*, *à cause d’elle*. With *le* and *les*: *à cause du bruit*, *grâce aux voisins*.', pl: 'Przed samogłoską: *parce qu’il*, *à cause d’elle*. Z *le* i *les*: *à cause du bruit*, *grâce aux voisins*.' },
    ],
    traps: [
      { no: 'Je suis en retard à cause de il y a un accident.', yes: 'Je suis en retard à cause d’un accident.', en: 'After *à cause de* comes a noun, never a sentence.', pl: 'Po *à cause de* stoi rzeczownik, nigdy zdanie.' },
      { no: 'J’étudie pour je trouve un travail.', yes: 'J’étudie pour trouver un travail.', en: '*Pour* is followed by the infinitive, like _żeby znaleźć_.', pl: 'Po *pour* stoi bezokolicznik, jak w _żeby znaleźć_.' },
      { no: 'J’ai réussi à cause de toi.', yes: 'J’ai réussi grâce à toi.', en: '*À cause de* blames; for something good say *grâce à*, _dzięki_.', pl: '*À cause de* obwinia; o czymś dobrym mówi się *grâce à*, _dzięki_.' },
    ],
    exercises: [
      { type: 'cloze', fr: "Je reste à la maison {parce qu'}il pleut.", en: "I'm staying at home because it's raining.", pl: 'Zostaję w domu, bo pada.', hint: 'bo',
        why: { en: 'A sentence with a verb follows (*il pleut*), so it is *parce que*, shortened before the vowel.', pl: 'Dalej jest zdanie z czasownikiem (*il pleut*), więc *parce que*, skrócone przed samogłoską.' } },
      { type: 'cloze', fr: 'Le match est annulé à cause {de} la pluie.', en: 'The match is cancelled because of the rain.', pl: 'Mecz odwołano z powodu deszczu.',
        why: { en: 'Only a noun follows, *la pluie*, so: *à cause de*.', pl: 'Dalej jest sam rzeczownik, *la pluie*, więc: *à cause de*.' } },
      { type: 'cloze', fr: 'Il travaille {pour} payer ses études.', en: 'He works to pay for his studies.', pl: 'Pracuje, żeby opłacić studia.', hint: 'żeby',
        why: { en: 'An aim, with the same person in both parts: *pour* + infinitive.', pl: 'Cel, a osoba ta sama w obu częściach: *pour* + bezokolicznik.' } },
      { type: 'mc', q: "J'ai trouvé cet appartement ___ mon frère. (dzięki)", options: ['grâce à', 'à cause de', 'parce que'], answer: 'grâce à',
        why: { en: 'The cause is a happy one and a noun follows: *grâce à*.', pl: 'Przyczyna jest dobra, a dalej stoi rzeczownik: *grâce à*.' } },
      { type: 'mc', q: '___, on a mangé. Ensuite, on est partis.', options: ["D'abord", 'Enfin', 'Donc'], answer: "D'abord",
        why: { en: '*Ensuite* follows, so the first step needs *d’abord*.', pl: 'Dalej jest *ensuite*, więc pierwszy krok potrzebuje *d’abord*.' } },
      { type: 'mc', q: "Il était malade, ___ il n'est pas venu. (więc)", options: ['donc', 'parce que', 'pour'], answer: 'donc',
        why: { en: 'Not coming is the result of being ill: *donc*. *Parce que* would turn cause and result round.', pl: 'Nieobecność jest skutkiem choroby: *donc*. *Parce que* odwróciłoby przyczynę i skutek.' } },
      { type: 'type', en: "I'm learning French to work in Paris.", pl: 'Uczę się francuskiego, żeby pracować w Paryżu.', answer: "j'apprends le français pour travailler à Paris",
        why: { en: '*Pour* + the infinitive *travailler*, because the same person learns and works.', pl: '*Pour* + bezokolicznik *travailler*, bo ta sama osoba uczy się i pracuje.' } },
    ],
  },
  {
    id: 'g60',
    emoji: '🎚️',
    after: 'n14',
    title: { en: 'How much, and what a…! assez de, trop de, quel !', pl: 'Ile i jaki…! assez de, trop de, quel !' },
    body: `
<div class="callout tip">📌 <b>In short:</b> After a word of quantity comes <b>de</b>, without an article, whatever the noun: <b class="say">beaucoup de temps, trop de bruit, un kilo de pommes</b>. To exclaim, use <b class="say">quel</b> before a noun and <b class="say">que</b> or <b class="say">comme</b> before a sentence.</div>
<h3>Quantity + de</h3>
<table>
<tr><th>word</th><th>example</th><th>Polish</th></tr>
<tr><td><b class="say">trop de</b></td><td><b class="say">trop de sucre</b></td><td><i>za dużo cukru</i></td></tr>
<tr><td><b class="say">beaucoup de</b></td><td><b class="say">beaucoup d'amis</b></td><td><i>dużo przyjaciół</i></td></tr>
<tr><td><b class="say">assez de</b></td><td><b class="say">assez de temps</b></td><td><i>dość czasu</i></td></tr>
<tr><td><b class="say">un peu de</b></td><td><b class="say">un peu de lait</b></td><td><i>trochę mleka</i></td></tr>
<tr><td><b class="say">peu de</b></td><td><b class="say">peu de gens</b></td><td><i>mało ludzi</i></td></tr>
<tr><td><b class="say">une bouteille de</b></td><td><b class="say">une bouteille d'eau</b></td><td><i>butelka wody</i></td></tr>
</table>
<div class="callout pl">🇵🇱 <b>de</b> does the job of the Polish genitive: <i>dużo czasu, kilo jabłek, butelka wody</i>. Where Polish changes the ending, French puts <b>de</b>.</div>
<p>Three words need no <b>de</b> at all: <b class="say">plusieurs amis</b> — <i>kilkoro przyjaciół</i>, <b class="say">quelques minutes</b> — <i>kilka minut</i>, <b class="say">chaque jour</b> — <i>każdego dnia</i>.</p>
<h3>Before an adjective or after a verb</h3>
<p>Then there is no <b>de</b> either: <b class="say">C'est trop cher.</b> <b class="say">Il parle trop.</b> But careful with <b>très</b> and <b>beaucoup</b>: <b class="say">très</b> goes with adjectives, <b class="say">beaucoup</b> with verbs and nouns. <i>Bardzo lubię</i> is <b class="say">j'aime beaucoup</b>.</p>
<h3>What a…!</h3>
<ul>
<li><b class="say">Quel beau jardin&nbsp;!</b> — <i>Jaki piękny ogród!</i> <b>quel</b> agrees: <b class="say">Quelle chance&nbsp;!</b> <b class="say">Quels progrès&nbsp;!</b></li>
<li><b class="say">Que c'est beau&nbsp;!</b> <b class="say">Comme il fait froid&nbsp;!</b> — <i>Jak pięknie! Jak zimno!</i></li>
</ul>`,
    how: [
      { en: 'Is there a noun after the quantity? Then put *de* between them, and no article: *trop de sel*.', pl: 'Czy po ilości stoi rzeczownik? Wstaw między nie *de*, bez rodzajnika: *trop de sel*.' },
      { en: 'Before a vowel, *d’*: *beaucoup d’eau*.', pl: 'Przed samogłoską *d’*: *beaucoup d’eau*.' },
      { en: 'With *plusieurs, quelques, chaque* put the noun straight after.', pl: 'Po *plusieurs, quelques, chaque* rzeczownik stoi od razu.' },
      { en: 'To exclaim: *quel* + noun, agreeing with it; *que* or *comme* + sentence.', pl: 'Wykrzyknienie: *quel* + rzeczownik, w zgodzie z nim; *que* lub *comme* + zdanie.' },
    ],
    traps: [
      { no: 'beaucoup des amis', yes: 'beaucoup d’amis', en: 'After a quantity the article disappears: only *de* or *d’* is left.', pl: 'Po określeniu ilości rodzajnik znika: zostaje tylko *de* lub *d’*.' },
      { no: 'J’aime très Paris.', yes: 'J’aime beaucoup Paris.', en: '*Très* goes with adjectives. With a verb, _bardzo_ is *beaucoup*.', pl: '*Très* łączy się z przymiotnikami. Przy czasowniku _bardzo_ to *beaucoup*.' },
      { no: 'plusieurs de livres', yes: 'plusieurs livres', en: '*Plusieurs* and *quelques* take no *de*.', pl: '*Plusieurs* i *quelques* nie mają *de*.' },
    ],
    exercises: [
      { type: 'cloze', fr: 'Il y a trop {de} bruit ici.', en: "There's too much noise here.", pl: 'Jest tu za dużo hałasu.',
        why: { en: 'Quantity + noun: *trop de*, without an article.', pl: 'Ilość + rzeczownik: *trop de*, bez rodzajnika.' } },
      { type: 'cloze', fr: "Elle a beaucoup {d'}amis.", en: 'She has a lot of friends.', pl: 'Ma dużo przyjaciół.',
        why: { en: '*Beaucoup de*, and *de* becomes *d’* before the vowel of *amis*.', pl: '*Beaucoup de*, a *de* zmienia się w *d’* przed samogłoską w *amis*.' } },
      { type: 'cloze', fr: '{Quelle} chance !', en: 'What luck!', pl: 'Co za szczęście!', hint: 'quel, quelle…',
        why: { en: '*Chance* is feminine singular, so *quel* becomes *quelle*.', pl: '*Chance* jest rodzaju żeńskiego, więc *quel* zmienia się w *quelle*.' } },
      { type: 'mc', q: "J'aime ___ ce quartier. (bardzo)", options: ['beaucoup', 'très', 'trop de'], answer: 'beaucoup',
        why: { en: 'With a verb, _bardzo_ is *beaucoup*. *Très* only goes with adjectives and adverbs.', pl: 'Przy czasowniku _bardzo_ to *beaucoup*. *Très* łączy się tylko z przymiotnikami i przysłówkami.' } },
      { type: 'mc', q: "J'ai ___ idées. (kilka)", options: ['plusieurs', 'plusieurs de', 'beaucoup des'], answer: 'plusieurs',
        why: { en: '*Plusieurs* stands directly before the noun.', pl: '*Plusieurs* stoi bezpośrednio przed rzeczownikiem.' } },
      { type: 'mc', q: '___ il fait froid !', options: ['Comme', 'Quel', 'Beaucoup'], answer: 'Comme',
        why: { en: 'A whole sentence follows, so *comme* or *que*. *Quel* needs a noun: *Quel froid !*', pl: 'Dalej jest całe zdanie, więc *comme* lub *que*. *Quel* wymaga rzeczownika: *Quel froid !*' } },
      { type: 'type', en: "I don't have enough time.", pl: 'Nie mam dość czasu.', answer: "je n'ai pas assez de temps",
        why: { en: '*Assez de* + noun, inside the negative *ne… pas*.', pl: '*Assez de* + rzeczownik, w środku przeczenia *ne… pas*.' } },
    ],
  },
  {
    id: 'g61',
    emoji: '↔️',
    after: 'n45',
    title: { en: 'Before and after: avant de, après avoir, pendant que', pl: 'Przed i po: avant de, après avoir, pendant que' },
    body: `
<div class="callout tip">📌 <b>In short:</b> When the same person does both things, use <b class="say">avant de</b> + infinitive (<b class="say">avant de partir</b>) and <b class="say">après</b> + <b>avoir / être</b> + participle (<b class="say">après avoir mangé</b>). When two different people are involved, you need <b class="say">que</b> and a new sentence.</div>
<table>
<tr><th></th><th>same person</th><th>two people</th></tr>
<tr><td>before</td><td><b class="say">avant de partir</b></td><td><b class="say">avant que tu partes</b> (subjonctif)</td></tr>
<tr><td>after</td><td><b class="say">après avoir mangé</b></td><td><b class="say">après que tu as mangé</b> (indicatif)</td></tr>
<tr><td>while</td><td><b class="say">en mangeant</b></td><td><b class="say">pendant que tu manges</b></td></tr>
<tr><td>until</td><td></td><td><b class="say">jusqu'à ce que tu reviennes</b> (subjonctif)</td></tr>
</table>
<h3>Why après takes avoir or être</h3>
<p>After <b>après</b> the first thing is already finished, and French says so with the past infinitive: <b>avoir</b> or <b>être</b> (the same choice as in the passé composé) and the participle. With <b>être</b> the participle agrees: <b class="say">Après être rentrée, elle s'est couchée.</b> With a reflexive verb: <b class="say">après s'être levée</b>.</p>
<ul>
<li><b class="say">Réfléchis avant de répondre.</b> — <i>Zastanów się, zanim odpowiesz.</i></li>
<li><b class="say">Après avoir lu la lettre, il a souri.</b> — <i>Przeczytawszy list, uśmiechnął się.</i></li>
</ul>
<div class="callout pl">🇵🇱 <b class="say">après avoir lu</b> is the Polish <i>przeczytawszy</i>, except that everybody uses it, also in speech. And <i>zanim</i> hides both French forms: <i>zanim wyjdę, zamknę okno</i> (one person: <b class="say">avant de sortir</b>), <i>zanim wyjdziesz, zadzwonię</i> (two: <b class="say">avant que tu sortes</b>).</div>
<h3>Why only avant que has the subjonctif</h3>
<p>Before something happens, it is not yet a fact; the subjonctif leaves it open. After it has happened, it is a fact, so <b class="say">après que</b> keeps the indicative. Many French people use the subjonctif there too, but in an exam the indicative is safe.</p>`,
    how: [
      { en: 'Count the people. One person doing both things: *avant de* + infinitive, *après avoir / être* + participle.', pl: 'Policz osoby. Jedna osoba robi obie rzeczy: *avant de* + bezokolicznik, *après avoir / être* + imiesłów.' },
      { en: 'For *après*, choose *avoir* or *être* as in the passé composé: *il est parti* → *après être parti*.', pl: 'Po *après* wybierz *avoir* lub *être* jak w passé composé: *il est parti* → *après être parti*.' },
      { en: 'Two people: *avant que* + subjonctif, *après que* + indicative, *pendant que* + indicative.', pl: 'Dwie osoby: *avant que* + subjonctif, *après que* + tryb oznajmujący, *pendant que* + tryb oznajmujący.' },
    ],
    traps: [
      { no: 'après manger la soupe', yes: 'après avoir mangé la soupe', en: 'After *après* the infinitive has to be past: *avoir* + participle.', pl: 'Po *après* bezokolicznik musi być przeszły: *avoir* + imiesłów.' },
      { no: 'avant partir', yes: 'avant de partir', en: 'Between *avant* and an infinitive stands *de*.', pl: 'Między *avant* a bezokolicznikiem stoi *de*.' },
      { no: 'Après avoir rentré, elle a dîné.', yes: 'Après être rentrée, elle a dîné.', en: '*Rentrer* takes *être*, and the participle agrees with her.', pl: '*Rentrer* łączy się z *être*, a imiesłów zgadza się z osobą.' },
    ],
    exercises: [
      { type: 'cloze', fr: 'Ferme la fenêtre avant {de} sortir.', en: 'Close the window before going out.', pl: 'Zamknij okno, zanim wyjdziesz.',
        why: { en: 'The same person closes and goes out: *avant de* + infinitive.', pl: 'Ta sama osoba zamyka i wychodzi: *avant de* + bezokolicznik.' } },
      { type: 'cloze', fr: 'Après {avoir} mangé, il a dormi.', en: 'After eating, he slept.', pl: 'Po jedzeniu spał.', hint: 'avoir / être',
        why: { en: '*Manger* takes *avoir* in the passé composé, so also here.', pl: '*Manger* łączy się w passé composé z *avoir*, więc tutaj też.' } },
      { type: 'cloze', fr: 'Après {être} arrivée, elle a téléphoné.', en: 'After arriving, she phoned.', pl: 'Po przyjeździe zadzwoniła.', hint: 'avoir / être',
        why: { en: '*Arriver* is one of the *être* verbs, and the participle agrees: *arrivée*.', pl: '*Arriver* należy do czasowników z *être*, a imiesłów się zgadza: *arrivée*.' } },
      { type: 'mc', q: 'Je range tout avant que tu ___.', options: ['reviennes', 'reviens', 'revenir'], answer: 'reviennes',
        why: { en: 'Two people, so *avant que*, and it asks for the subjonctif.', pl: 'Dwie osoby, więc *avant que*, a ono wymaga subjonctif.' } },
      { type: 'mc', q: '___ je cuisine, il met la table.', options: ['Pendant que', 'Pendant', 'Avant de'], answer: 'Pendant que',
        why: { en: 'A sentence follows, so *pendant que*. *Pendant* alone takes a noun: *pendant le repas*.', pl: 'Dalej jest zdanie, więc *pendant que*. Samo *pendant* łączy się z rzeczownikiem: *pendant le repas*.' } },
      { type: 'mc', q: 'Après ___, elle a pris son café.', options: ["s'être levée", 'se lever', "s'avoir levée"], answer: "s'être levée",
        why: { en: 'Reflexive verbs take *être* too: *s’être levée*.', pl: 'Czasowniki zwrotne też łączą się z *être*: *s’être levée*.' } },
      { type: 'type', en: 'Think before answering!', pl: 'Zastanów się, zanim odpowiesz!', answer: 'réfléchis avant de répondre',
        why: { en: 'One person thinks and answers: *avant de* + *répondre*.', pl: 'Jedna osoba myśli i odpowiada: *avant de* + *répondre*.' } },
    ],
  },
  {
    id: 'g62',
    emoji: '👥',
    after: 'n46',
    title: { en: 'Some, others, most: certains, d’autres, la plupart', pl: 'Niektórzy, inni, większość: certains, d’autres, la plupart' },
    body: `
<div class="callout tip">📌 <b>In short:</b> To speak about groups without naming anyone, use <b class="say">certains… d'autres…</b> (some… others…), <b class="say">la plupart des gens</b> (most people), <b class="say">chacun</b> (each one) and <b class="say">aucun</b> (not one). They are what an opinion text is built with.</div>
<table>
<tr><th>before a noun</th><th>on its own</th><th>Polish</th></tr>
<tr><td><b class="say">certains élèves</b></td><td><b class="say">certains</b></td><td><i>niektórzy</i></td></tr>
<tr><td><b class="say">d'autres élèves</b></td><td><b class="say">d'autres</b></td><td><i>inni</i></td></tr>
<tr><td><b class="say">quelques élèves</b></td><td><b class="say">quelques-uns</b></td><td><i>kilku, paru</i></td></tr>
<tr><td><b class="say">chaque élève</b></td><td><b class="say">chacun</b></td><td><i>każdy</i></td></tr>
<tr><td><b class="say">aucun élève</b></td><td><b class="say">aucun</b></td><td><i>żaden</i></td></tr>
<tr><td><b class="say">la plupart des élèves</b></td><td><b class="say">la plupart</b></td><td><i>większość</i></td></tr>
</table>
<h3>Three things to watch</h3>
<ul>
<li><b class="say">La plupart des gens pensent que…</b> The verb is plural, although <i>większość</i> takes a singular one: <i>większość ludzi myśli</i>.</li>
<li><b class="say">Chacun</b> and <b class="say">chaque</b> are always singular: <b class="say">Chacun a son avis.</b></li>
<li><b class="say">Aucun</b> needs <b>ne</b>, but no <b>pas</b>: <b class="say">Aucun élève n'est venu.</b></li>
</ul>
<div class="callout pl">🇵🇱 <i>Niektórzy uważają, że…, inni…</i> is the backbone of a Polish <i>rozprawka</i>, and it is the same in French: <b class="say">Certains pensent que… D'autres, au contraire, estiment que…</b></div>
<h3>de + one of them</h3>
<p>With <b>de</b> you pick out of a group: <b class="say">certains de mes amis</b> — <i>niektórzy z moich przyjaciół</i>, <b class="say">chacun d'entre nous</b> — <i>każdy z nas</i>, <b class="say">la plupart d'entre eux</b> — <i>większość z nich</i>.</p>
<div class="callout tip">💡 <b class="say">tous</b> on its own is said with its s: <b class="say">Ils sont tous là.</b> [tus]. Before a noun the s is silent: <b class="say">tous les jours</b> [tu].</div>`,
    how: [
      { en: 'Is there a noun after the word? *chaque, quelques, aucun* + noun. If not: *chacun, quelques-uns, aucun*.', pl: 'Czy po słowie stoi rzeczownik? *chaque, quelques, aucun* + rzeczownik. Jeśli nie: *chacun, quelques-uns, aucun*.' },
      { en: 'Choose the verb: plural after *certains, d’autres, la plupart*; singular after *chacun, chaque, aucun*.', pl: 'Dobierz czasownik: liczba mnoga po *certains, d’autres, la plupart*; pojedyncza po *chacun, chaque, aucun*.' },
      { en: 'With *aucun* put *ne* before the verb, and leave out *pas*.', pl: 'Przy *aucun* daj *ne* przed czasownikiem i opuść *pas*.' },
    ],
    traps: [
      { no: 'La plupart des gens pense que…', yes: 'La plupart des gens pensent que…', en: 'The verb agrees with *les gens*, so it is plural, unlike in Polish.', pl: 'Czasownik zgadza się z *les gens*, więc jest w liczbie mnogiej, inaczej niż po polsku.' },
      { no: 'Aucun élève n’est pas venu.', yes: 'Aucun élève n’est venu.', en: '*Aucun* already is the second half of the negative: no *pas*.', pl: '*Aucun* jest już drugą częścią przeczenia: bez *pas*.' },
      { no: 'chaque de nous', yes: 'chacun de nous', en: '*Chaque* needs a noun after it. On its own the word is *chacun*.', pl: '*Chaque* wymaga rzeczownika. Samodzielnie używa się *chacun*.' },
    ],
    exercises: [
      { type: 'cloze', fr: '{Certains} pensent que oui, d’autres que non.', en: 'Some think so, others don’t.', pl: 'Niektórzy myślą, że tak, inni, że nie.', hint: 'niektórzy',
        why: { en: '*Certains… d’autres…* is the pair for _niektórzy… inni…_', pl: '*Certains… d’autres…* to para _niektórzy… inni…_' } },
      { type: 'cloze', fr: 'La plupart des gens {sont} d’accord.', en: 'Most people agree.', pl: 'Większość ludzi się zgadza.', hint: 'être',
        why: { en: 'After *la plupart des gens* the verb is plural: *sont*.', pl: 'Po *la plupart des gens* czasownik jest w liczbie mnogiej: *sont*.' } },
      { type: 'cloze', fr: '{Chacun} a son opinion.', en: 'Everyone has their own opinion.', pl: 'Każdy ma swoje zdanie.', hint: 'każdy',
        why: { en: 'No noun follows, so *chacun*, not *chaque*.', pl: 'Dalej nie ma rzeczownika, więc *chacun*, a nie *chaque*.' } },
      { type: 'mc', q: '___ magasin n’est ouvert.', options: ['Aucun', 'Chaque', 'Certains'], answer: 'Aucun',
        why: { en: '*N’* without *pas* shows that the other half of the negative is *aucun*.', pl: '*N’* bez *pas* pokazuje, że drugą częścią przeczenia jest *aucun*.' } },
      { type: 'mc', q: 'J’ai lu ___ de ses livres.', options: ['quelques-uns', 'quelques', 'chaque'], answer: 'quelques-uns',
        why: { en: 'Before *de* the word stands on its own: *quelques-uns de*.', pl: 'Przed *de* słowo jest samodzielne: *quelques-uns de*.' } },
      { type: 'mc', q: 'La plupart ___ mes amis habitent ici.', options: ['de', 'des', 'du'], answer: 'de',
        why: { en: '*Mes* already is a determiner, so only *de*: *la plupart de mes amis*.', pl: '*Mes* jest już określnikiem, więc samo *de*: *la plupart de mes amis*.' } },
      { type: 'type', en: 'Most people think that it is useful.', pl: 'Większość ludzi uważa, że to przydatne.', answer: "la plupart des gens pensent que c'est utile",
        why: { en: '*La plupart des gens* + plural verb: *pensent*.', pl: '*La plupart des gens* + czasownik w liczbie mnogiej: *pensent*.' } },
    ],
  },
  {
    id: 'g63',
    emoji: '⚖️',
    after: 'n57',
    title: { en: 'Cause and result with nuance: faute de, à force de, si bien que', pl: 'Przyczyna i skutek z odcieniem: faute de, à force de, si bien que' },
    body: `
<div class="callout tip">📌 <b>In short:</b> At B2, <b class="say">parce que</b> and <b class="say">donc</b> are not enough: choose the word that also says <i>what kind</i> of cause it is. <b class="say">Faute de</b> — for lack of; <b class="say">à force de</b> — by dint of; <b class="say">sous prétexte de</b> — on the pretext of; <b class="say">si bien que</b> — so much so that.</div>
<h3>Kinds of cause</h3>
<table>
<tr><th>expression</th><th>what it adds</th><th>Polish</th></tr>
<tr><td><b class="say">en raison de</b> + noun</td><td>neutral, official</td><td><i>ze względu na</i></td></tr>
<tr><td><b class="say">faute de</b> + noun / infinitive</td><td>something was missing</td><td><i>z braku</i></td></tr>
<tr><td><b class="say">à force de</b> + noun / infinitive</td><td>it was done again and again</td><td><i>od ciągłego…</i></td></tr>
<tr><td><b class="say">sous prétexte de</b> + noun / infinitive</td><td>the speaker doesn't believe it</td><td><i>pod pretekstem</i></td></tr>
<tr><td><b class="say">étant donné que</b> + sentence</td><td>a fact everyone accepts</td><td><i>zważywszy, że</i></td></tr>
</table>
<ul>
<li><b class="say">Faute de temps, je n'ai pas fini.</b> — <i>Z braku czasu nie skończyłam.</i></li>
<li><b class="say">À force de répéter, on finit par retenir.</b> — <i>Od ciągłego powtarzania w końcu się zapamiętuje.</i></li>
</ul>
<h3>Result: a fact or an aim?</h3>
<p><b class="say">Si bien que</b> and <b class="say">de sorte que</b> with the indicative give a result that really happened: <b class="say">Il a plu, si bien que le match a été annulé.</b> <b class="say">De sorte que</b> with the subjonctif gives an aim: <b class="say">Parlez fort, de sorte que tout le monde entende.</b> The mood tells the reader whether it is a fact.</p>
<p>Inside one sentence, degree and result go together: <b class="say">si… que, tellement… que, tant de… que</b>. <b class="say">Il est si fatigué qu'il s'endort.</b></p>
<div class="callout pl">🇵🇱 Polish makes the same difference with <i>tak że</i> (a result: <i>padało, tak że odwołano mecz</i>) and <i>tak żeby</i> (an aim: <i>proszę mówić tak, żeby wszyscy słyszeli</i>). Where you would say <i>żeby</i>, use the subjonctif.</div>`,
    how: [
      { en: 'Ask what kind of cause it is: something missing (*faute de*), repeated (*à force de*), an excuse (*sous prétexte de*), or simply a reason (*en raison de*).', pl: 'Zapytaj, jaka to przyczyna: czegoś zabrakło (*faute de*), coś się powtarzało (*à force de*), to wymówka (*sous prétexte de*) czy zwykły powód (*en raison de*).' },
      { en: 'Check what follows: a noun or an infinitive after *de*, a sentence after *que*.', pl: 'Sprawdź, co jest dalej: rzeczownik lub bezokolicznik po *de*, zdanie po *que*.' },
      { en: 'For a result that happened, use the indicative; for one you are aiming at, the subjonctif.', pl: 'Skutek, który nastąpił: tryb oznajmujący; skutek zamierzony: subjonctif.' },
    ],
    traps: [
      { no: 'Faute du temps, je n’ai pas fini.', yes: 'Faute de temps, je n’ai pas fini.', en: 'After *faute de* there is no article, as with *pas de*.', pl: 'Po *faute de* nie ma rodzajnika, jak po *pas de*.' },
      { no: 'Il a plu, si bien que le match soit annulé.', yes: 'Il a plu, si bien que le match a été annulé.', en: 'It really happened, so the indicative.', pl: 'To się naprawdę wydarzyło, więc tryb oznajmujący.' },
      { no: 'À cause de travailler trop, il est tombé malade.', yes: 'À force de travailler, il est tombé malade.', en: '*À cause de* takes a noun. For something done over and over, use *à force de* + infinitive.', pl: '*À cause de* łączy się z rzeczownikiem. O czymś robionym bez przerwy mówi się *à force de* + bezokolicznik.' },
    ],
    exercises: [
      { type: 'cloze', fr: '{Faute} de moyens, le projet a été abandonné.', en: 'For lack of funds, the project was abandoned.', pl: 'Z braku środków projekt porzucono.', hint: 'z braku',
        why: { en: 'Something was missing, so *faute de*, without an article.', pl: 'Czegoś zabrakło, więc *faute de*, bez rodzajnika.' } },
      { type: 'cloze', fr: 'À {force} de crier, il a perdu la voix.', en: 'He shouted so much that he lost his voice.', pl: 'Od ciągłego krzyku stracił głos.',
        why: { en: 'It was done again and again: *à force de* + infinitive.', pl: 'Działo się to bez przerwy: *à force de* + bezokolicznik.' } },
      { type: 'mc', q: 'Il neigeait, si bien que nous ___ en retard.', options: ['sommes arrivés', 'soyons arrivés', 'arriver'], answer: 'sommes arrivés',
        why: { en: '*Si bien que* states a real result: indicative.', pl: '*Si bien que* podaje rzeczywisty skutek: tryb oznajmujący.' } },
      { type: 'mc', q: 'Écrivez lisiblement, de sorte que tout le monde ___ vous lire.', options: ['puisse', 'peut', 'pouvait'], answer: 'puisse',
        why: { en: 'It is an aim, not yet a fact, so the subjonctif.', pl: 'To cel, a nie fakt, więc subjonctif.' } },
      { type: 'mc', q: 'Elle est partie tôt ___ un rendez-vous, mais personne ne l’a crue.', options: ['sous prétexte d’', 'faute d’', 'à force d’'], answer: 'sous prétexte d’',
        why: { en: 'Nobody believed her, so the reason is presented as an excuse.', pl: 'Nikt jej nie uwierzył, więc powód przedstawiony jest jako wymówka.' } },
      { type: 'mc', q: 'Il y avait ___ monde qu’on ne pouvait pas entrer.', options: ['tellement de', 'tellement', 'si'], answer: 'tellement de',
        why: { en: 'A noun follows: *tellement de… que*. *Si* goes with adjectives.', pl: 'Dalej stoi rzeczownik: *tellement de… que*. *Si* łączy się z przymiotnikami.' } },
      { type: 'type', en: 'For lack of time, I did not finish.', pl: 'Z braku czasu nie skończyłam.', answer: "faute de temps, je n'ai pas fini",
        why: { en: '*Faute de* + *temps* without an article.', pl: '*Faute de* + *temps* bez rodzajnika.' } },
    ],
  },
  {
    id: 'g64',
    emoji: '🧵',
    after: 'n61',
    title: { en: 'Reporting without taking sides: souligner, nuancer, si… en revanche', pl: 'Relacjonować bez zajmowania stanowiska: souligner, nuancer, si… en revanche' },
    body: `
<div class="callout tip">📌 <b>In short:</b> In a synthesis you never say what <i>you</i> think. You show who says what through the verb (<b class="say">l'auteur souligne que…</b>), keep your distance with the conditional (<b class="say">cela créerait des emplois</b>), and set the documents against each other in one sentence (<b class="say">si le premier… le second, en revanche…</b>).</div>
<h3>The verb says what the author is doing</h3>
<table>
<tr><th>states</th><th>insists</th><th>disagrees or limits</th></tr>
<tr><td><b class="say">constater que</b></td><td><b class="say">souligner que</b></td><td><b class="say">nuancer, relativiser</b></td></tr>
<tr><td><b class="say">rappeler que</b></td><td><b class="say">insister sur</b></td><td><b class="say">contester, réfuter</b></td></tr>
<tr><td><b class="say">observer que</b></td><td><b class="say">mettre en évidence</b></td><td><b class="say">déplorer que</b> + subjonctif</td></tr>
</table>
<p>Choose with care: <b class="say">constater</b> and <b class="say">rappeler</b> present something as a fact. If you write <b class="say">l'auteur rappelle que l'école est en crise</b>, you have agreed with him. <b class="say">Affirmer</b> and <b class="say">estimer</b> leave the claim with its author.</p>
<h3>The conditional keeps its distance</h3>
<p><b class="say">La réparation créerait des emplois.</b> The information is his, not yours. It is the same conditional as in the press.</p>
<h3>Si that doesn't mean "if"</h3>
<p><b class="say">Si les deux auteurs s'accordent sur le constat, ils divergent sur les solutions.</b> Here <b>si</b> sets two facts side by side: <i>o ile… o tyle…</i> The verb stays in the present, and nothing is uncertain.</p>
<div class="callout pl">🇵🇱 <i>O ile pierwszy autor…, o tyle drugi…</i> is exactly this <b>si</b>. The French sentence simply has no second word: a comma is enough, or <b class="say">en revanche</b>.</div>
<h3>What gives you away</h3>
<p>Words such as <b class="say">malheureusement, heureusement, il est évident que</b> and any <b class="say">nous devons</b> are opinions in disguise. In the synthesis they cost points; in the essay they are welcome.</p>`,
    how: [
      { en: 'Decide what the author does with the idea: states, insists, doubts. Take the verb for it.', pl: 'Ustal, co autor robi z daną myślą: stwierdza, podkreśla, wątpi. Dobierz czasownik.' },
      { en: 'If it is a claim and not an established fact, use *affirmer, estimer* or the conditional.', pl: 'Jeśli to twierdzenie, a nie ustalony fakt, użyj *affirmer, estimer* lub trybu warunkowego.' },
      { en: 'Join both documents in one sentence: *si le premier…, le second…*', pl: 'Połącz oba dokumenty w jednym zdaniu: *si le premier…, le second…*' },
      { en: 'Read it again and cross out every word that shows your own feeling.', pl: 'Przeczytaj całość i skreśl każde słowo, które zdradza twoje odczucia.' },
    ],
    traps: [
      { no: 'Malheureusement, l’auteur dit que les prix augmentent.', yes: 'L’auteur constate que les prix augmentent.', en: '*Malheureusement* is your opinion. In a synthesis it has no place.', pl: '*Malheureusement* to twoja opinia. W syntezie nie ma na nią miejsca.' },
      { no: 'L’auteur insiste que c’est urgent.', yes: 'L’auteur insiste sur l’urgence. / L’auteur souligne que c’est urgent.', en: '*Insister* takes *sur* + noun; with a sentence, use *souligner que*.', pl: '*Insister* łączy się z *sur* + rzeczownik; ze zdaniem użyj *souligner que*.' },
      { no: 'Si le premier auteur serait optimiste…', yes: 'Si le premier auteur est optimiste, le second l’est moins.', en: 'After *si* there is no conditional, whatever it means.', pl: 'Po *si* nie ma trybu warunkowego, niezależnie od znaczenia.' },
    ],
    exercises: [
      { type: 'cloze', fr: 'L’auteur {souligne} que les délais sont trop longs.', en: 'The author stresses that the delays are too long.', pl: 'Autor podkreśla, że terminy są zbyt długie.', hint: 'souligner',
        why: { en: '*Souligner que* + sentence: the author insists on a point.', pl: '*Souligner que* + zdanie: autor kładzie nacisk na jakąś myśl.' } },
      { type: 'cloze', fr: 'Si le premier texte est optimiste, le second, en {revanche}, reste prudent.', en: 'While the first text is optimistic, the second remains cautious.', pl: 'O ile pierwszy tekst jest optymistyczny, o tyle drugi pozostaje ostrożny.',
        why: { en: '*Si… en revanche* sets two facts against each other. Nothing here is hypothetical.', pl: '*Si… en revanche* przeciwstawia dwa fakty. Nic tu nie jest hipotetyczne.' } },
      { type: 'mc', q: 'Which verb leaves the claim with its author?', options: ['affirmer', 'rappeler', 'constater'], answer: 'affirmer',
        why: { en: '*Rappeler* and *constater* present the idea as a fact; *affirmer* only says that somebody claims it.', pl: '*Rappeler* i *constater* przedstawiają myśl jako fakt; *affirmer* mówi tylko, że ktoś tak twierdzi.' } },
      { type: 'mc', q: 'Selon l’enquête, la réparation ___ vingt mille emplois.', options: ['créerait', 'crée sûrement', 'a malheureusement créé'], answer: 'créerait',
        why: { en: 'The conditional reports the figure without vouching for it.', pl: 'Tryb warunkowy podaje liczbę, nie ręcząc za nią.' } },
      { type: 'mc', q: 'Which sentence fits in a synthesis?', options: ['Les deux auteurs s’accordent sur ce point.', 'Nous devons donc agir.', 'Il est évident que c’est faux.'], answer: 'Les deux auteurs s’accordent sur ce point.',
        why: { en: 'The other two give an opinion, and that belongs in the essay.', pl: 'Pozostałe dwa wyrażają opinię, a na nią jest miejsce w eseju.' } },
      { type: 'mc', q: 'L’auteur déplore que les pièces ___ introuvables.', options: ['soient', 'sont', 'seraient'], answer: 'soient',
        why: { en: '*Déplorer que* expresses a feeling, so it takes the subjonctif.', pl: '*Déplorer que* wyraża uczucie, więc wymaga subjonctif.' } },
      { type: 'type', en: 'The two authors agree on this point.', pl: 'Obaj autorzy zgadzają się w tej kwestii.', answer: "les deux auteurs s'accordent sur ce point",
        why: { en: '*S’accorder sur* + noun: a neutral way to show common ground.', pl: '*S’accorder sur* + rzeczownik: neutralny sposób na pokazanie zgodności.' } },
    ],
  },
  {
    id: 'g65',
    emoji: '🎩',
    after: 'n67',
    title: { en: 'Conceding with elegance: si… que, tout… que, quand bien même', pl: 'Eleganckie ustępstwo: si… que, tout… que, quand bien même' },
    body: `
<div class="callout tip">📌 <b>In short:</b> Beyond <b class="say">bien que</b>, written French has <b class="say">si</b> + adjective + <b class="say">que</b> + subjonctif (<b class="say">si beau qu'il soit</b> — however beautiful it may be), <b class="say">tout</b> + adjective + <b class="say">que</b> + indicative (<b class="say">tout riche qu'il est</b>) and <b class="say">quand bien même</b> + conditional (even if).</div>
<table>
<tr><th>pattern</th><th>mood</th><th>example</th></tr>
<tr><td>si / aussi + adj. + que</td><td>subjonctif</td><td><b class="say">Si brillante qu'elle soit, elle doute.</b></td></tr>
<tr><td>quelque + adj. + que</td><td>subjonctif, very formal</td><td><b class="say">Quelque difficile que ce soit, essayons.</b></td></tr>
<tr><td>tout + adj. + que</td><td>indicative</td><td><b class="say">Tout expert qu'il est, il se trompe.</b></td></tr>
<tr><td>quand bien même</td><td>conditional</td><td><b class="say">Quand bien même il s'excuserait, je partirais.</b></td></tr>
<tr><td>avoir beau + infinitive</td><td>indicative</td><td><b class="say">Il a beau insister, je refuse.</b></td></tr>
</table>
<h3>Why the moods differ</h3>
<p><b class="say">Si… que</b> leaves the degree open (<i>however much</i>), so the subjonctif. <b class="say">Tout… que</b> accepts the quality as a fact (<i>expert though he is</i>), so the indicative. <b class="say">Quand bien même</b> imagines a case that is not there, so the conditional, in both halves.</p>
<div class="callout pl">🇵🇱 <i>Choćby nie wiem jak zdolna była</i> = <b class="say">si brillante qu'elle soit</b>. <i>Chociaż jest ekspertem</i> = <b class="say">tout expert qu'il est</b>. <i>Choćby nawet przeprosił</i> = <b class="say">quand bien même il s'excuserait</b>. <i>Choćby</i> is the word that warns you: something is left open or imagined.</div>
<h3>Pour peu que, pour autant que</h3>
<p>Two more that open a condition, with the subjonctif: <b class="say">Pour peu qu'il pleuve, tout s'arrête.</b> — <i>Wystarczy, że spadnie trochę deszczu, a wszystko staje.</i> <b class="say">Pour autant que je sache</b> — <i>o ile mi wiadomo</i>.</p>
<div class="callout tip">💡 One of these in an essay is a jewel; three are a costume. Keep <b class="say">bien que</b> and <b class="say">même si</b> as your everyday clothes.</div>`,
    how: [
      { en: 'Is the degree left open (_choćby nie wiem jak_)? *Si* + adjective + *que* + subjonctif.', pl: 'Czy stopień jest otwarty (_choćby nie wiem jak_)? *Si* + przymiotnik + *que* + subjonctif.' },
      { en: 'Is the quality a fact? *Tout* + adjective or noun + *que* + indicative.', pl: 'Czy cecha jest faktem? *Tout* + przymiotnik lub rzeczownik + *que* + tryb oznajmujący.' },
      { en: 'Is the whole case imagined? *Quand bien même* + conditional, and the conditional in the main clause too.', pl: 'Czy cała sytuacja jest wymyślona? *Quand bien même* + tryb warunkowy, w zdaniu głównym też.' },
    ],
    traps: [
      { no: 'Si beau qu’il est, je ne l’achète pas.', yes: 'Si beau qu’il soit, je ne l’achète pas.', en: '*Si… que* asks for the subjonctif.', pl: '*Si… que* wymaga subjonctif.' },
      { no: 'Quand bien même il viendra, je partirai.', yes: 'Quand bien même il viendrait, je partirais.', en: 'The case is imagined: conditional in both halves.', pl: 'Sytuacja jest wymyślona: tryb warunkowy w obu częściach.' },
      { no: 'Il a beau insister, mais je refuse.', yes: 'Il a beau insister, je refuse.', en: '*Avoir beau* already contains the _ale_.', pl: '*Avoir beau* zawiera już w sobie _ale_.' },
    ],
    exercises: [
      { type: 'cloze', fr: 'Si intelligent qu’il {soit}, il ne sait pas tout.', en: 'However clever he may be, he doesn’t know everything.', pl: 'Choćby był nie wiem jak inteligentny, nie wie wszystkiego.', hint: 'être',
        why: { en: '*Si* + adjective + *que* leaves the degree open: subjonctif.', pl: '*Si* + przymiotnik + *que* zostawia stopień otwarty: subjonctif.' } },
      { type: 'cloze', fr: 'Tout ministre qu’il {est}, il a dû faire la queue.', en: 'Minister though he is, he had to queue.', pl: 'Chociaż jest ministrem, musiał stać w kolejce.', hint: 'être',
        why: { en: 'He really is a minister, a fact, so *tout… que* + indicative.', pl: 'On naprawdę jest ministrem, to fakt, więc *tout… que* + tryb oznajmujący.' } },
      { type: 'mc', q: 'Quand bien même tu me ___, je ne changerais pas d’avis.', options: ['supplierais', 'supplies', 'supplieras'], answer: 'supplierais',
        why: { en: 'An imagined case: *quand bien même* + conditional.', pl: 'Sytuacja wymyślona: *quand bien même* + tryb warunkowy.' } },
      { type: 'mc', q: 'Pour peu qu’on lui ___, elle devient charmante.', options: ['sourie', 'sourit', 'sourirait'], answer: 'sourie',
        why: { en: '*Pour peu que* opens a condition and takes the subjonctif.', pl: '*Pour peu que* wprowadza warunek i wymaga subjonctif.' } },
      { type: 'mc', q: 'Il a ___ chercher, il ne trouve rien.', options: ['beau', 'bien', 'bon'], answer: 'beau',
        why: { en: '*Avoir beau* + infinitive: he does it in vain.', pl: '*Avoir beau* + bezokolicznik: robi to na próżno.' } },
      { type: 'mc', q: 'o ile mi wiadomo =', options: ['pour autant que je sache', 'pour peu que je sais', 'tout ce que je sache'], answer: 'pour autant que je sache',
        why: { en: 'A set phrase with the subjonctif of *savoir*: *sache*.', pl: 'Utarty zwrot z subjonctif od *savoir*: *sache*.' } },
      { type: 'type', en: 'However beautiful it may be, it is too expensive.', pl: 'Choćby był nie wiem jak piękny, jest za drogi.', answer: "si beau qu'il soit, il est trop cher",
        why: { en: '*Si beau qu’il soit*: adjective between *si* and *que*, then the subjonctif.', pl: '*Si beau qu’il soit*: przymiotnik między *si* a *que*, potem subjonctif.' } },
    ],
  },
];
