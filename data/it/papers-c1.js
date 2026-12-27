// Italian practice exams, C1: two papers.
import { q, hear, read, gaps, write, interview, talk } from '../exam-kit.js';

const LISTEN = 'Najpierw przeczytaj pytania, potem posłuchaj dwa razy i notuj.';
const READ = 'Przeczytaj, a potem odpowiedz. Uważaj na to, co tylko zasugerowane.';
const FILL = 'Uzupełnij tekst: wybierz właściwe słowo.';
const PRESENT = 'Czy ta informacja jest w tekście? Wybierz „Sì” lub „No”.';
const yes = (statement, at) => q(statement, ['Sì', 'No'], at);
const no = (statement, at) => q(statement, ['No', 'Sì'], at);

export const C1 = [
  {
    id: 'it-c1-1',
    level: 'C1',
    parts: {
      listening: {
        minutes: 35,
        tasks: [
          hear('Wykład. ' + LISTEN, `Buonasera a tutti. Quando mi hanno invitato a parlare di silenzi in un festival della parola, ho pensato a un errore di stampa. Poi mi sono detto che, dopo quarant’anni passati a fare il traduttore, di silenzi forse ne so più che di parole.
Comincio da un malinteso diffuso. Si crede che il traduttore cerchi, per ogni parola, la parola corrispondente. Se così fosse, il mio mestiere sarebbe finito il giorno in cui è stato inventato il dizionario. In realtà si traduce soprattutto ciò che la parola tace. Prendete la frase più semplice: «Hai mangiato?» In italiano, detta da una madre a un figlio di quarant’anni, non è affatto una domanda sul cibo. Vuol dire: ti vedo pallido, chiamami più spesso, non ti sei ancora sistemato. Un lettore svedese, trovandosela davanti, penserà che la signora sia preoccupata per la cena.
Che cosa può fare il traduttore? Ha tre strade, e sono tutte sbagliate. Può spiegare, e allora uccide la battuta. Può sostituire, cioè trovare quello che direbbe una madre svedese, e allora la signora non è più di Bari. Oppure può lasciare la frase com’è, e affidarsi all’intelligenza del lettore. Con gli anni sono arrivato a preferire la terza, ma ammetto che dipende anche dall’umore.
Vi racconto la mia sconfitta più bella. Traducevo un romanzo polacco, e c’era un personaggio che, a ogni pagina, diceva «no». Ora, in polacco «no» significa, più o meno, «sì». O meglio: significa «sì, certo, che vuoi farci». Immaginate il lettore italiano: due innamorati si parlano, lei gli chiede se l’ama, e lui risponde «no». Ho passato tre settimane su quelle due lettere. Le ho provate tutte: «eh», «già», «be’». Alla fine ho scritto «eh, sì», e il libro è uscito, e nessuno si è lamentato. Ma io lo so. Ogni volta che lo apro sento quel ragazzo che dice una cosa leggermente diversa da quella che voleva dire.
Qualcuno, a questo punto, mi chiede sempre delle macchine. Traducono bene? Sì, e sempre meglio, sarebbe sciocco negarlo. Le uso anch’io, per le istruzioni della lavatrice. Ma c’è una cosa che nessuna macchina, finora, mi ha mai detto, e che invece io dico agli autori almeno una volta alla settimana: «Qui non ho capito.» Una macchina non esita. E in letteratura chi non esita, quasi sempre, non si è accorto del problema.
Concludo con un episodio personale. Mio padre era un uomo di poche parole; anzi, diciamo pure di nessuna. Quando sono partito per Varsavia, a ventitré anni, mi ha accompagnato alla stazione, ha caricato la valigia sul treno, è sceso, e dal binario mi ha detto: «C’è la carta geografica nella tasca davanti.» Ci ho messo vent’anni a tradurre quella frase. Quando ci sono riuscito, l’ho chiamato. Ha risposto mia madre, me l’ha passato, e io gli ho detto: «Papà, ho trovato la carta geografica.» C’è stato un lungo silenzio. Poi lui ha detto: «Bene.» E vi assicuro che non è mai stata detta, in nessuna lingua, una dichiarazione d’amore più completa. Grazie.`, [
            q('All’inizio l’oratore finge di credere a un errore perché…', ['il tema gli sembra paradossale per quel festival.', 'non si sente preparato.', 'era stato invitato per un’altra sera.'], 'Quando mi hanno invitato a parlare di silenzi in un festival della parola'),
            q('Secondo lui, il compito principale del traduttore è…', ['rendere ciò che non viene detto.', 'trovare l’equivalente di ogni parola.', 'consultare molti dizionari.'], 'In realtà si traduce soprattutto ciò che la parola tace.'),
            q('La domanda «Hai mangiato?» serve a mostrare che…', ['una frase banale può nascondere un affetto preoccupato.', 'gli italiani parlano sempre di cibo.', 'gli svedesi non capiscono l’italiano.'], 'non è affatto una domanda sul cibo'),
            q('Sostituire la frase con un equivalente svedese avrebbe il difetto di…', ['cancellare le origini del personaggio.', 'allungare il testo.', 'offendere il lettore.'], 'allora la signora non è più di Bari'),
            q('La «sconfitta più bella» riguarda una parola che…', ['in polacco ha quasi il significato opposto a quello che sembra.', 'non esiste nei dizionari.', 'l’autore aveva inventato.'], 'in polacco «no» significa, più o meno, «sì»'),
            q('Il traduttore non è del tutto soddisfatto della soluzione trovata, anche se…', ['nessun lettore ha protestato.', 'l’editore l’ha lodata.', 'il libro ha vinto un premio.'], 'nessuno si è lamentato'),
            q('Il limite delle macchine, per l’oratore, è che…', ['non riconoscono i propri dubbi.', 'sbagliano le istruzioni tecniche.', 'costano troppo.'], 'chi non esita, quasi sempre, non si è accorto del problema'),
            q('La frase del padre alla stazione significava, in realtà,…', ['una dichiarazione di affetto.', 'un rimprovero.', 'un consiglio pratico.'], 'non è mai stata detta, in nessuna lingua, una dichiarazione d’amore più completa'),
            q('L’espressione «ci ho messo vent’anni a tradurre quella frase» va intesa…', ['in senso figurato.', 'alla lettera.', 'come una bugia.'], 'Ci ho messo vent’anni a tradurre quella frase.'),
          ]),
          hear(PRESENT, `A: Dottoressa Ferrante, lei dirige un archivio singolare: quello delle lettere di protesta. Chi scrive, e a chi?
B: Scrivono tutti, a chiunque. Conserviamo circa novantamila lettere, dall’Unità d’Italia a oggi, indirizzate a ministeri, ferrovie, fabbriche di biscotti. La più antica è di un signore di Novara che, nel 1868, contestava l’inclinazione di un marciapiede. La più lunga ha centododici pagine e riguarda un gallo.
A: Che cosa cambia nel tempo?
B: Il tono, prima di tutto. Nell’Ottocento chi protestava si scusava. Si presentava, enumerava i propri meriti, e soltanto alla quarta pagina, con infinite cautele, veniva al dunque. Negli anni Settanta del Novecento compare il «noi»: si protesta a nome di un quartiere, di una classe, di una generazione. Dagli anni Duemila torna l’«io», ma senza più scuse. E le lettere si accorciano, fino a ridursi a una stella su cinque.
A: Ne parla con un certo rammarico.
B: Non vorrei passare per nostalgica. Chi oggi lascia una stella ottiene spesso una risposta in due ore; il signore di Novara la aspettò sette anni. Però c’è una differenza che mi preme sottolineare. Per scrivere quattro pagine bisogna mettere in ordine i pensieri, e capita di accorgersi, alla terza, di avere torto. Abbiamo una trentina di lettere che cominciano con furore e finiscono con un ringraziamento. Con le stelle non succede.
A: C’è una lettera a cui è particolarmente legata?
B: Quella di una bambina di Matera, del 1957. Scrive al Ministro dell’Istruzione per lamentarsi che nella sua scuola fa freddo. Poi aggiunge: «Però la maestra ci racconta le storie del mare, e allora ci sembra di avere più caldo. Se la stufa non si può, mandateci almeno un altro libro.» In margine, con la matita rossa, un funzionario ha annotato: «Mandare tutt’e due.»`, [
            yes('L’archivio contiene lettere indirizzate anche ad aziende private.', 'fabbriche di biscotti'),
            no('La lettera più lunga parla di un marciapiede.', 'La più lunga ha centododici pagine e riguarda un gallo.'),
            yes('Nell’Ottocento chi protestava arrivava tardi al motivo della lettera.', 'soltanto alla quarta pagina, con infinite cautele, veniva al dunque'),
            no('Negli anni Settanta si scriveva soprattutto a titolo personale.', 'si protesta a nome di un quartiere, di una classe, di una generazione'),
            yes('La direttrice riconosce che oggi si ottengono risposte più rapide.', 'ottiene spesso una risposta in due ore'),
            yes('Scrivere a lungo può far cambiare idea a chi protesta.', 'capita di accorgersi, alla terza, di avere torto'),
            no('Il funzionario respinse la richiesta della bambina.', 'Mandare tutt’e due.'),
          ]),
        ],
      },
      reading: {
        minutes: 55,
        tasks: [
          read(READ, 'L’inventario', `Mio suocero contava. Non per avarizia, come sospettai a lungo, né per quella forma di ansia che oggi avrebbe un nome e una pastiglia: contava per cortesia verso le cose. Sapeva quanti gradini c’erano tra il portone e il nostro pianerottolo (cinquantaquattro), quante arance in un chilo a dicembre e quante a febbraio, quanti rintocchi la campana di San Biagio saltava quando il sagrestano aveva bevuto. Non ne faceva mostra. Lo si scopriva per caso, come si scopre che qualcuno conosce il greco.

Quando sposai sua figlia, mi concesse un esame di cui ignorai a lungo l’esistenza. Mi chiese, una domenica, se la strada per venire da loro mi fosse sembrata lunga. Risposi che non ci avevo fatto caso. Annuì, con quella sua gentilezza un po’ remota, e cambiò discorso. Soltanto anni dopo mia moglie mi rivelò che la risposta giusta, quella che non avrei mai potuto dare, era: «Undici platani e una farmacia.»

Faceva il ragioniere in una ditta di bottoni, e non credo che ci sia mestiere più adatto a chi voglia passare inosservato. Trentasei anni nello stesso ufficio, tre direttori, nessuna promozione. Una volta soltanto, che io sappia, si oppose a qualcosa. Il terzo direttore, uomo dinamico, gli aveva chiesto di arrotondare certe cifre per rendere il bilancio più leggibile. «Più leggibile da chi?» domandò mio suocero. Non alzò la voce. Pare, tuttavia, che il direttore ricordasse quell’obiezione ancora in tribunale, dove finì quattro anni dopo per ragioni affini.

In pensione, com’era prevedibile, intensificò. Teneva dei quaderni neri, di quelli con l’elastico, che riponeva nella credenza dietro i piatti buoni. Mia suocera li chiamava, senza malizia, «le tue formiche». Io li credevo pieni di spese. Mi capitò di dirglielo, a cena, con la leggerezza imperdonabile dei generi: «Allora, quanto abbiamo speso questo mese?» Sorrise. Disse che i conti non tornavano mai del tutto, e che per fortuna era così.

Morì in marzo, com’era vissuto, cioè senza disturbare: la mia bambina, che aveva sei anni e gli dormiva sulla spalla, fu l’ultima ad accorgersene e la prima a non spaventarsi. Toccò a me, che ero il meno coinvolto, o così si riteneva, svuotare la credenza. I quaderni erano ventidue. Ne aprii uno a caso e, in piedi, con il cappotto addosso, cominciai a leggere.

Non c’era una sola cifra di denaro. «12 aprile. La bimba ha detto “lucciola” correttamente. Quarta volta.» «3 giugno. Ada ha riso due volte prima di pranzo.» «9 settembre. Il genero ha fatto le scale a due a due. Buon segno.» E poi, a distanza di anni, con la stessa grafia minuta e imparziale: «Ada: nessuna risata. Giorno sessantunesimo.» Ricordai. Era l’inverno in cui mia suocera era stata male, e in cui noi, i giovani, ci dicevamo a vicenda che lui, poveretto, non si rendeva conto. «Giorno settantaquattro: una. Per colpa del gatto.» Quella riga era sottolineata.

Rimasi lì finché non fece buio. Pensavo a quante volte lo avevamo compatito, a tavola, per quel suo modo di restare ai margini delle conversazioni, come un ospite che non voglia approfittare. Non era ai margini. Era l’unico che stesse prestando attenzione.

Non ho ereditato il suo talento. Conto male, mi distraggo, perdo il filo al terzo platano. Ma l’altra sera mia figlia, che ormai ha quindici anni e con me parla per monosillabi, è tornata da scuola e, passando per la cucina, si è messa a canticchiare. Non ho detto niente. Ho aspettato che chiudesse la porta della sua stanza. Poi ho cercato un quaderno.`, [
            q('Il narratore all’inizio pensava che il suocero contasse…', ['perché era tirchio.', 'per dimenticare.', 'per fare colpo sugli altri.'], 'Non per avarizia, come sospettai a lungo'),
            q('Il paragone con chi conosce il greco sottolinea…', ['la discrezione del suocero.', 'la sua cultura classica.', 'la sua presunzione.'], 'Non ne faceva mostra.'),
            q('La domanda sulla strada era…', ['una prova che il genero non riconobbe come tale.', 'una semplice formula di cortesia.', 'un modo per criticare la zona.'], 'mi concesse un esame di cui ignorai a lungo l’esistenza'),
            q('Con «Più leggibile da chi?» il suocero…', ['rifiuta, con garbo, di falsificare i conti.', 'chiede un chiarimento tecnico.', 'accetta la proposta del direttore.'], 'gli aveva chiesto di arrotondare certe cifre'),
            q('Il direttore finì in tribunale «per ragioni affini», cioè…', ['per irregolarità nei conti.', 'per aver licenziato il suocero.', 'per una lite familiare.'], 'dove finì quattro anni dopo per ragioni affini'),
            q('La battuta del genero a cena era…', ['superficiale e indelicata.', 'affettuosa e ben accolta.', 'una provocazione voluta.'], 'con la leggerezza imperdonabile dei generi'),
            q('Nei quaderni il suocero annotava…', ['i piccoli segni di vita dei suoi cari.', 'le spese di casa.', 'i propri pensieri sulla morte.'], 'Non c’era una sola cifra di denaro.'),
            q('«Giorno sessantunesimo» si riferisce…', ['alla durata della tristezza della moglie.', 'ai giorni di pensione.', 'all’età della bambina.'], 'Ada: nessuna risata. Giorno sessantunesimo.'),
            q('La sottolineatura della riga sul gatto rivela…', ['la gioia di chi non sa dirla in altro modo.', 'l’antipatia per l’animale.', 'un errore di calcolo.'], 'Quella riga era sottolineata.'),
            q('Il narratore capisce infine che la famiglia…', ['aveva giudicato male il silenzio del suocero.', 'aveva fatto bene a compatirlo.', 'conosceva da sempre i quaderni.'], 'Era l’unico che stesse prestando attenzione.'),
            q('Il finale suggerisce che il narratore…', ['ha raccolto, a modo suo, l’eredità del suocero.', 'vuole controllare la figlia.', 'comincerà a scrivere un romanzo.'], 'Poi ho cercato un quaderno.'),
          ]),
          read(READ, 'La dittatura dell’autentico', `Non c’è trattoria, oggi, che non sia «autentica», né borgo, né maglione. L’aggettivo ha conosciuto una fortuna direttamente proporzionale alla scomparsa della cosa. Quando il nonno di mia moglie mangiava le castagne per sei mesi all’anno, a nessuno sarebbe venuto in mente di definirle autentiche: le chiamava, con un termine che preferisco non riportare, in tutt’altro modo.

Sia chiaro, non ho nulla contro il desiderio che si nasconde dietro la parola. In un mondo di copie, cercare l’originale è una reazione più che comprensibile. Quello che mi lascia perplesso è il meccanismo. Il turista chiede l’autentico; il luogo, che di turisti vive, glielo fornisce; per fornirglielo lo semplifica, lo ripulisce, lo recita. Nel paese di pescatori in cui passo le vacanze, le reti stese ad asciugare davanti al porto vengono bagnate ogni mattina, d’estate, da un impiegato del Comune. I pescatori, quelli veri, usano reti di nylon che non hanno alcun bisogno di asciugare, e le tengono in un capannone di lamiera di cui la guida, con delicatezza, consiglia di non fotografare l’esterno.

Si dirà che così almeno il paese sopravvive. È vero, e chi arriccia il naso, di solito, ha uno stipendio che arriva da altrove. Ma mi chiedo che cosa accada, a lungo andare, a chi è costretto a interpretare sé stesso otto ore al giorno. Una signora che fa la pasta fresca in vetrina, a beneficio dei passanti, mi ha confessato che a casa compra quella secca. «La sera», mi ha detto, «vorrei essere un po’ meno mia nonna.»

Forse dovremmo rassegnarci a un’idea meno fotogenica: l’autentico non si trova, si frequenta. Richiede tempo, noia, la seconda settimana di pioggia, il giorno in cui il barista smette di sorriderti perché ha capito che non te ne vai. È, insomma, l’esatto contrario di un’esperienza da prenotare. Ed è probabilmente per questo che non se ne vedrà mai la pubblicità.`, [
            q('Secondo l’autore, si parla tanto di autenticità perché…', ['sta sparendo.', 'è ovunque.', 'è facile da trovare.'], 'una fortuna direttamente proporzionale alla scomparsa della cosa'),
            q('L’esempio delle castagne è usato per…', ['ridicolizzare una nostalgia di maniera.', 'lodare la cucina povera.', 'criticare il nonno.'], 'a nessuno sarebbe venuto in mente di definirle autentiche'),
            q('Le reti bagnate dal Comune sono un esempio di…', ['messa in scena per i turisti.', 'rispetto delle tradizioni.', 'spreco d’acqua.'], 'vengono bagnate ogni mattina, d’estate, da un impiegato del Comune'),
            q('Con «chi arriccia il naso, di solito, ha uno stipendio che arriva da altrove» l’autore…', ['riconosce che è facile criticare quando non si dipende dal turismo.', 'accusa gli abitanti di avidità.', 'difende i turisti ricchi.'], 'chi arriccia il naso, di solito, ha uno stipendio che arriva da altrove'),
            q('La signora della pasta fresca esprime…', ['la stanchezza di recitare un ruolo.', 'l’orgoglio per la tradizione.', 'la preferenza per i cibi industriali.'], 'vorrei essere un po’ meno mia nonna'),
            q('Per l’autore, l’autentico…', ['si conquista restando a lungo, anche nella noia.', 'si può prenotare fuori stagione.', 'non esiste più.'], 'l’autentico non si trova, si frequenta'),
          ]),
        ],
      },
      language: {
        minutes: 55,
        tasks: [
          gaps('Wybierz właściwy czas i tryb czasownika.', 'Il direttore d’orchestra', `Si narra che il maestro {fosse|sia|era#si narra che + congiuntivo, przeszłość} così severo che gli orchestrali, {pur di|pur|affinché#byle tylko nie} non incontrarlo, facevano il giro del palazzo. Un giorno pretese che il primo violino {ripetesse|ripeta|ripeteva#pretese che + congiuntivo imperfetto} la stessa frase trenta volte. Questi, {giunto|giungere|giungesse#imiesłów: gdy doszedł} alla trentunesima, posò l’archetto e disse: «Maestro, se {avessi voluto|volessi|vorrei#warunek w przeszłości} fare l’operaio, {avrei accettato|accetterei|avessi accettato#skutek w przeszłości} il posto in fabbrica che mi {era stato offerto|sia stato offerto|fosse offerto#strona bierna, wcześniejsza przeszłość}.» Tutti temevano che il maestro {andasse|vada|andrebbe#temere che + congiuntivo imperfetto} su tutte le furie. Invece, dopo un silenzio che {parve|paresse|parrebbe#passato remoto} eterno, il vecchio scoppiò a ridere. Non risulta che, prima di allora, qualcuno lo {avesse mai visto|avrebbe mai visto|aveva mai visto#wcześniejsza przeszłość + congiuntivo} sorridere. Da quel giorno, {comunque andassero|comunque andavano|comunque vadano#comunque + congiuntivo} le prove, alla fine offriva il caffè a tutti.`),
          gaps('Wybierz właściwy spójnik lub wyrażenie.', 'La memoria dell’acqua', `{Per quanto|Per questo|Quanto a#jakkolwiek + congiuntivo} possa sembrare inesauribile, l’acqua dolce rappresenta appena il tre per cento di quella del pianeta. {Ciononostante|Pertanto|Vale a dire#mimo to} continuiamo a sprecarla. In Italia le reti ne perdono oltre il quaranta per cento, {ossia|bensì|semmai#czyli} quanto basterebbe a quaranta milioni di persone. Il problema non è {tanto|così|quanto#non è tanto… quanto} la scarsità, {quanto|come|così#non è tanto… quanto} la manutenzione. {Laddove|Finché|Affinché#tam, gdzie} si è investito, i risultati si vedono. {Qualora|Siccome|Sicché#w przypadku gdyby + congiuntivo} la siccità dovesse aggravarsi, le regioni sarebbero costrette a razionarla, {a meno che non|purché non|dato che non#chyba że} si intervenga subito. {A prescindere dalle|A causa dalle|In merito dalle#niezależnie od} responsabilità passate, occorre agire, {onde|pur|sicché#by (styl formalny) + bezokolicznik} evitare che il rubinetto diventi, {alla stregua di|a dispetto di|in luogo di#na równi z, niczym} una miniera, l’oggetto di una contesa.`),
          gaps('Wybierz słowo, które najlepiej pasuje do kontekstu.', 'Il critico gastronomico', `Il critico Oreste Bandini era {temuto|tenuto|teso} da tutti i cuochi della città. Le sue recensioni, sempre {pungenti|spinose|appuntite#o słowach: uszczypliwy}, potevano {decretare|decorare|decorrere} la fortuna o la rovina di un locale. Si vantava di non essersi mai {lasciato|lasciare|rilasciato} corrompere. Un giorno {si imbatté|si batté|si abbatté#natknąć się na: imbattersi in} per caso in una trattoria senza insegna. Gli {servirono|serbarono|serrarono} una minestra che gli {ricordò|si ricordò|rammentarono} l’infanzia. Commosso, chiese di {conoscere|sapere|riconoscere#poznać osobę: conoscere} la cuoca. Era la sua vecchia tata, che lui aveva {stroncato|strozzato|troncato#zjechać w recenzji: stroncare} vent’anni prima, {senza saperlo|senza saperla|senza sapersi}, in uno dei suoi primi articoli. Lei lo guardò e gli {porse|sporse|espose#podać: porgere} un altro piatto: «Mangia, che sei {sciupato|sciolto|scaduto#mizerny (o wyglądzie)}.»`),
          gaps('Wybierz formę, która zachowuje sens i styl formalny.', 'Comunicazione ai soci', `Gentili soci, {si comunica|vi dico|sappiate#styl urzędowy} che l’assemblea {avrà luogo|capiterà|succederà#styl urzędowy: odbędzie się} il giorno 12 marzo alle ore 18. {Coloro che|Chi|Colui che#ci, którzy + l. mnoga: coloro che} fossero impossibilitati a partecipare potranno {delegare|relegare|allegare} un altro socio, {previa|prima|precedente#po uprzednim: previa comunicazione} comunicazione alla segreteria. L’ordine del giorno {verte|versa|verso} sull’approvazione del bilancio, {il cui|del quale|che il#którego projekt} testo è disponibile in sede. Si {ricorda|ricordano|rimembra} inoltre che le quote {vanno|devono|stanno#andare + imiesłów: należy} versate entro {e non oltre|e non dopo|ma non oltre#utarty zwrot} il 31 gennaio. {In caso di|Nel caso|In caso che#in caso di + rzeczownik} mancato pagamento, il diritto di voto {verrà sospeso|verrà sospendere|avrà sospeso#strona bierna}. Ringraziando per la cortese {attenzione|attrazione|intenzione}, si porgono distinti saluti.`),
        ],
      },
      writing: {
        minutes: 90,
        tasks: [
          write('«La gentilezza è una forma di debolezza.» Discuti questa affermazione, prendendo posizione e portando argomenti ed esempi. Devi scrivere da 150 a 180 parole.', 150, '„Uprzejmość to forma słabości”. Rozważ tę tezę, zajmij stanowisko, podaj argumenty i przykłady. Od 150 do 180 słów.', [
            'Problem postawiony samodzielnie, a nie tylko powtórzona teza',
            'Argumenty ułożone według planu, z konkretnymi przykładami',
            'Poważnie potraktowany pogląd przeciwny',
            'Spójniki i styl na poziomie C1',
            'Wniosek, który wnosi coś nowego',
          ], `Chi sostiene che la gentilezza sia una debolezza confonde, a mio avviso, due comportamenti che dall’esterno si somigliano: cedere e scegliere.

È innegabile che esista una cortesia nata dalla paura. L’impiegato che sorride al capo che lo umilia non è gentile, è ricattato. Se a questo si riferisce l’aforisma, non posso che sottoscriverlo. Ma si tratta, appunto, di una contraffazione.

La gentilezza vera presuppone invece una certa forza, poiché consiste nel rinunciare a un vantaggio che si potrebbe prendere. Ricordo un’infermiera che, alla fine di un turno di dodici ore, si fermò a spiegare per la terza volta a mia madre come assumere le gocce. Avrebbe potuto alzare la voce: nessuno l’avrebbe biasimata. Che non l’abbia fatto non mi è parso, allora, un segno di fragilità.

Si obietterà che nel mondo del lavoro vince chi è aggressivo. Nel breve periodo, forse. Resta da vedere, tuttavia, chi sia disposto a seguirlo quando le cose si mettono male.

Direi, in definitiva, che la prepotenza è a portata di tutti; la gentilezza richiede allenamento.`),
          write('L’ospedale della tua città cerca volontari che parlino altre lingue per aiutare i pazienti stranieri. Scrivi una lettera formale di candidatura: presentati, spiega le tue motivazioni e proponi come organizzare il servizio. Devi scrivere da 100 a 120 parole.', 100, 'Szpital szuka wolontariuszy znających języki, by pomagać pacjentom z zagranicy. Napisz oficjalne zgłoszenie: przedstaw się, uzasadnij motywację i zaproponuj organizację. Od 100 do 120 słów.', [
            'Zwrot i zakończenie w stylu oficjalnym',
            'Prezentacja istotna dla tej funkcji',
            'Przekonująca motywacja',
            'Konkretna propozycja organizacyjna',
          ], `Egregio Direttore,

ho letto con vivo interesse l’avviso relativo alla ricerca di volontari plurilingui e desidero proporre la mia candidatura.

Sono di madrelingua polacca, ho una buona padronanza dell’italiano e, avendo lavorato per trent’anni allo sportello di una banca, sono abituata a trattare con persone in difficoltà nel rispetto della riservatezza.

La mia motivazione nasce da un’esperienza personale: ricoverata all’estero, ho sperimentato quanto possa spaventare non comprendere ciò che ci accade. Una parola nella propria lingua, in quei momenti, vale quanto una cura.

Mi permetto infine di suggerire un registro delle lingue disponibili, suddiviso per fasce orarie, affinché i reparti possano contattare rapidamente il volontario adatto.

Resto a disposizione per un colloquio e porgo distinti saluti.

Maria Nowak`),
        ],
      },
      speaking: {
        minutes: 15,
        tasks: [
          interview(['Oggi tutti hanno un’opinione su tutto. È un bene per la democrazia?', 'Ma chi stabilisce che cosa è un fatto e che cosa un’opinione?', 'Lei stessa ha mai cambiato idea su una questione importante? Che cosa l’ha convinta?', 'Non pensa che chi cambia idea venga considerato incoerente?'], [
            'Odpowiedzi rozwijają myśl, zamiast ją powtarzać',
            'Zarzuty dostają trafną odpowiedź',
            'Konkretny przykład z własnego życia',
            'Precyzyjne słownictwo i swobodny congiuntivo',
          ], `È un bene che tutti possano esprimerla; che tutti sentano il dovere di averla, un po’ meno. Mi pare che abbiamo perso il diritto di dire «non lo so», che pure è una delle frasi più oneste che esistano.

È la domanda da un milione. Io partirei da un criterio modesto: un fatto è ciò che resta vero anche se mi dà fastidio. Sull’altezza di una montagna possiamo misurare; sulla sua bellezza possiamo soltanto discutere. I guai cominciano quando si mette ai voti l’altezza.

Sì, sull’eutanasia. Ero contraria, con una sicurezza di cui oggi mi vergogno un po’. Poi ho accompagnato una cara amica negli ultimi mesi. Non è stato un argomento a convincermi, è stata una stanza. Non dico che tutti dovrebbero pensarla come me, dico che da allora diffido di chi parla di certe cose senza abbassare la voce.

Succede, purtroppo. Ma la coerenza a tutti i costi è la virtù dei cartelli stradali. A una persona chiederei piuttosto di essere leale, cioè di spiegare perché ha cambiato strada.`),
          talk('Che cosa resterà della nostra epoca tra cento anni? Esponi le tue riflessioni in modo organizzato, con esempi e una conclusione.', { seconds: 200 }, 'Co zostanie z naszej epoki za sto lat? Mów około czterech minut: uporządkowany wywód, przykłady, wniosek.', [
            'Wstęp, który ustawia problem i zapowiada plan',
            'Wyraźna struktura i przejścia',
            'Konkretne i nieoczywiste przykłady',
            'Bogate i precyzyjne słownictwo',
            'Wniosek odpowiadający na pytanie',
          ], `Quando ero bambina, a scuola ci fecero seppellire in giardino una scatola con dentro oggetti destinati ai posteri: una moneta, un giornale, un nastro magnetico. Qualche anno fa, durante dei lavori, l’hanno ritrovata. Il giornale si leggeva benissimo. Il nastro, invece, non lo sapeva più ascoltare nessuno. Partirei da qui per rispondere alla domanda, distinguendo tra ciò che crediamo di lasciare, ciò che lasceremo davvero, e ciò che forse meriterebbe di restare.

Crediamo di lasciare moltissimo. Non c’è mai stata un’epoca più documentata: fotografiamo il pranzo, registriamo i passi, conserviamo diecimila messaggi. Eppure temo che sia un’abbondanza fragile. Basta che un’azienda chiuda, o che un formato invecchi, perché di intere vite non rimanga nulla. Di mia nonna possiedo sette fotografie, e le conosco tutte a memoria. Di mia nipote ne ho quattromila, e non saprei descriverne una.

Che cosa lasceremo davvero, allora? Temo, molto più prosaicamente, la plastica. Gli archeologi del futuro ci riconosceranno da uno strato sottile e colorato, come noi riconosciamo i Romani dai cocci delle anfore. È un pensiero poco lusinghiero, ma forse salutare.

Vengo al terzo punto. Se potessi scegliere, vorrei che di noi restassero non gli oggetti, ma alcune conquiste che diamo per scontate, e che scontate non sono: che una ragazza possa studiare ciò che vuole, che un malato venga curato senza che gli si chieda il conto. Sono cose che non si possono seppellire in una scatola, perché durano soltanto finché qualcuno le usa.

Per concludere: tra cento anni resterà di noi quello che avremo avuto la pazienza di consegnare a mano, da una persona all’altra. Tutto il resto, ho paura, sarà un nastro che nessuno sa più ascoltare.`),
        ],
      },
    },
  },
  {
    id: 'it-c1-2',
    level: 'C1',
    parts: {
      listening: {
        minutes: 35,
        tasks: [
          hear('Wywiad. ' + LISTEN, `A: Con noi, questa sera, Adele Riva, architetta, che negli ultimi quindici anni non ha costruito nemmeno un edificio. E se ne vanta.
B: Me ne vanto con moderazione. Ho fatto un calcolo: in Italia ci sono circa dieci milioni di case vuote. Dieci milioni! E ogni anno continuiamo a coprire di cemento una superficie pari a quella di una media città. Mi è sembrato che, come categoria, avessimo già dato.
A: Però una casa vuota in un paese abbandonato non serve a chi cerca un alloggio a Milano.
B: È l’obiezione più seria, e la sento a ogni conferenza. Ha ragione: non si può prendere una famiglia di Milano e trapiantarla in un paese senza medico. Ma guardi che anche a Milano gli edifici vuoti si contano a migliaia: uffici, caserme, scuole. Il punto è che trasformarli costa pensiero, mentre demolirli e ricostruirli costa soltanto denaro. E il denaro, a differenza del pensiero, si può chiedere in prestito.
A: Mi faccia un esempio concreto.
B: Una caserma a Pavia. Tutti volevano abbatterla: mura spesse un metro, finestre minuscole, corridoi infiniti. Io ci sono andata a dormire.
A: A dormire?
B: Tre notti, con il sacco a pelo. È una mia mania: un edificio, di giorno, si comporta bene, come le persone a un colloquio di lavoro. Di notte dice la verità. Ho scoperto che quelle mura, d’estate, tenevano fuori il caldo meglio di qualsiasi impianto, e che i corridoi avevano un’acustica straordinaria. Oggi è un conservatorio con cinquanta alloggi per studenti. Non abbiamo spostato un solo muro portante.
A: Ha avuto anche insuccessi?
B: Altroché. A Rovigo ho convertito un macello in biblioteca. Bellissima, premiata, fotografata ovunque. Gli abitanti non ci mettono piede. Per loro è ancora il macello: ci avevano lavorato i padri, ne sentivano l’odore da bambini. Avevo ascoltato le mura e mi ero dimenticata di ascoltare le persone. È un errore che racconto sempre agli studenti, perché dalle fotografie non si vede.
A: Che cosa insegna, a questi studenti?
B: Il primo anno proibisco loro di disegnare. Li mando a misurare: un cortile, una scala, la panchina dove si siede la gente e quella dove non si siede nessuno. Protestano tutti. Poi, verso Natale, qualcuno torna e mi dice: «Professoressa, ho capito perché quella panchina è sempre vuota: guarda un muro.» Ecco, quello è diventato un architetto. Gli altri, per il momento, sanno usare molto bene il computer.
A: C’è un edificio che le piacerebbe costruire, nonostante tutto?
B: Una casa per me. Ma vivo da trent’anni in un appartamento in affitto con un bagno verde degli anni Sessanta, orribile. Ogni anno dico che lo cambierò. La verità è che mi ci sono affezionata. Vede, alla fine predico soltanto quello che non riesco a non fare.`, [
            q('Adele Riva non costruisce più perché ritiene che…', ['si sia già costruito troppo.', 'il mestiere non sia più redditizio.', 'le nuove costruzioni siano brutte.'], 'avessimo già dato'),
            q('Di fronte all’obiezione sulle case dei paesi abbandonati,…', ['ne riconosce il valore e sposta il discorso sulle città.', 'la considera assurda.', 'propone di trasferire le famiglie.'], 'È l’obiezione più seria'),
            q('Con «il denaro, a differenza del pensiero, si può chiedere in prestito» vuole dire che…', ['si demolisce per pigrizia intellettuale.', 'le banche finanziano solo le ristrutturazioni.', 'gli architetti sono mal pagati.'], 'trasformarli costa pensiero, mentre demolirli e ricostruirli costa soltanto denaro'),
            q('Adele dorme negli edifici per…', ['conoscerne le qualità nascoste.', 'risparmiare sull’albergo.', 'controllare che siano sicuri.'], 'Di notte dice la verità.'),
            q('Il paragone con il colloquio di lavoro suggerisce che, di giorno, un edificio…', ['mostra solo il suo lato migliore.', 'è pieno di gente.', 'è più luminoso.'], 'un edificio, di giorno, si comporta bene, come le persone a un colloquio di lavoro'),
            q('La biblioteca di Rovigo è un insuccesso perché…', ['gli abitanti la associano ancora al macello.', 'non ha ricevuto premi.', 'è troppo cara.'], 'Per loro è ancora il macello'),
            q('Di quell’errore Adele parla agli studenti perché…', ['non è visibile nelle immagini del progetto.', 'è costato molto.', 'è stato commesso da un collega.'], 'dalle fotografie non si vede'),
            q('L’esempio della panchina dimostra l’importanza…', ['dell’osservazione.', 'del disegno a mano.', 'dei materiali.'], 'ho capito perché quella panchina è sempre vuota: guarda un muro'),
            q('Parlando del suo bagno verde, l’architetta è…', ['autoironica.', 'imbarazzata.', 'amareggiata.'], 'alla fine predico soltanto quello che non riesco a non fare'),
          ]),
          hear(PRESENT, `Gentili ascoltatori, la rubrica di oggi è dedicata a un animale che nessuno ama e che tutti conoscono: il piccione. Lo chiamiamo topo con le ali, lo accusiamo di rovinare i monumenti, lo scacciamo dai tavolini. Eppure per tremila anni è stato considerato uno dei più preziosi collaboratori dell’uomo.
Genghis Khan se ne serviva per amministrare un impero. Nell’Ottocento un’importante agenzia di stampa, prima del telegrafo, trasmetteva i dati della Borsa per mezzo di quarantacinque piccioni. Durante la Prima guerra mondiale un piccione di nome Cher Ami, ferito gravemente, riuscì a recapitare un messaggio che salvò quasi duecento soldati; ricevette una medaglia, e oggi si trova, imbalsamato, in un museo di Washington.
Che cosa è successo, dunque? Semplicemente, abbiamo smesso di averne bisogno. I piccioni delle nostre piazze non sono animali selvatici: discendono da esemplari domestici, allevati per secoli e poi abbandonati. Restano vicino a noi perché siamo stati noi a insegnarglielo. In altre parole, non sono invasori. Sono ex dipendenti.
Quanto alla loro presunta stupidità, qualche dato. In un esperimento giapponese hanno imparato a distinguere un quadro di Monet da uno di Picasso, e se la cavavano anche con tele che non avevano mai visto. Riconoscono i volti umani, e ricordano a lungo chi li ha trattati male. Non dico che dobbiate cedere loro il vostro cornetto. Ma la prossima volta che ne scaccerete uno, tenete presente che lui, con ogni probabilità, si ricorderà di voi.`, [
            yes('In passato i piccioni erano considerati utili.', 'uno dei più preziosi collaboratori dell’uomo'),
            no('L’agenzia di stampa usava i piccioni dopo l’invenzione del telegrafo.', 'prima del telegrafo'),
            yes('Cher Ami ricevette un riconoscimento ufficiale.', 'ricevette una medaglia'),
            no('I piccioni delle città discendono da animali selvatici.', 'discendono da esemplari domestici'),
            yes('L’espressione «ex dipendenti» è ironica.', 'non sono invasori. Sono ex dipendenti.'),
            no('I piccioni dell’esperimento riconoscevano solo i quadri già visti.', 'se la cavavano anche con tele che non avevano mai visto'),
            yes('I piccioni sanno riconoscere le persone.', 'Riconoscono i volti umani'),
          ]),
        ],
      },
      reading: {
        minutes: 55,
        tasks: [
          read(READ, 'La signorina del sesto piano', `Nel palazzo di via Solferino la signorina Olga Brandt godeva di una fama immeritata, e lo sapeva. Si raccontava che fosse stata una spia. Come fosse nata la diceria, nessuno avrebbe saputo dirlo: forse dal cognome, forse dal cappotto con il collo rialzato, forse dal fatto che, unica fra ventidue condomini, non si lamentava mai del riscaldamento.

All’inizio aveva provato a smentire. Aveva insegnato stenografia per trentotto anni in un istituto commerciale, e lo aveva detto, con semplicità, alla portinaia. La portinaia aveva stretto gli occhi. «Stenografia», aveva ripetuto, assaporando la parola. «Una scrittura segreta, insomma.» Da quel giorno la signorina Brandt capì che la verità, quando arriva in ritardo, trova tutti i posti occupati.

Smise dunque di negare. Non che confermasse, sia ben chiaro: si limitò a sospendere le precisazioni. Se in ascensore qualcuno le chiedeva dove fosse stata quel pomeriggio, rispondeva «in giro», e guardava i numeri dei piani. Era andata dal calzolaio. Ma vedeva il ragionier Fumagalli deglutire, e doveva ammettere che la cosa le procurava un piacere di cui, a settantasei anni, non si credeva più capace. Per la prima volta in vita sua, qualcuno si domandava a che cosa stesse pensando.

I vantaggi, a dirla tutta, erano considerevoli. I bambini le portavano su la spesa per poter sbirciare nell’ingresso. Il geometra del terzo, che parcheggiava ovunque, davanti alla sua finestra non parcheggiava. La signora Colli, vedova e loquacissima, le aveva confidato in un solo inverno più segreti di quanti il palazzo ne avesse prodotti in un decennio, nella convinzione che a una professionista convenisse dirli prima che li scoprisse da sé.

Le cose si complicarono in aprile, quando al quarto piano sparì una collana. Nessuno accusò nessuno; semplicemente, una dopo l’altra, sei persone salirono al sesto piano. Volevano che indagasse. La signorina Brandt li ascoltò in piedi, sulla soglia, con il cuore che le batteva in modo sconveniente. Avrebbe potuto dire: sono un’insegnante. Avrebbe potuto dirlo in stenografia, in diciotto secondi. Disse invece: «Lasciatemi un paio di giorni.»

Non fece nulla di straordinario. Fece ciò che aveva fatto per trentotto anni in fondo a un’aula, mentre dettava: osservò chi non alzava la testa. La ragazza del quarto, diciassette anni, la nipote della derubata, la salutava ormai da una settimana con eccessiva puntualità. La signorina Brandt la invitò a prendere il tè. Parlò del tempo, dei gerani, di una sua allieva del 1974 che aveva venduto l’orologio del padre per pagare un viaggio, e che poi non era partita. «E com’è finita?» chiese la ragazza. «L’ha riportato», disse la signorina Brandt, «e nessuno ha mai saputo niente. Tranne me.» Bevvero il tè. Era una storia inventata da cima a fondo.

Il giovedì la collana riapparve dietro un cuscino. Il palazzo ne parlò per mesi. Qualcuno propose una targa. Lei fece un gesto vago, che fu interpretato come modestia o come segreto di Stato, secondo i temperamenti.

La sera, però, seduta in cucina, la signorina Brandt aprì il cassetto dei documenti e ne tirò fuori la vecchia tessera dell’istituto commerciale. La guardò a lungo. Le venne in mente che, in trentotto anni, a nessuno era mai importato sapere se fosse brava. Lo era stata, e molto: aveva sempre capito, prima degli altri, chi stava per andare male e chi aveva pianto. Soltanto che allora lo chiamavano, quando lo chiamavano in qualche modo, «esperienza con i ragazzi».

Rimise la tessera nel cassetto, sotto le ricevute. Poi si alzò il collo del cappotto, benché fosse in casa, e andò alla finestra a vedere chi rientrava.`, [
            q('La diceria sulla signorina Brandt era nata…', ['da indizi insignificanti.', 'da un documento ritrovato.', 'da una sua confessione.'], 'forse dal cognome, forse dal cappotto con il collo rialzato'),
            q('Il particolare del riscaldamento è riferito in tono…', ['umoristico.', 'accusatorio.', 'malinconico.'], 'unica fra ventidue condomini, non si lamentava mai del riscaldamento'),
            q('«La verità, quando arriva in ritardo, trova tutti i posti occupati» significa che…', ['una volta diffusa una credenza, è inutile smentirla.', 'bisogna essere puntuali.', 'nel palazzo non c’era posto per lei.'], 'trova tutti i posti occupati'),
            q('Smettendo di negare, la signorina prova soprattutto…', ['il piacere di suscitare interesse.', 'il timore di essere scoperta.', 'il rimorso di mentire.'], 'qualcuno si domandava a che cosa stesse pensando'),
            q('La signora Colli le racconta i segreti perché…', ['crede che li scoprirebbe comunque.', 'cerca un’amica.', 'vuole metterla alla prova.'], 'a una professionista convenisse dirli prima che li scoprisse da sé'),
            q('Quando i vicini le chiedono di indagare, la signorina…', ['è emozionata e tentata.', 'è offesa.', 'è annoiata.'], 'con il cuore che le batteva in modo sconveniente'),
            q('Per risolvere il caso si serve…', ['della sua esperienza di insegnante.', 'di tecniche da spia.', 'dell’aiuto della portinaia.'], 'osservò chi non alzava la testa'),
            q('La storia dell’allieva del 1974 serve a…', ['suggerire alla ragazza una via d’uscita.', 'passare il tempo.', 'vantarsi del passato.'], 'L’ha riportato'),
            q('Guardando la vecchia tessera, la signorina riflette…', ['sul fatto che il suo talento non era mai stato riconosciuto.', 'sui suoi errori.', 'sulla pensione troppo bassa.'], 'a nessuno era mai importato sapere se fosse brava'),
            q('Nel finale, alzandosi il collo del cappotto, la protagonista…', ['accetta con gusto il personaggio che le è stato attribuito.', 'si prepara a uscire.', 'mostra di essere malata.'], 'benché fosse in casa'),
          ]),
          read(READ, 'Il diritto di non piacere', `Un mio amico, chirurgo di fama, mi ha confessato di aver letto, tra le valutazioni che i pazienti lasciano in rete, la seguente: «Mi ha salvato la vita, però è un po’ freddo. Tre stelle.» Ne ha riso per una settimana. La settimana successiva si è sorpreso a sorridere, in ambulatorio, un secondo più del necessario.

Che cosa è accaduto in quel secondo? Niente di grave, all’apparenza. Un medico più cordiale è, in linea di principio, un bene. Ma si moltiplichi quel secondo per tutti i professori che esitano davanti a un’insufficienza, per i giornalisti che controllano quante persone hanno letto fino in fondo, per i sindaci che sondano prima di pensare, e si avrà un’idea della trasformazione in corso. Il giudizio degli altri, che un tempo arrivava ogni tanto e per lo più alle spalle, è diventato una temperatura che misuriamo di continuo.

Conosco la replica: chi è valutato lavora meglio. In parte è vero, e chiunque abbia avuto a che fare con certi uffici, vent’anni fa, non rimpiange l’epoca dell’impunità. C’è però una differenza sostanziale tra rispondere del proprio operato e dover piacere. Al ponte non chiediamo di essere simpatico. Gli chiediamo di reggere.

Il guaio è che le due cose, a forza di essere espresse con lo stesso numero di stelle, hanno finito per confondersi. E a rimetterci sono proprio i mestieri in cui, se fatti bene, si deve talvolta deludere: chi insegna, chi cura, chi giudica, chi educa. Una maestra che non venga detestata almeno un pomeriggio all’anno ha probabilmente rinunciato a qualcosa.

Il mio amico chirurgo ha trovato una soluzione. Ha chiesto alla nipote di togliergli dal telefono ogni notifica, e ha ricominciato a non sorridere quando non ne ha voglia. L’ultima recensione, che la nipote gli ha letto di nascosto, dice: «Burbero. Ci tornerei domani.» Cinque stelle.`, [
            q('La recensione da tre stelle è citata per la sua…', ['assurdità.', 'gentilezza.', 'precisione.'], 'Mi ha salvato la vita, però è un po’ freddo. Tre stelle.'),
            q('Il «secondo più del necessario» mostra che il chirurgo…', ['si è lasciato condizionare.', 'è diventato più felice.', 'ha perso concentrazione.'], 'si è sorpreso a sorridere, in ambulatorio, un secondo più del necessario'),
            q('Riguardo al passato, l’autore…', ['non lo idealizza.', 'lo rimpiange.', 'lo ignora.'], 'non rimpiange l’epoca dell’impunità'),
            q('L’immagine del ponte serve a distinguere tra…', ['competenza e simpatia.', 'arte e tecnica.', 'pubblico e privato.'], 'Al ponte non chiediamo di essere simpatico. Gli chiediamo di reggere.'),
            q('Secondo l’autore, una maestra mai detestata…', ['probabilmente non esige abbastanza.', 'è la maestra ideale.', 'è troppo severa.'], 'ha probabilmente rinunciato a qualcosa'),
            q('L’ultima recensione conferma che…', ['si può essere apprezzati senza cercare di piacere.', 'il chirurgo è diventato cordiale.', 'le recensioni sono inutili.'], 'Burbero. Ci tornerei domani.'),
          ]),
        ],
      },
      language: {
        minutes: 55,
        tasks: [
          gaps('Wybierz właściwy czas i tryb czasownika.', 'Il ladro gentiluomo', `Nel 1911, a quanto pare, un imbianchino uscì dal museo con un quadro sotto il camice, come se {fosse|sia|era#come se + congiuntivo imperfetto} la cosa più naturale del mondo. {Avendo lavorato|Lavorato|Avere lavorato#gerundio passato: ponieważ pracował} lì, conosceva ogni porta. Nessuno {se ne accorse|se n’accorgesse|se ne accorgerebbe#passato remoto} fino al giorno dopo: si pensò che la tela {fosse stata portata|sia portata|era portata#strona bierna, wcześniejsza przeszłość + congiuntivo} dal fotografo. Gli investigatori lo interrogarono senza che {nascesse|nasca|nasceva#senza che + congiuntivo imperfetto} alcun sospetto. Se quell’uomo {non avesse tentato|non tenterebbe|non tenti#warunek w przeszłości} di vendere il quadro, probabilmente non lo {si sarebbe mai trovato|si troverebbe mai|si fosse mai trovato#skutek w przeszłości}. Al processo sostenne di averlo fatto affinché l’opera {tornasse|torni|tornerebbe#affinché + congiuntivo imperfetto} in patria. Che {dicesse|diceva|direbbe#che dicesse … o meno: congiuntivo} la verità o meno, i giudici furono clementi. Oggi non c’è visitatore che non {conosca|conosce|conoscesse#non c’è… che non + congiuntivo presente} quel sorriso, reso celebre, {si direbbe|si dicesse|si dica#rzekłbyś: condizionale}, proprio dalla sua assenza. Chi mai {avrebbe immaginato|avesse immaginato|immaginasse#pytanie retoryczne o przeszłość} un simile esito?`),
          gaps('Wybierz właściwy spójnik lub wyrażenie.', 'Elogio della lentezza', `{Lungi dall’|Lungo l’|Oltre l’#dalece nie; bynajmniej nie} essere un vizio, la lentezza può rivelarsi una strategia. {Beninteso|Benché|Malinteso#rzecz jasna}, nessuno vorrebbe un’ambulanza lenta. {Sennonché|Perciò|Quand’anche#tyle że, jednakże}, abbiamo esteso l’urgenza a tutto, {persino|affatto|appena#nawet} al riposo. {Man mano che|Prima che|A meno che#w miarę jak} i mezzi diventano più rapidi, il tempo libero, {anziché|affinché|purché#zamiast + bezokolicznik} aumentare, si riduce. {Se è vero che|Affinché|Senza che#o ile prawdą jest, że} rispondiamo in un minuto, {è altrettanto vero|è poco vero|non è vero#to równie prawdziwe} che ci pensiamo sempre meno. {Quand’anche|Sicché|Dacché#nawet gdyby + congiuntivo} volessimo rallentare, l’ambiente ce lo impedirebbe, {tant’è che|a meno che|per quanto#do tego stopnia, że} chi risponde dopo un giorno si scusa. {Fermo restando|Malgrado tutto|Stando a#z zastrzeżeniem, przy zachowaniu} il rispetto delle scadenze, basterebbe {quantomeno|quantunque|quant’altro#przynajmniej} distinguere ciò che è urgente da ciò che fa soltanto rumore.`),
          gaps('Wybierz słowo, które najlepiej pasuje do kontekstu.', 'L’asta', `Quando il banditore {batté|abbatté|combatté#na aukcji: battere all’asta} il martelletto, in sala {calò|crollò|cascò#zapadła cisza: calare} il silenzio. Il violino era stato {aggiudicato|giudicato|pregiudicato#na aukcji: przyznany} a un acquirente {anonimo|ignorante|omonimo} per una cifra {esorbitante|esuberante|esilarante}. Gli esperti, {interpellati|intercalati|interposti} dai giornalisti, si dissero {sbalorditi|sbiaditi|sbadati}. Qualcuno {avanzò|avvenne|avviò#wysunąć hipotezę: avanzare} l’ipotesi che si trattasse di un falso, ma le analisi {fugarono|fuggirono|fumarono#rozwiać wątpliwości: fugare} ogni dubbio. Il proprietario precedente, un modesto calzolaio, lo aveva {ereditato|meritato|editato} da uno zio e lo usava per {tenere aperta|tenere aperto|tenere aperti#la porta} la porta della bottega. «Suonava male», {si giustificò|si giudicò|si giustiziò}, «c’era sempre {corrente|corsa|correttezza#przeciąg}.»`),
          gaps('Wybierz formę, która zachowuje sens i styl formalny.', 'Verbale di una riunione', `Il giorno 4 ottobre, alle ore 17, {si è riunito|si è unito|ha riunito#zebrać się: riunirsi} il Consiglio di istituto. {Constatata|Constatato|Contattata#la presenza: r. żeński; imiesłów: po stwierdzeniu} la presenza del numero legale, il presidente {dichiara aperta|dichiara aperto|dichiara di aprire#la seduta: r. żeński} la seduta. La professoressa Galli {illustra|illumina|lustra} il progetto, {volto a|girato a|svolto a#mający na celu: volto a} favorire l’inclusione. Alcuni genitori {sollevano|sollecitano|alzano#sollevare perplessità: zgłosić} perplessità {in ordine ai|in ordine di|per ordine dei#w kwestii: in ordine a} costi. Il preside {fa presente|fa presentare|fa presenza#zwrócić uwagę, że} che la spesa {è a carico della|è in carica alla|è di carico alla#obciąża} Regione. Non {essendovi|avendovi|essendosi#nie ma więcej głosów: non essendovi} altri interventi, si {procede|precede|procura} alla votazione. Il progetto {viene approvato|viene approvare|ha approvato#strona bierna} all’unanimità. La seduta {è tolta|è spenta|è smessa#utarty zwrot} alle ore 18.40.`),
        ],
      },
      writing: {
        minutes: 90,
        tasks: [
          write('Viviamo in una società che invecchia. È soltanto un problema o anche una risorsa? Esponi le tue riflessioni in un articolo per una rivista culturale. Devi scrivere da 150 a 180 parole.', 150, 'Społeczeństwo się starzeje: tylko problem czy też zasób? Napisz artykuł do czasopisma kulturalnego. Od 150 do 180 słów.', [
            'Tytuł i wstęp zachęcający do lektury',
            'Problem postawiony samodzielnie i widoczny plan',
            'Konkretne i trafne przykłady',
            'Poważnie potraktowany pogląd przeciwny',
            'Wniosek, który wnosi coś nowego',
          ], `Il tempo degli altri

Ogni volta che si parla di vecchiaia compare un grafico. La linea sale, il relatore si acciglia, e in sala ciascuno fa il conto della propria pensione. Non nego che i numeri siano preoccupanti: tra vent’anni, in Italia, vi sarà un lavoratore per ogni pensionato, e nessuna retorica basterà a pagare le cure.

Mi domando, tuttavia, se il grafico non racconti soltanto metà della storia. Nel mio palazzo le chiavi di scorta di undici appartamenti sono in mano alla signora Zofia, ottantaquattro anni. Accoglie i pacchi, i bambini, gli idraulici. Se dovessimo retribuirla, il condominio fallirebbe. Eppure, nelle statistiche, figura alla voce «inattivi».

Non si tratta di idealizzare. Esistono solitudini feroci, e un corpo che cede non è mai una risorsa. Ma proprio per questo occorrerebbe smettere di pensare agli anziani come a un blocco: tra un sessantacinquenne che corre la maratona e una novantenne che non esce di casa passa una vita intera.

Forse la vera domanda non è quanto ci costeranno i vecchi, bensì che cosa abbiamo intenzione di fare, tutti, di vent’anni in più.`),
          write('Il direttore di un museo ha deciso di vietare le fotografie nelle sale. Scrivi una lettera formale al direttore per sostenere o contestare la decisione, motivando la tua posizione e formulando una proposta. Devi scrivere da 100 a 120 parole.', 100, 'Dyrektor muzeum zakazał fotografowania w salach. Napisz oficjalny list popierający lub kwestionujący tę decyzję, z uzasadnieniem i propozycją. Od 100 do 120 słów.', [
            'Zwrot i zakończenie w stylu oficjalnym',
            'Stanowisko jasne od początku',
            'Co najmniej dwa argumenty',
            'Konkretna propozycja w uprzejmym tonie',
          ], `Egregio Direttore,

ho appreso della Sua decisione di vietare le fotografie nelle sale e desidero esprimerLe il mio sostegno, pur con una riserva.

Come visitatrice abituale, ho constatato quanto sia ormai difficile sostare davanti a un’opera senza intralciare chi la inquadra. Il divieto restituisce ai visitatori ciò per cui sono venuti: il tempo di guardare.

Temo, tuttavia, che una proibizione assoluta venga percepita come punitiva, specialmente dai più giovani, per i quali fotografare è anche un modo di prendere appunti.

Mi permetto pertanto di suggerire una soluzione intermedia: un pomeriggio alla settimana in cui le fotografie siano consentite, senza flash, e la pubblicazione gratuita sul sito di immagini di qualità.

RingraziandoLa per l’attenzione, Le porgo i miei più cordiali saluti.

Maria Nowak`),
        ],
      },
      speaking: {
        minutes: 15,
        tasks: [
          interview(['Si dice che viaggiare apra la mente. È sempre vero?', 'Eppure oggi si viaggia più che mai, e l’intolleranza non è diminuita. Come lo spiega?', 'Se dovesse scegliere tra conoscere bene un solo Paese o poco di cinquanta, che cosa sceglierebbe?', 'Non c’è il rischio di sentirsi stranieri dappertutto, anche a casa propria?'], [
            'Odpowiedzi rozwijają myśl, zamiast ją powtarzać',
            'Zarzuty dostają trafną odpowiedź',
            'Konkretny przykład z własnego życia',
            'Precyzyjne słownictwo i swobodny congiuntivo',
          ], `Dipende da quanto era aperta alla partenza. Ho conosciuto persone che hanno fatto il giro del mondo e ne hanno riportato soltanto la conferma di quello che già pensavano. Viaggiare offre l’occasione, non la garanzia.

Perché ci si sposta molto e ci si espone poco. Se dormo in un albergo identico al mio salotto e parlo solo con chi mi serve la colazione, ho cambiato clima, non prospettiva. L’incontro richiede un minimo di disagio, e il disagio è proprio ciò che le agenzie promettono di eliminare.

Uno solo, senza esitazioni. L’Italia, nel mio caso. Dopo sei anni di studio ho appena cominciato a capire quando un «vediamo» significa di no. Quarantanove Paesi in più non mi avrebbero insegnato altrettanto sul malinteso, che è poi il vero argomento di ogni viaggio.

Il rischio c’è, e non lo sottovaluterei. Mi è capitato di tornare a Poznań e di trovare tutti troppo puntuali. Ma credo che sia un prezzo equo: chi si sente un po’ straniero ovunque, di solito, è più gentile con gli stranieri.`),
          talk('«Sbagliare è umano.» Che posto ha l’errore nella nostra società? Esponi le tue riflessioni in modo organizzato, con esempi e una conclusione.', { seconds: 200 }, '„Błądzić jest rzeczą ludzką”. Jakie miejsce ma błąd w naszym społeczeństwie? Mów około czterech minut: uporządkowany wywód, przykłady, wniosek.', [
            'Wstęp, który ustawia problem i zapowiada plan',
            'Wyraźna struktura i przejścia',
            'Konkretne i nieoczywiste przykłady',
            'Bogate i precyzyjne słownictwo',
            'Wniosek odpowiadający na pytanie',
          ], `Il proverbio latino, come spesso succede, noi lo citiamo a metà. La versione completa aggiunge che perseverare è diabolico. Vorrei soffermarmi proprio su questa seconda parte, perché mi sembra che la nostra società abbia con l’errore un rapporto contraddittorio: lo celebra a parole e lo punisce nei fatti. Parlerò prima di questa contraddizione, poi di chi con l’errore ha saputo fare pace, e infine di quello che potremmo imparare.

La contraddizione è sotto gli occhi di tutti. Le librerie traboccano di manuali che lodano il fallimento, purché, naturalmente, sia seguito da un successo clamoroso. L’imprenditore può raccontare con orgoglio le sue tre bancarotte dal palco di una conferenza. Provi a farlo la cassiera a cui mancano venti euro. L’errore, insomma, è un lusso: lo si perdona a chi può permetterselo.

Eppure esistono ambienti in cui lo si tratta diversamente. Penso all’aviazione civile. Quando un pilota commette uno sbaglio, può segnalarlo senza essere punito, e la segnalazione viene diffusa a tutti gli altri. Il risultato è che volare è diventato più sicuro che attraversare la strada. Negli ospedali si sta cercando di fare altrettanto, con maggiore fatica, perché ammettere un errore davanti a un paziente richiede un coraggio che nessun manuale insegna.

Che cosa se ne può ricavare? Che la domanda decisiva non è «di chi è la colpa?», ma «come è stato possibile?». La prima chiude il discorso, la seconda lo apre. Certo, non bisogna confondere l’errore con la negligenza: chi guida ubriaco non ha sbagliato, ha scelto. Ma per tutto il resto un po’ di curiosità sarebbe più utile dell’indignazione.

Concludo con un ricordo di scuola. La mia insegnante di matematica correggeva con la matita verde, e accanto agli sbagli più interessanti scriveva: «Bello, questo.» Non ho mai capito la matematica, ma da lei ho imparato a non strappare i fogli.`),
        ],
      },
    },
  },
];
