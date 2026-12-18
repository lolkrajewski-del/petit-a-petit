// Core vocabulary, ordered by usefulness and frequency (informed by Davies, "A Frequency
// Dictionary of Spanish", 2006). The ~1000 most frequent words cover roughly 80% of
// everyday speech (Nation, 2006), so they come first. The variety taught is the Spanish of
// Spain; notes point out where Latin America differs.
//
// One line per item, fields separated by " | ":
//   spanish | english | polish | type | emoji | example (target in {braces}) | example EN | example PL | note
// type: m / f (noun gender), mpl / fpl (plural nouns), v, adj, adv, prep, conj, pron, det, num, int, phr
// Nouns include their article ("la casa"), so gender is learned together with the word.
// Alternatives are separated by " / ". Optional parts go in (parentheses).
// The item id is derived from the Spanish text: changing it resets that word's progress.

export const UNITS = [
  {
    id: 'u01',
    level: 'A1',
    emoji: '👋',
    title: { en: 'Hello!', pl: 'Cześć!' },
    items: `
hola | hello; hi | cześć; dzień dobry | phr | 👋 | ¡{Hola}, Marta, buenos días! | Hi, Marta, good morning! | Cześć, Marto, dzień dobry! | The h is always silent: [ˈola]. Works with anyone, at any time of day.
buenos días | good morning | dzień dobry | phr | 🌅 | {Buenos días}, señora García. | Good morning, Mrs García. | Dzień dobry, pani García. | Literally "good days" (plural!). Used until lunch, around 2 pm.
buenas tardes | good afternoon; good evening | dzień dobry; dobry wieczór | phr | 🌇 | {Buenas tardes}, ¿qué tal? | Good afternoon, how are you? | Dzień dobry, co słychać? | From lunch until it gets dark. la tarde = the afternoon.
buenas noches | good evening; good night | dobry wieczór; dobranoc | phr | 🌙 | {Buenas noches} a todos. | Good evening, everyone. | Dobry wieczór wszystkim. | Both a greeting and a goodbye once it's dark.
adiós | goodbye | do widzenia; żegnaj | phr | 👋 | {Adiós}, ¡buen viaje! | Goodbye, have a good trip! | Do widzenia, szczęśliwej podróży! | Literally "to God", like old Polish "z Bogiem". Day to day, "hasta luego" is more common.
hasta luego | see you later; bye | na razie; do zobaczenia | phr | 🙋 | Gracias, {hasta luego}. | Thanks, see you. | Dzięki, na razie. | The everyday goodbye in Spain, even to someone you won't see again today.
hasta mañana | see you tomorrow | do jutra | phr | 📅 | Buenas noches y {hasta mañana}. | Good night and see you tomorrow. | Dobranoc i do jutra. | hasta = until, like Polish "do". ñ = Polish ń: [maˈɲana].
gracias | thank you | dziękuję | phr | 🙏 | Muchas {gracias} por todo. | Thank you very much for everything. | Bardzo dziękuję za wszystko. | Like English "grace" and "gratitude". In Spain c sounds like English th: [ˈɡɾaθjas]; in Latin America like s.
de nada | you're welcome | nie ma za co | phr | 😊 | {De nada}, es un placer. | You're welcome, it's a pleasure. | Nie ma za co, cała przyjemność po mojej stronie. | Literally "of nothing" — very close to "nie ma za co".
por favor | please | proszę | phr | 🙏 | Un café, {por favor}. | A coffee, please. | Poproszę kawę. | Literally "for favour". Works both politely and with friends.
sí | yes | tak | int | ✅ | {Sí}, claro que sí. | Yes, of course. | Tak, oczywiście. | With an accent = yes; without (si) = if.
no | no; not | nie | int | ❌ | {No}, gracias, no tengo hambre. | No, thanks, I'm not hungry. | Nie, dziękuję, nie jestem głodna. | Just like Polish "nie": both "no" and "not". no tengo = nie mam.
perdón | sorry; excuse me | przepraszam | int | 😅 | {Perdón}, no entiendo bien. | Sorry, I don't quite understand. | Przepraszam, nie bardzo rozumiem. | Like English "pardon". Also to get past someone.
disculpe | excuse me (polite) | przepraszam (pana / panią) | phr | 🙋 | {Disculpe}, ¿dónde está la estación? | Excuse me, where is the station? | Przepraszam, gdzie jest dworzec? | To get a stranger's attention. To a friend: "disculpa" or "perdona".
¿qué tal? | how are you?; how's it going? | co słychać?; jak leci? | phr | 🙂 | Hola, Pablo, ¿{qué tal}? | Hi, Pablo, how's it going? | Cześć, Pablo, co słychać? | The most common greeting question. Answer: "Bien, ¿y tú?"
bien | well; fine | dobrze | adv | 👍 | Estoy muy {bien}, gracias. | I'm very well, thanks. | Mam się bardzo dobrze, dziękuję. | "bien" is an adverb (dobrze), "bueno" an adjective (dobry).
muy | very | bardzo | adv | ➕ | La playa es {muy} bonita. | The beach is very pretty. | Plaża jest bardzo ładna. | Before adjectives and adverbs. "Very much" is "mucho": me gusta mucho.
me llamo… | my name is… | nazywam się… | phr | 📛 | Hola, {me llamo} Ana. | Hi, my name is Ana. | Cześć, nazywam się Ana. | Literally "I call myself" — exactly like Polish "nazywam się"! ll = Polish j: [me ˈʝamo].
encantado / encantada | nice to meet you | miło mi | phr | 🤝 | {Encantada} de conocerte, Javier. | Nice to meet you, Javier. | Miło mi cię poznać, Javier. | A woman says "encantada", a man "encantado". Like English "enchanted". Also: "mucho gusto".
el señor | man; sir; Mr | pan | m | 👨 | Muchas gracias, {señor}. | Thank you very much, sir. | Bardzo dziękuję panu. | ñ = ń: [seˈɲoɾ]. Talking about someone, it takes the article: el señor García.
la señora | woman; madam; Mrs | pani | f | 👩 | Buenas tardes, {señora}. | Good afternoon, madam. | Dzień dobry pani. | señora + surname = pani + nazwisko.
de acuerdo | OK; agreed | zgoda; w porządku | phr | 👌 | Estoy {de acuerdo} contigo. | I agree with you. | Zgadzam się z tobą. | estar de acuerdo = zgadzać się. Like English "accord".
vale | OK; all right | dobra; okej | int | 👌 | {Vale}, nos vemos mañana. | OK, see you tomorrow. | Dobra, do zobaczenia jutro. | The Spanish "OK" — you'll hear it all the time in Spain. Latin America says "está bien", "dale" or "okey".
`,
  },
  {
    id: 'u02',
    level: 'A1',
    emoji: '🧍',
    title: { en: 'I, you, he… to be & to have', pl: 'Ja, ty, on… być i mieć' },
    items: `
yo | I | ja | pron | 🙋 | {Yo} soy polaca. | I'm Polish. | Jestem Polką. | Like Polish, Spanish usually drops the pronoun: "soy polaca" = "jestem Polką". Say "yo" only for emphasis.
tú | you (one friend) | ty | pron | 👉 | ¿Y {tú}, de dónde eres? | And you, where are you from? | A ty, skąd jesteś? | With an accent = you; without (tu) = your. Spain uses "tú" a lot, even with strangers your age.
él | he; it | on | pron | 👨 | {Él} es mi hermano. | He's my brother. | On jest moim bratem. | With an accent = he; without (el) = the.
ella | she; it | ona | pron | 👩 | {Ella} es profesora de inglés. | She's an English teacher. | Ona jest nauczycielką angielskiego. | ll = Polish j: [ˈeʝa].
nosotros / nosotras | we | my | pron | 👫 | {Nosotras} somos amigas. | We're friends (women). | Jesteśmy przyjaciółkami. | Literally "we others". Only women → nosotras, the way Polish switches to feminine forms.
vosotros / vosotras | you (plural, informal) | wy | pron | 👥 | ¿{Vosotros} venís a la fiesta? | Are you coming to the party? | Przyjdziecie na imprezę? | Used only in Spain. Latin America says "ustedes" to any group.
usted | you (polite) | pan; pani | pron | 🎩 | ¿De dónde es {usted}? | Where are you from? | Skąd pani jest? | Works exactly like Polish "pan / pani": the verb is 3rd person — ¿cómo está usted? = jak się pani miewa?
ellos / ellas | they (m / f) | oni / one | pron | 👥 | {Ellos} viven en Madrid. | They live in Madrid. | Oni mieszkają w Madrycie. | Same logic as Polish: one man in the group → ellos (oni); only women → ellas (one).
ustedes | you (plural, polite) | państwo | pron | 👨‍👩‍👧 | ¿{Ustedes} son de aquí? | Are you from here? | Czy państwo są stąd? | In Latin America, the only plural "you", polite or not. The verb is 3rd person plural.
ser | to be (who or what) | być (kim, czym) | v | 🧍 | Quiero {ser} médica. | I want to be a doctor. | Chcę być lekarką. | soy, eres, es, somos, sois, son. For identity, origin, job, time: soy Ana, es tarde.
estar | to be (where or how) | być (gdzie, jak); czuć się | v | 📍 | ¿Dónde {está} tu hotel? | Where is your hotel? | Gdzie jest twój hotel? | estoy, estás, está, estamos, estáis, están. For place and states: estoy cansada, está en casa.
tener | to have | mieć | v | 🤲 | ¿{Tienes} tiempo hoy? | Do you have time today? | Masz dziś czas? | tengo, tienes, tiene, tenemos, tenéis, tienen.
soy | I am | jestem | phr | 🧍 | {Soy} de Polonia. | I'm from Poland. | Jestem z Polski. | From "ser". No pronoun needed, just like Polish: soy = jestem.
estoy | I am (state or place) | jestem (gdzie / jak) | phr | 📍 | {Estoy} en casa. | I'm at home. | Jestem w domu. | From "estar": for where you are and how you feel. estoy bien = mam się dobrze.
tengo | I have | mam | phr | 🤲 | {Tengo} veinticinco años. | I'm twenty-five. | Mam dwadzieścia pięć lat. | Age uses "tener", like Polish "mam … lat" (not "I am…").
es | is; it is | jest; to jest | phr | 👉 | {Es} mi amiga Lucía. | This is my friend Lucía. | To jest moja przyjaciółka Lucía. | The most useful word: es verdad (to prawda), es tarde (jest późno). No "it" needed — Polish style!
hay | there is / there are | jest / są | phr | 📍 | Aquí {hay} un bar. | There's a bar here. | Tu jest bar. | One form for one or many: hay un libro, hay dos libros. Sounds like English "eye".
quién | who | kto | pron | ❓ | ¿{Quién} es tu profesor? | Who's your teacher? | Kto jest twoim nauczycielem? | qu = k: [kjen]. Plural: ¿quiénes?
qué | what | co | pron | ❓ | ¿{Qué} quieres beber? | What do you want to drink? | Co chcesz pić? | Always with an accent in questions. Without it (que) it means "that / which".
dónde | where | gdzie | adv | 📍 | ¿{Dónde} está la playa? | Where's the beach? | Gdzie jest plaża? | Place takes "estar": ¿dónde está…? From where = ¿de dónde?
este / esta | this | ten / ta | det | 👉 | {Esta} casa es muy bonita. | This house is very pretty. | Ten dom jest bardzo ładny. | este (m), esta (f), estos / estas (pl). "esto" = this thing (to).
`,
  },
  {
    id: 'u03',
    level: 'A1',
    emoji: '🛠️',
    title: { en: 'Essential verbs', pl: 'Najważniejsze czasowniki' },
    items: `
hacer | to do; to make | robić | v | 🛠️ | ¿Qué {haces} hoy? | What are you doing today? | Co dziś robisz? | hago, haces, hace, hacemos, hacéis, hacen. Also weather: hace calor = jest gorąco.
ir | to go | iść; jechać | v | 🚶 | Mañana {voy} a Madrid. | I'm going to Madrid tomorrow. | Jutro jadę do Madrytu. | One verb for both "iść" and "jechać"! voy, vas, va, vamos, vais, van.
venir | to come | przychodzić; przyjeżdżać | v | 🏃 | ¿{Vienes} al cine conmigo? | Are you coming to the cinema with me? | Idziesz ze mną do kina? | vengo, vienes, viene, venimos, venís, vienen.
querer | to want; to love | chcieć; kochać | v | ❤️ | {Quiero} un café, por favor. | I want a coffee, please. | Chcę kawę, proszę. | quiero, quieres… Also "to love": te quiero = kocham cię.
poder | can; to be able to | móc | v | 💪 | ¿Me {puedes} ayudar, por favor? | Can you help me, please? | Możesz mi pomóc? | puedo, puedes, puede, podemos, podéis, pueden (o → ue).
saber | to know (facts); can (a skill) | wiedzieć; umieć | v | 🧠 | No {sé} dónde está. | I don't know where it is. | Nie wiem, gdzie to jest. | sé, sabes, sabe… Like Polish "umieć": sé nadar = umiem pływać.
decir | to say; to tell | mówić; powiedzieć | v | 💬 | Siempre {dice} la verdad. | He always tells the truth. | On zawsze mówi prawdę. | digo, dices, dice, decimos, decís, dicen.
hablar | to speak; to talk | mówić; rozmawiać | v | 🗣️ | ¿{Hablas} español o inglés? | Do you speak Spanish or English? | Mówisz po hiszpańsku czy po angielsku? | Regular -ar: hablo, hablas, habla, hablamos, habláis, hablan. The h is silent.
ver | to see; to watch | widzieć; oglądać | v | 👀 | ¿{Ves} el mar desde aquí? | Can you see the sea from here? | Widzisz stąd morze? | veo, ves, ve, vemos, veis, ven. ver la tele = oglądać telewizję.
dar | to give | dawać | v | 🎁 | ¿Me {das} tu número? | Will you give me your number? | Dasz mi swój numer? | doy, das, da, damos, dais, dan.
tomar | to take; to have (food, drink) | brać; pić; jeść | v | ☕ | ¿Qué vas a {tomar}? | What are you having? | Co weźmiesz? | In a bar, "tomar" = to have: tomar un café. Also: tomar el autobús.
comer | to eat; to have lunch | jeść; jeść obiad | v | 🍽️ | ¿Dónde {comemos} hoy? | Where shall we eat today? | Gdzie dziś jemy? | Regular -er. In Spain "comer" also means the main meal at 2–3 pm.
beber | to drink | pić | v | 🥤 | Quiero {beber} agua fría. | I want to drink cold water. | Chcę się napić zimnej wody. | Regular -er. In a bar, "tomar" is more common.
vivir | to live | mieszkać; żyć | v | 🏠 | {Vivo} en Varsovia. | I live in Warsaw. | Mieszkam w Warszawie. | One verb for both "mieszkać" and "żyć". Regular -ir: vivo, vives, vive, vivimos, vivís, viven.
trabajar | to work | pracować | v | 💼 | {Trabajo} en un hospital. | I work in a hospital. | Pracuję w szpitalu. | Regular -ar. el trabajo = work, job.
gustar | to like (lit. to please) | podobać się; smakować | v | 😍 | Me {gusta} el chocolate negro. | I like dark chocolate. | Lubię gorzką czekoladę. | Works like Polish "podobać się": me gusta = podoba mi się. A plural thing → me gustan los perros.
necesitar | to need | potrzebować | v | 🆘 | {Necesito} un poco de ayuda. | I need a bit of help. | Potrzebuję trochę pomocy. | Regular -ar. Like English "necessity".
conocer | to know (people, places) | znać | v | 🤝 | ¿{Conoces} a mi hermana? | Do you know my sister? | Znasz moją siostrę? | conozco, conoces… "saber" is for facts, "conocer" for people and places — like Polish "wiedzieć" vs "znać"!
entender | to understand | rozumieć | v | 💡 | No {entiendo} nada. | I don't understand anything. | Nic nie rozumiem. | entiendo, entiendes… (e → ie). "No… nada" is a double negative, exactly like Polish "nic nie"!
llamar | to call | dzwonić; wołać | v | 📞 | Te {llamo} mañana. | I'll call you tomorrow. | Zadzwonię do ciebie jutro. | llamarse = to be called: me llamo = nazywam się.
esperar | to wait; to hope | czekać; mieć nadzieję | v | ⏳ | Te {espero} aquí. | I'll wait for you here. | Poczekam tu na ciebie. | Both "czekać" and "mieć nadzieję": espero que sí = mam nadzieję, że tak.
ir a… | to be going to… | zamierzać; mieć zamiar | phr | 🔜 | Esta tarde {voy a} estudiar. | This afternoon I'm going to study. | Dziś po południu będę się uczyć. | ir a + infinitive = the near future, just like English "going to".
`,
  },
  {
    id: 'u04',
    level: 'A1',
    emoji: '👨‍👩‍👧',
    title: { en: 'Family & people', pl: 'Rodzina i ludzie' },
    items: `
la familia | family | rodzina | f | 👨‍👩‍👧 | Mi {familia} es grande. | My family is big. | Moja rodzina jest duża. | Like old Polish "familia".
la madre | mother | matka; mama | f | 👩 | Mi {madre} es española. | My mother is Spanish. | Moja mama jest Hiszpanką. | Informally "mamá" (stress on the last a).
el padre | father | ojciec; tata | m | 👨 | Mi {padre} trabaja mucho. | My father works a lot. | Mój tata dużo pracuje. | Informally "papá".
los padres | parents | rodzice | mpl | 👪 | Vivo con mis {padres}. | I live with my parents. | Mieszkam z rodzicami. | The masculine plural covers mixed groups: padre + madre = padres. Careful: los parientes = relatives.
el hermano / la hermana | brother / sister | brat / siostra | m | 👫 | Mi {hermana} vive en Barcelona. | My sister lives in Barcelona. | Moja siostra mieszka w Barcelonie. | los hermanos = brothers, or brothers and sisters (rodzeństwo).
el hijo / la hija | son / daughter | syn / córka | m | 👶 | Tienen dos {hijos}. | They have two children. | Mają dwoje dzieci. | los hijos = sons, or children (dzieci) of a family. Silent h: [ˈixo].
el marido | husband | mąż | m | 🤵 | Mi {marido} es mexicano. | My husband is Mexican. | Mój mąż jest Meksykaninem. | Also "el esposo". mi mujer = my wife.
la mujer | woman; wife | kobieta; żona | f | 👩 | Es una {mujer} muy simpática. | She's a very nice woman. | To bardzo sympatyczna kobieta. | mi mujer = my wife. Also "la esposa".
el hombre | man | mężczyzna | m | 👨 | Ese {hombre} es mi vecino. | That man is my neighbour. | Ten mężczyzna to mój sąsiad. | Silent h: [ˈombɾe]. "¡Hombre!" in speech = "Człowieku!"
el niño / la niña | child; boy / girl | dziecko; chłopiec / dziewczynka | m | 🧒 | Los {niños} juegan en el parque. | The children are playing in the park. | Dzieci bawią się w parku. | ñ = ń. "El Niño" (the weather) means "the (Christ) Child".
el amigo / la amiga | friend | przyjaciel; kolega / przyjaciółka; koleżanka | m | 🤗 | Es mi mejor {amiga}. | She's my best friend. | To moja najlepsza przyjaciółka. | A boyfriend is "novio", a girlfriend "novia".
el novio / la novia | boyfriend / girlfriend; groom / bride | chłopak / dziewczyna; narzeczony / narzeczona | m | 💑 | Mi {novio} se llama Pedro. | My boyfriend's name is Pedro. | Mój chłopak ma na imię Pedro. | At a wedding: los novios = państwo młodzi.
el abuelo / la abuela | grandfather / grandmother | dziadek / babcia | m | 👵 | Mi {abuela} cocina muy bien. | My grandma cooks very well. | Moja babcia świetnie gotuje. | los abuelos = grandparents.
la gente | people | ludzie | f | 👥 | Aquí hay mucha {gente}. | There are a lot of people here. | Jest tu dużo ludzi. | Grammatically singular and feminine: la gente es simpática (ludzie są mili).
la persona | person | osoba | f | 🧑 | Es una {persona} muy amable. | She's a very kind person. | To bardzo uprzejma osoba. | Always feminine, even for a man — just like Polish "osoba"!
el nombre | name; first name | imię; nazwa | m | 📛 | ¿Cuál es tu {nombre}? | What's your name? | Jak masz na imię? | Spaniards have one or two first names and two surnames.
el apellido | surname | nazwisko | m | 🏷️ | Mi {apellido} es Kowalska. | My surname is Kowalska. | Moje nazwisko to Kowalska. | Spaniards have two: the father's first, then the mother's (García Lorca).
casado / casada | married | żonaty / zamężna | adj | 💍 | Mi hermano está {casado}. | My brother is married. | Mój brat jest żonaty. | Usually with "estar". Spanish has one root for both: casarse = to get married.
soltero / soltera | single | kawaler / panna; wolny / wolna | adj | 🙋 | Mi prima Laura es {soltera}. | My cousin Laura is single. | Moja kuzynka Laura jest panną. | Like Polish "kawaler / panna", one word per gender.
el primo / la prima | cousin | kuzyn / kuzynka | m | 🧑‍🤝‍🧑 | Mi {primo} vive en Sevilla. | My cousin lives in Seville. | Mój kuzyn mieszka w Sewilli. | Not Polish "prima" (first-rate)!
el bebé | baby | niemowlę; dzidziuś | m | 👶 | El {bebé} duerme mucho. | The baby sleeps a lot. | Niemowlę dużo śpi. | Like English "baby". Stress on the last syllable.
mayor | older; elderly | starszy | adj | 🧓 | Mi hermano {mayor} es médico. | My older brother is a doctor. | Mój starszy brat jest lekarzem. | The polite word for "old" about people: una persona mayor. menor = younger.
joven | young | młody | adj | 🧑 | Mi madre es muy {joven}. | My mother is very young. | Moja mama jest bardzo młoda. | Same for m and f. Plural: jóvenes (the accent appears!). Like "juvenile".
`,
  },
  {
    id: 'u05',
    level: 'A1',
    emoji: '☕',
    title: { en: 'At the café', pl: 'W kawiarni' },
    items: `
el café | coffee; café | kawa; kawiarnia | m | ☕ | Un {café} con leche, por favor. | A white coffee, please. | Poproszę kawę z mlekiem. | café solo = espresso, cortado = with a dash of milk, con leche = a big milky coffee.
el té | tea | herbata | m | 🍵 | ¿Quieres un {té}? | Would you like a tea? | Napijesz się herbaty? | With an accent; without it (te) it means "you" (object).
el agua | water | woda | f | 💧 | El {agua} está muy fría. | The water is very cold. | Woda jest bardzo zimna. | Feminine, but it takes "el" because it starts with a stressed a: el agua fría. Tap water = agua del grifo.
la leche | milk | mleko | f | 🥛 | ¿Tienes {leche} sin lactosa? | Do you have lactose-free milk? | Masz mleko bez laktozy? | Feminine in Spanish, neuter in Polish. ch = Polish cz: [ˈletʃe].
la cerveza | beer | piwo | f | 🍺 | Una {cerveza}, por favor. | A beer, please. | Poproszę piwo. | A small draught beer is "una caña". In Spain z sounds like English th.
el vino | wine | wino | m | 🍷 | ¿{Vino} tinto o blanco? | Red or white wine? | Czerwone czy białe wino? | Red wine is "tinto" (dyed), never "rojo".
el zumo | juice | sok | m | 🧃 | Un {zumo} de naranja, por favor. | An orange juice, please. | Poproszę sok pomarańczowy. | In Latin America: el jugo.
el pan | bread | chleb | m | 🍞 | Compro {pan} todos los días. | I buy bread every day. | Kupuję chleb codziennie. | False friend: "pan" is bread, not a gentleman (señor)!
el bocadillo | sandwich (in a baguette) | kanapka (z bagietki) | m | 🥖 | Quiero un {bocadillo} de jamón. | I'd like a ham sandwich. | Chcę kanapkę z szynką. | The classic Spanish snack. Sliced-bread sandwiches are "sándwiches".
el jamón | ham | szynka | m | 🍖 | El {jamón} ibérico es caro. | Iberian ham is expensive. | Szynka iberyjska jest droga. | j = Polish ch / h: [xaˈmon].
el queso | cheese | ser | m | 🧀 | Me gusta mucho el {queso}. | I really like cheese. | Bardzo lubię ser. | qu = k: [ˈkeso]. Careful: "ser" in Spanish is the verb "to be"!
la tortilla | Spanish omelette | tortilla (omlet z ziemniakami) | f | 🍳 | La {tortilla} de patatas está buenísima. | The potato omelette is delicious. | Tortilla ziemniaczana jest przepyszna. | In Spain, a thick potato omelette. In Mexico, a flat corn bread.
la tapa | tapa (small dish) | przekąska (tapa) | f | 🍢 | Vamos de {tapas} esta noche. | We're going for tapas tonight. | Dziś wieczorem idziemy na tapas. | ir de tapas = hop from bar to bar eating small dishes.
el azúcar | sugar | cukier | m | 🍬 | Un café sin {azúcar}. | A coffee without sugar. | Kawa bez cukru. | From Arabic, like Polish "cukier". z = th in Spain.
la cuenta | bill; account | rachunek; konto | f | 🧾 | La {cuenta}, por favor. | The bill, please. | Poproszę rachunek. | Also a bank account: una cuenta bancaria.
el vaso | glass (for drinking) | szklanka | m | 🥛 | Un {vaso} de agua, por favor. | A glass of water, please. | Poproszę szklankę wody. | Not a vase (un jarrón)! A wine glass is "una copa".
la copa | glass (with a stem); trophy | kieliszek; puchar | f | 🍷 | ¿Tomamos una {copa}? | Shall we have a drink? | Napijemy się czegoś? | tomar una copa = go for a drink, usually alcohol.
caliente | hot (temperature) | gorący | adj | 🔥 | El café está muy {caliente}. | The coffee is very hot. | Kawa jest bardzo gorąca. | For food and drinks. For weather: hace calor.
frío / fría | cold | zimny / zimna | adj | 🧊 | Quiero una cerveza muy {fría}. | I want a very cold beer. | Chcę bardzo zimne piwo. | tengo frío = zimno mi (lit. "I have cold").
me pone… | I'll have… (ordering) | poproszę… | phr | 🙋 | {Me pone} un café, por favor. | I'll have a coffee, please. | Poproszę kawę. | The typical way to order in Spain (lit. "you put me…"). Also: "quería…" (I'd like).
para llevar | to take away | na wynos | phr | 🥡 | Un café {para llevar}, por favor. | A coffee to take away, please. | Kawę na wynos, poproszę. | To have it in: "para tomar aquí".
algo más | anything else; something more | coś jeszcze | phr | ➕ | ¿Quiere {algo más}? | Would you like anything else? | Coś jeszcze? | The waiter's question. Answer: "No, nada más, gracias."
`,
  },
  {
    id: 'u06',
    level: 'A1',
    emoji: '🧩',
    title: { en: 'Little words that glue Spanish together', pl: 'Małe słowa, które sklejają zdania' },
    items: `
y | and | i; a | conj | ➕ | Tengo un perro {y} un gato. | I have a dog and a cat. | Mam psa i kota. | Before i- / hi-, "y" becomes "e": padre e hijo.
o | or | albo; czy | conj | 🔀 | ¿Café {o} té? | Coffee or tea? | Kawa czy herbata? | Before o- / ho-, "o" becomes "u": siete u ocho.
pero | but | ale | conj | ↔️ | Es caro, {pero} es bueno. | It's expensive, but it's good. | Jest drogie, ale dobre. | Careful: pero (but) vs perro (dog) — the rr is rolled!
porque | because | bo; ponieważ | conj | 💡 | Estudio español {porque} me gusta. | I study Spanish because I like it. | Uczę się hiszpańskiego, bo go lubię. | One word = because. Two words with an accent (¿por qué?) = why?
por qué | why | dlaczego | adv | ❓ | ¿{Por qué} no vienes? | Why aren't you coming? | Dlaczego nie przychodzisz? | Literally "for what" — like Polish "czemu", "po co".
que | that; than; which | że; który; niż | conj | 🔗 | Creo {que} sí. | I think so. | Myślę, że tak. | The most common word in Spanish. Never dropped like English "that": dice que viene = mówi, że przyjdzie.
con | with | z | prep | 🤝 | Café {con} leche. | Coffee with milk. | Kawa z mlekiem. | con + mí / ti = conmigo, contigo: ¿Vienes conmigo?
sin | without | bez | prep | 🚫 | Agua {sin} gas, por favor. | Still water, please. | Wodę niegazowaną, poproszę. | sin gas = still, con gas = sparkling.
de | of; from | z; od | prep | 🔗 | Soy {de} Cracovia. | I'm from Krakow. | Jestem z Krakowa. | Often does the job of the Polish genitive: la casa de Ana = dom Ani. de + el = del.
en | in; on; at; by | w; na | prep | 📍 | Vivo {en} España. | I live in Spain. | Mieszkam w Hiszpanii. | In, on and at all at once: en casa, en la mesa, en tren.
a | to; at | do; na; o | prep | ➡️ | Voy {a} Barcelona. | I'm going to Barcelona. | Jadę do Barcelony. | a + el = al: voy al cine. Also time: a las tres = o trzeciej.
para | for; in order to | dla; żeby | prep | 🎯 | Es un regalo {para} ti. | It's a present for you. | To prezent dla ciebie. | para + infinitive = żeby: estudio para aprender.
por | for; by; through; per | przez; za; po | prep | 🔄 | Gracias {por} todo. | Thanks for everything. | Dziękuję za wszystko. | por vs para is a classic puzzle — there's a lesson on it later.
también | also; too | też; także | adv | ➕ | Yo {también} quiero un café. | I want a coffee too. | Ja też chcę kawę. | Stress on the last syllable: [tamˈbjen].
tampoco | neither; not either | też nie | adv | ➖ | Yo {tampoco} lo sé. | I don't know either. | Ja też nie wiem. | The negative of "también": —No me gusta. —A mí tampoco.
mucho / mucha | a lot; much; many | dużo; bardzo | det | 📈 | Tengo {mucho} trabajo. | I have a lot of work. | Mam dużo pracy. | Agrees like an adjective: muchas gracias. As an adverb: me gusta mucho.
poco / poca | little; few; not much | mało; niewiele | det | 📉 | Hoy hay {poca} gente. | There are few people today. | Dziś jest mało ludzi. | un poco = a bit (trochę).
un poco | a little; a bit | trochę | phr | 🤏 | Hablo {un poco} de español. | I speak a little Spanish. | Mówię trochę po hiszpańsku. | un poco de + noun = trochę czegoś.
aquí | here | tu; tutaj | adv | 📍 | Mi casa está {aquí} cerca. | My house is near here. | Mój dom jest tu niedaleko. | Also "acá" in Latin America.
allí | there | tam | adv | 👉 | El banco está {allí}. | The bank is over there. | Bank jest tam. | Also "allá" (further away, vaguer).
ahora | now | teraz | adv | ⏰ | {Ahora} no puedo. | I can't right now. | Teraz nie mogę. | ahora mismo = right now (w tej chwili).
siempre | always | zawsze | adv | ♾️ | {Siempre} llega tarde. | He's always late. | Zawsze się spóźnia. | Like "sempre" in music.
nunca | never | nigdy | adv | 🚫 | {Nunca} bebo café. | I never drink coffee. | Nigdy nie piję kawy. | Before the verb: nunca bebo. After it, with "no": no bebo nunca — a double negative, like Polish "nigdy nie"!
`,
  },
  {
    id: 'u07',
    level: 'A1',
    emoji: '✨',
    title: { en: 'Magic words', pl: 'Magiczne słówka' },
    items: `
todo / toda | all; everything | wszystko; cały | det | 💯 | {Todo} está bien. | Everything is fine. | Wszystko w porządku. | todo el día = cały dzień; todos los días = every day; todo el mundo = everyone.
nada | nothing | nic | pron | 🕳️ | No veo {nada}. | I can't see anything. | Nic nie widzę. | No… nada is a double negative — exactly like Polish "nic nie"!
algo | something | coś | pron | 🎁 | ¿Quieres tomar {algo}? | Would you like something to drink? | Napijesz się czegoś? | ¿algo más? = coś jeszcze?
alguien | someone | ktoś | pron | 👤 | ¿Hay {alguien} en casa? | Is anyone home? | Jest ktoś w domu? | Like "algo", but for people.
nadie | nobody | nikt | pron | 🚷 | No hay {nadie}. | There's nobody here. | Nikogo nie ma. | No… nadie = nikt nie, a Polish-style double negative.
quizás | maybe; perhaps | może | adv | 🤷 | {Quizás} vamos mañana. | Maybe we'll go tomorrow. | Może pójdziemy jutro. | Also "quizá" and "tal vez". In everyday speech: "a lo mejor".
de verdad | really; truly | naprawdę | phr | ❗ | ¿Lo dices {de verdad}? | Do you really mean it? | Mówisz serio? | la verdad = the truth. "¿Verdad?" at the end of a sentence = "prawda?"
juntos / juntas | together | razem | adv | 🤝 | Vivimos {juntos} en Madrid. | We live together in Madrid. | Mieszkamy razem w Madrycie. | Agrees like an adjective: juntas for women.
entonces | so; then | więc; to; wtedy | adv | ➡️ | {Entonces}, ¿vamos al cine? | So, shall we go to the cinema? | To co, idziemy do kina? | A very common filler, like Polish "no to…". Also "pues".
claro | of course; clear | jasne; oczywiście | int | ✔️ | ¡{Claro} que sí! | Of course! | Jasne, że tak! | Like Polish "jasne!" — literally "clear". As an adjective: un color claro = jasny kolor.
esto | this (thing) | to | pron | 👉 | ¿Qué es {esto}? | What's this? | Co to jest? | Neuter, for things you don't name. eso = that.
eso | that (thing) | to | pron | 👉 | {Eso} es verdad. | That's true. | To prawda. | ¡Eso es! = That's it! (No właśnie!)
otro / otra | another; other | inny; jeszcze jeden | det | 🔁 | Quiero {otra} cerveza, por favor. | I'd like another beer, please. | Poproszę jeszcze jedno piwo. | Never "un otro": otro café = jeszcze jedna kawa / inna kawa.
mismo / misma | same; -self | ten sam; sam | adj | 🟰 | Tenemos el {mismo} coche. | We have the same car. | Mamy ten sam samochód. | yo mismo / misma = ja sam / sama; ahora mismo = right now.
hay que | you have to; one must | trzeba | phr | ☝️ | {Hay que} estudiar más. | We have to study more. | Trzeba się więcej uczyć. | An exact twin of Polish "trzeba": impersonal + infinitive!
tener que | to have to | musieć | phr | 📌 | {Tengo que} trabajar mañana. | I have to work tomorrow. | Jutro muszę pracować. | tener que + infinitive = musieć.
casi | almost | prawie | adv | 🔜 | Son {casi} las diez. | It's almost ten. | Jest prawie dziesiąta. | casi nunca = hardly ever.
ya | already; now | już | adv | ✅ | {Ya} estoy aquí. | I'm here now. | Już jestem. | Like Polish "już": ya está = już (gotowe). ya no = już nie.
todavía | still; yet | jeszcze; wciąż | adv | ⏳ | {Todavía} no lo sé. | I don't know yet. | Jeszcze nie wiem. | todavía no = jeszcze nie. Also "aún".
solo | only; alone | tylko; sam | adv | ☝️ | {Solo} quiero un café. | I only want a coffee. | Chcę tylko kawę. | As an adjective: estoy solo / sola = jestem sam / sama. café solo = black coffee.
`,
  },
  {
    id: 'u08',
    level: 'A1',
    emoji: '🔢',
    title: { en: 'Numbers', pl: 'Liczby' },
    items: `
uno / una | one | jeden / jedna | num | 1️⃣ | Tengo {una} hermana y dos hermanos. | I have one sister and two brothers. | Mam jedną siostrę i dwóch braci. | Before a masculine noun: un — un café, veintiún años.
dos | two | dwa | num | 2️⃣ | {Dos} cafés, por favor. | Two coffees, please. | Poproszę dwie kawy. | Same for m and f.
tres | three | trzy | num | 3️⃣ | Tengo {tres} gatos en casa. | I have three cats at home. | Mam w domu trzy koty. | Like Polish "trzy" — the same Indo-European root!
cuatro | four | cztery | num | 4️⃣ | Somos {cuatro} en mi familia. | There are four of us in my family. | W mojej rodzinie jest nas czworo. | Same Latin root as "quarter". ua = Polish "ła": [ˈkwatɾo].
cinco | five | pięć | num | 5️⃣ | Son las {cinco} de la tarde. | It's five in the afternoon. | Jest piąta po południu. | In Spain the c before i sounds like th: [ˈθiŋko].
seis | six | sześć | num | 6️⃣ | La clase empieza a las {seis}. | The class starts at six. | Zajęcia zaczynają się o szóstej. | ei = Polish "ej": [sejs].
siete | seven | siedem | num | 7️⃣ | La semana tiene {siete} días. | A week has seven days. | Tydzień ma siedem dni. | Sounds a lot like Polish "siedem".
ocho | eight | osiem | num | 8️⃣ | Trabajo {ocho} horas al día. | I work eight hours a day. | Pracuję osiem godzin dziennie. | ch = Polish cz: [ˈotʃo].
nueve | nine | dziewięć | num | 9️⃣ | El tren sale a las {nueve}. | The train leaves at nine. | Pociąg odjeżdża o dziewiątej. | Don't mix up nueve (9) and nuevo / nueva (new).
diez | ten | dziesięć | num | 🔟 | Cuesta {diez} euros. | It costs ten euros. | Kosztuje dziesięć euro. | z = th in Spain: [djeθ].
once | eleven | jedenaście | num | 🕚 | Mi hijo tiene {once} años. | My son is eleven. | Mój syn ma jedenaście lat. | Not English "once"! 11–15: once, doce, trece, catorce, quince.
doce | twelve | dwanaście | num | 🕛 | Un año tiene {doce} meses. | A year has twelve months. | Rok ma dwanaście miesięcy. | Like "dozen".
quince | fifteen | piętnaście | num | 🕒 | Te espero {quince} minutos. | I'll wait for you fifteen minutes. | Poczekam na ciebie piętnaście minut. | quince días = two weeks.
veinte | twenty | dwadzieścia | num | 🔢 | Tengo {veinte} euros. | I have twenty euros. | Mam dwadzieścia euro. | 16–29 are one word: dieciséis, veintiuno, veintidós…
treinta | thirty | trzydzieści | num | 🔢 | Mi novio tiene {treinta} años. | My boyfriend is thirty. | Mój chłopak ma trzydzieści lat. | From 31, with "y": treinta y uno, treinta y dos…
cien / ciento | a hundred | sto | num | 💯 | Hay {cien} personas en la sala. | There are a hundred people in the room. | Na sali jest sto osób. | Exactly 100 = cien; 101–199 = ciento uno, ciento dos…
mil | a thousand | tysiąc | num | 🔢 | Cuesta {mil} euros. | It costs a thousand euros. | Kosztuje tysiąc euro. | Never "un mil". 2000 = dos mil.
el número | number | numer; liczba | m | #️⃣ | ¿Cuál es tu {número} de teléfono? | What's your phone number? | Jaki jest twój numer telefonu? | Stress on the first syllable: [ˈnumeɾo].
primero / primera | first | pierwszy / pierwsza | adj | 🥇 | Es mi {primera} vez en España. | It's my first time in Spain. | To mój pierwszy raz w Hiszpanii. | Before a masculine noun: primer — el primer día.
segundo / segunda | second | drugi / druga | adj | 🥈 | Vivo en el {segundo} piso. | I live on the second floor. | Mieszkam na drugim piętrze. | Also a noun: un segundo = a second.
cuánto / cuánta | how much; how many | ile | adv | 💶 | ¿{Cuánto} cuesta este libro? | How much does this book cost? | Ile kosztuje ta książka? | Agrees: ¿cuántos años tienes? = ile masz lat?
`,
  },
  {
    id: 'u09',
    level: 'A1',
    emoji: '📅',
    title: { en: 'Time & days', pl: 'Czas i dni tygodnia' },
    items: `
el día | day | dzień | m | ☀️ | Hace un {día} precioso. | It's a beautiful day. | Jest piękny dzień. | Masculine despite the -a: el día. buenos días = dzień dobry.
la semana | week | tydzień | f | 🗓️ | Nos vemos la próxima {semana}. | See you next week. | Do zobaczenia w przyszłym tygodniu. | el fin de semana = weekend.
el mes | month | miesiąc | m | 📆 | Voy a España el {mes} que viene. | I'm going to Spain next month. | W przyszłym miesiącu jadę do Hiszpanii. | el mes que viene = next month (lit. "the month that comes").
el año | year | rok | m | 🎆 | ¡Feliz {año} nuevo! | Happy New Year! | Szczęśliwego Nowego Roku! | ñ = ń: [ˈaɲo]. Never drop the tilde — without it, the word means something rude!
hoy | today | dzisiaj | adv | 📅 | {Hoy} es lunes. | Today is Monday. | Dzisiaj jest poniedziałek. | h silent, oy = Polish "oj": [oj].
mañana | tomorrow; morning | jutro; rano | adv | 🌅 | {Mañana} tengo un examen. | Tomorrow I have an exam. | Jutro mam egzamin. | Two meanings: mañana = jutro; la mañana = poranek. mañana por la mañana = jutro rano.
ayer | yesterday | wczoraj | adv | ⏮️ | {Ayer} fui al cine. | Yesterday I went to the cinema. | Wczoraj poszłam do kina. | anteayer = the day before yesterday (przedwczoraj).
la tarde | afternoon; evening | popołudnie; wieczór | f | 🌇 | Te llamo por la {tarde}. | I'll call you in the afternoon. | Zadzwonię do ciebie po południu. | Spanish afternoons last until dinner, around 9 pm!
la noche | night; evening | noc; wieczór | f | 🌙 | Salimos esta {noche}. | We're going out tonight. | Wychodzimy dziś wieczorem. | esta noche = tonight. Spaniards have dinner at 9–10 pm!
la hora | hour; time | godzina | f | 🕐 | ¿Qué {hora} es? | What time is it? | Która godzina? | h silent: [ˈoɾa]. Answer: "Son las tres."
el minuto | minute | minuta | m | ⏱️ | Espera un {minuto}. | Wait a minute. | Poczekaj minutę. | Masculine, unlike Polish "minuta".
el lunes | Monday | poniedziałek | m | 📅 | Empezamos el {lunes}. | We start on Monday. | Zaczynamy w poniedziałek. | Days are lowercase and take "el": el lunes = w poniedziałek; los lunes = w poniedziałki.
el martes | Tuesday | wtorek | m | 📅 | El {martes} tengo clase. | On Tuesday I have class. | We wtorek mam zajęcia. | The day of Mars. In Spain, Tuesday the 13th is the unlucky day.
el miércoles | Wednesday | środa | m | 📅 | Nos vemos el {miércoles}. | See you on Wednesday. | Do zobaczenia w środę. | The day of Mercury.
el jueves | Thursday | czwartek | m | 📅 | El {jueves} vamos al cine. | On Thursday we're going to the cinema. | W czwartek idziemy do kina. | The day of Jupiter (Jove).
el viernes | Friday | piątek | m | 🎉 | ¡Por fin es {viernes}! | It's Friday at last! | Nareszcie piątek! | The day of Venus.
el sábado | Saturday | sobota | m | 🛍️ | El {sábado} no trabajo. | I don't work on Saturday. | W sobotę nie pracuję. | Same root as Polish "sobota" (the Sabbath)!
el domingo | Sunday | niedziela | m | ⛪ | El {domingo} comemos con mis padres. | On Sunday we have lunch with my parents. | W niedzielę jemy obiad z rodzicami. | The Lord's day (Latin dominus).
pronto | soon; early | wkrótce; niedługo; wcześnie | adv | ⏳ | Vuelvo muy {pronto}. | I'll be back very soon. | Wrócę bardzo niedługo. | ¡Hasta pronto! = See you soon! In Spain also "early".
tarde | late | późno | adv | 🐢 | Es muy {tarde}. | It's very late. | Jest bardzo późno. | llegar tarde = spóźnić się.
temprano | early | wcześnie | adv | 🐓 | Me levanto muy {temprano}. | I get up very early. | Wstaję bardzo wcześnie. | Like "temporal" (from Latin tempus, time).
el fin de semana | weekend | weekend | m | 🏖️ | ¿Qué haces el {fin de semana}? | What are you doing at the weekend? | Co robisz w weekend? | Literally "end of week".
`,
  },
  {
    id: 'u10',
    level: 'A1',
    emoji: '🎁',
    title: { en: 'Free words: cognates', pl: 'Słowa za darmo: wyrazy podobne' },
    items: `
la información | information | informacja | f | ℹ️ | Necesito más {información}. | I need more information. | Potrzebuję więcej informacji. | -ción = Polish -cja: nación, estación, situación. Always feminine.
la estación | station; season | dworzec; stacja; pora roku | f | 🚉 | La {estación} está cerca. | The station is close. | Dworzec jest blisko. | Also a season: las cuatro estaciones.
la situación | situation | sytuacja | f | 🧩 | La {situación} es difícil. | The situation is difficult. | Sytuacja jest trudna. | -ción = -cja.
la universidad | university | uniwersytet | f | 🎓 | Estudio en la {universidad}. | I study at university. | Studiuję na uniwersytecie. | -dad = -ść / -tet: ciudad, verdad, universidad. Always feminine.
la ciudad | city; town | miasto | f | 🏙️ | Madrid es una {ciudad} enorme. | Madrid is a huge city. | Madryt to ogromne miasto. | Related to "citizen" and Polish "cywilizacja".
la música | music | muzyka | f | 🎵 | Me gusta la {música} latina. | I like Latin music. | Lubię muzykę latynoską. | -ica = -yka: música, política, física.
la política | politics; policy | polityka | f | 🏛️ | No hablo de {política}. | I don't talk about politics. | Nie rozmawiam o polityce. | el político = politician.
el problema | problem | problem | m | ⚠️ | No hay {problema}. | No problem. | Nie ma problemu. | Masculine despite -a (Greek words in -ma): el problema, el tema, el sistema, el programa.
el tema | topic; subject | temat | m | 💬 | Es un {tema} interesante. | It's an interesting topic. | To ciekawy temat. | Masculine, like el problema.
el sistema | system | system | m | ⚙️ | El {sistema} no funciona. | The system doesn't work. | System nie działa. | Masculine, like el problema.
el programa | programme; program | program | m | 📺 | Es mi {programa} favorito. | It's my favourite programme. | To mój ulubiony program. | Masculine, like el problema.
interesante | interesting | interesujący; ciekawy | adj | 🤔 | El libro es muy {interesante}. | The book is very interesting. | Książka jest bardzo ciekawa. | Same for m and f.
importante | important | ważny | adj | ❗ | Es muy {importante} para mí. | It's very important to me. | To dla mnie bardzo ważne. | Same for m and f.
posible | possible | możliwy | adj | ✔️ | No es {posible}. | It's not possible. | To niemożliwe. | imposible = impossible.
normal | normal | normalny | adj | 🙂 | Es {normal}, no pasa nada. | It's normal, don't worry. | To normalne, nic się nie dzieje. | Same for m and f.
el hotel | hotel | hotel | m | 🏨 | El {hotel} está en el centro. | The hotel is in the centre. | Hotel jest w centrum. | Silent h: [oˈtel].
el restaurante | restaurant | restauracja | m | 🍴 | Vamos a un {restaurante} italiano. | Let's go to an Italian restaurant. | Chodźmy do włoskiej restauracji. | Masculine, unlike Polish "restauracja".
el teléfono | telephone | telefon | m | ☎️ | ¿Dónde está mi {teléfono}? | Where's my phone? | Gdzie jest mój telefon? | A mobile phone is "el móvil" in Spain, "el celular" in Latin America.
el chocolate | chocolate | czekolada | m | 🍫 | Una taza de {chocolate} caliente. | A cup of hot chocolate. | Filiżanka gorącej czekolady. | Spanish brought the word from Nahuatl (xocolatl) to Europe — and on to Polish. Masculine in Spanish!
el museo | museum | muzeum | m | 🏛️ | El {museo} del Prado es famoso. | The Prado Museum is famous. | Muzeum Prado jest słynne. | Stress: mu-SE-o.
la fiesta | party; holiday | impreza; święto | f | 🎉 | Hay una {fiesta} en mi casa. | There's a party at my place. | U mnie jest impreza. | Polish knows "fiesta" too. Also a public holiday: mañana es fiesta.
la siesta | nap; siesta | drzemka; sjesta | f | 😴 | Mi abuelo duerme la {siesta}. | My grandad has a siesta. | Mój dziadek ucina sobie sjestę. | From Latin "sexta (hora)" — the sixth hour, noon.
la idea | idea | pomysł; idea | f | 💡 | ¡Qué buena {idea}! | What a good idea! | Świetny pomysł! | Stress: i-DE-a.
`,
  },
  {
    id: 'u11',
    level: 'A1',
    emoji: '🏙️',
    title: { en: 'In town', pl: 'W mieście' },
    items: `
la calle | street | ulica | f | 🛣️ | Vivo en esta {calle}. | I live on this street. | Mieszkam na tej ulicy. | ll = j: [ˈkaʝe].
la plaza | square | plac; rynek | f | ⛲ | Nos vemos en la {plaza}. | Let's meet in the square. | Spotkajmy się na placu. | Every Spanish town has a Plaza Mayor (main square), like a Polish "rynek".
el banco | bank; bench | bank; ławka | m | 🏦 | El {banco} está al lado del hotel. | The bank is next to the hotel. | Bank jest obok hotelu. | Also a park bench.
la tienda | shop | sklep | f | 🏪 | La {tienda} está abierta. | The shop is open. | Sklep jest otwarty. | Also a tent.
el supermercado | supermarket | supermarket | m | 🛒 | Voy al {supermercado}. | I'm going to the supermarket. | Idę do supermarketu. | el mercado = market (targ).
el mercado | market | targ; rynek | m | 🧺 | Compro fruta en el {mercado}. | I buy fruit at the market. | Kupuję owoce na targu. | Like "market".
la farmacia | pharmacy | apteka | f | 💊 | ¿Hay una {farmacia} por aquí? | Is there a pharmacy around here? | Czy jest tu gdzieś apteka? | Look for the green cross. Polish "farmacja" is related.
el hospital | hospital | szpital | m | 🏥 | Mi madre trabaja en el {hospital}. | My mother works at the hospital. | Moja mama pracuje w szpitalu. | Silent h: [ospiˈtal].
la iglesia | church | kościół | f | ⛪ | La {iglesia} es muy antigua. | The church is very old. | Kościół jest bardzo stary. | Same root as "ecclesiastical".
el parque | park | park | m | 🌳 | Paseamos por el {parque}. | We walk in the park. | Spacerujemy po parku. | qu = k.
el autobús | bus | autobus | m | 🚌 | Voy al trabajo en {autobús}. | I go to work by bus. | Jeżdżę do pracy autobusem. | "en autobús" = by bus — where Polish uses the instrumental "autobusem".
el metro | underground; metro; metre | metro; metr | m | 🚇 | Cojo el {metro} todos los días. | I take the metro every day. | Codziennie jeżdżę metrem. | coger = to take (in Spain). Also a metre.
el coche | car | samochód | m | 🚗 | Mi {coche} es rojo. | My car is red. | Mój samochód jest czerwony. | In Latin America: el carro or el auto.
el tren | train | pociąg | m | 🚆 | El {tren} sale a las ocho. | The train leaves at eight. | Pociąg odjeżdża o ósmej. | Like English "train".
cerca (de) | near; close (to) | blisko | adv | 📍 | Vivo {cerca} del centro. | I live near the centre. | Mieszkam blisko centrum. | cerca de + place. de + el = del.
lejos (de) | far (from) | daleko | adv | 🔭 | La playa está muy {lejos}. | The beach is very far. | Plaża jest bardzo daleko. | j = ch: [ˈlexos].
a la derecha | on the right; to the right | po prawej; w prawo | phr | ➡️ | El baño está {a la derecha}. | The toilet is on the right. | Łazienka jest po prawej. | Careful: "derecho" = straight on in Latin America.
a la izquierda | on the left; to the left | po lewej; w lewo | phr | ⬅️ | Gire {a la izquierda}, por favor. | Turn left, please. | Proszę skręcić w lewo. | izquierda comes from Basque!
todo recto | straight on | prosto | phr | ⬆️ | Siga {todo recto}. | Go straight on. | Proszę iść prosto. | Like "direct" / "rectangle".
la esquina | corner | róg | f | 📐 | El bar está en la {esquina}. | The bar is on the corner. | Bar jest na rogu. | qu = k: [esˈkina].
el centro | centre; city centre | centrum | m | 🎯 | ¿Vamos al {centro} esta tarde? | Shall we go into town this afternoon? | Pojedziemy dziś po południu do centrum? | Like "centre".
el baño | bathroom; toilet | łazienka; toaleta | m | 🚻 | Perdone, ¿dónde está el {baño}? | Excuse me, where's the toilet? | Przepraszam, gdzie jest toaleta? | In public places: "los aseos" or "los servicios".
`,
  },
  {
    id: 'u12',
    level: 'A1',
    emoji: '🎨',
    title: { en: 'Describing things', pl: 'Opisywanie' },
    items: `
grande | big; large; great | duży; wielki | adj | 🐘 | Mi casa es muy {grande}. | My house is very big. | Mój dom jest bardzo duży. | Same for m and f. Before a singular noun it becomes "gran" = great: un gran hombre.
pequeño / pequeña | small | mały / mała | adj | 🐭 | Tengo un perro {pequeño}. | I have a small dog. | Mam małego psa. | ñ = ń: [peˈkeɲo].
bueno / buena | good | dobry / dobra | adj | 👍 | Es una {buena} idea. | It's a good idea. | To dobry pomysł. | Before a masculine noun: buen — un buen día.
malo / mala | bad | zły / zła | adj | 👎 | Es una {mala} noticia. | It's bad news. | To zła wiadomość. | Before a masculine noun: mal — un mal día.
bonito / bonita | pretty; nice | ładny / ładna | adj | 🌸 | ¡Qué vestido tan {bonito}! | What a pretty dress! | Jaka ładna sukienka! | In Latin America "lindo" is more common.
guapo / guapa | good-looking | przystojny / ładna | adj | 😍 | Tu hermano es muy {guapo}. | Your brother is very handsome. | Twój brat jest bardzo przystojny. | For people. In Spain "¡guapa!" is also a friendly way to address a woman.
feo / fea | ugly | brzydki / brzydka | adj | 👹 | Este edificio es muy {feo}. | This building is very ugly. | Ten budynek jest bardzo brzydki. | The opposite of bonito and guapo.
nuevo / nueva | new | nowy / nowa | adj | 🆕 | Tengo un móvil {nuevo}. | I have a new phone. | Mam nowy telefon. | Related to Polish "nowy" — the same ancient root!
viejo / vieja | old | stary / stara | adj | 👴 | Es un coche muy {viejo}. | It's a very old car. | To bardzo stary samochód. | For people, "mayor" is more polite.
antiguo / antigua | old; ancient; former | dawny; zabytkowy | adj | 🏺 | Es un edificio {antiguo}. | It's an old building. | To zabytkowy budynek. | Like "antique". mi antiguo jefe = my former boss.
caro / cara | expensive | drogi / droga | adj | 💸 | Madrid es una ciudad {cara}. | Madrid is an expensive city. | Madryt to drogie miasto. | Watch out: "la cara" is also the face.
barato / barata | cheap | tani / tania | adj | 🏷️ | Este bar es muy {barato}. | This bar is very cheap. | Ten bar jest bardzo tani. | The opposite of caro.
alto / alta | tall; high | wysoki / wysoka | adj | 🦒 | Mi novio es muy {alto}. | My boyfriend is very tall. | Mój chłopak jest bardzo wysoki. | Like "altitude". ¡Alto! = Stop!
bajo / baja | short; low | niski / niska | adj | 📏 | Soy un poco {baja}. | I'm a bit short. | Jestem trochę niska. | Also "under": bajo la mesa.
largo / larga | long | długi / długa | adj | 📏 | Es un viaje muy {largo}. | It's a very long journey. | To bardzo długa podróż. | False friend: largo = long, not large (grande)!
corto / corta | short (length) | krótki / krótka | adj | ✂️ | Tengo el pelo {corto}. | I have short hair. | Mam krótkie włosy. | For height, "bajo".
fácil | easy | łatwy | adj | 😌 | Este ejercicio es {fácil}. | This exercise is easy. | To ćwiczenie jest łatwe. | Like "facile". Same for m and f.
difícil | difficult | trudny | adj | 😓 | La gramática es un poco {difícil}. | The grammar is a bit difficult. | Gramatyka jest trochę trudna. | Same for m and f.
rápido / rápida | fast; quick | szybki / szybka | adj | ⚡ | El tren es muy {rápido}. | The train is very fast. | Pociąg jest bardzo szybki. | Also an adverb: ¡rápido! = szybko!
lento / lenta | slow | wolny / wolna | adj | 🐢 | Este ordenador es muy {lento}. | This computer is very slow. | Ten komputer jest bardzo wolny. | Like "lento" in music. Slowly = despacio.
limpio / limpia | clean | czysty / czysta | adj | ✨ | La habitación está {limpia}. | The room is clean. | Pokój jest czysty. | limpiar = to clean.
sucio / sucia | dirty | brudny / brudna | adj | 🧽 | Tus zapatos están {sucios}. | Your shoes are dirty. | Twoje buty są brudne. | The opposite of limpio.
`,
  },
  {
    id: 'u13',
    level: 'A1',
    emoji: '💬',
    title: { en: 'Phrases for real conversations', pl: 'Zwroty do prawdziwych rozmów' },
    items: `
¿cómo estás? | how are you? | jak się masz? | phr | 🙂 | Hola, Marta, ¿{cómo estás}? | Hi, Marta, how are you? | Cześć, Marto, jak się masz? | Polite: ¿cómo está (usted)?
¿cómo? | how?; pardon? | jak?; słucham? | adv | ❓ | ¿{Cómo} se escribe? | How do you spell it? | Jak to się pisze? | "¿Cómo?" is also "Słucham?" when you didn't hear. ("¿Qué?" can sound rude.)
no entiendo | I don't understand | nie rozumiem | phr | 🤷 | Lo siento, {no entiendo}. | Sorry, I don't understand. | Przepraszam, nie rozumiem. | From entender (e → ie).
más despacio | more slowly | wolniej | phr | 🐢 | ¿Puede hablar {más despacio}? | Can you speak more slowly? | Może pan mówić wolniej? | despacio = slowly. Your most useful sentence!
lo siento | I'm sorry | przykro mi; przepraszam | phr | 😔 | {Lo siento} mucho. | I'm very sorry. | Bardzo mi przykro. | Literally "I feel it". For small things "perdón" is enough.
no pasa nada | no problem; don't worry | nic nie szkodzi; nie ma sprawy | phr | 😌 | Tranquila, {no pasa nada}. | Relax, it's fine. | Spokojnie, nic się nie stało. | Literally "nothing happens" — the Spanish attitude in three words.
¿de dónde eres? | where are you from? | skąd jesteś? | phr | 🌍 | Hola, ¿{de dónde eres}? | Hi, where are you from? | Cześć, skąd jesteś? | Answer: Soy de Polonia. Polite: ¿de dónde es usted?
¿cuántos años tienes? | how old are you? | ile masz lat? | phr | 🎂 | Perdona, ¿{cuántos años tienes}? | Sorry, how old are you? | Przepraszam, ile masz lat? | Literally "how many years do you have" — the same as Polish!
me gusta | I like (it) | lubię; podoba mi się | phr | 👍 | {Me gusta} mucho esta canción. | I really like this song. | Bardzo podoba mi się ta piosenka. | With a plural: me gustan los gatos.
me encanta | I love (it) | uwielbiam | phr | 😍 | {Me encanta} la comida española. | I love Spanish food. | Uwielbiam hiszpańską kuchnię. | Works like "gustar", only stronger: me encantan las playas.
¿qué significa…? | what does … mean? | co znaczy…? | phr | 📖 | ¿{Qué significa} «guay»? | What does "guay" mean? | Co znaczy „guay”? | Very useful in class. Also: ¿qué quiere decir…?
¿cómo se dice…? | how do you say…? | jak się mówi…? | phr | 💬 | ¿{Cómo se dice} «kot» en español? | How do you say "kot" in Spanish? | Jak się mówi „kot” po hiszpańsku? | se dice = mówi się, the same impersonal "się" as Polish.
¿puedes repetir? | can you repeat that? | możesz powtórzyć? | phr | 🔁 | Perdona, ¿{puedes repetir}? | Sorry, can you say that again? | Przepraszam, możesz powtórzyć? | Polite: ¿puede repetir?
tengo hambre | I'm hungry | jestem głodna | phr | 🍽️ | {Tengo hambre}, ¿comemos? | I'm hungry, shall we eat? | Jestem głodna, zjemy coś? | Literally "I have hunger". Also: tengo sed (thirst), tengo frío, tengo sueño (sleepiness).
tengo sed | I'm thirsty | chce mi się pić | phr | 🥤 | {Tengo sed}, quiero agua. | I'm thirsty, I want water. | Chce mi się pić, chcę wody. | Literally "I have thirst".
estoy cansado / estoy cansada | I'm tired | jestem zmęczony / zmęczona | phr | 😩 | Hoy {estoy cansada}. | I'm tired today. | Dziś jestem zmęczona. | With "estar", because it's a state. A man says "cansado".
¡qué bien! | great!; how nice! | super!; jak fajnie! | int | 🥳 | ¡{Qué bien}, nos vemos mañana! | Great, see you tomorrow! | Super, do zobaczenia jutro! | ¡Qué + adjective! = Jaki…!: ¡qué bonito!, ¡qué raro!
¡qué pena! | what a shame! | jaka szkoda! | int | 😢 | ¡{Qué pena}, no puedo ir! | What a shame, I can't go! | Jaka szkoda, nie mogę pójść! | Also "¡qué lástima!". la pena = sorrow.
vamos | let's go; come on | chodźmy; dalej | int | 🏃 | ¡{Vamos}, que es tarde! | Come on, it's late! | Chodźmy, jest późno! | From "ir": vamos = we go / let's go. ¡Vamos a ver! = zobaczmy.
¿en serio? | really?; seriously? | serio?; naprawdę? | phr | 😮 | ¿{En serio}? ¡No lo sabía! | Really? I didn't know! | Serio? Nie wiedziałam! | Like Polish "serio?"
bienvenido / bienvenida | welcome | witaj; witamy | int | 🤗 | ¡{Bienvenida} a España! | Welcome to Spain! | Witaj w Hiszpanii! | Agrees: bienvenidos to a group.
`,
  },
  {
    id: 'u14',
    level: 'A1',
    emoji: '⏰',
    title: { en: 'My day', pl: 'Mój dzień' },
    items: `
levantarse | to get up | wstawać | v | 🛏️ | Me {levanto} a las siete. | I get up at seven. | Wstaję o siódmej. | A "się" verb: me levanto, te levantas, se levanta…
despertarse | to wake up | budzić się | v | ⏰ | Me {despierto} sin despertador. | I wake up without an alarm clock. | Budzę się bez budzika. | despertar = budzić; despertarse = budzić się — exactly like Polish!
ducharse | to have a shower | brać prysznic | v | 🚿 | Me {ducho} por la mañana. | I shower in the morning. | Biorę prysznic rano. | la ducha = the shower.
vestirse | to get dressed | ubierać się | v | 👕 | Me {visto} muy rápido. | I get dressed very quickly. | Ubieram się bardzo szybko. | e → i: me visto, te vistes. el vestido = dress.
desayunar | to have breakfast | jeść śniadanie | v | 🥐 | {Desayuno} café con tostadas. | I have coffee and toast for breakfast. | Na śniadanie piję kawę i jem tosty. | One verb = "eat breakfast": des + ayuno, breaking the fast.
el desayuno | breakfast | śniadanie | m | 🍳 | El {desayuno} está listo. | Breakfast is ready. | Śniadanie gotowe. | A Spanish breakfast is small: coffee and toast with tomato.
la comida | lunch; food; meal | obiad; jedzenie | f | 🍲 | La {comida} es a las dos. | Lunch is at two. | Obiad jest o drugiej. | In Spain, the main meal at 2–3 pm, like Polish "obiad". Also "food" in general.
la cena | dinner; supper | kolacja | f | 🍽️ | La {cena} es a las nueve. | Dinner is at nine. | Kolacja jest o dziewiątej. | False friend: la cena ≠ Polish "cena" (price = el precio)!
cenar | to have dinner | jeść kolację | v | 🌙 | Hoy {cenamos} en casa. | Tonight we're having dinner at home. | Dziś jemy kolację w domu. | One verb, like desayunar.
salir | to go out; to leave | wychodzić; wyjeżdżać | v | 🚪 | {Salgo} de casa a las ocho. | I leave home at eight. | Wychodzę z domu o ósmej. | salgo, sales, sale… la salida = exit.
volver | to come back; to return | wracać | v | 🔙 | {Vuelvo} a casa a las seis. | I come home at six. | Wracam do domu o szóstej. | o → ue: vuelvo, vuelves. volver a + infinitive = to do again.
llegar | to arrive | przyjeżdżać; przychodzić; docierać | v | 🏁 | El tren {llega} a las diez. | The train arrives at ten. | Pociąg przyjeżdża o dziesiątej. | llegar tarde = spóźnić się.
dormir | to sleep | spać | v | 😴 | {Duermo} ocho horas. | I sleep eight hours. | Śpię osiem godzin. | o → ue: duermo. dormirse = to fall asleep (zasnąć).
acostarse | to go to bed | kłaść się spać | v | 🛌 | Me {acuesto} a las once. | I go to bed at eleven. | Kładę się spać o jedenastej. | o → ue: me acuesto.
estudiar | to study; to learn | uczyć się; studiować | v | 📚 | {Estudio} español por la noche. | I study Spanish in the evening. | Uczę się hiszpańskiego wieczorem. | Like Polish "studiować", but used for any learning.
leer | to read | czytać | v | 📖 | Me gusta {leer} en la cama. | I like reading in bed. | Lubię czytać w łóżku. | Two e's, both pronounced: [leˈeɾ].
escribir | to write | pisać | v | ✍️ | {Escribo} un mensaje a mi madre. | I'm writing a message to my mum. | Piszę wiadomość do mamy. | Like "script", "scribe".
escuchar | to listen (to) | słuchać | v | 🎧 | {Escucho} música en el metro. | I listen to music on the metro. | Słucham muzyki w metrze. | No preposition: escuchar música = słuchać muzyki.
cocinar | to cook | gotować | v | 🧑‍🍳 | Mi novio {cocina} muy bien. | My boyfriend cooks very well. | Mój chłopak świetnie gotuje. | la cocina = kitchen and cooking — the same double meaning as Polish "kuchnia"!
por la mañana | in the morning | rano | phr | 🌅 | Trabajo {por la mañana}. | I work in the morning. | Pracuję rano. | Also por la tarde, por la noche. But: a las ocho de la mañana.
normalmente | usually | zwykle; normalnie | adv | 📊 | {Normalmente} como en casa. | I usually have lunch at home. | Zwykle jem obiad w domu. | -mente = -ly: rápidamente, realmente.
a veces | sometimes | czasami | adv | 🔄 | {A veces} voy al gimnasio. | Sometimes I go to the gym. | Czasami chodzę na siłownię. | la vez = time (raz): una vez, dos veces.
cada día | every day | codziennie; każdego dnia | phr | 📅 | Leo el periódico {cada día}. | I read the newspaper every day. | Codziennie czytam gazetę. | Also "todos los días".
`,
  },
  {
    id: 'u15',
    level: 'A1',
    emoji: '🏠',
    title: { en: 'At home', pl: 'W domu' },
    items: `
la casa | house; home | dom | f | 🏠 | Mi {casa} tiene un jardín. | My house has a garden. | Mój dom ma ogród. | en casa = w domu; a casa = do domu (no article!).
el piso | flat; floor | mieszkanie; piętro | m | 🏢 | Busco un {piso} en el centro. | I'm looking for a flat in the centre. | Szukam mieszkania w centrum. | Also a floor: el tercer piso. In Latin America a flat is "el departamento" or "el apartamento".
la habitación | room; bedroom | pokój; sypialnia | f | 🛏️ | Mi {habitación} es pequeña. | My room is small. | Mój pokój jest mały. | Silent h. A bedroom is also "el dormitorio".
la cocina | kitchen; cooking | kuchnia | f | 🍳 | Estamos en la {cocina}. | We're in the kitchen. | Jesteśmy w kuchni. | Two meanings, like Polish "kuchnia": la cocina española = Spanish cuisine.
el salón | living room | salon; pokój dzienny | m | 🛋️ | Vemos la tele en el {salón}. | We watch TV in the living room. | Oglądamy telewizję w salonie. | Like Polish "salon".
la puerta | door | drzwi | f | 🚪 | Cierra la {puerta}, por favor. | Close the door, please. | Zamknij drzwi, proszę. | Singular, unlike Polish "drzwi".
la ventana | window | okno | f | 🪟 | Abre la {ventana}, hace calor. | Open the window, it's hot. | Otwórz okno, jest gorąco. | Related to "vent" (wind).
la mesa | table | stół | f | 🍽️ | La comida está en la {mesa}. | The food is on the table. | Jedzenie jest na stole. | Feminine, unlike Polish "stół".
la silla | chair | krzesło | f | 🪑 | Aquí hay una {silla} libre. | There's a free chair here. | Tu jest wolne krzesło. | ll = j: [ˈsiʝa]. el sillón = armchair.
la cama | bed | łóżko | f | 🛏️ | Me voy a la {cama}. | I'm going to bed. | Idę do łóżka. | Feminine, unlike Polish "łóżko".
el sofá | sofa | kanapa; sofa | m | 🛋️ | El gato duerme en el {sofá}. | The cat sleeps on the sofa. | Kot śpi na kanapie. | Masculine, stress on the last syllable.
la llave | key | klucz | f | 🔑 | Aquí tienes las {llaves} del piso. | Here are the keys to the flat. | Tu masz klucze do mieszkania. | Related to "clave" (code). ll = j.
la luz | light | światło | f | 💡 | Apaga la {luz}, por favor. | Turn off the light, please. | Zgaś światło, proszę. | Plural: luces. Like "lucid".
el jardín | garden | ogród | m | 🌻 | Tenemos un {jardín} con flores. | We have a garden with flowers. | Mamy ogród z kwiatami. | j = ch: [xaɾˈðin]. The same root as English "garden".
abrir | to open | otwierać | v | 📂 | ¿Puedes {abrir} la ventana? | Can you open the window? | Możesz otworzyć okno? | Participle: abierto (open).
cerrar | to close | zamykać | v | 🔒 | La tienda {cierra} a las nueve. | The shop closes at nine. | Sklep zamyka się o dziewiątej. | e → ie: cierro, cierras. Roll the rr!
limpiar | to clean | sprzątać; czyścić | v | 🧹 | Hoy {limpio} la casa. | Today I'm cleaning the house. | Dziś sprzątam dom. | limpio = clean (adjective) and "I clean".
encontrar | to find | znaleźć; znajdować | v | 🔍 | No {encuentro} mi móvil. | I can't find my phone. | Nie mogę znaleźć telefonu. | o → ue. encontrarse = to meet; to feel.
el vecino / la vecina | neighbour | sąsiad / sąsiadka | m | 🏘️ | Mi {vecina} es muy simpática. | My neighbour is very nice. | Moja sąsiadka jest bardzo miła. | el barrio = the neighbourhood.
el gato | cat | kot | m | 🐈 | Mi {gato} se llama Tigre. | My cat is called Tigre. | Mój kot ma na imię Tigre. | la gata = a female cat.
el perro | dog | pies | m | 🐕 | Tengo un {perro} grande. | I have a big dog. | Mam dużego psa. | Roll the rr: perro (dog) ≠ pero (but)!
`,
  },
  {
    id: 'u16',
    level: 'A2',
    emoji: '✈️',
    title: { en: 'Travel', pl: 'Podróże' },
    items: `
viajar | to travel | podróżować | v | ✈️ | Me encanta {viajar} sola. | I love travelling alone. | Uwielbiam podróżować sama. | el viaje = the trip; ¡buen viaje! = szczęśliwej podróży!
el viaje | trip; journey | podróż | m | 🧳 | ¿Qué tal el {viaje}? | How was the trip? | Jak minęła podróż? | Masculine, unlike Polish "podróż". estar de viaje = to be away travelling.
el avión | plane | samolot | m | ✈️ | El {avión} sale a las seis. | The plane leaves at six. | Samolot odlatuje o szóstej. | Like "aviation".
el aeropuerto | airport | lotnisko | m | 🛫 | Te llevo al {aeropuerto}. | I'll take you to the airport. | Zawiozę cię na lotnisko. | aero + puerto (port).
el billete | ticket | bilet | m | 🎫 | Quiero un {billete} para Sevilla. | I'd like a ticket to Seville. | Poproszę bilet do Sewilli. | Also a banknote. In Latin America: el boleto.
la maleta | suitcase | walizka | f | 🧳 | Mi {maleta} pesa mucho. | My suitcase is very heavy. | Moja walizka jest bardzo ciężka. | hacer la maleta = to pack.
el pasaporte | passport | paszport | m | 🛂 | ¿Tienes el {pasaporte}? | Have you got your passport? | Masz paszport? | Like Polish "paszport".
la playa | beach | plaża | f | 🏖️ | Vamos a la {playa} este verano. | We're going to the beach this summer. | Tego lata jedziemy nad morze. | Close to Polish "plaża" — both go back to Latin plagia.
el mar | sea | morze | m | 🌊 | Desde mi casa se ve el {mar}. | You can see the sea from my house. | Z mojego domu widać morze. | Related to Polish "morze" — the same old root! Poets say "la mar".
la montaña | mountain | góra | f | ⛰️ | Prefiero la {montaña} a la playa. | I prefer the mountains to the beach. | Wolę góry niż morze. | ñ = ń: [monˈtaɲa].
el país | country | kraj; państwo | m | 🗺️ | España es un {país} muy bonito. | Spain is a very beautiful country. | Hiszpania to bardzo piękny kraj. | Two syllables: pa-ÍS.
España | Spain | Hiszpania | f | 🇪🇸 | Vivo en {España} desde hace un año. | I've been living in Spain for a year. | Mieszkam w Hiszpanii od roku. | español / española = Spanish. The language is also called "castellano".
Polonia | Poland | Polska | f | 🇵🇱 | Mis padres viven en {Polonia}. | My parents live in Poland. | Moi rodzice mieszkają w Polsce. | polaco / polaca = Polish; the language: el polaco.
el mapa | map | mapa | m | 🗺️ | ¿Tienes un {mapa} de la ciudad? | Do you have a map of the city? | Masz mapę miasta? | Masculine despite the -a: el mapa.
la reserva | booking; reservation | rezerwacja | f | 📋 | Tengo una {reserva} a nombre de Kowalska. | I have a booking under the name Kowalska. | Mam rezerwację na nazwisko Kowalska. | reservar = to book.
reservar | to book | rezerwować | v | 📅 | Quiero {reservar} una habitación doble. | I'd like to book a double room. | Chcę zarezerwować pokój dwuosobowy. | Like "reserve".
el turista / la turista | tourist | turysta / turystka | m | 📸 | En verano hay muchos {turistas}. | There are lots of tourists in summer. | Latem jest dużo turystów. | -ista is the same for both: el turista, la turista.
la salida | exit; departure | wyjście; odjazd; odlot | f | 🚪 | ¿Dónde está la {salida}? | Where's the exit? | Gdzie jest wyjście? | From salir. la llegada = arrival.
la llegada | arrival | przyjazd; przylot | f | 🛬 | La {llegada} es a las tres. | Arrival is at three. | Przylot jest o trzeciej. | From llegar.
de vacaciones | on holiday | na wakacjach; na urlopie | phr | 🌴 | Estamos {de vacaciones} en Málaga. | We're on holiday in Málaga. | Jesteśmy na wakacjach w Maladze. | las vacaciones — always plural, like Polish "wakacje"!
visitar | to visit | zwiedzać; odwiedzać | v | 🏰 | Mañana {visitamos} el museo. | Tomorrow we're visiting the museum. | Jutro zwiedzamy muzeum. | Places and people: visitar a mi abuela.
el extranjero / la extranjera | foreigner; abroad | obcokrajowiec; zagranica | m | 🌐 | Mi hermano trabaja en el {extranjero}. | My brother works abroad. | Mój brat pracuje za granicą. | en el extranjero = abroad. Like "stranger".
`,
  },
  {
    id: 'u17',
    level: 'A2',
    emoji: '🫀',
    title: { en: 'Body & health', pl: 'Ciało i zdrowie' },
    items: `
el cuerpo | body | ciało | m | 🧍 | El {cuerpo} necesita descanso. | The body needs rest. | Ciało potrzebuje odpoczynku. | Like "corpse", "corporal".
la cabeza | head | głowa | f | 🙆 | Me duele la {cabeza}. | I have a headache. | Boli mnie głowa. | me duele = boli mnie — the same structure as Polish!
la mano | hand | ręka; dłoń | f | ✋ | Lávate las {manos}. | Wash your hands. | Umyj ręce. | Feminine despite the -o: la mano. Like "manual".
el brazo | arm | ramię; ręka | m | 💪 | Me duele el {brazo} derecho. | My right arm hurts. | Boli mnie prawa ręka. | Like "bracelet".
la pierna | leg | noga | f | 🦵 | Tengo las {piernas} cansadas. | My legs are tired. | Mam zmęczone nogi. | el pie = foot.
el pie | foot | stopa | m | 🦶 | Voy al trabajo a {pie}. | I walk to work. | Chodzę do pracy pieszo. | a pie = on foot (pieszo). Like "pedal", "pedestrian".
el ojo | eye | oko | m | 👁️ | Tiene los {ojos} azules. | She has blue eyes. | Ma niebieskie oczy. | j = ch: [ˈoxo]. ¡Ojo! = Uwaga! (Watch out!)
la boca | mouth | usta | f | 👄 | Abra la {boca}, por favor. | Open your mouth, please. | Proszę otworzyć usta. | Singular, unlike Polish "usta".
la nariz | nose | nos | f | 👃 | Tengo la {nariz} roja. | My nose is red. | Mam czerwony nos. | Feminine. Plural: narices.
el pelo | hair | włosy | m | 💇 | Tiene el {pelo} largo y rubio. | She has long blond hair. | Ma długie blond włosy. | Singular, unlike Polish "włosy".
el diente | tooth | ząb | m | 🦷 | Me duele un {diente}. | I have toothache. | Boli mnie ząb. | Like "dentist". lavarse los dientes = myć zęby.
el corazón | heart | serce | m | ❤️ | Tiene un {corazón} de oro. | She has a heart of gold. | Ma złote serce. | Like "cordial". mi corazón = kochanie.
la espalda | back | plecy | f | 🔙 | Me duele la {espalda}. | My back hurts. | Bolą mnie plecy. | Singular, unlike Polish "plecy".
la garganta | throat | gardło | f | 🗣️ | Bebe té con miel para la {garganta}. | Drink tea with honey for your throat. | Pij herbatę z miodem na gardło. | Like "gargle".
doler | to hurt | boleć | v | 🤕 | Me {duelen} los pies. | My feet hurt. | Bolą mnie stopy. | Works like "gustar" — and exactly like Polish "boli mnie": me duele la cabeza, me duelen los pies.
enfermo / enferma | ill; sick | chory / chora | adj | 🤒 | Hoy estoy {enferma}. | I'm ill today. | Dziś jestem chora. | With estar. el enfermero / la enfermera = nurse.
sano / sana | healthy | zdrowy / zdrowa | adj | 🥗 | Comer fruta es muy {sano}. | Eating fruit is very healthy. | Jedzenie owoców jest bardzo zdrowe. | Like "sanitary".
la salud | health | zdrowie | f | 🩺 | La {salud} es lo más importante. | Health is the most important thing. | Zdrowie jest najważniejsze. | ¡Salud! = Na zdrowie! (as a toast and after a sneeze).
el médico / la médica | doctor | lekarz / lekarka | m | 👩‍⚕️ | Tengo que ir al {médico}. | I have to go to the doctor's. | Muszę iść do lekarza. | Also "el doctor / la doctora".
la fiebre | fever; temperature | gorączka | f | 🌡️ | El niño tiene {fiebre}. | The child has a temperature. | Dziecko ma gorączkę. | tener fiebre = mieć gorączkę.
el dolor | pain | ból | m | 😣 | Tengo un {dolor} de cabeza terrible. | I have a terrible headache. | Mam okropny ból głowy. | From doler. dolor de cabeza = ból głowy.
`,
  },
  {
    id: 'u18',
    level: 'A2',
    emoji: '👗',
    title: { en: 'Colours & clothes', pl: 'Kolory i ubrania' },
    items: `
el color | colour | kolor | m | 🎨 | ¿De qué {color} es tu coche? | What colour is your car? | Jakiego koloru jest twój samochód? | Masculine, like Polish "kolor".
rojo / roja | red | czerwony / czerwona | adj | 🔴 | Llevo un vestido {rojo}. | I'm wearing a red dress. | Mam na sobie czerwoną sukienkę. | For wine, "tinto", never rojo!
azul | blue | niebieski | adj | 🔵 | El mar está muy {azul}. | The sea is very blue. | Morze jest bardzo niebieskie. | Same for m and f. Like "azure".
verde | green | zielony | adj | 🟢 | Tiene los ojos {verdes}. | He has green eyes. | Ma zielone oczy. | Also "unripe": el plátano está verde.
amarillo / amarilla | yellow | żółty / żółta | adj | 🟡 | Me gusta tu bolso {amarillo}. | I like your yellow bag. | Podoba mi się twoja żółta torebka. | ll = j: [amaˈɾiʝo].
negro / negra | black | czarny / czarna | adj | ⚫ | Siempre llevo ropa {negra}. | I always wear black clothes. | Zawsze noszę czarne ubrania. | Like Latin niger.
blanco / blanca | white | biały / biała | adj | ⚪ | Quiero una camisa {blanca}. | I'd like a white shirt. | Chcę białą koszulę. | vino blanco = white wine. Like "blank".
gris | grey | szary | adj | 🩶 | Hoy el cielo está {gris}. | Today the sky is grey. | Dziś niebo jest szare. | Same for m and f.
marrón | brown | brązowy | adj | 🟤 | Tengo un abrigo {marrón}. | I have a brown coat. | Mam brązowy płaszcz. | Like "maroon". For hair and eyes: castaño.
rosa | pink | różowy | adj | 🩷 | Mi hija quiere una bici {rosa}. | My daughter wants a pink bike. | Moja córka chce różowy rower. | Also "a rose". It usually doesn't change: camisas rosa.
la ropa | clothes | ubrania; ubiór | f | 👚 | Necesito comprar {ropa} nueva. | I need to buy new clothes. | Muszę kupić nowe ubrania. | False friend: la ropa = clothes, not Polish "ropa" (crude oil)! Singular in Spanish.
la camisa | shirt | koszula | f | 👔 | Esta {camisa} es de algodón. | This shirt is cotton. | Ta koszula jest z bawełny. | Close to Polish "koszula" — the same Latin root (camisia)!
la camiseta | T-shirt | koszulka | f | 👕 | Llevo una {camiseta} blanca. | I'm wearing a white T-shirt. | Mam na sobie białą koszulkę. | camisa + -eta (small).
los pantalones | trousers | spodnie | mpl | 👖 | Estos {pantalones} son muy cómodos. | These trousers are very comfortable. | Te spodnie są bardzo wygodne. | Plural, like Polish "spodnie".
el vestido | dress | sukienka | m | 👗 | Me pongo un {vestido} para la boda. | I'm putting on a dress for the wedding. | Zakładam sukienkę na ślub. | Masculine, unlike Polish "sukienka". From vestirse.
la falda | skirt | spódnica | f | 👗 | Esta {falda} es demasiado corta. | This skirt is too short. | Ta spódnica jest za krótka. | demasiado = too.
los zapatos | shoes | buty | mpl | 👞 | Necesito {zapatos} nuevos. | I need new shoes. | Potrzebuję nowych butów. | Trainers = las zapatillas (de deporte).
el abrigo | coat | płaszcz | m | 🧥 | Necesito un {abrigo} para el invierno. | I need a coat for the winter. | Potrzebuję płaszcza na zimę. | From abrigar = to keep warm.
el bolso | handbag; bag | torebka; torba | m | 👜 | ¿Dónde está mi {bolso}? | Where's my handbag? | Gdzie jest moja torebka? | el bolsillo = pocket; la bolsa = a (plastic) bag.
la talla | size (clothes) | rozmiar | f | 📏 | ¿Tiene una {talla} más grande? | Do you have a bigger size? | Czy jest większy rozmiar? | For shoes: el número.
llevar | to wear; to carry; to take | nosić; mieć na sobie; zabierać | v | 👜 | Hoy {llevo} vaqueros. | Today I'm wearing jeans. | Dziś mam na sobie dżinsy. | Many meanings: llevar gafas = nosić okulary; para llevar = na wynos.
ponerse | to put on | zakładać; wkładać | v | 🧣 | Me {pongo} las gafas para leer. | I put on my glasses to read. | Zakładam okulary do czytania. | Also "to become": ponerse nerviosa = zdenerwować się.
probarse | to try on | przymierzać | v | 🪞 | ¿Puedo {probarme} esta falda? | Can I try on this skirt? | Mogę przymierzyć tę spódnicę? | The fitting room = el probador.
`,
  },
  {
    id: 'u19',
    level: 'A2',
    emoji: '🌦️',
    title: { en: 'Nature & weather', pl: 'Przyroda i pogoda' },
    items: `
el tiempo | weather; time | pogoda; czas | m | 🌦️ | ¿Qué {tiempo} hace hoy? | What's the weather like today? | Jaka jest dziś pogoda? | Two meanings: weather and time. No tengo tiempo = nie mam czasu.
el sol | sun | słońce | m | ☀️ | Hoy hace mucho {sol}. | It's very sunny today. | Dziś jest bardzo słonecznie. | hace sol = jest słonecznie. Like "solar".
la lluvia | rain | deszcz | f | 🌧️ | Me gusta el sonido de la {lluvia}. | I like the sound of the rain. | Lubię odgłos deszczu. | ll = j: [ˈʝuβja].
llover | to rain | padać (deszcz) | v | ☔ | Hoy {llueve} mucho. | It's raining a lot today. | Dziś bardzo pada. | Only in the 3rd person: llueve = pada.
la nieve | snow | śnieg | f | ❄️ | En la sierra hay {nieve}. | There's snow in the mountains. | W górach jest śnieg. | Related to Polish "śnieg" — the same ancient root! nevar = to snow.
el viento | wind | wiatr | m | 💨 | Hace mucho {viento} hoy. | It's very windy today. | Dziś bardzo wieje. | Related to Polish "wiatr"! hace viento = wieje.
hace calor | it's hot | jest gorąco | phr | 🥵 | En agosto {hace calor}. | It's hot in August. | W sierpniu jest gorąco. | Weather uses "hacer": literally "it makes heat".
hace frío | it's cold | jest zimno | phr | 🥶 | {Hace frío}, ponte el abrigo. | It's cold, put your coat on. | Jest zimno, załóż płaszcz. | For a person: tengo frío = zimno mi.
el cielo | sky; heaven | niebo | m | 🌌 | Mira qué {cielo} tan azul. | Look how blue the sky is. | Popatrz, jakie niebieskie niebo. | In Spain c = th: [ˈθjelo]. mi cielo = kochanie.
la nube | cloud | chmura | f | ☁️ | No hay ni una {nube}. | There isn't a single cloud. | Nie ma ani jednej chmury. | ni una = ani jednej, like Polish.
el verano | summer | lato | m | 🏖️ | En {verano} vamos a la playa. | In summer we go to the beach. | Latem jeździmy nad morze. | All seasons take "el" except la primavera.
el invierno | winter | zima | m | ⛄ | El {invierno} en Polonia es frío. | Winter in Poland is cold. | Zima w Polsce jest mroźna. | Like "hibernate".
la primavera | spring | wiosna | f | 🌷 | En {primavera} hay flores por todas partes. | In spring there are flowers everywhere. | Wiosną wszędzie są kwiaty. | prima = first: the first season of the year.
el otoño | autumn | jesień | m | 🍂 | Me encanta el {otoño} en Madrid. | I love autumn in Madrid. | Uwielbiam jesień w Madrycie. | Like "autumn". ñ = ń.
el árbol | tree | drzewo | m | 🌳 | Hay un {árbol} enorme en el jardín. | There's a huge tree in the garden. | W ogrodzie jest ogromne drzewo. | Like "arboretum".
la flor | flower | kwiat | f | 🌸 | Te he comprado {flores}. | I've bought you flowers. | Kupiłam ci kwiaty. | Feminine, unlike Polish "kwiat". Like "floral".
el río | river | rzeka | m | 🏞️ | El {río} pasa por la ciudad. | The river flows through the city. | Rzeka płynie przez miasto. | Río de Janeiro = "January River".
el campo | countryside; field | wieś; pole | m | 🌾 | Mis abuelos viven en el {campo}. | My grandparents live in the countryside. | Moi dziadkowie mieszkają na wsi. | Like "campus", "camp".
el animal | animal | zwierzę | m | 🐾 | ¿Te gustan los {animales}? | Do you like animals? | Lubisz zwierzęta? | The same as English.
el pájaro | bird | ptak | m | 🐦 | Un {pájaro} canta en la ventana. | A bird is singing at the window. | Ptak śpiewa za oknem. | Stress on the first syllable.
la temperatura | temperature | temperatura | f | 🌡️ | La {temperatura} es de treinta grados. | The temperature is thirty degrees. | Temperatura wynosi trzydzieści stopni. | el grado = degree.
`,
  },
  {
    id: 'u20',
    level: 'A2',
    emoji: '💼',
    title: { en: 'Work & study', pl: 'Praca i nauka' },
    items: `
el trabajo | work; job | praca | m | 💼 | Estoy buscando {trabajo} en Madrid. | I'm looking for work in Madrid. | Szukam pracy w Madrycie. | Masculine, unlike Polish "praca".
la oficina | office | biuro | f | 🏢 | Trabajo en una {oficina}. | I work in an office. | Pracuję w biurze. | Like "office".
el jefe / la jefa | boss | szef / szefowa | m | 👔 | Mi {jefa} es muy simpática. | My boss is very nice. | Moja szefowa jest bardzo miła. | Like "chief".
el compañero / la compañera | colleague; classmate; mate | kolega / koleżanka (z pracy, z klasy) | m | 🧑‍🤝‍🧑 | Mi {compañero} de piso es italiano. | My flatmate is Italian. | Mój współlokator jest Włochem. | compañero de trabajo / de clase / de piso. Literally someone you share bread with: con + pan!
la reunión | meeting | spotkanie; zebranie | f | 📊 | Tengo una {reunión} a las diez. | I have a meeting at ten. | Mam spotkanie o dziesiątej. | Like "reunion".
el ordenador | computer | komputer | m | 💻 | Mi {ordenador} es muy viejo. | My computer is very old. | Mój komputer jest bardzo stary. | In Latin America: la computadora.
el sueldo | salary; wages | pensja | m | 💶 | Mi {sueldo} no es muy alto. | My salary isn't very high. | Moja pensja nie jest zbyt wysoka. | Also "el salario" — from Latin salarium (salt money!).
la empresa | company; business | firma; przedsiębiorstwo | f | 🏭 | Trabajo en una {empresa} alemana. | I work for a German company. | Pracuję w niemieckiej firmie. | Like "enterprise". False friend: la firma = signature!
el colegio | school | szkoła | m | 🏫 | Los niños van al {colegio} en autobús. | The children go to school by bus. | Dzieci jeżdżą do szkoły autobusem. | Not a college! Also "la escuela". Secondary school = el instituto.
la clase | class; lesson; classroom | lekcja; zajęcia; klasa | f | 🧑‍🏫 | La {clase} de español es los martes. | Spanish class is on Tuesdays. | Zajęcia z hiszpańskiego są we wtorki. | Like Polish "klasa", but also the lesson itself.
el profesor / la profesora | teacher | nauczyciel / nauczycielka | m | 👩‍🏫 | Mi {profesora} es de Valencia. | My teacher is from Valencia. | Moja nauczycielka jest z Walencji. | Any teacher, not only at university (unlike Polish "profesor").
el estudiante / la estudiante | student | student / studentka | m | 🎒 | Soy {estudiante} de medicina. | I'm a medical student. | Jestem studentką medycyny. | The same word for both; only the article changes.
el examen | exam | egzamin | m | 📝 | El {examen} fue muy difícil. | The exam was very difficult. | Egzamin był bardzo trudny. | Plural: exámenes (the accent appears!).
aprender | to learn | uczyć się (czegoś) | v | 🧠 | Quiero {aprender} a bailar. | I want to learn to dance. | Chcę nauczyć się tańczyć. | aprender a + infinitive. Like "apprentice".
enseñar | to teach; to show | uczyć (kogoś); pokazywać | v | 👩‍🏫 | Mi madre {enseña} matemáticas. | My mother teaches maths. | Moja mama uczy matematyki. | Also "to show": te enseño la casa = pokażę ci dom.
el ejercicio | exercise | ćwiczenie | m | 🏋️ | Hacemos un {ejercicio} juntos. | We're doing an exercise together. | Robimy razem ćwiczenie. | Also physical exercise: hacer ejercicio.
la pregunta | question | pytanie | f | ❓ | Tengo una {pregunta}. | I have a question. | Mam pytanie. | hacer una pregunta = zadać pytanie.
la respuesta | answer | odpowiedź | f | 💬 | No sé la {respuesta}. | I don't know the answer. | Nie znam odpowiedzi. | responder / contestar = to answer.
preguntar | to ask | pytać | v | 🙋 | ¿Puedo {preguntar} algo? | Can I ask something? | Mogę o coś zapytać? | To ask FOR something is "pedir"!
pedir | to ask for; to order | prosić (o coś); zamawiać | v | 🙏 | Voy a {pedir} una pizza. | I'm going to order a pizza. | Zamówię pizzę. | e → i: pido, pides. preguntar = ask a question; pedir = ask for something.
el horario | timetable; schedule; opening hours | rozkład; grafik; godziny otwarcia | m | 🗓️ | ¿Cuál es el {horario} de la tienda? | What are the shop's opening hours? | W jakich godzinach jest otwarty sklep? | From la hora.
ganar | to earn; to win | zarabiać; wygrywać | v | 🏆 | Mi hermano {gana} mucho dinero. | My brother earns a lot of money. | Mój brat dużo zarabia. | Both "earn" and "win": ganar un partido.
`,
  },
  {
    id: 'u21',
    level: 'A2',
    emoji: '🔧',
    title: { en: 'More useful verbs', pl: 'Więcej przydatnych czasowników' },
    items: `
pensar | to think | myśleć | v | 🤔 | ¿En qué {piensas}? | What are you thinking about? | O czym myślisz? | e → ie. pensar en = to think about. pienso que… = myślę, że…
creer | to believe; to think | wierzyć; sądzić | v | 🙏 | {Creo} que tienes razón. | I think you're right. | Myślę, że masz rację. | creo que sí / no = myślę, że tak / nie.
parecer | to seem | wydawać się | v | 🤨 | Tu novia {parece} muy simpática. | Your girlfriend seems very nice. | Twoja dziewczyna wydaje się bardzo miła. | ¿Qué te parece? = Co o tym myślisz?
poner | to put | kłaść; stawiać; włączać | v | 📥 | ¿Dónde {pongo} las llaves? | Where shall I put the keys? | Gdzie mam położyć klucze? | pongo, pones… Also: poner la tele = włączyć telewizor.
dejar | to leave; to let; to lend | zostawiać; pozwalać; pożyczać | v | 🫳 | ¿Me {dejas} tu coche mañana? | Will you lend me your car tomorrow? | Pożyczysz mi jutro samochód? | dejar de + infinitive = przestać: dejar de fumar.
traer | to bring | przynosić | v | 🛍️ | ¿Me {traes} un vaso de agua? | Will you bring me a glass of water? | Przyniesiesz mi szklankę wody? | traigo, traes… The opposite direction: llevar (to take there).
buscar | to look for | szukać | v | 🔎 | {Busco} mis gafas. | I'm looking for my glasses. | Szukam okularów. | No preposition: buscar algo = szukać czegoś.
perder | to lose; to miss | gubić; tracić; spóźnić się na | v | 😟 | Siempre {pierdo} las llaves. | I always lose my keys. | Zawsze gubię klucze. | e → ie. perder el tren = spóźnić się na pociąg.
ayudar | to help | pomagać | v | 🤝 | ¿Te puedo {ayudar}? | Can I help you? | Mogę ci pomóc? | la ayuda = help. ¡Ayuda! = Pomocy!
empezar | to begin; to start | zaczynać | v | 🏁 | La película {empieza} a las nueve. | The film starts at nine. | Film zaczyna się o dziewiątej. | e → ie. Also "comenzar".
terminar | to finish; to end | kończyć | v | 🔚 | {Termino} de trabajar a las cinco. | I finish work at five. | Kończę pracę o piątej. | Like "terminal". Also "acabar".
jugar | to play (games, sport) | grać; bawić się | v | 🎾 | ¿{Juegas} al tenis conmigo? | Will you play tennis with me? | Zagrasz ze mną w tenisa? | u → ue: juego, juegas. jugar a + game. An instrument: tocar.
tocar | to touch; to play (an instrument) | dotykać; grać (na instrumencie) | v | 🎸 | {Toco} la guitarra. | I play the guitar. | Gram na gitarze. | Also "to be someone's turn": te toca a ti = twoja kolej.
recordar | to remember; to remind | pamiętać; przypominać | v | 🧠 | No {recuerdo} su nombre. | I can't remember his name. | Nie pamiętam jego imienia. | o → ue. Like "record". Also "acordarse de".
olvidar | to forget | zapominać | v | 🙈 | Siempre {olvido} su cumpleaños. | I always forget her birthday. | Zawsze zapominam o jej urodzinach. | Also "olvidarse de".
cambiar | to change | zmieniać; wymieniać | v | 🔄 | Quiero {cambiar} de trabajo. | I want to change jobs. | Chcę zmienić pracę. | el cambio = change; exchange rate.
usar | to use | używać | v | 🛠️ | ¿Puedo {usar} tu ordenador? | Can I use your computer? | Mogę skorzystać z twojego komputera? | Like "use". Also "utilizar".
mirar | to look (at) | patrzeć | v | 👀 | {Mira}, ¡qué bonito! | Look, how pretty! | Patrz, jak ładnie! | mirar = to look; ver = to see. ¡Mira! = Patrz!
pasar | to pass; to spend (time); to happen | mijać; spędzać; dziać się | v | ⏩ | ¿Qué te {pasa}, estás bien? | What's wrong, are you OK? | Co ci jest, wszystko dobrze? | Many uses: pasar las vacaciones, ¿qué pasa? (co się dzieje?), ¡pasa! (wejdź!).
seguir | to follow; to continue | iść za; kontynuować | v | ➡️ | {Sigue} lloviendo en Madrid. | It's still raining in Madrid. | W Madrycie wciąż pada. | e → i: sigo, sigues. seguir + -ndo = still doing.
sentir | to feel; to be sorry | czuć; żałować | v | 💗 | {Siento} mucho frío. | I feel very cold. | Bardzo mi zimno. | e → ie. lo siento = przykro mi.
`,
  },
  {
    id: 'u22',
    level: 'A2',
    emoji: '🛍️',
    title: { en: 'Shopping & money', pl: 'Zakupy i pieniądze' },
    items: `
comprar | to buy | kupować | v | 🛍️ | Tengo que {comprar} pan. | I have to buy bread. | Muszę kupić chleb. | ir de compras = to go shopping.
vender | to sell | sprzedawać | v | 🏷️ | {Venden} fruta en la esquina. | They sell fruit on the corner. | Na rogu sprzedają owoce. | "Se vende" = For sale (Na sprzedaż).
pagar | to pay | płacić | v | 💳 | Hoy {pago} yo. | Today I'm paying. | Dziś ja płacę. | In Spain friends often take turns paying for a round.
costar | to cost | kosztować | v | 💶 | ¿Cuánto {cuesta} esta camiseta? | How much is this T-shirt? | Ile kosztuje ta koszulka? | o → ue: cuesta, cuestan.
el dinero | money | pieniądze | m | 💰 | No tengo {dinero}. | I don't have any money. | Nie mam pieniędzy. | Singular, unlike Polish "pieniądze".
el euro | euro | euro | m | 💶 | Son cinco {euros}. | That's five euros. | Pięć euro. | Plural "euros" — unlike Polish, it changes.
el precio | price | cena | m | 🏷️ | El {precio} es muy alto. | The price is very high. | Cena jest bardzo wysoka. | Watch out: Polish "cena" is Spanish "precio"; Spanish "cena" is dinner!
la tarjeta | card | karta | f | 💳 | ¿Se puede pagar con {tarjeta}? | Can you pay by card? | Można płacić kartą? | tarjeta de crédito = credit card.
en efectivo | in cash | gotówką | phr | 💵 | Prefiero pagar {en efectivo}. | I prefer to pay in cash. | Wolę płacić gotówką. | Cash = el efectivo.
el centro comercial | shopping centre | centrum handlowe | m | 🏬 | Vamos al {centro comercial}. | Let's go to the shopping centre. | Chodźmy do centrum handlowego. | Open on Sundays in many Spanish cities.
las rebajas | sales | wyprzedaż | fpl | 🏷️ | En enero hay {rebajas}. | There are sales in January. | W styczniu są wyprzedaże. | rebajar = to reduce. In Spain the big sales start on 7 January.
el cliente / la clienta | customer | klient / klientka | m | 🧑‍💼 | El {cliente} siempre tiene razón. | The customer is always right. | Klient ma zawsze rację. | Like "client".
la bolsa | bag (plastic, paper) | torba; reklamówka | f | 🛍️ | ¿Quiere una {bolsa}? | Would you like a bag? | Czy potrzebna torba? | la Bolsa = the stock exchange.
el cambio | change; exchange | reszta; zmiana; wymiana | m | 🪙 | Aquí tiene el {cambio}. | Here's your change. | Proszę, oto reszta. | Also change in general: un cambio de planes.
gastar | to spend (money) | wydawać (pieniądze) | v | 💸 | {Gasto} mucho en ropa. | I spend a lot on clothes. | Dużo wydaję na ubrania. | Spending time is "pasar": pasar el día.
ahorrar | to save (money) | oszczędzać | v | 🐷 | Estoy {ahorrando} para un viaje. | I'm saving for a trip. | Oszczędzam na podróż. | Roll the rr!
abierto / abierta | open | otwarty / otwarta | adj | 🟢 | La farmacia está {abierta} hasta las diez. | The pharmacy is open until ten. | Apteka jest otwarta do dziesiątej. | From abrir.
cerrado / cerrada | closed | zamknięty / zamknięta | adj | 🔴 | Los domingos está {cerrado}. | It's closed on Sundays. | W niedziele jest zamknięte. | From cerrar.
el kilo | kilo | kilogram | m | ⚖️ | Un {kilo} de tomates, por favor. | A kilo of tomatoes, please. | Poproszę kilogram pomidorów. | medio kilo = half a kilo.
¿cuánto es? | how much is it? | ile płacę? | phr | 💶 | Perdone, ¿{cuánto es} todo? | Excuse me, how much is it all? | Przepraszam, ile płacę za wszystko? | At the till or in a bar. Answer: "Son doce euros."
demasiado / demasiada | too; too much | za; zbyt; za dużo | adv | ⚠️ | Es {demasiado} caro. | It's too expensive. | To za drogie. | As an adjective it agrees: demasiada gente.
`,
  },
  {
    id: 'u23',
    level: 'A2',
    emoji: '🍽️',
    title: { en: 'Restaurant & kitchen', pl: 'Restauracja i kuchnia' },
    items: `
la carta | menu; letter | karta (dań); list | f | 📜 | ¿Nos trae la {carta}, por favor? | Could you bring us the menu, please? | Poprosimy kartę dań. | Also a letter (list). el menú del día = set lunch.
el menú del día | set lunch menu | zestaw dnia | m | 🍽️ | El {menú del día} cuesta doce euros. | The set lunch costs twelve euros. | Zestaw dnia kosztuje dwanaście euro. | A Spanish institution: starter, main, dessert, bread and a drink at a fixed price.
el camarero / la camarera | waiter / waitress | kelner / kelnerka | m | 🤵 | El {camarero} es muy simpático. | The waiter is very nice. | Kelner jest bardzo miły. | To call one: "¡Perdone!" — never "¡Camarero!"
el plato | plate; dish; course | talerz; danie | m | 🍽️ | Este {plato} es típico de Valencia. | This dish is typical of Valencia. | To danie jest typowe dla Walencji. | primer plato = starter, segundo plato = main course.
el postre | dessert | deser | m | 🍮 | ¿Qué hay de {postre}? | What is there for dessert? | Co jest na deser? | de postre = for dessert.
la carne | meat | mięso | f | 🥩 | No como {carne}. | I don't eat meat. | Nie jem mięsa. | Like "carnivore".
el pescado | fish (as food) | ryba (do jedzenia) | m | 🐟 | Me gusta el {pescado} a la plancha. | I like grilled fish. | Lubię rybę z grilla. | A live fish is "el pez". pescar = to fish.
el pollo | chicken | kurczak | m | 🍗 | Hoy comemos {pollo} con patatas. | Today we're having chicken with potatoes. | Dziś jemy kurczaka z ziemniakami. | ll = j: [ˈpoʝo].
las patatas | potatoes | ziemniaki | fpl | 🥔 | Me encantan las {patatas} fritas. | I love chips. | Uwielbiam frytki. | In Latin America: las papas. patatas fritas = chips or crisps.
el arroz | rice | ryż | m | 🍚 | La paella se hace con {arroz}. | Paella is made with rice. | Paellę robi się z ryżu. | From Arabic ar-ruzz.
la ensalada | salad | sałatka | f | 🥗 | Una {ensalada} mixta, por favor. | A mixed salad, please. | Poproszę sałatkę mieszaną. | Related to "sal" (salt) — and to Polish "sałata"!
la fruta | fruit | owoce | f | 🍎 | Como mucha {fruta}. | I eat a lot of fruit. | Jem dużo owoców. | Singular for fruit in general.
la verdura | vegetables | warzywa | f | 🥦 | Hay que comer más {verdura}. | You should eat more vegetables. | Trzeba jeść więcej warzyw. | Often singular for vegetables in general. From verde (green).
el huevo | egg | jajko | m | 🥚 | Quiero dos {huevos} fritos. | I'd like two fried eggs. | Chcę dwa jajka sadzone. | h silent, hue = [we]: [ˈweβo].
el tomate | tomato | pomidor | m | 🍅 | Pan con {tomate} y aceite. | Bread with tomato and oil. | Chleb z pomidorem i oliwą. | From Nahuatl "tomatl". A classic Spanish breakfast: pan con tomate.
el aceite | oil; olive oil | olej; oliwa | m | 🫒 | El {aceite} de oliva es muy sano. | Olive oil is very healthy. | Oliwa z oliwek jest bardzo zdrowa. | From Arabic az-zayt.
la sal | salt | sól | f | 🧂 | ¿Me pasas la {sal}? | Can you pass me the salt? | Podasz mi sól? | Feminine, like Polish "sól".
rico / rica | tasty; rich | smaczny; bogaty | adj | 😋 | ¡Qué {rico} está! | It's so tasty! | Ale pyszne! | About food: tasty (with estar). About people: rich (with ser).
delicioso / deliciosa | delicious | pyszny | adj | 🤤 | La paella está {deliciosa}. | The paella is delicious. | Paella jest pyszna. | Like "delicious".
el cuchillo | knife | nóż | m | 🔪 | Necesito un {cuchillo}. | I need a knife. | Potrzebuję noża. | la cuchara = spoon, el tenedor = fork.
la cuchara | spoon | łyżka | f | 🥄 | Falta una {cuchara}. | A spoon is missing. | Brakuje łyżki. | la cucharilla = teaspoon.
el tenedor | fork | widelec | m | 🍴 | ¿Me trae un {tenedor}, por favor? | Could you bring me a fork, please? | Czy mogę prosić o widelec? | From tener (to hold).
probar | to try; to taste | próbować | v | 😋 | ¿Quieres {probar} la paella? | Do you want to try the paella? | Chcesz spróbować paelli? | Like Polish "próbować" — the same Latin root (probare)!
`,
  },
  {
    id: 'u24',
    level: 'A2',
    emoji: '🏘️',
    title: { en: 'Flat & neighbourhood', pl: 'Mieszkanie i okolica' },
    items: `
el barrio | neighbourhood; district | dzielnica; okolica | m | 🏘️ | Vivo en un {barrio} muy tranquilo. | I live in a very quiet neighbourhood. | Mieszkam w bardzo spokojnej okolicy. | Every city has its barrios, each with its own character.
alquilar | to rent | wynajmować | v | 🔑 | Quiero {alquilar} un piso. | I want to rent a flat. | Chcę wynająć mieszkanie. | el alquiler = the rent.
el alquiler | rent | czynsz; wynajem | m | 💶 | El {alquiler} es muy caro. | The rent is very expensive. | Czynsz jest bardzo drogi. | "Se alquila" = For rent (Do wynajęcia).
el edificio | building | budynek | m | 🏢 | Nuestro {edificio} no tiene ascensor. | Our building doesn't have a lift. | Nasz budynek nie ma windy. | Like "edifice".
el ascensor | lift | winda | m | 🛗 | El {ascensor} está roto. | The lift is broken. | Winda jest zepsuta. | Like "ascend".
la escalera | stairs; ladder | schody; drabina | f | 🪜 | Subo por la {escalera}. | I take the stairs. | Wchodzę po schodach. | Singular or plural: las escaleras. Like "escalate".
el suelo | floor; ground | podłoga; ziemia | m | 🟫 | Las llaves están en el {suelo}. | The keys are on the floor. | Klucze są na podłodze. | A storey of a building is "el piso" or "la planta".
la pared | wall | ściana | f | 🧱 | Hay un cuadro en la {pared}. | There's a picture on the wall. | Na ścianie wisi obraz. | Inside walls; a city wall is "la muralla".
la ducha | shower | prysznic | f | 🚿 | La {ducha} no tiene agua caliente. | There's no hot water in the shower. | Pod prysznicem nie ma ciepłej wody. | ducharse = to have a shower.
la nevera | fridge | lodówka | f | 🧊 | La leche está en la {nevera}. | The milk is in the fridge. | Mleko jest w lodówce. | From nieve (snow). Also "el frigorífico".
la lavadora | washing machine | pralka | f | 🧺 | Pon la {lavadora}, por favor. | Put the washing machine on, please. | Nastaw pranie, proszę. | From lavar = to wash. el lavavajillas = dishwasher.
el balcón | balcony | balkon | m | 🌇 | Desayunamos en el {balcón}. | We have breakfast on the balcony. | Jemy śniadanie na balkonie. | Like Polish "balkon".
la terraza | terrace; outdoor seating | taras; ogródek (kawiarni) | f | ☀️ | ¿Nos sentamos en la {terraza}? | Shall we sit outside? | Usiądziemy na zewnątrz? | In Spain, a café's outdoor tables.
el ruido | noise | hałas | m | 🔊 | Hay mucho {ruido} en la calle. | There's a lot of noise in the street. | Na ulicy jest duży hałas. | ruidoso = noisy.
tranquilo / tranquila | quiet; calm | spokojny / spokojna | adj | 😌 | Es una calle muy {tranquila}. | It's a very quiet street. | To bardzo spokojna ulica. | ¡Tranquila! = Spokojnie! (to a woman). Like "tranquil".
cómodo / cómoda | comfortable | wygodny / wygodna | adj | 🛋️ | Este sofá es muy {cómodo}. | This sofa is very comfortable. | Ta kanapa jest bardzo wygodna. | la cómoda = chest of drawers.
mudarse | to move (house) | przeprowadzać się | v | 📦 | Nos {mudamos} el mes que viene. | We're moving next month. | Przeprowadzamy się w przyszłym miesiącu. | la mudanza = the move.
el dueño / la dueña | owner; landlord | właściciel / właścicielka | m | 🧑‍💼 | El {dueño} del piso vive arriba. | The owner of the flat lives upstairs. | Właściciel mieszkania mieszka piętro wyżej. | ñ = ń.
arriba | up; upstairs | na górze; w górę | adv | ⬆️ | Mi habitación está {arriba}. | My room is upstairs. | Mój pokój jest na górze. | ¡Arriba! = Up! abajo = down.
abajo | down; downstairs | na dole; w dół | adv | ⬇️ | Te espero {abajo}. | I'll wait for you downstairs. | Poczekam na ciebie na dole. | The opposite of arriba.
al lado de | next to | obok | phr | ↔️ | Vivo {al lado de} la estación. | I live next to the station. | Mieszkam obok dworca. | de + el = del: al lado del banco.
enfrente (de) | opposite | naprzeciwko | adv | ↕️ | El bar está {enfrente} del parque. | The bar is opposite the park. | Bar jest naprzeciwko parku. | en + frente (front).
`,
  },
  {
    id: 'u25',
    level: 'A2',
    emoji: '🚏',
    title: { en: 'Around town', pl: 'Po mieście' },
    items: `
la parada | stop (bus, tram) | przystanek | f | 🚏 | ¿Dónde está la {parada} del autobús? | Where's the bus stop? | Gdzie jest przystanek autobusowy? | False friend: not a parade (un desfile)! From parar = to stop.
parar | to stop | zatrzymywać (się) | v | 🛑 | ¿Este autobús {para} en el centro? | Does this bus stop in the centre? | Czy ten autobus zatrzymuje się w centrum? | Here "para" is the verb, not the preposition!
coger | to take; to catch | brać; łapać | v | 🖐️ | Voy a {coger} un taxi. | I'm going to take a taxi. | Wezmę taksówkę. | Very common in Spain, but vulgar in much of Latin America — say "tomar" there.
el taxi | taxi | taksówka | m | 🚕 | Llamamos un {taxi}. | Let's call a taxi. | Zadzwońmy po taksówkę. | Masculine, unlike Polish "taksówka".
la bici | bike | rower | f | 🚲 | Voy a la universidad en {bici}. | I go to university by bike. | Jeżdżę na uniwersytet rowerem. | Short for "la bicicleta".
el semáforo | traffic lights | światła (sygnalizacja) | m | 🚦 | Gira a la derecha en el {semáforo}. | Turn right at the traffic lights. | Skręć w prawo na światłach. | Like Polish "semafor" on the railway.
cruzar | to cross | przechodzić (przez ulicę) | v | 🚸 | {Cruza} la calle con cuidado. | Cross the street carefully. | Przechodź przez ulicę ostrożnie. | Like "cross". z → c before e: crucé.
girar | to turn | skręcać | v | ↪️ | {Gira} a la izquierda en la plaza. | Turn left at the square. | Skręć w lewo na placu. | In Latin America also "doblar".
el puente | bridge | most | m | 🌉 | Cruzamos el {puente} a pie. | We cross the bridge on foot. | Przechodzimy przez most pieszo. | Also a long weekend: hacer puente = take the day between a holiday and the weekend.
el camino | way; path; road | droga; ścieżka | m | 🛤️ | ¿Sabes el {camino}? | Do you know the way? | Znasz drogę? | El Camino de Santiago = the Way of St James.
la entrada | entrance; ticket | wejście; bilet (wstępu) | f | 🎟️ | Compramos las {entradas} para el concierto. | We're buying the tickets for the concert. | Kupujemy bilety na koncert. | Tickets for shows = entradas; for transport = billetes.
el ayuntamiento | town hall | ratusz; urząd miasta | m | 🏛️ | El {ayuntamiento} está en la plaza. | The town hall is on the square. | Ratusz jest na rynku. | Where you register as a resident (empadronarse).
el correo | post; mail | poczta | m | 📮 | ¿Hay {correo} para mí? | Is there any post for me? | Czy jest dla mnie jakaś poczta? | The Spanish post office is called "Correos". correo electrónico = email.
la policía | police | policja | f | 👮 | Llama a la {policía}. | Call the police. | Zadzwoń na policję. | el / la policía is also a police officer.
la gasolinera | petrol station | stacja benzynowa | f | ⛽ | Paramos en la {gasolinera}. | We'll stop at the petrol station. | Zatrzymamy się na stacji benzynowej. | la gasolina = petrol.
el aparcamiento | car park | parking | m | 🅿️ | No hay {aparcamiento} en el centro. | There's no parking in the centre. | W centrum nie ma parkingu. | aparcar = to park. Latin America: el estacionamiento.
perderse | to get lost | zgubić się | v | 🧭 | Es muy fácil {perderse} en el centro. | It's very easy to get lost in the centre. | W centrum bardzo łatwo się zgubić. | Like Polish "zgubić się" — the same "się"!
el monumento | monument; sight | zabytek; pomnik | m | 🗿 | Visitamos los {monumentos} más famosos. | We visit the most famous sights. | Zwiedzamy najsłynniejsze zabytki. | Any famous old building, not only a statue.
la catedral | cathedral | katedra | f | ⛪ | La {catedral} de Sevilla es enorme. | Seville Cathedral is huge. | Katedra w Sewilli jest ogromna. | Like Polish "katedra".
la biblioteca | library | biblioteka | f | 📚 | Estudio en la {biblioteca}. | I study in the library. | Uczę się w bibliotece. | Like Polish "biblioteka". Careful: la librería = bookshop!
la librería | bookshop | księgarnia | f | 📕 | Compro libros en la {librería}. | I buy books at the bookshop. | Kupuję książki w księgarni. | False friend: not a library (biblioteca)!
`,
  },
  {
    id: 'u26',
    level: 'A2',
    emoji: '🎭',
    title: { en: 'Free time', pl: 'Czas wolny' },
    items: `
el tiempo libre | free time | czas wolny | m | 🎭 | ¿Qué haces en tu {tiempo libre}? | What do you do in your free time? | Co robisz w wolnym czasie? | libre = free (not "for free" — that's gratis).
el libro | book | książka | m | 📖 | Estoy leyendo un {libro} buenísimo. | I'm reading a great book. | Czytam świetną książkę. | Like "library" (but that's biblioteca!).
la película | film | film | f | 🎬 | Vamos a ver una {película}. | Let's watch a film. | Obejrzyjmy film. | Feminine. Like "pellicle", a thin film.
el cine | cinema | kino | m | 🍿 | ¿Vamos al {cine} esta noche? | Shall we go to the cinema tonight? | Idziemy dziś wieczorem do kina? | Masculine, unlike Polish "kino".
la canción | song | piosenka | f | 🎶 | Esta {canción} es preciosa. | This song is beautiful. | Ta piosenka jest piękna. | -ción. cantar = to sing.
cantar | to sing | śpiewać | v | 🎤 | Mi hermana {canta} muy bien. | My sister sings very well. | Moja siostra bardzo dobrze śpiewa. | Like "cantata".
bailar | to dance | tańczyć | v | 💃 | ¿Quieres {bailar} conmigo? | Do you want to dance with me? | Zatańczysz ze mną? | el baile = dance: flamenco, salsa, sevillanas…
el deporte | sport | sport | m | ⚽ | Hago {deporte} tres veces por semana. | I do sport three times a week. | Uprawiam sport trzy razy w tygodniu. | hacer deporte = uprawiać sport.
el fútbol | football | piłka nożna | m | ⚽ | El {fútbol} es muy popular en España. | Football is very popular in Spain. | Piłka nożna jest bardzo popularna w Hiszpanii. | jugar al fútbol = grać w piłkę.
nadar | to swim | pływać | v | 🏊 | Mi hijo aprende a {nadar}. | My son is learning to swim. | Mój syn uczy się pływać. | la natación = swimming (the sport).
correr | to run | biegać | v | 🏃 | {Corro} todas las mañanas. | I run every morning. | Biegam każdego ranka. | Roll the rr! Like "courier".
pasear | to go for a walk | spacerować | v | 🚶 | Me gusta {pasear} por la playa. | I like walking along the beach. | Lubię spacerować po plaży. | el paseo = walk; promenade. dar un paseo = iść na spacer.
el gimnasio | gym | siłownia | m | 🏋️ | Voy al {gimnasio} los lunes. | I go to the gym on Mondays. | W poniedziałki chodzę na siłownię. | False friend for Poles: not a school (gimnazjum)!
la piscina | swimming pool | basen | f | 🏊 | Hay una {piscina} en el hotel. | There's a pool in the hotel. | W hotelu jest basen. | From Latin piscis (fish).
el concierto | concert | koncert | m | 🎸 | El {concierto} empieza a las diez. | The concert starts at ten. | Koncert zaczyna się o dziesiątej. | Like Polish "koncert".
la foto | photo | zdjęcie | f | 📷 | ¿Nos haces una {foto}? | Will you take a photo of us? | Zrobisz nam zdjęcie? | Feminine despite the -o (short for la fotografía). Also la moto, la radio.
el juego | game | gra | m | 🎲 | Es un {juego} muy divertido. | It's a very fun game. | To bardzo zabawna gra. | jugar = to play. los Juegos Olímpicos = the Olympic Games.
divertido / divertida | fun; funny | zabawny; fajny | adj | 😄 | La fiesta fue muy {divertida}. | The party was great fun. | Impreza była bardzo fajna. | divertirse = to have fun (bawić się).
aburrido / aburrida | boring; bored | nudny; znudzony | adj | 🥱 | La película es muy {aburrida}. | The film is very boring. | Film jest bardzo nudny. | With ser = boring; with estar = bored: estoy aburrida = nudzę się.
el plan | plan | plan | m | 🗒️ | ¿Tienes {planes} para el sábado? | Do you have plans for Saturday? | Masz plany na sobotę? | Like Polish "plan".
quedar | to meet up; to arrange to meet | umawiać się; spotykać się | v | 📍 | ¿{Quedamos} a las ocho? | Shall we meet at eight? | Spotkamy się o ósmej? | Very common in Spain: quedar con amigos. Also "to be left": no queda pan.
la invitación | invitation | zaproszenie | f | 💌 | Gracias por la {invitación}. | Thanks for the invitation. | Dziękuję za zaproszenie. | invitar = to invite; also "to treat": te invito = ja stawiam.
`,
  },
  {
    id: 'u27',
    level: 'A2',
    emoji: '💗',
    title: { en: 'Feelings & character', pl: 'Uczucia i charakter' },
    items: `
contento / contenta | happy; pleased | zadowolony / zadowolona | adj | 😊 | Estoy muy {contenta} con mi trabajo. | I'm very happy with my job. | Jestem bardzo zadowolona z pracy. | With estar: a mood. Like "content".
feliz | happy | szczęśliwy | adj | 😁 | Soy muy {feliz} aquí. | I'm very happy here. | Jestem tu bardzo szczęśliwa. | Same for m and f. Plural: felices. ¡Feliz cumpleaños!
triste | sad | smutny | adj | 😢 | ¿Por qué estás tan {triste}? | Why are you so sad? | Dlaczego jesteś taka smutna? | Same for m and f.
nervioso / nerviosa | nervous; worked up | zdenerwowany; nerwowy | adj | 😬 | Estoy {nerviosa} por el examen. | I'm nervous about the exam. | Denerwuję się egzaminem. | ponerse nervioso = zdenerwować się.
enfadado / enfadada | angry | zły; zdenerwowany | adj | 😠 | Mi jefe está muy {enfadado}. | My boss is very angry. | Mój szef jest bardzo zły. | Latin America: enojado. enfadarse = to get angry.
preocupado / preocupada | worried | zmartwiony / zmartwiona | adj | 😟 | Estoy {preocupada} por mi madre. | I'm worried about my mother. | Martwię się o mamę. | No te preocupes = nie martw się.
simpático / simpática | nice; friendly | sympatyczny; miły | adj | 😊 | Tu novio es muy {simpático}. | Your boyfriend is very nice. | Twój chłopak jest bardzo sympatyczny. | Just like Polish "sympatyczny"! Not English "sympathetic".
antipático / antipática | unpleasant; unfriendly | niesympatyczny; niemiły | adj | 😒 | El camarero es un poco {antipático}. | The waiter is a bit unfriendly. | Kelner jest trochę niemiły. | The opposite of simpático.
amable | kind | uprzejmy; miły | adj | 🤗 | Es usted muy {amable}. | You're very kind. | Pan jest bardzo uprzejmy. | Same for m and f. Like "amiable".
inteligente | intelligent; clever | inteligentny | adj | 🧠 | Tu hija es muy {inteligente}. | Your daughter is very clever. | Twoja córka jest bardzo inteligentna. | Same for m and f.
tímido / tímida | shy | nieśmiały / nieśmiała | adj | 🙈 | De niña era muy {tímida}. | As a child I was very shy. | Jako dziecko byłam bardzo nieśmiała. | Like "timid". de niña = jako dziewczynka.
el amor | love | miłość | m | ❤️ | El {amor} es ciego. | Love is blind. | Miłość jest ślepa. | Masculine. Like "amorous". mi amor = kochanie.
el miedo | fear | strach | m | 😨 | Tengo {miedo} a las arañas. | I'm scared of spiders. | Boję się pająków. | tener miedo = bać się (lit. "have fear").
la alegría | joy; happiness | radość | f | 🎊 | ¡Qué {alegría} verte! | How lovely to see you! | Jak się cieszę, że cię widzę! | alegre = cheerful.
reír / reírse | to laugh | śmiać się | v | 😂 | Siempre nos {reímos} mucho juntos. | We always laugh a lot together. | Zawsze dużo się razem śmiejemy. | río, ríes, ríe… Usually with "se", like Polish "śmiać się".
llorar | to cry | płakać | v | 😭 | El bebé {llora} mucho. | The baby cries a lot. | Niemowlę dużo płacze. | ll = j.
sentirse | to feel (well, ill…) | czuć się | v | 💭 | Hoy me {siento} mucho mejor. | Today I feel much better. | Dziś czuję się dużo lepiej. | e → ie: me siento. Exactly like Polish "czuć się"!
el humor | mood; humour | humor; nastrój | m | 🎭 | Hoy estoy de buen {humor}. | I'm in a good mood today. | Mam dziś dobry humor. | Like Polish "humor" — both meanings! Silent h.
celoso / celosa | jealous | zazdrosny / zazdrosna | adj | 😤 | Mi novio es muy {celoso}. | My boyfriend is very jealous. | Mój chłopak jest bardzo zazdrosny. | los celos = jealousy (always plural).
la sorpresa | surprise | niespodzianka; zaskoczenie | f | 🎁 | Tengo una {sorpresa} para ti. | I have a surprise for you. | Mam dla ciebie niespodziankę. | Like "surprise".
`,
  },
  {
    id: 'u28',
    level: 'A2',
    emoji: '📱',
    title: { en: 'Technology', pl: 'Technologia' },
    items: `
el móvil | mobile phone | komórka | m | 📱 | Me he dejado el {móvil} en casa. | I've left my phone at home. | Zostawiłam komórkę w domu. | Latin America: el celular.
el mensaje | message | wiadomość | m | 💬 | Te mando un {mensaje}. | I'll send you a message. | Wyślę ci wiadomość. | Like "message".
mandar | to send; to order | wysyłać; kazać | v | 📤 | ¿Me {mandas} la foto? | Will you send me the photo? | Wyślesz mi to zdjęcie? | Also "enviar". Like "mandate".
internet | internet | internet | m | 🌐 | No hay {internet} en el hotel. | There's no internet in the hotel. | W hotelu nie ma internetu. | Usually without an article. Wi-Fi = el wifi.
el correo electrónico | email | e-mail; poczta elektroniczna | m | 📧 | ¿Cuál es tu {correo electrónico}? | What's your email address? | Jaki jest twój adres e-mail? | Also "el email" or just "el correo".
la contraseña | password | hasło | f | 🔐 | He olvidado la {contraseña}. | I've forgotten the password. | Zapomniałam hasła. | contra + seña (sign).
la pantalla | screen | ekran | f | 🖥️ | La {pantalla} está rota. | The screen is broken. | Ekran jest rozbity. | ll = j.
la aplicación | app | aplikacja | f | 📲 | Descarga esta {aplicación}. | Download this app. | Pobierz tę aplikację. | Short: la app. -ción = -cja.
descargar | to download | pobierać | v | ⬇️ | Voy a {descargar} la película. | I'm going to download the film. | Pobiorę ten film. | Literally "unload". cargar = to charge (a battery).
cargar | to charge; to load | ładować | v | 🔋 | Tengo que {cargar} el móvil. | I have to charge my phone. | Muszę naładować komórkę. | el cargador = charger.
la batería | battery | bateria | f | 🔋 | Me queda poca {batería}. | My battery is low. | Mam mało baterii. | Also the drums. A small battery = la pila.
funcionar | to work (machines) | działać | v | ⚙️ | Mi portátil no {funciona} bien. | My laptop isn't working properly. | Mój laptop nie działa dobrze. | For people, "trabajar". Like "function".
la red | network; net | sieć | f | 🕸️ | Paso mucho tiempo en las {redes} sociales. | I spend a lot of time on social media. | Spędzam dużo czasu w mediach społecznościowych. | las redes sociales = social media.
la página web | website | strona internetowa | f | 🌐 | Mira la {página web} del hotel. | Look at the hotel's website. | Zobacz stronę internetową hotelu. | la página = page.
el vídeo | video | film; nagranie | m | 🎥 | Mira este {vídeo}, es muy gracioso. | Watch this video, it's really funny. | Obejrzyj ten filmik, jest bardzo śmieszny. | Spain writes vídeo; Latin America video.
grabar | to record | nagrywać | v | 🎙️ | ¿Puedo {grabar} la clase? | Can I record the class? | Mogę nagrać zajęcia? | la grabación = recording.
el portátil | laptop | laptop | m | 💻 | Trabajo con mi {portátil}. | I work on my laptop. | Pracuję na laptopie. | Literally "portable".
la impresora | printer | drukarka | f | 🖨️ | La {impresora} no tiene papel. | The printer has no paper. | W drukarce nie ma papieru. | imprimir = to print.
el teclado | keyboard | klawiatura | m | ⌨️ | Este {teclado} no tiene la ñ. | This keyboard doesn't have ñ. | Ta klawiatura nie ma litery ñ. | la tecla = a key on a keyboard.
conectar | to connect | łączyć; podłączać | v | 🔌 | No me puedo {conectar} a internet. | I can't connect to the internet. | Nie mogę połączyć się z internetem. | conectarse = to go online.
subir | to go up; to upload | wchodzić (w górę); wrzucać | v | ⬆️ | Voy a {subir} las fotos a Instagram. | I'm going to upload the photos to Instagram. | Wrzucę zdjęcia na Instagram. | Also "to go up": subir la escalera. The opposite: bajar.
borrar | to delete; to erase | usuwać; wymazywać | v | 🗑️ | {Borra} ese mensaje, por favor. | Delete that message, please. | Usuń tę wiadomość, proszę. | la goma de borrar = rubber (gumka).
`,
  },
  {
    id: 'u29',
    level: 'A2',
    emoji: '🩺',
    title: { en: "At the doctor's", pl: 'U lekarza' },
    items: `
la cita | appointment; date | wizyta; spotkanie; randka | f | 📅 | Tengo {cita} con el médico. | I have a doctor's appointment. | Mam wizytę u lekarza. | Also a romantic date and a quotation.
el centro de salud | health centre | przychodnia | m | 🏥 | El {centro de salud} abre a las ocho. | The health centre opens at eight. | Przychodnia jest otwarta od ósmej. | Your local GP practice in Spain.
la enfermera / el enfermero | nurse | pielęgniarka / pielęgniarz | f | 👩‍⚕️ | La {enfermera} es muy amable. | The nurse is very kind. | Pielęgniarka jest bardzo miła. | From enfermo (ill).
la receta | prescription; recipe | recepta; przepis | f | 📝 | Necesito una {receta} para este medicamento. | I need a prescription for this medicine. | Potrzebuję recepty na ten lek. | Two meanings: prescription and recipe. Like Polish "recepta"!
el medicamento | medicine; drug | lek | m | 💊 | Toma este {medicamento} tres veces al día. | Take this medicine three times a day. | Bierz ten lek trzy razy dziennie. | Also "la medicina".
la pastilla | pill; tablet | tabletka | f | 💊 | Tómate una {pastilla} para el dolor. | Take a pill for the pain. | Weź tabletkę przeciwbólową. | Like Polish "pastylka"!
el resfriado | cold | przeziębienie | m | 🤧 | Tengo un {resfriado} horrible. | I have a horrible cold. | Mam okropne przeziębienie. | False friend for English speakers: estar constipado also means to have a cold!
la gripe | flu | grypa | f | 🤒 | Mi hijo tiene la {gripe}. | My son has the flu. | Mój syn ma grypę. | Like Polish "grypa".
la tos | cough | kaszel | f | 😷 | Tengo {tos} desde hace una semana. | I've had a cough for a week. | Od tygodnia mam kaszel. | Feminine. toser = to cough.
la alergia | allergy | alergia | f | 🤧 | Tengo {alergia} al polen. | I'm allergic to pollen. | Mam alergię na pyłki. | tener alergia a = mieć alergię na.
el seguro | insurance | ubezpieczenie | m | 📄 | ¿Tiene {seguro} médico? | Do you have health insurance? | Ma pani ubezpieczenie zdrowotne? | As an adjective, seguro / segura = sure; safe.
la urgencia | emergency | nagły wypadek | f | 🚨 | Es una {urgencia}. | It's an emergency. | To nagły wypadek. | las urgencias = A&E (SOR).
la ambulancia | ambulance | karetka | f | 🚑 | Llama a una {ambulancia}. | Call an ambulance. | Wezwij karetkę. | The emergency number in Spain: 112.
la herida | wound; injury | rana | f | 🩹 | La {herida} no es grave. | The wound isn't serious. | Rana nie jest poważna. | False friend: Spanish "la rana" is a frog! herir = to wound.
grave | serious | poważny | adj | ⚠️ | No es nada {grave}. | It's nothing serious. | To nic poważnego. | Like "grave". A serious person is "serio".
romperse | to break (a bone) | złamać (sobie) | v | 🦴 | Mi hermano se {rompió} la pierna. | My brother broke his leg. | Mój brat złamał nogę. | Like Polish: złamać sobie nogę = romperse la pierna. roto = broken.
el síntoma | symptom | objaw | m | 📋 | ¿Qué {síntomas} tiene? | What symptoms do you have? | Jakie ma pani objawy? | Masculine, like el problema.
mejorar | to improve; to get better | poprawiać (się); zdrowieć | v | 📈 | El paciente {mejora} poco a poco. | The patient is getting better little by little. | Pacjent powoli zdrowieje. | ¡Que te mejores! = Get well soon!
el paciente / la paciente | patient | pacjent / pacjentka | m | 🛏️ | El médico habla con el {paciente}. | The doctor is talking to the patient. | Lekarz rozmawia z pacjentem. | Also an adjective: paciente = patient.
respirar | to breathe | oddychać | v | 🌬️ | {Respire} hondo, por favor. | Breathe in deeply, please. | Proszę głęboko oddychać. | Like "respiration".
la tensión | blood pressure; tension | ciśnienie | f | 🩺 | Tengo la {tensión} alta. | I have high blood pressure. | Mam wysokie ciśnienie. | Also "la presión".
`,
  },
  {
    id: 'u30',
    level: 'A2',
    emoji: '👷',
    title: { en: 'Jobs', pl: 'Zawody' },
    items: `
el abogado / la abogada | lawyer | prawnik / prawniczka; adwokat | m | ⚖️ | Mi hermana es {abogada}. | My sister is a lawyer. | Moja siostra jest prawniczką. | Like "advocate". No article with jobs: es abogada.
el ingeniero / la ingeniera | engineer | inżynier | m | 👷 | Mi padre es {ingeniero}. | My father is an engineer. | Mój tata jest inżynierem. | Like Polish "inżynier".
el cocinero / la cocinera | cook; chef | kucharz / kucharka | m | 🧑‍🍳 | El {cocinero} es de Bilbao. | The cook is from Bilbao. | Kucharz jest z Bilbao. | From cocinar.
el periodista / la periodista | journalist | dziennikarz / dziennikarka | m | 📰 | Quiero ser {periodista}. | I want to be a journalist. | Chcę zostać dziennikarką. | From el periódico (newspaper). -ista doesn't change.
el dependiente / la dependienta | shop assistant | sprzedawca / sprzedawczyni | m | 🛍️ | La {dependienta} me ayuda con la talla. | The shop assistant helps me with the size. | Sprzedawczyni pomaga mi dobrać rozmiar. | Someone who works in a shop.
el conductor / la conductora | driver | kierowca | m | 🚌 | El {conductor} del autobús es muy simpático. | The bus driver is very nice. | Kierowca autobusu jest bardzo miły. | conducir = to drive (in Spain); manejar in Latin America.
el empleado / la empleada | employee | pracownik / pracownica | m | 🧑‍💼 | La empresa tiene cien {empleados}. | The company has a hundred employees. | Firma ma stu pracowników. | Like "employee". el empleo = employment.
el dentista / la dentista | dentist | dentysta / dentystka | m | 🦷 | Tengo cita con el {dentista}. | I have an appointment with the dentist. | Mam wizytę u dentysty. | -ista doesn't change.
el artista / la artista | artist | artysta / artystka | m | 🎨 | Picasso fue un gran {artista}. | Picasso was a great artist. | Picasso był wielkim artystą. | Picasso was born in Málaga.
el arquitecto / la arquitecta | architect | architekt / architektka | m | 📐 | Gaudí fue un {arquitecto} genial. | Gaudí was a brilliant architect. | Gaudí był genialnym architektem. | Gaudí designed the Sagrada Família in Barcelona.
el cantante / la cantante | singer | piosenkarz / piosenkarka | m | 🎤 | Shakira es una {cantante} colombiana. | Shakira is a Colombian singer. | Shakira jest kolumbijską piosenkarką. | From cantar.
el funcionario / la funcionaria | civil servant | urzędnik / urzędniczka | m | 🏛️ | Trabaja de {funcionaria} en el ayuntamiento. | She works as a civil servant at the town hall. | Pracuje jako urzędniczka w ratuszu. | trabajar de = pracować jako. A job for life in Spain.
el agricultor / la agricultora | farmer | rolnik / rolniczka | m | 🚜 | Mi abuelo era {agricultor}. | My grandfather was a farmer. | Mój dziadek był rolnikiem. | Like "agriculture".
el peluquero / la peluquera | hairdresser | fryzjer / fryzjerka | m | 💇 | Mi {peluquera} es un genio. | My hairdresser is a genius. | Moja fryzjerka jest geniuszem. | From el pelo. la peluquería = the hairdresser's.
el oficio | trade; occupation | zawód; fach | m | 🔧 | Mi abuelo me enseñó su {oficio}. | My grandfather taught me his trade. | Dziadek nauczył mnie swojego fachu. | A manual trade; a profession = la profesión.
la profesión | profession | zawód | f | 🧑‍💼 | ¿Cuál es tu {profesión}? | What's your profession? | Jaki jest twój zawód? | In conversation, "¿a qué te dedicas?" is more natural.
¿a qué te dedicas? | what do you do (for a living)? | czym się zajmujesz? | phr | 💼 | Y tú, ¿{a qué te dedicas}? | And what do you do? | A ty czym się zajmujesz? | The natural way to ask about someone's job. Answer: Soy enfermera / Trabajo en un banco.
jubilado / jubilada | retired | emeryt / emerytka; na emeryturze | adj | 👴 | Mis padres están {jubilados}. | My parents are retired. | Moi rodzice są na emeryturze. | la jubilación = retirement — the same root as "jubilee" (rejoicing!).
el paro | unemployment | bezrobocie | m | 📉 | Mi primo está en el {paro}. | My cousin is unemployed. | Mój kuzyn jest bezrobotny. | estar en el paro = być bezrobotnym. From parar (to stop).
el contrato | contract | umowa; kontrakt | m | 📄 | Firmo el {contrato} mañana. | I'm signing the contract tomorrow. | Jutro podpisuję umowę. | firmar = to sign.
`,
  },
  {
    id: 'u31',
    level: 'A2',
    emoji: '🎉',
    title: { en: 'Relationships & celebrations', pl: 'Relacje i uroczystości' },
    items: `
el cumpleaños | birthday | urodziny | m | 🎂 | Hoy es mi {cumpleaños}. | Today is my birthday. | Dziś są moje urodziny. | cumplir años = to turn (an age): cumplo treinta = kończę trzydzieści lat.
la boda | wedding | ślub; wesele | f | 💒 | Vamos a la {boda} de mi prima. | We're going to my cousin's wedding. | Idziemy na ślub mojej kuzynki. | Both "ślub" and "wesele" in one word.
casarse | to get married | brać ślub; żenić się; wychodzić za mąż | v | 💍 | Nos {casamos} en junio. | We're getting married in June. | Bierzemy ślub w czerwcu. | casarse con alguien. One verb for both "żenić się" and "wychodzić za mąż"!
el regalo | present; gift | prezent | m | 🎁 | Le compramos un {regalo} a mamá. | We're buying Mum a present. | Kupujemy mamie prezent. | regalar = to give as a present.
celebrar | to celebrate | świętować | v | 🥂 | Vamos a {celebrar} tu éxito. | Let's celebrate your success. | Uczcijmy twój sukces. | el éxito = success (not exit!).
la Navidad | Christmas | Boże Narodzenie | f | 🎄 | En {Navidad} vamos a casa de mis padres. | At Christmas we go to my parents' place. | Na Boże Narodzenie jedziemy do rodziców. | ¡Feliz Navidad! In Spain, presents also come on 6 January from the Three Kings.
la Nochevieja | New Year's Eve | sylwester | f | 🍇 | En {Nochevieja} comemos doce uvas. | On New Year's Eve we eat twelve grapes. | W sylwestra jemy dwanaście winogron. | One grape at each stroke of midnight, for luck!
el beso | kiss | pocałunek; buziak | m | 😘 | Dale un {beso} a tu madre. | Give your mum a kiss. | Daj mamie buziaka. | Spaniards greet with two kisses (dos besos), one on each cheek.
el abrazo | hug | uścisk; przytulenie | m | 🤗 | Un {abrazo} muy fuerte. | A big hug. | Mocno ściskam. | How Spaniards end messages: un abrazo = serdecznie pozdrawiam.
la pareja | couple; partner | para; partner / partnerka | f | 💑 | Son una {pareja} muy feliz. | They're a very happy couple. | Są bardzo szczęśliwą parą. | mi pareja = my partner (for both sexes).
invitar | to invite; to treat | zapraszać; stawiać | v | 🍻 | Hoy te {invito} yo. | Today it's on me. | Dziś ja stawiam. | Also "to pay for someone": te invito a un café.
conocerse | to meet; to know each other | poznać się; znać się | v | 🤝 | Nos {conocimos} en Madrid. | We met in Madrid. | Poznaliśmy się w Madrycie. | In the past tense, conocer = to meet for the first time.
enamorarse | to fall in love | zakochać się | v | 😍 | Me {enamoré} de él en Sevilla. | I fell in love with him in Seville. | Zakochałam się w nim w Sewilli. | enamorarse de alguien. estar enamorada = być zakochaną.
separarse | to separate; to split up | rozstać się | v | 💔 | Mis padres se {separaron} el año pasado. | My parents split up last year. | Moi rodzice rozstali się w zeszłym roku. | divorciarse = to divorce.
la relación | relationship | związek; relacja | f | 💞 | Tenemos una {relación} muy buena. | We have a very good relationship. | Mamy bardzo dobre relacje. | -ción = -cja.
la tradición | tradition | tradycja | f | 🏮 | Es una {tradición} muy antigua. | It's a very old tradition. | To bardzo stara tradycja. | -ción = -cja.
felicidades | congratulations; happy birthday | gratulacje; wszystkiego najlepszego | int | 🥳 | ¡{Felicidades} por el nuevo trabajo! | Congratulations on the new job! | Gratulacje z okazji nowej pracy! | For birthdays too. From feliz.
el brindis | toast (with drinks) | toast | m | 🥂 | Hago un {brindis} por los novios. | I'd like to propose a toast to the bride and groom. | Wznoszę toast za młodą parę. | And everyone says: ¡Salud!
la vela | candle; sail | świeca; świeczka; żagiel | f | 🕯️ | Sopla las {velas}. | Blow out the candles. | Zdmuchnij świeczki. | Also a sail.
el santo | saint; name day | święty; imieniny | m | 😇 | Hoy es mi {santo}. | Today is my name day. | Dziś mam imieniny. | As in Poland, some Spaniards celebrate name days too.
`,
  },
  {
    id: 'u32',
    level: 'A2',
    emoji: '⏳',
    title: { en: 'Talking about time', pl: 'Mówienie o czasie' },
    items: `
el pasado | past | przeszłość | m | ⏪ | El {pasado} es pasado. | What's done is done. | Co było, minęło. | Also "last": el año pasado = w zeszłym roku.
el futuro | future | przyszłość | m | 🔮 | ¿Qué planes tienes para el {futuro}? | What plans do you have for the future? | Jakie masz plany na przyszłość? | Like "future".
el presente | present | teraźniejszość | m | ⏺️ | Hay que vivir el {presente}. | You have to live in the present. | Trzeba żyć chwilą. | Also "present" = here (obecny).
el momento | moment | chwila; moment | m | ⏱️ | Un {momento}, por favor. | One moment, please. | Chwileczkę, proszę. | en este momento = right now.
la vez | time (occasion) | raz | f | 🔁 | Llámame otra {vez} mañana. | Call me again tomorrow. | Zadzwoń do mnie jeszcze raz jutro. | una vez = once, dos veces = twice, a veces = sometimes.
antes | before; earlier | przedtem; wcześniej | adv | ⏮️ | {Antes} vivía en Varsovia. | I used to live in Warsaw. | Kiedyś mieszkałam w Warszawie. | antes de + infinitive: antes de comer = przed jedzeniem.
después | after; afterwards; later | potem; później | adv | ⏭️ | Primero comemos y {después} vamos al cine. | First we eat and then we go to the cinema. | Najpierw jemy, a potem idziemy do kina. | después de + infinitive: después de comer = po jedzeniu.
luego | then; later | potem; później | adv | 🔜 | Te llamo {luego}. | I'll call you later. | Zadzwonię później. | hasta luego = see you later.
mientras | while | podczas gdy; kiedy | conj | ⏳ | Escucho música {mientras} cocino. | I listen to music while I cook. | Słucham muzyki, kiedy gotuję. | mientras tanto = meanwhile.
cuando | when | kiedy; gdy | conj | ⏰ | {Cuando} llego a casa, me ducho. | When I get home, I have a shower. | Kiedy wracam do domu, biorę prysznic. | In questions it takes an accent: ¿cuándo?
desde | since; from | od | prep | 📍 | Vivo aquí {desde} 2020. | I've lived here since 2020. | Mieszkam tu od 2020 roku. | desde hace = for (up to now): desde hace dos años = od dwóch lat.
hasta | until; up to; even | do; aż do | prep | 🏁 | Trabajo {hasta} las seis. | I work until six. | Pracuję do szóstej. | hasta luego, hasta mañana = see you later / tomorrow.
durante | during; for | podczas; przez | prep | ⏲️ | Viví en Londres {durante} dos años. | I lived in London for two years. | Mieszkałam w Londynie przez dwa lata. | Like "during".
hace… | ago | temu | phr | ⏪ | Llegué {hace} dos días. | I arrived two days ago. | Przyjechałam dwa dni temu. | hace + time = ago: hace un año = rok temu. It's the verb hacer!
a tiempo | on time | na czas | phr | ⏰ | El tren llega {a tiempo}. | The train is arriving on time. | Pociąg przyjeżdża na czas. | Punctual = puntual.
la próxima vez | next time | następnym razem | phr | ➡️ | {La próxima vez} te invito yo. | Next time it's on me. | Następnym razem ja stawiam. | próximo / próxima = next.
el año pasado | last year | w zeszłym roku | phr | 📆 | {El año pasado} fui a México. | Last year I went to Mexico. | W zeszłym roku pojechałam do Meksyku. | Also la semana pasada, el mes pasado.
de repente | suddenly | nagle | adv | ⚡ | {De repente} empezó a llover. | Suddenly it started to rain. | Nagle zaczęło padać. | Like "repent"? No — from Latin repens, sudden.
a menudo | often | często | adv | 🔁 | Voy a Madrid {a menudo}. | I often go to Madrid. | Często jeżdżę do Madrytu. | Also "con frecuencia" and "muchas veces".
enseguida | right away | zaraz; od razu | adv | ⚡ | {Enseguida} vuelvo. | I'll be right back. | Zaraz wracam. | Also written "en seguida".
el siglo | century | wiek; stulecie | m | 🏛️ | Este edificio es del {siglo} XVI. | This building is from the 16th century. | Ten budynek pochodzi z XVI wieku. | Centuries are written in Roman numerals: el siglo XXI (veintiuno).
la década | decade | dekada | f | 📅 | En la última {década} todo ha cambiado. | In the last decade everything has changed. | W ostatniej dekadzie wszystko się zmieniło. | Like Polish "dekada".
ahora mismo | right now | w tej chwili; zaraz | phr | ⏱️ | Estoy ocupada {ahora mismo}. | I'm busy right now. | W tej chwili jestem zajęta. | mismo adds emphasis: aquí mismo = right here.
tardar | to take (time); to be long | zajmować (czas); długo trwać | v | ⌛ | ¿Cuánto {tardas} en llegar? | How long does it take you to get there? | Ile czasu zajmuje ci dojazd? | No tardo nada = I won't be long.
`,
  },
  {
    id: 'u33',
    level: 'A2',
    emoji: '🌄',
    title: { en: 'Countryside & animals', pl: 'Wieś i zwierzęta' },
    items: `
el pueblo | village; small town; people | wieś; miasteczko; naród | m | 🏡 | Mi madre es de un {pueblo} pequeño. | My mother is from a small village. | Moja mama pochodzi z małej wioski. | Also "a people": el pueblo español.
el lago | lake | jezioro | m | 🏞️ | Nadamos en el {lago}. | We swim in the lake. | Pływamy w jeziorze. | Like "lagoon".
el bosque | forest; woods | las | m | 🌲 | Paseamos por el {bosque}. | We walk in the woods. | Spacerujemy po lesie. | Like "bouquet" (originally a small wood).
la isla | island | wyspa | f | 🏝️ | Mallorca es una {isla} preciosa. | Majorca is a beautiful island. | Majorka to piękna wyspa. | Like "isle". The s is pronounced: [ˈisla].
la costa | coast | wybrzeże | f | 🌊 | Vivimos en la {costa}. | We live on the coast. | Mieszkamy na wybrzeżu. | Costa Brava, Costa del Sol…
la tierra | earth; land; soil | ziemia | f | 🌍 | La {tierra} está muy seca. | The soil is very dry. | Ziemia jest bardzo sucha. | la Tierra = the Earth. Roll the rr!
la vaca | cow | krowa | f | 🐄 | Hay {vacas} en el campo. | There are cows in the field. | Na polu są krowy. | Sounds exactly like "baca" (roof rack): b and v are the same sound in Spanish!
el caballo | horse | koń | m | 🐴 | Mi hija monta a {caballo}. | My daughter rides horses. | Moja córka jeździ konno. | Like "cavalry". ll = j.
la oveja | sheep | owca | f | 🐑 | El pastor tiene cien {ovejas}. | The shepherd has a hundred sheep. | Pasterz ma sto owiec. | Related to Polish "owca" — the same ancient root!
el cerdo | pig; pork | świnia; wieprzowina | m | 🐖 | No como {cerdo}. | I don't eat pork. | Nie jem wieprzowiny. | Jamón ibérico comes from the black Iberian pig.
el pez | fish (alive) | ryba | m | 🐠 | Hay muchos {peces} en el río. | There are lots of fish in the river. | W rzece jest dużo ryb. | A live fish = el pez; fish to eat = el pescado.
la planta | plant; floor | roślina; piętro | f | 🪴 | Riego las {plantas} cada día. | I water the plants every day. | Codziennie podlewam rośliny. | Also a floor: la planta baja = ground floor.
el calor | heat | upał; ciepło | m | 🌡️ | No soporto el {calor}. | I can't stand the heat. | Nie znoszę upału. | hace calor = jest gorąco; tengo calor = jest mi gorąco.
la tormenta | storm | burza | f | ⛈️ | Esta noche hay {tormenta}. | There's a storm tonight. | Dziś w nocy będzie burza. | Like "torment".
el grado | degree | stopień | m | 🌡️ | Estamos a cuarenta {grados}. | It's forty degrees. | Jest czterdzieści stopni. | Summer in Seville!
seco / seca | dry | suchy / sucha | adj | 🏜️ | El clima de Madrid es muy {seco}. | The climate in Madrid is very dry. | Klimat Madrytu jest bardzo suchy. | Also "dry" for wine: vino seco.
húmedo / húmeda | humid; damp | wilgotny | adj | 💧 | En Bilbao el aire es muy {húmedo}. | In Bilbao the air is very humid. | W Bilbao powietrze jest bardzo wilgotne. | Silent h.
el clima | climate | klimat | m | 🌤️ | Me encanta el {clima} de Valencia. | I love the climate in Valencia. | Uwielbiam klimat Walencji. | Masculine despite the -a, like el problema.
nublado / nublada | cloudy | pochmurny | adj | ☁️ | Hoy está {nublado}. | It's cloudy today. | Dziś jest pochmurno. | From la nube.
despejado / despejada | clear (sky) | bezchmurny | adj | 🌤️ | Mañana el cielo estará {despejado}. | Tomorrow the sky will be clear. | Jutro niebo będzie bezchmurne. | From despejar = to clear.
la granja | farm | gospodarstwo; farma | f | 🚜 | Pasamos el verano en una {granja}. | We spend the summer on a farm. | Spędzamy lato w gospodarstwie. | Like "grange".
la hoja | leaf; sheet (of paper) | liść; kartka | f | 🍁 | En otoño caen las {hojas}. | In autumn the leaves fall. | Jesienią spadają liście. | Silent h, j = ch: [ˈoxa].
`,
  },
  {
    id: 'u34',
    level: 'B1',
    emoji: '🗣️',
    title: { en: 'Opinions & discussion', pl: 'Opinie i dyskusja' },
    items: `
la opinión | opinion | opinia; zdanie | f | 💭 | En mi {opinión}, es un error. | In my opinion, it's a mistake. | Moim zdaniem to błąd. | Also: para mí… = dla mnie…
opinar | to think; to have an opinion | uważać; sądzić | v | 🗣️ | ¿Qué {opinas} de su idea? | What do you think of his idea? | Co sądzisz o jego pomyśle? | opinar que… = uważać, że…
la razón | reason; being right | powód; racja | f | ✔️ | En eso tienes toda la {razón}. | You're absolutely right about that. | W tym masz całkowitą rację. | tener razón = mieć rację — exactly like Polish!
el punto de vista | point of view | punkt widzenia | m | 👁️ | Entiendo tu {punto de vista}. | I understand your point of view. | Rozumiem twój punkt widzenia. | A word-for-word match with Polish!
el argumento | argument (reason); plot | argument; fabuła | m | 🧩 | Es un {argumento} muy convincente. | It's a very convincing argument. | To bardzo przekonujący argument. | Also the plot of a film. A quarrel is "una discusión".
la discusión | discussion; argument (quarrel) | dyskusja; kłótnia | f | 🗯️ | Tuvimos una {discusión} muy fuerte. | We had a big argument. | Bardzo się pokłóciliśmy. | Often a heated row, not just a discussion.
discutir | to discuss; to argue | dyskutować; kłócić się | v | 🗯️ | Mis padres {discuten} mucho. | My parents argue a lot. | Moi rodzice często się kłócą. | The context tells you whether it's polite or heated.
convencer | to convince | przekonywać | v | 🤝 | No me {convence} esta idea. | This idea doesn't convince me. | Ten pomysł mnie nie przekonuje. | convenzo, convences…
la ventaja | advantage | zaleta; przewaga | f | ➕ | Vivir en el centro tiene muchas {ventajas}. | Living in the centre has many advantages. | Mieszkanie w centrum ma wiele zalet. | la desventaja = disadvantage.
el inconveniente | drawback | wada; niedogodność | m | ➖ | El único {inconveniente} es el precio. | The only drawback is the price. | Jedyną wadą jest cena. | ¿Tienes algún inconveniente? = Masz coś przeciwko?
depender (de) | to depend (on) | zależeć (od) | v | ⚖️ | {Depende} del tiempo. | It depends on the weather. | To zależy od pogody. | "Depende" = "to zależy" — the perfect answer to almost anything!
según | according to | według | prep | 📰 | {Según} el periódico, va a llover. | According to the paper, it's going to rain. | Według gazety będzie padać. | según tú = według ciebie.
la verdad es que | to be honest; the truth is | prawdę mówiąc | phr | 🗨️ | {La verdad es que} no me gusta. | To be honest, I don't like it. | Prawdę mówiąc, nie podoba mi się. | A very common way to start an honest opinion.
estar a favor (de) | to be in favour (of) | być za | phr | 👍 | {Estoy a favor} del cambio. | I'm in favour of the change. | Jestem za zmianą. | The opposite: estar en contra.
estar en contra (de) | to be against | być przeciw | phr | 👎 | Muchos vecinos {están en contra} del proyecto. | Many neighbours are against the project. | Wielu sąsiadów jest przeciwko projektowi. | contra = against.
el debate | debate | debata | m | 🎙️ | Hubo un {debate} en la tele. | There was a debate on TV. | W telewizji była debata. | Like Polish "debata".
sugerir | to suggest | sugerować; proponować | v | 💡 | Te {sugiero} otra solución. | I'm suggesting another solution. | Proponuję ci inne rozwiązanie. | e → ie: sugiero.
proponer | to propose; to suggest | proponować | v | 🙋 | {Propongo} ir al cine. | I suggest going to the cinema. | Proponuję pójść do kina. | Conjugated like poner: propongo. la propuesta = proposal.
dudar | to doubt | wątpić | v | 🤔 | {Dudo} que venga hoy. | I doubt he'll come today. | Wątpię, żeby dziś przyszedł. | Followed by the subjunctive: dudo que sea verdad. la duda = doubt.
seguro / segura | sure; safe | pewny / pewna; bezpieczny | adj | ✅ | No estoy {segura} de eso. | I'm not sure about that. | Nie jestem tego pewna. | estar seguro de = być pewnym. Also "safe": un lugar seguro.
evidente | obvious | oczywisty | adj | 👀 | Es {evidente} que tiene razón. | It's obvious that she's right. | To oczywiste, że ona ma rację. | Like "evident".
la crítica | criticism; review | krytyka; recenzja | f | 📝 | La película tiene buenas {críticas}. | The film has good reviews. | Film ma dobre recenzje. | criticar = to criticise.
`,
  },
  {
    id: 'u35',
    level: 'B1',
    emoji: '📰',
    title: { en: 'News & society', pl: 'Wiadomości i społeczeństwo' },
    items: `
las noticias | news | wiadomości | fpl | 📰 | ¿Has visto las {noticias}? | Have you seen the news? | Widziałaś wiadomości? | una noticia = a piece of news.
el periódico | newspaper | gazeta | m | 🗞️ | Leo el {periódico} en el móvil. | I read the newspaper on my phone. | Czytam gazetę w telefonie. | A "periodical". el / la periodista = journalist.
el gobierno | government | rząd | m | 🏛️ | El {gobierno} ha subido los impuestos. | The government has raised taxes. | Rząd podniósł podatki. | Like "govern".
las elecciones | elections | wybory | fpl | 🗳️ | Las {elecciones} son en mayo. | The elections are in May. | Wybory są w maju. | votar = to vote.
votar | to vote | głosować | v | 🗳️ | ¿Vas a {votar} el domingo? | Are you going to vote on Sunday? | Pójdziesz w niedzielę głosować? | el voto = vote.
la sociedad | society | społeczeństwo | f | 👥 | Vivimos en una {sociedad} muy diversa. | We live in a very diverse society. | Żyjemy w bardzo zróżnicowanym społeczeństwie. | -dad: like "society".
el ciudadano / la ciudadana | citizen | obywatel / obywatelka | m | 🧑‍🤝‍🧑 | Soy {ciudadana} europea. | I'm a European citizen. | Jestem obywatelką Unii Europejskiej. | From ciudad.
la ley | law | prawo; ustawa | f | ⚖️ | Es una {ley} nueva. | It's a new law. | To nowe prawo. | Like "legal". Plural: leyes.
los derechos | rights | prawa | mpl | ✊ | Todos tenemos los mismos {derechos}. | We all have the same rights. | Wszyscy mamy te same prawa. | el derecho also = law (the subject).
la guerra | war | wojna | f | ⚔️ | La {guerra} es terrible. | War is terrible. | Wojna jest straszna. | gue = [ge], the u is silent. Like "guerrilla" (a small war).
la paz | peace | pokój | f | 🕊️ | Queremos vivir en {paz}. | We want to live in peace. | Chcemy żyć w pokoju. | Like "pacifist".
la crisis | crisis | kryzys | f | 📉 | El país está en {crisis}. | The country is in crisis. | Kraj jest w kryzysie. | The same in the plural: las crisis.
el desempleo | unemployment | bezrobocie | m | 📊 | El {desempleo} ha bajado este año. | Unemployment has gone down this year. | Bezrobocie spadło w tym roku. | More formal than "el paro".
la inmigración | immigration | imigracja | f | 🧳 | La {inmigración} es un tema importante. | Immigration is an important topic. | Imigracja to ważny temat. | el / la inmigrante = immigrant.
el presidente / la presidenta | president; prime minister | prezydent; premier | m | 🎖️ | El {presidente} habla esta noche. | The president speaks tonight. | Prezydent przemawia dziś wieczorem. | In Spain the prime minister is "el presidente del Gobierno"; the head of state is the king.
el rey / la reina | king / queen | król / królowa | m | 👑 | El {rey} vive en Madrid. | The king lives in Madrid. | Król mieszka w Madrycie. | Spain is a monarchy. los Reyes Magos = the Three Kings.
la manifestación | demonstration | manifestacja; demonstracja | f | 📢 | Hay una {manifestación} en el centro. | There's a demonstration in the centre. | W centrum jest manifestacja. | Like Polish "manifestacja".
la huelga | strike | strajk | f | ✊ | Los profesores están en {huelga}. | The teachers are on strike. | Nauczyciele strajkują. | hacer huelga = strajkować.
el impuesto | tax | podatek | m | 💸 | Pagamos muchos {impuestos}. | We pay a lot of taxes. | Płacimy dużo podatków. | Like "imposed".
ocurrir | to happen; to occur | zdarzać się | v | ❗ | ¿Qué {ocurrió} ayer? | What happened yesterday? | Co się wczoraj stało? | Like "occur". Also pasar, suceder.
el suceso | event; incident | wydarzenie; zdarzenie | m | 🚨 | El {suceso} ocurrió anoche. | The incident happened last night. | Do zdarzenia doszło zeszłej nocy. | False friend: not "success" (el éxito)!
la encuesta | survey; poll | ankieta; sondaż | f | 📊 | Según una {encuesta}, la gente está contenta. | According to a survey, people are happy. | Według sondażu ludzie są zadowoleni. | Like "enquiry".
la pobreza | poverty | bieda; ubóstwo | f | 🥣 | La {pobreza} es un problema grave. | Poverty is a serious problem. | Bieda to poważny problem. | pobre = poor.
luchar | to fight; to struggle | walczyć | v | ✊ | Hay que {luchar} contra la pobreza. | We must fight poverty. | Trzeba walczyć z biedą. | la lucha = fight; struggle.
`,
  },
  {
    id: 'u36',
    level: 'B1',
    emoji: '🌍',
    title: { en: 'Environment', pl: 'Środowisko' },
    items: `
el medio ambiente | environment | środowisko | m | 🌍 | Este coche es bueno para el {medio ambiente}. | This car is good for the environment. | Ten samochód jest dobry dla środowiska. | ambiental = environmental.
la naturaleza | nature | przyroda; natura | f | 🌿 | Me encanta estar en contacto con la {naturaleza}. | I love being close to nature. | Uwielbiam kontakt z przyrodą. | Like "nature".
el planeta | planet | planeta | m | 🪐 | Solo tenemos un {planeta}. | We only have one planet. | Mamy tylko jedną planetę. | Masculine despite the -a, like el problema.
la contaminación | pollution | zanieczyszczenie | f | 🏭 | La {contaminación} en las ciudades es un problema. | Pollution in cities is a problem. | Zanieczyszczenie w miastach to problem. | contaminar = to pollute.
el cambio climático | climate change | zmiana klimatu | m | 🌡️ | El {cambio climático} es real. | Climate change is real. | Zmiana klimatu jest faktem. | el calentamiento global = global warming.
reciclar | to recycle | segregować (śmieci) | v | ♻️ | En casa {reciclamos} el plástico. | At home we recycle plastic. | W domu segregujemy plastik. | el reciclaje = recycling.
la basura | rubbish | śmieci | f | 🗑️ | ¿Puedes sacar la {basura}? | Can you take the rubbish out? | Możesz wynieść śmieci? | Singular, unlike Polish "śmieci".
el plástico | plastic | plastik | m | 🧴 | Usamos demasiado {plástico}. | We use too much plastic. | Używamy za dużo plastiku. | Like Polish "plastik".
la energía | energy | energia | f | ⚡ | La {energía} solar es el futuro. | Solar energy is the future. | Energia słoneczna to przyszłość. | Like Polish "energia".
malgastar | to waste | marnować | v | 🚰 | Mucha gente {malgasta} el agua. | Many people waste water. | Wiele osób marnuje wodę. | mal + gastar. Also "desperdiciar".
proteger | to protect | chronić | v | 🛡️ | Hay que {proteger} los bosques. | We must protect the forests. | Trzeba chronić lasy. | protejo (g → j before o and a).
el aire | air | powietrze | m | 🌬️ | El {aire} aquí es muy limpio. | The air here is very clean. | Powietrze jest tu bardzo czyste. | al aire libre = outdoors.
la sequía | drought | susza | f | 🏜️ | Este verano hay una {sequía} terrible. | This summer there's a terrible drought. | Tego lata jest straszna susza. | From seco (dry).
el incendio | fire (blaze) | pożar | m | 🔥 | Hubo un {incendio} en el bosque. | There was a forest fire. | W lesie wybuchł pożar. | Fire in general = el fuego.
la especie | species | gatunek | f | 🦋 | Hay miles de {especies} de insectos. | There are thousands of species of insects. | Istnieją tysiące gatunków owadów. | The same in the plural: las especies.
el peligro | danger | niebezpieczeństwo | m | ⚠️ | Los osos están en {peligro} de extinción. | Bears are in danger of extinction. | Niedźwiedziom grozi wyginięcie. | peligroso = dangerous.
el transporte público | public transport | komunikacja miejska | m | 🚋 | Uso el {transporte público} cada día. | I use public transport every day. | Codziennie korzystam z komunikacji miejskiej. | Like "public transport".
sostenible | sustainable | zrównoważony; ekologiczny | adj | 🌱 | Es una empresa muy {sostenible}. | It's a very sustainable company. | To bardzo ekologiczna firma. | From sostener (to sustain).
ecológico / ecológica | organic; green | ekologiczny | adj | 🥬 | Compro fruta {ecológica}. | I buy organic fruit. | Kupuję ekologiczne owoce. | Like Polish "ekologiczny".
la ola de calor | heatwave | fala upałów | f | 🥵 | Hay una {ola de calor} en España. | There's a heatwave in Spain. | W Hiszpanii jest fala upałów. | la ola = wave. ¡Hola! and ola sound the same!
el recurso | resource | zasób | m | 🛢️ | El agua es un {recurso} limitado. | Water is a limited resource. | Woda to ograniczony zasób. | Like "resource".
apagar | to turn off; to put out | wyłączać; gasić | v | 🧯 | Los bomberos {apagan} el incendio. | The firefighters put out the fire. | Strażacy gaszą pożar. | encender = to turn on.
encender | to turn on; to light | włączać; zapalać | v | 🔆 | ¿Puedes {encender} la calefacción? | Can you turn on the heating? | Możesz włączyć ogrzewanie? | e → ie: enciendo.
`,
  },
  {
    id: 'u37',
    level: 'B1',
    emoji: '📈',
    title: { en: 'Career', pl: 'Kariera' },
    items: `
la carrera | career; degree; race | kariera; studia; wyścig | f | 🎓 | Estudió la {carrera} de Derecho. | She studied law at university. | Studiowała prawo. | In Spain, "la carrera" is a university degree. Also a race.
el currículum | CV | CV; życiorys | m | 📄 | Te mando mi {currículum}. | I'll send you my CV. | Wyślę ci moje CV. | Also "el CV" (ce-uve).
la entrevista | interview | rozmowa (kwalifikacyjna); wywiad | f | 🤝 | Mañana tengo una {entrevista} de trabajo. | Tomorrow I have a job interview. | Jutro mam rozmowę o pracę. | Also a press interview.
la experiencia | experience | doświadczenie | f | 🧭 | Tengo cinco años de {experiencia}. | I have five years of experience. | Mam pięć lat doświadczenia. | Like "experience".
el puesto | post; position; stall | stanowisko; stoisko | m | 💺 | Busco un {puesto} de enfermera. | I'm looking for a nursing position. | Szukam pracy na stanowisku pielęgniarki. | Also a market stall.
contratar | to hire | zatrudniać | v | ✍️ | La empresa va a {contratar} a diez personas. | The company is going to hire ten people. | Firma zatrudni dziesięć osób. | el contrato = contract.
despedir | to fire; to say goodbye to | zwalniać; żegnać | v | 🚪 | Han {despedido} a mi jefe. | They've fired my boss. | Zwolnili mojego szefa. | despedirse = to say goodbye (żegnać się).
dimitir | to resign | rezygnować; podać się do dymisji | v | 📤 | La ministra va a {dimitir}. | The minister is going to resign. | Ministra poda się do dymisji. | Like Polish "dymisja"!
el éxito | success | sukces | m | 🏆 | El proyecto fue un {éxito}. | The project was a success. | Projekt okazał się sukcesem. | False friend: not "exit" (la salida)!
el objetivo | goal; objective | cel | m | 🎯 | Mi {objetivo} es aprender español. | My goal is to learn Spanish. | Moim celem jest nauczyć się hiszpańskiego. | Like "objective".
el reto | challenge | wyzwanie | m | 🧗 | Este trabajo es un gran {reto}. | This job is a big challenge. | Ta praca to duże wyzwanie. | Also "el desafío".
la formación | training; education | szkolenie; wykształcenie | f | 📚 | La empresa ofrece {formación}. | The company offers training. | Firma oferuje szkolenia. | -ción = -cja: like "formation".
el título | degree; title | dyplom; tytuł | m | 📜 | Tengo un {título} en economía. | I have a degree in economics. | Mam dyplom z ekonomii. | Also the title of a book or film.
responsable | responsible | odpowiedzialny | adj | 🧑‍💼 | Es una persona muy {responsable}. | She's a very responsible person. | To bardzo odpowiedzialna osoba. | el / la responsable = the person in charge.
el equipo | team; equipment | zespół; drużyna; sprzęt | m | 👥 | Trabajo en un {equipo} internacional. | I work in an international team. | Pracuję w międzynarodowym zespole. | Also a sports team and equipment.
el proyecto | project | projekt | m | 📁 | Estamos trabajando en un {proyecto} nuevo. | We're working on a new project. | Pracujemy nad nowym projektem. | Like "project".
desarrollar | to develop | rozwijać | v | 🌱 | Quiero {desarrollar} mis habilidades. | I want to develop my skills. | Chcę rozwijać swoje umiejętności. | el desarrollo = development.
el ascenso | promotion | awans | m | 📈 | Me han dado un {ascenso}. | I've been promoted. | Dostałam awans. | ascender = to promote; to go up.
la jornada | working day | dzień pracy; etat | f | 🕘 | Trabajo a {jornada} completa. | I work full-time. | Pracuję na pełny etat. | media jornada = part-time.
el autónomo / la autónoma | self-employed person | osoba samozatrudniona | m | 🧑‍💻 | Mi hermana trabaja como {autónoma}. | My sister is self-employed. | Moja siostra prowadzi własną działalność. | Literally "autonomous".
jubilarse | to retire | przechodzić na emeryturę | v | 🏖️ | Mi padre se {jubila} el año que viene. | My father retires next year. | Mój tata przechodzi na emeryturę w przyszłym roku. | jubilado = retired.
`,
  },
  {
    id: 'u38',
    level: 'B1',
    emoji: '🎓',
    title: { en: 'Education & learning', pl: 'Edukacja i nauka' },
    items: `
la educación | education; manners | edukacja; wychowanie | f | 🎓 | La {educación} pública es gratuita. | State education is free. | Edukacja publiczna jest bezpłatna. | Also "manners": no tiene educación = jest źle wychowany.
la asignatura | (school) subject | przedmiot (szkolny) | f | 📚 | Mi {asignatura} favorita es la historia. | My favourite subject is history. | Mój ulubiony przedmiot to historia. | Also "la materia".
la historia | history; story | historia | f | 📜 | Me encanta la {historia} de España. | I love Spanish history. | Uwielbiam historię Hiszpanii. | Both history and a story — just like Polish "historia"!
las matemáticas | maths | matematyka | fpl | ➗ | Las {matemáticas} son difíciles. | Maths is difficult. | Matematyka jest trudna. | Plural in Spanish.
la nota | mark; grade; note | ocena; notatka | f | 💯 | He sacado una buena {nota}. | I got a good mark. | Dostałam dobrą ocenę. | sacar una nota = dostać ocenę. Spanish marks go from 0 to 10.
aprobar | to pass (an exam) | zdać | v | ✅ | ¡He {aprobado} el examen! | I passed the exam! | Zdałam egzamin! | o → ue: apruebo. Also "to approve".
suspender | to fail (an exam) | oblać; nie zdać | v | ❌ | Mi hermano ha {suspendido} matemáticas. | My brother has failed maths. | Mój brat oblał matematykę. | Also "to suspend".
la beca | scholarship; grant | stypendium | f | 🎓 | Tengo una {beca} Erasmus. | I have an Erasmus grant. | Mam stypendium Erasmusa. | el becario / la becaria = intern.
el curso | course; school year | kurs; rok szkolny | m | 📅 | Hago un {curso} de cocina. | I'm doing a cooking course. | Chodzę na kurs gotowania. | Also the school or academic year.
el conocimiento | knowledge | wiedza | m | 🧠 | El {conocimiento} es poder. | Knowledge is power. | Wiedza to potęga. | From conocer.
la lengua | language; tongue | język | f | 👅 | El español es mi segunda {lengua}. | Spanish is my second language. | Hiszpański to mój drugi język. | Both language and tongue — like Polish "język"!
el idioma | language | język (obcy) | m | 🌐 | Hablo tres {idiomas}. | I speak three languages. | Mówię w trzech językach. | Masculine despite the -a. False friend: not an idiom!
el vocabulario | vocabulary | słownictwo | m | 📖 | Necesito ampliar mi {vocabulario}. | I need to expand my vocabulary. | Muszę poszerzyć słownictwo. | Like "vocabulary".
la gramática | grammar | gramatyka | f | 📐 | La {gramática} española no es tan difícil. | Spanish grammar isn't that difficult. | Hiszpańska gramatyka nie jest taka trudna. | Like Polish "gramatyka".
el diccionario | dictionary | słownik | m | 📕 | Busca la palabra en el {diccionario}. | Look up the word in the dictionary. | Poszukaj tego słowa w słowniku. | Like "dictionary".
la palabra | word | słowo | f | 💬 | No conozco esta {palabra}. | I don't know this word. | Nie znam tego słowa. | ¡Palabra! = Słowo daję!
el error | mistake; error | błąd | m | ❌ | Todos cometemos {errores}. | We all make mistakes. | Wszyscy popełniamy błędy. | cometer un error = popełnić błąd.
explicar | to explain | wyjaśniać; tłumaczyć | v | 🧑‍🏫 | ¿Me lo puedes {explicar} otra vez? | Can you explain it to me again? | Możesz mi to jeszcze raz wyjaśnić? | Like "explain".
traducir | to translate | tłumaczyć | v | 🔤 | ¿Puedes {traducir} esta frase? | Can you translate this sentence? | Możesz przetłumaczyć to zdanie? | traduzco, traduces… la traducción = translation.
la frase | sentence; phrase | zdanie; zwrot | f | 📝 | Repite la {frase}, por favor. | Repeat the sentence, please. | Powtórz zdanie, proszę. | Like "phrase".
practicar | to practise | ćwiczyć | v | 🔁 | Necesito {practicar} más. | I need to practise more. | Muszę więcej ćwiczyć. | practicar deporte = uprawiać sport.
el nivel | level | poziom | m | 📶 | Tengo un {nivel} B1 de español. | I have a B1 level in Spanish. | Mam poziom B1 z hiszpańskiego. | Like "level".
`,
  },
  {
    id: 'u39',
    level: 'B1',
    emoji: '🧠',
    title: { en: 'Feelings & thoughts', pl: 'Uczucia i myśli' },
    items: `
la emoción | emotion; excitement | emocja; wzruszenie | f | 🥹 | Lloré de {emoción}. | I cried with emotion. | Płakałam ze wzruszenia. | ¡Qué emoción! = Ale emocje!
emocionado / emocionada | excited; moved | podekscytowany; wzruszony | adj | 🤩 | Estoy muy {emocionada} con el viaje. | I'm really excited about the trip. | Bardzo cieszę się na tę podróż. | Not "emotional" (emotivo).
orgulloso / orgullosa | proud | dumny / dumna | adj | 🦁 | Estoy muy {orgullosa} de ti. | I'm very proud of you. | Jestem z ciebie bardzo dumna. | el orgullo = pride.
la vergüenza | shame; embarrassment | wstyd | f | 😳 | Me da {vergüenza} hablar en público. | I'm embarrassed to speak in public. | Wstydzę się mówić publicznie. | me da vergüenza = wstydzę się. gü = [gw].
sorprendido / sorprendida | surprised | zaskoczony / zaskoczona | adj | 😮 | Estoy muy {sorprendida}. | I'm very surprised. | Jestem bardzo zaskoczona. | From sorprender.
decepcionado / decepcionada | disappointed | rozczarowany / rozczarowana | adj | 😞 | Estoy {decepcionada} con el resultado. | I'm disappointed with the result. | Jestem rozczarowana wynikiem. | False friend: not "deceived" (engañado)!
la esperanza | hope | nadzieja | f | 🌈 | Todavía tengo {esperanza}. | I still have hope. | Wciąż mam nadzieję. | From esperar (to hope; to wait).
el sueño | dream; sleepiness | sen; marzenie; senność | m | 💭 | Mi {sueño} es vivir en España. | My dream is to live in Spain. | Moim marzeniem jest mieszkać w Hiszpanii. | Also: tengo sueño = chce mi się spać.
soñar | to dream | śnić; marzyć | v | 🌙 | {Sueño} con viajar por el mundo. | I dream of travelling the world. | Marzę o podróży dookoła świata. | soñar con = to dream of. o → ue.
la preocupación | worry | zmartwienie; troska | f | 😟 | No tengo ninguna {preocupación}. | I don't have any worries. | Nie mam żadnych zmartwień. | preocuparse = to worry.
el estrés | stress | stres | m | 😫 | Tengo mucho {estrés} en el trabajo. | I have a lot of stress at work. | Mam dużo stresu w pracy. | Like Polish "stres".
echar de menos | to miss (someone) | tęsknić | phr | 🥺 | {Echo de menos} a mi familia. | I miss my family. | Tęsknię za rodziną. | Latin America: extrañar.
la confianza | trust; confidence | zaufanie; pewność siebie | f | 🤝 | Le falta {confianza} en sí misma. | She lacks self-confidence. | Brakuje jej pewności siebie. | confiar en = to trust.
confiar | to trust | ufać | v | 🤝 | {Confío} en ti. | I trust you. | Ufam ci. | confío, confías (stress on the í).
el recuerdo | memory; souvenir | wspomnienie; pamiątka | m | 📸 | Tengo muy buenos {recuerdos} de Sevilla. | I have very good memories of Seville. | Mam bardzo dobre wspomnienia z Sewilli. | Recuerdos a tu madre = Pozdrów mamę.
darse cuenta (de) | to realise | zdawać sobie sprawę; zauważać | phr | 💡 | No me {di cuenta} de la hora. | I didn't realise what time it was. | Nie zauważyłam, która godzina. | Not "realizar" (= to carry out)!
imaginar | to imagine | wyobrażać sobie | v | 🌈 | {Imagina} una vida sin móvil. | Imagine a life without a phone. | Wyobraź sobie życie bez telefonu. | imaginarse = to imagine (sobie).
tener ganas (de) | to feel like; to look forward to | mieć ochotę | phr | 😋 | {Tengo ganas de} verte. | I'm looking forward to seeing you. | Nie mogę się doczekać, aż cię zobaczę. | ¡Qué ganas! = Nie mogę się doczekać!
odiar | to hate | nienawidzić | v | 😤 | {Odio} levantarme tan temprano. | I hate getting up so early. | Nienawidzę wstawać tak wcześnie. | el odio = hatred.
la soledad | loneliness; solitude | samotność | f | 🌑 | A veces siento {soledad}. | Sometimes I feel lonely. | Czasami czuję się samotna. | From solo.
el cariño | affection; darling | czułość; sympatia; kochanie | m | 🥰 | Le tengo mucho {cariño}. | I'm very fond of him. | Bardzo go lubię. | Also "darling": ¡Hola, cariño!
agradecido / agradecida | grateful | wdzięczny / wdzięczna | adj | 🙏 | Te estoy muy {agradecida}. | I'm very grateful to you. | Jestem ci bardzo wdzięczna. | agradecer = to thank.
`,
  },
  {
    id: 'u40',
    level: 'B1',
    emoji: '🧘',
    title: { en: 'Health & wellbeing', pl: 'Zdrowie i samopoczucie' },
    items: `
el bienestar | wellbeing | dobre samopoczucie | m | 🧘 | El ejercicio mejora el {bienestar}. | Exercise improves wellbeing. | Ruch poprawia samopoczucie. | bien + estar.
la dieta | diet | dieta | f | 🥗 | Estoy a {dieta}. | I'm on a diet. | Jestem na diecie. | Also simply what you eat: la dieta mediterránea.
adelgazar | to lose weight | chudnąć | v | ⚖️ | Quiero {adelgazar} cinco kilos. | I want to lose five kilos. | Chcę schudnąć pięć kilo. | delgado = slim.
engordar | to put on weight | tyć | v | 🍰 | En Navidad siempre {engordo}. | At Christmas I always put on weight. | W święta zawsze tyję. | From gordo (fat).
delgado / delgada | slim; thin | szczupły / szczupła | adj | 🧍 | Está muy {delgada}. | She's very slim. | Jest bardzo szczupła. | The opposite: gordo / gorda.
fumar | to smoke | palić | v | 🚭 | He dejado de {fumar}. | I've given up smoking. | Rzuciłam palenie. | dejar de + infinitive = przestać. Like "fume".
descansar | to rest | odpoczywać | v | 😌 | Necesito {descansar} un poco. | I need to rest a bit. | Muszę trochę odpocząć. | el descanso = rest; break.
relajarse | to relax | relaksować się | v | 🛀 | Me {relajo} con un buen libro. | I relax with a good book. | Relaksuję się przy dobrej książce. | relajado = relaxed.
la vida | life | życie | f | 🌱 | La {vida} es bella. | Life is beautiful. | Życie jest piękne. | ¡Así es la vida! = Takie jest życie!
el hábito | habit | nawyk | m | 🔁 | Tengo {hábitos} muy sanos. | I have very healthy habits. | Mam bardzo zdrowe nawyki. | Silent h. Also "la costumbre".
la costumbre | custom; habit | zwyczaj; przyzwyczajenie | f | 🏮 | Es una {costumbre} española. | It's a Spanish custom. | To hiszpański zwyczaj. | como de costumbre = jak zwykle.
cuidarse | to look after oneself | dbać o siebie | v | 💆 | Tienes que {cuidarte} más. | You have to look after yourself more. | Musisz bardziej o siebie dbać. | cuidar = to look after: cuidar a los niños.
el cuidado | care | troska; opieka; ostrożność | m | ⚠️ | Ten {cuidado} con el perro. | Be careful with the dog. | Uważaj na psa. | ¡Cuidado! = Uwaga!
la mente | mind | umysł | f | 🧠 | El yoga es bueno para la {mente}. | Yoga is good for the mind. | Joga jest dobra dla umysłu. | Like "mental". Adverbs in -mente come from it!
la vitamina | vitamin | witamina | f | 🍊 | La naranja tiene mucha {vitamina} C. | Oranges have lots of vitamin C. | Pomarańcza ma dużo witaminy C. | Like Polish "witamina".
estresado / estresada | stressed | zestresowany / zestresowana | adj | 😫 | Estoy muy {estresada} últimamente. | I've been very stressed lately. | Ostatnio jestem bardzo zestresowana. | últimamente = lately.
caminar | to walk | chodzić; iść pieszo | v | 🚶 | {Camino} una hora al día. | I walk an hour a day. | Chodzę godzinę dziennie. | Also "andar". el camino = the way.
el peso | weight | waga | m | ⚖️ | He perdido {peso}. | I've lost weight. | Schudłam. | pesar = to weigh. Also a currency in Mexico and Argentina.
saludable | healthy (food, lifestyle) | zdrowy | adj | 🥦 | Llevo una vida muy {saludable}. | I lead a very healthy life. | Prowadzę bardzo zdrowy tryb życia. | sano works too: comida sana.
el masaje | massage | masaż | m | 💆 | Necesito un {masaje}. | I need a massage. | Potrzebuję masażu. | Like Polish "masaż".
el insomnio | insomnia | bezsenność | m | 🌙 | Tengo {insomnio} desde hace meses. | I've had insomnia for months. | Od miesięcy cierpię na bezsenność. | Like "insomnia".
la risa | laughter | śmiech | f | 😂 | La {risa} es la mejor medicina. | Laughter is the best medicine. | Śmiech to zdrowie. | From reír.
`,
  },
  {
    id: 'u41',
    level: 'B1',
    emoji: '🛎️',
    title: { en: 'Travelling: services', pl: 'W podróży: usługi' },
    items: `
el alojamiento | accommodation | zakwaterowanie; nocleg | m | 🛏️ | Buscamos {alojamiento} cerca de la playa. | We're looking for accommodation near the beach. | Szukamy noclegu blisko plaży. | alojarse = to stay (in a hotel).
la recepción | reception | recepcja | f | 🛎️ | Deja la llave en {recepción}. | Leave the key at reception. | Zostaw klucz w recepcji. | Like Polish "recepcja".
el equipaje | luggage | bagaż | m | 🧳 | Mi {equipaje} no ha llegado. | My luggage hasn't arrived. | Mój bagaż nie dotarł. | Uncountable. equipaje de mano = hand luggage.
el vuelo | flight | lot | m | ✈️ | Mi {vuelo} sale a las seis de la mañana. | My flight leaves at six in the morning. | Mój lot jest o szóstej rano. | volar = to fly.
el retraso | delay | opóźnienie | m | ⏰ | El tren llega con {retraso}. | The train is late. | Pociąg jest opóźniony. | llegar con retraso = przyjechać z opóźnieniem.
la tarjeta de embarque | boarding pass | karta pokładowa | f | 🎫 | Tenga a mano la {tarjeta de embarque}. | Have your boarding pass ready. | Proszę mieć przygotowaną kartę pokładową. | embarcar = to board.
la aduana | customs | odprawa celna; urząd celny | f | 🛃 | Pasamos por la {aduana}. | We go through customs. | Przechodzimy przez odprawę celną. | From Arabic.
la oficina de turismo | tourist office | informacja turystyczna | f | ℹ️ | Pregunta en la {oficina de turismo}. | Ask at the tourist office. | Zapytaj w informacji turystycznej. | Free maps and tips.
la excursión | trip; excursion | wycieczka | f | 🥾 | Mañana hacemos una {excursión} a Toledo. | Tomorrow we're going on a trip to Toledo. | Jutro jedziemy na wycieczkę do Toledo. | Like "excursion".
el guía / la guía | guide; guidebook | przewodnik / przewodniczka | m | 🧭 | El {guía} habla tres idiomas. | The guide speaks three languages. | Przewodnik mówi w trzech językach. | la guía also = a guidebook.
el alquiler de coches | car hire | wypożyczalnia samochodów | m | 🚗 | Hay un {alquiler de coches} en el aeropuerto. | There's a car hire place at the airport. | Na lotnisku jest wypożyczalnia samochodów. | alquilar = to rent.
la queja | complaint | skarga; reklamacja | f | 📣 | Quiero poner una {queja}. | I'd like to make a complaint. | Chcę złożyć skargę. | el libro de reclamaciones = complaints book.
quejarse | to complain | narzekać; skarżyć się | v | 😤 | Mi padre siempre se {queja}. | My father is always complaining. | Mój tata ciągle narzeka. | quejarse de algo.
el servicio | service; toilet | obsługa; usługa; toaleta | m | 🛎️ | El {servicio} en este hotel es excelente. | The service in this hotel is excellent. | Obsługa w tym hotelu jest doskonała. | los servicios = public toilets.
incluido / incluida | included | wliczony / wliczona | adj | ✅ | ¿El desayuno está {incluido}? | Is breakfast included? | Czy śniadanie jest wliczone? | Like "included".
la propina | tip | napiwek | f | 🪙 | Dejamos una {propina}. | We leave a tip. | Zostawiamy napiwek. | In Spain tips are small and optional.
la vista | view; sight | widok; wzrok | f | 🌅 | Una habitación con {vista} al mar. | A room with a sea view. | Pokój z widokiem na morze. | Also eyesight. ¡Hasta la vista! = Do zobaczenia!
disponible | available | dostępny; wolny | adj | 🟢 | ¿Tienen habitaciones {disponibles}? | Do you have any rooms available? | Czy mają państwo wolne pokoje? | Same for m and f.
cancelar | to cancel | odwoływać; anulować | v | ❌ | Han {cancelado} el vuelo. | They've cancelled the flight. | Odwołali lot. | Also "anular".
la temporada alta | high season | wysoki sezon | f | 🌞 | En {temporada alta} todo es más caro. | In high season everything is more expensive. | W wysokim sezonie wszystko jest droższe. | temporada baja = low season.
facturar | to check in (luggage) | nadawać (bagaż) | v | 🧳 | Tengo que {facturar} la maleta. | I have to check in my suitcase. | Muszę nadać walizkę. | Also "to invoice" (la factura).
`,
  },
  {
    id: 'u42',
    level: 'B1',
    emoji: '🎨',
    title: { en: 'Culture & the arts', pl: 'Kultura i sztuka' },
    items: `
la cultura | culture | kultura | f | 🎭 | Me interesa mucho la {cultura} latina. | I'm very interested in Latin culture. | Bardzo interesuje mnie kultura latynoska. | Like Polish "kultura".
el arte | art | sztuka | m | 🖼️ | Me encanta el {arte} moderno. | I love modern art. | Uwielbiam sztukę nowoczesną. | Masculine in the singular, feminine in the plural: las bellas artes.
el cuadro | painting; picture | obraz | m | 🖼️ | Este {cuadro} es de Goya. | This painting is by Goya. | To obraz Goi. | Also a pattern: a cuadros = w kratkę.
el pintor / la pintora | painter | malarz / malarka | m | 🎨 | Frida Kahlo fue una gran {pintora}. | Frida Kahlo was a great painter. | Frida Kahlo była wielką malarką. | pintar = to paint.
la exposición | exhibition | wystawa | f | 🏛️ | Hay una {exposición} de Picasso. | There's a Picasso exhibition. | Jest wystawa Picassa. | Like "exposition".
el teatro | theatre | teatr | m | 🎭 | Esta noche vamos al {teatro}. | Tonight we're going to the theatre. | Dziś wieczorem idziemy do teatru. | Like Polish "teatr".
la obra | work; play; building work | dzieło; sztuka; budowa | f | 📚 | Es una {obra} de Lorca. | It's a play by Lorca. | To sztuka Lorki. | Also building works: hay obras en la calle.
el escritor / la escritora | writer | pisarz / pisarka | m | ✍️ | Cervantes es el {escritor} más famoso de España. | Cervantes is Spain's most famous writer. | Cervantes to najsłynniejszy hiszpański pisarz. | From escribir.
la novela | novel | powieść | f | 📗 | Estoy leyendo una {novela} de Isabel Allende. | I'm reading a novel by Isabel Allende. | Czytam powieść Isabel Allende. | Not Polish "nowela" — a short story is "el cuento".
el cuento | short story; tale | opowiadanie; bajka | m | 📖 | Mi madre me leía {cuentos}. | My mother used to read me stories. | Mama czytała mi bajki. | contar = to tell (and to count).
la poesía | poetry | poezja | f | 🪶 | Me gusta la {poesía} de Neruda. | I like Neruda's poetry. | Lubię poezję Nerudy. | el poema = poem (masculine).
el actor / la actriz | actor / actress | aktor / aktorka | m | 🎬 | Penélope Cruz es una {actriz} famosa. | Penélope Cruz is a famous actress. | Penélope Cruz jest słynną aktorką. | Like English actor / actress.
el director / la directora | director; head | reżyser; dyrektor | m | 🎬 | Almodóvar es un {director} de cine. | Almodóvar is a film director. | Almodóvar jest reżyserem filmowym. | Also a head teacher or company director.
el escenario | stage | scena | m | 🎤 | La cantante sale al {escenario}. | The singer comes out on stage. | Piosenkarka wychodzi na scenę. | False friend: not a film script (el guion)!
el espectáculo | show | spektakl; widowisko | m | 🎪 | Es un {espectáculo} de flamenco. | It's a flamenco show. | To pokaz flamenco. | Like "spectacle".
el público | audience; public | publiczność | m | 👏 | El {público} aplaude. | The audience applauds. | Publiczność bije brawo. | Also an adjective: público = public.
el estilo | style | styl | m | 💃 | Me gusta mucho su {estilo}. | I really like her style. | Bardzo podoba mi się jej styl. | Like Polish "styl".
famoso / famosa | famous | słynny; sławny | adj | ⭐ | Es una cantante muy {famosa}. | She's a very famous singer. | To bardzo sławna piosenkarka. | Like "famous".
clásico / clásica | classical; classic | klasyczny | adj | 🎻 | Escucho música {clásica}. | I listen to classical music. | Słucham muzyki klasycznej. | Like Polish "klasyczny".
el patrimonio | heritage | dziedzictwo | m | 🏰 | La Alhambra es {patrimonio} de la humanidad. | The Alhambra is a World Heritage Site. | Alhambra jest na liście światowego dziedzictwa. | Like "patrimony".
crear | to create | tworzyć | v | ✨ | Gaudí {creó} edificios únicos. | Gaudí created unique buildings. | Gaudí stworzył wyjątkowe budynki. | "creo" = I believe (creer) and I create (crear)!
`,
  },
  {
    id: 'u43',
    level: 'B1',
    emoji: '💳',
    title: { en: 'Money & consumption', pl: 'Pieniądze i konsumpcja' },
    items: `
la economía | economy; economics | gospodarka; ekonomia | f | 📈 | La {economía} española está creciendo. | The Spanish economy is growing. | Hiszpańska gospodarka rośnie. | Like Polish "ekonomia".
los ahorros | savings | oszczędności | mpl | 🐷 | He gastado todos mis {ahorros}. | I've spent all my savings. | Wydałam wszystkie oszczędności. | From ahorrar.
la deuda | debt | dług | f | 💸 | Tengo una {deuda} con el banco. | I have a debt with the bank. | Mam dług w banku. | deber = to owe (and "must").
el préstamo | loan | pożyczka; kredyt | m | 🏦 | Pedimos un {préstamo} para el coche. | We took out a loan for the car. | Wzięliśmy kredyt na samochód. | prestar = to lend.
la hipoteca | mortgage | kredyt hipoteczny | f | 🏠 | Pagamos la {hipoteca} cada mes. | We pay the mortgage every month. | Co miesiąc spłacamy kredyt hipoteczny. | Like Polish "hipoteka".
prestar | to lend | pożyczać (komuś) | v | 🤲 | ¿Me {prestas} diez euros? | Can you lend me ten euros? | Pożyczysz mi dziesięć euro? | To borrow = pedir prestado.
la factura | bill; invoice | rachunek; faktura | f | 🧾 | Ha llegado la {factura} de la luz. | The electricity bill has arrived. | Przyszedł rachunek za prąd. | Like Polish "faktura". la luz = electricity, informally.
el gasto | expense | wydatek | m | 💳 | Este mes tenemos muchos {gastos}. | We have a lot of expenses this month. | W tym miesiącu mamy dużo wydatków. | From gastar.
el cajero (automático) | cash machine | bankomat | m | 🏧 | ¿Hay un {cajero} por aquí? | Is there a cash machine around here? | Czy jest tu gdzieś bankomat? | el cajero / la cajera is also a cashier.
sacar dinero | to withdraw money | wypłacać pieniądze | phr | 💵 | Tengo que {sacar dinero}. | I need to get some money out. | Muszę wypłacić pieniądze. | sacar = to take out: sacar la basura, sacar una foto.
el consumo | consumption | konsumpcja; zużycie | m | 🛒 | El {consumo} de agua es muy alto. | Water consumption is very high. | Zużycie wody jest bardzo wysokie. | consumir = to consume.
la publicidad | advertising | reklama | f | 📺 | Hay demasiada {publicidad} en la tele. | There's too much advertising on TV. | W telewizji jest za dużo reklam. | un anuncio = an advert.
el anuncio | advert; announcement | reklama; ogłoszenie | m | 📢 | He visto tu {anuncio} en internet. | I saw your ad online. | Widziałam twoje ogłoszenie w internecie. | anunciar = to announce.
la marca | brand; mark | marka; znak | f | 🏷️ | ¿De qué {marca} es tu móvil? | What make is your phone? | Jakiej marki jest twój telefon? | Like Polish "marka".
la oferta | offer; special offer | oferta; promocja | f | 💥 | Los tomates están en {oferta}. | Tomatoes are on special offer. | Pomidory są w promocji. | Like Polish "oferta".
devolver | to return; to give back | zwracać; oddawać | v | ↩️ | Quiero {devolver} estos zapatos. | I'd like to return these shoes. | Chcę zwrócić te buty. | o → ue: devuelvo. la devolución = refund.
el recibo | receipt | paragon; pokwitowanie | m | 🧾 | ¿Me da el {recibo}, por favor? | Can I have the receipt, please? | Czy mogę prosić o paragon? | Also "el tique".
gratis | free (of charge) | za darmo; gratis | adv | 🆓 | La entrada es {gratis}. | Entry is free. | Wstęp jest bezpłatny. | Like Polish "gratis"! Also "gratuito".
el consumidor / la consumidora | consumer | konsument / konsumentka | m | 🧑 | Los {consumidores} tienen derechos. | Consumers have rights. | Konsumenci mają prawa. | Like "consumer".
el lujo | luxury | luksus | m | 💎 | Un coche así es un {lujo}. | A car like that is a luxury. | Taki samochód to luksus. | de lujo = luxurious.
`,
  },
  {
    id: 'u44',
    level: 'B1',
    emoji: '🔗',
    title: { en: 'Linking words', pl: 'Słowa łączące zdania' },
    items: `
como | like; as; since | jak; ponieważ | conj | 🔗 | {Como} no tenía dinero, me quedé en casa. | As I had no money, I stayed at home. | Ponieważ nie miałam pieniędzy, zostałam w domu. | At the start of a sentence = since / as. Also "like": como tú = jak ty. In questions: ¿cómo?
si | if; whether | jeśli; czy | conj | ❓ | {Si} llueve, nos quedamos en casa. | If it rains, we'll stay at home. | Jeśli będzie padać, zostaniemy w domu. | Without an accent = if; with it (sí) = yes.
aunque | although; even if | chociaż; nawet jeśli | conj | ↔️ | {Aunque} es tarde, voy a salir. | Although it's late, I'm going out. | Chociaż jest późno, wychodzę. | With the subjunctive = even if: aunque llueva.
sin embargo | however | jednak; jednakże | adv | ↩️ | Es caro; {sin embargo}, lo compro. | It's expensive; however, I'm buying it. | Jest drogie, ale mimo to je kupuję. | More formal than "pero".
además | besides; what's more | poza tym; ponadto | adv | ➕ | Es barato y, {además}, es bueno. | It's cheap and, what's more, it's good. | Jest tanie, a do tego dobre. | además de = in addition to.
por eso | that's why | dlatego | phr | ➡️ | Estaba cansada; {por eso} me fui. | I was tired; that's why I left. | Byłam zmęczona, dlatego wyszłam. | Literally "for that".
por lo tanto | therefore | zatem; w związku z tym | phr | ∴ | No estudió; {por lo tanto}, suspendió. | He didn't study; therefore, he failed. | Nie uczył się, więc oblał. | More formal than "por eso".
así que | so (as a result) | więc; tak że | conj | 👉 | Llueve, {así que} me quedo en casa. | It's raining, so I'm staying home. | Pada, więc zostaję w domu. | Very common in speech.
en cambio | on the other hand; whereas | natomiast; za to | phr | 🔄 | Yo soy alta; mi hermana, {en cambio}, es baja. | I'm tall; my sister, on the other hand, is short. | Ja jestem wysoka, natomiast moja siostra jest niska. | Contrasts two things.
por un lado | on the one hand | z jednej strony | phr | ⚖️ | {Por un lado} es caro, por otro es muy bueno. | On the one hand it's expensive, on the other it's very good. | Z jednej strony jest drogie, z drugiej bardzo dobre. | …por otro (lado) = …on the other.
o sea | I mean; that is | czyli; to znaczy | phr | 🗨️ | Vuelvo el lunes, {o sea}, en tres días. | I'm back on Monday, I mean, in three days. | Wracam w poniedziałek, czyli za trzy dni. | A hugely common filler in speech.
es decir | that is (to say) | to znaczy; czyli | phr | 🗨️ | Es bilingüe, {es decir}, habla dos idiomas. | She's bilingual, that is, she speaks two languages. | Jest dwujęzyczna, to znaczy mówi w dwóch językach. | More formal than "o sea".
en primer lugar | firstly | po pierwsze | phr | 1️⃣ | {En primer lugar}, quiero darte las gracias. | First of all, I want to thank you. | Przede wszystkim chcę ci podziękować. | Then: en segundo lugar, por último…
por último | finally; lastly | na koniec; wreszcie | phr | 🔚 | Y {por último}, el postre. | And finally, dessert. | I na koniec deser. | The last item in a list.
por fin | at last | nareszcie; w końcu | phr | 🎉 | ¡{Por fin} llegas! | You're here at last! | Nareszcie jesteś! | Relief after waiting. "por último" = last in a list.
para que | so that | żeby; aby | conj | 🎯 | Te lo explico {para que} lo entiendas. | I'm explaining it so that you understand. | Tłumaczę ci to, żebyś zrozumiała. | Always followed by the subjunctive.
a pesar de | despite | mimo; pomimo | phr | 💪 | {A pesar de} la lluvia, salimos. | Despite the rain, we went out. | Mimo deszczu wyszliśmy. | a pesar de que + verb = mimo że.
en cuanto a | as for; regarding | jeśli chodzi o; co do | phr | 📌 | {En cuanto a} la fecha, ya te diré. | As for the date, I'll let you know. | Co do daty, dam ci znać. | Formal and useful in emails.
mientras que | whereas | podczas gdy | conj | ⚖️ | Él trabaja, {mientras que} ella estudia. | He works, whereas she studies. | On pracuje, podczas gdy ona studiuje. | Contrasts two people or things.
incluso | even | nawet | adv | ➕ | Trabaja {incluso} los domingos. | She even works on Sundays. | Pracuje nawet w niedziele. | Also "hasta": hasta los domingos.
`,
  },
  {
    id: 'u45',
    level: 'B1',
    emoji: '💡',
    title: { en: 'Ideas & abstract words', pl: 'Pojęcia abstrakcyjne' },
    items: `
la verdad | truth | prawda | f | ✅ | Dime la {verdad}. | Tell me the truth. | Powiedz mi prawdę. | ¿verdad? at the end of a sentence = prawda?
la mentira | lie | kłamstwo | f | 🤥 | Eso es {mentira}. | That's a lie. | To kłamstwo. | mentir = to lie (e → ie: miento).
la libertad | freedom | wolność | f | 🕊️ | La {libertad} es muy importante. | Freedom is very important. | Wolność jest bardzo ważna. | -tad = -ść. Like "liberty".
la igualdad | equality | równość | f | ⚖️ | Luchamos por la {igualdad}. | We fight for equality. | Walczymy o równość. | igual = equal; the same.
la justicia | justice | sprawiedliwość | f | ⚖️ | No hay {justicia} en el mundo. | There's no justice in the world. | Nie ma sprawiedliwości na świecie. | justo = fair.
la responsabilidad | responsibility | odpowiedzialność | f | 🧑‍⚖️ | Es tu {responsabilidad}. | It's your responsibility. | To twoja odpowiedzialność. | -dad = -ść.
la posibilidad | possibility; chance | możliwość | f | 🔓 | Hay una {posibilidad} de lluvia. | There's a chance of rain. | Istnieje możliwość deszczu. | -dad = -ść.
la realidad | reality | rzeczywistość | f | 🌐 | La {realidad} es muy diferente. | Reality is very different. | Rzeczywistość jest zupełnie inna. | en realidad = actually.
el sentido | sense; meaning; direction | sens; zmysł; kierunek | m | 🧭 | No tiene {sentido}. | It makes no sense. | To nie ma sensu. | Exactly like Polish "nie ma sensu"! Also a sense: el sentido del humor.
la causa | cause | przyczyna | f | 🔍 | ¿Cuál es la {causa} del problema? | What's the cause of the problem? | Jaka jest przyczyna problemu? | a causa de = because of.
el efecto | effect | skutek; efekt | m | 💥 | El medicamento tiene {efectos} secundarios. | The medicine has side effects. | Lek ma skutki uboczne. | Like Polish "efekt".
el resultado | result | wynik; rezultat | m | 📊 | El {resultado} es muy bueno. | The result is very good. | Wynik jest bardzo dobry. | Like "result".
la diferencia | difference | różnica | f | ↔️ | No veo la {diferencia}. | I can't see the difference. | Nie widzę różnicy. | diferente = different.
la cosa | thing | rzecz | f | 📦 | Tengo muchas {cosas} que hacer. | I have lots of things to do. | Mam mnóstwo rzeczy do zrobienia. | Very frequent: ¿Qué cosa? = Co takiego?
la manera | way; manner | sposób | f | 🛤️ | No hay otra {manera}. | There's no other way. | Nie ma innego sposobu. | Also "la forma" and "el modo". de todas maneras = anyway.
el ejemplo | example | przykład | m | 📌 | ¿Puedes darme un {ejemplo}? | Can you give me an example? | Możesz podać mi przykład? | por ejemplo = na przykład.
la parte | part | część | f | 🧩 | La mejor {parte} es el final. | The best part is the ending. | Najlepsza część to zakończenie. | por todas partes = everywhere.
el valor | value; courage | wartość; odwaga | m | 💎 | Tiene mucho {valor} sentimental. | It has great sentimental value. | Ma dużą wartość sentymentalną. | Also courage: tener valor = mieć odwagę.
el desarrollo | development | rozwój | m | 📈 | El {desarrollo} de la ciudad es muy rápido. | The city is developing very fast. | Miasto bardzo szybko się rozwija. | desarrollar = to develop.
la falta | lack; mistake | brak; błąd | f | 🕳️ | Es por {falta} de tiempo. | It's because of a lack of time. | To z braku czasu. | hacer falta = to be needed: me hace falta = potrzebuję.
la necesidad | need; necessity | potrzeba; konieczność | f | 🆘 | No hay {necesidad} de gritar. | There's no need to shout. | Nie ma potrzeby krzyczeć. | Like "necessity".
el fin | end; aim | koniec; cel | m | 🔚 | Es el {fin} de una época. | It's the end of an era. | To koniec pewnej epoki. | al fin y al cabo = after all.
el hecho | fact; deed | fakt; czyn | m | 📌 | Es un {hecho}. | It's a fact. | To fakt. | Also the participle of hacer: he hecho = zrobiłam. de hecho = in fact.
`,
  },
  {
    id: 'u46',
    level: 'B1',
    emoji: '📞',
    title: { en: 'Phone, letters & forms', pl: 'Telefon, listy i formularze' },
    items: `
la llamada | call | rozmowa telefoniczna; połączenie | f | 📞 | Tengo una {llamada} perdida. | I have a missed call. | Mam nieodebrane połączenie. | From llamar.
¿diga? / ¿dígame? | hello? (answering the phone) | słucham? | phr | ☎️ | ¿{Diga}? ¿Quién es? | Hello? Who's calling? | Halo? Kto mówi? | How Spaniards answer the phone (literally "say?"). Also: ¿Sí?
¿de parte de quién? | who's calling? | kto mówi?; w jakiej sprawie? | phr | 🙋 | Un momento, ¿{de parte de quién}? | One moment, who's calling? | Chwileczkę, kto mówi? | Literally "on behalf of whom?" — the receptionist's classic question.
colgar | to hang up; to hang | rozłączać się; wieszać | v | 📵 | Lo siento, tengo que {colgar}. | Sorry, I have to hang up. | Przepraszam, muszę kończyć. | o → ue: cuelgo. ¡No cuelgues! = Nie rozłączaj się!
el contestador | voicemail; answering machine | poczta głosowa; automatyczna sekretarka | m | 📼 | Te he dejado un mensaje en el {contestador}. | I left you a voicemail. | Zostawiłam ci wiadomość na poczcie głosowej. | From contestar (to answer).
el formulario | form | formularz | m | 📝 | Rellene este {formulario}, por favor. | Fill in this form, please. | Proszę wypełnić ten formularz. | Like Polish "formularz".
rellenar | to fill in; to refill | wypełniać; dolewać | v | 🖊️ | Tengo que {rellenar} muchos papeles. | I have to fill in lots of paperwork. | Muszę wypełnić mnóstwo papierów. | Spanish bureaucracy loves "papeles"!
la firma | signature | podpis | f | ✍️ | Falta su {firma} aquí. | Your signature is missing here. | Brakuje tu pana podpisu. | False friend: la firma = signature, not a company (la empresa)!
la dirección | address; direction; management | adres; kierunek; zarząd | f | 🏠 | ¿Cuál es tu {dirección}? | What's your address? | Jaki jest twój adres? | Also "direction" and "management".
la fecha | date | data | f | 📅 | ¿Qué {fecha} es hoy? | What's the date today? | Którego jest dzisiaj? | fecha de nacimiento = date of birth.
el documento | document | dokument | m | 📄 | Necesito un {documento} de identidad. | I need an ID document. | Potrzebuję dowodu tożsamości. | el DNI = Spanish ID card; el NIE = a foreigner's ID number.
el sobre | envelope | koperta | m | ✉️ | Pon la carta en el {sobre}. | Put the letter in the envelope. | Włóż list do koperty. | Also a preposition: sobre = on; about.
el sello | stamp; seal | znaczek; pieczątka | m | 📮 | Necesito un {sello} para Polonia. | I need a stamp for Poland. | Potrzebuję znaczka do Polski. | Also an official stamp.
enviar | to send | wysyłać | v | 📤 | Te {envío} el documento ahora. | I'm sending you the document now. | Wysyłam ci teraz dokument. | envío, envías (stress on the í). Also "mandar".
recibir | to receive | otrzymywać; dostawać | v | 📥 | ¿Has {recibido} mi mensaje? | Have you got my message? | Dostałaś moją wiadomość? | Like "receive".
el paquete | parcel; packet | paczka | m | 📦 | Ha llegado un {paquete} para ti. | A parcel has arrived for you. | Przyszła do ciebie paczka. | Like Polish "pakiet".
estimado / estimada | dear (formal) | szanowny / szanowna | adj | 💌 | {Estimada} señora García: | Dear Mrs García, | Szanowna Pani! | The formal opening of a letter, followed by a colon.
atentamente | yours sincerely | z poważaniem | adv | 🖋️ | Muchas gracias. {Atentamente}, Ana Kowalska. | Many thanks. Yours sincerely, Ana Kowalska. | Dziękuję bardzo. Z poważaniem, Ana Kowalska. | The formal closing of a letter or email.
el asunto | subject; matter | temat; sprawa | m | 📌 | Escribe el {asunto} del correo. | Write the subject of the email. | Wpisz temat e-maila. | Also "matter": es asunto mío = to moja sprawa.
adjuntar | to attach | załączać | v | 📎 | Te {adjunto} el documento. | I'm attaching the document. | W załączniku przesyłam dokument. | adjunto = attached.
el plazo | deadline; period; instalment | termin; rata | m | ⏳ | El {plazo} termina el viernes. | The deadline is Friday. | Termin mija w piątek. | pagar a plazos = to pay in instalments.
la solicitud | application | wniosek; podanie | f | 📋 | He enviado la {solicitud}. | I've sent the application. | Wysłałam wniosek. | solicitar = to apply for.
el código postal | postcode | kod pocztowy | m | 🏷️ | ¿Cuál es el {código postal}? | What's the postcode? | Jaki jest kod pocztowy? | Like "postal code".
contestar | to answer | odpowiadać; odbierać | v | 💬 | No {contesta} al teléfono. | He isn't answering the phone. | Nie odbiera telefonu. | Also "responder". contestar al teléfono = odebrać telefon.
`,
  },
  {
    id: 'u47',
    level: 'B1',
    emoji: '😎',
    title: { en: 'Everyday expressions', pl: 'Wyrażenia na co dzień' },
    items: `
¡qué va! | no way!; not at all! | gdzie tam!; skąd! | int | 🙅 | ¿Cansada yo? ¡{Qué va}! | Me, tired? Not at all! | Ja zmęczona? Skąd! | A very Spanish way to say "no way".
¡ojalá! | I hope so!; if only! | oby!; daj Boże! | int | 🤞 | ¡{Ojalá} haga sol mañana! | I hope it's sunny tomorrow! | Oby jutro było słońce! | From Arabic "if God wills". Followed by the subjunctive.
¡menos mal! | thank goodness! | całe szczęście! | int | 😅 | ¡{Menos mal} que has venido! | Thank goodness you came! | Całe szczęście, że przyszłaś! | Literally "less bad".
dar igual | not to matter | być obojętnym | phr | 🤷 | Me {da igual}. | I don't mind. | Wszystko mi jedno. | Literally "it gives the same". Also: me da lo mismo.
ni idea | no idea | nie mam pojęcia | phr | 🤷 | No tengo {ni idea} de dónde está. | I have no idea where it is. | Nie mam pojęcia, gdzie to jest. | The short answer: ¡Ni idea!
estar hecho polvo / estar hecha polvo | to be worn out | być wykończonym | phr | 🥴 | Después del viaje {estoy hecha polvo}. | After the trip I'm shattered. | Po podróży jestem wykończona. | Literally "to be made into dust". Very colloquial.
tener prisa | to be in a hurry | spieszyć się | phr | 🏃 | Lo siento, {tengo prisa}. | Sorry, I'm in a hurry. | Przepraszam, spieszę się. | Literally "to have hurry". ¡Date prisa! = Pospiesz się!
tener suerte | to be lucky | mieć szczęście | phr | 🍀 | ¡Qué {suerte} tienes! | You're so lucky! | Ale masz szczęście! | ¡Buena suerte! = Powodzenia! Just like Polish "mieć szczęście".
¡que aproveche! | enjoy your meal! | smacznego! | int | 🍽️ | Aquí tienes la paella. ¡{Que aproveche}! | Here's the paella. Enjoy your meal! | Proszę, oto paella. Smacznego! | Also "¡buen provecho!". Said even to strangers eating nearby.
¡qué rollo! | what a drag! | ale nuda! | int | 😩 | ¡{Qué rollo} de película! | What a boring film! | Ale nudny film! | Colloquial Spain. un rollo = a bore (and a roll).
¡qué guay! | cool! | super!; ekstra! | int | 😎 | ¡{Qué guay} tu chaqueta! | Your jacket is so cool! | Ale super kurtka! | Colloquial Spain. In Mexico: ¡qué padre!; in Colombia: ¡qué chévere!
de todas formas | anyway | tak czy inaczej; w każdym razie | phr | 🔄 | {De todas formas}, gracias por todo. | Anyway, thanks for everything. | Tak czy inaczej, dzięki za wszystko. | Also "de todas maneras", "de todos modos".
a lo mejor | maybe | może; być może | phr | 🤷 | {A lo mejor} voy mañana. | Maybe I'll go tomorrow. | Może pójdę jutro. | Very common in speech. Literally "at the best".
vale la pena | it's worth it | warto | phr | 💎 | {Vale la pena} visitar Granada. | It's worth visiting Granada. | Warto odwiedzić Granadę. | Literally "it's worth the sorrow". No vale la pena = nie warto.
hacer caso | to pay attention; to listen to | słuchać (kogoś); zwracać uwagę | phr | 👂 | Mi hijo no me {hace caso}. | My son doesn't listen to me. | Mój syn mnie nie słucha. | hacer caso a alguien = posłuchać kogoś.
tomar el pelo | to pull someone's leg | nabierać kogoś | phr | 😜 | ¿Me estás {tomando el pelo}? | Are you pulling my leg? | Nabierasz mnie? | Literally "to take someone's hair".
¡ánimo! | come on!; cheer up! | głowa do góry!; dasz radę! | int | 💪 | ¡{Ánimo}, tú puedes! | Come on, you can do it! | Dasz radę! | Encouragement before an exam or on a hard day.
¡enhorabuena! | congratulations! | gratulacje! | int | 🎉 | ¡{Enhorabuena} por tu boda! | Congratulations on your wedding! | Gratulacje z okazji ślubu! | For achievements. Literally "in a good hour".
tener en cuenta | to bear in mind | brać pod uwagę | phr | 🧠 | Hay que {tener en cuenta} el precio. | You have to bear the price in mind. | Trzeba wziąć pod uwagę cenę. | Literally "to have in the account".
ir al grano | to get to the point | przejść do rzeczy | phr | 🎯 | Vamos a {ir al grano}. | Let's get to the point. | Przejdźmy do rzeczy. | Literally "to go to the grain".
meter la pata | to put your foot in it | strzelić gafę | phr | 🙊 | Creo que he {metido la pata}. | I think I've put my foot in it. | Chyba strzeliłam gafę. | Literally "to put the paw in".
`,
  },
];

export const FIELDS = ['word', 'en', 'pl', 'type', 'emoji', 'ex', 'exEn', 'exPl', 'note'];
