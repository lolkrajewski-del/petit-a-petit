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
    how: [
      { en: 'Look at the end of the word. *-tion, -té, -ure, -ette, -ence, -ie* point to *la*; *-age, -ment, -eau, -isme* point to *le*. This works for well over half of all nouns.', pl: 'Spójrz na koniec słowa. *-tion, -té, -ure, -ette, -ence, -ie* wskazują na *la*, a *-age, -ment, -eau, -isme* na *le*. To działa w dużo ponad połowie rzeczowników.' },
      { en: 'Decide what you mean. One of several, or something new: *un, une, des*. A particular one, or the whole kind in general: *le, la, les*.', pl: 'Zdecyduj, o co chodzi. Jeden z wielu albo coś nowego: *un, une, des*. Ten konkretny albo cały gatunek w ogóle: *le, la, les*.' },
      { en: "Look at the first letter of the next word. Before a vowel or a silent h, *le* and *la* both shrink to *l'*. *Un* and *une* never shrink.", pl: "Spójrz na pierwszą literę następnego słowa. Przed samogłoską i niemym h zarówno *le*, jak i *la* skracają się do *l'*. *Un* i *une* nigdy się nie skracają." },
    ],
    traps: [
      { no: 'le table', yes: 'la table', en: 'Polish _stół_ is masculine, French *table* is feminine. The gender does not carry over, so learn the pair.', pl: '_Stół_ jest męski, a *table* żeńskie. Rodzaj nie przechodzi z polskiego, więc ucz się obu słów razem.' },
      { no: 'la eau', yes: "l'eau", en: "Two vowels never meet here: the a of *la* drops out. *Eau* is still feminine: *l'eau froide*.", pl: "Dwie samogłoski się tu nie spotykają: a z *la* wypada. *Eau* nadal jest żeńskie: *l'eau froide*." },
      { no: "J'aime café.", yes: "J'aime le café.", en: 'After verbs of liking, the noun keeps *le, la, les*, because you mean coffee in general.', pl: 'Po czasownikach lubienia rzeczownik ma *le, la, les*, bo chodzi o kawę w ogóle.' },
    ],
    exercises: [
      { type: 'mc', q: '___ maison (house)', options: ['le', 'la', 'les'], answer: 'la',
        why: { en: '*Maison* is feminine, so it takes *la*. Polish _dom_ is masculine, which is why *le* is tempting. *Les* would need a plural: *les maisons*.', pl: '*Maison* jest rodzaju żeńskiego, więc *la*. Polski _dom_ jest męski, dlatego *le* kusi. *Les* wymaga liczby mnogiej: *les maisons*.' } },
      { type: 'mc', q: '___ fromage (-age)', options: ['le', 'la'], answer: 'le',
        why: { en: "Nouns in *-age* are masculine: *le fromage, le voyage, le garage*. The few exceptions are short words such as *la plage, la page, l'image*.", pl: "Rzeczowniki na *-age* są męskie: *le fromage, le voyage, le garage*. Nieliczne wyjątki to krótkie słowa: *la plage, la page, l'image*." } },
      { type: 'mc', q: '___ eau (water)', options: ['le', 'la', "l'"], answer: "l'",
        why: { en: "*Eau* begins with a vowel sound, so *la* loses its a and becomes *l'*. The word is feminine, but the article alone no longer shows it.", pl: "*Eau* zaczyna się samogłoską, więc *la* traci a i zostaje *l'*. Słowo jest żeńskie, ale sam rodzajnik już tego nie pokazuje." } },
      { type: 'mc', q: '___ situation (-tion)', options: ['le', 'la'], answer: 'la',
        why: { en: 'Every noun in *-tion* is feminine, like Polish words in _-cja_: _sytuacja_, *la situation*.', pl: 'Wszystkie rzeczowniki na *-tion* są żeńskie, tak jak polskie na _-cja_: _sytuacja_, *la situation*.' } },
      { type: 'mc', q: '___ problème', options: ['le', 'la'], answer: 'le',
        why: { en: 'A final -e often means feminine, but words of Greek origin in *-ème* are masculine: *le problème, le système, le poème*. Polish _problem_ is masculine too.', pl: 'Końcowe -e często oznacza rodzaj żeński, ale słowa greckiego pochodzenia na *-ème* są męskie: *le problème, le système, le poème*. Polski _problem_ też.' } },
      { type: 'mc', q: "C'est ___ bonne idée.", options: ['un', 'une'], answer: 'une',
        why: { en: '*Idée* is feminine, and the adjective proves it: *bonne* is the feminine of *bon*. So the article has to be *une*.', pl: '*Idée* jest żeńskie i zdradza to przymiotnik: *bonne* to forma żeńska od *bon*. Rodzajnik musi więc być *une*.' } },
      { type: 'cloze', fr: "J'ai {un} chien.", en: 'I have a dog.', pl: 'Mam psa.', hint: 'a (m)',
        why: { en: '*Chien* is masculine, and it is one dog mentioned for the first time: *un*. Polish says simply _mam psa_, but French needs the article.', pl: '*Chien* jest męskie i mowa o jednym psie po raz pierwszy: *un*. Po polsku wystarczy _mam psa_, ale francuski wymaga rodzajnika.' } },
      { type: 'cloze', fr: "J'aime {le} café.", en: 'I like coffee.', pl: 'Lubię kawę.', hint: 'coffee in general',
        why: { en: "You like coffee as such, not one cup of it. For things in general French uses the definite article: *J'aime le café*, *J'aime la musique*.", pl: "Lubisz kawę w ogóle, a nie jedną filiżankę. O rzeczach w ogóle francuski mówi z rodzajnikiem określonym: *J'aime le café*, *J'aime la musique*." } },
      { type: 'cloze', fr: 'Il y a {des} enfants dans le parc.', en: 'There are (some) children in the park.', pl: 'W parku są dzieci.', hint: 'some (plural)',
        why: { en: 'Some children, not known ones: the plural of *un / une* is *des*. Polish and English can leave it out, French cannot.', pl: 'Jakieś dzieci, bliżej nieznane: liczba mnoga od *un / une* to *des*. Polski i angielski mogą to pominąć, francuski nie.' } },
      { type: 'cloze', fr: "{Les} chats dorment.", en: 'The cats are sleeping.', pl: 'Koty śpią.', hint: 'the (plural)',
        why: { en: 'Particular cats, more than one: *les*. In speech *chats* sounds just like *chat*, so *les* is the only sign of the plural.', pl: 'Konkretne koty, więcej niż jeden: *les*. W mowie *chats* brzmi tak samo jak *chat*, więc tylko *les* zdradza liczbę mnogą.' } },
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
    how: [
      { en: 'Ask whether it is about being or having. Who, what, where, what kind: *être*. Owning, age, hunger, cold, fear, being right: *avoir*.', pl: 'Zapytaj, czy chodzi o bycie, czy o posiadanie. Kto, co, gdzie, jaki: *être*. Własność, wiek, głód, zimno, strach, racja: *avoir*.' },
      { en: "Find the subject and take its form. *Je suis, tu es, il est, nous sommes, vous êtes, ils sont*; *j'ai, tu as, il a, nous avons, vous avez, ils ont*.", pl: "Znajdź podmiot i weź jego formę. *Je suis, tu es, il est, nous sommes, vous êtes, ils sont*; *j'ai, tu as, il a, nous avons, vous avez, ils ont*." },
      { en: 'Always say the pronoun. Polish _jestem_ is a full sentence, but *suis* alone is not: *Je suis là*.', pl: 'Zawsze mów zaimek. _Jestem_ to po polsku całe zdanie, ale samo *suis* już nie: *Je suis là*.' },
    ],
    traps: [
      { no: 'Je suis trente ans.', yes: "J'ai trente ans.", en: 'Age is something you have, exactly as in Polish: _mam 30 lat_.', pl: 'Wiek się ma, dokładnie jak po polsku: _mam 30 lat_.' },
      { no: 'Je suis froid.', yes: "J'ai froid.", en: '*Je suis froid* would mean that you are a cold person, or cold to the touch.', pl: '*Je suis froid* znaczyłoby, że jesteś oschłym człowiekiem albo jesteś zimna w dotyku.' },
      { no: 'Elle est une médecin.', yes: 'Elle est médecin.', en: "After *être*, a job stands without an article, as in Polish. The article comes back after *c'est*: *C'est un bon médecin.*", pl: "Po *être* zawód stoi bez rodzajnika, jak po polsku. Rodzajnik wraca po *c'est*: *C'est un bon médecin.*" },
    ],
    exercises: [
      { type: 'cloze', fr: 'Je {suis} fatiguée.', en: "I'm tired.", pl: 'Jestem zmęczona.', hint: 'être',
        why: { en: "Being tired is a state, so *être*, and *je* takes *suis*. *Ai* belongs to things you have: *j'ai faim, j'ai froid*.", pl: "Zmęczenie to stan, więc *être*, a *je* ma formę *suis*. *Ai* zostaje dla tego, co się ma: *j'ai faim, j'ai froid*." } },
      { type: 'cloze', fr: 'Nous {sommes} amis.', en: "We're friends.", pl: 'Jesteśmy przyjaciółmi.', hint: 'être',
        why: { en: '*Être* with *nous* gives *sommes*, one of the few forms that do not end in -ons.', pl: '*Être* przy *nous* daje *sommes*. To jedna z nielicznych form, które nie kończą się na -ons.' } },
      { type: 'cloze', fr: 'Vous {êtes} français ?', en: 'Are you French?', pl: 'Jest pan Francuzem?', hint: 'être',
        why: { en: '*Être* with *vous* gives *êtes*. It is irregular: no -ez here, and the e wears a circumflex.', pl: '*Être* przy *vous* daje *êtes*. Forma nieregularna: bez -ez, za to z daszkiem nad e.' } },
      { type: 'cloze', fr: "J'{ai} vingt-cinq ans.", en: "I'm twenty-five.", pl: 'Mam dwadzieścia pięć lat.', hint: 'avoir',
        why: { en: "Age goes with *avoir*: you have years. *Je* becomes *j'* before the vowel of *ai*. The word *ans* cannot be left out.", pl: "Wiek idzie z *avoir*: lata się ma. Przed samogłoską w *ai* zaimek *je* skraca się do *j'*. Słowa *ans* nie wolno pominąć." } },
      { type: 'cloze', fr: 'Ils {ont} un chien.', en: 'They have a dog.', pl: 'Oni mają psa.', hint: 'avoir',
        why: { en: 'Having a dog is *avoir*, and *ils* takes *ont*. *Sont* would say “they are a dog”. In speech listen for z: *ils ont* [ilzɔ̃].', pl: 'Mieć psa to *avoir*, a *ils* ma formę *ont*. *Sont* znaczyłoby „oni są psem”. W mowie słuchaj z: *ils ont* [ilzɔ̃].' } },
      { type: 'cloze', fr: 'Tu {as} faim ?', en: 'Are you hungry?', pl: 'Jesteś głodny?', hint: 'avoir',
        why: { en: 'French has hunger instead of being hungry: *avoir faim*. *Tu* takes *as*. *Es* sounds similar, but it means “you are”.', pl: 'Po francusku głód się ma: *avoir faim*. *Tu* ma formę *as*. *Es* brzmi podobnie, ale znaczy „jesteś”.' } },
      { type: 'cloze', fr: 'Elles {sont} en retard.', en: "They're late.", pl: 'One są spóźnione.', hint: 'être',
        why: { en: '*En retard* describes a state, so *être*, and *elles* takes *sont*. In speech you hear s, not z: *elles sont* [ɛlsɔ̃].', pl: '*En retard* opisuje stan, więc *être*, a *elles* ma formę *sont*. W mowie słychać s, nie z: *elles sont* [ɛlsɔ̃].' } },
      { type: 'mc', q: "I'm cold.", options: ["J'ai froid.", 'Je suis froid.'], answer: "J'ai froid.",
        why: { en: "Cold, heat, hunger, thirst, fear and sleepiness all go with *avoir*: *j'ai froid, chaud, faim, soif, peur, sommeil*.", pl: "Zimno, ciepło, głód, pragnienie, strach i senność idą z *avoir*: *j'ai froid, chaud, faim, soif, peur, sommeil*." } },
      { type: 'mc', q: 'Elle ___ médecin.', options: ['est', 'a', 'est une'], answer: 'est',
        why: { en: 'A job is what someone is, so *être*, and it takes no article after *elle est*. *Est une* copies English “she is a doctor”.', pl: 'Zawód mówi, kim ktoś jest, więc *être*, a po *elle est* nie ma rodzajnika. *Est une* to kalka angielskiego „she is a doctor”.' } },
      { type: 'type', en: "I'm 30 years old.", pl: 'Mam 30 lat.', answer: "j'ai trente ans / j'ai 30 ans",
        why: { en: "*Avoir* for age, *j'* before the vowel, and *ans* at the end: *J'ai trente ans*. English says “I am 30”, Polish and French say “have”.", pl: "*Avoir* przy wieku, *j'* przed samogłoską i *ans* na końcu: *J'ai trente ans*. Po angielsku wiek się „jest”, po polsku i francusku się ma." } },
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
    how: [
      { en: 'Take the infinitive and drop *-er*: *parler* gives *parl-*, *habiter* gives *habit-*. This stem does not change.', pl: 'Weź bezokolicznik i odetnij *-er*: *parler* daje *parl-*, *habiter* daje *habit-*. Ten temat się nie zmienia.' },
      { en: 'Add the ending of the subject: *je -e, tu -es, il -e, nous -ons, vous -ez, ils -ent*.', pl: 'Dodaj końcówkę podmiotu: *je -e, tu -es, il -e, nous -ons, vous -ez, ils -ent*.' },
      { en: 'Check the sound. *-e, -es, -ent* are silent, so four forms sound alike. Only *-ons* and *-ez* are heard.', pl: 'Sprawdź wymowę. *-e, -es, -ent* są nieme, więc cztery formy brzmią tak samo. Słychać tylko *-ons* i *-ez*.' },
      { en: 'Protect the stem before *-ons*: g becomes *ge* (*nous mangeons*), c becomes *ç* (*nous commençons*).', pl: 'Chroń temat przed *-ons*: g zmienia się w *ge* (*nous mangeons*), c w *ç* (*nous commençons*).' },
    ],
    traps: [
      { no: 'tu parle', yes: 'tu parles', en: 'With *tu* there is always an -s in writing, even though nobody pronounces it.', pl: 'Przy *tu* zawsze piszemy -s, choć nikt go nie wymawia.' },
      { no: 'je habite', yes: "j'habite", en: 'The h is silent, so the word begins with a vowel sound and *je* shrinks.', pl: 'H jest nieme, więc słowo zaczyna się samogłoską i *je* się skraca.' },
      { no: 'Je suis parler anglais.', yes: 'Je parle anglais.', en: 'French has no “I am speaking”. One form covers both, like Polish _mówię_.', pl: 'Francuski nie ma osobnego „I am speaking”. Jedna forma wystarcza, tak jak polskie _mówię_.' },
    ],
    exercises: [
      { type: 'cloze', fr: 'Tu {parles} anglais ?', en: 'Do you speak English?', pl: 'Mówisz po angielsku?', hint: 'parler',
        why: { en: '*Tu* takes *-es*: *parl-* + *-es*. It sounds the same as *parle*, so this is purely a spelling rule.', pl: '*Tu* ma końcówkę *-es*: *parl-* + *-es*. Brzmi tak samo jak *parle*, więc to czysto ortograficzna zasada.' } },
      { type: 'cloze', fr: 'Nous {habitons} à Lyon.', en: 'We live in Lyon.', pl: 'Mieszkamy w Lyonie.', hint: 'habiter',
        why: { en: '*Nous* takes *-ons*, one of the two endings you can hear: *habit-* + *-ons*.', pl: '*Nous* ma *-ons*, jedną z dwóch końcówek, które słychać: *habit-* + *-ons*.' } },
      { type: 'cloze', fr: 'Ils {aiment} le cinéma.', en: 'They love the cinema.', pl: 'Oni uwielbiają kino.', hint: 'aimer',
        why: { en: '*Ils* takes *-ent*: *aim-* + *-ent*. The ending is silent. What you hear is the link: *ils‿aiment* [ilzɛm].', pl: '*Ils* ma *-ent*: *aim-* + *-ent*. Końcówka jest niema. Słychać za to łączenie: *ils‿aiment* [ilzɛm].' } },
      { type: 'cloze', fr: 'Vous {travaillez} où ?', en: 'Where do you work?', pl: 'Gdzie pan pracuje?', hint: 'travailler',
        why: { en: '*Vous* takes *-ez*, also when you address one person politely: *travaill-* + *-ez*.', pl: '*Vous* ma *-ez*, także gdy zwracasz się do jednej osoby na pan / pani: *travaill-* + *-ez*.' } },
      { type: 'cloze', fr: "J'{écoute} la radio.", en: "I'm listening to the radio.", pl: 'Słucham radia.', hint: 'écouter',
        why: { en: '*Je* takes *-e*, without -s: *écout-* + *-e*. The -s belongs to *tu*. *Écouter* also takes its object directly: *la radio*, no preposition.', pl: '*Je* ma *-e*, bez -s: *écout-* + *-e*. -s należy do *tu*. *Écouter* łączy się z dopełnieniem wprost: *la radio*, bez przyimka.' } },
      { type: 'cloze', fr: 'Nous {mangeons} ensemble.', en: 'We eat together.', pl: 'Jemy razem.', hint: 'manger',
        why: { en: '*Mang-* + *-ons* would be read with a hard g, so an e is kept to protect it: *mangeons*. It happens only before a and o.', pl: '*Mang-* + *-ons* czytałoby się z twardym g, więc zostaje e, które je chroni: *mangeons*. Dzieje się tak tylko przed a i o.' } },
      { type: 'cloze', fr: 'Elle {regarde} la télé.', en: "She's watching TV.", pl: 'Ona ogląda telewizję.', hint: 'regarder',
        why: { en: '*Elle* takes *-e*: *regard-* + *-e*. The *-es* ending belongs to *tu* only.', pl: '*Elle* ma *-e*: *regard-* + *-e*. Końcówka *-es* należy tylko do *tu*.' } },
      { type: 'mc', q: 'How do you pronounce "ils parlent"?', options: ['[il paʁl]', '[il paʁlɑ̃]', '[il paʁlɛnt]'], answer: '[il paʁl]',
        why: { en: 'The verb ending *-ent* is silent, so *ils parlent* sounds like *il parle*. Only in other words is -ent pronounced: *content, vent*.', pl: 'Końcówka czasownika *-ent* jest niema, więc *ils parlent* brzmi jak *il parle*. -ent słychać tylko w innych słowach: *content, vent*.' } },
      { type: 'mc', q: 'Which form sounds different from the others?', options: ['parlons', 'parle', 'parles', 'parlent'], answer: 'parlons',
        why: { en: '*Parle, parles* and *parlent* are all [paʁl]. *Parlons* ends in a nasal vowel you can hear: [paʁlɔ̃].', pl: '*Parle, parles* i *parlent* brzmią [paʁl]. *Parlons* kończy się samogłoską nosową, którą słychać: [paʁlɔ̃].' } },
      { type: 'type', en: 'I live in Warsaw.', pl: 'Mieszkam w Warszawie.', answer: "j'habite à Varsovie",
        why: { en: "*Je* + *habite* gives *j'habite*, because h is silent. In or to a city is always *à*: *à Varsovie*.", pl: "*Je* + *habite* daje *j'habite*, bo h jest nieme. Przy miastach zawsze *à*: *à Varsovie*." } },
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
    how: [
      { en: 'Find the conjugated verb and wrap it: *ne* before, *pas* after. *Je parle* becomes *Je ne parle pas*.', pl: 'Znajdź odmieniony czasownik i obejmij go: *ne* przed, *pas* po. *Je parle* zmienia się w *Je ne parle pas*.' },
      { en: "Before a vowel or silent h, *ne* becomes *n'*: *Je n'aime pas, il n'habite pas ici*.", pl: "Przed samogłoską i niemym h *ne* skraca się do *n'*: *Je n'aime pas, il n'habite pas ici*." },
      { en: 'Want “never, nothing, nobody, no longer”? Put that word in the place of *pas*: *jamais, rien, personne, plus*. Do not add *pas* as well.', pl: 'Chcesz powiedzieć „nigdy, nic, nikt, już nie”? Wstaw to słowo na miejsce *pas*: *jamais, rien, personne, plus*. Nie dodawaj już *pas*.' },
      { en: "Check the object. *Un, une, des, du, de la* turn into *de*: *J'ai un chat*, *Je n'ai pas de chat*. *Le, la, les* stay: *Je n'aime pas le thé*.", pl: "Sprawdź dopełnienie. *Un, une, des, du, de la* zmieniają się w *de*: *J'ai un chat*, *Je n'ai pas de chat*. *Le, la, les* zostają: *Je n'aime pas le thé*." },
    ],
    traps: [
      { no: "Je n'ai pas une voiture.", yes: "Je n'ai pas de voiture.", en: 'After a negative, *une* becomes *de*. It is the same reflex as Polish _mam auto_, _nie mam auta_.', pl: 'Po przeczeniu *une* zmienia się w *de*. To ten sam odruch co _mam auto_, _nie mam auta_.' },
      { no: 'Je ne vois pas rien.', yes: 'Je ne vois rien.', en: '*Rien* already is the second half. *Pas* and *rien* do not stand together.', pl: '*Rien* jest już drugą połową przeczenia. *Pas* i *rien* nie stoją razem.' },
      { no: "Ce n'est pas de vin.", yes: "Ce n'est pas du vin.", en: "After *être* the article does not change: *ce n'est pas un problème*.", pl: "Po *être* rodzajnik się nie zmienia: *ce n'est pas un problème*." },
    ],
    exercises: [
      { type: 'type', en: "I don't understand.", pl: 'Nie rozumiem.', answer: 'je ne comprends pas',
        why: { en: '*Ne* and *pas* go around the verb: *je ne comprends pas*. *Comprends* begins with a consonant, so *ne* stays whole.', pl: '*Ne* i *pas* obejmują czasownik: *je ne comprends pas*. *Comprends* zaczyna się spółgłoską, więc *ne* zostaje w całości.' } },
      { type: 'type', en: "I'm not tired.", pl: 'Nie jestem zmęczona.', answer: 'je ne suis pas fatigué / je ne suis pas fatiguée',
        why: { en: 'The wrap goes around *suis*, not around the adjective: *je ne suis pas fatiguée*. A woman writes *fatiguée*, a man *fatigué*.', pl: 'Przeczenie obejmuje *suis*, a nie przymiotnik: *je ne suis pas fatiguée*. Kobieta pisze *fatiguée*, mężczyzna *fatigué*.' } },
      { type: 'type', en: "I don't have a car.", pl: 'Nie mam samochodu.', answer: "je n'ai pas de voiture",
        why: { en: "Two things happen: *ne* shrinks before *ai*, and *une* turns into *de*. So *j'ai une voiture* becomes *je n'ai pas de voiture*.", pl: "Dzieją się dwie rzeczy: *ne* skraca się przed *ai*, a *une* zmienia się w *de*. *J'ai une voiture* daje *je n'ai pas de voiture*." } },
      { type: 'type', en: "I can't see anything.", pl: 'Nic nie widzę.', answer: 'je ne vois rien',
        why: { en: "*Rien* takes the place of *pas*. Word for word it is Polish: _nic nie widzę_. No *pouvoir* is needed for “can't see”.", pl: '*Rien* zajmuje miejsce *pas*. To dosłownie polskie _nic nie widzę_. Angielskiego „can” się nie tłumaczy.' } },
      { type: 'mc', q: "Je n'ai pas ___ argent.", options: ["d'", "de l'", "l'"], answer: "d'",
        why: { en: "After *pas*, the partitive *de l'* loses its article and leaves *de*, which becomes *d'* before the vowel of *argent*.", pl: "Po *pas* z *de l'* znika rodzajnik i zostaje *de*, które przed samogłoską w *argent* skraca się do *d'*." } },
      { type: 'mc', q: "Il n'y a ___. (nobody)", options: ['personne', 'rien', 'jamais'], answer: 'personne',
        why: { en: '*Personne* is for people, *rien* for things, *jamais* for time. Here it means nobody: _nikogo nie ma_.', pl: '*Personne* mówi o ludziach, *rien* o rzeczach, *jamais* o czasie. Tu chodzi o ludzi: _nikogo nie ma_.' } },
      { type: 'mc', q: 'Je ne fume ___. (I no longer smoke)', options: ['plus', 'jamais', 'rien'], answer: 'plus',
        why: { en: '*Ne… plus* means that something has stopped: _już nie palę_. *Ne… jamais* would mean you have never smoked.', pl: '*Ne… plus* znaczy, że coś się skończyło: _już nie palę_. *Ne… jamais* znaczyłoby, że nigdy nie paliłaś.' } },
      { type: 'cloze', fr: 'Je ne bois {jamais} de vin.', en: 'I never drink wine.', pl: 'Nigdy nie piję wina.', hint: 'never',
        why: { en: '*Jamais* stands right after the verb, where *pas* would be, and *du vin* becomes *de vin* after the negative.', pl: '*Jamais* stoi zaraz po czasowniku, na miejscu *pas*, a *du vin* po przeczeniu zmienia się w *de vin*.' } },
      { type: 'cloze', fr: "Elle n'a pas {de} frère.", en: "She doesn't have a brother.", pl: 'Ona nie ma brata.', hint: 'un → ? after negation',
        why: { en: 'In the positive sentence it would be *un frère*. The negative turns *un* into *de*, for both genders.', pl: 'W zdaniu twierdzącym byłoby *un frère*. Przeczenie zmienia *un* w *de*, bez względu na rodzaj.' } },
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
    how: [
      { en: 'Yes or no question? Put *est-ce que* in front and change nothing else: *Tu viens* becomes *Est-ce que tu viens ?* It is Polish _czy_.', pl: 'Pytanie na tak lub nie? Postaw na początku *est-ce que* i nie zmieniaj nic więcej: *Tu viens* daje *Est-ce que tu viens ?* To polskie _czy_.' },
      { en: 'Asking for information? Question word + *est-ce que* + normal order: *Où est-ce que tu habites ?*', pl: 'Pytasz o informację? Słowo pytające + *est-ce que* + zwykły szyk: *Où est-ce que tu habites ?*' },
      { en: "“What” changes with its place: *Qu'est-ce que tu fais ?* at the start, *Tu fais quoi ?* at the end of a casual question.", pl: "„Co” zależy od miejsca: na początku *Qu'est-ce que tu fais ?*, a na końcu swobodnego pytania *Tu fais quoi ?*" },
      { en: 'In formal style, turn verb and pronoun round with a hyphen: *Parlez-vous anglais ?*', pl: 'W stylu formalnym odwróć czasownik i zaimek, z łącznikiem: *Parlez-vous anglais ?*' },
    ],
    traps: [
      { no: 'Que tu fais ?', yes: "Qu'est-ce que tu fais ?", en: "*Que* alone needs inversion: *Que fais-tu ?* With normal order, use *qu'est-ce que*.", pl: "Samo *que* wymaga inwersji: *Que fais-tu ?* Przy zwykłym szyku używaj *qu'est-ce que*." },
      { no: 'Est-ce que viens-tu ?', yes: 'Est-ce que tu viens ?', en: 'Use either *est-ce que* or inversion, never both at once.', pl: 'Albo *est-ce que*, albo inwersja, nigdy jedno i drugie.' },
      { no: 'Quoi heure est-il ?', yes: 'Quelle heure est-il ?', en: 'Before a noun, “what” is *quel*, and it agrees: *heure* is feminine.', pl: 'Przed rzeczownikiem „jaki, która” to *quel* i zgadza się z rodzajem: *heure* jest żeńskie.' },
    ],
    exercises: [
      { type: 'mc', q: '"Est-ce que" at the start of a question works like Polish…', options: ['czy', 'co', 'kto'], answer: 'czy',
        why: { en: 'Both turn a statement into a yes or no question and add no meaning of their own. *Tu viens* + *est-ce que* = _czy przychodzisz?_', pl: 'Jedno i drugie zmienia zdanie w pytanie na tak lub nie i samo nic nie znaczy. *Tu viens* + *est-ce que* = _czy przychodzisz?_' } },
      { type: 'cloze', fr: '{Est-ce que} tu parles français ?', en: 'Do you speak French?', pl: 'Czy mówisz po francusku?', hint: '= czy',
        why: { en: 'The order *tu parles* is not turned round, so the question needs *est-ce que* in front.', pl: 'Szyk *tu parles* nie jest odwrócony, więc na początku musi stać *est-ce que*.' } },
      { type: 'mc', q: '___ tu t\'appelles ?', options: ['Comment', 'Quand', 'Où'], answer: 'Comment',
        why: { en: "French asks how you call yourself: *Comment tu t'appelles ?* It is Polish _jak się nazywasz_, not English “what is your name”.", pl: "Francuski pyta, jak się nazywasz: *Comment tu t'appelles ?* Tak jak po polsku, inaczej niż angielskie „what is your name”." } },
      { type: 'mc', q: '___ est la gare ?', options: ['Où', 'Qui', 'Quand'], answer: 'Où',
        why: { en: 'You are asking about a place, so *où*. The accent matters: *ou* without it means “or”.', pl: 'Pytasz o miejsce, więc *où*. Akcent jest ważny: *ou* bez niego znaczy „albo”.' } },
      { type: 'mc', q: '___ heure est-il ?', options: ['Quelle', 'Quel', "Qu'est-ce que"], answer: 'Quelle',
        why: { en: "*Heure* is a feminine noun, so “which, what” is *quelle*. *Qu'est-ce que* cannot stand in front of a noun.", pl: "*Heure* to rzeczownik żeński, więc „która” to *quelle*. *Qu'est-ce que* nie może stać przed rzeczownikiem." } },
      { type: 'cloze', fr: "{Qu'est-ce que} tu fais ce soir ?", en: 'What are you doing tonight?', pl: 'Co robisz dziś wieczorem?', hint: 'what',
        why: { en: "“What” as the object, with normal word order after it: *qu'est-ce que*. *Est-ce que* alone would ask _czy_.", pl: "„Co” jako dopełnienie, a po nim zwykły szyk: *qu'est-ce que*. Samo *est-ce que* pytałoby _czy_." } },
      { type: 'mc', q: 'Formal version of "Vous parlez anglais ?"', options: ['Parlez-vous anglais ?', 'Vous parlez-vous anglais ?', 'Parle-vous anglais ?'], answer: 'Parlez-vous anglais ?',
        why: { en: 'The formal question swaps verb and pronoun: *Parlez-vous…* The verb keeps its *vous* ending, *-ez*.', pl: 'Pytanie formalne zamienia miejscami czasownik i zaimek: *Parlez-vous…* Czasownik zachowuje końcówkę *-ez*.' } },
      { type: 'type', en: 'Where do you live? (informal)', pl: 'Gdzie mieszkasz?', answer: 'tu habites où / où est-ce que tu habites / où habites-tu / où tu habites',
        why: { en: 'Several orders are fine: *Tu habites où ?* in conversation, *Où est-ce que tu habites ?* anywhere, *Où habites-tu ?* in writing.', pl: 'Kilka wersji jest dobrych: *Tu habites où ?* w rozmowie, *Où est-ce que tu habites ?* wszędzie, *Où habites-tu ?* w piśmie.' } },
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
    how: [
      { en: 'For something about to happen, conjugate only *aller*: *je vais, tu vas, il va, nous allons, vous allez, ils vont*.', pl: 'Gdy coś ma się zaraz stać, odmień tylko *aller*: *je vais, tu vas, il va, nous allons, vous allez, ils vont*.' },
      { en: 'Add the second verb in the infinitive, untouched: *je vais manger, ils vont partir*.', pl: 'Dodaj drugi czasownik w bezokoliczniku, bez zmian: *je vais manger, ils vont partir*.' },
      { en: "For something that has just happened, use *venir de* + infinitive: *je viens de manger*. *De* becomes *d'* before a vowel.", pl: "Gdy coś przed chwilą się stało, użyj *venir de* + bezokolicznik: *je viens de manger*. Przed samogłoską *de* to *d'*." },
      { en: 'The negative wraps around the conjugated verb: *je ne vais pas partir*.', pl: 'Przeczenie obejmuje odmieniony czasownik: *je ne vais pas partir*.' },
    ],
    traps: [
      { no: 'Je vais mange.', yes: 'Je vais manger.', en: 'After *aller* the second verb stays in the infinitive. *Mange* and *manger* do not even sound alike.', pl: 'Po *aller* drugi czasownik zostaje w bezokoliczniku. *Mange* i *manger* nawet nie brzmią podobnie.' },
      { no: 'Je vais à partir.', yes: 'Je vais partir.', en: 'No preposition between *aller* and the verb. *À* is only for places: *je vais à Paris*.', pl: 'Między *aller* a czasownikiem nie ma przyimka. *À* jest tylko przy miejscach: *je vais à Paris*.' },
      { no: 'Je suis juste mangé.', yes: 'Je viens de manger.', en: "“I've just eaten” is not built with a word for “just”, but with *venir de*.", pl: '„Właśnie zjadłam” nie buduje się ze słowem „właśnie”, tylko z *venir de*.' },
    ],
    exercises: [
      { type: 'cloze', fr: 'Je {vais} partir.', en: "I'm going to leave.", pl: 'Zaraz wyjdę.', hint: 'aller',
        why: { en: '*Aller* + infinitive for the near future, and *je* takes *vais*. *Vas* belongs to *tu*.', pl: '*Aller* + bezokolicznik to bliska przyszłość, a *je* ma formę *vais*. *Vas* należy do *tu*.' } },
      { type: 'cloze', fr: 'Nous {allons} voyager.', en: "We're going to travel.", pl: 'Będziemy podróżować.', hint: 'aller',
        why: { en: '*Nous* takes *allons*. Only *nous* and *vous* keep the stem of the infinitive: *allons, allez*.', pl: '*Nous* ma formę *allons*. Tylko *nous* i *vous* zachowują temat bezokolicznika: *allons, allez*.' } },
      { type: 'cloze', fr: 'Ils {vont} acheter une maison.', en: "They're going to buy a house.", pl: 'Oni kupią dom.', hint: 'aller',
        why: { en: '*Ils* takes *vont*. It rhymes with *ont, sont, font*: the four irregular *ils* forms.', pl: '*Ils* ma formę *vont*. Rymuje się z *ont, sont, font*: to cztery nieregularne formy przy *ils*.' } },
      { type: 'cloze', fr: 'Tu {vas} aimer ce film.', en: "You're going to like this film.", pl: 'Spodoba ci się ten film.', hint: 'aller',
        why: { en: '*Tu* takes *vas* with an -s, *il* takes *va* without. They sound the same.', pl: '*Tu* ma *vas* z -s, *il* ma *va* bez niego. Brzmią tak samo.' } },
      { type: 'cloze', fr: "Je {viens} d'arriver.", en: "I've just arrived.", pl: 'Właśnie przyjechałam.', hint: 'venir de',
        why: { en: "*D'arriver* after the gap shows that it is *venir de*: something that has just happened. *Je vais arriver* would mean the opposite, that you are about to arrive.", pl: "*D'arriver* po luce zdradza *venir de*: coś właśnie się stało. *Je vais arriver* znaczyłoby coś odwrotnego: zaraz przyjadę." } },
      { type: 'mc', q: '"Je vais partir" means…', options: ["I'm going to leave", 'I left', "I've just left"], answer: "I'm going to leave",
        why: { en: "*Aller* + infinitive points forward. “I've just left” would be *Je viens de partir*, and “I left” *Je suis partie*.", pl: '*Aller* + bezokolicznik patrzy w przyszłość. „Właśnie wyjechałam” to *Je viens de partir*, a „wyjechałam” *Je suis partie*.' } },
      { type: 'type', en: "I'm going to eat.", pl: 'Zaraz zjem.', answer: 'je vais manger',
        why: { en: '*Je vais* + the infinitive *manger*. Polish uses one perfective verb, _zjem_; French needs both words.', pl: '*Je vais* + bezokolicznik *manger*. Po polsku wystarcza jeden czasownik dokonany, _zjem_; po francusku potrzebne są oba słowa.' } },
      { type: 'type', en: "We're going to see. (use on)", pl: 'Zobaczymy.', answer: 'on va voir',
        why: { en: '*On* means “we” in conversation, but its verb is in the *il* form: *on va*, not *on allons*.', pl: '*On* znaczy w rozmowie „my”, ale czasownik stoi w formie *il*: *on va*, a nie *on allons*.' } },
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
    how: [
      { en: 'Find the noun and its gender and number. The adjective copies them: masculine *petit*, feminine *petite*, plural *petits, petites*.', pl: 'Znajdź rzeczownik, jego rodzaj i liczbę. Przymiotnik je kopiuje: męski *petit*, żeński *petite*, mnoga *petits, petites*.' },
      { en: 'Make the feminine: add *-e*. If there is already an -e, nothing changes (*rouge*). *-eux* gives *-euse*, and a few double the consonant: *bon, bonne*.', pl: 'Utwórz formę żeńską: dodaj *-e*. Jeśli -e już jest, nic się nie zmienia (*rouge*). *-eux* daje *-euse*, a niektóre podwajają spółgłoskę: *bon, bonne*.' },
      { en: 'Place it after the noun. Only a short list goes in front: *beau, joli, jeune, vieux, nouveau, bon, mauvais, grand, petit, gros*.', pl: 'Postaw go po rzeczowniku. Przed nim stoi tylko krótka lista: *beau, joli, jeune, vieux, nouveau, bon, mauvais, grand, petit, gros*.' },
      { en: 'Before a masculine noun that begins with a vowel, three have a special form: *un bel homme, un nouvel ami, un vieil ami*.', pl: 'Przed męskim rzeczownikiem zaczynającym się samogłoską trzy mają osobną formę: *un bel homme, un nouvel ami, un vieil ami*.' },
    ],
    traps: [
      { no: 'une rouge voiture', yes: 'une voiture rouge', en: 'Colours always follow the noun, the other way round than in Polish.', pl: 'Kolory zawsze stoją po rzeczowniku, odwrotnie niż po polsku.' },
      { no: 'Elle est content.', yes: 'Elle est contente.', en: 'After *être* the adjective still agrees. Here you can hear it: the t of *contente* is pronounced.', pl: 'Po *être* przymiotnik też się zgadza. Tu to słychać: t w *contente* się wymawia.' },
      { no: 'un nouveau ami', yes: 'un nouvel ami', en: 'Two vowels would meet, so French borrows a form that ends in a consonant sound.', pl: 'Spotkałyby się dwie samogłoski, więc francuski sięga po formę zakończoną spółgłoską.' },
    ],
    exercises: [
      { type: 'mc', q: 'une robe ___ (green)', options: ['verte', 'vert', 'verts'], answer: 'verte',
        why: { en: '*Robe* is feminine, so *vert* adds an *-e*: *verte*. The e is silent, but it makes the t heard: [vɛʁt].', pl: '*Robe* jest żeńskie, więc *vert* dostaje *-e*: *verte*. Samo e jest nieme, ale dzięki niemu słychać t: [vɛʁt].' } },
      { type: 'mc', q: 'a red car', options: ['une voiture rouge', 'une rouge voiture'], answer: 'une voiture rouge',
        why: { en: 'Colours come after the noun. Polish _czerwony samochód_ has the opposite order, so translate from the noun: car, then red.', pl: 'Kolory stoją po rzeczowniku. Polskie _czerwony samochód_ ma odwrotny szyk, więc zacznij od rzeczownika: samochód, potem czerwony.' } },
      { type: 'mc', q: 'a small cat', options: ['un petit chat', 'un chat petit'], answer: 'un petit chat',
        why: { en: '*Petit* is about size, and size belongs to the short list that stands before the noun.', pl: '*Petit* mówi o rozmiarze, a rozmiar należy do krótkiej listy stojącej przed rzeczownikiem.' } },
      { type: 'mc', q: 'a new friend (m)', options: ['un nouvel ami', 'un nouveau ami', 'un ami nouvel'], answer: 'un nouvel ami',
        why: { en: '*Ami* is masculine and starts with a vowel, so *nouveau* becomes *nouvel*. It sounds just like the feminine *nouvelle*.', pl: '*Ami* jest męskie i zaczyna się samogłoską, więc *nouveau* zmienia się w *nouvel*. Brzmi tak samo jak żeńskie *nouvelle*.' } },
      { type: 'cloze', fr: 'Elle est très {contente}.', en: "She's very glad.", pl: 'Ona jest bardzo zadowolona.', hint: 'content',
        why: { en: 'The subject is *elle*, so the adjective is feminine: *content* + *-e*.', pl: 'Podmiotem jest *elle*, więc przymiotnik ma formę żeńską: *content* + *-e*.' } },
      { type: 'cloze', fr: "C'est une {belle} maison.", en: "It's a beautiful house.", pl: 'To piękny dom.', hint: 'beau',
        why: { en: '*Maison* is feminine, and the feminine of *beau* is irregular: *belle*. Beauty goes before the noun.', pl: '*Maison* jest żeńskie, a forma żeńska od *beau* jest nieregularna: *belle*. Uroda stoi przed rzeczownikiem.' } },
      { type: 'cloze', fr: 'Les chaussures sont {noires}.', en: 'The shoes are black.', pl: 'Buty są czarne.', hint: 'noir',
        why: { en: '*Chaussures* is feminine plural: *noir* + *-e* + *-s*. All forms sound the same, so it matters only in writing.', pl: '*Chaussures* to liczba mnoga, rodzaj żeński: *noir* + *-e* + *-s*. Wszystkie formy brzmią tak samo, więc widać to tylko w piśmie.' } },
      { type: 'cloze', fr: 'Ils sont très {heureux}.', en: "They're very happy.", pl: 'Są bardzo szczęśliwi.', hint: 'heureux',
        why: { en: '*Heureux* already ends in -x, so the masculine plural looks the same. Only the feminine changes: *heureuse, heureuses*.', pl: '*Heureux* kończy się już na -x, więc męska liczba mnoga wygląda tak samo. Zmienia się tylko żeńska: *heureuse, heureuses*.' } },
      { type: 'type', en: 'a French city', pl: 'francuskie miasto', answer: 'une ville française',
        why: { en: '*Ville* is feminine: *une*, and *français* + *-e*. Nationality follows the noun and is written with a small letter.', pl: '*Ville* jest żeńskie: *une* i *français* + *-e*. Narodowość stoi po rzeczowniku i pisze się ją małą literą.' } },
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
    how: [
      { en: 'Look at the thing that is owned, not at the owner. Is it masculine, feminine or plural?', pl: 'Spójrz na rzecz posiadaną, a nie na właściciela. Jest męska, żeńska czy w liczbie mnogiej?' },
      { en: 'Pick the row by the owner: *mon* (my), *ton* (your), *son* (his or her), *notre, votre, leur*.', pl: 'Wybierz wiersz według właściciela: *mon* (mój), *ton* (twój), *son* (jego lub jej), *notre, votre, leur*.' },
      { en: 'Pick the form by the thing: *mon livre, ma robe, mes livres*. *Notre, votre, leur* have one singular form and one plural: *nos, vos, leurs*.', pl: 'Wybierz formę według rzeczy: *mon livre, ma robe, mes livres*. *Notre, votre, leur* mają jedną formę pojedynczą i jedną mnogą: *nos, vos, leurs*.' },
      { en: 'Feminine but beginning with a vowel? Use *mon, ton, son*: *mon amie, son école*.', pl: 'Żeńskie, ale zaczyna się samogłoską? Użyj *mon, ton, son*: *mon amie, son école*.' },
    ],
    traps: [
      { no: 'Anna aime sa frère.', yes: 'Anna aime son frère.', en: '*Frère* is masculine, so *son*. That Anna is a woman plays no part.', pl: '*Frère* jest męskie, więc *son*. To, że Anna jest kobietą, nie ma znaczenia.' },
      { no: 'ma amie', yes: 'mon amie', en: 'Two vowels in a row are avoided. The friend is still a woman, as *amie* shows.', pl: 'Unika się dwóch samogłosek obok siebie. Przyjaciółka nadal jest kobietą, co widać po *amie*.' },
      { no: 'leur enfants', yes: 'leurs enfants', en: 'Several children: *leurs* with -s. *Leur enfant* is one child of theirs.', pl: 'Kilkoro dzieci: *leurs* z -s. *Leur enfant* to jedno ich dziecko.' },
    ],
    exercises: [
      { type: 'mc', q: '___ mère (my)', options: ['ma', 'mon', 'mes'], answer: 'ma',
        why: { en: '*Mère* is feminine and begins with a consonant: *ma*.', pl: '*Mère* jest żeńskie i zaczyna się spółgłoską: *ma*.' } },
      { type: 'mc', q: '___ parents (my)', options: ['mes', 'mon', 'ma'], answer: 'mes',
        why: { en: '*Parents* is plural, so *mes*, whatever the gender.', pl: '*Parents* to liczba mnoga, więc *mes*, bez względu na rodzaj.' } },
      { type: 'mc', q: 'Anna and her brother: Anna et ___ frère', options: ['son', 'sa'], answer: 'son',
        why: { en: '*Frère* is masculine, so *son*. Anna being a woman does not matter: *son frère* is both his brother and her brother.', pl: '*Frère* jest męskie, więc *son*. To, że Anna jest kobietą, nic nie zmienia: *son frère* to i jego, i jej brat.' } },
      { type: 'mc', q: 'Paul and his car: Paul et ___ voiture', options: ['sa', 'son'], answer: 'sa',
        why: { en: '*Voiture* is feminine, so *sa*, although Paul is a man.', pl: '*Voiture* jest żeńskie, więc *sa*, choć Paul jest mężczyzną.' } },
      { type: 'mc', q: '___ amie Julie (my)', options: ['mon', 'ma'], answer: 'mon',
        why: { en: '*Amie* is feminine but begins with a vowel, so *ma* gives way to *mon*. It is only about the sound.', pl: '*Amie* jest żeńskie, ale zaczyna się samogłoską, więc *ma* ustępuje *mon*. Chodzi wyłącznie o brzmienie.' } },
      { type: 'cloze', fr: "C'est {notre} maison.", en: "It's our house.", pl: 'To nasz dom.', hint: 'our',
        why: { en: 'One house that is ours: *notre*, the same for masculine and feminine. *Nos* is for several things: *nos maisons*.', pl: 'Jeden nasz dom: *notre*, tak samo dla obu rodzajów. *Nos* dotyczy kilku rzeczy: *nos maisons*.' } },
      { type: 'cloze', fr: 'Ce sont {leurs} enfants.', en: 'They are their children.', pl: 'To ich dzieci.', hint: 'their (plural)',
        why: { en: 'They own, and there are several children, so *leurs* with -s. The same sound without -s, *leur enfant*, is one child.', pl: 'Właścicielami są oni, a dzieci jest kilkoro, więc *leurs* z -s. *Leur enfant* bez -s to jedno dziecko.' } },
      { type: 'cloze', fr: 'Tu as {ton} passeport ?', en: 'Do you have your passport?', pl: 'Masz swój paszport?', hint: 'your (tu)',
        why: { en: 'The person is *tu*, and *passeport* is masculine: *ton*. Polish _swój_ becomes the word for the person: *mon, ton, son*.', pl: 'Mowa o *tu*, a *passeport* jest męskie: *ton*. Polskie _swój_ zamienia się na słowo danej osoby: *mon, ton, son*.' } },
      { type: 'type', en: 'my family', pl: 'moja rodzina', answer: 'ma famille',
        why: { en: '*Famille* is feminine and begins with a consonant: *ma famille*.', pl: '*Famille* jest żeńskie i zaczyna się spółgłoską: *ma famille*.' } },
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
    how: [
      { en: "Ask if it is an unmeasured amount of something. Then it needs a partitive: masculine *du*, feminine *de la*, before a vowel *de l'*, plural *des*.", pl: "Zapytaj, czy to nieokreślona ilość czegoś. Wtedy potrzebny jest rodzajnik cząstkowy: męski *du*, żeński *de la*, przed samogłoską *de l'*, mnoga *des*." },
      { en: 'Is the verb *aimer, adorer, préférer, détester*? Then you mean the thing in general: *le, la, les*.', pl: 'Czasownik to *aimer, adorer, préférer, détester*? Wtedy mówisz o rzeczy w ogóle: *le, la, les*.' },
      { en: 'Is there a negative or a word of quantity (*beaucoup, un peu, trop, un kilo, un verre*)? Then only *de* is left.', pl: 'Jest przeczenie albo słowo ilości (*beaucoup, un peu, trop, un kilo, un verre*)? Wtedy zostaje samo *de*.' },
    ],
    traps: [
      { no: 'beaucoup des gens', yes: 'beaucoup de gens', en: 'After a quantity there is no article, just *de*: *trop de travail, un peu de lait*.', pl: 'Po słowie ilości nie ma rodzajnika, jest samo *de*: *trop de travail, un peu de lait*.' },
      { no: 'Je bois le café tous les matins.', yes: 'Je bois du café tous les matins.', en: "You drink some coffee, not all the coffee there is. *Le café* fits *J'aime le café*.", pl: "Pijesz trochę kawy, a nie całą kawę świata. *Le café* pasuje do *J'aime le café*." },
      { no: 'Je mange de le pain.', yes: 'Je mange du pain.', en: "*De + le* always melts into *du*. *De la* and *de l'* stay apart.", pl: "*De + le* zawsze zlewa się w *du*. *De la* i *de l'* zostają osobno." },
    ],
    exercises: [
      { type: 'mc', q: 'Je bois ___ eau.', options: ["de l'", 'du', 'de la'], answer: "de l'",
        why: { en: "Some water, and *eau* begins with a vowel: *de l'*, for either gender.", pl: "Trochę wody, a *eau* zaczyna się samogłoską: *de l'*, bez względu na rodzaj." } },
      { type: 'mc', q: 'Je mange ___ pain.', options: ['du', 'de la', 'des'], answer: 'du',
        why: { en: '*Pain* is masculine: *de + le* melts into *du*. It is Polish _zjeść chleba_, not _zjeść chleb_.', pl: '*Pain* jest męskie: *de + le* zlewa się w *du*. To polskie _zjeść chleba_, a nie _zjeść chleb_.' } },
      { type: 'mc', q: 'Tu veux ___ soupe ?', options: ['de la', 'du', 'le'], answer: 'de la',
        why: { en: '*Soupe* is feminine, and you offer some of it: *de la*. *La soupe* would be one particular soup.', pl: '*Soupe* jest żeńskie i proponujesz trochę: *de la*. *La soupe* to byłaby konkretna zupa.' } },
      { type: 'mc', q: "J'aime ___ fromage. (in general)", options: ['le', 'du'], answer: 'le',
        why: { en: '*Aimer* speaks of cheese in general, so *le*. With *manger* it would be *du fromage*.', pl: '*Aimer* mówi o serze w ogóle, więc *le*. Przy *manger* byłoby *du fromage*.' } },
      { type: 'mc', q: 'Je ne mange pas ___ viande.', options: ['de', 'de la', 'la'], answer: 'de',
        why: { en: 'After *pas* the partitive shrinks to *de*: *de la viande* becomes *pas de viande*, like _jem mięso_, _nie jem mięsa_.', pl: 'Po *pas* rodzajnik cząstkowy kurczy się do *de*: *de la viande* daje *pas de viande*, jak _jem mięso_, _nie jem mięsa_.' } },
      { type: 'mc', q: 'un kilo ___ pommes', options: ['de', 'des', 'du'], answer: 'de',
        why: { en: 'A measure is followed by plain *de*: *un kilo de, une bouteille de, un verre de*. *Des* would add an article that does not belong.', pl: 'Po mierze stoi samo *de*: *un kilo de, une bouteille de, un verre de*. *Des* dodałoby niepotrzebny rodzajnik.' } },
      { type: 'cloze', fr: 'Il y a beaucoup {de} gens.', en: 'There are lots of people.', pl: 'Jest dużo ludzi.', hint: 'after beaucoup',
        why: { en: '*Beaucoup* always takes *de*, never *des*, even before a plural.', pl: '*Beaucoup* zawsze łączy się z *de*, nigdy z *des*, nawet w liczbie mnogiej.' } },
      { type: 'cloze', fr: 'Je voudrais {du} thé.', en: "I'd like some tea.", pl: 'Poproszę herbaty.', hint: 'some (m)',
        why: { en: 'You would like some tea: *thé* is masculine, so *du*. *Le thé* would be the tea both of you know about.', pl: 'Chcesz trochę herbaty: *thé* jest męskie, więc *du*. *Le thé* to byłaby konkretna, znana wam herbata.' } },
      { type: 'type', en: "I'm drinking (some) coffee.", pl: 'Piję kawę.', answer: 'je bois du café',
        why: { en: '*Boire* + some of a masculine noun: *du café*. Polish and English leave “some” out, French does not.', pl: '*Boire* + trochę czegoś męskiego: *du café*. Polski i angielski pomijają „trochę”, francuski nie.' } },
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
    how: [
      { en: "Take *avoir* in the present for your subject: *j'ai, tu as, il a, nous avons, vous avez, ils ont*.", pl: "Weź *avoir* w czasie teraźniejszym dla swojego podmiotu: *j'ai, tu as, il a, nous avons, vous avez, ils ont*." },
      { en: 'Make the participle: *-er* gives *-é*, *-ir* gives *-i*, *-re* gives *-u*. Look out for the irregular ones: *fait, pris, vu, bu, lu, eu, été*.', pl: 'Utwórz imiesłów: *-er* daje *-é*, *-ir* daje *-i*, *-re* daje *-u*. Uważaj na nieregularne: *fait, pris, vu, bu, lu, eu, été*.' },
      { en: "In the negative, *ne… pas* goes around *avoir*, and the participle stays outside: *je n'ai pas mangé*.", pl: "W przeczeniu *ne… pas* obejmuje *avoir*, a imiesłów zostaje na zewnątrz: *je n'ai pas mangé*." },
    ],
    traps: [
      { no: "J'ai manger.", yes: "J'ai mangé.", en: "Both sound the same. Test: replace it with *vendre / vendu*. You would say *j'ai vendu*, so you need the participle.", pl: "Oba brzmią tak samo. Test: podstaw *vendre / vendu*. Powiesz *j'ai vendu*, więc potrzebny jest imiesłów." },
      { no: "J'ai prendu le train.", yes: "J'ai pris le train.", en: '*Prendre, apprendre, comprendre* have *pris, appris, compris*.', pl: '*Prendre, apprendre, comprendre* mają *pris, appris, compris*.' },
      { no: "Je n'ai compris pas.", yes: "Je n'ai pas compris.", en: '*Pas* stands right after the auxiliary, before the participle.', pl: '*Pas* stoi zaraz po czasowniku posiłkowym, przed imiesłowem.' },
    ],
    exercises: [
      { type: 'cloze', fr: "Hier, j'{ai acheté} une robe.", en: 'Yesterday I bought a dress.', pl: 'Wczoraj kupiłam sukienkę.', hint: 'acheter',
        why: { en: "*J'ai* + the participle of *acheter*: *-er* becomes *-é*. One finished purchase, _kupiłam_.", pl: "*J'ai* + imiesłów od *acheter*: *-er* zmienia się w *-é*. Jeden zakończony zakup: _kupiłam_." } },
      { type: 'cloze', fr: 'Nous {avons fini} le travail.', en: "We've finished the work.", pl: 'Skończyliśmy pracę.', hint: 'finir',
        why: { en: '*Nous avons* + *fini*: verbs in *-ir* just lose the r.', pl: '*Nous avons* + *fini*: czasowniki na *-ir* po prostu tracą r.' } },
      { type: 'cloze', fr: 'Tu {as vu} ce film ?', en: 'Have you seen this film?', pl: 'Widziałeś ten film?', hint: 'voir',
        why: { en: '*Tu as* + *vu*, the irregular participle of *voir*. Many verbs in -oir end in -u: *vu, pu, voulu, su*.', pl: '*Tu as* + *vu*, nieregularny imiesłów od *voir*. Wiele czasowników na -oir kończy się na -u: *vu, pu, voulu, su*.' } },
      { type: 'cloze', fr: 'Ils {ont pris} le train.', en: 'They took the train.', pl: 'Pojechali pociągiem.', hint: 'prendre',
        why: { en: '*Ils ont* + *pris*, the irregular participle of *prendre*. Not *prendu*, although *attendre* does give *attendu*.', pl: '*Ils ont* + *pris*, nieregularny imiesłów od *prendre*. Nie *prendu*, choć *attendre* daje *attendu*.' } },
      { type: 'cloze', fr: 'Elle {a fait} un gâteau.', en: 'She made a cake.', pl: 'Upiekła ciasto.', hint: 'faire',
        why: { en: '*Elle a* + *fait*. The participle looks just like *il fait*. With *avoir* it does not agree with *elle*.', pl: '*Elle a* + *fait*. Imiesłów wygląda jak *il fait*. Przy *avoir* nie zgadza się z *elle*.' } },
      { type: 'mc', q: 'Past participle of "boire"', options: ['bu', 'bois', 'buvé'], answer: 'bu',
        why: { en: '*Boire* has the short participle *bu*, like *lire, lu* and *voir, vu*. *Bois* is the present: *je bois*.', pl: '*Boire* ma krótki imiesłów *bu*, jak *lire, lu* i *voir, vu*. *Bois* to czas teraźniejszy: *je bois*.' } },
      { type: 'mc', q: 'Yesterday I ate a pizza.', options: ["Hier, j'ai mangé une pizza.", 'Hier, je mange une pizza.', "Hier, j'ai manger une pizza."], answer: "Hier, j'ai mangé une pizza.",
        why: { en: '*Hier* asks for a past tense, so *je mange* is out. After *ai* you need the participle *mangé*, not the infinitive *manger*.', pl: '*Hier* wymaga czasu przeszłego, więc *je mange* odpada. Po *ai* musi stać imiesłów *mangé*, a nie bezokolicznik *manger*.' } },
      { type: 'type', en: "I didn't understand.", pl: 'Nie zrozumiałam.', answer: "je n'ai pas compris",
        why: { en: '*Ne… pas* wraps around *ai*, then comes the participle *compris*. *Comprendre* follows *prendre*: *pris, compris*.', pl: '*Ne… pas* obejmuje *ai*, a potem stoi imiesłów *compris*. *Comprendre* idzie za *prendre*: *pris, compris*.' } },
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
    how: [
      { en: 'Ask whether the verb is on the list. Mostly coming, going, staying, being born, dying: *aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir* and their relatives. Plus every reflexive verb.', pl: 'Sprawdź, czy czasownik jest na liście. Głównie przychodzenie, odchodzenie, zostawanie, narodziny i śmierć: *aller, venir, arriver, partir, entrer, sortir, monter, descendre, rester, tomber, naître, mourir* i pochodne. Do tego wszystkie zwrotne.' },
      { en: 'If it is, use *être* in the present: *je suis, tu es, elle est…* If not, use *avoir*.', pl: 'Jeśli tak, użyj *être* w czasie teraźniejszym: *je suis, tu es, elle est…* Jeśli nie, *avoir*.' },
      { en: 'With *être*, let the participle agree with the subject: feminine *-e*, plural *-s*, feminine plural *-es*.', pl: 'Przy *être* uzgodnij imiesłów z podmiotem: żeński *-e*, liczba mnoga *-s*, żeńska mnoga *-es*.' },
    ],
    traps: [
      { no: "J'ai allé au cinéma.", yes: 'Je suis allée au cinéma.', en: '*Aller* always takes *être*. A woman adds -e: *allée*.', pl: '*Aller* zawsze łączy się z *être*. Kobieta dodaje -e: *allée*.' },
      { no: 'Elle est mangé.', yes: 'Elle a mangé.', en: 'Most verbs take *avoir*, also with *elle*, and then there is no agreement.', pl: 'Większość czasowników ma *avoir*, także przy *elle*, i wtedy nie ma uzgodnienia.' },
      { no: 'Je suis sortie la poubelle.', yes: "J'ai sorti la poubelle.", en: 'When *sortir, monter, descendre* or *rentrer* have a direct object, they switch to *avoir*: you take something out.', pl: 'Gdy *sortir, monter, descendre* lub *rentrer* mają dopełnienie bliższe, przechodzą na *avoir*: coś się wynosi.' },
      { no: 'Ils sont parti.', yes: 'Ils sont partis.', en: 'Several people, so -s. You cannot hear it, but you have to write it.', pl: 'Kilka osób, więc -s. Nie słychać go, ale trzeba je napisać.' },
    ],
    exercises: [
      { type: 'mc', q: 'Elle ___ allée au cinéma.', options: ['est', 'a'], answer: 'est',
        why: { en: '*Aller* is a verb of movement on the *être* list, and the ending of *allée* shows the agreement that only *être* brings.', pl: '*Aller* to czasownik ruchu z listy *être*, a końcówka *allée* zdradza uzgodnienie, które pojawia się właśnie przy *être*.' } },
      { type: 'mc', q: 'Nous ___ mangé.', options: ['avons', 'sommes'], answer: 'avons',
        why: { en: '*Manger* is not a verb of movement, so it takes *avoir*: *nous avons mangé*.', pl: '*Manger* nie jest czasownikiem ruchu, więc łączy się z *avoir*: *nous avons mangé*.' } },
      { type: 'mc', q: 'Which verb takes être?', options: ['tomber', 'manger', 'voir'], answer: 'tomber',
        why: { en: '*Tomber* is on the *être* list: *je suis tombée*. *Manger* and *voir* take *avoir*.', pl: '*Tomber* jest na liście *être*: *je suis tombée*. *Manger* i *voir* mają *avoir*.' } },
      { type: 'cloze', fr: 'Elle est {allée} à Paris.', en: 'She went to Paris.', pl: 'Pojechała do Paryża.', hint: 'aller (she)',
        why: { en: 'With *être* the participle agrees with *elle*: *allé* + *-e*. It is the Polish difference between _poszedł_ and _poszła_.', pl: 'Przy *être* imiesłów zgadza się z *elle*: *allé* + *-e*. To polska różnica między _poszedł_ a _poszła_.' } },
      { type: 'cloze', fr: 'Ils sont {partis} hier.', en: 'They left yesterday.', pl: 'Wyjechali wczoraj.', hint: 'partir (they, m)',
        why: { en: '*Ils* is masculine plural: *parti* + *-s*. For a group of women: *elles sont parties*.', pl: '*Ils* to liczba mnoga męska: *parti* + *-s*. O samych kobietach: *elles sont parties*.' } },
      { type: 'cloze', fr: 'Je suis {née} en Pologne.', en: 'I was born in Poland. (woman)', pl: 'Urodziłam się w Polsce.', hint: 'naître (I, f)',
        why: { en: 'The participle of *naître* is *né*. A woman is speaking, so *née*.', pl: 'Imiesłów od *naître* to *né*. Mówi kobieta, więc *née*.' } },
      { type: 'cloze', fr: 'Tu es {venu} seul ?', en: 'Did you come alone? (to a man)', pl: 'Przyszedłeś sam?', hint: 'venir (you, m)',
        why: { en: 'The participle of *venir* is *venu*. You are talking to a man, so nothing is added. To a woman: *Tu es venue seule ?*', pl: 'Imiesłów od *venir* to *venu*. Mówisz do mężczyzny, więc nic się nie dodaje. Do kobiety: *Tu es venue seule ?*' } },
      { type: 'type', en: 'She went to the beach.', pl: 'Poszła na plażę.', answer: 'elle est allée à la plage',
        why: { en: '*Aller* takes *être*, and *elle* adds -e: *est allée*. “To the beach” is *à la plage*.', pl: '*Aller* ma *être*, a *elle* dodaje -e: *est allée*. „Na plażę” to *à la plage*.' } },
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
    how: [
      { en: 'Say it in Polish and look at the verb. _Robiłam, czytałam, mieszkałam_: imparfait. _Zrobiłam, przeczytałam, zamieszkałam_: passé composé.', pl: 'Powiedz to po polsku i spójrz na czasownik. _Robiłam, czytałam, mieszkałam_: imparfait. _Zrobiłam, przeczytałam, zamieszkałam_: passé composé.' },
      { en: "Check for a closed length of time: *pendant deux ans, jusqu'à minuit, trois fois*. Then it is passé composé, even if Polish uses an imperfective verb.", pl: "Sprawdź, czy jest zamknięty odcinek czasu: *pendant deux ans, jusqu'à minuit, trois fois*. Wtedy passé composé, nawet jeśli po polsku czasownik jest niedokonany." },
      { en: "Build the imparfait from the *nous* form: *nous faisons*, drop *-ons*, add *-ais, -ais, -ait, -ions, -iez, -aient*. Only *être* differs: *j'étais*.", pl: "Zbuduj imparfait od formy *nous*: *nous faisons*, odetnij *-ons*, dodaj *-ais, -ais, -ait, -ions, -iez, -aient*. Inaczej ma tylko *être*: *j'étais*." },
    ],
    traps: [
      { no: "J'habitais à Paris pendant deux ans.", yes: "J'ai habité à Paris pendant deux ans.", en: 'The two years are over and counted, so the period is closed, although Polish says _mieszkałam_.', pl: 'Dwa lata minęły i są policzone, więc okres jest zamknięty, choć po polsku mówimy _mieszkałam_.' },
      { no: "Quand j'ai été petite…", yes: "Quand j'étais petite…", en: 'Being little was a background, not an event with a beginning and an end.', pl: 'Bycie małą to tło, a nie zdarzenie z początkiem i końcem.' },
      { no: 'Je lisais quand le téléphone sonnait.', yes: 'Je lisais quand le téléphone a sonné.', en: 'Reading was going on, the ringing broke in: one background, one event.', pl: 'Czytanie trwało, dzwonek je przerwał: jedno tło, jedno zdarzenie.' },
    ],
    exercises: [
      { type: 'mc', q: 'Quand j\'étais petite, je ___ au parc tous les jours.', options: ['jouais', 'ai joué'], answer: 'jouais',
        why: { en: '*Tous les jours* marks a habit: _bawiłam się_, imperfective. So imparfait: *je jouais*.', pl: '*Tous les jours* oznacza zwyczaj: _bawiłam się_, niedokonany. Więc imparfait: *je jouais*.' } },
      { type: 'mc', q: "Hier, j'___ une lettre à ma mère. (once, finished)", options: ['ai écrit', 'écrivais'], answer: 'ai écrit',
        why: { en: "One letter, written and finished: _napisałam_. So passé composé. *J'écrivais* would mean you were in the middle of writing.", pl: "Jeden list, napisany do końca: _napisałam_. Więc passé composé. *J'écrivais* znaczyłoby, że byłaś w trakcie pisania." } },
      { type: 'mc', q: 'Il ___ beau, alors on est sortis. (background)', options: ['faisait', 'a fait'], answer: 'faisait',
        why: { en: 'The weather sets the scene, _było ładnie_, and *on est sortis* is what happened. Scene in the imparfait, event in the passé composé.', pl: 'Pogoda to sceneria, _było ładnie_, a *on est sortis* to zdarzenie. Sceneria w imparfait, zdarzenie w passé composé.' } },
      { type: 'mc', q: 'Czytałam… (imperfective, ongoing)', options: ['je lisais', "j'ai lu"], answer: 'je lisais',
        why: { en: '_Czytałam_ is imperfective: the action is shown while it goes on. That is the imparfait.', pl: '_Czytałam_ jest niedokonane: pokazuje czynność w toku. To właśnie imparfait.' } },
      { type: 'mc', q: 'Przeczytałam… (perfective, done)', options: ["j'ai lu", 'je lisais'], answer: "j'ai lu",
        why: { en: '_Przeczytałam_ is perfective: done to the end. That is the passé composé.', pl: '_Przeczytałam_ jest dokonane: zrobione do końca. To właśnie passé composé.' } },
      { type: 'cloze', fr: "Quand j'{étais} petit, j'habitais à Lyon.", en: 'When I was little, I lived in Lyon.', pl: 'Kiedy byłem mały, mieszkałem w Lyonie.', hint: 'être, imparfait',
        why: { en: 'Being little is a state in the background. *Être* has its own stem here: *ét-* + *-ais*.', pl: 'Bycie małym to stan w tle. *Être* ma tu własny temat: *ét-* + *-ais*.' } },
      { type: 'cloze', fr: 'Nous {regardions} la télé quand tu as appelé.', en: 'We were watching TV when you called.', pl: 'Oglądaliśmy telewizję, kiedy zadzwoniłeś.', hint: 'regarder, imparfait',
        why: { en: 'You were in the middle of watching when the call came. *Nous regardons* gives *regard-*, plus *-ions*.', pl: 'Byliście w trakcie oglądania, kiedy zadzwonił telefon. *Nous regardons* daje *regard-*, do tego *-ions*.' } },
      { type: 'cloze', fr: 'Avant, je {travaillais} à Paris.', en: 'I used to work in Paris.', pl: 'Kiedyś pracowałam w Paryżu.', hint: 'travailler, imparfait',
        why: { en: '*Avant* and “used to” point to a habit that no longer holds: *travaill-* + *-ais*.', pl: '*Avant* wskazuje na dawny zwyczaj, _pracowałam_: *travaill-* + *-ais*.' } },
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
    how: [
      { en: 'Match the pronoun to the subject: *je me, tu te, il se, nous nous, vous vous, ils se*. Polish has one _się_, French has five words.', pl: 'Dopasuj zaimek do podmiotu: *je me, tu te, il se, nous nous, vous vous, ils se*. Polski ma jedno _się_, francuski pięć słów.' },
      { en: "Put it right before the verb. Before a vowel or silent h, it shrinks: *je m'appelle, tu t'habilles, elle s'appelle*.", pl: "Postaw go tuż przed czasownikiem. Przed samogłoską i niemym h się skraca: *je m'appelle, tu t'habilles, elle s'appelle*." },
      { en: "In the past, use *être* and let the participle agree: *elle s'est levée*.", pl: "W czasie przeszłym użyj *être* i uzgodnij imiesłów: *elle s'est levée*." },
      { en: 'In the negative, *ne* comes before the pronoun: *je ne me lève pas, je ne me suis pas levée*.', pl: 'W przeczeniu *ne* stoi przed zaimkiem: *je ne me lève pas, je ne me suis pas levée*.' },
    ],
    traps: [
      { no: 'Je se lève.', yes: 'Je me lève.', en: '*Se* is only for *il, elle, on, ils, elles*. Polish _się_ hides this.', pl: '*Se* jest tylko dla *il, elle, on, ils, elles*. Polskie _się_ to ukrywa.' },
      { no: "Je m'ai levée.", yes: 'Je me suis levée.', en: 'Every reflexive verb takes *être* in the past.', pl: 'Każdy czasownik zwrotny ma w czasie przeszłym *être*.' },
      { no: "Je m'apprends le français.", yes: "J'apprends le français.", en: '_Uczyć się_ has _się_, *apprendre* does not. Learn which verbs match.', pl: '_Uczyć się_ ma _się_, a *apprendre* nie. Zapamiętaj, które czasowniki się pokrywają.' },
    ],
    exercises: [
      { type: 'cloze', fr: 'Je {me} lève à sept heures.', en: 'I get up at seven.', pl: 'Wstaję o siódmej.', hint: 'je → ?',
        why: { en: 'The subject is *je*, so the pronoun is *me*. *Se lever* is only the dictionary form.', pl: 'Podmiotem jest *je*, więc zaimek to *me*. *Se lever* to tylko forma słownikowa.' } },
      { type: 'cloze', fr: 'Tu {te} couches tard.', en: 'You go to bed late.', pl: 'Kładziesz się późno.', hint: 'tu → ?',
        why: { en: 'The subject is *tu*, so *te*. The verb has its *-es* as well: *tu te couches*.', pl: 'Podmiotem jest *tu*, więc *te*. Czasownik też ma swoje *-es*: *tu te couches*.' } },
      { type: 'cloze', fr: 'Elle {se} réveille.', en: 'She wakes up.', pl: 'Ona się budzi.', hint: 'elle → ?',
        why: { en: 'The subject is *elle*, so *se*. It is the same for *il, on, ils, elles*.', pl: 'Podmiotem jest *elle*, więc *se*. Tak samo dla *il, on, ils, elles*.' } },
      { type: 'mc', q: 'Comment ___ appelles-tu ?', options: ["t'", 'te', 'se'], answer: "t'",
        why: { en: "*Tu* needs *te*, and before the a of *appelles* it shrinks to *t'*.", pl: "*Tu* wymaga *te*, a przed a w *appelles* skraca się ono do *t'*." } },
      { type: 'mc', q: 'Which Polish "się" verb is NOT reflexive in French?', options: ['uczyć się', 'myć się', 'nazywać się'], answer: 'uczyć się',
        why: { en: "_Uczyć się_ is plain *apprendre*. The other two match: *se laver, s'appeler*.", pl: "_Uczyć się_ to po prostu *apprendre*. Dwa pozostałe się pokrywają: *se laver, s'appeler*." } },
      { type: 'cloze', fr: 'Je me suis {levée} tôt.', en: 'I got up early. (woman)', pl: 'Wstałam wcześnie.', hint: 'se lever, past (f)',
        why: { en: 'In the past, reflexive verbs take *être*, and the participle agrees. A woman is speaking: *levée*.', pl: 'W czasie przeszłym czasowniki zwrotne mają *être*, a imiesłów się zgadza. Mówi kobieta: *levée*.' } },
      { type: 'type', en: 'I wake up at six.', pl: 'Budzę się o szóstej.', answer: 'je me réveille à six heures / je me réveille à 6 heures / je me réveille à 6h',
        why: { en: '_Budzić się_ is *se réveiller*: with *je* it is *je me réveille*. The hour takes *à*, and *heures* is not left out.', pl: '_Budzić się_ to *se réveiller*: przy *je* mamy *je me réveille*. Godzina ma *à*, a słowa *heures* się nie pomija.' } },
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
    how: [
      { en: 'Ask the Polish case question. _Kogo? co?_ (biernik) needs a direct pronoun: *me, te, le, la, nous, vous, les*. _Komu?_ (celownik) needs an indirect one: *me, te, lui, nous, vous, leur*.', pl: 'Zadaj pytanie o przypadek. _Kogo? co?_ (biernik) to zaimek bliższy: *me, te, le, la, nous, vous, les*. _Komu?_ (celownik) to dalszy: *me, te, lui, nous, vous, leur*.' },
      { en: 'Check the French verb, because it decides. If it takes *à* before a person (*parler à, téléphoner à, demander à, répondre à*), use *lui, leur*.', pl: 'Sprawdź czasownik francuski, bo to on decyduje. Jeśli przed osobą ma *à* (*parler à, téléphoner à, demander à, répondre à*), użyj *lui, leur*.' },
      { en: 'Put the pronoun right before the verb it belongs to: *je le vois*, and with an infinitive *je vais le voir*.', pl: 'Postaw zaimek tuż przed czasownikiem, do którego należy: *je le vois*, a przy bezokoliczniku *je vais le voir*.' },
      { en: "Before a vowel, shorten *me, te, le, la* to *m', t', l'*. *Lui* and *leur* never change.", pl: "Przed samogłoską skróć *me, te, le, la* do *m', t', l'*. *Lui* i *leur* się nie zmieniają." },
    ],
    traps: [
      { no: 'Je vois le.', yes: 'Je le vois.', en: 'Polish _widzę go_ puts the pronoun last, French puts it before the verb.', pl: 'Po polsku _widzę go_ kończy się zaimkiem, po francusku zaimek stoi przed czasownikiem.' },
      { no: 'Je la téléphone.', yes: 'Je lui téléphone.', en: 'You telephone *à* somebody, so the person is indirect.', pl: 'Mówi się *téléphoner à* ktoś, więc osoba jest dopełnieniem dalszym.' },
      { no: "J'aide lui.", yes: "Je l'aide.", en: '_Pomagam mu_ is celownik, but *aider* takes a direct object. The French verb wins.', pl: '_Pomagam mu_ to celownik, ale *aider* ma dopełnienie bliższe. Rozstrzyga francuski czasownik.' },
    ],
    exercises: [
      { type: 'mc', q: 'I love you.', options: ["Je t'aime.", "J'aime te.", "J'aime toi."], answer: "Je t'aime.",
        why: { en: 'The pronoun stands before the verb, and *te* shrinks before *aime*. *Toi* is used only after a preposition or alone: *avec toi*.', pl: 'Zaimek stoi przed czasownikiem, a *te* skraca się przed *aime*. *Toi* pojawia się po przyimku albo samodzielnie: *avec toi*.' } },
      { type: 'mc', q: 'Le livre ? Je ___ lis.', options: ['le', 'la', 'lui'], answer: 'le',
        why: { en: 'You read what? The book: a direct object, masculine, so *le*.', pl: 'Czytasz co? Książkę: dopełnienie bliższe, a *livre* jest męskie, więc *le*.' } },
      { type: 'mc', q: 'La robe ? Je ___ prends.', options: ['la', 'le', 'lui'], answer: 'la',
        why: { en: "You take what? The dress: direct and feminine, so *la*. Before a vowel it would shrink: *Je l'achète*.", pl: "Bierzesz co? Sukienkę: dopełnienie bliższe, żeńskie, więc *la*. Przed samogłoską by się skróciło: *Je l'achète*." } },
      { type: 'mc', q: 'Marie ? Je ___ téléphone. (téléphoner à)', options: ['lui', 'la', 'le'], answer: 'lui',
        why: { en: '*Téléphoner à* someone: the person is indirect, so *lui*, for a man or a woman. _Dzwonię do niej_.', pl: '*Téléphoner à* ktoś: osoba jest dopełnieniem dalszym, więc *lui*, i o kobiecie, i o mężczyźnie.' } },
      { type: 'mc', q: 'Mes parents ? Je ___ parle souvent. (parler à)', options: ['leur', 'les', 'lui'], answer: 'leur',
        why: { en: '*Parler à* + several people: *leur*, Polish _im_. *Les* would be direct, _ich_.', pl: '*Parler à* + kilka osób: *leur*, czyli _im_. *Les* to dopełnienie bliższe, _ich_.' } },
      { type: 'mc', q: "Je ne ___ vois pas. (her)", options: ['la', 'lui'], answer: 'la',
        why: { en: '*Voir* takes a direct object: _nie widzę jej_. A woman, so *la*. *Lui* would need a verb with *à*.', pl: '*Voir* ma dopełnienie bliższe: _nie widzę jej_. Kobieta, więc *la*. *Lui* wymagałoby czasownika z *à*.' } },
      { type: 'cloze', fr: 'Tu {me} manques.', en: 'I miss you.', pl: 'Tęsknię za tobą.', hint: 'me',
        why: { en: 'French turns it round: you are missing to me, just like _brakuje mi ciebie_. So *tu* is the subject and *me* is the one who misses.', pl: 'Francuski mówi tak jak polskie _brakuje mi ciebie_: *tu* jest podmiotem, a *me* to osoba, która tęskni.' } },
      { type: 'type', en: 'I know him.', pl: 'Znam go.', answer: 'je le connais',
        why: { en: '*Connaître* takes a direct object, masculine: *le*, in front of the verb. For people use *connaître*, not *savoir*.', pl: '*Connaître* ma dopełnienie bliższe, tu męskie: *le*, przed czasownikiem. O ludziach mówi się *connaître*, nie *savoir*.' } },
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
    how: [
      { en: 'Is it a city? Then *à*, with no article: *à Lyon, à Varsovie*.', pl: 'To miasto? Wtedy *à*, bez rodzajnika: *à Lyon, à Varsovie*.' },
      { en: 'Is it a country? Look at the last letter. Ending in *-e* it is feminine and takes *en*: *en France, en Pologne, en Italie*. So does any country beginning with a vowel: *en Iran*.', pl: 'To kraj? Spójrz na ostatnią literę. Zakończony na *-e* jest żeński i ma *en*: *en France, en Pologne, en Italie*. Tak samo każdy kraj na samogłoskę: *en Iran*.' },
      { en: 'Other countries are masculine and take *au*: *au Canada, au Japon, au Portugal*. Plurals take *aux*: *aux États-Unis, aux Pays-Bas*.', pl: 'Pozostałe kraje są męskie i mają *au*: *au Canada, au Japon, au Portugal*. Liczba mnoga ma *aux*: *aux États-Unis, aux Pays-Bas*.' },
      { en: 'For “from”, swap: *à* gives *de*, *en* gives *de*, *au* gives *du*, *aux* gives *des*.', pl: 'Przy „z” zamień: *à* daje *de*, *en* daje *de*, *au* daje *du*, *aux* daje *des*.' },
    ],
    traps: [
      { no: "J'habite en Paris.", yes: "J'habite à Paris.", en: '*En* is for countries and regions, cities always take *à*.', pl: '*En* jest dla krajów i regionów, miasta zawsze mają *à*.' },
      { no: 'Je vais à la Pologne.', yes: 'Je vais en Pologne.', en: 'Feminine countries lose their article after *en*.', pl: 'Kraje żeńskie tracą po *en* rodzajnik.' },
      { no: 'Je vais en Mexique.', yes: 'Je vais au Mexique.', en: '*Le Mexique* ends in -e but is masculine, one of a few exceptions, with *le Cambodge*.', pl: '*Le Mexique* kończy się na -e, ale jest męski. To jeden z nielicznych wyjątków, obok *le Cambodge*.' },
    ],
    exercises: [
      { type: 'mc', q: "J'habite ___ Paris.", options: ['à', 'en', 'au'], answer: 'à',
        why: { en: 'A city, so *à*. It is the same for being there and going there.', pl: 'Miasto, więc *à*. Tak samo, gdy się tam jest i gdy się tam jedzie.' } },
      { type: 'mc', q: 'Je vais ___ Pologne.', options: ['en', 'au', 'à'], answer: 'en',
        why: { en: '*La Pologne* ends in -e and is feminine: *en*. The article disappears.', pl: '*La Pologne* kończy się na -e i jest żeńska: *en*. Rodzajnik znika.' } },
      { type: 'mc', q: 'Il travaille ___ Canada.', options: ['au', 'en', 'à'], answer: 'au',
        why: { en: '*Le Canada* is masculine: *à + le* melts into *au*.', pl: '*Le Canada* jest męskie: *à + le* zlewa się w *au*.' } },
      { type: 'mc', q: 'Ils vivent ___ États-Unis.', options: ['aux', 'au', 'en'], answer: 'aux',
        why: { en: '*Les États-Unis* is plural: *à + les* melts into *aux*.', pl: '*Les États-Unis* to liczba mnoga: *à + les* zlewa się w *aux*.' } },
      { type: 'mc', q: 'Je viens ___ Pologne.', options: ['de', 'du', 'en'], answer: 'de',
        why: { en: 'From a feminine country: plain *de*, no article. *Du* is for masculine ones: *du Canada*. *En* would say where, not from where.', pl: 'Z kraju żeńskiego: samo *de*, bez rodzajnika. *Du* jest dla męskich: *du Canada*. *En* mówi gdzie, a nie skąd.' } },
      { type: 'mc', q: '"en France" means…', options: ['in France and to France', 'only "in France"', 'only "to France"'], answer: 'in France and to France',
        why: { en: 'The preposition does not tell place from direction. The verb does: *je suis en France*, *je vais en France*.', pl: 'Przyimek nie odróżnia miejsca od kierunku. Robi to czasownik: *je suis en France*, *je vais en France*.' } },
      { type: 'type', en: 'I live in France.', pl: 'Mieszkam we Francji.', answer: "j'habite en France",
        why: { en: '*Je* shrinks before the silent h, and *la France* is feminine: *en France*.', pl: '*Je* skraca się przed niemym h, a *la France* jest żeńska: *en France*.' } },
      { type: 'type', en: "I'm going to Paris.", pl: 'Jadę do Paryża.', answer: 'je vais à Paris',
        why: { en: '*Aller* in the *je* form is *vais*, and a city takes *à*.', pl: '*Aller* przy *je* to *vais*, a miasto ma *à*.' } },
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
    how: [
      { en: 'Learn each verb in three pieces: the singular sound (*je, tu, il*), the *nous / vous* stem, and *ils*.', pl: 'Ucz się każdego czasownika w trzech kawałkach: brzmienie liczby pojedynczej (*je, tu, il*), temat *nous / vous* i *ils*.' },
      { en: 'In the singular write *-s, -s, -t*: *je finis, tu finis, il finit*. Verbs in *-dre* have nothing after the d: *il prend, il attend*. *Pouvoir* and *vouloir* write -x: *je peux*.', pl: 'W liczbie pojedynczej pisz *-s, -s, -t*: *je finis, tu finis, il finit*. Czasowniki na *-dre* nie mają nic po d: *il prend, il attend*. *Pouvoir* i *vouloir* piszą -x: *je peux*.' },
      { en: 'For *nous* and *vous* add *-ons, -ez* to the plural stem: *nous prenons, vous prenez*. Three verbs break this with *vous*: *vous êtes, vous faites, vous dites*.', pl: 'Przy *nous* i *vous* dodaj *-ons, -ez* do tematu liczby mnogiej: *nous prenons, vous prenez*. Trzy czasowniki łamią to przy *vous*: *vous êtes, vous faites, vous dites*.' },
      { en: 'Link families: *prendre, apprendre, comprendre*; *venir, devenir, tenir*; *mettre, permettre*.', pl: 'Łącz je w rodziny: *prendre, apprendre, comprendre*; *venir, devenir, tenir*; *mettre, permettre*.' },
    ],
    traps: [
      { no: 'vous faisez', yes: 'vous faites', en: 'One of only three *vous* forms without -ez: *êtes, faites, dites*.', pl: 'Jedna z zaledwie trzech form *vous* bez -ez: *êtes, faites, dites*.' },
      { no: 'ils prendent', yes: 'ils prennent', en: 'The d disappears in the plural: *nous prenons, ils prennent*. *Attendre* keeps it: *ils attendent*.', pl: 'W liczbie mnogiej d znika: *nous prenons, ils prennent*. *Attendre* je zachowuje: *ils attendent*.' },
      { no: 'nous finons', yes: 'nous finissons', en: 'Verbs like *finir* put *-iss-* before the plural endings.', pl: 'Czasowniki typu *finir* wstawiają *-iss-* przed końcówki liczby mnogiej.' },
    ],
    exercises: [
      { type: 'cloze', fr: 'Nous {faisons} les courses le samedi.', en: 'We do the shopping on Saturdays.', pl: 'W soboty robimy zakupy.', hint: 'faire',
        why: { en: '*Nous* takes *-ons* on the stem *fais-*: *faisons*. Careful, it is said [fəzɔ̃], as if with e.', pl: '*Nous* ma *-ons* na temacie *fais-*: *faisons*. Uwaga, wymawia się [fəzɔ̃], jakby z e.' } },
      { type: 'cloze', fr: 'Vous {faites} quoi ce soir ?', en: 'What are you doing tonight?', pl: 'Co robicie dziś wieczorem?', hint: 'faire',
        why: { en: '*Vous faites* is one of the three irregular *vous* forms, with *êtes* and *dites*. *Faisez* does not exist.', pl: '*Vous faites* to jedna z trzech nieregularnych form *vous*, obok *êtes* i *dites*. *Faisez* nie istnieje.' } },
      { type: 'cloze', fr: 'Ils {prennent} le bus.', en: 'They take the bus.', pl: 'Jadą autobusem.', hint: 'prendre',
        why: { en: 'In the *ils* form *prendre* loses its d and doubles the n: *prennent*. You hear the n at the end, unlike in *il prend*.', pl: 'W formie *ils* *prendre* traci d i podwaja n: *prennent*. Na końcu słychać n, inaczej niż w *il prend*.' } },
      { type: 'cloze', fr: 'Je {finis} à six heures.', en: 'I finish at six.', pl: 'Kończę o szóstej.', hint: 'finir',
        why: { en: '*Finir* in the singular: *fin-* + *-is*. *Je* and *tu* look the same, *il* ends in -t.', pl: '*Finir* w liczbie pojedynczej: *fin-* + *-is*. *Je* i *tu* wyglądają tak samo, *il* kończy się na -t.' } },
      { type: 'cloze', fr: 'Nous {attendons} le train.', en: 'We are waiting for the train.', pl: 'Czekamy na pociąg.', hint: 'attendre',
        why: { en: '*Attendre* keeps its d: *attend-* + *-ons*. It takes a direct object, so no “for”: *attendre le train*.', pl: '*Attendre* zachowuje d: *attend-* + *-ons*. Ma dopełnienie bliższe, więc bez „na”: *attendre le train*.' } },
      { type: 'mc', q: 'Elles ___ du thé. (boire)', options: ['boivent', 'buvent', 'boient'], answer: 'boivent',
        why: { en: '*Boire* has two stems: *boiv-* with *ils*, *buv-* with *nous* and *vous*. So *elles boivent*, but *nous buvons*.', pl: '*Boire* ma dwa tematy: *boiv-* przy *ils*, *buv-* przy *nous* i *vous*. Więc *elles boivent*, ale *nous buvons*.' } },
      { type: 'mc', q: 'Tu ___ ton manteau ? (mettre)', options: ['mets', 'met', 'mettes'], answer: 'mets',
        why: { en: '*Tu* ends in -s: *tu mets*. *Met* without -s is the *il* form.', pl: '*Tu* kończy się na -s: *tu mets*. *Met* bez -s to forma *il*.' } },
      { type: 'type', en: 'I understand.', pl: 'Rozumiem.', answer: 'je comprends',
        why: { en: '*Comprendre* goes like *prendre*: *je prends, je comprends*, with a silent -ds.', pl: '*Comprendre* odmienia się jak *prendre*: *je prends, je comprends*, z niemym -ds.' } },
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
    how: [
      { en: "Start with *il est* and the hour, always with the word *heures*: *il est cinq heures*. One o'clock is *une heure*. Noon and midnight stand alone: *midi, minuit*.", pl: 'Zacznij od *il est* i godziny, zawsze ze słowem *heures*: *il est cinq heures*. Pierwsza to *une heure*. Południe i północ stoją same: *midi, minuit*.' },
      { en: 'In the first half hour, add: *et quart, et demie, dix, vingt-cinq*.', pl: 'W pierwszej połowie godziny dodawaj: *et quart, et demie, dix, vingt-cinq*.' },
      { en: 'In the second half, name the next hour and subtract: *neuf heures moins dix*, *neuf heures moins le quart*.', pl: 'W drugiej połowie podaj następną godzinę i odejmij: *neuf heures moins dix*, *neuf heures moins le quart*.' },
      { en: 'For a date: *le* + plain number + month. Only the first is *le premier*.', pl: 'Data: *le* + zwykła liczba + miesiąc. Tylko pierwszy to *le premier*.' },
    ],
    traps: [
      { no: 'Il est demie huit.', yes: 'Il est sept heures et demie.', en: '_Wpół do ósmej_ looks ahead to eight, French counts from the seven that has passed.', pl: '_Wpół do ósmej_ patrzy na ósmą, a francuski liczy od siódmej, która już minęła.' },
      { no: 'le quatorzième juillet', yes: 'le quatorze juillet', en: 'Polish dates use ordinals, French ones plain numbers.', pl: 'Polskie daty mają liczebniki porządkowe, francuskie zwykłe.' },
      { no: 'Je pars en lundi.', yes: 'Je pars lundi.', en: 'Days and dates take no preposition, although Polish says _w poniedziałek_.', pl: 'Dni i daty nie mają przyimka, choć po polsku mówi się _w poniedziałek_.' },
    ],
    exercises: [
      { type: 'mc', q: 'Il est 8:15.', options: ['Il est huit heures et quart.', 'Il est huit heures quart.', 'Il est quart huit heures.'], answer: 'Il est huit heures et quart.',
        why: { en: 'Quarter past is *et quart*, after *heures*. The *et* cannot be dropped.', pl: 'Kwadrans po to *et quart*, po słowie *heures*. *Et* nie można pominąć.' } },
      { type: 'mc', q: 'Il est 7:45.', options: ['Il est huit heures moins le quart.', 'Il est sept heures moins le quart.', 'Il est sept heures et trois quarts.'], answer: 'Il est huit heures moins le quart.',
        why: { en: '7:45 is counted back from eight: *huit heures moins le quart*. Note the *le*, which *et quart* does not have.', pl: '7:45 liczy się wstecz od ósmej: *huit heures moins le quart*. Zwróć uwagę na *le*, którego nie ma w *et quart*.' } },
      { type: 'mc', q: '1 May', options: ['le premier mai', 'le un mai', 'le une mai'], answer: 'le premier mai',
        why: { en: 'Only the first of the month has an ordinal: *le premier*. From the second on: *le deux, le trois*.', pl: 'Tylko pierwszy dzień miesiąca ma liczebnik porządkowy: *le premier*. Dalej: *le deux, le trois*.' } },
      { type: 'cloze', fr: 'Le film commence {à} vingt heures.', en: 'The film starts at 8 p.m.', pl: 'Film zaczyna się o dwudziestej.', hint: 'at',
        why: { en: '“At” an hour is *à*. *Vingt heures* is 8 p.m. on the 24-hour clock.', pl: '„O” godzinie to *à*. *Vingt heures* to dwudziesta.' } },
      { type: 'cloze', fr: 'Il est une heure et {demie}.', en: 'It is half past one.', pl: 'Jest wpół do drugiej.', hint: 'half',
        why: { en: '*Heure* is feminine, so the half is *demie* with -e. After *midi* and *minuit*, which are masculine, it is *demi*.', pl: '*Heure* jest żeńskie, więc połowa to *demie* z -e. Po *midi* i *minuit*, które są męskie, pisze się *demi*.' } },
      { type: 'cloze', fr: '{Quelle} heure est-il ?', en: 'What time is it?', pl: 'Która godzina?', hint: 'which',
        why: { en: '“Which hour is it?”: *heure* is feminine, so *quelle*. *Est-il* is the inverted *il est*.', pl: '„Która jest godzina?”: *heure* jest żeńskie, więc *quelle*. *Est-il* to odwrócone *il est*.' } },
      { type: 'cloze', fr: 'On est {le} trois mars.', en: 'It is the third of March.', pl: 'Jest trzeci marca.', hint: 'article',
        why: { en: 'A date always has *le*: *on est le trois mars*. Polish has nothing here.', pl: 'Data zawsze ma *le*: *on est le trois mars*. Po polsku nic tu nie ma.' } },
      { type: 'type', en: "It is ten o'clock.", pl: 'Jest dziesiąta.', answer: 'il est dix heures',
        why: { en: "*Il est* + number + *heures*. The word *heures* cannot be left out, although English drops “o'clock”.", pl: '*Il est* + liczba + *heures*. Słowa *heures* nie można pominąć, choć po polsku mówi się po prostu _dziesiąta_.' } },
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
    how: [
      { en: 'Pick the preposition. Short ones go straight to the noun: *sur, sous, dans, devant, derrière, entre*.', pl: 'Wybierz przyimek. Krótkie łączą się z rzeczownikiem wprost: *sur, sous, dans, devant, derrière, entre*.' },
      { en: 'Longer ones need *de*: *à côté de, en face de, près de, loin de, au milieu de*.', pl: 'Dłuższe potrzebują *de*: *à côté de, en face de, près de, loin de, au milieu de*.' },
      { en: "Merge *de* with the article: *de + le = du*, *de + les = des*. *De la* and *de l'* stay: *près du parc, près de la gare*.", pl: "Połącz *de* z rodzajnikiem: *de + le = du*, *de + les = des*. *De la* i *de l'* zostają: *près du parc, près de la gare*." },
    ],
    traps: [
      { no: 'à côté de le lit', yes: 'à côté du lit', en: '*De le* never stands before a noun. It is always *du*.', pl: '*De le* nigdy nie stoi przed rzeczownikiem. Zawsze jest *du*.' },
      { no: 'devant de la maison', yes: 'devant la maison', en: '*Devant* and *derrière* take the noun directly. Only the longer expressions need *de*.', pl: '*Devant* i *derrière* łączą się z rzeczownikiem wprost. *De* jest tylko w dłuższych wyrażeniach.' },
      { no: 'avant la maison', yes: 'devant la maison', en: '*Devant* is about place, *avant* about time: *avant midi*.', pl: '*Devant* mówi o miejscu, *avant* o czasie: *avant midi*.' },
    ],
    exercises: [
      { type: 'mc', q: 'The cat is under the table. — Le chat est ___ la table.', options: ['sous', 'sur', 'dans'], answer: 'sous',
        why: { en: 'Under is *sous*, on is *sur*. The two differ by one vowel: *sous* like Polish u, *sur* with the French u.', pl: 'Pod to *sous*, na to *sur*. Różni je jedna samogłoska: *sous* z polskim u, *sur* z francuskim u.' } },
      { type: 'mc', q: 'next to the bed — à côté ___ lit', options: ['du', 'de le', 'de la'], answer: 'du',
        why: { en: '*À côté de* + *le lit*: *de + le* becomes *du*. With a feminine noun: *à côté de la table*.', pl: '*À côté de* + *le lit*: *de + le* daje *du*. Przy rzeczowniku żeńskim: *à côté de la table*.' } },
      { type: 'mc', q: 'behind = ', options: ['derrière', 'devant', 'dedans'], answer: 'derrière',
        why: { en: '*Derrière* is behind, *devant* is in front. *Dedans* means inside and stands alone, without a noun.', pl: '*Derrière* to za, *devant* to przed. *Dedans* znaczy w środku i stoi samo, bez rzeczownika.' } },
      { type: 'cloze', fr: 'Les clés sont {sur} la table.', en: 'The keys are on the table.', pl: 'Klucze są na stole.', hint: 'on',
        why: { en: 'On top of something: *sur*. Polish needs a case here, _na stole_, French leaves the noun as it is.', pl: 'Na wierzchu czegoś: *sur*. Po polsku zmienia się przypadek, _na stole_, po francusku rzeczownik zostaje bez zmian.' } },
      { type: 'cloze', fr: 'Il y a un café en face {de} la gare.', en: 'There is a café opposite the station.', pl: 'Naprzeciwko dworca jest kawiarnia.', hint: 'of',
        why: { en: '*En face de* always has its *de*, and before the feminine *la gare* nothing merges.', pl: '*En face de* zawsze ma *de*, a przed żeńskim *la gare* nic się nie zlewa.' } },
      { type: 'cloze', fr: 'La banque est {entre} la poste et la pharmacie.', en: 'The bank is between the post office and the pharmacy.', pl: 'Bank jest między pocztą a apteką.', hint: 'between',
        why: { en: '*Entre* … *et* …: between two things. For “among many”, French says *parmi*.', pl: '*Entre* … *et* …: między dwiema rzeczami. „Wśród wielu” to *parmi*.' } },
      { type: 'cloze', fr: 'Il y {a} deux chambres.', en: 'There are two bedrooms.', pl: 'Są dwie sypialnie.', hint: 'there are',
        why: { en: '*Il y a* means both there is and there are. The *a* is from *avoir* and never changes: *il y a deux chambres*.', pl: '*Il y a* znaczy i jest, i są. *A* pochodzi od *avoir* i nigdy się nie zmienia: *il y a deux chambres*.' } },
      { type: 'type', en: 'The car is in front of the house.', pl: 'Samochód jest przed domem.', answer: 'la voiture est devant la maison',
        why: { en: '*Devant* goes straight to the noun, no *de*. *La voiture* is feminine, but nothing needs to agree here.', pl: '*Devant* łączy się z rzeczownikiem wprost, bez *de*. Nic więcej się tu nie zmienia.' } },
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
    how: [
      { en: 'Find the gender and number of the noun: feminine *cette*, plural *ces*, for both genders.', pl: 'Ustal rodzaj i liczbę rzeczownika: żeński *cette*, liczba mnoga *ces*, dla obu rodzajów.' },
      { en: 'Masculine: look at the first letter. Consonant *ce livre*, vowel or silent h *cet ami, cet hôtel*.', pl: 'Męski: spójrz na pierwszą literę. Spółgłoska *ce livre*, samogłoska lub nieme h *cet ami, cet hôtel*.' },
      { en: 'Need to set one against the other? Add *-ci* (this one here) or *-là* (that one there) after the noun.', pl: 'Chcesz przeciwstawić jedno drugiemu? Dodaj po rzeczowniku *-ci* (ten tutaj) albo *-là* (tamten).' },
    ],
    traps: [
      { no: 'ce hôtel', yes: 'cet hôtel', en: 'The h is silent, so the word starts with a vowel sound: *cet*, with the t heard.', pl: 'H jest nieme, więc słowo zaczyna się samogłoską: *cet*, z wyraźnym t.' },
      { no: 'cettes chaussures', yes: 'ces chaussures', en: 'There is only one plural: *ces*.', pl: 'Liczba mnoga jest tylko jedna: *ces*.' },
      { no: 'ses livres-là', yes: 'ces livres-là', en: '*Ces* means these, *ses* means his or her. They sound the same.', pl: '*Ces* znaczy te, *ses* jego lub jej. Brzmią tak samo.' },
    ],
    exercises: [
      { type: 'mc', q: '___ livre', options: ['ce', 'cet', 'cette'], answer: 'ce',
        why: { en: '*Livre* is masculine and begins with a consonant: *ce*. Polish _książka_ is feminine, so do not carry it over.', pl: '*Livre* jest męskie i zaczyna się spółgłoską: *ce*. _Książka_ jest żeńska, więc nie przenoś rodzaju.' } },
      { type: 'mc', q: '___ homme', options: ['ce', 'cet', 'cette'], answer: 'cet',
        why: { en: '*Homme* is masculine with a silent h, so *ce* becomes *cet*: [sɛtɔm].', pl: '*Homme* jest męskie i ma nieme h, więc *ce* zmienia się w *cet*: [sɛtɔm].' } },
      { type: 'mc', q: '___ voiture', options: ['ce', 'cet', 'cette'], answer: 'cette',
        why: { en: '*Voiture* is feminine: *cette*. *Cet* sounds the same, but it is for masculine words only.', pl: '*Voiture* jest żeńskie: *cette*. *Cet* brzmi tak samo, ale jest tylko dla słów męskich.' } },
      { type: 'mc', q: '___ chaussures', options: ['ces', 'cettes', 'ce'], answer: 'ces',
        why: { en: 'A plural noun takes *ces*, whatever its gender. *Cettes* does not exist.', pl: 'Rzeczownik w liczbie mnogiej ma *ces*, bez względu na rodzaj. *Cettes* nie istnieje.' } },
      { type: 'cloze', fr: "Qu'est-ce que tu fais {ce} soir ?", en: 'What are you doing tonight?', pl: 'Co robisz dziś wieczorem?', hint: 'this',
        why: { en: '*Soir* is masculine and starts with a consonant. *Ce soir* is a fixed phrase: _dziś wieczorem_.', pl: '*Soir* jest męskie i zaczyna się spółgłoską. *Ce soir* to stałe wyrażenie: _dziś wieczorem_.' } },
      { type: 'cloze', fr: 'On part en vacances {cet} été.', en: 'We are going on holiday this summer.', pl: 'Tego lata jedziemy na wakacje.', hint: 'this (été is masculine)',
        why: { en: '*Été* is masculine and begins with a vowel: *cet*. No preposition is needed: *cet été*, _tego lata_.', pl: '*Été* jest męskie i zaczyna się samogłoską: *cet*. Przyimek jest zbędny: *cet été*, _tego lata_.' } },
      { type: 'cloze', fr: "J'adore {cette} ville !", en: 'I love this town!', pl: 'Uwielbiam to miasto!', hint: 'this',
        why: { en: '*Ville* is feminine: *cette ville*. Polish _miasto_ is neuter, which gives no hint.', pl: '*Ville* jest żeńskie: *cette ville*. Polskie _miasto_ jest nijakie, więc nie podpowiada.' } },
      { type: 'type', en: 'this week', pl: 'w tym tygodniu', answer: 'cette semaine',
        why: { en: '*Semaine* is feminine: *cette semaine*. French has no word for _w_ here.', pl: '*Semaine* jest żeńskie: *cette semaine*. Po francusku nie ma tu odpowiednika _w_.' } },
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
    how: [
      { en: 'Conjugate only the first verb. The singular endings are *-x, -x, -t* for *pouvoir* and *vouloir*, *-s, -s, -t* for *devoir*.', pl: 'Odmień tylko pierwszy czasownik. Końcówki liczby pojedynczej to *-x, -x, -t* dla *pouvoir* i *vouloir*, *-s, -s, -t* dla *devoir*.' },
      { en: 'Watch the vowel: *eu* or *oi* where the ending is silent (*je peux, ils veulent, ils doivent*), *ou* or *e* before *-ons, -ez* (*nous pouvons, vous devez*).', pl: 'Uważaj na samogłoskę: *eu* lub *oi*, gdy końcówka jest niema (*je peux, ils veulent, ils doivent*), *ou* lub *e* przed *-ons, -ez* (*nous pouvons, vous devez*).' },
      { en: 'Leave the next verb in the infinitive, with nothing in between: *je dois partir*.', pl: 'Następny czasownik zostaw w bezokoliczniku, bez niczego pomiędzy: *je dois partir*.' },
      { en: 'For _trzeba_, use *il faut* + infinitive. It has no other person.', pl: '_Trzeba_ to *il faut* + bezokolicznik. Nie ma innych osób.' },
    ],
    traps: [
      { no: "J'ai appris, je peux nager.", yes: "J'ai appris, je sais nager.", en: 'A skill you have learned is *savoir*. *Je peux nager* means that nothing stops you.', pl: 'Wyuczona umiejętność to *savoir*. *Je peux nager* znaczy, że nic ci nie przeszkadza.' },
      { no: 'Je dois de travailler.', yes: 'Je dois travailler.', en: 'No *de* or *à* after these verbs.', pl: 'Po tych czasownikach nie ma *de* ani *à*.' },
      { no: 'Je faut partir.', yes: 'Il faut partir.', en: '*Il faut* is impersonal, like _trzeba_. For “I have to”, say *je dois* or *il faut que je…*', pl: '*Il faut* jest bezosobowe, jak _trzeba_. „Muszę” to *je dois* albo *il faut que je…*' },
    ],
    exercises: [
      { type: 'cloze', fr: 'Je {peux} entrer ?', en: 'Can I come in?', pl: 'Mogę wejść?', hint: 'pouvoir',
        why: { en: '*Je* takes *peux*, with -x. *Peut* with -t is for *il* and *elle*. They sound the same.', pl: '*Je* ma *peux*, z -x. *Peut* z -t jest dla *il* i *elle*. Brzmią tak samo.' } },
      { type: 'cloze', fr: 'Nous {voulons} partir tôt.', en: 'We want to leave early.', pl: 'Chcemy wyjechać wcześnie.', hint: 'vouloir',
        why: { en: 'Before *-ons* the vowel changes: *je veux*, but *nous voulons*.', pl: 'Przed *-ons* zmienia się samogłoska: *je veux*, ale *nous voulons*.' } },
      { type: 'cloze', fr: 'Tu {dois} te reposer.', en: 'You must rest.', pl: 'Musisz odpocząć.', hint: 'devoir',
        why: { en: '*Tu* takes *dois*. The next verb stays in the infinitive, and its pronoun follows the person: *te reposer*.', pl: '*Tu* ma *dois*. Następny czasownik zostaje w bezokoliczniku, a jego zaimek zgadza się z osobą: *te reposer*.' } },
      { type: 'cloze', fr: 'Ils {peuvent} venir demain.', en: 'They can come tomorrow.', pl: 'Mogą przyjść jutro.', hint: 'pouvoir',
        why: { en: '*Ils* goes back to *eu* and doubles nothing: *peuvent*. The v is heard, unlike in *il peut*.', pl: '*Ils* wraca do *eu*: *peuvent*. Słychać v, inaczej niż w *il peut*.' } },
      { type: 'cloze', fr: 'Il {faut} acheter du pain.', en: 'We need to buy bread.', pl: 'Trzeba kupić chleb.', hint: 'trzeba',
        why: { en: '*Il faut* + infinitive is _trzeba_. *Il* here is nobody in particular.', pl: '*Il faut* + bezokolicznik to _trzeba_. *Il* nie oznacza tu nikogo konkretnego.' } },
      { type: 'mc', q: 'Vous ___ un café ? (want)', options: ['voulez', 'voulons', 'veulez'], answer: 'voulez',
        why: { en: '*Vous* takes *-ez* on the stem *voul-*: *voulez*. *Voulons* is for *nous*.', pl: '*Vous* ma *-ez* na temacie *voul-*: *voulez*. *Voulons* jest dla *nous*.' } },
      { type: 'mc', q: 'After pouvoir, vouloir and devoir, the next verb is…', options: ['in the infinitive', 'conjugated too', 'in the past'], answer: 'in the infinitive',
        why: { en: 'Only the first verb is conjugated, exactly like _mogę przyjść_: *je peux venir*.', pl: 'Odmienia się tylko pierwszy czasownik, dokładnie jak w _mogę przyjść_: *je peux venir*.' } },
      { type: 'type', en: 'I must work.', pl: 'Muszę pracować.', answer: 'je dois travailler',
        why: { en: '*Je dois* + the infinitive *travailler*. *Il faut travailler* would say it about everyone.', pl: '*Je dois* + bezokolicznik *travailler*. *Il faut travailler* mówiłoby o wszystkich.' } },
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
    how: [
      { en: 'Take the whole infinitive as the stem: *parler-, finir-*. Verbs in *-re* drop the e: *prendr-, lir-*.', pl: 'Weź cały bezokolicznik jako temat: *parler-, finir-*. Czasowniki na *-re* tracą e: *prendr-, lir-*.' },
      { en: 'If the verb is irregular, use its special stem: *ser-, aur-, ir-, fer-, viendr-, pourr-, voudr-, verr-, saur-, devr-*.', pl: 'Jeśli czasownik jest nieregularny, użyj jego tematu: *ser-, aur-, ir-, fer-, viendr-, pourr-, voudr-, verr-, saur-, devr-*.' },
      { en: 'Add the endings, which are *avoir* in disguise: *-ai, -as, -a, -ons, -ez, -ont*. There is always an r before them.', pl: 'Dodaj końcówki, czyli ukryte *avoir*: *-ai, -as, -a, -ons, -ez, -ont*. Zawsze stoi przed nimi r.' },
    ],
    traps: [
      { no: "j'allerai", yes: "j'irai", en: '*Aller* borrows a different stem: *ir-*. It is one to learn by heart.', pl: '*Aller* bierze zupełnie inny temat: *ir-*. Trzeba go zapamiętać.' },
      { no: 'Quand je suis grande, je serai médecin.', yes: 'Quand je serai grande, je serai médecin.', en: 'After *quand* about the future, French uses the future, like _kiedy będę duża_.', pl: 'Po *quand* o przyszłości francuski ma czas przyszły, jak _kiedy będę duża_.' },
      { no: 'je prenderai', yes: 'je prendrai', en: 'Verbs in -re lose their e before the ending.', pl: 'Czasowniki na -re tracą e przed końcówką.' },
    ],
    exercises: [
      { type: 'cloze', fr: 'Demain, il {fera} beau.', en: 'Tomorrow the weather will be nice.', pl: 'Jutro będzie ładna pogoda.', hint: 'faire',
        why: { en: '*Faire* has the stem *fer-*, and *il* adds *-a*. Weather is always *il fait*, here in the future.', pl: '*Faire* ma temat *fer-*, a *il* dodaje *-a*. O pogodzie zawsze *il fait*, tu w czasie przyszłym.' } },
      { type: 'cloze', fr: 'Je te {téléphonerai} ce soir.', en: 'I will call you tonight.', pl: 'Zadzwonię do ciebie wieczorem.', hint: 'téléphoner',
        why: { en: 'Regular: the infinitive *téléphoner* + *-ai*. *Téléphonerais* with -s would be the conditional, “I would call”.', pl: 'Regularnie: bezokolicznik *téléphoner* + *-ai*. *Téléphonerais* z -s to tryb przypuszczający, „zadzwoniłabym”.' } },
      { type: 'cloze', fr: 'Nous {serons} à Paris lundi.', en: 'We will be in Paris on Monday.', pl: 'W poniedziałek będziemy w Paryżu.', hint: 'être',
        why: { en: '*Être* has the stem *ser-*, and *nous* adds *-ons*. *Serions* would be the conditional.', pl: '*Être* ma temat *ser-*, a *nous* dodaje *-ons*. *Serions* to tryb przypuszczający.' } },
      { type: 'cloze', fr: 'Tu {auras} le temps ?', en: 'Will you have time?', pl: 'Będziesz mieć czas?', hint: 'avoir',
        why: { en: '*Avoir* has the stem *aur-*, and *tu* adds *-as*.', pl: '*Avoir* ma temat *aur-*, a *tu* dodaje *-as*.' } },
      { type: 'cloze', fr: 'Ils {viendront} avec nous.', en: 'They will come with us.', pl: 'Przyjdą z nami.', hint: 'venir',
        why: { en: '*Venir* has the stem *viendr-*, with a d, and *ils* adds *-ont*.', pl: '*Venir* ma temat *viendr-*, z d, a *ils* dodaje *-ont*.' } },
      { type: 'mc', q: 'Quand je ___ grande, je serai médecin.', options: ['serai', 'suis'], answer: 'serai',
        why: { en: 'The being grown up lies in the future, so French puts the future after *quand*. English “when I am” would mislead you, Polish does not.', pl: 'Bycie dużą jest w przyszłości, więc po *quand* stoi czas przyszły. Polskie _kiedy będę_ dobrze tu podpowiada.' } },
      { type: 'mc', q: 'Future stem of « aller »', options: ['ir-', 'all-', 'va-'], answer: 'ir-',
        why: { en: "*J'irai, tu iras*: the future of *aller* has nothing of *aller* or *vais* in it.", pl: "*J'irai, tu iras*: przyszły od *aller* nie ma w sobie nic z *aller* ani *vais*." } },
      { type: 'type', en: 'I will see.', pl: 'Zobaczę.', answer: 'je verrai',
        why: { en: "*Voir* has the stem *verr-*, with two r's, and *je* adds *-ai*.", pl: '*Voir* ma temat *verr-*, przez dwa r, a *je* dodaje *-ai*.' } },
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
    how: [
      { en: 'Compare with *plus, moins* or *aussi* + adjective + *que*: *plus grand que, aussi grand que*.', pl: 'Porównuj przez *plus, moins* lub *aussi* + przymiotnik + *que*: *plus grand que, aussi grand que*.' },
      { en: "With a noun, add *de*: *plus de temps, moins de bruit, autant d'argent*. *Aussi* gives way to *autant*.", pl: "Przy rzeczowniku dodaj *de*: *plus de temps, moins de bruit, autant d'argent*. *Aussi* ustępuje *autant*." },
      { en: 'For “the most”, add the article that fits the noun: *le plus grand, la plus grande, les plus grands*. “In” the group is *de*: *la plus belle du monde*.', pl: '„Naj-” tworzy rodzajnik zgodny z rzeczownikiem: *le plus grand, la plus grande, les plus grands*. „Na, w” grupie to *de*: *la plus belle du monde*.' },
      { en: 'Good or well? _Lepszy_ is *meilleur*, _lepiej_ is *mieux*.', pl: 'Dobry czy dobrze? _Lepszy_ to *meilleur*, _lepiej_ to *mieux*.' },
    ],
    traps: [
      { no: 'plus bon', yes: 'meilleur', en: 'Like _dobry, lepszy_, the comparative is a different word.', pl: 'Jak w _dobry, lepszy_, stopień wyższy to inne słowo.' },
      { no: 'Elle chante meilleur.', yes: 'Elle chante mieux.', en: 'It says how she sings, _lepiej_, so the adverb *mieux*.', pl: 'Mowa o tym, jak śpiewa, _lepiej_, więc przysłówek *mieux*.' },
      { no: 'plus grand comme moi', yes: 'plus grand que moi', en: '“Than” is *que*. *Comme* means “like”: *grand comme moi*.', pl: '„Niż” to *que*. *Comme* znaczy „jak”: *grand comme moi*.' },
    ],
    exercises: [
      { type: 'cloze', fr: 'Paris est {plus} grand que Lyon.', en: 'Paris is bigger than Lyon.', pl: 'Paryż jest większy niż Lyon.', hint: 'more',
        why: { en: 'More + adjective + than: *plus grand que*. *Que* later in the sentence shows that two things are compared.', pl: 'Bardziej + przymiotnik + niż: *plus grand que*. *Que* dalej w zdaniu pokazuje, że porównujemy dwie rzeczy.' } },
      { type: 'cloze', fr: 'Marie est aussi grande {que} sa sœur.', en: 'Marie is as tall as her sister.', pl: 'Marie jest tak wysoka jak jej siostra.', hint: 'as',
        why: { en: 'The second half of *aussi… que* is always *que*, never *comme*.', pl: 'Druga połowa *aussi… que* to zawsze *que*, nigdy *comme*.' } },
      { type: 'cloze', fr: "C'est le {meilleur} restaurant de la ville.", en: 'It is the best restaurant in town.', pl: 'To najlepsza restauracja w mieście.', hint: 'best (adjective)',
        why: { en: 'It describes the restaurant, a noun: _najlepszy_, so the adjective *meilleur*. *Mieux* describes verbs.', pl: 'Określa restaurację, czyli rzeczownik: _najlepszy_, więc przymiotnik *meilleur*. *Mieux* określa czasowniki.' } },
      { type: 'cloze', fr: 'Elle chante {mieux} que moi.', en: 'She sings better than me.', pl: 'Ona śpiewa lepiej ode mnie.', hint: 'better (adverb)',
        why: { en: 'It describes how she sings: _lepiej_, so the adverb *mieux*.', pl: 'Określa, jak śpiewa: _lepiej_, więc przysłówek *mieux*.' } },
      { type: 'mc', q: "Ce gâteau est ___ que l'autre. (better)", options: ['meilleur', 'mieux', 'plus bon'], answer: 'meilleur',
        why: { en: 'The cake is better, _lepszy_: *meilleur*. *Plus bon* does not exist here, just as nobody says _bardziej dobry_.', pl: 'Ciasto jest lepsze: *meilleur*. Nie mówi się *plus bon*, tak jak nie mówi się _bardziej dobry_.' } },
      { type: 'mc', q: "J'ai ___ livres que toi. (more)", options: ['plus de', 'plus que', 'plus des'], answer: 'plus de',
        why: { en: 'Before a noun, *plus* needs *de*, and *de* does not change for the plural: *plus de livres*.', pl: 'Przed rzeczownikiem *plus* potrzebuje *de*, które nie zmienia się w liczbie mnogiej: *plus de livres*.' } },
      { type: 'mc', q: 'la ville ___ belle du monde', options: ['la plus', 'le plus', 'plus'], answer: 'la plus',
        why: { en: 'The article agrees with *ville*, feminine: *la plus belle*. Without the article it would only mean “more beautiful”.', pl: 'Rodzajnik zgadza się z *ville*, rodzaj żeński: *la plus belle*. Bez niego byłoby tylko „piękniejsze”.' } },
      { type: 'type', en: 'It is cheaper.', pl: 'To jest tańsze.', answer: "c'est moins cher / il est moins cher / elle est moins chère",
        why: { en: 'French has no word for “cheaper”. It says less expensive: *moins cher*.', pl: 'Francuski nie ma słowa „tańszy”. Mówi „mniej drogi”: *moins cher*.' } },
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
    how: [
      { en: 'See what would follow the verb. *À* + a place or a thing: use *y*. *Penser à, aller à, jouer à*.', pl: 'Sprawdź, co stałoby po czasowniku. *À* + miejsce lub rzecz: użyj *y*. *Penser à, aller à, jouer à*.' },
      { en: "*De, du, des* + a thing, or a number: use *en*. *J'en veux, j'en parle, j'en ai trois*.", pl: "*De, du, des* + rzecz albo liczba: użyj *en*. *J'en veux, j'en parle, j'en ai trois*." },
      { en: "Put it right before the verb: *j'y vais, je n'en veux pas, je vais y aller*.", pl: "Postaw go tuż przed czasownikiem: *j'y vais, je n'en veux pas, je vais y aller*." },
      { en: 'With people after *à*, use *lui, leur* or *à lui, à elle*, not *y*.', pl: 'Przy ludziach po *à* używaj *lui, leur* albo *à lui, à elle*, nie *y*.' },
    ],
    traps: [
      { no: "Des enfants ? J'ai deux.", yes: "Des enfants ? J'en ai deux.", en: 'If the noun is left out, *en* must stand in for it, even with a number.', pl: 'Gdy pomijasz rzeczownik, musi go zastąpić *en*, nawet przy liczbie.' },
      { no: 'Je vais là-bas y.', yes: "J'y vais.", en: '*Y* comes before the verb and already means “there”.', pl: '*Y* stoi przed czasownikiem i samo znaczy już „tam”.' },
      { no: 'Du café ? Je le veux.', yes: "Du café ? J'en veux.", en: '*Le* is one particular thing, *en* is some of it: _chcę go_, _chcę trochę_.', pl: '*Le* to konkretna rzecz, *en* to trochę czegoś: _chcę go_, _chcę trochę_.' },
    ],
    exercises: [
      { type: 'mc', q: "Tu vas à la plage ? — Oui, j'___ vais.", options: ['y', 'en', 'le'], answer: 'y',
        why: { en: "*Aller à la plage*: *à* + a place becomes *y*. *En* would be coming from there: *j'en viens*.", pl: "*Aller à la plage*: *à* + miejsce daje *y*. *En* znaczyłoby stamtąd: *j'en viens*." } },
      { type: 'mc', q: "Tu veux du pain ? — Oui, j'___ veux.", options: ['en', 'y', 'le'], answer: 'en',
        why: { en: '*Du pain* is some bread, so *en*. *Le* would mean one particular loaf.', pl: '*Du pain* to trochę chleba, więc *en*. *Le* oznaczałoby konkretny chleb.' } },
      { type: 'mc', q: 'Vous avez des enfants ? — Oui, nous ___ avons deux.', options: ['en', 'y', 'les'], answer: 'en',
        why: { en: '*Des enfants* plus a number: *en* takes the place of the noun, and the number stays at the end. _Mamy ich dwoje_.', pl: '*Des enfants* i liczba: *en* zastępuje rzeczownik, a liczba zostaje na końcu. _Mamy ich dwoje_.' } },
      { type: 'mc', q: "Tu penses à ton examen ? — Oui, j'___ pense.", options: ['y', 'en', 'lui'], answer: 'y',
        why: { en: '*Penser à* + a thing becomes *y*. *Lui* would be for a person after other verbs with *à*.', pl: '*Penser à* + rzecz daje *y*. *Lui* odnosi się do osób.' } },
      { type: 'cloze', fr: 'On {y} va !', en: "Let's go!", pl: 'Chodźmy!', hint: 'there',
        why: { en: '*On y va* is a fixed phrase: _chodźmy_. The *y* cannot be dropped, because *aller* needs a goal.', pl: '*On y va* to stałe wyrażenie: _chodźmy_. *Y* nie można pominąć, bo *aller* potrzebuje celu.' } },
      { type: 'cloze', fr: "Il n'{y} a plus de lait.", en: 'There is no more milk.', pl: 'Nie ma już mleka.', hint: 'il ___ a',
        why: { en: "*Il y a* keeps its *y* in the negative: *ne* shrinks to *n'* in front of it. In speech you often hear *y a plus de lait*.", pl: "*Il y a* zachowuje *y* w przeczeniu: *ne* skraca się przed nim do *n'*. W mowie często słychać *y a plus de lait*." } },
      { type: 'cloze', fr: "Des pommes ? J'{en} prends un kilo.", en: "Apples? I'll take a kilo.", pl: 'Jabłka? Wezmę kilogram.', hint: 'of them',
        why: { en: 'A kilo of them: the quantity *un kilo* stays, and *en* stands for *de pommes*.', pl: 'Kilogram ich: ilość *un kilo* zostaje, a *en* zastępuje *de pommes*.' } },
      { type: 'type', en: "I'm going there.", pl: 'Idę tam.', answer: "j'y vais",
        why: { en: "*Aller* + there: *y* before the verb, and *je* shrinks to *j'*.", pl: "*Aller* + tam: *y* przed czasownikiem, a *je* skraca się do *j'*." } },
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
    how: [
      { en: 'Take the present in *tu, nous* or *vous* and drop the pronoun: *finis ! finissons ! finissez !*', pl: 'Weź czas teraźniejszy przy *tu, nous* lub *vous* i opuść zaimek: *finis ! finissons ! finissez !*' },
      { en: 'For *-er* verbs and *aller*, drop the -s of *tu*: *parle ! va !* It comes back before *y* and *en*, for the sound: *vas-y ! manges-en !*', pl: 'Przy czasownikach na *-er* i *aller* usuń -s z formy *tu*: *parle ! va !* Wraca przed *y* i *en*, dla brzmienia: *vas-y ! manges-en !*' },
      { en: 'In an order, pronouns follow with hyphens, and *me, te* become *moi, toi*: *donne-moi, assieds-toi*.', pl: 'W poleceniu zaimki stoją po czasowniku, z łącznikiem, a *me, te* zmieniają się w *moi, toi*: *donne-moi, assieds-toi*.' },
      { en: 'In a ban, everything goes back to normal order: *ne me donne pas ça, ne te lève pas*.', pl: 'W zakazie wraca zwykły szyk: *ne me donne pas ça, ne te lève pas*.' },
    ],
    traps: [
      { no: 'Parles plus fort !', yes: 'Parle plus fort !', en: 'Verbs in -er lose their -s in the order to *tu*. Verbs like *finir* and *venir* keep it.', pl: 'Czasowniki na -er tracą w rozkazie -s przy *tu*. *Finir* i *venir* je zachowują.' },
      { no: 'Donne-me le sel.', yes: 'Donne-moi le sel.', en: 'After the verb *me* is too weak to stand alone, so it becomes *moi*.', pl: 'Po czasowniku *me* jest za słabe, by stać samo, więc zmienia się w *moi*.' },
      { no: 'Ne donne-moi pas ça.', yes: 'Ne me donne pas ça.', en: 'In the negative the pronoun moves back in front of the verb.', pl: 'W przeczeniu zaimek wraca przed czasownik.' },
    ],
    exercises: [
      { type: 'cloze', fr: '{Viens} ici !', en: 'Come here!', pl: 'Chodź tutaj!', hint: 'venir, tu',
        why: { en: '*Tu viens* without *tu*. *Venir* is not an -er verb, so the -s stays.', pl: '*Tu viens* bez *tu*. *Venir* nie kończy się na -er, więc -s zostaje.' } },
      { type: 'cloze', fr: '{Mange} ta soupe !', en: 'Eat your soup!', pl: 'Zjedz zupę!', hint: 'manger, tu (no -s!)',
        why: { en: '*Tu manges* without *tu* and without -s: that is the rule for all -er verbs.', pl: '*Tu manges* bez *tu* i bez -s: taka zasada dotyczy wszystkich czasowników na -er.' } },
      { type: 'cloze', fr: '{Allons}-y !', en: "Let's go!", pl: 'Chodźmy!', hint: 'aller, nous',
        why: { en: 'The *nous* form is Polish _-my_: _chodźmy_. *Allons-y* always keeps its *y*.', pl: 'Forma *nous* to polskie _-my_: _chodźmy_. *Allons-y* zawsze zachowuje *y*.' } },
      { type: 'cloze', fr: '{Soyez} patients.', en: 'Be patient.', pl: 'Bądźcie cierpliwi.', hint: 'être, vous',
        why: { en: '*Être* has special orders: *sois, soyons, soyez*. *Vous* and the plural *patients* fit together.', pl: '*Être* ma osobne formy: *sois, soyons, soyez*. *Vous* pasuje do liczby mnogiej *patients*.' } },
      { type: 'cloze', fr: "Donne-{moi} le sel, s'il te plaît.", en: 'Give me the salt, please.', pl: 'Podaj mi sól, proszę.', hint: 'me',
        why: { en: 'After an order, *me* becomes *moi*, joined with a hyphen.', pl: 'Po rozkazie *me* zmienia się w *moi*, połączone łącznikiem.' } },
      { type: 'mc', q: "Don't touch!", options: ['Ne touche pas !', 'Touche pas ne !', 'Ne touches pas !'], answer: 'Ne touche pas !',
        why: { en: '*Ne* and *pas* go around the verb, and an -er verb has no -s: *touche*.', pl: '*Ne* i *pas* obejmują czasownik, a czasownik na -er nie ma -s: *touche*.' } },
      { type: 'mc', q: 'Lève-___ ! (get up, tu)', options: ['toi', 'te', 'tu'], answer: 'toi',
        why: { en: '*Se lever* in an order: the pronoun moves behind the verb, and *te* becomes *toi*.', pl: '*Se lever* w rozkazie: zaimek przechodzi za czasownik, a *te* zmienia się w *toi*.' } },
      { type: 'type', en: 'Listen! (vous)', pl: 'Słuchajcie!', answer: 'écoutez',
        why: { en: '*Vous écoutez* without the pronoun. This form is also the polite one for a single person.', pl: '*Vous écoutez* bez zaimka. Ta forma służy też do grzecznego zwracania się do jednej osoby.' } },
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
    how: [
      { en: 'Look at what comes right after the gap. A verb? The word is the subject: *qui*. A new subject (*je, tu, Marie*)? The word is the object: *que*.', pl: 'Spójrz, co stoi zaraz po luce. Czasownik? Słowo jest podmiotem: *qui*. Nowy podmiot (*je, tu, Marie*)? Słowo jest dopełnieniem: *que*.' },
      { en: 'Is it a place or a moment in which something happens? Then *où*, also for time: *le jour où*.', pl: 'To miejsce albo chwila, w której coś się dzieje? Wtedy *où*, także o czasie: *le jour où*.' },
      { en: 'Test it with _który_: _który_ = *qui*, _którego, którą_ = *que*, _w którym_ = *où*.', pl: 'Sprawdź przez _który_: _który_ = *qui*, _którego, którą_ = *que*, _w którym_ = *où*.' },
    ],
    traps: [
      { no: "l'homme que parle", yes: "l'homme qui parle", en: 'The man does the speaking, so he is the subject: *qui*. English “that” hides the difference.', pl: 'To mężczyzna mówi, więc jest podmiotem: *qui*.' },
      { no: "le film j'ai vu", yes: "le film que j'ai vu", en: 'English can say “the film I saw”. French, like Polish, can never drop the word.', pl: 'Angielski może to słowo opuścić. Francuski, tak jak polski, nigdy.' },
      { no: 'le jour quand', yes: 'le jour où', en: 'After a noun of time, the link is *où*, not *quand*.', pl: 'Po rzeczowniku oznaczającym czas łącznikiem jest *où*, nie *quand*.' },
    ],
    exercises: [
      { type: 'mc', q: 'La femme ___ parle est ma sœur.', options: ['qui', 'que', 'où'], answer: 'qui',
        why: { en: 'A verb follows, *parle*, and the woman is the one who speaks: *qui*.', pl: 'Po luce stoi czasownik *parle* i to kobieta mówi: *qui*.' } },
      { type: 'mc', q: "Le film ___ j'ai vu était super.", options: ['que', 'qui', 'où'], answer: 'que',
        why: { en: "*J'* follows, so the film is the object: I saw it. _Film, który widziałam_ is biernik: *que*.", pl: "Po luce stoi *j'*, więc film jest dopełnieniem: _który widziałam_, biernik. Stąd *que*." } },
      { type: 'mc', q: "La maison ___ j'habite est vieille.", options: ['où', 'que', 'qui'], answer: 'où',
        why: { en: 'You live in the house: a place, _w którym_, so *où*. With *que* the “in” would be lost.', pl: 'Mieszkasz w tym domu: miejsce, _w którym_, więc *où*. Przy *que* zgubiłoby się „w”.' } },
      { type: 'mc', q: "C'est le jour ___ on s'est rencontrés.", options: ['où', 'que', 'qui'], answer: 'où',
        why: { en: 'The day on which: for time French also uses *où*. *Quand* cannot follow a noun like this.', pl: 'Dzień, w którym: o czasie francuski też mówi *où*. *Quand* nie może tak stać po rzeczowniku.' } },
      { type: 'cloze', fr: "C'est un ami {qui} habite à Lyon.", en: 'He is a friend who lives in Lyon.', pl: 'To przyjaciel, który mieszka w Lyonie.', hint: 'subject',
        why: { en: '*Habite* follows and the friend does the living: subject, so *qui*. It never shrinks, even before a vowel.', pl: 'Po luce stoi *habite* i to przyjaciel mieszka: podmiot, więc *qui*. Nigdy się nie skraca, nawet przed samogłoską.' } },
      { type: 'cloze', fr: 'Le gâteau {que} tu as fait est délicieux.', en: 'The cake you made is delicious.', pl: 'Ciasto, które upiekłaś, jest pyszne.', hint: 'object',
        why: { en: '*Tu* follows, so the cake is what you made: object, *que*.', pl: 'Po luce stoi *tu*, więc ciasto jest tym, co zrobiłaś: dopełnienie, *que*.' } },
      { type: 'cloze', fr: 'Voici la rue {où} je suis née.', en: 'This is the street where I was born.', pl: 'To ulica, przy której się urodziłam.', hint: 'where',
        why: { en: 'Born in the street: a place, so *où*, _na której_.', pl: 'Urodziłam się na tej ulicy: miejsce, więc *où*, _na której_.' } },
      { type: 'type', en: 'the book that I am reading', pl: 'książka, którą czytam', answer: 'le livre que je lis',
        why: { en: 'I am reading it: the book is the object, so *que*. English may drop “that”, French may not.', pl: 'Czytam ją: książka jest dopełnieniem, więc *que*. Tego słowa nie można opuścić.' } },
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
    how: [
      { en: "Still true now? *Depuis* + present: *j'habite ici depuis deux ans*, _od dwóch lat_.", pl: "Trwa do teraz? *Depuis* + czas teraźniejszy: *j'habite ici depuis deux ans*, _od dwóch lat_." },
      { en: 'A point in the past, _temu_? *Il y a* + time, with a past tense: *je suis arrivée il y a deux ans*.', pl: 'Punkt w przeszłości, _temu_? *Il y a* + czas, z czasem przeszłym: *je suis arrivée il y a deux ans*.' },
      { en: "A finished stretch, _przez_? *Pendant*: *j'ai dormi pendant huit heures*.", pl: "Zamknięty odcinek, _przez_? *Pendant*: *j'ai dormi pendant huit heures*." },
      { en: "Future: _za_ is *dans*, *je pars dans une heure*. Time needed: _w_ is *en*, *je l'ai fait en une heure*.", pl: "Przyszłość: _za_ to *dans*, *je pars dans une heure*. Czas potrzebny: _w_ to *en*, *je l'ai fait en une heure*." },
    ],
    traps: [
      { no: "J'ai habité ici depuis deux ans.", yes: "J'habite ici depuis deux ans.", en: 'You still live here, so the present, as in Polish.', pl: 'Nadal tu mieszkasz, więc czas teraźniejszy, jak po polsku.' },
      { no: 'Je pars en deux jours.', yes: 'Je pars dans deux jours.', en: '_Za dwa dni_ is *dans*. *En deux jours* tells how long something takes.', pl: '_Za dwa dni_ to *dans*. *En deux jours* mówi, ile coś trwa.' },
      { no: "Je l'ai vue depuis trois jours.", yes: "Je l'ai vue il y a trois jours.", en: 'Seeing her was one moment, so say how long ago it was: *il y a*.', pl: 'Spotkanie to jeden moment, więc mów, jak dawno temu: *il y a*.' },
    ],
    exercises: [
      { type: 'mc', q: "J'apprends le français ___ un an. (od roku)", options: ['depuis', 'il y a', 'pendant'], answer: 'depuis',
        why: { en: 'You are still learning: *depuis* with the present. Polish _uczę się od roku_ works the same way.', pl: 'Nadal się uczysz: *depuis* z czasem teraźniejszym. Tak samo jak _uczę się od roku_.' } },
      { type: 'mc', q: 'Il est parti ___ dix minutes. (temu)', options: ['il y a', 'depuis', 'dans'], answer: 'il y a',
        why: { en: 'He left at one moment, ten minutes back: _temu_ is *il y a*, before the time.', pl: 'Wyszedł w jednym momencie, dziesięć minut temu: _temu_ to *il y a*, przed określeniem czasu.' } },
      { type: 'mc', q: 'Le train part ___ cinq minutes. (za)', options: ['dans', 'en', 'il y a'], answer: 'dans',
        why: { en: 'It will happen five minutes from now: _za_ is *dans*.', pl: 'Stanie się to za pięć minut: _za_ to *dans*.' } },
      { type: 'mc', q: "J'ai fait le travail ___ une heure. (w godzinę)", options: ['en', 'dans', 'depuis'], answer: 'en',
        why: { en: 'The job needed an hour: _w godzinę_ is *en*. *Dans une heure* would mean “an hour from now”.', pl: 'Praca zajęła godzinę: _w godzinę_ to *en*. *Dans une heure* znaczyłoby „za godzinę”.' } },
      { type: 'cloze', fr: 'Nous avons parlé {pendant} deux heures.', en: 'We talked for two hours.', pl: 'Rozmawialiśmy przez dwie godziny.', hint: 'for (finished)',
        why: { en: 'The talk is over and lasted two hours: *pendant*, with the passé composé.', pl: 'Rozmowa się skończyła i trwała dwie godziny: *pendant*, z passé composé.' } },
      { type: 'cloze', fr: 'Elle habite à Paris {depuis} 2020.', en: 'She has lived in Paris since 2020.', pl: 'Mieszka w Paryżu od 2020 roku.', hint: 'since',
        why: { en: 'She moved there in 2020 and still lives there: *depuis* + the starting point, verb in the present.', pl: 'Zamieszkała tam w 2020 roku i nadal mieszka: *depuis* + punkt początkowy, czasownik w czasie teraźniejszym.' } },
      { type: 'cloze', fr: "Je l'ai vu il {y} a une semaine.", en: 'I saw him a week ago.', pl: 'Widziałam go tydzień temu.', hint: 'il ___ a',
        why: { en: '*Il y a une semaine* is “a week ago”. The same *il y a* also means “there is”; the time after it shows which one it is.', pl: '*Il y a une semaine* to „tydzień temu”. To samo *il y a* znaczy też „jest”; rozstrzyga określenie czasu po nim.' } },
      { type: 'type', en: 'in two days (from now)', pl: 'za dwa dni', answer: 'dans deux jours',
        why: { en: 'From now: *dans*. *En deux jours* would be how long something takes.', pl: 'Od teraz: _za_, więc *dans*. *En deux jours* mówiłoby, ile coś trwa.' } },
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
    how: [
      { en: 'Ask what the word describes. A noun needs an adjective (_dobry_, *bon*). A verb needs an adverb (_dobrze_, *bien*).', pl: 'Zapytaj, co słowo określa. Rzeczownik wymaga przymiotnika (_dobry_, *bon*). Czasownik wymaga przysłówka (_dobrze_, *bien*).' },
      { en: 'Make the adverb from the feminine adjective: *lente* + *-ment*. If the masculine ends in a vowel, start from that: *vrai, vraiment*.', pl: 'Przysłówek utwórz od żeńskiej formy przymiotnika: *lente* + *-ment*. Jeśli męska kończy się samogłoską, zacznij od niej: *vrai, vraiment*.' },
      { en: '*-ant* becomes *-amment*, *-ent* becomes *-emment*: *constant, constamment*; *évident, évidemment*.', pl: '*-ant* zmienia się w *-amment*, *-ent* w *-emment*: *constant, constamment*; *évident, évidemment*.' },
      { en: "Place it after a simple verb (*elle chante bien*), but between auxiliary and participle when it is short: *j'ai bien dormi*.", pl: "Postaw go po prostym czasowniku (*elle chante bien*), a krótki między posiłkowym a imiesłowem: *j'ai bien dormi*." },
    ],
    traps: [
      { no: 'Elle parle bon français.', yes: 'Elle parle bien français.', en: 'It tells how she speaks: _dobrze_, so *bien*.', pl: 'Mowa o tym, jak mówi: _dobrze_, więc *bien*.' },
      { no: 'Elle parle lente.', yes: 'Elle parle lentement.', en: 'The verb needs an adverb: _wolno_, not _wolna_.', pl: 'Czasownik wymaga przysłówka: _wolno_, a nie _wolna_.' },
      { no: 'gentilment', yes: 'gentiment', en: 'A few adverbs are irregular: *gentil, gentiment*; *bref, brièvement*.', pl: 'Kilka przysłówków jest nieregularnych: *gentil, gentiment*; *bref, brièvement*.' },
    ],
    exercises: [
      { type: 'cloze', fr: "Parlez plus {lentement}, s'il vous plaît.", en: 'Speak more slowly, please.', pl: 'Proszę mówić wolniej.', hint: 'lent',
        why: { en: '*Lent*, feminine *lente*, + *-ment*. It describes how to speak, so an adverb is needed.', pl: '*Lent*, żeński *lente*, + *-ment*. Określa, jak mówić, więc potrzebny jest przysłówek.' } },
      { type: 'cloze', fr: '{Heureusement}, il ne pleut pas.', en: 'Luckily, it is not raining.', pl: 'Na szczęście nie pada.', hint: 'heureux',
        why: { en: '*Heureux*, feminine *heureuse*, + *-ment*. At the start of a sentence it means _na szczęście_.', pl: '*Heureux*, żeński *heureuse*, + *-ment*. Na początku zdania znaczy _na szczęście_.' } },
      { type: 'cloze', fr: 'Tu parles très {bien} français !', en: 'You speak French very well!', pl: 'Bardzo dobrze mówisz po francusku!', hint: 'well',
        why: { en: 'How do you speak? Well: _dobrze_, *bien*. *Bon* would have to describe a noun.', pl: 'Jak mówisz? Dobrze: *bien*. *Bon* musiałoby określać rzeczownik.' } },
      { type: 'cloze', fr: "C'est {vraiment} gentil.", en: 'That is really kind.', pl: 'To naprawdę miłe.', hint: 'vrai',
        why: { en: '*Vrai* already ends in a vowel, so *-ment* joins the masculine: *vraiment*, not *vraiement*.', pl: '*Vrai* kończy się już samogłoską, więc *-ment* dołącza do formy męskiej: *vraiment*, nie *vraiement*.' } },
      { type: 'mc', q: 'Ce gâteau est très ___ !', options: ['bon', 'bien'], answer: 'bon',
        why: { en: 'The cake is a noun and *est* links it to an adjective: _dobre_, *bon*. *Ce gâteau est bien* would sound odd for taste.', pl: 'Ciasto to rzeczownik, a *est* łączy je z przymiotnikiem: _dobre_, *bon*. O smaku nie mówi się *bien*.' } },
      { type: 'mc', q: 'Il chante ___.', options: ['bien', 'bon'], answer: 'bien',
        why: { en: 'It describes singing, a verb: _dobrze_, *bien*.', pl: 'Określa śpiewanie, czyli czasownik: _dobrze_, *bien*.' } },
      { type: 'mc', q: 'évident → ', options: ['évidemment', 'évidentement', 'évidamment'], answer: 'évidemment',
        why: { en: "*-ent* turns into *-emment*, with two m's, and the first e is said like a: [evidamɑ̃].", pl: '*-ent* zmienia się w *-emment*, przez dwa m, a pierwsze e czyta się jak a: [evidamɑ̃].' } },
      { type: 'mc', q: "J'ai ___ dormi. (well)", options: ['bien', 'bon'], answer: 'bien',
        why: { en: 'How did you sleep? _Dobrze_: *bien*, and it stands between *ai* and *dormi*.', pl: 'Jak spałaś? _Dobrze_: *bien*, a stoi między *ai* a *dormi*.' } },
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
    how: [
      { en: '*Tout* agrees with the noun and keeps the article after it: *tout le temps, toute la nuit, tous les jours, toutes les nuits*.', pl: '*Tout* zgadza się z rzeczownikiem, a po nim zostaje rodzajnik: *tout le temps, toute la nuit, tous les jours, toutes les nuits*.' },
      { en: 'Singular means the whole of one thing, plural means every one: *toute la semaine* is all week, *toutes les semaines* is every week.', pl: 'Liczba pojedyncza to cała jedna rzecz, mnoga to każda: *toute la semaine* to cały tydzień, *toutes les semaines* to co tydzień.' },
      { en: '*Chaque* is always singular and has no article: *chaque jour*. *Quelques* and *plusieurs* are always plural.', pl: '*Chaque* zawsze jest w liczbie pojedynczej i bez rodzajnika: *chaque jour*. *Quelques* i *plusieurs* zawsze w mnogiej.' },
      { en: "After *quelque chose, rien, quelqu'un*, an adjective needs *de*: *quelque chose de bon*.", pl: "Po *quelque chose, rien, quelqu'un* przymiotnik potrzebuje *de*: *quelque chose de bon*." },
    ],
    traps: [
      { no: 'chaque jours', yes: 'chaque jour', en: '*Chaque* works like _każdy_: one at a time, so singular.', pl: '*Chaque* działa jak _każdy_: po jednym, więc liczba pojedyncza.' },
      { no: 'tous jours', yes: 'tous les jours', en: 'The article may not be skipped: literally “all the days”. *Toujours* in one word means always.', pl: 'Rodzajnika nie można pominąć: dosłownie „wszystkie dni”. *Toujours* pisane razem znaczy zawsze.' },
      { no: 'quelque chose bon', yes: 'quelque chose de bon', en: 'Like the Polish genitive: _coś dobrego_.', pl: 'Jak polski dopełniacz: _coś dobrego_.' },
    ],
    exercises: [
      { type: 'mc', q: '___ les jours', options: ['tous', 'toutes', 'tout'], answer: 'tous',
        why: { en: '*Jours* is masculine plural: *tous*. Together it means every day.', pl: '*Jours* to liczba mnoga męska: *tous*. Razem znaczy codziennie.' } },
      { type: 'mc', q: '___ la journée', options: ['toute', 'tout', 'toutes'], answer: 'toute',
        why: { en: '*Journée* is feminine singular: *toute la journée*, the whole day long.', pl: '*Journée* to liczba pojedyncza żeńska: *toute la journée*, cały dzień.' } },
      { type: 'mc', q: '___ jour (każdy)', options: ['chaque', 'chaques', 'tous'], answer: 'chaque',
        why: { en: 'No article and a singular noun: *chaque*. *Tous* would need *les jours*. *Chaques* does not exist.', pl: 'Bez rodzajnika i liczba pojedyncza: *chaque*. *Tous* wymagałoby *les jours*. *Chaques* nie istnieje.' } },
      { type: 'cloze', fr: "J'ai {quelques} questions.", en: 'I have a few questions.', pl: 'Mam kilka pytań.', hint: 'a few',
        why: { en: 'A small number of them: *quelques*, with -s and a plural noun. *Quelque chose* is a different expression.', pl: 'Kilka sztuk: *quelques*, z -s i rzeczownikiem w liczbie mnogiej. *Quelque chose* to inne wyrażenie.' } },
      { type: 'cloze', fr: "Il y a {quelqu'un} ?", en: 'Is anybody there?', pl: 'Jest tu ktoś?', hint: 'somebody',
        why: { en: "A person: *quelqu'un*. A thing would be *quelque chose*.", pl: "Osoba: *quelqu'un*. O rzeczy byłoby *quelque chose*." } },
      { type: 'cloze', fr: 'Je voudrais quelque chose {de} chaud.', en: 'I would like something hot.', pl: 'Chciałabym coś ciepłego.', hint: '+ adjective',
        why: { en: '*Quelque chose* + *de* + masculine adjective. It is the pattern of _coś ciepłego_.', pl: '*Quelque chose* + *de* + przymiotnik męski. Wzór jak w _coś ciepłego_.' } },
      { type: 'cloze', fr: 'Ils sont {tous} venus.', en: 'They all came.', pl: 'Wszyscy przyszli.', hint: 'all',
        why: { en: '*Tous* refers to *ils*, masculine plural. Standing alone it is said with the s: [tus].', pl: '*Tous* odnosi się do *ils*, liczba mnoga męska. Gdy stoi samo, wymawia się s: [tus].' } },
      { type: 'type', en: 'every week', pl: 'co tydzień', answer: 'toutes les semaines / chaque semaine',
        why: { en: '*Semaines* is feminine plural: *toutes les semaines*. *Chaque semaine* means the same.', pl: '*Semaines* to liczba mnoga żeńska: *toutes les semaines*. *Chaque semaine* znaczy to samo.' } },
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
    how: [
      { en: 'Take the future stem of the verb: *parler-, finir-, prendr-*, or the irregular *ser-, aur-, ir-, fer-, pourr-, voudr-, devr-*.', pl: 'Weź temat czasu przyszłego: *parler-, finir-, prendr-* albo nieregularny *ser-, aur-, ir-, fer-, pourr-, voudr-, devr-*.' },
      { en: 'Add the endings of the imparfait: *-ais, -ais, -ait, -ions, -iez, -aient*. So the form is half future, half past.', pl: 'Dodaj końcówki imparfait: *-ais, -ais, -ait, -ions, -iez, -aient*. Forma jest więc w połowie przyszła, w połowie przeszła.' },
      { en: 'Look for _-by_ in Polish: _chciałabym, powinnaś, można by_. If it is there, you most likely need the conditional.', pl: 'Poszukaj w polskim zdaniu cząstki _-by_: _chciałabym, powinnaś, można by_. Jeśli jest, najpewniej potrzebujesz conditionnel.' },
    ],
    traps: [
      { no: 'je voudrai un café', yes: 'je voudrais un café', en: 'Without the -s it is the future: “I will want a coffee”.', pl: 'Bez -s to czas przyszły: „będę chciała kawę”.' },
      { no: 'À ta place, je faisais autrement.', yes: 'À ta place, je ferais autrement.', en: 'Same endings, different stem: *fais-* is the past, *fer-* the conditional.', pl: 'Te same końcówki, inny temat: *fais-* to przeszłość, *fer-* to tryb przypuszczający.' },
      { no: "Si j'étais toi, je pars.", yes: "Si j'étais toi, je partirais.", en: "After *si j'étais toi* the advice stands in the conditional: _wyszłabym_.", pl: "Po *si j'étais toi* rada stoi w conditionnel: _wyszłabym_." },
    ],
    exercises: [
      { type: 'cloze', fr: 'Tu {devrais} te reposer.', en: 'You should rest.', pl: 'Powinnaś odpocząć.', hint: 'devoir',
        why: { en: '_Powinnaś_ is *devoir* in the conditional: stem *devr-* + *-ais*. The present *dois* would be the stronger _musisz_.', pl: '_Powinnaś_ to *devoir* w conditionnel: temat *devr-* + *-ais*. Teraźniejsze *dois* to mocniejsze _musisz_.' } },
      { type: 'cloze', fr: '{Pourriez}-vous répéter ?', en: 'Could you repeat?', pl: 'Czy mógłby pan powtórzyć?', hint: 'pouvoir, vous',
        why: { en: "_Czy mógłby pan…_: *pouvoir* has the stem *pourr-*, with two r's, and *vous* adds *-iez*. *Pouvez-vous* is correct too, only less polite.", pl: '_Czy mógłby pan…_: *pouvoir* ma temat *pourr-*, przez dwa r, a *vous* dodaje *-iez*. *Pouvez-vous* jest mniej uprzejme.' } },
      { type: 'cloze', fr: "J'{aimerais} vivre à Paris.", en: 'I would like to live in Paris.', pl: 'Chciałabym mieszkać w Paryżu.', hint: 'aimer',
        why: { en: "_Chciałabym_: the regular stem *aimer-* + *-ais*. *J'aime* would only say that you like it.", pl: "_Chciałabym_: regularny temat *aimer-* + *-ais*. *J'aime* mówiłoby tylko, że to lubisz." } },
      { type: 'cloze', fr: 'À ta place, je {serais} prudente.', en: 'If I were you, I would be careful.', pl: 'Na twoim miejscu byłabym ostrożna.', hint: 'être',
        why: { en: '*À ta place* sets up something imagined: _byłabym_. *Être* has the stem *ser-*, plus *-ais*.', pl: '*À ta place* wprowadza coś wyobrażonego: _byłabym_. *Être* ma temat *ser-*, do tego *-ais*.' } },
      { type: 'cloze', fr: 'Il {faudrait} partir plus tôt.', en: 'We ought to leave earlier.', pl: 'Trzeba by wyjechać wcześniej.', hint: 'il faut',
        why: { en: '_Trzeba by_: *il faut* has the stem *faudr-* + *-ait*.', pl: '_Trzeba by_: *il faut* ma temat *faudr-* + *-ait*.' } },
      { type: 'mc', q: 'faire, nous (conditional)', options: ['nous ferions', 'nous faisions', 'nous ferons'], answer: 'nous ferions',
        why: { en: '*Fer-* + *-ions*. *Faisions* has the past stem (_robiliśmy_), *ferons* has the future ending (_zrobimy_).', pl: '*Fer-* + *-ions*. *Faisions* ma temat przeszły (_robiliśmy_), a *ferons* końcówkę przyszłą (_zrobimy_).' } },
      { type: 'mc', q: 'The most polite way to ask for something:', options: ['Je voudrais…', 'Je veux…', 'Je voudrai…'], answer: 'Je voudrais…',
        why: { en: '*Je voudrais* is _chciałabym_. *Je veux* sounds demanding, and *je voudrai* is the future.', pl: '*Je voudrais* to _chciałabym_. *Je veux* brzmi jak żądanie, a *je voudrai* to czas przyszły.' } },
      { type: 'type', en: 'I would come.', pl: 'Przyszłabym.', answer: 'je viendrais',
        why: { en: '*Venir* has the stem *viendr-* + *-ais*: _przyszłabym_. *Je viendrai* without -s is a promise: I will come.', pl: '*Venir* ma temat *viendr-* + *-ais*: _przyszłabym_. *Je viendrai* bez -s to obietnica: przyjdę.' } },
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
    how: [
      { en: 'Decide: _jeśli_ or _gdyby_? A real possibility or something only imagined?', pl: 'Zdecyduj: _jeśli_ czy _gdyby_? Prawdziwa możliwość czy tylko wyobrażenie?' },
      { en: "_Jeśli_: present after *si*, future (or an order) in the other half. *S'il pleut, je resterai.*", pl: "_Jeśli_: po *si* czas teraźniejszy, w drugiej połowie przyszły (albo rozkaz). *S'il pleut, je resterai.*" },
      { en: "_Gdyby_: imparfait after *si*, conditional in the other half. *Si j'avais le temps, je lirais.*", pl: "_Gdyby_: po *si* imparfait, w drugiej połowie conditionnel. *Si j'avais le temps, je lirais.*" },
      { en: "The halves can change places, but the tense stays with its half: *Je lirais si j'avais le temps.*", pl: "Połowy mogą zamienić się miejscami, ale czas zostaje przy swojej: *Je lirais si j'avais le temps.*" },
    ],
    traps: [
      { no: "Si j'aurais le temps…", yes: "Si j'avais le temps…", en: '_Gdybym miała_ has _-by_ in it, but French never puts the conditional after *si*.', pl: '_Gdybym miała_ zawiera _-by_, ale po *si* nigdy nie ma conditionnel.' },
      { no: "S'il pleuvra demain…", yes: "S'il pleut demain…", en: 'Even about tomorrow, *si* takes the present. Polish _jeśli będzie padać_ misleads here.', pl: 'Nawet o jutrze *si* ma czas teraźniejszy. Polskie _jeśli będzie padać_ tu myli.' },
      { no: 'Si il vient…', yes: "S'il vient…", en: "*Si* shrinks only before *il* and *ils*: *s'il*, but *si elle, si on*.", pl: "*Si* skraca się tylko przed *il* i *ils*: *s'il*, ale *si elle, si on*." },
    ],
    exercises: [
      { type: 'mc', q: "S'il pleut demain, je ___ à la maison.", options: ['resterai', 'resterais', 'restais'], answer: 'resterai',
        why: { en: "*S'il pleut* is the present, a real possibility, so the other half is future: *resterai*. *Resterais* would need *s'il pleuvait*.", pl: "*S'il pleut* to czas teraźniejszy, realna możliwość, więc druga połowa jest przyszła: *resterai*. *Resterais* wymagałoby *s'il pleuvait*." } },
      { type: 'mc', q: "Si j'___ riche, j'achèterais une maison.", options: ['étais', 'serais', 'suis'], answer: 'étais',
        why: { en: "*J'achèterais* is conditional, so the *si* half is imparfait: *étais*. *Serais* right after *si* is the classic mistake.", pl: "*J'achèterais* to conditionnel, więc w połowie z *si* jest imparfait: *étais*. *Serais* zaraz po *si* to klasyczny błąd." } },
      { type: 'mc', q: 'Si tu venais, je ___ contente.', options: ['serais', 'serai', 'suis'], answer: 'serais',
        why: { en: '*Si tu venais* is imparfait: imagined. So the result is conditional: *serais*, _byłabym zadowolona_.', pl: '*Si tu venais* to imparfait: wyobrażenie. Skutek jest więc w conditionnel: *serais*, _byłabym zadowolona_.' } },
      { type: 'cloze', fr: "Si j'{avais} le temps, je lirais plus.", en: 'If I had time, I would read more.', pl: 'Gdybym miała czas, czytałabym więcej.', hint: 'avoir',
        why: { en: '*Je lirais* in the other half points to the imparfait after *si*: *avais*.', pl: '*Je lirais* w drugiej połowie wskazuje na imparfait po *si*: *avais*.' } },
      { type: 'cloze', fr: "S'il fait beau, nous {irons} à la plage.", en: 'If the weather is nice, we will go to the beach.', pl: 'Jeśli będzie ładnie, pójdziemy na plażę.', hint: 'aller',
        why: { en: "*S'il fait beau* is a real possibility in the present, so the future follows: *irons*, from *aller*.", pl: "*S'il fait beau* to realna możliwość w czasie teraźniejszym, więc dalej przyszły: *irons*, od *aller*." } },
      { type: 'cloze', fr: 'Si on {partait} ce soir ?', en: 'How about leaving tonight?', pl: 'Może wyjedziemy dziś wieczorem?', hint: 'partir',
        why: { en: '*Si on* + imparfait makes a suggestion: _a gdybyśmy tak…_ *On* takes the *il* form: *partait*.', pl: '*Si on* + imparfait to propozycja: _a gdybyśmy tak…_ *On* ma formę *il*: *partait*.' } },
      { type: 'cloze', fr: "Qu'est-ce que tu {ferais} si tu gagnais au loto ?", en: 'What would you do if you won the lottery?', pl: 'Co byś zrobiła, gdybyś wygrała w totka?', hint: 'faire',
        why: { en: '*Si tu gagnais* is imparfait, so the question about the result is conditional: *fer-* + *-ais*.', pl: '*Si tu gagnais* to imparfait, więc pytanie o skutek jest w conditionnel: *fer-* + *-ais*.' } },
      { type: 'type', en: 'If I could, I would come.', pl: 'Gdybym mogła, przyszłabym.', answer: 'si je pouvais, je viendrais',
        why: { en: 'Both halves of _gdybym mogła, przyszłabym_: imparfait after *si* (*pouvais*), conditional in the result (*viendrais*).', pl: 'Obie połowy _gdybym mogła, przyszłabym_: po *si* imparfait (*pouvais*), w skutku conditionnel (*viendrais*).' } },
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
    how: [
      { en: 'Find the two past moments and ask which came first. The earlier one gets the plus-que-parfait.', pl: 'Znajdź dwa momenty w przeszłości i zapytaj, który był pierwszy. Wcześniejszy dostaje plus-que-parfait.' },
      { en: "Take *avoir* or *être* in the imparfait, the same auxiliary as in the passé composé: *j'avais, j'étais*.", pl: "Weź *avoir* lub *être* w imparfait, ten sam czasownik posiłkowy co w passé composé: *j'avais, j'étais*." },
      { en: 'Add the participle, and with *être* let it agree: *elle était partie*. *Déjà* goes in between: *il avait déjà mangé*.', pl: 'Dodaj imiesłów, a przy *être* go uzgodnij: *elle était partie*. *Déjà* stoi pośrodku: *il avait déjà mangé*.' },
    ],
    traps: [
      { no: 'Quand je suis arrivée, il est déjà parti.', yes: 'Quand je suis arrivée, il était déjà parti.', en: 'He left before you came, so his leaving goes one step further back.', pl: 'Wyszedł, zanim przyszłaś, więc jego wyjście cofa się o jeden krok.' },
      { no: 'il avait parti', yes: 'il était parti', en: '*Partir* takes *être* in every compound tense.', pl: '*Partir* ma *être* we wszystkich czasach złożonych.' },
      { no: "Si j'aurais su !", yes: "Si j'avais su !", en: 'After *si* there is no conditional here either.', pl: 'Tu też po *si* nie ma conditionnel.' },
    ],
    exercises: [
      { type: 'cloze', fr: 'Quand je suis arrivée, il {était} déjà parti.', en: 'When I arrived, he had already left.', pl: 'Kiedy przyszłam, już wyszedł.', hint: 'être',
        why: { en: 'He had left before I arrived. *Partir* takes *être*, here in the imparfait: *était*.', pl: 'Wyszedł, zanim przyszłam. *Partir* ma *être*, tu w imparfait: *était*.' } },
      { type: 'cloze', fr: "Elle m'a dit qu'elle {avait} perdu ses clés.", en: 'She told me she had lost her keys.', pl: 'Powiedziała mi, że zgubiła klucze.', hint: 'avoir',
        why: { en: 'She lost them first and told me later. *Perdre* takes *avoir*: *avait perdu*.', pl: 'Najpierw zgubiła, potem powiedziała. *Perdre* ma *avoir*: *avait perdu*.' } },
      { type: 'cloze', fr: 'Nous avions {fini} avant midi.', en: 'We had finished before noon.', pl: 'Skończyliśmy przed południem.', hint: 'finir',
        why: { en: 'After *avions* you need the participle. *Finir* gives *fini*.', pl: 'Po *avions* musi stać imiesłów. *Finir* daje *fini*.' } },
      { type: 'cloze', fr: "Si j'avais {su} !", en: 'If only I had known!', pl: 'Gdybym tylko wiedziała!', hint: 'savoir',
        why: { en: 'The participle of *savoir* is *su*. The phrase stands alone as a sigh of regret: _gdybym wiedziała!_', pl: 'Imiesłów od *savoir* to *su*. Wyrażenie stoi samo jako westchnienie: _gdybym wiedziała!_' } },
      { type: 'mc', q: 'Ils ___ déjà mangé quand on est arrivés.', options: ['avaient', 'étaient', 'ont'], answer: 'avaient',
        why: { en: '*Manger* takes *avoir*, and the eating was over before we came: *avaient*. *Ont mangé* would put it on the same level.', pl: '*Manger* ma *avoir*, a jedzenie skończyło się przed naszym przyjściem: *avaient*. *Ont mangé* nie pokazałoby tej kolejności.' } },
      { type: 'mc', q: "Je ne savais pas qu'elle ___ partie.", options: ['était', 'avait', 'sera'], answer: 'était',
        why: { en: '*Partie* with its -e shows *être*, and it happened before the not knowing: *était*.', pl: '*Partie* z -e zdradza *être*, a zdarzyło się to wcześniej: *était*.' } },
      { type: 'mc', q: 'The plus-que-parfait is built with…', options: ['the imparfait of avoir / être + participle', 'the present of avoir / être + participle', 'the future stem + -ais'], answer: 'the imparfait of avoir / être + participle',
        why: { en: 'Imparfait of the auxiliary + participle. With the present of the auxiliary you get the passé composé.', pl: 'Imparfait czasownika posiłkowego + imiesłów. Z czasem teraźniejszym powstaje passé composé.' } },
      { type: 'type', en: 'I had forgotten.', pl: 'Zapomniałam (wcześniej).', answer: "j'avais oublié",
        why: { en: "*J'avais* + the participle of *oublier*, *oublié*. *J'ai oublié* would be plain “I forgot”.", pl: "*J'avais* + imiesłów od *oublier*, *oublié*. *J'ai oublié* to zwykłe „zapomniałam”." } },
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
    how: [
      { en: 'Look at what stands before *que*. *Il faut que* always calls for the subjunctive.', pl: 'Spójrz, co stoi przed *que*. *Il faut que* zawsze wymaga subjonctif.' },
      { en: 'Is the verb one of the seven irregulars? Then use *sois, aie, aille, fasse, puisse, sache, veuille*.', pl: 'Czasownik jest jednym z siedmiu nieregularnych? Wtedy *sois, aie, aille, fasse, puisse, sache, veuille*.' },
      { en: 'If not: the *ils* form without *-ent*, plus *-e, -es, -e, -ent*. *Ils finissent* gives *que je finisse*.', pl: 'Jeśli nie: forma *ils* bez *-ent* i końcówki *-e, -es, -e, -ent*. *Ils finissent* daje *que je finisse*.' },
      { en: 'For *nous* and *vous*, borrow the imparfait: *que nous prenions, que vous finissiez*.', pl: 'Dla *nous* i *vous* pożycz imparfait: *que nous prenions, que vous finissiez*.' },
    ],
    traps: [
      { no: 'Il faut que je pars.', yes: 'Il faut que je parte.', en: 'The present ending gives you away: in the subjunctive you hear the t.', pl: 'Zdradza cię końcówka czasu teraźniejszego: w subjonctif słychać t.' },
      { no: 'Il faut que tu es là.', yes: 'Il faut que tu sois là.', en: '*Être* has its own forms: *sois, sois, soit, soyons, soyez, soient*.', pl: '*Être* ma własne formy: *sois, sois, soit, soyons, soyez, soient*.' },
      { no: 'Il faut que travailler.', yes: 'Il faut travailler.', en: 'With no person, use the infinitive and no *que*: _trzeba pracować_.', pl: 'Bez osoby używaj bezokolicznika i bez *que*: _trzeba pracować_.' },
    ],
    exercises: [
      { type: 'cloze', fr: 'Il faut que je {parte}.', en: 'I have to go.', pl: 'Muszę iść.', hint: 'partir',
        why: { en: '*Ils partent* without *-ent* is *part-*, plus *-e*. Compare: *je pars* with a silent s, *que je parte* with a clear t.', pl: '*Ils partent* bez *-ent* to *part-*, do tego *-e*. Porównaj: *je pars* z niemym s i *que je parte* z wyraźnym t.' } },
      { type: 'cloze', fr: 'Il faut que tu {sois} à l’heure.', en: 'You have to be on time.', pl: 'Musisz być na czas.', hint: 'être',
        why: { en: '*Être* is irregular: *que tu sois*. *Tu es* is the indicative and cannot follow *il faut que*.', pl: '*Être* jest nieregularne: *que tu sois*. *Tu es* to tryb oznajmujący i nie może stać po *il faut que*.' } },
      { type: 'cloze', fr: 'Il faut que nous {fassions} les courses.', en: 'We have to do the shopping.', pl: 'Musimy zrobić zakupy.', hint: 'faire',
        why: { en: '*Faire* has the stem *fass-*, and *nous* adds *-ions*: *fassions*. *Faisions* is the imparfait.', pl: '*Faire* ma temat *fass-*, a *nous* dodaje *-ions*: *fassions*. *Faisions* to imparfait.' } },
      { type: 'cloze', fr: "Il faut qu'elle {aille} chez le médecin.", en: 'She has to go to the doctor.', pl: 'Ona musi iść do lekarza.', hint: 'aller',
        why: { en: "*Aller* is irregular: *qu'elle aille*, said [aj] like Polish _aj_.", pl: "*Aller* jest nieregularne: *qu'elle aille*, wymawiane [aj], jak polskie _aj_." } },
      { type: 'cloze', fr: 'Il faut que vous {ayez} vos passeports.', en: 'You need to have your passports.', pl: 'Musicie mieć paszporty.', hint: 'avoir',
        why: { en: '*Avoir* is irregular: *que vous ayez*, with y. Be careful not to write *avez*.', pl: '*Avoir* jest nieregularne: *que vous ayez*, z y. Uważaj, żeby nie napisać *avez*.' } },
      { type: 'mc', q: 'que je ___ (prendre)', options: ['prenne', 'prends', 'prendrai'], answer: 'prenne',
        why: { en: '*Ils prennent* without *-ent* + *-e*: *prenne*. *Prends* is the present, *prendrai* the future.', pl: '*Ils prennent* bez *-ent* + *-e*: *prenne*. *Prends* to czas teraźniejszy, *prendrai* przyszły.' } },
      { type: 'mc', q: 'que tu ___ (finir)', options: ['finisses', 'finis', 'finiras'], answer: 'finisses',
        why: { en: '*Ils finissent* without *-ent* + *-es*: *finisses*. *Finis* is the present.', pl: '*Ils finissent* bez *-ent* + *-es*: *finisses*. *Finis* to czas teraźniejszy.' } },
      { type: 'type', en: 'I have to work. (il faut que…)', pl: 'Muszę pracować.', answer: 'il faut que je travaille',
        why: { en: '*Il faut que* + subject + subjunctive. *Je travaille* looks the same in both moods, as with all -er verbs.', pl: '*Il faut que* + podmiot + subjonctif. *Je travaille* wygląda w obu trybach tak samo, jak u wszystkich czasowników na -er.' } },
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
    how: [
      { en: 'Test the Polish sentence. _Żeby, żebyś_: subjunctive. _Że_ after thinking, knowing, saying: indicative.', pl: 'Sprawdź polskie zdanie. _Żeby, żebyś_: subjonctif. _Że_ po myśleniu, wiedzy i mówieniu: tryb oznajmujący.' },
      { en: 'Feelings need care: _cieszę się, że_ has _że_, but French wants the subjunctive: *je suis contente que tu sois là*.', pl: 'Uważaj na uczucia: _cieszę się, że_ ma _że_, ale francuski wymaga subjonctif: *je suis contente que tu sois là*.' },
      { en: '*Penser, croire, trouver* are indicative when they affirm. In the negative they turn into doubt and take the subjunctive.', pl: '*Penser, croire, trouver* w zdaniu twierdzącym mają tryb oznajmujący. W przeczeniu stają się wątpliwością i mają subjonctif.' },
      { en: 'Is it the same person in both halves? Drop *que* and use the infinitive: *je veux partir*.', pl: 'Ta sama osoba w obu połowach? Usuń *que* i użyj bezokolicznika: *je veux partir*.' },
    ],
    traps: [
      { no: 'Je veux que tu viens.', yes: 'Je veux que tu viennes.', en: '*Vouloir que* is _chcę, żebyś_: a wish, not a fact.', pl: '*Vouloir que* to _chcę, żebyś_: życzenie, nie fakt.' },
      { no: "J'espère que tu ailles bien.", yes: "J'espère que tu vas bien.", en: 'Hope counts as a belief in French: indicative after *espérer*.', pl: 'Nadzieja jest po francusku rodzajem przekonania: po *espérer* tryb oznajmujący.' },
      { no: 'Je veux que je parte.', yes: 'Je veux partir.', en: 'The same person twice means infinitive, as in _chcę wyjść_.', pl: 'Dwa razy ta sama osoba to bezokolicznik, jak w _chcę wyjść_.' },
    ],
    exercises: [
      { type: 'mc', q: 'Je veux que tu ___ avec moi.', options: ['viennes', 'viens', 'viendras'], answer: 'viennes',
        why: { en: '_Chcę, żebyś przyszła_: wanting that someone else does something takes the subjunctive: *viennes*, from *ils viennent*.', pl: '_Chcę, żebyś przyszła_: chcesz, żeby ktoś coś zrobił, więc subjonctif: *viennes*, od *ils viennent*.' } },
      { type: 'mc', q: "Je pense qu'il ___ raison.", options: ['a', 'ait'], answer: 'a',
        why: { en: '*Je pense que* states an opinion as true: _myślę, że_, so the indicative *a*.', pl: '*Je pense que* podaje opinię jako prawdę: _myślę, że_, więc tryb oznajmujący *a*.' } },
      { type: 'mc', q: "Je ne pense pas qu'il ___ raison.", options: ['ait', 'a'], answer: 'ait',
        why: { en: '*Je ne pense pas que* is doubt: _nie sądzę, żeby_. So the subjunctive *ait*.', pl: '*Je ne pense pas que* to wątpliwość: _nie sądzę, żeby_. Stąd subjonctif *ait*.' } },
      { type: 'mc', q: 'J’espère que tu ___ bien.', options: ['vas', 'ailles'], answer: 'vas',
        why: { en: '*Espérer* is the exception among wishes: it takes the indicative, like _mam nadzieję, że_.', pl: '*Espérer* to wyjątek wśród życzeń: ma tryb oznajmujący, jak _mam nadzieję, że_.' } },
      { type: 'cloze', fr: 'Je suis contente que tu {sois} là.', en: "I'm glad you're here.", pl: 'Cieszę się, że jesteś.', hint: 'être',
        why: { en: 'A feeling about a fact: *content que* + subjunctive. Polish _że_ is no help here.', pl: 'Uczucie związane z faktem: *content que* + subjonctif. Polskie _że_ tu nie pomaga.' } },
      { type: 'cloze', fr: "J'ai peur qu'il {fasse} froid.", en: "I'm afraid it will be cold.", pl: 'Boję się, że będzie zimno.', hint: 'faire',
        why: { en: 'Fear takes the subjunctive: *fass-* + *-e*. Polish says it with _że będzie_, French has no future here.', pl: 'Strach wymaga subjonctif: *fass-* + *-e*. Po polsku jest _że będzie_, po francusku nie ma tu czasu przyszłego.' } },
      { type: 'cloze', fr: 'Mes parents veulent que je {sache} conduire.', en: 'My parents want me to know how to drive.', pl: 'Rodzice chcą, żebym umiała prowadzić.', hint: 'savoir',
        why: { en: 'The parents want, I am to know: two people, so *que* + subjunctive. *Savoir* gives *sache*.', pl: 'Chcą rodzice, a umieć mam ja: dwie osoby, więc *que* + subjonctif. *Savoir* daje *sache*.' } },
      { type: 'type', en: 'I want to leave.', pl: 'Chcę wyjść.', answer: 'je veux partir',
        why: { en: 'You want and you leave: one person, so the infinitive, without *que*.', pl: 'Ty chcesz i ty wychodzisz: jedna osoba, więc bezokolicznik, bez *que*.' } },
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
    how: [
      { en: 'See what follows the gap. A noun: *à cause de, grâce à, malgré*. A whole clause: *parce que, puisque, bien que, pour que, alors que*.', pl: 'Sprawdź, co stoi po luce. Rzeczownik: *à cause de, grâce à, malgré*. Całe zdanie: *parce que, puisque, bien que, pour que, alors que*.' },
      { en: 'For a cause, ask if the result is good or bad: *grâce à* (_dzięki_) or *à cause de* (_przez_).', pl: 'Przy przyczynie zapytaj, czy skutek jest dobry, czy zły: *grâce à* (_dzięki_) czy *à cause de* (_przez_).' },
      { en: '*Bien que* and *pour que* take the subjunctive. *Parce que, puisque, alors que* take the indicative.', pl: '*Bien que* i *pour que* mają subjonctif. *Parce que, puisque, alors que* mają tryb oznajmujący.' },
      { en: '*Pourtant* joins two complete sentences: _a jednak_.', pl: '*Pourtant* łączy dwa pełne zdania: _a jednak_.' },
    ],
    traps: [
      { no: 'malgré il pleut', yes: "bien qu'il pleuve", en: '*Malgré* takes a noun only: *malgré la pluie*. Before a clause use *bien que*.', pl: '*Malgré* łączy się tylko z rzeczownikiem: *malgré la pluie*. Przed zdaniem stoi *bien que*.' },
      { no: 'parce que la neige', yes: 'à cause de la neige', en: "*Parce que* needs a verb after it: *parce qu'il neige*.", pl: "*Parce que* wymaga po sobie czasownika: *parce qu'il neige*." },
      { no: 'pour que je comprendre', yes: 'pour comprendre', en: 'Same person: *pour* + infinitive. Two people: *pour que* + subjunctive.', pl: 'Ta sama osoba: *pour* + bezokolicznik. Dwie osoby: *pour que* + subjonctif.' },
    ],
    exercises: [
      { type: 'mc', q: '___ la pluie, on est sortis.', options: ['Malgré', 'Bien que', 'Pourtant'], answer: 'Malgré',
        why: { en: "Only a noun follows, *la pluie*, so *malgré*: _pomimo deszczu_. *Bien que* would need a verb: *bien qu'il pleuve*.", pl: "Po luce stoi tylko rzeczownik *la pluie*, więc *malgré*: _pomimo deszczu_. *Bien que* wymagałoby czasownika: *bien qu'il pleuve*." } },
      { type: 'mc', q: "Bien qu'il ___ tard, je travaille encore.", options: ['soit', 'est'], answer: 'soit',
        why: { en: '*Bien que* always takes the subjunctive, even though the late hour is a fact: *soit*.', pl: '*Bien que* zawsze ma subjonctif, choć późna pora jest faktem: *soit*.' } },
      { type: 'mc', q: "J'ai réussi ___ toi !", options: ['grâce à', 'à cause de'], answer: 'grâce à',
        why: { en: 'Passing is a good result: _dzięki tobie_, *grâce à*. *À cause de toi* would be a reproach.', pl: 'Sukces to dobry skutek: _dzięki tobie_, *grâce à*. *À cause de toi* byłoby wyrzutem.' } },
      { type: 'mc', q: 'Le train est en retard ___ la neige.', options: ['à cause de', 'grâce à', 'parce que'], answer: 'à cause de',
        why: { en: 'A delay is a bad result and a noun follows: *à cause de la neige*. *Parce que* needs a clause.', pl: 'Spóźnienie to zły skutek, a po luce stoi rzeczownik: *à cause de la neige*. *Parce que* wymaga zdania.' } },
      { type: 'cloze', fr: 'Je parle lentement {pour} que tu comprennes.', en: 'I speak slowly so that you understand.', pl: 'Mówię powoli, żebyś zrozumiała.', hint: 'so that',
        why: { en: '_Żebyś zrozumiała_: *pour que*, and after it the subjunctive *comprennes*. *Que* is already there.', pl: '_Żebyś zrozumiała_: *pour que*, a po nim subjonctif *comprennes*. *Que* już tu stoi.' } },
      { type: 'cloze', fr: "Il est riche, {pourtant} il n'est pas heureux.", en: "He is rich, yet he isn't happy.", pl: 'Jest bogaty, a jednak nie jest szczęśliwy.', hint: 'yet',
        why: { en: 'Two full sentences in contrast: _a jednak_, *pourtant*. *Malgré* cannot stand before a clause.', pl: 'Dwa pełne zdania w kontraście: _a jednak_, *pourtant*. *Malgré* nie może stać przed zdaniem.' } },
      { type: 'cloze', fr: '{Puisque} tu es là, aide-moi.', en: "Since you're here, help me.", pl: 'Skoro tu jesteś, pomóż mi.', hint: 'since',
        why: { en: 'A reason both of you already know: _skoro_, *puisque*. *Parce que* would give new information.', pl: 'Powód, który oboje znacie: _skoro_, *puisque*. *Parce que* podawałoby nową informację.' } },
      { type: 'type', en: 'thanks to you', pl: 'dzięki tobie', answer: 'grâce à toi',
        why: { en: '*Grâce à* + the strong pronoun *toi*. After a preposition it is never *te* or *tu*.', pl: '*Grâce à* + mocny zaimek *toi*. Po przyimku nigdy nie ma *te* ani *tu*.' } },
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
    how: [
      { en: 'Think of the verb with its preposition. Is it *parler de, avoir besoin de, rêver de, se souvenir de, être fier de*? Then *dont*.', pl: 'Pomyśl o czasowniku razem z przyimkiem. Czy to *parler de, avoir besoin de, rêver de, se souvenir de, être fier de*? Wtedy *dont*.' },
      { en: 'Is it “whose”? Also *dont*, and the noun keeps its article: *une amie dont le frère est médecin*.', pl: 'Znaczy _którego, której_ (czyj)? Też *dont*, a rzeczownik zachowuje rodzajnik: *une amie dont le frère est médecin*.' },
      { en: 'No noun before it, only _to, co_? Use *ce* + *qui* before a verb, *ce* + *que* before a subject.', pl: 'Nie ma przed tym rzeczownika, tylko _to, co_? Użyj *ce* + *qui* przed czasownikiem, *ce* + *que* przed podmiotem.' },
    ],
    traps: [
      { no: "le livre que j'ai besoin", yes: "le livre dont j'ai besoin", en: '*Avoir besoin de*: the *de* cannot vanish, it hides inside *dont*.', pl: '*Avoir besoin de*: *de* nie może zniknąć, kryje się w *dont*.' },
      { no: 'Je ne sais pas que tu veux.', yes: 'Je ne sais pas ce que tu veux.', en: '“What” in the middle of a sentence is *ce que*. *Que* alone would be “that”.', pl: '„Co” w środku zdania to *ce que*. Samo *que* znaczy „że”.' },
      { no: 'une amie dont son frère', yes: 'une amie dont le frère', en: '*Dont* already says whose, so no *son*.', pl: '*Dont* mówi już, czyj, więc bez *son*.' },
    ],
    exercises: [
      { type: 'mc', q: 'Le livre ___ je t’ai parlé.', options: ['dont', 'que', 'où'], answer: 'dont',
        why: { en: '*Parler de quelque chose*: the *de* turns *que* into *dont*. _Książka, o której ci mówiłam_.', pl: '*Parler de quelque chose*: *de* zmienia *que* w *dont*. _Książka, o której ci mówiłam_.' } },
      { type: 'mc', q: "Voilà l'outil ___ j'ai besoin.", options: ['dont', 'que', 'qui'], answer: 'dont',
        why: { en: '*Avoir besoin de* always carries *de*, so *dont*. Polish _potrzebuję czegoś_ has a genitive here, a good hint.', pl: '*Avoir besoin de* zawsze ma *de*, więc *dont*. Polskie _potrzebuję czegoś_ ma dopełniacz, to dobra podpowiedź.' } },
      { type: 'mc', q: '___ me plaît, c’est le calme.', options: ['Ce qui', 'Ce que', 'Qui'], answer: 'Ce qui',
        why: { en: 'The verb *me plaît* follows, so the word is the subject: *ce qui*. _To, co mi się podoba_.', pl: 'Dalej stoi czasownik *me plaît*, więc słowo jest podmiotem: *ce qui*. _To, co mi się podoba_.' } },
      { type: 'mc', q: 'Dis-moi ___ tu penses.', options: ['ce que', 'ce qui', 'que'], answer: 'ce que',
        why: { en: '*Tu penses* follows: a new subject, so the object *ce que*.', pl: 'Dalej stoi *tu penses*: nowy podmiot, więc dopełnienie *ce que*.' } },
      { type: 'cloze', fr: "J'ai une amie {dont} le père est pilote.", en: 'I have a friend whose father is a pilot.', pl: 'Mam przyjaciółkę, której tata jest pilotem.', hint: 'whose',
        why: { en: 'Whose father: _której ojciec_, *dont le père*. The article stays, and no *son* is added.', pl: 'Czyj ojciec: _której ojciec_, *dont le père*. Rodzajnik zostaje i nie dodaje się *son*.' } },
      { type: 'cloze', fr: 'Fais ce {que} tu veux.', en: 'Do what you want.', pl: 'Rób, co chcesz.', hint: 'object',
        why: { en: '*Ce* + *que*, because *tu* follows: you want it, so it is the object.', pl: '*Ce* + *que*, bo dalej stoi *tu*: ty tego chcesz, więc to dopełnienie.' } },
      { type: 'cloze', fr: "C'est la ville {dont} je rêve.", en: 'It is the town I dream of.', pl: 'To miasto, o którym marzę.', hint: 'rêver de',
        why: { en: '*Rêver de*: the preposition asks for *dont*. English puts “of” last, French cannot.', pl: '*Rêver de*: przyimek wymaga *dont*. _O którym marzę_.' } },
      { type: 'type', en: 'what I want', pl: 'to, czego chcę', answer: 'ce que je veux',
        why: { en: 'No noun to refer to, and *je* follows: *ce que je veux*, _to, czego chcę_.', pl: 'Nie ma rzeczownika, a dalej stoi *je*: *ce que je veux*, _to, czego chcę_.' } },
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
    how: [
      { en: 'Take the *nous* form of the present and swap *-ons* for *-ant*: *nous mangeons, mangeant*. Three differ: *étant, ayant, sachant*.', pl: 'Weź formę *nous* czasu teraźniejszego i zamień *-ons* na *-ant*: *nous mangeons, mangeant*. Trzy są inne: *étant, ayant, sachant*.' },
      { en: 'Put *en* in front. Together they mean _-ąc_: at the same time, or by doing so.', pl: 'Postaw przed tym *en*. Razem to polskie _-ąc_: w tym samym czasie albo dzięki czemuś.' },
      { en: 'Check that one person does both things. If not, use *pendant que*.', pl: 'Sprawdź, czy obie czynności robi ta sama osoba. Jeśli nie, użyj *pendant que*.' },
    ],
    traps: [
      { no: 'Je travaille en écouter la radio.', yes: 'Je travaille en écoutant la radio.', en: 'After most prepositions comes the infinitive, after *en* the form in *-ant*.', pl: 'Po większości przyimków stoi bezokolicznik, a po *en* forma na *-ant*.' },
      { no: 'Je suis mangeant.', yes: 'Je suis en train de manger.', en: '*-ant* does not make an English “-ing” tense. For “right now” use *en train de*.', pl: '*-ant* nie tworzy czasu. „Właśnie teraz” to *en train de*.' },
      { no: 'En sortant, il pleuvait.', yes: 'Quand je suis sortie, il pleuvait.', en: 'The rain did not go out. Two subjects, so *quand*. Polish teachers warn about _wychodząc, padało_ too.', pl: 'To nie deszcz wychodził. Dwa podmioty, więc *quand*. Po polsku _wychodząc, padało_ to ten sam błąd.' },
    ],
    exercises: [
      { type: 'cloze', fr: "J'écoute de la musique en {travaillant}.", en: 'I listen to music while working.', pl: 'Słucham muzyki, pracując.', hint: 'travailler',
        why: { en: '*Nous travaillons* gives *travaillant*. With *en*: _pracując_, both at the same time.', pl: '*Nous travaillons* daje *travaillant*. Z *en*: _pracując_, obie rzeczy naraz.' } },
      { type: 'cloze', fr: 'On apprend en {faisant} des erreurs.', en: 'You learn by making mistakes.', pl: 'Uczymy się, popełniając błędy.', hint: 'faire',
        why: { en: '*Nous faisons* gives *faisant*. Here *en* tells how you learn: _robiąc błędy_.', pl: '*Nous faisons* daje *faisant*. Tu *en* mówi, jak się uczymy: _robiąc błędy_.' } },
      { type: 'cloze', fr: "En {arrivant} à Paris, j'ai appelé ma mère.", en: 'When I arrived in Paris, I called my mum.', pl: 'Po przyjeździe do Paryża zadzwoniłam do mamy.', hint: 'arriver',
        why: { en: '*Nous arrivons* gives *arrivant*: _przyjeżdżając_, the moment it happened. I arrived and I called, one person.', pl: '*Nous arrivons* daje *arrivant*: _przyjeżdżając_. Przyjechałam i zadzwoniłam, jedna osoba.' } },
      { type: 'cloze', fr: 'Ne parle pas en {mangeant} !', en: "Don't talk while eating!", pl: 'Nie mów z pełnymi ustami!', hint: 'manger (nous mangeons)',
        why: { en: '*Nous mangeons* keeps its e, and so does *mangeant*, to keep the g soft before a.', pl: '*Nous mangeons* zachowuje e, więc *mangeant* też, żeby g przed a zostało miękkie.' } },
      { type: 'mc', q: 'en ___ (être)', options: ['étant', 'êtant', 'soyant'], answer: 'étant',
        why: { en: '*Être* is one of the three irregulars: *étant*, with an acute accent, like *été*.', pl: '*Être* to jeden z trzech nieregularnych: *étant*, z é, jak w *été*.' } },
      { type: 'mc', q: 'en ___ (finir)', options: ['finissant', 'finant', 'finisant'], answer: 'finissant',
        why: { en: '*Nous finissons* gives *finissant*, with the *-iss-* of the plural.', pl: '*Nous finissons* daje *finissant*, z *-iss-* z liczby mnogiej.' } },
      { type: 'mc', q: 'en ___ (avoir)', options: ['ayant', 'avant', 'avoyant'], answer: 'ayant',
        why: { en: '*Avoir* is irregular: *ayant*, with the y of *ayons*. *Avant* means “before”.', pl: '*Avoir* jest nieregularne: *ayant*, z y jak w *ayons*. *Avant* znaczy „przed”.' } },
      { type: 'type', en: 'while reading', pl: 'czytając', answer: 'en lisant',
        why: { en: '*Nous lisons* gives *lisant*, so *en lisant*: _czytając_.', pl: '*Nous lisons* daje *lisant*, więc *en lisant*: _czytając_.' } },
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
    how: [
      { en: 'Choose the link: statement *que*, yes or no question *si*, _co_ *ce que* or *ce qui*, other question words unchanged, an order *de* + infinitive.', pl: 'Wybierz łącznik: stwierdzenie *que*, pytanie na tak lub nie *si*, _co_ *ce que* lub *ce qui*, inne słowa pytające bez zmian, polecenie *de* + bezokolicznik.' },
      { en: "Change the people: *« Je suis malade »* becomes *elle dit qu'elle est malade*.", pl: "Zmień osoby: *« Je suis malade »* daje *elle dit qu'elle est malade*." },
      { en: 'Is the first verb in the past? Move the tense one step back: present to imparfait, passé composé to plus-que-parfait, future to conditional.', pl: 'Pierwszy czasownik jest w przeszłości? Cofnij czas o krok: teraźniejszy na imparfait, passé composé na plus-que-parfait, przyszły na conditionnel.' },
      { en: 'Use normal word order: no inversion, no *est-ce que*, no question mark.', pl: 'Zachowaj zwykły szyk: bez inwersji, bez *est-ce que*, bez znaku zapytania.' },
    ],
    traps: [
      { no: 'Il demande si est-ce que je viens.', yes: 'Il demande si je viens.', en: '*Si* replaces *est-ce que*, just as _czy_ does both jobs in Polish.', pl: '*Si* zastępuje *est-ce que*, tak jak w polskim oba zadania ma _czy_.' },
      { no: "Hier, il a dit qu'il est fatigué.", yes: "Hier, il a dit qu'il était fatigué.", en: 'Polish keeps the present, _że jest zmęczony_, French steps back.', pl: 'Polski zostawia czas teraźniejszy, _że jest zmęczony_, francuski go cofa.' },
      { no: "Il m'a dit que je pars.", yes: "Il m'a dit de partir.", en: 'An order is passed on with *de* + infinitive: _powiedział, żebym wyszła_.', pl: 'Polecenie przekazuje się przez *de* + bezokolicznik: _powiedział, żebym wyszła_.' },
    ],
    exercises: [
      { type: 'mc', q: '« Tu viens ? » → Il me demande ___ je viens.', options: ['si', 'que', 'ce que'], answer: 'si',
        why: { en: 'A yes or no question becomes _czy_: *si*. *Que* would report a statement.', pl: 'Pytanie na tak lub nie zmienia się w _czy_: *si*. *Que* przytaczałoby stwierdzenie.' } },
      { type: 'mc', q: '« Je suis malade. » → Hier, elle a dit qu’elle ___ malade.', options: ['était', 'sera', 'soit'], answer: 'était',
        why: { en: '*Elle a dit* is past, so the present *suis* steps back to the imparfait: *était*. Polish says _że jest_.', pl: '*Elle a dit* jest w przeszłości, więc *suis* cofa się do imparfait: *était*. Po polsku byłoby _że jest_.' } },
      { type: 'mc', q: '« Je viendrai. » → Il a dit qu’il ___.', options: ['viendrait', 'venait', 'vienne'], answer: 'viendrait',
        why: { en: 'After *il a dit*, the future *viendrai* turns into the conditional: *viendrait*, the “future seen from the past”.', pl: 'Po *il a dit* przyszłe *viendrai* zmienia się w conditionnel: *viendrait*, czyli przyszłość widziana z przeszłości.' } },
      { type: 'mc', q: '« Qu’est-ce que tu veux ? » → Il demande ___ je veux.', options: ['ce que', "qu'est-ce que", 'si'], answer: 'ce que',
        why: { en: "*Qu'est-ce que* belongs to direct questions. Inside a sentence it shrinks to *ce que*.", pl: "*Qu'est-ce que* należy do pytań bezpośrednich. Wewnątrz zdania zostaje *ce que*." } },
      { type: 'cloze', fr: "Il m'a dit {de} fermer la porte.", en: 'He told me to close the door.', pl: 'Kazał mi zamknąć drzwi.', hint: '+ infinitive',
        why: { en: 'He gave an order, _powiedział, żebym zamknęła_: *dire de* + infinitive.', pl: 'Wydał polecenie, _powiedział, żebym zamknęła_: *dire de* + bezokolicznik.' } },
      { type: 'cloze', fr: "Elle a dit qu'elle {avait} fini.", en: 'She said she had finished.', pl: 'Powiedziała, że skończyła.', hint: 'avoir',
        why: { en: "Her words were *« J'ai fini »*. After a past verb, the passé composé steps back: *avait fini*.", pl: "Jej słowa to *« J'ai fini »*. Po czasowniku w przeszłości passé composé się cofa: *avait fini*." } },
      { type: 'cloze', fr: 'Je me demande {où} il habite.', en: 'I wonder where he lives.', pl: 'Zastanawiam się, gdzie on mieszka.', hint: 'where',
        why: { en: 'Question words stay as they are, but the order becomes normal: *où il habite*, not *où habite-t-il*.', pl: 'Słowa pytające zostają, ale szyk staje się zwykły: *où il habite*, nie *où habite-t-il*.' } },
      { type: 'type', en: "She's asking if I'm coming.", pl: 'Pyta, czy przyjdę.', answer: 'elle demande si je viens',
        why: { en: '*Demander si* + normal order. The first verb is in the present, so nothing steps back.', pl: '*Demander si* + zwykły szyk. Pierwszy czasownik jest w teraźniejszym, więc nic się nie cofa.' } },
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
    how: [
      { en: 'Put the receiver of the action first and let *être* carry the tense: *est, a été, était, sera*.', pl: 'Postaw na początku to, co podlega czynności, a czas niech pokaże *être*: *est, a été, était, sera*.' },
      { en: 'Add the participle and let it agree with the subject: *la lettre est écrite*.', pl: 'Dodaj imiesłów i uzgodnij go z podmiotem: *la lettre est écrite*.' },
      { en: 'Name the doer with *par*, or leave the doer out.', pl: 'Wykonawcę podaj z *par* albo go pomiń.' },
      { en: 'In conversation, use *on* instead: *on a volé mon sac*. It is Polish _ukradziono_.', pl: 'W rozmowie użyj raczej *on*: *on a volé mon sac*. To polskie _ukradziono_.' },
    ],
    traps: [
      { no: 'La maison a construite.', yes: 'La maison a été construite.', en: 'Without *été* the house would be building something.', pl: 'Bez *été* wyszłoby, że to dom coś budował.' },
      { no: 'Je suis été volé.', yes: "On m'a volé.", en: "*Être* itself takes *avoir*: *j'ai été*. And with a person it is more natural to say *on m'a*…", pl: "Samo *être* ma *avoir*: *j'ai été*. A o osobie naturalniej powiedzieć *on m'a*…" },
      { no: 'écrit de Victor Hugo', yes: 'écrit par Victor Hugo', en: 'The doer of a passive comes with *par*, Polish _przez_.', pl: 'Wykonawca w stronie biernej ma *par*, po polsku _przez_.' },
    ],
    exercises: [
      { type: 'cloze', fr: 'Ce livre a été {écrit} par Victor Hugo.', en: 'This book was written by Victor Hugo.', pl: 'Ta książka została napisana przez Victora Hugo.', hint: 'écrire',
        why: { en: 'The participle of *écrire* is *écrit*. It agrees with *ce livre*, masculine singular, so nothing is added.', pl: 'Imiesłów od *écrire* to *écrit*. Zgadza się z *ce livre*, rodzaj męski, więc nic się nie dodaje.' } },
      { type: 'cloze', fr: 'La ville a été fondée {par} les Romains.', en: 'The town was founded by the Romans.', pl: 'Miasto zostało założone przez Rzymian.', hint: 'by',
        why: { en: 'The doer in a passive sentence is introduced by *par*: _przez Rzymian_.', pl: 'Wykonawcę w stronie biernej wprowadza *par*: _przez Rzymian_.' } },
      { type: 'cloze', fr: 'Les résultats {seront} publiés demain.', en: 'The results will be published tomorrow.', pl: 'Wyniki zostaną opublikowane jutro.', hint: 'être, future',
        why: { en: '*Demain* asks for the future, and the tense sits on *être*: *seront*. *Les résultats* is plural.', pl: '*Demain* wymaga czasu przyszłego, a czas pokazuje *être*: *seront*. *Les résultats* to liczba mnoga.' } },
      { type: 'cloze', fr: "{On} m'a volé mon portefeuille.", en: 'My wallet was stolen.', pl: 'Ukradziono mi portfel.', hint: 'impersonal',
        why: { en: 'Nobody knows who did it: *on*, like _ukradziono mi_. *Je suis volé* is not used for this.', pl: 'Nie wiadomo, kto to zrobił: *on*, jak _ukradziono mi_.' } },
      { type: 'mc', q: 'La lettre a été ___ hier.', options: ['envoyée', 'envoyé', 'envoyer'], answer: 'envoyée',
        why: { en: '*La lettre* is feminine and the participle follows *été*: *envoyée*. The infinitive *envoyer* cannot stand here.', pl: '*La lettre* jest żeńskie, a imiesłów stoi po *été*: *envoyée*. Bezokolicznik *envoyer* nie może tu stać.' } },
      { type: 'mc', q: 'The passive is built with…', options: ['être + participle', 'avoir + participle', 'aller + infinitive'], answer: 'être + participle',
        why: { en: '*Être* + participle. *Avoir* + participle is the ordinary past, *aller* + infinitive the future.', pl: '*Être* + imiesłów. *Avoir* + imiesłów to zwykły czas przeszły, *aller* + bezokolicznik przyszły.' } },
      { type: 'mc', q: 'Ce vin ___ boit frais. (is drunk)', options: ['se', 'est', 'a'], answer: 'se',
        why: { en: '*Se boire*: things “drink themselves”, as in _to wino pije się schłodzone_.', pl: '*Se boire*: tak jak w _to wino pije się schłodzone_.' } },
      { type: 'type', en: 'It is said that…', pl: 'Mówi się, że…', answer: 'on dit que',
        why: { en: '_Mówi się, że_: *on dit que*. *On* takes the *il* form.', pl: '_Mówi się, że_: *on dit que*. *On* ma formę *il*.' } },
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
    how: [
      { en: 'First the person who is not “third”: *me, te, se, nous, vous*.', pl: 'Najpierw osoba inna niż trzecia: *me, te, se, nous, vous*.' },
      { en: 'Then the thing: *le, la, les*. After it, a third person: *lui, leur*. So *te le*, but *le lui*.', pl: 'Potem rzecz: *le, la, les*. Po niej trzecia osoba: *lui, leur*. Czyli *te le*, ale *le lui*.' },
      { en: "Last come *y* and *en*, in this order: *il y en a, je t'en donne*.", pl: "Na końcu *y* i *en*, w tej kolejności: *il y en a, je t'en donne*." },
      { en: "In a positive order they follow the verb, thing before person: *donne-le-moi*. With *en*: *donne-m'en*.", pl: "W poleceniu twierdzącym stoją po czasowniku, rzecz przed osobą: *donne-le-moi*. Z *en*: *donne-m'en*." },
    ],
    traps: [
      { no: 'Je lui le donne.', yes: 'Je le lui donne.', en: 'Two third persons: the thing comes first.', pl: 'Dwie trzecie osoby: najpierw rzecz.' },
      { no: 'Il en y a.', yes: 'Il y en a.', en: "*Y* always comes before *en*. Think of the donkey's cry: *hi-han*, y-en.", pl: '*Y* zawsze stoi przed *en*. Francuskie dzieci pamiętają to po głosie osła: *hi-han*, czyli y-en.' },
      { no: 'Donne-moi-le !', yes: 'Donne-le-moi !', en: 'Thing, then person, as in “give it to me”.', pl: 'Najpierw rzecz, potem osoba. Odwrotnie niż w _daj mi to_.' },
    ],
    exercises: [
      { type: 'mc', q: 'Le livre, je ___ donne. (to you)', options: ['te le', 'le te', 'te lui'], answer: 'te le',
        why: { en: '*Te* comes before *le*: *je te le donne*. *Lui* would be to him or her.', pl: '*Te* stoi przed *le*: *je te le donne*. *Lui* znaczyłoby jemu lub jej.' } },
      { type: 'mc', q: "La lettre, je ___ envoie. (to her)", options: ['la lui', 'lui la', 'la leur'], answer: 'la lui',
        why: { en: 'Both are third person: the letter first, *la*, then the person, *lui*. *Leur* would be several people.', pl: 'Obie są trzecią osobą: najpierw list, *la*, potem osoba, *lui*. *Leur* oznaczałoby kilka osób.' } },
      { type: 'mc', q: 'Du pain ? Il ___ a encore.', options: ['y en', 'en y', 'en'], answer: 'y en',
        why: { en: '*Il y a* + *en* for *du pain*: *y* before *en*.', pl: '*Il y a* + *en* zamiast *du pain*: *y* przed *en*.' } },
      { type: 'mc', q: 'Give it to me!', options: ['Donne-le-moi !', 'Donne-moi-le !', 'Me le donne !'], answer: 'Donne-le-moi !',
        why: { en: 'In a positive order: verb, thing, person, with hyphens. *Me* becomes *moi*.', pl: 'W poleceniu twierdzącym: czasownik, rzecz, osoba, z łącznikami. *Me* zmienia się w *moi*.' } },
      { type: 'cloze', fr: 'Ton secret, je ne le {lui} dirai pas.', en: "Your secret — I won't tell him.", pl: 'Twojego sekretu mu nie powiem.', hint: 'to him',
        why: { en: 'You tell something *à* someone: *lui*. It follows *le*, because both are third person.', pl: 'Mówi się coś *à* komuś: *lui*. Stoi po *le*, bo oba zaimki są w trzeciej osobie.' } },
      { type: 'cloze', fr: 'Les photos ? Je {vous} les envoie ce soir.', en: "The photos? I'll send them to you tonight.", pl: 'Zdjęcia? Wyślę je wam dziś wieczorem.', hint: 'to you (plural)',
        why: { en: 'To you, plural or polite: *vous*, and it comes before *les*.', pl: 'Wam lub panu / pani: *vous*, i stoi przed *les*.' } },
      { type: 'cloze', fr: "Je t'{en} prie.", en: "You're welcome. / Go ahead.", pl: 'Proszę bardzo.', hint: 'fixed phrase',
        why: { en: "*Je vous en prie, je t'en prie* are fixed. *En* stands for “for it”.", pl: "*Je vous en prie, je t'en prie* to stałe wyrażenia: _proszę bardzo_." } },
      { type: 'type', en: "I'm giving it to him.", pl: 'Daję mu to.', answer: 'je le lui donne',
        why: { en: 'The thing first, *le*, then the third person, *lui*. With “to you” it would be *je te le donne*.', pl: 'Najpierw rzecz, *le*, potem trzecia osoba, *lui*. Przy „tobie” byłoby *je te le donne*.' } },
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
    how: [
      { en: 'Find the noun that is being replaced and its gender in French, not in Polish.', pl: 'Znajdź rzeczownik, który zastępujesz, i jego rodzaj po francusku, a nie po polsku.' },
      { en: '“Mine, yours”: article + form: *le mien, la mienne, les miens, les miennes*. Neither part can stand alone.', pl: '„Mój, twój” bez rzeczownika: rodzajnik + forma: *le mien, la mienne, les miens, les miennes*. Żadna część nie stoi sama.' },
      { en: '“The one”: *celui, celle, ceux, celles*. It must be followed by *-ci, -là, de…* or *qui, que, dont*.', pl: '„Ten”: *celui, celle, ceux, celles*. Musi po nim stać *-ci, -là, de…* albo *qui, que, dont*.' },
    ],
    traps: [
      { no: "C'est mien.", yes: "C'est le mien.", en: "The article belongs to it. You can also say *C'est à moi*.", pl: "Rodzajnik jest obowiązkowy. Można też powiedzieć *C'est à moi*." },
      { no: "C'est celui.", yes: "C'est celui-là.", en: '*Celui* cannot end a sentence. Add *-ci* or *-là*.', pl: '*Celui* nie może kończyć zdania. Dodaj *-ci* lub *-là*.' },
      { no: 'la voiture de Paul et la de Marie', yes: 'la voiture de Paul et celle de Marie', en: 'French cannot leave the article hanging. Use *celle de*.', pl: 'Rodzajnik nie może wisieć sam. Użyj *celle de*.' },
    ],
    exercises: [
      { type: 'mc', q: "Ce n'est pas ta valise, c'est ___. (mine)", options: ['la mienne', 'le mien', 'ma'], answer: 'la mienne',
        why: { en: '*Valise* is feminine: *la mienne*. *Ma* needs a noun after it.', pl: '*Valise* jest żeńskie: *la mienne*. *Ma* wymaga po sobie rzeczownika.' } },
      { type: 'mc', q: 'Mes enfants et ___ de ma sœur', options: ['ceux', 'celles', 'celui'], answer: 'ceux',
        why: { en: '*Enfants* is masculine plural: *ceux de ma sœur*, _dzieci siostry_.', pl: '*Enfants* to liczba mnoga męska: *ceux de ma sœur*, _te mojej siostry_.' } },
      { type: 'mc', q: 'Quelle robe ? ___-ci.', options: ['Celle', 'Celui', 'Ceux'], answer: 'Celle',
        why: { en: '*Robe* is feminine singular: *celle-ci*, this one here.', pl: '*Robe* to liczba pojedyncza żeńska: *celle-ci*, ta tutaj.' } },
      { type: 'cloze', fr: 'Ton vélo est plus rapide que le {mien}.', en: 'Your bike is faster than mine.', pl: 'Twój rower jest szybszy niż mój.', hint: 'mine',
        why: { en: '*Vélo* is masculine and *le* is already there: *le mien*.', pl: '*Vélo* jest męskie, a *le* już stoi: *le mien*.' } },
      { type: 'cloze', fr: "J'ai oublié mon livre. Tu me prêtes le {tien} ?", en: 'I forgot my book. Can you lend me yours?', pl: 'Zapomniałam książki. Pożyczysz mi swoją?', hint: 'yours',
        why: { en: '*Livre* is masculine: *le tien*. Polish _książka_ would lead you to the feminine.', pl: '*Livre* jest męskie: *le tien*. Polska _książka_ podpowiadałaby rodzaj żeński.' } },
      { type: 'cloze', fr: '{Celui} qui parle est mon frère.', en: 'The one who is speaking is my brother.', pl: 'Ten, który mówi, to mój brat.', hint: 'the one (m)',
        why: { en: 'A man, _ten, który mówi_: *celui qui*. For a woman: *celle qui parle*.', pl: 'Mężczyzna, _ten, który mówi_: *celui qui*. O kobiecie: *celle qui parle*.' } },
      { type: 'cloze', fr: "C'est la voiture de Marie ? — Non, c'est {celle} de Luc.", en: "Is it Marie's car? — No, it's Luc's.", pl: 'To samochód Marie? — Nie, Luca.', hint: 'the one (f)',
        why: { en: 'It stands for *la voiture*, feminine: *celle de Luc*.', pl: 'Zastępuje *la voiture*, rodzaj żeński: *celle de Luc*.' } },
      { type: 'type', en: "It's not mine. (le livre)", pl: 'To nie moja (książka).', answer: "ce n'est pas le mien",
        why: { en: 'The negative goes around *est*, and *livre* is masculine: *le mien*.', pl: 'Przeczenie obejmuje *est*, a *livre* jest męskie: *le mien*.' } },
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
    how: [
      { en: 'Keep *ne* before the verb and choose the second half by meaning: *rien* nothing, *personne* nobody, *aucun* not one, *nulle part* nowhere, *que* only.', pl: 'Zostaw *ne* przed czasownikiem i wybierz drugą połowę według znaczenia: *rien* nic, *personne* nikt, *aucun* żaden, *nulle part* nigdzie, *que* tylko.' },
      { en: 'Never add *pas* to any of them.', pl: 'Do żadnego z nich nie dodawaj *pas*.' },
      { en: "In the past, *rien, jamais, plus* go before the participle, *personne, aucun, nulle part* after it: *je n'ai rien vu*, *je n'ai vu personne*.", pl: "W czasie przeszłym *rien, jamais, plus* stoją przed imiesłowem, a *personne, aucun, nulle part* po nim: *je n'ai rien vu*, *je n'ai vu personne*." },
      { en: 'As subjects, *personne* and *rien* come first, and *ne* still follows: *personne ne sait*.', pl: 'Jako podmiot *personne* i *rien* stoją na początku, a *ne* i tak zostaje: *personne ne sait*.' },
    ],
    traps: [
      { no: "Je n'ai pas vu personne.", yes: "Je n'ai vu personne.", en: 'Polish stacks negatives freely, French does too, but without *pas*.', pl: 'Francuski też łączy kilka przeczeń, ale bez *pas*.' },
      { no: "Je n'ai pas que dix euros.", yes: "Je n'ai que dix euros.", en: '*Ne… que* means _tylko_. With *pas* it turns into “not only”.', pl: '*Ne… que* znaczy _tylko_. Z *pas* wychodzi „nie tylko”.' },
      { no: "Je n'ai aucunes idées.", yes: "Je n'ai aucune idée.", en: '*Aucun* means not a single one, so it stays singular.', pl: '*Aucun* to ani jeden, więc zostaje w liczbie pojedynczej.' },
    ],
    exercises: [
      { type: 'mc', q: "Je n'ai ___ cinq euros. (only)", options: ['que', 'pas', 'rien'], answer: 'que',
        why: { en: '“Only” is *ne… que*: _mam tylko pięć euro_. *Pas* would say that you do not have them.', pl: '„Tylko” to *ne… que*: _mam tylko pięć euro_. *Pas* znaczyłoby, że ich nie masz.' } },
      { type: 'mc', q: "Il n'aime ___ le thé ni le café.", options: ['ni', 'pas', 'ou'], answer: 'ni',
        why: { en: 'The second *ni* shows the pair *ne… ni… ni*: _ani, ani_. *Pas* drops out.', pl: 'Drugie *ni* zdradza parę *ne… ni… ni*: _ani, ani_. *Pas* odpada.' } },
      { type: 'mc', q: "Je n'ai vu ___. (nobody)", options: ['personne', 'rien', 'aucun'], answer: 'personne',
        why: { en: "A person: *personne*, and it stands after the participle. *Rien* would come before it: *je n'ai rien vu*.", pl: "Osoba: *personne*, i stoi po imiesłowie. *Rien* stałoby przed nim: *je n'ai rien vu*." } },
      { type: 'mc', q: "___ n'a changé. (nothing)", options: ['Rien', 'Personne', 'Aucun'], answer: 'Rien',
        why: { en: "A thing as the subject: *rien*. *N'* stays, although the sentence already begins with a negative word.", pl: "Rzecz jako podmiot: *rien*. *N'* zostaje, choć zdanie zaczyna się już przeczeniem." } },
      { type: 'cloze', fr: "Je n'ai {aucune} idée.", en: 'I have no idea.', pl: 'Nie mam pojęcia.', hint: 'not a single (f)',
        why: { en: '*Idée* is feminine: *aucune*, _żadnego pojęcia_. It takes neither *de* nor a plural.', pl: '*Idée* jest żeńskie: *aucune*, _nie mam pojęcia_. Bez *de* i bez liczby mnogiej.' } },
      { type: 'cloze', fr: 'Je ne trouve mes clés {nulle} part.', en: "I can't find my keys anywhere.", pl: 'Nigdzie nie mogę znaleźć kluczy.', hint: 'nowhere',
        why: { en: 'Nowhere is *nulle part*, two words, *nulle* agreeing with *part*, feminine.', pl: 'Nigdzie to *nulle part*, dwa słowa, gdzie *nulle* zgadza się z żeńskim *part*.' } },
      { type: 'cloze', fr: "Il n'est {toujours} pas arrivé.", en: "He still hasn't arrived.", pl: 'Wciąż nie przyszedł.', hint: 'still',
        why: { en: '*Toujours pas* is “still not”: _wciąż nie_. The other way round, *pas toujours* means “not always”.', pl: '*Toujours pas* to _wciąż nie_. Odwrotnie, *pas toujours* znaczy „nie zawsze”.' } },
      { type: 'type', en: 'I only have one sister.', pl: 'Mam tylko jedną siostrę.', answer: "je n'ai qu'une sœur",
        why: { en: "*Ne… que* around *ai*, and *que* shrinks before *une*: *je n'ai qu'une sœur*.", pl: "*Ne… que* obejmuje *ai*, a *que* skraca się przed *une*: *je n'ai qu'une sœur*." } },
    ],
  },
];
