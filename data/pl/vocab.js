// Core Polish vocabulary for a Greek speaker who also knows English, ordered by usefulness
// and frequency. The ~1000 most frequent words cover roughly 80% of everyday speech
// (Nation, 2006), so they come first.
//
// One line per item, fields separated by " | ":
//   polish | english | greek | type | emoji | example (target in {braces}) | example EN | example EL | note
// type: m / f / n (noun gender), mpl / npl (plural-only nouns), v, adj, adv, prep, conj, pron, det, num, int, phr
// Polish has no articles: nouns are listed bare, and their gender is practised with
// "ten / ta / to". Verbs are listed as aspect pairs, imperfective / perfective (robić /
// zrobić), just like Greek γράφω / γράψω.
// Alternatives are separated by " / ". Optional parts go in (parentheses).
// Never use ";" in the Polish column (it splits alternatives).
// The item id is derived from the Polish text: changing it resets that word's progress.

export const UNITS = [
  // ================================================================ A1
  {
    id: 'u01',
    level: 'A1',
    emoji: '👋',
    title: { en: 'Hello!', el: 'Γεια!' },
    items: `
cześć | hi; bye | γεια (σου) | int | 👋 | {Cześć}, Ania! Co słychać? | Hi, Ania! How's it going? | Γεια σου, Άνια! Τι νέα; | Informal, like γεια σου: both hello and goodbye. cz ≈ τσ, but harder.
dzień dobry | good morning; hello (polite) | καλημέρα; γεια σας | phr | 🌅 | {Dzień dobry}, panie doktorze! | Good morning, doctor! | Καλημέρα, γιατρέ! | Literally "good day". Used all day until the evening.
dobry wieczór | good evening | καλησπέρα | phr | 🌆 | {Dobry wieczór}, zapraszam do środka. | Good evening, please come in. | Καλησπέρα, περάστε μέσα. | Only as a greeting when you arrive, like καλησπέρα.
dobranoc | good night | καληνύχτα | int | 🌙 | {Dobranoc}, śpij dobrze! | Good night, sleep well! | Καληνύχτα, καλό ύπνο! | Only when going to bed.
do widzenia | goodbye | αντίο; γεια σας | phr | 👋 | {Do widzenia}, miłego dnia! | Goodbye, have a nice day! | Αντίο, καλή σας μέρα! | Literally "till seeing". Polite; with friends say cześć or pa.
pa | bye | γεια; τα λέμε | int | 🙋 | {Pa}, do jutra! | Bye, see you tomorrow! | Γεια, τα λέμε αύριο! | Very informal, often doubled: pa pa!
na razie | see you; bye for now | τα λέμε | phr | ✌️ | Dobra, {na razie}! | OK, see you! | Εντάξει, τα λέμε! | -
dziękuję | thank you | ευχαριστώ | int | 🙏 | {Dziękuję} za kawę. | Thanks for the coffee. | Ευχαριστώ για τον καφέ. | dzi ≈ τζι. Informal: dzięki.
proszę | please; here you are; you're welcome | παρακαλώ; ορίστε | int | 🙂 | {Proszę}, to dla ciebie. | Here you go, this is for you. | Ορίστε, αυτό είναι για σένα. | Works like παρακαλώ: please, you're welcome, and "pardon?" (Proszę?).
przepraszam | sorry; excuse me | συγγνώμη; με συγχωρείτε | int | 🙇 | {Przepraszam}, gdzie jest toaleta? | Excuse me, where is the toilet? | Συγγνώμη, πού είναι η τουαλέτα; | rz sounds like the s in "pleasure"; after p it goes voiceless: prz ≈ πσ.
tak | yes | ναι | int | ✅ | {Tak}, jestem z Grecji. | Yes, I'm from Greece. | Ναι, είμαι από την Ελλάδα. | -
nie | no; not | όχι; δεν | int | ❌ | {Nie}, dziękuję. | No, thank you. | Όχι, ευχαριστώ. | Careful: Polish nie = no, Greek ναι = yes! It also means "not": Nie wiem = Δεν ξέρω.
jak się masz? | how are you? | πώς είσαι; τι κάνεις | phr | 🤗 | Cześć, Marek! {Jak się masz}? | Hi, Marek! How are you? | Γεια σου, Μάρεκ! Τι κάνεις; | Polite: Jak się pan / pani ma?
dobrze | well; fine; OK | καλά; εντάξει | adv | 👍 | Dziękuję, {dobrze}. A ty? | Fine, thanks. And you? | Καλά, ευχαριστώ. Εσύ; | Also "OK, agreed", like εντάξει.
świetnie | great | τέλεια; πολύ καλά | adv | 🌟 | Wszystko {świetnie}! | Everything's great! | Όλα τέλεια! | ś is a soft s: put the middle of your tongue up, as in "σι".
tak sobie | so-so | έτσι κι έτσι | phr | 🤷 | Jak się masz? {Tak sobie}. | How are you? So-so. | Τι κάνεις; Έτσι κι έτσι. | -
mam na imię… | my name is… | με λένε… | phr | 📛 | {Mam na imię} Eleni. | My name is Eleni. | Με λένε Ελένη. | Literally "I have for a name". With your surname: Nazywam się…
jak masz na imię? | what's your name? | πώς σε λένε | phr | ❓ | Cześć! {Jak masz na imię}? | Hi! What's your name? | Γεια! Πώς σε λένε; | -
miło mi | nice to meet you | χάρηκα; χαίρω πολύ | phr | 🤝 | Jestem Nikos. {Miło mi}! | I'm Nikos. Nice to meet you! | Είμαι ο Νίκος. Χάρηκα! | Literally "it is nice to me".
skąd jesteś? | where are you from? | από πού είσαι | phr | 🌍 | A ty, {skąd jesteś}? | And you, where are you from? | Κι εσύ, από πού είσαι; | ą is a nasal o, like "on" in French.
jestem z… | I'm from… | είμαι από… | phr | 📍 | {Jestem z} Aten. | I'm from Athens. | Είμαι από την Αθήνα. | z takes the genitive: z Grecji, z Polski, z Aten.
Grecja | Greece | Ελλάδα | f | 🇬🇷 | Moja rodzina mieszka w {Grecji}. | My family lives in Greece. | Η οικογένειά μου μένει στην Ελλάδα. | w Grecji = στην Ελλάδα. The ending changes after prepositions: these are the cases.
Polska | Poland | Πολωνία | f | 🇵🇱 | Mieszkam w {Polsce} od roku. | I've lived in Poland for a year. | Μένω στην Πολωνία έναν χρόνο. | w Polsce = in Poland, z Polski = from Poland.
pan / pani | Mr; sir / Mrs; madam; you (polite) | κύριος / κυρία; εσείς (ευγενικά) | m | 🎩 | Czy {pan} mówi po angielsku? | Do you speak English? (to a man) | Μιλάτε αγγλικά; (σε άντρα) | Polite "you" in Polish is "sir / madam" with the verb in the third person: pan mówi = you speak. Like Greek εσείς.
`,
  },
  {
    id: 'u02',
    level: 'A1',
    emoji: '🙋',
    title: { en: 'I, you, he… to be & to have', el: 'Εγώ, εσύ… είμαι & έχω' },
    items: `
ja | I | εγώ | pron | 🙋 | {Ja} jestem Nikos, a ty? | I'm Nikos, and you? | Εγώ είμαι ο Νίκος, εσύ; | Usually dropped, as in Greek: Jestem Nikos.
ty | you (one person) | εσύ | pron | 👉 | A {ty}, co robisz? | And you, what are you doing? | Κι εσύ, τι κάνεις; | -
on / ona / ono | he / she / it | αυτός / αυτή / αυτό | pron | 👤 | {Ona} jest z Krakowa. | She's from Kraków. | Αυτή είναι από την Κρακοβία. | Three genders, like αυτός / αυτή / αυτό.
my | we | εμείς | pron | 👥 | {My} mieszkamy w Warszawie. | We live in Warsaw. | Εμείς μένουμε στη Βαρσοβία. | -
wy | you (plural) | εσείς | pron | 👐 | Czy {wy} też jesteście z Grecji? | Are you from Greece too? | Είστε κι εσείς από την Ελλάδα; | Only plural. To be polite to one person, use pan / pani.
oni / one | they (with men / without men) | αυτοί / αυτές, αυτά | pron | 👪 | {Oni} są bardzo mili. | They're very nice. | Είναι πολύ ευγενικοί. | oni if the group has at least one man, otherwise one.
być | to be | είμαι | v | 🟰 | Chcę {być} lekarzem. | I want to be a doctor. | Θέλω να γίνω γιατρός. | jestem, jesteś, jest, jesteśmy, jesteście, są.
jestem | I am | είμαι | phr | 🙋 | {Jestem} zmęczony. | I'm tired. | Είμαι κουρασμένος. | -
jest | is; there is | είναι; υπάρχει | phr | 👉 | Gdzie {jest} apteka? | Where is the pharmacy? | Πού είναι το φαρμακείο; | Also "there is": Tu jest sklep = Εδώ υπάρχει μαγαζί. Apteka comes from Greek αποθήκη!
są | they are; there are | είναι; υπάρχουν | phr | 👥 | Tu {są} dobre restauracje. | There are good restaurants here. | Εδώ υπάρχουν καλά εστιατόρια. | Pronounced like "sǫ", nasal.
mieć | to have | έχω | v | 🤲 | Muszę {mieć} więcej czasu. | I need to have more time. | Πρέπει να έχω περισσότερο χρόνο. | mam, masz, ma, mamy, macie, mają.
mam | I have | έχω | phr | ✋ | {Mam} brata i siostrę. | I have a brother and a sister. | Έχω έναν αδερφό και μια αδερφή. | Mam … lat = I'm … years old: Mam trzydzieści lat.
nie ma | there isn't; he / she doesn't have | δεν υπάρχει; δεν έχει | phr | 🚫 | Dzisiaj {nie ma} mleka. | There's no milk today. | Σήμερα δεν έχει γάλα. | After "nie ma" the noun goes into the genitive: mleko → nie ma mleka.
to | this; it; that | αυτό; αυτό είναι | pron | 👇 | {To} jest mój dom. | This is my house. | Αυτό είναι το σπίτι μου. | To jest… = This is… The most useful little phrase.
ten / ta / to | this (m / f / n) | αυτός / αυτή / αυτό (εδώ) | det | ☝️ | {Ta} kawa jest zimna. | This coffee is cold. | Αυτός ο καφές είναι κρύος. | They show the gender of the noun: ten dom, ta kawa, to okno.
mój / moja / moje | my; mine | μου; δικός μου | det | 🫵 | To jest {moja} żona. | This is my wife. | Αυτή είναι η γυναίκα μου. | It agrees with the noun, like an adjective: mój dom, moja kawa, moje okno. Greek puts μου after the noun.
twój / twoja / twoje | your (one person) | σου; δικός σου | det | 👉 | Czy to {twój} telefon? | Is this your phone? | Είναι αυτό το τηλέφωνό σου; | -
jego | his; him | του | det | 👨 | To jest {jego} samochód. | That's his car. | Αυτό είναι το αυτοκίνητό του. | Never changes, like του.
jej | her | της | det | 👩 | Znam {jej} siostrę. | I know her sister. | Ξέρω την αδερφή της. | -
nasz / nasza / nasze | our | μας | det | 🏠 | {Nasze} mieszkanie jest małe. | Our flat is small. | Το διαμέρισμά μας είναι μικρό. | -
wasz / wasza / wasze | your (plural) | σας | det | 👐 | Gdzie jest {wasz} hotel? | Where is your hotel? | Πού είναι το ξενοδοχείο σας; | -
ich | their; them | τους | det | 👪 | Lubię {ich} dzieci. | I like their children. | Μου αρέσουν τα παιδιά τους. | -
`,
  },
  {
    id: 'u03',
    level: 'A1',
    emoji: '⚙️',
    title: { en: 'Essential verbs', el: 'Βασικά ρήματα' },
    items: `
robić / zrobić | to do; to make | κάνω | v | 🛠️ | Co {robisz} wieczorem? | What are you doing tonight? | Τι κάνεις απόψε; | Aspect pair, just like Greek: robię = κάνω (ongoing), zrobię = θα κάνω (once, completed).
chcieć | to want | θέλω | v | 🙏 | {Chcę} kawę z mlekiem. | I want a coffee with milk. | Θέλω έναν καφέ με γάλα. | chcę, chcesz, chce. Polite: Chciałbym / Chciałabym… = Θα ήθελα…
móc | can; to be able | μπορώ | v | 💪 | Czy {mogę} wejść? | May I come in? | Μπορώ να μπω; | mogę, możesz, może. Then the infinitive: mogę wejść = μπορώ να μπω.
musieć | must; to have to | πρέπει | v | ❗ | {Muszę} iść do pracy. | I have to go to work. | Πρέπει να πάω στη δουλειά. | Unlike πρέπει, it changes with the person: muszę, musisz, musi.
wiedzieć | to know (a fact) | ξέρω (κάτι) | v | 💡 | Nie {wiem}, gdzie on jest. | I don't know where he is. | Δεν ξέρω πού είναι. | wiem, wiesz, wie. For people and places use znać.
znać | to know (someone, something) | γνωρίζω; ξέρω (κάποιον) | v | 🤝 | {Znasz} Warszawę? | Do you know Warsaw? | Ξέρεις τη Βαρσοβία; | znam, znasz, zna. Same root as Greek γνωρίζω (gn-/zn-).
mówić / powiedzieć | to speak; to say | μιλάω; λέω | v | 🗣️ | {Mówisz} po polsku? | Do you speak Polish? | Μιλάς πολωνικά; | po polsku = in Polish, po grecku = in Greek.
rozumieć / zrozumieć | to understand | καταλαβαίνω | v | 🧠 | Przepraszam, nie {rozumiem}. | Sorry, I don't understand. | Συγγνώμη, δεν καταλαβαίνω. | rozumiem, rozumiesz, rozumie.
iść / pójść | to go (on foot) | πηγαίνω (με τα πόδια) | v | 🚶 | {Idę} do sklepu. | I'm going to the shop. | Πάω στο μαγαζί. | Polish has two "go" verbs: iść on foot, jechać by vehicle. Greek πάω covers both.
jechać / pojechać | to go (by vehicle); to drive | πηγαίνω (με όχημα) | v | 🚗 | Jutro {jadę} do Krakowa. | Tomorrow I'm going to Kraków. | Αύριο πάω στην Κρακοβία. | jadę, jedziesz, jedzie.
jeść / zjeść | to eat | τρώω | v | 🍽️ | Co {jesz} na śniadanie? | What do you eat for breakfast? | Τι τρως για πρωινό; | jem, jesz, je.
pić / wypić | to drink | πίνω | v | 🥤 | {Piję} dużo wody. | I drink a lot of water. | Πίνω πολύ νερό. | piję, pijesz, pije. Same root as πίνω.
mieszkać | to live (somewhere) | μένω | v | 🏠 | Gdzie {mieszkasz}? | Where do you live? | Πού μένεις; | For "be alive" Polish says żyć (= ζω).
pracować | to work | δουλεύω | v | 💼 | {Pracuję} w biurze. | I work in an office. | Δουλεύω σε γραφείο. | -ować verbs drop -ow-: pracuję, pracujesz, pracuje.
lubić | to like | μου αρέσει | v | ❤️ | {Lubię} polską muzykę. | I like Polish music. | Μου αρέσει η πολωνική μουσική. | Unlike μου αρέσει, the person who likes is the subject: Lubię kawę = I like coffee.
kochać | to love | αγαπάω | v | 😍 | {Kocham} cię. | I love you. | Σ' αγαπώ. | -
widzieć / zobaczyć | to see | βλέπω | v | 👀 | {Widzisz} ten zamek? | Do you see that castle? | Βλέπεις αυτό το κάστρο; | Same pair as βλέπω / δω.
słyszeć / usłyszeć | to hear | ακούω | v | 👂 | Nie {słyszę} cię dobrze. | I can't hear you well. | Δεν σε ακούω καλά. | -
dawać / dać | to give | δίνω | v | 🎁 | {Daj} mi chwilę. | Give me a moment. | Δώσε μου ένα λεπτό. | Different stems for the two aspects, like δίνω / δώσω.
brać / wziąć | to take | παίρνω | v | ✋ | {Wezmę} tę torbę. | I'll take this bag. | Θα πάρω αυτή την τσάντα. | brać and wziąć look nothing alike, like παίρνω / πάρω.
czekać / poczekać | to wait | περιμένω | v | ⏳ | {Czekam} na autobus. | I'm waiting for the bus. | Περιμένω το λεωφορείο. | czekać na + accusative = περιμένω κάτι.
szukać / poszukać | to look for | ψάχνω | v | 🔍 | {Szukam} hotelu. | I'm looking for a hotel. | Ψάχνω ξενοδοχείο. | szukać takes the genitive: hotel → hotelu.
`,
  },
  {
    id: 'u04',
    level: 'A1',
    emoji: '👨‍👩‍👧',
    title: { en: 'Family & people', el: 'Οικογένεια & άνθρωποι' },
    items: `
rodzina | family | οικογένεια | f | 👨‍👩‍👧 | Moja {rodzina} jest duża. | My family is big. | Η οικογένειά μου είναι μεγάλη. | -
mama | mum | μαμά | f | 👩 | {Mama} gotuje obiad. | Mum is cooking lunch. | Η μαμά μαγειρεύει φαγητό. | Formal: matka = μητέρα.
tata | dad | μπαμπάς | m | 👨 | Mój {tata} jest lekarzem. | My dad is a doctor. | Ο μπαμπάς μου είναι γιατρός. | Masculine even though it ends in -a. Formal: ojciec.
rodzice | parents | γονείς | mpl | 👪 | Moi {rodzice} mieszkają w Gdańsku. | My parents live in Gdańsk. | Οι γονείς μου μένουν στο Γκντανσκ. | -
brat | brother | αδερφός | m | 👦 | Mój {brat} ma dwadzieścia lat. | My brother is twenty. | Ο αδερφός μου είναι είκοσι χρονών. | Like English "brother", Latin frater.
siostra | sister | αδερφή | f | 👧 | Mam jedną {siostrę}. | I have one sister. | Έχω μία αδερφή. | -
syn | son | γιος | m | 👦 | Ich {syn} studiuje w Krakowie. | Their son studies in Kraków. | Ο γιος τους σπουδάζει στην Κρακοβία. | -
córka | daughter | κόρη | f | 👧 | To jest moja {córka}, Zosia. | This is my daughter, Zosia. | Αυτή είναι η κόρη μου, η Ζόσια. | -
dziecko | child | παιδί | n | 🧒 | Mają jedno {dziecko}. | They have one child. | Έχουν ένα παιδί. | Plural: dzieci.
babcia | grandma | γιαγιά | f | 👵 | {Babcia} robi najlepsze pierogi. | Grandma makes the best dumplings. | Η γιαγιά φτιάχνει τα καλύτερα πιερόγκι. | -
dziadek | grandpa | παππούς | m | 👴 | Mój {dziadek} lubi szachy. | My grandpa likes chess. | Ο παππούς μου αγαπάει το σκάκι. | -
mąż | husband | σύζυγος; άντρας | m | 🤵 | Jej {mąż} jest Grekiem. | Her husband is Greek. | Ο άντρας της είναι Έλληνας. | ą before ż sounds like "on".
żona | wife | σύζυγος; γυναίκα | f | 👰 | To jest moja {żona}, Kasia. | This is my wife, Kasia. | Αυτή είναι η γυναίκα μου, η Κάσια. | ż is like the s in "pleasure".
chłopak | boy; boyfriend | αγόρι; φίλος (σύντροφος) | m | 👦 | Mój {chłopak} jest z Poznania. | My boyfriend is from Poznań. | Ο φίλος μου είναι από το Πόζναν. | ch = χ.
dziewczyna | girl; girlfriend | κορίτσι; φίλη (σύντροφος) | f | 👧 | Jego {dziewczyna} jest bardzo miła. | His girlfriend is very nice. | Η φίλη του είναι πολύ ευγενική. | Feminine, while Greek κορίτσι is neuter.
kolega / koleżanka | friend; colleague | φίλος / φίλη; συνάδελφος | m | 🤝 | To mój {kolega} z pracy. | This is my colleague from work. | Είναι ο συνάδελφός μου από τη δουλειά. | A looser word than przyjaciel.
przyjaciel / przyjaciółka | (close) friend | (στενός) φίλος / φίλη | m | 🫂 | Ona jest moją najlepszą {przyjaciółką}. | She is my best friend. | Είναι η καλύτερή μου φίλη. | A real, close friend.
człowiek | person; human | άνθρωπος | m | 🧍 | To dobry {człowiek}. | He's a good person. | Είναι καλός άνθρωπος. | Plural: ludzie.
ludzie | people | άνθρωποι; κόσμος | mpl | 👥 | W Polsce {ludzie} są gościnni. | In Poland people are hospitable. | Στην Πολωνία οι άνθρωποι είναι φιλόξενοι. | -
mężczyzna | man | άντρας | m | 👨 | Ten {mężczyzna} to mój sąsiad. | That man is my neighbour. | Αυτός ο άντρας είναι ο γείτονάς μου. | Masculine, though it ends in -a.
kobieta | woman | γυναίκα | f | 👩 | Ta {kobieta} pracuje w banku. | That woman works in a bank. | Αυτή η γυναίκα δουλεύει σε τράπεζα. | -
Grek / Greczynka | Greek (person) | Έλληνας / Ελληνίδα | m | 🇬🇷 | Jestem {Grekiem}. | I'm Greek. | Είμαι Έλληνας. | After jestem, nouns take the instrumental: Grek → Grekiem, Greczynka → Greczynką.
Polak / Polka | Pole | Πολωνός / Πολωνή | m | 🇵🇱 | Mój mąż jest {Polakiem}. | My husband is Polish. | Ο άντρας μου είναι Πολωνός. | Nationalities have capitals, but languages don't: po polsku.
`,
  },
  {
    id: 'u05',
    level: 'A1',
    emoji: '☕',
    title: { en: 'At the café', el: 'Στο καφέ' },
    items: `
kawa | coffee | καφές | f | ☕ | Poproszę {kawę} z mlekiem. | A coffee with milk, please. | Έναν καφέ με γάλα, παρακαλώ. | Feminine in Polish: ta kawa.
herbata | tea | τσάι | f | 🍵 | Piję {herbatę} z cytryną. | I drink tea with lemon. | Πίνω τσάι με λεμόνι. | From Latin herba + "tea".
woda | water | νερό | f | 💧 | Szklankę {wody}, proszę. | A glass of water, please. | Ένα ποτήρι νερό, παρακαλώ. | Still or sparkling: niegazowana / gazowana.
mleko | milk | γάλα | n | 🥛 | Kawa bez {mleka}. | Coffee without milk. | Καφές χωρίς γάλα. | bez takes the genitive: mleko → mleka.
sok | juice | χυμός | m | 🧃 | {Sok} pomarańczowy, proszę. | Orange juice, please. | Χυμό πορτοκάλι, παρακαλώ. | Greek χυμός and Polish sok are distant relatives (both "sap").
piwo | beer | μπίρα | n | 🍺 | Jedno {piwo}, proszę. | One beer, please. | Μία μπίρα, παρακαλώ. | Neuter: to piwo, jedno piwo.
wino | wine | κρασί | n | 🍷 | Czerwone czy białe {wino}? | Red or white wine? | Κόκκινο ή λευκό κρασί; | Like Greek οίνος (οινοπνευματώδη).
ciastko | cake; biscuit | γλυκό; μπισκότο | n | 🍰 | Jem {ciastko} do kawy. | I'm eating a cake with my coffee. | Τρώω ένα γλυκό με τον καφέ. | ci ≈ τσι, soft.
kanapka | sandwich | σάντουιτς | f | 🥪 | Mam {kanapkę} z serem. | I have a cheese sandwich. | Έχω ένα σάντουιτς με τυρί. | -
cukier | sugar | ζάχαρη | m | 🍬 | Bez {cukru}, proszę. | Without sugar, please. | Χωρίς ζάχαρη, παρακαλώ. | Masculine in Polish, feminine in Greek.
poproszę | I'd like…; can I have… | θα ήθελα…; θα πάρω… | phr | 🙋 | {Poproszę} dwie kawy. | Two coffees, please. | Δύο καφέδες, παρακαλώ. | The magic word for ordering anything.
rachunek | bill | λογαριασμός | m | 🧾 | Poproszę {rachunek}. | The bill, please. | Τον λογαριασμό, παρακαλώ. | -
ile kosztuje? | how much is it? | πόσο κάνει | phr | 💰 | {Ile kosztuje} ta herbata? | How much is this tea? | Πόσο κάνει αυτό το τσάι; | -
złoty | zloty (Polish money) | ζλότι | m | 💵 | To kosztuje dziesięć {złotych}. | It costs ten zlotys. | Κοστίζει δέκα ζλότι. | Literally "golden". 1 złoty, 2 złote, 5 złotych.
gorący / gorąca / gorące | hot | ζεστός | adj | 🔥 | Uwaga, kawa jest {gorąca}! | Careful, the coffee is hot! | Προσοχή, ο καφές είναι καυτός! | -
zimny / zimna / zimne | cold | κρύος | adj | 🧊 | Poproszę {zimne} piwo. | A cold beer, please. | Μια κρύα μπίρα, παρακαλώ. | zima = winter.
z | with; from | με; από | prep | ➕ | Herbata {z} cytryną. | Tea with lemon. | Τσάι με λεμόνι. | Two meanings: with (+ instrumental) = με, from (+ genitive) = από.
bez | without | χωρίς | prep | ➖ | Kawa {bez} cukru. | Coffee without sugar. | Καφές χωρίς ζάχαρη. | Always + genitive.
dla | for | για | prep | 🎀 | Ta kawa jest {dla} ciebie. | This coffee is for you. | Αυτός ο καφές είναι για σένα. | Always + genitive.
kelner / kelnerka | waiter / waitress | σερβιτόρος / σερβιτόρα | m | 🤵 | {Kelner} zaraz przyjdzie. | The waiter will come right away. | Ο σερβιτόρος θα έρθει αμέσως. | From German Kellner.
stolik | (café) table | τραπεζάκι | m | 🪑 | Czy ten {stolik} jest wolny? | Is this table free? | Είναι ελεύθερο αυτό το τραπέζι; | A small stół (table).
kawiarnia | café | καφετέρια; καφέ | f | 🏪 | Spotkajmy się w {kawiarni}. | Let's meet at the café. | Ας βρεθούμε στην καφετέρια. | -
cytryna | lemon | λεμόνι | f | 🍋 | Herbata z {cytryną}, proszę. | Tea with lemon, please. | Τσάι με λεμόνι, παρακαλώ. | z cytryną = with lemon (instrumental).
pyszny / pyszna / pyszne | delicious | νόστιμος; πεντανόστιμος | adj | 😋 | Ta zupa jest {pyszna}! | This soup is delicious! | Αυτή η σούπα είναι πεντανόστιμη! | -
tort | (layer) cake | τούρτα | m | 🎂 | Na urodziny jest {tort}. | There's a cake for the birthday. | Για τα γενέθλια έχει τούρτα. | Masculine, unlike Greek η τούρτα.
`,
  },
  {
    id: 'u06',
    level: 'A1',
    emoji: '🧩',
    title: { en: 'Little words that glue Polish together', el: 'Μικρές λέξεις που δένουν τα πολωνικά' },
    items: `
i | and | και | conj | ➕ | Kawa {i} ciastko. | Coffee and cake. | Καφές και γλυκό. | -
a | and; but; whereas | ενώ; και; αλλά | conj | ↔️ | Ja jestem z Aten, {a} ty? | I'm from Athens, and you? | Εγώ είμαι από την Αθήνα, εσύ; | For a contrast: ja piję kawę, a ty herbatę.
ale | but | αλλά | conj | ✋ | Chcę iść, {ale} nie mam czasu. | I want to go, but I don't have time. | Θέλω να πάω, αλλά δεν έχω χρόνο. | Also "what a…!": Ale zimno! = Τι κρύο!
albo / lub | or | ή | conj | 🔀 | Kawa {albo} herbata? | Coffee or tea? | Καφές ή τσάι; | In questions Poles often use czy: Kawa czy herbata?
czy | whether; or (in questions) | αν; ή | conj | ❔ | {Czy} mówisz po angielsku? | Do you speak English? | Μιλάς αγγλικά; | At the start it just turns a sentence into a yes/no question, like a spoken question mark.
w | in | σε; μέσα σε | prep | 📥 | Mieszkam {w} Warszawie. | I live in Warsaw. | Μένω στη Βαρσοβία. | w + locative for "where": w domu, w pracy. Pronounced f before voiceless sounds.
na | on; at; to | πάνω σε; σε | prep | 🔛 | Książka jest {na} stole. | The book is on the table. | Το βιβλίο είναι πάνω στο τραπέζι. | Also for some places: na poczcie, na dworcu, na uniwersytecie.
do | to; into | σε; προς | prep | ➡️ | Jadę {do} Polski. | I'm going to Poland. | Πηγαίνω στην Πολωνία. | do + genitive for going somewhere: do domu, do pracy.
od | from; since | από | prep | ⬅️ | Mam prezent {od} mamy. | I have a present from mum. | Έχω ένα δώρο από τη μαμά. | Also for time: od poniedziałku = από τη Δευτέρα.
o | about; at (time) | για; στις | prep | 💬 | Myślę {o} tobie. | I'm thinking about you. | Σε σκέφτομαι. | Also for times: o piątej = στις πέντε.
co | what | τι | pron | ❓ | {Co} to jest? | What is this? | Τι είναι αυτό; | -
kto | who | ποιος | pron | 🧑 | {Kto} to jest? | Who is that? | Ποιος είναι αυτός; | -
gdzie | where | πού | adv | 📍 | {Gdzie} jest dworzec? | Where is the station? | Πού είναι ο σταθμός; | -
kiedy | when | πότε | adv | 🕐 | {Kiedy} masz urodziny? | When is your birthday? | Πότε έχεις γενέθλια; | Also "when" in statements: Kiedy pada, siedzę w domu.
jak | how; like | πώς; σαν | adv | 🤔 | {Jak} to powiedzieć po polsku? | How do you say it in Polish? | Πώς το λέμε στα πολωνικά; | -
dlaczego | why | γιατί | adv | 🤷 | {Dlaczego} nie jesz? | Why aren't you eating? | Γιατί δεν τρως; | Informal: czemu.
bo | because | γιατί; επειδή | conj | 💬 | Nie idę, {bo} pada. | I'm not going, because it's raining. | Δεν πάω γιατί βρέχει. | Greek uses γιατί for both why and because; Polish has dlaczego and bo.
ile | how much; how many | πόσο; πόσα | adv | 🔢 | {Ile} masz lat? | How old are you? | Πόσων χρονών είσαι; | Literally "how many years do you have".
który / która / które | which; who (that) | ποιος; που | pron | 👆 | {Który} autobus jedzie do centrum? | Which bus goes to the centre? | Ποιο λεωφορείο πηγαίνει στο κέντρο; | Also "who / that" in the middle of a sentence: człowiek, który…
też | also; too | επίσης; κι εγώ | adv | ➕ | Ja {też}! | Me too! | Κι εγώ! | -
tylko | only; just | μόνο | adv | ☝️ | Mam {tylko} dziesięć złotych. | I only have ten zlotys. | Έχω μόνο δέκα ζλότι. | -
bardzo | very; very much | πολύ | adv | 💯 | Jest {bardzo} zimno. | It's very cold. | Κάνει πολύ κρύο. | With adjectives. "A lot of" is dużo.
coś | something; anything | κάτι | pron | ❓ | Chcesz {coś} do picia? | Do you want something to drink? | Θέλεις κάτι να πιεις; | -
nic | nothing | τίποτα | pron | 🕳️ | Nie rozumiem {nic}. | I don't understand anything. | Δεν καταλαβαίνω τίποτα. | Double negation, like Greek: nie… nic = δεν… τίποτα.
wtedy | then; at that time | τότε | adv | 🕰️ | {Wtedy} mieszkałem w Atenach. | At that time I lived in Athens. | Τότε έμενα στην Αθήνα. | -
niż | than | από (σε σύγκριση) | conj | ⚖️ | Kawa jest droższa {niż} herbata. | Coffee is more expensive than tea. | Ο καφές είναι ακριβότερος από το τσάι. | -
ktoś | someone | κάποιος | pron | 🕵️ | {Ktoś} dzwoni do drzwi. | Someone is ringing the doorbell. | Κάποιος χτυπάει το κουδούνι. | The -ś means some-: coś, gdzieś, kiedyś.
wszyscy | everyone; all (people) | όλοι | pron | 👥 | {Wszyscy} są już w domu. | Everyone is already at home. | Όλοι είναι ήδη στο σπίτι. | For things: wszystko (everything).
długo | (for) a long time | πολλή ώρα; για πολύ | adv | ⌛ | Czekam już {długo}. | I've been waiting a long time. | Περιμένω ήδη πολλή ώρα. | -
ciągle | constantly; all the time | συνέχεια | adv | 🔁 | On {ciągle} pracuje. | He's working all the time. | Δουλεύει συνέχεια. | -
pół | half | μισό | num | ◐ | Poproszę {pół} kilo pomidorów. | Half a kilo of tomatoes, please. | Μισό κιλό ντομάτες, παρακαλώ. | pół godziny = half an hour.
swój / swoja / swoje | one's own (my, your, his…) | δικός μου / σου / του | det | 🫴 | Każdy ma {swój} pokój. | Everyone has their own room. | Ο καθένας έχει το δικό του δωμάτιο. | Refers back to the subject of the sentence.
`,
  },
  {
    id: 'u07',
    level: 'A1',
    emoji: '✨',
    title: { en: 'Magic words', el: 'Μαγικές λέξεις' },
    items: `
dzięki | thanks | ευχαριστώ (φιλικά) | int | 🙌 | {Dzięki} za pomoc! | Thanks for the help! | Ευχαριστώ για τη βοήθεια! | Informal dziękuję.
bardzo dziękuję | thank you very much | ευχαριστώ πολύ | phr | 🙏 | {Bardzo dziękuję} za wszystko. | Thank you very much for everything. | Ευχαριστώ πολύ για όλα. | -
nie ma za co | you're welcome | τίποτα; παρακαλώ | phr | 😊 | Dziękuję! {Nie ma za co}. | Thank you! You're welcome. | Ευχαριστώ! Τίποτα. | Literally "there's nothing for which".
smacznego | enjoy your meal | καλή όρεξη | int | 🍽️ | {Smacznego}! | Enjoy your meal! | Καλή όρεξη! | From smak = taste.
na zdrowie | cheers; bless you | στην υγειά μας; γείτσες | phr | 🥂 | Wszystkiego dobrego! {Na zdrowie}! | All the best! Cheers! | Όλα τα καλά! Στην υγειά μας! | Said both when drinking and after a sneeze.
proszę bardzo | you're very welcome; here you are | παρακαλώ πολύ; ορίστε | phr | 💐 | {Proszę bardzo}, to pana kawa. | Here you are, this is your coffee. | Ορίστε, ο καφές σας. | -
przepraszam bardzo | I'm very sorry | συγγνώμη πολύ | phr | 😔 | {Przepraszam bardzo} za spóźnienie. | I'm very sorry for being late. | Συγγνώμη πολύ για την καθυστέρηση. | -
nic nie szkodzi | no problem; never mind | δεν πειράζει | phr | 👌 | Przepraszam! {Nic nie szkodzi}. | Sorry! Never mind. | Συγγνώμη! Δεν πειράζει. | -
wszystkiego najlepszego | all the best; happy birthday | χρόνια πολλά | phr | 🎂 | {Wszystkiego najlepszego} z okazji urodzin! | Happy birthday! | Χρόνια πολλά για τα γενέθλιά σου! | Poles sing "Sto lat!" (a hundred years!).
sto lat | a hundred years! (birthday song) | να τα εκατοστήσεις | phr | 🎉 | Śpiewamy „{Sto lat}”! | We're singing "Sto lat"! | Τραγουδάμε το «Να ζήσεις»! | Like Greek "να τα εκατοστήσεις", Poles wish you a hundred years.
powodzenia | good luck | καλή επιτυχία | int | 🍀 | {Powodzenia} na egzaminie! | Good luck in the exam! | Καλή επιτυχία στις εξετάσεις! | -
witaj / witajcie | welcome | καλώς ήρθες / καλώς ήρθατε | int | 🤗 | {Witajcie} w Polsce! | Welcome to Poland! | Καλώς ήρθατε στην Πολωνία! | Also: Witam! = a polite hello.
zapraszam | please come in; you're invited | περάστε; σας προσκαλώ | phr | 🚪 | {Zapraszam} do środka! | Please come in! | Περάστε μέσα! | Poles say it all the time: inviting, serving, offering.
oczywiście | of course | φυσικά | adv | 👌 | {Oczywiście}, nie ma problemu. | Of course, no problem. | Φυσικά, κανένα πρόβλημα. | -
może | maybe; perhaps | ίσως; μπορεί | adv | 🤔 | {Może} jutro? | Maybe tomorrow? | Ίσως αύριο; | Also "he / she can": on może = μπορεί.
dobra | OK; alright | εντάξει | int | 👌 | {Dobra}, idziemy! | OK, let's go! | Εντάξει, πάμε! | Very colloquial. Also: okej.
słucham? | pardon?; hello? (on the phone) | ορίστε; παρακαλώ (στο τηλέφωνο) | phr | 📞 | {Słucham}? Kto mówi? | Hello? Who's speaking? | Παρακαλώ; Ποιος είναι; | Literally "I'm listening".
nie wiem | I don't know | δεν ξέρω | phr | 🤷 | Przepraszam, {nie wiem}. | Sorry, I don't know. | Συγγνώμη, δεν ξέρω. | -
mów wolniej | speak more slowly | μίλα πιο αργά | phr | 🐢 | {Mów wolniej}, proszę. | Speak more slowly, please. | Μίλα πιο αργά, παρακαλώ. | Polite: Proszę mówić wolniej.
co to znaczy? | what does that mean? | τι σημαίνει αυτό | phr | 📖 | {Co to znaczy} „smacznego”? | What does "smacznego" mean? | Τι σημαίνει «σματσνέγκο»; | -
jak się mówi…? | how do you say…? | πώς λέγεται… | phr | 💭 | {Jak się mówi} „νερό” po polsku? | How do you say "νερό" in Polish? | Πώς λέγεται «νερό» στα πολωνικά; | -
pomocy! | help! | βοήθεια | int | 🆘 | {Pomocy}! Wezwijcie policję! | Help! Call the police! | Βοήθεια! Καλέστε την αστυνομία! | pomoc = help.
uwaga | attention; careful! | προσοχή | int | ⚠️ | {Uwaga}, schody! | Careful, stairs! | Προσοχή, σκάλες! | You'll see it on signs: Uwaga! Zły pies = Beware of the dog.
niestety | unfortunately | δυστυχώς | adv | 😔 | {Niestety} nie mam czasu. | Unfortunately I don't have time. | Δυστυχώς δεν έχω χρόνο. | -
`,
  },
  {
    id: 'u08',
    level: 'A1',
    emoji: '🔢',
    title: { en: 'Numbers', el: 'Αριθμοί' },
    items: `
zero | zero | μηδέν | num | 0️⃣ | Mój numer zaczyna się od {zera}. | My number starts with zero. | Ο αριθμός μου αρχίζει από μηδέν. | -
jeden / jedna / jedno | one | ένας / μία / ένα | num | 1️⃣ | Poproszę {jedno} piwo. | One beer, please. | Μία μπίρα, παρακαλώ. | It agrees with the gender, like ένας / μία / ένα.
dwa / dwie | two | δύο | num | 2️⃣ | Mam {dwa} bilety. | I have two tickets. | Έχω δύο εισιτήρια. | dwie for feminine nouns: dwie kawy.
trzy | three | τρία | num | 3️⃣ | Mam {trzy} siostry. | I have three sisters. | Έχω τρεις αδερφές. | Like τρία, tres, three.
cztery | four | τέσσερα | num | 4️⃣ | Pokój ma {cztery} okna. | The room has four windows. | Το δωμάτιο έχει τέσσερα παράθυρα. | Distant cousin of τέσσερα.
pięć | five | πέντε | num | 5️⃣ | Po {pięć} złotych. | Five zlotys each. | Πέντε ζλότι το ένα. | From 5 on, the noun goes into the genitive plural: pięć złotych.
sześć | six | έξι | num | 6️⃣ | Wstaję o {szóstej}. | I get up at six. | Ξυπνάω στις έξι. | Like έξι, six, sex-.
siedem | seven | επτά | num | 7️⃣ | Tydzień ma {siedem} dni. | A week has seven days. | Η εβδομάδα έχει επτά μέρες. | Same root as επτά.
osiem | eight | οκτώ | num | 8️⃣ | Pracuję {osiem} godzin. | I work eight hours. | Δουλεύω οκτώ ώρες. | -
dziewięć | nine | εννιά | num | 9️⃣ | Autobus numer {dziewięć}. | Bus number nine. | Το λεωφορείο νούμερο εννιά. | Same root as εννιά.
dziesięć | ten | δέκα | num | 🔟 | To kosztuje {dziesięć} złotych. | That costs ten zlotys. | Κοστίζει δέκα ζλότι. | Same root as δέκα.
jedenaście | eleven | έντεκα | num | 🕚 | Lekcja zaczyna się o {jedenastej}. | The lesson starts at eleven. | Το μάθημα αρχίζει στις έντεκα. | -naście = -teen, built like έν-δεκα: "one on ten".
dwanaście | twelve | δώδεκα | num | 🕛 | Moja córka ma {dwanaście} lat. | My daughter is twelve. | Η κόρη μου είναι δώδεκα χρονών. | -
piętnaście | fifteen | δεκαπέντε | num | 🕒 | Za {piętnaście} minut. | In fifteen minutes. | Σε δεκαπέντε λεπτά. | -
dwadzieścia | twenty | είκοσι | num | 2️⃣ | Mam {dwadzieścia} pięć lat. | I'm twenty-five. | Είμαι είκοσι πέντε χρονών. | dwa + dzieścia ("two tens").
trzydzieści | thirty | τριάντα | num | 3️⃣ | Mieszkanie ma {trzydzieści} metrów. | The flat is thirty square metres. | Το διαμέρισμα είναι τριάντα τετραγωνικά. | -
pięćdziesiąt | fifty | πενήντα | num | 5️⃣ | To kosztuje {pięćdziesiąt} złotych. | It costs fifty zlotys. | Κοστίζει πενήντα ζλότι. | From 50: -dziesiąt.
sto | hundred | εκατό | num | 💯 | {Sto} lat! | A hundred years! | Να τα εκατοστήσεις! | -
tysiąc | thousand | χίλια | num | 🔢 | Bilet kosztuje {tysiąc} złotych. | The ticket costs a thousand zlotys. | Το εισιτήριο κοστίζει χίλια ζλότι. | 2 tysiące, 5 tysięcy.
numer | number (phone, house) | αριθμός; νούμερο | m | #️⃣ | Jaki masz {numer} telefonu? | What's your phone number? | Ποιο είναι το τηλέφωνό σου; | -
pierwszy / pierwsza / pierwsze | first | πρώτος | adj | 🥇 | To mój {pierwszy} raz w Polsce. | It's my first time in Poland. | Είναι η πρώτη μου φορά στην Πολωνία. | -
drugi / druga / drugie | second; other | δεύτερος; άλλος | adj | 🥈 | Mieszkam na {drugim} piętrze. | I live on the second floor. | Μένω στον δεύτερο όροφο. | -
`,
  },
  {
    id: 'u09',
    level: 'A1',
    emoji: '📅',
    title: { en: 'Time & days', el: 'Χρόνος & μέρες' },
    items: `
dzisiaj / dziś | today | σήμερα | adv | 📍 | {Dzisiaj} jest piękna pogoda. | The weather is lovely today. | Σήμερα έχει ωραίο καιρό. | -
jutro | tomorrow | αύριο | adv | ➡️ | Do {jutra}! | See you tomorrow! | Τα λέμε αύριο! | do jutra = until tomorrow.
wczoraj | yesterday | χθες | adv | ⬅️ | {Wczoraj} byłem w kinie. | Yesterday I was at the cinema. | Χθες ήμουν στον κινηματογράφο. | -
teraz | now | τώρα | adv | ⏱️ | Nie mogę {teraz} rozmawiać. | I can't talk now. | Δεν μπορώ να μιλήσω τώρα. | -
potem | then; later | μετά; ύστερα | adv | ⏭️ | Najpierw obiad, {potem} spacer. | First lunch, then a walk. | Πρώτα φαγητό, μετά βόλτα. | -
zawsze | always | πάντα | adv | ♾️ | {Zawsze} piję kawę rano. | I always drink coffee in the morning. | Πάντα πίνω καφέ το πρωί. | -
nigdy | never | ποτέ | adv | 🚫 | {Nigdy} nie byłem w Krakowie. | I've never been to Kraków. | Δεν έχω πάει ποτέ στην Κρακοβία. | Double negation, as in Greek: nigdy nie = δεν… ποτέ.
często | often | συχνά | adv | 🔁 | {Często} gotujesz? | Do you cook often? | Μαγειρεύεις συχνά; | -
dzień | day | μέρα | m | ☀️ | Miłego {dnia}! | Have a nice day! | Καλή σου μέρα! | Masculine: ten dzień. Plural: dni.
tydzień | week | εβδομάδα | m | 🗓️ | Za {tydzień} jadę do Grecji. | In a week I'm going to Greece. | Σε μια εβδομάδα πάω στην Ελλάδα. | -
miesiąc | month | μήνας | m | 📆 | Jestem tu od {miesiąca}. | I've been here for a month. | Είμαι εδώ έναν μήνα. | Also "moon" in poetry, like μήνας / μήνη.
rok | year | χρόνος | m | 🎆 | Mieszkam tu od {roku}. | I've lived here for a year. | Μένω εδώ έναν χρόνο. | Plural: lata (Mam 30 lat = I'm 30).
rano | in the morning | το πρωί | adv | 🌅 | Wstaję wcześnie {rano}. | I get up early in the morning. | Ξυπνάω νωρίς το πρωί. | -
wieczorem | in the evening | το βράδυ | adv | 🌆 | {Wieczorem} oglądam film. | In the evening I watch a film. | Το βράδυ βλέπω ταινία. | -
godzina | hour; o'clock | ώρα | f | ⏰ | Która jest {godzina}? | What time is it? | Τι ώρα είναι; | -
minuta | minute | λεπτό | f | ⏲️ | Poczekaj {minutę}! | Wait a minute! | Περίμενε ένα λεπτό! | -
poniedziałek | Monday | Δευτέρα | m | 1️⃣ | W {poniedziałek} idę do pracy. | On Monday I go to work. | Τη Δευτέρα πάω στη δουλειά. | "After Sunday" (po niedzieli). Days don't take capitals.
wtorek | Tuesday | Τρίτη | m | 2️⃣ | We {wtorek} mam polski. | On Tuesday I have Polish. | Την Τρίτη έχω πολωνικά. | "The second day". w → we before w-.
środa | Wednesday | Τετάρτη | f | 3️⃣ | W {środę} jest mecz. | On Wednesday there's a match. | Την Τετάρτη έχει αγώνα. | "The middle" of the week.
czwartek | Thursday | Πέμπτη | m | 4️⃣ | W {czwartek} idziemy do kina. | On Thursday we're going to the cinema. | Την Πέμπτη πάμε σινεμά. | "The fourth day", like Πέμπτη = the fifth.
piątek | Friday | Παρασκευή | m | 5️⃣ | W {piątek} wieczorem jest impreza. | On Friday evening there's a party. | Την Παρασκευή το βράδυ έχει πάρτι. | "The fifth day".
sobota | Saturday | Σάββατο | f | 6️⃣ | W {sobotę} śpię długo. | On Saturday I sleep late. | Το Σάββατο κοιμάμαι μέχρι αργά. | From sabbath, like Σάββατο.
niedziela | Sunday | Κυριακή | f | ☀️ | W {niedzielę} jemy obiad u babci. | On Sunday we have lunch at grandma's. | Την Κυριακή τρώμε στης γιαγιάς. | "The day of not working" (nie działać).
weekend | weekend | Σαββατοκύριακο | m | 🛋️ | Co robisz w {weekend}? | What are you doing at the weekend? | Τι κάνεις το Σαββατοκύριακο; | -
noc | night | νύχτα | f | 🌙 | Dobranoc! W {nocy} padał śnieg. | Good night! It snowed in the night. | Καληνύχτα! Τη νύχτα χιόνισε. | Feminine, ends in a consonant. w nocy = at night.
północ | midnight; north | μεσάνυχτα; βορράς | f | 🕛 | Wróciłam o {północy}. | I came back at midnight. | Γύρισα τα μεσάνυχτα. | pół + noc. Also "the north".
trwać | to last | κρατάω; διαρκώ | v | ⏳ | Film {trwa} dwie godziny. | The film lasts two hours. | Η ταινία κρατάει δύο ώρες. | -
czerwiec | June | Ιούνιος | m | 🌹 | W {czerwcu} są długie dni. | In June the days are long. | Τον Ιούνιο οι μέρες είναι μεγάλες. | -
`,
  },
  {
    id: 'u10',
    level: 'A1',
    emoji: '🎁',
    title: { en: 'Free words: Polish you already know', el: 'Δωρεάν λέξεις: πολωνικά που ήδη ξέρεις' },
    items: `
telefon | phone | τηλέφωνο | m | 📱 | Gdzie jest mój {telefon}? | Where is my phone? | Πού είναι το τηλέφωνό μου; | From Greek τηλε + φωνή! Masculine in Polish.
problem | problem | πρόβλημα | m | ⚠️ | Nie ma {problemu}. | No problem. | Κανένα πρόβλημα. | From Greek πρόβλημα.
muzyka | music | μουσική | f | 🎵 | Lubię polską {muzykę}. | I like Polish music. | Μου αρέσει η πολωνική μουσική. | From Greek μουσική. Stress: MU-zy-ka.
historia | history; story | ιστορία | f | 📜 | Ta {historia} jest bardzo ciekawa. | This story is very interesting. | Αυτή η ιστορία είναι πολύ ενδιαφέρουσα. | From Greek ιστορία.
apteka | pharmacy | φαρμακείο | f | 💊 | {Apteka} jest otwarta do dwudziestej. | The pharmacy is open until eight pm. | Το φαρμακείο είναι ανοιχτό μέχρι τις οκτώ. | From Greek αποθήκη (storehouse)!
szkoła | school | σχολείο | f | 🏫 | Dzieci idą do {szkoły}. | The children are going to school. | Τα παιδιά πηγαίνουν στο σχολείο. | From Greek σχολή, via Latin schola.
biblioteka | library | βιβλιοθήκη | f | 📚 | Czytam w {bibliotece}. | I read in the library. | Διαβάζω στη βιβλιοθήκη. | Greek βιβλιοθήκη, almost unchanged.
teatr | theatre | θέατρο | m | 🎭 | Idziemy do {teatru}. | We're going to the theatre. | Πάμε στο θέατρο. | From θέατρο. Polish has no θ: it becomes t.
kino | cinema | σινεμά | n | 🎬 | Idziemy do {kina}? | Shall we go to the cinema? | Πάμε σινεμά; | From κίνημα (cinema).
fotografia / zdjęcie | photo | φωτογραφία | n | 📷 | Zrobię ci {zdjęcie}. | I'll take a photo of you. | Θα σε βγάλω μια φωτογραφία. | Everyday Poles say zdjęcie; fotografia is the Greek-built word.
geografia | geography | γεωγραφία | f | 🗺️ | Lubię {geografię}. | I like geography. | Μου αρέσει η γεωγραφία. | -
matematyka | maths | μαθηματικά | f | ➗ | {Matematyka} to mój ulubiony przedmiot. | Maths is my favourite subject. | Τα μαθηματικά είναι το αγαπημένο μου μάθημα. | From μαθηματικά, but singular and feminine.
energia | energy | ενέργεια | f | ⚡ | Nie mam dziś {energii}. | I have no energy today. | Δεν έχω ενέργεια σήμερα. | -
idea | idea | ιδέα | f | 💡 | To dobra {idea}. | That's a good idea. | Είναι καλή ιδέα. | Everyday Poles prefer pomysł.
taksówka | taxi | ταξί | f | 🚕 | Weźmy {taksówkę}. | Let's take a taxi. | Ας πάρουμε ταξί. | -
autobus | bus | λεωφορείο | m | 🚌 | Jadę {autobusem}. | I'm going by bus. | Πηγαίνω με το λεωφορείο. | By bus = instrumental: autobusem, tramwajem, pociągiem.
hotel | hotel | ξενοδοχείο | m | 🏨 | Nasz {hotel} jest w centrum. | Our hotel is in the centre. | Το ξενοδοχείο μας είναι στο κέντρο. | -
restauracja | restaurant | εστιατόριο | f | 🍴 | To najlepsza {restauracja} w mieście. | It's the best restaurant in town. | Είναι το καλύτερο εστιατόριο της πόλης. | -cja = -tion: informacja, sytuacja, stacja.
banan | banana | μπανάνα | m | 🍌 | Jem {banana} na śniadanie. | I eat a banana for breakfast. | Τρώω μια μπανάνα για πρωινό. | Masculine in Polish.
komputer | computer | υπολογιστής | m | 💻 | Pracuję na {komputerze}. | I work on a computer. | Δουλεύω στον υπολογιστή. | -
pizza | pizza | πίτσα | f | 🍕 | Zamówmy {pizzę}! | Let's order pizza! | Ας παραγγείλουμε πίτσα! | -
sport | sport | αθλητισμός; σπορ | m | ⚽ | Uprawiam {sport}. | I do sport. | Κάνω αθλητισμό. | -
gimnastyka | exercise; gymnastics | γυμναστική | f | 🤸 | Rano robię {gimnastykę}. | In the morning I do exercises. | Το πρωί κάνω γυμναστική. | From γυμναστική.
`,
  },
  {
    id: 'u11',
    level: 'A1',
    emoji: '🏙️',
    title: { en: 'In town', el: 'Στην πόλη' },
    items: `
miasto | town; city | πόλη | n | 🏙️ | Kraków to piękne {miasto}. | Kraków is a beautiful city. | Η Κρακοβία είναι πανέμορφη πόλη. | Neuter: to miasto. Greek πόλη is feminine.
ulica | street | δρόμος; οδός | f | 🛣️ | Mieszkam na {ulicy} Długiej. | I live on Długa Street. | Μένω στην οδό Ντούγκα. | na ulicy = on the street.
dom | house; home | σπίτι | m | 🏠 | Jestem w {domu}. | I'm at home. | Είμαι σπίτι. | Same root as Latin domus, Greek δόμος.
sklep | shop | μαγαζί; κατάστημα | m | 🏪 | Idę do {sklepu}. | I'm going to the shop. | Πάω στο μαγαζί. | -
dworzec | (railway, bus) station | σταθμός | m | 🚉 | Gdzie jest {dworzec} kolejowy? | Where is the railway station? | Πού είναι ο σιδηροδρομικός σταθμός; | -
przystanek | (bus, tram) stop | στάση | m | 🚏 | Czekam na {przystanku}. | I'm waiting at the stop. | Περιμένω στη στάση. | -
tramwaj | tram | τραμ | m | 🚋 | Jadę {tramwajem} do pracy. | I take the tram to work. | Πηγαίνω στη δουλειά με το τραμ. | Most Polish cities have trams.
bank | bank | τράπεζα | m | 🏦 | {Bank} jest zamknięty. | The bank is closed. | Η τράπεζα είναι κλειστή. | -
poczta | post office | ταχυδρομείο | f | 📮 | Idę na {pocztę}. | I'm going to the post office. | Πάω στο ταχυδρομείο. | na pocztę, na poczcie: with na, not w.
kościół | church | εκκλησία | m | ⛪ | To bardzo stary {kościół}. | It's a very old church. | Είναι μια πολύ παλιά εκκλησία. | Masculine. Orthodox church = cerkiew.
rynek | market square; main square | πλατεία (της αγοράς) | m | 🏛️ | Spotkajmy się na {rynku}. | Let's meet on the main square. | Ας βρεθούμε στην κεντρική πλατεία. | Every old Polish town has a Rynek in the middle.
park | park | πάρκο | m | 🌳 | Spacerujemy po {parku}. | We're walking in the park. | Κάνουμε βόλτα στο πάρκο. | -
centrum | centre | κέντρο | n | 🎯 | Jedziemy do {centrum}. | We're going to the centre. | Πάμε στο κέντρο. | From Greek κέντρον, via Latin. Doesn't change in the singular.
lewo | left | αριστερά | adv | ⬅️ | Proszę skręcić w {lewo}. | Please turn left. | Στρίψτε αριστερά, παρακαλώ. | w lewo = to the left, na lewo = on the left.
prawo | right | δεξιά | adv | ➡️ | Sklep jest na {prawo}. | The shop is on the right. | Το μαγαζί είναι δεξιά. | Also "law": prawo jazdy = driving licence.
prosto | straight on | ευθεία | adv | ⬆️ | Proszę iść {prosto}. | Go straight on. | Πηγαίνετε ευθεία. | -
blisko | near; close | κοντά | adv | 📍 | Dworzec jest {blisko}. | The station is near. | Ο σταθμός είναι κοντά. | -
daleko | far | μακριά | adv | 🔭 | Czy to {daleko} stąd? | Is it far from here? | Είναι μακριά από εδώ; | -
tu / tutaj | here | εδώ | adv | 👇 | Mieszkam {tutaj}. | I live here. | Μένω εδώ. | -
tam | there | εκεί | adv | 👉 | Hotel jest {tam}. | The hotel is there. | Το ξενοδοχείο είναι εκεί. | -
mapa | map | χάρτης | f | 🗺️ | Masz {mapę}? | Do you have a map? | Έχεις χάρτη; | -
bilet | ticket | εισιτήριο | m | 🎫 | Kupiłem {bilet} na tramwaj. | I bought a tram ticket. | Αγόρασα εισιτήριο για το τραμ. | -
`,
  },
  {
    id: 'u12',
    level: 'A1',
    emoji: '🎨',
    title: { en: 'Describing things', el: 'Περιγραφές' },
    items: `
duży / duża / duże | big | μεγάλος | adj | 🐘 | Mamy {duży} dom. | We have a big house. | Έχουμε μεγάλο σπίτι. | Adjectives end -y / -a / -e (or -i / -a / -ie) for the three genders.
mały / mała / małe | small | μικρός | adj | 🐭 | To {małe} miasto. | It's a small town. | Είναι μια μικρή πόλη. | ł sounds like English w: MA-wy.
dobry / dobra / dobre | good | καλός | adj | 👍 | To {dobra} książka. | It's a good book. | Είναι καλό βιβλίο. | -
zły / zła / złe | bad; angry | κακός; θυμωμένος | adj | 👎 | Mam {zły} dzień. | I'm having a bad day. | Έχω μια κακή μέρα. | Also "angry": Jestem zły = Είμαι θυμωμένος.
nowy / nowa / nowe | new | καινούργιος; νέος | adj | ✨ | Mam {nowy} telefon. | I have a new phone. | Έχω καινούργιο τηλέφωνο. | Same root as νέος, new, nova.
stary / stara / stare | old | παλιός; γέρος | adj | 🏚️ | To {stare} miasto. | It's the old town. | Είναι η παλιά πόλη. | For people and things. Stare Miasto = Old Town.
młody / młoda / młode | young | νέος | adj | 🧒 | On jest bardzo {młody}. | He's very young. | Είναι πολύ νέος. | -
ładny / ładna / ładne | pretty; nice | όμορφος; ωραίος | adj | 🌸 | Masz {ładną} sukienkę. | You have a pretty dress. | Έχεις ωραίο φόρεμα. | -
piękny / piękna / piękne | beautiful | πανέμορφος | adj | 😍 | Jaki {piękny} widok! | What a beautiful view! | Τι ωραία θέα! | -
drogi / droga / drogie | expensive; dear | ακριβός; αγαπητός | adj | 💎 | To jest za {drogie}. | That's too expensive. | Είναι πολύ ακριβό. | Also "dear" in letters: Droga Anno = Αγαπητή Άννα.
tani / tania / tanie | cheap | φθηνός | adj | 🏷️ | Ten hotel jest {tani}. | This hotel is cheap. | Αυτό το ξενοδοχείο είναι φθηνό. | -
ciekawy / ciekawa / ciekawe | interesting | ενδιαφέρων | adj | 🤩 | To bardzo {ciekawa} książka. | It's a very interesting book. | Είναι ένα πολύ ενδιαφέρον βιβλίο. | -
łatwy / łatwa / łatwe | easy | εύκολος | adj | 😌 | Polski nie jest {łatwy}! | Polish isn't easy! | Τα πολωνικά δεν είναι εύκολα! | -
trudny / trudna / trudne | difficult | δύσκολος | adj | 😓 | To {trudne} pytanie. | That's a difficult question. | Είναι δύσκολη ερώτηση. | -
długi / długa / długie | long | μακρύς | adj | 📏 | To był {długi} dzień. | It was a long day. | Ήταν μια μεγάλη μέρα. | Same root as δολιχός (long), English long.
krótki / krótka / krótkie | short | κοντός; σύντομος | adj | ✂️ | To {krótki} film. | It's a short film. | Είναι μια μικρή ταινία. | -
szybki / szybka / szybkie | fast | γρήγορος | adj | ⚡ | Ten pociąg jest bardzo {szybki}. | This train is very fast. | Αυτό το τρένο είναι πολύ γρήγορο. | Adverb: szybko.
wolny / wolna / wolne | slow; free | αργός; ελεύθερος | adj | 🐢 | Czy to miejsce jest {wolne}? | Is this seat free? | Είναι ελεύθερη αυτή η θέση; | Both "slow" and "free": wolność = ελευθερία.
ważny / ważna / ważne | important | σημαντικός | adj | ❗ | To bardzo {ważne}. | It's very important. | Είναι πολύ σημαντικό. | -
inny / inna / inne | other; different | άλλος; διαφορετικός | adj | 🔀 | Poproszę {inny} kolor. | A different colour, please. | Ένα άλλο χρώμα, παρακαλώ. | -
cały / cała / całe | whole; all | όλος | adj | 🌐 | Pracuję {cały} dzień. | I work all day. | Δουλεύω όλη μέρα. | -
ulubiony / ulubiona / ulubione | favourite | αγαπημένος | adj | ⭐ | To mój {ulubiony} film. | It's my favourite film. | Είναι η αγαπημένη μου ταινία. | -
ciepły / ciepła / ciepłe | warm | ζεστός | adj | ☀️ | To jest {ciepły} sweter. | It's a warm jumper. | Είναι ζεστό πουλόβερ. | It's warm (weather): jest ciepło.
silny / silna / silne | strong | δυνατός | adj | 💪 | Dzisiaj wieje {silny} wiatr. | There's a strong wind today. | Σήμερα φυσάει δυνατός αέρας. | -
`,
  },
  {
    id: 'u13',
    level: 'A1',
    emoji: '💬',
    title: { en: 'Phrases for real conversations', el: 'Φράσεις για αληθινές κουβέντες' },
    items: `
co słychać? | what's new?; how's it going? | τι νέα | phr | 👂 | Cześć! {Co słychać}? | Hi! How's it going? | Γεια! Τι νέα; | Literally "what can be heard?"
wszystko w porządku | everything's fine | όλα καλά | phr | 👌 | Nie martw się, {wszystko w porządku}. | Don't worry, everything's fine. | Μην ανησυχείς, όλα καλά. | -
nie ma problemu | no problem | κανένα πρόβλημα | phr | 🙆 | Pomożesz mi? {Nie ma problemu}! | Will you help me? No problem! | Θα με βοηθήσεις; Κανένα πρόβλημα! | -
zgadzam się | I agree | συμφωνώ | phr | 🤝 | Masz rację, {zgadzam się}. | You're right, I agree. | Έχεις δίκιο, συμφωνώ. | -
masz rację | you're right | έχεις δίκιο | phr | ✔️ | {Masz rację}, to dobry pomysł. | You're right, it's a good idea. | Έχεις δίκιο, είναι καλή ιδέα. | Literally "you have reason".
naprawdę | really | αλήθεια; πραγματικά | adv | 😮 | {Naprawdę}? Nie wiedziałem! | Really? I didn't know! | Αλήθεια; Δεν το ήξερα! | -
chyba | probably; I think | μάλλον; νομίζω | adv | 🤔 | {Chyba} będzie padać. | It's probably going to rain. | Μάλλον θα βρέξει. | Very common softener.
myślę, że… | I think that… | νομίζω ότι… | phr | 💭 | {Myślę, że} to prawda. | I think that's true. | Νομίζω ότι είναι αλήθεια. | że = ότι / πως.
że | that (conjunction) | ότι; πως | conj | 🔗 | Wiem, {że} jesteś zmęczony. | I know you're tired. | Ξέρω ότι είσαι κουρασμένος. | Always preceded by a comma.
jasne | sure; of course | σίγουρα; βεβαίως | int | 😉 | {Jasne}, przyjdę! | Sure, I'll come! | Σίγουρα, θα έρθω! | Literally "clear, bright".
no | well; yeah | λοιπόν; ε; ναι | int | 💬 | {No}, nie wiem… | Well, I don't know… | Ε, δεν ξέρω… | In spoken Polish "no" often means yes! No tak = Ε ναι.
dokładnie | exactly | ακριβώς | adv | 🎯 | {Dokładnie} tak! | Exactly! | Ακριβώς έτσι! | -
szkoda | what a pity | κρίμα | int | 😕 | {Szkoda}, że nie możesz przyjść. | It's a pity you can't come. | Κρίμα που δεν μπορείς να έρθεις. | -
nie szkodzi | it doesn't matter | δεν πειράζει | phr | 🙂 | Spóźniłem się. {Nie szkodzi}. | I'm late. It doesn't matter. | Άργησα. Δεν πειράζει. | -
mam nadzieję | I hope | ελπίζω | phr | 🤞 | {Mam nadzieję}, że wszystko będzie dobrze. | I hope everything will be fine. | Ελπίζω όλα να πάνε καλά. | Literally "I have hope".
nie martw się | don't worry | μην ανησυχείς | phr | 🫶 | {Nie martw się}, pomogę ci. | Don't worry, I'll help you. | Μην ανησυχείς, θα σε βοηθήσω. | -
chodźmy | let's go | πάμε | int | 🏃 | {Chodźmy} na spacer! | Let's go for a walk! | Πάμε μια βόλτα! | Also: Idziemy! = Πάμε!
chwileczkę | just a moment | ένα λεπτάκι | int | ✋ | {Chwileczkę}, zaraz wracam. | Just a moment, I'll be right back. | Ένα λεπτάκι, έρχομαι αμέσως. | From chwila = moment.
zaraz | in a moment; right away | αμέσως; σε λίγο | adv | ⏩ | {Zaraz} przyjdę. | I'll be there in a moment. | Έρχομαι σε λίγο. | -
razem | together | μαζί | adv | 👫 | Chodźmy {razem}! | Let's go together! | Πάμε μαζί! | -
na pewno | definitely; for sure | σίγουρα | phr | 💯 | {Na pewno} przyjdę. | I'll definitely come. | Σίγουρα θα έρθω. | -
nieważne | never mind; it doesn't matter | δεν έχει σημασία | int | 🤷 | {Nieważne}, zapomnij. | Never mind, forget it. | Δεν πειράζει, ξέχνα το. | nie + ważne (important).
`,
  },
  {
    id: 'u14',
    level: 'A1',
    emoji: '⏰',
    title: { en: 'My day', el: 'Η μέρα μου' },
    items: `
wstawać / wstać | to get up | σηκώνομαι | v | 🛏️ | {Wstaję} o siódmej. | I get up at seven. | Σηκώνομαι στις επτά. | wstaję, wstajesz, wstaje.
budzić się / obudzić się | to wake up | ξυπνάω | v | ⏰ | {Budzę się} bez budzika. | I wake up without an alarm. | Ξυπνάω χωρίς ξυπνητήρι. | się works like Greek -ομαι: myć się = πλένομαι.
myć się / umyć się | to wash (yourself) | πλένομαι | v | 🚿 | Rano {myję się} i ubieram. | In the morning I wash and get dressed. | Το πρωί πλένομαι και ντύνομαι. | -
ubierać się / ubrać się | to get dressed | ντύνομαι | v | 👕 | {Ubieram się} szybko. | I get dressed quickly. | Ντύνομαι γρήγορα. | -
śniadanie | breakfast | πρωινό | n | 🍳 | Co jesz na {śniadanie}? | What do you eat for breakfast? | Τι τρως για πρωινό; | -
obiad | lunch; main meal | μεσημεριανό | m | 🍲 | {Obiad} jemy o czternastej. | We have lunch at two. | Τρώμε μεσημεριανό στις δύο. | The main warm meal of the day, usually 1–4 pm.
kolacja | dinner; supper | βραδινό | f | 🌙 | Na {kolację} jem kanapki. | For dinner I have sandwiches. | Για βραδινό τρώω σάντουιτς. | Usually lighter and earlier than in Greece.
praca | work; job | δουλειά | f | 💼 | Idę do {pracy}. | I'm going to work. | Πάω στη δουλειά. | -
wracać / wrócić | to come back; to return | γυρίζω; επιστρέφω | v | 🔙 | {Wracam} do domu o piątej. | I come home at five. | Γυρίζω σπίτι στις πέντε. | -
gotować / ugotować | to cook | μαγειρεύω | v | 👩‍🍳 | Lubię {gotować}. | I like cooking. | Μου αρέσει να μαγειρεύω. | -
sprzątać / posprzątać | to tidy; to clean | καθαρίζω; συγυρίζω | v | 🧹 | W sobotę {sprzątam} mieszkanie. | On Saturday I clean the flat. | Το Σάββατο καθαρίζω το διαμέρισμα. | -
oglądać / obejrzeć | to watch | βλέπω (τηλεόραση, ταινία) | v | 📺 | Wieczorem {oglądam} telewizję. | In the evening I watch TV. | Το βράδυ βλέπω τηλεόραση. | -
czytać / przeczytać | to read | διαβάζω | v | 📖 | {Czytam} książkę. | I'm reading a book. | Διαβάζω ένα βιβλίο. | -
spać | to sleep | κοιμάμαι | v | 😴 | {Śpię} osiem godzin. | I sleep eight hours. | Κοιμάμαι οκτώ ώρες. | śpię, śpisz, śpi.
iść spać | to go to bed | πάω για ύπνο | phr | 🛌 | {Idę spać} o jedenastej. | I go to bed at eleven. | Πάω για ύπνο στις έντεκα. | -
odpoczywać / odpocząć | to rest | ξεκουράζομαι | v | 🛋️ | W niedzielę {odpoczywam}. | On Sunday I rest. | Την Κυριακή ξεκουράζομαι. | -
codziennie | every day | κάθε μέρα | adv | 🔁 | {Codziennie} uczę się polskiego. | I study Polish every day. | Μαθαίνω πολωνικά κάθε μέρα. | co + dzień.
zwykle | usually | συνήθως | adv | 📋 | {Zwykle} wstaję wcześnie. | I usually get up early. | Συνήθως σηκώνομαι νωρίς. | -
wcześnie | early | νωρίς | adv | 🐓 | Jutro muszę wstać {wcześnie}. | Tomorrow I have to get up early. | Αύριο πρέπει να σηκωθώ νωρίς. | -
późno | late | αργά | adv | 🌃 | Jest już {późno}. | It's already late. | Είναι ήδη αργά. | -
już | already; now | ήδη; πια | adv | ✅ | {Już} jestem! | I'm here! | Ήρθα! | Literally "already I am". Also nie… już = no longer.
jeszcze | still; yet; more | ακόμα | adv | ⏳ | {Jeszcze} śpię. | I'm still sleeping. | Ακόμα κοιμάμαι. | Jeszcze raz = once more.
`,
  },
  {
    id: 'u15',
    level: 'A1',
    emoji: '🛋️',
    title: { en: 'At home', el: 'Στο σπίτι' },
    items: `
mieszkanie | flat; apartment | διαμέρισμα | n | 🏢 | Mam małe {mieszkanie}. | I have a small flat. | Έχω ένα μικρό διαμέρισμα. | From mieszkać = to live.
pokój | room | δωμάτιο | m | 🚪 | To jest mój {pokój}. | This is my room. | Αυτό είναι το δωμάτιό μου. | Also "peace": pokój na świecie = ειρήνη στον κόσμο.
kuchnia | kitchen | κουζίνα | f | 🍳 | Jestem w {kuchni}. | I'm in the kitchen. | Είμαι στην κουζίνα. | Also "cuisine": kuchnia grecka.
łazienka | bathroom | μπάνιο | f | 🛁 | Gdzie jest {łazienka}? | Where is the bathroom? | Πού είναι το μπάνιο; | -
sypialnia | bedroom | υπνοδωμάτιο | f | 🛏️ | {Sypialnia} jest na górze. | The bedroom is upstairs. | Το υπνοδωμάτιο είναι πάνω. | From spać = to sleep.
okno | window | παράθυρο | n | 🪟 | Otwórz {okno}, proszę. | Open the window, please. | Άνοιξε το παράθυρο, παρακαλώ. | Same root as oko (eye).
drzwi | door | πόρτα | npl | 🚪 | Zamknij {drzwi}! | Close the door! | Κλείσε την πόρτα! | Plural only: te drzwi.
stół | table | τραπέζι | m | 🍽️ | Obiad jest na {stole}. | Lunch is on the table. | Το φαγητό είναι στο τραπέζι. | ó sounds exactly like u.
krzesło | chair | καρέκλα | n | 🪑 | Siadaj na {krześle}. | Sit on the chair. | Κάθισε στην καρέκλα. | -
łóżko | bed | κρεβάτι | n | 🛏️ | {Łóżko} jest bardzo wygodne. | The bed is very comfortable. | Το κρεβάτι είναι πολύ αναπαυτικό. | ł = w, ó = u: WU-shko.
kanapa | sofa | καναπές | f | 🛋️ | Leżę na {kanapie}. | I'm lying on the sofa. | Είμαι ξαπλωμένος στον καναπέ. | Like καναπές, from Greek κωνωπείον.
lodówka | fridge | ψυγείο | f | 🧊 | Mleko jest w {lodówce}. | The milk is in the fridge. | Το γάλα είναι στο ψυγείο. | From lód = ice, like ψυγείο from ψύχω.
klucz | key | κλειδί | m | 🔑 | Nie mogę znaleźć {klucza}. | I can't find the key. | Δεν μπορώ να βρω το κλειδί. | Like κλειδί, from the same old root.
lampa | lamp | λάμπα | f | 💡 | Zapal {lampę}. | Turn on the lamp. | Άναψε τη λάμπα. | From Greek λαμπάς.
telewizor | TV set | τηλεόραση | m | 📺 | {Telewizor} jest w salonie. | The TV is in the living room. | Η τηλεόραση είναι στο σαλόνι. | -
salon | living room | σαλόνι | m | 🛋️ | Oglądamy film w {salonie}. | We're watching a film in the living room. | Βλέπουμε ταινία στο σαλόνι. | -
balkon | balcony | μπαλκόνι | m | 🌿 | Piję kawę na {balkonie}. | I drink coffee on the balcony. | Πίνω καφέ στο μπαλκόνι. | -
piętro | floor; storey | όροφος | n | 🏢 | Mieszkam na trzecim {piętrze}. | I live on the third floor. | Μένω στον τρίτο όροφο. | -
schody | stairs | σκάλες | npl | 🪜 | Winda nie działa, idę {schodami}. | The lift's broken, I'm taking the stairs. | Το ασανσέρ δεν δουλεύει, πάω από τις σκάλες. | -
winda | lift; elevator | ασανσέρ | f | 🛗 | Jedziemy {windą}? | Shall we take the lift? | Παίρνουμε το ασανσέρ; | -
otwierać / otworzyć | to open | ανοίγω | v | 📖 | {Otwórz} okno, jest gorąco. | Open the window, it's hot. | Άνοιξε το παράθυρο, κάνει ζέστη. | -
zamykać / zamknąć | to close; to lock | κλείνω; κλειδώνω | v | 🔒 | {Zamknij} drzwi na klucz. | Lock the door. | Κλείδωσε την πόρτα. | -
`,
  },
  // ================================================================ A2
  {
    id: 'u16',
    level: 'A2',
    emoji: '✈️',
    title: { en: 'Travel', el: 'Ταξίδια' },
    items: `
podróż | journey; trip | ταξίδι | f | 🧳 | Szczęśliwej {podróży}! | Have a good trip! | Καλό ταξίδι! | Feminine, ending in a consonant: ta podróż.
podróżować | to travel | ταξιδεύω | v | 🌍 | Lubię {podróżować} pociągiem. | I like travelling by train. | Μου αρέσει να ταξιδεύω με τρένο. | -
wakacje | holidays | διακοπές | npl | 🏖️ | Gdzie jedziesz na {wakacje}? | Where are you going on holiday? | Πού πας διακοπές; | Plural only, like διακοπές.
samolot | plane | αεροπλάνο | m | ✈️ | Lecę {samolotem} do Aten. | I'm flying to Athens. | Πετάω για Αθήνα με αεροπλάνο. | sam + lot: "self-flying".
lotnisko | airport | αεροδρόμιο | n | 🛫 | Jadę na {lotnisko}. | I'm going to the airport. | Πάω στο αεροδρόμιο. | na lotnisko, na lotnisku: with na.
pociąg | train | τρένο | m | 🚆 | {Pociąg} ma opóźnienie. | The train is delayed. | Το τρένο έχει καθυστέρηση. | -
samochód | car | αυτοκίνητο | m | 🚗 | Mamy nowy {samochód}. | We have a new car. | Έχουμε καινούργιο αυτοκίνητο. | sam + chód: "self-going", exactly like αυτο-κίνητο!
walizka | suitcase | βαλίτσα | f | 🧳 | Moja {walizka} jest za ciężka. | My suitcase is too heavy. | Η βαλίτσα μου είναι πολύ βαριά. | -
paszport | passport | διαβατήριο | m | 🛂 | Proszę pokazać {paszport}. | Please show your passport. | Δείξτε το διαβατήριό σας, παρακαλώ. | -
granica | border | σύνορα | f | 🚧 | Jesteśmy na {granicy}. | We're at the border. | Είμαστε στα σύνορα. | za granicą = abroad.
za granicą | abroad | στο εξωτερικό | phr | 🌐 | Mój brat mieszka {za granicą}. | My brother lives abroad. | Ο αδερφός μου μένει στο εξωτερικό. | Literally "beyond the border".
morze | sea | θάλασσα | n | 🌊 | Jedziemy nad {morze}. | We're going to the seaside. | Πάμε στη θάλασσα. | nad morze = to the seaside (not "to the sea"). Poland's sea is the Baltic.
góry | mountains | βουνά | npl | ⛰️ | Zimą jeździmy w {góry}. | In winter we go to the mountains. | Τον χειμώνα πάμε στα βουνά. | Singular: góra. w góry = to the mountains.
plaża | beach | παραλία | f | 🏖️ | Leżymy na {plaży}. | We're lying on the beach. | Είμαστε ξαπλωμένοι στην παραλία. | -
wyspa | island | νησί | f | 🏝️ | Kreta to piękna {wyspa}. | Crete is a beautiful island. | Η Κρήτη είναι πανέμορφο νησί. | -
zwiedzać / zwiedzić | to visit; to go sightseeing | επισκέπτομαι (αξιοθέατα) | v | 📸 | Chcemy {zwiedzić} Kraków. | We want to see Kraków. | Θέλουμε να γυρίσουμε την Κρακοβία. | For places. For people: odwiedzać.
odwiedzać / odwiedzić | to visit (someone) | επισκέπτομαι (κάποιον) | v | 🏡 | Jutro {odwiedzę} babcię. | Tomorrow I'll visit grandma. | Αύριο θα επισκεφτώ τη γιαγιά. | -
wyjeżdżać / wyjechać | to leave (by vehicle) | φεύγω (ταξίδι) | v | 🚗 | Jutro {wyjeżdżamy} do Gdańska. | Tomorrow we're leaving for Gdańsk. | Αύριο φεύγουμε για το Γκντανσκ. | wy- = out, like εκ-.
przyjeżdżać / przyjechać | to arrive (by vehicle) | φτάνω; έρχομαι | v | 🛬 | Kiedy {przyjedziesz}? | When will you arrive? | Πότε θα έρθεις; | przy- = towards, near.
rezerwacja | booking; reservation | κράτηση | f | 📝 | Mam {rezerwację} na nazwisko Kowalski. | I have a reservation under the name Kowalski. | Έχω κράτηση στο όνομα Κοβάλσκι. | -
turysta / turystka | tourist | τουρίστας / τουρίστρια | m | 📷 | W lecie jest dużo {turystów}. | In summer there are lots of tourists. | Το καλοκαίρι έχει πολλούς τουρίστες. | -
zabytek | monument; historic site | μνημείο; αξιοθέατο | m | 🏰 | Kraków ma wiele {zabytków}. | Kraków has many historic sites. | Η Κρακοβία έχει πολλά μνημεία. | -
`,
  },
  {
    id: 'u17',
    level: 'A2',
    emoji: '🫀',
    title: { en: 'Body & health', el: 'Σώμα & υγεία' },
    items: `
głowa | head | κεφάλι | f | 🙆 | Boli mnie {głowa}. | I have a headache. | Πονάει το κεφάλι μου. | Boli mnie… = My … hurts, like Greek "με πονάει…".
oko | eye | μάτι | n | 👁️ | Ona ma niebieskie {oczy}. | She has blue eyes. | Έχει γαλάζια μάτια. | Irregular plural: oczy. Same root as Greek όσσε, Latin oculus.
ucho | ear | αυτί | n | 👂 | Boli mnie {ucho}. | My ear hurts. | Πονάει το αυτί μου. | Plural: uszy.
nos | nose | μύτη | m | 👃 | Mam katar, mam zatkany {nos}. | I have a cold, my nose is blocked. | Έχω συνάχι, η μύτη μου είναι βουλωμένη. | -
usta | mouth; lips | στόμα | npl | 👄 | Otwórz {usta}! | Open your mouth! | Άνοιξε το στόμα σου! | Plural only.
ząb | tooth | δόντι | m | 🦷 | Boli mnie {ząb}. | I have a toothache. | Πονάει το δόντι μου. | Plural: zęby.
ręka | hand; arm | χέρι | f | ✋ | Umyj {ręce}! | Wash your hands! | Πλύνε τα χέρια σου! | Plural: ręce.
noga | leg; foot | πόδι | f | 🦵 | Złamałem {nogę}. | I broke my leg. | Έσπασα το πόδι μου. | Like πόδι, it means both leg and foot.
plecy | back | πλάτη | npl | 🧍 | Bolą mnie {plecy}. | My back hurts. | Πονάει η πλάτη μου. | Plural only, so the verb is plural: bolą.
brzuch | stomach; belly | κοιλιά | m | 🤰 | Boli mnie {brzuch}. | I have a stomach ache. | Πονάει η κοιλιά μου. | -
serce | heart | καρδιά | n | ❤️ | Masz dobre {serce}. | You have a good heart. | Έχεις καλή καρδιά. | Same root as καρδιά (k → s).
włosy | hair | μαλλιά | mpl | 💇 | Ona ma długie {włosy}. | She has long hair. | Έχει μακριά μαλλιά. | Plural, like μαλλιά.
zdrowie | health | υγεία | n | 💪 | {Zdrowie} jest najważniejsze. | Health is the most important thing. | Η υγεία είναι το πιο σημαντικό. | Na zdrowie! = Στην υγειά μας!
zdrowy / zdrowa / zdrowe | healthy | υγιής | adj | 🥗 | Jem {zdrowe} jedzenie. | I eat healthy food. | Τρώω υγιεινό φαγητό. | -
chory / chora / chore | ill; sick | άρρωστος | adj | 🤒 | Dzisiaj jestem {chory}. | I'm ill today. | Σήμερα είμαι άρρωστος. | -
boleć | to hurt | πονάω | v | 🤕 | Co pana {boli}? | What hurts? | Τι σας πονάει; | The thing that hurts is the subject: Boli mnie głowa.
zmęczony / zmęczona / zmęczone | tired | κουρασμένος | adj | 😩 | Jestem bardzo {zmęczona}. | I'm very tired. | Είμαι πολύ κουρασμένη. | -
gorączka | fever | πυρετός | f | 🌡️ | Mam {gorączkę}. | I have a fever. | Έχω πυρετό. | From gorący = hot.
katar | runny nose; cold | συνάχι; καταρροή | m | 🤧 | Mam {katar} i kaszel. | I have a runny nose and a cough. | Έχω συνάχι και βήχα. | From Greek κατάρρους!
kaszel | cough | βήχας | m | 😷 | Ten syrop jest na {kaszel}. | This syrup is for a cough. | Αυτό το σιρόπι είναι για τον βήχα. | -
przeziębienie | cold (illness) | κρυολόγημα | n | 🤧 | Mam lekkie {przeziębienie}. | I have a slight cold. | Έχω ένα ελαφρύ κρυολόγημα. | -
lekarstwo / lek | medicine | φάρμακο | n | 💊 | Bierz to {lekarstwo} trzy razy dziennie. | Take this medicine three times a day. | Παίρνε αυτό το φάρμακο τρεις φορές τη μέρα. | -
gardło | throat | λαιμός (μέσα) | n | 🗣️ | Boli mnie {gardło}. | I have a sore throat. | Πονάει ο λαιμός μου. | The neck (outside) is szyja.
`,
  },
  {
    id: 'u18',
    level: 'A2',
    emoji: '👗',
    title: { en: 'Colours & clothes', el: 'Χρώματα & ρούχα' },
    items: `
kolor | colour | χρώμα | m | 🎨 | Jaki to {kolor}? | What colour is it? | Τι χρώμα είναι; | -
biały / biała / białe | white | άσπρος; λευκός | adj | ⚪ | Mam {białą} koszulę. | I have a white shirt. | Έχω ένα άσπρο πουκάμισο. | -
czarny / czarna / czarne | black | μαύρος | adj | ⚫ | Piję {czarną} kawę. | I drink black coffee. | Πίνω σκέτο καφέ. | -
czerwony / czerwona / czerwone | red | κόκκινος | adj | 🔴 | Lubię {czerwone} wino. | I like red wine. | Μου αρέσει το κόκκινο κρασί. | Polish flag: biało-czerwona.
niebieski / niebieska / niebieskie | blue | μπλε; γαλάζιος | adj | 🔵 | Niebo jest {niebieskie}. | The sky is blue. | Ο ουρανός είναι γαλάζιος. | From niebo = sky.
zielony / zielona / zielone | green | πράσινος | adj | 🟢 | Lubię {zieloną} herbatę. | I like green tea. | Μου αρέσει το πράσινο τσάι. | -
żółty / żółta / żółte | yellow | κίτρινος | adj | 🟡 | Mam {żółty} samochód. | I have a yellow car. | Έχω κίτρινο αυτοκίνητο. | Hardest word for many learners: ŻUW-ty.
szary / szara / szare | grey | γκρι | adj | 🩶 | Dzisiaj niebo jest {szare}. | Today the sky is grey. | Σήμερα ο ουρανός είναι γκρίζος. | -
brązowy / brązowa / brązowe | brown | καφέ | adj | 🟤 | On ma {brązowe} oczy. | He has brown eyes. | Έχει καστανά μάτια. | From brąz = bronze.
różowy / różowa / różowe | pink | ροζ | adj | 🩷 | {Różowa} sukienka jest ładna. | The pink dress is pretty. | Το ροζ φόρεμα είναι ωραίο. | From róża = rose.
ubranie | clothes | ρούχα | n | 👚 | Mam za dużo {ubrań}. | I have too many clothes. | Έχω πάρα πολλά ρούχα. | -
koszula | shirt | πουκάμισο | f | 👔 | Ta {koszula} jest za mała. | This shirt is too small. | Αυτό το πουκάμισο είναι πολύ μικρό. | -
koszulka | T-shirt | μπλουζάκι | f | 👕 | Kupiłem nową {koszulkę}. | I bought a new T-shirt. | Αγόρασα ένα καινούργιο μπλουζάκι. | -
spodnie | trousers | παντελόνι | npl | 👖 | Te {spodnie} są za długie. | These trousers are too long. | Αυτό το παντελόνι είναι πολύ μακρύ. | Plural only, like English trousers.
sukienka | dress | φόρεμα | f | 👗 | Włożę czerwoną {sukienkę}. | I'll wear a red dress. | Θα βάλω ένα κόκκινο φόρεμα. | -
spódnica | skirt | φούστα | f | 👗 | Ona nosi długą {spódnicę}. | She wears a long skirt. | Φοράει μακριά φούστα. | -
buty | shoes | παπούτσια | mpl | 👟 | Muszę kupić nowe {buty}. | I need to buy new shoes. | Πρέπει να αγοράσω καινούργια παπούτσια. | Singular: but.
kurtka | jacket | μπουφάν | f | 🧥 | Weź {kurtkę}, jest zimno. | Take a jacket, it's cold. | Πάρε μπουφάν, κάνει κρύο. | -
płaszcz | coat | παλτό | m | 🧥 | Zimą noszę ciepły {płaszcz}. | In winter I wear a warm coat. | Τον χειμώνα φοράω ζεστό παλτό. | -
czapka | hat; cap | σκούφος; καπέλο | f | 🧢 | Załóż {czapkę}! | Put on a hat! | Βάλε σκούφο! | -
nosić | to wear; to carry | φοράω; κουβαλάω | v | 🧣 | Zawsze {noszę} okulary. | I always wear glasses. | Πάντα φοράω γυαλιά. | For habits. For putting something on: zakładać / założyć.
rozmiar | size | νούμερο; μέγεθος | m | 📏 | Jaki {rozmiar} pan nosi? | What size do you take? | Τι νούμερο φοράτε; | -
`,
  },
  {
    id: 'u19',
    level: 'A2',
    emoji: '🌦️',
    title: { en: 'Nature & weather', el: 'Φύση & καιρός' },
    items: `
pogoda | weather | καιρός | f | 🌤️ | Jaka jest dzisiaj {pogoda}? | What's the weather like today? | Τι καιρό κάνει σήμερα; | -
słońce | sun | ήλιος | n | ☀️ | Świeci {słońce}. | The sun is shining. | Λάμπει ο ήλιος. | Neuter in Polish. Silent ł in the middle: SWOŃ-tse.
deszcz | rain | βροχή | m | 🌧️ | Pada {deszcz}. | It's raining. | Βρέχει. | Polish says "rain falls". Also just: Pada.
śnieg | snow | χιόνι | m | ❄️ | Zimą pada {śnieg}. | In winter it snows. | Τον χειμώνα χιονίζει. | -
wiatr | wind | αέρας; άνεμος | m | 💨 | Wieje silny {wiatr}. | There's a strong wind. | Φυσάει δυνατός αέρας. | -
chmura | cloud | σύννεφο | f | ☁️ | Na niebie nie ma ani jednej {chmury}. | There isn't a single cloud in the sky. | Δεν υπάρχει ούτε ένα σύννεφο στον ουρανό. | -
niebo | sky; heaven | ουρανός | n | 🌌 | {Niebo} jest dziś szare. | The sky is grey today. | Ο ουρανός είναι γκρίζος σήμερα. | -
ciepło | warm (it is) | ζέστη (κάνει) | adv | 🌡️ | Dzisiaj jest {ciepło}. | It's warm today. | Σήμερα κάνει ζέστη. | Weather with "jest" + adverb: jest ciepło, jest zimno.
zimno | cold (it is) | κρύο (κάνει) | adv | 🥶 | Jest mi {zimno}. | I'm cold. | Κρυώνω. | Jest mi zimno = "it is cold to me", like Greek dative feeling.
gorąco | hot (it is) | ζέστη (πολλή) | adv | 🥵 | W Atenach latem jest bardzo {gorąco}. | In Athens it's very hot in summer. | Στην Αθήνα το καλοκαίρι κάνει πολλή ζέστη. | -
wiosna | spring | άνοιξη | f | 🌷 | {Wiosną} wszystko kwitnie. | In spring everything blooms. | Την άνοιξη όλα ανθίζουν. | In spring = instrumental: wiosną, latem, jesienią, zimą.
lato | summer | καλοκαίρι | n | 🌞 | {Latem} jeździmy nad morze. | In summer we go to the seaside. | Το καλοκαίρι πάμε στη θάλασσα. | Also "years" in Mam 30 lat!
jesień | autumn | φθινόπωρο | f | 🍂 | {Jesienią} często pada. | In autumn it often rains. | Το φθινόπωρο βρέχει συχνά. | Polish golden autumn: złota polska jesień.
zima | winter | χειμώνας | f | ⛄ | {Zima} w Polsce jest długa. | Winter in Poland is long. | Ο χειμώνας στην Πολωνία είναι μεγάλος. | Same root as χειμώνας, Latin hiems.
drzewo | tree | δέντρο | n | 🌳 | Pod {drzewem} jest cień. | There's shade under the tree. | Κάτω από το δέντρο έχει σκιά. | Same old root as δέντρο, δρυς.
kwiat | flower | λουλούδι | m | 🌸 | Kupiłem jej {kwiaty}. | I bought her flowers. | Της αγόρασα λουλούδια. | -
las | forest | δάσος | m | 🌲 | Idziemy na grzyby do {lasu}. | We're going mushroom picking in the forest. | Πάμε για μανιτάρια στο δάσος. | Mushroom picking is a national hobby.
jezioro | lake | λίμνη | n | 🏞️ | Na Mazurach jest dużo {jezior}. | There are many lakes in Masuria. | Στη Μαζουρία υπάρχουν πολλές λίμνες. | -
rzeka | river | ποτάμι | f | 🏞️ | Wisła to najdłuższa {rzeka} w Polsce. | The Vistula is the longest river in Poland. | Ο Βιστούλας είναι το μεγαλύτερο ποτάμι της Πολωνίας. | -
padać | to fall (rain, snow) | πέφτω; βρέχει | v | 🌧️ | Cały dzień {pada}. | It's been raining all day. | Βρέχει όλη μέρα. | Pada = it's raining (or snowing).
świecić | to shine | λάμπω | v | ✨ | Dzisiaj {świeci} słońce. | The sun is shining today. | Σήμερα λάμπει ο ήλιος. | -
stopień | degree | βαθμός | m | 🌡️ | Jest dziesięć {stopni}. | It's ten degrees. | Κάνει δέκα βαθμούς. | Also: poniżej zera = below zero.
`,
  },
  {
    id: 'u20',
    level: 'A2',
    emoji: '🎓',
    title: { en: 'Work & study', el: 'Δουλειά & σπουδές' },
    items: `
biuro | office | γραφείο | n | 🏢 | Jestem w {biurze} do piątej. | I'm at the office until five. | Είμαι στο γραφείο μέχρι τις πέντε. | -
firma | company | εταιρεία | f | 🏭 | Pracuję w dużej {firmie}. | I work for a big company. | Δουλεύω σε μια μεγάλη εταιρεία. | -
szef / szefowa | boss | αφεντικό; προϊστάμενος | m | 👔 | Mój {szef} jest bardzo miły. | My boss is very nice. | Το αφεντικό μου είναι πολύ καλό. | From French chef.
spotkanie | meeting | συνάντηση | n | 🤝 | Mam {spotkanie} o dziesiątej. | I have a meeting at ten. | Έχω συνάντηση στις δέκα. | -
uniwersytet | university | πανεπιστήμιο | m | 🏛️ | Studiuję na {uniwersytecie}. | I study at the university. | Σπουδάζω στο πανεπιστήμιο. | na uniwersytecie: with na.
student / studentka | student | φοιτητής / φοιτήτρια | m | 🎓 | Jestem {studentką} medycyny. | I'm a medical student. | Είμαι φοιτήτρια ιατρικής. | -
studiować | to study (at university) | σπουδάζω | v | 📚 | {Studiuję} prawo. | I study law. | Σπουδάζω νομικά. | For homework and exams use uczyć się.
uczyć się / nauczyć się | to learn; to study | μαθαίνω; διαβάζω | v | ✏️ | {Uczę się} polskiego. | I'm learning Polish. | Μαθαίνω πολωνικά. | uczyć się + genitive: polskiego. uczyć (without się) = to teach.
nauczyciel / nauczycielka | teacher | δάσκαλος / δασκάλα | m | 👩‍🏫 | Nasza {nauczycielka} jest z Wrocławia. | Our teacher is from Wrocław. | Η δασκάλα μας είναι από το Βρότσλαβ. | -
lekcja | lesson | μάθημα | f | 📝 | Mam {lekcję} polskiego we wtorek. | I have a Polish lesson on Tuesday. | Έχω μάθημα πολωνικών την Τρίτη. | -
egzamin | exam | εξέταση | m | 📄 | Jutro mam {egzamin}. | Tomorrow I have an exam. | Αύριο έχω εξετάσεις. | -
zdawać / zdać | to take / to pass (an exam) | δίνω / περνάω (εξετάσεις) | v | ✅ | {Zdałam} egzamin! | I passed the exam! | Πέρασα τις εξετάσεις! | Aspect matters: zdawać = to sit, zdać = to pass.
pytanie | question | ερώτηση | n | ❓ | Mam {pytanie}. | I have a question. | Έχω μια ερώτηση. | -
odpowiedź | answer | απάντηση | f | 💬 | To dobra {odpowiedź}. | That's a good answer. | Είναι καλή απάντηση. | -
pytać / zapytać | to ask | ρωτάω | v | 🙋 | Mogę o coś {zapytać}? | Can I ask something? | Μπορώ να ρωτήσω κάτι; | pytać o coś = to ask about something.
odpowiadać / odpowiedzieć | to answer | απαντάω | v | 🗨️ | Nie {odpowiedział} na mój e-mail. | He didn't reply to my e-mail. | Δεν απάντησε στο ιμέιλ μου. | -
pisać / napisać | to write | γράφω | v | ✍️ | {Piszę} list do mamy. | I'm writing a letter to mum. | Γράφω ένα γράμμα στη μαμά. | piszę, piszesz, pisze. Same aspect pair as γράφω / γράψω.
książka | book | βιβλίο | f | 📕 | Czytam ciekawą {książkę}. | I'm reading an interesting book. | Διαβάζω ένα ενδιαφέρον βιβλίο. | -
zeszyt | notebook | τετράδιο | m | 📓 | Zapisz to w {zeszycie}. | Write it down in your notebook. | Γράψ' το στο τετράδιο. | -
długopis | pen | στυλό | m | 🖊️ | Masz {długopis}? | Do you have a pen? | Έχεις στυλό; | -
zadanie | task; exercise | άσκηση; εργασία | n | 📋 | To {zadanie} jest łatwe. | This exercise is easy. | Αυτή η άσκηση είναι εύκολη. | Homework: zadanie domowe.
wolne | time off; day off | ρεπό; άδεια | n | 🏖️ | Jutro mam {wolne}. | Tomorrow I have the day off. | Αύριο έχω ρεπό. | -
`,
  },
  {
    id: 'u21',
    level: 'A2',
    emoji: '🔧',
    title: { en: 'More useful verbs', el: 'Περισσότερα χρήσιμα ρήματα' },
    items: `
kupować / kupić | to buy | αγοράζω | v | 🛍️ | Muszę {kupić} chleb. | I need to buy bread. | Πρέπει να αγοράσω ψωμί. | -
płacić / zapłacić | to pay | πληρώνω | v | 💳 | Mogę {zapłacić} kartą? | Can I pay by card? | Μπορώ να πληρώσω με κάρτα; | kartą, gotówką: "with" = instrumental.
pomagać / pomóc | to help | βοηθάω | v | 🤝 | Czy możesz mi {pomóc}? | Can you help me? | Μπορείς να με βοηθήσεις; | pomagać takes the dative: pomóc mi, pomóc mamie.
zaczynać / zacząć | to start; to begin | αρχίζω | v | ▶️ | Film {zaczyna się} o ósmej. | The film starts at eight. | Η ταινία αρχίζει στις οκτώ. | -
kończyć / skończyć | to finish; to end | τελειώνω | v | 🏁 | {Kończę} pracę o czwartej. | I finish work at four. | Τελειώνω τη δουλειά στις τέσσερις. | -
myśleć / pomyśleć | to think | σκέφτομαι; νομίζω | v | 💭 | O czym {myślisz}? | What are you thinking about? | Τι σκέφτεσαι; | -
pamiętać | to remember | θυμάμαι | v | 🧠 | Nie {pamiętam} jego imienia. | I don't remember his name. | Δεν θυμάμαι το όνομά του. | -
zapominać / zapomnieć | to forget | ξεχνάω | v | 🤦 | {Zapomniałem} kluczy! | I forgot my keys! | Ξέχασα τα κλειδιά! | -
grać / zagrać | to play (game, instrument) | παίζω | v | 🎸 | {Gram} na gitarze. | I play the guitar. | Παίζω κιθάρα. | grać w piłkę (a game), grać na gitarze (an instrument).
śpiewać / zaśpiewać | to sing | τραγουδάω | v | 🎤 | Ona pięknie {śpiewa}. | She sings beautifully. | Τραγουδάει υπέροχα. | -
tańczyć / zatańczyć | to dance | χορεύω | v | 💃 | {Zatańczysz} ze mną? | Will you dance with me? | Θα χορέψεις μαζί μου; | -
siedzieć | to sit; to be sitting | κάθομαι | v | 🪑 | {Siedzę} w kawiarni. | I'm sitting in a café. | Κάθομαι σε μια καφετέρια. | To sit down: siadać / usiąść.
stać | to stand | στέκομαι | v | 🧍 | Autobus {stoi} na przystanku. | The bus is standing at the stop. | Το λεωφορείο είναι στη στάση. | stoję, stoisz, stoi.
leżeć | to lie (be lying) | είμαι ξαπλωμένος | v | 🛌 | Telefon {leży} na stole. | The phone is lying on the table. | Το τηλέφωνο είναι πάνω στο τραπέζι. | Things "lie" in Polish, where Greek just says "is".
słuchać / posłuchać | to listen | ακούω (προσεκτικά) | v | 🎧 | {Słucham} radia. | I'm listening to the radio. | Ακούω ραδιόφωνο. | słuchać + genitive. słyszeć = to hear.
rozmawiać / porozmawiać | to talk; to chat | μιλάω; συζητάω | v | 🗨️ | Musimy {porozmawiać}. | We need to talk. | Πρέπει να μιλήσουμε. | rozmawiać z kimś = to talk with someone.
dzwonić / zadzwonić | to call; to ring | τηλεφωνώ; χτυπάω | v | 📞 | {Zadzwonię} do ciebie jutro. | I'll call you tomorrow. | Θα σε πάρω τηλέφωνο αύριο. | dzwonić do kogoś = to call someone.
spotykać / spotkać | to meet | συναντάω | v | 🤝 | {Spotkałem} ją w sklepie. | I met her in the shop. | Τη συνάντησα στο μαγαζί. | Arranged meeting: spotykać się z kimś.
przychodzić / przyjść | to come (on foot) | έρχομαι | v | 🚶 | Kiedy {przyjdziesz}? | When will you come? | Πότε θα έρθεις; | przyjdę, przyjdziesz.
wychodzić / wyjść | to go out; to leave | βγαίνω; φεύγω | v | 🚪 | {Wychodzę} z domu o ósmej. | I leave home at eight. | Φεύγω από το σπίτι στις οκτώ. | -
próbować / spróbować | to try; to taste | δοκιμάζω | v | 🥄 | {Spróbuj} tego ciasta! | Try this cake! | Δοκίμασε αυτό το κέικ! | spróbować + genitive: ciasta.
pokazywać / pokazać | to show | δείχνω | v | 👉 | {Pokaż} mi zdjęcia! | Show me the photos! | Δείξε μου τις φωτογραφίες! | -
patrzeć / popatrzeć | to look (at) | κοιτάζω | v | 👀 | {Patrz}, jaki piękny zachód słońca! | Look, what a beautiful sunset! | Κοίτα, τι ωραίο ηλιοβασίλεμα! | patrzeć na + accusative.
`,
  },
  {
    id: 'u22',
    level: 'A2',
    emoji: '🛒',
    title: { en: 'Shopping & money', el: 'Ψώνια & χρήματα' },
    items: `
zakupy | shopping | ψώνια | mpl | 🛒 | Idę na {zakupy}. | I'm going shopping. | Πάω για ψώνια. | Plural, like ψώνια.
pieniądze | money | χρήματα; λεφτά | mpl | 💰 | Nie mam {pieniędzy}. | I don't have any money. | Δεν έχω λεφτά. | Plural; ę before dz: pie-NIĘN-dze.
cena | price | τιμή | f | 🏷️ | Jaka jest {cena}? | What's the price? | Ποια είναι η τιμή; | -
kosztować | to cost | κοστίζω; κάνει | v | 💸 | Ile to {kosztuje}? | How much does it cost? | Πόσο κοστίζει; | -
karta | card | κάρτα | f | 💳 | Płacę {kartą}. | I'm paying by card. | Πληρώνω με κάρτα. | From Greek χάρτης, via Latin charta!
gotówka | cash | μετρητά | f | 💵 | Wolę płacić {gotówką}. | I prefer to pay cash. | Προτιμώ να πληρώνω μετρητά. | -
reszta | change; the rest | ρέστα; τα υπόλοιπα | f | 🪙 | Proszę, {reszta} dla pana. | Here, keep the change. | Ορίστε, κρατήστε τα ρέστα. | Like Greek ρέστα (from Italian resto).
paragon | receipt | απόδειξη | m | 🧾 | Potrzebuję {paragonu}. | I need a receipt. | Χρειάζομαι απόδειξη. | A false friend: in Polish it simply means a shop receipt.
kasa | till; checkout | ταμείο | f | 🛍️ | Płacimy przy {kasie}. | We pay at the till. | Πληρώνουμε στο ταμείο. | -
promocja | special offer; sale | προσφορά | f | 📣 | Ser jest w {promocji}. | The cheese is on special offer. | Το τυρί είναι σε προσφορά. | -
otwarty / otwarta / otwarte | open | ανοιχτός | adj | 🟢 | Sklep jest {otwarty} do dwudziestej. | The shop is open until eight pm. | Το μαγαζί είναι ανοιχτό μέχρι τις οκτώ. | -
zamknięty / zamknięta / zamknięte | closed | κλειστός | adj | 🔴 | W niedzielę sklepy są {zamknięte}. | On Sunday shops are closed. | Την Κυριακή τα μαγαζιά είναι κλειστά. | In Poland most shops close on Sundays.
torba | bag | τσάντα; σακούλα | f | 👜 | Potrzebuje pani {torby}? | Do you need a bag? | Χρειάζεστε σακούλα; | -
sprzedawca / sprzedawczyni | shop assistant; seller | πωλητής / πωλήτρια | m | 🧑‍💼 | {Sprzedawca} był bardzo miły. | The shop assistant was very nice. | Ο πωλητής ήταν πολύ ευγενικός. | -
sprzedawać / sprzedać | to sell | πουλάω | v | 🏷️ | {Sprzedaję} stary rower. | I'm selling an old bike. | Πουλάω ένα παλιό ποδήλατο. | -
kilogram / kilo | kilo | κιλό | m | ⚖️ | Poproszę {kilo} jabłek. | A kilo of apples, please. | Ένα κιλό μήλα, παρακαλώ. | From Greek χίλιοι + γράμμα. After quantities, the genitive: kilo jabłek.
trochę | a little; a bit | λίγο | adv | 🤏 | Mówię {trochę} po polsku. | I speak a little Polish. | Μιλάω λίγα πολωνικά. | -
dużo | a lot; many | πολύ; πολλά | adv | 📦 | Mam {dużo} pracy. | I have a lot of work. | Έχω πολλή δουλειά. | dużo + genitive: dużo pracy, dużo ludzi.
mało | little; few | λίγο; λίγα | adv | 🪫 | Mam {mało} czasu. | I have little time. | Έχω λίγο χρόνο. | -
więcej | more | περισσότερο | adv | ➕ | Poproszę trochę {więcej}. | A bit more, please. | Λίγο περισσότερο, παρακαλώ. | -
mniej | less | λιγότερο | adv | ➖ | Muszę wydawać {mniej}. | I need to spend less. | Πρέπει να ξοδεύω λιγότερα. | -
za | too (much); behind; for | πολύ; πίσω από; για | prep | 🚫 | To jest {za} drogie. | That's too expensive. | Είναι πολύ ακριβό. | za + adjective = too: za duże, za małe.
`,
  },
  {
    id: 'u23',
    level: 'A2',
    emoji: '🥟',
    title: { en: 'Restaurant & kitchen', el: 'Εστιατόριο & κουζίνα' },
    items: `
jedzenie | food | φαγητό | n | 🍽️ | Polskie {jedzenie} jest bardzo smaczne. | Polish food is very tasty. | Το πολωνικό φαγητό είναι πολύ νόστιμο. | From jeść.
chleb | bread | ψωμί | m | 🍞 | Kupię świeży {chleb}. | I'll buy fresh bread. | Θα αγοράσω φρέσκο ψωμί. | -
ser | cheese | τυρί | m | 🧀 | Lubię {ser} feta. | I like feta cheese. | Μου αρέσει η φέτα. | Twaróg = Polish white cheese.
mięso | meat | κρέας | n | 🥩 | Nie jem {mięsa}. | I don't eat meat. | Δεν τρώω κρέας. | -
ryba | fish | ψάρι | f | 🐟 | Na kolację jest {ryba}. | There's fish for dinner. | Για βραδινό έχει ψάρι. | -
kurczak | chicken | κοτόπουλο | m | 🍗 | Poproszę zupę i {kurczaka}. | Soup and chicken, please. | Σούπα και κοτόπουλο, παρακαλώ. | -
jajko | egg | αυγό | n | 🥚 | Na śniadanie jem {jajko}. | I eat an egg for breakfast. | Για πρωινό τρώω ένα αυγό. | -
ziemniak | potato | πατάτα | m | 🥔 | Do obiadu są {ziemniaki}. | There are potatoes with lunch. | Με το φαγητό έχει πατάτες. | From ziemia = earth ("earth apple").
warzywa | vegetables | λαχανικά | npl | 🥦 | Jem dużo {warzyw}. | I eat a lot of vegetables. | Τρώω πολλά λαχανικά. | -
owoc | fruit | φρούτο | m | 🍎 | Jaki {owoc} lubisz najbardziej? | Which fruit do you like best? | Ποιο φρούτο σου αρέσει περισσότερο; | -
jabłko | apple | μήλο | n | 🍏 | Zjem {jabłko}. | I'll eat an apple. | Θα φάω ένα μήλο. | -
pomidor | tomato | ντομάτα | m | 🍅 | Sałatka z {pomidorów}. | A tomato salad. | Σαλάτα με ντομάτες. | Masculine in Polish. From Italian pomodoro.
zupa | soup | σούπα | f | 🍲 | Polacy jedzą dużo {zupy}. | Poles eat a lot of soup. | Οι Πολωνοί τρώνε πολλή σούπα. | Żurek, barszcz, rosół: try them all!
pierogi | dumplings | πιερόγκι (πολωνικά ντάμπλινγκ) | mpl | 🥟 | Babcia robi najlepsze {pierogi}. | Grandma makes the best pierogi. | Η γιαγιά φτιάχνει τα καλύτερα πιερόγκι. | The national dish. Ruskie pierogi: potato and cheese.
sól | salt | αλάτι | f | 🧂 | Podaj mi {sól}, proszę. | Pass me the salt, please. | Δώσε μου το αλάτι, σε παρακαλώ. | Feminine: ta sól. Same root as άλας / sal.
olej / oliwa | oil / olive oil | λάδι / ελαιόλαδο | m | 🫒 | Grecy gotują na {oliwie}. | Greeks cook with olive oil. | Οι Έλληνες μαγειρεύουν με ελαιόλαδο. | oliwa from Greek ελαία, via Latin oliva.
menu / karta (dań) | menu | μενού; κατάλογος | n | 📜 | Poproszę {menu}. | The menu, please. | Τον κατάλογο, παρακαλώ. | menu never changes its ending.
smaczny / smaczna / smaczne | tasty | νόστιμος | adj | 😋 | Ta zupa jest bardzo {smaczna}. | This soup is very tasty. | Αυτή η σούπα είναι πολύ νόστιμη. | Smacznego! = Bon appétit.
głodny / głodna / głodne | hungry | πεινασμένος | adj | 🤤 | Jestem {głodny}! | I'm hungry! | Πεινάω! | Polish: "I am hungry", Greek: "I hunger".
zamawiać / zamówić | to order | παραγγέλνω | v | 📝 | Co {zamawiasz}? | What are you ordering? | Τι παραγγέλνεις; | -
talerz | plate | πιάτο | m | 🍽️ | Postaw {talerz} na stole. | Put the plate on the table. | Βάλε το πιάτο στο τραπέζι. | -
szklanka | glass (tumbler) | ποτήρι | f | 🥛 | {Szklanka} wody, proszę. | A glass of water, please. | Ένα ποτήρι νερό, παρακαλώ. | For wine: kieliszek.
rosół | clear chicken soup | ζωμός κότας | m | 🍲 | W niedzielę jemy {rosół}. | On Sundays we eat chicken soup. | Τις Κυριακές τρώμε ζωμό κότας. | The classic Polish Sunday soup.
barszcz | beetroot soup | σούπα από παντζάρι | m | 🥣 | W Wigilię jemy {barszcz} z uszkami. | On Christmas Eve we eat beetroot soup with little dumplings. | Την παραμονή των Χριστουγέννων τρώμε σούπα παντζάρι με μικρά ντάμπλινγκ. | -
`,
  },
  {
    id: 'u24',
    level: 'A2',
    emoji: '🏘️',
    title: { en: 'Flat & neighbourhood', el: 'Διαμέρισμα & γειτονιά' },
    items: `
sąsiad / sąsiadka | neighbour | γείτονας / γειτόνισσα | m | 🏘️ | Mój {sąsiad} jest bardzo głośny. | My neighbour is very loud. | Ο γείτονάς μου κάνει πολλή φασαρία. | -
wynajmować / wynająć | to rent | νοικιάζω | v | 🔑 | {Wynajmuję} mieszkanie w centrum. | I'm renting a flat in the centre. | Νοικιάζω ένα διαμέρισμα στο κέντρο. | -
czynsz | rent | ενοίκιο | m | 💶 | {Czynsz} jest dość wysoki. | The rent is quite high. | Το ενοίκιο είναι αρκετά υψηλό. | -
właściciel / właścicielka | owner; landlord | ιδιοκτήτης / ιδιοκτήτρια | m | 🏠 | {Właściciel} mieszkania mieszka obok. | The flat's owner lives next door. | Ο ιδιοκτήτης του διαμερίσματος μένει δίπλα. | -
przeprowadzać się / przeprowadzić się | to move (house) | μετακομίζω | v | 📦 | W maju {przeprowadzamy się}. | We're moving in May. | Μετακομίζουμε τον Μάιο. | -
blok | block of flats | πολυκατοικία | m | 🏢 | Mieszkam w {bloku} na piątym piętrze. | I live in a block of flats on the fifth floor. | Μένω σε πολυκατοικία στον πέμπτο όροφο. | -
okolica | area; neighbourhood | περιοχή; γειτονιά | f | 🗺️ | To bardzo spokojna {okolica}. | It's a very quiet area. | Είναι μια πολύ ήσυχη περιοχή. | -
spokojny / spokojna / spokojne | quiet; calm | ήσυχος; ήρεμος | adj | 😌 | Mieszkamy na {spokojnej} ulicy. | We live on a quiet street. | Μένουμε σε έναν ήσυχο δρόμο. | -
głośny / głośna / głośne | loud; noisy | θορυβώδης | adj | 🔊 | Muzyka jest za {głośna}. | The music is too loud. | Η μουσική είναι πολύ δυνατά. | -
ogród | garden | κήπος | m | 🌻 | Babcia ma piękny {ogród}. | Grandma has a beautiful garden. | Η γιαγιά έχει έναν πανέμορφο κήπο. | -
podwórko | yard; courtyard | αυλή | n | 🧒 | Dzieci bawią się na {podwórku}. | The children are playing in the yard. | Τα παιδιά παίζουν στην αυλή. | -
ściana | wall | τοίχος | f | 🧱 | Na {ścianie} wisi obraz. | There's a picture on the wall. | Στον τοίχο κρέμεται ένας πίνακας. | -
podłoga | floor | πάτωμα | f | 🪵 | Kot śpi na {podłodze}. | The cat is sleeping on the floor. | Η γάτα κοιμάται στο πάτωμα. | Storey = piętro.
szafa | wardrobe | ντουλάπα | f | 🚪 | Ubrania są w {szafie}. | The clothes are in the wardrobe. | Τα ρούχα είναι στη ντουλάπα. | -
pralka | washing machine | πλυντήριο | f | 🧺 | {Pralka} się zepsuła. | The washing machine has broken. | Χάλασε το πλυντήριο. | -
światło | light | φως | n | 💡 | Zgaś {światło}. | Turn off the light. | Σβήσε το φως. | Also "traffic light": światła.
ogrzewanie | heating | θέρμανση | n | ♨️ | {Ogrzewanie} nie działa. | The heating doesn't work. | Η θέρμανση δεν δουλεύει. | -
działać | to work (function) | λειτουργώ; δουλεύω | v | ⚙️ | Winda nie {działa}. | The lift doesn't work. | Το ασανσέρ δεν λειτουργεί. | For machines; for people use pracować.
naprawiać / naprawić | to repair | επισκευάζω; φτιάχνω | v | 🔧 | Kto {naprawi} kran? | Who'll fix the tap? | Ποιος θα φτιάξει τη βρύση; | -
psuć się / zepsuć się | to break down | χαλάω | v | 💥 | Samochód {się zepsuł}. | The car broke down. | Χάλασε το αυτοκίνητο. | -
obok | next to; next door | δίπλα | adv | ↔️ | Apteka jest {obok} banku. | The pharmacy is next to the bank. | Το φαρμακείο είναι δίπλα στην τράπεζα. | obok + genitive.
naprzeciwko | opposite | απέναντι | adv | ↕️ | Mieszkam {naprzeciwko} szkoły. | I live opposite the school. | Μένω απέναντι από το σχολείο. | + genitive.
`,
  },
  {
    id: 'u25',
    level: 'A2',
    emoji: '🚦',
    title: { en: 'Around town', el: 'Στην πόλη' },
    items: `
skrzyżowanie | crossroads; junction | διασταύρωση | n | ✖️ | Na {skrzyżowaniu} skręć w prawo. | At the crossroads turn right. | Στη διασταύρωση στρίψε δεξιά. | From krzyż = cross.
światła | traffic lights | φανάρι | npl | 🚦 | Zatrzymaj się na {światłach}. | Stop at the traffic lights. | Σταμάτα στο φανάρι. | -
róg | corner | γωνία | m | 📐 | Sklep jest na {rogu}. | The shop is on the corner. | Το μαγαζί είναι στη γωνία. | Also "horn".
most | bridge | γέφυρα | m | 🌉 | Przejdź przez {most}. | Cross the bridge. | Πέρνα τη γέφυρα. | -
plac | square | πλατεία | m | ⛲ | Spotkajmy się na {placu}. | Let's meet on the square. | Ας βρεθούμε στην πλατεία. | From Greek πλατεία, via Latin platea!
muzeum | museum | μουσείο | n | 🏛️ | Idziemy do {muzeum}. | We're going to the museum. | Πάμε στο μουσείο. | From Greek μουσείον. Never changes in the singular.
szpital | hospital | νοσοκομείο | m | 🏥 | Mój brat jest w {szpitalu}. | My brother is in hospital. | Ο αδερφός μου είναι στο νοσοκομείο. | -
policja | police | αστυνομία | f | 🚓 | Zadzwoń na {policję}! | Call the police! | Πάρε την αστυνομία! | From Greek πολιτεία, via Latin politia!
stacja (benzynowa) | (petrol) station | βενζινάδικο; σταθμός | f | ⛽ | Zatrzymajmy się na {stacji}. | Let's stop at the petrol station. | Ας σταματήσουμε στο βενζινάδικο. | Metro station: stacja metra.
metro | underground; metro | μετρό | n | 🚇 | W Warszawie jest {metro}. | Warsaw has an underground. | Η Βαρσοβία έχει μετρό. | -
parking | car park | πάρκινγκ | m | 🅿️ | Gdzie jest {parking}? | Where's the car park? | Πού είναι το πάρκινγκ; | -
skręcać / skręcić | to turn | στρίβω | v | ↪️ | {Skręć} w lewo za mostem. | Turn left after the bridge. | Στρίψε αριστερά μετά τη γέφυρα. | -
przechodzić / przejść | to cross; to go through | περνάω; διασχίζω | v | 🚶 | {Przejdź} przez ulicę na zielonym. | Cross the street on green. | Πέρνα τον δρόμο με το πράσινο. | -
zgubić się | to get lost | χάνομαι | v | 😵 | {Zgubiłem się} w starym mieście. | I got lost in the old town. | Χάθηκα στην παλιά πόλη. | Perfective only.
znaleźć | to find | βρίσκω | v | 🔎 | Nie mogę {znaleźć} hotelu. | I can't find the hotel. | Δεν μπορώ να βρω το ξενοδοχείο. | Imperfective: znajdować.
droga | way; road | δρόμος | f | 🛤️ | Czy to dobra {droga} do centrum? | Is this the right way to the centre? | Είναι αυτός ο σωστός δρόμος για το κέντρο; | Same spelling as droga = dear / expensive (f).
przed | in front of; before | μπροστά από; πριν | prep | ⬆️ | Czekam {przed} kinem. | I'm waiting in front of the cinema. | Περιμένω μπροστά στο σινεμά. | + instrumental for places.
za (rogiem) | behind; (around the corner) | πίσω από; (στη γωνία) | prep | ⬇️ | Parking jest {za} hotelem. | The car park is behind the hotel. | Το πάρκινγκ είναι πίσω από το ξενοδοχείο. | + instrumental for places.
między | between | ανάμεσα | prep | ↔️ | Bank jest {między} pocztą a kościołem. | The bank is between the post office and the church. | Η τράπεζα είναι ανάμεσα στο ταχυδρομείο και την εκκλησία. | -
pod | under; near | κάτω από; κοντά σε | prep | ⬇️ | Kot jest {pod} stołem. | The cat is under the table. | Η γάτα είναι κάτω από το τραπέζι. | -
nad | above; over; by (water) | πάνω από; δίπλα σε | prep | ⬆️ | Lampa wisi {nad} stołem. | The lamp hangs above the table. | Η λάμπα κρέμεται πάνω από το τραπέζι. | nad morzem = by the sea.
wejście / wyjście | entrance / exit | είσοδος / έξοδος | n | 🚪 | Gdzie jest {wyjście}? | Where's the exit? | Πού είναι η έξοδος; | -
`,
  },
  {
    id: 'u26',
    level: 'A2',
    emoji: '🎳',
    title: { en: 'Free time', el: 'Ελεύθερος χρόνος' },
    items: `
czas wolny | free time | ελεύθερος χρόνος | m | 🕰️ | Co robisz w {czasie wolnym}? | What do you do in your free time? | Τι κάνεις στον ελεύθερο χρόνο σου; | czas = time (as duration).
hobby | hobby | χόμπι | n | 🎯 | Moje {hobby} to fotografia. | My hobby is photography. | Το χόμπι μου είναι η φωτογραφία. | Never changes.
film | film | ταινία | m | 🎞️ | Oglądamy polski {film}. | We're watching a Polish film. | Βλέπουμε μια πολωνική ταινία. | -
piłka nożna | football | ποδόσφαιρο | f | ⚽ | Grasz w {piłkę nożną}? | Do you play football? | Παίζεις ποδόσφαιρο; | Literally "foot ball".
mecz | match | αγώνας; ματς | m | 🏟️ | Dzisiaj jest {mecz} Polska–Grecja. | Today there's a Poland–Greece match. | Σήμερα έχει αγώνα Πολωνία–Ελλάδα. | -
basen | swimming pool | πισίνα | m | 🏊 | Chodzę na {basen} w środy. | I go to the pool on Wednesdays. | Πηγαίνω στην πισίνα τις Τετάρτες. | -
pływać | to swim | κολυμπάω | v | 🏊 | Lubię {pływać} w morzu. | I like swimming in the sea. | Μου αρέσει να κολυμπάω στη θάλασσα. | -
biegać | to run; to jog | τρέχω | v | 🏃 | {Biegam} codziennie rano. | I run every morning. | Τρέχω κάθε πρωί. | -
jeździć na rowerze | to cycle | κάνω ποδήλατο | phr | 🚲 | W weekend {jeżdżę na rowerze}. | At the weekend I go cycling. | Το Σαββατοκύριακο κάνω ποδήλατο. | jeździć = to go (by vehicle, regularly).
spacer | walk | βόλτα; περίπατος | m | 🚶 | Idziemy na {spacer}? | Shall we go for a walk? | Πάμε μια βόλτα; | -
koncert | concert | συναυλία | m | 🎤 | Mam bilety na {koncert}. | I have tickets for the concert. | Έχω εισιτήρια για τη συναυλία. | -
impreza | party | πάρτι | f | 🎉 | W sobotę jest {impreza} u Kasi. | On Saturday there's a party at Kasia's. | Το Σάββατο έχει πάρτι στης Κάσιας. | -
gra | game | παιχνίδι | f | 🎲 | To bardzo fajna {gra}. | It's a really fun game. | Είναι πολύ ωραίο παιχνίδι. | -
gitara | guitar | κιθάρα | f | 🎸 | Uczę się grać na {gitarze}. | I'm learning to play the guitar. | Μαθαίνω να παίζω κιθάρα. | From Greek κιθάρα.
fajny / fajna / fajne | cool; fun; nice | ωραίος; φοβερός | adj | 😎 | To był {fajny} wieczór. | It was a fun evening. | Ήταν ωραία βραδιά. | The most common everyday "nice". Fajnie! = Τέλεια!
nudny / nudna / nudne | boring | βαρετός | adj | 🥱 | Ten film jest {nudny}. | This film is boring. | Αυτή η ταινία είναι βαρετή. | -
bawić się / pobawić się | to play; to have fun | παίζω; διασκεδάζω | v | 🥳 | Dobrze {się bawiliśmy}! | We had a great time! | Περάσαμε πολύ ωραία! | Dzieci się bawią = children play.
interesować się | to be interested in | ενδιαφέρομαι για | v | 🔭 | {Interesuję się} historią. | I'm interested in history. | Ενδιαφέρομαι για την ιστορία. | + instrumental: historią, sportem.
zapraszać / zaprosić | to invite | προσκαλώ; καλώ | v | 💌 | {Zapraszam} cię na kolację. | I'm inviting you to dinner. | Σε καλώ για φαγητό. | In Poland the one who invites usually pays.
umawiać się / umówić się | to arrange to meet; to make a date | κανονίζω (ραντεβού) | v | 📅 | {Umówiłam się} z Olą na kawę. | I've arranged to have coffee with Ola. | Κανόνισα καφέ με την Όλα. | -
ulubiona rozrywka | favourite pastime | αγαπημένη ασχολία | phr | 🎭 | Czytanie to moja {ulubiona rozrywka}. | Reading is my favourite pastime. | Το διάβασμα είναι η αγαπημένη μου ασχολία. | -
rower | bike | ποδήλατο | m | 🚲 | Pojedziemy nad jezioro {rowerem}. | We'll cycle to the lake. | Θα πάμε στη λίμνη με ποδήλατο. | By bike = rowerem (instrumental).
`,
  },
  {
    id: 'u27',
    level: 'A2',
    emoji: '🎭',
    title: { en: 'Feelings & character', el: 'Συναισθήματα & χαρακτήρας' },
    items: `
szczęśliwy / szczęśliwa / szczęśliwe | happy | ευτυχισμένος | adj | 😊 | Jestem bardzo {szczęśliwa}. | I'm very happy. | Είμαι πολύ ευτυχισμένη. | szcz: say sz + cz together. Try it slowly!
smutny / smutna / smutne | sad | λυπημένος | adj | 😢 | Dlaczego jesteś {smutny}? | Why are you sad? | Γιατί είσαι λυπημένος; | -
zadowolony / zadowolona / zadowolone | pleased; satisfied | ικανοποιημένος | adj | 🙂 | Szef jest {zadowolony}. | The boss is pleased. | Το αφεντικό είναι ικανοποιημένο. | -
zdenerwowany / zdenerwowana / zdenerwowane | nervous; annoyed | νευριασμένος; αγχωμένος | adj | 😤 | Jestem {zdenerwowana} przed egzaminem. | I'm nervous before the exam. | Είμαι αγχωμένη πριν από τις εξετάσεις. | Same Greek-Latin root as νεύρα!
obrażony / obrażona / obrażone | offended; sulking | θιγμένος; μουτρωμένος | adj | 😒 | Jesteś na mnie {obrażona}? | Are you upset with me? | Είσαι θυμωμένη μαζί μου; | -
odważny / odważna / odważne | brave | γενναίος; θαρραλέος | adj | 🦁 | Musisz być {odważna}! | You have to be brave! | Πρέπει να είσαι γενναία! | -
miły / miła / miłe | nice; kind | ευγενικός; συμπαθητικός | adj | 🥰 | Twoja mama jest bardzo {miła}. | Your mum is very nice. | Η μαμά σου είναι πολύ ευγενική. | Miło mi = nice to meet you.
sympatyczny / sympatyczna / sympatyczne | likeable; friendly | συμπαθητικός | adj | 😄 | To {sympatyczny} chłopak. | He's a likeable guy. | Είναι συμπαθητικό παιδί. | From Greek συμπάθεια.
mądry / mądra / mądre | wise; clever | σοφός; έξυπνος | adj | 🦉 | To bardzo {mądra} kobieta. | She's a very wise woman. | Είναι πολύ σοφή γυναίκα. | -
leniwy / leniwa / leniwe | lazy | τεμπέλης | adj | 🦥 | W niedzielę jestem {leniwy}. | On Sundays I'm lazy. | Τις Κυριακές είμαι τεμπέλης. | -
nieśmiały / nieśmiała / nieśmiałe | shy | ντροπαλός | adj | 🙈 | Moja córka jest {nieśmiała}. | My daughter is shy. | Η κόρη μου είναι ντροπαλή. | nie + śmiały (bold).
cierpliwy / cierpliwa / cierpliwe | patient | υπομονετικός | adj | ⏳ | Musisz być {cierpliwy}. | You have to be patient. | Πρέπει να είσαι υπομονετικός. | -
bać się | to be afraid | φοβάμαι | v | 😱 | {Boję się} psów. | I'm afraid of dogs. | Φοβάμαι τα σκυλιά. | + genitive: boję się psów, ciemności.
cieszyć się | to be glad | χαίρομαι | v | 🤗 | {Cieszę się}, że jesteś. | I'm glad you're here. | Χαίρομαι που είσαι εδώ. | -
martwić się | to worry | ανησυχώ | v | 😟 | {Martwię się} o ciebie. | I'm worried about you. | Ανησυχώ για σένα. | Nie martw się! = Μην ανησυχείς!
denerwować się | to get nervous; to get annoyed | αγχώνομαι; εκνευρίζομαι | v | 😬 | Nie {denerwuj się}! | Don't get upset! | Μην εκνευρίζεσαι! | -
złościć się | to be angry | θυμώνω | v | 😡 | Nie {złość się} na mnie. | Don't be angry with me. | Μη θυμώνεις μαζί μου. | -
płakać | to cry | κλαίω | v | 😭 | Dziecko {płacze}. | The child is crying. | Το παιδί κλαίει. | płaczę, płaczesz, płacze.
śmiać się | to laugh | γελάω | v | 😂 | Wszyscy {się śmieją}. | Everyone's laughing. | Όλοι γελάνε. | śmieję się, śmiejesz się.
uśmiechać się / uśmiechnąć się | to smile | χαμογελάω | v | 😁 | Ona zawsze {się uśmiecha}. | She always smiles. | Πάντα χαμογελάει. | -
czuć się | to feel | νιώθω; αισθάνομαι | v | 🫶 | Jak {się czujesz}? | How do you feel? | Πώς νιώθεις; | Czuję się dobrze = Νιώθω καλά.
nastrój | mood | διάθεση | m | 🌈 | Jestem w dobrym {nastroju}. | I'm in a good mood. | Έχω καλή διάθεση. | -
`,
  },
  {
    id: 'u28',
    level: 'A2',
    emoji: '💻',
    title: { en: 'Technology', el: 'Τεχνολογία' },
    items: `
komórka | mobile phone | κινητό | f | 📱 | Zapomniałem {komórki}. | I forgot my mobile. | Ξέχασα το κινητό μου. | Literally "cell". Also: telefon.
internet | internet | ίντερνετ; διαδίκτυο | m | 🌐 | Nie ma {internetu}. | There's no internet. | Δεν έχει ίντερνετ. | -
hasło | password; slogan | κωδικός | n | 🔐 | Jakie jest {hasło} do wifi? | What's the wifi password? | Ποιος είναι ο κωδικός του wifi; | -
wiadomość | message; news | μήνυμα; είδηση | f | 💬 | Wyślę ci {wiadomość}. | I'll send you a message. | Θα σου στείλω μήνυμα. | Feminine, ending in a consonant.
e-mail / mejl | e-mail | ιμέιλ | m | 📧 | Dostałem twój {mejl}. | I got your e-mail. | Πήρα το ιμέιλ σου. | -
wysyłać / wysłać | to send | στέλνω | v | 📤 | {Wyślij} mi zdjęcie! | Send me the photo! | Στείλε μου τη φωτογραφία! | -
dostawać / dostać | to get; to receive | παίρνω; λαμβάνω | v | 📥 | {Dostałam} prezent. | I got a present. | Πήρα ένα δώρο. | -
strona (internetowa) | website; page | ιστοσελίδα; σελίδα | f | 🖥️ | Sprawdź na {stronie} muzeum. | Check on the museum's website. | Δες στην ιστοσελίδα του μουσείου. | Also "side": z drugiej strony = on the other hand.
aplikacja | app | εφαρμογή | f | 📲 | Ściągnij tę {aplikację}. | Download this app. | Κατέβασε αυτή την εφαρμογή. | -
ładować / naładować | to charge | φορτίζω | v | 🔋 | Muszę {naładować} telefon. | I need to charge my phone. | Πρέπει να φορτίσω το κινητό. | -
ładowarka | charger | φορτιστής | f | 🔌 | Masz {ładowarkę}? | Do you have a charger? | Έχεις φορτιστή; | -
bateria | battery | μπαταρία | f | 🪫 | Mam słabą {baterię}. | My battery is low. | Μου τελειώνει η μπαταρία. | -
ekran | screen | οθόνη | m | 📺 | {Ekran} jest pęknięty. | The screen is cracked. | Η οθόνη είναι ραγισμένη. | -
klikać / kliknąć | to click | κάνω κλικ | v | 🖱️ | {Kliknij} tutaj. | Click here. | Κάνε κλικ εδώ. | -
szukać w internecie | to search online | ψάχνω στο ίντερνετ | phr | 🔍 | {Szukam w internecie} tanich biletów. | I'm searching online for cheap tickets. | Ψάχνω στο ίντερνετ φθηνά εισιτήρια. | -
pobierać / pobrać | to download | κατεβάζω | v | ⬇️ | {Pobierz} plik. | Download the file. | Κατέβασε το αρχείο. | Colloquially: ściągać / ściągnąć.
plik | file | αρχείο | m | 📄 | Wysłałem ci {plik}. | I sent you the file. | Σου έστειλα το αρχείο. | -
wifi | wifi | wifi | n | 📶 | Czy jest tu {wifi}? | Is there wifi here? | Έχει wifi εδώ; | Pronounced "wi-fi" or "łifi". Never changes.
robić zdjęcie | to take a photo | βγάζω φωτογραφία | phr | 📸 | Czy mogę {zrobić zdjęcie}? | May I take a photo? | Μπορώ να βγάλω φωτογραφία; | Literally "to make a photo".
media społecznościowe | social media | μέσα κοινωνικής δικτύωσης | npl | 📢 | Nie mam kont w {mediach społecznościowych}. | I'm not on social media. | Δεν έχω λογαριασμούς στα μέσα κοινωνικής δικτύωσης. | -
konto | account | λογαριασμός | n | 👤 | Załóż {konto} w aplikacji. | Create an account in the app. | Φτιάξε λογαριασμό στην εφαρμογή. | Also a bank account.
drukarka | printer | εκτυπωτής | f | 🖨️ | {Drukarka} nie drukuje. | The printer isn't printing. | Ο εκτυπωτής δεν τυπώνει. | -
`,
  },
  {
    id: 'u29',
    level: 'A2',
    emoji: '🩺',
    title: { en: "At the doctor's", el: 'Στον γιατρό' },
    items: `
lekarz / lekarka | doctor | γιατρός | m | 🧑‍⚕️ | Muszę iść do {lekarza}. | I need to go to the doctor. | Πρέπει να πάω στον γιατρό. | -
wizyta | appointment; visit | ραντεβού; επίσκεψη | f | 📅 | Mam {wizytę} u dentysty. | I have a dentist's appointment. | Έχω ραντεβού στον οδοντίατρο. | -
dentysta / dentystka | dentist | οδοντίατρος | m | 🦷 | Boję się {dentysty}. | I'm afraid of the dentist. | Φοβάμαι τον οδοντίατρο. | -
recepta | prescription | συνταγή | f | 📃 | Lekarz dał mi {receptę}. | The doctor gave me a prescription. | Ο γιατρός μου έδωσε συνταγή. | Not a cooking recipe: that's przepis.
tabletka | tablet; pill | χάπι | f | 💊 | Biorę jedną {tabletkę} dziennie. | I take one pill a day. | Παίρνω ένα χάπι τη μέρα. | -
ból | pain | πόνος | m | 🤕 | Mam silny {ból} głowy. | I have a bad headache. | Έχω δυνατό πονοκέφαλο. | ból głowy = headache, ból zęba = toothache.
alergia | allergy | αλλεργία | f | 🌼 | Mam {alergię} na orzechy. | I'm allergic to nuts. | Έχω αλλεργία στους ξηρούς καρπούς. | From Greek άλλος + έργον. alergia na + accusative.
pogotowie | ambulance; emergency service | ασθενοφόρο; πρώτες βοήθειες | n | 🚑 | Dzwoń po {pogotowie}! | Call an ambulance! | Πάρε ασθενοφόρο! | Emergency number: 112.
badanie | examination; test | εξέταση | n | 🔬 | Muszę zrobić {badanie} krwi. | I need to have a blood test. | Πρέπει να κάνω εξέταση αίματος. | -
krew | blood | αίμα | f | 🩸 | Oddałem {krew}. | I gave blood. | Έδωσα αίμα. | Feminine: ta krew.
zdrowieć / wyzdrowieć | to get better | γίνομαι καλά | v | 🌱 | {Wyzdrowiej} szybko! | Get well soon! | Περαστικά! | -
leczyć / wyleczyć | to treat; to cure | θεραπεύω | v | 💉 | Lekarz {leczy} pacjentów. | The doctor treats patients. | Ο γιατρός θεραπεύει τους ασθενείς. | -
pacjent / pacjentka | patient | ασθενής | m | 🛏️ | {Pacjent} czeka na lekarza. | The patient is waiting for the doctor. | Ο ασθενής περιμένει τον γιατρό. | -
ubezpieczenie | insurance | ασφάλεια | n | 📑 | Mam {ubezpieczenie} zdrowotne. | I have health insurance. | Έχω ασφάλεια υγείας. | -
dieta | diet | δίαιτα | f | 🥗 | Jestem na {diecie}. | I'm on a diet. | Κάνω δίαιτα. | From Greek δίαιτα.
temperatura | temperature | θερμοκρασία | f | 🌡️ | Zmierz {temperaturę}. | Take your temperature. | Μέτρα τη θερμοκρασία σου. | -
kręcić się w głowie | to feel dizzy | ζαλίζομαι | phr | 😵‍💫 | {Kręci mi się w głowie}. | I feel dizzy. | Ζαλίζομαι. | Literally "it spins in my head".
wymiotować | to vomit | κάνω εμετό | v | 🤮 | Dziecko {wymiotuje}. | The child is vomiting. | Το παιδί κάνει εμετό. | -
skaleczyć się | to cut yourself | κόβομαι | v | 🩹 | {Skaleczyłem się} nożem. | I cut myself with a knife. | Κόπηκα με το μαχαίρι. | -
złamać | to break (a bone) | σπάω | v | 🦴 | {Złamała} rękę na nartach. | She broke her arm skiing. | Έσπασε το χέρι της στο σκι. | -
odpoczynek | rest | ξεκούραση | m | 🛌 | Potrzebujesz {odpoczynku}. | You need rest. | Χρειάζεσαι ξεκούραση. | -
dbać o zdrowie | to look after your health | προσέχω την υγεία μου | phr | 🍏 | Trzeba {dbać o zdrowie}. | You have to look after your health. | Πρέπει να προσέχεις την υγεία σου. | -
`,
  },
  {
    id: 'u30',
    level: 'A2',
    emoji: '👷',
    title: { en: 'Jobs', el: 'Επαγγέλματα' },
    items: `
zawód | profession; job | επάγγελμα | m | 🧰 | Jaki jest twój {zawód}? | What's your profession? | Ποιο είναι το επάγγελμά σου; | -
pielęgniarka / pielęgniarz | nurse | νοσηλεύτρια / νοσηλευτής | f | 👩‍⚕️ | Moja siostra jest {pielęgniarką}. | My sister is a nurse. | Η αδερφή μου είναι νοσηλεύτρια. | -
inżynier | engineer | μηχανικός | m | 👷 | Mój brat jest {inżynierem}. | My brother is an engineer. | Ο αδερφός μου είναι μηχανικός. | -
prawnik / prawniczka | lawyer | δικηγόρος | m | ⚖️ | Potrzebuję {prawnika}. | I need a lawyer. | Χρειάζομαι δικηγόρο. | From prawo = law.
kucharz / kucharka | cook; chef | μάγειρας / μαγείρισσα | m | 👨‍🍳 | Ona jest świetną {kucharką}. | She's a great cook. | Είναι εξαιρετική μαγείρισσα. | -
kierowca | driver | οδηγός | m | 🚛 | Mój tata jest {kierowcą} autobusu. | My dad is a bus driver. | Ο μπαμπάς μου είναι οδηγός λεωφορείου. | Masculine, though it ends in -a.
policjant / policjantka | police officer | αστυνομικός | m | 👮 | {Policjant} pomógł mi znaleźć drogę. | A police officer helped me find the way. | Ένας αστυνομικός με βοήθησε να βρω τον δρόμο. | -
sprzątaczka | cleaner | καθαρίστρια | f | 🧽 | {Sprzątaczka} przychodzi w piątki. | The cleaner comes on Fridays. | Η καθαρίστρια έρχεται τις Παρασκευές. | -
programista / programistka | programmer | προγραμματιστής | m | 👩‍💻 | Pracuję jako {programistka}. | I work as a programmer. | Δουλεύω ως προγραμματίστρια. | -
pisarz / pisarka | writer | συγγραφέας | m | ✒️ | Olga Tokarczuk to znana polska {pisarka}. | Olga Tokarczuk is a famous Polish writer. | Η Όλγκα Τοκάρτσουκ είναι γνωστή Πολωνή συγγραφέας. | Polish writers have won five Nobel prizes.
aktor / aktorka | actor / actress | ηθοποιός | m | 🎬 | Ten {aktor} jest bardzo znany. | This actor is very famous. | Αυτός ο ηθοποιός είναι πολύ γνωστός. | -
rolnik | farmer | αγρότης | m | 🧑‍🌾 | Mój dziadek był {rolnikiem}. | My grandpa was a farmer. | Ο παππούς μου ήταν αγρότης. | From rola = field.
fryzjer / fryzjerka | hairdresser | κομμωτής / κομμώτρια | m | 💇 | Idę do {fryzjera}. | I'm going to the hairdresser's. | Πάω στο κομμωτήριο. | -
architekt | architect | αρχιτέκτονας | m | 📐 | Chcę zostać {architektem}. | I want to become an architect. | Θέλω να γίνω αρχιτέκτονας. | From Greek αρχιτέκτων.
psycholog | psychologist | ψυχολόγος | m | 🧠 | Rozmawiam z {psychologiem}. | I'm talking to a psychologist. | Μιλάω με έναν ψυχολόγο. | From ψυχή + λόγος.
zostać | to become | γίνομαι | v | 🦋 | Chcę {zostać} lekarzem. | I want to become a doctor. | Θέλω να γίνω γιατρός. | + instrumental: zostać lekarzem.
pensja | salary | μισθός | f | 💶 | Moja {pensja} nie jest wysoka. | My salary isn't high. | Ο μισθός μου δεν είναι υψηλός. | -
zarabiać / zarobić | to earn | κερδίζω; βγάζω (λεφτά) | v | 💰 | Ile {zarabiasz}? | How much do you earn? | Πόσα βγάζεις; | Poles rarely ask this directly!
jako | as | ως; σαν | prep | 🏷️ | Pracuję {jako} kelnerka. | I work as a waitress. | Δουλεύω ως σερβιτόρα. | -
emerytura | retirement; pension | σύνταξη | f | 👵 | Babcia jest na {emeryturze}. | Grandma is retired. | Η γιαγιά είναι συνταξιούχος. | -
bezrobotny / bezrobotna | unemployed | άνεργος | adj | 📉 | On jest teraz {bezrobotny}. | He's unemployed now. | Τώρα είναι άνεργος. | bez + robota (work).
zmiana | shift; change | βάρδια; αλλαγή | f | 🔄 | Pracuję na nocną {zmianę}. | I work the night shift. | Δουλεύω νυχτερινή βάρδια. | -
`,
  },
  {
    id: 'u31',
    level: 'A2',
    emoji: '💍',
    title: { en: 'Relationships & celebrations', el: 'Σχέσεις & γιορτές' },
    items: `
miłość | love | αγάπη; έρωτας | f | 💕 | To była {miłość} od pierwszego wejrzenia. | It was love at first sight. | Ήταν έρωτας με την πρώτη ματιά. | -
ślub | wedding (ceremony) | γάμος (τελετή) | m | 💒 | Ich {ślub} jest w czerwcu. | Their wedding is in June. | Ο γάμος τους είναι τον Ιούνιο. | The party afterwards is wesele.
wesele | wedding party | γαμήλιο γλέντι | n | 💃 | Polskie {wesele} trwa do rana. | A Polish wedding party lasts till morning. | Το πολωνικό γαμήλιο γλέντι κρατάει μέχρι το πρωί. | Often two days long!
żenić się / ożenić się | to marry (said of a man) | παντρεύομαι (για άντρα) | v | 🤵 | Mój brat {się żeni}! | My brother is getting married! | Ο αδερφός μου παντρεύεται! | For a woman: wychodzić / wyjść za mąż. Both together: brać ślub.
wychodzić za mąż | to marry (said of a woman) | παντρεύομαι (για γυναίκα) | phr | 👰 | Kasia {wychodzi za mąż} w lipcu. | Kasia is getting married in July. | Η Κάσια παντρεύεται τον Ιούλιο. | Literally "go out behind a husband".
żonaty / zamężna | married (man / woman) | παντρεμένος / παντρεμένη | adj | 💍 | Czy jesteś {żonaty}? | Are you married? (to a man) | Είσαι παντρεμένος; | Different words for men and women!
rozwód | divorce | διαζύγιο | m | 💔 | Wzięli {rozwód} po pięciu latach. | They got divorced after five years. | Πήραν διαζύγιο μετά από πέντε χρόνια. | -
para | couple; pair; steam | ζευγάρι; ατμός | f | 👫 | To piękna {para}. | They're a lovely couple. | Είναι ένα ωραίο ζευγάρι. | -
urodziny | birthday | γενέθλια | npl | 🎂 | Kiedy masz {urodziny}? | When is your birthday? | Πότε έχεις γενέθλια; | Plural, like γενέθλια.
imieniny | name day | ονομαστική γιορτή | npl | 🌷 | Dzisiaj są moje {imieniny}. | Today is my name day. | Σήμερα γιορτάζω. | Poles celebrate name days too, just like Greeks!
święto | holiday; feast | γιορτή | n | 🎊 | Jutro jest {święto}, sklepy są zamknięte. | Tomorrow is a holiday, shops are closed. | Αύριο είναι γιορτή, τα μαγαζιά είναι κλειστά. | From święty = holy, saint.
Boże Narodzenie | Christmas | Χριστούγεννα | n | 🎄 | Na {Boże Narodzenie} jedziemy do rodziców. | At Christmas we go to my parents'. | Τα Χριστούγεννα πάμε στους γονείς. | Christmas Eve, Wigilia, is the biggest family dinner.
Wielkanoc | Easter | Πάσχα | f | 🐣 | Na {Wielkanoc} malujemy jajka. | At Easter we paint eggs. | Το Πάσχα βάφουμε αυγά. | "The Great Night". Usually a different date from Greek Easter.
prezent | present; gift | δώρο | m | 🎁 | Mam dla ciebie {prezent}. | I have a present for you. | Έχω ένα δώρο για σένα. | -
życzenia | wishes | ευχές | npl | 💌 | Najlepsze {życzenia}! | Best wishes! | Τις καλύτερες ευχές! | -
życzyć | to wish | εύχομαι | v | 🌠 | {Życzę} ci wszystkiego dobrego! | I wish you all the best! | Σου εύχομαι ό,τι καλύτερο! | + dative person + genitive thing.
świętować | to celebrate | γιορτάζω | v | 🥳 | Jak {świętujecie} Wielkanoc w Grecji? | How do you celebrate Easter in Greece? | Πώς γιορτάζετε το Πάσχα στην Ελλάδα; | -
gość | guest | καλεσμένος; επισκέπτης | m | 🧑‍🤝‍🧑 | Mamy dziś {gości}. | We have guests today. | Έχουμε καλεσμένους σήμερα. | "Gość w dom, Bóg w dom": a guest at home is God at home. Very like Greek filoxenia.
randka | date (romantic) | ραντεβού | f | 🌹 | Idę na {randkę}. | I'm going on a date. | Πάω ραντεβού. | -
zakochany / zakochana | in love | ερωτευμένος / ερωτευμένη | adj | 😍 | On jest {zakochany} po uszy. | He's head over heels in love. | Είναι τρελά ερωτευμένος. | po uszy = up to the ears.
tęsknić | to miss (someone) | μου λείπει; νοσταλγώ | v | 🥺 | {Tęsknię} za tobą. | I miss you. | Μου λείπεις. | tęsknić za + instrumental. The person who misses is the subject, unlike Greek.
kłócić się / pokłócić się | to argue; to quarrel | μαλώνω | v | 🗯️ | Oni ciągle {się kłócą}. | They're always arguing. | Μαλώνουν συνέχεια. | -
`,
  },
  {
    id: 'u32',
    level: 'A2',
    emoji: '⏳',
    title: { en: 'Talking about time', el: 'Μιλώντας για τον χρόνο' },
    items: `
czas | time | χρόνος; ώρα | m | ⏳ | Nie mam {czasu}. | I don't have time. | Δεν έχω χρόνο. | For clock time: godzina. Która godzina? = Τι ώρα είναι;
raz | once; one time | μία φορά; φορά | m | 1️⃣ | Byłem w Polsce tylko {raz}. | I've been to Poland only once. | Έχω πάει στην Πολωνία μόνο μία φορά. | dwa razy = twice, ostatni raz = the last time.
przedtem / wcześniej | before; earlier | πριν; νωρίτερα | adv | ⏪ | Dlaczego nie powiedziałeś {wcześniej}? | Why didn't you say earlier? | Γιατί δεν το είπες νωρίτερα; | -
później | later | αργότερα | adv | ⏩ | Zadzwonię {później}. | I'll call later. | Θα πάρω αργότερα. | -
kiedyś | once; some day | κάποτε; κάποια μέρα | adv | 🕰️ | {Kiedyś} pojadę do Grecji. | Some day I'll go to Greece. | Κάποια μέρα θα πάω στην Ελλάδα. | Both past and future, like κάποτε.
ostatnio | lately; recently | τελευταία | adv | 🆕 | {Ostatnio} dużo pracuję. | Lately I've been working a lot. | Τελευταία δουλεύω πολύ. | -
wreszcie / w końcu | finally; at last | επιτέλους; τελικά | adv | 🏁 | {Wreszcie} jesteś! | You're here at last! | Επιτέλους ήρθες! | -
od razu | at once; immediately | αμέσως | phr | ⚡ | Zrobię to {od razu}. | I'll do it straight away. | Θα το κάνω αμέσως. | -
nagle | suddenly | ξαφνικά | adv | 💥 | {Nagle} zaczął padać deszcz. | Suddenly it started to rain. | Ξαφνικά άρχισε να βρέχει. | -
podczas | during | κατά τη διάρκεια | prep | ⏯️ | Nie rozmawiaj {podczas} filmu. | Don't talk during the film. | Μη μιλάς κατά τη διάρκεια της ταινίας. | + genitive.
przez | for (a time); through; by | για (χρόνο); μέσα από; από | prep | ↔️ | Mieszkałem w Atenach {przez} rok. | I lived in Athens for a year. | Έμεινα στην Αθήνα έναν χρόνο. | -
temu | ago | πριν | adv | ⏮️ | Przyjechałem rok {temu}. | I arrived a year ago. | Ήρθα πριν από έναν χρόνο. | After the time: dwa dni temu = πριν από δύο μέρες.
po | after; around; in (a language) | μετά; σε | prep | ⏭️ | Spotkajmy się {po} pracy. | Let's meet after work. | Ας βρεθούμε μετά τη δουλειά. | Also po polsku = in Polish, and po mieście = around town.
przed (czasem) | before | πριν από | prep | ⏪ | Myję ręce {przed} jedzeniem. | I wash my hands before eating. | Πλένω τα χέρια μου πριν φάω. | + instrumental.
do (godziny) | until | μέχρι | prep | 🔚 | Pracuję {do} piątej. | I work until five. | Δουλεύω μέχρι τις πέντε. | -
styczeń | January | Ιανουάριος | m | ❄️ | W {styczniu} jest bardzo zimno. | In January it's very cold. | Τον Ιανουάριο κάνει πολύ κρύο. | Polish months have their own Slavic names, not Latin ones.
maj | May | Μάιος | m | 🌸 | Mam urodziny w {maju}. | My birthday is in May. | Τα γενέθλιά μου είναι τον Μάιο. | One of the few Latin month names in Polish.
lipiec | July | Ιούλιος | m | 🌞 | W {lipcu} jedziemy na wakacje. | In July we go on holiday. | Τον Ιούλιο πάμε διακοπές. | From lipa = linden tree, which blooms in July.
grudzień | December | Δεκέμβριος | m | 🎄 | W {grudniu} jest Boże Narodzenie. | Christmas is in December. | Τον Δεκέμβριο είναι τα Χριστούγεννα. | -
data | date | ημερομηνία | f | 📅 | Jaka jest dzisiaj {data}? | What's the date today? | Τι ημερομηνία έχουμε σήμερα; | -
wiek | century; age | αιώνας; ηλικία | m | 🏛️ | Ten kościół jest z piętnastego {wieku}. | This church is from the fifteenth century. | Αυτή η εκκλησία είναι από τον δέκατο πέμπτο αιώνα. | Also "age": w moim wieku = στην ηλικία μου.
punktualnie | on time; sharp | στην ώρα; ακριβώς | adv | ⏰ | Pociąg przyjechał {punktualnie}. | The train arrived on time. | Το τρένο ήρθε στην ώρα του. | -
`,
  },
  {
    id: 'u33',
    level: 'A2',
    emoji: '🐄',
    title: { en: 'Countryside & animals', el: 'Ύπαιθρος & ζώα' },
    items: `
wieś | village; countryside | χωριό; εξοχή | f | 🏡 | Moi dziadkowie mieszkają na {wsi}. | My grandparents live in the countryside. | Ο παππούς και η γιαγιά μου μένουν στο χωριό. | na wsi = in the country. Irregular: wieś → wsi.
pies | dog | σκύλος | m | 🐕 | Mam małego {psa}. | I have a small dog. | Έχω ένα μικρό σκυλάκι. | pies → psa: the e disappears.
kot | cat | γάτα | m | 🐈 | Nasz {kot} śpi cały dzień. | Our cat sleeps all day. | Η γάτα μας κοιμάται όλη μέρα. | Masculine in Polish (kotka = female cat).
koń | horse | άλογο | m | 🐎 | Umiesz jeździć na {koniu}? | Can you ride a horse? | Ξέρεις ιππασία; | -
krowa | cow | αγελάδα | f | 🐄 | Na łące pasą się {krowy}. | Cows are grazing in the meadow. | Στο λιβάδι βόσκουν αγελάδες. | -
świnia | pig | γουρούνι | f | 🐖 | Dziadek ma dwie {świnie}. | Grandpa has two pigs. | Ο παππούς έχει δύο γουρούνια. | -
kura | hen | κότα | f | 🐔 | {Kury} znoszą jajka. | Hens lay eggs. | Οι κότες κάνουν αυγά. | -
ptak | bird | πουλί | m | 🐦 | Rano śpiewają {ptaki}. | In the morning the birds sing. | Το πρωί κελαηδούν τα πουλιά. | -
zwierzę | animal | ζώο | n | 🐾 | Lubisz {zwierzęta}? | Do you like animals? | Σου αρέσουν τα ζώα; | Irregular plural: zwierzęta.
pole | field | χωράφι | n | 🌾 | Na {polu} rośnie zboże. | Grain grows in the field. | Στο χωράφι μεγαλώνει σιτάρι. | -
łąka | meadow | λιβάδι | f | 🌼 | Dzieci biegają po {łące}. | The children are running in the meadow. | Τα παιδιά τρέχουν στο λιβάδι. | -
grzyb | mushroom | μανιτάρι | m | 🍄 | Zbieramy {grzyby} w lesie. | We pick mushrooms in the forest. | Μαζεύουμε μανιτάρια στο δάσος. | -
ziemia | earth; ground; land | γη; έδαφος | f | 🌍 | {Ziemia} jest mokra po deszczu. | The ground is wet after the rain. | Το έδαφος είναι υγρό μετά τη βροχή. | Ziemia (capital) = the planet Earth.
trawa | grass | γρασίδι | f | 🌱 | Nie chodź po {trawie}! | Don't walk on the grass! | Μην πατάς το γρασίδι! | -
góra | mountain | βουνό | f | 🏔️ | Wchodzimy na {górę}. | We're climbing the mountain. | Ανεβαίνουμε στο βουνό. | Also "top, upstairs": na górze = πάνω.
dolina | valley | κοιλάδα | f | 🏞️ | W {dolinie} jest mała wieś. | There's a small village in the valley. | Στην κοιλάδα υπάρχει ένα μικρό χωριό. | -
spokój | peace; calm | ησυχία; ηρεμία | m | 🕊️ | Na wsi jest {spokój}. | It's peaceful in the countryside. | Στο χωριό έχει ησυχία. | Daj mi spokój! = Άσε με ήσυχο!
świeży / świeża / świeże | fresh | φρέσκος | adj | 🥬 | Kupuję {świeże} jajka od sąsiada. | I buy fresh eggs from the neighbour. | Αγοράζω φρέσκα αυγά από τον γείτονα. | -
powietrze | air | αέρας | n | 🌬️ | Tu jest czyste {powietrze}. | The air is clean here. | Εδώ ο αέρας είναι καθαρός. | -
rosnąć / urosnąć | to grow | μεγαλώνω; φυτρώνω | v | 🌿 | W ogrodzie {rosną} pomidory. | Tomatoes grow in the garden. | Στον κήπο μεγαλώνουν ντομάτες. | -
karmić / nakarmić | to feed | ταΐζω | v | 🥣 | Muszę {nakarmić} kota. | I have to feed the cat. | Πρέπει να ταΐσω τη γάτα. | -
mieszkać na wsi | to live in the country | μένω στην εξοχή | phr | 🏘️ | Chciałbym {mieszkać na wsi}. | I'd like to live in the country. | Θα ήθελα να μένω στην εξοχή. | -
`,
  },
  // ================================================================ B1
  {
    id: 'u34',
    level: 'B1',
    emoji: '🗣️',
    title: { en: 'Opinions & discussion', el: 'Απόψεις & συζήτηση' },
    items: `
zdanie | opinion; sentence | άποψη; γνώμη; πρόταση | n | 💭 | Moim {zdaniem} to błąd. | In my opinion it's a mistake. | Κατά τη γνώμη μου είναι λάθος. | moim zdaniem = κατά τη γνώμη μου. Also "sentence" in grammar.
opinia | opinion | γνώμη | f | 🗨️ | Jaka jest twoja {opinia}? | What's your opinion? | Ποια είναι η γνώμη σου; | -
uważać | to think; to consider; to be careful | θεωρώ; προσέχω | v | 🤔 | {Uważam}, że masz rację. | I think you're right. | Θεωρώ ότι έχεις δίκιο. | Also "watch out": Uważaj! = Πρόσεχε!
zgadzać się / zgodzić się | to agree | συμφωνώ | v | 🤝 | Nie {zgadzam się} z tobą. | I don't agree with you. | Δεν συμφωνώ μαζί σου. | -
racja | right; point | δίκιο | f | ✔️ | Może masz {rację}. | Maybe you're right. | Ίσως έχεις δίκιο. | mieć rację = έχω δίκιο.
argument | argument; reason | επιχείρημα | m | 📌 | To dobry {argument}. | That's a good argument. | Είναι καλό επιχείρημα. | Not a quarrel (kłótnia).
dyskusja | discussion | συζήτηση | f | 💬 | To była ciekawa {dyskusja}. | It was an interesting discussion. | Ήταν μια ενδιαφέρουσα συζήτηση. | -
przekonywać / przekonać | to convince | πείθω | v | 🧲 | Nie {przekonałeś} mnie. | You haven't convinced me. | Δεν με έπεισες. | -
wydawać się | to seem | φαίνεται | v | 👀 | {Wydaje mi się}, że pada. | It seems to me it's raining. | Μου φαίνεται ότι βρέχει. | -
prawda | truth | αλήθεια | f | ✅ | To {prawda}. | That's true. | Είναι αλήθεια. | Prawda? at the end = isn't it?
nieprawda | not true | ψέμα; δεν είναι αλήθεια | f | ❌ | To {nieprawda}! | That's not true! | Δεν είναι αλήθεια! | -
oczywisty / oczywista / oczywiste | obvious | προφανής | adj | 💡 | To jest {oczywiste}. | That's obvious. | Είναι προφανές. | -
według | according to | σύμφωνα με | prep | 📖 | {Według} mnie to dobry plan. | In my view it's a good plan. | Κατά τη γνώμη μου είναι καλό σχέδιο. | + genitive.
z jednej strony… z drugiej strony | on the one hand… on the other | από τη μία… από την άλλη | phr | ⚖️ | {Z jednej strony} jest tanio, z drugiej daleko. | On the one hand it's cheap, on the other it's far. | Από τη μία είναι φθηνό, από την άλλη είναι μακριά. | -
jednak | however; after all | ωστόσο; τελικά | adv | 🔄 | To {jednak} dobry pomysł. | It's a good idea after all. | Τελικά είναι καλή ιδέα. | -
przecież | after all; but (obviously) | μα; αφού | adv | 🙄 | {Przecież} ci mówiłem! | But I told you! | Μα σου το είπα! | Very common: points to something the listener should know.
właśnie | exactly; just | ακριβώς; μόλις | adv | 🎯 | {Właśnie} o tym mówię! | That's exactly what I'm talking about! | Αυτό ακριβώς λέω! | Also "just now": Właśnie przyszedłem.
raczej | rather; probably | μάλλον; μάλλον όχι | adv | 🤏 | {Raczej} nie przyjdę. | I probably won't come. | Μάλλον δεν θα έρθω. | -
wątpić | to doubt | αμφιβάλλω | v | 🤨 | {Wątpię}, że on przyjdzie. | I doubt he'll come. | Αμφιβάλλω αν θα έρθει. | -
pewny / pewna / pewne | sure; certain | σίγουρος | adj | 💯 | Jesteś {pewna}? | Are you sure? | Είσαι σίγουρη; | -
krytykować / skrytykować | to criticise | επικρίνω | v | 👎 | Ciągle mnie {krytykujesz}. | You're always criticising me. | Συνέχεια με επικρίνεις. | From Greek κριτική.
porównywać / porównać | to compare | συγκρίνω | v | ⚖️ | Nie {porównuj} się z innymi. | Don't compare yourself with others. | Μη συγκρίνεσαι με τους άλλους. | -
`,
  },
  {
    id: 'u35',
    level: 'B1',
    emoji: '📰',
    title: { en: 'News & society', el: 'Ειδήσεις & κοινωνία' },
    items: `
wiadomości | the news | ειδήσεις | fpl | 📺 | Oglądam {wiadomości} o ósmej. | I watch the news at eight. | Βλέπω ειδήσεις στις οκτώ. | -
gazeta | newspaper | εφημερίδα | f | 📰 | Czytam {gazetę} w niedzielę. | I read the newspaper on Sundays. | Διαβάζω εφημερίδα τις Κυριακές. | From Italian gazzetta.
artykuł | article | άρθρο | m | 📝 | Przeczytaj ten {artykuł}. | Read this article. | Διάβασε αυτό το άρθρο. | -
rząd | government; row | κυβέρνηση; σειρά | m | 🏛️ | {Rząd} ogłosił nowe przepisy. | The government announced new rules. | Η κυβέρνηση ανακοίνωσε νέους κανόνες. | Also "row": w pierwszym rzędzie.
polityka | politics; policy | πολιτική | f | 🗳️ | Nie interesuję się {polityką}. | I'm not interested in politics. | Δεν με ενδιαφέρει η πολιτική. | From Greek πολιτική.
wybory | elections | εκλογές | mpl | 🗳️ | W niedzielę są {wybory}. | There are elections on Sunday. | Την Κυριακή έχει εκλογές. | -
demokracja | democracy | δημοκρατία | f | 🏛️ | {Demokracja} narodziła się w Atenach. | Democracy was born in Athens. | Η δημοκρατία γεννήθηκε στην Αθήνα. | From δῆμος + κράτος.
społeczeństwo | society | κοινωνία | n | 👥 | Żyjemy w nowoczesnym {społeczeństwie}. | We live in a modern society. | Ζούμε σε μια σύγχρονη κοινωνία. | -
obywatel / obywatelka | citizen | πολίτης | m | 🪪 | Jestem {obywatelem} Grecji. | I'm a Greek citizen. | Είμαι Έλληνας πολίτης. | -
prawo (ustawa) | law | νόμος | n | ⚖️ | To jest niezgodne z {prawem}. | That's against the law. | Είναι παράνομο. | Also "right": prawa człowieka = ανθρώπινα δικαιώματα.
kraj | country | χώρα | m | 🗺️ | Polska to duży {kraj}. | Poland is a big country. | Η Πολωνία είναι μεγάλη χώρα. | -
świat | world | κόσμος | m | 🌍 | Chcę zobaczyć cały {świat}. | I want to see the whole world. | Θέλω να δω όλο τον κόσμο. | Same root as światło (light).
problem społeczny | social problem | κοινωνικό πρόβλημα | m | ⚠️ | Bezrobocie to poważny {problem społeczny}. | Unemployment is a serious social problem. | Η ανεργία είναι σοβαρό κοινωνικό πρόβλημα. | -
bezpieczeństwo | safety; security | ασφάλεια | n | 🛡️ | {Bezpieczeństwo} jest najważniejsze. | Safety comes first. | Η ασφάλεια είναι το πιο σημαντικό. | bez + pieczenie: "without worry".
wypadek | accident | ατύχημα | m | 🚑 | Na autostradzie był {wypadek}. | There was an accident on the motorway. | Έγινε ατύχημα στον αυτοκινητόδρομο. | -
strajk | strike | απεργία | m | ✊ | Nauczyciele ogłosili {strajk}. | Teachers have announced a strike. | Οι δάσκαλοι κήρυξαν απεργία. | Polish history: the Solidarność strikes of 1980.
wydarzenie | event | γεγονός; εκδήλωση | n | 📢 | To było ważne {wydarzenie}. | It was an important event. | Ήταν σημαντικό γεγονός. | -
zdarzać się / zdarzyć się | to happen | συμβαίνει | v | ❗ | Co {się zdarzyło}? | What happened? | Τι συνέβη; | Also: stać się. Co się stało? = Τι έγινε;
informacja | information | πληροφορία | f | ℹ️ | Szukam {informacji} o kursie. | I'm looking for information about the course. | Ψάχνω πληροφορίες για το μάθημα. | -
reklama | advert | διαφήμιση | f | 📣 | W telewizji jest za dużo {reklam}. | There are too many adverts on TV. | Έχει πάρα πολλές διαφημίσεις στην τηλεόραση. | -
mniejszość | minority | μειονότητα | f | 🧩 | W Polsce mieszka grecka {mniejszość}. | There's a Greek minority living in Poland. | Στην Πολωνία ζει ελληνική μειονότητα. | Many Greeks came to Poland after 1949.
równość | equality | ισότητα | f | 🟰 | Walczymy o {równość}. | We're fighting for equality. | Αγωνιζόμαστε για την ισότητα. | -
wojna | war | πόλεμος | f | ⚔️ | Warszawa została zniszczona w czasie {wojny}. | Warsaw was destroyed during the war. | Η Βαρσοβία καταστράφηκε στη διάρκεια του πολέμου. | Feminine, unlike ο πόλεμος.
`,
  },
  {
    id: 'u36',
    level: 'B1',
    emoji: '🌱',
    title: { en: 'Environment', el: 'Περιβάλλον' },
    items: `
środowisko | environment | περιβάλλον | n | 🌍 | Musimy chronić {środowisko}. | We must protect the environment. | Πρέπει να προστατεύουμε το περιβάλλον. | -
przyroda | nature | φύση | f | 🌿 | Kocham polską {przyrodę}. | I love Polish nature. | Αγαπώ την πολωνική φύση. | -
klimat | climate | κλίμα | m | 🌡️ | {Klimat} się zmienia. | The climate is changing. | Το κλίμα αλλάζει. | From Greek κλίμα.
zanieczyszczenie | pollution | ρύπανση | n | 🏭 | {Zanieczyszczenie} powietrza to duży problem. | Air pollution is a big problem. | Η ατμοσφαιρική ρύπανση είναι μεγάλο πρόβλημα. | In winter, Polish cities have smog.
smog | smog | νέφος; αιθαλομίχλη | m | 😷 | Dzisiaj w Krakowie jest {smog}. | There's smog in Kraków today. | Σήμερα έχει νέφος στην Κρακοβία. | -
śmieci | rubbish | σκουπίδια | mpl | 🗑️ | Wynieś {śmieci}, proszę. | Take out the rubbish, please. | Βγάλε τα σκουπίδια, σε παρακαλώ. | -
segregować | to sort (rubbish) | διαχωρίζω (ανακύκλωση) | v | ♻️ | W Polsce trzeba {segregować} śmieci. | In Poland you have to sort your rubbish. | Στην Πολωνία πρέπει να διαχωρίζεις τα σκουπίδια. | Five bins: paper, glass, plastic, bio, mixed.
recykling | recycling | ανακύκλωση | m | ♻️ | {Recykling} jest bardzo ważny. | Recycling is very important. | Η ανακύκλωση είναι πολύ σημαντική. | -
plastik | plastic | πλαστικό | m | 🥤 | Mniej {plastiku}, więcej szkła. | Less plastic, more glass. | Λιγότερο πλαστικό, περισσότερο γυαλί. | From Greek πλαστικός.
oszczędzać / zaoszczędzić | to save | εξοικονομώ; αποταμιεύω | v | 💡 | {Oszczędzaj} wodę! | Save water! | Εξοικονόμησε νερό! | Also money: oszczędzać pieniądze.
marnować / zmarnować | to waste | σπαταλάω | v | 🚮 | Nie {marnuj} jedzenia. | Don't waste food. | Μη σπαταλάς φαγητό. | -
chronić / ochronić | to protect | προστατεύω | v | 🛡️ | Park {chroni} rzadkie zwierzęta. | The park protects rare animals. | Το πάρκο προστατεύει σπάνια ζώα. | -
zmiana klimatu | climate change | κλιματική αλλαγή | f | 🔥 | {Zmiana klimatu} dotyczy nas wszystkich. | Climate change affects us all. | Η κλιματική αλλαγή μας αφορά όλους. | -
susza | drought | ξηρασία | f | 🏜️ | Latem była {susza}. | There was a drought in summer. | Το καλοκαίρι είχε ξηρασία. | From suchy = dry.
powódź | flood | πλημμύρα | f | 🌊 | {Powódź} zniszczyła wiele domów. | The flood destroyed many houses. | Η πλημμύρα κατέστρεψε πολλά σπίτια. | -
pożar | fire (blaze) | πυρκαγιά | m | 🔥 | W lesie był {pożar}. | There was a fire in the forest. | Έγινε πυρκαγιά στο δάσος. | -
energia odnawialna | renewable energy | ανανεώσιμη ενέργεια | f | ☀️ | Inwestujemy w {energię odnawialną}. | We're investing in renewable energy. | Επενδύουμε στην ανανεώσιμη ενέργεια. | -
węgiel | coal | άνθρακας; κάρβουνο | m | ⛏️ | Polska wciąż używa dużo {węgla}. | Poland still uses a lot of coal. | Η Πολωνία ακόμα χρησιμοποιεί πολύ άνθρακα. | -
ekologiczny / ekologiczna / ekologiczne | ecological; organic | οικολογικός; βιολογικός | adj | 🍃 | Kupuję {ekologiczne} warzywa. | I buy organic vegetables. | Αγοράζω βιολογικά λαχανικά. | From Greek οίκος + λόγος.
gatunek | species; kind | είδος | m | 🦋 | Ten {gatunek} jest zagrożony. | This species is endangered. | Αυτό το είδος απειλείται. | -
niszczyć / zniszczyć | to destroy | καταστρέφω | v | 💣 | Ludzie {niszczą} lasy. | People are destroying forests. | Οι άνθρωποι καταστρέφουν τα δάση. | -
przyszłość | future | μέλλον | f | 🔮 | Myślmy o {przyszłości}. | Let's think about the future. | Ας σκεφτούμε το μέλλον. | Past = przeszłość.
`,
  },
  {
    id: 'u37',
    level: 'B1',
    emoji: '📈',
    title: { en: 'Career', el: 'Καριέρα' },
    items: `
kariera | career | καριέρα | f | 📈 | Robi szybką {karierę}. | She's making a fast career. | Κάνει γρήγορη καριέρα. | -
CV | CV | βιογραφικό | n | 📄 | Wyślij {CV} do tej firmy. | Send your CV to this company. | Στείλε το βιογραφικό σου σε αυτή την εταιρεία. | Pronounced "tse-fau".
rozmowa kwalifikacyjna | job interview | συνέντευξη (για δουλειά) | f | 🧑‍💼 | Jutro mam {rozmowę kwalifikacyjną}. | Tomorrow I have a job interview. | Αύριο έχω συνέντευξη για δουλειά. | -
doświadczenie | experience | εμπειρία | n | 🧭 | Mam pięć lat {doświadczenia}. | I have five years' experience. | Έχω πέντε χρόνια εμπειρία. | -
umiejętność | skill | δεξιότητα | f | 🛠️ | Jakie masz {umiejętności}? | What skills do you have? | Τι δεξιότητες έχεις; | -
stanowisko | position; post | θέση | n | 🪑 | Szukamy kogoś na to {stanowisko}. | We're looking for someone for this position. | Ψάχνουμε κάποιον για αυτή τη θέση. | -
umowa | contract; agreement | σύμβαση; συμφωνία | f | ✍️ | Podpisałam {umowę} na rok. | I signed a one-year contract. | Υπέγραψα σύμβαση για έναν χρόνο. | -
kierownik / kierowniczka | manager | διευθυντής / διευθύντρια | m | 🧑‍💼 | Rozmawiałem z {kierownikiem}. | I talked to the manager. | Μίλησα με τον διευθυντή. | -
zespół | team; band | ομάδα; συγκρότημα | m | 👥 | Pracuję w świetnym {zespole}. | I work in a great team. | Δουλεύω σε μια εξαιρετική ομάδα. | Also a music band.
projekt | project | έργο; πρότζεκτ | m | 📊 | Kończymy nowy {projekt}. | We're finishing a new project. | Τελειώνουμε ένα νέο έργο. | -
termin | deadline; date; appointment | προθεσμία; ημερομηνία | m | ⏰ | {Termin} jest w piątek. | The deadline is on Friday. | Η προθεσμία είναι την Παρασκευή. | From Latin terminus.
awans | promotion | προαγωγή | m | 🚀 | Dostałam {awans}! | I got a promotion! | Πήρα προαγωγή! | -
podwyżka | pay rise | αύξηση | f | 💹 | Poproszę szefa o {podwyżkę}. | I'll ask the boss for a pay rise. | Θα ζητήσω αύξηση από το αφεντικό. | -
zwalniać / zwolnić | to fire; to slow down | απολύω; επιβραδύνω | v | 🚪 | Firma {zwolniła} dziesięć osób. | The company fired ten people. | Η εταιρεία απέλυσε δέκα άτομα. | Also "slow down": Zwolnij! = Κόψε ταχύτητα!
rezygnować / zrezygnować | to resign; to give up | παραιτούμαι; εγκαταλείπω | v | 🏳️ | {Zrezygnował} z pracy. | He quit his job. | Παραιτήθηκε από τη δουλειά. | z + genitive.
zatrudniać / zatrudnić | to employ; to hire | προσλαμβάνω | v | 🤝 | Firma {zatrudnia} sto osób. | The company employs a hundred people. | Η εταιρεία απασχολεί εκατό άτομα. | -
zajęty / zajęta / zajęte | busy; taken | απασχολημένος; πιασμένος | adj | 📵 | Przepraszam, jestem teraz {zajęty}. | Sorry, I'm busy right now. | Συγγνώμη, είμαι απασχολημένος τώρα. | Also for seats: To miejsce jest zajęte.
odpowiedzialny / odpowiedzialna / odpowiedzialne | responsible | υπεύθυνος | adj | 🧷 | Jestem {odpowiedzialna} za marketing. | I'm responsible for marketing. | Είμαι υπεύθυνη για το μάρκετινγκ. | -
klient / klientka | client; customer | πελάτης | m | 🧑 | {Klient} nasz pan. | The customer is king. | Ο πελάτης έχει πάντα δίκιο. | Literally "the client is our lord".
praca zdalna | remote work | τηλεργασία | f | 🏠 | Mam {pracę zdalną} trzy dni w tygodniu. | I work remotely three days a week. | Κάνω τηλεργασία τρεις μέρες την εβδομάδα. | -
urlop | leave; holiday (from work) | άδεια | m | 🏝️ | Biorę {urlop} w sierpniu. | I'm taking leave in August. | Παίρνω άδεια τον Αύγουστο. | -
osiągać / osiągnąć | to achieve | πετυχαίνω | v | 🏆 | {Osiągnęła} wielki sukces. | She achieved great success. | Πέτυχε μεγάλη επιτυχία. | -
`,
  },
  {
    id: 'u38',
    level: 'B1',
    emoji: '🎓',
    title: { en: 'Education & learning', el: 'Εκπαίδευση & μάθηση' },
    items: `
wykształcenie | education (level) | μόρφωση | n | 🎓 | Ma wyższe {wykształcenie}. | She has a university education. | Έχει ανώτατη μόρφωση. | -
edukacja | education (system) | εκπαίδευση | f | 🏫 | {Edukacja} w Polsce jest bezpłatna. | Education in Poland is free. | Η εκπαίδευση στην Πολωνία είναι δωρεάν. | -
przedmiot | subject; object | μάθημα; αντικείμενο | m | 📘 | Mój ulubiony {przedmiot} to historia. | My favourite subject is history. | Το αγαπημένο μου μάθημα είναι η ιστορία. | -
ocena | mark; grade | βαθμός | f | 💯 | Dostałem dobrą {ocenę}. | I got a good mark. | Πήρα καλό βαθμό. | Polish school marks go from 1 to 6.
dyplom | diploma; degree | πτυχίο; δίπλωμα | m | 📜 | Odebrałam {dyplom} w czerwcu. | I got my diploma in June. | Πήρα το πτυχίο μου τον Ιούνιο. | From Greek δίπλωμα.
kurs | course | μάθημα; σεμινάριο | m | 🧑‍🏫 | Chodzę na {kurs} polskiego. | I go to a Polish course. | Πηγαίνω σε μαθήματα πολωνικών. | -
słownik | dictionary | λεξικό | m | 📙 | Sprawdź to w {słowniku}. | Look it up in the dictionary. | Κοίτα το στο λεξικό. | From słowo = word.
słowo | word | λέξη | n | 🔤 | Nie znam tego {słowa}. | I don't know this word. | Δεν ξέρω αυτή τη λέξη. | -
język | language; tongue | γλώσσα | m | 👅 | Polski to trudny {język}. | Polish is a difficult language. | Τα πολωνικά είναι δύσκολη γλώσσα. | Both "language" and "tongue", exactly like γλώσσα.
gramatyka | grammar | γραμματική | f | 📐 | Polska {gramatyka} ma siedem przypadków. | Polish grammar has seven cases. | Η πολωνική γραμματική έχει επτά πτώσεις. | From Greek γραμματική.
wymowa | pronunciation | προφορά | f | 👄 | Twoja {wymowa} jest bardzo dobra. | Your pronunciation is very good. | Η προφορά σου είναι πολύ καλή. | -
błąd | mistake; error | λάθος | m | ❌ | Zrobiłem {błąd}. | I made a mistake. | Έκανα λάθος. | -
poprawiać / poprawić | to correct; to improve | διορθώνω; βελτιώνω | v | ✏️ | {Popraw} mnie, jeśli się mylę. | Correct me if I'm wrong. | Διόρθωσέ με αν κάνω λάθος. | -
tłumaczyć / przetłumaczyć | to translate; to explain | μεταφράζω; εξηγώ | v | 🔁 | {Przetłumacz} to na grecki. | Translate this into Greek. | Μετάφρασέ το στα ελληνικά. | Also "explain": Wytłumacz mi = Εξήγησέ μου.
wyjaśniać / wyjaśnić | to explain | εξηγώ | v | 💡 | Możesz mi to {wyjaśnić}? | Can you explain it to me? | Μπορείς να μου το εξηγήσεις; | -
powtarzać / powtórzyć | to repeat; to revise | επαναλαμβάνω | v | 🔁 | {Powtórz}, proszę. | Repeat, please. | Επανάλαβε, σε παρακαλώ. | -
umieć | to know how to; can | ξέρω (να κάνω κάτι) | v | 🧩 | {Umiesz} pływać? | Can you swim? | Ξέρεις κολύμπι; | umiem, umiesz, umie. Skill, not permission (that's móc).
wiedza | knowledge | γνώση | f | 🧠 | {Wiedza} to potęga. | Knowledge is power. | Η γνώση είναι δύναμη. | From wiedzieć.
ćwiczenie | exercise | άσκηση | n | 🏋️ | Zrób to {ćwiczenie}. | Do this exercise. | Κάνε αυτή την άσκηση. | ć is a soft ts, close to τσι.
płynnie | fluently | με ευχέρεια; άπταιστα | adv | 🌊 | Chcę mówić {płynnie} po polsku. | I want to speak Polish fluently. | Θέλω να μιλάω πολωνικά άπταιστα. | From płynąć = to flow.
akcent | accent; stress | προφορά; τόνος | m | 🔊 | Masz lekki grecki {akcent}. | You have a slight Greek accent. | Έχεις ελαφριά ελληνική προφορά. | -
postęp | progress | πρόοδος | m | 📈 | Robisz duże {postępy}! | You're making great progress! | Κάνεις μεγάλη πρόοδο! | Usually plural: robić postępy.
`,
  },
  {
    id: 'u39',
    level: 'B1',
    emoji: '💭',
    title: { en: 'Feelings & thoughts', el: 'Συναισθήματα & σκέψεις' },
    items: `
uczucie | feeling | συναίσθημα | n | 💗 | To dziwne {uczucie}. | It's a strange feeling. | Είναι ένα παράξενο συναίσθημα. | -
myśl | thought | σκέψη | f | 💭 | Mam w głowie tyle {myśli}. | I have so many thoughts in my head. | Έχω τόσες σκέψεις στο μυαλό μου. | -
marzenie | dream (wish) | όνειρο (επιθυμία) | n | 🌠 | Moje {marzenie} to mieszkać nad morzem. | My dream is to live by the sea. | Το όνειρό μου είναι να μένω δίπλα στη θάλασσα. | A night dream is sen.
marzyć | to dream (of) | ονειρεύομαι | v | ☁️ | {Marzę} o podróży do Japonii. | I dream of a trip to Japan. | Ονειρεύομαι ένα ταξίδι στην Ιαπωνία. | marzyć o + locative.
nadzieja | hope | ελπίδα | f | 🕯️ | Nie trać {nadziei}! | Don't lose hope! | Μη χάνεις την ελπίδα σου! | -
strach | fear | φόβος | m | 😨 | Ze {strachu} nie mogłem mówić. | I couldn't speak for fear. | Από τον φόβο δεν μπορούσα να μιλήσω. | Mam stracha = I'm scared (colloquial).
radość | joy | χαρά | f | 🎉 | To wielka {radość}! | That's a great joy! | Είναι μεγάλη χαρά! | -
smutek | sadness | λύπη; θλίψη | m | 🌧️ | Czuję {smutek}. | I feel sad. | Νιώθω θλίψη. | -
złość | anger | θυμός | f | 💢 | Nie mogę opanować {złości}. | I can't control my anger. | Δεν μπορώ να ελέγξω τον θυμό μου. | -
wstyd | shame; embarrassment | ντροπή | m | 😳 | {Wstyd} mi! | I'm ashamed! | Ντρέπομαι! | Wstyd mi = "shame to me", a dative feeling, like Greek.
wstydzić się | to be ashamed; to be shy | ντρέπομαι | v | 🙈 | Nie {wstydź się}, mów! | Don't be shy, speak! | Μη ντρέπεσαι, μίλα! | -
zazdrosny / zazdrosna / zazdrosne | jealous | ζηλιάρης | adj | 😒 | Jesteś {zazdrosny}? | Are you jealous? | Ζηλεύεις; | -
samotny / samotna / samotne | lonely; single | μόνος; μοναχικός | adj | 🧍 | Czuję się {samotna}. | I feel lonely. | Νιώθω μοναξιά. | -
zaskoczony / zaskoczona / zaskoczone | surprised | έκπληκτος | adj | 😲 | Byłem bardzo {zaskoczony}. | I was very surprised. | Έμεινα πολύ έκπληκτος. | -
rozczarowany / rozczarowana / rozczarowane | disappointed | απογοητευμένος | adj | 😞 | Jestem {rozczarowana} wynikiem. | I'm disappointed with the result. | Είμαι απογοητευμένη από το αποτέλεσμα. | -
dumny / dumna / dumne | proud | περήφανος | adj | 🦚 | Jestem z ciebie {dumna}! | I'm proud of you! | Είμαι περήφανη για σένα! | dumny z + genitive.
wdzięczny / wdzięczna / wdzięczne | grateful | ευγνώμων | adj | 🙏 | Jestem ci bardzo {wdzięczny}. | I'm very grateful to you. | Σου είμαι πολύ ευγνώμων. | -
brakować | to be missing; to lack | λείπει | v | 🕳️ | {Brakuje} mi słońca. | I miss the sun. | Μου λείπει ο ήλιος. | Like Greek: the person is in the dative, the thing in the genitive.
żałować | to regret | μετανιώνω | v | 😔 | Niczego nie {żałuję}. | I don't regret anything. | Δεν μετανιώνω για τίποτα. | + genitive.
przyzwyczajać się / przyzwyczaić się | to get used to | συνηθίζω | v | 🔄 | Już {się przyzwyczaiłem} do zimna. | I've already got used to the cold. | Έχω ήδη συνηθίσει το κρύο. | do + genitive.
zależeć | to depend; to care | εξαρτάται; με νοιάζει | v | ❤️‍🩹 | To {zależy}. | It depends. | Εξαρτάται. | Zależy mi na tobie = Νοιάζομαι για σένα.
obchodzić | to concern; to care | ενδιαφέρει; νοιάζει | v | 🤷 | Nic mnie to nie {obchodzi}. | I don't care at all. | Δεν με νοιάζει καθόλου. | -
`,
  },
  {
    id: 'u40',
    level: 'B1',
    emoji: '🧘',
    title: { en: 'Health & wellbeing', el: 'Υγεία & ευεξία' },
    items: `
stres | stress | άγχος; στρες | m | 😫 | W pracy mam dużo {stresu}. | I have a lot of stress at work. | Έχω πολύ άγχος στη δουλειά. | -
sen | sleep; dream | ύπνος; όνειρο | m | 💤 | Potrzebuję więcej {snu}. | I need more sleep. | Χρειάζομαι περισσότερο ύπνο. | sen → snu: the e disappears.
ćwiczyć | to exercise; to practise | γυμνάζομαι; εξασκούμαι | v | 🏋️ | {Ćwiczę} trzy razy w tygodniu. | I exercise three times a week. | Γυμνάζομαι τρεις φορές την εβδομάδα. | -
siłownia | gym | γυμναστήριο | f | 💪 | Chodzę na {siłownię}. | I go to the gym. | Πηγαίνω στο γυμναστήριο. | From siła = strength.
waga | weight; scales | βάρος; ζυγαριά | f | ⚖️ | Jaka jest {waga} bagażu? | What's the weight of the luggage? | Πόσο ζυγίζουν οι αποσκευές; | -
schudnąć | to lose weight | αδυνατίζω | v | 📉 | Chcę {schudnąć} pięć kilo. | I want to lose five kilos. | Θέλω να χάσω πέντε κιλά. | Opposite: przytyć.
przytyć | to put on weight | παχαίνω | v | 📈 | Na święta zawsze {przytyję}. | I always put on weight at Christmas. | Στις γιορτές πάντα παχαίνω. | -
zdrowo | healthily | υγιεινά | adv | 🥦 | Staram się jeść {zdrowo}. | I try to eat healthily. | Προσπαθώ να τρώω υγιεινά. | -
starać się / postarać się | to try (hard) | προσπαθώ | v | 💪 | {Staram się} spać osiem godzin. | I try to sleep eight hours. | Προσπαθώ να κοιμάμαι οκτώ ώρες. | -
palić | to smoke; to burn | καπνίζω; καίω | v | 🚬 | Tu nie wolno {palić}. | You can't smoke here. | Απαγορεύεται το κάπνισμα εδώ. | Nie palić! = No smoking.
rzucać / rzucić | to throw; to quit | πετάω; κόβω (μια συνήθεια) | v | 🗑️ | {Rzuciłam} palenie rok temu. | I quit smoking a year ago. | Έκοψα το κάπνισμα πριν από έναν χρόνο. | -
nawyk | habit | συνήθεια | m | 🔁 | To zły {nawyk}. | It's a bad habit. | Είναι κακή συνήθεια. | -
równowaga | balance | ισορροπία | f | ⚖️ | Szukam {równowagi} między pracą a życiem. | I'm looking for balance between work and life. | Ψάχνω ισορροπία ανάμεσα στη δουλειά και τη ζωή. | -
odporność | immunity | ανοσία | f | 🛡️ | Witamina C wzmacnia {odporność}. | Vitamin C boosts immunity. | Η βιταμίνη C ενισχύει την ανοσία. | -
witamina | vitamin | βιταμίνη | f | 🍊 | Brakuje mi {witaminy} D. | I'm short of vitamin D. | Μου λείπει βιταμίνη D. | In a Polish winter, almost everyone is.
masaż | massage | μασάζ | m | 💆 | Potrzebuję {masażu}. | I need a massage. | Χρειάζομαι ένα μασάζ. | -
relaks | relaxation | χαλάρωση | m | 🛀 | Sobota to czas na {relaks}. | Saturday is time for relaxation. | Το Σάββατο είναι ώρα για χαλάρωση. | -
oddychać | to breathe | αναπνέω | v | 🌬️ | {Oddychaj} głęboko. | Breathe deeply. | Ανάπνευσε βαθιά. | -
zmęczenie | tiredness | κούραση | n | 😴 | Czuję wielkie {zmęczenie}. | I feel very tired. | Νιώθω μεγάλη κούραση. | -
psychiczny / psychiczna / psychiczne | mental | ψυχικός | adj | 🧠 | Zdrowie {psychiczne} jest bardzo ważne. | Mental health is very important. | Η ψυχική υγεία είναι πολύ σημαντική. | From ψυχή.
sauna | sauna | σάουνα | f | 🧖 | Po basenie idę do {sauny}. | After the pool I go to the sauna. | Μετά την πισίνα πάω στη σάουνα. | -
wysiłek | effort | προσπάθεια | m | 🥵 | To wymaga {wysiłku}. | It takes effort. | Θέλει προσπάθεια. | -
`,
  },
  {
    id: 'u41',
    level: 'B1',
    emoji: '🛎️',
    title: { en: 'Travelling: services', el: 'Ταξίδια: υπηρεσίες' },
    items: `
recepcja | reception | ρεσεψιόν; υποδοχή | f | 🛎️ | Klucz jest w {recepcji}. | The key is at reception. | Το κλειδί είναι στη ρεσεψιόν. | -
nocleg | accommodation; a place to stay | διαμονή; κατάλυμα | m | 🛏️ | Szukamy {noclegu} na dwie noce. | We're looking for a place to stay for two nights. | Ψάχνουμε κατάλυμα για δύο νύχτες. | -
pokój dwuosobowy | double room | δίκλινο δωμάτιο | m | 🛏️ | Poproszę {pokój dwuosobowy}. | A double room, please. | Ένα δίκλινο δωμάτιο, παρακαλώ. | Single: jednoosobowy.
zameldować się | to check in | κάνω check-in | v | 🧾 | Chciałbym się {zameldować}. | I'd like to check in. | Θα ήθελα να κάνω check-in. | Check out: wymeldować się.
bagaż | luggage | αποσκευές | m | 🧳 | Gdzie mogę zostawić {bagaż}? | Where can I leave my luggage? | Πού μπορώ να αφήσω τις αποσκευές μου; | Singular in Polish.
odlot / przylot | departure / arrival (flight) | αναχώρηση / άφιξη (πτήσης) | m | 🛫 | {Odlot} jest o szóstej rano. | The flight leaves at six in the morning. | Η πτήση φεύγει στις έξι το πρωί. | -
peron | platform | αποβάθρα | m | 🚉 | Pociąg odjeżdża z {peronu} trzeciego. | The train leaves from platform three. | Το τρένο φεύγει από την αποβάθρα τρία. | Platform = peron, track = tor.
opóźnienie | delay | καθυστέρηση | n | ⏱️ | Lot ma godzinę {opóźnienia}. | The flight is an hour late. | Η πτήση έχει μία ώρα καθυστέρηση. | -
przesiadka | change (of train, plane) | αλλαγή; ανταπόκριση | f | 🔄 | Mam {przesiadkę} w Warszawie. | I change in Warsaw. | Αλλάζω στη Βαρσοβία. | -
kantor | exchange office | ανταλλακτήριο συναλλάγματος | m | 💱 | Wymienię euro w {kantorze}. | I'll change euros at the exchange office. | Θα αλλάξω ευρώ στο ανταλλακτήριο. | -
wymieniać / wymienić | to exchange; to change | ανταλλάσσω; αλλάζω | v | 💶 | Chcę {wymienić} pieniądze. | I want to change money. | Θέλω να αλλάξω χρήματα. | -
wypożyczać / wypożyczyć | to rent; to borrow (from a library) | νοικιάζω; δανείζομαι | v | 🚙 | {Wypożyczymy} samochód na lotnisku. | We'll rent a car at the airport. | Θα νοικιάσουμε αυτοκίνητο στο αεροδρόμιο. | -
informacja turystyczna | tourist information | τουριστικές πληροφορίες | f | ℹ️ | Zapytaj w {informacji turystycznej}. | Ask at tourist information. | Ρώτα στο γραφείο τουριστικών πληροφοριών. | -
przewodnik | guide; guidebook | ξεναγός; ταξιδιωτικός οδηγός | m | 🧭 | {Przewodnik} opowiadał o historii zamku. | The guide talked about the castle's history. | Ο ξεναγός μιλούσε για την ιστορία του κάστρου. | -
wycieczka | trip; excursion | εκδρομή | f | 🚌 | Jutro jedziemy na {wycieczkę}. | Tomorrow we're going on a trip. | Αύριο πάμε εκδρομή. | -
zgubić | to lose | χάνω | v | 😱 | {Zgubiłam} portfel! | I've lost my wallet! | Έχασα το πορτοφόλι μου! | -
portfel | wallet | πορτοφόλι | m | 👛 | Mój {portfel} został w hotelu. | My wallet stayed at the hotel. | Το πορτοφόλι μου έμεινε στο ξενοδοχείο. | -
kradzież | theft | κλοπή | f | 🦹 | Chcę zgłosić {kradzież}. | I want to report a theft. | Θέλω να δηλώσω μια κλοπή. | -
zgłaszać / zgłosić | to report | δηλώνω; αναφέρω | v | 📣 | Musisz to {zgłosić} na policji. | You have to report it to the police. | Πρέπει να το δηλώσεις στην αστυνομία. | -
reklamacja | complaint (about a product) | παράπονο; επιστροφή | f | 📦 | Chcę złożyć {reklamację}. | I want to make a complaint. | Θέλω να κάνω ένα παράπονο. | A false friend: not an advert!
obsługa | service; staff | εξυπηρέτηση; προσωπικό | f | 🧑‍🍳 | {Obsługa} była bardzo miła. | The staff were very friendly. | Το προσωπικό ήταν πολύ ευγενικό. | -
napiwek | tip | φιλοδώρημα; πουρμπουάρ | m | 💰 | Zostawiłem {napiwek} kelnerce. | I left the waitress a tip. | Άφησα φιλοδώρημα στη σερβιτόρα. | About 10% in restaurants.
`,
  },
  {
    id: 'u42',
    level: 'B1',
    emoji: '🎼',
    title: { en: 'Culture & the arts', el: 'Πολιτισμός & τέχνες' },
    items: `
kultura | culture | πολιτισμός; κουλτούρα | f | 🏛️ | Interesuję się polską {kulturą}. | I'm interested in Polish culture. | Με ενδιαφέρει ο πολωνικός πολιτισμός. | -
sztuka | art; play; piece | τέχνη; έργο | f | 🎨 | Lubię nowoczesną {sztukę}. | I like modern art. | Μου αρέσει η σύγχρονη τέχνη. | Also "a play": sztuka teatralna. And "one piece": dwie sztuki.
obraz | painting; picture | πίνακας; εικόνα | m | 🖼️ | Ten {obraz} jest bardzo stary. | This painting is very old. | Αυτός ο πίνακας είναι πολύ παλιός. | -
malarz / malarka | painter | ζωγράφος | m | 👩‍🎨 | Matejko to słynny polski {malarz}. | Matejko is a famous Polish painter. | Ο Ματέικο είναι διάσημος Πολωνός ζωγράφος. | -
wystawa | exhibition | έκθεση | f | 🖼️ | Idziemy na {wystawę} do muzeum. | We're going to an exhibition at the museum. | Πάμε σε μια έκθεση στο μουσείο. | -
poezja | poetry | ποίηση | f | 📜 | Szymborska pisała piękną {poezję}. | Szymborska wrote beautiful poetry. | Η Σιμπόρσκα έγραφε υπέροχη ποίηση. | From Greek ποίησις.
wiersz | poem | ποίημα | m | ✒️ | Znasz ten {wiersz}? | Do you know this poem? | Ξέρεις αυτό το ποίημα; | -
powieść | novel | μυθιστόρημα | f | 📚 | Czytam polską {powieść}. | I'm reading a Polish novel. | Διαβάζω ένα πολωνικό μυθιστόρημα. | -
autor / autorka | author | συγγραφέας | m | 🖋️ | Kto jest {autorem} tej książki? | Who is the author of this book? | Ποιος είναι ο συγγραφέας αυτού του βιβλίου; | -
opera | opera | όπερα | f | 🎭 | Byliśmy w {operze}. | We were at the opera. | Ήμασταν στην όπερα. | -
scena | stage; scene | σκηνή | f | 🎬 | Aktorzy wchodzą na {scenę}. | The actors come on stage. | Οι ηθοποιοί βγαίνουν στη σκηνή. | From Greek σκηνή.
przedstawienie | performance; show | παράσταση | n | 🎟️ | {Przedstawienie} zaczyna się o siódmej. | The performance starts at seven. | Η παράσταση αρχίζει στις επτά. | -
widz | spectator; viewer | θεατής | m | 👀 | {Widzowie} bili brawo. | The audience applauded. | Οι θεατές χειροκρότησαν. | From widzieć = to see.
kompozytor | composer | συνθέτης | m | 🎹 | Chopin to najsłynniejszy polski {kompozytor}. | Chopin is the most famous Polish composer. | Ο Σοπέν είναι ο πιο διάσημος Πολωνός συνθέτης. | -
piosenka | song | τραγούδι | f | 🎶 | To moja ulubiona {piosenka}. | That's my favourite song. | Είναι το αγαπημένο μου τραγούδι. | -
rzeźba | sculpture | γλυπτό | f | 🗿 | W parku stoi piękna {rzeźba}. | There's a beautiful sculpture in the park. | Στο πάρκο υπάρχει ένα όμορφο γλυπτό. | -
tradycja | tradition | παράδοση | f | 🏺 | To stara polska {tradycja}. | It's an old Polish tradition. | Είναι μια παλιά πολωνική παράδοση. | -
zwyczaj | custom | έθιμο; συνήθεια | m | 🕯️ | W Polsce jest taki {zwyczaj}. | There's such a custom in Poland. | Στην Πολωνία υπάρχει τέτοιο έθιμο. | -
znany / znana / znane | well-known; famous | γνωστός; διάσημος | adj | 🌟 | To bardzo {znany} aktor. | He's a very well-known actor. | Είναι πολύ γνωστός ηθοποιός. | From znać.
klasyczny / klasyczna / klasyczne | classical | κλασικός | adj | 🎻 | Słucham muzyki {klasycznej}. | I listen to classical music. | Ακούω κλασική μουσική. | -
zamek | castle; lock; zip | κάστρο; κλειδαριά; φερμουάρ | m | 🏰 | Zwiedzamy {zamek} na Wawelu. | We're visiting Wawel Castle. | Επισκεπτόμαστε το κάστρο του Βάβελ. | Three meanings: castle, lock, zip!
legenda | legend | θρύλος; μύθος | f | 🐉 | Znasz {legendę} o smoku wawelskim? | Do you know the legend of the Wawel dragon? | Ξέρεις τον θρύλο του δράκου του Βάβελ; | -
`,
  },
  {
    id: 'u43',
    level: 'B1',
    emoji: '💳',
    title: { en: 'Money & consumption', el: 'Χρήματα & κατανάλωση' },
    items: `
bankomat | cash machine; ATM | ΑΤΜ | m | 🏧 | Gdzie jest najbliższy {bankomat}? | Where's the nearest cash machine? | Πού είναι το πλησιέστερο ΑΤΜ; | -
przelew | bank transfer | έμβασμα; μεταφορά | m | 💸 | Zrobię ci {przelew}. | I'll send you a transfer. | Θα σου κάνω έμβασμα. | -
wydawać / wydać | to spend; to publish | ξοδεύω; εκδίδω | v | 🛍️ | Za dużo {wydaję} na ubrania. | I spend too much on clothes. | Ξοδεύω πολλά σε ρούχα. | Also "publish": wydać książkę.
pożyczać / pożyczyć | to lend; to borrow | δανείζω; δανείζομαι | v | 🤝 | Możesz mi {pożyczyć} sto złotych? | Can you lend me a hundred zlotys? | Μπορείς να μου δανείσεις εκατό ζλότι; | One word for both lend and borrow.
dług | debt | χρέος | m | 📉 | Mam {dług} u brata. | I owe my brother money. | Χρωστάω λεφτά στον αδερφό μου. | -
kredyt | loan; mortgage | δάνειο | m | 🏠 | Wzięliśmy {kredyt} na mieszkanie. | We took out a mortgage for the flat. | Πήραμε δάνειο για το διαμέρισμα. | -
oszczędności | savings | αποταμιεύσεις | fpl | 🐷 | Wydałem wszystkie {oszczędności}. | I spent all my savings. | Ξόδεψα όλες μου τις οικονομίες. | -
podatek | tax | φόρος | m | 🧾 | Płacimy wysokie {podatki}. | We pay high taxes. | Πληρώνουμε υψηλούς φόρους. | -
rachunki | bills | λογαριασμοί | mpl | 📨 | Muszę zapłacić {rachunki}. | I have to pay the bills. | Πρέπει να πληρώσω τους λογαριασμούς. | -
budżet | budget | προϋπολογισμός | m | 📊 | Mamy ograniczony {budżet}. | We have a limited budget. | Έχουμε περιορισμένο προϋπολογισμό. | -
inflacja | inflation | πληθωρισμός | f | 🎈 | {Inflacja} jest wysoka. | Inflation is high. | Ο πληθωρισμός είναι υψηλός. | -
zniżka / rabat | discount | έκπτωση | f | 🏷️ | Studenci mają {zniżkę}. | Students get a discount. | Οι φοιτητές έχουν έκπτωση. | -
wyprzedaż | sale | εκπτώσεις | f | 🛍️ | W styczniu są {wyprzedaże}. | In January there are sales. | Τον Ιανουάριο έχει εκπτώσεις. | -
okazja | bargain; occasion; opportunity | ευκαιρία | f | 🎯 | To prawdziwa {okazja}! | That's a real bargain! | Είναι πραγματική ευκαιρία! | Also "occasion": z okazji urodzin.
zwrot | refund; return | επιστροφή χρημάτων | m | ↩️ | Czy mogę dostać {zwrot} pieniędzy? | Can I get a refund? | Μπορώ να πάρω πίσω τα χρήματά μου; | -
gwarancja | guarantee | εγγύηση | f | 📃 | Telefon ma dwa lata {gwarancji}. | The phone has a two-year guarantee. | Το τηλέφωνο έχει δύο χρόνια εγγύηση. | -
jakość | quality | ποιότητα | f | 🌟 | Ta kurtka jest dobrej {jakości}. | This jacket is good quality. | Αυτό το μπουφάν είναι καλής ποιότητας. | -
markowy / markowa / markowe | branded; designer | επώνυμος | adj | 👟 | Nie kupuję {markowych} ubrań. | I don't buy designer clothes. | Δεν αγοράζω επώνυμα ρούχα. | -
zamówienie | order | παραγγελία | n | 📦 | Moje {zamówienie} jeszcze nie przyszło. | My order hasn't arrived yet. | Η παραγγελία μου δεν έχει έρθει ακόμα. | -
dostawa | delivery | παράδοση; αποστολή | f | 🚚 | {Dostawa} jest darmowa. | Delivery is free. | Η αποστολή είναι δωρεάν. | -
stać kogoś (na coś) | to be able to afford | έχω την οικονομική δυνατότητα | phr | 💎 | Nie {stać mnie} na nowy samochód. | I can't afford a new car. | Δεν μπορώ να αγοράσω καινούργιο αυτοκίνητο. | Literally "it doesn't stand me for…". Stać mnie = I can afford.
bogaty / bogata / bogate | rich | πλούσιος | adj | 🤑 | On jest bardzo {bogaty}. | He's very rich. | Είναι πολύ πλούσιος. | From Bóg (God): blessed with goods.
`,
  },
  {
    id: 'u44',
    level: 'B1',
    emoji: '🔗',
    title: { en: 'Linking words', el: 'Συνδετικές λέξεις' },
    items: `
dlatego | that's why; so | γι' αυτό | adv | ➡️ | Padało, {dlatego} zostałem w domu. | It was raining, so I stayed at home. | Έβρεχε, γι' αυτό έμεινα σπίτι. | -
ponieważ | because; since | επειδή | conj | 🔍 | Nie przyszedł, {ponieważ} był chory. | He didn't come because he was ill. | Δεν ήρθε επειδή ήταν άρρωστος. | More formal than bo.
więc | so; therefore | άρα; λοιπόν | conj | ∴ | Jestem zmęczony, {więc} idę spać. | I'm tired, so I'm going to bed. | Είμαι κουρασμένος, οπότε πάω για ύπνο. | -
chociaż / choć | although | αν και; παρόλο που | conj | 🌗 | {Chociaż} pada, idziemy na spacer. | Although it's raining, we're going for a walk. | Αν και βρέχει, πάμε βόλτα. | -
mimo że | even though | παρόλο που | conj | 💪 | Przyszedł, {mimo że} był chory. | He came even though he was ill. | Ήρθε παρόλο που ήταν άρρωστος. | -
jeśli / jeżeli | if | αν | conj | ❓ | {Jeśli} chcesz, pójdziemy razem. | If you want, we'll go together. | Αν θέλεις, θα πάμε μαζί. | For real conditions. Unreal ones: gdyby.
gdyby | if (unreal) | αν (υποθετικό) | conj | 🌈 | {Gdybym} miał czas, pojechałbym. | If I had time, I'd go. | Αν είχα χρόνο, θα πήγαινα. | Takes the personal ending: gdybym, gdybyś, gdyby.
żeby | so that; in order to | για να; να | conj | 🎯 | Uczę się, {żeby} zdać egzamin. | I'm studying to pass the exam. | Διαβάζω για να περάσω τις εξετάσεις. | Like Greek για να.
aby | in order to (formal) | ώστε να | conj | 🎯 | Przyjechałem, {aby} ci pomóc. | I came to help you. | Ήρθα για να σε βοηθήσω. | -
zanim | before | πριν | conj | ⏪ | Zadzwoń, {zanim} przyjdziesz. | Call before you come. | Πάρε τηλέφωνο πριν έρθεις. | -
gdy / kiedy | when | όταν | conj | 🕐 | {Gdy} byłem mały, mieszkałem na wsi. | When I was little, I lived in the country. | Όταν ήμουν μικρός, έμενα στο χωριό. | -
dopóki | as long as; until | όσο; μέχρι να | conj | ⏳ | Zostań, {dopóki} nie przestanie padać. | Stay until it stops raining. | Μείνε μέχρι να σταματήσει να βρέχει. | -
oprócz | apart from; besides | εκτός από | prep | ➕ | {Oprócz} polskiego znam angielski. | Apart from Polish I know English. | Εκτός από πολωνικά ξέρω αγγλικά. | + genitive.
zamiast | instead of | αντί για | prep | 🔁 | Piję herbatę {zamiast} kawy. | I drink tea instead of coffee. | Πίνω τσάι αντί για καφέ. | + genitive.
na przykład | for example | για παράδειγμα | phr | 📝 | Lubię owoce, {na przykład} jabłka. | I like fruit, for example apples. | Μου αρέσουν τα φρούτα, για παράδειγμα τα μήλα. | Short: np.
czyli | that is; i.e. | δηλαδή | conj | 🟰 | Przyjdę jutro, {czyli} w sobotę. | I'll come tomorrow, that is on Saturday. | Θα έρθω αύριο, δηλαδή το Σάββατο. | -
poza tym | besides; moreover | εκτός αυτού; επιπλέον | phr | ➕ | Jest tanio, a {poza tym} blisko. | It's cheap, and besides, it's close. | Είναι φθηνό και επιπλέον κοντά. | -
natomiast | whereas; however | ενώ; αντιθέτως | conj | ↔️ | Ja lubię morze, {natomiast} on góry. | I like the sea, whereas he likes the mountains. | Εμένα μου αρέσει η θάλασσα, ενώ σε αυτόν τα βουνά. | -
najpierw | first | πρώτα | adv | 1️⃣ | {Najpierw} śniadanie, potem praca. | First breakfast, then work. | Πρώτα πρωινό, μετά δουλειά. | -
w końcu | in the end | στο τέλος | phr | 🔚 | {W końcu} wszystko się udało. | In the end everything worked out. | Στο τέλος όλα πήγαν καλά. | -
ani… ani | neither… nor | ούτε… ούτε | conj | 🚫 | Nie piję {ani} kawy, ani herbaty. | I drink neither coffee nor tea. | Δεν πίνω ούτε καφέ ούτε τσάι. | Plus nie before the verb, as in Greek.
nawet | even | ακόμα και | adv | ‼️ | {Nawet} dzieci to wiedzą. | Even children know that. | Ακόμα και τα παιδιά το ξέρουν. | -
`,
  },
  {
    id: 'u45',
    level: 'B1',
    emoji: '🧠',
    title: { en: 'Ideas & abstract words', el: 'Ιδέες & αφηρημένες λέξεις' },
    items: `
pomysł | idea | ιδέα | m | 💡 | Mam świetny {pomysł}! | I have a great idea! | Έχω μια φοβερή ιδέα! | The everyday word for idea.
sens | sense; meaning | νόημα | m | 🧭 | To nie ma {sensu}. | That makes no sense. | Δεν έχει νόημα. | -
znaczenie | meaning; importance | σημασία | n | 📖 | To nie ma {znaczenia}. | It doesn't matter. | Δεν έχει σημασία. | -
przyczyna | cause; reason | αιτία | f | 🔎 | Jaka jest {przyczyna} problemu? | What's the cause of the problem? | Ποια είναι η αιτία του προβλήματος; | -
skutek | effect; result | συνέπεια; αποτέλεσμα | m | 🎯 | To ma poważne {skutki}. | It has serious effects. | Έχει σοβαρές συνέπειες. | -
wynik | result; score | αποτέλεσμα | m | 📊 | Jaki jest {wynik} meczu? | What's the score of the match? | Ποιο είναι το σκορ του αγώνα; | -
możliwość | possibility | δυνατότητα; πιθανότητα | f | 🚪 | Nie ma innej {możliwości}. | There's no other possibility. | Δεν υπάρχει άλλη δυνατότητα. | -
szansa | chance | ευκαιρία; πιθανότητα | f | 🎲 | Daj mi jeszcze jedną {szansę}. | Give me one more chance. | Δώσε μου άλλη μία ευκαιρία. | -
cel | aim; goal; target | στόχος; σκοπός | m | 🎯 | Moim {celem} jest mówić płynnie. | My goal is to speak fluently. | Ο στόχος μου είναι να μιλάω άπταιστα. | -
wolność | freedom | ελευθερία | f | 🕊️ | {Wolność} jest najważniejsza. | Freedom is the most important thing. | Η ελευθερία είναι το πιο σημαντικό. | -
sprawiedliwość | justice | δικαιοσύνη | f | ⚖️ | Walczyć o {sprawiedliwość}. | To fight for justice. | Να αγωνίζεσαι για τη δικαιοσύνη. | -
zaufanie | trust | εμπιστοσύνη | n | 🤝 | Straciłem do niego {zaufanie}. | I lost my trust in him. | Έχασα την εμπιστοσύνη μου σε αυτόν. | -
odpowiedzialność | responsibility | ευθύνη | f | 🧷 | To duża {odpowiedzialność}. | It's a big responsibility. | Είναι μεγάλη ευθύνη. | -
sukces | success | επιτυχία | m | 🏆 | Gratuluję {sukcesu}! | Congratulations on your success! | Συγχαρητήρια για την επιτυχία σου! | -
porażka | failure; defeat | αποτυχία; ήττα | f | 📉 | Każda {porażka} czegoś uczy. | Every failure teaches you something. | Κάθε αποτυχία κάτι σου διδάσκει. | -
rozwiązanie | solution | λύση | n | 🔑 | Szukamy {rozwiązania}. | We're looking for a solution. | Ψάχνουμε λύση. | -
różnica | difference | διαφορά | f | ↔️ | Jaka jest {różnica}? | What's the difference? | Ποια είναι η διαφορά; | -
podobny / podobna / podobne | similar | παρόμοιος; όμοιος | adj | 👯 | Polski i czeski są {podobne}. | Polish and Czech are similar. | Τα πολωνικά και τα τσέχικα μοιάζουν. | podobny do + genitive.
prawdziwy / prawdziwa / prawdziwe | real; true | αληθινός; πραγματικός | adj | 💎 | To {prawdziwa} historia. | It's a true story. | Είναι αληθινή ιστορία. | From prawda.
możliwy / możliwa / możliwe | possible | δυνατός; πιθανός | adj | ✅ | To {możliwe}. | That's possible. | Είναι πιθανό. | -
konieczny / konieczna / konieczne | necessary | απαραίτητος | adj | ❗ | Czy to naprawdę {konieczne}? | Is it really necessary? | Είναι πραγματικά απαραίτητο; | -
wspólny / wspólna / wspólne | common; shared | κοινός | adj | 🔗 | Mamy {wspólnych} znajomych. | We have friends in common. | Έχουμε κοινούς γνωστούς. | -
`,
  },
  {
    id: 'u46',
    level: 'B1',
    emoji: '📨',
    title: { en: 'Phone, letters & forms', el: 'Τηλέφωνο, γράμματα & έντυπα' },
    items: `
słuchawka | (phone) receiver; earphone | ακουστικό | f | 🎧 | Odłożył {słuchawkę} bez słowa. | He hung up without a word. | Έκλεισε το τηλέφωνο χωρίς λέξη. | Literally "the listener". Earphones: słuchawki.
halo | hello (on the phone) | εμπρός; λέγετε | int | 📞 | {Halo}? Kto mówi? | Hello? Who's speaking? | Εμπρός; Ποιος είναι; | -
połączenie | connection; call | σύνδεση; κλήση | n | 📶 | Mamy złe {połączenie}. | We have a bad connection. | Έχουμε κακή σύνδεση. | -
oddzwaniać / oddzwonić | to call back | ξαναπαίρνω (τηλέφωνο) | v | 🔁 | {Oddzwonię} za godzinę. | I'll call back in an hour. | Θα σε ξαναπάρω σε μία ώρα. | od- = back.
poczta głosowa | voicemail | τηλεφωνητής | f | 📼 | Zostaw wiadomość na {poczcie głosowej}. | Leave a message on voicemail. | Άφησε μήνυμα στον τηλεφωνητή. | -
list | letter | γράμμα; επιστολή | m | ✉️ | Dostałem {list} z urzędu. | I got a letter from the office. | Πήρα ένα γράμμα από την υπηρεσία. | Also "leaf" in old Polish: listopad = November (falling leaves).
adres | address | διεύθυνση | m | 🏠 | Podaj mi swój {adres}. | Give me your address. | Δώσε μου τη διεύθυνσή σου. | -
koperta | envelope | φάκελος | f | ✉️ | Włóż list do {koperty}. | Put the letter in the envelope. | Βάλε το γράμμα στον φάκελο. | -
paczka | parcel; packet | δέμα; πακέτο | f | 📦 | Odebrałem {paczkę} z paczkomatu. | I picked up the parcel from the parcel locker. | Παρέλαβα το δέμα από το αυτόματο θυρίδων. | Paczkomaty (parcel lockers) are everywhere in Poland.
formularz | form | έντυπο; φόρμα | m | 📋 | Proszę wypełnić ten {formularz}. | Please fill in this form. | Συμπληρώστε αυτό το έντυπο, παρακαλώ. | -
wypełniać / wypełnić | to fill in | συμπληρώνω | v | 🖊️ | {Wypełnij} wniosek online. | Fill in the application online. | Συμπλήρωσε την αίτηση ηλεκτρονικά. | -
podpis | signature | υπογραφή | m | ✍️ | Tu proszę o {podpis}. | Your signature here, please. | Εδώ την υπογραφή σας, παρακαλώ. | -
podpisywać / podpisać | to sign | υπογράφω | v | ✍️ | {Podpisz} tutaj. | Sign here. | Υπόγραψε εδώ. | -
urząd | (public) office | δημόσια υπηρεσία | m | 🏢 | Muszę iść do {urzędu}. | I have to go to the office. | Πρέπει να πάω στην υπηρεσία. | Polish bureaucracy, like Greek, needs patience.
dokument | document | έγγραφο | m | 📄 | Proszę pokazać {dokument}. | Please show an ID document. | Δείξτε ένα έγγραφο, παρακαλώ. | -
dowód osobisty | ID card | ταυτότητα | m | 🪪 | Zgubiłam {dowód osobisty}. | I lost my ID card. | Έχασα την ταυτότητά μου. | Usually just dowód.
nazwisko | surname | επώνυμο | n | 🔤 | Jak ma pan na {nazwisko}? | What's your surname? | Ποιο είναι το επώνυμό σας; | -
data urodzenia | date of birth | ημερομηνία γέννησης | f | 🎂 | Proszę podać {datę urodzenia}. | Please give your date of birth. | Δώστε την ημερομηνία γέννησής σας. | -
wniosek | application; conclusion | αίτηση; συμπέρασμα | m | 📑 | Złożyłem {wniosek} o wizę. | I applied for a visa. | Έκανα αίτηση για βίζα. | -
szanowny / szanowna | dear (formal) | αξιότιμος | adj | 🎩 | {Szanowni} Państwo, | Dear Sir or Madam, | Αξιότιμοι κύριοι, | The standard opening of a formal letter.
z poważaniem | yours sincerely | με εκτίμηση | phr | 🖋️ | {Z poważaniem}, Anna Nowak | Yours sincerely, Anna Nowak | Με εκτίμηση, Άννα Νόβακ | -
pozdrawiam | best regards | χαιρετισμούς | phr | 👋 | {Pozdrawiam} serdecznie, Ola | Warm regards, Ola | Θερμούς χαιρετισμούς, Όλα | Literally "I greet". The usual e-mail ending.
`,
  },
  {
    id: 'u47',
    level: 'B1',
    emoji: '🗯️',
    title: { en: 'Everyday expressions', el: 'Καθημερινές εκφράσεις' },
    items: `
nie ma sprawy | no problem; no worries | κανένα πρόβλημα | phr | 😎 | Pomożesz? {Nie ma sprawy}! | Will you help? No worries! | Θα βοηθήσεις; Κανένα πρόβλημα! | -
daj spokój | come on; give it a rest | έλα τώρα; άσ' το | phr | 🙄 | {Daj spokój}, to nic takiego. | Come on, it's nothing. | Έλα τώρα, δεν είναι τίποτα. | -
no to co? | so what? | και τι έγινε | phr | 🤷 | Pada? {No to co}? Idziemy! | It's raining? So what? Let's go! | Βρέχει; Και τι έγινε; Πάμε! | -
to zależy | it depends | εξαρτάται | phr | ⚖️ | Przyjdziesz? {To zależy}. | Will you come? It depends. | Θα έρθεις; Εξαρτάται. | -
nie da się | it can't be done | δεν γίνεται | phr | 🚫 | Tego {nie da się} zrobić. | That can't be done. | Αυτό δεν γίνεται. | Opposite: da się = it can be done.
mam dość | I've had enough | βαρέθηκα; μου έφτασε | phr | 😤 | {Mam dość} tej pogody! | I've had enough of this weather! | Βαρέθηκα αυτόν τον καιρό! | + genitive.
nie mam pojęcia | I have no idea | δεν έχω ιδέα | phr | 🤷 | {Nie mam pojęcia}, gdzie on jest. | I have no idea where he is. | Δεν έχω ιδέα πού είναι. | -
trzymaj się | take care | να προσέχεις; γεια | phr | 🫂 | Pa, {trzymaj się}! | Bye, take care! | Γεια, να προσέχεις! | Literally "hold on to yourself".
jak leci? | how's it going? | πώς πάει | phr | ✈️ | Cześć! {Jak leci}? | Hi! How's it going? | Γεια! Πώς πάει; | Literally "how does it fly?"
nie przesadzaj | don't exaggerate | μην υπερβάλλεις | phr | 🙃 | {Nie przesadzaj}, nie jest tak źle. | Don't exaggerate, it's not that bad. | Μην υπερβάλλεις, δεν είναι τόσο άσχημα. | -
mieć szczęście | to be lucky | είμαι τυχερός | phr | 🍀 | {Miałem szczęście}! | I was lucky! | Ήμουν τυχερός! | Literally "to have happiness".
w ogóle | at all; in general | καθόλου; γενικά | phr | 🌐 | Nie rozumiem tego {w ogóle}. | I don't understand it at all. | Δεν το καταλαβαίνω καθόλου. | -
przy okazji | by the way | παρεμπιπτόντως; με την ευκαιρία | phr | 💬 | {Przy okazji}, dzwoniła mama. | By the way, mum called. | Παρεμπιπτόντως, πήρε η μαμά. | -
tak czy inaczej | anyway; one way or another | έτσι κι αλλιώς | phr | 🔀 | {Tak czy inaczej}, musimy iść. | Anyway, we have to go. | Έτσι κι αλλιώς, πρέπει να φύγουμε. | -
bez sensu | pointless | χωρίς νόημα | phr | 🙅 | To jest {bez sensu}! | It's pointless! | Είναι χωρίς νόημα! | -
nic dziwnego | no wonder | δεν είναι περίεργο | phr | 😏 | {Nic dziwnego}, że jesteś zmęczony. | No wonder you're tired. | Δεν είναι περίεργο που είσαι κουρασμένος. | -
co ty powiesz! | you don't say! | μη μου πεις | phr | 😲 | {Co ty powiesz}! Naprawdę? | You don't say! Really? | Μη μου πεις! Αλήθεια; | -
nie ma mowy | no way | με τίποτα; ούτε να το σκέφτεσαι | phr | ⛔ | Pożyczyć ci samochód? {Nie ma mowy}! | Lend you the car? No way! | Να σου δανείσω το αυτοκίνητο; Με τίποτα! | -
trudno | oh well; too bad | τι να κάνουμε | int | 😮‍💨 | {Trudno}, spróbujemy jutro. | Oh well, we'll try tomorrow. | Τι να κάνουμε, θα προσπαθήσουμε αύριο. | Literally "it's hard". Polish stoicism in one word.
jakoś to będzie | it'll work out somehow | κάπως θα γίνει | phr | 🤞 | Nie martw się, {jakoś to będzie}. | Don't worry, it'll work out somehow. | Μην ανησυχείς, κάπως θα γίνει. | The unofficial Polish motto.
krok po kroku | step by step | βήμα βήμα; σιγά σιγά | phr | 👣 | Uczę się polskiego {krok po kroku}. | I'm learning Polish step by step. | Μαθαίνω πολωνικά βήμα βήμα. | The name of this course!
cześć i czołem | hi there (jokey) | γεια χαρά | phr | 😄 | {Cześć i czołem}, kluski z rosołem! | Hi there! (a rhyme: dumplings with broth) | Γεια χαρά! (ρίμα: ζυμαρικά με ζωμό) | A playful children's rhyme greeting.
`,
  },
];

export const FIELDS = ['word', 'en', 'el', 'type', 'emoji', 'ex', 'exEn', 'exEl', 'note'];
