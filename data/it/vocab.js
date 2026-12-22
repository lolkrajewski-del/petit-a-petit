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
  {
    id: 'u21',
    level: 'A2',
    emoji: '🍅',
    title: { pl: 'Jedzenie i gotowanie', en: 'Food & cooking' },
    items: `
l'olio | oliwa; olej | m | 🫒 | Metto un po' d'{olio} sull'insalata. | Daję trochę oliwy do sałatki. | „Olio d'oliva” = oliwa z oliwek.
il sale | sól | m | 🧂 | Nella zuppa manca il {sale}. | W zupie brakuje soli. | -
il pepe | pieprz | m | 🌶️ | Vuoi un po' di {pepe}? | Chcesz trochę pieprzu? | -
lo zucchero | cukier | m | 🍬 | Prendo il caffè senza {zucchero}. | Piję kawę bez cukru. | „Lo” i „uno” stoją też przed z-: lo zucchero, lo zio.
l'uovo | jajko | m | 🥚 | A colazione mangio un {uovo}. | Na śniadanie jem jajko. | Nietypowa liczba mnoga, rodzaju żeńskiego: „le uova”.
il pomodoro | pomidor | m | 🍅 | Taglio un {pomodoro} per l'insalata. | Kroję pomidora do sałatki. | Polski „pomidor” to właśnie „pomo d'oro”, złote jabłko.
la patata | ziemniak | f | 🥔 | Mi piacciono le {patate} al forno. | Lubię pieczone ziemniaki. | -
la cipolla | cebula | f | 🧅 | La {cipolla} mi fa piangere. | Cebula doprowadza mnie do płaczu. | Brzmi podobnie do „cebuli”, bo obie pochodzą z łaciny.
l'aglio | czosnek | m | 🧄 | Metti anche l'{aglio}? | Dodajesz też czosnek? | „gli” czyta się [lj]: A-ljo.
la carne | mięso | f | 🥩 | Non mangio molta {carne}. | Nie jem dużo mięsa. | -
il pesce | ryba | m | 🐟 | Il venerdì mangiamo il {pesce}. | W piątki jemy rybę. | „sce” = [sze]: PE-sze. Rodzaj męski!
il pollo | kurczak | m | 🍗 | Oggi preparo il {pollo} al limone. | Dziś robię kurczaka w cytrynie. | -
il riso | ryż | m | 🍚 | Il risotto si fa con il {riso}. | Risotto robi się z ryżu. | „Riso” znaczy też „śmiech”.
il burro | masło | m | 🧈 | Pane, {burro} e marmellata. | Chleb, masło i dżem. | -
la mela | jabłko | f | 🍎 | Una {mela} al giorno fa bene. | Jedno jabłko dziennie jest zdrowe. | -
la fragola | truskawka | f | 🍓 | Il gelato alla {fragola} è il mio preferito. | Lody truskawkowe to moje ulubione. | -
il limone | cytryna | m | 🍋 | Un tè con il {limone}, per favore. | Herbatę z cytryną poproszę. | Fałszywy przyjaciel: to cytryna, nie limonka (limonka to „il lime”).
la ricetta | przepis; recepta | f | 📖 | Mi dai la {ricetta} della torta? | Dasz mi przepis na ciasto? | Jedno słowo na przepis kulinarny i receptę od lekarza.
la pentola | garnek | f | 🍲 | L'acqua bolle nella {pentola}. | Woda gotuje się w garnku. | -
il forno | piekarnik | m | 🔥 | La lasagna è già nel {forno}. | Lasagne są już w piekarniku. | „Al forno” = pieczony, z pieca.
tagliare | kroić; ciąć | v | 🔪 | {Taglio} il pane a fette. | Kroję chleb na kromki. | -
mescolare | mieszać | v | 🥄 | {Mescola} bene la salsa! | Dobrze wymieszaj sos! | -
assaggiare | skosztować (jedzenia) | v | 😋 | Vuoi {assaggiare} il mio dolce? | Chcesz skosztować mojego deseru? | „Provare” to próbować w ogóle, „assaggiare” tylko o jedzeniu i piciu.
dolce | słodki / słodka | adj | 🍰 | Questa torta è troppo {dolce}. | To ciasto jest za słodkie. | „Il dolce” = deser. O człowieku: łagodny, kochany.
salato / salata | słony / słona | adj | 🥨 | La minestra è un po' {salata}. | Zupa jest trochę słona. | Fałszywy przyjaciel: „salata” to słona, a sałata to „la lattuga”.
`,
  },
  {
    id: 'u22',
    level: 'A2',
    emoji: '🧾',
    title: { pl: 'Zakupy i restauracja', en: 'Shopping & eating out' },
    items: `
il prezzo | cena | m | 🏷️ | Qual è il {prezzo} di questa borsa? | Jaka jest cena tej torebki? | A włoska „cena” to kolacja!
lo sconto | zniżka | m | 💸 | C'è uno {sconto} del venti per cento. | Jest dwadzieścia procent zniżki. | -
i saldi | wyprzedaże | mpl | 🛍️ | A gennaio cominciano i {saldi}. | W styczniu zaczynają się wyprzedaże. | -
lo scontrino | paragon | m | 🧾 | Ecco il resto e lo {scontrino}. | Oto reszta i paragon. | W wielu barach najpierw płacisz w kasie, a potem pokazujesz „scontrino” przy ladzie.
la carta di credito | karta kredytowa | f | 💳 | Accettate la {carta di credito}? | Przyjmują państwo karty kredytowe? | -
i contanti | gotówka | mpl | 💶 | Preferisco pagare in {contanti}. | Wolę płacić gotówką. | -
la cassa | kasa | f | 🛒 | Si paga alla {cassa}. | Płaci się przy kasie. | Polska „kasa” pochodzi właśnie z włoskiego.
il commesso / la commessa | sprzedawca / sprzedawczyni | m | 🧑‍💼 | La {commessa} è molto gentile. | Sprzedawczyni jest bardzo miła. | -
la panetteria | piekarnia | f | 🥖 | Compro il pane in {panetteria}. | Kupuję chleb w piekarni. | Od „pane” = chleb.
ordinare | zamawiać | v | 📋 | Siete pronti per {ordinare}? | Są państwo gotowi zamówić? | -
il piatto | talerz; danie | m | 🍽️ | Qual è il {piatto} del giorno? | Jakie jest danie dnia? | -
il bicchiere | szklanka; kieliszek | m | 🥛 | Vorrei un {bicchiere} di vino bianco. | Poproszę kieliszek białego wina. | -
la bottiglia | butelka | f | 🍾 | Una {bottiglia} d'acqua naturale, grazie. | Butelkę wody niegazowanej poproszę. | -
la forchetta | widelec | f | 🍴 | Gli spaghetti si mangiano con la {forchetta}. | Spaghetti je się widelcem. | Bez łyżki i bez krojenia!
il coltello | nóż | m | 🔪 | Mi serve un {coltello}. | Potrzebuję noża. | -
il cucchiaio | łyżka | m | 🥄 | Un {cucchiaio} di zucchero, per favore. | Łyżkę cukru poproszę. | Łyżeczka = il cucchiaino.
l'antipasto | przystawka | m | 🧀 | Come {antipasto} prendiamo il prosciutto. | Na przystawkę bierzemy szynkę. | Dosłownie „przed posiłkiem”.
la mancia | napiwek | f | 🪙 | Lascio la {mancia} al cameriere. | Zostawiam napiwek kelnerowi. | We Włoszech zwykle wystarczy zaokrąglić; do rachunku często dolicza się „coperto”.
economico / economica | tani / tania | adj | 👛 | Questo albergo è abbastanza {economico}. | Ten hotel jest dość tani. | -
vendere | sprzedawać | v | 🏪 | Qui {vendono} un ottimo formaggio. | Tu sprzedają świetny ser. | „Vendesi” na tabliczce = na sprzedaż.
spendere | wydawać (pieniądze) | v | 💸 | Oggi ho {speso} troppo. | Dziś wydałam za dużo. | Imiesłów: speso.
cambiare | zmieniać; wymieniać | v | 🔄 | Posso {cambiare} questa camicia? | Czy mogę wymienić tę koszulę? | -
troppo | za; zbyt; za dużo | adv | 🚫 | È {troppo} caro per me. | To jest dla mnie za drogie. | -
`,
  },
  {
    id: 'u23',
    level: 'A2',
    emoji: '🚌',
    title: { pl: 'Po mieście', en: 'Getting around town' },
    items: `
il centro | centrum | m | 🏙️ | Il {centro} di Bologna è bellissimo. | Centrum Bolonii jest przepiękne. | „In centro” = w centrum albo do centrum.
l'incrocio | skrzyżowanie | m | ➕ | All'{incrocio} giri a destra. | Na skrzyżowaniu proszę skręcić w prawo. | Od „croce” = krzyż, jak polskie „skrzyżowanie”.
il semaforo | światła (uliczne) | m | 🚦 | Il {semaforo} è rosso, aspetta! | Jest czerwone światło, poczekaj! | Akcent: se-MA-fo-ro.
la fermata | przystanek | f | 🚏 | Scendo alla prossima {fermata}. | Wysiadam na następnym przystanku. | Od „fermare” = zatrzymać.
la metropolitana | metro | f | 🚇 | A Milano prendo la {metropolitana}. | W Mediolanie jeżdżę metrem. | Potocznie: la metro.
il traffico | ruch (uliczny); korki | m | 🚗 | Oggi c'è molto {traffico}. | Dziś jest duży ruch. | -
il parcheggio | parking | m | 🅿️ | Non trovo un {parcheggio}. | Nie mogę znaleźć miejsca do parkowania. | -
la bicicletta | rower | f | 🚲 | A Ferrara tutti vanno in {bicicletta}. | W Ferrarze wszyscy jeżdżą rowerem. | Potocznie: la bici.
l'angolo | róg; kąt | m | 📐 | La farmacia è all'{angolo}. | Apteka jest na rogu. | Akcent: AN-go-lo.
il quartiere | dzielnica | m | 🏘️ | Abito in un {quartiere} tranquillo. | Mieszkam w spokojnej dzielnicy. | -
il palazzo | budynek; pałac | m | 🏢 | Nel mio {palazzo} non c'è l'ascensore. | W moim bloku nie ma windy. | Najczęściej to zwykły blok, a nie pałac.
l'ascensore | winda | m | 🛗 | L'{ascensore} non funziona. | Winda nie działa. | -
le scale | schody | fpl | 🪜 | Faccio le {scale} a piedi. | Wchodzę po schodach. | -
il vicino / la vicina | sąsiad / sąsiadka | m | 👋 | La mia {vicina} ha due gatti. | Moja sąsiadka ma dwa koty. | Od „vicino” = blisko: ktoś, kto mieszka blisko.
scendere | schodzić; wysiadać | v | ⬇️ | Dove devo {scendere}? | Gdzie mam wysiąść? | -
salire | wchodzić; wsiadać | v | ⬆️ | {Saliamo} sull'autobus! | Wsiadamy do autobusu! | salgo, sali, sale, saliamo, salite, salgono.
attraversare | przechodzić (przez) | v | 🚶 | Non {attraversare} con il rosso! | Nie przechodź na czerwonym! | -
girare | skręcać | v | ↪️ | Alla banca deve {girare} a sinistra. | Przy banku musi pani skręcić w lewo. | -
guidare | prowadzić (samochód) | v | 🚘 | Mio marito {guida} piano. | Mój mąż prowadzi powoli. | -
perdersi | zgubić się | v | 🧭 | Mi sono {persa} in centro. | Zgubiłam się w centrum. | Perdere = zgubić, „mi sono persa” = zgubiłam się.
davanti a | przed (czymś) | prep | 🔜 | Ti aspetto {davanti al} cinema. | Czekam na ciebie przed kinem. | O miejscu. O czasie: „prima di”.
dietro | za (czymś) | prep | 🔙 | Il parco è {dietro} la chiesa. | Park jest za kościołem. | -
accanto a | obok | prep | ↔️ | Siediti {accanto a} me. | Usiądź obok mnie. | -
`,
  },
  {
    id: 'u24',
    level: 'A2',
    emoji: '🎨',
    title: { pl: 'Czas wolny', en: 'Free time' },
    items: `
il tempo libero | czas wolny | m | 🛋️ | Cosa fai nel {tempo libero}? | Co robisz w czasie wolnym? | -
il libro | książka | m | 📚 | Leggo un {libro} giallo. | Czytam kryminał. | „Un giallo” = kryminał: od żółtych okładek włoskiej serii kryminałów.
il giornale | gazeta | m | 📰 | Mio padre legge il {giornale} al bar. | Mój ojciec czyta gazetę w barze. | -
la canzone | piosenka | f | 🎵 | Conosci questa {canzone}? | Znasz tę piosenkę? | -
cantare | śpiewać | v | 🎤 | Mi piace {cantare} in macchina. | Lubię śpiewać w samochodzie. | -
ballare | tańczyć | v | 💃 | Sabato andiamo a {ballare}. | W sobotę idziemy potańczyć. | Kuzyn polskiego „balu”.
suonare | grać (na instrumencie); dzwonić | v | 🎸 | Marco {suona} la chitarra. | Marco gra na gitarze. | Na instrumencie: suonare. W grę lub sport: giocare a.
giocare | bawić się; grać (w coś) | v | 🎲 | I bambini {giocano} in giardino. | Dzieci bawią się w ogrodzie. | -
nuotare | pływać | v | 🏊 | Non so {nuotare} bene. | Nie umiem dobrze pływać. | „Sapere” + bezokolicznik = umieć.
correre | biegać | v | 🏃 | {Corro} nel parco due volte a settimana. | Biegam w parku dwa razy w tygodniu. | Imiesłów: corso.
la partita | mecz | f | ⚽ | Stasera guardiamo la {partita}. | Dziś wieczorem oglądamy mecz. | -
la squadra | drużyna | f | 👕 | Per quale {squadra} tifi? | Której drużynie kibicujesz? | -
il calcio | piłka nożna | m | ⚽ | Gli italiani amano il {calcio}. | Włosi kochają piłkę nożną. | Dosłownie „kopniak”.
la palestra | siłownia; sala gimnastyczna | f | 🏋️ | Vado in {palestra} il martedì. | Chodzę na siłownię we wtorki. | -
la fotografia | zdjęcie; fotografia | f | 📷 | Che bella {fotografia}! | Jakie ładne zdjęcie! | Potocznie: la foto, w liczbie mnogiej też „le foto”.
il film | film | m | 🎬 | Il {film} dura due ore. | Film trwa dwie godziny. | -
il concerto | koncert | m | 🎶 | Ho due biglietti per il {concerto}. | Mam dwa bilety na koncert. | -
la festa | przyjęcie; święto | f | 🥳 | Domani c'è la {festa} di Sofia. | Jutro jest przyjęcie Sofii. | -
invitare | zapraszać | v | 💌 | Ti voglio {invitare} a cena. | Chcę cię zaprosić na kolację. | -
incontrare | spotykać | v | 🤝 | Ho {incontrato} un'amica al mercato. | Spotkałam na targu koleżankę. | -
divertirsi | dobrze się bawić | v | 🎉 | Ci siamo {divertiti} molto! | Świetnie się bawiliśmy! | -
la passeggiata | spacer | f | 🚶‍♀️ | Facciamo una {passeggiata} sul lago? | Pójdziemy na spacer nad jezioro? | -
`,
  },
  {
    id: 'u25',
    level: 'A2',
    emoji: '😊',
    title: { pl: 'Uczucia i charakter', en: 'Feelings & character' },
    items: `
triste | smutny / smutna | adj | 😢 | Perché sei {triste}? | Dlaczego jesteś smutna? | -
arrabbiato / arrabbiata | zły / zła (na kogoś) | adj | 😠 | Sono {arrabbiata} con mio fratello. | Jestem zła na brata. | Stąd ostry sos: „penne all'arrabbiata”.
preoccupato / preoccupata | zmartwiony / zmartwiona | adj | 😟 | La mamma è {preoccupata} per te. | Mama martwi się o ciebie. | -
tranquillo / tranquilla | spokojny / spokojna | adj | 😌 | Stai {tranquilla}, va tutto bene. | Bądź spokojna, wszystko w porządku. | -
nervoso / nervosa | zdenerwowany / zdenerwowana | adj | 😬 | Prima dell'esame ero {nervosa}. | Przed egzaminem byłam zdenerwowana. | -
timido / timida | nieśmiały / nieśmiała | adj | 😳 | Da piccola ero molto {timida}. | Jako dziecko byłam bardzo nieśmiała. | Akcent: TI-mi-do.
allegro / allegra | wesoły / wesoła | adj | 😄 | È una canzone {allegra}. | To wesoła piosenka. | Znasz to słowo z muzyki: „allegro” = żywo.
pigro / pigra | leniwy / leniwa | adj | 🦥 | La domenica sono {pigra}. | W niedzielę jestem leniwa. | -
curioso / curiosa | ciekawy / ciekawa (świata) | adj | 🧐 | I gatti sono {curiosi}. | Koty są ciekawskie. | O osobie. Ciekawa książka = un libro interessante.
intelligente | inteligentny / inteligentna | adj | 🧠 | È una bambina molto {intelligente}. | To bardzo inteligentna dziewczynka. | -
divertente | zabawny / zabawna | adj | 😂 | Il film era {divertente}. | Film był zabawny. | -
noioso / noiosa | nudny / nudna | adj | 🥱 | La riunione era {noiosa}. | Zebranie było nudne. | -
generoso / generosa | hojny / hojna | adj | 🎁 | Mio nonno era {generoso} con tutti. | Mój dziadek był hojny dla wszystkich. | -
solo / sola | sam / sama; samotny | adj | 🧍 | Vivo da {sola} con il mio cane. | Mieszkam sama z psem. | „Solo” bez odmiany znaczy też „tylko”: solo un caffè.
ridere | śmiać się | v | 😆 | Mi fai sempre {ridere}! | Zawsze mnie rozśmieszasz! | Po włosku bez „się”.
sorridere | uśmiechać się | v | 🙂 | {Sorridi}, faccio una foto! | Uśmiechnij się, robię zdjęcie! | -
piangere | płakać | v | 😭 | Il bambino {piange} perché ha fame. | Dziecko płacze, bo jest głodne. | Imiesłów: pianto.
avere paura | bać się | phr | 😨 | {Ho paura} dei ragni. | Boję się pająków. | Dosłownie „mam strach”, jak „avere fame”.
la gioia | radość | f | 🌟 | Che {gioia} rivederti! | Co za radość znów cię widzieć! | -
l'amore | miłość | m | ❤️ | L'{amore} non ha età. | Miłość nie ma wieku. | Rodzaj męski! „Amore” to też czułe „kochanie”.
sentirsi | czuć się | v | 🌡️ | Oggi mi {sento} meglio. | Dziś czuję się lepiej. | -
arrabbiarsi | złościć się | v | 💢 | Non ti {arrabbiare}! | Nie złość się! | -
preoccuparsi | martwić się | v | 😰 | Non si {preoccupi}, signora. | Proszę się nie martwić. | -
`,
  },
  {
    id: 'u26',
    level: 'A2',
    emoji: '💼',
    title: { pl: 'Praca i szkoła', en: 'Work & school' },
    items: `
il lavoro | praca | m | 🛠️ | Amo il mio {lavoro}. | Kocham swoją pracę. | -
l'ufficio | biuro | m | 🏢 | L'{ufficio} apre alle otto. | Biuro otwiera się o ósmej. | -
il collega / la collega | kolega / koleżanka z pracy | m | 🧑‍💻 | Il mio {collega} è di Napoli. | Mój kolega z pracy jest z Neapolu. | Końcówka -a także dla mężczyzny. Fałszywy przyjaciel: tylko z pracy; kolega od serca to „amico”.
il capo | szef | m | 👔 | Il {capo} è in riunione. | Szef jest na zebraniu. | -
la riunione | zebranie | f | 👥 | La {riunione} comincia alle nove. | Zebranie zaczyna się o dziewiątej. | -
lo stipendio | pensja | m | 💰 | Lo {stipendio} arriva a fine mese. | Pensja przychodzi pod koniec miesiąca. | Fałszywy przyjaciel: to pensja, nie stypendium (to jest „la borsa di studio”).
l'insegnante | nauczyciel / nauczycielka | m | 👩‍🏫 | La mia {insegnante} è di Siena. | Moja nauczycielka jest ze Sieny. | Ta sama forma dla obu rodzajów. W podstawówce: la maestra.
l'infermiere / l'infermiera | pielęgniarz / pielęgniarka | m | 👩‍⚕️ | Mia sorella fa l'{infermiera}. | Moja siostra jest pielęgniarką. | O zawodzie: „fare” + rodzajnik.
l'avvocato | adwokat | m | ⚖️ | Devo parlare con un {avvocato}. | Muszę porozmawiać z adwokatem. | O kobiecie: „avvocata” albo „avvocato”.
il cuoco / la cuoca | kucharz / kucharka | m | 👨‍🍳 | Mio nonno era {cuoco}. | Mój dziadek był kucharzem. | -
l'operaio / l'operaia | robotnik / robotnica | m | 👷 | Suo padre era {operaio} alla Fiat. | Jego ojciec był robotnikiem w Fiacie. | -
il pensionato / la pensionata | emeryt / emerytka | m | 🪑 | Mia zia è {pensionata}. | Moja ciocia jest emerytką. | -
la scuola | szkoła | f | 🏫 | La {scuola} comincia a settembre. | Szkoła zaczyna się we wrześniu. | -
la lezione | lekcja | f | 📝 | La {lezione} d'italiano è il giovedì. | Lekcja włoskiego jest w czwartki. | -zione = -cja.
lo studente / la studentessa | student / studentka | m | 🎒 | Mia nipote è {studentessa}. | Moja wnuczka jest studentką. | -
l'esame | egzamin | m | 📄 | Ho superato l'{esame}! | Zdałam egzamin! | -
i compiti | zadanie domowe | mpl | ✏️ | Sofia fa i {compiti} in cucina. | Sofia odrabia lekcje w kuchni. | -
la domanda | pytanie | f | ❓ | Posso fare una {domanda}? | Mogę zadać pytanie? | „Fare una domanda” = zadać pytanie.
la risposta | odpowiedź | f | 💬 | Non conosco la {risposta}. | Nie znam odpowiedzi. | -
spiegare | wyjaśniać | v | 👉 | Me lo può {spiegare}, per favore? | Czy może mi to pani wyjaśnić? | -
insegnare | uczyć (kogoś) | v | 🧑‍🏫 | {Insegno} il polacco a mio genero. | Uczę zięcia polskiego. | Uczyć kogoś = insegnare; uczyć się = studiare, imparare.
l'errore | błąd | m | ❌ | Non avere paura degli {errori}! | Nie bój się błędów! | -
la parola | słowo | f | 🔤 | Come si scrive questa {parola}? | Jak się pisze to słowo? | -
la lingua | język | f | 👅 | L'italiano è una bella {lingua}. | Włoski to piękny język. | Jak po polsku: i mowa, i język w buzi.
`,
  },
  {
    id: 'u27',
    level: 'A2',
    emoji: '⏳',
    title: { pl: 'Kiedy? Mówienie o czasie', en: 'Talking about time' },
    items: `
prima | wcześniej; najpierw | adv | ⏮️ | {Prima} mangiamo, poi usciamo. | Najpierw jemy, potem wychodzimy. | „Prima di” = przed: prima di cena.
dopo | po; potem | adv | ⏭️ | Ci vediamo {dopo} il lavoro. | Widzimy się po pracy. | -
già | już | adv | ✅ | Ho {già} mangiato, grazie. | Już jadłam, dziękuję. | Stoi między „ho” a imiesłowem.
ancora | jeszcze; wciąż | adv | 🔁 | Non ho {ancora} finito. | Jeszcze nie skończyłam. | -
spesso | często | adv | 📆 | Vado {spesso} a teatro. | Często chodzę do teatru. | -
qualche volta | czasami | adv | 🎲 | {Qualche volta} ceno fuori. | Czasami jem kolację na mieście. | Po „qualche” zawsze liczba pojedyncza. Synonim: „a volte”.
stamattina | dziś rano | adv | 🌅 | {Stamattina} ho fatto una torta. | Dziś rano upiekłam ciasto. | -
stasera | dziś wieczorem | adv | 🌃 | {Stasera} resto a casa. | Dziś wieczorem zostaję w domu. | -
il pomeriggio | popołudnie | m | 🌤️ | Il {pomeriggio} mi riposo un po'. | Po południu trochę odpoczywam. | -
dopodomani | pojutrze | adv | 📅 | Partiamo {dopodomani}. | Wyjeżdżamy pojutrze. | Zbudowane jak po polsku: po + jutrze.
l'altro ieri | przedwczoraj | adv | 🔙 | {L'altro ieri} ho visto Anna. | Przedwczoraj widziałam Annę. | -
fa | temu | adv | ⌛ | Sono arrivata due giorni {fa}. | Przyjechałam dwa dni temu. | Stoi na końcu, tak jak polskie „temu”.
tra | za (o czasie); między | prep | ⏲️ | Il treno parte {tra} dieci minuti. | Pociąg odjeżdża za dziesięć minut. | To samo co „fra”.
durante | podczas | prep | 🎭 | Non parlare {durante} il film! | Nie rozmawiaj podczas filmu! | -
fino a | aż do | prep | 🔚 | Ieri ho dormito {fino alle} dieci. | Wczoraj spałam do dziesiątej. | -
il fine settimana | weekend | m | 🏖️ | Questo {fine settimana} andiamo al lago. | W ten weekend jedziemy nad jezioro. | Rodzaj męski, choć „la fine” = koniec jest żeński.
la stagione | pora roku; sezon | f | 🍂 | La mia {stagione} preferita è l'estate. | Moja ulubiona pora roku to lato. | -
la data | data | f | 🗓️ | Qual è la {data} di oggi? | Jaka jest dzisiejsza data? | -
il momento | chwila; moment | m | ⏱️ | Un {momento}, arrivo subito! | Chwileczkę, już idę! | -
subito | od razu; natychmiast | adv | ⚡ | Torno {subito}! | Zaraz wracam! | Akcent na początku: SU-bi-to.
finalmente | wreszcie; nareszcie | adv | 😮‍💨 | {Finalmente} è venerdì! | Nareszcie piątek! | -
all'improvviso | nagle | adv | 💥 | {All'improvviso} è andata via la luce. | Nagle zgasło światło. | -
l'inizio | początek | m | 🏁 | All'{inizio} era difficile. | Na początku było trudno. | -
la fine | koniec | f | 🔚 | Alla {fine} del film ho pianto. | Na końcu filmu płakałam. | -
durare | trwać | v | ⏳ | Quanto {dura} il viaggio? | Ile trwa podróż? | -
`,
  },
  {
    id: 'u28',
    level: 'A2',
    emoji: '🎂',
    title: { pl: 'Bliscy i święta', en: 'People & celebrations' },
    items: `
lo zio / la zia | wujek / ciocia | m | 👨‍🦳 | Mia {zia} vive in Germania. | Moja ciocia mieszka w Niemczech. | -
il cugino / la cugina | kuzyn / kuzynka | m | 👫 | Ho sei {cugini}. | Mam sześcioro kuzynów. | -
il fidanzato / la fidanzata | narzeczony / narzeczona; chłopak / dziewczyna | m | 💑 | Il suo {fidanzato} è francese. | Jej narzeczony jest Francuzem. | Mówi się tak też o stałym chłopaku lub dziewczynie.
il genero | zięć | m | 🤵 | Mio {genero} cucina benissimo. | Mój zięć świetnie gotuje. | Akcent: DŻE-ne-ro. Synowa = la nuora.
la suocera | teściowa | f | 👵 | Mia {suocera} viene a pranzo domenica. | Moja teściowa przychodzi w niedzielę na obiad. | Teść = il suocero.
l'uomo | mężczyzna; człowiek | m | 👨 | Chi è quell'{uomo}? | Kim jest ten mężczyzna? | Liczba mnoga: gli uomini.
la donna | kobieta | f | 👩 | È una {donna} forte. | To silna kobieta. | -
il ragazzo / la ragazza | chłopak / dziewczyna | m | 🧑 | I {ragazzi} giocano a calcio. | Chłopcy grają w piłkę. | -
la gente | ludzie | f | 👥 | In piazza c'è molta {gente}. | Na placu jest dużo ludzi. | Liczba pojedyncza: „la gente è…”, a po polsku „ludzie są…”.
il matrimonio | ślub; małżeństwo | m | 💒 | Il {matrimonio} è a giugno. | Ślub jest w czerwcu. | -
sposarsi | brać ślub; pobierać się | v | 💍 | Ci siamo {sposati} nel 1985. | Pobraliśmy się w 1985 roku. | -
nascere | urodzić się | v | 👶 | Sono {nata} in Polonia. | Urodziłam się w Polsce. | Imiesłów: nato, nata. Czas przeszły z „essere”.
crescere | rosnąć; dorastać | v | 🌱 | Come sei {cresciuta}! | Ale urosłaś! | -
il compleanno | urodziny | m | 🎂 | Quando è il tuo {compleanno}? | Kiedy masz urodziny? | Po włosku liczba pojedyncza.
il Natale | Boże Narodzenie | m | 🎄 | A {Natale} mangiamo il panettone. | Na Boże Narodzenie jemy panettone. | Buon Natale! = Wesołych Świąt!
la Pasqua | Wielkanoc | f | 🐣 | A {Pasqua} viene tutta la famiglia. | Na Wielkanoc przyjeżdża cała rodzina. | -
la tradizione | tradycja | f | 🥟 | È una vecchia {tradizione} polacca. | To stara polska tradycja. | -zione = -cja.
festeggiare | świętować | v | 🥂 | {Festeggiamo} insieme il tuo compleanno! | Świętujmy razem twoje urodziny! | -
il bacio | pocałunek; buziak | m | 😘 | Un {bacio} a tutti! | Buziaki dla wszystkich! | -
abbracciare | przytulać; obejmować | v | 🤗 | Ti {abbraccio} forte! | Mocno cię ściskam! | Od „braccio” = ramię. Tak kończy się listy do bliskich.
litigare | kłócić się | v | 😤 | I bambini {litigano} sempre. | Dzieci ciągle się kłócą. | Po włosku bez „się”.
raccontare | opowiadać | v | 📖 | Mi {racconti} una storia? | Opowiesz mi historię? | -
il ricordo | wspomnienie; pamiątka | m | 🖼️ | Ho un bel {ricordo} di quel viaggio. | Mam piękne wspomnienie z tej podróży. | -
insieme | razem | adv | 🫶 | Ceniamo {insieme} ogni sera. | Codziennie jemy razem kolację. | -
la vita | życie | f | 🌈 | La {vita} è bella! | Życie jest piękne! | Tytuł słynnego filmu Roberta Benigniego. „Vita” znaczy też „talia”.
`,
  },
  {
    id: 'u29',
    level: 'A2',
    emoji: '📱',
    title: { pl: 'Telefon i internet', en: 'Phone & internet' },
    items: `
il cellulare | telefon komórkowy | m | 📱 | Ho lasciato il {cellulare} a casa. | Zostawiłam komórkę w domu. | Mówi się też: il telefonino.
il computer | komputer | m | 💻 | Il mio {computer} è lento. | Mój komputer jest wolny. | -
il messaggio | wiadomość | m | 💬 | Ti mando un {messaggio}. | Wyślę ci wiadomość. | -
lo schermo | ekran | m | 🖥️ | Lo {schermo} è troppo piccolo. | Ekran jest za mały. | „sch” = [sk].
il sito | strona internetowa | m | 🌐 | L'orario è sul {sito}. | Rozkład jest na stronie internetowej. | Też: miejsce, np. „sito archeologico”.
l'indirizzo | adres | m | 📍 | Mi dà il suo {indirizzo}? | Poda mi pani swój adres? | -
mandare | wysyłać | v | 📤 | Mi {mandi} la foto? | Wyślesz mi zdjęcie? | -
ricevere | dostawać; otrzymywać | v | 📥 | Ho {ricevuto} la tua cartolina. | Dostałam twoją pocztówkę. | -
chiamare | dzwonić (do kogoś); wołać | v | 📞 | Ti {chiamo} stasera. | Zadzwonię do ciebie wieczorem. | Bez przyimka: chiamare qualcuno, ale telefonare A qualcuno.
cancellare | usuwać; kasować | v | 🗑️ | Ho {cancellato} il messaggio per sbaglio. | Przez pomyłkę skasowałam wiadomość. | -
scaricare | pobierać (z internetu) | v | ⬇️ | Ho {scaricato} una nuova app. | Pobrałam nową aplikację. | „Il telefono è scarico” = telefon jest rozładowany.
accendere | włączać; zapalać | v | 💡 | Puoi {accendere} la luce? | Możesz zapalić światło? | Imiesłów: acceso.
spegnere | wyłączać; gasić | v | 📴 | {Spegni} la televisione, per favore. | Wyłącz telewizor, proszę. | Imiesłów: spento. spengo, spegni, spegne…
funzionare | działać | v | ⚙️ | Non {funziona} niente! | Nic nie działa! | -
riparare | naprawiać | v | 🔧 | Mio marito sa {riparare} tutto. | Mój mąż umie wszystko naprawić. | -
rotto / rotta | zepsuty / zepsuta; złamany | adj | 💔 | La lavatrice è {rotta}. | Pralka jest zepsuta. | -
la batteria | bateria; perkusja | f | 🔋 | La {batteria} è quasi scarica. | Bateria jest prawie rozładowana. | -
la luce | światło | f | 💡 | C'è ancora la {luce} in cucina. | W kuchni wciąż pali się światło. | Potocznie też „prąd”.
utile | przydatny / przydatna | adj | 🧰 | È un'app molto {utile}. | To bardzo przydatna aplikacja. | Akcent: U-ti-le.
semplice | prosty / prosta | adj | 👌 | È più {semplice} di quanto pensi. | To prostsze, niż myślisz. | -
veloce | szybki / szybka | adj | 🚀 | Il treno è più {veloce} dell'autobus. | Pociąg jest szybszy niż autobus. | -
lento / lenta | wolny / wolna; powolny | adj | 🐢 | La connessione è molto {lenta}. | Połączenie jest bardzo wolne. | O tempie. Wolny czas to „tempo libero”.
`,
  },
  {
    id: 'u30',
    level: 'B1',
    emoji: '💭',
    title: { pl: 'Opinie i dyskusja', en: 'Opinions & debate' },
    items: `
l'opinione | opinia; zdanie | f | 💭 | Vorrei sentire la tua {opinione}. | Chciałabym usłyszeć twoje zdanie. | -
secondo me | moim zdaniem | phr | 🙋‍♀️ | {Secondo me} hai fatto bene. | Moim zdaniem dobrze zrobiłaś. | Secondo te = twoim zdaniem. Po „secondo me” zwykły tryb, bez congiuntivo.
avere ragione | mieć rację | phr | ✔️ | Su questo {hai ragione}. | Co do tego masz rację. | Słowo w słowo jak po polsku.
avere torto | nie mieć racji; mylić się | phr | ✖️ | Ammetto di {avere torto}. | Przyznaję, że nie mam racji. | -
il motivo | powód | m | 🔍 | Non capisco il {motivo} della sua scelta. | Nie rozumiem powodu jego wyboru. | -
il punto di vista | punkt widzenia | m | 👁️ | Dal mio {punto di vista} è un errore. | Z mojego punktu widzenia to błąd. | Dosłownie to samo co po polsku.
discutere | dyskutować; spierać się | v | 🗣️ | A tavola {discutiamo} sempre di politica. | Przy stole zawsze dyskutujemy o polityce. | O czymś: discutere DI qualcosa. Imiesłów: discusso.
la discussione | dyskusja; sprzeczka | f | 🗯️ | È stata una {discussione} interessante. | To była ciekawa dyskusja. | -
convincere | przekonać | v | 🤝 | Mi hai {convinta}: vengo anch'io! | Przekonałaś mnie: też przyjdę! | Imiesłów: convinto.
dubitare | wątpić | v | 🤨 | {Dubito} che venga stasera. | Wątpię, żeby dziś przyszedł. | Po „dubito che” zawsze congiuntivo.
il dubbio | wątpliwość | m | ❔ | Non ho nessun {dubbio}. | Nie mam żadnych wątpliwości. | Senza dubbio = bez wątpienia.
l'argomento | temat | m | 🧩 | Cambiamo {argomento}, per favore. | Zmieńmy temat, proszę. | Fałszywy przyjaciel: najczęściej to temat rozmowy, nie argument.
sostenere | twierdzić; wspierać | v | 🏛️ | Marco {sostiene} che non è vero. | Marco twierdzi, że to nieprawda. | Odmienia się jak „tenere”: sostengo, sostieni, sostiene.
giusto / giusta | słuszny / słuszna; właściwy | adj | 👍 | Hai preso la decisione {giusta}. | Podjęłaś słuszną decyzję. | -
sbagliato / sbagliata | błędny / błędna; niewłaściwy | adj | 👎 | Ho fatto il numero {sbagliato}. | Wybrałam zły numer. | -
sbagliare | mylić się; popełniać błąd | v | 🙈 | Tutti possono {sbagliare}. | Każdy może się pomylić. | „Sbagliando s'impara” = człowiek uczy się na błędach.
la verità | prawda | f | 🕯️ | Dimmi la {verità}! | Powiedz mi prawdę! | -
la bugia | kłamstwo | f | 🤥 | Pinocchio diceva sempre {bugie}. | Pinokio ciągle kłamał. | Dire bugie = kłamać. Akcent: bu-DŻI-a.
ammettere | przyznawać (że coś jest prawdą) | v | 😅 | {Ammetto} che è colpa mia. | Przyznaję, że to moja wina. | Imiesłów: ammesso.
rifiutare | odmawiać; odrzucać | v | 🙅‍♀️ | Ho {rifiutato} l'invito. | Odrzuciłam zaproszenie. | -
accettare | przyjmować; akceptować | v | 🤲 | {Accetto} volentieri! | Chętnie przyjmuję! | -
proporre | proponować | v | 💡 | Cosa {proponi} di fare? | Co proponujesz robić? | propongo, proponi, propone, proponiamo, proponete, propongono.
dipende | to zależy | phr | ⚖️ | {Dipende} dal tempo. | To zależy od pogody. | Od czegoś: dipendere DA qualcosa.
`,
  },
  {
    id: 'u31',
    level: 'B1',
    emoji: '📰',
    title: { pl: 'Wiadomości i społeczeństwo', en: 'News & society' },
    items: `
la notizia | wiadomość (nowina) | f | 📰 | Ho una bella {notizia} per te! | Mam dla ciebie dobrą nowinę! | Le notizie = wiadomości w telewizji. Wiadomość w telefonie to „messaggio”.
il governo | rząd | m | 🏛️ | Il {governo} ha cambiato la legge. | Rząd zmienił ustawę. | -
la legge | prawo; ustawa | f | 📜 | La {legge} è uguale per tutti. | Prawo jest równe dla wszystkich. | Napis w każdej włoskiej sali sądowej.
il diritto | prawo (do czegoś) | m | ⚖️ | Votare è un {diritto} importante. | Głosowanie to ważne prawo. | Diritto = moje prawo, legge = przepis.
il cittadino / la cittadina | obywatel / obywatelka | m | 🪪 | Ogni {cittadino} può partecipare. | Każdy obywatel może wziąć udział. | -
la società | społeczeństwo; spółka | f | 🏙️ | La {società} cambia in fretta. | Społeczeństwo szybko się zmienia. | -
la guerra | wojna | f | 💣 | Mia nonna ricordava la {guerra}. | Moja babcia pamiętała wojnę. | -
la pace | pokój (brak wojny); spokój | f | 🕊️ | Tutti vogliono la {pace}. | Wszyscy chcą pokoju. | „Lasciami in pace!” = Daj mi spokój!
le elezioni | wybory | fpl | 🗳️ | Le {elezioni} sono in primavera. | Wybory są wiosną. | -
votare | głosować | v | ✅ | Per chi hai {votato}? | Na kogo głosowałaś? | -
il paese | kraj; miasteczko | m | 🗺️ | In quale {paese} sei nata? | W jakim kraju się urodziłaś? | Jedno słowo na kraj i na wioskę; małe miasteczko to też „paesino”.
lo straniero / la straniera | cudzoziemiec / cudzoziemka | m | 🌍 | All'inizio mi sentivo una {straniera}. | Na początku czułam się tu cudzoziemką. | -
all'estero | za granicą; za granicę | adv | 🛫 | Mia figlia vive {all'estero}. | Moja córka mieszka za granicą. | -
la polizia | policja | f | 👮 | Abbiamo chiamato la {polizia}. | Zadzwoniliśmy na policję. | -
il ladro | złodziej | m | 🥷 | Il {ladro} è scappato in moto. | Złodziej uciekł na motorze. | -
rubare | kraść | v | 👛 | Mi hanno {rubato} il portafoglio. | Ukradli mi portfel. | -
succedere | zdarzać się; dziać się | v | ⁉️ | Che cosa è {successo}? | Co się stało? | Z „essere”. Imiesłów: successo.
l'incidente | wypadek | m | 🚑 | C'è stato un {incidente} in autostrada. | Na autostradzie był wypadek. | -
il giornalista / la giornalista | dziennikarz / dziennikarka | m | 🎙️ | Una {giornalista} mi ha fatto delle domande. | Dziennikarka zadała mi kilka pytań. | Zawody na -ista mają jedną formę dla obu rodzajów.
lo sciopero | strajk | m | 🪧 | Domani c'è lo {sciopero} dei treni. | Jutro jest strajk kolei. | Akcent: SZO-pe-ro. Przydatne słowo we Włoszech!
il sindaco | burmistrz; prezydent miasta | m | 🎗️ | Il {sindaco} ha aperto la festa. | Burmistrz otworzył święto. | Akcent: SIN-da-ko.
la sicurezza | bezpieczeństwo | f | 🦺 | La {sicurezza} prima di tutto. | Bezpieczeństwo przede wszystkim. | „Cintura di sicurezza” = pas bezpieczeństwa.
la crisi | kryzys | f | 📉 | Il paese esce dalla {crisi}. | Kraj wychodzi z kryzysu. | Rodzaj żeński, w liczbie mnogiej bez zmian: le crisi.
`,
  },
  {
    id: 'u32',
    level: 'B1',
    emoji: '🌍',
    title: { pl: 'Środowisko', en: 'Environment' },
    items: `
l'ambiente | środowisko | m | 🌍 | Dobbiamo rispettare l'{ambiente}. | Musimy szanować środowisko. | -
l'inquinamento | zanieczyszczenie | m | 🏭 | L'{inquinamento} è un problema serio. | Zanieczyszczenie to poważny problem. | -
i rifiuti | odpady; śmieci | mpl | 🗑️ | Dove si buttano i {rifiuti}? | Gdzie wyrzuca się śmieci? | „Raccolta differenziata” = segregacja śmieci.
riciclare | poddawać recyklingowi; segregować | v | ♻️ | In casa {ricicliamo} tutto. | W domu wszystko segregujemy. | -
la plastica | plastik | f | 🥤 | Uso meno {plastica} possibile. | Używam jak najmniej plastiku. | Rodzaj żeński.
il vetro | szkło; szyba | m | 🫙 | Le bottiglie vanno nel {vetro}. | Butelki wrzuca się do szkła. | -
la carta | papier; karta | f | 📄 | Un foglio di {carta}, per favore. | Poproszę kartkę papieru. | -
risparmiare | oszczędzać | v | 🐖 | Così {risparmiamo} molta acqua. | W ten sposób oszczędzamy dużo wody. | O wodzie, czasie i pieniądzach.
sprecare | marnować | v | 🚱 | Non {sprecare} il cibo! | Nie marnuj jedzenia! | -
il cibo | jedzenie; żywność | m | 🥘 | Il {cibo} qui è ottimo. | Jedzenie tutaj jest świetne. | -
l'energia | energia | f | 🔌 | Il sole ci dà molta {energia}. | Słońce daje nam dużo energii. | Akcent: e-ner-DŻI-a.
il riscaldamento | ogrzewanie | m | 🌡️ | D'inverno il {riscaldamento} costa caro. | Zimą ogrzewanie jest drogie. | „Riscaldamento globale” = globalne ocieplenie.
il cambiamento | zmiana | m | 🔄 | Ogni {cambiamento} richiede tempo. | Każda zmiana wymaga czasu. | Od „cambiare”.
la siccità | susza | f | 🏜️ | Quest'estate c'è stata la {siccità}. | Tego lata była susza. | -
l'alluvione | powódź | f | 🌊 | L'{alluvione} ha distrutto il ponte. | Powódź zniszczyła most. | Rodzaj żeński.
il terremoto | trzęsienie ziemi | m | 🫨 | Durante il {terremoto} siamo usciti in strada. | Podczas trzęsienia ziemi wyszliśmy na ulicę. | Terra + moto = ruch ziemi.
il bosco | las | m | 🌲 | In autunno cerco funghi nel {bosco}. | Jesienią zbieram grzyby w lesie. | Liczba mnoga: i boschi.
la terra | ziemia | f | 🌎 | La {terra} qui è molto fertile. | Ziemia tutaj jest bardzo żyzna. | „Per terra” = na podłodze, na ziemi.
la pianta | roślina; plan (miasta) | f | 🪴 | Hai annaffiato le {piante}? | Podlałaś rośliny? | -
coltivare | uprawiać | v | 🌾 | Mio zio {coltiva} pomodori e basilico. | Mój wujek uprawia pomidory i bazylię. | -
proteggere | chronić | v | 🛡️ | La crema {protegge} la pelle dal sole. | Krem chroni skórę przed słońcem. | Imiesłów: protetto.
distruggere | niszczyć | v | 🧨 | Il fuoco ha {distrutto} il bosco. | Ogień zniszczył las. | Imiesłów: distrutto.
pericoloso / pericolosa | niebezpieczny / niebezpieczna | adj | ⚠️ | Quella strada è {pericolosa} di notte. | Ta droga jest niebezpieczna nocą. | -
pulito / pulita | czysty / czysta | adj | 🧼 | Il mare qui è {pulito}. | Morze jest tu czyste. | -
sporco / sporca | brudny / brudna | adj | 🧦 | La tovaglia è {sporca} di vino. | Obrus jest poplamiony winem. | -
`,
  },
  {
    id: 'u33',
    level: 'B1',
    emoji: '📈',
    title: { pl: 'Praca i emerytura', en: 'Career & retirement' },
    items: `
il colloquio | rozmowa kwalifikacyjna | m | 🤝 | Domani ho un {colloquio} di lavoro. | Jutro mam rozmowę o pracę. | -
assumere | zatrudniać | v | 🖊️ | L'azienda {assume} venti persone. | Firma zatrudnia dwadzieścia osób. | Imiesłów: assunto.
licenziare | zwalniać (z pracy) | v | 📦 | Hanno {licenziato} il direttore. | Zwolnili dyrektora. | „Licenziarsi” = samemu odejść z pracy.
il contratto | umowa | m | 📑 | Ho firmato il {contratto} ieri. | Wczoraj podpisałam umowę. | -
l'esperienza | doświadczenie | f | 🧭 | Ha molta {esperienza} con i bambini. | Ma duże doświadczenie z dziećmi. | -
la carriera | kariera | f | 🪜 | Ha fatto {carriera} in banca. | Zrobił karierę w banku. | -
la pensione | emerytura; pensjonat | f | 🏖️ | Con la {pensione} ho più tempo. | Na emeryturze mam więcej czasu. | Fałszywy przyjaciel: „pensja” to „lo stipendio”!
andare in pensione | przejść na emeryturę | phr | 🎣 | Sono {andata in pensione} due anni fa. | Przeszłam na emeryturę dwa lata temu. | -
l'azienda | firma | f | 🏢 | Lavora in un'{azienda} familiare. | Pracuje w firmie rodzinnej. | -
il cliente / la cliente | klient / klientka | m | 🛎️ | Il {cliente} ha sempre ragione. | Klient ma zawsze rację. | -
il progetto | projekt; plan | m | 📐 | Che {progetti} hai per l'estate? | Jakie masz plany na lato? | -
raggiungere | osiągać; docierać do | v | 🏔️ | Abbiamo {raggiunto} il nostro obiettivo. | Osiągnęliśmy nasz cel. | Imiesłów: raggiunto.
l'obiettivo | cel; obiektyw | m | 🎯 | Il mio {obiettivo} è parlare bene. | Moim celem jest dobrze mówić. | -
il successo | sukces | m | 🏆 | Lo spettacolo ha avuto {successo}. | Przedstawienie odniosło sukces. | „È successo” = zdarzyło się — to samo słowo, inne znaczenie.
la responsabilità | odpowiedzialność | f | 🎒 | È una grande {responsabilità}. | To duża odpowiedzialność. | -
organizzare | organizować | v | 🗂️ | Chi {organizza} la festa? | Kto organizuje przyjęcie? | -
guadagnare | zarabiać | v | 💶 | {Guadagna} bene, ma lavora troppo. | Dobrze zarabia, ale za dużo pracuje. | -
l'orario | rozkład; godziny (otwarcia, pracy) | m | 🕘 | Qual è l'{orario} di apertura? | Jakie są godziny otwarcia? | „Essere in orario” = być punktualnie.
disoccupato / disoccupata | bezrobotny / bezrobotna | adj | 📋 | Mio nipote è {disoccupato} da maggio. | Mój wnuk jest bezrobotny od maja. | -
impegnato / impegnata | zajęty / zajęta | adj | 📅 | Mi dispiace, domani sono {impegnata}. | Przykro mi, jutro jestem zajęta. | -
la scadenza | termin; data ważności | f | ⏰ | La {scadenza} è venerdì. | Termin mija w piątek. | Na jogurcie: „data di scadenza”.
smettere | przestać; rzucić (nałóg) | v | 🚭 | Mio marito ha {smesso} di fumare. | Mój mąż rzucił palenie. | Smettere DI + bezokolicznik. Imiesłów: smesso.
riuscire | udawać się; dawać radę | v | 💪 | Non {riesco} ad aprire la porta. | Nie udaje mi się otworzyć drzwi. | Odmienia się jak „uscire”: riesco, riesci, riesce. Riuscire A + bezokolicznik.
`,
  },
  {
    id: 'u34',
    level: 'B1',
    emoji: '🎓',
    title: { pl: 'Nauka przez całe życie', en: 'Lifelong learning' },
    items: `
il corso | kurs | m | 🎓 | Seguo un {corso} di italiano. | Chodzę na kurs włoskiego. | „Seguire un corso” = chodzić na kurs.
iscriversi | zapisać się | v | 📝 | Mi sono {iscritta} in palestra. | Zapisałam się na siłownię. | Imiesłów: iscritto, iscritta.
la conoscenza | wiedza; znajomość | f | 📚 | La {conoscenza} delle lingue apre molte porte. | Znajomość języków otwiera wiele drzwi. | -
la ricerca | badania; poszukiwanie | f | 🔬 | La {ricerca} dura da dieci anni. | Badania trwają od dziesięciu lat. | Od „cercare” = szukać.
lo scienziato / la scienziata | naukowiec | m | 🧑‍🔬 | Galileo era un grande {scienziato}. | Galileusz był wielkim naukowcem. | -
scoprire | odkrywać | v | 🔭 | Ho {scoperto} un piccolo ristorante. | Odkryłam małą restaurację. | Imiesłów: scoperto.
la scoperta | odkrycie | f | 💡 | È stata una {scoperta} importante. | To było ważne odkrycie. | -
dimostrare | udowadniać; pokazywać | v | 📊 | Gli studi {dimostrano} che funziona. | Badania dowodzą, że to działa. | -
il risultato | wynik | m | 🏅 | Sono contenta del {risultato}. | Jestem zadowolona z wyniku. | -
la materia | przedmiot (szkolny) | f | 📐 | La mia {materia} preferita era la storia. | Moim ulubionym przedmiotem była historia. | -
il voto | ocena; głos (w wyborach) | m | 💯 | Sofia ha preso un bel {voto}. | Sofia dostała dobrą ocenę. | -
la laurea | dyplom ukończenia studiów | f | 🎓 | Ha una {laurea} in medicina. | Ma dyplom z medycyny. | Od wieńca laurowego: absolwenci naprawdę noszą go na głowie!
laurearsi | ukończyć studia | v | 🌿 | Si è {laureata} a Bologna. | Ukończyła studia w Bolonii. | -
frequentare | uczęszczać; bywać (u kogoś) | v | 🏫 | {Frequento} un corso di cucina. | Uczęszczam na kurs gotowania. | -
la memoria | pamięć | f | 🧠 | Ho poca {memoria} per i nomi. | Mam słabą pamięć do imion. | „A memoria” = na pamięć.
concentrarsi | skupić się | v | 🎯 | Con questo rumore non riesco a {concentrarmi}. | Przy tym hałasie nie mogę się skupić. | „Mi” dokleja się do bezokolicznika.
migliorare | poprawiać (się); ulepszać | v | 📈 | Il tuo italiano {migliora} ogni giorno. | Twój włoski poprawia się z każdym dniem. | Od „migliore” = lepszy.
esercitarsi | ćwiczyć | v | 🏋️ | Mi {esercito} dieci minuti al giorno. | Ćwiczę dziesięć minut dziennie. | -
tradurre | tłumaczyć (na inny język) | v | 🔁 | Puoi {tradurre} questa lettera? | Możesz przetłumaczyć ten list? | traduco, traduci, traduce… Imiesłów: tradotto.
il significato | znaczenie | m | 🔎 | Non conosco il {significato} di questa parola. | Nie znam znaczenia tego słowa. | -
pronunciare | wymawiać | v | 👄 | Come si {pronuncia} questo nome? | Jak się wymawia to nazwisko? | -
l'accento | akcent | m | 🗣️ | Hai un {accento} bellissimo! | Masz śliczny akcent! | -
la frase | zdanie | f | 💬 | Ripeti la {frase} ad alta voce. | Powtórz zdanie na głos. | Fałszywy przyjaciel: to zwykłe zdanie, nie „frazes”.
`,
  },
  {
    id: 'u35',
    level: 'B1',
    emoji: '💗',
    title: { pl: 'Uczucia i myśli', en: 'Feelings & thoughts' },
    items: `
il sentimento | uczucie | m | 💗 | Non è facile parlare dei propri {sentimenti}. | Niełatwo mówić o swoich uczuciach. | -
l'emozione | emocja; wzruszenie | f | 🥹 | Che {emozione} rivedere la mia vecchia scuola! | Cóż za wzruszenie zobaczyć znów moją starą szkołę! | -
la nostalgia | tęsknota; nostalgia | f | 🌅 | Ho {nostalgia} di casa. | Tęsknię za domem. | „Avere nostalgia di” = tęsknić za.
mancare | brakować | v | 💌 | Mi {manchi} tanto! | Bardzo za tobą tęsknię! | Jak „brakuje mi ciebie”: mi manchi = tęsknię za tobą, ti manco = ty tęsknisz za mną.
la speranza | nadzieja | f | 🕯️ | La {speranza} è l'ultima a morire. | Nadzieja umiera ostatnia. | To samo przysłowie co po polsku!
sperare | mieć nadzieję | v | 🤞 | {Spero} di rivederti presto. | Mam nadzieję, że wkrótce cię znów zobaczę. | Sperare di + bezokolicznik albo „spero che” + congiuntivo.
il sogno | sen; marzenie | m | 💭 | Ho fatto un {sogno} strano. | Miałam dziwny sen. | „Fare un sogno” = mieć sen. Spanie to „il sonno”.
sognare | śnić; marzyć | v | 🌙 | {Sogno} una casa al mare. | Marzę o domu nad morzem. | -
desiderare | pragnąć; życzyć sobie | v | ⭐ | Cosa {desidera}, signora? | Czego pani sobie życzy? | Usłyszysz to w każdym sklepie.
la fiducia | zaufanie | f | 🤝 | Ho {fiducia} in te. | Mam do ciebie zaufanie. | -
fidarsi | ufać | v | 🫱 | Non mi {fido} di lui. | Nie ufam mu. | Fidarsi DI qualcuno.
la sorpresa | niespodzianka | f | 🎁 | Che bella {sorpresa}! | Jaka miła niespodzianka! | -
la delusione | rozczarowanie | f | 😞 | Il finale è stato una {delusione}. | Zakończenie było rozczarowaniem. | -
deluso / delusa | rozczarowany / rozczarowana | adj | 😔 | Sono rimasta {delusa} dal film. | Film mnie rozczarował. | -
orgoglioso / orgogliosa | dumny / dumna | adj | 🦚 | Sono {orgogliosa} di mia nipote. | Jestem dumna z wnuczki. | -
geloso / gelosa | zazdrosny / zazdrosna | adj | 😒 | Il gatto è {geloso} del cane. | Kot jest zazdrosny o psa. | -
vergognarsi | wstydzić się | v | 🙈 | Non ti {vergognare} di parlare! | Nie wstydź się mówić! | -
immaginare | wyobrażać sobie | v | 🌈 | Non riesco a {immaginare} la vita senza musica. | Nie umiem sobie wyobrazić życia bez muzyki. | -
rendersi conto | zdawać sobie sprawę | phr | 💡 | Non mi sono {resa conto} dell'ora. | Nie zdałam sobie sprawy, która godzina. | Rendersi conto DI qualcosa.
lamentarsi | narzekać; skarżyć się | v | 😩 | Si {lamenta} sempre del tempo. | Zawsze narzeka na pogodę. | Kuzyn polskiego „lamentować”.
la solitudine | samotność | f | 🌑 | A volte la {solitudine} fa bene. | Czasem samotność dobrze robi. | -
godersi | cieszyć się (czymś); delektować się | v | 🍹 | Mi {godo} ogni momento. | Cieszę się każdą chwilą. | -
commuoversi | wzruszyć się | v | 🥲 | Al matrimonio mi sono {commossa}. | Na ślubie się wzruszyłam. | Imiesłów: commosso, commossa.
`,
  },
  {
    id: 'u36',
    level: 'B1',
    emoji: '🧘',
    title: { pl: 'Zdrowie i samopoczucie', en: 'Health & wellbeing' },
    items: `
la malattia | choroba | f | 🤒 | È una {malattia} rara. | To rzadka choroba. | -
guarire | wyzdrowieć | v | 🌤️ | Spero che tu {guarisca} presto! | Mam nadzieję, że szybko wyzdrowiejesz! | -
la cura | leczenie; troska | f | 💊 | La {cura} dura due settimane. | Leczenie trwa dwa tygodnie. | „Prendersi cura di” = opiekować się (kimś).
il dolore | ból | m | ⚡ | Sento un {dolore} alla spalla. | Czuję ból w ramieniu. | -
la tosse | kaszel | f | 😷 | Ho la {tosse} da una settimana. | Mam kaszel od tygodnia. | -
il raffreddore | przeziębienie; katar | m | 🤧 | Ho preso un brutto {raffreddore}. | Złapałam paskudne przeziębienie. | Od „freddo” = zimny.
l'allergia | alergia | f | 🌼 | Ho un'{allergia} alle noci. | Mam alergię na orzechy. | „Sono allergica a…” = jestem uczulona na…
l'appuntamento | umówiona wizyta; spotkanie; randka | m | 📆 | Vorrei prendere un {appuntamento}. | Chciałabym umówić się na wizytę. | U lekarza, fryzjera i na randkę.
la visita | wizyta; badanie (u lekarza) | f | 🩺 | La {visita} è durata mezz'ora. | Badanie trwało pół godziny. | -
il pronto soccorso | izba przyjęć; ostry dyżur | m | 🚑 | Siamo andati al {pronto soccorso}. | Pojechaliśmy na ostry dyżur. | Numer alarmowy we Włoszech i w Polsce: 112.
la pressione | ciśnienie | f | 💓 | Ho la {pressione} alta. | Mam wysokie ciśnienie. | -
dimagrire | chudnąć | v | ⚖️ | Sono {dimagrita} di tre chili. | Schudłam trzy kilo. | -
ingrassare | tyć | v | 🍝 | In vacanza {ingrasso} sempre! | Na wakacjach zawsze tyję! | -
la dieta | dieta | f | 🥗 | Da lunedì sono a {dieta}. | Od poniedziałku jestem na diecie. | -
l'abitudine | przyzwyczajenie; nawyk | f | 🔁 | Camminare è una buona {abitudine}. | Chodzenie to dobry nawyk. | -
rilassarsi | relaksować się | v | 🛀 | Dopo cena mi {rilasso} con un libro. | Po kolacji relaksuję się z książką. | -
respirare | oddychać | v | 🌬️ | {Respiri} profondamente, signora. | Proszę głęboko oddychać. | Forma grzecznościowa „Lei” w trybie rozkazującym.
farsi male | zrobić sobie krzywdę | phr | 🩹 | Attenta, non {farti male}! | Uważaj, nie zrób sobie krzywdy! | -
cadere | upaść; spadać | v | 🤕 | Sono {caduta} dalle scale. | Spadłam ze schodów. | -
il sangue | krew | m | 🩸 | Domani faccio gli esami del {sangue}. | Jutro robię badania krwi. | -
la pelle | skóra | f | 🧴 | Ho la {pelle} molto secca. | Mam bardzo suchą skórę. | -
il ginocchio | kolano | m | 🦵 | Mi fa male il {ginocchio} destro. | Boli mnie prawe kolano. | Liczba mnoga: le ginocchia.
sano / sana | zdrowy / zdrowa | adj | 🍏 | Mangia {sano} e vivrai a lungo. | Jedz zdrowo, a będziesz długo żyć. | „Sano e salvo” = cały i zdrowy.
stressato / stressata | zestresowany / zestresowana | adj | 😵 | Ultimamente sono un po' {stressata}. | Ostatnio jestem trochę zestresowana. | -
`,
  },
  {
    id: 'u37',
    level: 'B1',
    emoji: '✈️',
    title: { pl: 'W podróży: usługi i kłopoty', en: 'Travel: services & trouble' },
    items: `
il volo | lot | m | ✈️ | Il {volo} è stato cancellato. | Lot został odwołany. | -
il ritardo | opóźnienie | m | ⏱️ | Il treno ha un {ritardo} di venti minuti. | Pociąg ma dwadzieścia minut opóźnienia. | -
la coincidenza | przesiadka; zbieg okoliczności | f | 🔀 | Abbiamo perso la {coincidenza} a Roma. | Uciekła nam przesiadka w Rzymie. | -
i bagagli | bagaż | mpl | 🧳 | Dove ritiriamo i {bagagli}? | Gdzie odbieramy bagaż? | -
lo zaino | plecak | m | 🎒 | Ho tutto nello {zaino}. | Mam wszystko w plecaku. | „Lo”, bo słowo zaczyna się na z-.
la dogana | cło; odprawa celna | f | 🛃 | Alla {dogana} hanno aperto la valigia. | Na odprawie celnej otworzyli walizkę. | -
la prenotazione | rezerwacja | f | 📖 | Ho una {prenotazione} a nome Nowak. | Mam rezerwację na nazwisko Nowak. | -
annullare | odwoływać; anulować | v | ❌ | Vorrei {annullare} la prenotazione. | Chciałabym odwołać rezerwację. | -
rimandare | przełożyć (na później) | v | 📆 | Abbiamo {rimandato} la partenza. | Przełożyliśmy wyjazd. | -
l'assicurazione | ubezpieczenie | f | 🛡️ | L'{assicurazione} copre tutto? | Czy ubezpieczenie obejmuje wszystko? | -
il rimborso | zwrot pieniędzy | m | 💶 | Ho diritto a un {rimborso}? | Czy przysługuje mi zwrot pieniędzy? | -
il reclamo | reklamacja; skarga | m | 📣 | Vorrei fare un {reclamo}. | Chciałabym złożyć reklamację. | -
l'alloggio | zakwaterowanie; nocleg | m | 🛏️ | Cerchiamo un {alloggio} per tre notti. | Szukamy noclegu na trzy noce. | -
la guida | przewodnik; prowadzenie (auta) | f | 🗺️ | La {guida} parlava molto bene. | Przewodnik bardzo dobrze opowiadał. | Rodzaj żeński także o mężczyźnie; i o książce.
la gita | wycieczka | f | 🥾 | Domenica facciamo una {gita} in montagna. | W niedzielę robimy wycieczkę w góry. | -
il paesaggio | krajobraz | m | 🏞️ | Che {paesaggio} meraviglioso! | Co za cudowny krajobraz! | -
il confine | granica (państwa) | m | 🚧 | Al {confine} non c'erano controlli. | Na granicy nie było kontroli. | -
noleggiare | wypożyczać; wynajmować (auto) | v | 🚗 | Abbiamo {noleggiato} una macchina. | Wypożyczyliśmy samochód. | Mieszkanie się „affitta”, samochód „noleggia”.
la patente | prawo jazdy | f | 🪪 | Hai la {patente}? | Masz prawo jazdy? | Fałszywy przyjaciel: to nie patent (to jest „il brevetto”).
la benzina | benzyna | f | ⛽ | Siamo rimasti senza {benzina}. | Zabrakło nam benzyny. | -
il guasto | awaria | m | 🔧 | C'è un {guasto} sulla linea. | Na linii jest awaria. | -
affollato / affollata | zatłoczony / zatłoczona | adj | 🚉 | Ad agosto le spiagge sono {affollate}. | W sierpniu plaże są zatłoczone. | -
disponibile | dostępny / dostępna; wolny (o pokoju) | adj | 🛎️ | Non ci sono più camere {disponibili}. | Nie ma już wolnych pokoi. | -
compreso / compresa | wliczony / wliczona | adj | 🥐 | La colazione è {compresa}? | Czy śniadanie jest wliczone? | -
`,
  },
  {
    id: 'u38',
    level: 'B1',
    emoji: '🎭',
    title: { pl: 'Kultura i sztuka', en: 'Culture & art' },
    items: `
la cultura | kultura | f | 🎭 | Amo la {cultura} italiana. | Kocham włoską kulturę. | -
l'arte | sztuka | f | 🖼️ | Firenze è la città dell'{arte}. | Florencja to miasto sztuki. | -
il quadro | obraz | m | 🎨 | Questo {quadro} è di Caravaggio. | Ten obraz jest Caravaggia. | -
il pittore / la pittrice | malarz / malarka | m | 🧑‍🎨 | Raffaello era un grande {pittore}. | Rafael był wielkim malarzem. | -tore = -arz (on), -trice = -arka (ona).
lo scrittore / la scrittrice | pisarz / pisarka | m | ✒️ | La mia {scrittrice} preferita è Elena Ferrante. | Moja ulubiona pisarka to Elena Ferrante. | -
il romanzo | powieść | m | 📕 | È un {romanzo} di cinquecento pagine. | To powieść na pięćset stron. | Fałszywy przyjaciel: romans (miłostka) to „una storia d'amore”.
la poesia | wiersz; poezja | f | 🪶 | A scuola imparavamo le {poesie} a memoria. | W szkole uczyliśmy się wierszy na pamięć. | -
il capolavoro | arcydzieło | m | 🏆 | Il «David» è un {capolavoro}. | „Dawid” to arcydzieło. | Capo + lavoro: „główna praca”.
la mostra | wystawa | f | 🏛️ | Abbiamo visto una {mostra} su Leonardo. | Widzieliśmy wystawę o Leonardzie. | -
lo spettacolo | przedstawienie; spektakl | m | 🎪 | Lo {spettacolo} comincia alle nove. | Przedstawienie zaczyna się o dziewiątej. | -
l'attore / l'attrice | aktor / aktorka | m | 🎬 | Sofia Loren è un'{attrice} famosa. | Sofia Loren jest sławną aktorką. | -
il regista / la regista | reżyser / reżyserka | m | 📽️ | Il {regista} ha vinto un Oscar. | Reżyser zdobył Oscara. | -
il pubblico | publiczność | m | 👏 | Il {pubblico} ha applaudito a lungo. | Publiczność długo biła brawo. | -
la trama | fabuła | f | 🧵 | Non raccontarmi la {trama}! | Nie opowiadaj mi fabuły! | -
il personaggio | postać; bohater | m | 🦸 | Il mio {personaggio} preferito è Montalbano. | Moja ulubiona postać to Montalbano. | -
dipingere | malować (obraz) | v | 🖌️ | Michelangelo ha {dipinto} la Cappella Sistina. | Michał Anioł namalował Kaplicę Sykstyńską. | Imiesłów: dipinto.
creare | tworzyć | v | ✨ | Mi piace {creare} qualcosa con le mani. | Lubię tworzyć coś własnymi rękami. | -
la scultura | rzeźba | f | 🗿 | Nel giardino c'è una {scultura} moderna. | W ogrodzie jest nowoczesna rzeźba. | -
l'opera | opera; dzieło | f | 🎶 | Siamo andati all'{opera} a Verona. | Byliśmy na operze w Weronie. | Akcent: O-pe-ra.
il secolo | wiek (sto lat) | m | 📜 | La chiesa è del dodicesimo {secolo}. | Kościół jest z dwunastego wieku. | Wiek człowieka to „l'età”.
famoso / famosa | sławny / sławna | adj | 🌟 | È una canzone molto {famosa}. | To bardzo znana piosenka. | -
antico / antica | starożytny / starożytna; dawny | adj | 🏺 | Roma {antica} mi affascina. | Fascynuje mnie starożytny Rzym. | Kuzyn polskiego „antyku”.
commovente | wzruszający / wzruszająca | adj | 🥹 | È un film {commovente}. | To wzruszający film. | -
`,
  },
  {
    id: 'u39',
    level: 'B1',
    emoji: '💶',
    title: { pl: 'Pieniądze na co dzień', en: 'Everyday money' },
    items: `
i soldi | pieniądze | mpl | 💵 | Non ho abbastanza {soldi} con me. | Nie mam przy sobie dość pieniędzy. | Od rzymskiej monety „solidus”, z której wziął się też nasz „żołd”. Oficjalnie: il denaro.
il portafoglio | portfel | m | 👛 | Ho perso il {portafoglio}! | Zgubiłam portfel! | -
prestare | pożyczać (komuś) | v | 🤲 | Mi {presti} dieci euro? | Pożyczysz mi dziesięć euro? | Prestare = pożyczyć komuś; „prendere in prestito” = pożyczyć od kogoś.
restituire | oddawać; zwracać | v | ↩️ | Devo {restituire} il libro in biblioteca. | Muszę oddać książkę do biblioteki. | -
il debito | dług | m | 📉 | Ha pagato tutti i {debiti}. | Spłacił wszystkie długi. | -
la bolletta | rachunek (za prąd, gaz) | f | 🧾 | È arrivata la {bolletta} della luce. | Przyszedł rachunek za prąd. | W restauracji rachunek to „il conto”.
l'affitto | czynsz; wynajem | m | 🏠 | L'{affitto} è aumentato ancora. | Czynsz znowu wzrósł. | -
le tasse | podatki | fpl | 🏛️ | Nessuno ama pagare le {tasse}. | Nikt nie lubi płacić podatków. | -
i risparmi | oszczędności | mpl | 🐷 | Ho messo da parte dei {risparmi}. | Odłożyłam trochę oszczędności. | „Mettere da parte” = odkładać na bok.
permettersi | móc sobie pozwolić | v | 💎 | Non possiamo {permetterci} questa casa. | Nie stać nas na ten dom. | -
conviene | opłaca się | phr | 📊 | Ti {conviene} comprare il biglietto prima. | Opłaca ci się kupić bilet wcześniej. | -
la qualità | jakość | f | 🏅 | La {qualità} è più importante del prezzo. | Jakość jest ważniejsza niż cena. | -tà = -ość.
la marca | marka | f | 🏷️ | Non compro solo cose di {marca}. | Nie kupuję tylko markowych rzeczy. | -
il prodotto | produkt | m | 📦 | Preferisco i {prodotti} locali. | Wolę lokalne produkty. | -
la garanzia | gwarancja | f | 📜 | La {garanzia} è scaduta. | Gwarancja wygasła. | -
la consegna | dostawa | f | 🚚 | La {consegna} è gratuita. | Dostawa jest bezpłatna. | -
consegnare | dostarczać; oddawać | v | 📬 | Hanno {consegnato} il pacco stamattina. | Dziś rano dostarczyli paczkę. | -
l'offerta | oferta; promocja | f | 🏷️ | Il caffè è in {offerta}. | Kawa jest w promocji. | -
gratis | za darmo | adv | 🆓 | Il primo mese è {gratis}. | Pierwszy miesiąc jest za darmo. | -
aumentare | wzrastać; zwiększać | v | ⬆️ | I prezzi {aumentano} ogni anno. | Ceny rosną co roku. | -
diminuire | zmniejszać (się); maleć | v | ⬇️ | Il numero dei turisti è {diminuito}. | Liczba turystów zmalała. | -
valere la pena | być wartym zachodu | phr | 🌄 | {Vale la pena} visitare Matera. | Warto odwiedzić Materę. | -
scegliere | wybierać | v | 🛍️ | Non so quale {scegliere}. | Nie wiem, który wybrać. | scelgo, scegli, sceglie, scegliamo, scegliete, scelgono. Imiesłów: scelto.
`,
  },
  {
    id: 'u40',
    level: 'B1',
    emoji: '🔗',
    title: { pl: 'Słowa łączące zdania', en: 'Connecting words' },
    items: `
però | jednak; ale | conj | ↪️ | È bello, {però} costa troppo. | Jest ładne, ale za drogie. | Akcent na końcu. Mocniejsze niż „ma” i może stać też na końcu zdania.
quindi | więc; zatem | conj | ➡️ | Piove, {quindi} restiamo a casa. | Pada, więc zostajemy w domu. | -
infatti | rzeczywiście; bo przecież | conj | 👌 | È stanca: {infatti} dorme già. | Jest zmęczona: rzeczywiście, już śpi. | Potwierdza to, co powiedziano wcześniej.
invece | natomiast; za to | adv | 🔄 | Io bevo il tè, lui {invece} il caffè. | Ja piję herbatę, on natomiast kawę. | „Invece di” = zamiast.
mentre | podczas gdy; kiedy | conj | ⏳ | {Mentre} cucinavo, ascoltavo la radio. | Kiedy gotowałam, słuchałam radia. | O czynności w toku: z imperfetto.
anche se | chociaż; nawet jeśli | conj | 🌧️ | Esco {anche se} piove. | Wychodzę, chociaż pada. | Ze zwykłym trybem.
benché | chociaż; mimo że | conj | 🌦️ | {Benché} sia tardi, non ho sonno. | Chociaż jest późno, nie chce mi się spać. | Zawsze z congiuntivo. Tak samo „sebbene”.
nonostante | mimo; pomimo | prep | ☔ | {Nonostante} la pioggia siamo usciti. | Mimo deszczu wyszliśmy. | -
siccome | ponieważ (na początku zdania) | conj | ☝️ | {Siccome} era tardi, ho preso un taxi. | Ponieważ było późno, wzięłam taksówkę. | Na początku „siccome”, w środku zdania „perché”.
affinché | żeby; aby | conj | 🎯 | Lo ripeto {affinché} sia chiaro. | Powtarzam, żeby to było jasne. | Z congiuntivo. W mowie częściej: „perché sia chiaro”.
purché | pod warunkiem że | conj | 🤞 | Vengo, {purché} ci sia anche tu. | Przyjdę, pod warunkiem że ty też będziesz. | Z congiuntivo.
prima che | zanim | conj | ⏰ | Torniamo {prima che} faccia buio. | Wróćmy, zanim się ściemni. | Z congiuntivo. Gdy osoba jest ta sama: „prima di” + bezokolicznik.
finché | dopóki; tak długo jak | conj | ♾️ | Resto {finché} vuoi. | Zostanę tak długo, jak zechcesz. | -
appena | jak tylko; dopiero co | adv | ⚡ | Ti chiamo {appena} arrivo. | Zadzwonię, jak tylko dojadę. | „Sono appena tornata” = dopiero co wróciłam.
inoltre | poza tym; ponadto | adv | ➕ | È vicino e {inoltre} costa poco. | Jest blisko, a poza tym niedrogo. | -
cioè | to znaczy; czyli | conj | 🟰 | Parto dopodomani, {cioè} venerdì. | Wyjeżdżam pojutrze, czyli w piątek. | Włosi wtrącają je bez przerwy, jak nasze „znaczy”.
altrimenti | w przeciwnym razie; bo inaczej | adv | ⛔ | Sbrigati, {altrimenti} perdiamo il treno! | Pospiesz się, bo inaczej ucieknie nam pociąg! | -
né… né… | ani… ani… | conj | 🚫 | Non mangio {né carne né} pesce. | Nie jem ani mięsa, ani ryb. | -
sia… sia… | zarówno… jak i… | conj | 🤝 | Parlo {sia italiano sia} inglese. | Mówię zarówno po włosku, jak i po angielsku. | Mówi się też: sia… che…
soprattutto | przede wszystkim; zwłaszcza | adv | 🔝 | Amo {soprattutto} il gelato al pistacchio. | Uwielbiam zwłaszcza lody pistacjowe. | -
almeno | przynajmniej | adv | 🤏 | Bevi {almeno} un bicchiere d'acqua! | Wypij przynajmniej szklankę wody! | -
addirittura | wręcz; aż (tak) | adv | 😲 | Ha pianto {addirittura} mio padre. | Płakał nawet mój ojciec. | Samo „Addirittura!” = Aż tak?!
ormai | już (nieodwołalnie) | adv | 🍂 | {Ormai} è troppo tardi. | Teraz już jest za późno. | „Già” to zwykłe już, „ormai” dodaje: i nic się nie da zrobić.
comunque | w każdym razie; tak czy inaczej | adv | 🤷 | {Comunque}, ne parliamo domani. | W każdym razie porozmawiamy o tym jutro. | -
insomma | jednym słowem; no cóż | adv | 😮‍💨 | {Insomma}, è stata una bella giornata. | Jednym słowem, to był piękny dzień. | Na pytanie „Come stai?” samo „Insomma…” = tak sobie.
`,
  },
  {
    id: 'u41',
    level: 'B1',
    emoji: '💡',
    title: { pl: 'Wybory i pojęcia', en: 'Choices & ideas' },
    items: `
il rapporto | relacja; stosunek | m | 🫂 | Ho un ottimo {rapporto} con mia figlia. | Mam świetną relację z córką. | Fałszywy przyjaciel: rzadziej „raport” (relazione, resoconto).
lo scopo | cel (zamiar) | m | 🎯 | Qual è lo {scopo} della riunione? | Jaki jest cel zebrania? | -
la scelta | wybór | f | 🔀 | È stata una {scelta} difficile. | To był trudny wybór. | -
la possibilità | możliwość | f | 🚪 | Ci sono due {possibilità}. | Są dwie możliwości. | -
l'occasione | okazja | f | 🎟️ | È un'{occasione} unica! | To niepowtarzalna okazja! | -
la libertà | wolność | f | 🗽 | La {libertà} non ha prezzo. | Wolność jest bezcenna. | -
la giustizia | sprawiedliwość | f | ⚖️ | Il popolo chiede {giustizia}. | Lud domaga się sprawiedliwości. | -
il coraggio | odwaga | m | 🦁 | Ci vuole {coraggio} per cambiare. | Trzeba odwagi, żeby się zmienić. | „Coraggio!” = Głowa do góry!
il rischio | ryzyko | m | 🎲 | Non voglio correre {rischi}. | Nie chcę ryzykować. | „Correre un rischio” = podejmować ryzyko.
il destino | los; przeznaczenie | m | 🔮 | Forse era {destino}. | Może to było przeznaczenie. | -
la fortuna | szczęście (traf) | f | 🍀 | Che {fortuna} avere un'amica come te! | Co za szczęście mieć taką przyjaciółkę jak ty! | Fałszywy przyjaciel: zwykle to szczęście, nie majątek.
la realtà | rzeczywistość | f | 🌐 | In {realtà} è molto semplice. | W rzeczywistości to bardzo proste. | -
la differenza | różnica | f | ↔️ | Non vedo la {differenza}. | Nie widzę różnicy. | -
il vantaggio | zaleta; przewaga | m | 👍 | Il grande {vantaggio} è la posizione. | Wielką zaletą jest położenie. | -
lo svantaggio | wada; minus | m | 👎 | L'unico {svantaggio} è il prezzo. | Jedynym minusem jest cena. | s- na początku często odwraca znaczenie.
la soluzione | rozwiązanie | f | 🧩 | Troveremo una {soluzione}. | Znajdziemy rozwiązanie. | -
risolvere | rozwiązywać (problem) | v | 🛠️ | Abbiamo {risolto} il problema. | Rozwiązaliśmy problem. | Imiesłów: risolto.
la causa | przyczyna | f | 🧨 | Qual è la {causa} del ritardo? | Jaka jest przyczyna opóźnienia? | „A causa di” = z powodu.
la conseguenza | skutek; konsekwencja | f | 🌊 | Ogni scelta ha delle {conseguenze}. | Każdy wybór ma konsekwencje. | -
il comportamento | zachowanie | m | 🧒 | Non capisco il suo {comportamento}. | Nie rozumiem jego zachowania. | -
il passato | przeszłość | m | 📼 | Il {passato} è passato. | Co było, to było. | -
il futuro | przyszłość | m | 🔭 | Nessuno conosce il {futuro}. | Nikt nie zna przyszłości. | -
la decisione | decyzja | f | ✅ | Hai già preso una {decisione}? | Podjęłaś już decyzję? | „Prendere una decisione” = podjąć decyzję.
decidere | decydować | v | 🤔 | Abbiamo {deciso} di restare. | Postanowiliśmy zostać. | Decidere DI + bezokolicznik. Imiesłów: deciso.
`,
  },
  {
    id: 'u42',
    level: 'B1',
    emoji: '📝',
    title: { pl: 'W urzędzie: formularze i listy', en: 'Forms, letters & offices' },
    items: `
il modulo | formularz | m | 📋 | Deve compilare questo {modulo}. | Musi pani wypełnić ten formularz. | Akcent: MO-du-lo. Fałszywy przyjaciel „modułu”.
compilare | wypełniać (formularz) | v | ✍️ | Mi aiuti a {compilare} la domanda? | Pomożesz mi wypełnić wniosek? | „Domanda” to też podanie, wniosek.
la firma | podpis | f | 🖋️ | Qui manca la sua {firma}. | Tu brakuje pani podpisu. | Fałszywy przyjaciel: to nie firma! Firma to „l'azienda” albo „la ditta”.
firmare | podpisywać | v | ✒️ | Dove devo {firmare}? | Gdzie mam podpisać? | -
il documento | dokument | m | 📄 | Mi fa vedere un {documento}, per favore? | Czy mogę zobaczyć dokument? | -
la carta d'identità | dowód osobisty | f | 🪪 | La mia {carta d'identità} è scaduta. | Mój dowód stracił ważność. | -
il cognome | nazwisko | m | 📛 | Come si scrive il suo {cognome}? | Jak się pisze pani nazwisko? | Nome = imię, cognome = nazwisko.
la data di nascita | data urodzenia | f | 👶 | Scriva qui la {data di nascita}. | Proszę tu wpisać datę urodzenia. | -
lo sportello | okienko (w urzędzie, banku) | m | 🏤 | Si rivolga allo {sportello} tre. | Proszę zwrócić się do okienka numer trzy. | -
la fila | kolejka | f | 🧍‍♂️ | C'è una {fila} lunghissima. | Jest bardzo długa kolejka. | „Fare la fila” = stać w kolejce.
la lettera | list; litera | f | ✉️ | Ho scritto una {lettera} al sindaco. | Napisałam list do burmistrza. | -
la busta | koperta; torebka (sklepowa) | f | 📩 | Metti la lettera nella {busta}. | Włóż list do koperty. | -
il francobollo | znaczek pocztowy | m | 📮 | Un {francobollo} per la Polonia, per favore. | Znaczek do Polski poproszę. | -
il pacco | paczka | m | 📦 | Il {pacco} non è ancora arrivato. | Paczka jeszcze nie doszła. | -
spedire | wysyłać (pocztą); nadawać | v | 📫 | Vorrei {spedire} questo pacco in Polonia. | Chciałabym wysłać tę paczkę do Polski. | spedisco, spedisci, spedisce…
distinti saluti | z poważaniem | phr | 🤵 | {Distinti saluti}, Anna Nowak. | Z poważaniem, Anna Nowak. | Koniec oficjalnego listu. Mniej oficjalnie: „Cordiali saluti”.
la richiesta | prośba; wniosek | f | 🙏 | Ho una {richiesta} da farle. | Mam do pani prośbę. | -
il permesso | pozwolenie | m | 🛂 | Serve un {permesso} speciale. | Potrzebne jest specjalne pozwolenie. | „Permesso!” = przepraszam, gdy chcesz przejść albo wejść do domu.
il certificato | zaświadczenie | m | 📜 | Mi serve un {certificato} medico. | Potrzebuję zaświadczenia lekarskiego. | -
valido / valida | ważny / ważna (o dokumencie) | adj | 🟢 | Il biglietto è {valido} per due ore. | Bilet jest ważny przez dwie godziny. | Ważna sprawa = una cosa importante.
scaduto / scaduta | przeterminowany / przeterminowana; nieważny | adj | 🔴 | Questo yogurt è {scaduto}. | Ten jogurt jest przeterminowany. | -
obbligatorio / obbligatoria | obowiązkowy / obowiązkowa | adj | ❗ | La prenotazione è {obbligatoria}. | Rezerwacja jest obowiązkowa. | -
restare in linea | nie rozłączać się | phr | ☎️ | {Resti in linea}, per favore. | Proszę się nie rozłączać. | -
richiamare | oddzwaniać | v | 📞 | La {richiamo} tra cinque minuti. | Oddzwonię do pani za pięć minut. | „La” = panią: forma grzecznościowa.
`,
  },
  {
    id: 'u43',
    level: 'B1',
    emoji: '🗨️',
    title: { pl: 'Mów jak Włoszka', en: 'Sound like a local' },
    items: `
avere voglia di | mieć ochotę na | phr | 🍦 | {Ho voglia di} un gelato. | Mam ochotę na lody. | -
ti va di…? | masz ochotę…? | phr | 🙂 | {Ti va di} fare due passi? | Masz ochotę się przejść? | „Fare due passi” = przejść się, dosłownie „zrobić dwa kroki”.
che ne dici? | co ty na to? | phr | 🤔 | Andiamo al mare, {che ne dici}? | Jedziemy nad morze, co ty na to? | „Ne” = o tym.
ci penso io | ja się tym zajmę | phr | 🙋‍♀️ | Tranquilla, {ci penso io}! | Spokojnie, ja się tym zajmę! | -
figurati! | nie ma sprawy!; ależ skąd! | int | 😊 | — Grazie! — {Figurati}! | — Dziękuję! — Nie ma sprawy! | Do pani lub pana: „Si figuri!”.
non importa | nieważne; nic nie szkodzi | phr | 🤷‍♀️ | {Non importa}, lo faccio domani. | Nieważne, zrobię to jutro. | -
meno male | całe szczęście | phr | 😅 | {Meno male} che sei arrivata! | Całe szczęście, że przyjechałaś! | Dosłownie „mniej źle”.
per fortuna | na szczęście | phr | 🍀 | {Per fortuna} non è successo niente. | Na szczęście nic się nie stało. | -
non ne posso più | mam już dość | phr | 😫 | Basta, {non ne posso più}! | Dosyć, mam już tego dość! | -
ce l'ho fatta! | udało mi się! | phr | 🏁 | {Ce l'ho fatta}, ho superato l'esame! | Udało mi się, zdałam egzamin! | Od „farcela” = dać radę. „Ce la fai?” = dasz radę?
me ne vado | idę sobie | phr | 🚪 | È tardi, {me ne vado}. | Późno już, idę sobie. | Od „andarsene”: te ne vai, se ne va…
lascia stare | daj spokój; zostaw to | phr | ✋ | {Lascia stare}, pago io! | Daj spokój, ja płacę! | -
mi raccomando | tylko pamiętaj!; bardzo cię proszę | phr | ☝️ | Chiamami, {mi raccomando}! | Tylko zadzwoń, pamiętaj! | Ulubione słowa każdej włoskiej mamy.
dare una mano | pomóc | phr | 🤝 | Mi {dai una mano} con le valigie? | Pomożesz mi z walizkami? | Dosłownie „dać rękę”.
in gamba | zdolny; z klasą (o kimś) | phr | 💪 | Tua figlia è davvero {in gamba}. | Twoja córka jest naprawdę świetna. | Dosłownie „w nodze”. Wielki komplement!
fare bella figura | zrobić dobre wrażenie | phr | 👗 | Voglio {fare bella figura} con i suoceri. | Chcę zrobić dobre wrażenie na teściach. | Odwrotność: fare brutta figura. Dla Włochów to ważna sprawa.
fare finta di | udawać, że | phr | 🎭 | Il bambino {fa finta di} dormire. | Dziecko udaje, że śpi. | -
prendere in giro | nabijać się z (kogoś) | phr | 😜 | Mi stai {prendendo in giro}? | Nabijasz się ze mnie? | -
costare un occhio della testa | kosztować majątek | phr | 👁️ | Quella borsa {costa un occhio della testa}! | Ta torebka kosztuje majątek! | Dosłownie „kosztować oko z głowy”.
essere al verde | nie mieć grosza | phr | 🟩 | A fine mese {sono al verde}. | Pod koniec miesiąca nie mam grosza. | Dosłownie „być na zielonym”.
a proposito | à propos; skoro o tym mowa | phr | 💬 | {A proposito}, come sta tua madre? | À propos, jak się ma twoja mama? | -
in fondo | w gruncie rzeczy; w głębi | phr | 🏊 | {In fondo} ha ragione lei. | W gruncie rzeczy to ona ma rację. | O miejscu: „in fondo al corridoio” = na końcu korytarza.
boh | nie mam pojęcia | int | 🤷 | — Dov'è Marco? — {Boh}! | — Gdzie jest Marco? — Nie mam pojęcia! | Jedno z najbardziej włoskich słów, tylko w luźnej rozmowie.
sbrigati! | pospiesz się! | int | 🏃‍♀️ | {Sbrigati}, il taxi è qui! | Pospiesz się, taksówka już jest! | Od „sbrigarsi”. Akcent: ZBRI-ga-ti.
`,
  },
];
