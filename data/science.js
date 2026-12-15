// "Why this works": the research behind each design decision, shown in the app.

export const SCIENCE = [
  {
    icon: '📅',
    title: { en: 'Spaced repetition', pl: 'Powtórki w odstępach' },
    body: {
      en: 'Reviewing spread out over days beats cramming, by a large margin — one of the most robust findings in memory research. The app uses FSRS, a modern scheduling algorithm fitted on hundreds of millions of real reviews, to bring each word back just before you are likely to forget it (90% recall by default). That is where a review strengthens memory the most, for the least time.',
      pl: 'Powtórki rozłożone na wiele dni zdecydowanie wygrywają z „wkuwaniem” — to jeden z najpewniejszych wyników badań nad pamięcią. Aplikacja korzysta z FSRS, nowoczesnego algorytmu dopasowanego do setek milionów prawdziwych powtórek, który przywraca każde słowo tuż przed tym, jak prawdopodobnie byś je zapomniała (domyślnie 90% zapamiętania). Wtedy powtórka najmocniej wzmacnia pamięć w najkrótszym czasie.',
    },
    refs: [
      'Cepeda, Pashler, Vul, Wixted & Rohrer (2006). Distributed practice in verbal recall tasks. Psychological Bulletin, 132(3).',
      'Ye, Su & Cao (2022). A stochastic shortest path algorithm for optimizing spaced repetition scheduling. KDD ’22.',
    ],
  },
  {
    icon: '✍️',
    title: { en: 'Retrieval practice', pl: 'Aktywne przypominanie' },
    body: {
      en: 'Pulling an answer out of memory strengthens it far more than rereading it. In a classic study, students who were tested on foreign-language words remembered about 80% a week later; those who kept restudying remembered about 35%. That is why almost everything here asks you to produce the answer — and typing French (production) is used more and more as a word gets stronger.',
      pl: 'Wydobywanie odpowiedzi z pamięci wzmacnia ją dużo bardziej niż ponowne czytanie. W klasycznym badaniu studenci sprawdzani ze słówek obcego języka pamiętali po tygodniu około 80%, a ci, którzy tylko je powtarzali czytając — około 35%. Dlatego prawie wszystko tutaj wymaga samodzielnej odpowiedzi, a pisanie po francusku pojawia się coraz częściej, im lepiej znasz słowo.',
    },
    refs: [
      'Karpicke & Roediger (2008). The critical importance of retrieval for learning. Science, 319(5865).',
      'Roediger & Karpicke (2006). Test-enhanced learning. Psychological Science, 17(3).',
      'Dunlosky et al. (2013). Improving students’ learning with effective learning techniques. Psychological Science in the Public Interest, 14(1).',
    ],
  },
  {
    icon: '🧗',
    title: { en: 'Desirable difficulties & feedback', pl: 'Pożądane trudności i informacja zwrotna' },
    body: {
      en: 'Exercises get harder as you improve: recognising a word → choosing it → typing it → hearing it → using it in a sentence. Effortful practice feels slower but produces longer-lasting memory. Every answer gets immediate, specific feedback (accents, article, gender), and mistakes are followed by the correct answer — errors made and then corrected are often remembered better than easy successes.',
      pl: 'Ćwiczenia stają się trudniejsze, gdy robisz postępy: rozpoznanie słowa → wybór → napisanie → usłyszenie → użycie w zdaniu. Wysiłek wydaje się wolniejszy, ale daje trwalszą pamięć. Każda odpowiedź dostaje natychmiastową, konkretną informację zwrotną (akcenty, rodzajnik, rodzaj), a po błędzie pokazujemy poprawną odpowiedź — poprawione błędy często pamięta się lepiej niż łatwe sukcesy.',
    },
    refs: [
      'Bjork & Bjork (2011). Making things hard on yourself, but in a good way. In Psychology and the Real World.',
      'Pashler, Cepeda, Wixted & Rohrer (2005). When does feedback facilitate learning of words? JEP: Learning, Memory, and Cognition, 31(1).',
      'Butterfield & Metcalfe (2001). Errors committed with high confidence are hypercorrected. JEP: LMC, 27(6).',
    ],
  },
  {
    icon: '🔀',
    title: { en: 'Interleaving', pl: 'Przeplatanie' },
    body: {
      en: 'Sessions mix words from different units, grammar and verb forms instead of practising one thing in a block. Mixing forces you to tell similar items apart, which improves long-term learning.',
      pl: 'Sesje mieszają słowa z różnych rozdziałów, gramatykę i formy czasowników zamiast ćwiczyć jedną rzecz blokiem. Mieszanie zmusza do odróżniania podobnych elementów, co poprawia długotrwałe zapamiętywanie.',
    },
    refs: ['Rohrer (2012). Interleaving helps students distinguish among similar concepts. Educational Psychology Review, 24(3).'],
  },
  {
    icon: '📊',
    title: { en: 'Most frequent words first', pl: 'Najpierw najczęstsze słowa' },
    body: {
      en: 'A small number of words does most of the work: roughly the 1000 most frequent word families cover about 80% of everyday speech. The course starts with those and with ready-made phrases ("je voudrais", "il y a"), which make you sound fluent early.',
      pl: 'Niewielka liczba słów wykonuje większość pracy: mniej więcej 1000 najczęstszych rodzin wyrazów to około 80% codziennej mowy. Kurs zaczyna od nich i od gotowych zwrotów („je voudrais”, „il y a”), dzięki którym szybko brzmisz płynnie.',
    },
    refs: [
      'Nation (2006). How large a vocabulary is needed for reading and listening? Canadian Modern Language Review, 63(1).',
      'Lonsdale & Le Bras (2009). A Frequency Dictionary of French. Routledge.',
      'Boers et al. (2006). Formulaic sequences and perceived oral proficiency. Language Teaching Research, 10(3).',
    ],
  },
  {
    icon: '🇵🇱',
    title: { en: 'Building on Polish and English', pl: 'Budowanie na polskim i angielskim' },
    body: {
      en: 'Words that look alike across languages (cognates) are learned faster and forgotten more slowly — but learners often don’t notice them unless they are pointed out. The notes highlight cognates (-tion = -cja), French words borrowed into Polish (plaża, bagaż, biuro), false friends (magasin ≠ magazyn), and grammar that works like Polish: gender agreement, double negation, the genitive after negation, "się" verbs and verbal aspect.',
      pl: 'Słowa podobne w różnych językach (wyrazy pokrewne) przyswaja się szybciej i wolniej zapomina — ale uczący się często ich nie zauważają, dopóki ktoś ich nie wskaże. Notatki podkreślają wyrazy pokrewne (-tion = -cja), słowa zapożyczone z francuskiego do polskiego (plaża, bagaż, biuro), fałszywych przyjaciół (magasin ≠ magazyn) oraz gramatykę działającą jak polska: zgodę rodzaju, podwójne przeczenie, dopełniacz po przeczeniu, czasowniki z „się” i aspekt.',
    },
    refs: [
      'de Groot & Keijzer (2000). What is hard to learn is easy to forget. Language Learning, 50(1).',
      'Otwinowska (2015). Cognate Vocabulary in Language Acquisition and Use. Multilingual Matters.',
      'Ringbom (2007). Cross-linguistic Similarity in Foreign Language Learning. Multilingual Matters.',
    ],
  },
  {
    icon: '👂',
    title: { en: 'High-variability listening training', pl: 'Trening słuchu z wieloma głosami' },
    body: {
      en: 'Adults can learn to hear new sound contrasts (like French u vs ou) with short identification drills using many words and many voices. This improves not only listening but also pronunciation. The pronunciation drills do exactly that, and the explanations use Polish sounds you already have (ą ≈ on, ę ≈ in, ż = j, ń = gn).',
      pl: 'Dorośli mogą nauczyć się słyszeć nowe różnice dźwięków (jak francuskie u i ou) dzięki krótkim ćwiczeniom rozpoznawania z wieloma słowami i głosami. Poprawia to nie tylko słuch, ale też wymowę. Tak działają ćwiczenia wymowy, a wyjaśnienia opierają się na polskich dźwiękach (ą ≈ on, ę ≈ in, ż = j, ń = gn).',
    },
    refs: [
      'Logan, Lively & Pisoni (1991). Training Japanese listeners to identify English /r/ and /l/. JASA, 89(2).',
      'Thomson (2018). High variability [pronunciation] training (HVPT). Journal of Second Language Pronunciation, 4(2).',
    ],
  },
  {
    icon: '🗣️',
    title: { en: 'Saying it out loud', pl: 'Mówienie na głos' },
    body: {
      en: 'Words you say aloud are remembered better than words you only read (the production effect). Speaking exercises and shadowing (repeating sentences right after a native voice) also train the mouth for French rhythm.',
      pl: 'Słowa wypowiedziane na głos zapamiętuje się lepiej niż tylko przeczytane (efekt produkcji). Ćwiczenia mówienia i shadowing (powtarzanie zdań zaraz po lektorze) uczą też francuskiego rytmu.',
    },
    refs: ['MacLeod, Gopie, Hourihan, Neary & Ozubko (2010). The production effect. JEP: LMC, 36(3).'],
  },
  {
    icon: '🖼️',
    title: { en: 'Pictures and context', pl: 'Obrazy i kontekst' },
    body: {
      en: 'Words linked to an image and a real sentence leave more memory traces than isolated translations (dual coding). Every word comes with an emoji and an example sentence with audio.',
      pl: 'Słowa połączone z obrazem i prawdziwym zdaniem zostawiają więcej śladów w pamięci niż samo tłumaczenie (podwójne kodowanie). Każde słowo ma emoji i przykładowe zdanie z nagraniem.',
    },
    refs: ['Paivio (1991). Dual coding theory: Retrospect and current status. Canadian Journal of Psychology, 45(3).'],
  },
  {
    icon: '📖',
    title: { en: 'Understandable input', pl: 'Zrozumiały materiał' },
    body: {
      en: 'Languages are acquired by understanding lots of messages slightly above your level. The graded stories reuse course words, with audio, tap-to-translate and sentence translations, so you can read and listen with little friction.',
      pl: 'Języka nabywa się, rozumiejąc dużo komunikatów nieco powyżej swojego poziomu. Stopniowane historie wykorzystują słowa z kursu i mają nagranie, tłumaczenie po dotknięciu i tłumaczenie zdań, więc czyta się i słucha bez wysiłku.',
    },
    refs: ['Krashen (1985). The Input Hypothesis: Issues and Implications. Longman.'],
  },
  {
    icon: '🔥',
    title: { en: 'Small daily habit', pl: 'Mały codzienny nawyk' },
    body: {
      en: 'A realistic daily goal and a streak help turn study into a habit; on average, habits take about two months to become automatic. Missing a day does not reset your memory — the scheduler simply catches up.',
      pl: 'Realistyczny dzienny cel i seria dni pomagają zamienić naukę w nawyk; przeciętnie nawyk staje się automatyczny po około dwóch miesiącach. Opuszczony dzień nie kasuje pamięci — harmonogram po prostu nadrabia.',
    },
    refs: ['Lally, van Jaarsveld, Potts & Wardle (2010). How are habits formed. European Journal of Social Psychology, 40(6).'],
  },
];
