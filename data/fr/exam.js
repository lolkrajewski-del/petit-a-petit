// What the real French exams ask for (DELF A1–B2, DALF C1), and how to prepare for each.
// Papers, times and pass marks: decree no. 2020-1196 of 29 September 2020, annex 1.
const RULE = {
  en: 'Four papers of 25 points each. You pass with 50 points out of 100, and at least 5 in every paper. The diploma never expires.',
  pl: 'Cztery części po 25 punktów. Zdajesz, mając 50 punktów na 100 i co najmniej 5 w każdej części. Dyplom jest ważny bezterminowo.',
};
const parts = (listening, reading, writing, speaking, prep) => [
  { skill: 'listening', minutes: listening },
  { skill: 'reading', minutes: reading },
  { skill: 'writing', minutes: writing },
  { skill: 'speaking', minutes: speaking, prep },
];
const samples = (level) => (level === 'c1' ? 'https://www.france-education-international.fr/diplome/dalf/exemples-sujets?langue=fr' : `https://www.france-education-international.fr/diplome/delf-tout-public/niveau-${level}/exemples-sujets?langue=fr`);

export const EXAM = {
  A1: {
    name: 'DELF A1',
    parts: parts(20, 30, 30, 7, 10),
    real: RULE,
    samples: samples('a1'),
    guide: {
      en: `<ul>
<li><b>Listening:</b> short announcements, messages and conversations, heard twice. Listen for numbers, times, days and places: most questions are about them.</li>
<li><b>Reading:</b> notices, e-mails, timetables. You don’t need every word. Find the line the question is about.</li>
<li><b>Writing:</b> a form with your details, then a message of at least 40 words. Learn a beginning and an end by heart: <b class="say">Salut Paul, comment ça va ?</b> … <b class="say">À bientôt !</b></li>
<li><b>Speaking:</b> you introduce yourself, ask the examiner questions from words on cards, and buy or book something. Prepare one minute about yourself: name, age, country, family, work, what you like.</li>
</ul>
<h3>Say this when you are lost</h3>
<p><b class="say">Vous pouvez répéter, s’il vous plaît ?</b> <b class="say">Plus lentement, s’il vous plaît.</b> Asking is allowed and costs nothing.</p>`,
      pl: `<ul>
<li><b>Słuchanie:</b> krótkie ogłoszenia, wiadomości i rozmowy, każde dwa razy. Wyłapuj liczby, godziny, dni i miejsca: o nie pyta większość zadań.</li>
<li><b>Czytanie:</b> ogłoszenia, e-maile, rozkłady. Nie musisz rozumieć każdego słowa. Znajdź linijkę, której dotyczy pytanie.</li>
<li><b>Pisanie:</b> formularz z danymi, a potem wiadomość na co najmniej 40 słów. Naucz się na pamięć początku i końca: <b class="say">Salut Paul, comment ça va ?</b> … <b class="say">À bientôt !</b></li>
<li><b>Mówienie:</b> przedstawiasz się, zadajesz egzaminatorowi pytania na podstawie słów z karteczek, coś kupujesz lub rezerwujesz. Przygotuj minutę o sobie: imię, wiek, kraj, rodzina, praca, co lubisz.</li>
</ul>
<h3>Gdy się zgubisz</h3>
<p><b class="say">Vous pouvez répéter, s’il vous plaît ?</b> <b class="say">Plus lentement, s’il vous plaît.</b> Wolno prosić i nic to nie kosztuje.</p>`,
    },
  },
  A2: {
    name: 'DELF A2',
    parts: parts(25, 30, 45, 8, 10),
    real: RULE,
    samples: samples('a2'),
    guide: {
      en: `<ul>
<li><b>Listening:</b> public announcements, voicemail, radio, everyday conversations. Two people often change their plan in the middle: the answer is what they agree on at the end.</li>
<li><b>Reading:</b> adverts to match with people, a letter, instructions, a short article.</li>
<li><b>Writing:</b> two texts of at least 60 words. One tells about something you did, with your impressions. The other answers a message: accept or refuse, thank, explain, suggest.</li>
<li><b>Speaking:</b> about yourself, then two minutes on a subject you draw, then a role-play where you agree on something together.</li>
</ul>
<h3>What examiners look for</h3>
<p>The past tenses. Say what happened with the passé composé, and what it was like with the imparfait: <b class="say">On a visité le château. Il faisait beau et c’était magnifique.</b></p>
<h3>To build a story</h3>
<p><b class="say">D’abord</b> … <b class="say">ensuite</b> … <b class="say">après</b> … <b class="say">à la fin</b> … To refuse nicely: <b class="say">Merci pour l’invitation, mais je ne peux pas venir parce que je travaille samedi.</b></p>`,
      pl: `<ul>
<li><b>Słuchanie:</b> komunikaty, poczta głosowa, radio, codzienne rozmowy. Rozmówcy często zmieniają plan w połowie: odpowiedzią jest to, na czym stanęło.</li>
<li><b>Czytanie:</b> ogłoszenia do dopasowania do osób, list, instrukcja, krótki artykuł.</li>
<li><b>Pisanie:</b> dwa teksty po co najmniej 60 słów. Jeden opowiada o czymś, co się wydarzyło, wraz z wrażeniami. Drugi odpowiada na wiadomość: przyjmij lub odmów, podziękuj, wyjaśnij, zaproponuj.</li>
<li><b>Mówienie:</b> o sobie, potem dwie minuty na wylosowany temat, na koniec scenka, w której trzeba się na coś umówić.</li>
</ul>
<h3>Na co patrzy egzaminator</h3>
<p>Na czasy przeszłe. O tym, co się stało, mów w passé composé, a o tym, jak było, w imparfait: <b class="say">On a visité le château. Il faisait beau et c’était magnifique.</b></p>
<h3>Jak zbudować opowieść</h3>
<p><b class="say">D’abord</b> … <b class="say">ensuite</b> … <b class="say">après</b> … <b class="say">à la fin</b> … Grzeczna odmowa: <b class="say">Merci pour l’invitation, mais je ne peux pas venir parce que je travaille samedi.</b></p>`,
    },
  },
  B1: {
    name: 'DELF B1',
    parts: parts(25, 45, 45, 15, 10),
    real: RULE,
    samples: samples('b1'),
    guide: {
      en: `<ul>
<li><b>Listening:</b> a conversation, then two radio pieces, heard twice. Use the pause to underline the key word of each question.</li>
<li><b>Reading:</b> choose the offer that fits a list of conditions, then true or false about two articles. "True" must be said in the text, not only likely.</li>
<li><b>Writing:</b> one text of at least 160 words giving your opinion: an essay, a letter, a post for a forum.</li>
<li><b>Speaking:</b> an interview, a role-play with a problem to solve, then three minutes giving your view on a short article. Only the last part has preparation time.</li>
</ul>
<h3>A plan for the 160 words</h3>
<p>Opening: what it is about, and what you think. <b class="say">De nos jours, beaucoup de gens…</b> <b class="say">Pour ma part, je pense que…</b><br>First reason and an example: <b class="say">Tout d’abord,</b> … <b class="say">Par exemple,</b> …<br>Second reason: <b class="say">De plus,</b> …<br>The other side: <b class="say">Cependant,</b> … <b class="say">même si</b> …<br>Closing: <b class="say">En conclusion,</b> … <b class="say">C’est pourquoi</b> …</p>
<h3>Show what you can do</h3>
<p>One conditional (<b class="say">ce serait mieux</b>), one subjunctive (<b class="say">il faut que nous fassions attention</b>) and one <b class="say">dont</b>, all correct, say more than ten simple sentences.</p>`,
      pl: `<ul>
<li><b>Słuchanie:</b> rozmowa, a potem dwa fragmenty audycji, każde dwa razy. W przerwie podkreśl w każdym pytaniu słowo-klucz.</li>
<li><b>Czytanie:</b> wybór oferty, która spełnia listę warunków, a potem prawda czy fałsz do dwóch artykułów. „Prawda” musi być w tekście, a nie tylko wydawać się prawdopodobna.</li>
<li><b>Pisanie:</b> jeden tekst z opinią, co najmniej 160 słów: esej, list, wpis na forum.</li>
<li><b>Mówienie:</b> rozmowa, scenka z problemem do rozwiązania i trzy minuty własnej opinii o krótkim artykule. Czas na przygotowanie jest tylko przed ostatnią częścią.</li>
</ul>
<h3>Plan na 160 słów</h3>
<p>Wstęp: o czym mowa i co o tym myślisz. <b class="say">De nos jours, beaucoup de gens…</b> <b class="say">Pour ma part, je pense que…</b><br>Pierwszy powód i przykład: <b class="say">Tout d’abord,</b> … <b class="say">Par exemple,</b> …<br>Drugi powód: <b class="say">De plus,</b> …<br>Druga strona: <b class="say">Cependant,</b> … <b class="say">même si</b> …<br>Zakończenie: <b class="say">En conclusion,</b> … <b class="say">C’est pourquoi</b> …</p>
<h3>Pokaż, co umiesz</h3>
<p>Jeden tryb warunkowy (<b class="say">ce serait mieux</b>), jeden subjonctif (<b class="say">il faut que nous fassions attention</b>) i jedno <b class="say">dont</b>, wszystko poprawnie, znaczą więcej niż dziesięć prostych zdań.</p>`,
    },
  },
  B2: {
    name: 'DELF B2',
    parts: parts(30, 60, 60, 20, 30),
    real: RULE,
    samples: samples('b2'),
    guide: {
      en: `<ul>
<li><b>Listening:</b> interviews and talks at a natural speed. Some recordings are played only once, so read the questions first and answer while you listen.</li>
<li><b>Reading:</b> an informative article and an argued one. Questions often ask for the author’s position: look at the verbs (<b class="say">déplorer</b>, <b class="say">saluer</b>, <b class="say">s’interroger</b>).</li>
<li><b>Writing:</b> 250 words defending a position, often a formal letter or a contribution to a debate.</li>
<li><b>Speaking:</b> from a short article you find the question it raises, defend your view for ten minutes, then answer the examiner’s objections.</li>
</ul>
<h3>An argument that convinces</h3>
<p>State it, explain it, give an example, and answer the objection before the other person makes it: <b class="say">Certes,</b> … <b class="say">mais</b> … <b class="say">On pourrait objecter que</b> … <b class="say">Il n’en reste pas moins que</b> …</p>
<h3>A formal letter</h3>
<p>Your details, the place and date, the subject, <b class="say">Madame, Monsieur,</b> why you are writing (<b class="say">Je me permets de vous écrire afin de</b> …), your arguments, what you ask for, and the full closing formula: <b class="say">Je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.</b></p>
<h3>Speaking</h3>
<p>Don’t retell the article. In a sentence or two say what question it raises, announce your plan, and take sides.</p>`,
      pl: `<ul>
<li><b>Słuchanie:</b> wywiady i wykłady w naturalnym tempie. Niektóre nagrania są puszczane tylko raz, więc najpierw przeczytaj pytania i odpowiadaj w trakcie.</li>
<li><b>Czytanie:</b> artykuł informacyjny i tekst z tezą. Pytania często dotyczą stanowiska autora: patrz na czasowniki (<b class="say">déplorer</b>, <b class="say">saluer</b>, <b class="say">s’interroger</b>).</li>
<li><b>Pisanie:</b> 250 słów w obronie stanowiska, często list oficjalny lub głos w debacie.</li>
<li><b>Mówienie:</b> z krótkiego artykułu wydobywasz problem, przez dziesięć minut bronisz swojego zdania, a potem odpowiadasz na zarzuty egzaminatora.</li>
</ul>
<h3>Przekonujący argument</h3>
<p>Podaj go, wyjaśnij, daj przykład i odpowiedz na zarzut, zanim padnie: <b class="say">Certes,</b> … <b class="say">mais</b> … <b class="say">On pourrait objecter que</b> … <b class="say">Il n’en reste pas moins que</b> …</p>
<h3>List oficjalny</h3>
<p>Twoje dane, miejsce i data, temat, <b class="say">Madame, Monsieur,</b> powód pisania (<b class="say">Je me permets de vous écrire afin de</b> …), argumenty, prośba i pełna formuła końcowa: <b class="say">Je vous prie d’agréer, Madame, Monsieur, l’expression de mes salutations distinguées.</b></p>
<h3>Mówienie</h3>
<p>Nie streszczaj artykułu. W jednym–dwóch zdaniach powiedz, jaki problem porusza, zapowiedz plan i zajmij stanowisko.</p>`,
    },
  },
  C1: {
    name: 'DALF C1',
    parts: parts(40, 50, 150, 30, 60),
    real: RULE,
    samples: samples('c1'),
    guide: {
      en: `<ul>
<li><b>Listening:</b> one long recording (an interview, a lecture) played twice, then short radio pieces played once. Take notes in the order of the talk.</li>
<li><b>Reading:</b> one text of about a thousand words, literary or journalistic. Tone and what is only implied matter as much as facts.</li>
<li><b>Writing:</b> two and a half hours for a synthesis of about 220 words from several documents, then an essay of at least 250 words.</li>
<li><b>Speaking:</b> an hour to prepare a talk from several documents, then a discussion.</li>
</ul>
<h3>The synthesis</h3>
<p>It is not a summary of one text after the other. Find two or three ideas the documents share or disagree on, and give each idea a paragraph in which the documents answer each other: <b class="say">Si le premier auteur souligne que</b> … <b class="say">le second nuance ce constat</b> … No opinion of your own, nothing the documents don’t say, no sentence copied. Stay within ten percent of the number of words.</p>
<h3>The essay</h3>
<p>Here your opinion counts. Mind who you are writing to and in what form (article, letter, contribution): half of the first impression is the right register.</p>`,
      pl: `<ul>
<li><b>Słuchanie:</b> jedno długie nagranie (wywiad, wykład) dwa razy, a potem krótkie fragmenty radiowe tylko raz. Notuj w kolejności wypowiedzi.</li>
<li><b>Czytanie:</b> jeden tekst na około tysiąc słów, literacki lub prasowy. Ton i to, co tylko zasugerowane, liczą się tak samo jak fakty.</li>
<li><b>Pisanie:</b> dwie i pół godziny na syntezę kilku dokumentów (około 220 słów) i esej (co najmniej 250 słów).</li>
<li><b>Mówienie:</b> godzina przygotowania wystąpienia na podstawie kilku dokumentów, potem dyskusja.</li>
</ul>
<h3>Synteza</h3>
<p>To nie streszczenie jednego tekstu po drugim. Znajdź dwie–trzy myśli, które dokumenty dzielą lub o które się spierają, i poświęć każdej akapit, w którym dokumenty sobie odpowiadają: <b class="say">Si le premier auteur souligne que</b> … <b class="say">le second nuance ce constat</b> … Bez własnej opinii, bez niczego, czego nie ma w dokumentach, bez przepisanych zdań. Trzymaj się liczby słów z dokładnością do dziesięciu procent.</p>
<h3>Esej</h3>
<p>Tu liczy się twoje zdanie. Pamiętaj, do kogo i w jakiej formie piszesz (artykuł, list, głos w dyskusji): właściwy styl to połowa pierwszego wrażenia.</p>`,
    },
  },
};
