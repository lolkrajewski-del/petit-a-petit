// Core vocabulary of Modern Greek, ordered by usefulness and frequency. The ~1000 most
// frequent words cover roughly 80% of everyday speech (Nation, 2006), so they come first.
//
// One line per item, fields separated by " | ":
//   greek | english | polish | type | emoji | example (target in {braces}) | example EN | example PL | note
// type: m / f / n (noun gender), mpl / fpl / npl (plural nouns), v, adj, adv, prep, conj,
// pron, det, num, int, phr
// Nouns include their article ("ο καφές", "η μέρα", "το σπίτι"), so gender is learned with
// the word. Verbs are listed in the "I" form (γράφω), as Greek dictionaries do: Greek has
// no infinitive. Every note starts with a pronunciation in Latin letters, stress marked:
//   th = θ (English "think") · dh = δ (English "this") · gh = γ before a, o, u (a soft,
//   voiced Polish "h") · y = γ before e, i (Polish "j") · ch = χ (Polish "ch")
// Alternatives are separated by " / ". The item id comes from the Greek text: changing it
// resets that word's progress. Never use ";" in the Greek column (it splits alternatives).

export const UNITS = [
  {
    id: 'u01',
    level: 'A1',
    emoji: '👋',
    title: { en: 'Hello!', pl: 'Cześć!' },
    items: `
γεια σου | hi; bye (to one person) | cześć | phr | 👋 | {Γεια σου}, Μαρία! | Hi, Maria! | Cześć, Mario! | [ya su] Literally "health to you". It means both hello and goodbye, like Polish "cześć".
γεια σας | hello; goodbye (polite or plural) | dzień dobry; do widzenia | phr | 🙋 | {Γεια σας}, κυρία Ελένη! | Hello, Mrs Eleni! | Dzień dobry, pani Eleni! | [ya sas] σας = your (polite or plural), like Polish "państwo".
καλημέρα | good morning | dzień dobry (rano) | phr | 🌅 | {Καλημέρα}! Τι κάνεις; | Good morning! How are you? | Dzień dobry! Jak się masz? | [kaliméra] καλή (good) + μέρα (day). Used until about midday.
καλησπέρα | good evening | dobry wieczór | phr | 🌆 | {Καλησπέρα} σε όλους! | Good evening, everyone! | Dobry wieczór wszystkim! | [kalispéra] Used from late afternoon.
καληνύχτα | good night | dobranoc | phr | 🌙 | {Καληνύχτα}, μαμά! | Good night, Mum! | Dobranoc, mamo! | [kaliníchta] νύχτα (night) shares its old root with Polish "noc".
τι κάνεις | how are you? | jak się masz? | phr | 🙂 | Γεια σου, Νίκο! {Τι κάνεις}; | Hi Nikos! How are you? | Cześć, Nikos! Jak się masz? | [ti kánis] Literally "what are you doing?". Polite: τι κάνετε. Greek writes the question mark as ";".
καλά | fine; well | dobrze | adv | 👍 | — Πώς είσαι; — {Καλά}, ευχαριστώ. | — How are you? — Fine, thanks. | — Jak się masz? — Dobrze, dziękuję. | [kalá] From καλός (good), as in "calligraphy".
ευχαριστώ | thank you | dziękuję | int | 🙏 | {Ευχαριστώ} πολύ! | Thank you very much! | Bardzo dziękuję! | [efcharistó] ευ is said "ef" here. Same root as "Eucharist" (thanksgiving).
παρακαλώ | please; you're welcome | proszę | int | 🤲 | Ένα νερό, {παρακαλώ}. | A water, please. | Wodę poproszę. | [parakaló] Works exactly like Polish "proszę": please, you're welcome, and "yes?" on the phone.
ναι | yes | tak | int | ✅ | {Ναι}, είμαι από την Πολωνία. | Yes, I'm from Poland. | Tak, jestem z Polski. | [ne] Trap: ναι sounds like Polish "nie", but it means YES. "No" is όχι.
όχι | no | nie | int | ❌ | {Όχι}, ευχαριστώ. | No, thank you. | Nie, dziękuję. | [óchi] χ is the Polish "ch".
με λένε | my name is | nazywam się | phr | 📛 | {Με λένε} Άννα. | My name is Anna. | Nazywam się Anna. | [me léne] Literally "they call me".
πώς σε λένε | what's your name? | jak masz na imię? | phr | ❓ | Γεια σου! {Πώς σε λένε}; | Hi! What's your name? | Cześć! Jak masz na imię? | [pos se léne] Literally "how do they call you?".
χάρηκα | nice to meet you | miło mi | phr | 🤝 | — Με λένε Ελένη. — {Χάρηκα}! | — My name is Eleni. — Nice to meet you! | — Nazywam się Eleni. — Miło mi! | [chárika] Literally "I was glad". Also: χαίρω πολύ.
από | from | z (skąd); od | prep | 📍 | Είμαι {από} την Κρακοβία. | I'm from Krakow. | Jestem z Krakowa. | [apó] Also "since": από το πρωί.
η Ελλάδα | Greece | Grecja | f | 🇬🇷 | Η {Ελλάδα} είναι πολύ όμορφη. | Greece is very beautiful. | Grecja jest bardzo piękna. | [eládha] Countries take the article: η Ελλάδα, η Πολωνία. Greeks call themselves Έλληνες.
η Πολωνία | Poland | Polska | f | 🇵🇱 | Είμαι από την {Πολωνία}. | I'm from Poland. | Jestem z Polski. | [polonía] After a preposition the article changes: από την Πολωνία.
τα ελληνικά | Greek (language) | grecki (język) | npl | 🗣️ | Τα {ελληνικά} είναι δύσκολα; | Is Greek difficult? | Czy grecki jest trudny? | [eliniká] Languages are neuter plural: τα ελληνικά, τα πολωνικά, τα αγγλικά.
τα πολωνικά | Polish (language) | polski (język) | npl | 🇵🇱 | Μιλάς {πολωνικά}; | Do you speak Polish? | Mówisz po polsku? | [poloniká] "Speak Polish" needs no preposition: μιλάω πολωνικά.
τα αγγλικά | English (language) | angielski (język) | npl | 🇬🇧 | Μιλάω {αγγλικά} και πολωνικά. | I speak English and Polish. | Mówię po angielsku i po polsku. | [angliká] γγ is said "ng".
συγγνώμη | sorry; excuse me | przepraszam | int | 🙇 | {Συγγνώμη}, πού είναι η τουαλέτα; | Excuse me, where is the toilet? | Przepraszam, gdzie jest toaleta? | [sighnómi] Both "sorry" and "excuse me".
τα λέμε | see you | do zobaczenia; na razie | phr | 👋 | Γεια! {Τα λέμε} αύριο! | Bye! See you tomorrow! | Cześć! Do jutra! | [ta léme] Literally "we'll say them". The everyday goodbye.
`,
  },
  {
    id: 'u02',
    level: 'A1',
    emoji: '👤',
    title: { en: 'I, you, he… to be & to have', pl: 'Ja, ty, on… być i mieć' },
    items: `
εγώ | I | ja | pron | 🙋 | {Εγώ} είμαι η Άννα. | I'm Anna. | Ja jestem Anna. | [eghó] Like Polish, Greek usually drops it: "Είμαι η Άννα" is enough. Names take the article: η Άννα, ο Νίκος.
εσύ | you (one person) | ty | pron | 👉 | Κι {εσύ}; | And you? | A ty? | [esí] και becomes κι before a vowel.
αυτός / αυτή / αυτό | he / she / it | on / ona / ono | pron | 👤 | {Αυτή} είναι η φίλη μου. | She's my friend. | To moja przyjaciółka. | [aftós, aftí, aftó] Three genders, exactly like Polish on / ona / ono. αυ is said "af" here.
εμείς | we | my | pron | 👫 | {Εμείς} είμαστε από την Πολωνία. | We're from Poland. | My jesteśmy z Polski. | [emís] ει is said "i".
εσείς | you (plural or polite) | wy; pan / pani | pron | 👥 | Από πού είστε {εσείς}; | Where are you from? | Skąd pan jest? | [esís] Also the polite "you", like Polish "pan / pani", but with the verb in the plural.
αυτοί / αυτές / αυτά | they | oni / one | pron | 👥 | {Αυτοί} είναι οι γονείς μου. | They are my parents. | To moi rodzice. | [aftí, aftés, aftá] Masculine, feminine and neuter "they".
είμαι | to be (I am) | być (jestem) | v | 🟰 | {Είμαι} πολύ χαρούμενη! | I'm very happy! | Jestem bardzo szczęśliwa! | [íme] είμαι, είσαι, είναι, είμαστε, είστε, είναι.
είναι | is; are | jest; są | v | 👉 | Πού {είναι} το μετρό; | Where is the metro? | Gdzie jest metro? | [íne] The same form for "he / she / it is" and "they are".
έχω | to have | mieć | v | 🤲 | {Έχω} έναν σκύλο. | I have a dog. | Mam psa. | [écho] χ = Polish "ch".
δεν | not | nie | adv | 🚫 | {Δεν} καταλαβαίνω. | I don't understand. | Nie rozumiem. | [dhen] Goes before the verb, like Polish "nie".
και | and | i; a | conj | ➕ | Εγώ {και} εσύ. | Me and you. | Ja i ty. | [ke] αι is said "e". Before a vowel often κι.
αλλά | but | ale | conj | ↔️ | Είμαι κουρασμένη {αλλά} χαρούμενη. | I'm tired but happy. | Jestem zmęczona, ale szczęśliwa. | [alá] Almost the same as Polish "ale"!
ο άντρας | man; husband | mężczyzna; mąż | m | 👨 | Αυτός ο {άντρας} είναι Έλληνας. | This man is Greek. | Ten mężczyzna jest Grekiem. | [ándras] Also "husband": ο άντρας μου. ντ is said "nd".
η γυναίκα | woman; wife | kobieta; żona | f | 👩 | Η {γυναίκα} του είναι γιατρός. | His wife is a doctor. | Jego żona jest lekarką. | [yinéka] As in "gynaecology". γυ is said "yi".
το παιδί | child | dziecko | n | 🧒 | Έχουν ένα {παιδί}. | They have one child. | Mają jedno dziecko. | [pedhí] Neuter, like Polish "dziecko". Paediatrics comes from it.
ο φίλος / η φίλη | friend | przyjaciel / przyjaciółka | m | 🤝 | Ο Νίκος είναι {φίλος} μου. | Nikos is my friend. | Nikos jest moim przyjacielem. | [fílos, fíli] Philosophy is "love of wisdom": φίλος = friend, loving.
ο Έλληνας / η Ελληνίδα | Greek (person) | Grek / Greczynka | m | 🇬🇷 | Η Ελένη είναι {Ελληνίδα}. | Eleni is Greek. | Eleni jest Greczynką. | [élinas, elinídha] Nationalities have capitals.
ο Πολωνός / η Πολωνή | Pole | Polak / Polka | m | 🇵🇱 | Είμαι {Πολωνή}. | I'm Polish. | Jestem Polką. | [polonós, poloní]
πού | where | gdzie | adv | 📍 | {Πού} μένεις; | Where do you live? | Gdzie mieszkasz? | [pu] With an accent it asks "where?"; without (που) it means "that, which".
μένω | to live (somewhere); to stay | mieszkać; zostawać | v | 🏠 | {Μένω} στην Αθήνα. | I live in Athens. | Mieszkam w Atenach. | [méno] "Live in a place" is μένω; "be alive" is ζω.
ο φοιτητής / η φοιτήτρια | student | student / studentka | m | 🎓 | Είμαι {φοιτήτρια}. | I'm a student. | Jestem studentką. | [fititís, fitítria] οι, ι, η and υ are all said "i".
χρονών | years old | lat (wiek) | phr | 🎂 | Είμαι τριάντα {χρονών}. | I'm thirty years old. | Mam trzydzieści lat. | [chronón] Greek says "I am thirty of years": είμαι … χρονών.
`,
  },
  {
    id: 'u03',
    level: 'A1',
    emoji: '⚙️',
    title: { en: 'Essential verbs', pl: 'Najważniejsze czasowniki' },
    items: `
θέλω | to want | chcieć | v | 🙏 | {Θέλω} έναν καφέ. | I want a coffee. | Chcę kawę. | [thélo] θ = English "th" in "think". "I want to go" = θέλω να πάω.
μπορώ | can; to be able | móc | v | 💪 | {Μπορώ} να σε βοηθήσω; | Can I help you? | Czy mogę ci pomóc? | [boró] μπ = b. Greek has no infinitive: "can that I help" = μπορώ να βοηθήσω.
κάνω | to do; to make | robić | v | 🛠️ | Τι {κάνεις} απόψε; | What are you doing tonight? | Co robisz dziś wieczorem? | [káno] κάνω, κάνεις, κάνει…
πάω | to go | iść; jechać | v | 🚶 | {Πάω} για ψώνια. | I'm going shopping. | Idę na zakupy. | [páo] One verb for "iść" and "jechać", like English "go". Also πηγαίνω.
έρχομαι | to come | przychodzić; przyjeżdżać | v | 🏃 | {Έρχομαι} αμέσως! | I'm coming right away! | Już idę! | [érchome] Passive ending -ομαι, active meaning: έρχομαι, έρχεσαι, έρχεται…
λέω | to say; to tell | mówić; powiedzieć | v | 💬 | Τι {λέει} η μαμά σου; | What does your mum say? | Co mówi twoja mama? | [léo] λέω, λες, λέει, λέμε, λέτε, λένε.
μιλάω | to speak; to talk | mówić; rozmawiać | v | 🗣️ | {Μιλάς} ελληνικά; | Do you speak Greek? | Mówisz po grecku? | [miláo] Also μιλώ. μιλάω, μιλάς, μιλάει…
βλέπω | to see; to watch | widzieć; oglądać | v | 👀 | {Βλέπω} τη θάλασσα! | I can see the sea! | Widzę morze! | [vlépo] β is always "v".
ξέρω | to know | wiedzieć; umieć | v | 🧠 | {Ξέρεις} πού είναι η πλατεία; | Do you know where the square is? | Wiesz, gdzie jest plac? | [kséro] ξ = ks. Both "wiedzieć" and "umieć": ξέρω να κολυμπάω = umiem pływać.
τρώω | to eat | jeść | v | 🍽️ | Τι {τρώμε} σήμερα; | What are we eating today? | Co dziś jemy? | [tróo] τρώω, τρως, τρώει, τρώμε, τρώτε, τρώνε.
πίνω | to drink | pić | v | 🥤 | {Πίνω} πολύ νερό. | I drink a lot of water. | Piję dużo wody. | [píno] Shares its old Indo-European root with Polish "pić".
καταλαβαίνω | to understand | rozumieć | v | 💡 | Δεν {καταλαβαίνω} καλά ελληνικά. | I don't understand Greek well. | Nie rozumiem dobrze po grecku. | [katalavéno] αι is said "e".
μαθαίνω | to learn | uczyć się; dowiadywać się | v | 📚 | {Μαθαίνω} ελληνικά δύο μήνες. | I've been learning Greek for two months. | Uczę się greckiego od dwóch miesięcy. | [mathéno] Same root as "mathematics": μάθημα = lesson.
δουλεύω | to work | pracować | v | 💼 | {Δουλεύω} σε ένα γραφείο. | I work in an office. | Pracuję w biurze. | [dhulévo] ου is said "u"; ευ is "ev" here.
αγαπάω | to love | kochać | v | ❤️ | Σ' {αγαπάω}! | I love you! | Kocham cię! | [aghapáo] Also αγαπώ. Σ' = σε (you). Agape, love.
μου αρέσει | I like (it) | lubię; podoba mi się | phr | 👍 | {Μου αρέσει} η Ελλάδα. | I like Greece. | Podoba mi się Grecja. | [mu arési] Works exactly like "podoba mi się": the thing you like is the subject. Plural: μου αρέσουν.
γράφω | to write | pisać | v | ✍️ | {Γράφω} ένα μήνυμα. | I'm writing a message. | Piszę wiadomość. | [ghráfo] Graphic, photography: -graph is γράφω.
διαβάζω | to read; to study | czytać; uczyć się | v | 📖 | {Διαβάζω} ένα βιβλίο. | I'm reading a book. | Czytam książkę. | [dhiavázo] Students "read" for exams: διαβάζω also means "uczę się".
ακούω | to hear; to listen | słyszeć; słuchać | v | 👂 | {Ακούω} μουσική. | I'm listening to music. | Słucham muzyki. | [akúo] Acoustic comes from it.
περιμένω | to wait | czekać | v | ⏳ | Σε {περιμένω} εδώ. | I'll wait for you here. | Poczekam na ciebie tutaj. | [periméno] No preposition: περιμένω τον Νίκο = czekam na Nikosa.
ζω | to live; to be alive | żyć | v | 🌱 | {Ζω} στην Ελλάδα εδώ και δύο χρόνια. | I've lived in Greece for two years. | Mieszkam w Grecji od dwóch lat. | [zo] ζω, ζεις, ζει, ζούμε, ζείτε, ζουν. "Zoo" comes from ζώο (living thing).
`,
  },
  {
    id: 'u04',
    level: 'A1',
    emoji: '👨‍👩‍👧',
    title: { en: 'Family & people', pl: 'Rodzina i ludzie' },
    items: `
η οικογένεια | family | rodzina | f | 👨‍👩‍👧 | Η {οικογένεια} είναι το πιο σημαντικό. | Family is the most important thing. | Rodzina jest najważniejsza. | [ikoyénia] οι is said "i".
η μητέρα / η μαμά | mother; mum | matka; mama | f | 👩 | Η {μητέρα} μου είναι από την Κρήτη. | My mother is from Crete. | Moja mama jest z Krety. | [mitéra, mamá] Same old root as Polish "matka" and English "mother".
ο πατέρας / ο μπαμπάς | father; dad | ojciec; tata | m | 👨 | Ο {πατέρας} μου είναι δάσκαλος. | My father is a teacher. | Mój tata jest nauczycielem. | [patéras, babás] μπ at the start of a word = b.
οι γονείς | parents | rodzice | mpl | 👪 | Οι {γονείς} μου μένουν στη Βαρσοβία. | My parents live in Warsaw. | Moi rodzice mieszkają w Warszawie. | [ghonís] Possessives come after the noun: οι γονείς μου = my parents.
ο αδερφός / ο αδελφός | brother | brat | m | 👦 | Έχω έναν {αδερφό}. | I have a brother. | Mam brata. | [adherfós] Both spellings are used. Philadelphia = "brotherly love".
η αδερφή / η αδελφή | sister | siostra | f | 👧 | Η {αδερφή} μου είναι δεκαοκτώ χρονών. | My sister is eighteen. | Moja siostra ma osiemnaście lat. | [adherfí] Brothers and sisters together: τα αδέρφια.
ο γιος | son | syn | m | 👦 | Ο {γιος} τους είναι πέντε χρονών. | Their son is five. | Ich syn ma pięć lat. | [yos] One syllable: γιο is said "yo".
η κόρη | daughter | córka | f | 👧 | Έχουν μια {κόρη}. | They have a daughter. | Mają córkę. | [kóri] Sounds a bit like Polish "córka" — a happy coincidence.
ο παππούς | grandfather | dziadek | m | 👴 | Ο {παππούς} μου είναι ογδόντα χρονών. | My grandfather is eighty. | Mój dziadek ma osiemdziesiąt lat. | [papús] Not ο παπάς (priest)!
η γιαγιά | grandmother | babcia | f | 👵 | Η {γιαγιά} μαγειρεύει πολύ ωραία. | Grandma cooks really well. | Babcia świetnie gotuje. | [yayá]
ο θείος / η θεία | uncle / aunt | wujek / ciocia | m | 🧑 | Ο {θείος} μου μένει στην Κρήτη. | My uncle lives in Crete. | Mój wujek mieszka na Krecie. | [thíos, thía]
ο ξάδερφος / η ξαδέρφη | cousin | kuzyn / kuzynka | m | 🧑‍🤝‍🧑 | Η {ξαδέρφη} μου παντρεύεται! | My cousin is getting married! | Moja kuzynka wychodzi za mąż! | [ksádherfos, ksadhérfi]
ο άνθρωπος | person; human | człowiek | m | 🧍 | Είναι καλός {άνθρωπος}. | He's a good person. | To dobry człowiek. | [ánthropos] Anthropology. Plural: οι άνθρωποι (people).
ο κόσμος | world; people (crowd) | świat; ludzie | m | 🌍 | Έχει πολύ {κόσμο} εδώ. | It's very crowded here. | Jest tu dużo ludzi. | [kózmos] Cosmos. "Έχει κόσμο" = there are a lot of people.
το μωρό | baby | niemowlę; dzidziuś | n | 👶 | Το {μωρό} κοιμάται. | The baby is sleeping. | Dziecko śpi. | [moró]
το αγόρι | boy; boyfriend | chłopiec; chłopak | n | 👦 | Το {αγόρι} παίζει μπάλα. | The boy is playing football. | Chłopiec gra w piłkę. | [aghóri] Neuter! Also "boyfriend": το αγόρι μου.
το κορίτσι | girl; girlfriend | dziewczynka; dziewczyna | n | 👧 | Είναι ένα πολύ έξυπνο {κορίτσι}. | She's a very clever girl. | To bardzo mądra dziewczyna. | [korítsi] Neuter, like Polish "dziewczę". Also "girlfriend".
παντρεμένος / παντρεμένη | married | żonaty / zamężna | adj | 💍 | Είσαι {παντρεμένη}; | Are you married? | Jesteś mężatką? | [pandreménos] ντ is said "nd".
μικρός / μικρή / μικρό | small; young (younger) | mały; młodszy | adj | 🤏 | Ο {μικρός} μου αδερφός είναι φοιτητής. | My little brother is a student. | Mój młodszy brat jest studentem. | [mikrós] Microscope.
μεγάλος / μεγάλη / μεγάλο | big; old (older) | duży; starszy | adj | 🐘 | Η {μεγάλη} μου αδερφή μένει στο Λονδίνο. | My older sister lives in London. | Moja starsza siostra mieszka w Londynie. | [meghálos] Mega-.
λέγομαι | to be called | nazywać się | v | 🏷️ | Πώς {λέγεται} η μητέρα σου; | What's your mother's name? | Jak ma na imię twoja mama? | [léghome] For people and things: Πώς λέγεται αυτό στα ελληνικά;
ο κύριος / η κυρία | Mr; gentleman / Mrs; lady | pan / pani | m | 🎩 | Καλημέρα, {κυρία} Ελένη! | Good morning, Mrs Eleni! | Dzień dobry, pani Eleni! | [kírios / kiría] Before a name, just like Polish pan / pani. κύριος also means "main": ο κύριος δρόμος.
`,
  },
  {
    id: 'u05',
    level: 'A1',
    emoji: '☕',
    title: { en: 'At the café', pl: 'W kawiarni' },
    items: `
ο καφές | coffee | kawa | m | ☕ | Ο ελληνικός {καφές} είναι πολύ δυνατός. | Greek coffee is very strong. | Grecka kawa jest bardzo mocna. | [kafés] Masculine (Polish "kawa" is feminine). Iced coffee: ο φραπές, ο φρέντο.
το νερό | water | woda | n | 💧 | Ένα μπουκάλι {νερό}, παρακαλώ. | A bottle of water, please. | Butelkę wody, poproszę. | [neró] Neuter.
το τσάι | tea | herbata | n | 🍵 | Θέλεις {τσάι}; | Would you like some tea? | Chcesz herbaty? | [tsái] The same Chinese word as Russian "czaj".
η μπίρα | beer | piwo | f | 🍺 | Μια κρύα {μπίρα}, παρακαλώ. | A cold beer, please. | Zimne piwo, poproszę. | [bíra]
το κρασί | wine | wino | n | 🍷 | Ένα ποτήρι κόκκινο {κρασί}. | A glass of red wine. | Kieliszek czerwonego wina. | [krasí] Wine from the barrel: χύμα κρασί.
το γάλα | milk | mleko | n | 🥛 | Καφέ με {γάλα}, χωρίς ζάχαρη. | Coffee with milk, no sugar. | Kawa z mlekiem, bez cukru. | [ghála] The Galaxy is the "milky" way!
η ζάχαρη | sugar | cukier | f | 🍬 | Πόση {ζάχαρη} θέλεις; | How much sugar do you want? | Ile cukru chcesz? | [záchari] Greek coffee: σκέτος (no sugar), μέτριος (medium), γλυκός (sweet).
ο χυμός | juice | sok | m | 🧃 | Έναν {χυμό} πορτοκάλι, παρακαλώ. | An orange juice, please. | Sok pomarańczowy, poproszę. | [chimós]
το ψωμί | bread | chleb | n | 🍞 | Θέλουμε και λίγο {ψωμί}. | We'd also like some bread. | Poprosimy też trochę chleba. | [psomí] ψ = ps.
το τυρί | cheese | ser | n | 🧀 | Η φέτα είναι ελληνικό {τυρί}. | Feta is a Greek cheese. | Feta to grecki ser. | [tirí]
το γλυκό | dessert; sweet | deser; słodycz | n | 🍰 | Τι {γλυκό} έχετε; | What desserts do you have? | Jakie macie desery? | [ghlikó] γλυκός = sweet; glucose comes from it.
ο λογαριασμός | the bill | rachunek | m | 🧾 | Τον {λογαριασμό}, παρακαλώ. | The bill, please. | Poproszę rachunek. | [logharyazmós] Also "account" (bank).
το ποτήρι | glass | szklanka; kieliszek | n | 🥛 | Ένα {ποτήρι} νερό, παρακαλώ. | A glass of water, please. | Szklankę wody, poproszę. | [potíri]
το φλιτζάνι | cup | filiżanka | n | ☕ | Ένα {φλιτζάνι} τσάι. | A cup of tea. | Filiżanka herbaty. | [flidzáni] τζ = dz. Same Turkish origin as Polish "filiżanka".
κρύος / κρύα / κρύο | cold | zimny | adj | 🧊 | Θέλω κάτι {κρύο}. | I want something cold. | Chcę coś zimnego. | [kríos] Crystal and cryo- come from the same root.
ζεστός / ζεστή / ζεστό | hot; warm | gorący; ciepły | adj | 🔥 | Ο καφές είναι πολύ {ζεστός}. | The coffee is very hot. | Kawa jest bardzo gorąca. | [zestós] Weather: κάνει ζέστη = it's hot.
θα ήθελα | I would like | chciałabym | phr | 🙋 | {Θα ήθελα} έναν φρέντο εσπρέσο. | I'd like a freddo espresso. | Poproszę freddo espresso. | [tha íthela] The polite way to order, like "chciałabym".
ορίστε | here you are; pardon? | proszę (podając) | int | 🫴 | {Ορίστε} ο καφές σας. | Here's your coffee. | Proszę, pani kawa. | [oríste] Also "Yes?" and "Pardon?".
πόσο κάνει | how much is it? | ile kosztuje? | phr | 💶 | {Πόσο κάνει} ο φραπές; | How much is the frappé? | Ile kosztuje frappé? | [póso káni] Literally "how much does it make?".
το ευρώ | euro | euro | n | 💶 | Κάνει τρία {ευρώ}. | It's three euros. | Kosztuje trzy euro. | [evró] Never changes: ένα ευρώ, δέκα ευρώ.
χωρίς | without | bez | prep | 🚫 | Ένα τοστ {χωρίς} ζαμπόν. | A toastie without ham. | Tost bez szynki. | [chorís]
με | with | z | prep | ➕ | Τσάι {με} λεμόνι. | Tea with lemon. | Herbata z cytryną. | [me] Also "me": με λένε.
το καφενείο | traditional café | tradycyjna kawiarnia | n | 🏛️ | Ο παππούς πάει στο {καφενείο} κάθε μέρα. | Grandpa goes to the café every day. | Dziadek chodzi codziennie do kawiarni. | [kafenío] The old-style café where people play backgammon (τάβλι) and talk politics.
`,
  },
  {
    id: 'u06',
    level: 'A1',
    emoji: '🧩',
    title: { en: 'Little words that glue Greek together', pl: 'Małe słowa, które sklejają zdania' },
    items: `
ο / η / το | the (m / f / n) | rodzajnik: ten / ta / to | det | 👉 | {Ο} καφές και η μπίρα. | The coffee and the beer. | Kawa i piwo. | [o, i, to] Three genders, like Polish ten / ta / to. Plural: οι (m, f), τα (n).
ένας / μια / ένα | a; one | jeden; jakiś | det | 1️⃣ | Έχω {μια} ιδέα! | I have an idea! | Mam pomysł! | [énas, mia, éna] The same word as "one".
στο / στη / στον | to the; in the; at the | do; w; na | prep | 📍 | Πάω {στο} σπίτι. | I'm going home. | Idę do domu. | [sto, sti, ston] σε + article in one word: σε + το = στο. It means "to", "in" and "at".
σε | to; in; at | do; w; na | prep | ➡️ | Μένω {σε} ένα μικρό χωριό. | I live in a small village. | Mieszkam w małej wsi. | [se] Also "you" (object): σε αγαπάω.
για | for; about | dla; o; na | prep | 🎁 | Αυτό είναι {για} σένα. | This is for you. | To dla ciebie. | [ya]
τι | what | co | pron | ❓ | {Τι} είναι αυτό; | What is this? | Co to jest? | [ti] Also "what a…!": Τι ωραία!
ποιος / ποια / ποιο | who; which | kto; który | pron | 🙋 | {Ποιος} είναι αυτός; | Who is that? | Kto to jest? | [pyos, pya, pyo]
πώς | how | jak | adv | 🤔 | {Πώς} πάω στο μετρό; | How do I get to the metro? | Jak dojdę do metra? | [pos] With an accent: "how?". Without (πως) it means "that".
πότε | when | kiedy | adv | 📅 | {Πότε} φεύγεις; | When are you leaving? | Kiedy wyjeżdżasz? | [póte] Careful: ποτέ (stress at the end) means "never"!
γιατί | why; because | dlaczego; bo | adv | ❔ | {Γιατί} δεν έρχεσαι; | Why aren't you coming? | Dlaczego nie przychodzisz? | [yatí] The same word answers: Γιατί είμαι κουρασμένη.
πόσο / πόσα | how much / how many | ile | adv | 🔢 | {Πόσα} χρόνια μένεις εδώ; | How many years have you lived here? | Od ilu lat tu mieszkasz? | [póso, pósa]
εδώ | here | tu; tutaj | adv | 📌 | Η τουαλέτα είναι {εδώ}. | The toilet is here. | Toaleta jest tutaj. | [edhó]
εκεί | there | tam | adv | 👉 | Η παραλία είναι {εκεί}. | The beach is over there. | Plaża jest tam. | [ekí]
κι εγώ | me too | ja też | phr | 🙋 | — Είμαι κουρασμένη. — {Κι εγώ}! | — I'm tired. — Me too! | — Jestem zmęczona. — Ja też! | [ki eghó] και becomes κι before a vowel.
πολύ | very; a lot | bardzo; dużo | adv | 💯 | Είναι {πολύ} ωραίο! | It's really nice! | Jest bardzo fajne! | [polí] Poly- (many).
λίγο | a little | trochę | adv | 🤏 | Μιλάω {λίγο} ελληνικά. | I speak a little Greek. | Mówię trochę po grecku. | [lígho]
επίσης | also; likewise | też; nawzajem | adv | ➕ | — Καλή όρεξη! — {Επίσης}! | — Enjoy your meal! — You too! | — Smacznego! — Nawzajem! | [epísis] The standard reply to wishes, like Polish "nawzajem".
μόνο | only | tylko | adv | ☝️ | Έχω {μόνο} δέκα ευρώ. | I only have ten euros. | Mam tylko dziesięć euro. | [móno] Mono-.
ή | or | albo; czy | conj | ↔️ | Καφέ {ή} τσάι; | Coffee or tea? | Kawa czy herbata? | [i] With an accent ή = "or"; without, η = "the" (f).
που | that; which; who | który; że | pron | 🔗 | Η φίλη {που} μένει στην Αθήνα. | The friend who lives in Athens. | Przyjaciółka, która mieszka w Atenach. | [pu] No accent. One word for który / która / które.
ότι | that | że | conj | 💬 | Νομίζω {ότι} έχεις δίκιο. | I think (that) you're right. | Myślę, że masz rację. | [óti] Also πως.
να | to (before a verb) | żeby; (bezokolicznik) | conj | ➡️ | Θέλω {να} πάω στη θάλασσα. | I want to go to the sea. | Chcę pojechać nad morze. | [na] Greek has no infinitive: "I want that I go" = θέλω να πάω.
κάτι | something; anything | coś | pron | ❓ | Θέλεις {κάτι} να πιεις; | Do you want something to drink? | Chcesz coś do picia? | [káti] In questions it also means "anything".
πάλι / ξανά | again | znowu; jeszcze raz | adv | 🔁 | Έλα {ξανά} αύριο! | Come again tomorrow! | Przyjdź znowu jutro! | [páli / xaná] Both mean "again". ξανα- also works as a prefix: ξαναλέω = I say it again.
τότε | then; at that time | wtedy; to | adv | ⏳ | Έρχεσαι αύριο; {Τότε} τα λέμε αύριο! | Are you coming tomorrow? Then see you tomorrow! | Przyjdziesz jutro? To do zobaczenia jutro! | [tóte] Both "back then" and "in that case", like Polish wtedy / to.
όπως | like; as | jak; tak jak | conj | 🟰 | Μιλάει ελληνικά {όπως} ένας Έλληνας. | He speaks Greek like a Greek. | Mówi po grecku jak Grek. | [ópos] όπως θέλεις = jak chcesz.
έξω | outside; out | na zewnątrz; na dworze | adv | 🌳 | Τα παιδιά παίζουν {έξω}. | The children are playing outside. | Dzieci bawią się na dworze. | [éxo] Exo- as in "exotic". Opposite: μέσα.
μέσα | inside; in | w środku | adv | 📥 | Έλα {μέσα}, κάνει κρύο! | Come inside, it's cold! | Wejdź do środka, jest zimno! | [mésa] μέσα σε μία ώρα = within an hour.
σχεδόν | almost | prawie | adv | 🔜 | Είναι {σχεδόν} οκτώ. | It's almost eight. | Jest prawie ósma. | [schedhón]
`,
  },
  {
    id: 'u07',
    level: 'A1',
    emoji: '✨',
    title: { en: 'Magic words', pl: 'Magiczne słówka' },
    items: `
τίποτα | nothing; you're welcome | nic; nie ma za co | pron | 🤷 | — Ευχαριστώ! — {Τίποτα}! | — Thanks! — You're welcome! | — Dziękuję! — Nie ma za co! | [típota] With a verb it needs δεν: δεν θέλω τίποτα = nic nie chcę (double negation, like Polish).
δεν πειράζει | never mind; it's OK | nic nie szkodzi | phr | 😌 | — Συγγνώμη! — {Δεν πειράζει}. | — Sorry! — It doesn't matter. | — Przepraszam! — Nic nie szkodzi. | [dhen pirázi]
εντάξει | OK; all right | dobrze; w porządku | int | 👌 | {Εντάξει}, τα λέμε στις οκτώ. | OK, see you at eight. | Dobrze, do zobaczenia o ósmej. | [endáksi] You will hear it every five minutes.
βέβαια | of course | oczywiście | adv | 👍 | — Μπορώ να καθίσω; — {Βέβαια}! | — May I sit down? — Of course! | — Mogę usiąść? — Oczywiście! | [vévea]
φυσικά | naturally; of course | naturalnie; oczywiście | adv | 🌿 | {Φυσικά} και έρχομαι! | Of course I'm coming! | Oczywiście, że przyjdę! | [fisiká] φύση = nature, as in physics.
μπορείτε να επαναλάβετε | could you repeat that? | czy może pan(i) powtórzyć? | phr | 🔁 | Συγγνώμη, {μπορείτε να επαναλάβετε}; | Sorry, could you repeat that? | Przepraszam, czy może pan powtórzyć? | [boríte na epanalávete]
πιο αργά | more slowly | wolniej | phr | 🐢 | Μιλάτε {πιο αργά}, παρακαλώ; | Could you speak more slowly, please? | Czy może pan mówić wolniej? | [pyo arghá] πιο = more.
τι σημαίνει | what does … mean? | co znaczy…? | phr | 📖 | {Τι σημαίνει} «φιλότιμο»; | What does "filotimo" mean? | Co znaczy „filotimo”? | [ti siméni] Semantics.
πώς λέγεται | how do you say …? | jak się mówi…? | phr | 🗨️ | {Πώς λέγεται} «dziękuję» στα ελληνικά; | How do you say "dziękuję" in Greek? | Jak się mówi „dziękuję” po grecku? | [pos léyete]
καλή όρεξη | enjoy your meal | smacznego | phr | 🍽️ | {Καλή όρεξη}, παιδιά! | Enjoy your meal, everyone! | Smacznego, kochani! | [kalí óreksi] "Good appetite". όρεξη also means "mood": δεν έχω όρεξη.
στην υγειά μας | cheers! | na zdrowie! | phr | 🥂 | {Στην υγειά μας}! | Cheers! | Na zdrowie! | [stin iyá mas] "To our health" — hygiene comes from υγεία.
γείτσες | bless you (sneeze) | na zdrowie (przy kichnięciu) | int | 🤧 | — Αψού! — {Γείτσες}! | — Atchoo! — Bless you! | — A psik! — Na zdrowie! | [yítses]
καλή τύχη | good luck | powodzenia | phr | 🍀 | {Καλή τύχη} στις εξετάσεις! | Good luck in the exams! | Powodzenia na egzaminach! | [kalí tíchi]
καλό ταξίδι | have a good trip | szczęśliwej podróży | phr | ✈️ | {Καλό ταξίδι}! Τηλεφώνησέ μου. | Have a good trip! Call me. | Szczęśliwej podróży! Zadzwoń do mnie. | [kaló taksídhi] Taxi and ταξίδι share a root.
χρόνια πολλά | happy birthday; best wishes | wszystkiego najlepszego | phr | 🎂 | {Χρόνια πολλά}, Ελένη! | Happy birthday, Eleni! | Wszystkiego najlepszego, Eleni! | [chrónia polá] "Many years": for birthdays, name days and holidays.
συγχαρητήρια | congratulations | gratulacje | int | 🎉 | {Συγχαρητήρια} για τη νέα δουλειά! | Congratulations on the new job! | Gratuluję nowej pracy! | [sincharitíria]
περαστικά | get well soon | szybkiego powrotu do zdrowia | int | 🤒 | Είσαι άρρωστη; {Περαστικά}! | Are you ill? Get well soon! | Jesteś chora? Zdrówka! | [perastiká] "May it pass".
με συγχωρείτε | excuse me (polite) | przepraszam pana / panią | phr | 🙇 | {Με συγχωρείτε}, πού είναι ο σταθμός; | Excuse me, where is the station? | Przepraszam, gdzie jest dworzec? | [me sinchoríte] More formal than συγγνώμη.
καλώς ήρθες | welcome | witaj | phr | 🤗 | {Καλώς ήρθες} στην Ελλάδα! | Welcome to Greece! | Witaj w Grecji! | [kalós írthes] The answer is καλώς σε βρήκα. Polite or plural: καλώς ήρθατε.
λυπάμαι | I'm sorry (regret) | przykro mi | phr | 😔 | {Λυπάμαι}, δεν μπορώ να έρθω. | I'm sorry, I can't come. | Przykro mi, nie mogę przyjść. | [lipáme]
έλα | come on!; come here | chodź!; no!; halo? | int | 👋 | {Έλα}, πάμε! | Come on, let's go! | Chodź, idziemy! | [éla] "Come!" — and how Greeks answer the phone to friends.
δυστυχώς | unfortunately | niestety | adv | 😞 | {Δυστυχώς} το μαγαζί είναι κλειστό. | Unfortunately the shop is closed. | Niestety sklep jest zamknięty. | [dhistichós] δυσ- = bad, τύχη = luck.
ευτυχώς | luckily | na szczęście | adv | 😊 | {Ευτυχώς} δεν βρέχει. | Luckily it isn't raining. | Na szczęście nie pada. | [eftichós] ευ- = good, τύχη = luck.
`,
  },
  {
    id: 'u08',
    level: 'A1',
    emoji: '🔢',
    title: { en: 'Numbers', pl: 'Liczby' },
    items: `
μηδέν | zero | zero | num | 0️⃣ | Η θερμοκρασία είναι {μηδέν} βαθμοί. | The temperature is zero degrees. | Temperatura wynosi zero stopni. | [midhén]
δύο | two | dwa | num | 2️⃣ | Έχω {δύο} αδέρφια. | I have two siblings. | Mam dwoje rodzeństwa. | [dhío] Duo, dual.
τρία / τρεις | three | trzy | num | 3️⃣ | Έχουν {τρία} παιδιά. | They have three children. | Mają troje dzieci. | [tría, tris] τρία with neuter nouns (τρία παιδιά), τρεις with masculine and feminine (τρεις γυναίκες).
τέσσερα / τέσσερις | four | cztery | num | 4️⃣ | Είμαστε {τέσσερις}. | There are four of us. | Jest nas czworo. | [tésera, téseris] Like three: τέσσερις for people and m / f nouns.
πέντε | five | pięć | num | 5️⃣ | Το μάθημα αρχίζει στις {πέντε}. | The lesson starts at five. | Lekcja zaczyna się o piątej. | [pénde] Pentagon, pentathlon.
έξι | six | sześć | num | 6️⃣ | Τελειώνω τη δουλειά στις {έξι}. | I finish work at six. | Kończę pracę o szóstej. | [éksi] Hexagon comes from the ancient form.
επτά / εφτά | seven | siedem | num | 7️⃣ | Η εβδομάδα έχει {εφτά} μέρες. | A week has seven days. | Tydzień ma siedem dni. | [eptá, eftá] Both are used; εφτά is more spoken.
οκτώ / οχτώ | eight | osiem | num | 8️⃣ | Το λεωφορείο φεύγει στις {οκτώ}. | The bus leaves at eight. | Autobus odjeżdża o ósmej. | [októ, ochtó] An octopus has eight legs.
εννέα / εννιά | nine | dziewięć | num | 9️⃣ | Ο μικρός είναι {εννιά} χρονών. | The little one is nine. | Mały ma dziewięć lat. | [enéa, enyá]
δέκα | ten | dziesięć | num | 🔟 | Περίμενε {δέκα} λεπτά! | Wait ten minutes! | Poczekaj dziesięć minut! | [dhéka] Decade.
έντεκα | eleven | jedenaście | num | 🕚 | Το μαγαζί κλείνει στις {έντεκα}. | The shop closes at eleven. | Sklep zamykają o jedenastej. | [éndeka] "One-ten", like Polish "jede-naście".
δώδεκα | twelve | dwanaście | num | 🕛 | Ο χρόνος έχει {δώδεκα} μήνες. | A year has twelve months. | Rok ma dwanaście miesięcy. | [dhódheka] "Two-ten". Then: δεκατρία, δεκατέσσερα, δεκαπέντε…
δεκατρία | thirteen | trzynaście | num | 🍀 | Η Τρίτη και {δεκατρία} είναι κακή μέρα. | Tuesday the 13th is an unlucky day. | Wtorek trzynastego to pechowy dzień. | [dhekatría] In Greece the unlucky day is Tuesday the 13th, not Friday!
είκοσι | twenty | dwadzieścia | num | 2️⃣ | Είμαι {είκοσι} πέντε χρονών. | I'm twenty-five. | Mam dwadzieścia pięć lat. | [íkosi] 21 = είκοσι ένα. ει is said "i".
τριάντα | thirty | trzydzieści | num | 3️⃣ | Ο Ιούνιος έχει {τριάντα} μέρες. | June has thirty days. | Czerwiec ma trzydzieści dni. | [triánda] 40 σαράντα, 50 πενήντα, 60 εξήντα, 70 εβδομήντα, 80 ογδόντα, 90 ενενήντα.
πενήντα | fifty | pięćdziesiąt | num | 5️⃣ | Το εισιτήριο κάνει {πενήντα} ευρώ. | The ticket costs fifty euros. | Bilet kosztuje pięćdziesiąt euro. | [penínda]
εκατό | a hundred | sto | num | 💯 | Υπάρχουν πάνω από {εκατό} νησιά εδώ. | There are over a hundred islands here. | Jest tu ponad sto wysp. | [ekató] 101 = εκατόν ένα. Hecto-.
χίλια | a thousand | tysiąc | num | 🔢 | Το ενοίκιο είναι {χίλια} ευρώ! | The rent is a thousand euros! | Czynsz wynosi tysiąc euro! | [chília] 2000 = δύο χιλιάδες. Kilo- comes from it.
ο αριθμός | number | liczba; numer | m | #️⃣ | Ποιος είναι ο {αριθμός} του τηλεφώνου σου; | What's your phone number? | Jaki jest twój numer telefonu? | [arithmós] Arithmetic.
πρώτος / πρώτη / πρώτο | first | pierwszy | adj | 🥇 | Είναι η {πρώτη} μου φορά στην Ελλάδα. | It's my first time in Greece. | Jestem w Grecji pierwszy raz. | [prótos] Prototype.
δεύτερος / δεύτερη / δεύτερο | second | drugi | adj | 🥈 | Μένω στον {δεύτερο} όροφο. | I live on the second floor. | Mieszkam na drugim piętrze. | [dhéfteros] Monday, η Δευτέρα, is "the second day".
μισός / μισή / μισό | half | pół; połowa | adj | 🌓 | Θέλω {μισό} κιλό ντομάτες. | I'd like half a kilo of tomatoes. | Poproszę pół kilo pomidorów. | [misós] "Half past" in time: και μισή (δύο και μισή = 2:30).
`,
  },
  {
    id: 'u09',
    level: 'A1',
    emoji: '🗓️',
    title: { en: 'Time & days', pl: 'Czas i dni tygodnia' },
    items: `
η μέρα | day | dzień | f | ☀️ | Τι {μέρα} είναι σήμερα; | What day is it today? | Jaki dziś dzień? | [méra] Also η ημέρα (more formal).
η εβδομάδα | week | tydzień | f | 📅 | Την άλλη {εβδομάδα} πάω Κρήτη. | Next week I'm going to Crete. | W przyszłym tygodniu jadę na Kretę. | [evdhomádha] From the old word for seven.
ο μήνας | month | miesiąc | m | 🗓️ | Τον άλλο {μήνα} έχω διακοπές. | Next month I'm on holiday. | W przyszłym miesiącu mam urlop. | [mínas] Same old root as Polish "miesiąc" and English "month".
ο χρόνος | year; time | rok; czas | m | ⏳ | Δεν έχω {χρόνο}. | I don't have time. | Nie mam czasu. | [chrónos] Chronology. "Years" in the plural is τα χρόνια.
σήμερα | today | dziś | adv | 📍 | {Σήμερα} είναι Δευτέρα. | Today is Monday. | Dziś jest poniedziałek. | [símera]
αύριο | tomorrow | jutro | adv | ➡️ | {Αύριο} δουλεύω από το πρωί. | Tomorrow I work from the morning. | Jutro pracuję od rana. | [ávrio] αυ is said "av" here.
χθες / χτες | yesterday | wczoraj | adv | ⬅️ | {Χθες} ήμουν στο σπίτι. | Yesterday I was at home. | Wczoraj byłam w domu. | [chthes, chtes]
τώρα | now | teraz | adv | ⏱️ | Πού είσαι {τώρα}; | Where are you now? | Gdzie jesteś teraz? | [tóra]
το πρωί | morning | rano; poranek | n | 🌅 | Ξυπνάω νωρίς το {πρωί}. | I wake up early in the morning. | Budzę się wcześnie rano. | [proí]
το μεσημέρι | midday; early afternoon | południe | n | 🕛 | Το {μεσημέρι} τρώμε στις δύο. | We have lunch at two. | Obiad jemy o drugiej. | [mesiméri] Greek lunch is late: around 2–3 pm.
το απόγευμα | afternoon | popołudnie | n | 🌇 | Το {απόγευμα} κοιμάμαι λίγο. | In the afternoon I take a little nap. | Po południu trochę śpię. | [apóyevma]
το βράδυ | evening | wieczór | n | 🌆 | Βγαίνουμε το {βράδυ}; | Shall we go out in the evening? | Wychodzimy wieczorem? | [vrádhi] "Tonight" = απόψε.
η νύχτα | night | noc | f | 🌃 | Δουλεύει τη {νύχτα}. | He works at night. | Pracuje w nocy. | [níchta]
η ώρα | hour; time | godzina | f | 🕐 | Τι {ώρα} είναι; | What time is it? | Która godzina? | [óra] English "hour" comes from it, via Latin.
το λεπτό | minute; cent | minuta; cent | n | ⏲️ | Ένα {λεπτό}, παρακαλώ! | One moment, please! | Chwileczkę! | [leptó] Also a euro cent.
η Δευτέρα | Monday | poniedziałek | f | 1️⃣ | Τη {Δευτέρα} έχω μάθημα. | On Monday I have a lesson. | W poniedziałek mam lekcję. | [dheftéra] "The second day" — Sunday is the first.
η Τρίτη | Tuesday | wtorek | f | 2️⃣ | Την {Τρίτη} πάω στο γυμναστήριο. | On Tuesday I go to the gym. | We wtorek chodzę na siłownię. | [tríti] "The third day".
η Τετάρτη | Wednesday | środa | f | 3️⃣ | Την {Τετάρτη} τρώμε με τους γονείς μου. | On Wednesday we eat with my parents. | W środę jemy obiad z moimi rodzicami. | [tetárti] "The fourth day".
η Πέμπτη | Thursday | czwartek | f | 4️⃣ | Η συναυλία είναι την {Πέμπτη}. | The concert is on Thursday. | Koncert jest w czwartek. | [pémpti] "The fifth day" — Polish counts from Monday (czwartek = fourth), Greek from Sunday.
η Παρασκευή | Friday | piątek | f | 5️⃣ | Την {Παρασκευή} βγαίνουμε. | On Friday we go out. | W piątek wychodzimy. | [paraskeví] "Preparation" (for the Sabbath).
το Σάββατο | Saturday | sobota | n | 6️⃣ | Το {Σάββατο} πάμε στη θάλασσα. | On Saturday we're going to the sea. | W sobotę jedziemy nad morze. | [sávato] Neuter! Same root as Polish "sobota" (Sabbath).
η Κυριακή | Sunday | niedziela | f | ☀️ | Την {Κυριακή} δεν δουλεύω. | On Sunday I don't work. | W niedzielę nie pracuję. | [kiriakí] "The Lord's day" (Κύριος = Lord).
το Σαββατοκύριακο | weekend | weekend | n | 🏖️ | Καλό {Σαββατοκύριακο}! | Have a nice weekend! | Miłego weekendu! | [savatokíriako] Saturday + Sunday in one word.
νωρίς | early | wcześnie | adv | 🐓 | Είναι ακόμα {νωρίς}. | It's still early. | Jest jeszcze wcześnie. | [norís]
αργά | late; slowly | późno; wolno | adv | 🌙 | Είναι {αργά}, πάμε σπίτι. | It's late, let's go home. | Jest późno, chodźmy do domu. | [arghá]
η φορά | time (occasion) | raz | f | 🔂 | Πόσες {φορές} την εβδομάδα μαγειρεύεις; | How many times a week do you cook? | Ile razy w tygodniu gotujesz? | [forá] μία φορά = raz, πρώτη φορά = pierwszy raz. Clock time is η ώρα.
συχνά | often | często | adv | 📆 | Πηγαίνεις {συχνά} στη θάλασσα; | Do you often go to the sea? | Często jeździsz nad morze? | [sichná]
`,
  },
  {
    id: 'u10',
    level: 'A1',
    emoji: '🎁',
    title: { en: 'Free words: Greek you already know', pl: 'Słowa za darmo: grecki, który już znasz' },
    items: `
το τηλέφωνο | phone | telefon | n | 📱 | Το {τηλέφωνο} χτυπάει! | The phone is ringing! | Telefon dzwoni! | [tiléfono] τηλε (far) + φωνή (voice). Polish and English took it from Greek.
το πρόβλημα | problem | problem | n | ⚠️ | Έχουμε ένα {πρόβλημα}. | We have a problem. | Mamy problem. | [próvlima] Words in -μα are neuter: τα προβλήματα.
η μουσική | music | muzyka | f | 🎵 | Μου αρέσει η ελληνική {μουσική}. | I like Greek music. | Lubię grecką muzykę. | [musikí] From the Muses (οι Μούσες).
το θέατρο | theatre | teatr | n | 🎭 | Πάμε στο {θέατρο} το Σάββατο; | Shall we go to the theatre on Saturday? | Idziemy w sobotę do teatru? | [théatro] θέα = view.
η ιστορία | history; story | historia | f | 📜 | Η Ελλάδα έχει μεγάλη {ιστορία}. | Greece has a long history. | Grecja ma długą historię. | [istoría] Also "story", just like Polish "historia".
η φωτογραφία | photo | zdjęcie; fotografia | f | 📷 | Βγάζουμε μια {φωτογραφία}; | Shall we take a photo? | Zrobimy zdjęcie? | [fotoghrafía] φως (light) + γράφω (write). "Take a photo" = βγάζω φωτογραφία.
η πολιτική | politics | polityka | f | 🏛️ | Ο παππούς μιλάει μόνο για {πολιτική}. | Grandpa only talks about politics. | Dziadek mówi tylko o polityce. | [politikí] πόλη = city.
η δημοκρατία | democracy; republic | demokracja; republika | f | 🗳️ | Η {δημοκρατία} γεννήθηκε στην Αθήνα. | Democracy was born in Athens. | Demokracja narodziła się w Atenach. | [dhimokratía] δήμος (people) + κράτος (power).
το μουσείο | museum | muzeum | n | 🏛️ | Το {μουσείο} της Ακρόπολης είναι υπέροχο. | The Acropolis Museum is wonderful. | Muzeum Akropolu jest wspaniałe. | [musío] "Home of the Muses".
η κουζίνα | kitchen; cuisine | kuchnia | f | 🍳 | Η ελληνική {κουζίνα} είναι πολύ υγιεινή. | Greek cuisine is very healthy. | Kuchnia grecka jest bardzo zdrowa. | [kuzína] Both the room and the cooking, as in Polish.
η ιδέα | idea | pomysł; idea | f | 💡 | Καλή {ιδέα}! | Good idea! | Dobry pomysł! | [idhéa]
η γραμματική | grammar | gramatyka | f | 📐 | Η ελληνική {γραμματική} δεν είναι τόσο δύσκολη. | Greek grammar isn't that hard. | Gramatyka grecka nie jest taka trudna. | [ghramatikí] γράμμα = letter.
η φιλοσοφία | philosophy | filozofia | f | 🦉 | Σπουδάζει {φιλοσοφία}. | She studies philosophy. | Studiuje filozofię. | [filosofía] φίλος (friend) + σοφία (wisdom).
η οικονομία | economy | gospodarka; ekonomia | f | 📈 | Η {οικονομία} πάει καλύτερα. | The economy is doing better. | Gospodarka ma się lepiej. | [ikonomía] οίκος (house) + νόμος (rule).
η τεχνολογία | technology | technologia | f | 💻 | Μου αρέσει η {τεχνολογία}. | I like technology. | Lubię technologię. | [technoloyía] τέχνη = art, skill.
ο αθλητής / η αθλήτρια | athlete | sportowiec | m | 🏃 | Είναι πολύ καλός {αθλητής}. | He's a very good athlete. | To bardzo dobry sportowiec. | [athlitís] Athletics.
η μηχανή | machine; motorbike | maszyna; motor | f | 🏍️ | Πάει στη δουλειά με τη {μηχανή}. | He rides his motorbike to work. | Jeździ do pracy motorem. | [michaní] Mechanics.
ο πλανήτης | planet | planeta | m | 🪐 | Η Γη είναι ο {πλανήτης} μας. | The Earth is our planet. | Ziemia jest naszą planetą. | [planítis] "Wanderer". Masculine here.
ο μύθος | myth | mit | m | 🐉 | Ξέρεις τον {μύθο} του Ίκαρου; | Do you know the myth of Icarus? | Znasz mit o Ikarze? | [míthos]
το ταξί | taxi | taksówka | n | 🚕 | Παίρνουμε ένα {ταξί}; | Shall we take a taxi? | Weźmiemy taksówkę? | [taksí] Borrowed words are neuter and never change: το ταξί, τα ταξί.
το μετρό | metro | metro | n | 🚇 | Πού είναι ο σταθμός του {μετρό}; | Where is the metro station? | Gdzie jest stacja metra? | [metró]
η πίτσα | pizza | pizza | f | 🍕 | Παραγγέλνουμε {πίτσα}; | Shall we order pizza? | Zamówimy pizzę? | [pítsa]
το κλίμα | climate | klimat | n | 🌡️ | Η Ελλάδα έχει ήπιο {κλίμα}. | Greece has a mild climate. | Grecja ma łagodny klimat. | [klíma] -μα words are neuter: το κλίμα, το πρόβλημα, το θέμα.
`,
  },
  {
    id: 'u11',
    level: 'A1',
    emoji: '🏙️',
    title: { en: 'In town', pl: 'W mieście' },
    items: `
η πόλη | city; town | miasto | f | 🏙️ | Η Θεσσαλονίκη είναι ωραία {πόλη}. | Thessaloniki is a lovely city. | Saloniki to piękne miasto. | [póli] Metropolis, politics.
ο δρόμος | street; road; way | ulica; droga | m | 🛣️ | Μένω σε αυτόν τον {δρόμο}. | I live on this street. | Mieszkam przy tej ulicy. | [dhrómos] Hippodrome = horse track.
η πλατεία | square | plac | f | ⛲ | Τα λέμε στην {πλατεία}. | See you in the square. | Do zobaczenia na placu. | [platía] Every Greek town has one.
ο σταθμός | station | dworzec; stacja | m | 🚉 | Ο {σταθμός} είναι κοντά. | The station is nearby. | Dworzec jest blisko. | [stathmós]
το λεωφορείο | bus | autobus | n | 🚌 | Παίρνω το {λεωφορείο} για τη δουλειά. | I take the bus to work. | Do pracy jeżdżę autobusem. | [leoforío] "Take" a bus, like English: παίρνω.
η τράπεζα | bank | bank | f | 🏦 | Η {τράπεζα} ανοίγει στις οκτώ. | The bank opens at eight. | Bank otwiera się o ósmej. | [trápeza] Originally "table" — the money-changer's table.
το φαρμακείο | pharmacy | apteka | n | 💊 | Το {φαρμακείο} κλείνει στις εννιά. | The pharmacy closes at nine. | Apteka jest czynna do dziewiątej. | [farmakío] Look for the green cross.
το σούπερ μάρκετ | supermarket | supermarket | n | 🛒 | Πάω στο {σούπερ μάρκετ}. | I'm going to the supermarket. | Idę do supermarketu. | [súper márket]
το εστιατόριο | restaurant | restauracja | n | 🍽️ | Ξέρεις ένα καλό {εστιατόριο}; | Do you know a good restaurant? | Znasz dobrą restaurację? | [estiatório] The traditional kind is η ταβέρνα.
η ταβέρνα | tavern | tawerna | f | 🫒 | Τρώμε σε μια {ταβέρνα} δίπλα στη θάλασσα. | We eat at a taverna by the sea. | Jemy w tawernie nad morzem. | [tavérna]
το νοσοκομείο | hospital | szpital | n | 🏥 | Ο θείος μου είναι στο {νοσοκομείο}. | My uncle is in hospital. | Mój wujek jest w szpitalu. | [nosokomío] νόσος = illness.
το σχολείο | school | szkoła | n | 🏫 | Το {σχολείο} αρχίζει τον Σεπτέμβριο. | School starts in September. | Szkoła zaczyna się we wrześniu. | [scholío] σχ is said "sch" (s + Polish ch).
η εκκλησία | church | kościół | f | ⛪ | Η {εκκλησία} είναι στην πλατεία. | The church is on the square. | Kościół jest na placu. | [eklisía] Ecclesiastical.
το περίπτερο | kiosk | kiosk | n | 🗞️ | Αγοράζω νερό από το {περίπτερο}. | I buy water at the kiosk. | Kupuję wodę w kiosku. | [períptero] Greek kiosks sell almost everything, often until late at night.
το ξενοδοχείο | hotel | hotel | n | 🏨 | Το {ξενοδοχείο} μας είναι δίπλα στην παραλία. | Our hotel is next to the beach. | Nasz hotel jest obok plaży. | [ksenodhochío] ξένος (stranger, guest) + δέχομαι (receive). Xenophobia.
το κέντρο | centre | centrum | n | 🎯 | Πάμε στο {κέντρο}; | Shall we go to the centre? | Jedziemy do centrum? | [kéndro]
κοντά | near | blisko | adv | 📍 | Μένω {κοντά} στο κέντρο. | I live near the centre. | Mieszkam blisko centrum. | [kondá] Not κοντός (short)!
μακριά | far | daleko | adv | 🗺️ | Είναι {μακριά} από εδώ; | Is it far from here? | Czy to daleko stąd? | [makriá]
δεξιά | right; on the right | w prawo; na prawo | adv | ➡️ | Στρίψτε {δεξιά}. | Turn right. | Proszę skręcić w prawo. | [dheksiá]
αριστερά | left; on the left | w lewo; na lewo | adv | ⬅️ | Το φαρμακείο είναι {αριστερά}. | The pharmacy is on the left. | Apteka jest po lewej. | [aristerá]
ευθεία | straight on | prosto | adv | ⬆️ | Πηγαίνετε {ευθεία}. | Go straight on. | Proszę iść prosto. | [efthía]
υπάρχει | there is | jest; istnieje | phr | ✔️ | {Υπάρχει} τράπεζα εδώ κοντά; | Is there a bank near here? | Czy jest tu w pobliżu bank? | [ipárchi] Plural: υπάρχουν. In speech also έχει: έχει κόσμο.
`,
  },
  {
    id: 'u12',
    level: 'A1',
    emoji: '🎨',
    title: { en: 'Describing things', pl: 'Opisywanie' },
    items: `
καλός / καλή / καλό | good | dobry | adj | 👍 | Το φαγητό είναι πολύ {καλό}. | The food is very good. | Jedzenie jest bardzo dobre. | [kalós] Most adjectives end -ος / -η / -ο, for the three genders.
κακός / κακή / κακό | bad | zły | adj | 👎 | Δεν είναι {κακή} ιδέα. | It's not a bad idea. | To nie jest zły pomysł. | [kakós] Cacophony = bad sound.
ωραίος / ωραία / ωραίο | nice; beautiful | ładny; fajny | adj | 😍 | Τι {ωραία} μέρα! | What a lovely day! | Co za piękny dzień! | [oréos] The all-purpose "nice". Some adjectives have -α in the feminine.
όμορφος / όμορφη / όμορφο | beautiful | piękny | adj | 🌸 | Η Σαντορίνη είναι πολύ {όμορφη}. | Santorini is very beautiful. | Santoryn jest bardzo piękny. | [ómorfos] μορφή = shape, as in "morphology".
καινούργιος / καινούργια / καινούργιο | new | nowy | adj | ✨ | Έχω {καινούργιο} τηλέφωνο. | I have a new phone. | Mam nowy telefon. | [kenúryos]
παλιός / παλιά / παλιό | old (things) | stary | adj | 🏚️ | Μένουμε σε ένα {παλιό} σπίτι. | We live in an old house. | Mieszkamy w starym domu. | [palyós] Palaeontology.
νέος / νέα / νέο | young; new | młody; nowy | adj | 🧑 | Ο πατέρας μου είναι ακόμα {νέος}. | My father is still young. | Mój tata jest jeszcze młody. | [néos] Neo-.
εύκολος / εύκολη / εύκολο | easy | łatwy | adj | ✅ | Τα ελληνικά δεν είναι {εύκολα}. | Greek isn't easy. | Grecki nie jest łatwy. | [éfkolos] Languages are plural, so the adjective is too: εύκολα.
δύσκολος / δύσκολη / δύσκολο | difficult | trudny | adj | 🧗 | Η άσκηση είναι πολύ {δύσκολη}. | The exercise is very hard. | Ćwiczenie jest bardzo trudne. | [dhískolos] δυσ- = bad, hard, as in "dyslexia".
ακριβός / ακριβή / ακριβό | expensive | drogi | adj | 💸 | Η Μύκονος είναι πολύ {ακριβή}. | Mykonos is very expensive. | Mykonos jest bardzo drogie. | [akrivós] Islands are feminine: η Μύκονος.
φτηνός / φτηνή / φτηνό | cheap | tani | adj | 🪙 | Οι ντομάτες είναι {φτηνές} σήμερα. | Tomatoes are cheap today. | Pomidory są dziś tanie. | [ftinós]
ψηλός / ψηλή / ψηλό | tall; high | wysoki | adj | 🦒 | Ο αδερφός μου είναι πολύ {ψηλός}. | My brother is very tall. | Mój brat jest bardzo wysoki. | [psilós]
κοντός / κοντή / κοντό | short | niski | adj | 🐁 | Είμαι {κοντή}, αλλά δυνατή. | I'm short, but strong. | Jestem niska, ale silna. | [kondós] Not κοντά (near)!
γρήγορος / γρήγορη / γρήγορο | fast | szybki | adj | 🐇 | Το ίντερνετ είναι {γρήγορο}. | The internet is fast. | Internet jest szybki. | [ghríghoros] "Quickly" = γρήγορα.
αργός / αργή / αργό | slow | wolny (powolny) | adj | 🐌 | Το λεωφορείο είναι πολύ {αργό}. | The bus is very slow. | Autobus jest bardzo wolny. | [arghós]
ανοιχτός / ανοιχτή / ανοιχτό | open | otwarty | adj | 🔓 | Το μουσείο είναι {ανοιχτό} σήμερα; | Is the museum open today? | Czy muzeum jest dziś otwarte? | [anichtós] Also of colours: ανοιχτό μπλε = light blue.
κλειστός / κλειστή / κλειστό | closed | zamknięty | adj | 🔒 | Η τράπεζα είναι {κλειστή} την Κυριακή. | The bank is closed on Sundays. | Bank jest zamknięty w niedzielę. | [klistós]
γεμάτος / γεμάτη / γεμάτο | full | pełny | adj | 🈵 | Το εστιατόριο είναι {γεμάτο}. | The restaurant is full. | Restauracja jest pełna. | [yemátos]
άδειος / άδεια / άδειο | empty | pusty | adj | 🫙 | Το ψυγείο είναι {άδειο}! | The fridge is empty! | Lodówka jest pusta! | [ádhios] η άδεια (noun) = leave, permission.
ήσυχος / ήσυχη / ήσυχο | quiet; calm | cichy; spokojny | adj | 🤫 | Το χωριό είναι πολύ {ήσυχο}. | The village is very quiet. | Wieś jest bardzo cicha. | [ísichos] "Don't worry!" = Μην ανησυχείς!
ίδιος / ίδια / ίδιο | same | ten sam | adj | 🟰 | Έχουμε το {ίδιο} τηλέφωνο! | We have the same phone! | Mamy ten sam telefon! | [ídhios] Also "own; -self": ο ίδιος = he himself.
διαφορετικός / διαφορετική / διαφορετικό | different | inny; różny | adj | 🔀 | Η ζωή εδώ είναι πολύ {διαφορετική}. | Life here is very different. | Życie tutaj jest zupełnie inne. | [dhiaforetikós]
άλλος / άλλη / άλλο | other; another | inny; drugi | adj | 🔀 | Θέλω ένα {άλλο} ποτήρι. | I'd like another glass. | Poproszę inną szklankę. | [álos] Like English "alias", "alter". ο άλλος = the other one.
όλος / όλη / όλο | all; whole | cały; wszystek | adj | 🌐 | Δουλεύω {όλη} μέρα. | I work all day. | Pracuję cały dzień. | [ólos] Puts the article after it: όλοι οι φίλοι = wszyscy przyjaciele. όλα = everything.
πολύς / πολλή / πολύ | much; many | dużo; wiele | adj | 📚 | Έχω {πολλή} δουλειά σήμερα. | I have a lot of work today. | Mam dziś dużo pracy. | [polís / polí] It agrees with the noun: πολλοί φίλοι, πολλές φορές, πολλά λεφτά. Poly- as in "polyglot".
ελληνικός / ελληνική / ελληνικό | Greek | grecki | adj | 🏺 | Η {ελληνική} σαλάτα έχει φέτα και ελιές. | Greek salad has feta and olives. | Sałatka grecka ma fetę i oliwki. | [elinikós] τα ελληνικά = the Greek language. Lower case, as in Polish.
καλύτερος / καλύτερη / καλύτερο | better; best | lepszy; najlepszy | adj | 🏆 | Αυτός ο καφές είναι {καλύτερος}. | This coffee is better. | Ta kawa jest lepsza. | [kalíteros] With the article it means "best": ο καλύτερος = najlepszy.
τόσο | so; so much | tak; tyle | adv | 📏 | Είσαι {τόσο} καλή μαζί μου! | You're so kind to me! | Jesteś dla mnie taka dobra! | [tóso] τόσο… όσο = tak… jak.
`,
  },
  {
    id: 'u13',
    level: 'A1',
    emoji: '💬',
    title: { en: 'Phrases for real conversations', pl: 'Zwroty do prawdziwych rozmów' },
    items: `
έχεις δίκιο | you're right | masz rację | phr | ✔️ | Ναι, {έχεις δίκιο}. | Yes, you're right. | Tak, masz rację. | [échis dhíkio] "You have right" — exactly like Polish "masz rację". Wrong: έχεις άδικο.
νομίζω | I think | myślę; sądzę | v | 🤔 | {Νομίζω} πως ναι. | I think so. | Chyba tak. | [nomízo] "I don't think so" = νομίζω πως όχι.
μάλλον | probably | chyba; raczej | adv | 🤷 | {Μάλλον} θα βρέξει. | It'll probably rain. | Chyba będzie padać. | [málon]
ίσως | maybe | może | adv | 🎲 | {Ίσως} έρθω αργότερα. | Maybe I'll come later. | Może przyjdę później. | [ísos]
σίγουρα | definitely; sure | na pewno | adv | 💯 | {Σίγουρα} θα σου αρέσει. | You'll definitely like it. | Na pewno ci się spodoba. | [síghura]
τέλεια | perfect; great | super; idealnie | int | 🌟 | — Τα λέμε στις εννιά; — {Τέλεια}! | — See you at nine? — Perfect! | — Do zobaczenia o dziewiątej? — Super! | [télia]
αλήθεια | really?; truth | naprawdę?; prawda | int | 😮 | {Αλήθεια}; Δεν το ήξερα! | Really? I didn't know! | Naprawdę? Nie wiedziałam! | [alíthia] η αλήθεια = the truth.
τι λες | what do you think?; what do you say? | co ty na to?; co ty mówisz? | phr | 🤨 | {Τι λες}, πάμε για καφέ; | What do you say, shall we go for a coffee? | Co ty na to, idziemy na kawę? | [ti les] Also surprise: Τι λες! = No co ty!
πάμε | let's go | chodźmy | phr | 🚶‍♀️ | {Πάμε} για ένα ποτό; | Shall we go for a drink? | Idziemy na drinka? | [páme]
κανένα πρόβλημα | no problem | żaden problem | phr | 👌 | — Ευχαριστώ για τη βοήθεια! — {Κανένα πρόβλημα}! | — Thanks for the help! — No problem! | — Dzięki za pomoc! — Żaden problem! | [kanéna próvlima]
μια στιγμή | just a moment | chwileczkę | phr | ✋ | {Μια στιγμή}, έρχομαι! | Just a moment, I'm coming! | Chwileczkę, już idę! | [mia stighmí]
τι γίνεται | what's up? | co słychać? | phr | 😎 | Γεια σου, Γιώργο! {Τι γίνεται}; | Hi Giorgos! What's up? | Cześć, Jorgos! Co słychać? | [ti yínete] Literally "what is happening?". Names change when you call someone: ο Γιώργος → Γιώργο!
όλα καλά | all good | wszystko dobrze | phr | 👍 | — Τι γίνεται; — {Όλα καλά}! | — What's up? — All good! | — Co słychać? — Wszystko dobrze! | [óla kalá]
έτσι κι έτσι | so-so | tak sobie | phr | 🤷‍♀️ | — Πώς πάει η δουλειά; — {Έτσι κι έτσι}. | — How's work going? — So-so. | — Jak tam praca? — Tak sobie. | [étsi ki étsi]
έτσι | like this; so | tak; w ten sposób | adv | 👉 | Το κάνεις {έτσι}. | You do it like this. | Robi się to tak. | [étsi] "Right?" at the end of a sentence: έτσι δεν είναι;
θα δούμε | we'll see | zobaczymy | phr | 👀 | — Θα έρθεις; — {Θα δούμε}. | — Will you come? — We'll see. | — Przyjdziesz? — Zobaczymy. | [tha dhúme]
συμφωνώ | I agree | zgadzam się | v | 🤝 | {Συμφωνώ} μαζί σου. | I agree with you. | Zgadzam się z tobą. | [simfonó] Symphony = "sounding together".
μαζί | together | razem | adv | 👭 | Πάμε {μαζί}; | Shall we go together? | Idziemy razem? | [mazí] μαζί σου = with you.
βασικά | basically; actually | właściwie | adv | 💭 | {Βασικά}, δεν έχω όρεξη. | Actually, I don't feel like it. | Właściwie nie mam ochoty. | [vasiká] A favourite filler word.
δηλαδή | that is; I mean; so | czyli; to znaczy | adv | 🔁 | {Δηλαδή} δεν έρχεσαι; | So you're not coming? | Czyli nie przychodzisz? | [dhiladhí]
εξαρτάται | it depends | to zależy | phr | ⚖️ | — Θα πάμε για μπάνιο; — {Εξαρτάται} από τον καιρό. | — Shall we go for a swim? — It depends on the weather. | — Pójdziemy popływać? — Zależy od pogody. | [eksartáte]
σοβαρά | seriously | serio; poważnie | adv | 😐 | {Σοβαρά}; Δεν το πιστεύω! | Seriously? I don't believe it! | Serio? Nie wierzę! | [sovará]
ακριβώς | exactly | dokładnie | adv | 🎯 | {Ακριβώς}! Έχεις δίκιο. | Exactly! You're right. | Dokładnie! Masz rację. | [akrivós] With times: στις δέκα ακριβώς = punktualnie o dziesiątej.
κάποιος / κάποια / κάποιο | someone; some | ktoś; jakiś | pron | 🧑 | {Κάποιος} χτυπάει την πόρτα. | Someone is knocking at the door. | Ktoś puka do drzwi. | [kápios] Also "some": κάποια μέρα = pewnego dnia.
το πράγμα | thing | rzecz | n | 🧸 | Έχω πολλά {πράγματα} στην τσάντα. | I have a lot of things in my bag. | Mam dużo rzeczy w torbie. | [prághma] Plural τα πράγματα. "Pragmatic" comes from it.
εκείνος / εκείνη / εκείνο | that (one) | tamten; tamta; tamto | pron | 👉 | Ποιος είναι {εκείνος} ο κύριος; | Who is that gentleman? | Kim jest tamten pan? | [ekínos] Points further away than αυτός, like Polish tamten vs ten.
`,
  },
  {
    id: 'u14',
    level: 'A1',
    emoji: '⏰',
    title: { en: 'My day', pl: 'Mój dzień' },
    items: `
ξυπνάω | to wake up | budzić się | v | ⏰ | {Ξυπνάω} στις επτά. | I wake up at seven. | Budzę się o siódmej. | [ksipnáo] Also ξυπνώ.
σηκώνομαι | to get up | wstawać | v | 🛏️ | {Σηκώνομαι} αμέσως. | I get up right away. | Wstaję od razu. | [sikónome] Verbs in -ομαι often match Polish verbs with "się".
πλένομαι | to wash (oneself) | myć się | v | 🧼 | {Πλένομαι} με κρύο νερό. | I wash with cold water. | Myję się zimną wodą. | [plénome] πλένω = to wash (something), πλένομαι = to wash oneself.
ντύνομαι | to get dressed | ubierać się | v | 👗 | {Ντύνομαι} γρήγορα. | I get dressed quickly. | Szybko się ubieram. | [dínome] ντ at the start of a word = d.
το πρωινό | breakfast | śniadanie | n | 🥐 | Τι τρως για {πρωινό}; | What do you have for breakfast? | Co jesz na śniadanie? | [proinó] From το πρωί (morning).
το μεσημεριανό | lunch | obiad | n | 🍝 | Το {μεσημεριανό} είναι έτοιμο! | Lunch is ready! | Obiad gotowy! | [mesimerianó] From το μεσημέρι (midday).
το βραδινό | dinner | kolacja | n | 🍲 | Τι θέλεις για {βραδινό}; | What do you want for dinner? | Co chcesz na kolację? | [vradhinó] Greeks eat dinner late, often at 9 or 10 pm.
η δουλειά | work; job | praca | f | 💼 | Πάω στη {δουλειά} με το μετρό. | I go to work by metro. | Jeżdżę do pracy metrem. | [dhuliá]
το σπίτι | house; home | dom | n | 🏠 | Είμαι στο {σπίτι}. | I'm at home. | Jestem w domu. | [spíti] "Home" without an article: πάω σπίτι.
γυρίζω | to come back; to turn | wracać; kręcić | v | 🔙 | {Γυρίζω} σπίτι στις έξι. | I get back home at six. | Wracam do domu o szóstej. | [yirízo]
μαγειρεύω | to cook | gotować | v | 👩‍🍳 | Απόψε {μαγειρεύω} εγώ! | Tonight I'm cooking! | Dziś wieczorem ja gotuję! | [mayirévo] ο μάγειρας = the cook.
κοιμάμαι | to sleep | spać | v | 😴 | {Κοιμάμαι} στις έντεκα. | I go to sleep at eleven. | Kładę się spać o jedenastej. | [kimáme] Like θυμάμαι and φοβάμαι: κοιμάμαι, κοιμάσαι, κοιμάται…
κουρασμένος / κουρασμένη / κουρασμένο | tired | zmęczony | adj | 🥱 | Είμαι πολύ {κουρασμένη} σήμερα. | I'm very tired today. | Jestem dziś bardzo zmęczona. | [kurazménos]
το ντους | shower | prysznic | n | 🚿 | Κάνω ένα γρήγορο {ντους}. | I take a quick shower. | Biorę szybki prysznic. | [dus] From French "douche". Take a shower = κάνω ντους.
τα δόντια | teeth | zęby | npl | 🦷 | Πλένω τα {δόντια} μου. | I brush my teeth. | Myję zęby. | [dhóndia] Greeks "wash" their teeth. Singular: το δόντι.
κάθε | every | każdy | det | 🔁 | Πάω για τρέξιμο {κάθε} μέρα. | I go running every day. | Biegam codziennie. | [káthe] Never changes: κάθε μέρα, κάθε πρωί.
πάντα | always | zawsze | adv | ♾️ | {Πάντα} πίνω καφέ το πρωί. | I always drink coffee in the morning. | Zawsze piję kawę rano. | [pánda] παν- = all, as in "panorama".
συνήθως | usually | zazwyczaj | adv | 🔄 | {Συνήθως} τρώω στις δύο. | I usually eat at two. | Zwykle jem o drugiej. | [siníthos]
μερικές φορές | sometimes | czasami | adv | 🌗 | {Μερικές φορές} δουλεύω από το σπίτι. | Sometimes I work from home. | Czasami pracuję z domu. | [merikés forés] η φορά = time (occurrence), as in "first time".
ποτέ | never | nigdy | adv | 🚫 | Δεν τρώω {ποτέ} κρέας. | I never eat meat. | Nigdy nie jem mięsa. | [poté] Double negation, like Polish: δεν… ποτέ = nie… nigdy. Careful: πότε = when.
μετά | after; then | potem; po | adv | ➡️ | {Μετά} τη δουλειά πάω γυμναστήριο. | After work I go to the gym. | Po pracy idę na siłownię. | [metá]
πριν | before | przed; zanim | prep | ⬅️ | {Πριν} τον ύπνο διαβάζω λίγο. | Before bed I read a little. | Przed snem trochę czytam. | [prin] ο ύπνος = sleep (hypnosis).
`,
  },
  {
    id: 'u15',
    level: 'A1',
    emoji: '🏡',
    title: { en: 'At home', pl: 'W domu' },
    items: `
το διαμέρισμα | flat; apartment | mieszkanie | n | 🏢 | Μένω σε ένα μικρό {διαμέρισμα}. | I live in a small flat. | Mieszkam w małym mieszkaniu. | [dhiamérizma] -μα, so neuter: τα διαμερίσματα.
το δωμάτιο | room | pokój | n | 🚪 | Το {δωμάτιο} έχει μεγάλο παράθυρο. | The room has a big window. | Pokój ma duże okno. | [dhomátio] Same old root as Polish "dom"!
το σαλόνι | living room | salon; pokój dzienny | n | 🛋️ | Βλέπουμε τηλεόραση στο {σαλόνι}. | We watch TV in the living room. | Oglądamy telewizję w salonie. | [salóni]
η κρεβατοκάμαρα | bedroom | sypialnia | f | 🛏️ | Η {κρεβατοκάμαρα} είναι πολύ ήσυχη. | The bedroom is very quiet. | Sypialnia jest bardzo cicha. | [krevatokámara] κρεβάτι (bed) + κάμαρα (room).
το μπάνιο | bathroom; swim | łazienka; kąpiel | n | 🛁 | Πού είναι το {μπάνιο}; | Where's the bathroom? | Gdzie jest łazienka? | [bánio] Also "a swim": πάμε για μπάνιο.
το κρεβάτι | bed | łóżko | n | 🛏️ | Το {κρεβάτι} είναι πολύ άνετο. | The bed is very comfortable. | Łóżko jest bardzo wygodne. | [kreváti]
το τραπέζι | table | stół | n | 🍽️ | Τα κλειδιά είναι στο {τραπέζι}. | The keys are on the table. | Klucze są na stole. | [trapézi] σε covers "on" too: στο τραπέζι.
η καρέκλα | chair | krzesło | f | 🪑 | Πάρε μια {καρέκλα}. | Take a chair. | Weź krzesło. | [karékla]
η πόρτα | door | drzwi | f | 🚪 | Κλείσε την {πόρτα}, παρακαλώ. | Close the door, please. | Zamknij drzwi, proszę. | [pórta] Singular, unlike Polish "drzwi".
το παράθυρο | window | okno | n | 🪟 | Άνοιξε το {παράθυρο}. | Open the window. | Otwórz okno. | [paráthiro]
το ψυγείο | fridge | lodówka | n | 🧊 | Η μπίρα είναι στο {ψυγείο}. | The beer is in the fridge. | Piwo jest w lodówce. | [psiyío] ψύχω = to cool.
το κλειδί | key | klucz | n | 🔑 | Έχεις το {κλειδί}; | Do you have the key? | Masz klucz? | [klidhí] κλείνω = to close, κλειδί = what closes.
το μπαλκόνι | balcony | balkon | n | 🌿 | Πίνουμε καφέ στο {μπαλκόνι}. | We drink coffee on the balcony. | Pijemy kawę na balkonie. | [balkóni]
ο κήπος | garden | ogród | m | 🌳 | Η γιαγιά έχει έναν όμορφο {κήπο}. | Grandma has a beautiful garden. | Babcia ma piękny ogród. | [kípos]
η τηλεόραση | television | telewizja; telewizor | f | 📺 | Δεν βλέπω πολλή {τηλεόραση}. | I don't watch much TV. | Nie oglądam dużo telewizji. | [tileórasi] τηλε (far) + όραση (sight).
το φως | light | światło | n | 💡 | Σβήσε το {φως}. | Turn off the light. | Zgaś światło. | [fos] Photo-. Plural: τα φώτα.
καθαρίζω | to clean | sprzątać; czyścić | v | 🧹 | {Καθαρίζω} το σπίτι το Σάββατο. | I clean the house on Saturday. | Sprzątam dom w sobotę. | [katharízo] καθαρός = clean.
πλένω | to wash | myć; prać | v | 🧺 | {Πλένω} τα πιάτα. | I'm washing the dishes. | Zmywam naczynia. | [pléno]
το ενοίκιο | rent | czynsz | n | 🧾 | Το {ενοίκιο} είναι πολύ ακριβό. | The rent is very expensive. | Czynsz jest bardzo drogi. | [eníkio]
ο καναπές | sofa | kanapa | m | 🛋️ | Κοιμάται στον {καναπέ}. | He's sleeping on the sofa. | Śpi na kanapie. | [kanapés] Masculine; Polish "kanapa" comes from the same French word.
το πάτωμα | floor | podłoga | n | 🟫 | Τα παιχνίδια είναι στο {πάτωμα}. | The toys are on the floor. | Zabawki są na podłodze. | [pátoma]
`,
  },
  {
    id: 'u16',
    level: 'A2',
    emoji: '✈️',
    title: { en: 'Travel', pl: 'Podróże' },
    items: `
το ταξίδι | trip; journey | podróż | n | 🧳 | Πώς ήταν το {ταξίδι}; | How was the trip? | Jak minęła podróż? | [taksídhi] ταξιδεύω = to travel.
οι διακοπές | holidays; vacation | wakacje; urlop | fpl | 🏖️ | Πού πας {διακοπές} φέτος; | Where are you going on holiday this year? | Dokąd jedziesz na wakacje w tym roku? | [dhiakopés] Always plural, like Polish "wakacje".
το αεροπλάνο | plane | samolot | n | ✈️ | Το {αεροπλάνο} φεύγει στις δέκα. | The plane leaves at ten. | Samolot odlatuje o dziesiątej. | [aeropláno] αέρας = air.
το αεροδρόμιο | airport | lotnisko | n | 🛫 | Πώς πάω στο {αεροδρόμιο}; | How do I get to the airport? | Jak dojadę na lotnisko? | [aerodhrómio] "Air road".
το πλοίο | ship; ferry | statek; prom | n | 🛳️ | Πάμε στη Νάξο με το {πλοίο}. | We're going to Naxos by ferry. | Płyniemy na Naksos promem. | [plío] Also το καράβι.
το λιμάνι | port; harbour | port | n | ⚓ | Το πλοίο φεύγει από το {λιμάνι} του Πειραιά. | The ferry leaves from the port of Piraeus. | Prom odpływa z portu w Pireusie. | [limáni]
το νησί | island | wyspa | n | 🏝️ | Ποιο {νησί} σου αρέσει πιο πολύ; | Which island do you like best? | Która wyspa podoba ci się najbardziej? | [nisí] Greece has over 6,000 islands and islets.
το εισιτήριο | ticket | bilet | n | 🎫 | Ένα {εισιτήριο} για τη Θεσσαλονίκη, παρακαλώ. | A ticket to Thessaloniki, please. | Bilet do Salonik, poproszę. | [isitírio] Return ticket: με επιστροφή.
η βαλίτσα | suitcase | walizka | f | 🧳 | Η {βαλίτσα} μου είναι πολύ βαριά. | My suitcase is very heavy. | Moja walizka jest bardzo ciężka. | [valítsa] Same word as Polish "walizka".
το διαβατήριο | passport | paszport | n | 🛂 | Μην ξεχάσεις το {διαβατήριο}! | Don't forget your passport! | Nie zapomnij paszportu! | [dhiavatírio] διαβαίνω = to pass through.
η κράτηση | booking; reservation | rezerwacja | f | 📝 | Έχω μια {κράτηση} για δύο άτομα. | I have a booking for two people. | Mam rezerwację dla dwóch osób. | [krátisi] κρατάω = to hold, to keep.
η παραλία | beach | plaża | f | 🏖️ | Η {παραλία} είναι πολύ καθαρή. | The beach is very clean. | Plaża jest bardzo czysta. | [paralía] "By the sea".
ο τουρίστας / η τουρίστρια | tourist | turysta / turystka | m | 📸 | Το καλοκαίρι έχει πολλούς {τουρίστες}. | In summer there are lots of tourists. | Latem jest dużo turystów. | [turístas, turístria]
ο χάρτης | map | mapa | m | 🗺️ | Έχεις έναν {χάρτη} της πόλης; | Do you have a map of the city? | Masz mapę miasta? | [chártis] Masculine. Also "chart".
φεύγω | to leave | wyjeżdżać; wychodzić | v | 🚪 | {Φεύγω} αύριο το πρωί. | I'm leaving tomorrow morning. | Wyjeżdżam jutro rano. | [févgho] Aorist: έφυγα.
φτάνω | to arrive; to be enough | przyjeżdżać; wystarczać | v | 🏁 | Τι ώρα {φτάνει} το τρένο; | What time does the train arrive? | O której przyjeżdża pociąg? | [ftáno] Φτάνει! = Enough!
ταξιδεύω | to travel | podróżować | v | 🌍 | Μου αρέσει να {ταξιδεύω}. | I like travelling. | Lubię podróżować. | [taksidhévo] "I like to travel" = μου αρέσει να ταξιδεύω.
το τρένο | train | pociąg | n | 🚆 | Το {τρένο} για την Αθήνα αργεί. | The train to Athens is late. | Pociąg do Aten się spóźnia. | [tréno]
το αυτοκίνητο | car | samochód | n | 🚗 | Νοικιάζουμε ένα {αυτοκίνητο}; | Shall we rent a car? | Wynajmiemy samochód? | [aftokínito] αυτο- (self) + κινούμαι (move): a "self-mover", like "auto-mobile".
η πτήση | flight | lot | f | 🛬 | Η {πτήση} έχει καθυστέρηση. | The flight is delayed. | Lot jest opóźniony. | [ptísi] πτ: both letters are said.
η θέα | view | widok | f | 🌅 | Το δωμάτιο έχει {θέα} στη θάλασσα. | The room has a sea view. | Pokój ma widok na morze. | [théa] As in θέατρο.
ο ξένος / η ξένη | foreigner; stranger | obcokrajowiec; obcy | m | 🧳 | Πολλοί {ξένοι} έρχονται το καλοκαίρι. | Many foreigners come in summer. | Wielu obcokrajowców przyjeżdża latem. | [xénos] Also the adjective "foreign": ξένες γλώσσες. Xenophobia comes from it.
γύρω | around | dookoła; wokół | adv | ⭕ | Υπάρχουν πολλά καφέ {γύρω} από την πλατεία. | There are lots of cafés around the square. | Wokół placu jest dużo kawiarni. | [yíro] Usually γύρω από = wokół. Gyro(scope) comes from it.
`,
  },
  {
    id: 'u17',
    level: 'A2',
    emoji: '🫀',
    title: { en: 'Body & health', pl: 'Ciało i zdrowie' },
    items: `
το σώμα | body | ciało | n | 🧍 | Το {σώμα} χρειάζεται ύπνο. | The body needs sleep. | Ciało potrzebuje snu. | [sóma] -μα, so neuter. Psychosomatic.
το κεφάλι | head | głowa | n | 🙆 | Πονάει το {κεφάλι} μου. | My head hurts. | Boli mnie głowa. | [kefáli] "It hurts me" = πονάει (+ the body part as subject), like Polish "boli mnie".
το χέρι | hand; arm | ręka; dłoń | n | ✋ | Πλένω τα {χέρια} μου. | I'm washing my hands. | Myję ręce. | [chéri] One word for hand and arm, like Polish "ręka". Plural τα χέρια.
το πόδι | foot; leg | noga; stopa | n | 🦵 | Με πονάει το {πόδι} μου. | My leg hurts. | Boli mnie noga. | [pódhi] One word for leg and foot, like Polish "noga". Podium, octopus.
το μάτι | eye | oko | n | 👁️ | Έχει πράσινα {μάτια}. | She has green eyes. | Ma zielone oczy. | [máti] Το μάτι is also the blue charm against the evil eye.
το αυτί | ear | ucho | n | 👂 | Με πονάει το {αυτί} μου. | My ear hurts. | Boli mnie ucho. | [aftí]
η μύτη | nose | nos | f | 👃 | Έχω μπουκωμένη {μύτη}. | My nose is blocked. | Mam zatkany nos. | [míti]
το στόμα | mouth | usta | n | 👄 | Άνοιξε το {στόμα}, παρακαλώ. | Open your mouth, please. | Proszę otworzyć usta. | [stóma] Singular, unlike Polish "usta". Stomach comes from it.
τα μαλλιά | hair | włosy | npl | 💇‍♀️ | Έχει μακριά σγουρά {μαλλιά}. | She has long curly hair. | Ma długie kręcone włosy. | [maliá] Plural, like Polish "włosy".
η πλάτη | back | plecy | f | 🔙 | Με πονάει η {πλάτη} μου. | My back hurts. | Bolą mnie plecy. | [pláti] Singular, unlike Polish "plecy".
η καρδιά | heart | serce | f | ❤️ | Η {καρδιά} μου χτυπάει γρήγορα. | My heart is beating fast. | Serce bije mi szybko. | [kardhiá] Cardiology.
το στομάχι | stomach | żołądek; brzuch | n | 🤢 | Με πονάει το {στομάχι}. | My stomach hurts. | Boli mnie brzuch. | [stomáchi]
η υγεία | health | zdrowie | f | 🍏 | Η {υγεία} είναι το πιο σημαντικό. | Health is the most important thing. | Zdrowie jest najważniejsze. | [iyía] Hygiene. Also: γεια σου = "health to you".
άρρωστος / άρρωστη / άρρωστο | ill; sick | chory | adj | 🤒 | Σήμερα είμαι {άρρωστη}. | I'm ill today. | Dziś jestem chora. | [árostos]
πονάω | to hurt; to be in pain | boleć | v | 🤕 | Πού {πονάς}; | Where does it hurt? | Gdzie cię boli? | [ponáo] Πονάει το δόντι μου = boli mnie ząb.
ο πυρετός | fever | gorączka | m | 🌡️ | Έχω {πυρετό} από χθες. | I've had a fever since yesterday. | Mam gorączkę od wczoraj. | [piretós] πυρ = fire, as in "pyrotechnics".
το κρύωμα | cold (illness) | przeziębienie | n | 🤧 | Έχω ένα {κρύωμα}. | I have a cold. | Jestem przeziębiona. | [kríoma] From κρύο (cold). "I caught a cold" = κρύωσα.
το χάπι | pill | tabletka | n | 💊 | Πάρε ένα {χάπι} για τον πόνο. | Take a pill for the pain. | Weź tabletkę przeciwbólową. | [chápi]
κουράζομαι | to get tired | męczyć się | v | 😮‍💨 | {Κουράζομαι} πολύ εύκολα. | I get tired very easily. | Bardzo łatwo się męczę. | [kurázome] κουρασμένος = tired.
ξεκουράζομαι | to rest | odpoczywać | v | 🛌 | Το Σάββατο {ξεκουράζομαι}. | On Saturday I rest. | W sobotę odpoczywam. | [ksekurázome] ξε- undoes the verb: "un-tire oneself".
το γυμναστήριο | gym | siłownia | n | 🏋️ | Πάω στο {γυμναστήριο} τρεις φορές την εβδομάδα. | I go to the gym three times a week. | Chodzę na siłownię trzy razy w tygodniu. | [yimnastírio] Ancient athletes trained γυμνοί — naked!
`,
  },
  {
    id: 'u18',
    level: 'A2',
    emoji: '👕',
    title: { en: 'Colours & clothes', pl: 'Kolory i ubrania' },
    items: `
το χρώμα | colour | kolor | n | 🎨 | Τι {χρώμα} σου αρέσει; | What colour do you like? | Jaki kolor lubisz? | [chróma] Chromosome, monochrome.
άσπρος / άσπρη / άσπρο | white | biały | adj | ⚪ | Τα σπίτια στα νησιά είναι {άσπρα}. | The houses on the islands are white. | Domy na wyspach są białe. | [áspros] Also λευκός (more formal).
μαύρος / μαύρη / μαύρο | black | czarny | adj | ⚫ | Πίνω τον καφέ μου {μαύρο}. | I drink my coffee black. | Piję czarną kawę. | [mávros]
κόκκινος / κόκκινη / κόκκινο | red | czerwony | adj | 🔴 | Θέλω το {κόκκινο} φόρεμα. | I want the red dress. | Chcę tę czerwoną sukienkę. | [kókinos]
μπλε | blue | niebieski | adj | 🔵 | Η θάλασσα είναι πολύ {μπλε} σήμερα. | The sea is very blue today. | Morze jest dziś bardzo niebieskie. | [ble] Never changes: μπλε φόρεμα, μπλε μάτια.
πράσινος / πράσινη / πράσινο | green | zielony | adj | 🟢 | Τα {πράσινα} βουνά της Ηπείρου. | The green mountains of Epirus. | Zielone góry Epiru. | [prásinos]
κίτρινος / κίτρινη / κίτρινο | yellow | żółty | adj | 🟡 | Ένα {κίτρινο} ταξί. | A yellow taxi. | Żółta taksówka. | [kítrinos] Athens taxis are yellow. κίτρο = citron.
γκρι | grey | szary | adj | 🩶 | Φοράει ένα {γκρι} παλτό. | She's wearing a grey coat. | Ma na sobie szary płaszcz. | [gri] γκ at the start = g. Never changes.
καφέ | brown | brązowy | adj | 🟤 | Έχει {καφέ} μαλλιά. | He has brown hair. | Ma brązowe włosy. | [kafé] "Coffee-coloured". Never changes.
τα ρούχα | clothes | ubrania | npl | 👚 | Βάζω τα {ρούχα} στη βαλίτσα. | I'm putting the clothes in the suitcase. | Wkładam ubrania do walizki. | [rúcha]
το φόρεμα | dress | sukienka | n | 👗 | Τι ωραίο {φόρεμα}! | What a lovely dress! | Co za piękna sukienka! | [fórema] From φοράω (to wear).
η φούστα | skirt | spódnica | f | 👗 | Η {φούστα} είναι πολύ κοντή. | The skirt is very short. | Spódnica jest bardzo krótka. | [fústa]
το παντελόνι | trousers | spodnie | n | 👖 | Αυτό το {παντελόνι} είναι μεγάλο. | These trousers are big. | Te spodnie są duże. | [pandelóni] Singular, unlike Polish "spodnie".
η μπλούζα | top; T-shirt | bluzka; koszulka | f | 👕 | Μια άσπρη {μπλούζα}. | A white top. | Biała bluzka. | [blúza] Like Polish "bluzka".
το πουκάμισο | shirt | koszula | n | 👔 | Σιδερώνω το {πουκάμισο}. | I'm ironing the shirt. | Prasuję koszulę. | [pukámiso]
τα παπούτσια | shoes | buty | npl | 👟 | Πόσο κάνουν αυτά τα {παπούτσια}; | How much are these shoes? | Ile kosztują te buty? | [papútsia] "How much are" (plural) = πόσο κάνουν.
το παλτό | coat | płaszcz | n | 🧥 | Πάρε το {παλτό} σου, κάνει κρύο. | Take your coat, it's cold. | Weź płaszcz, jest zimno. | [paltó] Like Polish "palto". Never changes.
η τσάντα | bag | torba; torebka | f | 👜 | Η {τσάντα} μου είναι στο αυτοκίνητο. | My bag is in the car. | Moja torebka jest w samochodzie. | [tsánda]
φοράω | to wear; to put on | nosić; mieć na sobie | v | 👗 | Τι {φοράς} απόψε; | What are you wearing tonight? | Co zakładasz dziś wieczorem? | [foráo] Also φορώ.
το μέγεθος | size | rozmiar | n | 📏 | Τι {μέγεθος} φοράτε; | What size do you wear? | Jaki rozmiar pani nosi? | [méyethos] Neuter despite -ος! Like μεγάλος (big).
δοκιμάζω | to try (on); to taste | przymierzać; próbować | v | 🪞 | Μπορώ να το {δοκιμάσω}; | Can I try it on? | Mogę to przymierzyć? | [dhokimázo] After να: the one-off form δοκιμάσω.
στενός / στενή / στενό | tight; narrow | ciasny; wąski | adj | 🤏 | Το παντελόνι είναι πολύ {στενό}. | The trousers are too tight. | Spodnie są za ciasne. | [stenós] Stenography = "narrow writing".
`,
  },
  {
    id: 'u19',
    level: 'A2',
    emoji: '🌦️',
    title: { en: 'Nature & weather', pl: 'Przyroda i pogoda' },
    items: `
ο καιρός | weather; time | pogoda; czas | m | 🌤️ | Τι {καιρό} κάνει σήμερα; | What's the weather like today? | Jaka jest dziś pogoda? | [kerós] Literally "what weather does it make?".
η θάλασσα | sea | morze | f | 🌊 | Πάμε για μπάνιο στη {θάλασσα}! | Let's go for a swim in the sea! | Chodźmy popływać w morzu! | [thálasa] Thalassotherapy.
ο ήλιος | sun | słońce | m | ☀️ | Ο {ήλιος} καίει πολύ το μεσημέρι. | The sun is very strong at midday. | Słońce bardzo pali w południe. | [ílios] Masculine. Helium, heliocentric.
ο ουρανός | sky | niebo | m | 🌌 | Ο {ουρανός} είναι καταγάλανος. | The sky is deep blue. | Niebo jest zupełnie błękitne. | [uranós] The planet Uranus.
το σύννεφο | cloud | chmura | n | ☁️ | Δεν έχει ούτε ένα {σύννεφο}. | There isn't a single cloud. | Nie ma ani jednej chmury. | [sínefo]
η βροχή | rain | deszcz | f | 🌧️ | Η {βροχή} σταμάτησε. | The rain has stopped. | Deszcz przestał padać. | [vrochí] It's raining = βρέχει.
βρέχει | it's raining | pada (deszcz) | phr | ☔ | Πάρε ομπρέλα, {βρέχει}! | Take an umbrella, it's raining! | Weź parasol, pada! | [vréchi] No subject, like Polish "pada".
ο αέρας | wind; air | wiatr; powietrze | m | 🌬️ | Έχει πολύ {αέρα} σήμερα. | It's very windy today. | Jest dziś bardzo wietrznie. | [aéras] Also ο άνεμος. The summer wind of the Aegean: τα μελτέμια.
κάνει ζέστη | it's hot | jest gorąco | phr | 🥵 | Τον Αύγουστο {κάνει ζέστη}. | It's hot in August. | W sierpniu jest gorąco. | [káni zésti] "It makes heat".
κάνει κρύο | it's cold | jest zimno | phr | 🥶 | Κλείσε το παράθυρο, {κάνει κρύο}. | Close the window, it's cold. | Zamknij okno, jest zimno. | [káni krío]
το χιόνι | snow | śnieg | n | ❄️ | Στα βουνά έχει {χιόνι}. | There's snow in the mountains. | W górach leży śnieg. | [chióni] Yes, it snows in Greece: χιονίζει = it's snowing.
το βουνό | mountain | góra | n | ⛰️ | Ο Όλυμπος είναι το πιο ψηλό {βουνό}. | Olympus is the highest mountain. | Olimp to najwyższa góra. | [vunó]
το δέντρο | tree | drzewo | n | 🌳 | Κάθομαι κάτω από ένα {δέντρο}. | I'm sitting under a tree. | Siedzę pod drzewem. | [dhéndro] Rhododendron = "rose tree". Shares its old root with Polish "drzewo".
το λουλούδι | flower | kwiat | n | 🌸 | Αυτά τα {λουλούδια} είναι για σένα. | These flowers are for you. | Te kwiaty są dla ciebie. | [lulúdhi]
η ελιά | olive; olive tree | oliwka; drzewo oliwne | f | 🫒 | Η γιαγιά έχει διακόσιες {ελιές}. | Grandma has two hundred olive trees. | Babcia ma dwieście drzew oliwnych. | [eliá] Also "mole" on the skin. Olive oil = το ελαιόλαδο.
η φύση | nature | przyroda; natura | f | 🍃 | Μου αρέσει να περπατάω στη {φύση}. | I like walking in nature. | Lubię spacerować na łonie natury. | [físi] Physics.
η ζέστη | heat | upał | f | 🔥 | Δεν αντέχω τη {ζέστη}. | I can't stand the heat. | Nie znoszę upału. | [zésti] Heatwave = ο καύσωνας.
η θερμοκρασία | temperature | temperatura | f | 🌡️ | Η {θερμοκρασία} θα φτάσει τους σαράντα βαθμούς. | The temperature will reach forty degrees. | Temperatura sięgnie czterdziestu stopni. | [thermokrasía] θερμός = warm (thermos).
η άνοιξη | spring | wiosna | f | 🌷 | Την {άνοιξη} όλα ανθίζουν. | In spring everything blooms. | Wiosną wszystko kwitnie. | [ániksi] From ανοίγω (to open): the season that "opens".
το καλοκαίρι | summer | lato | n | 🏖️ | Το {καλοκαίρι} πάμε στα νησιά. | In summer we go to the islands. | Latem jeździmy na wyspy. | [kalokéri] "Good weather".
το φθινόπωρο | autumn | jesień | n | 🍂 | Το {φθινόπωρο} βρέχει πιο συχνά. | It rains more often in autumn. | Jesienią częściej pada. | [fthinóporo] φθ: both letters are said.
ο χειμώνας | winter | zima | m | ⛄ | Ο {χειμώνας} στην Αθήνα είναι ήπιος. | Winter in Athens is mild. | Zima w Atenach jest łagodna. | [chimónas] Shares its old root with Polish "zima".
`,
  },
  {
    id: 'u20',
    level: 'A2',
    emoji: '🎓',
    title: { en: 'Work & study', pl: 'Praca i nauka' },
    items: `
το γραφείο | office; desk | biuro; biurko | n | 🏢 | Είμαι στο {γραφείο} μέχρι τις πέντε. | I'm at the office until five. | Jestem w biurze do piątej. | [ghrafío] From γράφω: the place where you write.
η εταιρεία | company | firma | f | 🏭 | Δουλεύω σε μια μεγάλη {εταιρεία}. | I work for a big company. | Pracuję w dużej firmie. | [etería]
ο συνάδελφος / η συνάδελφος | colleague | kolega z pracy / koleżanka z pracy | m | 👥 | Ο {συνάδελφος} της Μαρίας είναι από την Κύπρο. | Maria's colleague is from Cyprus. | Kolega Marii z pracy jest z Cypru. | [sinádhelfos] "Co-brother" (αδελφός). The same word for women: η συνάδελφος.
ο διευθυντής / η διευθύντρια | manager; director | kierownik; dyrektor | m | 👔 | Η {διευθύντρια} είναι σε συνάντηση. | The manager is in a meeting. | Pani dyrektor jest na spotkaniu. | [dhiefthindís, dhiefthíndria]
η συνάντηση | meeting | spotkanie | f | 🤝 | Έχουμε {συνάντηση} στις δέκα. | We have a meeting at ten. | Mamy spotkanie o dziesiątej. | [sinándisi]
ο μισθός | salary | pensja | m | 💶 | Ο {μισθός} δεν είναι πολύ καλός. | The salary isn't very good. | Pensja nie jest zbyt dobra. | [misthós]
το πανεπιστήμιο | university | uniwersytet | n | 🎓 | Σπουδάζω στο {πανεπιστήμιο} της Αθήνας. | I study at the University of Athens. | Studiuję na Uniwersytecie Ateńskim. | [panepistímio] "All the sciences" (επιστήμη = science).
σπουδάζω | to study (at university) | studiować | v | 📚 | Τι {σπουδάζεις}; | What are you studying? | Co studiujesz? | [spudházo] For school or exams: διαβάζω.
το μάθημα | lesson; class; subject | lekcja; przedmiot | n | 📖 | Το {μάθημα} ελληνικών είναι την Τρίτη. | The Greek lesson is on Tuesday. | Lekcja greckiego jest we wtorek. | [máthima] From μαθαίνω.
ο δάσκαλος / η δασκάλα | teacher | nauczyciel / nauczycielka | m | 👩‍🏫 | Η {δασκάλα} μας είναι πολύ υπομονετική. | Our teacher is very patient. | Nasza nauczycielka jest bardzo cierpliwa. | [dháskalos, dhaskála] In secondary school and university: ο καθηγητής.
οι εξετάσεις | exams | egzaminy | fpl | 📝 | Τον Ιούνιο έχω {εξετάσεις}. | In June I have exams. | W czerwcu mam egzaminy. | [eksetásis] Also medical tests.
η άσκηση | exercise | ćwiczenie | f | ✏️ | Κάνε την {άσκηση} στη σελίδα δέκα. | Do the exercise on page ten. | Zrób ćwiczenie na stronie dziesiątej. | [áskisi] Ascetic = one who exercises (self-discipline).
η ερώτηση | question | pytanie | f | ❓ | Έχω μια {ερώτηση}. | I have a question. | Mam pytanie. | [erótisi] From ρωτάω (to ask).
η απάντηση | answer | odpowiedź | f | 💬 | Ποια είναι η σωστή {απάντηση}; | What's the right answer? | Jaka jest prawidłowa odpowiedź? | [apándisi]
σωστός / σωστή / σωστό | right; correct | poprawny; słuszny | adj | ✅ | Η απάντησή σου είναι {σωστή}. | Your answer is right. | Twoja odpowiedź jest poprawna. | [sostós] "Right!" = Σωστά!
το λάθος | mistake; wrong | błąd; błędny | n | ❌ | Κάνω πολλά {λάθη} στα ελληνικά. | I make lots of mistakes in Greek. | Robię dużo błędów po grecku. | [láthos] το λάθος, τα λάθη. Also "wrong": λάθος αριθμός = wrong number.
το βιβλίο | book | książka | n | 📕 | Διαβάζω ένα ωραίο {βιβλίο}. | I'm reading a good book. | Czytam ciekawą książkę. | [vivlío] Bible, bibliography.
το τετράδιο | notebook | zeszyt | n | 📓 | Γράφω τις λέξεις στο {τετράδιο}. | I write the words in my notebook. | Zapisuję słowa w zeszycie. | [tetrádhio] Once made of four (τετρα-) folded sheets.
η λέξη | word | słowo | f | 🔤 | Τι σημαίνει αυτή η {λέξη}; | What does this word mean? | Co znaczy to słowo? | [léksi] Lexicon.
βοηθάω | to help | pomagać | v | 🆘 | Μπορείς να με {βοηθήσεις}; | Can you help me? | Możesz mi pomóc? | [voitháo] After να: the one-off form βοηθήσω. Note: με (me), not "mi".
η πρακτική | internship; practice | praktyka; staż | f | 🧑‍💻 | Κάνω {πρακτική} σε ένα ξενοδοχείο. | I'm doing an internship at a hotel. | Robię praktyki w hotelu. | [praktikí]
`,
  },
  {
    id: 'u21',
    level: 'A2',
    emoji: '🔁',
    title: { en: 'More useful verbs', pl: 'Więcej przydatnych czasowników' },
    items: `
δίνω | to give | dawać | v | 🎁 | Μου {δίνεις} το αλάτι; | Can you pass me the salt? | Podasz mi sól? | [dhíno] One-off form: δώσω (θα σου δώσω).
παίρνω | to take; to get | brać; dostawać | v | 🫳 | {Παίρνω} τηλέφωνο τη μαμά μου. | I'm calling my mum. | Dzwonię do mamy. | [pérno] παίρνω τηλέφωνο = to call. Aorist: πήρα.
φέρνω | to bring | przynosić | v | 🛍️ | Τι να {φέρω}; | What shall I bring? | Co mam przynieść? | [férno] One-off: φέρω.
βάζω | to put | kłaść; wkładać | v | 📥 | Πού {βάζω} τα κλειδιά; | Where do I put the keys? | Gdzie położyć klucze? | [vázo] Aorist: έβαλα.
βρίσκω | to find | znajdować | v | 🔍 | Δεν {βρίσκω} το κινητό μου! | I can't find my phone! | Nie mogę znaleźć telefonu! | [vrísko] One-off: βρω. Aorist: βρήκα.
ψάχνω | to look for | szukać | v | 🔎 | {Ψάχνω} τα γυαλιά μου. | I'm looking for my glasses. | Szukam okularów. | [psáchno] No preposition: ψάχνω δουλειά = szukam pracy.
ανοίγω | to open | otwierać | v | 🔓 | Τι ώρα {ανοίγει} το μουσείο; | What time does the museum open? | O której otwierają muzeum? | [aníyo]
κλείνω | to close; to book | zamykać; rezerwować | v | 🔒 | {Κλείνω} τραπέζι για τις εννιά. | I'm booking a table for nine o'clock. | Rezerwuję stolik na dziewiątą. | [klíno] Also "to book": κλείνω δωμάτιο.
αρχίζω | to begin | zaczynać | v | 🏁 | Η ταινία {αρχίζει} στις οκτώ. | The film starts at eight. | Film zaczyna się o ósmej. | [archízo] Archaeology? No — but "archive" and "arch-" (first) are related.
τελειώνω | to finish | kończyć | v | 🏁 | Πότε {τελειώνεις} τη δουλειά; | When do you finish work? | Kiedy kończysz pracę? | [telióno] τέλος = end.
μπαίνω | to go in; to get on | wchodzić; wsiadać | v | 🚪 | {Μπαίνουμε} στο λεωφορείο. | We're getting on the bus. | Wsiadamy do autobusu. | [béno] Aorist: μπήκα.
βγαίνω | to go out; to get off | wychodzić; wysiadać | v | 🚶‍♀️ | {Βγαίνουμε} απόψε; | Are we going out tonight? | Wychodzimy dziś wieczorem? | [vyéno] Aorist: βγήκα.
θυμάμαι | to remember | pamiętać | v | 🧠 | Δεν {θυμάμαι} το όνομά του. | I don't remember his name. | Nie pamiętam, jak on ma na imię. | [thimáme] Like κοιμάμαι: θυμάμαι, θυμάσαι, θυμάται…
ξεχνάω | to forget | zapominać | v | 🙈 | Πάντα {ξεχνάω} τα κλειδιά μου. | I always forget my keys. | Zawsze zapominam kluczy. | [ksechnáo] Aorist: ξέχασα.
σκέφτομαι | to think | myśleć | v | 💭 | Τι {σκέφτεσαι}; | What are you thinking about? | O czym myślisz? | [skéftome] Sceptic.
πιστεύω | to believe | wierzyć | v | 🙏 | Δεν το {πιστεύω}! | I don't believe it! | Nie wierzę! | [pistévo]
αλλάζω | to change | zmieniać | v | 🔄 | {Αλλάζω} ρούχα και έρχομαι. | I'll change my clothes and come. | Przebiorę się i przyjdę. | [alázo] Also "to change trains".
χάνω | to lose; to miss | gubić; tracić; spóźnić się na | v | 😩 | {Έχασα} το λεωφορείο! | I missed the bus! | Uciekł mi autobus! | [cháno] Aorist: έχασα.
κρατάω | to hold; to keep; to last | trzymać; zatrzymać; trwać | v | 🤲 | {Κράτα} τα ρέστα. | Keep the change. | Proszę zatrzymać resztę. | [kratáo] Also κρατώ.
στέλνω | to send | wysyłać | v | 📤 | Σου {στέλνω} ένα μήνυμα. | I'll send you a message. | Wyślę ci wiadomość. | [stélno] Apostle = "one who is sent".
χρειάζομαι | to need | potrzebować | v | 🙋 | {Χρειάζομαι} βοήθεια. | I need help. | Potrzebuję pomocy. | [chriázome] Also χρειάζεται = it's necessary.
πρέπει | must; have to | musieć; trzeba | v | ❗ | {Πρέπει} να φύγω. | I have to go. | Muszę iść. | [prépi] Never changes: πρέπει να πάω, πρέπει να πας…
`,
  },
  {
    id: 'u22',
    level: 'A2',
    emoji: '🛍️',
    title: { en: 'Shopping & money', pl: 'Zakupy i pieniądze' },
    items: `
τα ψώνια | shopping | zakupy | npl | 🛍️ | Κάνω τα {ψώνια} μου το Σάββατο. | I do my shopping on Saturday. | Robię zakupy w sobotę. | [psónia] ψωνίζω = to shop.
το μαγαζί | shop | sklep | n | 🏪 | Το {μαγαζί} ανοίγει στις εννιά. | The shop opens at nine. | Sklep otwierają o dziewiątej. | [maghazí] Polish "magazyn" (warehouse) is a cousin.
η αγορά | market; shopping | rynek; zakup | f | 🧺 | Η λαϊκή {αγορά} είναι κάθε Παρασκευή. | The street market is every Friday. | Targ jest w każdy piątek. | [aghorá] The ancient Agora. Weekly street market: η λαϊκή.
τα λεφτά | money | pieniądze | npl | 💶 | Δεν έχω {λεφτά} μαζί μου. | I don't have any money on me. | Nie mam przy sobie pieniędzy. | [leftá] Always plural, like Polish "pieniądze". Formal: τα χρήματα.
η κάρτα | card | karta | f | 💳 | Μπορώ να πληρώσω με {κάρτα}; | Can I pay by card? | Mogę zapłacić kartą? | [kárta]
τα μετρητά | cash | gotówka | npl | 💵 | Πληρώνω πάντα με {μετρητά}. | I always pay cash. | Zawsze płacę gotówką. | [metritá] From μετράω (to count).
η τιμή | price; honour | cena; honor | f | 🏷️ | Η {τιμή} είναι πολύ καλή. | The price is very good. | Cena jest bardzo dobra. | [timí] Also "honour" — an old idea: value.
η έκπτωση | discount; sale | rabat; wyprzedaż | f | 🔖 | Έχει {έκπτωση} είκοσι τοις εκατό. | It's twenty percent off. | Jest dwadzieścia procent zniżki. | [ékptosi] Sales season: οι εκπτώσεις.
τα ρέστα | change (money) | reszta | npl | 🪙 | Ορίστε τα {ρέστα} σας. | Here's your change. | Proszę, pani reszta. | [résta] Like Polish "reszta"!
η απόδειξη | receipt; proof | paragon; dowód | f | 🧾 | Θέλετε {απόδειξη}; | Would you like a receipt? | Chce pan paragon? | [apódhiksi]
πληρώνω | to pay | płacić | v | 💳 | Πού {πληρώνω}; | Where do I pay? | Gdzie mam zapłacić? | [pliróno] One-off: πληρώσω.
αγοράζω | to buy | kupować | v | 🛒 | Θέλω να {αγοράσω} ένα δώρο. | I want to buy a present. | Chcę kupić prezent. | [aghorázo] Same root as η αγορά (market).
πουλάω | to sell | sprzedawać | v | 🏷️ | Τι {πουλάνε} σε αυτό το μαγαζί; | What do they sell in this shop? | Co sprzedają w tym sklepie? | [puláo] Monopoly = "selling alone".
ακριβά | expensive (adv) | drogo | adv | 💸 | Όλα εδώ είναι {ακριβά}. | Everything here is expensive. | Wszystko tu jest drogie. | [akrivá] Πόσο ακριβά! = How expensive!
το κιλό | kilo | kilogram | n | ⚖️ | Ένα {κιλό} πορτοκάλια, παρακαλώ. | A kilo of oranges, please. | Kilogram pomarańczy, poproszę. | [kiló] No "of": ένα κιλό ντομάτες.
το δώρο | present; gift | prezent | n | 🎁 | Αυτό το {δώρο} είναι για τη μαμά μου. | This present is for my mum. | Ten prezent jest dla mojej mamy. | [dhóro] Shares its root with Polish "dar". Dorothy = "gift of God".
το ταμείο | till; checkout | kasa | n | 🛒 | Πληρώστε στο {ταμείο}, παρακαλώ. | Please pay at the till. | Proszę zapłacić przy kasie. | [tamío]
η σακούλα | (plastic) bag | reklamówka; torebka | f | 🛍️ | Θέλετε {σακούλα}; | Do you want a bag? | Chce pani reklamówkę? | [sakúla]
ανοιχτά | open (for business) | otwarte | adv | 🟢 | Τα μαγαζιά είναι {ανοιχτά} μέχρι τις εννιά. | The shops are open until nine. | Sklepy są otwarte do dziewiątej. | [anichtá]
κοστίζει | it costs | kosztuje | v | 💰 | Πόσο {κοστίζει} το εισιτήριο; | How much does the ticket cost? | Ile kosztuje bilet? | [kostízi] Like Polish "kosztuje". In speech: πόσο κάνει;
το πορτοφόλι | wallet | portfel | n | 👛 | Έχασα το {πορτοφόλι} μου! | I've lost my wallet! | Zgubiłam portfel! | [portofóli] "Carry the papers", like French "portefeuille" — and Polish "portfel".
η ουρά | queue; tail | kolejka; ogon | f | 🧍‍♂️🧍‍♀️ | Η {ουρά} είναι πολύ μεγάλη. | The queue is very long. | Kolejka jest bardzo długa. | [urá] Also "tail" — like the queue's tail.
περισσότερο | more | więcej | adv | 📈 | Αυτό κοστίζει {περισσότερο} από το άλλο. | This one costs more than the other one. | To kosztuje więcej niż tamto. | [perisótero] With adjectives use πιο: πιο ακριβό = droższe.
λιγότερο | less | mniej | adv | 📉 | Πρέπει να ξοδεύω {λιγότερο}. | I should spend less. | Powinnam mniej wydawać. | [lighótero]
αρκετά | enough; quite | dość; wystarczająco | adv | ✋ | Έχουμε {αρκετά} λεφτά; | Do we have enough money? | Mamy dość pieniędzy? | [arketá] Also "quite": αρκετά καλό = całkiem dobre.
`,
  },
  {
    id: 'u23',
    level: 'A2',
    emoji: '🥗',
    title: { en: 'Restaurant & kitchen', pl: 'Restauracja i kuchnia' },
    items: `
το φαγητό | food; meal | jedzenie; posiłek | n | 🍲 | Το ελληνικό {φαγητό} είναι νόστιμο. | Greek food is delicious. | Greckie jedzenie jest pyszne. | [fayitó] From φάω (eat).
ο κατάλογος | menu; list | karta (menu); lista | m | 📋 | Μπορούμε να δούμε τον {κατάλογο}; | Can we see the menu? | Możemy zobaczyć kartę? | [katáloghos] Catalogue.
ο σερβιτόρος / η σερβιτόρα | waiter / waitress | kelner / kelnerka | m | 🤵 | Η {σερβιτόρα} είναι πολύ ευγενική. | The waitress is very kind. | Kelnerka jest bardzo uprzejma. | [servitóros, servitóra]
παραγγέλνω | to order | zamawiać | v | 🛎️ | Θέλετε να {παραγγείλετε}; | Would you like to order? | Czy chcą państwo zamówić? | [parangélno] One-off form: παραγγείλω.
νόστιμος / νόστιμη / νόστιμο | tasty; delicious | smaczny; pyszny | adj | 😋 | Ο μουσακάς είναι πολύ {νόστιμος}. | The moussaka is really tasty. | Musaka jest bardzo smaczna. | [nóstimos]
η σαλάτα | salad | sałatka | f | 🥗 | Μια χωριάτικη {σαλάτα}, παρακαλώ. | A Greek salad, please. | Sałatkę grecką, poproszę. | [saláta] "Greek salad" in Greek is "village salad": η χωριάτικη.
το κρέας | meat | mięso | n | 🥩 | Δεν τρώω {κρέας}. | I don't eat meat. | Nie jem mięsa. | [kréas] Neuter despite -ας. Polish "krew" is an old relative.
το ψάρι | fish | ryba | n | 🐟 | Το {ψάρι} είναι φρέσκο; | Is the fish fresh? | Czy ryba jest świeża? | [psári]
το κοτόπουλο | chicken | kurczak | n | 🍗 | Θα πάρω {κοτόπουλο} με πατάτες. | I'll have chicken with chips. | Wezmę kurczaka z frytkami. | [kotópulo] η κότα = hen.
τα λαχανικά | vegetables | warzywa | npl | 🥦 | Τρώω πολλά {λαχανικά}. | I eat lots of vegetables. | Jem dużo warzyw. | [lachaniká]
τα φρούτα | fruit | owoce | npl | 🍇 | Για γλυκό έχουμε {φρούτα}. | For dessert we have fruit. | Na deser mamy owoce. | [frúta] Greeks often finish a meal with fruit.
η ντομάτα | tomato | pomidor | f | 🍅 | Η {ντομάτα} είναι από τον κήπο μας. | The tomato is from our garden. | Pomidor jest z naszego ogrodu. | [domáta] Feminine; Polish "pomidor" comes from Italian.
η πατάτα | potato | ziemniak | f | 🥔 | Θέλω τηγανητές {πατάτες}. | I want chips. | Chcę frytki. | [patáta] Chips = τηγανητές πατάτες ("fried potatoes").
το λάδι | oil; olive oil | olej; oliwa | n | 🫒 | Το ελληνικό {λάδι} είναι το καλύτερο. | Greek olive oil is the best. | Grecka oliwa jest najlepsza. | [ládhi] In Greece "oil" means olive oil.
το αλάτι | salt | sól | n | 🧂 | Λίγο {αλάτι}, παρακαλώ. | A little salt, please. | Trochę soli, proszę. | [aláti] Pepper = το πιπέρι.
το αυγό | egg | jajko | n | 🥚 | Τρώω δύο {αυγά} για πρωινό. | I eat two eggs for breakfast. | Jem dwa jajka na śniadanie. | [avghó] Red-dyed eggs are cracked at Easter.
το πιάτο | plate; dish | talerz; danie | n | 🍽️ | Ποιο είναι το πιο γνωστό ελληνικό {πιάτο}; | What's the best-known Greek dish? | Jakie jest najbardziej znane greckie danie? | [piáto]
το πιρούνι | fork | widelec | n | 🍴 | Μου φέρνετε ένα {πιρούνι}; | Could you bring me a fork? | Przyniesie mi pan widelec? | [pirúni] Knife = το μαχαίρι, spoon = το κουτάλι.
πεινάω | to be hungry | być głodnym | v | 😋 | {Πεινάω} πολύ! | I'm really hungry! | Jestem bardzo głodna! | [pináo] One verb: "I hunger".
διψάω | to be thirsty | chcieć pić | v | 🥤 | {Διψάω}, έχεις νερό; | I'm thirsty, do you have water? | Chce mi się pić, masz wodę? | [dhipsáo] Also one verb: "I thirst".
οι μεζέδες | small dishes; meze | przekąski; meze | mpl | 🍢 | Παραγγέλνουμε {μεζέδες} για όλους. | We'll order small dishes for everyone. | Zamawiamy przekąski dla wszystkich. | [mezédhes] Singular: ο μεζές. Shared, eaten slowly with ouzo or wine.
η γεύση | taste; flavour | smak | f | 👅 | Τι {γεύση} έχει το παγωτό; | What flavour is the ice cream? | Jaki smak ma lody? | [yéfsi]
`,
  },
  {
    id: 'u24',
    level: 'A2',
    emoji: '🏘️',
    title: { en: 'Flat & neighbourhood', pl: 'Mieszkanie i okolica' },
    items: `
η γειτονιά | neighbourhood | okolica; sąsiedztwo | f | 🏘️ | Μου αρέσει πολύ η {γειτονιά} μας. | I really like our neighbourhood. | Bardzo lubię naszą okolicę. | [yitoniá]
ο γείτονας / η γειτόνισσα | neighbour | sąsiad / sąsiadka | m | 👋 | Ο {γείτονας} μας έχει έναν σκύλο. | Our neighbour has a dog. | Nasz sąsiad ma psa. | [yítonas, yitónisa]
η πολυκατοικία | block of flats | blok | f | 🏢 | Μένουμε σε μια {πολυκατοικία} με έξι ορόφους. | We live in a six-storey block of flats. | Mieszkamy w sześciopiętrowym bloku. | [polikatikía] "Many homes".
ο όροφος | floor; storey | piętro | m | 🔢 | Σε ποιον {όροφο} μένεις; | Which floor do you live on? | Na którym piętrze mieszkasz? | [órofos] Ground floor = το ισόγειο.
το ασανσέρ | lift | winda | n | 🛗 | Το {ασανσέρ} δεν λειτουργεί. | The lift isn't working. | Winda nie działa. | [asansér] From French "ascenseur". Never changes.
οι σκάλες | stairs | schody | fpl | 🪜 | Ανεβαίνω τις {σκάλες} με τα πόδια. | I walk up the stairs. | Wchodzę po schodach. | [skáles] Plural, like Polish "schody".
η αυλή | yard; courtyard | podwórko | f | 🪴 | Τα παιδιά παίζουν στην {αυλή}. | The children are playing in the yard. | Dzieci bawią się na podwórku. | [avlí]
η μπουγάδα | laundry | pranie | f | 🧺 | Κάνω {μπουγάδα} κάθε Σάββατο. | I do the laundry every Saturday. | Robię pranie w każdą sobotę. | [bugháda] "Do the laundry" = κάνω μπουγάδα.
το πλυντήριο | washing machine | pralka | n | 🫧 | Το {πλυντήριο} κάνει πολύ θόρυβο. | The washing machine is very noisy. | Pralka strasznie hałasuje. | [plindírio] From πλένω (wash).
η κουρτίνα | curtain | zasłona | f | 🪟 | Κλείσε την {κουρτίνα}, έχει πολύ ήλιο. | Close the curtain, it's very sunny. | Zasłoń zasłonę, jest bardzo słonecznie. | [kurtína]
ο τοίχος | wall | ściana | m | 🧱 | Κρεμάμε τη φωτογραφία στον {τοίχο}. | We're hanging the photo on the wall. | Wieszamy zdjęcie na ścianie. | [tíchos]
το ντουλάπι | cupboard | szafka | n | 🗄️ | Τα ποτήρια είναι στο {ντουλάπι}. | The glasses are in the cupboard. | Szklanki są w szafce. | [dulápi] The wardrobe is η ντουλάπα.
μετακομίζω | to move (house) | przeprowadzać się | v | 📦 | Τον άλλο μήνα {μετακομίζουμε}. | Next month we're moving. | W przyszłym miesiącu się przeprowadzamy. | [metakomízo] μετα- = change, as in "metamorphosis".
νοικιάζω | to rent | wynajmować | v | 🔑 | {Νοικιάζω} ένα διαμέρισμα στο κέντρο. | I'm renting a flat in the centre. | Wynajmuję mieszkanie w centrum. | [nikiázo] Sign: ενοικιάζεται = for rent.
ο ιδιοκτήτης / η ιδιοκτήτρια | owner; landlord | właściciel / właścicielka | m | 🏠 | Ο {ιδιοκτήτης} θέλει το ενοίκιο μέχρι την πρώτη. | The landlord wants the rent by the first. | Właściciel chce czynsz do pierwszego. | [idhioktítis] ίδιος (own) + κτήμα (property).
ο θόρυβος | noise | hałas | m | 🔊 | Δεν μπορώ να κοιμηθώ με τόσο {θόρυβο}. | I can't sleep with so much noise. | Nie mogę spać przy takim hałasie. | [thórivos]
το πάρκο | park | park | n | 🌳 | Περπατάμε στο {πάρκο} κάθε απόγευμα. | We walk in the park every afternoon. | Spacerujemy po parku każdego popołudnia. | [párko]
η παιδική χαρά | playground | plac zabaw | f | 🛝 | Η {παιδική χαρά} είναι δίπλα στο σπίτι. | The playground is next to the house. | Plac zabaw jest obok domu. | [pedhikí chará] "Children's joy".
ο φούρνος | bakery; oven | piekarnia; piekarnik | m | 🥖 | Παίρνω ψωμί από τον {φούρνο}. | I get bread from the bakery. | Kupuję chleb w piekarni. | [fúrnos] Both "oven" and "bakery".
το περιβάλλον | surroundings; environment | otoczenie; środowisko | n | 🌿 | Το {περιβάλλον} εδώ είναι πολύ ήσυχο. | The surroundings here are very quiet. | Okolica jest tu bardzo spokojna. | [periválon]
ήσυχα | quietly; peacefully | cicho; spokojnie | adv | 🤫 | Μιλάτε πιο {ήσυχα}, το μωρό κοιμάται. | Speak more quietly, the baby is sleeping. | Mówcie ciszej, dziecko śpi. | [ísicha]
δικός μου / δική μου / δικό μου | my own; mine | mój (własny) | adj | 🔑 | Αυτό το βιβλίο είναι {δικό μου}. | This book is mine. | Ta książka jest moja. | [dhikós mu] Also δικό σου, δικό της…: Είναι δικό σου; = Czy to twoje?
`,
  },
  {
    id: 'u25',
    level: 'A2',
    emoji: '🚦',
    title: { en: 'Around town', pl: 'Po mieście' },
    items: `
η στάση | stop (bus) | przystanek | f | 🚏 | Πού είναι η {στάση} του λεωφορείου; | Where's the bus stop? | Gdzie jest przystanek autobusowy? | [stási] Also "attitude".
το φανάρι | traffic light; lantern | światła; latarnia | n | 🚦 | Στρίψε δεξιά στο {φανάρι}. | Turn right at the lights. | Skręć w prawo na światłach. | [fanári]
η γωνία | corner; angle | róg; kąt | f | 📐 | Το καφέ είναι στη {γωνία}. | The café is on the corner. | Kawiarnia jest na rogu. | [ghonía] Polygon, diagonal.
απέναντι | opposite | naprzeciwko | adv | ↔️ | Το φαρμακείο είναι {απέναντι} από την τράπεζα. | The pharmacy is opposite the bank. | Apteka jest naprzeciwko banku. | [apénandi]
δίπλα | next to | obok | adv | 👫 | Κάθισε {δίπλα} μου. | Sit next to me. | Usiądź obok mnie. | [dhípla] δίπλα σε / δίπλα μου.
μπροστά | in front | przed; z przodu | adv | ⬆️ | Σε περιμένω {μπροστά} στο μουσείο. | I'll wait for you in front of the museum. | Czekam na ciebie przed muzeum. | [brostá]
πίσω | behind; back | za; z tyłu | adv | ⬇️ | Το πάρκινγκ είναι {πίσω} από το ξενοδοχείο. | The car park is behind the hotel. | Parking jest za hotelem. | [píso] Also "back": γυρίζω πίσω.
πάνω | up; on; upstairs | na górze; na | adv | 🔼 | Τα κλειδιά είναι {πάνω} στο τραπέζι. | The keys are on the table. | Klucze leżą na stole. | [páno]
κάτω | down; under; downstairs | na dole; pod | adv | 🔽 | Η γάτα είναι {κάτω} από το κρεβάτι. | The cat is under the bed. | Kot jest pod łóżkiem. | [káto]
ανάμεσα | between | między | adv | ↕️ | Το σπίτι είναι {ανάμεσα} στην τράπεζα και τον φούρνο. | The house is between the bank and the bakery. | Dom jest między bankiem a piekarnią. | [anámesa]
στρίβω | to turn | skręcać | v | ↪️ | {Στρίψτε} αριστερά στη γωνία. | Turn left at the corner. | Proszę skręcić w lewo na rogu. | [strívo] Polite command: στρίψτε.
περπατάω | to walk | chodzić (pieszo); spacerować | v | 🚶 | {Περπατάμε} μέχρι την παραλία; | Shall we walk to the beach? | Pójdziemy pieszo na plażę? | [perpatáo] "On foot" = με τα πόδια.
το ποδήλατο | bicycle | rower | n | 🚲 | Πάω στη δουλειά με {ποδήλατο}. | I cycle to work. | Jeżdżę do pracy rowerem. | [podhílato] πόδι (foot) + ελαύνω (drive).
το πάρκινγκ | car park; parking | parking | n | 🅿️ | Υπάρχει {πάρκινγκ} κοντά; | Is there a car park nearby? | Czy jest w pobliżu parking? | [párking]
η κίνηση | traffic; movement | ruch (uliczny) | f | 🚗 | Έχει πολλή {κίνηση} το πρωί. | There's a lot of traffic in the morning. | Rano jest duży ruch. | [kínisi] Cinema = "moving pictures".
η γέφυρα | bridge | most | f | 🌉 | Περνάμε τη {γέφυρα} με τα πόδια. | We cross the bridge on foot. | Przechodzimy przez most pieszo. | [yéfira] The Rio–Antirrio bridge is one of the longest cable bridges in the world.
περνάω | to pass; to cross; to spend (time) | przechodzić; mijać; spędzać | v | 🚸 | {Περνάμε} τον δρόμο στο φανάρι. | We cross the road at the lights. | Przechodzimy przez ulicę na światłach. | [pernáo] Also "to have a time": περάσαμε τέλεια = we had a great time.
το ταχυδρομείο | post office | poczta | n | 📮 | Πάω στο {ταχυδρομείο} να στείλω ένα δέμα. | I'm going to the post office to send a parcel. | Idę na pocztę wysłać paczkę. | [tachidhromío] "Fast runner".
η είσοδος | entrance | wejście | f | 🚪 | Η {είσοδος} είναι από την άλλη πλευρά. | The entrance is on the other side. | Wejście jest z drugiej strony. | [ísodhos] Feminine despite -ος: η είσοδος, η έξοδος (exit).
η έξοδος | exit | wyjście | f | 🚪 | Πού είναι η {έξοδος}; | Where's the exit? | Gdzie jest wyjście? | [éksodhos] The Exodus. Also feminine.
χάνομαι | to get lost | gubić się | v | 🧭 | Πάντα {χάνομαι} σε αυτή την πόλη. | I always get lost in this city. | Zawsze się gubię w tym mieście. | [chánome] Passive of χάνω (lose).
`,
  },
  {
    id: 'u26',
    level: 'A2',
    emoji: '⚽',
    title: { en: 'Free time', pl: 'Czas wolny' },
    items: `
ο ελεύθερος χρόνος | free time | czas wolny | m | 🕹️ | Τι κάνεις στον {ελεύθερο χρόνο} σου; | What do you do in your free time? | Co robisz w wolnym czasie? | [eléftheros chrónos] ελεύθερος = free (Eleftherios = "Liberator").
το χόμπι | hobby | hobby | n | 🎯 | Ποιο είναι το {χόμπι} σου; | What's your hobby? | Jakie masz hobby? | [chóbi]
η ταινία | film; movie | film | f | 🎬 | Είδες την καινούργια {ταινία}; | Have you seen the new film? | Widziałaś nowy film? | [tenía] Also "ribbon, tape".
το σινεμά | cinema | kino | n | 🍿 | Πάμε {σινεμά} απόψε; | Shall we go to the cinema tonight? | Idziemy dziś do kina? | [sinemá] Greek summer cinemas are outdoors: θερινό σινεμά.
η συναυλία | concert | koncert | f | 🎤 | Η {συναυλία} αρχίζει στις δέκα. | The concert starts at ten. | Koncert zaczyna się o dziesiątej. | [sinavlía]
το τραγούδι | song | piosenka | n | 🎶 | Μου αρέσει αυτό το {τραγούδι}. | I like this song. | Lubię tę piosenkę. | [traghúdhi] Tragedy = "goat song".
τραγουδάω | to sing | śpiewać | v | 🎙️ | Η Μαρία {τραγουδάει} πολύ ωραία. | Maria sings beautifully. | Maria pięknie śpiewa. | [traghudháo]
χορεύω | to dance | tańczyć | v | 💃 | Ξέρεις να {χορεύεις} συρτάκι; | Can you dance the sirtaki? | Umiesz tańczyć sirtaki? | [chorévo] Choreography, chorus.
παίζω | to play | grać; bawić się | v | 🎲 | {Παίζουμε} τάβλι; | Shall we play backgammon? | Zagramy w tryktraka? | [pézo] Games and music: παίζω κιθάρα (no preposition).
το ποδόσφαιρο | football | piłka nożna | n | ⚽ | Ο αδερφός μου βλέπει {ποδόσφαιρο} κάθε Κυριακή. | My brother watches football every Sunday. | Mój brat ogląda piłkę w każdą niedzielę. | [podhósfero] πόδι (foot) + σφαίρα (ball).
κολυμπάω | to swim | pływać | v | 🏊 | {Κολυμπάω} κάθε πρωί στη θάλασσα. | I swim in the sea every morning. | Codziennie rano pływam w morzu. | [kolimbáo]
το τρέξιμο | running | bieganie | n | 🏃‍♀️ | Το {τρέξιμο} με χαλαρώνει. | Running relaxes me. | Bieganie mnie odpręża. | [tréksimo] τρέχω = to run.
η βόλτα | walk; drive; stroll | spacer; przejażdżka | f | 🚶‍♂️ | Πάμε μια {βόλτα}; | Shall we go for a walk? | Idziemy na spacer? | [vólta] The evening stroll is a Greek institution.
η εκδρομή | excursion; day trip | wycieczka | f | 🚌 | Την Κυριακή πάμε {εκδρομή} στους Δελφούς. | On Sunday we're going on a trip to Delphi. | W niedzielę jedziemy na wycieczkę do Delf. | [ekdhromí]
η παρέα | company; group of friends | towarzystwo; paczka | f | 🍻 | Έχω μια πολύ καλή {παρέα}. | I have a really good group of friends. | Mam bardzo fajną paczkę znajomych. | [paréa] Very Greek: going out "με την παρέα".
η γιορτή | celebration; name day | święto; imieniny | f | 🎊 | Αύριο έχω τη {γιορτή} μου! | Tomorrow is my name day! | Jutro mam imieniny! | [yortí] Name days matter more than birthdays to many Greeks — as in Poland!
βαριέμαι | to be bored; can't be bothered | nudzić się; nie chcieć się | v | 🥱 | {Βαριέμαι} να μαγειρέψω σήμερα. | I can't be bothered to cook today. | Nie chce mi się dziś gotować. | [varyéme] Like Polish "nie chce mi się" — one of the most useful Greek verbs.
διασκεδάζω | to have fun | bawić się | v | 🥳 | {Διασκεδάσαμε} πολύ χθες! | We had a lot of fun yesterday! | Świetnie się wczoraj bawiliśmy! | [dhiaskedházo]
ζωγραφίζω | to paint; to draw | malować; rysować | v | 🖌️ | Η κόρη της {ζωγραφίζει} υπέροχα. | Her daughter paints beautifully. | Jej córka pięknie maluje. | [zoghrafízo] "Write life" (ζωή + γράφω).
η κιθάρα | guitar | gitara | f | 🎸 | Παίζω {κιθάρα} εδώ και πέντε χρόνια. | I've played the guitar for five years. | Gram na gitarze od pięciu lat. | [kithára] The Greek κιθάρα gave us "guitar". Greek instrument: το μπουζούκι.
το βιβλιοπωλείο | bookshop | księgarnia | n | 📚 | Περνάω ώρες στο {βιβλιοπωλείο}. | I spend hours in the bookshop. | Spędzam godziny w księgarni. | [vivliopolío] βιβλίο + πουλάω (sell).
`,
  },
  {
    id: 'u27',
    level: 'A2',
    emoji: '💗',
    title: { en: 'Feelings & character', pl: 'Uczucia i charakter' },
    items: `
χαρούμενος / χαρούμενη / χαρούμενο | happy; cheerful | wesoły; szczęśliwy | adj | 😊 | Σήμερα είμαι πολύ {χαρούμενη}. | Today I'm very happy. | Dziś jestem bardzo szczęśliwa. | [charúmenos] η χαρά = joy.
λυπημένος / λυπημένη / λυπημένο | sad | smutny | adj | 😢 | Γιατί είσαι {λυπημένη}; | Why are you sad? | Dlaczego jesteś smutna? | [lipiménos]
θυμωμένος / θυμωμένη / θυμωμένο | angry | zły; rozgniewany | adj | 😠 | Είναι {θυμωμένος} μαζί μου. | He's angry with me. | Jest na mnie zły. | [thimoménos]
αγχωμένος / αγχωμένη / αγχωμένο | stressed; anxious | zestresowany | adj | 😰 | Είμαι {αγχωμένη} για τις εξετάσεις. | I'm stressed about the exams. | Stresuję się egzaminami. | [anchoménos] το άγχος = stress (a very common word).
ευτυχισμένος / ευτυχισμένη / ευτυχισμένο | happy (deeply) | szczęśliwy | adj | 🥰 | Είμαστε πολύ {ευτυχισμένοι} μαζί. | We're very happy together. | Jesteśmy razem bardzo szczęśliwi. | [eftichizménos] Life-happy; χαρούμενος is more "cheerful".
φοβάμαι | to be afraid | bać się | v | 😨 | {Φοβάμαι} τα σκυλιά. | I'm afraid of dogs. | Boję się psów. | [fováme] Phobia. Like θυμάμαι: φοβάμαι, φοβάσαι, φοβάται…
ανησυχώ | to worry | martwić się | v | 😟 | Μην {ανησυχείς}, όλα θα πάνε καλά. | Don't worry, everything will be fine. | Nie martw się, wszystko będzie dobrze. | [anisichó]
νιώθω | to feel | czuć (się) | v | 💭 | Πώς {νιώθεις} σήμερα; | How are you feeling today? | Jak się dziś czujesz? | [nyótho] Also αισθάνομαι (more formal).
ερωτευμένος / ερωτευμένη / ερωτευμένο | in love | zakochany | adj | 😍 | Είναι {ερωτευμένη} με έναν Έλληνα. | She's in love with a Greek man. | Jest zakochana w Greku. | [erotevménos] ο έρωτας = romantic love (Eros).
ο έρωτας | (romantic) love | miłość (zakochanie) | m | 💘 | Ο πρώτος {έρωτας} δεν ξεχνιέται. | You never forget your first love. | Pierwszej miłości się nie zapomina. | [érotas] Greek has two loves: ο έρωτας (passion) and η αγάπη (love, care).
η αγάπη | love | miłość | f | ❤️ | Η {αγάπη} της μητέρας. | A mother's love. | Miłość matki. | [aghápi] Also "darling": αγάπη μου = my love.
ντρέπομαι | to be shy; to be ashamed | wstydzić się | v | 😳 | Μην {ντρέπεσαι}, μίλα! | Don't be shy, speak! | Nie wstydź się, mów! | [drépome]
έξυπνος / έξυπνη / έξυπνο | clever; smart | mądry; bystry | adj | 🧠 | Είναι πολύ {έξυπνο} παιδί. | He's a very clever child. | To bardzo bystre dziecko. | [éksipnos] Literally "awake" (ξυπνάω = wake up).
ευγενικός / ευγενική / ευγενικό | polite; kind | uprzejmy; miły | adj | 🙏 | Ο σερβιτόρος ήταν πολύ {ευγενικός}. | The waiter was very polite. | Kelner był bardzo uprzejmy. | [evyenikós] "Well-born" — like the name Eugene.
συμπαθητικός / συμπαθητική / συμπαθητικό | nice; likeable | sympatyczny | adj | 🙂 | Ο καινούργιος γείτονας είναι {συμπαθητικός}. | The new neighbour is nice. | Nowy sąsiad jest sympatyczny. | [simbathitikós] Like Polish "sympatyczny" — not English "sympathetic"!
αστείος / αστεία / αστείο | funny | zabawny; śmieszny | adj | 😂 | Ο μπαμπάς μου είναι πολύ {αστείος}. | My dad is very funny. | Mój tata jest bardzo zabawny. | [astíos] Joke = το αστείο.
τεμπέλης / τεμπέλα / τεμπέλικο | lazy | leniwy | adj | 🦥 | Δεν είμαι {τεμπέλα}, απλώς είμαι κουρασμένη! | I'm not lazy, I'm just tired! | Nie jestem leniwa, jestem po prostu zmęczona! | [tembélis, tembéla] From Turkish.
υπομονετικός / υπομονετική / υπομονετικό | patient | cierpliwy | adj | ⏳ | Πρέπει να είσαι {υπομονετική} με τα ελληνικά. | You have to be patient with Greek. | Z greckim trzeba być cierpliwą. | [ipomonetikós] η υπομονή = patience.
γελάω | to laugh | śmiać się | v | 😆 | Γιατί {γελάς}; | Why are you laughing? | Dlaczego się śmiejesz? | [yeláo]
κλαίω | to cry | płakać | v | 😭 | Το μωρό {κλαίει} όλη νύχτα. | The baby cries all night. | Dziecko płacze całą noc. | [kléo] κλαίω, κλαις, κλαίει, κλαίμε, κλαίτε, κλαίνε.
χαίρομαι | to be glad | cieszyć się | v | 😄 | {Χαίρομαι} πολύ που ήρθες! | I'm so glad you came! | Bardzo się cieszę, że przyszłaś! | [chérome] Χάρηκα = I was glad (to meet you).
μόνος / μόνη / μόνο | alone; on your own | sam; sama | adj | 🧍 | Μένω {μόνη} μου. | I live alone. | Mieszkam sama. | [mónos] μόνος μου = sam, by myself. The adverb μόνο = only.
χειρότερος / χειρότερη / χειρότερο | worse; worst | gorszy; najgorszy | adj | 👎 | Ο καιρός σήμερα είναι {χειρότερος} από χθες. | The weather today is worse than yesterday. | Pogoda jest dziś gorsza niż wczoraj. | [chiróteros] από = than: χειρότερος από… = gorszy niż…
`,
  },
  {
    id: 'u28',
    level: 'A2',
    emoji: '📱',
    title: { en: 'Technology', pl: 'Technologia' },
    items: `
το κινητό | mobile phone | komórka | n | 📱 | Πού είναι το {κινητό} μου; | Where's my mobile? | Gdzie jest moja komórka? | [kinitó] "The movable (phone)".
ο υπολογιστής | computer | komputer | m | 💻 | Ο {υπολογιστής} μου είναι πολύ αργός. | My computer is very slow. | Mój komputer jest bardzo wolny. | [ipoloyistís] "Calculator". Laptop: το λάπτοπ.
το ίντερνετ | internet | internet | n | 🌐 | Δεν έχει {ίντερνετ} εδώ. | There's no internet here. | Nie ma tu internetu. | [ínternet] Also το διαδίκτυο (formal).
το μήνυμα | message | wiadomość | n | 💬 | Σου έστειλα ένα {μήνυμα}. | I sent you a message. | Wysłałam ci wiadomość. | [mínima] -μα: τα μηνύματα.
η εφαρμογή | app; application | aplikacja | f | 📲 | Κατέβασε αυτή την {εφαρμογή}. | Download this app. | Pobierz tę aplikację. | [efarmoyí]
ο κωδικός | password; code | hasło; kod | m | 🔐 | Ποιος είναι ο {κωδικός} για το wifi; | What's the wifi password? | Jakie jest hasło do wifi? | [kodhikós]
η οθόνη | screen | ekran | f | 🖥️ | Η {οθόνη} του κινητού μου έσπασε. | My phone screen broke. | Pękł mi ekran w telefonie. | [othóni]
ο φορτιστής | charger | ładowarka | m | 🔌 | Έχεις έναν {φορτιστή}; | Do you have a charger? | Masz ładowarkę? | [fortistís] φορτίζω = to charge.
η μπαταρία | battery | bateria | f | 🔋 | Η {μπαταρία} τελειώνει. | The battery is running out. | Bateria się kończy. | [bataría]
κατεβάζω | to download; to take down | ściągać; pobierać | v | ⬇️ | {Κατεβάζω} τη φωτογραφία. | I'm downloading the photo. | Pobieram zdjęcie. | [katevázo] κατεβαίνω = to go down.
ανεβάζω | to upload; to post; to take up | wrzucać; zamieszczać | v | ⬆️ | {Ανέβασε} τις φωτογραφίες στο ίντερνετ. | She posted the photos online. | Wrzuciła zdjęcia do internetu. | [anevázo] ανεβαίνω = to go up.
το ιμέιλ | email | e-mail | n | 📧 | Θα σου στείλω ένα {ιμέιλ}. | I'll send you an email. | Wyślę ci maila. | [iméil] Often just written "email". Formally: ηλεκτρονικό ταχυδρομείο.
η ιστοσελίδα | website | strona internetowa | f | 🌐 | Δες την {ιστοσελίδα} του μουσείου. | Look at the museum's website. | Zobacz stronę muzeum. | [istoselídha] ιστός (web) + σελίδα (page).
κάνω κλικ | to click | klikać | phr | 🖱️ | {Κάνε κλικ} εδώ. | Click here. | Kliknij tutaj. | [káno klik]
δουλεύει | it works | działa | v | ✅ | Ο υπολογιστής δεν {δουλεύει}. | The computer isn't working. | Komputer nie działa. | [dhulévi] Machines "work" in Greek too. Formal: λειτουργεί.
χαλάω | to break (down); to spoil | psuć (się) | v | 🛠️ | Το πλυντήριο {χάλασε} πάλι. | The washing machine has broken down again. | Pralka znowu się zepsuła. | [chaláo] χαλασμένος = broken, out of order.
η φωτογραφική μηχανή | camera | aparat fotograficzny | f | 📷 | Ξέχασα τη {φωτογραφική μηχανή}! | I forgot the camera! | Zapomniałam aparatu! | [fotoghrafikí michaní]
τα μέσα κοινωνικής δικτύωσης | social media | media społecznościowe | npl | 📣 | Περνάω πολύ χρόνο στα {μέσα κοινωνικής δικτύωσης}. | I spend a lot of time on social media. | Spędzam dużo czasu w mediach społecznościowych. | [mésa kinonikís dhiktíosis] In speech often just "τα σόσιαλ".
η βιντεοκλήση | video call | rozmowa wideo | f | 🤳 | Κάνουμε {βιντεοκλήση} κάθε Κυριακή. | We have a video call every Sunday. | Co niedzielę rozmawiamy przez wideo. | [videoklísi]
ψάχνω στο ίντερνετ | to search online | szukać w internecie | phr | 🔍 | Θα το {ψάξω στο ίντερνετ}. | I'll look it up online. | Sprawdzę to w internecie. | [psáchno sto ínternet] Also: το γκουγκλάρω.
η τεχνητή νοημοσύνη | artificial intelligence | sztuczna inteligencja | f | 🤖 | Η {τεχνητή νοημοσύνη} αλλάζει τα πάντα. | Artificial intelligence is changing everything. | Sztuczna inteligencja zmienia wszystko. | [technití noimosíni]
`,
  },
  {
    id: 'u29',
    level: 'A2',
    emoji: '🩺',
    title: { en: "At the doctor's", pl: 'U lekarza' },
    items: `
ο γιατρός / η γιατρός | doctor | lekarz / lekarka | m | 🧑‍⚕️ | Πρέπει να πας στον {γιατρό}. | You need to go to the doctor. | Musisz iść do lekarza. | [yatrós] Psychiatrist = "soul doctor". The same word for women: η γιατρός.
το ραντεβού | appointment; date | wizyta; randka | n | 📅 | Έχω {ραντεβού} με τον γιατρό στις πέντε. | I have a doctor's appointment at five. | Mam wizytę u lekarza o piątej. | [randevú] From French "rendez-vous". Also a romantic date.
ο πόνος | pain | ból | m | 🤕 | Έχω έναν δυνατό {πόνο} στην πλάτη. | I have a sharp pain in my back. | Mam silny ból pleców. | [pónos]
ο βήχας | cough | kaszel | m | 😷 | Έχω {βήχα} εδώ και μια εβδομάδα. | I've had a cough for a week. | Mam kaszel od tygodnia. | [víchas]
η συνταγή | prescription; recipe | recepta; przepis | f | 📄 | Ο γιατρός μου έδωσε μια {συνταγή}. | The doctor gave me a prescription. | Lekarz dał mi receptę. | [sindayí] Also a cooking recipe — like Polish "przepis" and "recepta" in one.
το φάρμακο | medicine | lek | n | 💊 | Παίρνω αυτό το {φάρμακο} δύο φορές τη μέρα. | I take this medicine twice a day. | Biorę ten lek dwa razy dziennie. | [fármako] Pharmacy.
η αλλεργία | allergy | alergia | f | 🤧 | Έχω {αλλεργία} στη γύρη. | I'm allergic to pollen. | Mam alergię na pyłki. | [aleryía] "Allergic to" = αλλεργία σε.
ο ασθενής / η ασθενής | patient | pacjent / pacjentka | m | 🛏️ | Ο {ασθενής} περιμένει στον διάδρομο. | The patient is waiting in the corridor. | Pacjent czeka na korytarzu. | [asthenís] "Without strength".
το ασθενοφόρο | ambulance | karetka | n | 🚑 | Καλέστε ένα {ασθενοφόρο}! | Call an ambulance! | Wezwijcie karetkę! | [asthenofóro] Emergency number: 112 (or 166 for an ambulance).
η εξέταση | examination; test | badanie | f | 🔬 | Πρέπει να κάνεις μια {εξέταση} αίματος. | You need to have a blood test. | Musisz zrobić badanie krwi. | [eksétasi] το αίμα = blood.
το αίμα | blood | krew | n | 🩸 | Δίνω {αίμα} μία φορά τον χρόνο. | I give blood once a year. | Oddaję krew raz w roku. | [éma] Haemoglobin. -μα, so neuter.
ο οδοντίατρος / η οδοντίατρος | dentist | dentysta / dentystka | m | 🦷 | Φοβάμαι τον {οδοντίατρο}. | I'm afraid of the dentist. | Boję się dentysty. | [odhondíatros] δόντι (tooth) + γιατρός.
ζαλίζομαι | to feel dizzy | mieć zawroty głowy | v | 😵 | {Ζαλίζομαι} όταν σηκώνομαι. | I feel dizzy when I stand up. | Kręci mi się w głowie, kiedy wstaję. | [zalízome]
το τραύμα | wound; injury | rana; uraz | n | 🩹 | Το {τραύμα} δεν είναι σοβαρό. | The wound isn't serious. | Rana nie jest poważna. | [trávma] Trauma.
σοβαρός / σοβαρή / σοβαρό | serious | poważny | adj | ⚠️ | Δεν είναι κάτι {σοβαρό}. | It's nothing serious. | To nic poważnego. | [sovarós] Σοβαρά; = Seriously?
η ασφάλεια | insurance; safety | ubezpieczenie; bezpieczeństwo | f | 🛡️ | Έχεις ταξιδιωτική {ασφάλεια}; | Do you have travel insurance? | Masz ubezpieczenie podróżne? | [asfália] Also "safety", and a fuse.
νιώθω καλύτερα | I feel better | czuję się lepiej | phr | 🙂 | Σήμερα {νιώθω καλύτερα}. | Today I feel better. | Dziś czuję się lepiej. | [nyótho kalítera]
το θερμόμετρο | thermometer | termometr | n | 🌡️ | Πού είναι το {θερμόμετρο}; | Where's the thermometer? | Gdzie jest termometr? | [thermómetro]
η κούραση | tiredness; fatigue | zmęczenie | f | 😮‍💨 | Νιώθω μεγάλη {κούραση}. | I feel very tired. | Czuję się bardzo zmęczona. | [kúrasi]
η εφημερία | on-call (pharmacy, hospital) | dyżur | f | 🌙 | Ποιο φαρμακείο έχει {εφημερία} απόψε; | Which pharmacy is on duty tonight? | Która apteka ma dziś dyżur? | [efimería] Pharmacies take turns staying open at night.
κάνω εμβόλιο | to get vaccinated | szczepić się | phr | 💉 | Πρέπει να {κάνω εμβόλιο} πριν το ταξίδι. | I need to get vaccinated before the trip. | Muszę się zaszczepić przed podróżą. | [káno emvólio]
`,
  },
  {
    id: 'u30',
    level: 'A2',
    emoji: '👩‍⚕️',
    title: { en: 'Jobs', pl: 'Zawody' },
    items: `
το επάγγελμα | profession | zawód | n | 💼 | Τι {επάγγελμα} κάνεις; | What do you do for a living? | Jaki masz zawód? | [epángelma] Also: Τι δουλειά κάνεις;
ο μηχανικός / η μηχανικός | engineer; mechanic | inżynier; mechanik | m | 👷 | Ο αδερφός μου είναι {μηχανικός}. | My brother is an engineer. | Mój brat jest inżynierem. | [michanikós] No article after είμαι: είμαι γιατρός (like Polish).
ο νοσηλευτής / η νοσηλεύτρια | nurse | pielęgniarz / pielęgniarka | m | 👩‍⚕️ | Η {νοσηλεύτρια} είναι πολύ καλή. | The nurse is very good. | Pielęgniarka jest bardzo dobra. | [nosileftís, nosiléftria]
ο δικηγόρος / η δικηγόρος | lawyer | prawnik / prawniczka | m | ⚖️ | Χρειάζομαι έναν καλό {δικηγόρο}. | I need a good lawyer. | Potrzebuję dobrego prawnika. | [dhikighóros] δίκη (trial) + αγορεύω (speak in public).
ο μάγειρας / η μαγείρισσα | cook; chef | kucharz / kucharka | m | 👨‍🍳 | Ο {μάγειρας} της ταβέρνας είναι από την Κρήτη. | The tavern's cook is from Crete. | Kucharz z tawerny jest z Krety. | [máyiras]
ο πωλητής / η πωλήτρια | shop assistant; seller | sprzedawca / sprzedawczyni | m | 🛒 | Η {πωλήτρια} με βοήθησε πολύ. | The shop assistant helped me a lot. | Sprzedawczyni bardzo mi pomogła. | [politís, polítria] From πουλάω.
ο οδηγός / η οδηγός | driver; guide | kierowca; przewodnik | m | 🚕 | Ο {οδηγός} του ταξί μιλάει αγγλικά. | The taxi driver speaks English. | Taksówkarz mówi po angielsku. | [odhighós] Also a guidebook.
ο αστυνομικός / η αστυνομικός | police officer | policjant / policjantka | m | 👮 | Ρώτα τον {αστυνομικό}. | Ask the police officer. | Zapytaj policjanta. | [astinomikós] η αστυνομία = police (άστυ = town).
ο υπάλληλος / η υπάλληλος | employee; clerk | pracownik; urzędnik | m | 🧑‍💼 | Είμαι {υπάλληλος} σε τράπεζα. | I'm a bank clerk. | Jestem urzędniczką w banku. | [ipálilos] Public servant: δημόσιος υπάλληλος.
ο αρχιτέκτονας / η αρχιτέκτονας | architect | architekt / architektka | m | 📐 | Η φίλη μου είναι {αρχιτέκτονας}. | My friend is an architect. | Moja przyjaciółka jest architektką. | [architéktonas] "Chief builder".
ο ηθοποιός / η ηθοποιός | actor; actress | aktor / aktorka | m | 🎭 | Είναι γνωστή {ηθοποιός}. | She's a well-known actress. | Jest znaną aktorką. | [ithopiós]
ο ψαράς | fisherman | rybak | m | 🎣 | Ο {ψαράς} φέρνει φρέσκα ψάρια κάθε πρωί. | The fisherman brings fresh fish every morning. | Rybak przywozi świeże ryby każdego ranka. | [psarás] From το ψάρι.
ο αγρότης / η αγρότισσα | farmer | rolnik / rolniczka | m | 👩‍🌾 | Ο παππούς μου ήταν {αγρότης}. | My grandfather was a farmer. | Mój dziadek był rolnikiem. | [aghrótis] ο αγρός = field (agriculture).
ο προγραμματιστής / η προγραμματίστρια | programmer | programista / programistka | m | 👩‍💻 | Δουλεύω ως {προγραμματίστρια}. | I work as a programmer. | Pracuję jako programistka. | [proghramatistís, proghramatístria] ως = as.
άνεργος / άνεργη / άνεργο | unemployed | bezrobotny | adj | 📉 | Είναι {άνεργος} εδώ και έναν χρόνο. | He's been unemployed for a year. | Jest bezrobotny od roku. | [ánerghos] αν- (without) + έργο (work).
η σύνταξη | pension; syntax | emerytura; składnia | f | 👵 | Η γιαγιά παίρνει μια μικρή {σύνταξη}. | Grandma gets a small pension. | Babcia dostaje małą emeryturę. | [síndaksi] Retired = συνταξιούχος.
δουλεύω από το σπίτι | to work from home | pracować z domu | phr | 🏡 | Τρεις μέρες την εβδομάδα {δουλεύω από το σπίτι}. | Three days a week I work from home. | Trzy dni w tygodniu pracuję z domu. | [dhulévo apó to spíti]
το ωράριο | working hours; timetable | godziny pracy; grafik | n | 🕘 | Έχω πολύ καλό {ωράριο}. | I have very good working hours. | Mam bardzo dobre godziny pracy. | [orário] From η ώρα.
η βάρδια | shift | zmiana | f | 🌓 | Αύριο έχω νυχτερινή {βάρδια}. | Tomorrow I'm on the night shift. | Jutro mam nocną zmianę. | [várdhia]
προσλαμβάνω | to hire | zatrudniać | v | 🤝 | Η εταιρεία {προσλαμβάνει} νέους υπαλλήλους. | The company is hiring new staff. | Firma zatrudnia nowych pracowników. | [prozlamváno] Fired = απολύθηκε.
ελεύθερος επαγγελματίας | freelancer; self-employed | samozatrudniony; freelancer | phr | 🧾 | Είμαι {ελεύθερος επαγγελματίας}. | I'm self-employed. | Prowadzę własną działalność. | [eléftheros epangelmatías]
`,
  },
  {
    id: 'u31',
    level: 'A2',
    emoji: '💐',
    title: { en: 'Relationships & celebrations', pl: 'Relacje i uroczystości' },
    items: `
ο γάμος | wedding; marriage | ślub; małżeństwo | m | 💒 | Ο {γάμος} τους είναι τον Ιούνιο. | Their wedding is in June. | Ich ślub jest w czerwcu. | [ghámos] Monogamy, polygamy.
παντρεύομαι | to get married | brać ślub; żenić się; wychodzić za mąż | v | 💍 | {Παντρεύονται} τον άλλο μήνα. | They're getting married next month. | Biorą ślub w przyszłym miesiącu. | [pandrévome] One verb for both "żenić się" and "wychodzić za mąż".
ο αρραβώνας | engagement | zaręczyny | m | 💍 | Ο {αρραβώνας} ήταν μεγάλη έκπληξη. | The engagement was a big surprise. | Zaręczyny były wielką niespodzianką. | [aravónas] Fiancé(e): ο αρραβωνιαστικός / η αρραβωνιαστικιά.
η γυναίκα μου / ο άντρας μου | my wife / my husband | moja żona / mój mąż | phr | 💑 | Από εδώ η {γυναίκα μου}, η Άννα. | This is my wife, Anna. | To moja żona, Anna. | [i yinéka mu, o ándras mu]
το ζευγάρι | couple; pair | para | n | 👫 | Είναι ωραίο {ζευγάρι}. | They're a lovely couple. | Są ładną parą. | [zevghári] Also a pair of shoes.
χωρίζω | to separate; to break up | rozstawać się; rozwodzić się | v | 💔 | Ο Νίκος και η Μαρία {χώρισαν}. | Nikos and Maria have split up. | Nikos i Maria się rozstali. | [chorízo] Divorced = χωρισμένος / χωρισμένη. From χωρίς (without).
γνωρίζω | to meet; to get to know; to know | poznawać; znać | v | 🤝 | Πού {γνωριστήκατε}; | Where did you meet? | Gdzie się poznaliście? | [ghnorízo] Diagnosis, gnosis. Γνωρίζω τον Νίκο = znam Nikosa.
το πάρτι | party | impreza | n | 🎉 | Κάνουμε {πάρτι} το Σάββατο. | We're having a party on Saturday. | W sobotę robimy imprezę. | [párti] Never changes.
καλώ | to invite; to call | zapraszać; wzywać | v | 💌 | Σε {καλώ} στα γενέθλιά μου. | I'm inviting you to my birthday. | Zapraszam cię na moje urodziny. | [kaló] η πρόσκληση = invitation.
τα γενέθλια | birthday | urodziny | npl | 🎂 | Πότε έχεις {γενέθλια}; | When is your birthday? | Kiedy masz urodziny? | [yenéthlia] Plural, like Polish "urodziny". Genesis, gene.
η ονομαστική γιορτή | name day | imieniny | f | 🎈 | Σήμερα είναι η {ονομαστική γιορτή} της Ελένης. | Today is Eleni's name day. | Dziś są imieniny Eleni. | [onomastikí yortí] In speech just η γιορτή. Friends drop by uninvited — like Polish imieniny.
το Πάσχα | Easter | Wielkanoc | n | 🐣 | Το {Πάσχα} πάμε στο χωριό. | At Easter we go to the village. | Na Wielkanoc jedziemy na wieś. | [páscha] The biggest Greek holiday. Greeting: Χριστός Ανέστη! — Αληθώς Ανέστη!
τα Χριστούγεννα | Christmas | Boże Narodzenie | npl | 🎄 | Καλά {Χριστούγεννα}! | Merry Christmas! | Wesołych Świąt! | [christúyena] "Christ's birth". Plural.
η Πρωτοχρονιά | New Year's Day | Nowy Rok | f | 🎆 | Καλή {Πρωτοχρονιά}! | Happy New Year! | Szczęśliwego Nowego Roku! | [protochroniá] "First of the year". The New Year's cake (βασιλόπιτα) hides a lucky coin.
η έκπληξη | surprise | niespodzianka | f | 🎁 | Τι {έκπληξη}! | What a surprise! | Co za niespodzianka! | [ékpliksi]
γιορτάζω | to celebrate | świętować; obchodzić | v | 🥂 | Πώς {γιορτάζετε} τα Χριστούγεννα; | How do you celebrate Christmas? | Jak obchodzicie Boże Narodzenie? | [yortázo] Also "to have one's name day": Σήμερα γιορτάζει ο Γιώργος.
φιλάω | to kiss | całować | v | 😘 | Τον {φίλησε} στο μάγουλο. | She kissed him on the cheek. | Pocałowała go w policzek. | [filáo] το φιλί = kiss. Greeks greet friends with two kisses.
αγκαλιάζω | to hug | przytulać | v | 🤗 | Η γιαγιά με {αγκάλιασε} σφιχτά. | Grandma hugged me tight. | Babcia mocno mnie przytuliła. | [angaliázo] η αγκαλιά = hug; arms.
ο καλεσμένος / η καλεσμένη | guest | gość | m | 🙋 | Ήρθαν πενήντα {καλεσμένοι}. | Fifty guests came. | Przyszło pięćdziesięciu gości. | [kalezménos] "The invited one".
η σχέση | relationship; connection | związek; relacja | f | 💞 | Είναι σε {σχέση} εδώ και δύο χρόνια. | She's been in a relationship for two years. | Jest w związku od dwóch lat. | [schési] Δεν έχει σχέση = it has nothing to do with it.
μαλώνω | to argue; to tell off | kłócić się; besztać | v | 😤 | Μην {μαλώνετε}, παιδιά! | Don't argue, kids! | Nie kłóćcie się, dzieci! | [malóno]
`,
  },
  {
    id: 'u32',
    level: 'A2',
    emoji: '⌛',
    title: { en: 'Talking about time', pl: 'Mówienie o czasie' },
    items: `
ο Ιανουάριος | January | styczeń | m | ❄️ | Τον {Ιανουάριο} κάνει κρύο. | It's cold in January. | W styczniu jest zimno. | [ianuários] Months are masculine. In speech also ο Γενάρης.
ο Μάιος | May | maj | m | 🌼 | Τον {Μάιο} τα λουλούδια είναι παντού. | In May there are flowers everywhere. | W maju wszędzie są kwiaty. | [máios] Also ο Μάης. On 1 May Greeks make flower wreaths.
ο Αύγουστος | August | sierpień | m | ☀️ | Τον {Αύγουστο} όλοι είναι σε διακοπές. | In August everyone is on holiday. | W sierpniu wszyscy są na urlopie. | [ávghustos] 15 August is a huge holiday.
ο Δεκέμβριος | December | grudzień | m | 🎄 | Τον {Δεκέμβριο} η πόλη έχει χριστουγεννιάτικα φώτα. | In December the city has Christmas lights. | W grudniu miasto ma świąteczne światełka. | [dhekémvrios] Most month names are close to English.
πριν από | ago; before | temu; przed | prep | ⏪ | Ήρθα στην Ελλάδα {πριν από} δύο χρόνια. | I came to Greece two years ago. | Przyjechałam do Grecji dwa lata temu. | [prin apó] "Ago" comes first in Greek: πριν από δύο χρόνια = dwa lata temu.
σε | in (time from now) | za | prep | ⏩ | Το τρένο φεύγει {σε} δέκα λεπτά. | The train leaves in ten minutes. | Pociąg odjeżdża za dziesięć minut. | [se] σε δύο μέρες = za dwa dni.
εδώ και | for (until now) | od (jakiegoś czasu) | phr | ⏳ | Μένω εδώ {εδώ και} πέντε χρόνια. | I've lived here for five years. | Mieszkam tu od pięciu lat. | [edhó ke] Present tense + εδώ και, exactly like Polish "mieszkam tu od…".
μέχρι | until; up to | do; aż do | prep | 🔚 | Δουλεύω {μέχρι} τις πέντε. | I work until five. | Pracuję do piątej. | [méchri]
από… μέχρι | from… to | od… do | phr | ↔️ | Το μαγαζί είναι ανοιχτό {από} τις εννιά μέχρι τις εννιά. | The shop is open from nine to nine. | Sklep jest otwarty od dziewiątej do dziewiątej. | [apó… méchri]
νωρίτερα | earlier | wcześniej | adv | ⏮️ | Ήρθα λίγο {νωρίτερα}. | I came a bit earlier. | Przyszłam trochę wcześniej. | [norítera]
αργότερα | later | później | adv | ⏭️ | Τα λέμε {αργότερα}! | See you later! | Do zobaczenia później! | [arghótera]
ακόμα / ακόμη | still; yet; even | jeszcze; nadal | adv | 🔁 | Δεν έχω φάει {ακόμα}. | I haven't eaten yet. | Jeszcze nie jadłam. | [akóma] Both spellings are common.
ήδη | already | już | adv | ✔️ | Έχω {ήδη} πληρώσει. | I've already paid. | Już zapłaciłam. | [ídhi] Also κιόλας.
αμέσως | immediately; right away | natychmiast; od razu | adv | ⚡ | Έλα {αμέσως}! | Come right away! | Przyjdź natychmiast! | [amésos]
σύντομα | soon | wkrótce; niedługo | adv | 🔜 | Θα σε δω {σύντομα}! | I'll see you soon! | Do zobaczenia wkrótce! | [síndoma]
φέτος | this year | w tym roku | adv | 📆 | {Φέτος} θα πάμε στην Κρήτη. | This year we'll go to Crete. | W tym roku pojedziemy na Kretę. | [fétos] Last year = πέρσι.
πέρσι | last year | w zeszłym roku | adv | ⬅️ | {Πέρσι} ήμασταν στη Ρόδο. | Last year we were in Rhodes. | W zeszłym roku byliśmy na Rodos. | [pérsi]
απόψε | tonight | dziś wieczorem | adv | 🌙 | {Απόψε} τρώμε έξω. | Tonight we're eating out. | Dziś wieczorem jemy na mieście. | [apópse]
προχθές | the day before yesterday | przedwczoraj | adv | ⏮️ | Τον είδα {προχθές}. | I saw him the day before yesterday. | Widziałam go przedwczoraj. | [prochthés] The day after tomorrow: μεθαύριο.
η εποχή | season; era | pora roku; epoka | f | 🍁 | Ποια {εποχή} σου αρέσει πιο πολύ; | Which season do you like best? | Którą porę roku lubisz najbardziej? | [epochí] Epoch.
στις | at (time) | o (godzinie) | prep | 🕒 | Το λεωφορείο έρχεται {στις} τρεις και μισή. | The bus comes at half past three. | Autobus przyjeżdża o wpół do czwartej. | [stis] σε + τις (ώρες). 3:30 = τρεις και μισή, 3:45 = τέσσερις παρά τέταρτο.
τελευταίος / τελευταία / τελευταίο | last | ostatni | adj | 🔚 | Είναι το {τελευταίο} λεωφορείο. | It's the last bus. | To ostatni autobus. | [teleftéos]
επόμενος / επόμενη / επόμενο | next | następny | adj | ⏭️ | Κατεβαίνω στην {επόμενη} στάση. | I'm getting off at the next stop. | Wysiadam na następnym przystanku. | [epómenos]
πια | any more; (no) longer | już (nie) | adv | 🛑 | Δεν μένω {πια} εκεί. | I don't live there any more. | Już tam nie mieszkam. | [pia] δεν… πια = już nie.
περίπου | about; approximately | około; mniej więcej | adv | 〰️ | Θα φτάσω σε {περίπου} δέκα λεπτά. | I'll arrive in about ten minutes. | Będę za jakieś dziesięć minut. | [perípu] Peri- = around, as in "perimeter".
το τέλος | end | koniec | n | 🏁 | Ο φίλος μου μένει στο {τέλος} της οδού Πατησίων. | My friend lives at the end of Patision Street. | Mój przyjaciel mieszka na końcu ulicy Patision. | [télos] επιτέλους! = nareszcie! Τέλος! = Koniec!
`,
  },
  {
    id: 'u33',
    level: 'A2',
    emoji: '🐐',
    title: { en: 'Countryside & animals', pl: 'Wieś i zwierzęta' },
    items: `
το χωριό | village | wieś; wioska | n | 🏡 | Ο παππούς μένει σε ένα μικρό {χωριό}. | Grandpa lives in a small village. | Dziadek mieszka w małej wiosce. | [chorió] "Πάμε στο χωριό" = going back to the family village, a Greek ritual.
το ζώο | animal | zwierzę | n | 🐾 | Ποιο είναι το αγαπημένο σου {ζώο}; | What's your favourite animal? | Jakie jest twoje ulubione zwierzę? | [zóo] Zoo, zoology.
ο σκύλος | dog | pies | m | 🐕 | Ο {σκύλος} μας λέγεται Άρης. | Our dog is called Aris. | Nasz pies wabi się Aris. | [skílos] Also το σκυλί.
η γάτα | cat | kot | f | 🐈 | Στα νησιά υπάρχει μια {γάτα} σε κάθε γωνία. | On the islands there's a cat on every corner. | Na wyspach na każdym rogu jest kot. | [gháta] Feminine. Tomcat = ο γάτος.
η κατσίκα | goat | koza | f | 🐐 | Η {κατσίκα} ανεβαίνει στον βράχο. | The goat climbs the rock. | Koza wspina się na skałę. | [katsíka]
το πρόβατο | sheep | owca | n | 🐑 | Ο βοσκός έχει εκατό {πρόβατα}. | The shepherd has a hundred sheep. | Pasterz ma sto owiec. | [próvato]
η αγελάδα | cow | krowa | f | 🐄 | Η {αγελάδα} δίνει γάλα. | The cow gives milk. | Krowa daje mleko. | [ayeládha]
το άλογο | horse | koń | n | 🐎 | Ξέρεις να κάνεις ιππασία στο {άλογο}; | Do you know how to ride a horse? | Umiesz jeździć konno? | [álogho] Neuter. Hippo- (ίππος) is the old word: hippodrome.
το πουλί | bird | ptak | n | 🐦 | Ένα {πουλί} τραγουδάει στο δέντρο. | A bird is singing in the tree. | Ptak śpiewa na drzewie. | [pulí]
το έντομο | insect | owad | n | 🐞 | Έχει πολλά {έντομα} το καλοκαίρι. | There are lots of insects in summer. | Latem jest dużo owadów. | [éndomo] Entomology. Cicadas (τα τζιτζίκια) sing all summer.
το κουνούπι | mosquito | komar | n | 🦟 | Με τσίμπησε ένα {κουνούπι}. | A mosquito bit me. | Ugryzł mnie komar. | [kunúpi]
το χωράφι | field | pole | n | 🌾 | Ο θείος μου δουλεύει στο {χωράφι}. | My uncle works in the field. | Mój wujek pracuje w polu. | [choráfi]
το ποτάμι | river | rzeka | n | 🏞️ | Κολυμπάμε στο {ποτάμι}. | We swim in the river. | Pływamy w rzece. | [potámi] Hippopotamus = "river horse"!
η λίμνη | lake | jezioro | f | 🛶 | Η {λίμνη} είναι πολύ κρύα. | The lake is very cold. | Jezioro jest bardzo zimne. | [límni]
το δάσος | forest | las | n | 🌲 | Περπατάμε στο {δάσος}. | We're walking in the forest. | Spacerujemy po lesie. | [dhásos] Neuter despite -ος.
ο βράχος | rock | skała | m | 🪨 | Πηδάμε στη θάλασσα από τον {βράχο}. | We jump into the sea from the rock. | Skaczemy do morza ze skały. | [vráchos]
η πέτρα | stone | kamień | f | 🪨 | Το σπίτι είναι από {πέτρα}. | The house is made of stone. | Dom jest z kamienia. | [pétra] Peter = "rock".
ο αέρας του βουνού | mountain air | górskie powietrze | phr | 🏔️ | Μου κάνει καλό ο {αέρας του βουνού}. | The mountain air does me good. | Górskie powietrze dobrze mi robi. | [aéras tu vunú]
ήρεμος / ήρεμη / ήρεμο | calm | spokojny | adj | 😌 | Η θάλασσα είναι {ήρεμη} σήμερα. | The sea is calm today. | Morze jest dziś spokojne. | [íremos]
το αγρόκτημα | farm | gospodarstwo; farma | n | 🚜 | Οι γονείς της έχουν ένα {αγρόκτημα} στη Θεσσαλία. | Her parents have a farm in Thessaly. | Jej rodzice mają gospodarstwo w Tesalii. | [aghróktima] αγρός (field) + κτήμα (property).
μαζεύω | to gather; to pick | zbierać | v | 🧺 | Τον Νοέμβριο {μαζεύουμε} ελιές. | In November we pick olives. | W listopadzie zbieramy oliwki. | [mazévo] Also "to tidy up": μάζεψε τα παιχνίδια σου.
η φάρμα | farm (animals) | ferma | f | 🐓 | Τα παιδιά επισκέφτηκαν μια {φάρμα} με ζώα. | The children visited a farm with animals. | Dzieci odwiedziły farmę ze zwierzętami. | [fárma]
`,
  },
  {
    id: 'u34',
    level: 'B1',
    emoji: '🗣️',
    title: { en: 'Opinions & discussion', pl: 'Opinie i dyskusja' },
    items: `
η γνώμη | opinion | zdanie; opinia | f | 💭 | Ποια είναι η {γνώμη} σου; | What's your opinion? | Jakie jest twoje zdanie? | [ghnómi] "In my opinion" = κατά τη γνώμη μου.
κατά τη γνώμη μου | in my opinion | moim zdaniem | phr | ☝️ | {Κατά τη γνώμη μου}, έχεις δίκιο. | In my opinion, you're right. | Moim zdaniem masz rację. | [katá ti ghnómi mu] Shorter and very common: για μένα.
διαφωνώ | to disagree | nie zgadzać się | v | 🙅 | {Διαφωνώ} μαζί σου σε αυτό. | I disagree with you on this. | Nie zgadzam się z tobą w tej kwestii. | [dhiafonó] The opposite of συμφωνώ.
η άποψη | point of view | punkt widzenia; pogląd | f | 👓 | Σέβομαι την {άποψη} της Μαρίας. | I respect Maria's point of view. | Szanuję punkt widzenia Marii. | [ápopsi] "Your point of view" gets a second accent: την άποψή σου.
το επιχείρημα | argument (reason) | argument | n | 📌 | Είναι ένα καλό {επιχείρημα}. | That's a good argument. | To dobry argument. | [epichírima] A quarrel is ο καβγάς.
η συζήτηση | discussion; conversation | dyskusja; rozmowa | f | 💬 | Είχαμε μια ενδιαφέρουσα {συζήτηση}. | We had an interesting discussion. | Mieliśmy ciekawą dyskusję. | [sizítisi] συζητάω = to discuss.
συζητάω | to discuss | dyskutować; omawiać | v | 🗨️ | Πρέπει να το {συζητήσουμε}. | We need to discuss it. | Musimy to omówić. | [sizitáo] One-off form: συζητήσω.
πείθω | to convince | przekonywać | v | 🤝 | Με {έπεισες}! | You've convinced me! | Przekonałaś mnie! | [pítho] Aorist: έπεισα.
το πλεονέκτημα | advantage | zaleta; przewaga | n | ➕ | Ποιο είναι το μεγαλύτερο {πλεονέκτημα}; | What's the biggest advantage? | Jaka jest największa zaleta? | [pleonéktima]
το μειονέκτημα | disadvantage | wada | n | ➖ | Το μόνο {μειονέκτημα} είναι η τιμή. | The only disadvantage is the price. | Jedyną wadą jest cena. | [mionéktima]
από τη μία… από την άλλη | on the one hand… on the other | z jednej strony… z drugiej | phr | ⚖️ | {Από τη μία} θέλω να μείνω, από την άλλη μου λείπει η Πολωνία. | On the one hand I want to stay, on the other I miss Poland. | Z jednej strony chcę zostać, z drugiej brakuje mi Polski. | [apó ti mía… apó tin áli]
εξάλλου | besides; after all | poza tym; zresztą | adv | ➕ | Δεν πάω· {εξάλλου} βρέχει. | I'm not going — besides, it's raining. | Nie idę, zresztą pada. | [eksálu]
πράγματι | indeed | rzeczywiście | adv | ✔️ | {Πράγματι}, η θέα είναι υπέροχη. | Indeed, the view is wonderful. | Rzeczywiście, widok jest wspaniały. | [prághmati]
μου φαίνεται | it seems to me | wydaje mi się | phr | 🤔 | {Μου φαίνεται} πως κάνεις λάθος. | It seems to me you're wrong. | Wydaje mi się, że się mylisz. | [mu fénete] Like μου αρέσει: μου φαίνεται = wydaje mi się.
είναι αλήθεια ότι | it's true that | to prawda, że | phr | ✅ | {Είναι αλήθεια ότι} η ζωή εδώ είναι πιο ήρεμη. | It's true that life here is calmer. | To prawda, że życie tutaj jest spokojniejsze. | [íne alíthia óti]
αμφιβάλλω | to doubt | wątpić | v | 🤨 | {Αμφιβάλλω} αν θα έρθει. | I doubt he'll come. | Wątpię, czy przyjdzie. | [amfiválo]
υποστηρίζω | to support; to claim | popierać; twierdzić | v | 🙌 | Ποια ομάδα {υποστηρίζεις}; | Which team do you support? | Któremu klubowi kibicujesz? | [ipostirízo] Also "to argue (that)".
το θέμα | topic; issue; subject | temat; sprawa | n | 🏷️ | Αλλάζουμε {θέμα}; | Shall we change the subject? | Zmienimy temat? | [théma] Δεν υπάρχει θέμα = no problem.
λογικός / λογική / λογικό | logical; reasonable | logiczny; rozsądny | adj | 🧩 | Η τιμή είναι {λογική}. | The price is reasonable. | Cena jest rozsądna. | [loyikós] "Of course" in speech: λογικά.
προτιμώ | to prefer | woleć | v | 👌 | {Προτιμώ} τη θάλασσα από το βουνό. | I prefer the sea to the mountains. | Wolę morze niż góry. | [protimó] "Prefer A to B" = προτιμώ το Α από το Β.
έχω την εντύπωση | I have the impression | mam wrażenie | phr | 💡 | {Έχω την εντύπωση} ότι δεν του αρέσει. | I have the impression he doesn't like it. | Mam wrażenie, że mu się to nie podoba. | [écho tin endíposi]
καθόλου | not at all; any (at all) | wcale; w ogóle | adv | 🙅 | Δεν συμφωνώ {καθόλου}. | I don't agree at all. | Wcale się nie zgadzam. | [kathólu] δεν… καθόλου = wcale nie. In questions: Μιλάς καθόλου ελληνικά; = Mówisz w ogóle po grecku?
κυρίως | mainly | głównie | adv | ⭐ | Διαβάζω {κυρίως} ειδήσεις στο κινητό. | I mostly read news on my phone. | Głównie czytam wiadomości w telefonie. | [kiríos] From κύριος = main.
ιδιαίτερα | especially | szczególnie | adv | ✨ | Μου αρέσει η Ελλάδα, {ιδιαίτερα} τα νησιά. | I like Greece, especially the islands. | Lubię Grecję, szczególnie wyspy. | [idhiétera]
`,
  },
  {
    id: 'u35',
    level: 'B1',
    emoji: '📰',
    title: { en: 'News & society', pl: 'Wiadomości i społeczeństwo' },
    items: `
οι ειδήσεις | the news | wiadomości | fpl | 📺 | Βλέπω τις {ειδήσεις} κάθε βράδυ. | I watch the news every evening. | Oglądam wiadomości co wieczór. | [idhísis] Singular η είδηση = a piece of news.
η εφημερίδα | newspaper | gazeta | f | 🗞️ | Ο παππούς διαβάζει την {εφημερίδα} στο καφενείο. | Grandpa reads the newspaper at the café. | Dziadek czyta gazetę w kawiarni. | [efimerídha] "Daily" — the root of "ephemeral".
η κυβέρνηση | government | rząd | f | 🏛️ | Η {κυβέρνηση} ανακοίνωσε νέα μέτρα. | The government announced new measures. | Rząd ogłosił nowe środki. | [kivérnisi] κυβερνώ = to steer — the root of "government" and "cybernetics".
οι εκλογές | elections | wybory | fpl | 🗳️ | Οι {εκλογές} είναι την Κυριακή. | The elections are on Sunday. | Wybory są w niedzielę. | [ekloyés] ψηφίζω = to vote.
ψηφίζω | to vote | głosować | v | ✅ | Δεν {ψήφισα} ποτέ στην Ελλάδα. | I've never voted in Greece. | Nigdy nie głosowałam w Grecji. | [psifízo] η ψήφος = vote (from the pebbles ancient Athenians voted with).
η κοινωνία | society | społeczeństwo | f | 👥 | Η ελληνική {κοινωνία} αλλάζει γρήγορα. | Greek society is changing fast. | Greckie społeczeństwo szybko się zmienia. | [kinonía] κοινός = common.
ο πολίτης / η πολίτισσα | citizen | obywatel / obywatelka | m | 🧑‍🤝‍🧑 | Κάθε {πολίτης} έχει δικαιώματα. | Every citizen has rights. | Każdy obywatel ma prawa. | [polítis] From πόλη.
το δικαίωμα | right (legal) | prawo (uprawnienie) | n | ⚖️ | Έχεις το {δικαίωμα} να διαλέξεις. | You have the right to choose. | Masz prawo wybrać. | [dhikéoma] The law itself is ο νόμος.
ο νόμος | law | prawo; ustawa | m | 📜 | Ο νέος {νόμος} ισχύει από τον Ιανουάριο. | The new law applies from January. | Nowa ustawa obowiązuje od stycznia. | [nómos] Economy = "house rules". Careful: ο νομός (stress at the end) = prefecture.
η κρίση | crisis | kryzys | f | 📉 | Η οικονομική {κρίση} άλλαξε πολλά. | The economic crisis changed a lot. | Kryzys gospodarczy wiele zmienił. | [krísi] Also "judgement" — κρίνω = to judge, as in "critic".
η ανεργία | unemployment | bezrobocie | f | 📊 | Η {ανεργία} στους νέους είναι υψηλή. | Youth unemployment is high. | Bezrobocie wśród młodych jest wysokie. | [anerghía]
η απεργία | strike | strajk | f | ✊ | Αύριο έχει {απεργία} στα μέσα μεταφοράς. | There's a public transport strike tomorrow. | Jutro jest strajk w komunikacji. | [aperghía] Very common in Greece — check before you travel!
η διαδήλωση | demonstration | demonstracja | f | 📣 | Υπάρχει {διαδήλωση} στο Σύνταγμα. | There's a demonstration in Syntagma. | Na placu Syntagma jest demonstracja. | [dhiadhílosi]
συμβαίνει | it happens | dzieje się; zdarza się | v | ❗ | Τι {συμβαίνει}; | What's going on? | Co się dzieje? | [simvéni] Aorist: συνέβη. Συμβαίνει = it happens.
το γεγονός | event; fact | wydarzenie; fakt | n | 📌 | Ήταν το μεγαλύτερο {γεγονός} της χρονιάς. | It was the biggest event of the year. | To było największe wydarzenie roku. | [yeghonós] Neuter despite -ος.
ο δημοσιογράφος / η δημοσιογράφος | journalist | dziennikarz / dziennikarka | m | 🎙️ | Η αδερφή μου είναι {δημοσιογράφος}. | My sister is a journalist. | Moja siostra jest dziennikarką. | [dhimosioghráfos] "Writer for the public".
η μετανάστευση | migration | migracja; emigracja | f | 🧳 | Η {μετανάστευση} είναι μεγάλο θέμα στην Ευρώπη. | Migration is a big issue in Europe. | Migracja to ważny temat w Europie. | [metanástefsi] ο μετανάστης = migrant.
η χώρα | country | kraj | f | 🗺️ | Η Ελλάδα είναι μια μικρή {χώρα}. | Greece is a small country. | Grecja to mały kraj. | [chóra] On the islands, η Χώρα is the main town!
η Ευρωπαϊκή Ένωση | European Union | Unia Europejska | f | 🇪🇺 | Η Πολωνία μπήκε στην {Ευρωπαϊκή Ένωση} το 2004. | Poland joined the European Union in 2004. | Polska weszła do Unii Europejskiej w 2004 roku. | [evropaikí énosi] Europe is a Greek name too — the princess Ευρώπη.
η ελευθερία | freedom | wolność | f | 🕊️ | {Ελευθερία} ή θάνατος! | Freedom or death! | Wolność albo śmierć! | [elefthería] The motto of the 1821 revolution.
το ποσοστό | percentage; rate | odsetek; procent | n | 📈 | Το {ποσοστό} ανεργίας έπεσε. | The unemployment rate fell. | Stopa bezrobocia spadła. | [posostó] Percent = τοις εκατό.
`,
  },
  {
    id: 'u36',
    level: 'B1',
    emoji: '🌍',
    title: { en: 'Environment', pl: 'Środowisko' },
    items: `
η ρύπανση | pollution | zanieczyszczenie | f | 🏭 | Η {ρύπανση} στην πόλη είναι μεγάλο πρόβλημα. | Pollution in the city is a big problem. | Zanieczyszczenie w mieście to duży problem. | [rípansi] Smog in Athens: το νέφος.
η κλιματική αλλαγή | climate change | zmiana klimatu | f | 🌡️ | Η {κλιματική αλλαγή} μας αφορά όλους. | Climate change concerns us all. | Zmiana klimatu dotyczy nas wszystkich. | [klimatikí alayí]
η ανακύκλωση | recycling | recykling | f | ♻️ | Ο μπλε κάδος είναι για {ανακύκλωση}. | The blue bin is for recycling. | Niebieski kosz jest na recykling. | [anakíklosi] ανακυκλώνω = to recycle.
τα σκουπίδια | rubbish | śmieci | npl | 🗑️ | Μην πετάς {σκουπίδια} στην παραλία! | Don't throw rubbish on the beach! | Nie wyrzucaj śmieci na plaży! | [skupídhia] Plural, like Polish "śmieci".
ο κάδος | bin | kosz; kontener | m | 🚮 | Πέτα το μπουκάλι στον {κάδο}. | Throw the bottle in the bin. | Wyrzuć butelkę do kosza. | [kádhos]
η ενέργεια | energy | energia | f | ⚡ | Η ηλιακή {ενέργεια} είναι το μέλλον της Ελλάδας. | Solar energy is the future of Greece. | Energia słoneczna to przyszłość Grecji. | [enéryia] Also "action".
το πλαστικό | plastic | plastik | n | 🧴 | Προσπαθώ να χρησιμοποιώ λιγότερο {πλαστικό}. | I try to use less plastic. | Staram się używać mniej plastiku. | [plastikó]
η φωτιά | fire | ogień; pożar | f | 🔥 | Κάθε καλοκαίρι έχουμε μεγάλες {φωτιές}. | Every summer we have big fires. | Co lato mamy wielkie pożary. | [fotiá] Wildfire = η πυρκαγιά.
η ξηρασία | drought | susza | f | 🏜️ | Τα νησιά έχουν πρόβλημα {ξηρασίας}. | The islands have a drought problem. | Wyspy mają problem z suszą. | [ksirasía] ξηρός = dry.
ο σεισμός | earthquake | trzęsienie ziemi | m | 🌋 | Χθες το βράδυ έγινε ένας μικρός {σεισμός}. | There was a small earthquake last night. | Wczoraj wieczorem było małe trzęsienie ziemi. | [sizmós] Seismic. Common in Greece, usually harmless.
προστατεύω | to protect | chronić | v | 🛡️ | Πρέπει να {προστατέψουμε} τη θάλασσα. | We must protect the sea. | Musimy chronić morze. | [prostatévo] One-off: προστατέψω.
σώζω | to save (rescue) | ratować | v | 🦸 | Μπορούμε ακόμα να {σώσουμε} τον πλανήτη. | We can still save the planet. | Wciąż możemy uratować planetę. | [sózo] One-off: σώσω. "Save money" is different: κάνω οικονομία.
σπαταλάω | to waste | marnować | v | 💸 | Μη {σπαταλάς} νερό! | Don't waste water! | Nie marnuj wody! | [spataláo]
καθαρός / καθαρή / καθαρό | clean | czysty | adj | ✨ | Το νερό εδώ είναι πολύ {καθαρό}. | The water here is very clean. | Woda jest tu bardzo czysta. | [katharós] Catharsis = cleansing.
βρώμικος / βρώμικη / βρώμικο | dirty | brudny | adj | 🦨 | Η παραλία ήταν {βρώμικη}. | The beach was dirty. | Plaża była brudna. | [vrómikos]
το είδος | species; kind | gatunek; rodzaj | n | 🐢 | Η χελώνα καρέτα είναι προστατευόμενο {είδος}. | The loggerhead turtle is a protected species. | Żółw karetta to gatunek chroniony. | [ídhos] Neuter despite -ος. Τι είδους; = what kind?
ο πόρος | resource | zasób | m | 💧 | Το νερό είναι πολύτιμος {πόρος}. | Water is a precious resource. | Woda to cenny zasób. | [póros] Also "pore" and "strait" — the island of Poros.
η ανεμογεννήτρια | wind turbine | turbina wiatrowa | f | 🌬️ | Στα βουνά της Εύβοιας υπάρχουν πολλές {ανεμογεννήτριες}. | There are many wind turbines in the mountains of Evia. | W górach Eubei jest wiele turbin wiatrowych. | [anemoyenítria] άνεμος (wind) + γεννάω (generate).
οικολογικός / οικολογική / οικολογικό | ecological; eco-friendly | ekologiczny | adj | 🌱 | Αγοράσαμε ένα {οικολογικό} αυτοκίνητο. | We bought an eco-friendly car. | Kupiliśmy ekologiczny samochód. | [ikoloyikós] οίκος (house) + λόγος: "study of the home".
μειώνω | to reduce | zmniejszać; ograniczać | v | 📉 | Πρέπει να {μειώσουμε} τα σκουπίδια. | We must reduce our rubbish. | Musimy ograniczyć ilość śmieci. | [mióno] The opposite: αυξάνω (to increase).
αυξάνω | to increase | zwiększać | v | 📈 | Οι τιμές {αυξάνονται} κάθε χρόνο. | Prices go up every year. | Ceny rosną co roku. | [afksáno] αυξάνομαι = to increase (by itself).
το μέλλον | future | przyszłość | n | 🔮 | Τι θα γίνει στο {μέλλον}; | What will happen in the future? | Co się stanie w przyszłości? | [mélon] The future tense is ο μέλλοντας.
`,
  },
  {
    id: 'u37',
    level: 'B1',
    emoji: '📈',
    title: { en: 'Career', pl: 'Kariera' },
    items: `
η καριέρα | career | kariera | f | 🚀 | Θέλει να κάνει {καριέρα} στο εξωτερικό. | She wants to build a career abroad. | Chce zrobić karierę za granicą. | [kariéra] Abroad = στο εξωτερικό.
το βιογραφικό | CV; résumé | CV; życiorys | n | 📄 | Στείλε μου το {βιογραφικό} σου. | Send me your CV. | Wyślij mi swoje CV. | [vioghrafikó] "Life writing".
η συνέντευξη | interview | rozmowa kwalifikacyjna; wywiad | f | 🎤 | Αύριο έχω {συνέντευξη} για δουλειά. | Tomorrow I have a job interview. | Jutro mam rozmowę o pracę. | [sinéndefksi] Also a press interview.
η εμπειρία | experience | doświadczenie | f | 🧭 | Έχετε {εμπειρία} σε αυτόν τον τομέα; | Do you have experience in this field? | Czy ma pani doświadczenie w tej dziedzinie? | [embiría] Empirical.
ο τομέας | field; sector | dziedzina; sektor | m | 🗂️ | Δουλεύω στον {τομέα} του τουρισμού. | I work in the tourism sector. | Pracuję w branży turystycznej. | [toméas]
η θέση | position; seat; place | stanowisko; miejsce | f | 🪑 | Κάνω αίτηση για μια {θέση} στην τράπεζα. | I'm applying for a position at the bank. | Składam podanie na stanowisko w banku. | [thési] Also a seat: Είναι ελεύθερη αυτή η θέση; = Is this seat free?
η αίτηση | application | podanie; wniosek | f | ✉️ | Έκανα {αίτηση} σε τρεις εταιρείες. | I applied to three companies. | Złożyłam podania do trzech firm. | [étisi] "Apply" = κάνω αίτηση.
ο υποψήφιος / η υποψήφια | candidate | kandydat / kandydatka | m | 🙋 | Είναι η καλύτερη {υποψήφια} για τη θέση. | She's the best candidate for the job. | Jest najlepszą kandydatką na to stanowisko. | [ipopsífios] From ψήφος (vote).
η προαγωγή | promotion | awans | f | ⬆️ | Πήρε {προαγωγή} μετά από δύο χρόνια. | She got a promotion after two years. | Dostała awans po dwóch latach. | [proaghoyí]
παραιτούμαι | to resign; to quit | rezygnować; składać wypowiedzenie | v | 🚪 | Ο Νίκος {παραιτήθηκε} χθες. | Nikos resigned yesterday. | Nikos wczoraj złożył wypowiedzenie. | [paretúme] Aorist: παραιτήθηκα.
ο στόχος | goal; target | cel | m | 🎯 | Ο {στόχος} μου είναι να μιλάω άνετα ελληνικά. | My goal is to speak Greek comfortably. | Moim celem jest swobodnie mówić po grecku. | [stóchos]
η ευκαιρία | opportunity; chance | okazja; szansa | f | 🍀 | Είναι μια μεγάλη {ευκαιρία} για μένα. | It's a big opportunity for me. | To dla mnie wielka szansa. | [efkería] Also "bargain".
η ευθύνη | responsibility | odpowiedzialność | f | 🧱 | Έχει πολλές {ευθύνες} στη δουλειά. | She has a lot of responsibilities at work. | Ma dużo obowiązków w pracy. | [efthíni] Υπεύθυνος = responsible, in charge.
η ομάδα | team; group | zespół; drużyna | f | 👥 | Δουλεύουμε σε {ομάδα}. | We work as a team. | Pracujemy w zespole. | [omádha] Also a football team.
ο πελάτης / η πελάτισσα | client; customer | klient / klientka | m | 🤝 | Ο {πελάτης} έχει πάντα δίκιο. | The customer is always right. | Klient ma zawsze rację. | [pelátis]
το έργο | project; work (of art); task | projekt; dzieło | n | 🏗️ | Το {έργο} πρέπει να τελειώσει ως τον Μάιο. | The project must be finished by May. | Projekt musi być skończony do maja. | [érgho] Energy, ergonomics. Road works: έργα.
η προθεσμία | deadline | termin (ostateczny) | f | ⏰ | Η {προθεσμία} είναι την Παρασκευή. | The deadline is Friday. | Termin mija w piątek. | [prothesmía]
η επιχείρηση | business; company | przedsiębiorstwo; firma | f | 🏪 | Οι γονείς της έχουν μια οικογενειακή {επιχείρηση}. | Her parents have a family business. | Jej rodzice mają rodzinną firmę. | [epichírisi]
ο ανταγωνισμός | competition | konkurencja | m | 🏁 | Ο {ανταγωνισμός} είναι πολύ μεγάλος. | The competition is very tough. | Konkurencja jest bardzo duża. | [andaghonizmós] Agony was originally a contest (αγώνας).
επιτυχημένος / επιτυχημένη / επιτυχημένο | successful | odnoszący sukcesy; udany | adj | 🏆 | Είναι μια πολύ {επιτυχημένη} γυναίκα. | She's a very successful woman. | Jest kobietą sukcesu. | [epitichiménos] η επιτυχία = success. Good luck!: Καλή επιτυχία!
η άδεια | leave; permit; permission | urlop; pozwolenie | f | 🏝️ | Πήρα δύο εβδομάδες {άδεια}. | I took two weeks' leave. | Wzięłam dwa tygodnie urlopu. | [ádhia] Sick leave = άδεια ασθενείας. Driving licence = δίπλωμα.
`,
  },
  {
    id: 'u38',
    level: 'B1',
    emoji: '🏫',
    title: { en: 'Education & learning', pl: 'Edukacja i nauka' },
    items: `
η εκπαίδευση | education | edukacja; kształcenie | f | 🎓 | Η {εκπαίδευση} στην Ελλάδα είναι δωρεάν. | Education in Greece is free. | Edukacja w Grecji jest bezpłatna. | [ekpédhefsi] From παιδί — "raising children".
το δημοτικό | primary school | szkoła podstawowa | n | 🧒 | Η κόρη μου πάει στο {δημοτικό}. | My daughter goes to primary school. | Moja córka chodzi do podstawówki. | [dhimotikó] Then: το γυμνάσιο (12–15), το λύκειο (15–18).
το λύκειο | secondary school (upper) | liceum | n | 🏫 | Τελείωσα το {λύκειο} το 2015. | I finished secondary school in 2015. | Skończyłam liceum w 2015 roku. | [líkio] From Aristotle's Lyceum — the root of Polish "liceum".
ο μαθητής / η μαθήτρια | pupil; student (school) | uczeń / uczennica | m | 🎒 | Η τάξη έχει είκοσι {μαθητές}. | The class has twenty pupils. | Klasa ma dwudziestu uczniów. | [mathitís, mathítria] From μαθαίνω.
η τάξη | class; classroom; order | klasa; porządek | f | 🧑‍🏫 | Σε ποια {τάξη} είσαι; | Which year are you in? | W której jesteś klasie? | [táksi] Also "order": όλα εντάξει = all in order.
ο καθηγητής / η καθηγήτρια | teacher (secondary); professor | nauczyciel; profesor | m | 👨‍🏫 | Η {καθηγήτρια} των μαθηματικών είναι αυστηρή. | The maths teacher is strict. | Nauczycielka matematyki jest surowa. | [kathiyitís, kathiyítria]
το πτυχίο | degree; diploma | dyplom (studiów) | n | 📜 | Πήρα το {πτυχίο} μου πέρσι. | I got my degree last year. | W zeszłym roku obroniłam dyplom. | [ptichío] Master's = το μεταπτυχιακό.
ο βαθμός | grade; degree | ocena; stopień | m | 💯 | Πήρε πολύ καλό {βαθμό} στις εξετάσεις. | He got a very good grade in the exams. | Dostał bardzo dobrą ocenę na egzaminie. | [vathmós] Also temperature: τριάντα βαθμοί.
περνάω τις εξετάσεις | to pass exams | zdać egzaminy | phr | ✅ | Ελπίζω να {περάσω τις εξετάσεις}! | I hope I pass the exams! | Mam nadzieję, że zdam egzaminy! | [pernáo tis eksetásis] To fail = κόβομαι ("get cut").
η γνώση | knowledge | wiedza | f | 🧠 | Η {γνώση} είναι δύναμη. | Knowledge is power. | Wiedza to potęga. | [ghnósi] Same root as γνωρίζω.
η επιστήμη | science | nauka | f | 🔬 | Μου αρέσει πολύ η {επιστήμη}. | I really like science. | Bardzo lubię naukę. | [epistími] Epistemology.
η έρευνα | research | badania | f | 🔎 | Κάνει {έρευνα} για τον καρκίνο. | She does cancer research. | Prowadzi badania nad rakiem. | [érevna]
εξηγώ | to explain | wyjaśniać; tłumaczyć | v | 🧑‍🏫 | Μπορείς να μου το {εξηγήσεις}; | Can you explain it to me? | Możesz mi to wyjaśnić? | [eksighó] Exegesis.
η προσπάθεια | effort; attempt | wysiłek; próba | f | 💪 | Με λίγη {προσπάθεια} θα τα καταφέρεις. | With a little effort you'll make it. | Przy odrobinie wysiłku dasz radę. | [prospáthia] Προσπαθώ = to try.
προσπαθώ | to try | starać się; próbować | v | 🏋️ | {Προσπαθώ} να μιλάω μόνο ελληνικά. | I try to speak only Greek. | Staram się mówić tylko po grecku. | [prospathó]
τα καταφέρνω | to manage; to make it | dawać radę | phr | 🙌 | Τα {κατάφερα}! | I did it! | Udało mi się! | [ta kataférno] Aorist: τα κατάφερα. One of the most satisfying Greek phrases.
η υποτροφία | scholarship | stypendium | f | 💰 | Πήρε {υποτροφία} για να σπουδάσει στη Γερμανία. | She got a scholarship to study in Germany. | Dostała stypendium na studia w Niemczech. | [ipotrofía]
η βιβλιοθήκη | library; bookcase | biblioteka; regał | f | 📚 | Διαβάζω στη {βιβλιοθήκη} του πανεπιστημίου. | I study in the university library. | Uczę się w bibliotece uniwersyteckiej. | [vivliothíki] "Book box". Bookshop is βιβλιοπωλείο.
το φροντιστήριο | cram school; tutoring centre | szkoła językowa; korepetycje | n | 📝 | Πάει στο {φροντιστήριο} αγγλικών δύο φορές την εβδομάδα. | She goes to English classes twice a week. | Chodzi na angielski dwa razy w tygodniu. | [frondistírio] Almost every Greek teenager attends one after school.
η ξένη γλώσσα | foreign language | język obcy | f | 🌐 | Πόσες {ξένες γλώσσες} μιλάς; | How many foreign languages do you speak? | Iloma językami obcymi mówisz? | [kséni ghlósa] η γλώσσα is also "tongue". Glossary!
απομνημονεύω | to memorise | uczyć się na pamięć | v | 🧠 | Δεν χρειάζεται να {απομνημονεύεις} τα πάντα. | You don't need to memorise everything. | Nie musisz uczyć się wszystkiego na pamięć. | [apomnimonévo] Mnemonic. In speech: μαθαίνω απέξω.
`,
  },
  {
    id: 'u39',
    level: 'B1',
    emoji: '🧠',
    title: { en: 'Feelings & thoughts', pl: 'Uczucia i myśli' },
    items: `
το συναίσθημα | feeling; emotion | uczucie; emocja | n | 💞 | Δεν είναι εύκολο να μιλάς για {συναισθήματα}. | It isn't easy to talk about feelings. | Nie jest łatwo mówić o uczuciach. | [sinésthima] "My feelings" gets a second accent: τα συναισθήματά μου.
η ελπίδα | hope | nadzieja | f | 🌈 | Δεν χάνω την {ελπίδα}. | I don't lose hope. | Nie tracę nadziei. | [elpídha] Ελπίζω = I hope.
ελπίζω | to hope | mieć nadzieję | v | 🤞 | {Ελπίζω} να σε δω σύντομα. | I hope to see you soon. | Mam nadzieję, że niedługo się zobaczymy. | [elpízo] Ελπίζω να… or ελπίζω ότι…
ο φόβος | fear | strach | m | 😱 | Ξεπέρασα τον {φόβο} μου για το αεροπλάνο. | I got over my fear of flying. | Pokonałam strach przed lataniem. | [fóvos] Phobia.
η χαρά | joy | radość | f | 😁 | Τι {χαρά}! | What a joy! | Co za radość! | [chará] Με χαρά = with pleasure.
η λύπη | sadness | smutek | f | 😞 | Ένιωσα μεγάλη {λύπη}. | I felt great sadness. | Poczułam wielki smutek. | [lípi]
ο θυμός | anger | złość; gniew | m | 😡 | Δεν μπορούσε να κρύψει τον {θυμό} του. | He couldn't hide his anger. | Nie mógł ukryć złości. | [thimós] Θυμώνω = to get angry.
η μοναξιά | loneliness | samotność | f | 🌑 | Η {μοναξιά} είναι δύσκολη στο εξωτερικό. | Loneliness is hard abroad. | Samotność za granicą jest trudna. | [monaksiá] μόνος = alone (mono-).
μου λείπει | I miss (him / her / it) | brakuje mi; tęsknię za | phr | 🥺 | {Μου λείπει} η οικογένειά μου. | I miss my family. | Tęsknię za rodziną. | [mu lípi] Like μου αρέσει: the person you miss is the subject. Μου λείπεις = I miss you.
ζηλεύω | to be jealous | być zazdrosnym | v | 😒 | Μη {ζηλεύεις}, είναι απλώς φίλη μου! | Don't be jealous, she's just my friend! | Nie bądź zazdrosny, to tylko moja koleżanka! | [zilévo] Zeal, jealous.
απογοητευμένος / απογοητευμένη / απογοητευμένο | disappointed | rozczarowany | adj | 😔 | Είμαι λίγο {απογοητευμένη} από την ταινία. | I'm a bit disappointed with the film. | Jestem trochę rozczarowana filmem. | [apoyoitevménos]
ενθουσιασμένος / ενθουσιασμένη / ενθουσιασμένο | excited; thrilled | podekscytowany; zachwycony | adj | 🤩 | Είμαστε {ενθουσιασμένοι} με το ταξίδι! | We're thrilled about the trip! | Jesteśmy zachwyceni podróżą! | [enthusiazménos] Enthusiasm = "a god inside".
περήφανος / περήφανη / περήφανο | proud | dumny | adj | 🦚 | Είμαι πολύ {περήφανη} για σένα. | I'm very proud of you. | Jestem z ciebie bardzo dumna. | [perífanos]
ήρεμα | calmly | spokojnie | adv | 🧘 | Μίλα {ήρεμα}, σε παρακαλώ. | Speak calmly, please. | Mów spokojnie, proszę. | [írema]
αποφασίζω | to decide | decydować | v | ✅ | {Αποφάσισα} να μείνω στην Ελλάδα. | I've decided to stay in Greece. | Postanowiłam zostać w Grecji. | [apofasízo] η απόφαση = decision.
η απόφαση | decision | decyzja | f | ⚖️ | Ήταν μια δύσκολη {απόφαση}. | It was a hard decision. | To była trudna decyzja. | [apófasi] "Make a decision" = παίρνω απόφαση.
φαντάζομαι | to imagine | wyobrażać sobie | v | 🌠 | {Φαντάσου} να μέναμε σε ένα νησί! | Imagine if we lived on an island! | Wyobraź sobie, że mieszkamy na wyspie! | [fandázome] Fantasy. Φαντάζομαι = I suppose.
το όνειρο | dream | sen; marzenie | n | 💭 | Είδα ένα παράξενο {όνειρο} χθες. | I had a strange dream last night. | Miałam wczoraj dziwny sen. | [óniro] Both "sleeping dream" and "ambition", like Polish "marzenie / sen".
ονειρεύομαι | to dream | marzyć; śnić | v | 🌙 | {Ονειρεύομαι} ένα σπίτι στην Κρήτη. | I dream of a house in Crete. | Marzę o domu na Krecie. | [onirévome]
η αμφιβολία | doubt | wątpliwość | f | ❔ | Δεν υπάρχει καμία {αμφιβολία}. | There's no doubt. | Nie ma żadnych wątpliwości. | [amfivolía]
η εμπιστοσύνη | trust | zaufanie | f | 🤝 | Η {εμπιστοσύνη} είναι το πιο σημαντικό σε μια σχέση. | Trust is the most important thing in a relationship. | Zaufanie jest najważniejsze w związku. | [embistosíni] Εμπιστεύομαι = I trust.
`,
  },
  {
    id: 'u40',
    level: 'B1',
    emoji: '🧘',
    title: { en: 'Health & wellbeing', pl: 'Zdrowie i samopoczucie' },
    items: `
υγιεινός / υγιεινή / υγιεινό | healthy (food, lifestyle) | zdrowy | adj | 🥦 | Η μεσογειακή διατροφή είναι πολύ {υγιεινή}. | The Mediterranean diet is very healthy. | Dieta śródziemnomorska jest bardzo zdrowa. | [iyiinós] For a healthy person: υγιής.
η διατροφή | diet; nutrition | dieta; odżywianie | f | 🥗 | Προσέχω τη {διατροφή} μου. | I watch what I eat. | Dbam o to, co jem. | [dhiatrofí] A slimming diet is η δίαιτα.
η δίαιτα | (slimming) diet | dieta (odchudzająca) | f | 🥒 | Κάνω {δίαιτα} από τη Δευτέρα. | I'm on a diet from Monday. | Od poniedziałku jestem na diecie. | [dhíeta] "Diet" comes from this Greek word.
το άγχος | stress; anxiety | stres; niepokój | n | 😫 | Η δουλειά μου έχει πολύ {άγχος}. | My job is very stressful. | Moja praca jest bardzo stresująca. | [ánchos] Neuter despite -ος.
χαλαρώνω | to relax | relaksować się; odprężać się | v | 🛀 | Το Σαββατοκύριακο {χαλαρώνω} στη θάλασσα. | At the weekend I relax by the sea. | W weekend relaksuję się nad morzem. | [chalaróno] Χαλαρά! = Take it easy!
ο ύπνος | sleep | sen | m | 😴 | Χρειάζομαι οκτώ ώρες {ύπνο}. | I need eight hours of sleep. | Potrzebuję ośmiu godzin snu. | [ípnos] Hypnosis.
η αϋπνία | insomnia | bezsenność | f | 🌃 | Έχω {αϋπνία} τελευταία. | I've had insomnia lately. | Ostatnio mam bezsenność. | [aipnía] The two dots (ϋ) say: pronounce α and υ separately.
η γυμναστική | exercise; PE | gimnastyka; ćwiczenia | f | 🏃‍♀️ | Η {γυμναστική} βοηθάει και το μυαλό. | Exercise helps the mind too. | Ćwiczenia pomagają też umysłowi. | [yimnastikí] "Do exercise" = κάνω γυμναστική.
το μυαλό | mind; brain | umysł; mózg | n | 🧠 | Έχεις καλό {μυαλό}! | You've got a good head on you! | Masz dobrą głowę! | [myaló] Βάλε μυαλό! = Be sensible!
η ψυχή | soul | dusza | f | 🕊️ | Η μουσική είναι τροφή για την {ψυχή}. | Music is food for the soul. | Muzyka to pokarm dla duszy. | [psichí] Psychology. Also Psyche from the myth.
ο ψυχολόγος / η ψυχολόγος | psychologist | psycholog | m | 🛋️ | Πηγαίνω σε {ψυχολόγο} μία φορά την εβδομάδα. | I see a psychologist once a week. | Chodzę do psychologa raz w tygodniu. | [psichológhos]
το κάπνισμα | smoking | palenie | n | 🚭 | Το {κάπνισμα} απαγορεύεται εδώ. | Smoking is forbidden here. | Palenie jest tu zabronione. | [kápnizma] Καπνίζω = to smoke. ο καπνός = smoke.
κόβω | to cut; to quit | ciąć; rzucać (nałóg) | v | ✂️ | {Έκοψα} το τσιγάρο πριν από ένα χρόνο. | I quit smoking a year ago. | Rzuciłam palenie rok temu. | [kóvo] Aorist: έκοψα. Also "to cut".
προσέχω | to be careful; to look after | uważać; dbać | v | ⚠️ | {Πρόσεχε}, ο δρόμος γλιστράει! | Careful, the road is slippery! | Uważaj, droga jest śliska! | [prosécho] Πρόσεχε! = Watch out! Also "to pay attention".
η πρόληψη | prevention | profilaktyka; zapobieganie | f | 🛡️ | Η {πρόληψη} είναι καλύτερη από τη θεραπεία. | Prevention is better than cure. | Lepiej zapobiegać, niż leczyć. | [prólipsi]
η θεραπεία | treatment; therapy | leczenie; terapia | f | 💉 | Η {θεραπεία} θα διαρκέσει δύο μήνες. | The treatment will last two months. | Leczenie potrwa dwa miesiące. | [therapía]
ο τρόπος ζωής | lifestyle | styl życia | m | 🌿 | Άλλαξα τον {τρόπο ζωής} μου. | I changed my lifestyle. | Zmieniłam styl życia. | [trópos zoís] ο τρόπος = way, manner.
το βάρος | weight | waga; ciężar | n | ⚖️ | Έχασα {βάρος} φέτος. | I've lost weight this year. | W tym roku schudłam. | [város] Neuter despite -ος. Βαρύς = heavy (barometer).
νιώθω χάλια | I feel awful | czuję się okropnie | phr | 🤢 | Σήμερα {νιώθω χάλια}. | Today I feel awful. | Dziś czuję się okropnie. | [nyótho chália] Τα χάλια = mess, terrible state.
η ζωντάνια | energy; liveliness | energia; żywotność | f | ⚡ | Η γιαγιά μου έχει μεγάλη {ζωντάνια}. | My grandma is very lively. | Moja babcia ma mnóstwo energii. | [zondánia] From ζω (live).
ο διαλογισμός | meditation | medytacja | m | 🧘‍♀️ | Κάνω {διαλογισμό} κάθε πρωί. | I meditate every morning. | Medytuję każdego ranka. | [dhialoyizmós]
`,
  },
  {
    id: 'u41',
    level: 'B1',
    emoji: '🛎️',
    title: { en: 'Travelling: services', pl: 'W podróży: usługi' },
    items: `
η ρεσεψιόν | reception (hotel) | recepcja | f | 🛎️ | Αφήστε τα κλειδιά στη {ρεσεψιόν}. | Leave the keys at reception. | Proszę zostawić klucze w recepcji. | [resepsión] Never changes.
το μονόκλινο | single room | pokój jednoosobowy | n | 🛏️ | Θα ήθελα ένα {μονόκλινο} για τρεις νύχτες. | I'd like a single room for three nights. | Poproszę pokój jednoosobowy na trzy noce. | [monóklino] Double = το δίκλινο.
το δίκλινο | double room | pokój dwuosobowy | n | 🛏️ | Έχετε ένα {δίκλινο} με θέα στη θάλασσα; | Do you have a double room with a sea view? | Czy mają państwo pokój dwuosobowy z widokiem na morze? | [dhíklino] κλίνη = bed (clinic).
τα ενοικιαζόμενα δωμάτια | rooms to let | pokoje do wynajęcia | npl | 🏠 | Μένουμε σε {ενοικιαζόμενα δωμάτια} κοντά στο λιμάνι. | We're staying in rooms to let near the port. | Mieszkamy w pokojach do wynajęcia blisko portu. | [enikiazómena dhomátia] Family-run rooms, typical on the islands.
η ακύρωση | cancellation | odwołanie; anulowanie | f | ❌ | Η {ακύρωση} είναι δωρεάν μέχρι την Παρασκευή. | Cancellation is free until Friday. | Anulowanie jest bezpłatne do piątku. | [akírosi] Ακυρώνω = to cancel.
ακυρώνω | to cancel | odwoływać; anulować | v | 🚫 | Η πτήση μας {ακυρώθηκε}. | Our flight was cancelled. | Nasz lot został odwołany. | [akiróno]
η καθυστέρηση | delay | opóźnienie | f | ⏳ | Το πλοίο έχει δύο ώρες {καθυστέρηση}. | The ferry is two hours late. | Prom ma dwie godziny opóźnienia. | [kathistérisi]
οι αποσκευές | luggage | bagaż | fpl | 🧳 | Πού παίρνουμε τις {αποσκευές}; | Where do we collect the luggage? | Gdzie odbieramy bagaż? | [aposkevés] Hand luggage = χειραποσκευή.
το τελωνείο | customs | urząd celny | n | 🛃 | Περάσαμε από το {τελωνείο} χωρίς πρόβλημα. | We went through customs without any problems. | Przeszliśmy przez kontrolę celną bez problemu. | [telonío]
ο ξεναγός / η ξεναγός | tour guide | przewodnik / przewodniczka | m | 🚩 | Ο {ξεναγός} μας μιλάει πολωνικά! | Our guide speaks Polish! | Nasz przewodnik mówi po polsku! | [ksenaghós] ξένος (foreigner) + άγω (lead).
η ενοικίαση αυτοκινήτου | car rental | wynajem samochodów | f | 🚙 | Πού είναι η {ενοικίαση αυτοκινήτου}; | Where's the car rental? | Gdzie jest wypożyczalnia samochodów? | [enikíasi aftokinítu]
το δίπλωμα οδήγησης | driving licence | prawo jazdy | n | 🪪 | Χρειάζομαι {δίπλωμα οδήγησης} για να νοικιάσω αυτοκίνητο; | Do I need a driving licence to rent a car? | Czy potrzebuję prawa jazdy, żeby wynająć samochód? | [dhíploma odhíyisis] Diploma = "folded document".
η βενζίνη | petrol | benzyna | f | ⛽ | Πρέπει να βάλουμε {βενζίνη}. | We need to get petrol. | Musimy zatankować. | [venzíni] Petrol station = το βενζινάδικο.
το λάστιχο | tyre; rubber hose | opona; wąż | n | 🛞 | Έσκασε το {λάστιχο}! | We've got a flat tyre! | Złapaliśmy gumę! | [lásticho] Also "elastic band".
η πρεσβεία | embassy | ambasada | f | 🏛️ | Πρέπει να πάω στην πολωνική {πρεσβεία}. | I need to go to the Polish embassy. | Muszę iść do polskiej ambasady. | [prezvía] Consulate = το προξενείο.
η αστυνομία | police | policja | f | 🚓 | Πρέπει να το δηλώσουμε στην {αστυνομία}. | We have to report it to the police. | Musimy to zgłosić na policję. | [astinomía] Emergency number: 112 (100 for police).
κλέβω | to steal | kraść | v | 🦹 | Μου {έκλεψαν} την τσάντα! | My bag has been stolen! | Ukradli mi torebkę! | [klévo] Aorist: έκλεψα. Kleptomania.
χάθηκα | I got lost | zgubiłam się | phr | 🗺️ | Νομίζω ότι {χάθηκα}. Μπορείτε να με βοηθήσετε; | I think I'm lost. Can you help me? | Chyba się zgubiłam. Może mi pan pomóc? | [cháthika] Aorist of χάνομαι.
η πληροφορία | piece of information | informacja | f | ℹ️ | Θέλω μια {πληροφορία}, παρακαλώ. | I'd like some information, please. | Chciałabym się czegoś dowiedzieć. | [pliroforía] Info desk: πληροφορίες.
η επιστροφή | return; refund | powrót; zwrot | f | 🔙 | Το εισιτήριο με {επιστροφή} είναι φτηνότερο. | The return ticket is cheaper. | Bilet powrotny jest tańszy. | [epistrofí]
το σακίδιο | backpack | plecak | n | 🎒 | Πάρε μόνο ένα {σακίδιο} για την εκδρομή. | Just take a backpack for the trip. | Weź tylko plecak na wycieczkę. | [sakídhio]
`,
  },
  {
    id: 'u42',
    level: 'B1',
    emoji: '🎭',
    title: { en: 'Culture & the arts', pl: 'Kultura i sztuka' },
    items: `
ο πολιτισμός | culture; civilisation | kultura; cywilizacja | m | 🏺 | Ο αρχαίος ελληνικός {πολιτισμός} επηρέασε όλη την Ευρώπη. | Ancient Greek culture influenced all of Europe. | Starożytna kultura grecka wpłynęła na całą Europę. | [politizmós] From πόλη.
η τέχνη | art | sztuka | f | 🎨 | Η σύγχρονη {τέχνη} δεν μου αρέσει πολύ. | I don't really like modern art. | Nie przepadam za sztuką współczesną. | [téchni] Technique, technology.
ο καλλιτέχνης / η καλλιτέχνιδα | artist | artysta / artystka | m | 🧑‍🎨 | Είναι γνωστή {καλλιτέχνιδα} στην Αθήνα. | She's a well-known artist in Athens. | Jest znaną artystką w Atenach. | [kalitéchnis] καλός + τέχνη.
ο πίνακας | painting; board; table | obraz; tablica | m | 🖼️ | Αυτός ο {πίνακας} είναι του Γκύζη. | This painting is by Gyzis. | Ten obraz jest autorstwa Gyzisa. | [pínakas] Also a blackboard and a table of data.
το άγαλμα | statue | posąg; rzeźba | n | 🗿 | Το {άγαλμα} είναι δύο χιλιάδων χρονών. | The statue is two thousand years old. | Posąg ma dwa tysiące lat. | [ághalma]
αρχαίος / αρχαία / αρχαίο | ancient | starożytny | adj | 🏛️ | Επισκεφτήκαμε το {αρχαίο} θέατρο της Επιδαύρου. | We visited the ancient theatre of Epidaurus. | Zwiedziliśmy starożytny teatr w Epidauros. | [archéos] Archaeology. Ruins = τα αρχαία.
η παράσταση | performance; show | przedstawienie | f | 🎟️ | Η {παράσταση} αρχίζει στις εννιά. | The performance starts at nine. | Przedstawienie zaczyna się o dziewiątej. | [parástasi]
ο συγγραφέας / η συγγραφέας | writer; author | pisarz / pisarka | m | ✒️ | Ο Καζαντζάκης είναι ο πιο γνωστός Έλληνας {συγγραφέας}. | Kazantzakis is the best-known Greek writer. | Kazandzakis to najbardziej znany grecki pisarz. | [singraféas]
το μυθιστόρημα | novel | powieść | n | 📗 | Διαβάζω ένα ελληνικό {μυθιστόρημα}. | I'm reading a Greek novel. | Czytam grecką powieść. | [mithistórima] μύθος + ιστορία.
η ποίηση | poetry | poezja | f | 📜 | Ο Σεφέρης πήρε Νόμπελ για την {ποίηση}. | Seferis won the Nobel for his poetry. | Seferis dostał Nobla za poezję. | [píisi] Ποιητής = poet. From ποιώ (make).
ο ποιητής / η ποιήτρια | poet | poeta / poetka | m | 🖋️ | Ο Καβάφης είναι μεγάλος {ποιητής}. | Cavafy is a great poet. | Kawafis to wielki poeta. | [piitís, piítria]
ο σκηνοθέτης / η σκηνοθέτιδα | director (film, theatre) | reżyser / reżyserka | m | 🎬 | Ο {σκηνοθέτης} της ταινίας είναι Έλληνας. | The film's director is Greek. | Reżyser filmu jest Grekiem. | [skinothétis] η σκηνή = stage, scene.
η έκθεση | exhibition; essay | wystawa; wypracowanie | f | 🖼️ | Πάμε στην {έκθεση} φωτογραφίας; | Shall we go to the photo exhibition? | Pójdziemy na wystawę fotografii? | [ékthesi] Also a school essay and a report.
η παράδοση | tradition; delivery | tradycja; dostawa | f | 🎻 | Η ελληνική {παράδοση} είναι ζωντανή στα χωριά. | Greek tradition is alive in the villages. | Grecka tradycja żyje na wsiach. | [parádhosi] Also a delivery or a handover.
παραδοσιακός / παραδοσιακή / παραδοσιακό | traditional | tradycyjny | adj | 🪕 | Ακούμε {παραδοσιακή} μουσική. | We're listening to traditional music. | Słuchamy muzyki tradycyjnej. | [paradhosiakós]
το πανηγύρι | village festival | odpust; festyn | n | 🎉 | Το καλοκαίρι πάμε σε κάθε {πανηγύρι}. | In summer we go to every village festival. | Latem chodzimy na każdy festyn. | [paniyíri] Saint's-day feast with music, dancing and food all night.
το έθιμο | custom | zwyczaj | n | 🕯️ | Είναι παλιό {έθιμο} να σπάμε πιάτα. | Smashing plates is an old custom. | Tłuczenie talerzy to stary zwyczaj. | [éthimo] Ethics, ethos.
ο χορός | dance | taniec | m | 🕺 | Ο συρτός είναι παραδοσιακός {χορός}. | The syrtos is a traditional dance. | Syrtos to taniec tradycyjny. | [chorós] Chorus — the ancient chorus danced and sang.
η κληρονομιά | heritage; inheritance | dziedzictwo; spadek | f | 🏺 | Η Ακρόπολη είναι παγκόσμια {κληρονομιά}. | The Acropolis is world heritage. | Akropol to światowe dziedzictwo. | [klironomiá]
επισκέπτομαι | to visit | zwiedzać; odwiedzać | v | 🧭 | Θέλω να {επισκεφτώ} τους Δελφούς. | I want to visit Delphi. | Chcę zwiedzić Delfy. | [episképtome] One-off form: επισκεφτώ.
η τραγωδία | tragedy | tragedia | f | 🎭 | Είδαμε μια αρχαία {τραγωδία} στην Επίδαυρο. | We saw an ancient tragedy at Epidaurus. | Obejrzeliśmy starożytną tragedię w Epidauros. | [traghodhía] Comedy = η κωμωδία.
`,
  },
  {
    id: 'u43',
    level: 'B1',
    emoji: '💳',
    title: { en: 'Money & consumption', pl: 'Pieniądze i konsumpcja' },
    items: `
ο λογαριασμός τράπεζας | bank account | konto bankowe | m | 🏦 | Θέλω να ανοίξω {λογαριασμό τράπεζας}. | I want to open a bank account. | Chcę otworzyć konto bankowe. | [logharyazmós trápezas] Also the bill: ο λογαριασμός.
η αποταμίευση | savings | oszczędności | f | 🐷 | Έχω λίγη {αποταμίευση} για τις διακοπές. | I have some savings for the holidays. | Mam trochę oszczędności na wakacje. | [apotamíefsi] In speech: οικονομίες.
μαζεύω λεφτά | to save money | oszczędzać pieniądze | phr | 💰 | {Μαζεύω λεφτά} για ένα αυτοκίνητο. | I'm saving up for a car. | Zbieram pieniądze na samochód. | [mazévo leftá] Literally "I gather money".
ξοδεύω | to spend | wydawać | v | 💸 | {Ξοδεύω} πολλά λεφτά σε ρούχα. | I spend a lot of money on clothes. | Wydaję dużo pieniędzy na ubrania. | [ksodhévo] Τα έξοδα = expenses.
τα έξοδα | expenses | wydatki | npl | 🧾 | Τα {έξοδα} του σπιτιού είναι πολλά. | The household expenses are high. | Wydatki na dom są duże. | [éksodha]
χρωστάω | to owe | być winnym | v | 🧮 | Σου {χρωστάω} δέκα ευρώ. | I owe you ten euros. | Jestem ci winna dziesięć euro. | [chrostáo] Debt = το χρέος.
το δάνειο | loan | pożyczka; kredyt | n | 🏠 | Πήραμε {δάνειο} για το σπίτι. | We took out a loan for the house. | Wzięliśmy kredyt na dom. | [dhánio] Δανείζω = to lend, δανείζομαι = to borrow.
δανείζω | to lend | pożyczać (komuś) | v | 🤲 | Μου {δανείζεις} το ποδήλατό σου; | Will you lend me your bike? | Pożyczysz mi rower? | [dhanízo]
ο φόρος | tax | podatek | m | 🏛️ | Πληρώνουμε πολλούς {φόρους}. | We pay a lot of taxes. | Płacimy dużo podatków. | [fóros] VAT = ΦΠΑ.
η επιστροφή χρημάτων | refund | zwrot pieniędzy | f | 💶 | Θα ήθελα {επιστροφή χρημάτων}, παρακαλώ. | I'd like a refund, please. | Poproszę o zwrot pieniędzy. | [epistrofí chrimáton] τα χρήματα = money (formal).
η εγγύηση | guarantee; deposit | gwarancja; kaucja | f | 📃 | Το κινητό έχει δύο χρόνια {εγγύηση}. | The phone has a two-year guarantee. | Telefon ma dwa lata gwarancji. | [engíisi]
η προσφορά | special offer; supply | promocja; oferta | f | 🏷️ | Οι ντομάτες είναι σε {προσφορά}. | The tomatoes are on special offer. | Pomidory są w promocji. | [prosforá] Supply and demand = προσφορά και ζήτηση.
ο καταναλωτής / η καταναλώτρια | consumer | konsument / konsumentka | m | 🛍️ | Ο {καταναλωτής} έχει δικαιώματα. | The consumer has rights. | Konsument ma prawa. | [katanalotís]
η ποιότητα | quality | jakość | f | ⭐ | Η {ποιότητα} είναι πιο σημαντική από την τιμή. | Quality is more important than price. | Jakość jest ważniejsza niż cena. | [piótita]
η ποσότητα | quantity | ilość | f | 🔢 | Τι {ποσότητα} θέλετε; | What quantity would you like? | Jaką ilość pan sobie życzy? | [posótita] From πόσο.
αξίζει | it's worth it | warto; jest wart | v | 💎 | {Αξίζει} να δεις τα Μετέωρα. | Meteora is worth seeing. | Warto zobaczyć Meteory. | [aksízi] Δεν αξίζει = it's not worth it. Axiom.
η αξία | value | wartość | f | 💍 | Το δαχτυλίδι έχει μεγάλη συναισθηματική {αξία}. | The ring has great sentimental value. | Pierścionek ma dużą wartość sentymentalną. | [aksía]
πανάκριβος / πανάκριβη / πανάκριβο | very expensive | bardzo drogi | adj | 💸 | Το ξενοδοχείο ήταν {πανάκριβο}. | The hotel was really expensive. | Hotel był strasznie drogi. | [panákrivos] παν- intensifies: πανέμορφος = gorgeous.
η συνδρομή | subscription | abonament; subskrypcja | f | 📺 | Ακύρωσα τη {συνδρομή} μου. | I cancelled my subscription. | Anulowałam subskrypcję. | [sindhromí]
δωρεάν | free (of charge) | za darmo | adv | 🆓 | Η είσοδος είναι {δωρεάν} την Κυριακή. | Admission is free on Sunday. | Wstęp jest bezpłatny w niedzielę. | [dhoreán] From δώρο. Never changes. In speech: τζάμπα.
η μάρκα | brand; make | marka | f | 🏷️ | Τι {μάρκα} είναι το αυτοκίνητό σου; | What make is your car? | Jakiej marki jest twój samochód? | [márka]
`,
  },
  {
    id: 'u44',
    level: 'B1',
    emoji: '🔗',
    title: { en: 'Linking words', pl: 'Słowa łączące zdania' },
    items: `
όμως | however; but | jednak | conj | ↔️ | Ήθελα να έρθω, {όμως} ήμουν άρρωστη. | I wanted to come, but I was ill. | Chciałam przyjść, ale byłam chora. | [ómos] Also after a word: Εγώ όμως…
ενώ | while; whereas | podczas gdy; chociaż | conj | ⏸️ | Εγώ μαγειρεύω {ενώ} εσύ βλέπεις τηλεόραση! | I'm cooking while you watch TV! | Ja gotuję, a ty oglądasz telewizję! | [enó]
επειδή | because | ponieważ | conj | 🔗 | Δεν ήρθα {επειδή} έβρεχε. | I didn't come because it was raining. | Nie przyszłam, bo padało. | [epidhí] Γιατί also means "because".
γι' αυτό | that's why; so | dlatego | conj | ➡️ | Ήμουν κουρασμένη, {γι' αυτό} έμεινα σπίτι. | I was tired, so I stayed home. | Byłam zmęczona, dlatego zostałam w domu. | [yaftó] για + αυτό. Formal: επομένως.
άρα | so; therefore | więc; czyli | conj | ∴ | Δεν έχει λεφτά, {άρα} δεν θα έρθει. | She has no money, so she won't come. | Nie ma pieniędzy, więc nie przyjdzie. | [ára]
αν | if | jeśli; jeżeli | conj | ❓ | {Αν} βρέξει, θα μείνουμε μέσα. | If it rains, we'll stay inside. | Jeśli będzie padać, zostaniemy w środku. | [an] Also "whether": δεν ξέρω αν…
όταν | when | kiedy (gdy) | conj | ⏰ | {Όταν} ήμουν μικρή, ζούσα στο Γκντανσκ. | When I was little, I lived in Gdańsk. | Kiedy byłam mała, mieszkałam w Gdańsku. | [ótan] Not a question: questions use πότε.
αφού | since; after | skoro; po tym jak | conj | 🔁 | {Αφού} δεν θέλεις, δεν πάμε. | Since you don't want to, we won't go. | Skoro nie chcesz, nie idziemy. | [afú]
μόλις | as soon as; just | jak tylko; dopiero co | conj | ⚡ | {Μόλις} φτάσεις, πάρε με τηλέφωνο. | As soon as you arrive, call me. | Jak tylko dojedziesz, zadzwoń do mnie. | [mólis] Also "just": μόλις έφτασα = I've just arrived.
μέχρι να | until | dopóki nie | conj | ⏳ | Περίμενε {μέχρι να} έρθω. | Wait until I come. | Poczekaj, aż przyjdę. | [méchri na]
για να | in order to; so that | żeby; aby | conj | 🎯 | Μαθαίνω ελληνικά {για να} μιλάω με τους φίλους μου. | I'm learning Greek to talk to my friends. | Uczę się greckiego, żeby rozmawiać z przyjaciółmi. | [ya na]
παρόλο που | although | chociaż; mimo że | conj | 🌧️ | {Παρόλο που} έβρεχε, πήγαμε βόλτα. | Although it was raining, we went for a walk. | Mimo że padało, poszliśmy na spacer. | [parólo pu]
ούτε… ούτε | neither… nor | ani… ani | conj | 🚫 | Δεν θέλω {ούτε} καφέ ούτε τσάι. | I want neither coffee nor tea. | Nie chcę ani kawy, ani herbaty. | [úte… úte]
είτε… είτε | either… or | albo… albo | conj | ↔️ | {Είτε} σήμερα είτε αύριο, δεν με πειράζει. | Either today or tomorrow, I don't mind. | Albo dziś, albo jutro, wszystko mi jedno. | [íte… íte]
επιπλέον | furthermore; extra | ponadto; dodatkowy | adv | ➕ | {Επιπλέον}, το ξενοδοχείο έχει πισίνα. | Furthermore, the hotel has a pool. | Ponadto hotel ma basen. | [epipléon]
τελικά | in the end; finally | w końcu; ostatecznie | adv | 🏁 | {Τελικά} δεν πήγαμε. | In the end we didn't go. | W końcu nie poszliśmy. | [teliká] From τέλος.
πρώτα | first | najpierw | adv | 1️⃣ | {Πρώτα} τρώμε, μετά πάμε για μπάνιο. | First we eat, then we go for a swim. | Najpierw jemy, potem idziemy popływać. | [próta]
στο μεταξύ | meanwhile | w międzyczasie | adv | ⏱️ | {Στο μεταξύ}, ετοιμάζω τον καφέ. | Meanwhile, I'll make the coffee. | W międzyczasie zrobię kawę. | [sto metaksí]
γενικά | in general | ogólnie; w ogóle | adv | 🌐 | {Γενικά} μου αρέσει η Αθήνα. | In general I like Athens. | Ogólnie lubię Ateny. | [yeniká]
λοιπόν | so; well | więc; no więc | adv | 💬 | {Λοιπόν}, τι κάνουμε απόψε; | So, what are we doing tonight? | No więc, co robimy wieczorem? | [lipón] The classic way to start a sentence.
χωρίς να | without (doing) | nie (robiąc czegoś); bez | conj | 🚫 | Έφυγε {χωρίς να} πει αντίο. | He left without saying goodbye. | Wyszedł bez pożegnania. | [chorís na]
`,
  },
  {
    id: 'u45',
    level: 'B1',
    emoji: '💡',
    title: { en: 'Ideas & abstract words', pl: 'Pojęcia abstrakcyjne' },
    items: `
η ζωή | life | życie | f | 🌱 | Η {ζωή} στο νησί είναι πιο αργή. | Life on the island is slower. | Życie na wyspie jest wolniejsze. | [zoí] Biology? No — but zoology, yes (ζώο, ζωή).
ο θάνατος | death | śmierć | m | 🥀 | Ο {θάνατος} του παππού ήταν μεγάλο χτύπημα. | Grandpa's death was a big blow. | Śmierć dziadka była wielkim ciosem. | [thánatos] Euthanasia = "good death".
η αλλαγή | change | zmiana | f | 🔄 | Χρειάζομαι μια {αλλαγή}. | I need a change. | Potrzebuję zmiany. | [alayí] From αλλάζω.
η λύση | solution | rozwiązanie | f | 🔑 | Πρέπει να βρούμε μια {λύση}. | We have to find a solution. | Musimy znaleźć rozwiązanie. | [lísi] Analysis, paralysis — from λύω (untie).
ο λόγος | reason; speech; word | powód; mowa | m | 🗨️ | Για ποιον {λόγο} έφυγε; | For what reason did he leave? | Z jakiego powodu wyjechał? | [lóghos] Logic, logo, -logy. Έχεις τον λόγο μου = you have my word.
η αιτία | cause | przyczyna | f | 🧩 | Ποια είναι η {αιτία} του προβλήματος; | What's the cause of the problem? | Jaka jest przyczyna problemu? | [etía] Aetiology.
το αποτέλεσμα | result | wynik; rezultat | n | 📊 | Τι {αποτέλεσμα} έφερε η εξέταση; | What did the test show? | Jaki był wynik badania? | [apotélezma] Also a football score.
η σημασία | meaning; importance | znaczenie | f | ❗ | Δεν έχει {σημασία}. | It doesn't matter. | To nie ma znaczenia. | [simasía] Σημαντικός = important.
σημαντικός / σημαντική / σημαντικό | important | ważny | adj | ⭐ | Είναι πολύ {σημαντικό} για μένα. | It's very important to me. | To dla mnie bardzo ważne. | [simandikós]
η δυνατότητα | possibility; ability | możliwość | f | 🚪 | Έχεις τη {δυνατότητα} να δουλέψεις από το σπίτι. | You have the possibility of working from home. | Masz możliwość pracy z domu. | [dhinatótita] Δυνατός = strong; possible. Dynamite!
η ανάγκη | need; necessity | potrzeba | f | 🆘 | Δεν υπάρχει {ανάγκη} να έρθεις. | There's no need for you to come. | Nie ma potrzeby, żebyś przychodziła. | [anángi] Έχω ανάγκη από… = I need…
η αλήθεια | truth | prawda | f | 🧭 | Πες μου την {αλήθεια}. | Tell me the truth. | Powiedz mi prawdę. | [alíthia] Αλήθεια; alone = Really?
το ψέμα | lie | kłamstwo | n | 🤥 | Μη λες {ψέματα}! | Don't tell lies! | Nie kłam! | [pséma] Neuter -μα. "To lie" = λέω ψέματα.
η ομορφιά | beauty | piękno | f | 🌺 | Η {ομορφιά} της Σαντορίνης σε αφήνει άφωνο. | The beauty of Santorini leaves you speechless. | Piękno Santorynu odbiera mowę. | [omorfiá] From όμορφος.
η δύναμη | strength; power | siła; moc | f | 💪 | Δεν έχω {δύναμη} σήμερα. | I've got no energy today. | Nie mam dziś siły. | [dhínami] Dynamic, dynamo.
η ευτυχία | happiness | szczęście | f | 😊 | Τα λεφτά δεν φέρνουν την {ευτυχία}. | Money doesn't bring happiness. | Pieniądze nie dają szczęścia. | [eftichía] Luck is η τύχη.
η τύχη | luck; fate | szczęście (los); przypadek | f | 🎲 | Τι {τύχη}! | What luck! | Co za szczęście! | [tíchi] Κατά τύχη = by chance.
η σιγουριά | certainty; security | pewność | f | 🔐 | Δεν το ξέρω με {σιγουριά}. | I don't know for sure. | Nie wiem tego na pewno. | [sighuriá] From σίγουρος (sure).
η εμφάνιση | appearance; looks | wygląd | f | 👀 | Η {εμφάνιση} δεν είναι το παν. | Looks aren't everything. | Wygląd to nie wszystko. | [emfánisi] Emphasis is a cousin.
το παράδειγμα | example | przykład | n | 📝 | Για {παράδειγμα}, η λέξη «φιλοξενία». | For example, the word "filoxenia". | Na przykład słowo „filoxenia”. | [parádhighma] Paradigm. "For example" = για παράδειγμα.
η φιλοξενία | hospitality | gościnność | f | 🫶 | Η ελληνική {φιλοξενία} είναι διάσημη. | Greek hospitality is famous. | Grecka gościnność jest słynna. | [filoksenía] "Love of strangers" — a core Greek value.
το φιλότιμο | sense of honour; generosity | poczucie honoru; szlachetność | n | 🫡 | Έχει {φιλότιμο}, πάντα βοηθάει. | He has filotimo, he always helps. | Ma poczucie honoru, zawsze pomaga. | [filótimo] "Love of honour" — doing the right thing without being asked. Famous for being hard to translate.
ολόκληρος / ολόκληρη / ολόκληρο | whole; entire | cały | adj | 🌕 | Διάβασα {ολόκληρο} το βιβλίο σε μία μέρα. | I read the whole book in one day. | Przeczytałam całą książkę w jeden dzień. | [olókliros]
`,
  },
  {
    id: 'u46',
    level: 'B1',
    emoji: '📞',
    title: { en: 'Phone, letters & forms', pl: 'Telefon, listy i formularze' },
    items: `
ο τηλεφωνητής | voicemail; answering machine | poczta głosowa | m | 📼 | Άφησέ μου μήνυμα στον {τηλεφωνητή}. | Leave me a message on my voicemail. | Zostaw mi wiadomość na poczcie głosowej. | [tilefonitís] Greeks answer the phone with Ναι; Παρακαλώ; Εμπρός; or Έλα (to friends).
εμπρός | hello? (on the phone) | halo? | int | 📞 | {Εμπρός}; Ποιος είναι; | Hello? Who's calling? | Halo? Kto mówi? | [embrós] Literally "forward!".
ποιος είναι | who is it?; who's calling? | kto mówi?; kto tam? | phr | 🤔 | — Χτυπάει η πόρτα! — {Ποιος είναι}; | — Someone's at the door! — Who is it? | — Ktoś dzwoni do drzwi! — Kto tam? | [pyos íne]
τηλεφωνώ | to phone | dzwonić (telefonować) | v | 📲 | Θα σου {τηλεφωνήσω} αύριο. | I'll call you tomorrow. | Zadzwonię do ciebie jutro. | [tilefonó] In speech: παίρνω τηλέφωνο.
η κλήση | call | połączenie; rozmowa | f | 📳 | Έχω τρεις αναπάντητες {κλήσεις}. | I have three missed calls. | Mam trzy nieodebrane połączenia. | [klísi] Missed call = αναπάντητη κλήση.
κλείνω το τηλέφωνο | to hang up | rozłączać się | phr | 📵 | Μου {έκλεισε το τηλέφωνο}! | He hung up on me! | Rozłączył się! | [klíno to tiléfono]
μένω στη γραμμή | to hold the line | nie rozłączać się | phr | ⏳ | {Μείνετε στη γραμμή}, παρακαλώ. | Please hold the line. | Proszę się nie rozłączać. | [méno sti ghramí] η γραμμή = line.
το γράμμα | letter | list; litera | n | ✉️ | Μου έστειλε ένα {γράμμα} από την Αθήνα. | She sent me a letter from Athens. | Wysłała mi list z Aten. | [ghráma] Also a letter of the alphabet. Grammar!
ο φάκελος | envelope; folder | koperta; teczka | m | 📁 | Βάλε το γράμμα στον {φάκελο}. | Put the letter in the envelope. | Włóż list do koperty. | [fákelos]
η διεύθυνση | address; management | adres; dyrekcja | f | 🏠 | Μου δίνετε τη {διεύθυνση} του ξενοδοχείου; | Could you give me the hotel's address? | Poda mi pan adres hotelu? | [dhiéfthinsi]
το έντυπο | form | formularz | n | 📋 | Συμπληρώστε αυτό το {έντυπο}. | Fill in this form. | Proszę wypełnić ten formularz. | [éndipo] Also η φόρμα.
συμπληρώνω | to fill in; to complete | wypełniać; uzupełniać | v | ✍️ | {Συμπληρώνω} τα στοιχεία μου. | I'm filling in my details. | Wypełniam swoje dane. | [simbliróno]
τα στοιχεία | details; data | dane | npl | 🪪 | Δώστε μου τα {στοιχεία} σας, παρακαλώ. | Give me your details, please. | Proszę podać swoje dane. | [stichía] Also "elements".
το επώνυμο | surname | nazwisko | n | 🏷️ | Γράψτε το {επώνυμο} με κεφαλαία. | Write your surname in capitals. | Proszę napisać nazwisko wielkimi literami. | [epónimo] Eponym.
το όνομα | name; first name | imię | n | 📛 | Τι ωραίο {όνομα}! | What a lovely name! | Jakie piękne imię! | [ónoma] Plural τα ονόματα. Onomatopoeia.
η υπογραφή | signature | podpis | f | ✒️ | Βάλτε την {υπογραφή} σας εδώ. | Put your signature here. | Proszę się tu podpisać. | [ipoghrafí] υπογράφω = to sign.
η ημερομηνία | date (calendar) | data | f | 📅 | Ποια είναι η {ημερομηνία} γέννησής σας; | What is your date of birth? | Jaka jest pani data urodzenia? | [imerominía]
αγαπητέ / αγαπητή | dear (in letters) | drogi / droga | phr | 💌 | {Αγαπητή} Ελένη, | Dear Eleni, | Droga Eleni, | [aghapité, aghapití] Formal: Αξιότιμε κύριε / Αξιότιμη κυρία.
με εκτίμηση | yours sincerely | z poważaniem | phr | 🖋️ | {Με εκτίμηση}, Άννα Νόβακ | Yours sincerely, Anna Nowak | Z poważaniem, Anna Nowak | [me ektímisi] To friends: Φιλιά! (kisses) or Με αγάπη.
το συνημμένο | attachment | załącznik | n | 📎 | Σας στέλνω το βιογραφικό μου στο {συνημμένο}. | I'm sending you my CV as an attachment. | Przesyłam CV w załączniku. | [sinimméno]
η ταυτότητα | ID card; identity | dowód osobisty; tożsamość | f | 🪪 | Έχετε μαζί σας την {ταυτότητα}; | Do you have your ID card with you? | Ma pan przy sobie dowód osobisty? | [taftótita] Every Greek carries one.
`,
  },
  {
    id: 'u47',
    level: 'B1',
    emoji: '🫒',
    title: { en: 'Everyday expressions', pl: 'Wyrażenia na co dzień' },
    items: `
σιγά σιγά | slowly; little by little | powoli; krok po kroku | phr | 🐢 | {Σιγά σιγά} μαθαίνω ελληνικά! | Little by little, I'm learning Greek! | Powoli uczę się greckiego! | [sighá sighá] The name of this course. Σιγά! alone = Careful! or "No way!".
έλα ντε | come on!; well, there you go | no właśnie!; no co ty! | phr | 🙄 | — Δεν ήξερα ότι είναι Κυριακή! — {Έλα ντε}! | — I didn't know it was Sunday! — Well, exactly! | — Nie wiedziałam, że jest niedziela! — No właśnie! | [éla de]
άντε | come on!; go on! | no dalej!; dawaj! | int | 👉 | {Άντε}, πάμε, αργήσαμε! | Come on, let's go, we're late! | No dalej, idziemy, spóźniliśmy się! | [ánde] Άντε γεια! = Get lost! (careful).
μπα | nah; no way | eee tam; skąd | int | 🤷 | — Θα έρθει; — {Μπα}, δεν νομίζω. | — Will he come? — Nah, I don't think so. | — Przyjdzie? — Eee tam, nie sądzę. | [ba]
ωχ | oh no!; ouch! | ojej!; au! | int | 😬 | {Ωχ}, ξέχασα τα κλειδιά! | Oh no, I forgot the keys! | Ojej, zapomniałam kluczy! | [och]
πω πω | wow!; oh my! | o rany!; ojej! | int | 😲 | {Πω πω}, τι ζέστη! | Wow, it's so hot! | O rany, ale upał! | [po po] Shows surprise or dismay.
ορίστε μας | well, well! | no proszę! | phr | 🙃 | {Ορίστε μας}, ήρθε και ο Νίκος! | Well, well — Nikos has turned up too! | No proszę, przyszedł też Nikos! | [oríste mas]
στα καλά καθούμενα | out of the blue | ni stąd, ni zowąd | phr | 🌩️ | {Στα καλά καθούμενα} μου είπε ότι φεύγει. | Out of the blue he told me he was leaving. | Ni stąd, ni zowąd powiedział, że wyjeżdża. | [sta kalá kathúmena] Literally "while sitting nicely".
δεν βαριέσαι | never mind; forget it | nieważne; daj spokój | phr | 🤷‍♂️ | {Δεν βαριέσαι}, θα το κάνουμε αύριο. | Never mind, we'll do it tomorrow. | Daj spokój, zrobimy to jutro. | [dhen varyése]
καλή δύναμη | good luck (with something hard) | trzymaj się; powodzenia | phr | 💪 | Έχεις πολλή δουλειά; {Καλή δύναμη}! | Got a lot of work? Hang in there! | Masz dużo pracy? Trzymaj się! | [kalí dhínami] "Good strength".
καλή συνέχεια | have a good rest of the day | miłego dnia (dalej) | phr | 🌤️ | Ευχαριστώ πολύ, {καλή συνέχεια}! | Thanks a lot, have a good rest of your day! | Dziękuję bardzo, miłego dnia! | [kalí sinéchia] "Good continuation". Very common goodbye.
καλό μήνα | happy new month | dobrego miesiąca | phr | 🗓️ | {Καλό μήνα} σε όλους! | Happy new month, everyone! | Dobrego miesiąca wszystkim! | [kaló mína] Greeks wish this on the first of every month.
καλή εβδομάδα | have a good week | dobrego tygodnia | phr | 📅 | Τα λέμε, {καλή εβδομάδα}! | See you, have a good week! | Do zobaczenia, dobrego tygodnia! | [kalí evdhomádha] Said on Mondays (and Sunday evenings).
με γεια | enjoy it! (new things) | na zdrowie! (nowa rzecz) | phr | 👗 | Ωραίο φόρεμα! {Με γεια}! | Nice dress! Enjoy wearing it! | Ładna sukienka! Noś na zdrowie! | [me ya] Said about new clothes, haircuts, cars. Reply: Ευχαριστώ!
να σου ζήσει | congratulations (on a baby, a name day) | niech żyje! | phr | 👶 | Γέννησες; {Να σου ζήσει}! | You had the baby? Congratulations! | Urodziłaś? Gratulacje! | [na su zísi] "May he/she live for you".
καλή αρχή | good start! | udanego początku! | phr | 🚀 | Ξεκινάς καινούργια δουλειά; {Καλή αρχή}! | You're starting a new job? Good luck! | Zaczynasz nową pracę? Powodzenia na start! | [kalí archí]
ό,τι να 'ναι | whatever; rubbish | byle co; bez sensu | phr | 🙄 | Αυτή η ταινία ήταν {ό,τι να 'ναι}. | That film was rubbish. | Ten film był do niczego. | [óti na ne] ό,τι (with a comma) = whatever.
πάει καλά | it's going well | idzie dobrze | phr | 👍 | Η δουλειά {πάει καλά}, ευτυχώς. | Work is going well, luckily. | Praca idzie dobrze, na szczęście. | [pái kalá] Πάει καλά; = Is everything OK? Also "you're crazy!": Δεν πας καλά!
έχω κέφι | I'm in a good mood | mam dobry humor | phr | 🥳 | Σήμερα {έχω κέφι} για χορό! | Today I'm in the mood for dancing! | Dziś mam ochotę na tańce! | [écho kéfi] το κέφι = high spirits, joy of life.
μάλιστα | yes indeed; right (polite) | tak jest; owszem | adv | 🫡 | — Είστε η κυρία Νόβακ; — {Μάλιστα}. | — Are you Mrs Nowak? — Yes, I am. | — Czy pani Nowak? — Tak, to ja. | [málista] A polite, emphatic "yes"; also "even".
κουράγιο | courage!; chin up! | odwagi!; głowa do góry! | int | 🦁 | {Κουράγιο}, όλα θα πάνε καλά! | Chin up, everything will be fine! | Głowa do góry, wszystko będzie dobrze! | [kurájo] From Italian "coraggio".
`,
  },
];

export const FIELDS = ['word','en','pl','type','emoji','ex','exEn','exPl','note'];
