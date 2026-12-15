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
];

// One line per word, in this order (see js/parse.js):
export const FIELDS = ['word', 'en', 'pl', 'type', 'emoji', 'ex', 'exEn', 'exPl', 'note'];
