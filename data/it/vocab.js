// Italian core vocabulary for Polish speakers, ordered by usefulness and frequency.
// Everything a learner reads is in Polish.
//
// One line per item, fields separated by " | ":
//   italian | polish | type | emoji | example (target in {braces}) | example PL | note (PL, "-" for none)
// type: m / f (noun gender), mpl / fpl (plural nouns), v, adj, adv, prep, conj, pron, det, num, int, phr
// Nouns include their article ("la casa"), so gender is learned together with the word.
// Alternatives are separated by " / ". The item id comes from the Italian text.

export const FIELDS = ['word', 'pl', 'type', 'emoji', 'ex', 'exPl', 'note'];

export const UNITS = [
  {
    id: 'u01',
    level: 'A1',
    emoji: '👋',
    title: { pl: 'Cześć!', en: 'Hello!' },
    items: `
ciao | cześć | phr | 👋 | {Ciao}, come stai? | Cześć, jak się masz? | Na powitanie i na pożegnanie — dokładnie jak polskie „cześć”. Tylko do znajomych.
buongiorno | dzień dobry | phr | ☀️ | {Buongiorno}, signora! | Dzień dobry pani! | Dosłownie „dobry dzień” — zbudowane tak samo jak po polsku. Mówi się mniej więcej do popołudnia.
buonasera | dobry wieczór | phr | 🌆 | {Buonasera} a tutti! | Dobry wieczór wszystkim! | Włosi mówią tak już od około 16–17.
buonanotte | dobranoc | phr | 🌙 | {Buonanotte}, a domani! | Dobranoc, do jutra! | -
arrivederci | do widzenia | phr | 🚪 | Grazie, {arrivederci}! | Dziękuję, do widzenia! | Dosłownie „do ponownego zobaczenia” — jak po polsku.
grazie | dziękuję | phr | 🙏 | {Grazie} mille! | Wielkie dzięki! | „Grazie mille” = dosłownie „tysiąc dzięki”.
prego | proszę bardzo; nie ma za co | phr | 😊 | — Grazie! — {Prego}! | — Dziękuję! — Nie ma za co! | Odpowiedź na „grazie”, a także zaproszenie: „Prego, entri!” = Proszę wejść!
per favore | proszę (prosząc o coś) | phr | 🙋 | Un caffè, {per favore}. | Kawę poproszę. | Tylko gdy o coś prosisz. Na „grazie” odpowiada się „prego”.
scusi | przepraszam (pana / panią) | phr | 🙇 | {Scusi}, dov'è la stazione? | Przepraszam, gdzie jest dworzec? | Forma grzecznościowa. Do znajomych: „scusa”.
sì | tak | adv | ✅ | {Sì}, certo! | Tak, oczywiście! | Z akcentem! Bez akcentu „si” znaczy „się”.
no | nie | adv | ❌ | {No}, grazie. | Nie, dziękuję. | -
come stai? | jak się masz? | phr | 🤗 | Ciao Marco, {come stai}? | Cześć Marco, jak się masz? | Do znajomych. Grzecznie, do pana lub pani: „Come sta?”.
bene | dobrze | adv | 👍 | Sto {bene}, grazie. | Dobrze się czuję, dziękuję. | „Sto bene” = mam się dobrze.
mi chiamo | nazywam się | phr | 🏷️ | {Mi chiamo} Anna. | Nazywam się Anna. | Dosłownie „nazywam siebie” — zupełnie jak polskie „nazywam się”.
piacere | miło mi | phr | 🤝 | {Piacere}, io sono Luca. | Miło mi, jestem Luca. | Mówi się przy poznawaniu kogoś, często z podaniem ręki.
il signore | pan | m | 👨 | Buongiorno, {signore}. | Dzień dobry panu. | Przed nazwiskiem traci -e: „il signor Rossi”.
la signora | pani | f | 👩 | Buonasera, {signora}! | Dobry wieczór pani! | -
a presto | do zobaczenia wkrótce | phr | 👋 | Ciao, {a presto}! | Cześć, do zobaczenia! | -
benvenuto / benvenuta | witaj; witamy | phr | 🎉 | {Benvenuta} in Italia! | Witaj we Włoszech! | Końcówka zależy od osoby: benvenuto (do mężczyzny), benvenuta (do kobiety), benvenuti (do grupy).
`,
  },
  {
    id: 'u02',
    level: 'A1',
    emoji: '🧍',
    title: { pl: 'Ja, ty… być i mieć', en: 'I, you… to be & to have' },
    items: `
io | ja | pron | 🙋 | {Io} sono Anna. | Ja jestem Anna. | Zwykle się go pomija, tak jak w polskim: „Sono Anna” = Jestem Anna.
tu | ty | pron | 👉 | E {tu}, come ti chiami? | A ty, jak się nazywasz? | -
lui | on | pron | 👨 | {Lui} è mio marito. | On jest moim mężem. | -
lei | ona; pan / pani (grzecznie) | pron | 👩 | {Lei} è italiana? | Czy pani jest Włoszką? | „Lei” to także forma grzecznościowa, jak polskie „pani / pan”, zawsze z czasownikiem w 3. osobie.
noi | my | pron | 👫 | {Noi} siamo polacchi. | Jesteśmy Polakami. | -
voi | wy | pron | 👥 | {Voi} siete stanchi? | Jesteście zmęczeni? | -
loro | oni; one | pron | 👨‍👩‍👧 | {Loro} sono in vacanza. | Oni są na wakacjach. | -
essere | być | v | 🧍 | Voglio {essere} felice. | Chcę być szczęśliwa. | sono, sei, è, siamo, siete, sono. Uwaga: „è” (jest) z akcentem, „e” (i) bez.
sono | jestem; (oni) są | v | 🙋 | {Sono} polacca. | Jestem Polką. | Ta sama forma dla „io” i „loro”: sono = jestem / są.
è | jest | v | ☝️ | Marco {è} a casa. | Marco jest w domu. | Z akcentem! „e” bez akcentu znaczy „i”.
avere | mieć | v | 🎒 | Vorrei {avere} più tempo. | Chciałabym mieć więcej czasu. | ho, hai, ha, abbiamo, avete, hanno. Litera h jest nieme: „ho” czyta się [o].
ho | mam | v | ✋ | {Ho} due figli. | Mam dwoje dzieci. | Czyta się [o] — h jest nieme.
ha | ma | v | 👆 | Lei {ha} un gatto. | Ona ma kota. | Czyta się [a].
c'è | jest (znajduje się) | phr | 📍 | {C'è} un bar qui vicino? | Czy jest tu w pobliżu jakiś bar? | Czyta się [czE]. Liczba mnoga: „ci sono”.
ci sono | są (znajdują się) | phr | 📍 | {Ci sono} molti turisti. | Jest dużo turystów. | -
avere fame | być głodnym | phr | 🍽️ | {Ho fame}! | Jestem głodna! | Dosłownie „mam głód”.
avere sete | chcieć pić | phr | 🥤 | {Ho sete}. | Chce mi się pić. | Dosłownie „mam pragnienie”.
stanco / stanca | zmęczony / zmęczona | adj | 😴 | Sono molto {stanca}. | Jestem bardzo zmęczona. | -
italiano / italiana | Włoch / Włoszka; włoski | adj | 🇮🇹 | Mio marito è {italiano}. | Mój mąż jest Włochem. | Narodowości pisze się małą literą: italiano, polacco.
polacco / polacca | Polak / Polka; polski | adj | 🇵🇱 | Sono {polacca}. | Jestem Polką. | Liczba mnoga: polacchi, polacche (z „h”, żeby zostało [k]).
`,
  },
  {
    id: 'u03',
    level: 'A1',
    emoji: '⚙️',
    title: { pl: 'Najważniejsze czasowniki', en: 'Essential verbs' },
    items: `
fare | robić | v | 🛠️ | Cosa {fai} stasera? | Co robisz dziś wieczorem? | faccio, fai, fa, facciamo, fate, fanno. „Fa caldo” = jest gorąco.
andare | iść; jechać | v | 🚶 | {Vado} a casa. | Idę do domu. | vado, vai, va, andiamo, andate, vanno. Jedno słowo na „iść” i „jechać”!
venire | przychodzić; przyjeżdżać | v | 🏃 | {Vieni} con me? | Pójdziesz ze mną? | vengo, vieni, viene, veniamo, venite, vengono.
volere | chcieć | v | 🙏 | {Voglio} un gelato! | Chcę loda! | voglio, vuoi, vuole, vogliamo, volete, vogliono.
vorrei | chciałabym; chciałbym | phr | 🙂 | {Vorrei} un cappuccino, per favore. | Poproszę cappuccino. | Najgrzeczniejszy sposób zamawiania — jak polskie „chciałabym”.
potere | móc | v | 💪 | {Posso} entrare? | Czy mogę wejść? | posso, puoi, può, possiamo, potete, possono.
dovere | musieć | v | ⚠️ | {Devo} lavorare domani. | Muszę jutro pracować. | devo, devi, deve, dobbiamo, dovete, devono.
sapere | wiedzieć; umieć | v | 🧠 | Non lo {so}. | Nie wiem. | so, sai, sa, sappiamo, sapete, sanno. „So nuotare” = umiem pływać.
parlare | mówić | v | 🗣️ | {Parli} italiano? | Mówisz po włosku? | Wzór czasowników na -are: parlo, parli, parla, parliamo, parlate, parlano.
capire | rozumieć | v | 💡 | Non {capisco}. | Nie rozumiem. | capisco, capisci, capisce, capiamo, capite, capiscono. „sco” = [sko], „sci” = [szi].
mangiare | jeść | v | 🍝 | {Mangiamo} insieme? | Zjemy razem? | „gia” czyta się [dża]: man-DŻA-re.
bere | pić | v | 🍷 | Cosa vuoi {bere}? | Co chcesz do picia? | bevo, bevi, beve, beviamo, bevete, bevono.
vedere | widzieć | v | 👀 | Ci {vediamo} domani! | Do zobaczenia jutro! | „Ci vediamo” = widzimy się, do zobaczenia.
dire | mówić; powiedzieć | v | 💬 | Come si {dice} „dom” in italiano? | Jak się mówi „dom” po włosku? | dico, dici, dice, diciamo, dite, dicono.
stare | mieć się; zostawać | v | 🧘 | Come {stai}? | Jak się masz? | sto, stai, sta, stiamo, state, stanno. O samopoczuciu: „sto bene” = mam się dobrze.
prendere | brać; wziąć | v | ✋ | {Prendo} un caffè. | Wezmę kawę. | Także o jedzeniu i transporcie: „prendo il treno” = jadę pociągiem.
abitare | mieszkać | v | 🏠 | {Abito} a Varsavia. | Mieszkam w Warszawie. | Przed miastem „a”: a Roma, a Cracovia.
lavorare | pracować | v | 💼 | {Lavoro} in un ufficio. | Pracuję w biurze. | -
dare | dawać | v | 🎁 | Mi {dai} il sale? | Podasz mi sól? | do, dai, dà, diamo, date, danno.
`,
  },
  {
    id: 'u04',
    level: 'A1',
    emoji: '👨‍👩‍👧',
    title: { pl: 'Rodzina', en: 'Family' },
    items: `
la famiglia | rodzina | f | 👨‍👩‍👧‍👦 | La mia {famiglia} è grande. | Moja rodzina jest duża. | „gli” czyta się miękko, jak [li] w „liść”: fa-MI-lja.
la madre | matka | f | 👩 | Mia {madre} è di Cracovia. | Moja matka jest z Krakowa. | Zdrobniale: la mamma.
il padre | ojciec | m | 👨 | Mio {padre} si chiama Jan. | Mój ojciec ma na imię Jan. | Zdrobniale: il papà (akcent na końcu!).
il marito | mąż | m | 🤵 | Mio {marito} cucina bene. | Mój mąż dobrze gotuje. | -
la moglie | żona | f | 👰 | Sua {moglie} è italiana. | Jego żona jest Włoszką. | „gli” = [li]: MO-lje.
il figlio | syn | m | 👦 | Ho un {figlio} e una figlia. | Mam syna i córkę. | „I figli” = synowie albo dzieci (syn i córka razem).
la figlia | córka | f | 👧 | Mia {figlia} abita a Londra. | Moja córka mieszka w Londynie. | -
il fratello | brat | m | 👦 | Ho un {fratello}. | Mam brata. | Podwójne „ll” wymawiaj dłużej: fra-TEL-lo.
la sorella | siostra | f | 👧 | Mia {sorella} è medico. | Moja siostra jest lekarzem. | -
il nonno | dziadek | m | 👴 | Il {nonno} racconta storie. | Dziadek opowiada historie. | Uwaga: „nono” z jednym n znaczy „dziewiąty”!
la nonna | babcia | f | 👵 | Sono {nonna} di tre nipoti. | Jestem babcią trojga wnucząt. | -
il nipote / la nipote | wnuk / wnuczka; bratanek, siostrzeniec | m | 🧒 | Mio {nipote} ha cinque anni. | Mój wnuk ma pięć lat. | Jedno słowo na wnuka i na bratanka lub siostrzeńca.
i genitori | rodzice | mpl | 👪 | I miei {genitori} vivono in campagna. | Moi rodzice mieszkają na wsi. | -
i parenti | krewni | mpl | 👨‍👩‍👧‍👦 | A Natale vengono tutti i {parenti}. | Na Boże Narodzenie przyjeżdżają wszyscy krewni. | Fałszywy przyjaciel: „parenti” to krewni, a rodzice to „genitori”.
il bambino / la bambina | dziecko (chłopiec / dziewczynka) | m | 👶 | Il {bambino} dorme. | Dziecko śpi. | -
l'amico / l'amica | przyjaciel; kolega / przyjaciółka | m | 🤗 | È una mia {amica}. | To moja przyjaciółka. | Liczba mnoga: amici (ci = [czi]), amiche (che = [ke]).
il cane | pies | m | 🐕 | Il mio {cane} si chiama Max. | Mój pies wabi się Max. | „ca” czyta się [ka]: KA-ne.
il gatto | kot | m | 🐈 | Il {gatto} è sul divano. | Kot jest na kanapie. | Podwójne „tt”: GAT-to.
sposato / sposata | żonaty / zamężna | adj | 💍 | Sei {sposata}? | Jesteś mężatką? | -
`,
  },
  {
    id: 'u05',
    level: 'A1',
    emoji: '☕',
    title: { pl: 'W kawiarni i przy stole', en: 'Café & food' },
    items: `
il caffè | kawa | m | ☕ | Un {caffè}, per favore. | Kawę poproszę. | We Włoszech „un caffè” to po prostu espresso.
l'acqua | woda | f | 💧 | Un bicchiere d'{acqua}, per favore. | Szklankę wody, proszę. | „Acqua frizzante” = gazowana, „naturale” = niegazowana.
il tè | herbata | m | 🍵 | Prendo un {tè} al limone. | Wezmę herbatę z cytryną. | -
il latte | mleko | m | 🥛 | Un caffè con un po' di {latte}. | Kawa z odrobiną mleka. | Uwaga: zamawiając „un latte”, dostaniesz szklankę mleka! Kawa z mlekiem to „caffellatte”.
il vino | wino | m | 🍷 | Un bicchiere di {vino} rosso. | Kieliszek czerwonego wina. | -
la birra | piwo | f | 🍺 | Una {birra} fresca! | Zimne piwo! | -
il pane | chleb | m | 🍞 | Il {pane} è ancora caldo. | Chleb jest jeszcze ciepły. | -
il formaggio | ser | m | 🧀 | Mi piace il {formaggio}. | Lubię ser. | „ggio” czyta się [dżo]: for-MAD-dżo.
la pasta | makaron; ciastko | f | 🍝 | Stasera mangiamo la {pasta}. | Dziś wieczorem jemy makaron. | W cukierni „una pasta” to ciastko.
la pizza | pizza | f | 🍕 | Una {pizza} margherita, per favore. | Pizzę margheritę, proszę. | „zz” czyta się jak długie [c]: PIC-ca.
il gelato | lody | m | 🍦 | Un {gelato} al cioccolato. | Lody czekoladowe. | Po włosku liczba pojedyncza: un gelato = porcja lodów.
la colazione | śniadanie | f | 🥐 | A {colazione} prendo un cornetto. | Na śniadanie jem rogalika. | „zione” czyta się [cjone].
il pranzo | obiad (w południe) | m | 🍽️ | Il {pranzo} è all'una. | Obiad jest o pierwszej. | Główny posiłek dnia jada się w południe.
la cena | kolacja | f | 🌙 | La {cena} è pronta! | Kolacja gotowa! | „ce” czyta się [cze]: CZE-na. Nie myl z polską „ceną”!
il conto | rachunek | m | 🧾 | Il {conto}, per favore. | Poproszę rachunek. | -
buono / buona | dobry / dobra; smaczny | adj | 😋 | Questa pizza è molto {buona}! | Ta pizza jest bardzo dobra! | -
la frutta | owoce | f | 🍎 | Mangio la {frutta} ogni giorno. | Codziennie jem owoce. | Po włosku to rzeczownik zbiorowy w liczbie pojedynczej.
la verdura | warzywa | f | 🥦 | La {verdura} fa bene. | Warzywa są zdrowe. | Też liczba pojedyncza, jak „frutta”.
il ristorante | restauracja | m | 🍴 | Andiamo al {ristorante}? | Idziemy do restauracji? | -
il cameriere | kelner | m | 🤵 | Il {cameriere} porta il menù. | Kelner przynosi menu. | Kelnerka: la cameriera.
`,
  },
  {
    id: 'u06',
    level: 'A1',
    emoji: '🔗',
    title: { pl: 'Małe słowa', en: 'Little words' },
    items: `
e | i | conj | ➕ | Pane {e} vino. | Chleb i wino. | Bez akcentu! „è” znaczy „jest”.
ma | ale | conj | ↔️ | È piccolo, {ma} bello. | Jest mały, ale ładny. | -
o | albo; czy | conj | 🔀 | Tè {o} caffè? | Herbata czy kawa? | -
perché | dlaczego; ponieważ | adv | ❓ | {Perché} ridi? | Dlaczego się śmiejesz? | To samo słowo w pytaniu i w odpowiedzi: „Perché sì!” = Bo tak!
quando | kiedy | adv | ⏰ | {Quando} parti? | Kiedy wyjeżdżasz? | „qua” czyta się [kła].
dove | gdzie | adv | 📍 | {Dove} abiti? | Gdzie mieszkasz? | „Dov'è…?” = gdzie jest…?
come | jak | adv | ❔ | {Come} ti chiami? | Jak się nazywasz? | -
che cosa | co | pron | 🤔 | {Che cosa} vuoi? | Czego chcesz? | Krócej: „cosa?” albo „che?”. „che” czyta się [ke].
chi | kto | pron | 🧑 | {Chi} è? | Kto to? | „chi” czyta się [ki]!
quanto | ile | adv | 🔢 | {Quanto} tempo hai? | Ile masz czasu? | Odmienia się: quanta acqua, quanti anni, quante volte.
con | z (kimś, czymś) | prep | 🤝 | Vado {con} mia sorella. | Idę z siostrą. | -
senza | bez | prep | 🚫 | Un caffè {senza} zucchero. | Kawa bez cukru. | -
per | dla; przez; żeby | prep | 🎁 | Questo è {per} te. | To dla ciebie. | -
di | (czyj); z (skąd) | prep | 🏷️ | Sono {di} Danzica. | Jestem z Gdańska. | Działa jak polski dopełniacz: „la casa di Marco” = dom Marca.
in | w; do (kraj) | prep | 📦 | Abito {in} Polonia. | Mieszkam w Polsce. | Kraje z „in”: in Italia, in Polonia. Miasta z „a”: a Roma.
a | do; w (mieście); o (godzinie) | prep | ➡️ | Vado {a} Roma. | Jadę do Rzymu. | -
da | od; z; u (kogoś) | prep | 🏠 | Vengo {da} Varsavia. | Przyjeżdżam z Warszawy. | „Da Mario” = u Mario — stąd nazwy restauracji!
anche | też; także | adv | ➕ | Vengo {anche} io! | Ja też idę! | -
molto | bardzo; dużo | adv | 💯 | È {molto} bello. | To jest bardzo piękne. | Przed rzeczownikiem się odmienia: molta acqua, molti amici.
non | nie (przed czasownikiem) | adv | 🚫 | {Non} parlo tedesco. | Nie mówię po niemiecku. | Zawsze przed czasownikiem — dokładnie jak polskie „nie”.
qui | tu; tutaj | adv | 📍 | Vieni {qui}! | Chodź tutaj! | -
adesso | teraz | adv | ⏱️ | {Adesso} non posso. | Teraz nie mogę. | To samo znaczy „ora”.
`,
  },
  {
    id: 'u07',
    level: 'A1',
    emoji: '✨',
    title: { pl: 'Magiczne słowa', en: 'Magic words' },
    items: `
va bene | w porządku; dobrze | phr | 👌 | — Alle otto? — {Va bene}! | — O ósmej? — Dobrze! | -
d'accordo | zgoda; zgadzam się | phr | 🤝 | Sono {d'accordo} con te. | Zgadzam się z tobą. | -
non lo so | nie wiem | phr | 🤷 | Mi dispiace, {non lo so}. | Przykro mi, nie wiem. | -
non capisco | nie rozumiem | phr | 😕 | Scusi, {non capisco}. | Przepraszam, nie rozumiem. | -
può ripetere? | czy może pan / pani powtórzyć? | phr | 🔁 | {Può ripetere}, per favore? | Czy może pani powtórzyć? | -
più piano | wolniej | phr | 🐢 | Parli {più piano}, per favore. | Proszę mówić wolniej. | „Piano” = powoli, cicho. „Piano piano” = powolutku, krok po kroku — stąd nazwa tej aplikacji!
mi dispiace | przykro mi | phr | 😔 | {Mi dispiace}, sono in ritardo. | Przepraszam, spóźniłam się. | -
come si dice…? | jak się mówi…? | phr | 💬 | {Come si dice} „kot” in italiano? | Jak się mówi „kot” po włosku? | -
che cosa significa? | co to znaczy? | phr | ❓ | „Magari”? {Che cosa significa}? | „Magari”? Co to znaczy? | -
aiuto! | pomocy! | int | 🆘 | {Aiuto}! | Pomocy! | -
salute! | na zdrowie! | int | 🤧 | — Etciù! — {Salute}! | — A psik! — Na zdrowie! | Przy kichaniu i przy toaście (do toastu też „Cin cin!”).
buon appetito | smacznego | phr | 🍽️ | {Buon appetito} a tutti! | Smacznego wszystkim! | -
certo | oczywiście | adv | 👍 | — Posso? — {Certo}! | — Mogę? — Oczywiście! | -
magari | oby!; może | adv | 🤞 | — Vieni in Italia? — {Magari}! | — Przyjedziesz do Włoch? — Oby! | Typowo włoskie słowo nadziei: „oby tak było”.
allora | więc; no to | adv | 🤔 | {Allora}, cosa facciamo? | No to co robimy? | Ulubione włoskie słowo-wypełniacz, jak nasze „no więc”.
dai! | no weź!; dalej! | int | 🙌 | {Dai}, andiamo! | No chodź, idziemy! | Pochodzi od „dare” (dawać), ale używa się go jako zachęty.
tutto bene | wszystko w porządku | phr | 😌 | — {Tutto bene}? — Sì, grazie. | — Wszystko w porządku? — Tak, dziękuję. | -
in bocca al lupo | powodzenia | phr | 🐺 | Domani hai l'esame? {In bocca al lupo}! | Jutro masz egzamin? Powodzenia! | Dosłownie „w paszczy wilka”. Odpowiada się: „Crepi!” — jak nasze „połamania nóg” i „do diabła!”.
`,
  },
  {
    id: 'u08',
    level: 'A1',
    emoji: '🔢',
    title: { pl: 'Liczby', en: 'Numbers' },
    items: `
uno | jeden | num | 1️⃣ | Ne prendo {uno}. | Biorę jeden. | Przed rzeczownikiem: un caffè, una pizza.
due | dwa | num | 2️⃣ | {Due} caffè, per favore. | Dwie kawy, proszę. | -
tre | trzy | num | 3️⃣ | Ho {tre} nipoti. | Mam troje wnucząt. | -
quattro | cztery | num | 4️⃣ | Siamo in {quattro}. | Jest nas czworo. | -
cinque | pięć | num | 5️⃣ | Arrivo tra {cinque} minuti. | Będę za pięć minut. | Czyta się [CZIN-kłe].
sei | sześć | num | 6️⃣ | Alle {sei} di sera. | O szóstej wieczorem. | Brzmi tak samo jak „sei” = jesteś.
sette | siedem | num | 7️⃣ | Una settimana ha {sette} giorni. | Tydzień ma siedem dni. | -
otto | osiem | num | 8️⃣ | Mi alzo alle {otto}. | Wstaję o ósmej. | -
nove | dziewięć | num | 9️⃣ | Il museo apre alle {nove}. | Muzeum otwierają o dziewiątej. | -
dieci | dziesięć | num | 🔟 | Costa {dieci} euro. | Kosztuje dziesięć euro. | „ci” = [czi]: DIE-czi.
venti | dwadzieścia | num | 🎂 | Ho {venti} euro. | Mam dwadzieścia euro. | 21 = ventuno, 28 = ventotto: samogłoska znika.
cento | sto | num | 💯 | {Cento} grammi di prosciutto. | Sto gramów szynki. | -
mille | tysiąc | num | 🔢 | {Mille} grazie! | Tysiąckrotne dzięki! | Liczba mnoga: duemila, tremila.
il numero | numer; liczba | m | #️⃣ | Qual è il tuo {numero} di telefono? | Jaki jest twój numer telefonu? | -
primo / prima | pierwszy / pierwsza | adj | 🥇 | È la mia {prima} volta in Italia. | To mój pierwszy raz we Włoszech. | -
l'euro | euro | m | 💶 | Costa cinque {euro}. | Kosztuje pięć euro. | Nie odmienia się: un euro, due euro.
quanto costa? | ile kosztuje? | phr | 💰 | Scusi, {quanto costa}? | Przepraszam, ile to kosztuje? | O kilku rzeczach: „quanto costano?”.
mezzo / mezza | pół; połowa | adj | 🌗 | Un chilo e {mezzo}. | Półtora kilo. | „Mezzogiorno” = południe.
`,
  },
  {
    id: 'u09',
    level: 'A1',
    emoji: '🗓️',
    title: { pl: 'Czas i dni tygodnia', en: 'Time & days' },
    items: `
oggi | dziś | adv | 📅 | {Oggi} fa caldo. | Dziś jest gorąco. | -
domani | jutro | adv | ➡️ | A {domani}! | Do jutra! | -
ieri | wczoraj | adv | ⬅️ | {Ieri} sono stata al mare. | Wczoraj byłam nad morzem. | -
il giorno | dzień | m | 🌞 | Che {giorno} è oggi? | Jaki dziś dzień? | -
la settimana | tydzień | f | 🗓️ | La prossima {settimana}. | W przyszłym tygodniu. | -
il mese | miesiąc | m | 📆 | Il {mese} prossimo vado a Roma. | W przyszłym miesiącu jadę do Rzymu. | -
l'anno | rok | m | 🎆 | Buon {anno}! | Szczęśliwego Nowego Roku! | Wiek: „Ho sessant'anni” = mam sześćdziesiąt lat — też z „mieć”, jak po polsku.
l'ora | godzina | f | ⏰ | Che {ora} è? | Która godzina? | „Ora” znaczy też „teraz”.
il minuto | minuta | m | ⏱️ | Un {minuto}, per favore! | Chwileczkę! | -
la mattina | rano; poranek | f | 🌅 | Bevo il caffè la {mattina}. | Rano piję kawę. | -
la sera | wieczór | f | 🌆 | Ci vediamo questa {sera}. | Widzimy się dziś wieczorem. | „Stasera” = dziś wieczorem.
la notte | noc | f | 🌃 | Di {notte} dormo. | W nocy śpię. | -
il lunedì | poniedziałek | m | 1️⃣ | Ci vediamo {lunedì}. | Widzimy się w poniedziałek. | Dni tygodnia pisze się małą literą, akcent na końcu: lu-ne-DI. „Lunedì” = w (ten) poniedziałek, „il lunedì” = w poniedziałki.
il martedì | wtorek | m | 2️⃣ | {Martedì} lavoro. | We wtorek pracuję. | -
il mercoledì | środa | m | 3️⃣ | {Mercoledì} vado in piscina. | W środę idę na basen. | -
il giovedì | czwartek | m | 4️⃣ | {Giovedì} è il mio compleanno. | W czwartek są moje urodziny. | -
il venerdì | piątek | m | 5️⃣ | {Venerdì} sera andiamo al cinema. | W piątek wieczorem idziemy do kina. | -
il sabato | sobota | m | 6️⃣ | Il {sabato} vado al mercato. | W soboty chodzę na targ. | „Il sabato” = w każdą sobotę.
la domenica | niedziela | f | 7️⃣ | La {domenica} pranziamo dalla nonna. | W niedziele jemy obiad u babci. | Jedyny dzień tygodnia rodzaju żeńskiego.
sempre | zawsze | adv | ♾️ | Sei {sempre} in ritardo! | Zawsze się spóźniasz! | -
mai | nigdy | adv | 🚫 | Non bevo {mai} il caffè la sera. | Nigdy nie piję kawy wieczorem. | Podwójne przeczenie, tak jak po polsku: „non… mai” = nie… nigdy.
presto | wcześnie; wkrótce | adv | 🐓 | Mi alzo {presto}. | Wstaję wcześnie. | -
tardi | późno | adv | 🌙 | È {tardi}! | Jest późno! | „In ritardo” = spóźniony.
`,
  },
  {
    id: 'u10',
    level: 'A1',
    emoji: '🎁',
    title: { pl: 'Słowa, które już znasz', en: 'Words you already know' },
    items: `
la stazione | dworzec; stacja | f | 🚉 | Dov'è la {stazione}? | Gdzie jest dworzec? | -zione = -cja: stazione, informazione, lezione (lekcja).
l'informazione | informacja | f | ℹ️ | Mi serve un'{informazione}. | Potrzebuję informacji. | -
la musica | muzyka | f | 🎵 | Amo la {musica} italiana. | Kocham włoską muzykę. | -ica = -yka: musica, politica, fisica. Akcent na pierwszą sylabę: MU-zi-ka.
la farmacia | apteka | f | 💊 | La {farmacia} è chiusa. | Apteka jest zamknięta. | Jak „farmacja”. Akcent: far-ma-CZI-a.
il teatro | teatr | m | 🎭 | Stasera andiamo a {teatro}. | Dziś wieczorem idziemy do teatru. | -
il problema | problem | m | ⚠️ | Nessun {problema}! | Żaden problem! | Rodzaj męski, choć kończy się na -a (jak polskie „poeta”).
la banca | bank | f | 🏦 | La {banca} apre alle nove. | Bank otwierają o dziewiątej. | Rodzaj żeński!
il museo | muzeum | m | 🏛️ | Visitiamo il {museo}. | Zwiedzamy muzeum. | -
la televisione | telewizja | f | 📺 | Guardo la {televisione}. | Oglądam telewizję. | Potocznie: la tivù.
il telefono | telefon | m | 📞 | Il mio {telefono} non funziona. | Mój telefon nie działa. | Akcent: te-LE-fo-no.
l'università | uniwersytet | f | 🎓 | Mia nipote studia all'{università}. | Moja wnuczka studiuje na uniwersytecie. | -tà często = -tet albo -ość: università, qualità (jakość).
la città | miasto | f | 🏙️ | Roma è una {città} bellissima. | Rzym to przepiękne miasto. | Nie odmienia się: una città, due città.
il dottore | lekarz; doktor | m | 🩺 | Devo andare dal {dottore}. | Muszę iść do lekarza. | Lekarka: la dottoressa.
la chiesa | kościół | f | ⛪ | La {chiesa} è antica. | Kościół jest bardzo stary. | „chie” = [kie]: KIE-za.
l'idea | pomysł; idea | f | 💡 | Che bella {idea}! | Co za świetny pomysł! | -
la storia | historia | f | 📜 | Mi piace la {storia} di Roma. | Lubię historię Rzymu. | -
la natura | przyroda; natura | f | 🌿 | Amo la {natura}. | Kocham przyrodę. | -
interessante | ciekawy; interesujący | adj | 🤓 | Il libro è molto {interessante}. | Ta książka jest bardzo ciekawa. | -
importante | ważny | adj | ❗ | È molto {importante}. | To bardzo ważne. | -
possibile | możliwy | adj | ✔️ | Non è {possibile}! | To niemożliwe! | -
la cucina | kuchnia | f | 🍳 | La {cucina} italiana è famosa. | Kuchnia włoska jest słynna. | Też pomieszczenie. „Cucinare” = gotować.
`,
  },
  {
    id: 'u11',
    level: 'A1',
    emoji: '🏙️',
    title: { pl: 'W mieście', en: 'In town' },
    items: `
la via | ulica | f | 🛣️ | Abito in {via} Garibaldi. | Mieszkam przy ulicy Garibaldiego. | W adresach: „in via…” = przy ulicy…
la piazza | plac; rynek | f | ⛲ | Ci vediamo in {piazza}. | Widzimy się na placu. | -
il negozio | sklep | m | 🏪 | Il {negozio} chiude alle otto. | Sklep zamykają o ósmej. | -
il supermercato | supermarket | m | 🛒 | Vado al {supermercato}. | Idę do supermarketu. | -
il mercato | targ | m | 🧺 | Al {mercato} la frutta è fresca. | Na targu owoce są świeże. | -
la strada | droga; ulica | f | 🛤️ | Attraversa la {strada}. | Przejdź przez ulicę. | -
l'ospedale | szpital | m | 🏥 | L'{ospedale} è lontano? | Czy szpital jest daleko? | Rodzaj męski.
la posta | poczta | f | 📮 | Devo andare alla {posta}. | Muszę iść na pocztę. | -
il bar | kawiarnia; bar | m | ☕ | Prendiamo un caffè al {bar}. | Wypijmy kawę w barze. | Włoski „bar” to przede wszystkim kawiarnia, nie pub!
il parco | park | m | 🌳 | Passeggio nel {parco}. | Spaceruję po parku. | -
il ponte | most | m | 🌉 | Il {ponte} è molto vecchio. | Most jest bardzo stary. | -
a destra | w prawo; po prawej | adv | ➡️ | Giri {a destra}. | Proszę skręcić w prawo. | -
a sinistra | w lewo; po lewej | adv | ⬅️ | La banca è {a sinistra}. | Bank jest po lewej. | -
dritto | prosto | adv | ⬆️ | Vada sempre {dritto}. | Proszę iść cały czas prosto. | -
vicino | blisko | adv | 📍 | La stazione è {vicino}. | Dworzec jest blisko. | „Vicino a…” = blisko czegoś.
lontano | daleko | adv | 🗺️ | È {lontano} da qui? | Czy to daleko stąd? | -
dov'è…? | gdzie jest…? | phr | ❓ | Scusi, {dov'è} il bagno? | Przepraszam, gdzie jest łazienka? | dove + è = dov'è.
il bagno | łazienka; toaleta | m | 🚻 | Dov'è il {bagno}? | Gdzie jest toaleta? | -
aperto / aperta | otwarty / otwarta | adj | 🟢 | Il museo è {aperto}? | Czy muzeum jest otwarte? | -
chiuso / chiusa | zamknięty / zamknięta | adj | 🔴 | Oggi la banca è {chiusa}. | Dziś bank jest zamknięty. | „chiu” = [kiu].
`,
  },
  {
    id: 'u12',
    level: 'A1',
    emoji: '🎨',
    title: { pl: 'Jaki? Przymiotniki', en: 'Describing words' },
    items: `
grande | duży; wielki | adj | 🐘 | Una casa {grande}. | Duży dom. | Końcówka -e: ta sama dla rodzaju męskiego i żeńskiego.
piccolo / piccola | mały / mała | adj | 🐭 | Un {piccolo} paese. | Mała miejscowość. | -
bello / bella | piękny / piękna; ładny | adj | 🌸 | Che {bella} giornata! | Jaki piękny dzień! | -
brutto / brutta | brzydki / brzydka | adj | 👹 | Che {brutto} tempo! | Jaka brzydka pogoda! | -
nuovo / nuova | nowy / nowa | adj | ✨ | Ho una macchina {nuova}. | Mam nowy samochód. | -
vecchio / vecchia | stary / stara | adj | 🏚️ | Questo ponte è molto {vecchio}. | Ten most jest bardzo stary. | -
giovane | młody / młoda | adj | 🧒 | Sei ancora {giovane}! | Jesteś jeszcze młoda! | -
caldo / calda | ciepły; gorący | adj | 🔥 | Il caffè è {caldo}. | Kawa jest gorąca. | Uwaga na kranach: „C” to „caldo”, czyli ciepła woda!
freddo / fredda | zimny / zimna | adj | ❄️ | L'acqua è {fredda}. | Woda jest zimna. | „Ho freddo” = zimno mi.
facile | łatwy / łatwa | adj | 😌 | L'italiano è {facile}! | Włoski jest łatwy! | Akcent: FA-czi-le.
difficile | trudny / trudna | adj | 🧗 | Non è {difficile}. | To nie jest trudne. | Akcent: dif-FI-czi-le.
caro / cara | drogi / droga | adj | 💸 | Roma è {cara}. | Rzym jest drogi. | Także „kochany”: „Cara Anna” = Droga Anno.
felice | szczęśliwy / szczęśliwa | adj | 😊 | Sono molto {felice}. | Jestem bardzo szczęśliwa. | -
contento / contenta | zadowolony / zadowolona | adj | 🙂 | Sono {contenta} di vederti. | Cieszę się, że cię widzę. | -
simpatico / simpatica | sympatyczny; miły | adj | 😄 | Tuo marito è molto {simpatico}. | Twój mąż jest bardzo sympatyczny. | Liczba mnoga: simpatici, simpatiche.
gentile | uprzejmy; miły | adj | 🌷 | Grazie, sei molto {gentile}. | Dziękuję, to bardzo miłe z twojej strony. | -
lungo / lunga | długi / długa | adj | 📏 | Il viaggio è {lungo}. | Podróż jest długa. | -
pieno / piena | pełny / pełna; najedzony | adj | 🍽️ | Sono {piena}! | Jestem najedzona! | -
bravo / brava | zdolny / zdolna; dobry w czymś | adj | 👏 | Sei {brava} a cucinare! | Świetnie gotujesz! | Do kobiety: „Brava!”, do mężczyzny: „Bravo!”.
stesso / stessa | ten sam / ta sama | adj | 🟰 | Abbiamo la {stessa} età. | Jesteśmy w tym samym wieku. | -
`,
  },
  {
    id: 'u13',
    level: 'A1',
    emoji: '💬',
    title: { pl: 'Przydatne zwroty', en: 'Useful phrases' },
    items: `
mi piace | podoba mi się; lubię | phr | ❤️ | {Mi piace} questa città. | Podoba mi się to miasto. | Działa jak polskie „podoba mi się”: to rzecz się podoba. O kilku rzeczach: „mi piacciono i fiori”.
ti piace? | podoba ci się?; lubisz? | phr | 🤔 | {Ti piace} il gelato? | Lubisz lody? | -
ho bisogno di | potrzebuję | phr | 🆘 | {Ho bisogno di} aiuto. | Potrzebuję pomocy. | Dosłownie „mam potrzebę”.
mi serve | potrzebuję (czegoś) | phr | 🧰 | {Mi serve} un taxi. | Potrzebuję taksówki. | -
non vedo l'ora | nie mogę się doczekać | phr | 🤩 | {Non vedo l'ora} di vederti! | Nie mogę się doczekać, kiedy cię zobaczę! | Dosłownie „nie widzę godziny”.
che bello! | jak pięknie!; super! | phr | 😍 | Andiamo al mare? {Che bello}! | Jedziemy nad morze? Super! | -
peccato! | szkoda! | int | 😞 | Non puoi venire? {Peccato}! | Nie możesz przyjść? Szkoda! | Dosłownie „grzech”.
ho fretta | spieszę się | phr | 🏃 | Scusa, {ho fretta}. | Przepraszam, spieszę się. | -
in ritardo | spóźniony | phr | ⏳ | Sono {in ritardo}! | Jestem spóźniona! | -
fa caldo | jest gorąco | phr | 🥵 | Oggi {fa caldo}. | Dziś jest gorąco. | O pogodzie mówi się z „fare”: fa freddo, fa bel tempo.
fa freddo | jest zimno | phr | 🥶 | D'inverno {fa freddo}. | Zimą jest zimno. | -
che tempo fa? | jaka jest pogoda? | phr | 🌦️ | {Che tempo fa} a Varsavia? | Jaka jest pogoda w Warszawie? | -
quanti anni hai? | ile masz lat? | phr | 🎂 | Nonna, {quanti anni hai}? | Babciu, ile masz lat? | -
di dove sei? | skąd jesteś? | phr | 🌍 | {Di dove sei}? | Skąd jesteś? | Odpowiedź: „Sono di Poznań” albo „Sono polacca”.
buona giornata | miłego dnia | phr | 🌞 | Grazie, {buona giornata}! | Dziękuję, miłego dnia! | -
buon viaggio | szczęśliwej podróży | phr | 🧳 | {Buon viaggio}! | Szczęśliwej podróży! | -
auguri! | najlepsze życzenia! | int | 🎉 | Tanti {auguri}! | Wszystkiego najlepszego! | Na urodziny, święta i każdą okazję.
buon compleanno | wszystkiego najlepszego (z okazji urodzin) | phr | 🎂 | {Buon compleanno}, nonna! | Wszystkiego najlepszego, babciu! | -
`,
  },
  {
    id: 'u14',
    level: 'A2',
    emoji: '⏰',
    title: { pl: 'Mój dzień', en: 'My day' },
    items: `
svegliarsi | budzić się | v | ⏰ | Mi {sveglio} alle sette. | Budzę się o siódmej. | Czasowniki z „-si” to polskie „się”: mi sveglio = budzę się.
alzarsi | wstawać | v | 🛏️ | Mi {alzo} presto. | Wstaję wcześnie. | mi alzo, ti alzi, si alza, ci alziamo, vi alzate, si alzano.
lavarsi | myć się | v | 🧼 | Mi {lavo} le mani. | Myję ręce. | -
vestirsi | ubierać się | v | 👗 | Mi {vesto} in fretta. | Ubieram się w pośpiechu. | -
chiamarsi | nazywać się | v | 🏷️ | Come si {chiama} tuo marito? | Jak ma na imię twój mąż? | -
fare colazione | jeść śniadanie | phr | 🥐 | {Faccio colazione} al bar. | Jem śniadanie w kawiarni. | -
uscire | wychodzić | v | 🚪 | {Esco} di casa alle otto. | Wychodzę z domu o ósmej. | esco, esci, esce, usciamo, uscite, escono.
tornare | wracać | v | 🔙 | {Torno} a casa alle sei. | Wracam do domu o szóstej. | -
cucinare | gotować | v | 🍳 | Mi piace {cucinare}. | Lubię gotować. | -
leggere | czytać | v | 📖 | La sera {leggo} un libro. | Wieczorem czytam książkę. | „gge” = [dże]: LED-dże-re.
guardare | patrzeć; oglądać | v | 👀 | {Guardo} un film. | Oglądam film. | -
ascoltare | słuchać | v | 🎧 | {Ascolto} la radio. | Słucham radia. | Bez przyimka: ascoltare la musica.
dormire | spać | v | 😴 | {Dormo} otto ore. | Śpię osiem godzin. | Wzór na -ire: dormo, dormi, dorme, dormiamo, dormite, dormono.
riposarsi | odpoczywać | v | 🛋️ | La domenica mi {riposo}. | W niedziele odpoczywam. | -
fare la spesa | robić zakupy (spożywcze) | phr | 🛒 | Oggi {faccio la spesa}. | Dziś robię zakupy. | „Fare shopping” = zakupy np. ubrań.
passeggiare | spacerować | v | 🚶‍♀️ | {Passeggio} con il cane. | Spaceruję z psem. | „Fare una passeggiata” = iść na spacer.
telefonare | dzwonić | v | 📞 | {Telefono} a mia figlia. | Dzwonię do córki. | Do kogoś: telefonare A qualcuno.
studiare | uczyć się | v | 📚 | {Studio} l'italiano. | Uczę się włoskiego. | Po włosku bez „się”!
ogni giorno | codziennie | adv | 🔁 | Bevo un caffè {ogni giorno}. | Codziennie piję kawę. | -
di solito | zwykle | adv | 🔄 | {Di solito} bevo il tè. | Zwykle piję herbatę. | -
`,
  },
  {
    id: 'u15',
    level: 'A2',
    emoji: '🏠',
    title: { pl: 'Dom', en: 'Home' },
    items: `
la casa | dom | f | 🏠 | Sono a {casa}. | Jestem w domu. | „A casa” = w domu albo do domu, bez rodzajnika.
l'appartamento | mieszkanie | m | 🏢 | Il mio {appartamento} è piccolo. | Moje mieszkanie jest małe. | -
la camera | pokój; sypialnia | f | 🛏️ | Una {camera} doppia, per favore. | Pokój dwuosobowy, poproszę. | Fałszywy przyjaciel: to nie kamera! Aparat to „la macchina fotografica”.
il soggiorno | salon | m | 🛋️ | Il {soggiorno} è grande. | Salon jest duży. | -
il letto | łóżko | m | 🛏️ | Vado a {letto}. | Idę spać. | „Andare a letto” = iść do łóżka.
il tavolo | stół | m | 🍽️ | Il pane è sul {tavolo}. | Chleb jest na stole. | „A tavola!” = do stołu! (wołanie na posiłek).
la sedia | krzesło | f | 🪑 | Prendi una {sedia}. | Weź krzesło. | -
la porta | drzwi | f | 🚪 | Chiudi la {porta}, per favore. | Zamknij drzwi, proszę. | Po włosku liczba pojedyncza!
la finestra | okno | f | 🪟 | Apri la {finestra}! | Otwórz okno! | -
la chiave | klucz | f | 🔑 | Dove sono le {chiavi}? | Gdzie są klucze? | Liczba mnoga: le chiavi.
il giardino | ogród | m | 🌻 | Ho un piccolo {giardino}. | Mam mały ogródek. | -
il balcone | balkon | m | 🌿 | Prendo il caffè sul {balcone}. | Piję kawę na balkonie. | -
il frigorifero | lodówka | m | 🧊 | Il latte è nel {frigorifero}. | Mleko jest w lodówce. | Potocznie: il frigo.
la lampada | lampa | f | 💡 | Accendi la {lampada}. | Włącz lampę. | -
aprire | otwierać | v | 🔓 | Puoi {aprire} la finestra? | Możesz otworzyć okno? | -
chiudere | zamykać | v | 🔒 | {Chiudo} la porta a chiave. | Zamykam drzwi na klucz. | -
pulire | sprzątać; czyścić | v | 🧹 | Oggi {pulisco} la casa. | Dziś sprzątam dom. | pulisco, pulisci, pulisce, puliamo, pulite, puliscono.
il piano | piętro | m | 🏢 | Abito al terzo {piano}. | Mieszkam na trzecim piętrze. | „Piano” to też „powoli” i „fortepian”.
lo specchio | lustro | m | 🪞 | Mi guardo allo {specchio}. | Przeglądam się w lustrze. | „Lo” stoi przed s + spółgłoską: lo specchio, lo studente.
`,
  },
  {
    id: 'u16',
    level: 'A2',
    emoji: '🧳',
    title: { pl: 'Podróże', en: 'Travel' },
    items: `
il treno | pociąg | m | 🚆 | Il {treno} parte alle dieci. | Pociąg odjeżdża o dziesiątej. | -
l'aereo | samolot | m | ✈️ | Vado a Roma in {aereo}. | Lecę do Rzymu samolotem. | Środek transportu z „in”: in treno, in macchina.
la macchina | samochód | f | 🚗 | Andiamo in {macchina}. | Jedziemy samochodem. | „Macchina” to też maszyna.
l'autobus | autobus | m | 🚌 | Prendo l'{autobus} per il centro. | Jadę autobusem do centrum. | -
il biglietto | bilet | m | 🎫 | Un {biglietto} per Firenze, per favore. | Bilet do Florencji, proszę. | -
la valigia | walizka | f | 🧳 | La mia {valigia} è pesante. | Moja walizka jest ciężka. | -
il passaporto | paszport | m | 🛂 | Ho dimenticato il {passaporto}! | Zapomniałam paszportu! | -
l'albergo | hotel | m | 🏨 | L'{albergo} è vicino al mare. | Hotel jest blisko morza. | Mówi się też: l'hotel.
la vacanza | urlop; wakacje | f | 🏖️ | Siamo in {vacanza}. | Jesteśmy na wakacjach. | -
il mare | morze | m | 🌊 | Andiamo al {mare}! | Jedziemy nad morze! | -
la montagna | góry; góra | f | ⛰️ | D'estate vado in {montagna}. | Latem jeżdżę w góry. | „gn” = [ń]: mon-TA-nia.
la spiaggia | plaża | f | 🏝️ | La {spiaggia} è bellissima. | Plaża jest przepiękna. | -
partire | wyjeżdżać; odjeżdżać | v | 🛫 | {Parto} domani. | Wyjeżdżam jutro. | -
arrivare | przyjeżdżać; przychodzić | v | 🛬 | Il treno {arriva} alle tre. | Pociąg przyjeżdża o trzeciej. | -
viaggiare | podróżować | v | 🌍 | Mi piace {viaggiare}. | Lubię podróżować. | -
la mappa | mapa | f | 🗺️ | Hai una {mappa} della città? | Masz mapę miasta? | Mówi się też: la cartina.
il binario | peron; tor | m | 🛤️ | Il treno parte dal {binario} tre. | Pociąg odjeżdża z toru trzeciego. | -
prenotare | rezerwować | v | 📝 | Vorrei {prenotare} una camera. | Chciałabym zarezerwować pokój. | -
l'aeroporto | lotnisko | m | 🛫 | L'{aeroporto} è lontano dal centro. | Lotnisko jest daleko od centrum. | -
il sole | słońce | m | ☀️ | Oggi c'è il {sole}. | Dziś świeci słońce. | -
`,
  },
  {
    id: 'u17',
    level: 'A2',
    emoji: '🩺',
    title: { pl: 'Ciało i zdrowie', en: 'Body & health' },
    items: `
la testa | głowa | f | 🙆 | Mi fa male la {testa}. | Boli mnie głowa. | „Mi fa male…” = boli mnie… — prawie jak po polsku!
la mano | ręka; dłoń | f | ✋ | Dammi la {mano}. | Daj mi rękę. | Rodzaj żeński, choć kończy się na -o! Liczba mnoga: le mani.
il braccio | ramię; ręka | m | 💪 | Mi fa male il {braccio}. | Boli mnie ręka. | Nieregularna liczba mnoga: le braccia.
la gamba | noga | f | 🦵 | Ho una {gamba} rotta. | Mam złamaną nogę. | -
il piede | stopa | m | 🦶 | Vado a {piedi}. | Idę pieszo. | „A piedi” = pieszo.
l'occhio | oko | m | 👁️ | Ha gli {occhi} azzurri. | Ma niebieskie oczy. | Liczba mnoga: gli occhi.
l'orecchio | ucho | m | 👂 | Mi fa male l'{orecchio}. | Boli mnie ucho. | -
la bocca | usta | f | 👄 | Apra la {bocca}, per favore. | Proszę otworzyć usta. | -
il naso | nos | m | 👃 | Ho il {naso} chiuso. | Mam zatkany nos. | -
il dente | ząb | m | 🦷 | Mi fa male un {dente}. | Boli mnie ząb. | -
la schiena | plecy | f | 🧍 | Ho mal di {schiena}. | Bolą mnie plecy. | „sch” = [sk]: SKIE-na.
lo stomaco | żołądek; brzuch | m | 🤢 | Ho mal di {stomaco}. | Boli mnie brzuch. | Akcent: STO-ma-ko.
il cuore | serce | m | ❤️ | Ti amo con tutto il {cuore}. | Kocham cię całym sercem. | -
malato / malata | chory / chora | adj | 🤒 | Sono {malata}. | Jestem chora. | -
la febbre | gorączka | f | 🌡️ | Ho la {febbre}. | Mam gorączkę. | -
la medicina | lekarstwo; medycyna | f | 💊 | Prendo la {medicina} due volte al giorno. | Biorę lekarstwo dwa razy dziennie. | -
il medico | lekarz | m | 👩‍⚕️ | Devo chiamare il {medico}. | Muszę wezwać lekarza. | Mówi się tak również o kobiecie: „è medico”.
mi fa male | boli mnie | phr | 🤕 | {Mi fa male} la pancia. | Boli mnie brzuch. | O kilku rzeczach: „mi fanno male i piedi” = bolą mnie stopy.
la gola | gardło | f | 🗣️ | Ho mal di {gola}. | Boli mnie gardło. | -
la salute | zdrowie | f | 💚 | La {salute} è importante. | Zdrowie jest ważne. | -
`,
  },
  {
    id: 'u18',
    level: 'A2',
    emoji: '👗',
    title: { pl: 'Kolory i ubrania', en: 'Colours & clothes' },
    items: `
rosso / rossa | czerwony / czerwona | adj | 🔴 | Una macchina {rossa}. | Czerwony samochód. | -
blu | granatowy; niebieski | adj | 🔵 | Una giacca {blu}. | Granatowa marynarka. | Nie odmienia się. Jasnoniebieski to „azzurro”.
azzurro / azzurra | błękitny / błękitna | adj | 🩵 | Il cielo è {azzurro}. | Niebo jest błękitne. | Stąd przydomek włoskich sportowców: gli Azzurri.
verde | zielony / zielona | adj | 🟢 | Ha gli occhi {verdi}. | Ma zielone oczy. | -
giallo / gialla | żółty / żółta | adj | 🟡 | Un fiore {giallo}. | Żółty kwiat. | -
bianco / bianca | biały / biała | adj | ⚪ | Un bicchiere di vino {bianco}. | Kieliszek białego wina. | Liczba mnoga: bianchi, bianche.
nero / nera | czarny / czarna | adj | ⚫ | Le scarpe {nere}. | Czarne buty. | -
grigio / grigia | szary / szara | adj | 🩶 | Un cappotto {grigio}. | Szary płaszcz. | -
marrone | brązowy / brązowa | adj | 🟤 | Una borsa {marrone}. | Brązowa torebka. | -
rosa | różowy / różowa | adj | 🩷 | Una maglietta {rosa}. | Różowa koszulka. | Nie odmienia się.
il vestito | sukienka; ubranie | m | 👗 | Che bel {vestito}! | Jaka ładna sukienka! | „I vestiti” = ubrania.
la camicia | koszula | f | 👔 | Una {camicia} bianca. | Biała koszula. | -
i pantaloni | spodnie | mpl | 👖 | Questi {pantaloni} sono lunghi. | Te spodnie są za długie. | Jak po polsku: zawsze liczba mnoga.
la gonna | spódnica | f | 👗 | Una {gonna} lunga. | Długa spódnica. | -
le scarpe | buty | fpl | 👞 | Ho comprato le {scarpe} nuove. | Kupiłam nowe buty. | -
la giacca | kurtka; marynarka | f | 🧥 | Prendi la {giacca}, fa freddo. | Weź kurtkę, jest zimno. | -
la borsa | torebka; torba | f | 👜 | La mia {borsa} è nera. | Moja torebka jest czarna. | Też „giełda” (la Borsa).
la taglia | rozmiar | f | 📏 | Che {taglia} porta? | Jaki rozmiar pani nosi? | -
provare | przymierzać; próbować | v | 🪞 | Posso {provare} questa gonna? | Czy mogę przymierzyć tę spódnicę? | -
comprare | kupować | v | 🛍️ | Voglio {comprare} un regalo. | Chcę kupić prezent. | -
il regalo | prezent | m | 🎁 | Questo {regalo} è per te. | Ten prezent jest dla ciebie. | -
`,
  },
  {
    id: 'u19',
    level: 'A2',
    emoji: '🌿',
    title: { pl: 'Pogoda i przyroda', en: 'Weather & nature' },
    items: `
il tempo | pogoda; czas | m | 🌤️ | Che bel {tempo}! | Jaka piękna pogoda! | Jedno słowo na pogodę i czas: „Non ho tempo” = nie mam czasu.
la pioggia | deszcz | f | 🌧️ | Domani arriva la {pioggia}. | Jutro będzie padać. | „Piove” = pada deszcz.
la neve | śnieg | f | ❄️ | In montagna c'è la {neve}. | W górach jest śnieg. | -
il vento | wiatr | m | 💨 | Oggi c'è molto {vento}. | Dziś mocno wieje. | -
il cielo | niebo | m | 🌌 | Il {cielo} è nuvoloso. | Niebo jest zachmurzone. | „cie” = [cze]: CZE-lo.
l'albero | drzewo | m | 🌳 | Un {albero} molto alto. | Bardzo wysokie drzewo. | -
il fiore | kwiat | m | 🌸 | Ti ho portato dei {fiori}. | Przyniosłam ci kwiaty. | -
il fiume | rzeka | m | 🏞️ | Il {fiume} Tevere passa per Roma. | Tyber płynie przez Rzym. | Rodzaj męski.
il lago | jezioro | m | 🛶 | Il {lago} di Garda è bellissimo. | Jezioro Garda jest przepiękne. | Liczba mnoga: i laghi.
la primavera | wiosna | f | 🌷 | In {primavera} fioriscono gli alberi. | Wiosną kwitną drzewa. | -
l'estate | lato | f | ☀️ | D'{estate} andiamo al mare. | Latem jeździmy nad morze. | Rodzaj żeński.
l'autunno | jesień | m | 🍂 | L'{autunno} è la mia stagione preferita. | Jesień to moja ulubiona pora roku. | -
l'inverno | zima | m | ⛄ | L'{inverno} in Polonia è freddo. | Zima w Polsce jest mroźna. | -
la campagna | wieś | f | 🌾 | Vivo in {campagna}. | Mieszkam na wsi. | -
l'animale | zwierzę | m | 🐾 | Ami gli {animali}? | Kochasz zwierzęta? | -
l'uccello | ptak | m | 🐦 | Sento cantare gli {uccelli}. | Słyszę śpiew ptaków. | -
piove | pada deszcz | phr | ☔ | Oggi {piove}. | Dziś pada. | -
il mondo | świat | m | 🌍 | Voglio vedere il {mondo}. | Chcę zobaczyć świat. | -
`,
  },
  {
    id: 'u20',
    level: 'A2',
    emoji: '🚀',
    title: { pl: 'Więcej czasowników', en: 'More verbs' },
    items: `
amare | kochać | v | 💕 | Ti {amo}. | Kocham cię. | -
pensare | myśleć | v | 🤔 | {Penso} di sì. | Myślę, że tak. | -
credere | wierzyć; sądzić | v | 🙏 | Non ci {credo}! | Nie wierzę! | -
conoscere | znać; poznać | v | 🤝 | {Conosco} un buon ristorante. | Znam dobrą restaurację. | Znać kogoś lub coś = conoscere; wiedzieć, umieć = sapere. Zupełnie jak „znać” i „wiedzieć” po polsku!
sentire | czuć; słyszeć | v | 👂 | Non ti {sento} bene. | Nie słyszę cię dobrze. | „Mi sento bene” = czuję się dobrze.
aspettare | czekać | v | ⏳ | Ti {aspetto} al bar. | Czekam na ciebie w kawiarni. | Bez „na”: aspettare qualcuno = czekać na kogoś.
cercare | szukać | v | 🔍 | {Cerco} la stazione. | Szukam dworca. | -
trovare | znaleźć | v | 🎯 | Non {trovo} le chiavi! | Nie mogę znaleźć kluczy! | -
chiedere | pytać; prosić | v | ❓ | Posso {chiedere} una cosa? | Mogę o coś zapytać? | -
rispondere | odpowiadać | v | 💬 | Perché non {rispondi}? | Dlaczego nie odpowiadasz? | -
pagare | płacić | v | 💳 | Posso {pagare} con la carta? | Mogę zapłacić kartą? | -
costare | kosztować | v | 💰 | Quanto {costa} il biglietto? | Ile kosztuje bilet? | -
aiutare | pomagać | v | 🤲 | Posso {aiutare}? | Mogę pomóc? | -
ricordare | pamiętać | v | 🧠 | Non {ricordo} il suo nome. | Nie pamiętam, jak on się nazywa. | -
dimenticare | zapominać | v | 🫥 | Ho {dimenticato} l'ombrello. | Zapomniałam parasola. | -
imparare | uczyć się (czegoś); nauczyć się | v | 🎓 | Voglio {imparare} l'italiano. | Chcę nauczyć się włoskiego. | -
cominciare | zaczynać | v | ▶️ | Il film {comincia} alle nove. | Film zaczyna się o dziewiątej. | -
finire | kończyć | v | 🏁 | Ho {finito}! | Skończyłam! | finisco, finisci, finisce, finiamo, finite, finiscono.
scrivere | pisać | v | ✍️ | {Scrivo} una lettera. | Piszę list. | -
vivere | żyć; mieszkać | v | 🌱 | {Vivo} in Polonia. | Mieszkam w Polsce. | -
`,
  },
];
