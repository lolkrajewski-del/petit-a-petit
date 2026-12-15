// Core vocabulary, ordered by usefulness and frequency (informed by Lonsdale & Le Bras,
// "A Frequency Dictionary of French", 2009). The ~1000 most frequent words cover roughly
// 80% of everyday speech (Nation, 2006), so they come first.
//
// One line per item, fields separated by " | ":
//   french | english | polish | type | emoji | example (target in {braces}) | example EN | example PL | note
// type: m / f (noun gender), mpl / fpl (plural nouns), v, adj, adv, prep, conj, pron, det, num, int, phr
// Nouns include their article ("la maison"), so gender is learned together with the word.
// Alternatives are separated by " / ". Optional parts go in (parentheses).
// The item id is derived from the French text: changing it resets that word's progress.

export const UNITS = [
  {
    id: 'u01',
    level: 'A1',
    emoji: '👋',
    title: { en: 'Hello!', pl: 'Cześć!' },
    items: `
bonjour | hello; good morning | dzień dobry | phr | 👋 | {Bonjour}, madame ! | Hello, madam! | Dzień dobry pani! | Literally "good day" — built exactly like Polish "dzień dobry".
salut | hi; bye (informal) | cześć | phr | 🙌 | {Salut}, ça va ? | Hi, how's it going? | Cześć, co słychać? | Informal, like "cześć": works for both hello and goodbye. The final t is silent.
bonsoir | good evening | dobry wieczór | phr | 🌙 | {Bonsoir}, tout le monde. | Good evening, everyone. | Dobry wieczór wszystkim. | bon + soir (evening) — the same logic as Polish.
au revoir | goodbye | do widzenia | phr | 👋 | Merci et {au revoir} ! | Thanks and goodbye! | Dziękuję i do widzenia! | Literally "until seeing again" — the same idea as "do widzenia".
merci | thank you | dziękuję | phr | 🙏 | {Merci} beaucoup ! | Thank you very much! | Bardzo dziękuję! | Related to English "mercy". The answer to it is "de rien".
de rien | you're welcome | nie ma za co | phr | 😊 | — Merci ! — {De rien}. | — Thanks! — You're welcome. | — Dziękuję! — Nie ma za co. | Literally "of nothing" — very close to "nie ma za co".
s'il vous plaît | please (polite) | proszę (grzecznie) | phr | 🙏 | Un café, {s'il vous plaît}. | A coffee, please. | Kawę poproszę. | Literally "if it pleases you". To a friend: "s'il te plaît".
oui | yes | tak | int | ✅ | {Oui}, bien sûr. | Yes, of course. | Tak, oczywiście. | Sounds like Polish "łi".
non | no | nie | int | ❌ | {Non}, merci. | No, thank you. | Nie, dziękuję. | Nasal "on": like Polish "ą" without the final "ł" — [nɔ̃].
excusez-moi | excuse me | przepraszam | phr | 🙋 | {Excusez-moi}, où est la gare ? | Excuse me, where is the station? | Przepraszam, gdzie jest dworzec? | Use it to get someone's attention. To a friend: "excuse-moi".
pardon | sorry; pardon? | przepraszam; słucham? | int | 😅 | {Pardon}, je ne comprends pas. | Sorry, I don't understand. | Przepraszam, nie rozumiem. | Also used like "słucham?" when you didn't hear something.
ça va ? | how are you? / I'm fine | jak leci? / w porządku | phr | 🙂 | Salut, Marc ! {Ça va} ? | Hi Marc! How are you? | Cześć, Marku! Jak leci? | Question and answer at once: "Ça va ? — Ça va !" The ç sounds like s.
bien | well; fine | dobrze | adv | 👍 | Ça va très {bien}, merci. | I'm very well, thanks. | Bardzo dobrze, dziękuję. | "bien" is an adverb (dobrze), "bon" an adjective (dobry).
très | very | bardzo | adv | ➕ | C'est {très} bon ! | It's very good! | To jest bardzo dobre! | The s is silent: [tʁɛ].
je m'appelle… | my name is… | nazywam się… | phr | 📛 | Bonjour, {je m'appelle} Anna. | Hello, my name is Anna. | Dzień dobry, nazywam się Anna. | Literally "I call myself" — exactly like Polish "nazywam się"!
enchanté / enchantée | nice to meet you | miło mi | phr | 🤝 | {Enchantée}, Paul ! | Nice to meet you, Paul! | Miło mi, Paul! | A woman writes "enchantée" (same pronunciation). Like English "enchanted".
monsieur | sir; Mr | pan | m | 👨 | Merci, {monsieur}. | Thank you, sir. | Dziękuję panu. | Pronounced [məsjø] — "mon" is NOT nasal here. Used like Polish "pan" when addressing someone.
madame | madam; Mrs | pani | f | 👩 | Bonjour, {madame}. | Hello, madam. | Dzień dobry pani. | In shops it's polite to say "Bonjour, madame / monsieur".
à bientôt | see you soon | do zobaczenia wkrótce | phr | ⏳ | Au revoir et {à bientôt} ! | Goodbye and see you soon! | Do widzenia i do zobaczenia wkrótce! | bientôt = soon (bien + tôt).
à demain | see you tomorrow | do jutra | phr | 📅 | Bonne nuit, {à demain} ! | Good night, see you tomorrow! | Dobranoc, do jutra! | à = "do" here, demain = jutro.
d'accord | OK; agreed | dobrze; zgoda | phr | 👌 | {D'accord}, on y va. | OK, let's go. | Dobra, idziemy. | Like English "in accord". In speech often just "OK".
`,
  },
  {
    id: 'u02',
    level: 'A1',
    emoji: '🧍',
    title: { en: 'I, you, he… to be & to have', pl: 'Ja, ty, on… być i mieć' },
    items: `
je / j' | I | ja | pron | 🙋 | {Je} suis polonaise. | I'm Polish. | Jestem Polką. | French ALWAYS needs the pronoun: "jestem" = "je suis". Before a vowel: j'ai, j'aime.
tu | you (one friend) | ty | pron | 👉 | {Tu} parles français ? | Do you speak French? | Mówisz po francusku? | Like Polish "ty": for friends, family and children.
il | he; it | on | pron | 👨 | {Il} est grand. | He is tall. | On jest wysoki. | Also "it" for masculine things: le livre → il.
elle | she; it | ona | pron | 👩 | {Elle} est française. | She is French. | Ona jest Francuzką. | Also "it" for feminine things: la maison → elle.
nous | we | my | pron | 👫 | {Nous} sommes amis. | We are friends. | Jesteśmy przyjaciółmi. | The s is silent — unless a vowel follows: nous avons [nuzavɔ̃].
vous | you (plural or polite) | wy; pan / pani | pron | 🫵 | {Vous} êtes madame Martin ? | Are you Mrs Martin? | Czy pani jest panią Martin? | Polite "vous" ≈ Polish "pan/pani" — but the verb is simply 2nd person plural.
ils / elles | they (m / f) | oni / one | pron | 👥 | {Ils} sont en retard. | They are late. | Oni są spóźnieni. | Same logic as Polish: one man in the group → "ils" (oni). Only women → "elles" (one).
on | we (informal); people, one | my (potocznie); się | pron | 👥 | {On} va au cinéma ? | Shall we go to the cinema? | Idziemy do kina? | Very common in speech instead of "nous". "On dit que…" = "Mówi się, że…"
moi | me (stressed) | ja; mnie | pron | 🙋 | Et {moi} ? | And me? | A ja? | Used alone or for emphasis: "Moi, je…" ≈ "Ja to…". oi = Polish "ła": [mwa].
toi | you (stressed) | ty; ciebie | pron | 👉 | Ça va, et {toi} ? | I'm fine, and you? | Dobrze, a ty? | Stressed form of "tu", used after et, avec, chez…
être | to be | być | v | 🧍 | Je veux {être} médecin. | I want to be a doctor. | Chcę być lekarzem. | je suis, tu es, il est, nous sommes, vous êtes, ils sont.
avoir | to have | mieć | v | 🤲 | Tu vas {avoir} froid. | You're going to be cold. | Będzie ci zimno. | j'ai, tu as, il a, nous avons, vous avez, ils ont. Age uses avoir, like Polish: j'ai 25 ans = mam 25 lat.
je suis | I am | jestem | phr | 🧍 | {Je suis} fatiguée. | I'm tired. | Jestem zmęczona. | From être. "Je suis" also means "I follow" (from suivre)!
j'ai | I have | mam | phr | 🤲 | {J'ai} une question. | I have a question. | Mam pytanie. | From avoir. Pronounced [ʒe] — like Polish "że" with a closed e.
c'est | it is; this is | to jest | phr | 👉 | {C'est} mon ami Paul. | This is my friend Paul. | To jest mój przyjaciel Paul. | The most useful two words in French: c'est bon, c'est vrai, c'est ça…
il y a | there is / are; … ago | jest / są; … temu | phr | 📍 | {Il y a} un café ici. | There's a café here. | Tu jest kawiarnia. | Also "ago": il y a deux jours = dwa dni temu.
qui | who | kto | pron | ❓ | {Qui} est-ce ? | Who is it? | Kto to? | Also "who / which" in the middle of a sentence: l'homme qui parle.
quoi | what | co | pron | ❓ | C'est {quoi} ? | What is it? | Co to jest? | Informal "what". At the end of a question or alone: Quoi ?
où | where | gdzie | adv | 📍 | {Où} est la gare ? | Where is the station? | Gdzie jest dworzec? | With the accent = where; without (ou) = or.
ce / cette | this; that | ten; ta; to | det | 👉 | {Cette} robe est belle. | This dress is beautiful. | Ta sukienka jest piękna. | ce (m), cet before a vowel (cet homme), cette (f), ces (plural).
`,
  },
  {
    id: 'u03',
    level: 'A1',
    emoji: '🛠️',
    title: { en: 'Essential verbs', pl: 'Najważniejsze czasowniki' },
    items: `
faire | to do; to make | robić | v | 🛠️ | Qu'est-ce que tu {fais} ? | What are you doing? | Co robisz? | je fais, nous faisons, vous faites, ils font. Also weather: il fait beau.
aller | to go | iść; jechać | v | 🚶 | Je {vais} à Paris demain. | I'm going to Paris tomorrow. | Jutro jadę do Paryża. | One verb for both "iść" and "jechać"! je vais, tu vas, il va, nous allons, vous allez, ils vont.
venir | to come | przychodzić; przyjeżdżać | v | 🏃 | Tu {viens} avec moi ? | Are you coming with me? | Idziesz ze mną? | je viens, nous venons, ils viennent. "Je viens de Pologne" = Jestem z Polski.
vouloir | to want | chcieć | v | 🙏 | Je {veux} un café. | I want a coffee. | Chcę kawę. | When ordering, "je voudrais" (I'd like) is more polite.
pouvoir | can; to be able to | móc | v | 💪 | Tu {peux} m'aider ? | Can you help me? | Możesz mi pomóc? | je peux, tu peux, il peut, nous pouvons, vous pouvez, ils peuvent.
devoir | must; to have to; to owe | musieć; być winnym | v | ☝️ | Je {dois} partir. | I have to go. | Muszę iść. | je dois, nous devons, ils doivent. Also "to owe": je te dois 10 euros.
savoir | to know (facts); to know how | wiedzieć; umieć | v | 🧠 | Je ne {sais} pas. | I don't know. | Nie wiem. | savoir = wiedzieć / umieć, connaître = znać. The same split as in Polish!
connaître | to know (people, places) | znać | v | 🤝 | Tu {connais} Marie ? | Do you know Marie? | Znasz Marię? | Like Polish "znać": people, places and things you are familiar with.
dire | to say; to tell | mówić; powiedzieć | v | 💬 | Qu'est-ce que tu {dis} ? | What are you saying? | Co mówisz? | je dis, nous disons, vous dites (!), ils disent.
parler | to speak; to talk | mówić; rozmawiać | v | 🗣️ | Vous {parlez} anglais ? | Do you speak English? | Mówi pan po angielsku? | Regular -er verb: the model for thousands of verbs. parle / parles / parlent all sound the same!
voir | to see | widzieć | v | 👀 | Tu {vois} la tour Eiffel ? | Can you see the Eiffel Tower? | Widzisz wieżę Eiffla? | je vois, nous voyons, ils voient.
prendre | to take; to have (food, drink) | brać; wziąć | v | ✋ | Je {prends} le bus. | I take the bus. | Jeżdżę autobusem. | Also for ordering: je prends un café = wezmę kawę. nous prenons, ils prennent.
mettre | to put; to put on | kłaść; zakładać | v | 📥 | Je {mets} mon manteau. | I'm putting on my coat. | Zakładam płaszcz. | je mets, nous mettons, ils mettent.
donner | to give | dawać | v | 🎁 | Je te {donne} mon numéro. | I'll give you my number. | Dam ci mój numer. | Regular -er verb. Related to "donation".
trouver | to find | znajdować | v | 🔎 | Je ne {trouve} pas mes clés. | I can't find my keys. | Nie mogę znaleźć kluczy. | "Je trouve que…" = I think that… (≈ uważam, że…).
penser | to think | myśleć | v | 💭 | Je {pense} que oui. | I think so. | Myślę, że tak. | Like "pensive". "penser à" = to think about (myśleć o).
aimer | to love; to like | kochać; lubić | v | ❤️ | J'{aime} le chocolat. | I like chocolate. | Lubię czekoladę. | With things: aimer = lubić. With people: aimer = kochać, "aimer bien" = lubić (weaker!).
croire | to believe | wierzyć | v | 🙏 | Je te {crois}. | I believe you. | Wierzę ci. | je crois, nous croyons. "Je crois que…" = I think that…
comprendre | to understand | rozumieć | v | 💡 | Je ne {comprends} pas. | I don't understand. | Nie rozumiem. | com + prendre ("take together"); conjugated like prendre.
demander | to ask | pytać; prosić | v | ❓ | Je vais {demander} au serveur. | I'll ask the waiter. | Zapytam kelnera. | False friend: NOT "to demand" (that's "exiger").
attendre | to wait (for) | czekać (na) | v | ⏳ | J'{attends} le bus. | I'm waiting for the bus. | Czekam na autobus. | False friend: not "to attend". No preposition: attendre quelqu'un.
habiter | to live (somewhere) | mieszkać | v | 🏠 | J'{habite} à Varsovie. | I live in Warsaw. | Mieszkam w Warszawie. | The h is silent, so: j'habite. Like "inhabit".
travailler | to work | pracować | v | 💼 | Elle {travaille} dans une banque. | She works in a bank. | Ona pracuje w banku. | ill = Polish "j": [tʁavaje].
`,
  },
  {
    id: 'u04',
    level: 'A1',
    emoji: '👨‍👩‍👧',
    title: { en: 'Family & people', pl: 'Rodzina i ludzie' },
    items: `
la famille | family | rodzina | f | 👨‍👩‍👧 | Ma {famille} habite à Cracovie. | My family lives in Kraków. | Moja rodzina mieszka w Krakowie. | ille = [ij], like Polish "ij": [famij].
le père | father | ojciec; tata | m | 👨 | Mon {père} est médecin. | My father is a doctor. | Mój tata jest lekarzem. | Same root as "paternal" and Latin "pater".
la mère | mother | matka; mama | f | 👩 | Ma {mère} parle polonais. | My mother speaks Polish. | Moja mama mówi po polsku. | Sounds exactly like "la mer" (the sea) and "le maire" (the mayor)!
les parents | parents; relatives | rodzice; krewni | mpl | 👪 | Mes {parents} sont à Paris. | My parents are in Paris. | Moi rodzice są w Paryżu. | Also "relatives" in general.
le frère | brother | brat | m | 👦 | J'ai un {frère}. | I have a brother. | Mam brata. | frère, brat and brother all come from the same ancient root.
la sœur | sister | siostra | f | 👧 | Ma {sœur} a vingt ans. | My sister is twenty. | Moja siostra ma dwadzieścia lat. | œu: say Polish "e" with rounded lips.
le fils | son | syn | m | 👦 | Leur {fils} s'appelle Hugo. | Their son is called Hugo. | Ich syn ma na imię Hugo. | Pronounced [fis]: the l is silent, the s is pronounced!
la fille | daughter; girl | córka; dziewczyna | f | 👧 | C'est la {fille} de Marie. | That's Marie's daughter. | To córka Marie. | ll = Polish "j": [fij]. Careful: fils [fis] vs fille [fij].
l'enfant | child | dziecko | m | 🧒 | {L'enfant} dort. | The child is sleeping. | Dziecko śpi. | Can be masculine or feminine: un enfant / une enfant.
le garçon | boy; waiter | chłopiec; kelner | m | 👦 | Le {garçon} joue au foot. | The boy is playing football. | Chłopiec gra w piłkę. | ç = s. Calling "Garçon !" to a waiter is old-fashioned — say "S'il vous plaît !"
l'homme | man | mężczyzna; człowiek | m | 👨 | Cet {homme} est très grand. | This man is very tall. | Ten mężczyzna jest bardzo wysoki. | The h is silent: [ɔm]. Also "human being" (les droits de l'homme).
la femme | woman; wife | kobieta; żona | f | 👩 | C'est la {femme} de Paul. | That's Paul's wife. | To żona Paula. | Irregular pronunciation: [fam] — "fam", not "fem".
le mari | husband | mąż | m | 🤵 | Son {mari} est italien. | Her husband is Italian. | Jej mąż jest Włochem. | Related to "marry" and "mariage".
l'ami / l'amie | friend | przyjaciel / przyjaciółka | m | 🧑‍🤝‍🧑 | C'est mon {amie} Julie. | This is my friend Julie. | To moja przyjaciółka Julie. | Note "mon amie": before a vowel, ma → mon even for feminine words.
le copain / la copine | friend; boyfriend / girlfriend | kolega; chłopak / koleżanka; dziewczyna | m | 💑 | Je te présente ma {copine}. | Let me introduce my girlfriend. | Przedstawiam ci moją dziewczynę. | "Mon copain / ma copine" usually means boyfriend / girlfriend.
les gens | people | ludzie | mpl | 👥 | Les {gens} sont sympas ici. | People are nice here. | Ludzie są tu mili. | Always plural, like Polish "ludzie".
la personne | person | osoba | f | 🧑 | C'est une {personne} très gentille. | He / she is a very kind person. | To bardzo miła osoba. | Always feminine — even for a man (like Polish "osoba").
le bébé | baby | niemowlę; dzidziuś | m | 👶 | Le {bébé} pleure. | The baby is crying. | Dziecko płacze. | Always masculine, even for a baby girl.
le prénom | first name | imię | m | 📛 | Quel est ton {prénom} ? | What's your first name? | Jak masz na imię? | pré- (before) + nom (name). Careful: "le nom" = surname.
le nom | name; surname | nazwisko; nazwa | m | 🏷️ | Votre {nom}, s'il vous plaît ? | Your surname, please? | Pana nazwisko, proszę? | The m is part of the nasal vowel: [nɔ̃].
le chien | dog | pies | m | 🐕 | Nous avons un {chien}. | We have a dog. | Mamy psa. | ch = Polish "sz": [ʃjɛ̃].
le chat | cat | kot | m | 🐈 | Le {chat} dort sur le lit. | The cat is sleeping on the bed. | Kot śpi na łóżku. | The t is silent: [ʃa] — like Polish "sza".
`,
  },
  {
    id: 'u05',
    level: 'A1',
    emoji: '☕',
    title: { en: 'At the café', pl: 'W kawiarni' },
    items: `
le café | coffee; café | kawa; kawiarnia | m | ☕ | Un {café}, s'il vous plaît. | A coffee, please. | Kawę poproszę. | "Un café" in France is a small espresso. Polish "kawiarnia" has the same root.
le thé | tea | herbata | m | 🍵 | Tu veux du {thé} ? | Do you want some tea? | Chcesz herbaty? | th = t. "du thé" (some tea) ≈ the Polish genitive "herbaty".
l'eau | water | woda | f | 💧 | Une carafe d'{eau}, s'il vous plaît. | A jug of tap water, please. | Poproszę karafkę wody. | eau = [o]. In restaurants, "une carafe d'eau" is free tap water.
le vin | wine | wino | m | 🍷 | Un verre de {vin} rouge ? | A glass of red wine? | Kieliszek czerwonego wina? | Nasal "in": [vɛ̃], close to Polish "ę" in "węch".
la bière | beer | piwo | f | 🍺 | Une {bière}, s'il vous plaît. | A beer, please. | Piwo poproszę. | Like English "beer" and German "Bier".
le lait | milk | mleko | m | 🥛 | Un café au {lait}. | A coffee with milk. | Kawa z mlekiem. | ai = [ɛ], t silent: [lɛ]. Same root as "lactose".
le pain | bread | chleb | m | 🥖 | Je vais acheter du {pain}. | I'm going to buy some bread. | Idę kupić chleb. | False friend for English: pain = bread. (Pain is "la douleur".)
le fromage | cheese | ser | m | 🧀 | J'adore le {fromage} français. | I love French cheese. | Uwielbiam francuskie sery. | Words ending in -age are usually masculine: le fromage, le voyage.
la viande | meat | mięso | f | 🥩 | Je ne mange pas de {viande}. | I don't eat meat. | Nie jem mięsa. | "pas de viande" ≈ the Polish genitive after negation: "nie jem mięsa"!
le poisson | fish | ryba | m | 🐟 | Le {poisson} est très frais. | The fish is very fresh. | Ryba jest bardzo świeża. | Careful: poisson [s] = fish, poison [z] = poison (trucizna)!
le poulet | chicken | kurczak | m | 🍗 | Je prends le {poulet}. | I'll have the chicken. | Wezmę kurczaka. | t silent: [pulɛ]. "la poule" = hen (kura).
les légumes | vegetables | warzywa | mpl | 🥦 | Mange tes {légumes} ! | Eat your vegetables! | Jedz warzywa! | Masculine: les légumes verts.
le fruit | fruit | owoc | m | 🍎 | Je mange un {fruit} le matin. | I eat a piece of fruit in the morning. | Rano jem owoc. | t silent: [fʁɥi].
la pomme | apple | jabłko | f | 🍏 | Une tarte aux {pommes}. | An apple tart. | Tarta z jabłkami. | "pomme de terre" (earth apple) = potato — compare Polish "ziemniak", from "ziemia".
l'œuf | egg | jajko | m | 🥚 | Je voudrais un {œuf} au plat. | I'd like a fried egg. | Poproszę jajko sadzone. | Singular [œf], plural "les œufs" [ø] — the f goes silent!
le sucre | sugar | cukier | m | 🍬 | Sans {sucre}, merci. | No sugar, thanks. | Bez cukru, dziękuję. | Same root as Polish "cukier" and English "sugar".
le sel | salt | sól | m | 🧂 | Tu peux me passer le {sel} ? | Can you pass me the salt? | Możesz mi podać sól? | Like "saline" and "salary" (Roman soldiers were paid in salt).
le petit-déjeuner | breakfast | śniadanie | m | 🥐 | Le {petit-déjeuner} est à huit heures. | Breakfast is at eight. | Śniadanie jest o ósmej. | Literally "little lunch".
le déjeuner | lunch | obiad; lunch | m | 🍽️ | On mange ensemble au {déjeuner} ? | Shall we have lunch together? | Zjemy razem obiad? | The midday meal. (In Quebec and Belgium "déjeuner" means breakfast!)
le dîner | dinner | kolacja | m | 🍲 | Le {dîner} est prêt ! | Dinner is ready! | Kolacja gotowa! | The evening meal (around 8 pm in France).
manger | to eat | jeść | v | 🍴 | On {mange} au restaurant ce soir ? | Shall we eat at a restaurant tonight? | Zjemy dziś wieczorem w restauracji? | nous mangeons (the e keeps the g soft).
boire | to drink | pić | v | 🥤 | Tu veux {boire} quelque chose ? | Do you want something to drink? | Chcesz się czegoś napić? | je bois, nous buvons, ils boivent. Related to "beverage".
je voudrais | I would like | chciałbym / chciałabym; poproszę | phr | 🙏 | {Je voudrais} un croissant, s'il vous plaît. | I'd like a croissant, please. | Poproszę croissanta. | The polite way to order — softer than "je veux".
l'addition | the bill | rachunek | f | 🧾 | {L'addition}, s'il vous plaît ! | The bill, please! | Poproszę rachunek! | Like "addition" (adding up). Service is usually included in France.
la carte | menu; card; map | karta; menu; mapa | f | 📜 | Je peux voir la {carte} ? | Can I see the menu? | Mogę zobaczyć kartę? | In a restaurant "la carte" is the menu; "le menu" is the set menu.
bon / bonne | good; tasty | dobry; smaczny | adj | 😋 | C'est très {bon} ! | It's very good! | To jest bardzo dobre! | Feminine "bonne" [bɔn]: the nasal disappears! Bon appétit = smacznego.
`,
  },
  {
    id: 'u06',
    level: 'A1',
    emoji: '🔗',
    title: { en: 'Little words that glue French together', pl: 'Małe słowa, które sklejają zdania' },
    items: `
et | and | i | conj | ➕ | Toi {et} moi. | You and me. | Ty i ja. | The t is always silent: [e].
ou | or | albo; lub; czy | conj | 🔀 | Thé {ou} café ? | Tea or coffee? | Herbata czy kawa? | Without an accent! "où" = where.
mais | but | ale | conj | ⚖️ | C'est cher, {mais} c'est bon. | It's expensive, but it's good. | To drogie, ale dobre. | Sounds like "mai" (May) and "mes" (my): [mɛ].
parce que | because | ponieważ; bo | conj | 🤔 | Je reste ici {parce que} je suis malade. | I'm staying here because I'm ill. | Zostaję tutaj, bo jestem chora. | Before a vowel: parce qu'il… The answer to "pourquoi ?".
donc | so; therefore | więc | conj | ➡️ | Je pense, {donc} je suis. | I think, therefore I am. | Myślę, więc jestem. | Descartes' famous line! The c is usually pronounced: [dɔ̃k].
si | if; yes (after a negative question) | jeśli; ależ tak | conj | 🤷 | {Si} tu veux, on y va. | If you want, let's go. | Jeśli chcesz, chodźmy. | "Tu ne viens pas ? — Si !" = "Nie idziesz? — Idę!" (yes, contradicting a negative).
quand | when | kiedy | adv | ⏰ | {Quand} est-ce que tu arrives ? | When are you arriving? | Kiedy przyjeżdżasz? | The d is silent: [kɑ̃]. Same root as Latin "quando".
comment | how | jak | adv | ❓ | {Comment} tu t'appelles ? | What's your name? | Jak się nazywasz? | Literally "How do you call yourself?". Also "Comment ?" = Sorry, what?
pourquoi | why | dlaczego; czemu | adv | ❓ | {Pourquoi} tu ris ? | Why are you laughing? | Dlaczego się śmiejesz? | pour (for) + quoi (what) — like Polish "po co" / "czemu".
combien | how much; how many | ile | adv | 💰 | C'est {combien} ? | How much is it? | Ile to kosztuje? | "Combien de temps ?" = how long? (ile czasu?)
avec | with | z | prep | 🤝 | Un café {avec} du lait. | A coffee with milk. | Kawa z mlekiem. | The c is pronounced: [avɛk].
sans | without | bez | prep | 🚫 | Un café {sans} sucre. | A coffee without sugar. | Kawa bez cukru. | Like "sans serif". [sɑ̃].
pour | for; in order to | dla; żeby | prep | 🎯 | C'est un cadeau {pour} toi. | It's a present for you. | To prezent dla ciebie. | pour + infinitive = żeby: pour apprendre = żeby się nauczyć.
dans | in; inside; in (time) | w; za (o czasie) | prep | 📦 | Les clés sont {dans} mon sac. | The keys are in my bag. | Klucze są w mojej torbie. | Also time: dans cinq minutes = za pięć minut.
sur | on; about | na; o | prep | 🔝 | Le livre est {sur} la table. | The book is on the table. | Książka jest na stole. | u = [y]. Compare "sous" [u] = under — a key pair!
sous | under | pod | prep | ⬇️ | Le chat est {sous} le lit. | The cat is under the bed. | Kot jest pod łóżkiem. | ou = Polish u. sur (on) ≠ sous (under)!
avant | before | przed | prep | ⏮️ | Lave-toi les mains {avant} le dîner. | Wash your hands before dinner. | Umyj ręce przed kolacją. | Like "avant-garde" (the front guard).
après | after | po | prep | ⏭️ | On se voit {après} le travail ? | Shall we meet after work? | Spotkamy się po pracy? | "l'après-midi" = afternoon (popołudnie).
chez | at (someone's place) | u | prep | 🏠 | On mange {chez} moi ce soir. | We're eating at my place tonight. | Dziś wieczorem jemy u mnie. | Exactly like Polish "u": chez moi = u mnie, chez le médecin = u lekarza.
entre | between | między | prep | ↔️ | La gare est {entre} le parc et l'hôtel. | The station is between the park and the hotel. | Dworzec jest między parkiem a hotelem. | Also "Entrez !" = Come in!
aussi | also; too | też; także | adv | ➕ | Moi {aussi} ! | Me too! | Ja też! | "Moi non plus" = me neither (ja też nie).
beaucoup | a lot; much; many | dużo; bardzo | adv | 📈 | Merci {beaucoup} ! | Thank you very much! | Bardzo dziękuję! | "beaucoup de" + noun: beaucoup de gens = dużo ludzi. Never "très beaucoup"!
un peu | a little | trochę | adv | 🤏 | Je parle {un peu} français. | I speak a little French. | Mówię trochę po francusku. | "un peu de" + noun: un peu de sucre = trochę cukru.
trop | too; too much | za; za dużo | adv | 🚫 | C'est {trop} cher. | It's too expensive. | To za drogie. | "trop de" + noun: trop de travail = za dużo pracy. The p is silent.
plus | more | więcej; bardziej | adv | ➕ | Parlez {plus} lentement, s'il vous plaît. | Speak more slowly, please. | Proszę mówić wolniej. | "ne… plus" = no longer (już nie): je ne fume plus.
moins | less | mniej | adv | ➖ | C'est {moins} cher ici. | It's cheaper here. | Tu jest taniej. | "au moins" = at least (przynajmniej).
comme | like; as | jak; jako | conj | 🟰 | Il parle {comme} son père. | He talks like his father. | Mówi jak jego ojciec. | "Comme ci, comme ça" = so-so (tak sobie).
`,
  },
  {
    id: 'u07',
    level: 'A1',
    emoji: '✨',
    title: { en: 'Magic words', pl: 'Magiczne słówka' },
    items: `
tout / toute | all; every; everything | cały; wszystko | det | 💯 | {Tout} va bien. | Everything's fine. | Wszystko w porządku. | tout le monde = everyone (lit. "all the world"); tous les jours = every day.
rien | nothing | nic | pron | 🕳️ | Je ne vois {rien}. | I can't see anything. | Nic nie widzę. | ne… rien is a double negative — exactly like Polish "nic nie"!
quelque chose | something | coś | pron | 🎁 | Tu veux {quelque chose} ? | Do you want something? | Chcesz coś? | Literally "some thing".
quelqu'un | someone | ktoś | pron | 👤 | Il y a {quelqu'un} ? | Is anyone there? | Jest tu ktoś? | quelque + un.
personne / ne… personne | nobody | nikt | pron | 🚷 | Il n'y a {personne}. | There's nobody here. | Nikogo nie ma. | ne… personne, like Polish "nikt nie". But "une personne" = a person!
peut-être | maybe; perhaps | może | adv | 🤷 | {Peut-être} demain. | Maybe tomorrow. | Może jutro. | Literally "can be" — like Polish "może (być)"!
vraiment | really | naprawdę | adv | ❗ | C'est {vraiment} bon ! | It's really good! | To naprawdę dobre! | vrai + -ment. The ending -ment = English -ly: vraiment = really.
ensemble | together | razem | adv | 🤝 | On travaille {ensemble}. | We work together. | Pracujemy razem. | Like an "ensemble" in music.
alors | so; then | więc; to | adv | ➡️ | {Alors}, on y va ? | So, shall we go? | To co, idziemy? | An extremely common filler, like Polish "no to…".
bien sûr | of course | oczywiście | phr | ✔️ | — Tu viens ? — {Bien sûr} ! | — Are you coming? — Of course! | — Idziesz? — Oczywiście! | sûr = sure. The ^ distinguishes it from "sur" (on).
ça | that; it | to | pron | 👉 | {Ça} coûte combien ? | How much does that cost? | Ile to kosztuje? | Short for "cela". Ça va ? / C'est ça !
voilà | there it is; here you are | proszę; oto | int | 🎉 | {Voilà} votre café. | Here's your coffee. | Oto pana kawa. | "Voilà !" also means "That's it!" (No właśnie!)
il faut | you have to; it is necessary | trzeba | phr | ☝️ | {Il faut} partir maintenant. | We have to leave now. | Trzeba już iść. | An exact twin of Polish "trzeba": impersonal + infinitive!
`,
  },
  {
    id: 'u08',
    level: 'A1',
    emoji: '🔢',
    title: { en: 'Numbers', pl: 'Liczby' },
    items: `
un / une | one; a | jeden; jedna | num | 1️⃣ | J'ai {un} frère et deux sœurs. | I have one brother and two sisters. | Mam jednego brata i dwie siostry. | Also the article "a": un livre (m), une table (f).
deux | two | dwa | num | 2️⃣ | {Deux} cafés, s'il vous plaît. | Two coffees, please. | Dwie kawy poproszę. | The x is silent: [dø]. eu: Polish "e" with rounded lips.
trois | three | trzy | num | 3️⃣ | J'habite ici depuis {trois} ans. | I've lived here for three years. | Mieszkam tu od trzech lat. | oi = [wa]: [tʁwa]. trois ≈ trzy ≈ three — one ancient root!
quatre | four | cztery | num | 4️⃣ | Nous sommes {quatre}. | There are four of us. | Jest nas czworo. | qu = k: [katʁ].
cinq | five | pięć | num | 5️⃣ | Il est {cinq} heures. | It's five o'clock. | Jest piąta. | [sɛ̃k] — here the q is pronounced.
six | six | sześć | num | 6️⃣ | Il y a {six} chaises. | There are six chairs. | Jest sześć krzeseł. | Alone [sis], before a consonant [si], before a vowel [siz].
sept | seven | siedem | num | 7️⃣ | La semaine a {sept} jours. | A week has seven days. | Tydzień ma siedem dni. | The p is silent: [sɛt]. sept ≈ siedem ≈ seven ≈ September.
huit | eight | osiem | num | 8️⃣ | Le cours commence à {huit} heures. | The class starts at eight. | Zajęcia zaczynają się o ósmej. | The h is silent: [ɥit]. Latin "octo" → huit.
neuf | nine; new | dziewięć; nowy | num | 9️⃣ | Mon fils a {neuf} ans. | My son is nine. | Mój syn ma dziewięć lat. | Also "brand new": un livre neuf. neuf ans is said [nœvɑ̃].
dix | ten | dziesięć | num | 🔟 | Il est {dix} heures. | It's ten o'clock. | Jest dziesiąta. | dix ≈ dziesięć ≈ "decimal". [dis] alone, [diz] before a vowel.
onze | eleven | jedenaście | num | 🔢 | Le bus {onze} va à la gare. | Bus number eleven goes to the station. | Autobus jedenaście jedzie na dworzec. | 11–16 are single words: onze, douze, treize, quatorze, quinze, seize.
douze | twelve | dwanaście | num | 🥚 | J'achète {douze} œufs. | I'm buying twelve eggs. | Kupuję dwanaście jajek. | douze ≈ "dozen" (une douzaine).
quinze | fifteen | piętnaście | num | 🔢 | J'attends depuis {quinze} minutes. | I've been waiting for fifteen minutes. | Czekam od piętnastu minut. | qu = k: [kɛ̃z]. "quinze jours" = two weeks!
vingt | twenty | dwadzieścia | num | 🔢 | J'ai {vingt} ans. | I'm twenty. | Mam dwadzieścia lat. | gt silent: [vɛ̃] — the same sound as "vin" (wine)! 21 = vingt et un.
trente | thirty | trzydzieści | num | 🔢 | Le train part dans {trente} minutes. | The train leaves in thirty minutes. | Pociąg odjeżdża za trzydzieści minut. | 30 trente, 40 quarante, 50 cinquante, 60 soixante.
soixante-dix | seventy | siedemdziesiąt | num | 🔢 | Mon grand-père a {soixante-dix} ans. | My grandfather is seventy. | Mój dziadek ma siedemdziesiąt lat. | Literally "sixty-ten". 71 = soixante et onze, 75 = soixante-quinze.
quatre-vingts | eighty | osiemdziesiąt | num | 🔢 | Ça coûte {quatre-vingts} euros. | It costs eighty euros. | To kosztuje osiemdziesiąt euro. | Literally "four twenties"! 90 = quatre-vingt-dix ("four twenties ten").
cent | hundred | sto | num | 💯 | Il y a {cent} personnes. | There are a hundred people. | Jest sto osób. | Like "cent" and "century". The t is silent: [sɑ̃].
mille | thousand | tysiąc | num | 🔢 | Ça coûte {mille} euros. | It costs a thousand euros. | To kosztuje tysiąc euro. | Never takes -s: deux mille. Here ll = [l]: [mil].
premier / première | first | pierwszy | adj | 🥇 | C'est la {première} fois. | It's the first time. | To pierwszy raz. | Dates use "premier" only for the 1st: le premier mai, but le deux mai.
`,
  },
  {
    id: 'u09',
    level: 'A1',
    emoji: '⏰',
    title: { en: 'Time & days', pl: 'Czas i dni tygodnia' },
    items: `
le jour | day | dzień | m | ☀️ | Je travaille cinq {jours} par semaine. | I work five days a week. | Pracuję pięć dni w tygodniu. | Same root as "journal" (daily paper) and "journey" (a day's travel).
la semaine | week | tydzień | f | 📅 | À la {semaine} prochaine ! | See you next week! | Do zobaczenia w przyszłym tygodniu! | Related to "seven": a set of seven days.
le mois | month | miesiąc | m | 🗓️ | Je pars dans un {mois}. | I'm leaving in a month. | Wyjeżdżam za miesiąc. | The s is silent: [mwa] — sounds exactly like "moi"!
l'an / l'année | year | rok | m | 📆 | Bonne {année} ! | Happy New Year! | Szczęśliwego Nowego Roku! | "an" for counting (j'ai 25 ans), "année" for the year as a span (toute l'année).
aujourd'hui | today | dzisiaj | adv | 📍 | Il fait beau {aujourd'hui}. | The weather is nice today. | Dziś jest ładna pogoda. | Literally "on the day of today"!
demain | tomorrow | jutro | adv | ➡️ | On se voit {demain} ? | Shall we see each other tomorrow? | Widzimy się jutro? | à demain = do jutra; après-demain = pojutrze.
hier | yesterday | wczoraj | adv | ⬅️ | {Hier}, je suis allée au cinéma. | Yesterday I went to the cinema. | Wczoraj poszłam do kina. | [jɛʁ]. avant-hier = przedwczoraj.
maintenant | now | teraz | adv | ⏱️ | Je dois partir {maintenant}. | I have to leave now. | Muszę teraz wyjść. | Literally "holding in the hand" (main + tenant): right here, right now.
le temps | time; weather | czas; pogoda | m | ⏳ | Je n'ai pas le {temps}. | I don't have time. | Nie mam czasu. | Both "time" and "weather": Quel temps fait-il ? = Jaka jest pogoda? ps silent: [tɑ̃].
l'heure | hour; time (o'clock) | godzina | f | 🕐 | Quelle {heure} est-il ? | What time is it? | Która godzina? | Like "hour". Il est trois heures = jest trzecia.
la minute | minute | minuta | f | ⏱️ | J'arrive dans cinq {minutes}. | I'll be there in five minutes. | Będę za pięć minut. | Same as in English and Polish — but say the French u [y]!
le matin | morning | rano; poranek | m | 🌅 | Je bois un café le {matin}. | I drink a coffee in the morning. | Rano piję kawę. | "le matin" = in the morning (no preposition needed).
le soir | evening | wieczór | m | 🌆 | On se voit ce {soir} ? | Shall we meet this evening? | Widzimy się dziś wieczorem? | ce soir = dziś wieczorem; bonsoir = dobry wieczór.
la nuit | night | noc | f | 🌃 | Bonne {nuit} ! | Good night! | Dobranoc! | nuit ≈ noc ≈ night ≈ nocturnal — one root.
toujours | always; still | zawsze; wciąż | adv | ♾️ | Il est {toujours} en retard. | He's always late. | On zawsze się spóźnia. | Literally "all days" (tous les jours).
souvent | often | często | adv | 🔁 | Je vais {souvent} à la plage. | I often go to the beach. | Często chodzę na plażę. | Goes after the verb: je vais souvent…
jamais | never | nigdy | adv | 🚫 | Je ne bois {jamais} de café. | I never drink coffee. | Nigdy nie piję kawy. | With "ne": ne… jamais — a double negative, just like Polish "nigdy nie"!
déjà | already | już | adv | ✔️ | J'ai {déjà} mangé. | I've already eaten. | Już jadłam. | English borrowed it: "déjà vu" = already seen.
encore | again; still; more | znowu; jeszcze | adv | 🔁 | Tu es {encore} là ? | Are you still here? | Jeszcze tu jesteś? | "Encore un café ?" = Jeszcze jedną kawę?
tard | late | późno | adv | 🌙 | Il est {tard}, je vais dormir. | It's late, I'm going to sleep. | Jest późno, idę spać. | The d is silent. "en retard" = late (spóźniony).
tôt | early | wcześnie | adv | 🐓 | Je me lève {tôt}. | I get up early. | Wstaję wcześnie. | ô = closed [o]: [to].
lundi | Monday | poniedziałek | m | 📅 | On commence {lundi}. | We start on Monday. | Zaczynamy w poniedziałek. | Days are lowercase. lundi = day of the Moon (la lune), like "Monday".
mardi | Tuesday | wtorek | m | 📅 | Le marché est le {mardi}. | The market is on Tuesdays. | Targ jest we wtorki. | Day of Mars. "le mardi" = every Tuesday; "mardi" = this Tuesday.
mercredi | Wednesday | środa | m | 📅 | Les enfants n'ont pas école le {mercredi}. | Children have no school on Wednesdays. | Dzieci nie mają szkoły w środy. | Day of Mercury. Many French schools close on Wednesday afternoons.
jeudi | Thursday | czwartek | m | 📅 | On se voit {jeudi} soir ? | See you Thursday evening? | Widzimy się w czwartek wieczorem? | Day of Jupiter (Jove).
vendredi | Friday | piątek | m | 📅 | {Vendredi}, on sort ? | Shall we go out on Friday? | Wychodzimy gdzieś w piątek? | Day of Venus.
samedi | Saturday | sobota | m | 📅 | {Samedi}, je fais les courses. | On Saturday I do the shopping. | W sobotę robię zakupy. | From "sabbath" — just like Polish "sobota"!
dimanche | Sunday | niedziela | m | 📅 | Le {dimanche}, tout est fermé. | On Sundays everything is closed. | W niedziele wszystko jest zamknięte. | "The Lord's day" (Latin dies dominica).
`,
  },
  {
    id: 'u10',
    level: 'A1',
    emoji: '🎁',
    title: { en: 'Free words: cognates', pl: 'Słowa za darmo: wyrazy podobne' },
    items: `
la nation | nation | naród; nacja | f | 🏳️ | Les {Nations} unies. | The United Nations. | Organizacja Narodów Zjednoczonych. | Pattern: -tion = English -tion = Polish -cja. Hundreds of free words: la situation, la solution, l'information…
la situation | situation | sytuacja | f | 🧭 | La {situation} est compliquée. | The situation is complicated. | Sytuacja jest skomplikowana. | -tion = -cja. Pronounced [sitɥasjɔ̃].
l'information | information | informacja | f | ℹ️ | Merci pour l'{information}. | Thanks for the information. | Dziękuję za informację. | -tion = -cja. "les informations" = the news (wiadomości).
la décision | decision | decyzja | f | ⚖️ | C'est ma {décision}. | It's my decision. | To moja decyzja. | -sion = -sion = -zja / -sja.
la télévision | television | telewizja | f | 📺 | Il regarde la {télévision}. | He's watching television. | On ogląda telewizję. | -sion = -zja. Informally: la télé.
la liberté | freedom; liberty | wolność | f | 🗽 | {Liberté}, égalité, fraternité. | Liberty, equality, fraternity. | Wolność, równość, braterstwo. | Pattern: -té = -ty. liberté (liberty), société (society), qualité (quality).
la société | society; company | społeczeństwo; spółka | f | 🏛️ | La {société} française. | French society. | Społeczeństwo francuskie. | -té = -ty. Also a company in business (Société Générale).
la qualité | quality | jakość | f | ⭐ | Des produits de {qualité}. | Quality products. | Produkty dobrej jakości. | -té = -ty. Polish "kwalifikacja" shares the root.
la possibilité | possibility | możliwość | f | 🤞 | C'est une {possibilité}. | It's a possibility. | To jest jakaś możliwość. | -ité = -ity.
la musique | music | muzyka | f | 🎵 | J'écoute de la {musique}. | I'm listening to music. | Słucham muzyki. | Pattern: -ique = -ic = -yka: musique, politique (polityka), république (republika).
la politique | politics; policy | polityka | f | 🏛️ | Je ne parle pas de {politique}. | I don't talk about politics. | Nie rozmawiam o polityce. | -ique = -ics = -yka.
pratique | practical; handy | praktyczny | adj | 🧰 | C'est très {pratique}. | It's very handy. | To bardzo praktyczne. | -ique = -ical = -yczny: pratique, logique, typique.
dangereux / dangereuse | dangerous | niebezpieczny | adj | ⚠️ | C'est {dangereux} ! | It's dangerous! | To niebezpieczne! | Pattern: -eux = -ous: dangereux, nerveux (nervous), curieux (curious), délicieux (delicious).
délicieux / délicieuse | delicious | pyszny | adj | 😋 | Ce gâteau est {délicieux} ! | This cake is delicious! | To ciasto jest pyszne! | -eux = -ous. Polish "delikatesy" is related.
sérieux / sérieuse | serious | poważny | adj | 🧐 | Tu es {sérieux} ? | Are you serious? | Mówisz serio? | -eux = -ous. Polish "serio" is related!
nerveux / nerveuse | nervous | nerwowy; zdenerwowany | adj | 😬 | Je suis un peu {nerveuse}. | I'm a bit nervous. | Jestem trochę zdenerwowana. | -eux = -ous = -owy.
rapidement | quickly; rapidly | szybko | adv | ⚡ | Il parle très {rapidement}. | He speaks very quickly. | On mówi bardzo szybko. | Pattern: -ment = -ly: rapidement (rapidly), exactement (exactly), finalement (finally).
exactement | exactly | dokładnie | adv | 🎯 | C'est {exactement} ça ! | That's exactly it! | Dokładnie tak! | -ment = -ly. Very common in conversation.
normalement | normally; usually | normalnie; zwykle | adv | 📊 | {Normalement}, je travaille le lundi. | Normally I work on Mondays. | Zwykle pracuję w poniedziałki. | -ment = -ly.
finalement | in the end; finally | w końcu; ostatecznie | adv | 🏁 | {Finalement}, on reste à la maison. | In the end, we're staying home. | W końcu zostajemy w domu. | More "in the end" than "at last" (= enfin).
la différence | difference | różnica | f | ↔️ | Quelle est la {différence} ? | What's the difference? | Jaka jest różnica? | Pattern: -ence / -ance = English -ence / -ance: la différence, la patience, la distance.
la chance | luck | szczęście (traf) | f | 🍀 | Bonne {chance} ! | Good luck! | Powodzenia! | Partial false friend: "chance" = luck. "Tu as de la chance" = you're lucky (masz szczęście).
l'histoire | history; story | historia | f | 📜 | Je lis une {histoire} à mon fils. | I'm reading a story to my son. | Czytam synowi bajkę. | Like Polish "historia": both history and a story!
le théâtre | theatre | teatr | m | 🎭 | On va au {théâtre} ce soir. | We're going to the theatre tonight. | Idziemy dziś wieczorem do teatru. | th = t, â = a.
le musée | museum | muzeum | m | 🖼️ | Le {musée} est fermé le mardi. | The museum is closed on Tuesdays. | Muzeum jest zamknięte we wtorki. | Masculine, despite the -ée ending.
`,
  },
  {
    id: 'u11',
    level: 'A1',
    emoji: '🏙️',
    title: { en: 'In town', pl: 'W mieście' },
    items: `
la maison | house; home | dom | f | 🏠 | Je rentre à la {maison}. | I'm going home. | Wracam do domu. | à la maison = w domu / do domu. Related to "mansion".
la ville | town; city | miasto | f | 🏙️ | Lyon est une belle {ville}. | Lyon is a beautiful city. | Lyon to piękne miasto. | Here ll = [l]: [vil]. Like "village" and the "-ville" in place names.
la rue | street | ulica | f | 🛣️ | J'habite dans cette {rue}. | I live on this street. | Mieszkam na tej ulicy. | The French u [y]! Don't say "ru" — that's "roue" (wheel).
la gare | train station | dworzec | f | 🚉 | Le train part de la {gare} du Nord. | The train leaves from the Gare du Nord. | Pociąg odjeżdża z Dworca Północnego. | Bus station = la gare routière.
l'école | school | szkoła | f | 🏫 | Les enfants sont à l'{école}. | The children are at school. | Dzieci są w szkole. | é at the start often replaced an old s: école ← escole ≈ school, szkoła.
le magasin | shop; store | sklep | m | 🏬 | Le {magasin} ferme à vingt heures. | The shop closes at 8 pm. | Sklep zamykają o dwudziestej. | False friend for Poles: magasin = sklep, NOT magazyn (= l'entrepôt).
la boulangerie | bakery | piekarnia | f | 🥖 | Je vais à la {boulangerie}. | I'm going to the bakery. | Idę do piekarni. | le boulanger = baker. -erie = shop: la pâtisserie, la librairie.
la pharmacie | pharmacy | apteka | f | 💊 | Où est la {pharmacie} ? | Where is the pharmacy? | Gdzie jest apteka? | Look for the green cross. ph = f.
l'hôpital | hospital | szpital | m | 🏥 | Il est à l'{hôpital}. | He's in hospital. | On jest w szpitalu. | ô often marks a lost s: hôpital ≈ hospital ≈ szpital.
la banque | bank | bank | f | 🏦 | La {banque} est fermée. | The bank is closed. | Bank jest zamknięty. | Feminine in French!
le marché | market | targ; rynek | m | 🧺 | On achète des fruits au {marché}. | We buy fruit at the market. | Kupujemy owoce na targu. | "bon marché" = cheap!
la plage | beach | plaża | f | 🏖️ | On va à la {plage} ? | Shall we go to the beach? | Idziemy na plażę? | Polish "plaża" comes from French "plage"!
la chambre | room; bedroom | pokój; sypialnia | f | 🛏️ | Je voudrais une {chambre} pour deux nuits. | I'd like a room for two nights. | Poproszę pokój na dwie noce. | Like "chamber". A room in general = la pièce.
l'hôtel | hotel | hotel | m | 🏨 | {L'hôtel} est près de la gare. | The hotel is near the station. | Hotel jest blisko dworca. | h silent; ô = a lost s: hostel → hôtel.
le bureau | office; desk | biuro; biurko | m | 🏢 | Je suis au {bureau}. | I'm at the office. | Jestem w biurze. | Polish "biuro" comes from French "bureau"!
le pays | country | kraj; państwo | m | 🗺️ | La Pologne est un beau {pays}. | Poland is a beautiful country. | Polska to piękny kraj. | [pei]. Same root as "paysage" — Polish "pejzaż".
la France | France | Francja | f | 🇫🇷 | J'adore la {France}. | I love France. | Uwielbiam Francję. | Countries take an article: la France. "en France" = we Francji / do Francji.
la Pologne | Poland | Polska | f | 🇵🇱 | Je viens de {Pologne}. | I'm from Poland. | Jestem z Polski. | gn = Polish ń: [pɔlɔɲ]. polonais(e) = Polish.
ici | here | tutaj | adv | 📍 | J'habite {ici}. | I live here. | Mieszkam tutaj. | [isi].
là | there; here | tam; tu | adv | 👉 | Le livre est {là}. | The book is there. | Książka jest tam. | Spoken French often uses "là" for "here" too. là-bas = over there.
loin | far | daleko | adv | 🔭 | C'est {loin} d'ici ? | Is it far from here? | Czy to daleko stąd? | loin de = daleko od.
près | near; close | blisko | adv | 📏 | La gare est tout {près}. | The station is very close. | Dworzec jest bardzo blisko. | près de = blisko (czegoś): près de la gare.
à droite | on / to the right | w prawo; po prawej | phr | ➡️ | Tournez {à droite}. | Turn right. | Proszę skręcić w prawo. | Don't confuse it with "tout droit" (straight on)!
à gauche | on / to the left | w lewo; po lewej | phr | ⬅️ | La pharmacie est {à gauche}. | The pharmacy is on the left. | Apteka jest po lewej. | English "gauche" (awkward) comes from it. Left-handed = gaucher.
tout droit | straight ahead | prosto | phr | ⬆️ | Allez {tout droit}. | Go straight ahead. | Proszę iść prosto. | droit = straight / right (as in rights).
`,
  },
  {
    id: 'u12',
    level: 'A1',
    emoji: '🎨',
    title: { en: 'Describing things', pl: 'Opisywanie' },
    items: `
grand / grande | big; tall | duży; wysoki | adj | 🦒 | Mon frère est très {grand}. | My brother is very tall. | Mój brat jest bardzo wysoki. | Before a noun it can mean "great": un grand homme. In grande the d is pronounced.
petit / petite | small; little | mały | adj | 🐭 | J'ai un {petit} appartement. | I have a small flat. | Mam małe mieszkanie. | petit: t silent; petite: t pronounced. The feminine -e often "wakes up" the final consonant.
beau / belle | beautiful; handsome | piękny; przystojny | adj | 🌸 | Quelle {belle} journée ! | What a beautiful day! | Co za piękny dzień! | Before a masculine vowel: bel (un bel homme). Il fait beau = the weather is nice.
joli / jolie | pretty | ładny | adj | 🌷 | Tu as une {jolie} robe. | You have a pretty dress. | Masz ładną sukienkę. | Lighter than "beau": nice-looking.
mauvais / mauvaise | bad | zły; niedobry | adj | 👎 | C'est une {mauvaise} idée. | It's a bad idea. | To zły pomysł. | The opposite of bon. "Il fait mauvais" = the weather is bad.
nouveau / nouvelle | new | nowy | adj | ✨ | J'ai un {nouveau} travail. | I have a new job. | Mam nową pracę. | Like "novel" and "nova". Before a vowel: nouvel (un nouvel ami).
vieux / vieille | old | stary | adj | 👴 | C'est une {vieille} maison. | It's an old house. | To stary dom. | Before a vowel: vieil (un vieil ami). ill = [j]: [vjɛj].
jeune | young | młody | adj | 🧒 | Elle est très {jeune}. | She's very young. | Ona jest bardzo młoda. | Same root as "junior". eu = [œ].
chaud / chaude | hot; warm | gorący; ciepły | adj | 🔥 | Attention, c'est {chaud} ! | Careful, it's hot! | Uwaga, gorące! | "J'ai chaud" = gorąco mi (lit. "I have heat"). au = [o].
froid / froide | cold | zimny | adj | 🥶 | L'eau est {froide}. | The water is cold. | Woda jest zimna. | "J'ai froid" = zimno mi — same structure as Polish, not "I am cold".
content / contente | glad; pleased | zadowolony | adj | 😊 | Je suis {contente} de te voir. | I'm glad to see you. | Cieszę się, że cię widzę. | Like English "content".
heureux / heureuse | happy | szczęśliwy | adj | 😄 | Ils sont très {heureux}. | They're very happy. | Są bardzo szczęśliwi. | -eux → -euse in the feminine (like dangereux → dangereuse).
triste | sad | smutny | adj | 😢 | Pourquoi tu es {triste} ? | Why are you sad? | Dlaczego jesteś smutny? | Same form for both genders (it ends in -e). Like "tristesse".
fatigué / fatiguée | tired | zmęczony | adj | 😴 | Je suis très {fatiguée} ce soir. | I'm very tired tonight. | Jestem dziś bardzo zmęczona. | Like English "fatigued".
facile | easy | łatwy | adj | 🟢 | Le français, c'est {facile} ! | French is easy! | Francuski jest łatwy! | Like "facilitate". The opposite: difficile.
difficile | difficult | trudny | adj | 🔴 | Ce n'est pas {difficile}. | It's not difficult. | To nie jest trudne. | Cognate: difficult.
cher / chère | expensive; dear | drogi | adj | 💶 | C'est trop {cher} ! | It's too expensive! | To za drogie! | Exactly like Polish "drogi": both "expensive" and "dear" (Chère Anna = Droga Anno).
important / importante | important | ważny | adj | ❗ | C'est très {important}. | It's very important. | To bardzo ważne. | Cognate. Many English -ant / -ent adjectives are the same in French.
autre | other | inny | adj | 🔀 | Tu veux un {autre} café ? | Do you want another coffee? | Chcesz jeszcze jedną kawę? | "un autre" = another; "les autres" = the others.
même | same; even | ten sam; nawet | adj | 🟰 | On a le {même} âge. | We're the same age. | Jesteśmy w tym samym wieku. | "moi-même" = myself. ê = [ɛ].
seul / seule | alone; only | sam; jedyny | adj | 🧍 | Je vis {seule}. | I live alone. | Mieszkam sama. | Like English "sole" and "solo". "le seul" = the only one.
vrai / vraie | true; real | prawdziwy | adj | ✔️ | C'est {vrai} ? | Really? / Is that true? | Naprawdę? | Like "verify". "C'est vrai !" = That's true!
long / longue | long | długi | adj | 📏 | C'est une {longue} histoire. | It's a long story. | To długa historia. | Nasal "on" in long; in longue the g is pronounced: [lɔ̃g].
gentil / gentille | kind; nice | miły; uprzejmy | adj | 🤗 | Vous êtes très {gentil}. | You're very kind. | Jest pan bardzo miły. | Like English "gentle". gentil [ʒɑ̃ti], gentille [ʒɑ̃tij].
`,
  },
  {
    id: 'u13',
    level: 'A1',
    emoji: '💬',
    title: { en: 'Phrases for real conversations', pl: 'Zwroty do prawdziwych rozmów' },
    items: `
je ne sais pas | I don't know | nie wiem | phr | 🤷 | Désolée, {je ne sais pas}. | Sorry, I don't know. | Przepraszam, nie wiem. | In speech often just "j'sais pas" [ʃepa].
je ne comprends pas | I don't understand | nie rozumiem | phr | 😕 | Pardon, {je ne comprends pas}. | Sorry, I don't understand. | Przepraszam, nie rozumiem. | ne… pas wraps around the verb: je NE comprends PAS.
vous pouvez répéter ? | could you repeat? | może pan / pani powtórzyć? | phr | 🔁 | Excusez-moi, {vous pouvez répéter} ? | Excuse me, could you repeat that? | Przepraszam, może pan powtórzyć? | A lifesaver. Add "plus lentement" (more slowly).
qu'est-ce que c'est ? | what is it? | co to jest? | phr | ❓ | {Qu'est-ce que c'est} ? | What is it? | Co to jest? | Literally "what is it that it is?" Pronounced [kɛskəsɛ].
comment dit-on… ? | how do you say…? | jak się mówi…? | phr | 💬 | {Comment dit-on} « cat » en français ? | How do you say "cat" in French? | Jak się mówi „cat” po francusku? | "on dit" ≈ "mówi się" — impersonal, just like Polish!
j'ai faim | I'm hungry | jestem głodny / głodna | phr | 🍽️ | {J'ai faim}, on mange ? | I'm hungry, shall we eat? | Jestem głodna, zjemy coś? | Literally "I have hunger" — French uses avoir, not être!
j'ai soif | I'm thirsty | chce mi się pić | phr | 🥤 | {J'ai soif}, je voudrais de l'eau. | I'm thirsty, I'd like some water. | Chce mi się pić, poproszę wodę. | Literally "I have thirst".
j'ai froid | I'm cold | zimno mi | phr | 🥶 | Ferme la fenêtre, {j'ai froid}. | Close the window, I'm cold. | Zamknij okno, zimno mi. | Like Polish "zimno mi" — never "je suis froid"!
j'ai chaud | I'm hot | gorąco mi | phr | 🥵 | {J'ai chaud}, on ouvre la fenêtre ? | I'm hot, shall we open the window? | Gorąco mi, otworzymy okno? | Don't say "je suis chaud" — it means something else entirely 😉
j'ai besoin de… | I need… | potrzebuję… | phr | 🆘 | {J'ai besoin de} vacances ! | I need a holiday! | Potrzebuję wakacji! | Literally "I have need of". Like Polish, it takes a "genitive-like" de.
ça coûte combien ? | how much does it cost? | ile to kosztuje? | phr | 💶 | Excusez-moi, {ça coûte combien} ? | Excuse me, how much does it cost? | Przepraszam, ile to kosztuje? | coûter = kosztować (ô = a lost s: cost).
je suis désolé / je suis désolée | I'm sorry | przykro mi; przepraszam | phr | 😔 | {Je suis désolée}, je suis en retard. | I'm sorry, I'm late. | Przepraszam, spóźniłam się. | Like "desolate". Stronger than "pardon".
pas de problème | no problem | nie ma problemu | phr | 👍 | — Merci ! — {Pas de problème}. | — Thanks! — No problem. | — Dziękuję! — Nie ma sprawy. | "pas de" + noun — like the Polish genitive after "nie ma".
ça me plaît | I like it | podoba mi się | phr | 😍 | Cette ville, {ça me plaît} beaucoup. | I really like this city. | To miasto bardzo mi się podoba. | Built exactly like Polish "to mi się podoba": the thing is the subject!
j'aime bien… | I like… | lubię… | phr | 🙂 | {J'aime bien} ce restaurant. | I like this restaurant. | Lubię tę restaurację. | With people: "aimer bien" = like (lubić), "aimer" = love (kochać).
bon appétit | enjoy your meal | smacznego | phr | 🍽️ | {Bon appétit} ! | Enjoy your meal! | Smacznego! | The same idea as "smacznego" — said before eating.
bonne nuit | good night | dobranoc | phr | 🌙 | {Bonne nuit}, dors bien. | Good night, sleep well. | Dobranoc, śpij dobrze. | Only when going to bed. "Bonsoir" = good evening (a greeting).
santé ! | cheers! | na zdrowie! | phr | 🥂 | {Santé} ! | Cheers! | Na zdrowie! | Literally "health!" — just like "na zdrowie".
félicitations | congratulations | gratulacje | phr | 🎉 | {Félicitations} pour ton nouveau travail ! | Congratulations on your new job! | Gratulacje z okazji nowej pracy! | Like "felicity" (happiness).
je t'aime | I love you | kocham cię | phr | ❤️ | {Je t'aime}, mon amour. | I love you, my love. | Kocham cię, kochanie. | The pronoun goes before the verb: je te + aime → je t'aime. "Je t'aime bien" = I like you (as a friend!).
tu me manques | I miss you | tęsknię za tobą | phr | 💌 | Reviens vite, {tu me manques}. | Come back soon, I miss you. | Wracaj szybko, tęsknię za tobą. | Upside down! Literally "you are missing to me". "Je te manque" = you miss me.
c'est pas grave | it doesn't matter | nic nie szkodzi | phr | 🤗 | — Pardon ! — {C'est pas grave}. | — Sorry! — Never mind. | — Przepraszam! — Nic nie szkodzi. | Spoken version of "ce n'est pas grave". grave = serious.
`,
  },
  {
    id: 'u14',
    level: 'A1',
    emoji: '🌅',
    title: { en: 'My day', pl: 'Mój dzień' },
    items: `
se lever | to get up | wstawać | v | ⏰ | Je {me lève} à sept heures. | I get up at seven. | Wstaję o siódmej. | Reflexive verbs are like Polish "się" verbs — but the pronoun changes: je me lève, tu te lèves, il se lève.
se réveiller | to wake up | budzić się | v | 🌅 | Je {me réveille} à six heures. | I wake up at six. | Budzę się o szóstej. | Reflexive, like "budzić się". "le réveil" = alarm clock.
se coucher | to go to bed | kłaść się (spać) | v | 🛌 | Je {me couche} tard. | I go to bed late. | Kładę się późno. | Reflexive, like Polish "kłaść się".
s'appeler | to be called | nazywać się | v | 📛 | Comment tu {t'appelles} ? | What's your name? | Jak się nazywasz? | The exact twin of "nazywać się": je m'appelle = nazywam się.
dormir | to sleep | spać | v | 😴 | Le bébé {dort}. | The baby is sleeping. | Dziecko śpi. | je dors, nous dormons. Like "dormitory" and "dormant".
sortir | to go out | wychodzić | v | 🚪 | On {sort} ce soir ? | Are we going out tonight? | Wychodzimy gdzieś dziś wieczorem? | la sortie = exit. je sors, nous sortons.
partir | to leave | wyjeżdżać; wychodzić | v | 🚶 | Le train {part} à huit heures. | The train leaves at eight. | Pociąg odjeżdża o ósmej. | je pars, nous partons. Like "depart".
rentrer | to come / go back home | wracać (do domu) | v | 🏠 | Je {rentre} à la maison. | I'm going home. | Wracam do domu. | re + entrer. "la rentrée" = back to school in September.
arriver | to arrive; to happen | przyjeżdżać; zdarzać się | v | 🛬 | Le train {arrive} à midi. | The train arrives at noon. | Pociąg przyjeżdża w południe. | "J'arrive !" = Coming! "Qu'est-ce qui est arrivé ?" = What happened?
rester | to stay | zostawać | v | 🧘 | Je {reste} à la maison ce soir. | I'm staying home tonight. | Zostaję dziś wieczorem w domu. | False friend: NOT "to rest" (that's "se reposer").
entrer | to enter; to come in | wchodzić | v | 🚪 | {Entrez}, s'il vous plaît. | Come in, please. | Proszę wejść. | Like "enter". l'entrée = entrance (and the starter of a meal!).
écouter | to listen (to) | słuchać | v | 🎧 | J'{écoute} de la musique. | I'm listening to music. | Słucham muzyki. | No preposition: écouter quelqu'un = słuchać kogoś.
regarder | to watch; to look at | oglądać; patrzeć | v | 📺 | On {regarde} un film ? | Shall we watch a film? | Obejrzymy film? | No preposition: regarder la télé. Like "regard".
lire | to read | czytać | v | 📖 | J'aime {lire} le soir. | I like reading in the evening. | Lubię czytać wieczorem. | je lis, nous lisons. Same root as "lecture" — which means "reading" in French!
écrire | to write | pisać | v | ✍️ | J'{écris} un message à ma mère. | I'm writing a message to my mother. | Piszę wiadomość do mamy. | é = a lost s: écrire ← scribere (Polish "skryba", English "scribe").
apprendre | to learn; to teach | uczyć się; uczyć | v | 🎓 | J'{apprends} le français. | I'm learning French. | Uczę się francuskiego. | Conjugated like prendre. "apprendre à quelqu'un" = to teach someone.
jouer | to play | grać; bawić się | v | 🎮 | Les enfants {jouent} dans le parc. | The children are playing in the park. | Dzieci bawią się w parku. | jouer au foot (sport), jouer du piano (instrument).
acheter | to buy | kupować | v | 🛒 | Je vais {acheter} du pain. | I'm going to buy bread. | Idę kupić chleb. | j'achète (è!), nous achetons. Shopping = faire les courses.
payer | to pay | płacić | v | 💳 | Je peux {payer} par carte ? | Can I pay by card? | Mogę zapłacić kartą? | payer par carte / en espèces (cash).
ouvrir | to open | otwierać | v | 🔓 | Le magasin {ouvre} à neuf heures. | The shop opens at nine. | Sklep otwierają o dziewiątej. | An -ir verb conjugated like -er: j'ouvre, tu ouvres. ouvert = open.
fermer | to close | zamykać | v | 🔒 | {Ferme} la porte, s'il te plaît. | Close the door, please. | Zamknij drzwi, proszę. | fermé = closed (on shop signs).
chercher | to look for | szukać | v | 🔍 | Je {cherche} mes lunettes. | I'm looking for my glasses. | Szukam okularów. | No "for": chercher quelque chose. Like "search". "aller chercher" = to fetch.
aider | to help | pomagać | v | 🆘 | Je peux vous {aider} ? | Can I help you? | Czy mogę panu pomóc? | Like "aid". "Au secours !" = Help! (in an emergency)
commencer | to begin; to start | zaczynać | v | ▶️ | Le film {commence} à vingt heures. | The film starts at 8 pm. | Film zaczyna się o dwudziestej. | Like "commence". nous commençons (ç keeps it soft).
finir | to finish | kończyć | v | 🏁 | J'ai {fini} ! | I've finished! | Skończyłam! | Model for regular -ir verbs: je finis, nous finissons. Like "finish" and "final".
`,
  },
  {
    id: 'u15',
    level: 'A1',
    emoji: '🏡',
    title: { en: 'At home', pl: 'W domu' },
    items: `
la porte | door | drzwi | f | 🚪 | Ferme la {porte}, s'il te plaît. | Close the door, please. | Zamknij drzwi, proszę. | Like "portal". Singular in French, plural in Polish (drzwi).
la fenêtre | window | okno | f | 🪟 | Ouvre la {fenêtre}. | Open the window. | Otwórz okno. | ê = a lost s: Latin "fenestra" (and German "Fenster").
la cuisine | kitchen; cooking | kuchnia | f | 🍳 | Il est dans la {cuisine}. | He's in the kitchen. | On jest w kuchni. | Like Polish "kuchnia": both the room and the cuisine.
la table | table | stół | f | 🪑 | Le dîner est sur la {table}. | Dinner is on the table. | Kolacja jest na stole. | Feminine in French. "À table !" = Dinner's ready! (Do stołu!)
la chaise | chair | krzesło | f | 🪑 | Prends une {chaise}. | Take a chair. | Weź krzesło. | Polish "szezlong" comes from "chaise longue" (a long chair)!
le lit | bed | łóżko | m | 🛏️ | Je vais au {lit}. | I'm going to bed. | Idę do łóżka. | t silent: [li]. The same sound as "il lit" (he reads)!
la clé | key | klucz | f | 🔑 | J'ai perdu ma {clé}. | I've lost my key. | Zgubiłam klucz. | Same root as Polish "klucz" and Latin "clavis". Also spelled "clef".
la voiture | car | samochód | f | 🚗 | On y va en {voiture}. | Let's go by car. | Jedziemy samochodem. | Like "vehicle". "en voiture" = by car.
le livre | book | książka | m | 📖 | Je lis un {livre}. | I'm reading a book. | Czytam książkę. | Related to "library" — but "la librairie" = bookshop! Library = la bibliothèque.
le téléphone | phone | telefon | m | 📱 | Où est mon {téléphone} ? | Where's my phone? | Gdzie jest mój telefon? | Informally "le portable" (mobile).
l'ordinateur | computer | komputer | m | 💻 | Mon {ordinateur} ne marche pas. | My computer isn't working. | Mój komputer nie działa. | From "ordonner" (to put in order).
l'argent | money; silver | pieniądze; srebro | m | 💶 | Je n'ai pas d'{argent}. | I have no money. | Nie mam pieniędzy. | Like "Argentina" (silver land). Singular in French!
la chose | thing | rzecz | f | 📦 | J'ai beaucoup de {choses} à faire. | I have lots of things to do. | Mam dużo rzeczy do zrobienia. | "quelque chose" = something.
le travail | work; job | praca | m | 💼 | Je vais au {travail} en bus. | I go to work by bus. | Jeżdżę do pracy autobusem. | ail = [aj]. Plural "les travaux" = roadworks!
la question | question | pytanie | f | ❓ | J'ai une {question}. | I have a question. | Mam pytanie. | In -tion, the t sounds like s. Polish "kwestia" is related.
la réponse | answer | odpowiedź | f | 💬 | Quelle est la bonne {réponse} ? | What's the right answer? | Jaka jest dobra odpowiedź? | Like "response". répondre = to answer.
le mot | word | słowo | m | 🔤 | Je ne connais pas ce {mot}. | I don't know this word. | Nie znam tego słowa. | t silent: [mo]. Like "motto" and "bon mot".
la langue | language; tongue | język | f | 👅 | Le français est une belle {langue}. | French is a beautiful language. | Francuski to piękny język. | Exactly like Polish "język": both language and tongue!
le français | French (language) | francuski (język) | m | 🇫🇷 | J'apprends le {français}. | I'm learning French. | Uczę się francuskiego. | Languages are lowercase: le français. A Frenchwoman = une Française.
le monde | world; people | świat; ludzie | m | 🌍 | Il y a du {monde} ici ! | It's crowded here! | Ale tu tłoczno! | "tout le monde" = everyone (wszyscy).
la vie | life | życie | f | 🌱 | C'est la {vie} ! | That's life! | Takie jest życie! | Like "vital", "vivid". vivre = to live.
l'amour | love | miłość | m | ❤️ | {L'amour} est aveugle. | Love is blind. | Miłość jest ślepa. | Like "amorous". mon amour = kochanie.
`,
  },
  {
    id: 'u16',
    level: 'A2',
    emoji: '🧳',
    title: { en: 'Travel', pl: 'Podróże' },
    items: `
le voyage | trip; journey | podróż | m | 🧳 | Bon {voyage} ! | Have a good trip! | Szczęśliwej podróży! | Like "voyage". Masculine (-age).
voyager | to travel | podróżować | v | 🌍 | J'adore {voyager}. | I love travelling. | Uwielbiam podróżować. | nous voyageons.
le train | train | pociąg | m | 🚆 | Je prends le {train} pour Lyon. | I'm taking the train to Lyon. | Jadę pociągiem do Lyonu. | Nasal: [tʁɛ̃]. "en train de" = in the middle of (doing).
le bus | bus | autobus | m | 🚌 | Le {bus} est en retard. | The bus is late. | Autobus jest spóźniony. | The s is pronounced: [bys]. A long-distance coach = le car.
l'avion | plane | samolot | m | ✈️ | On y va en {avion}. | We're going by plane. | Lecimy samolotem. | Like "aviation". "en avion" = by plane.
le métro | underground; metro | metro | m | 🚇 | On prend le {métro} ? | Shall we take the metro? | Jedziemy metrem? | Short for "chemin de fer métropolitain".
le vélo | bike | rower | m | 🚲 | Je vais au travail à {vélo}. | I cycle to work. | Jeżdżę do pracy rowerem. | "à vélo", "à pied" — but "en voiture", "en train".
le billet | ticket; banknote | bilet; banknot | m | 🎫 | Un {billet} pour Paris, s'il vous plaît. | A ticket to Paris, please. | Bilet do Paryża, poproszę. | Polish "bilet" comes from French "billet"! ll = [j]: [bijɛ].
la valise | suitcase | walizka | f | 🧳 | Ma {valise} est trop lourde. | My suitcase is too heavy. | Moja walizka jest za ciężka. | Polish "walizka" comes from French "valise"!
les bagages | luggage | bagaż | mpl | 🛄 | Où sont vos {bagages} ? | Where is your luggage? | Gdzie jest pana bagaż? | Polish "bagaż" comes from French "bagage". Plural in French.
le passeport | passport | paszport | m | 🛂 | Votre {passeport}, s'il vous plaît. | Your passport, please. | Paszport proszę. | passe + port ("pass the port").
l'aéroport | airport | lotnisko | m | 🛫 | On arrive à l'{aéroport} à midi. | We arrive at the airport at noon. | Przylatujemy na lotnisko w południe. | aéro (air) + port.
la route | road; way | droga | f | 🛣️ | Bonne {route} ! | Have a safe drive! | Szerokiej drogi! | Like "route". "en route" = on the way.
le plan | map (of a town); plan | plan (miasta) | m | 🗺️ | Vous avez un {plan} de la ville ? | Do you have a map of the town? | Ma pan plan miasta? | City map = le plan; road or country map = la carte.
visiter | to visit (a place) | zwiedzać | v | 🏛️ | On {visite} le Louvre demain. | We're visiting the Louvre tomorrow. | Jutro zwiedzamy Luwr. | Only for places! Visiting people = rendre visite à quelqu'un.
tourner | to turn | skręcać; obracać | v | ↪️ | {Tournez} à gauche. | Turn left. | Proszę skręcić w lewo. | Like "turn". Also "tourner un film" = to shoot a film.
les vacances | holiday(s) | wakacje; urlop | fpl | 🏝️ | Bonnes {vacances} ! | Have a nice holiday! | Udanych wakacji! | Always plural, like Polish "wakacje" — both from Latin "vacare".
le touriste / la touriste | tourist | turysta / turystka | m | 📸 | Il y a beaucoup de {touristes} ici. | There are lots of tourists here. | Jest tu dużo turystów. | -iste = -ist = -ysta.
`,
  },
  {
    id: 'u17',
    level: 'A2',
    emoji: '🫀',
    title: { en: 'Body & health', pl: 'Ciało i zdrowie' },
    items: `
la tête | head | głowa | f | 🙂 | J'ai mal à la {tête}. | I have a headache. | Boli mnie głowa. | ê often marks a lost s: tête ← teste.
le bras | arm | ręka; ramię | m | 💪 | Il s'est cassé le {bras}. | He broke his arm. | Złamał rękę. | The s is silent: [bʁa]. Not a "bra" (that's un soutien-gorge)!
la main | hand | dłoń; ręka | f | ✋ | Lave-toi les {mains}. | Wash your hands. | Umyj ręce. | Like "manual". Nasal [mɛ̃].
le pied | foot | stopa | m | 🦶 | J'ai mal au {pied}. | My foot hurts. | Boli mnie stopa. | à pied = pieszo (on foot). The d is silent: [pje]. Like "pedal".
l'œil / les yeux | eye / eyes | oko / oczy | m | 👁️ | Elle a les {yeux} bleus. | She has blue eyes. | Ona ma niebieskie oczy. | The most irregular plural in French: un œil [œj], des yeux [jø].
la bouche | mouth | usta | f | 👄 | Ouvre la {bouche}. | Open your mouth. | Otwórz usta. | ch = sz, ou = u: [buʃ]. Singular in French, plural in Polish.
le nez | nose | nos | m | 👃 | J'ai le {nez} qui coule. | I have a runny nose. | Leci mi z nosa. | z silent: [ne]. nez ≈ nos ≈ nose.
les dents | teeth | zęby | fpl | 🦷 | Je me brosse les {dents}. | I brush my teeth. | Myję zęby. | Like "dentist". une dent = a tooth.
le cœur | heart | serce | m | ❤️ | Il a un grand {cœur}. | He has a big heart. | On ma wielkie serce. | Like "core", "courage" and "cordial". œu = [œ].
le corps | body | ciało | m | 🧍 | Le {corps} humain. | The human body. | Ludzkie ciało. | ps silent: [kɔʁ]. Like "corpse" and Polish "korpus".
malade | ill; sick | chory | adj | 🤒 | Je suis {malade} aujourd'hui. | I'm ill today. | Jestem dziś chora. | Like "malady". la maladie = illness.
le médecin | doctor | lekarz | m | 🩺 | Il faut aller chez le {médecin}. | You need to go to the doctor. | Trzeba iść do lekarza. | Like "medicine". Informally: le docteur. chez le médecin = u lekarza / do lekarza.
avoir mal (à) | to hurt; to have a pain | boleć | phr | 🤕 | J'{ai mal} au dos. | My back hurts. | Bolą mnie plecy. | Literally "to have bad at": j'ai mal à la tête = boli mnie głowa.
`,
  },
  {
    id: 'u18',
    level: 'A2',
    emoji: '👗',
    title: { en: 'Colours & clothes', pl: 'Kolory i ubrania' },
    items: `
rouge | red | czerwony | adj | 🔴 | Un verre de vin {rouge}. | A glass of red wine. | Kieliszek czerwonego wina. | Like "rouge" (make-up). Same form for both genders.
bleu / bleue | blue | niebieski | adj | 🔵 | Le ciel est {bleu}. | The sky is blue. | Niebo jest niebieskie. | eu = [ø]: round your lips and say "e".
vert / verte | green | zielony | adj | 🟢 | J'aime le thé {vert}. | I like green tea. | Lubię zieloną herbatę. | t silent in vert [vɛʁ], pronounced in verte [vɛʁt].
jaune | yellow | żółty | adj | 🟡 | Une fleur {jaune}. | A yellow flower. | Żółty kwiat. | au = [o]: [ʒon].
blanc / blanche | white | biały | adj | ⚪ | Un vin {blanc}, s'il vous plaît. | A white wine, please. | Poproszę białe wino. | Irregular feminine: blanche. The c is silent in blanc [blɑ̃]. Like "blank".
noir / noire | black | czarny | adj | ⚫ | J'ai un chat {noir}. | I have a black cat. | Mam czarnego kota. | Like "film noir". oi = [wa].
gris / grise | grey | szary | adj | 🩶 | Il fait {gris} aujourd'hui. | It's grey today. | Dziś jest szaro. | The s is silent in gris [gʁi].
rose | pink; rose | różowy; róża | adj | 🌹 | Elle porte une robe {rose}. | She's wearing a pink dress. | Ona ma na sobie różową sukienkę. | "une rose" = a rose (róża); "rose" = pink.
marron | brown | brązowy | adj | 🟤 | Il a les yeux {marron}. | He has brown eyes. | On ma brązowe oczy. | Never changes: des chaussures marron. (un marron = a chestnut)
la couleur | colour | kolor | f | 🎨 | Quelle est ta {couleur} préférée ? | What's your favourite colour? | Jaki jest twój ulubiony kolor? | Feminine! (Polish "kolor" is masculine.) -eur nouns are often feminine: la fleur, l'heure.
les vêtements | clothes | ubrania | mpl | 👕 | J'achète des {vêtements}. | I'm buying clothes. | Kupuję ubrania. | ê marks a lost s: vêtement ≈ "vestment".
la chemise | shirt | koszula | f | 👔 | Une {chemise} blanche. | A white shirt. | Biała koszula. | Not a "chemise" (nightdress)! A women's blouse = un chemisier.
le pantalon | trousers | spodnie | m | 👖 | Ce {pantalon} est trop long. | These trousers are too long. | Te spodnie są za długie. | Singular in French: un pantalon (Polish and English use a plural).
la robe | dress | sukienka | f | 👗 | Tu as une belle {robe}. | You have a beautiful dress. | Masz piękną sukienkę. | False friend: not a "robe" (that's "le peignoir").
la jupe | skirt | spódnica | f | 👗 | Une {jupe} noire. | A black skirt. | Czarna spódnica. | [ʒyp]: practise the French u — lips rounded, tongue as for "i".
les chaussures | shoes | buty | fpl | 👟 | J'ai de nouvelles {chaussures}. | I have new shoes. | Mam nowe buty. | les chaussettes = socks (skarpetki).
le manteau | coat | płaszcz | m | 🧥 | Mets ton {manteau}, il fait froid. | Put your coat on, it's cold. | Załóż płaszcz, jest zimno. | Like "mantle". Plural: les manteaux.
le sac | bag | torba | m | 👜 | Où est mon {sac} ? | Where's my bag? | Gdzie jest moja torba? | "sac à dos" = backpack (plecak); "sac à main" = handbag.
porter | to wear; to carry | nosić | v | 🎒 | Elle {porte} une robe rouge. | She's wearing a red dress. | Ona ma na sobie czerwoną sukienkę. | Like Polish "nosić": both "wear" and "carry".
`,
  },
  {
    id: 'u19',
    level: 'A2',
    emoji: '🌳',
    title: { en: 'Nature & weather', pl: 'Przyroda i pogoda' },
    items: `
le soleil | sun | słońce | m | ☀️ | Il y a du {soleil}. | It's sunny. | Świeci słońce. | eil = [ɛj]: [sɔlɛj]. Like "solar".
la pluie | rain | deszcz | f | 🌧️ | J'aime le bruit de la {pluie}. | I like the sound of rain. | Lubię szum deszczu. | ui = [ɥi]. il pleut = it's raining.
la neige | snow | śnieg | f | ❄️ | Il y a de la {neige} à la montagne. | There's snow in the mountains. | W górach jest śnieg. | neige, śnieg and snow all come from one ancient root.
la mer | sea | morze | f | 🌊 | On va à la {mer} cet été. | We're going to the seaside this summer. | Tego lata jedziemy nad morze. | Same root as Polish "morze" and "marine"! Sounds exactly like "la mère" (mother).
la montagne | mountain | góra | f | ⛰️ | J'adore la {montagne}. | I love the mountains. | Uwielbiam góry. | gn = Polish ń: [mɔ̃taɲ]. Like "mountain".
l'arbre | tree | drzewo | m | 🌳 | Le chat est dans l'{arbre}. | The cat is in the tree. | Kot jest na drzewie. | Masculine. Like "arboretum".
la fleur | flower | kwiat | f | 🌸 | Il m'offre des {fleurs}. | He gives me flowers. | On daje mi kwiaty. | Like "flower", "floral", "Florence".
le jardin | garden | ogród | m | 🌻 | Les enfants jouent dans le {jardin}. | The children are playing in the garden. | Dzieci bawią się w ogrodzie. | French j often matches English g: jardin ≈ garden.
le ciel | sky; heaven | niebo | m | ☁️ | Le {ciel} est gris. | The sky is grey. | Niebo jest szare. | Like Polish "niebo": both sky and heaven. Like "ceiling".
il fait beau | the weather is nice | jest ładna pogoda | phr | 🌤️ | Aujourd'hui, {il fait beau}. | Today the weather is nice. | Dziś jest ładna pogoda. | Weather uses "faire": il fait chaud / froid / mauvais.
il pleut | it's raining | pada deszcz | phr | ☔ | Prends un parapluie, {il pleut}. | Take an umbrella, it's raining. | Weź parasol, pada. | parapluie = "against rain". Polish "parasol" is French too (against sun)!
l'été | summer | lato | m | 🏖️ | En {été}, il fait chaud. | In summer, it's hot. | Latem jest gorąco. | All seasons are masculine: en été, en hiver, en automne — but au printemps.
l'hiver | winter | zima | m | ⛄ | {L'hiver} est froid en Pologne. | Winter is cold in Poland. | Zima w Polsce jest mroźna. | h silent: [ivɛʁ]. Like "hibernate".
le printemps | spring | wiosna | m | 🌷 | Au {printemps}, il y a des fleurs partout. | In spring, there are flowers everywhere. | Wiosną wszędzie są kwiaty. | Literally "first time" (of the year). ps silent.
l'automne | autumn | jesień | m | 🍂 | J'aime les couleurs de l'{automne}. | I love the colours of autumn. | Uwielbiam kolory jesieni. | The m is silent: [otɔn]. Like "autumn".
`,
  },
  {
    id: 'u20',
    level: 'A2',
    emoji: '💼',
    title: { en: 'Work & study', pl: 'Praca i nauka' },
    items: `
l'étudiant / l'étudiante | student | student / studentka | m | 🎓 | Je suis {étudiante} en médecine. | I'm a medical student. | Jestem studentką medycyny. | é = a lost s: étudiant ≈ student.
le professeur | teacher; professor | nauczyciel; profesor | m | 👩‍🏫 | Le {professeur} explique la leçon. | The teacher explains the lesson. | Nauczyciel tłumaczy lekcję. | Informally: le / la prof. Used for any school teacher.
l'université | university | uniwersytet | f | 🏛️ | Elle étudie à l'{université}. | She studies at university. | Ona studiuje na uniwersytecie. | -ité = -ity = Polish -tet. Feminine!
le collègue | colleague | kolega z pracy | m | 👥 | Mon {collègue} est très sympa. | My colleague is very nice. | Mój kolega z pracy jest bardzo sympatyczny. | Careful: Polish "kolega" = a friend, French "collègue" = only a work colleague.
l'entreprise | company; business | firma; przedsiębiorstwo | f | 🏢 | Il travaille dans une grande {entreprise}. | He works for a big company. | On pracuje w dużej firmie. | Like "enterprise".
le patron / la patronne | boss | szef / szefowa | m | 👔 | Le {patron} est en réunion. | The boss is in a meeting. | Szef jest na spotkaniu. | False friend: Polish "patron" = patron saint; French "patron" = boss.
la réunion | meeting | spotkanie; zebranie | f | 📅 | J'ai une {réunion} à dix heures. | I have a meeting at ten. | Mam spotkanie o dziesiątej. | A work meeting, not a "reunion".
le rendez-vous | appointment; date | umówione spotkanie; randka | m | 💑 | J'ai {rendez-vous} chez le médecin. | I have a doctor's appointment. | Mam wizytę u lekarza. | Polish "randka" comes from "rendez-vous"! Literally "present yourselves".
le problème | problem | problem | m | ⚠️ | Il y a un {problème}. | There's a problem. | Jest problem. | Masculine although it ends in -e (Greek origin, like le système, le programme).
l'idée | idea | pomysł; idea | f | 💡 | C'est une bonne {idée} ! | That's a good idea! | To dobry pomysł! | Feminine. Pronounced [ide].
l'exemple | example | przykład | m | 📝 | Par {exemple}… | For example… | Na przykład… | ex = [ɛgz]: [ɛgzɑ̃pl]. "par exemple" = na przykład.
la fois | time (occurrence) | raz | f | 🔁 | C'est la première {fois}. | It's the first time. | To pierwszy raz. | une fois = raz, deux fois = dwa razy. Time as duration = le temps!
avoir raison | to be right | mieć rację | phr | ✅ | Tu {as raison}. | You're right. | Masz rację. | Word for word the same as Polish "mieć rację" (la raison = reason).
avoir tort | to be wrong | nie mieć racji; mylić się | phr | ❎ | Il {a tort}. | He's wrong. | On nie ma racji. | Literally "to have wrong" (le tort = wrong, fault).
expliquer | to explain | wyjaśniać; tłumaczyć | v | 🧑‍🏫 | Tu peux m'{expliquer} ? | Can you explain it to me? | Możesz mi wyjaśnić? | Like "explain". qu = k.
étudier | to study | studiować; uczyć się | v | 📚 | J'{étudie} le droit. | I study law. | Studiuję prawo. | é = a lost s: étudier ≈ study ≈ studiować.
gagner | to win; to earn | wygrywać; zarabiać | v | 🏆 | Il {gagne} bien sa vie. | He earns a good living. | On dobrze zarabia. | gn = ń: [gaɲe]. Both "win" and "earn".
`,
  },
  {
    id: 'u21',
    level: 'A2',
    emoji: '🚀',
    title: { en: 'More useful verbs', pl: 'Więcej przydatnych czasowników' },
    items: `
vivre | to live | żyć; mieszkać | v | 🌱 | On ne {vit} qu'une fois. | You only live once. | Żyje się tylko raz. | je vis, nous vivons. Like "vivid" and "survive". "Vive la France !" = Niech żyje Francja!
perdre | to lose | gubić; tracić; przegrywać | v | 😩 | J'ai {perdu} mon téléphone. | I've lost my phone. | Zgubiłam telefon. | je perds, nous perdons. Past participle: perdu.
oublier | to forget | zapominać | v | 🤦 | J'ai {oublié} mon parapluie. | I forgot my umbrella. | Zapomniałam parasola. | Like "oblivion". N'oublie pas ! = Nie zapomnij!
se souvenir (de) | to remember | pamiętać | v | 🧠 | Tu {te souviens} de moi ? | Do you remember me? | Pamiętasz mnie? | Reflexive; conjugated like venir. Like "souvenir" (a keepsake).
montrer | to show | pokazywać | v | 👉 | Je vais te {montrer} la ville. | I'll show you the town. | Pokażę ci miasto. | Like "demonstrate".
essayer | to try; to try on | próbować; przymierzać | v | 🧪 | Je peux {essayer} cette robe ? | Can I try on this dress? | Mogę przymierzyć tę sukienkę? | Like "essay" (an attempt). j'essaie / j'essaye.
changer | to change | zmieniać | v | 🔄 | Tu as {changé} ! | You've changed! | Zmieniłeś się! | nous changeons.
devenir | to become | stawać się; zostać | v | 🦋 | Elle veut {devenir} actrice. | She wants to become an actress. | Ona chce zostać aktorką. | de + venir: conjugated like venir.
revenir | to come back | wracać | v | 🔙 | Je {reviens} tout de suite. | I'll be right back. | Zaraz wracam. | re + venir. The present tense for the near future, like Polish.
tomber | to fall | upadać; spadać | v | 🍂 | Attention, tu vas {tomber} ! | Careful, you're going to fall! | Uważaj, przewrócisz się! | "tomber amoureux" = to fall in love (zakochać się).
envoyer | to send | wysyłać | v | 📤 | Je t'{envoie} un message. | I'm sending you a message. | Wysyłam ci wiadomość. | j'envoie, nous envoyons. Like "envoy".
recevoir | to receive | otrzymywać; dostawać | v | 📥 | J'ai {reçu} ta lettre. | I got your letter. | Dostałam twój list. | Past participle: reçu (ç before u). Like "receive".
répondre | to answer; to reply | odpowiadać | v | 💬 | Il ne {répond} pas au téléphone. | He isn't answering the phone. | On nie odbiera telefonu. | répondre à quelqu'un. Like "respond".
préférer | to prefer | woleć | v | 👍 | Je {préfère} le thé. | I prefer tea. | Wolę herbatę. | je préfère (è!), nous préférons.
choisir | to choose | wybierać | v | ☝️ | C'est difficile de {choisir}. | It's hard to choose. | Trudno wybrać. | Regular -ir verb like finir: je choisis, nous choisissons.
vendre | to sell | sprzedawać | v | 🏷️ | Ils {vendent} leur maison. | They're selling their house. | Oni sprzedają dom. | Like "vendor". "À vendre" = for sale.
courir | to run | biegać; biec | v | 🏃 | Je {cours} tous les matins. | I run every morning. | Biegam każdego ranka. | je cours, nous courons. Like "courier".
marcher | to walk; to work (function) | chodzić; działać | v | 🚶 | Ça ne {marche} pas. | It doesn't work. | To nie działa. | Like "march". "Ça marche !" = Deal! / OK!
conduire | to drive | prowadzić (samochód) | v | 🚗 | Tu sais {conduire} ? | Can you drive? | Umiesz prowadzić? | Like "conduct". Driving licence = le permis de conduire.
cuisiner | to cook | gotować | v | 👩‍🍳 | J'aime {cuisiner} pour mes amis. | I love cooking for my friends. | Lubię gotować dla przyjaciół. | From "la cuisine".
chanter | to sing | śpiewać | v | 🎤 | Elle {chante} très bien. | She sings very well. | Ona bardzo dobrze śpiewa. | Like "chant". la chanson = song.
danser | to dance | tańczyć | v | 💃 | On va {danser} ce soir ? | Shall we go dancing tonight? | Idziemy dziś potańczyć? | Like "dance" and Polish "tańczyć".
nager | to swim | pływać | v | 🏊 | Je ne sais pas {nager}. | I can't swim. | Nie umiem pływać. | nous nageons. "savoir nager" = umieć pływać.
appeler | to call; to phone | dzwonić; wołać | v | 📞 | Je t'{appelle} ce soir. | I'll call you tonight. | Zadzwonię do ciebie wieczorem. | j'appelle (ll!), nous appelons. s'appeler = to be called.
utiliser | to use | używać | v | 🔧 | Tu peux {utiliser} mon ordinateur. | You can use my computer. | Możesz używać mojego komputera. | Like "utilize".
`,
  },
  {
    id: 'u22',
    level: 'A2',
    emoji: '🛒',
    title: { en: 'Shopping & money', pl: 'Zakupy i pieniądze' },
    items: `
le prix | price | cena | m | 🏷️ | Quel est le {prix} de ce pull ? | What is the price of this jumper? | Jaka jest cena tego swetra? | The x is silent: [pʁi]. Also a prize: le prix Nobel.
la caisse | till; checkout | kasa | f | 🧾 | Payez à la {caisse}, s'il vous plaît. | Please pay at the till. | Proszę zapłacić przy kasie. | The cashier = le caissier / la caissière.
la carte bancaire | bank card | karta płatnicza | f | 💳 | Je peux payer par {carte bancaire} ? | Can I pay by card? | Mogę zapłacić kartą? | Usually just "la carte" or "la CB". "par carte" = by card.
l'euro | euro | euro | m | 💶 | Ça fait dix {euros}. | That's ten euros. | To będzie dziesięć euro. | Linked with the number before it: dix euros [dizøʁo], vingt euros [vɛ̃tøʁo].
la monnaie | change; coins | drobne; reszta | f | 🪙 | Vous avez de la {monnaie} ? | Do you have any change? | Ma pan drobne? | Not "money"! Money = l'argent. "rendre la monnaie" = to give change.
le portefeuille | wallet | portfel | m | 👛 | J'ai perdu mon {portefeuille}. | I've lost my wallet. | Zgubiłam portfel. | Polish "portfel" comes from it: porte (carry) + feuille (sheet).
coûter | to cost | kosztować | v | 💰 | Ce livre {coûte} vingt euros. | This book costs twenty euros. | Ta książka kosztuje dwadzieścia euro. | The û hides an old s (Latin constare), like English "cost".
dépenser | to spend (money) | wydawać (pieniądze) | v | 💸 | Je {dépense} trop en vêtements. | I spend too much on clothes. | Wydaję za dużo na ubrania. | Only for money. Spending time = passer du temps.
économiser | to save (money) | oszczędzać | v | 🐷 | On {économise} pour les vacances. | We're saving for the holidays. | Oszczędzamy na wakacje. | Savings = les économies.
bon marché | cheap | tani | adj | 👍 | Les fruits sont {bon marché} ici. | Fruit is cheap here. | Owoce są tu tanie. | Never changes: des chaussures bon marché. In speech, "pas cher" is just as common.
les soldes | the sales | wyprzedaż | mpl | 🛍️ | J'ai acheté cette robe pendant les {soldes}. | I bought this dress in the sales. | Kupiłam tę sukienkę na wyprzedaży. | Masculine plural. The big French sales are in January and July.
le supermarché | supermarket | supermarket | m | 🏪 | Je vais au {supermarché}. | I'm going to the supermarket. | Idę do supermarketu. | super + marché (market).
le client / la cliente | customer | klient / klientka | m | 🧍 | Le {client} est roi. | The customer is king. | Klient jest królem. | -
le vendeur / la vendeuse | shop assistant; seller | sprzedawca / sprzedawczyni | m | 🧑‍💼 | La {vendeuse} est très gentille. | The shop assistant is very kind. | Sprzedawczyni jest bardzo miła. | From vendre (to sell).
le cadeau | present; gift | prezent | m | 🎁 | C'est un {cadeau} pour toi. | It's a present for you. | To prezent dla ciebie. | Plural: les cadeaux. "C'est cadeau !" = It's on the house!
faire les courses | to do the (food) shopping | robić zakupy | phr | 🛒 | Je {fais les courses} le samedi. | I do the shopping on Saturdays. | Robię zakupy w soboty. | Food and everyday things. Shopping for fun (clothes) = faire du shopping.
la bouteille | bottle | butelka | f | 🍾 | Une {bouteille} d'eau, s'il vous plaît. | A bottle of water, please. | Butelkę wody poproszę. | Quantity + de: une bouteille de vin, un kilo de pommes.
le kilo | kilo | kilogram | m | ⚖️ | Un {kilo} de tomates, s'il vous plaît. | A kilo of tomatoes, please. | Kilogram pomidorów poproszę. | Half a kilo = une livre (a "pound") or 500 grammes.
le paquet | packet; parcel | paczka | m | 📦 | Un {paquet} de biscuits. | A packet of biscuits. | Paczka herbatników. | Polish "pakiet" comes from it.
la taille | size (clothes); height | rozmiar; wzrost | f | 📏 | Vous faites quelle {taille} ? | What size are you? | Jaki nosi pani rozmiar? | Shoe size = la pointure.
gratuit / gratuite | free (of charge) | darmowy; bezpłatny | adj | 🆓 | L'entrée est {gratuite}. | Entry is free. | Wstęp jest bezpłatny. | gratuit = costs nothing; libre = free to do things, not busy.
rendre | to give back | oddawać; zwracać | v | 🔁 | Je te {rends} ton livre demain. | I'll give you your book back tomorrow. | Oddam ci książkę jutro. | Also "rendre visite à" = to visit someone; "rendre heureux" = to make happy.
`,
  },
  {
    id: 'u23',
    level: 'A2',
    emoji: '🍽️',
    title: { en: 'Restaurant & kitchen', pl: 'Restauracja i kuchnia' },
    items: `
le restaurant | restaurant | restauracja | m | 🍽️ | On mange au {restaurant} ce soir ? | Shall we eat out tonight? | Zjemy dziś wieczorem w restauracji? | Masculine in French. The final t is silent.
le serveur / la serveuse | waiter / waitress | kelner / kelnerka | m | 🤵 | Le {serveur} arrive. | The waiter is coming. | Kelner już idzie. | To call one, say "S'il vous plaît !" — never "Garçon !".
le menu | set menu | zestaw (dnia) | m | 📋 | Je prends le {menu} à quinze euros. | I'll have the fifteen-euro set menu. | Wezmę zestaw za piętnaście euro. | Careful: "le menu" is a fixed-price meal. The list of dishes is "la carte".
le plat | dish; main course | danie | m | 🍲 | Quel est le {plat} du jour ? | What's the dish of the day? | Jakie jest danie dnia? | entrée (starter) → plat (main) → dessert.
l'entrée | starter; entrance | przystawka; wejście | f | 🥗 | Comme {entrée}, je prends une soupe. | For my starter, I'll have soup. | Na przystawkę wezmę zupę. | Not the American "entrée" (main course)! Also the entrance of a building.
le dessert | dessert | deser | m | 🍮 | Qu'est-ce que vous avez comme {dessert} ? | What do you have for dessert? | Co mają państwo na deser? | Double s = [s]. With one s, "le désert" is a desert.
le gâteau | cake | ciasto; tort | m | 🍰 | Ce {gâteau} au chocolat est délicieux. | This chocolate cake is delicious. | To ciasto czekoladowe jest pyszne. | Plural: les gâteaux.
les pâtes | pasta | makaron | fpl | 🍝 | Ce soir, on mange des {pâtes}. | Tonight we're having pasta. | Dziś wieczorem jemy makaron. | Always plural. "la pâte" (singular) = dough.
le riz | rice | ryż | m | 🍚 | Du poulet avec du {riz}. | Chicken with rice. | Kurczak z ryżem. | Silent z: [ʁi].
la soupe | soup | zupa | f | 🥣 | La {soupe} est trop chaude. | The soup is too hot. | Zupa jest za gorąca. | -
la pomme de terre | potato | ziemniak | f | 🥔 | J'adore les {pommes de terre}. | I love potatoes. | Uwielbiam ziemniaki. | Literally "earth apple" — like the old Polish "jabłko ziemne".
les frites | chips; French fries | frytki | fpl | 🍟 | Je voudrais des {frites}. | I'd like some chips. | Poproszę frytki. | From "pommes frites" (fried potatoes). Polish "frytki" comes from French.
la tomate | tomato | pomidor | f | 🍅 | Une salade de {tomates}. | A tomato salad. | Sałatka z pomidorów. | -
le beurre | butter | masło | m | 🧈 | Du pain avec du {beurre}. | Bread and butter. | Chleb z masłem. | [bœʁ].
l'huile | oil | olej; oliwa | f | 🫒 | Un peu d'{huile} d'olive. | A little olive oil. | Trochę oliwy z oliwek. | Silent h, so: l'huile, de l'huile.
le jus | juice | sok | m | 🧃 | Un {jus} d'orange, s'il vous plaît. | An orange juice, please. | Sok pomarańczowy poproszę. | Silent s: [ʒy].
le verre | glass | szklanka; kieliszek | m | 🥛 | Un {verre} de vin rouge. | A glass of red wine. | Kieliszek czerwonego wina. | Also the material: "en verre" = made of glass. Sounds like vert and vers.
l'assiette | plate | talerz | f | 🍽️ | L'{assiette} est vide. | The plate is empty. | Talerz jest pusty. | -
la fourchette | fork | widelec | f | 🍴 | Je peux avoir une {fourchette} ? | Can I have a fork? | Mogę prosić o widelec? | A little "fourche" (pitchfork).
le couteau | knife | nóż | m | 🔪 | Ce {couteau} ne coupe pas. | This knife doesn't cut. | Ten nóż nie kroi. | Plural: les couteaux.
la cuillère | spoon | łyżka | f | 🥄 | Une {cuillère} de sucre. | A spoonful of sugar. | Łyżka cukru. | Teaspoon = une petite cuillère.
réserver | to book; to reserve | rezerwować | v | 📞 | J'ai {réservé} une table pour deux. | I've booked a table for two. | Zarezerwowałam stolik dla dwóch osób. | A booking = une réservation.
commander | to order | zamawiać | v | 📝 | Vous êtes prêts à {commander} ? | Are you ready to order? | Czy są państwo gotowi zamówić? | Like "command". An order = une commande.
cuire | to cook (with heat) | gotować (się); piec | v | 🍳 | Le riz doit {cuire} dix minutes. | The rice has to cook for ten minutes. | Ryż musi się gotować dziesięć minut. | cuisiner = to do the cooking; cuire = what heat does to the food. "bien cuit" = well done.
`,
  },
  {
    id: 'u24',
    level: 'A2',
    emoji: '🏢',
    title: { en: 'Flat & neighbourhood', pl: 'Mieszkanie i okolica' },
    items: `
l'appartement | flat; apartment | mieszkanie | m | 🏢 | Nous habitons dans un petit {appartement}. | We live in a small flat. | Mieszkamy w małym mieszkaniu. | Double p in French.
l'immeuble | block of flats; building | blok; budynek | m | 🏬 | Mon {immeuble} a six étages. | My building has six floors. | Mój blok ma sześć pięter. | Real estate = l'immobilier.
l'étage | floor; storey | piętro | m | 🔼 | J'habite au troisième {étage}. | I live on the third floor. | Mieszkam na trzecim piętrze. | Ground floor = le rez-de-chaussée, then the 1st floor — counted the Polish way.
l'ascenseur | lift; elevator | winda | m | 🛗 | L'{ascenseur} est en panne. | The lift is out of order. | Winda jest zepsuta. | Related to "ascend". "en panne" = broken down.
l'escalier | stairs | schody | m | 🪜 | Je prends l'{escalier}. | I take the stairs. | Idę schodami. | Singular in French, plural in Polish and English.
le salon | living room | salon; pokój dzienny | m | 🛋️ | On regarde la télé dans le {salon}. | We watch TV in the living room. | Oglądamy telewizję w salonie. | Polish "salon" comes from French.
la salle de bains | bathroom | łazienka | f | 🛁 | La {salle de bains} est à gauche. | The bathroom is on the left. | Łazienka jest po lewej. | The toilet is often a separate room: les toilettes.
les toilettes | toilet | toaleta | fpl | 🚻 | Où sont les {toilettes}, s'il vous plaît ? | Where is the toilet, please? | Gdzie jest toaleta? | Always plural. Also "les WC" [vese].
le loyer | rent | czynsz | m | 🔑 | Le {loyer} est cher à Paris. | Rent is expensive in Paris. | Czynsz w Paryżu jest wysoki. | From louer (to rent).
louer | to rent | wynajmować | v | 📝 | On {loue} une maison pour l'été. | We're renting a house for the summer. | Wynajmujemy dom na lato. | Both the owner and the tenant "louent". "À louer" = for rent.
déménager | to move (house) | przeprowadzać się | v | 🚚 | Nous {déménageons} en mars. | We're moving in March. | Przeprowadzamy się w marcu. | dé- + ménage (household). nous déménageons keeps the e.
le voisin / la voisine | neighbour | sąsiad / sąsiadka | m | 🏘️ | Ma {voisine} est très sympa. | My neighbour is really nice. | Moja sąsiadka jest bardzo sympatyczna. | -
le quartier | neighbourhood; district | dzielnica; okolica | m | 🗺️ | C'est un {quartier} calme. | It's a quiet neighbourhood. | To spokojna okolica. | Literally "quarter", as in the Latin Quarter (le Quartier latin).
le mur | wall | ściana; mur | m | 🧱 | Il y a des photos sur le {mur}. | There are photos on the wall. | Na ścianie wiszą zdjęcia. | Same Latin root (murus) as Polish "mur".
le canapé | sofa | kanapa | m | 🛋️ | Le chat dort sur le {canapé}. | The cat is sleeping on the sofa. | Kot śpi na kanapie. | Polish "kanapa" and "kanapka" both come from French "canapé"!
l'armoire | wardrobe | szafa | f | 🚪 | Mes vêtements sont dans l'{armoire}. | My clothes are in the wardrobe. | Moje ubrania są w szafie. | Feminine. Originally a cupboard for arms (weapons).
le frigo | fridge | lodówka | m | 🧊 | Il n'y a rien dans le {frigo}. | There's nothing in the fridge. | W lodówce nic nie ma. | Short for le réfrigérateur.
la lampe | lamp | lampa | f | 💡 | Allume la {lampe}, s'il te plaît. | Turn on the lamp, please. | Zapal lampę, proszę. | -
le chauffage | heating | ogrzewanie | m | 🔥 | Le {chauffage} ne marche pas. | The heating isn't working. | Ogrzewanie nie działa. | From chauffer (to heat) — and a "chauffeur" once stoked the engine!
propre | clean; own | czysty; własny | adj | ✨ | La cuisine est {propre}. | The kitchen is clean. | Kuchnia jest czysta. | Before the noun it means "own": ma propre chambre = my own room.
sale | dirty | brudny | adj | 🧽 | Mes chaussures sont {sales}. | My shoes are dirty. | Moje buty są brudne. | Not a "sale" — that's les soldes!
calme | calm; quiet | spokojny; cichy | adj | 😌 | La rue est très {calme}. | The street is very quiet. | Ulica jest bardzo spokojna. | Same for masculine and feminine.
confortable | comfortable | wygodny | adj | 🛏️ | Ce lit est très {confortable}. | This bed is very comfortable. | To łóżko jest bardzo wygodne. | Spelt with n in French: confortable.
`,
  },
  {
    id: 'u25',
    level: 'A2',
    emoji: '🗺️',
    title: { en: 'Around town', pl: 'Po mieście' },
    items: `
le centre-ville | town centre | centrum miasta | m | 🏙️ | On se retrouve au {centre-ville} ? | Shall we meet in the town centre? | Spotkamy się w centrum? | -
la place | square; seat; room | plac; miejsce | f | ⛲ | Le café est sur la {place}. | The café is on the square. | Kawiarnia jest na placu. | Also a seat: "Cette place est libre ?" = Is this seat free?
le pont | bridge | most | m | 🌉 | On traverse le {pont}. | We cross the bridge. | Przechodzimy przez most. | The oldest bridge in Paris is called "le Pont Neuf" — the New Bridge.
le parc | park | park | m | 🌳 | Les enfants jouent au {parc}. | The children are playing in the park. | Dzieci bawią się w parku. | The final c is pronounced: [paʁk].
l'église | church | kościół | f | ⛪ | L'{église} est très ancienne. | The church is very old. | Kościół jest bardzo stary. | Same Greek root as English "ecclesiastical".
la poste | post office | poczta | f | 📮 | Je vais à la {poste} envoyer un colis. | I'm going to the post office to send a parcel. | Idę na pocztę wysłać paczkę. | Feminine. "le poste" (masculine) = a job, a position.
la mairie | town hall | ratusz; urząd miasta | f | 🏛️ | On s'est mariés à la {mairie}. | We got married at the town hall. | Wzięliśmy ślub w urzędzie stanu cywilnego. | From le maire (mayor). Every French wedding happens here first.
le cinéma | cinema | kino | m | 🎬 | On va au {cinéma} ce soir ? | Shall we go to the cinema tonight? | Idziemy dziś wieczorem do kina? | Informal: le ciné.
le feu | traffic light; fire | światła (drogowe); ogień | m | 🚦 | Tournez à droite au {feu}. | Turn right at the lights. | Proszę skręcić w prawo na światłach. | Plural: les feux. "Au feu !" = Fire!
le coin | corner | róg | m | 📐 | La boulangerie est au {coin} de la rue. | The bakery is on the corner of the street. | Piekarnia jest na rogu ulicy. | "dans le coin" = around here.
le carrefour | crossroads | skrzyżowanie | m | 🚸 | Au {carrefour}, continuez tout droit. | At the crossroads, go straight on. | Na skrzyżowaniu proszę jechać prosto. | Literally "four ways".
l'arrêt | stop (bus, tram) | przystanek | m | 🚏 | L'{arrêt} de bus est en face. | The bus stop is opposite. | Przystanek autobusowy jest naprzeciwko. | From arrêter (to stop).
le parking | car park | parking | m | 🅿️ | Le {parking} est complet. | The car park is full. | Parking jest pełny. | An English word with a French meaning: the place, not the activity.
traverser | to cross | przechodzić (przez) | v | 🚶 | {Traversez} la rue au feu vert. | Cross the street when the light is green. | Przechodź przez ulicę na zielonym świetle. | No preposition: traverser la rue.
continuer | to carry on; to continue | iść dalej; kontynuować | v | ➡️ | {Continuez} jusqu'à la gare. | Carry on to the station. | Proszę iść dalej aż do dworca. | -
descendre | to go down; to get off | schodzić; wysiadać | v | ⬇️ | On {descend} au prochain arrêt. | We get off at the next stop. | Wysiadamy na następnym przystanku. | Takes être in the past: je suis descendue.
monter | to go up; to get on | wchodzić (na górę); wsiadać | v | ⬆️ | {Montez} dans le bus. | Get on the bus. | Proszę wsiąść do autobusu. | Takes être: elle est montée. Like "mount".
se trouver | to be (located) | znajdować się | v | 📍 | Où {se trouve} la gare ? | Where is the station? | Gdzie znajduje się dworzec? | Literally "to find itself" — exactly like Polish "znajdować się".
se perdre | to get lost | zgubić się | v | 😵‍💫 | Je me suis {perdue} dans le métro. | I got lost in the metro. | Zgubiłam się w metrze. | perdre = to lose; se perdre = to lose oneself.
à pied | on foot | pieszo | phr | 🚶‍♀️ | Je vais au travail {à pied}. | I walk to work. | Chodzę do pracy pieszo. | à pied, à vélo — but en bus, en voiture.
en face (de) | opposite | naprzeciwko | prep | ↔️ | La pharmacie est {en face} de la poste. | The pharmacy is opposite the post office. | Apteka jest naprzeciwko poczty. | Literally "in the face of".
à côté (de) | next to | obok | prep | 👫 | J'habite {à côté} du parc. | I live next to the park. | Mieszkam obok parku. | de + le = du: à côté du parc.
jusqu'à | as far as; until | aż do | prep | 🏁 | Allez {jusqu'à} la place. | Go as far as the square. | Proszę iść aż do placu. | Also for time: jusqu'à demain = until tomorrow.
`,
  },
  {
    id: 'u26',
    level: 'A2',
    emoji: '⚽',
    title: { en: 'Free time', pl: 'Czas wolny' },
    items: `
le sport | sport | sport | m | 🏅 | Tu fais du {sport} ? | Do you do any sport? | Uprawiasz jakiś sport? | faire du sport, faire du vélo, faire de la natation.
le football | football; soccer | piłka nożna | m | ⚽ | Il joue au {football} le dimanche. | He plays football on Sundays. | W niedziele gra w piłkę nożną. | Usually "le foot". jouer à + a sport, jouer de + an instrument.
le match | match; game | mecz | m | 🏟️ | On regarde le {match} ce soir ? | Shall we watch the match tonight? | Oglądamy dziś mecz? | Plural: les matchs.
l'équipe | team | drużyna; zespół | f | 👥 | Notre {équipe} a gagné ! | Our team won! | Nasza drużyna wygrała! | Polish "ekipa" comes from French "équipe". Also a team at work.
le film | film; movie | film | m | 🎞️ | Ce {film} est génial. | This film is great. | Ten film jest świetny. | VO (version originale) = in the original language, with subtitles.
la chanson | song | piosenka | f | 🎵 | J'adore cette {chanson} ! | I love this song! | Uwielbiam tę piosenkę! | From chanter (to sing).
le concert | concert | koncert | m | 🎤 | On va au {concert} samedi. | We're going to the concert on Saturday. | W sobotę idziemy na koncert. | -
la photo | photo | zdjęcie | f | 📷 | Tu peux prendre une {photo} de nous ? | Can you take a photo of us? | Możesz zrobić nam zdjęcie? | Feminine (short for la photographie). prendre une photo = to take a photo.
le jeu | game | gra | m | 🎲 | On joue à un {jeu} de société ? | Shall we play a board game? | Zagramy w grę planszową? | Plural: les jeux. Video game = le jeu vidéo.
la fête | party; celebration | impreza; święto | f | 🥳 | Tu viens à ma {fête} samedi ? | Are you coming to my party on Saturday? | Przyjdziesz na moją imprezę w sobotę? | The ê hides an old s: fête = "feast", "fiesta".
l'anniversaire | birthday; anniversary | urodziny; rocznica | m | 🎂 | Joyeux {anniversaire} ! | Happy birthday! | Wszystkiego najlepszego z okazji urodzin! | Masculine. One word for both "urodziny" and "rocznica".
le week-end | weekend | weekend | m | 📅 | Bon {week-end} ! | Have a nice weekend! | Miłego weekendu! | In Quebec: la fin de semaine.
la promenade | walk; stroll | spacer | f | 🚶‍♀️ | On fait une {promenade} au bord de la mer ? | Shall we go for a walk by the sea? | Pójdziemy na spacer nad morze? | Polish "promenada" comes from it. Informal: la balade.
se promener | to go for a walk | spacerować | v | 🌳 | On {se promène} dans le parc. | We're walking in the park. | Spacerujemy po parku. | je me promène (è).
s'amuser | to have fun | bawić się | v | 🎉 | Les enfants {s'amusent} bien. | The children are having fun. | Dzieci dobrze się bawią. | "Amuse-toi bien !" = Have fun!
se reposer | to rest | odpoczywać | v | 😴 | Le dimanche, je {me repose}. | On Sundays I rest. | W niedziele odpoczywam. | -
inviter | to invite | zapraszać | v | 💌 | Je t'{invite} au restaurant. | I'm taking you out for a meal (my treat). | Zapraszam cię do restauracji. | "Je t'invite" means "I'm paying" — just like Polish "zapraszam".
les loisirs | free-time activities; hobbies | hobby; rozrywki | mpl | 🎨 | Quels sont tes {loisirs} ? | What are your hobbies? | Jakie masz hobby? | Mostly plural. "le hobby" is used too.
la lecture | reading | czytanie; lektura | f | 📖 | J'adore la {lecture}. | I love reading. | Uwielbiam czytać. | False friend: a university lecture = un cours magistral. Polish "lektura" is the same word.
le roman | novel | powieść | m | 📚 | Je lis un {roman} policier. | I'm reading a detective novel. | Czytam kryminał. | Polish "romans" is a love affair; French "roman" is any novel.
la guitare | guitar | gitara | f | 🎸 | Elle joue de la {guitare}. | She plays the guitar. | Ona gra na gitarze. | Instruments take "jouer de": du piano, de la guitare.
dessiner | to draw | rysować | v | ✏️ | Ma fille aime {dessiner}. | My daughter loves drawing. | Moja córka lubi rysować. | A drawing = un dessin. Cartoons = les dessins animés.
`,
  },
  {
    id: 'u27',
    level: 'A2',
    emoji: '😊',
    title: { en: 'Feelings & character', pl: 'Uczucia i charakter' },
    items: `
la joie | joy | radość | f | 😄 | Elle pleure de {joie}. | She's crying with joy. | Płacze z radości. | "de joie" = with joy, like Polish "z radości".
la peur | fear | strach | f | 😨 | J'ai {peur} des araignées. | I'm afraid of spiders. | Boję się pająków. | "avoir peur de" — you "have fear", as with avoir faim, avoir froid.
en colère | angry | zły; rozgniewany | phr | 😠 | Pourquoi tu es {en colère} ? | Why are you angry? | Dlaczego jesteś zła? | Literally "in anger".
inquiet / inquiète | worried | zaniepokojony | adj | 😟 | Je suis {inquiète} pour lui. | I'm worried about him. | Martwię się o niego. | "Ne t'inquiète pas !" = Don't worry!
surpris / surprise | surprised | zaskoczony | adj | 😮 | Je suis très {surprise} ! | I'm very surprised! | Jestem bardzo zaskoczona! | -
amoureux / amoureuse | in love | zakochany | adj | 😍 | Il est {amoureux} de toi. | He's in love with you. | Jest w tobie zakochany. | "tomber amoureux de" = to fall in love with — in love "of" someone.
sympa | nice; friendly | sympatyczny; miły | adj | 😊 | Ton frère est très {sympa}. | Your brother is really nice. | Twój brat jest bardzo sympatyczny. | Short for sympathique. Same for him and her.
drôle | funny | zabawny; śmieszny | adj | 😂 | Ce film est très {drôle}. | This film is very funny. | Ten film jest bardzo zabawny. | Can also mean odd: "C'est drôle…" = That's strange…
timide | shy | nieśmiały | adj | 🙈 | Elle est un peu {timide}. | She's a bit shy. | Jest trochę nieśmiała. | -
intelligent / intelligente | intelligent; clever | inteligentny | adj | 🧠 | C'est une fille très {intelligente}. | She's a very clever girl. | To bardzo inteligentna dziewczyna. | -
bête | stupid; silly | głupi | adj | 🤪 | C'est {bête}, j'ai oublié. | Silly me, I forgot. | Głupio wyszło, zapomniałam. | Also a noun: une bête = a beast (the ê hides an s).
méchant / méchante | mean; nasty | złośliwy; niegrzeczny | adj | 😈 | Ne sois pas {méchant} ! | Don't be mean! | Nie bądź złośliwy! | "Chien méchant" on a gate = Beware of the dog.
poli / polie | polite | uprzejmy | adj | 🎩 | Il est toujours très {poli}. | He's always very polite. | Zawsze jest bardzo uprzejmy. | Opposite: impoli. Politeness = la politesse.
fier / fière | proud | dumny | adj | 🦚 | Je suis {fière} de toi ! | I'm proud of you! | Jestem z ciebie dumna! | The r is pronounced: [fjɛʁ].
énervé / énervée | annoyed; wound up | zdenerwowany | adj | 😤 | Je suis {énervée} ce matin. | I'm annoyed this morning. | Jestem dziś rano zdenerwowana. | Polish "zdenerwowany" and French "énervé" share the same nerves (nerf).
s'ennuyer | to be bored | nudzić się | v | 🥱 | Je {m'ennuie} ici. | I'm bored here. | Nudzę się tutaj. | Another "się" verb. Boring = ennuyeux.
rire | to laugh | śmiać się | v | 🤣 | On a beaucoup {ri}. | We laughed a lot. | Bardzo się śmialiśmy. | Past participle: ri. "C'est pour rire" = it's just a joke.
pleurer | to cry | płakać | v | 😢 | Le bébé {pleure}. | The baby is crying. | Dziecko płacze. | -
sourire | to smile; a smile | uśmiechać się; uśmiech | v | 🙂 | Elle {sourit} tout le temps. | She smiles all the time. | Ona ciągle się uśmiecha. | sou(s) + rire = "under-laugh", like Polish "u-śmiech". Also a noun: un sourire.
détester | to hate | nienawidzić | v | 👎 | Je {déteste} le froid. | I hate the cold. | Nienawidzę zimna. | Softer: je n'aime pas du tout.
espérer | to hope | mieć nadzieję | v | 🤞 | J'{espère} que tu vas bien. | I hope you're well. | Mam nadzieję, że u ciebie wszystko dobrze. | j'espère (è). Hope = l'espoir.
le caractère | character; personality | charakter | m | 🧩 | Elle a bon {caractère}. | She's good-natured. | Ma dobry charakter. | "avoir mauvais caractère" = to be bad-tempered.
`,
  },
  {
    id: 'u28',
    level: 'A2',
    emoji: '💻',
    title: { en: 'Technology', pl: 'Technologia' },
    items: `
le portable | mobile phone | komórka | m | 📱 | Mon {portable} n'a plus de batterie. | My mobile's battery is dead. | Rozładowała mi się komórka. | Short for "téléphone portable". Also a laptop (ordinateur portable).
l'écran | screen | ekran | m | 🖥️ | L'{écran} est cassé. | The screen is broken. | Ekran jest rozbity. | Polish "ekran" comes from French "écran".
le message | message; text | wiadomość | m | 💬 | Je t'envoie un {message}. | I'll send you a message. | Wyślę ci wiadomość. | A text message = un SMS, un texto.
le mail | email | mejl | m | 📧 | J'ai reçu ton {mail}. | I got your email. | Dostałam twojego mejla. | Also "l'e-mail"; officially "le courriel".
le mot de passe | password | hasło | m | 🔐 | J'ai oublié mon {mot de passe}. | I've forgotten my password. | Zapomniałam hasła. | Literally "word of passage".
l'application | app | aplikacja | f | 📲 | Télécharge cette {application}. | Download this app. | Pobierz tę aplikację. | Short: une appli. -tion = -cja.
télécharger | to download | pobierać; ściągać | v | ⬇️ | Je {télécharge} un film. | I'm downloading a film. | Ściągam film. | télé (far) + charger (to load).
en ligne | online | online; przez internet | phr | 🌐 | J'achète tout {en ligne}. | I buy everything online. | Wszystko kupuję przez internet. | Literally "in line". Offline = hors ligne.
le wifi | wi-fi | wi-fi | m | 📶 | Quel est le code du {wifi} ? | What's the wi-fi password? | Jakie jest hasło do wi-fi? | Pronounced [wifi].
le réseau | network; signal | sieć; zasięg | m | 📡 | Il n'y a pas de {réseau} ici. | There's no signal here. | Nie ma tu zasięgu. | Social networks = les réseaux sociaux.
la batterie | battery | bateria | f | 🔋 | Ma {batterie} est presque vide. | My battery is almost flat. | Bateria prawie mi się rozładowała. | Also the drums (instrument).
charger | to charge; to load | ładować | v | 🔌 | Je dois {charger} mon téléphone. | I have to charge my phone. | Muszę naładować telefon. | A charger = un chargeur.
le compte | account | konto | m | 👤 | Créez un {compte}. | Create an account. | Załóż konto. | From compter (to count).
la vidéo | video | film; filmik | f | 🎥 | Regarde cette {vidéo} ! | Watch this video! | Obejrzyj ten filmik! | Feminine.
partager | to share | dzielić (się); udostępniać | v | 🤝 | On {partage} l'addition ? | Shall we split the bill? | Dzielimy rachunek? | nous partageons.
le lien | link; bond | link; więź | m | 🔗 | Je t'envoie le {lien}. | I'll send you the link. | Wyślę ci link. | Also a bond between people: les liens familiaux.
cliquer | to click | klikać | v | 🖱️ | {Cliquez} ici. | Click here. | Kliknij tutaj. | -
l'imprimante | printer | drukarka | f | 🖨️ | L'{imprimante} ne marche pas. | The printer isn't working. | Drukarka nie działa. | From imprimer (to print).
allumer | to turn on; to light | włączać; zapalać | v | 💡 | {Allume} la télé. | Turn on the TV. | Włącz telewizor. | Also "allumer une bougie" = to light a candle.
éteindre | to turn off; to put out | wyłączać; gasić | v | 📴 | N'oublie pas d'{éteindre} la lumière. | Don't forget to turn off the light. | Nie zapomnij zgasić światła. | j'éteins, nous éteignons; past: éteint.
le clavier | keyboard | klawiatura | m | ⌨️ | Le {clavier} est français. | The keyboard is French. | Klawiatura jest francuska. | French keyboards are AZERTY, not QWERTY. Same Latin root (clavis = key) as "klawiatura".
`,
  },
  {
    id: 'u29',
    level: 'A2',
    emoji: '🩺',
    title: { en: "At the doctor's", pl: 'U lekarza' },
    items: `
la santé | health | zdrowie | f | 💚 | La {santé}, c'est important. | Health is important. | Zdrowie jest ważne. | "Santé !" (cheers) = "to your health", like "na zdrowie".
la douleur | pain | ból | f | 🤕 | J'ai une {douleur} dans le dos. | I have a pain in my back. | Boli mnie plecy. | In everyday speech: "J'ai mal au dos."
la fièvre | fever; temperature | gorączka | f | 🤒 | Il a de la {fièvre}. | He has a temperature. | Ma gorączkę. | -
le rhume | cold | przeziębienie; katar | m | 🤧 | J'ai un gros {rhume}. | I have a bad cold. | Jestem mocno przeziębiona. | Silent h. Same Greek root as "rheumatism".
la grippe | flu | grypa | f | 🦠 | Elle a la {grippe}. | She has the flu. | Ona ma grypę. | Polish "grypa" comes from French "grippe".
tousser | to cough | kaszleć | v | 😷 | Je {tousse} depuis trois jours. | I've been coughing for three days. | Kaszlę od trzech dni. | Double s = [s]. A cough = la toux.
le médicament | medicine | lek | m | 💊 | Prenez ce {médicament} trois fois par jour. | Take this medicine three times a day. | Proszę brać ten lek trzy razy dziennie. | Illegal drugs = la drogue.
l'ordonnance | prescription | recepta | f | 📄 | Le médecin m'a fait une {ordonnance}. | The doctor wrote me a prescription. | Lekarz wypisał mi receptę. | From ordonner (to order).
le dentiste | dentist | dentysta | m | 🦷 | J'ai rendez-vous chez le {dentiste}. | I have an appointment at the dentist's. | Mam wizytę u dentysty. | chez le dentiste = at the dentist's, like "u dentysty".
le dos | back | plecy | m | 🔙 | J'ai mal au {dos}. | My back hurts. | Bolą mnie plecy. | Singular in French, plural in Polish. Silent s.
le ventre | belly; stomach | brzuch | m | 🫃 | J'ai mal au {ventre}. | I have a stomach ache. | Boli mnie brzuch. | A ventriloquist is a "belly-speaker".
la gorge | throat | gardło | f | 🗣️ | J'ai mal à la {gorge}. | I have a sore throat. | Boli mnie gardło. | -
la jambe | leg | noga | f | 🦵 | Il s'est cassé la {jambe}. | He broke his leg. | Złamał nogę. | With body parts, French uses "se" + the article, not "his": se casser la jambe.
le genou | knee | kolano | m | 🩼 | J'ai mal au {genou}. | My knee hurts. | Boli mnie kolano. | Plural with x: les genoux.
le doigt | finger | palec | m | ☝️ | Je me suis coupé le {doigt}. | I cut my finger. | Skaleczyłam się w palec. | Silent g and t: [dwa]. A toe = un orteil.
l'oreille | ear | ucho | f | 👂 | J'ai mal à l'{oreille}. | I have an earache. | Boli mnie ucho. | -
se sentir | to feel | czuć się | v | 🌡️ | Je ne {me sens} pas bien. | I don't feel well. | Nie czuję się dobrze. | A "się" verb, exactly like Polish "czuć się".
guérir | to heal; to get better | wyleczyć; wyzdrowieć | v | 🩹 | Il est complètement {guéri}. | He has fully recovered. | Całkiem wyzdrowiał. | Like finir: je guéris, nous guérissons.
blessé / blessée | injured | ranny | adj | 🤕 | Elle est {blessée} à la main. | She has hurt her hand. | Ma zranioną rękę. | Not "blessed" (= béni)! A wound = une blessure.
les urgences | A&E; emergency room | SOR; izba przyjęć | fpl | 🚑 | On l'a emmené aux {urgences}. | They took him to A&E. | Zabrali go na SOR. | The European emergency number 112 works in France too.
l'ambulance | ambulance | karetka | f | 🚨 | Appelez une {ambulance} ! | Call an ambulance! | Wezwijcie karetkę! | -
fumer | to smoke | palić (papierosy) | v | 🚬 | Je ne {fume} pas. | I don't smoke. | Nie palę. | "Défense de fumer" = no smoking.
enceinte | pregnant | w ciąży | adj | 🤰 | Ma sœur est {enceinte} ! | My sister is pregnant! | Moja siostra jest w ciąży! | Also "une enceinte" = a loudspeaker!
`,
  },
  {
    id: 'u30',
    level: 'A2',
    emoji: '👔',
    title: { en: 'Jobs', pl: 'Zawody' },
    items: `
le métier | trade; profession | zawód | m | 🛠️ | Quel est ton {métier} ? | What do you do for a living? | Jaki masz zawód? | Also: "Qu'est-ce que tu fais dans la vie ?"
l'emploi | job; employment | posada; zatrudnienie | m | 💼 | Elle cherche un {emploi}. | She's looking for a job. | Ona szuka pracy. | -
le salaire | salary; wage | pensja; wynagrodzenie | m | 💶 | Le {salaire} est bon. | The salary is good. | Pensja jest dobra. | From Latin "salarium" — salt money.
le chômage | unemployment | bezrobocie | m | 📉 | Il est au {chômage}. | He's unemployed. | Jest bezrobotny. | "être au chômage" = to be out of work.
l'employé / l'employée | employee; clerk | pracownik / pracownica | m | 🧑‍💼 | C'est un {employé} de banque. | He's a bank clerk. | To pracownik banku. | -
le directeur / la directrice | director; head; manager | dyrektor / dyrektorka | m | 👩‍💼 | La {directrice} est en réunion. | The director is in a meeting. | Pani dyrektor jest na zebraniu. | -
le stage | internship; training course | staż; praktyki | m | 🏢 | Je fais un {stage} de six mois. | I'm doing a six-month internship. | Robię sześciomiesięczny staż. | Polish "staż" comes from French "stage". An intern = un / une stagiaire.
l'entretien | interview; upkeep | rozmowa (kwalifikacyjna); konserwacja | m | 🤝 | J'ai un {entretien} d'embauche demain. | I have a job interview tomorrow. | Jutro mam rozmowę kwalifikacyjną. | -
le CV | CV; résumé | CV | m | 📄 | Envoyez votre {CV}. | Send your CV. | Proszę przesłać CV. | Pronounced [seve].
le contrat | contract | umowa | m | ✍️ | J'ai signé le {contrat}. | I've signed the contract. | Podpisałam umowę. | CDI = permanent contract; CDD = fixed-term contract.
la retraite | retirement; pension | emerytura | f | 🏖️ | Mon père est à la {retraite}. | My dad is retired. | Mój tata jest na emeryturze. | A retired person = un retraité / une retraitée.
l'avocat / l'avocate | lawyer | adwokat / adwokatka | m | ⚖️ | Elle est {avocate}. | She's a lawyer. | Jest adwokatką. | Also "avocado"! No article with jobs: elle est avocate.
l'infirmier / l'infirmière | nurse | pielęgniarz / pielęgniarka | m | 👩‍⚕️ | Ma mère est {infirmière}. | My mum is a nurse. | Moja mama jest pielęgniarką. | -
l'ingénieur / l'ingénieure | engineer | inżynier | m | 👷 | Il travaille comme {ingénieur}. | He works as an engineer. | Pracuje jako inżynier. | Polish "inżynier" comes from French.
le cuisinier / la cuisinière | cook | kucharz / kucharka | m | 👨‍🍳 | Le {cuisinier} prépare le dîner. | The cook is making dinner. | Kucharz przygotowuje kolację. | "la cuisinière" is also a cooker (stove)!
le policier / la policière | police officer | policjant / policjantka | m | 👮 | Demande au {policier}. | Ask the police officer. | Zapytaj policjanta. | The police = la police. Informal: un flic.
le journaliste / la journaliste | journalist | dziennikarz / dziennikarka | m | 📰 | Elle est {journaliste} à Paris. | She's a journalist in Paris. | Jest dziennikarką w Paryżu. | From le journal.
occupé / occupée | busy; taken | zajęty | adj | ⏳ | Je suis très {occupée} cette semaine. | I'm very busy this week. | W tym tygodniu jestem bardzo zajęta. | Also "C'est occupé" = it's engaged (toilet, phone line).
libre | free; available | wolny | adj | 🗽 | Tu es {libre} demain ? | Are you free tomorrow? | Masz jutro czas? | Free = not busy. Free of charge = gratuit.
le projet | project; plan | projekt; plan | m | 📋 | Quels sont tes {projets} pour l'été ? | What are your plans for the summer? | Jakie masz plany na lato? | -
embaucher | to hire | zatrudniać | v | ✅ | L'entreprise {embauche} trois personnes. | The company is hiring three people. | Firma zatrudnia trzy osoby. | Opposite: licencier (to dismiss).
`,
  },
  {
    id: 'u31',
    level: 'A2',
    emoji: '💞',
    title: { en: 'Relationships & celebrations', pl: 'Relacje i uroczystości' },
    items: `
le grand-père | grandfather | dziadek | m | 👴 | Mon {grand-père} a quatre-vingts ans. | My grandfather is eighty. | Mój dziadek ma osiemdziesiąt lat. | Informal: papi.
la grand-mère | grandmother | babcia | f | 👵 | Ma {grand-mère} fait des gâteaux délicieux. | My grandma makes delicious cakes. | Moja babcia piecze pyszne ciasta. | Informal: mamie. No -e on grand: grand-mère.
les grands-parents | grandparents | dziadkowie | mpl | 🧓 | Je vais chez mes {grands-parents}. | I'm going to my grandparents'. | Jadę do dziadków. | -
l'oncle | uncle | wujek; stryj | m | 🧔 | Mon {oncle} habite au Canada. | My uncle lives in Canada. | Mój wujek mieszka w Kanadzie. | One word for both "wujek" and "stryj".
la tante | aunt | ciocia | f | 👩‍🦰 | Ma {tante} est professeure. | My aunt is a teacher. | Moja ciocia jest nauczycielką. | -
le cousin / la cousine | cousin | kuzyn / kuzynka | m | 🧑‍🤝‍🧑 | C'est ma {cousine}. | She's my cousin. | To moja kuzynka. | Polish "kuzyn" comes from French "cousin".
le neveu / la nièce | nephew / niece | siostrzeniec, bratanek / siostrzenica, bratanica | m | 👦 | Mon {neveu} a cinq ans. | My nephew is five. | Mój siostrzeniec ma pięć lat. | French doesn't care whether it's a brother's or a sister's child — Polish does.
le petit ami / la petite amie | boyfriend / girlfriend | chłopak / dziewczyna | m | 💑 | Je te présente mon {petit ami}. | Let me introduce my boyfriend. | Przedstawiam ci mojego chłopaka. | Informal: mon copain, ma copine.
le couple | couple | para | m | 💏 | C'est un {couple} heureux. | They're a happy couple. | To szczęśliwa para. | -
le mariage | wedding; marriage | ślub; małżeństwo | m | 💒 | Le {mariage} est en juin. | The wedding is in June. | Ślub jest w czerwcu. | -
se marier | to get married | brać ślub | v | 💍 | Ils {se marient} samedi. | They're getting married on Saturday. | W sobotę biorą ślub. | "se marier avec quelqu'un" = to marry someone.
marié / mariée | married | żonaty / zamężna | adj | 👰 | Tu es {mariée} ? | Are you married? | Jesteś mężatką? | One word for "żonaty" and "zamężna". The bride = la mariée.
célibataire | single | stanu wolnego; singiel | adj | 🙋 | Il est {célibataire}. | He's single. | Jest singlem. | Like "celibate", but it just means unmarried.
rencontrer | to meet (for the first time) | spotykać; poznawać | v | 🤝 | J'ai {rencontré} mon mari à Paris. | I met my husband in Paris. | Poznałam męża w Paryżu. | A planned meeting with friends = se retrouver: on se retrouve à 8 h.
s'entendre (bien) | to get on (well) | dogadywać się | v | 🫶 | Je {m'entends} bien avec ma sœur. | I get on well with my sister. | Dobrze dogaduję się z siostrą. | Literally "to hear each other".
se disputer | to argue | kłócić się | v | 🗯️ | Ils {se disputent} tout le temps. | They argue all the time. | Ciągle się kłócą. | An argument = une dispute.
l'amitié | friendship | przyjaźń | f | 🤗 | Notre {amitié} est très importante. | Our friendship is very important. | Nasza przyjaźń jest bardzo ważna. | -ié and -té nouns are feminine.
joyeux Noël | Merry Christmas | Wesołych Świąt | phr | 🎄 | {Joyeux Noël} à tous ! | Merry Christmas, everyone! | Wesołych Świąt wszystkim! | The big meal (le réveillon) is on the evening of the 24th — like Wigilia.
fêter | to celebrate | świętować | v | 🥂 | On {fête} ton anniversaire samedi. | We're celebrating your birthday on Saturday. | W sobotę świętujemy twoje urodziny. | From la fête.
souhaiter | to wish | życzyć | v | 🌠 | Je te {souhaite} une bonne année ! | I wish you a happy new year! | Życzę ci szczęśliwego Nowego Roku! | "Bonne année !" = Happy New Year!
l'invité / l'invitée | guest | gość | m | 🎟️ | Les {invités} arrivent à huit heures. | The guests arrive at eight. | Goście przychodzą o ósmej. | From inviter.
`,
  },
  {
    id: 'u32',
    level: 'A2',
    emoji: '📆',
    title: { en: 'Talking about time', pl: 'Mówienie o czasie' },
    items: `
hier soir | last night; yesterday evening | wczoraj wieczorem | phr | 🌃 | {Hier soir}, on est sortis. | Last night we went out. | Wczoraj wieczorem wyszliśmy. | Also: ce matin, demain soir.
dernier / dernière | last | ostatni; zeszły | adj | ⏮️ | La semaine {dernière}, j'étais malade. | Last week I was ill. | W zeszłym tygodniu byłam chora. | After the noun = the one just gone (l'année dernière); before it = the final one (le dernier jour).
prochain / prochaine | next | następny; przyszły | adj | ⏭️ | À la semaine {prochaine} ! | See you next week! | Do zobaczenia w przyszłym tygodniu! | "la prochaine fois" = next time.
bientôt | soon | wkrótce | adv | ⌛ | Les vacances commencent {bientôt}. | The holidays start soon. | Wakacje wkrótce się zaczynają. | bien + tôt.
tout à l'heure | in a moment; a moment ago | za chwilę; przed chwilą | adv | 🕐 | À {tout à l'heure} ! | See you later! | Do zobaczenia później! | It works both ways in time — the tense tells you which.
d'abord | first (of all) | najpierw | adv | 1️⃣ | {D'abord}, on mange. | First, we eat. | Najpierw jemy. | Then: ensuite, puis, enfin.
ensuite | then; next | następnie; potem | adv | 2️⃣ | {Ensuite}, on va au cinéma. | Then we go to the cinema. | Potem idziemy do kina. | -
puis | then | potem | adv | ➡️ | Il a mangé, {puis} il est parti. | He ate, then he left. | Zjadł, a potem wyszedł. | Shorter than ensuite. Silent s.
enfin | finally; at last | wreszcie; w końcu | adv | 🎊 | {Enfin} les vacances ! | Holidays at last! | Wreszcie wakacje! | In speech also "well…": Enfin, je ne sais pas.
pendant | during; for | podczas; przez | prep | ⏱️ | J'ai dormi {pendant} le film. | I slept during the film. | Spałam podczas filmu. | With a length of time: pendant deux heures = for two hours.
depuis | since; for | od | prep | 📆 | J'habite ici {depuis} trois ans. | I've lived here for three years. | Mieszkam tu od trzech lat. | With the present, like Polish "od": it's still true now.
la veille | the day before; eve | dzień wcześniej; wigilia | f | 🌙 | La {veille} du départ, j'ai fait ma valise. | The day before leaving, I packed my case. | Dzień przed wyjazdem spakowałam walizkę. | "la veille de Noël" = Christmas Eve, Wigilia.
le lendemain | the next day | następny dzień | m | 🌅 | Le {lendemain}, il pleuvait. | The next day it was raining. | Następnego dnia padało. | For stories in the past. Seen from today: demain.
autrefois | in the past; once | dawniej; kiedyś | adv | 🏺 | {Autrefois}, il n'y avait pas de voitures ici. | In the past there were no cars here. | Dawniej nie było tu samochodów. | autre + fois: "another time".
récemment | recently | niedawno; ostatnio | adv | 🆕 | Je l'ai vu {récemment}. | I saw him recently. | Widziałam go niedawno. | -emment is said [amɑ̃].
l'avenir | the future | przyszłość | m | 🔭 | Personne ne connaît l'{avenir}. | Nobody knows the future. | Nikt nie zna przyszłości. | à + venir: "what is to come". "à l'avenir" = from now on.
le passé | the past | przeszłość | m | 📜 | C'est du {passé}. | That's in the past. | To już przeszłość. | Also a tense: le passé composé.
le début | beginning | początek | m | 🌱 | Au {début}, c'était difficile. | At the beginning it was difficult. | Na początku było trudno. | "début mai" = at the beginning of May.
la fin | end | koniec | f | 🔚 | À la {fin} du film, tout le monde pleure. | At the end of the film everyone cries. | Na końcu filmu wszyscy płaczą. | "fin mai" = at the end of May.
en retard | late | spóźniony | phr | ⏰ | Désolée, je suis {en retard} ! | Sorry, I'm late! | Przepraszam, spóźniłam się! | tard = late in the day; en retard = behind schedule.
à l'heure | on time | punktualnie; na czas | phr | 🕒 | Le train est arrivé {à l'heure}. | The train arrived on time. | Pociąg przyjechał punktualnie. | Early = en avance.
durer | to last | trwać | v | ⏳ | Le film {dure} deux heures. | The film lasts two hours. | Film trwa dwie godziny. | Like "duration".
le siècle | century | wiek; stulecie | m | 🏰 | Nous vivons au XXIe {siècle}. | We live in the 21st century. | Żyjemy w XXI wieku. | Usually written with Roman numerals: le XXIe siècle.
`,
  },
  {
    id: 'u33',
    level: 'A2',
    emoji: '🌦️',
    title: { en: 'Weather & countryside', pl: 'Pogoda i wieś' },
    items: `
le vent | wind | wiatr | m | 💨 | Il y a beaucoup de {vent}. | It's very windy. | Bardzo wieje. | Silent t.
le nuage | cloud | chmura | m | ☁️ | Il n'y a pas un {nuage}. | There isn't a cloud in the sky. | Nie ma ani jednej chmury. | Cloudy = nuageux.
l'orage | thunderstorm | burza | m | ⛈️ | Il y a un {orage} ce soir. | There's a storm tonight. | Dziś wieczorem jest burza. | Masculine (-age).
la température | temperature | temperatura | f | 🌡️ | La {température} baisse. | The temperature is dropping. | Temperatura spada. | -
le degré | degree | stopień | m | 🔆 | Il fait trente {degrés}. | It's thirty degrees. | Jest trzydzieści stopni. | Always Celsius in France.
il fait froid | it's cold (weather) | jest zimno | phr | 🥶 | En hiver, {il fait froid}. | It's cold in winter. | Zimą jest zimno. | For the weather: il fait froid. For your body: j'ai froid.
il neige | it's snowing | pada śnieg | phr | 🌨️ | Regarde, {il neige} ! | Look, it's snowing! | Patrz, pada śnieg! | One verb does the work: no "falls" needed.
la forêt | forest | las | f | 🌲 | On se promène dans la {forêt}. | We're walking in the forest. | Spacerujemy po lesie. | The ê hides an old s: "forest".
le lac | lake | jezioro | m | 🏞️ | On se baigne dans le {lac}. | We swim in the lake. | Kąpiemy się w jeziorze. | The c is pronounced.
la rivière | river | rzeka | f | 🛶 | Il y a une {rivière} près du village. | There's a river near the village. | Koło wsi płynie rzeka. | A big river that flows into the sea = le fleuve.
le fleuve | (major) river | rzeka (uchodząca do morza) | m | 🌊 | La Loire est le plus long {fleuve} de France. | The Loire is the longest river in France. | Loara jest najdłuższą rzeką Francji. | A fleuve reaches the sea; a rivière flows into another river.
l'île | island | wyspa | f | 🏝️ | La Corse est une {île}. | Corsica is an island. | Korsyka jest wyspą. | The î hides an old s: "isle".
la campagne | countryside | wieś (okolica) | f | 🌾 | J'aime vivre à la {campagne}. | I like living in the countryside. | Lubię mieszkać na wsi. | Also "campaign".
le village | village | wieś; wioska | m | 🏡 | C'est un petit {village} de 200 habitants. | It's a small village of 200 people. | To mała wioska licząca 200 mieszkańców. | -
l'animal | animal | zwierzę | m | 🐾 | Tu as un {animal} ? | Do you have a pet? | Masz jakieś zwierzę? | Plural: les animaux. A pet = un animal de compagnie.
l'oiseau | bird | ptak | m | 🐦 | J'entends un {oiseau}. | I can hear a bird. | Słyszę ptaka. | It contains all five vowels: o-i-e-a-u. Plural: les oiseaux.
le cheval | horse | koń | m | 🐴 | Elle fait du {cheval}. | She goes horse riding. | Ona jeździ konno. | Plural: les chevaux. Like "chivalry".
la vache | cow | krowa | f | 🐄 | Les {vaches} sont dans le champ. | The cows are in the field. | Krowy są na polu. | "La vache !" = Wow! (informal).
le champ | field | pole | m | 🌻 | Il y a des {champs} de blé partout. | There are wheat fields everywhere. | Wszędzie są pola pszenicy. | Silent p: [ʃɑ̃].
la nature | nature | przyroda; natura | f | 🍃 | J'adore la {nature}. | I love nature. | Uwielbiam przyrodę. | -
le climat | climate | klimat | m | 🌍 | Le {climat} est doux en Bretagne. | The climate is mild in Brittany. | Klimat w Bretanii jest łagodny. | Silent t.
briller | to shine | świecić; błyszczeć | v | ☀️ | Le soleil {brille}. | The sun is shining. | Słońce świeci. | ll = [j]: [bʁije]. Like "brilliant".
`,
  },
  {
    id: 'u34',
    level: 'B1',
    emoji: '🗣️',
    title: { en: 'Opinions & discussion', pl: 'Opinie i dyskusja' },
    items: `
l'avis | opinion | zdanie; opinia | m | 💭 | À mon {avis}, c'est une bonne idée. | In my opinion, it's a good idea. | Moim zdaniem to dobry pomysł. | "changer d'avis" = to change your mind. Advice = un conseil.
le point de vue | point of view | punkt widzenia | m | 👁️ | Je comprends ton {point de vue}. | I understand your point of view. | Rozumiem twój punkt widzenia. | -
selon | according to | według | prep | 📖 | {Selon} la météo, il va pleuvoir. | According to the forecast, it's going to rain. | Według prognozy będzie padać. | Also "d'après": d'après moi = in my view.
être d'accord (avec) | to agree (with) | zgadzać się (z) | phr | 🤝 | Je {suis d'accord} avec toi. | I agree with you. | Zgadzam się z tobą. | Not agreeing: je ne suis pas d'accord.
il me semble que | it seems to me that | wydaje mi się, że | phr | 🤔 | {Il me semble que} tu as raison. | It seems to me you're right. | Wydaje mi się, że masz rację. | Built exactly like Polish "wydaje mi się".
avoir l'impression (que) | to have the feeling (that) | mieć wrażenie (że) | phr | 🌀 | J'{ai l'impression} qu'il est triste. | I have the feeling he's sad. | Mam wrażenie, że jest smutny. | Exactly like Polish "mam wrażenie".
en fait | actually; in fact | właściwie; tak naprawdę | adv | 💡 | {En fait}, je préfère rester ici. | Actually, I'd rather stay here. | Właściwie wolę zostać tutaj. | The t is pronounced: [ɑ̃fɛt]. "actuellement" means "currently"!
d'ailleurs | besides; by the way | zresztą; poza tym | adv | ➕ | {D'ailleurs}, il est déjà tard. | Besides, it's already late. | Zresztą jest już późno. | Literally "from elsewhere".
par contre | on the other hand | natomiast; za to | adv | ↔️ | C'est cher. {Par contre}, c'est délicieux. | It's expensive. On the other hand, it's delicious. | Jest drogo. Za to pysznie. | Very common in speech; in writing: en revanche.
pourtant | yet; and yet | jednak; a przecież | adv | 🔀 | C'est simple, et {pourtant} je ne comprends pas. | It's simple, and yet I don't understand. | To proste, a jednak nie rozumiem. | -
cependant | however | jednakże | adv | ⚖️ | Il est riche ; {cependant}, il vit simplement. | He's rich; however, he lives simply. | Jest bogaty, jednakże żyje skromnie. | More formal than "mais".
au contraire | on the contrary | przeciwnie | adv | 🔄 | Je ne suis pas fatiguée, {au contraire} ! | I'm not tired — quite the opposite! | Nie jestem zmęczona, wręcz przeciwnie! | -
sans doute | probably | pewnie; zapewne | adv | 🤏 | Il viendra {sans doute} demain. | He'll probably come tomorrow. | Pewnie przyjdzie jutro. | False friend: "without doubt" only means "probably". For certainty: sans aucun doute.
l'argument | argument (reason) | argument | m | 📌 | C'est un bon {argument}. | That's a good argument. | To dobry argument. | A reason in a debate. A quarrel = une dispute.
la raison | reason | powód; rozum | f | 🔑 | Pour quelle {raison} ? | For what reason? | Z jakiego powodu? | "avoir raison" = to be right.
le débat | debate | debata | m | 🎙️ | Il y a un {débat} à la télé ce soir. | There's a debate on TV tonight. | Dziś wieczorem w telewizji jest debata. | -
convaincre | to convince | przekonywać | v | 🧲 | Tu m'as {convaincue}. | You've convinced me. | Przekonałeś mnie. | Past participle: convaincu(e).
discuter | to discuss; to chat | rozmawiać; dyskutować | v | 💬 | On a {discuté} toute la nuit. | We talked all night. | Rozmawialiśmy całą noc. | Often just a friendly chat, not a heated discussion.
prétendre | to claim | twierdzić | v | 🗯️ | Il {prétend} qu'il ne savait pas. | He claims he didn't know. | Twierdzi, że nie wiedział. | False friend! To pretend = faire semblant.
supposer | to suppose | przypuszczać | v | 🤷 | Je {suppose} que tu as raison. | I suppose you're right. | Przypuszczam, że masz rację. | -
critiquer | to criticise | krytykować | v | 🧐 | Il {critique} tout. | He criticises everything. | Wszystko krytykuje. | A film review = une critique.
évident / évidente | obvious | oczywisty | adj | 👀 | C'est {évident} ! | It's obvious! | To oczywiste! | Adverb: évidemment = obviously, of course.
`,
  },
  {
    id: 'u35',
    level: 'B1',
    emoji: '📰',
    title: { en: 'News & society', pl: 'Wiadomości i społeczeństwo' },
    items: `
les informations | the news | wiadomości | fpl | 📺 | J'écoute les {informations} à la radio. | I listen to the news on the radio. | Słucham wiadomości w radiu. | Informal: les infos.
le journal | newspaper; news bulletin | gazeta; dziennik | m | 📰 | Je lis le {journal} le matin. | I read the paper in the morning. | Rano czytam gazetę. | Plural: les journaux. From jour (day).
l'article | article | artykuł | m | 📝 | J'ai lu un {article} intéressant. | I read an interesting article. | Przeczytałam ciekawy artykuł. | -
l'actualité | current affairs; the news | aktualności; bieżące wydarzenia | f | 🗞️ | Tu suis l'{actualité} ? | Do you follow the news? | Śledzisz bieżące wydarzenia? | False friend: "actuel" = current, not "actual".
le gouvernement | government | rząd | m | 🏛️ | Le {gouvernement} a changé. | The government has changed. | Rząd się zmienił. | -
le président / la présidente | president | prezydent / prezydentka | m | 🎖️ | Le {président} parle ce soir. | The president is speaking tonight. | Prezydent przemawia dziś wieczorem. | -
l'élection | election | wybory | f | 🗳️ | Les {élections} ont lieu en mai. | The elections take place in May. | Wybory odbywają się w maju. | Usually plural, like "wybory".
voter | to vote | głosować | v | ✅ | Tu vas {voter} dimanche ? | Are you going to vote on Sunday? | Idziesz głosować w niedzielę? | French elections are always on a Sunday.
élire | to elect | wybierać (w wyborach) | v | 🏆 | Elle a été {élue} présidente. | She was elected president. | Została wybrana na prezydentkę. | Past participle: élu(e).
la loi | law (a rule) | prawo; ustawa | f | 📜 | C'est interdit par la {loi}. | It's against the law. | To zakazane przez prawo. | Law as a subject = le droit.
le droit | right; law (subject) | prawo | m | ⚖️ | Tu as le {droit} de dire non. | You have the right to say no. | Masz prawo odmówić. | Polish "prawo" also means both "law" and "a right".
la guerre | war | wojna | f | ⚔️ | La {guerre} est finie. | The war is over. | Wojna się skończyła. | Same Germanic root as English "war".
la paix | peace | pokój (brak wojny) | f | 🕊️ | Nous voulons la {paix}. | We want peace. | Chcemy pokoju. | "Fiche-moi la paix !" = Leave me alone!
la crise | crisis | kryzys | f | 🌪️ | C'est la {crise} économique. | It's the economic crisis. | To kryzys gospodarczy. | -
l'économie | economy | gospodarka; ekonomia | f | 📈 | L'{économie} va mieux. | The economy is doing better. | Gospodarka ma się lepiej. | "les économies" = savings.
le citoyen / la citoyenne | citizen | obywatel / obywatelka | m | 🪪 | Je suis {citoyenne} polonaise. | I'm a Polish citizen. | Jestem obywatelką polską. | From cité (city).
la manifestation | demonstration (protest) | manifestacja | f | 📢 | Il y a une {manifestation} demain. | There's a demonstration tomorrow. | Jutro jest manifestacja. | Informal: une manif.
la grève | strike | strajk | f | ✊ | Les cheminots sont en {grève}. | The railway workers are on strike. | Kolejarze strajkują. | Named after the Place de Grève in Paris, where workers looking for jobs gathered.
la population | population | ludność | f | 🌐 | La {population} française augmente. | The French population is growing. | Ludność Francji rośnie. | -
l'étranger / l'étrangère | foreigner; abroad | cudzoziemiec / cudzoziemka; zagranica | m | 🧳 | Elle vit à l'{étranger}. | She lives abroad. | Ona mieszka za granicą. | "à l'étranger" = abroad. As an adjective: étranger = foreign.
la sécurité | safety; security | bezpieczeństwo | f | 🛡️ | Pour votre {sécurité}, attachez votre ceinture. | For your safety, fasten your seatbelt. | Dla własnego bezpieczeństwa zapnij pasy. | Social security = la Sécurité sociale, "la Sécu".
se passer | to happen | dziać się | v | ❓ | Qu'est-ce qui {se passe} ? | What's happening? | Co się dzieje? | "Comment ça s'est passé ?" = How did it go?
l'événement | event | wydarzenie | m | 🎆 | C'est un {événement} historique. | It's a historic event. | To historyczne wydarzenie. | Also spelt évènement.
`,
  },
  {
    id: 'u36',
    level: 'B1',
    emoji: '🌍',
    title: { en: 'Environment', pl: 'Środowisko' },
    items: `
l'environnement | environment | środowisko | m | 🌍 | Il faut protéger l'{environnement}. | We must protect the environment. | Trzeba chronić środowisko. | -
la pollution | pollution | zanieczyszczenie | f | 🏭 | La {pollution} est un gros problème. | Pollution is a big problem. | Zanieczyszczenie to duży problem. | -
le réchauffement climatique | global warming | globalne ocieplenie | m | 🌡️ | Le {réchauffement climatique} est une réalité. | Global warming is a reality. | Globalne ocieplenie to rzeczywistość. | ré-chauff-ement: from chaud (warm).
le changement | change | zmiana | m | 🦋 | Le {changement} climatique nous concerne tous. | Climate change concerns us all. | Zmiany klimatu dotyczą nas wszystkich. | From changer.
l'énergie | energy | energia | f | ⚡ | Il faut économiser l'{énergie}. | We need to save energy. | Trzeba oszczędzać energię. | -
l'électricité | electricity | elektryczność; prąd | f | 🔌 | L'{électricité} coûte de plus en plus cher. | Electricity is getting more and more expensive. | Prąd jest coraz droższy. | -
les déchets | waste; rubbish | odpady; śmieci | mpl | 🗑️ | On trie les {déchets}. | We sort our rubbish. | Segregujemy śmieci. | trier les déchets = to sort waste.
recycler | to recycle | oddawać do recyklingu | v | ♻️ | On {recycle} le verre et le papier. | We recycle glass and paper. | Oddajemy do recyklingu szkło i papier. | Recycling = le recyclage.
la poubelle | bin | kosz na śmieci | f | 🚮 | Jette ça à la {poubelle}. | Throw that in the bin. | Wyrzuć to do kosza. | Named after Eugène Poubelle, who made bins compulsory in Paris in 1884.
la planète | planet | planeta | f | 🪐 | Nous n'avons qu'une {planète}. | We only have one planet. | Mamy tylko jedną planetę. | -
protéger | to protect | chronić | v | 🤲 | Il faut {protéger} les forêts. | We must protect forests. | Trzeba chronić lasy. | je protège, nous protégeons.
gaspiller | to waste | marnować | v | 🚰 | Ne {gaspille} pas l'eau ! | Don't waste water! | Nie marnuj wody! | Waste = le gaspillage.
polluer | to pollute | zanieczyszczać | v | 🚗 | Les voitures {polluent} l'air. | Cars pollute the air. | Samochody zanieczyszczają powietrze. | -
l'air | air | powietrze | m | 🌬️ | L'{air} est frais ce matin. | The air is fresh this morning. | Rano powietrze jest rześkie. | "avoir l'air" = to look, to seem.
le plastique | plastic | plastik | m | 🧴 | Évitez les sacs en {plastique}. | Avoid plastic bags. | Unikaj plastikowych toreb. | -
durable | sustainable; lasting | zrównoważony; trwały | adj | 🌱 | Il faut un tourisme plus {durable}. | We need more sustainable tourism. | Potrzebna jest bardziej zrównoważona turystyka. | From durer (to last).
écologique | ecological; green | ekologiczny | adj | 🌿 | C'est un produit {écologique}. | It's an eco-friendly product. | To ekologiczny produkt. | Informal: écolo.
les transports en commun | public transport | komunikacja miejska | mpl | 🚊 | Je prends les {transports en commun}. | I use public transport. | Jeżdżę komunikacją miejską. | Literally "transport in common".
l'espèce | species; kind | gatunek | f | 🦎 | Cette {espèce} est menacée. | This species is endangered. | Ten gatunek jest zagrożony. | Feminine. "en espèces" = in cash!
menacé / menacée | threatened; endangered | zagrożony | adj | ⚠️ | Les abeilles sont {menacées}. | Bees are endangered. | Pszczoły są zagrożone. | A threat = une menace.
sauver | to save; to rescue | ratować | v | 🛟 | Il faut {sauver} la planète. | We must save the planet. | Musimy ratować planetę. | Saving money = économiser; saving a file = enregistrer.
la chaleur | heat | upał; ciepło | f | 🥵 | Quelle {chaleur} aujourd'hui ! | It's so hot today! | Ale dziś upał! | A heatwave = la canicule.
la sécheresse | drought | susza | f | 🏜️ | La {sécheresse} touche le sud. | The drought is hitting the south. | Susza dotyka południe. | From sec (dry).
`,
  },
  {
    id: 'u37',
    level: 'B1',
    emoji: '📈',
    title: { en: 'Career', pl: 'Kariera' },
    items: `
la carrière | career | kariera | f | 📈 | Elle a fait {carrière} dans la banque. | She made a career in banking. | Zrobiła karierę w bankowości. | Also a quarry!
la formation | training; education | szkolenie; wykształcenie | f | 🧑‍🏫 | Je suis une {formation} en informatique. | I'm doing an IT course. | Robię kurs informatyczny. | "Quelle est votre formation ?" = What's your educational background?
l'expérience | experience; experiment | doświadczenie | f | 🧭 | J'ai cinq ans d'{expérience}. | I have five years' experience. | Mam pięć lat doświadczenia. | -
les compétences | skills | umiejętności; kompetencje | fpl | 🧰 | Quelles sont vos {compétences} ? | What are your skills? | Jakie są pani umiejętności? | -
le diplôme | degree; diploma | dyplom | m | 🎓 | J'ai un {diplôme} de l'université de Varsovie. | I have a degree from the University of Warsaw. | Mam dyplom Uniwersytetu Warszawskiego. | -
postuler | to apply (for a job) | ubiegać się (o pracę) | v | 📨 | J'ai {postulé} pour ce poste. | I applied for this position. | Złożyłam podanie na to stanowisko. | An application = une candidature.
le poste | position; post | stanowisko | m | 🪑 | C'est un {poste} à temps plein. | It's a full-time position. | To praca na pełen etat. | Masculine! "la poste" = the post office.
la candidature | application | zgłoszenie; kandydatura | f | 📩 | J'ai envoyé ma {candidature}. | I've sent my application. | Wysłałam swoje zgłoszenie. | -
l'offre d'emploi | job offer; vacancy | oferta pracy | f | 📌 | J'ai vu une {offre d'emploi} intéressante. | I saw an interesting job ad. | Widziałam ciekawą ofertę pracy. | -
le responsable / la responsable | person in charge; manager | kierownik; osoba odpowiedzialna | m | 🧑‍💼 | Je voudrais parler au {responsable}. | I'd like to speak to the person in charge. | Chciałabym porozmawiać z kierownikiem. | Also an adjective: responsable de = responsible for.
démissionner | to resign | złożyć wypowiedzenie | v | 🚪 | Elle a {démissionné} hier. | She resigned yesterday. | Wczoraj złożyła wypowiedzenie. | Polish "dymisja" comes from French "démission".
licencier | to dismiss; to lay off | zwalniać (z pracy) | v | ✂️ | L'usine a {licencié} cent personnes. | The factory laid off a hundred people. | Fabryka zwolniła sto osób. | Dismissal = le licenciement.
l'usine | factory | fabryka | f | ⚙️ | Il travaille dans une {usine}. | He works in a factory. | Pracuje w fabryce. | -
la tâche | task | zadanie | f | ✅ | J'ai beaucoup de {tâches} aujourd'hui. | I have a lot of tasks today. | Mam dziś dużo zadań. | Without the accent, "la tache" is a stain!
l'objectif | goal; objective | cel | m | 🎯 | Quel est ton {objectif} ? | What's your goal? | Jaki jest twój cel? | Also a camera lens.
le délai | deadline; time allowed | termin | m | ⏳ | Le {délai} est trop court. | The deadline is too tight. | Termin jest za krótki. | False friend: a delay = un retard.
gérer | to manage | zarządzać; ogarniać | v | 🗂️ | Elle {gère} une équipe de dix personnes. | She manages a team of ten. | Zarządza zespołem dziesięciu osób. | "Je gère !" (informal) = I've got this!
organiser | to organise | organizować | v | 🗓️ | J'{organise} une réunion lundi. | I'm organising a meeting on Monday. | Organizuję spotkanie w poniedziałek. | -
efficace | effective; efficient | skuteczny; wydajny | adj | ⚡ | C'est une méthode très {efficace}. | It's a very effective method. | To bardzo skuteczna metoda. | Same for masculine and feminine.
à temps partiel | part-time | na część etatu | phr | 🌗 | Je travaille {à temps partiel}. | I work part-time. | Pracuję na część etatu. | Full-time = à temps plein.
le congé | leave; time off | urlop | m | 🏝️ | Je suis en {congé} la semaine prochaine. | I'm on leave next week. | W przyszłym tygodniu mam urlop. | Maternity leave = le congé maternité.
`,
  },
  {
    id: 'u38',
    level: 'B1',
    emoji: '🎓',
    title: { en: 'Education & learning', pl: 'Edukacja i nauka' },
    items: `
l'élève | pupil | uczeń / uczennica | m | 🧒 | Il y a vingt {élèves} dans la classe. | There are twenty pupils in the class. | W klasie jest dwudziestu uczniów. | Same form for boys and girls: un élève, une élève.
la classe | class; classroom | klasa | f | 🏫 | On est dans la même {classe}. | We're in the same class. | Jesteśmy w tej samej klasie. | -
le cours | lesson; course | lekcja; zajęcia | m | 📘 | J'ai un {cours} de français à six heures. | I have a French lesson at six. | Mam lekcję francuskiego o szóstej. | Silent s, even in the singular.
l'examen | exam | egzamin | m | 📝 | Demain, j'ai un {examen}. | Tomorrow I have an exam. | Jutro mam egzamin. | "passer un examen" = to sit an exam (not to pass it!).
réussir | to succeed; to pass | odnieść sukces; zdać | v | 🌟 | J'ai {réussi} mon examen ! | I passed my exam! | Zdałam egzamin! | réussir un examen = to pass it.
échouer | to fail | ponieść porażkę; oblać | v | ❌ | Il a {échoué} à l'examen. | He failed the exam. | Oblał egzamin. | Informal: rater.
les devoirs | homework | zadanie domowe | mpl | 📓 | Tu as fait tes {devoirs} ? | Have you done your homework? | Odrobiłaś lekcje? | Singular "le devoir" = duty. From devoir (must).
la note | mark; grade; note | ocena; notatka | f | 💯 | J'ai eu une bonne {note}. | I got a good mark. | Dostałam dobrą ocenę. | French marks are out of 20; 10 is a pass.
le lycée | secondary school (15–18) | liceum | m | 🎒 | Ma sœur est au {lycée}. | My sister is at secondary school. | Moja siostra chodzi do liceum. | Masculine despite -ée. "liceum" and "lycée" both come from Aristotle's Lyceum.
la matière | subject; material | przedmiot; materiał | f | 🧮 | Quelle est ta {matière} préférée ? | What's your favourite subject? | Jaki jest twój ulubiony przedmiot? | Also "matter".
les mathématiques | maths | matematyka | fpl | ➗ | Je suis nulle en {mathématiques}. | I'm hopeless at maths. | Jestem beznadziejna z matematyki. | Usually "les maths". "nul en" = bad at.
la science | science | nauka | f | 🔬 | J'adore les {sciences}. | I love science. | Uwielbiam nauki ścisłe. | -
la bibliothèque | library; bookcase | biblioteka | f | 📚 | Je travaille à la {bibliothèque}. | I'm working in the library. | Pracuję w bibliotece. | False friend: a bookshop = la librairie!
le dictionnaire | dictionary | słownik | m | 📕 | Cherche le mot dans le {dictionnaire}. | Look the word up in the dictionary. | Poszukaj tego słowa w słowniku. | -
le vocabulaire | vocabulary | słownictwo | m | 🔤 | J'apprends du {vocabulaire} tous les jours. | I learn vocabulary every day. | Codziennie uczę się słówek. | -
la grammaire | grammar | gramatyka | f | 📐 | La {grammaire} française est logique. | French grammar is logical. | Gramatyka francuska jest logiczna. | -
le niveau | level | poziom | m | 📊 | Quel est ton {niveau} de français ? | What's your level of French? | Jaki masz poziom francuskiego? | A1, A2, B1… are "les niveaux du CECR". Plural: les niveaux.
faire des progrès | to make progress | robić postępy | phr | 📈 | Tu {fais des progrès} ! | You're making progress! | Robisz postępy! | -
réviser | to revise; to review | powtarzać (materiał) | v | 🗃️ | Je {révise} pour l'examen. | I'm revising for the exam. | Powtarzam materiał do egzaminu. | Also servicing a car: réviser la voiture.
s'inscrire | to sign up; to enrol | zapisywać się | v | 🖊️ | Je me suis {inscrite} à un cours de danse. | I've signed up for a dance class. | Zapisałam się na kurs tańca. | Past participle: inscrit(e).
par cœur | by heart | na pamięć | phr | ❤️ | J'ai appris le poème {par cœur}. | I learnt the poem by heart. | Nauczyłam się wiersza na pamięć. | Polish learns "by memory", French "by heart".
la faute | mistake; fault | błąd; wina | f | 🖍️ | Il y a trois {fautes} dans ta phrase. | There are three mistakes in your sentence. | W twoim zdaniu są trzy błędy. | "C'est ma faute" = it's my fault. Also: une erreur.
la phrase | sentence | zdanie | f | 🗒️ | Répète la {phrase}. | Repeat the sentence. | Powtórz zdanie. | False friend: an English "phrase" is usually une expression.
`,
  },
  {
    id: 'u39',
    level: 'B1',
    emoji: '💭',
    title: { en: 'Feelings & thoughts', pl: 'Uczucia i myśli' },
    items: `
le souvenir | memory; souvenir | wspomnienie; pamiątka | m | 🗝️ | C'est un bon {souvenir}. | It's a good memory. | To dobre wspomnienie. | From se souvenir. Memory as an ability = la mémoire.
le rêve | dream | sen; marzenie | m | 💤 | J'ai fait un {rêve} bizarre. | I had a strange dream. | Miałam dziwny sen. | Covers both Polish "sen" and "marzenie".
rêver | to dream | śnić; marzyć | v | 🌙 | Je {rêve} de voir Tokyo. | I dream of seeing Tokyo. | Marzę o tym, żeby zobaczyć Tokio. | rêver de = to dream of.
l'espoir | hope | nadzieja | m | 🌅 | Il y a toujours de l'{espoir}. | There's always hope. | Zawsze jest nadzieja. | Masculine. From espérer.
le doute | doubt | wątpliwość | m | 🤨 | J'ai un {doute}. | I'm not sure. | Mam wątpliwości. | "sans doute" = probably.
douter | to doubt | wątpić | v | 🧐 | Je {doute} qu'il vienne. | I doubt he'll come. | Wątpię, żeby przyszedł. | Followed by the subjunctive.
la confiance | trust; confidence | zaufanie | f | 🤝 | Je te fais {confiance}. | I trust you. | Ufam ci. | "faire confiance à" = to trust. Self-confidence = la confiance en soi.
la honte | shame | wstyd | f | 😳 | J'ai {honte}. | I'm ashamed. | Wstydzę się. | You "have shame", as with avoir peur. Aspirated h: la honte, no elision.
le regret | regret | żal | m | 😔 | Je n'ai aucun {regret}. | I have no regrets. | Niczego nie żałuję. | Piaf: "Non, je ne regrette rien".
regretter | to regret; to be sorry | żałować | v | 😞 | Je {regrette} de ne pas être venue. | I'm sorry I didn't come. | Żałuję, że nie przyszłam. | Also a polite "I'm sorry": Je regrette, c'est complet.
jaloux / jalouse | jealous | zazdrosny | adj | 😒 | Il est très {jaloux}. | He's very jealous. | Jest bardzo zazdrosny. | -
déçu / déçue | disappointed | rozczarowany | adj | 😕 | Je suis un peu {déçue}. | I'm a bit disappointed. | Jestem trochę rozczarowana. | False friend: deceived = trompé. From décevoir.
soulagé / soulagée | relieved | (odczuwający) ulgę | adj | 😮‍💨 | Je suis {soulagée} ! | I'm relieved! | Co za ulga! | Relief = le soulagement.
ému / émue | moved; touched | wzruszony | adj | 🥹 | Elle était très {émue}. | She was very moved. | Była bardzo wzruszona. | From émouvoir.
le sentiment | feeling | uczucie | m | 💗 | C'est un {sentiment} étrange. | It's a strange feeling. | To dziwne uczucie. | Any feeling, not only sentimental ones.
la colère | anger | złość; gniew | f | 🌋 | Il est rouge de {colère}. | He's red with anger. | Jest czerwony ze złości. | "en colère" = angry.
s'inquiéter | to worry | martwić się | v | 😰 | Ne {t'inquiète} pas ! | Don't worry! | Nie martw się! | je m'inquiète (è).
se fâcher | to get angry | złościć się; obrazić się | v | 😡 | Ne {te fâche} pas ! | Don't get angry! | Nie złość się! | "être fâché avec quelqu'un" = to have fallen out with someone.
se rendre compte (de) | to realise | zdawać sobie sprawę (z) | v | 💡 | Tu {te rends compte} ? | Can you believe it? | Wyobrażasz sobie? | Literally "to give yourself an account". "réaliser" in this sense is informal.
se méfier (de) | to be wary (of) | nie ufać; uważać (na) | v | 🕵️ | {Méfie}-toi de lui. | Be careful with him. | Uważaj na niego. | Mistrust = la méfiance.
avoir envie de | to feel like | mieć ochotę na | phr | 😋 | Tu {as envie de} sortir ? | Do you feel like going out? | Masz ochotę wyjść? | Exactly like Polish "mieć ochotę".
manquer | to be missing; to miss | brakować; tęsknić | v | 🫥 | Il {manque} du sel. | It needs more salt. | Brakuje soli. | Backwards: "Tu me manques" = "you are missing to me" = I miss you.
`,
  },
  {
    id: 'u40',
    level: 'B1',
    emoji: '🧘',
    title: { en: 'Health & wellbeing', pl: 'Zdrowie i samopoczucie' },
    items: `
le stress | stress | stres | m | 😫 | Le {stress} au travail me fatigue. | Stress at work wears me out. | Stres w pracy mnie męczy. | Adjective: stressé(e).
en forme | fit; in good shape | w formie | phr | 💪 | Je suis {en forme} aujourd'hui. | I feel great today. | Jestem dziś w formie. | -
le poids | weight | waga | m | ⚖️ | J'ai pris du {poids}. | I've put on weight. | Przytyłam. | Silent d and s: [pwa]. prendre / perdre du poids.
maigrir | to lose weight | chudnąć | v | 📉 | Il a beaucoup {maigri}. | He's lost a lot of weight. | Bardzo schudł. | From maigre (thin). Like finir.
grossir | to put on weight | tyć | v | 🍔 | J'ai {grossi} pendant les vacances. | I put on weight on holiday. | Przytyłam na wakacjach. | From gros (fat). Like finir.
le régime | diet | dieta | m | 🥦 | Je suis au {régime}. | I'm on a diet. | Jestem na diecie. | Also a political regime.
le sommeil | sleep | sen | m | 🛌 | J'ai besoin de {sommeil}. | I need sleep. | Potrzebuję snu. | "avoir sommeil" = to be sleepy. A dream = un rêve.
se détendre | to relax | odprężać się | v | 🧘 | Le yoga m'aide à {me détendre}. | Yoga helps me relax. | Joga pomaga mi się odprężyć. | -
l'habitude | habit | nawyk; zwyczaj | f | 🔁 | C'est une mauvaise {habitude}. | It's a bad habit. | To zły nawyk. | "d'habitude" = usually.
la maladie | illness; disease | choroba | f | 🏥 | C'est une {maladie} grave. | It's a serious illness. | To poważna choroba. | From malade.
le traitement | treatment | leczenie | m | 💉 | Le {traitement} dure un mois. | The treatment lasts a month. | Leczenie trwa miesiąc. | -
l'opération | operation; surgery | operacja | f | 🩺 | L'{opération} s'est bien passée. | The operation went well. | Operacja się udała. | -
l'assurance | insurance | ubezpieczenie | f | 📑 | Vous avez une {assurance} ? | Do you have insurance? | Ma pan ubezpieczenie? | Also self-assurance.
le sang | blood | krew | m | 🩸 | Je donne mon {sang}. | I give blood. | Oddaję krew. | Silent g: [sɑ̃] — sounds like "cent" and "sans"!
la peau | skin | skóra | f | 🤚 | J'ai la {peau} sèche. | I have dry skin. | Mam suchą skórę. | Plural: les peaux.
respirer | to breathe | oddychać | v | 🫁 | {Respirez} profondément. | Breathe deeply. | Proszę głęboko oddychać. | -
le muscle | muscle | mięsień | m | 🏋️ | J'ai mal aux {muscles}. | My muscles ache. | Bolą mnie mięśnie. | -
l'esprit | mind; spirit; wit | umysł; duch | m | 🧘‍♀️ | Le sport est bon pour le corps et l'{esprit}. | Sport is good for body and mind. | Sport jest dobry dla ciała i umysłu. | "avoir de l'esprit" = to be witty.
éviter | to avoid | unikać | v | 🚫 | J'{évite} le sucre. | I avoid sugar. | Unikam cukru. | -
sain / saine | healthy | zdrowy | adj | 🥗 | Elle a une vie très {saine}. | She leads a very healthy life. | Prowadzi bardzo zdrowy tryb życia. | Sounds like "saint" and "sein"! "sain et sauf" = safe and sound.
la vitamine | vitamin | witamina | f | 🍊 | Les oranges sont pleines de {vitamines}. | Oranges are full of vitamins. | Pomarańcze są pełne witamin. | -
se soigner | to look after yourself; to get treatment | leczyć się; dbać o siebie | v | 🍵 | Il faut {te soigner} ! | You need to look after yourself! | Musisz się leczyć! | "Soigne-toi bien !" = Get well soon! Care = les soins.
`,
  },
  {
    id: 'u41',
    level: 'B1',
    emoji: '✈️',
    title: { en: 'Travelling: services', pl: 'W podróży: usługi' },
    items: `
la réservation | booking; reservation | rezerwacja | f | 📅 | J'ai une {réservation} au nom de Kowalska. | I have a booking in the name of Kowalska. | Mam rezerwację na nazwisko Kowalska. | -
annuler | to cancel | odwoływać; anulować | v | ❎ | Le vol est {annulé}. | The flight is cancelled. | Lot jest odwołany. | Polish "anulować" comes from it.
le vol | flight; theft | lot; kradzież | m | 🛫 | Mon {vol} part à 14 heures. | My flight leaves at 2 p.m. | Mój lot jest o czternastej. | voler means both "to fly" and "to steal"!
la correspondance | connection (transport) | przesiadka | f | 🔀 | J'ai une {correspondance} à Lyon. | I have a connection in Lyon. | Mam przesiadkę w Lyonie. | Also correspondence (letters).
le quai | platform; quay | peron; nabrzeże | m | 🚉 | Le train part du {quai} numéro 3. | The train leaves from platform 3. | Pociąg odjeżdża z peronu trzeciego. | The track itself = la voie.
le retard | delay | opóźnienie | m | 🐢 | Le train a vingt minutes de {retard}. | The train is twenty minutes late. | Pociąg ma dwadzieścia minut opóźnienia. | "le délai" is a deadline, not a delay.
le départ | departure | odjazd; odlot | m | 🏃 | Le {départ} est à huit heures. | Departure is at eight. | Odjazd jest o ósmej. | -
l'arrivée | arrival | przyjazd; przylot | f | 🛬 | L'{arrivée} est prévue à midi. | Arrival is scheduled for noon. | Przyjazd planowany jest na południe. | -
le guichet | ticket office; counter | kasa; okienko | m | 🪟 | Achetez votre billet au {guichet}. | Buy your ticket at the ticket office. | Kup bilet w kasie. | -
l'horaire | timetable; opening hours | rozkład jazdy; godziny otwarcia | m | 🕘 | Quels sont les {horaires} du musée ? | What are the museum's opening hours? | Jakie są godziny otwarcia muzeum? | From heure. Masculine.
le séjour | stay | pobyt | m | 🏨 | Bon {séjour} à Paris ! | Enjoy your stay in Paris! | Miłego pobytu w Paryżu! | "la salle de séjour" = living room.
l'accueil | reception; welcome | recepcja; powitanie | m | 🛎️ | Demandez à l'{accueil}. | Ask at reception. | Proszę zapytać w recepcji. | Spelt -ueil after c, to keep the c hard.
la location | rental | wynajem | f | 🚗 | Une {location} de voiture, c'est combien ? | How much is a car rental? | Ile kosztuje wynajem samochodu? | False friend: a location = un endroit. From louer.
le permis de conduire | driving licence | prawo jazdy | m | 🚙 | Tu as ton {permis de conduire} ? | Do you have your driving licence? | Masz prawo jazdy? | Often just "le permis".
la douane | customs | urząd celny; odprawa celna | f | 🛃 | On passe la {douane}. | We go through customs. | Przechodzimy odprawę celną. | From Arabic "diwan", like "divan".
rembourser | to refund; to pay back | zwracać (pieniądze) | v | 💵 | Ils m'ont {remboursé} le billet. | They refunded my ticket. | Zwrócili mi pieniądze za bilet. | A refund = un remboursement.
se plaindre | to complain | skarżyć się; narzekać | v | 📣 | Je vais {me plaindre} au directeur. | I'm going to complain to the manager. | Poskarżę się dyrektorowi. | je me plains; past: plaint. A complaint = une plainte.
l'auberge de jeunesse | youth hostel | schronisko młodzieżowe | f | 🏕️ | On dort dans une {auberge de jeunesse}. | We're staying in a youth hostel. | Śpimy w schronisku młodzieżowym. | "une auberge" = an inn.
complet / complète | full; fully booked | pełny; bez wolnych miejsc | adj | 🈵 | L'hôtel est {complet}. | The hotel is fully booked. | W hotelu nie ma wolnych miejsc. | On a sign: "Complet" = no vacancies.
la ceinture | belt; seatbelt | pasek; pas | f | 🪢 | Attachez votre {ceinture}. | Fasten your seatbelt. | Proszę zapiąć pasy. | -
décoller | to take off | startować (o samolocie) | v | 🛫 | L'avion {décolle} dans dix minutes. | The plane takes off in ten minutes. | Samolot startuje za dziesięć minut. | Literally "to unstick".
atterrir | to land | lądować | v | 🪂 | L'avion {atterrit} à Nice. | The plane is landing in Nice. | Samolot ląduje w Nicei. | From terre (ground). Like finir.
`,
  },
  {
    id: 'u42',
    level: 'B1',
    emoji: '🎭',
    title: { en: 'Culture & the arts', pl: 'Kultura i sztuka' },
    items: `
l'art | art | sztuka | m | 🎨 | J'adore l'{art} moderne. | I love modern art. | Uwielbiam sztukę nowoczesną. | Silent t: [aʁ].
l'artiste | artist | artysta / artystka | m | 🧑‍🎨 | C'est une {artiste} célèbre. | She's a famous artist. | To słynna artystka. | Same form for men and women.
le tableau | painting; board | obraz; tablica | m | 🖼️ | Ce {tableau} est de Monet. | This painting is by Monet. | Ten obraz jest Moneta. | Also a blackboard, or a table (chart). Plural: les tableaux.
le peintre | painter | malarz | m | 👨‍🎨 | Monet est un {peintre} impressionniste. | Monet is an Impressionist painter. | Monet jest malarzem impresjonistą. | -
la peinture | painting; paint | malarstwo; farba | f | 🖌️ | Attention, {peinture} fraîche ! | Careful, wet paint! | Uwaga, świeżo malowane! | -
l'exposition | exhibition | wystawa | f | 🏛️ | On va voir l'{exposition} sur Picasso. | We're going to see the Picasso exhibition. | Idziemy na wystawę o Picassie. | Informal: une expo.
le spectacle | show; performance | przedstawienie; spektakl | m | 🎪 | Le {spectacle} commence à 20 heures. | The show starts at 8 p.m. | Przedstawienie zaczyna się o 20. | -
la pièce (de théâtre) | play | sztuka (teatralna) | f | 🎭 | On joue une {pièce} de Molière. | They're putting on a play by Molière. | Wystawiają sztukę Moliera. | "la pièce" is also a room, a coin and a part!
l'acteur / l'actrice | actor / actress | aktor / aktorka | m | 🎬 | C'est mon {actrice} préférée. | She's my favourite actress. | To moja ulubiona aktorka. | -
l'écrivain / l'écrivaine | writer | pisarz / pisarka | m | ✍️ | Victor Hugo est un grand {écrivain}. | Victor Hugo is a great writer. | Victor Hugo to wielki pisarz. | From écrire.
le poème | poem | wiersz | m | 📜 | Elle écrit des {poèmes}. | She writes poems. | Ona pisze wiersze. | Masculine despite the -e. Poetry = la poésie.
le chanteur / la chanteuse | singer | piosenkarz / piosenkarka | m | 🎙️ | C'est une {chanteuse} québécoise. | She's a singer from Quebec. | To piosenkarka z Quebecu. | From chanter.
l'œuvre | work (of art) | dzieło | f | 🏺 | C'est une {œuvre} magnifique. | It's a magnificent work. | To wspaniałe dzieło. | A masterpiece = un chef-d'œuvre.
la culture | culture | kultura | f | 📚 | J'aime la {culture} française. | I like French culture. | Lubię kulturę francuską. | General knowledge = la culture générale.
le patrimoine | heritage | dziedzictwo | m | 🏰 | Le Mont-Saint-Michel fait partie du {patrimoine} mondial. | Mont-Saint-Michel is a World Heritage site. | Mont-Saint-Michel należy do światowego dziedzictwa. | From père (father) — like Polish "ojcowizna".
célèbre | famous | słynny; sławny | adj | 🌟 | C'est un chanteur {célèbre}. | He's a famous singer. | To słynny piosenkarz. | Fame = la célébrité.
la tradition | tradition | tradycja | f | 🥖 | C'est une vieille {tradition}. | It's an old tradition. | To stara tradycja. | -
le roi / la reine | king / queen | król / królowa | m | 👑 | Le {roi} et la reine habitaient à Versailles. | The king and queen lived at Versailles. | Król i królowa mieszkali w Wersalu. | -
la révolution | revolution | rewolucja | f | 🇫🇷 | La {révolution} a commencé en 1789. | The revolution began in 1789. | Rewolucja zaczęła się w 1789 roku. | The French one is "la Révolution", with a capital R.
la mode | fashion | moda | f | 👠 | Elle s'intéresse à la {mode}. | She's interested in fashion. | Interesuje się modą. | "à la mode" = fashionable. "le mode" (masculine) = a mode, a way.
l'architecture | architecture | architektura | f | 🏗️ | J'aime l'{architecture} de Paris. | I like the architecture of Paris. | Lubię architekturę Paryża. | -
`,
  },
  {
    id: 'u43',
    level: 'B1',
    emoji: '💳',
    title: { en: 'Money & consumption', pl: 'Pieniądze i konsumpcja' },
    items: `
le compte bancaire | bank account | konto bankowe | m | 🏦 | J'ai ouvert un {compte bancaire}. | I've opened a bank account. | Założyłam konto w banku. | -
emprunter | to borrow | pożyczać (od kogoś) | v | 📥 | Je peux {emprunter} ton vélo ? | Can I borrow your bike? | Mogę pożyczyć twój rower? | Polish uses one verb "pożyczać" both ways; French has two: emprunter (borrow) and prêter (lend).
prêter | to lend | pożyczać (komuś) | v | 📤 | Tu me {prêtes} ton stylo ? | Can you lend me your pen? | Pożyczysz mi długopis? | A loan = un prêt.
la dette | debt | dług | f | 📛 | Il a beaucoup de {dettes}. | He has a lot of debts. | Ma dużo długów. | -
les impôts | taxes | podatki | mpl | 🏛️ | Je paie mes {impôts} en ligne. | I pay my taxes online. | Płacę podatki przez internet. | VAT = la TVA.
la facture | bill; invoice | rachunek; faktura | f | 🧾 | La {facture} d'électricité est arrivée. | The electricity bill has arrived. | Przyszedł rachunek za prąd. | In a restaurant you ask for "l'addition".
le budget | budget | budżet | m | 📊 | On a un petit {budget}. | We're on a tight budget. | Mamy mały budżet. | -
la dépense | expense | wydatek | f | 💸 | Je note toutes mes {dépenses}. | I write down all my expenses. | Zapisuję wszystkie wydatki. | From dépenser.
le revenu | income | dochód | m | 💰 | Quel est votre {revenu} mensuel ? | What's your monthly income? | Jaki jest pana miesięczny dochód? | From revenir — what comes back to you.
la réduction | discount; reduction | zniżka; rabat | f | 🏷️ | Il y a une {réduction} pour les étudiants. | There's a student discount. | Jest zniżka dla studentów. | -
la livraison | delivery | dostawa | f | 🚚 | La {livraison} est gratuite. | Delivery is free. | Dostawa jest darmowa. | -
livrer | to deliver | dostarczać | v | 🛵 | On vous {livre} demain. | We'll deliver tomorrow. | Dostarczymy jutro. | -
la commande | order | zamówienie | f | 📦 | Votre {commande} est prête. | Your order is ready. | Pańskie zamówienie jest gotowe. | From commander.
l'abonnement | subscription; membership | abonament; karnet | m | 🎟️ | J'ai un {abonnement} à la salle de sport. | I have a gym membership. | Mam karnet na siłownię. | Polish "abonament" comes from French.
s'abonner (à) | to subscribe (to) | prenumerować; subskrybować | v | 🔔 | Je me suis {abonnée} à ce magazine. | I've subscribed to this magazine. | Zaprenumerowałam ten magazyn. | -
le distributeur | cash machine; vending machine | bankomat; automat | m | 🏧 | Il y a un {distributeur} près d'ici ? | Is there a cash machine near here? | Jest tu w pobliżu bankomat? | -
retirer | to withdraw; to take off | wypłacać; zdejmować | v | 💶 | Je dois {retirer} de l'argent. | I need to withdraw some money. | Muszę wypłacić pieniądze. | Also "retirer son manteau" = to take off your coat.
le reçu | receipt | paragon; pokwitowanie | m | 🧾 | Vous voulez le {reçu} ? | Would you like the receipt? | Chce pan paragon? | From recevoir. Also "le ticket de caisse".
payant / payante | not free; paying | płatny | adj | 💲 | Le parking est {payant}. | You have to pay for parking. | Parking jest płatny. | Opposite: gratuit.
la publicité | advertising; advert | reklama | f | 📣 | Je déteste la {publicité}. | I hate advertising. | Nie znoszę reklam. | Informal: la pub.
la marque | brand; mark | marka | f | ™️ | C'est une {marque} française. | It's a French brand. | To francuska marka. | -
le consommateur / la consommatrice | consumer | konsument / konsumentka | m | 🛒 | Les {consommateurs} achètent en ligne. | Consumers buy online. | Konsumenci kupują w internecie. | From consommer (to consume).
`,
  },
  {
    id: 'u44',
    level: 'B1',
    emoji: '🔗',
    title: { en: 'Linking words', pl: 'Słowa łączące zdania' },
    items: `
bien que | although (+ subjunctive) | chociaż | conj | 🌂 | Je sors, {bien que} je sois fatiguée. | I'm going out, although I'm tired. | Wychodzę, chociaż jestem zmęczona. | Followed by the subjunctive.
pour que | so that (+ subjunctive) | żeby; aby | conj | 🎯 | Je t'explique {pour que} tu comprennes. | I'm explaining so that you understand. | Tłumaczę ci, żebyś zrozumiała. | Where Polish says "żeby", French often needs the subjunctive.
afin de | in order to | aby; w celu | prep | 🧭 | Je travaille {afin de} payer mes études. | I work in order to pay for my studies. | Pracuję, aby opłacić studia. | More formal than "pour".
alors que | whereas; while | podczas gdy | conj | ⚖️ | Il travaille {alors que} moi, je me repose. | He's working, whereas I'm resting. | On pracuje, podczas gdy ja odpoczywam. | Also "just as": alors qu'il partait = just as he was leaving.
puisque | since (as we know) | skoro | conj | ☝️ | {Puisque} tu es là, aide-moi. | Since you're here, help me. | Skoro tu jesteś, pomóż mi. | -
grâce à | thanks to | dzięki | prep | 🙏 | J'ai réussi {grâce à} toi. | I succeeded thanks to you. | Udało mi się dzięki tobie. | Only for a good result; for a bad one: à cause de.
à cause de | because of | z powodu; przez | prep | 🌧️ | On est en retard {à cause de} la neige. | We're late because of the snow. | Spóźniliśmy się przez śnieg. | -
malgré | despite | mimo; pomimo | prep | 💪 | Il est sorti {malgré} la pluie. | He went out despite the rain. | Wyszedł mimo deszczu. | + a noun. With a verb: bien que + subjunctive.
sinon | otherwise; or else | inaczej; bo | conj | ⚠️ | Dépêche-toi, {sinon} on va rater le train. | Hurry up, or we'll miss the train. | Pośpiesz się, bo spóźnimy się na pociąg. | si + non.
au lieu de | instead of | zamiast | prep | 🔄 | Prends le métro {au lieu de} la voiture. | Take the metro instead of the car. | Jedź metrem zamiast samochodem. | -
quand même | anyway; all the same; really | i tak; mimo to | adv | 🤷 | Il pleut, mais on sort {quand même}. | It's raining, but we're going out anyway. | Pada, ale i tak wychodzimy. | Also surprise: "C'est quand même cher !" = It really is expensive!
de toute façon | anyway; in any case | i tak; tak czy inaczej | adv | 🔁 | {De toute façon}, c'est trop tard. | Anyway, it's too late. | I tak jest już za późno. | -
en tout cas | in any case | w każdym razie | adv | 📌 | {En tout cas}, merci pour tout. | In any case, thanks for everything. | W każdym razie dzięki za wszystko. | -
c'est-à-dire | that is (to say) | to znaczy; czyli | phr | 🗨️ | Je pars demain, {c'est-à-dire} lundi. | I'm leaving tomorrow, that is, Monday. | Wyjeżdżam jutro, czyli w poniedziałek. | Written c.-à-d.
par exemple | for example | na przykład | phr | 📝 | Des fruits, {par exemple} des pommes. | Fruit, for example apples. | Owoce, na przykład jabłka. | -
surtout | above all; especially | zwłaszcza; przede wszystkim | adv | ⭐ | J'aime les fruits, {surtout} les fraises. | I like fruit, especially strawberries. | Lubię owoce, zwłaszcza truskawki. | "Surtout pas !" = Definitely not!
ainsi | thus; this way | w ten sposób; tak | adv | ➰ | C'est {ainsi} qu'on fait. | That's how it's done. | Tak to się robi. | "ainsi que" = as well as.
dès que | as soon as | jak tylko | conj | ⚡ | Appelle-moi {dès que} tu arrives. | Call me as soon as you arrive. | Zadzwoń, jak tylko dojedziesz. | -
lorsque | when | kiedy; gdy | conj | ⏰ | Il pleuvait {lorsque} je suis sortie. | It was raining when I went out. | Padało, kiedy wyszłam. | A more formal "quand".
tandis que | while; whereas | podczas gdy | conj | ↔️ | Elle lit {tandis que} je cuisine. | She reads while I cook. | Ona czyta, podczas gdy ja gotuję. | The s is silent: [tɑ̃dikə].
pourvu que | provided that; let's hope | pod warunkiem, że; oby | conj | 🍀 | On ira, {pourvu que} tu sois d'accord. | We'll go, provided you agree. | Pojedziemy, pod warunkiem że się zgodzisz. | + subjunctive. Alone it's a wish: "Pourvu qu'il fasse beau !" = Let's hope it's sunny!
par conséquent | consequently | w związku z tym | adv | ➡️ | Il est malade ; {par conséquent}, il ne vient pas. | He's ill; consequently, he isn't coming. | Jest chory, w związku z tym nie przyjdzie. | -
`,
  },
  {
    id: 'u45',
    level: 'B1',
    emoji: '🧠',
    title: { en: 'Ideas & abstract words', pl: 'Pojęcia abstrakcyjne' },
    items: `
le but | aim; goal | cel; bramka | m | 🥅 | Quel est le {but} du voyage ? | What's the purpose of the trip? | Jaki jest cel podróży? | Also a goal in football.
le moyen | means; way | sposób; środek | m | 🛠️ | C'est le meilleur {moyen} d'apprendre. | It's the best way to learn. | To najlepszy sposób nauki. | "les moyens" = (financial) means. As an adjective: moyen = average.
la façon | way; manner | sposób | f | 🌀 | Je n'aime pas sa {façon} de parler. | I don't like the way he talks. | Nie lubię jego sposobu mówienia. | Polish "fason" (cut of clothes) comes from it.
la manière | manner; way | sposób; maniera | f | 🎩 | Il y a plusieurs {manières} de le dire. | There are several ways of saying it. | Można to powiedzieć na kilka sposobów. | "les bonnes manières" = good manners.
le résultat | result | wynik; rezultat | m | 🏁 | Les {résultats} sont bons. | The results are good. | Wyniki są dobre. | -
la cause | cause | przyczyna | f | 🔎 | Quelle est la {cause} de l'accident ? | What caused the accident? | Co było przyczyną wypadku? | "à cause de" = because of.
la conséquence | consequence | konsekwencja; skutek | f | 💥 | Il faut accepter les {conséquences}. | You have to accept the consequences. | Trzeba ponieść konsekwencje. | -
le rôle | role; part | rola | m | 🎭 | Elle joue un {rôle} important. | She plays an important role. | Odgrywa ważną rolę. | Masculine in French, feminine in Polish.
le sujet | subject; topic | temat; podmiot | m | 💬 | On change de {sujet} ? | Shall we change the subject? | Zmieńmy temat? | "au sujet de" = about.
le fait | fact | fakt | m | ✔️ | C'est un {fait}. | It's a fact. | To fakt. | "en fait" = actually.
l'avantage | advantage | zaleta; korzyść | m | 👍 | Le grand {avantage}, c'est le prix. | The big advantage is the price. | Wielką zaletą jest cena. | Masculine (-age).
l'inconvénient | drawback | wada; minus | m | 👎 | Le seul {inconvénient}, c'est le bruit. | The only drawback is the noise. | Jedyny minus to hałas. | A noun, not "inconvenient".
le développement | development | rozwój | m | 🌱 | Le {développement} du pays est rapide. | The country's development is fast. | Rozwój kraju jest szybki. | -
la réalité | reality | rzeczywistość | f | 🌐 | En {réalité}, c'est plus compliqué. | In reality, it's more complicated. | W rzeczywistości to bardziej skomplikowane. | -
la plupart (de) | most (of) | większość | f | 📊 | La {plupart} des gens travaillent. | Most people work. | Większość ludzi pracuje. | The verb is plural: la plupart des gens travaillent.
permettre | to allow; to make possible | pozwalać; umożliwiać | v | 🟢 | Internet {permet} de travailler à distance. | The internet makes remote work possible. | Internet umożliwia pracę zdalną. | Like mettre. "Vous permettez ?" = May I?
empêcher | to prevent; to stop | uniemożliwiać; przeszkadzać | v | 🛑 | Le bruit m'{empêche} de dormir. | The noise stops me sleeping. | Hałas nie pozwala mi spać. | -
dépendre (de) | to depend (on) | zależeć (od) | v | 🔗 | Ça {dépend} du temps. | It depends on the weather. | To zależy od pogody. | "Ça dépend" = it depends.
il s'agit de | it's about; it's a matter of | chodzi o | phr | 📌 | {Il s'agit de} ta santé. | It's about your health. | Chodzi o twoje zdrowie. | Only with "il" as the subject: never "le livre s'agit de…".
concerner | to concern | dotyczyć | v | 📎 | Ce problème nous {concerne} tous. | This problem concerns us all. | Ten problem dotyczy nas wszystkich. | "en ce qui concerne" = as regards.
servir (à) | to serve; to be for | służyć (do) | v | 🔧 | À quoi ça {sert} ? | What's it for? | Do czego to służy? | "Ça ne sert à rien" = it's useless.
valoir la peine | to be worth it | być wartym zachodu | phr | 💎 | Ça {vaut la peine} d'essayer. | It's worth trying. | Warto spróbować. | Informal: ça vaut le coup.
compliqué / compliquée | complicated | skomplikowany | adj | 🧶 | C'est un peu {compliqué}. | It's a bit complicated. | To trochę skomplikowane. | Opposite: simple.
`,
  },
  {
    id: 'u46',
    level: 'B1',
    emoji: '📞',
    title: { en: 'Phone, letters & forms', pl: 'Telefon, listy i formularze' },
    items: `
de la part de | on behalf of; from | od (kogoś) | phr | 📨 | C'est {de la part de} qui ? | Who's calling? | Kto mówi? | The classic phone question: "on whose behalf is it?"
ne quittez pas | hold the line | proszę nie odkładać słuchawki | phr | ☎️ | {Ne quittez pas}, je vous le passe. | Hold the line, I'll put you through. | Proszę zaczekać, łączę. | Literally "don't leave".
laisser un message | to leave a message | zostawić wiadomość | phr | 📝 | Vous voulez {laisser un message} ? | Would you like to leave a message? | Chce pan zostawić wiadomość? | -
rappeler | to call back; to remind | oddzwonić; przypominać | v | 🔁 | Je vous {rappelle} dans cinq minutes. | I'll call you back in five minutes. | Oddzwonię za pięć minut. | "Rappelle-moi de…" = remind me to…
joindre | to reach (by phone); to attach | dodzwonić się; załączyć | v | 📎 | Je n'arrive pas à te {joindre}. | I can't get hold of you. | Nie mogę się do ciebie dodzwonić. | -
ci-joint | attached; enclosed | w załączniku | adv | 🖇️ | Veuillez trouver {ci-joint} mon CV. | Please find my CV attached. | W załączeniu przesyłam moje CV. | The standard phrase in emails.
cordialement | kind regards | z poważaniem; pozdrawiam | adv | ✉️ | {Cordialement}, Anna Nowak | Kind regards, Anna Nowak | Z poważaniem, Anna Nowak | The standard email sign-off. Warmer: Bien à vous.
Madame, Monsieur | Dear Sir or Madam | Szanowni Państwo | phr | 🖋️ | {Madame, Monsieur}, je vous écris au sujet de… | Dear Sir or Madam, I am writing about… | Szanowni Państwo, piszę w sprawie… | How a formal letter starts when you don't know the name.
je vous prie de | please (formal) | uprzejmie proszę | phr | 🙇 | {Je vous prie de} m'excuser. | Please excuse me. | Uprzejmie proszę o wybaczenie. | "Je vous en prie" = You're welcome / Please do.
veuillez | please (formal request) | proszę (+ bezokolicznik) | phr | 📋 | {Veuillez} patienter. | Please wait. | Proszę czekać. | From vouloir. You hear it in every announcement.
la demande | request; application | prośba; wniosek | f | 🙋 | J'ai fait une {demande} de visa. | I've applied for a visa. | Złożyłam wniosek o wizę. | False friend: a demand = une exigence.
le formulaire | form | formularz | m | 🗂️ | Remplissez ce {formulaire}. | Fill in this form. | Proszę wypełnić ten formularz. | -
remplir | to fill (in) | wypełniać | v | 🖊️ | Il faut {remplir} le formulaire. | You have to fill in the form. | Trzeba wypełnić formularz. | Like finir: je remplis, nous remplissons.
signer | to sign | podpisywać | v | ✍️ | {Signez} ici, s'il vous plaît. | Sign here, please. | Proszę podpisać tutaj. | A signature = une signature.
l'adresse | address | adres | f | 🏠 | Quelle est votre {adresse} ? | What's your address? | Jaki jest pana adres? | One d in French. Email address = adresse mail.
le dossier | file; folder | teczka; dokumentacja | m | 🗃️ | Votre {dossier} est complet. | Your file is complete. | Pańska dokumentacja jest kompletna. | -
le document | document | dokument | m | 📄 | Apportez tous vos {documents}. | Bring all your documents. | Proszę przynieść wszystkie dokumenty. | -
confirmer | to confirm | potwierdzać | v | ✔️ | Je vous {confirme} le rendez-vous. | I'm confirming the appointment. | Potwierdzam termin wizyty. | -
prévenir | to warn; to let know | uprzedzać; dawać znać | v | 📣 | {Préviens}-moi si tu es en retard. | Let me know if you're late. | Daj mi znać, jeśli się spóźnisz. | Like venir. False friend: to prevent = empêcher.
l'administration | administration; authorities | administracja; urzędy | f | 🏛️ | L'{administration} française est compliquée. | French bureaucracy is complicated. | Francuska administracja jest skomplikowana. | -
le courrier | post; mail | poczta; korespondencja | m | 📬 | Il y a du {courrier} pour toi. | There's some post for you. | Jest dla ciebie poczta. | From courir: the courier ran with the letters.
la lettre | letter | list; litera | f | 💌 | J'ai reçu une {lettre} de ma grand-mère. | I got a letter from my grandmother. | Dostałam list od babci. | Also a letter of the alphabet, like Polish "litera".
`,
  },
  {
    id: 'u47',
    level: 'B1',
    emoji: '🗯️',
    title: { en: 'Everyday expressions', pl: 'Wyrażenia na co dzień' },
    items: `
avoir l'air | to look; to seem | wyglądać (na) | phr | 🪞 | Tu {as l'air} fatiguée. | You look tired. | Wyglądasz na zmęczoną. | The adjective can agree with the person: elle a l'air contente.
avoir hâte (de) | can't wait (to) | nie móc się doczekać | phr | 🤩 | Nous {avons hâte} de vous voir. | We can't wait to see you. | Nie możemy się doczekać, aż was zobaczymy. | -
avoir de la chance | to be lucky | mieć szczęście | phr | 🍀 | Tu {as de la chance} ! | You're lucky! | Masz szczęście! | -
faire attention (à) | to be careful; to pay attention | uważać (na) | phr | ⚠️ | {Fais attention} à la marche ! | Mind the step! | Uważaj na stopień! | "Attention !" alone = Careful!
faire semblant (de) | to pretend | udawać | phr | 🎭 | Il {fait semblant} de dormir. | He's pretending to be asleep. | Udaje, że śpi. | Not "prétendre" (= to claim).
se débrouiller | to manage; to get by | radzić sobie | v | 🧗 | Je {me débrouille} en français. | I get by in French. | Radzę sobie po francusku. | Very French: "Débrouille-toi !" = Sort it out yourself!
tant pis | too bad; never mind | trudno; nie szkodzi | phr | 🤷 | Il n'y a plus de gâteau ? {Tant pis}. | No more cake? Never mind. | Nie ma już ciasta? Trudno. | Opposite: tant mieux.
tant mieux | so much the better; great | tym lepiej | phr | 😀 | Tu es libre ? {Tant mieux} ! | You're free? Great! | Masz czas? Tym lepiej! | -
ça vaut le coup | it's worth it | warto | phr | 👌 | Va voir ce film, {ça vaut le coup}. | Go and see that film, it's worth it. | Idź na ten film, warto. | Informal version of "ça vaut la peine".
n'importe quoi | anything; nonsense | cokolwiek; bzdury | phr | 🙄 | Tu dis {n'importe quoi} ! | You're talking nonsense! | Gadasz bzdury! | Also n'importe qui (anyone), n'importe où (anywhere).
ça m'est égal | I don't mind | wszystko mi jedno | phr | 😐 | Pizza ou pâtes ? {Ça m'est égal}. | Pizza or pasta? I don't mind. | Pizza czy makaron? Wszystko mi jedno. | Literally "it's equal to me".
j'en ai marre | I'm fed up | mam dość | phr | 😩 | {J'en ai marre} de la pluie ! | I'm fed up with the rain! | Mam dość deszczu! | Informal. Politer: j'en ai assez.
ça marche | OK; it works | pasuje; działa | phr | 👍 | On se voit à huit heures ? — {Ça marche} ! | See you at eight? — OK! | Widzimy się o ósmej? — Pasuje! | marcher = to walk, but also to work (a machine, a plan).
il vaut mieux | it's better to | lepiej | phr | 💡 | {Il vaut mieux} partir tôt. | It's better to leave early. | Lepiej wyjechać wcześnie. | + infinitive, or + que + subjunctive.
faire la queue | to queue | stać w kolejce | phr | 🧍‍♀️ | On a {fait la queue} pendant une heure. | We queued for an hour. | Staliśmy w kolejce godzinę. | Literally "to make the tail".
il paraît que | apparently | podobno | phr | 🗞️ | {Il paraît que} le film est génial. | Apparently the film is great. | Podobno film jest świetny. | -
être en train de | to be (busy) doing | właśnie (coś robić) | phr | 🔄 | Je {suis en train de} cuisiner. | I'm cooking right now. | Właśnie gotuję. | Stresses that it's happening right now.
être sur le point de | to be about to | właśnie mieć (coś zrobić) | phr | ⏱️ | Elle {est sur le point de} partir. | She's about to leave. | Ona właśnie wychodzi. | -
ça ne fait rien | it doesn't matter | nic nie szkodzi | phr | 🙂 | — Pardon ! — {Ça ne fait rien}. | — Sorry! — It doesn't matter. | — Przepraszam! — Nic nie szkodzi. | -
au fait | by the way | a propos; przy okazji | adv | 💬 | {Au fait}, tu as vu Marie ? | By the way, have you seen Marie? | A propos, widziałaś Marie? | The t is pronounced: [ofɛt].
à peine | hardly; barely | ledwo | adv | 🥴 | Je le connais {à peine}. | I barely know him. | Ledwo go znam. | Also "just": à peine arrivée = only just arrived.
de plus en plus | more and more | coraz bardziej | adv | 📈 | Il fait {de plus en plus} chaud. | It's getting hotter and hotter. | Robi się coraz cieplej. | Opposite: de moins en moins.
se mettre à | to start (doing) | zabrać się do | v | 🏃 | Je {me mets} au travail. | I'm getting down to work. | Zabieram się do pracy. | "Il s'est mis à pleuvoir" = It started to rain.
`,
  },
];

// One line per word, in this order (see js/parse.js):
export const FIELDS = ['word', 'en', 'pl', 'type', 'emoji', 'ex', 'exEn', 'exPl', 'note'];
