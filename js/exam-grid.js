// What a written or spoken answer has to show at each level, to mark oneself by. Paraphrased from the
// CEFR scales (Companion Volume, 2020) that the examiners' own grids are built on.

const text = (en, pl) => ({ en, pl });

export const CRITERIA = {
  writing: ['linking', 'grammar', 'words'],
  speaking: ['fluency', 'grammar', 'words', 'sound'],
};

export const CRITERION_NAMES = {
  linking: text('Order and linking', 'Układ i łączenie zdań'),
  fluency: text('Flow', 'Płynność'),
  grammar: text('Grammar', 'Gramatyka'),
  words: text('Vocabulary and spelling', 'Słownictwo i pisownia'),
  sound: text('Pronunciation', 'Wymowa'),
};

/** "Yes" means all of this. */
export const GRID = {
  A1: {
    linking: text('Short, complete sentences. Some are joined with "and" or "but". A message has a greeting and a goodbye.', 'Krótkie, pełne zdania. Niektóre połączone przez „i” albo „ale”. Wiadomość ma powitanie i pożegnanie.'),
    fluency: text('You answered every question, even if in a few words and with pauses.', 'Na każde pytanie była odpowiedź, choćby kilkoma słowami i z przerwami.'),
    grammar: text('The verb forms you need most (I am, I have, I like, I go) are right. Other mistakes don’t hide the meaning.', 'Najpotrzebniejsze formy czasowników (jestem, mam, lubię, idę) są poprawne. Inne błędy nie zacierają sensu.'),
    words: text('You had the words for yourself, your family, times and places. Copied words are spelled right.', 'Nie zabrakło słów o sobie, rodzinie, czasie i miejscach. Przepisane słowa są bez błędów.'),
    sound: text('Someone used to foreigners would understand you.', 'Ktoś przyzwyczajony do obcokrajowców by to zrozumiał.'),
  },
  A2: {
    linking: text('Sentences follow in a clear order (first, then, because). A letter or message looks like one.', 'Zdania idą w jasnej kolejności (najpierw, potem, bo). List lub wiadomość wygląda jak list.'),
    fluency: text('Whole sentences in a row. You started again when stuck, but went on.', 'Kilka pełnych zdań z rzędu. Zdarzały się zacięcia, ale wypowiedź szła dalej.'),
    grammar: text('Present, past and future are told apart. Most endings and genders are right.', 'Czas teraźniejszy, przeszły i przyszły się nie mylą. Większość końcówek i rodzajów jest poprawna.'),
    words: text('Enough words for everyday matters, not the same ones over and over. Few spelling mistakes in common words.', 'Dość słów na codzienne tematy, bez ciągłego powtarzania tych samych. Mało błędów w częstych słowach.'),
    sound: text('Clear enough, though the accent is strong; the other person might ask you to repeat now and then.', 'Dość wyraźnie, choć z silnym akcentem; rozmówca czasem mógłby poprosić o powtórzenie.'),
  },
  B1: {
    linking: text('Paragraphs with one idea each: an opening, two or three points with a reason or an example, a closing. Several different linking words.', 'Akapity, każdy z jedną myślą: wstęp, dwa–trzy argumenty z uzasadnieniem lub przykładem, zakończenie. Kilka różnych spójników.'),
    fluency: text('You kept going without help. Pauses to look for a word don’t break the thread.', 'Wypowiedź szła bez pomocy. Przerwy na szukanie słowa nie urywają wątku.'),
    grammar: text('Everyday structures are mostly right, including the past tenses and at least one harder one (conditional, subjunctive, reported speech). Mistakes never change the meaning.', 'Codzienne struktury są przeważnie poprawne, także czasy przeszłe i choć jedna trudniejsza (tryb warunkowy, łączący, mowa zależna). Błędy nie zmieniają sensu.'),
    words: text('You could say what you meant, going round a missing word. Opinions and feelings have their own words, not only "good" and "bad".', 'Udało się wyrazić to, co trzeba, w razie braku słowa opisując je. Opinie i uczucia mają swoje słowa, nie tylko „dobry” i „zły”.'),
    sound: text('Easy to understand throughout, even with an accent and a few wrong sounds.', 'Przez cały czas łatwo zrozumieć, mimo akcentu i kilku błędnych dźwięków.'),
  },
  B2: {
    linking: text('A clear position, a plan the reader can follow, arguments that answer each other, a conclusion that follows from them. Precise linking words.', 'Jasne stanowisko, widoczny plan, argumenty odpowiadające sobie nawzajem i wynikający z nich wniosek. Precyzyjne spójniki.'),
    fluency: text('An even pace, few long pauses. You took up objections and answered them.', 'Równe tempo, mało długich przerw. Zarzuty zostały podjęte i odparte.'),
    grammar: text('Good control, also in long sentences. A few slips, no mistake that misleads and none that keeps coming back.', 'Dobre opanowanie, także w długich zdaniach. Kilka potknięć, żadnych mylących ani powtarzających się błędów.'),
    words: text('Wide enough to avoid repeating yourself and to say things exactly. The register suits the reader.', 'Zasób wystarcza, by się nie powtarzać i ująć rzecz dokładnie. Styl pasuje do odbiorcy.'),
    sound: text('Clear and natural; the melody of the sentence helps to show what matters.', 'Wyraźnie i naturalnie; melodia zdania podkreśla to, co ważne.'),
  },
  C1: {
    linking: text('A well-built text: each part leads to the next, sources are set against each other, not listed. A synthesis gives no opinion of its own.', 'Dobrze zbudowany tekst: każda część prowadzi do następnej, źródła są zestawione, a nie wyliczone. Synteza nie zawiera własnej opinii.'),
    fluency: text('Almost without effort. You reformulate instead of stopping.', 'Niemal bez wysiłku. Zamiast się zatrzymać, mówisz inaczej.'),
    grammar: text('Consistently correct, with a full range of structures. Mistakes are rare and hard to spot.', 'Stale poprawnie, z pełnym wyborem struktur. Błędy są rzadkie i trudno je zauważyć.'),
    words: text('Rich and exact, with nuances and set phrases; nothing copied from the documents.', 'Bogato i precyzyjnie, z odcieniami znaczeń i utartymi zwrotami; nic nie jest przepisane z dokumentów.'),
    sound: text('Stress and intonation carry shades of meaning.', 'Akcent i intonacja oddają odcienie znaczenia.'),
  },
};
