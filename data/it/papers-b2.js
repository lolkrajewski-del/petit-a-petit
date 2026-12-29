// Italian practice exams, B2: two papers.
import { q, hear, read, gaps, write, interview, talk } from '../exam-kit.js';

const LISTEN = 'Najpierw przeczytaj pytania, potem posłuchaj dwa razy.';
const READ = 'Przeczytaj, a potem odpowiedz na pytania.';
const FILL = 'Uzupełnij tekst: wybierz właściwe słowo.';
const PRESENT = 'Czy ta informacja jest w tekście? Wybierz „Sì” lub „No”.';
const yes = (statement, at) => q(statement, ['Sì', 'No'], at);
const no = (statement, at) => q(statement, ['No', 'Sì'], at);

export const B2 = [
  {
    id: 'it-b2-1',
    level: 'B2',
    parts: {
      listening: {
        minutes: 30,
        tasks: [
          hear('Wywiad. ' + LISTEN, `A: Professoressa Marini, lei insegna restauro a Firenze e ha appena pubblicato un libro dal titolo curioso: «Elogio della crepa». Che cos’hanno di bello le crepe?
B: Raccontano. Quando un oggetto si rompe, comincia ad avere una storia che è soltanto sua. In Giappone esiste una tecnica antica che consiste nel riparare la ceramica con l’oro: la ferita non si nasconde, si mette in evidenza. Noi, in Europa, abbiamo fatto il contrario per secoli. Il restauratore bravo era quello di cui non ci si accorgeva.
A: E oggi non è più così?
B: Oggi la regola è un’altra: da lontano l’opera deve sembrare intera, da vicino si deve poter distinguere ciò che è originale da ciò che è stato aggiunto. È una questione di onestà. Se io completo il volto di una Madonna e non lo dico, sto mentendo a chi la guarda.
A: Nel libro racconta un episodio che l’ha segnata.
B: Sì, ero agli inizi. Mi avevano affidato una statua di legno, piuttosto modesta, di una chiesa di campagna. Il piede destro era consumatissimo. Io, tutta orgogliosa, l’avevo ricostruito perfettamente. Quando l’ho riportata, le donne del paese si sono messe a piangere. Non di gioia! Quel piede l’avevano consumato loro, le loro madri e le loro nonne, a forza di toccarlo prima di un parto o di un viaggio. Avevo cancellato trecento anni in tre settimane.
A: E che cosa ha fatto?
B: L’ho rifatto com’era, per quanto possibile. Ma non era più la stessa cosa, e lo sapevamo tutti. Da allora, prima di toccare un oggetto, chiedo sempre a chi lo usa che cosa vede.
A: Che cosa pensa delle opere restaurate con l’aiuto dell’intelligenza artificiale?
B: Come strumento di analisi è straordinario: ci fa vedere sotto la pittura cose che non avremmo mai immaginato. Mi preoccupa invece l’idea che possa decidere al posto nostro come doveva essere la parte mancante. Un vuoto è un’informazione. Riempirlo per forza significa non sopportare di non sapere.`, [
            q('Per la professoressa, una crepa è interessante perché…', ['rende l’oggetto unico.', 'ne abbassa il prezzo.', 'si può nascondere facilmente.'], 'comincia ad avere una storia che è soltanto sua'),
            q('In passato, in Europa, un buon restauro doveva…', ['essere invisibile.', 'usare l’oro.', 'essere fatto in Giappone.'], 'Il restauratore bravo era quello di cui non ci si accorgeva.'),
            q('Oggi, guardando un’opera da vicino, si deve…', ['riconoscere le parti aggiunte.', 'credere che sia intatta.', 'leggere il nome del restauratore.'], 'si deve poter distinguere ciò che è originale da ciò che è stato aggiunto'),
            q('Le donne del paese hanno pianto perché…', ['il restauro aveva eliminato un segno a cui tenevano.', 'la statua era bellissima.', 'la statua era stata rubata.'], 'Quel piede l’avevano consumato loro'),
            q('Da questo episodio la professoressa ha imparato a…', ['ascoltare chi usa gli oggetti.', 'lavorare più in fretta.', 'rifiutare i lavori modesti.'], 'chiedo sempre a chi lo usa che cosa vede'),
            q('Riguardo all’intelligenza artificiale, è…', ['favorevole all’analisi, contraria alle ricostruzioni automatiche.', 'del tutto contraria.', 'entusiasta senza riserve.'], 'Mi preoccupa invece l’idea che possa decidere al posto nostro'),
            q('«Un vuoto è un’informazione» significa che…', ['anche ciò che manca va rispettato.', 'bisogna riempire ogni parte mancante.', 'i dati non bastano mai.'], 'Riempirlo per forza significa non sopportare di non sapere.'),
          ]),
          hear(PRESENT, `Buonasera e benvenuti. Il tema di questa sera è uno di quelli di cui tutti si lamentano e che nessuno affronta: l’attesa. Secondo alcune stime, un italiano passa in media quattrocento ore all’anno in fila o in attesa. Alla posta, dal medico, al telefono. Eppure, se guardiamo i dati, le code sono più brevi rispetto a trent’anni fa. Perché allora ci sembrano più lunghe?
Una prima risposta viene da un famoso aeroporto americano. I passeggeri protestavano perché aspettavano troppo i bagagli. La direzione aumentò il personale, e l’attesa scese a otto minuti; le proteste, però, continuarono. Allora qualcuno ebbe un’idea: spostò gli arrivi più lontano dal nastro dei bagagli. I passeggeri camminavano sei minuti e ne aspettavano due. Le proteste cessarono quasi del tutto. Il tempo vuoto pesa più del tempo occupato.
La seconda risposta riguarda la giustizia. Accettiamo di aspettare anche a lungo, purché le regole siano uguali per tutti. Una sola persona che passa davanti agli altri rovina l’umore di trenta. È per questo che molti uffici hanno introdotto il biglietto con il numero: non accorcia la fila, ma elimina il sospetto.
La terza, infine, è l’informazione. «Il treno è in ritardo» ci irrita. «Il treno arriverà tra venti minuti a causa di un guasto» ci permette di andare a prendere un caffè. Sapere quanto manca restituisce a chi aspetta un po’ di controllo.
Mi permetto di concludere con una provocazione. Quando i miei studenti si annoiano per tre minuti, tirano fuori il telefono. Io, alla loro età, in quei tre minuti osservavo la gente, e credo di essere diventato psicologo così. Forse non dovremmo soltanto accorciare le attese, ma imparare di nuovo ad abitarle.`, [
            no('Oggi le code sono più lunghe rispetto a trent’anni fa.', 'le code sono più brevi rispetto a trent’anni fa'),
            yes('All’aeroporto, ridurre l’attesa a otto minuti non bastò.', 'le proteste, però, continuarono'),
            yes('Le proteste diminuirono quando i passeggeri dovettero camminare di più.', 'I passeggeri camminavano sei minuti e ne aspettavano due.'),
            no('Il biglietto con il numero rende la fila più corta.', 'non accorcia la fila, ma elimina il sospetto'),
            yes('Si sopporta meglio l’attesa se se ne conosce la durata.', 'Sapere quanto manca restituisce a chi aspetta un po’ di controllo.'),
            yes('L’oratore è uno psicologo.', 'credo di essere diventato psicologo così'),
            no('L’oratore consiglia di usare il telefono durante le attese.', 'imparare di nuovo ad abitarle'),
          ]),
          hear('Krótkie wiadomości radiowe. ' + LISTEN, `A: Prima notizia. Il Consiglio comunale di Genova ha approvato ieri sera, con un solo voto di scarto, il progetto per la nuova passeggiata a mare. I lavori dovrebbero iniziare in autunno, ma le associazioni ambientaliste hanno già annunciato un ricorso: temono che il cantiere danneggi l’ultima spiaggia naturale della zona.
B: Seconda notizia. Cresce il numero di italiani che scelgono di fare un anno di pausa tra la scuola e l’università. Secondo una ricerca, chi parte si laurea in media con sei mesi di anticipo rispetto agli altri. Gli esperti invitano però alla prudenza: spesso si tratta di ragazzi con famiglie benestanti alle spalle.
C: Terza notizia. È stato ritrovato sano e salvo l’escursionista di quarant’anni disperso da martedì sulle montagne del Cadore. A salvarlo è stato il fischio imparato da bambino da suo nonno, pastore: i soccorritori lo hanno sentito a più di un chilometro di distanza. Le sue condizioni sono buone. Ha chiesto subito un piatto di polenta.`, [
            q('Il progetto della passeggiata a mare è stato approvato…', ['di stretta misura.', 'all’unanimità.', 'dopo un ricorso.'], 'con un solo voto di scarto'),
            q('Gli ambientalisti sono preoccupati per…', ['una spiaggia.', 'il costo dei lavori.', 'il traffico.'], 'temono che il cantiere danneggi l’ultima spiaggia naturale della zona'),
            q('Chi fa un anno di pausa, in media,…', ['finisce prima gli studi.', 'non si iscrive all’università.', 'si laurea più tardi.'], 'si laurea in media con sei mesi di anticipo'),
            q('Gli esperti fanno notare che il risultato può dipendere…', ['dalla situazione economica della famiglia.', 'dalla facoltà scelta.', 'dal Paese visitato.'], 'spesso si tratta di ragazzi con famiglie benestanti alle spalle'),
            q('L’escursionista è stato trovato grazie…', ['a un fischio.', 'al telefono.', 'a un cane.'], 'A salvarlo è stato il fischio imparato da bambino'),
          ]),
        ],
      },
      reading: {
        minutes: 45,
        tasks: [
          read(READ, 'Quando il paese compra il cinema', `Il cinema Aurora di Montefalcone, seicento posti e un soffitto dipinto nel 1932, doveva diventare un garage. Il proprietario, stanco di pagare le tasse per una sala chiusa da nove anni, aveva già firmato un accordo preliminare con un costruttore. Mancava soltanto il permesso del Comune, che nessuno dubitava sarebbe arrivato.

È stata una parrucchiera, Donatella Russo, a guastare la festa. Nel suo negozio passano duecento persone alla settimana. «Mentre tagliavo i capelli chiedevo a tutti: qual è il primo film che hai visto all’Aurora? Dopo un mese avevo un quaderno pieno. C’era chi si era fidanzato in ultima fila, chi ci aveva dormito durante l’alluvione.» Ha portato il quaderno al sindaco. Il permesso non è arrivato.

Comprare la sala, però, era un altro discorso: ci volevano trecentoventimila euro. Il paese ha scelto una strada insolita. Invece di chiedere una donazione, ha venduto le poltrone. Con duecentocinquanta euro si diventava proprietari, per sempre, di un posto numerato, con il proprio nome sullo schienale. In quattro mesi ne sono state vendute cinquecentodieci, alcune a emigrati in Argentina che sanno benissimo che non vi si siederanno mai. Il resto lo ha messo una fondazione.

L’Aurora ha riaperto a novembre, e i problemi, come spesso accade, sono cominciati il giorno dopo la festa. Una cosa è salvare un cinema, un’altra è riempirlo un martedì di febbraio. I volontari litigano sulla programmazione: i più anziani vorrebbero i classici, i giovani le prime visioni. Il riscaldamento costa più di quanto si incassi con i biglietti. Qualcuno, a bassa voce, comincia a dire che il garage non era un’idea tanto stupida.

Donatella non si scompone. Ha proposto di affittare la sala la mattina alle scuole e, la domenica, di proiettare i filmini di famiglia degli abitanti, digitalizzati gratuitamente da due studenti. Alla prima proiezione c’erano quattrocento persone. Sullo schermo, una comunione del 1968, senza sonoro. «Il pubblico gridava i nomi», racconta. «Mai visto un film così commentato.»

Sull’economia del progetto è lecito avere dei dubbi, e lei stessa non li nasconde. Ma a chi le chiede se ne valesse la pena, risponde con una domanda imparata dietro la poltrona del suo negozio: «Lei qual è il primo film che ha visto al cinema? E si ricorda, invece, il primo che ha visto sul telefono?»`, [
            q('Il cinema Aurora rischiava di…', ['essere trasformato in un garage.', 'crollare.', 'essere venduto a un emigrato.'], 'doveva diventare un garage'),
            q('Donatella ha convinto il sindaco con…', ['i ricordi dei clienti.', 'una raccolta di soldi.', 'una protesta in piazza.'], 'Dopo un mese avevo un quaderno pieno.'),
            q('Per trovare i soldi il paese ha…', ['venduto i posti a sedere.', 'aumentato le tasse.', 'chiesto un prestito in banca.'], 'ha venduto le poltrone'),
            q('Gli emigrati in Argentina hanno comprato una poltrona…', ['per ragioni affettive.', 'per guadagnarci.', 'per usarla durante le vacanze.'], 'sanno benissimo che non vi si siederanno mai'),
            q('Dopo la riapertura, il cinema…', ['ha difficoltà economiche.', 'guadagna molto.', 'ha chiuso di nuovo.'], 'Il riscaldamento costa più di quanto si incassi con i biglietti.'),
            q('I volontari non sono d’accordo…', ['sui film da proiettare.', 'sul prezzo dei biglietti.', 'sul nome della sala.'], 'I volontari litigano sulla programmazione'),
            q('Alla proiezione dei filmini di famiglia il pubblico…', ['ha partecipato con entusiasmo.', 'si è annoiato.', 'era poco numeroso.'], 'Il pubblico gridava i nomi'),
            q('Con la domanda finale Donatella vuole dire che…', ['vedere un film insieme lascia un ricordo.', 'i film di oggi sono peggiori.', 'il telefono è più comodo.'], 'E si ricorda, invece, il primo che ha visto sul telefono?'),
          ]),
          read(READ, 'Contro il «problem solving»', `C’è una frase che i miei colleghi mettono nei curriculum e che io, dopo vent’anni passati a selezionare personale, non riesco più a leggere senza un piccolo brivido: «Ottime capacità di risolvere problemi». Ce l’hanno tutti. Se fosse vero, vivremmo nel migliore dei mondi.

Quando incontro i candidati, da qualche tempo, faccio una sola domanda: mi racconti un problema che non è riuscito a risolvere. Segue un silenzio che dura, in media, undici secondi; li ho contati. Poi arrivano le risposte furbe: «Sono troppo perfezionista», «lavoro troppo». Le ho ribattezzate le bugie con la cravatta.

Ogni tanto, però, qualcuno risponde davvero. Una ragazza mi ha raccontato di aver seguito per due anni un progetto sbagliato perché non aveva il coraggio di dirlo al suo capo. Un ingegnere mi ha confessato di aver capito troppo tardi che il guasto non era nella macchina, ma nel modo in cui trattava gli operai. Li ho assunti entrambi. Non perché ammiri i fallimenti, che vanno di moda e di cui si parla ormai con insopportabile compiacimento, ma perché chi sa descrivere bene un problema è già a metà strada, mentre chi ha fretta di risolverlo spesso ne risolve un altro.

L’azienda per cui lavoro ha speso, tempo fa, una cifra considerevole per rendere più veloce un ascensore di cui tutti si lamentavano. È stato il portiere a suggerire, gratis, di mettere uno specchio all’ingresso. Le lamentele sono finite. Non era lento l’ascensore: era lunga l’attesa.

Vorrei quindi proporre una modesta riforma. Nei prossimi curriculum, al posto della solita formula, scriviamo: «Discrete capacità di capire qual è il problema». È meno brillante, lo ammetto. Ma io, una persona così, la chiamo per un colloquio il giorno stesso.`, [
            q('L’autore di mestiere…', ['sceglie il personale per un’azienda.', 'scrive curriculum.', 'ripara ascensori.'], 'dopo vent’anni passati a selezionare personale'),
            q('L’espressione «bugie con la cravatta» indica risposte…', ['false ma presentabili.', 'eleganti e sincere.', 'offensive.'], 'Poi arrivano le risposte furbe'),
            q('La ragazza è stata assunta perché…', ['ha saputo riconoscere un proprio errore.', 'il suo progetto era ottimo.', 'aveva criticato il suo capo.'], 'non aveva il coraggio di dirlo al suo capo'),
            q('Che cosa pensa l’autore della moda di parlare dei fallimenti?', ['Lo infastidisce.', 'La condivide.', 'Non la conosce.'], 'di cui si parla ormai con insopportabile compiacimento'),
            q('L’esempio dell’ascensore dimostra che…', ['prima di intervenire bisogna capire la vera causa.', 'i portieri sono più intelligenti dei dirigenti.', 'gli specchi costano poco.'], 'Non era lento l’ascensore: era lunga l’attesa.'),
            q('Il tono dell’articolo è…', ['ironico.', 'rassegnato.', 'solenne.'], 'li ho contati'),
          ]),
          read('To opowiadanie jest pomieszane: pierwszy fragment to A. Ustal kolejność pozostałych.', 'Il testamento del professore', `A. Alla morte del professor Danesi, i nipoti scoprirono con sgomento che lo zio aveva lasciato tutti i suoi libri, ottomila volumi, al bar sotto casa.

B. Il barista, tuttavia, non si limitò a esporli: a ogni libro legò un cartellino, su cui i clienti potevano scrivere una riga dopo averlo letto.

C. Si rivolsero dunque a un avvocato, convinti che il vecchio, negli ultimi tempi, non fosse più del tutto in sé.

D. Oggi uno dei nipoti, quello che aveva insistito di più per fare causa, passa ogni sabato a leggere quei cartellini: dice di aver conosciuto lì lo zio, più che in trent’anni di pranzi di Natale.

E. L’avvocato lesse il testamento, sorrise e lo restituì: era scritto con una chiarezza esemplare. «Al bar», spiegava il professore, «almeno qualcuno li aprirà.» I nipoti dovettero rassegnarsi.`, [
            q('Il secondo testo è…', ['C', 'B', 'D', 'E'], 'Si rivolsero dunque a un avvocato'),
            q('Il terzo testo è…', ['E', 'B', 'C', 'D'], 'L’avvocato lesse il testamento, sorrise e lo restituì'),
            q('Il quarto testo è…', ['B', 'C', 'D', 'E'], 'Il barista, tuttavia, non si limitò a esporli'),
            q('L’ultimo testo è…', ['D', 'B', 'C', 'E'], 'Oggi uno dei nipoti'),
          ]),
        ],
      },
      language: {
        minutes: 45,
        tasks: [
          gaps('Wybierz właściwy czas i tryb czasownika.', 'Un trasloco', `Se {avessi saputo|sapessi|saprei#warunek w przeszłości: congiuntivo trapassato} quanto era difficile traslocare, non {avrei cambiato|cambierei|avessi cambiato#skutek w przeszłości: condizionale passato} casa. Pensavo che {bastasse|basti|basterà#pensavo che + congiuntivo imperfetto} una settimana, invece ce ne sono volute tre. Prima che {arrivassero|arrivavano|arrivino#prima che + congiuntivo, przeszłość} gli operai, avevo già riempito quaranta scatoloni. Uno di loro mi ha chiesto se {avessi|abbia|avrei#mowa zależna w przeszłości: congiuntivo imperfetto} un pianoforte: per fortuna no! Benché {fossero|saranno|erano#benché + congiuntivo, przeszłość} in quattro, hanno impiegato tutto il giorno. Temo che un vaso {si sia rotto|si è rotto|si rompeva#temo che + congiuntivo passato}, ma non ho ancora aperto tutto. Mia madre vorrebbe che io {buttassi|butti|butto#vorrebbe che + congiuntivo imperfetto} metà delle cose. Forse ha ragione. Comunque, chiunque {venga|viene|verrebbe#chiunque + congiuntivo} a trovarci adesso dovrà sedersi su una scatola. Magari {avessimo|abbiamo|avremo#magari + congiuntivo imperfetto} già le sedie!`),
          gaps('Wybierz właściwy zaimek lub partykułę.', 'Il segreto della focaccia', `La focaccia di Rosa è famosa, ma lei non dà la ricetta a nessuno. {Gliel’|Le l’|Glieli#jej + la: gliela → gliel’} hanno chiesta tutti: giornalisti, cuochi, perfino il sindaco. «Se {ve la|vi la|ve lo#wam + la ricetta} do», risponde, «domani {ne|la|lo#z tego robicie: ne} fate un’industria.» Una volta un tale {ci|ne|si#próbował tego: provarci} ha provato con i soldi, ma lei {se l’è presa|si l’è presa|se ne è presa#prendersela: obrazić się} e l’ha cacciato. L’unica persona di {cui|che|quale#fidarsi di: di cui} si fida è sua nipote Alba, {la quale|il quale|le quali#Alba: r. żeński} ha giurato di non parlar{ne|ci|la} con anima viva. A me Alba ha detto soltanto che {ci|ne|lo#metterci: potrzebować czasu} vogliono due giorni. Gli altri {se ne|ne si|se li#andarsene} vanno delusi, ma con un pezzo di focaccia in mano nessuno {se la|se ne|si la#sentirsela} sente di protestare.`),
          gaps('Wybierz właściwy spójnik lub wyrażenie.', 'Lavorare meno?', `La settimana di quattro giorni fa discutere. {Da un lato|Al lato|Nel lato} i sostenitori parlano di maggiore produttività; {dall’altro|dell’altro|all’altro} i critici temono costi più alti. {Nonostante|Sebbene|Anche se#nonostante + rzeczownik} i dubbi, alcune aziende hanno già cominciato. {Dato che|Affinché|Purché#przyczyna} i primi risultati sono positivi, altre le stanno imitando, {a condizione che|dato che|visto che#warunek + congiuntivo} lo stipendio resti uguale. {Tuttavia|Perciò|Affinché#przeciwstawienie} non tutti i settori possono permetterselo. {Mentre|Finché|Appena#zestawienie dwóch sytuacji} in un ufficio basta organizzarsi, in un ospedale servirebbero più infermieri. {Insomma|Sebbene|Magari#podsumowanie}, la questione è {tutt’altro che|nient’altro che|qualcosa di#wcale nie} semplice, e {più che|meno di|tanto che#raczej niż} una moda sembra l’inizio di un lungo cambiamento.`),
          gaps(FILL, 'Il ritorno del lupo', `Negli anni Settanta il lupo in Italia era sul punto {di|per|a#essere sul punto di} sparire: ne restavano circa cento {esemplari|modelli|copie#o zwierzętach: esemplare}. Oggi se ne contano più di tremila. Il merito va alle leggi che lo {proteggono|producono|avvertono} e all’{abbandono|abbonamento|abbraccio} delle campagne, che ha lasciato spazio ai boschi. Gli {allevatori|allievi|allenatori#hodowcy} però protestano, perché il lupo {attacca|attacchi|attraversa} le pecore. Per {ridurre|riuscire|riprendere} i danni si usano recinti elettrici e cani da guardia. Gli esperti {sostengono|sostituiscono|sospendono} che la convivenza sia possibile. L’uomo, {in realtà|in comune|per caso}, corre pochissimi rischi: da oltre un secolo non si {registrano|regalano|registrava} attacchi mortali. La paura del lupo, {a quanto pare|a pari merito|a tutti i costi}, viene più dalle favole che dai fatti.`),
        ],
      },
      writing: {
        minutes: 70,
        tasks: [
          write('«I giovani di oggi sono più fortunati dei loro genitori.» Sei d’accordo? Esponi il tuo punto di vista, con argomenti ed esempi. Devi scrivere da 120 a 140 parole.', 120, '„Dzisiejsi młodzi mają więcej szczęścia niż ich rodzice”. Zgadzasz się? Przedstaw stanowisko z argumentami i przykładami. Od 120 do 140 słów.', [
            'Jasne stanowisko od początku',
            'Co najmniej dwa argumenty z przykładami',
            'Uwzględniony przeciwny punkt widzenia',
            'Wniosek',
          ], `A prima vista sembrerebbe di sì. I miei figli hanno studiato all’estero, parlano due lingue e possono telefonare gratis dall’altra parte del mondo. Io, alla loro età, facevo la fila per comprare le scarpe.

Tuttavia non sono sicura che la fortuna si misuri così. Quando ho cominciato a lavorare, sapevo che sarei rimasta in quell’ufficio per anni. Mio figlio, invece, ha già cambiato quattro contratti e, benché guadagni discretamente, non riesce a ottenere un mutuo. Inoltre i giovani vivono sotto gli occhi di tutti: ogni errore può finire in rete.

Qualcuno potrebbe obiettare che ogni generazione si lamenta. È vero, ma noi credevamo che il futuro sarebbe stato migliore; loro spesso ne hanno paura.

Direi quindi che sono più liberi, non necessariamente più fortunati. Spetta a noi ascoltarli, invece di ripetere che «ai nostri tempi era peggio».`),
          write('Hai comprato un viaggio organizzato, ma l’albergo era molto diverso da quello descritto. Scrivi un’e-mail formale all’agenzia: spiega che cosa non andava, che cosa hai già fatto e che cosa chiedi. Devi scrivere da 80 a 100 parole.', 80, 'Hotel z wycieczki był zupełnie inny niż w opisie. Napisz oficjalny e-mail do biura podróży: co było nie tak, co już zrobiłaś, czego żądasz. Od 80 do 100 słów.', [
            'Zwrot i zakończenie w stylu oficjalnym',
            'Fakty: jaka wycieczka, kiedy',
            'Co się nie zgadzało i co już zrobiłaś na miejscu',
            'Konkretne żądanie',
          ], `Gentili signori,

Vi scrivo in merito al soggiorno a Tropea, dal 6 al 13 settembre (prenotazione n. 4471). Purtroppo l’albergo non corrispondeva affatto alla descrizione del Vostro catalogo: la camera non aveva la vista sul mare, bensì sul parcheggio, la piscina era chiusa per lavori e l’aria condizionata non funzionava.

Ho segnalato subito il problema al Vostro rappresentante, il quale però non è stato in grado di trovare un’altra sistemazione.

Vi chiedo pertanto il rimborso del 40% del prezzo pagato. Allego le fotografie e la copia del reclamo presentato in loco.

In attesa di una Vostra risposta, porgo distinti saluti.

Maria Nowak`),
        ],
      },
      speaking: {
        minutes: 10,
        tasks: [
          interview(['Parliamo di città e campagna. Secondo lei, dove si vive meglio oggi?', 'Però in campagna mancano ospedali e trasporti. Non le sembra un problema serio?', 'C’è chi dice che i turisti stiano rovinando le città d’arte. È d’accordo?', 'Se lei fosse sindaco della sua città, da che cosa comincerebbe?'], [
            'Zdanie jest jasne i uzasadnione',
            'Zarzut w drugim pytaniu dostaje odpowiedź',
            'Pojawia się congiuntivo po wyrażeniu opinii (penso che sia…)',
            'Ostatnia odpowiedź jest w trybie warunkowym',
          ], `Dipende molto dall’età, ma direi che oggi si vive meglio in una città di medie dimensioni. Ci sono i servizi, però non si passano due ore al giorno nel traffico. Io vivo in una città così e non la cambierei.

Certo, è un problema serissimo, soprattutto per gli anziani. Proprio per questo non credo che basti dire alla gente di trasferirsi in campagna: prima bisogna portarci gli autobus e i medici. Altrimenti restano solo le case delle vacanze.

In parte sì. Penso che il problema non siano i turisti in sé, ma il fatto che arrivino tutti negli stessi tre mesi e negli stessi dieci posti. Mi sembra che ci sia bisogno di regole, non di divieti.

Comincerei dagli alberi. Può sembrare una cosa piccola, ma d’estate il centro diventa un forno. Se piantassimo mille alberi all’anno, tra dieci anni la città sarebbe un’altra.`),
          talk('Il lavoro occupa troppo spazio nella nostra vita? Esponi la tua opinione, porta degli esempi e arriva a una conclusione.', { seconds: 150 }, 'Czy praca zajmuje w naszym życiu za dużo miejsca? Mów około trzech minut: opinia, przykłady, wniosek.', [
            'Wstęp, który stawia problem',
            'Co najmniej dwa argumenty z przykładami',
            'Uwzględniony inny punkt widzenia',
            'Wniosek',
          ], `Quando conosciamo qualcuno, la prima domanda è quasi sempre: «Che lavoro fai?» Nessuno chiede: «Che cosa ti rende felice?» Secondo me questo dice già molto sul posto che il lavoro occupa nella nostra vita.

Io credo che ne occupi troppo, e per due motivi. Il primo è che non finisce più. Quando ho iniziato a lavorare in banca, alle quattro si chiudeva la porta e i problemi restavano dentro. Adesso i miei colleghi più giovani rispondono ai messaggi a cena, e si sentono in colpa se non lo fanno. Il secondo motivo è che molti finiscono per identificarsi con il proprio mestiere. Mio padre, quando è andato in pensione, per un anno intero non sapeva più chi fosse.

D’altra parte, non vorrei sembrare ingrata. Il lavoro mi ha dato indipendenza, amicizie, perfino il senso dell’umorismo. Conosco persone disoccupate che darebbero qualsiasi cosa per avere il mio stress. Quindi il problema non è il lavoro in sé, ma la mancanza di confini.

Che cosa si può fare? Alcuni Paesi hanno introdotto il diritto a non rispondere dopo l’orario d’ufficio, e mi pare una buona idea. Ma credo che la legge non basti, se poi siamo noi stessi a controllare la posta di domenica.

In conclusione, direi che il lavoro deve essere una stanza della casa, magari grande e luminosa, ma non la casa intera.`),
        ],
      },
    },
  },
  {
    id: 'it-b2-2',
    level: 'B2',
    parts: {
      listening: {
        minutes: 30,
        tasks: [
          hear('Wywiad. ' + LISTEN, `A: Tommaso Greco, lei è medico di famiglia da trent’anni in un quartiere popolare di Palermo, e da tre anni prescrive… passeggiate. Con tanto di ricetta.
B: Sì, su carta intestata, con la firma e il timbro. Se lo dico a voce, il paziente annuisce e poi non lo fa. Se lo scrivo, va a casa e lo mostra alla moglie.
A: Com’è nata l’idea?
B: Da un fallimento, come quasi tutte le idee buone. Avevo un paziente, il signor Totò, con il diabete e la pressione alta. In dieci anni gli avevo dato undici medicine diverse. Un giorno mi sono accorto che non sapevo che cosa facesse tutto il giorno. Gliel’ho chiesto. «Guardo la televisione, dottore. Da quando è morta mia moglie, a chi devo andare incontro?»
A: E allora?
B: Allora gli ho scritto una ricetta: ogni giovedì, ore nove, ingresso del parco, venti minuti a passo lento. E ci sono andato anch’io. La settimana dopo eravamo in quattro. Oggi siamo quasi sessanta, divisi in tre gruppi, e io riesco ad andarci sì e no una volta al mese. Non hanno più bisogno di me, ed è la cosa di cui vado più fiero.
A: Ci sono risultati misurabili?
B: L’università ha seguito il gruppo per diciotto mesi. Un terzo dei partecipanti ha ridotto i farmaci. Però sarei disonesto se attribuissi tutto al camminare. Quelli che migliorano di più non sono quelli che camminano più in fretta: sono quelli che dopo si fermano a prendere il caffè.
A: I suoi colleghi la seguono?
B: Alcuni sì. Altri mi dicono, e non hanno torto, che con cinquanta pazienti al giorno non c’è il tempo per chiedere a ciascuno come passa le giornate. Il punto è proprio questo: abbiamo dieci minuti per persona, e in dieci minuti si fa prima a scrivere il nome di una pastiglia.
A: Il signor Totò come sta?
B: Ha ottantun anni e prende quattro medicine. Il mese scorso mi ha telefonato per dirmi che non sarebbe venuto alla visita, perché aveva un impegno. Le confesso che non avevo mai ricevuto una notizia migliore.`, [
            q('Il dottore scrive la ricetta perché…', ['così i pazienti prendono sul serio il consiglio.', 'la legge lo obbliga.', 'le passeggiate sono a pagamento.'], 'Se lo dico a voce, il paziente annuisce e poi non lo fa.'),
            q('Il signor Totò restava sempre a casa perché…', ['si sentiva solo.', 'non poteva camminare.', 'aveva paura del traffico.'], 'Da quando è morta mia moglie, a chi devo andare incontro?'),
            q('Il dottore è orgoglioso del fatto che…', ['il gruppo vada avanti senza di lui.', 'i giornali ne parlino.', 'l’università lo abbia premiato.'], 'Non hanno più bisogno di me, ed è la cosa di cui vado più fiero.'),
            q('Secondo lui i miglioramenti dipendono soprattutto…', ['dalla compagnia.', 'dalla velocità.', 'dalle nuove medicine.'], 'sono quelli che dopo si fermano a prendere il caffè'),
            q('Riguardo alle critiche dei colleghi, il dottore…', ['le capisce.', 'le respinge con rabbia.', 'non le ha mai sentite.'], 'e non hanno torto'),
            q('Il vero ostacolo, secondo lui, è…', ['la mancanza di tempo.', 'il costo dei farmaci.', 'la pigrizia dei pazienti.'], 'abbiamo dieci minuti per persona'),
            q('La telefonata di Totò è una buona notizia perché dimostra che…', ['ha di nuovo una vita piena.', 'è guarito del tutto.', 'ha cambiato medico.'], 'non sarebbe venuto alla visita, perché aveva un impegno'),
          ]),
          hear(PRESENT, `Signore e signori, buongiorno. Mi hanno chiesto di parlare del pane, e temo che qualcuno di voi si aspetti una ricetta. Vi deluderò: vi parlerò del pane che buttiamo.
In Italia ogni giorno finiscono nella spazzatura circa tremila tonnellate di pane, benché negli ultimi dieci anni il consumo sia sceso di oltre un terzo. Ne mangiamo meno, dunque, ma ne sprechiamo ancora moltissimo. Il motivo è semplice: vogliamo trovare gli scaffali pieni anche alle sette di sera. I supermercati lo sanno, e molti contratti prevedono che il pane invenduto venga restituito al panificio, che spesso non può fare altro che gettarlo.
I nostri nonni avrebbero trovato tutto questo incomprensibile. Se il pane cadeva a terra, lo si raccoglieva e lo si baciava. La cucina italiana, a ben guardare, è in gran parte l’arte di non buttare il pane: la ribollita, la panzanella, i canederli, la torta di pane delle nostre nonne non sono nati nei ristoranti, ma dalla necessità.
Che cosa si può fare? Vi racconto tre esperienze. A Torino un’associazione raccoglie ogni sera il pane di quaranta forni e lo porta alle mense. In provincia di Lecce un birraio usa il pane secco al posto di una parte dell’orzo: ne nasce una birra che, vi assicuro, non sa affatto di pane. A Bolzano, infine, un fornaio ha appeso un cartello: «Dopo le diciotto troverete quello che è rimasto». Temeva di perdere clienti; ne ha guadagnati.
Non credo che esista una soluzione unica. Credo però che il primo passo sia accettare uno scaffale vuoto senza sentirci traditi. Uno scaffale vuoto, alla fine della giornata, significa che qualcuno ha fatto bene i conti.`, [
            no('L’oratore spiega come si prepara il pane.', 'Vi deluderò: vi parlerò del pane che buttiamo.'),
            yes('Oggi gli italiani mangiano meno pane di dieci anni fa.', 'il consumo sia sceso di oltre un terzo'),
            yes('Spesso il pane non venduto torna al panificio.', 'il pane invenduto venga restituito al panificio'),
            no('La ribollita è nata nei ristoranti.', 'non sono nati nei ristoranti, ma dalla necessità'),
            no('La birra fatta con il pane secco sa di pane.', 'non sa affatto di pane'),
            no('Il fornaio di Bolzano ha perso dei clienti.', 'Temeva di perdere clienti; ne ha guadagnati.'),
            yes('Per l’oratore, uno scaffale vuoto la sera è un buon segno.', 'significa che qualcuno ha fatto bene i conti'),
          ]),
          hear('Krótkie wiadomości radiowe. ' + LISTEN, `A: Prima notizia. Da oggi chi prenota una visita medica e non si presenta senza avvisare dovrà pagare comunque. La Regione stima che un appuntamento su sette vada perso in questo modo. I sindacati dei pensionati chiedono che, prima di applicare la sanzione, si garantisca a tutti la possibilità di disdire per telefono, e non soltanto on line.
B: Seconda notizia. Si è conclusa con un accordo la protesta degli attori del Teatro Stabile. Gli spettacoli riprenderanno venerdì. Chi aveva acquistato i biglietti per le serate annullate riceverà un buono, valido per tutta la stagione.
C: Terza notizia. Una classe di Cremona ha vinto un premio europeo costruendo un violino con materiali di scarto: una vecchia porta, le corde di una racchetta e il legno di una botte. Il suono, dicono i giudici, è sorprendente, sebbene non propriamente gradevole. L’insegnante ha commentato: «L’importante era che suonasse. Che suonasse bene, lo chiederemo il prossimo anno.»`, [
            q('Chi non va alla visita e non avvisa…', ['deve pagare lo stesso.', 'perde il medico.', 'deve aspettare un mese.'], 'dovrà pagare comunque'),
            q('I sindacati dei pensionati chiedono di poter…', ['annullare la visita per telefono.', 'non pagare mai.', 'prenotare on line.'], 'si garantisca a tutti la possibilità di disdire per telefono'),
            q('Chi aveva i biglietti del teatro riceverà…', ['un buono.', 'i soldi.', 'un posto migliore.'], 'riceverà un buono, valido per tutta la stagione'),
            q('Il violino della classe di Cremona ha un suono…', ['strano.', 'perfetto.', 'troppo basso.'], 'sorprendente, sebbene non propriamente gradevole'),
            q('L’insegnante ha commentato il risultato con…', ['umorismo.', 'delusione.', 'rabbia.'], 'Che suonasse bene, lo chiederemo il prossimo anno.'),
          ]),
        ],
      },
      reading: {
        minutes: 45,
        tasks: [
          read(READ, 'L’ultima cabina telefonica', `Quando gli operai sono arrivati per portarla via, davanti alla cabina telefonica di San Rocco c’erano una sedia, un tavolino e la signora Assunta, novantadue anni, che faceva la maglia. «Prego», ha detto senza alzare gli occhi, «io però non mi muovo.»

La cabina, una delle poche rimaste in Italia dopo la decisione di eliminarle, non serviva più a nessuno: in un anno vi erano state fatte quattro telefonate, tre delle quali per scherzo. La compagnia aveva mandato un avviso regolare, il Comune non si era opposto, e il giovane sindaco, contattato per telefono, naturalmente cellulare, aveva dichiarato che il progresso non si ferma.

Si ferma, invece, se qualcuno ci mette davanti una sedia. Il giorno dopo Assunta non era più sola: c’erano la sorella, il farmacista in pensione, due ragazzi con la chitarra. Un giornalista locale ha raccontato la storia, un’emittente nazionale l’ha ripresa. E si è scoperto il motivo di tanta ostinazione. Nel 1961, da quella cabina, Assunta aveva chiamato ogni domenica il fidanzato emigrato in Belgio. Faceva la fila con altre venti ragazze, aveva tre minuti, e un’intera piazza che ascoltava. «Non si poteva dire niente», ricorda, «e così abbiamo imparato a dire tutto con la voce.» Il fidanzato è diventato suo marito. È morto nel 2011.

Sarebbe facile, a questo punto, commuoversi e basta. Ma la vicenda ha preso una piega inattesa. Due studentesse di informatica hanno proposto di trasformare la cabina in un archivio sonoro: si alza la cornetta e, invece del segnale, si ascolta una voce del paese che racconta un ricordo, tre minuti in tutto, come allora. La compagnia telefonica, che nel frattempo aveva capito quanto le convenisse un gesto generoso, ha regalato la cabina al Comune. Il sindaco ha tagliato il nastro parlando di «memoria e innovazione».

Oggi ci sono centoquaranta racconti. Non tutti sono teneri: un ex minatore parla per tre minuti di un amico rimasto sottoterra, e molti riagganciano prima della fine. Assunta ci va ancora ogni domenica, ma non per ascoltare. Le ragazze le hanno chiesto più volte di registrare la sua storia. Lei promette e rimanda. «Tre minuti sono troppi», dice. «A noi ne bastava uno. Gli altri due stavamo zitti.»`, [
            q('Assunta si è seduta davanti alla cabina per…', ['impedire che fosse portata via.', 'aspettare una telefonata.', 'riposarsi.'], 'io però non mi muovo'),
            q('La cabina, prima della protesta,…', ['non era quasi mai usata.', 'era rotta.', 'era usata dai turisti.'], 'in un anno vi erano state fatte quattro telefonate'),
            q('Notando che il sindaco risponde «naturalmente» dal cellulare, l’autore è…', ['ironico.', 'ammirato.', 'arrabbiato.'], 'contattato per telefono, naturalmente cellulare'),
            q('Nel 1961, durante le telefonate, i fidanzati non potevano parlare liberamente perché…', ['c’era gente che ascoltava.', 'costava troppo.', 'le famiglie erano contrarie.'], 'un’intera piazza che ascoltava'),
            q('Le due studentesse hanno proposto di…', ['usare la cabina per ascoltare ricordi.', 'installare un telefono moderno.', 'spostare la cabina in un museo.'], 'trasformare la cabina in un archivio sonoro'),
            q('Secondo l’autore, la compagnia telefonica ha regalato la cabina…', ['per ragioni di immagine.', 'per pura generosità.', 'perché obbligata dalla legge.'], 'aveva capito quanto le convenisse un gesto generoso'),
            q('Molti non ascoltano fino in fondo il racconto del minatore perché è…', ['doloroso.', 'noioso.', 'incomprensibile.'], 'Non tutti sono teneri'),
            q('Con l’ultima frase Assunta vuole dire che…', ['il silenzio tra loro diceva più delle parole.', 'le telefonate erano troppo care.', 'non si ricorda più niente.'], 'Gli altri due stavamo zitti.'),
          ]),
          read(READ, 'Lasciateli perdere', `Domenica scorsa ho assistito a una partita di pallacanestro di bambini di nove anni. Alla fine l’allenatore ha annunciato, con entusiasmo un po’ forzato: «Avete vinto tutti!» Un bambino si è girato verso il tabellone, dove c’era scritto 31 a 12, e poi verso di lui, con l’aria di chi si chiede se gli adulti sappiano contare.

Capisco le buone intenzioni. Nessuno vuole tornare ai tempi in cui il più lento restava in panchina per tutto l’anno e l’allenatore urlava. Ma tra umiliare chi perde e fingere che nessuno abbia perso esiste, mi sembra, un territorio abbastanza vasto. È lì che dovremmo accompagnare i nostri figli, invece di negare che esista.

Perdere è un’abilità. Come andare in bicicletta, si impara cadendo, preferibilmente quando si è piccoli e si cade da poco in alto. Chi scopre la sconfitta a vent’anni, al primo esame andato male o al primo amore finito, la scambia per la fine del mondo, perché nessuno gli ha mai detto che è semplicemente un martedì.

Mi si dirà che la vita è già abbastanza dura. Appunto. Non è addolcendo il punteggio che la renderemo più facile. Uno psicologo che lavora con gli adolescenti mi ha confidato che i ragazzi più fragili che incontra non sono quelli che hanno fallito spesso, ma quelli a cui è stato sempre tolto l’ostacolo un attimo prima. «Hanno capito il messaggio», dice, «e il messaggio era: non ce la puoi fare.»

A fine partita ho ritrovato quel bambino vicino agli spogliatoi. Piangeva di rabbia. Suo nonno non gli ha detto che aveva vinto anche lui, e nemmeno che l’importante è partecipare. Gli ha dato un fazzoletto e gli ha chiesto: «Il quarto canestro, quello da lontano, come l’hai fatto?» Il bambino ha smesso di piangere e ha cominciato a spiegare, con le mani.`, [
            q('Il bambino guarda l’allenatore con l’aria di chi…', ['non gli crede.', 'è felice.', 'ha paura.'], 'si chiede se gli adulti sappiano contare'),
            q('L’autore critica…', ['chi nasconde ai bambini la sconfitta.', 'chi fa fare sport ai bambini.', 'chi insegna a vincere.'], 'fingere che nessuno abbia perso'),
            q('Il paragone con la bicicletta serve a dire che…', ['si impara a perdere con l’esperienza.', 'lo sport è pericoloso.', 'i bambini devono essere protetti.'], 'si impara cadendo'),
            q('«È semplicemente un martedì» significa che la sconfitta è…', ['una cosa normale.', 'un colpo di sfortuna.', 'un giorno da dimenticare.'], 'la scambia per la fine del mondo'),
            q('Secondo lo psicologo, i ragazzi più fragili sono quelli che…', ['sono stati protetti troppo.', 'hanno fallito spesso.', 'hanno genitori severi.'], 'quelli a cui è stato sempre tolto l’ostacolo un attimo prima'),
            q('Il nonno aiuta il bambino…', ['facendogli vedere che cosa ha fatto bene.', 'dicendogli che ha vinto.', 'criticando l’allenatore.'], 'come l’hai fatto?'),
          ]),
          read('To opowiadanie jest pomieszane: pierwszy fragment to A. Ustal kolejność pozostałych.', 'Il quadro della zia', `A. Per quarant’anni la zia Elvira aveva tenuto appeso in cucina, sopra il frigorifero, un piccolo quadro scuro che nessuno aveva mai guardato davvero.

B. L’esperto lo portò alla finestra, lo girò, lo pulì con un po’ di cotone e all’improvviso smise di parlare. Poi chiese alla zia se poteva sedersi.

C. Il quadro oggi si trova al museo, in una sala tutta sua. Accanto alla cornice, su richiesta della donatrice, un cartellino precisa: «Si pulisce bene con una patata».

D. Era un paesaggio del Settecento, di un pittore di cui si conoscevano soltanto altre tre opere. Le offrirono una cifra con cui avrebbe potuto comprare l’intero palazzo.

E. Fu l’idraulico, venuto a riparare un tubo, a fermarsi davanti a quella tela e a consigliarle di farla vedere a qualcuno.

F. La zia ci pensò una notte intera. Il mattino dopo disse che un frigorifero nuovo le sarebbe bastato, e che il resto non le serviva.`, [
            q('Il secondo testo è…', ['E', 'B', 'C', 'D', 'F'], 'Fu l’idraulico, venuto a riparare un tubo'),
            q('Il terzo testo è…', ['B', 'C', 'D', 'E', 'F'], 'L’esperto lo portò alla finestra'),
            q('Il quarto testo è…', ['D', 'B', 'C', 'E', 'F'], 'Era un paesaggio del Settecento'),
            q('Il quinto testo è…', ['F', 'B', 'C', 'D', 'E'], 'La zia ci pensò una notte intera.'),
            q('L’ultimo testo è…', ['C', 'B', 'D', 'E', 'F'], 'Il quadro oggi si trova al museo'),
          ]),
        ],
      },
      language: {
        minutes: 45,
        tasks: [
          gaps('Wybierz właściwy czas i tryb czasownika.', 'Una lettera mai spedita', `Caro Pietro, credo che tu non {riceva|ricevi|ricevessi#credo che + congiuntivo presente} mai questa lettera, eppure la scrivo. Quando {ci siamo conosciuti|ci conoscevamo|ci conoscessimo#jednorazowe zdarzenie}, pensavo che tu {fossi|sia|eri#pensavo che + congiuntivo imperfetto} antipatico. Mi avevi detto che {saresti tornato|torneresti|tornavi#przyszłość w przeszłości: condizionale passato} dopo un’ora, e io {ho aspettato|aspettavo|aspetterei#zamknięty okres} fino a sera. Se quel giorno non {avesse piovuto|pioveva|pioverebbe#warunek w przeszłości}, forse non ti {avrei perdonato|perdonerei|avessi perdonato#skutek w przeszłości}. Invece mi hai portato un ombrello rotto. Vorrei che tu {sapessi|sappia|sapresti#vorrei che + congiuntivo imperfetto} che ce l’ho ancora. Sebbene {siano passati|sono passati|passeranno#sebbene + congiuntivo passato} quarant’anni, si apre ancora. {Avendo riordinato|Riordinato|Essendo riordinato#gerundio passato: skoro uporządkowałam} la soffitta, l’ho ritrovato ieri e mi {è venuta|ha venuto|veniva#venire z essere} voglia di dirti grazie.`),
          gaps('Wybierz właściwy zaimek lub partykułę.', 'Il condominio', `Nel nostro palazzo il problema è il cortile: tutti lo usano, ma nessuno {se ne|si ne|se lo#occuparsene} occupa. {Se ne|Si ne|Se lo#si parla di…} parla a ogni riunione. L’anno scorso il signor Berti, {il cui|di cui|del quale#którego cane} cane adora i fiori, si è offeso perché qualcuno {gli|lo|le#powiedział mu} aveva detto la verità. «Se non {vi va|vi vanno|ci va#andare a qualcuno: pasować}», ha gridato, «{me ne|mi ne|me lo#andarsene} vado!» Poi, naturalmente, è rimasto. Io {ce l’|me l’|gli#avercela con} avevo un po’ con lui, ma quando si è ammalato {gli|lo|ne} ho portato la spesa. {Ci|Ne|Si#metterci} ha messo un mese a guarire. Adesso i fiori {li|ne|gli#fiori: li} annaffia lui, e guai a chi {glieli|gliene|ce li#jemu + je} tocca!`),
          gaps('Wybierz właściwy spójnik lub wyrażenie.', 'Studiare da adulti', `Tornare a studiare dopo i cinquant’anni è possibile, {purché|nonostante|poiché#pod warunkiem że + congiuntivo} si accettino i propri tempi. La memoria a breve termine peggiora, {mentre|finché|prima che#natomiast} la capacità di collegare le idee resta ottima. {A differenza dei|A differenza ai|Al contrario i#a differenza di} ragazzi, gli adulti sanno perché studiano. {Per quanto|Per questo|Quanto a#jakkolwiek + congiuntivo} sia faticoso, molti raccontano di divertirsi di più. {Anziché|Eppure|Dopo#zamiast + bezokolicznik} imparare liste a memoria, conviene leggere storie. È utile anche fermarsi {ogni tanto|ogni volta|ogni quanto}, {in modo che|in modo di|così come#żeby + congiuntivo} il cervello abbia il tempo di riordinare. {In altre parole|Al contrario|Nel frattempo}, dieci minuti al giorno valgono più di due ore la domenica. {A patto di|A meno di|A forza di#pod warunkiem + bezokolicznik}, s’intende, non saltarli, {altrimenti|affinché|malgrado#w przeciwnym razie} si ricomincia sempre da capo.`),
          gaps(FILL, 'La casa del futuro', `Come {vivremo|vivemmo|vivessimo} nel 2050? Secondo gli architetti, in case più piccole ma più {flessibili|fragili|faticose}. Le pareti si potranno {spostare|spogliare|sposare}, e la stessa stanza servirà {da|in|di#służyć jako: servire da} ufficio la mattina e da salotto la sera. L’energia verrà {prodotta|produtta|producita#produrre → prodotto} dal tetto e {conservata|conversata|conservato} nelle batterie. La vera novità, però, {riguarda|riguardano|ricorda} i vicini: molti palazzi avranno spazi {comuni|comunali|comunicati}, come la lavanderia, l’officina o la cucina per le feste. {Condividere|Contraddire|Convincere} significa risparmiare, ma anche {sentirsi|sentire|sembrarsi} meno soli. Resta da vedere se saremo {disposti|disposto|dispersi#gotowi do: disposti a} a rinunciare a un po’ di privacy {in cambio|al cambio|di cambio#w zamian za} di un po’ di compagnia.`),
        ],
      },
      writing: {
        minutes: 70,
        tasks: [
          write('Una rivista chiede ai lettori: «Si può essere amici di persone conosciute solo su Internet?» Scrivi il tuo contributo, con argomenti ed esempi. Devi scrivere da 120 a 140 parole.', 120, 'Czy można przyjaźnić się z kimś, kogo zna się tylko z internetu? Napisz głos czytelnika, z argumentami i przykładami. Od 120 do 140 słów.', [
            'Jasne stanowisko od początku',
            'Co najmniej dwa argumenty z przykładami',
            'Uwzględniony przeciwny punkt widzenia',
            'Wniosek',
          ], `Fino a due anni fa avrei risposto di no, senza esitare. Per me un amico era qualcuno che ti aiuta a traslocare. Poi ho conosciuto Teresa.

Ci siamo incontrate su un forum di giardinaggio, discutendo di rose malate. Lei vive a Catania, io a Poznań. All’inizio parlavamo solo di piante; poi sono arrivati i figli, le paure, le ricette. Quando mio marito è stato operato, Teresa mi ha scritto ogni sera per un mese. Non ci eravamo mai viste.

È vero che in rete si può mentire, e che non si beve un caffè attraverso uno schermo. Ma si può mentire benissimo anche seduti allo stesso tavolo. Ciò che conta, a mio parere, non è il luogo in cui ci si incontra, bensì il tempo che ci si dedica.

L’estate scorsa ci siamo finalmente abbracciate. Mi sembrava di conoscerla da sempre. E in effetti era così.`),
          write('Nel tuo quartiere vogliono chiudere il mercato settimanale. Scrivi una lettera formale al Comune: esprimi la tua preoccupazione, spiega perché il mercato è importante e fai una proposta. Devi scrivere da 80 a 100 parole.', 80, 'Gmina chce zlikwidować cotygodniowy targ w twojej dzielnicy. Napisz oficjalny list: wyraź niepokój, wyjaśnij, dlaczego targ jest ważny, i zaproponuj rozwiązanie. Od 80 do 100 słów.', [
            'Zwrot i zakończenie w stylu oficjalnym',
            'Powód pisania jasny od pierwszego zdania',
            'Co najmniej dwa argumenty',
            'Konkretna propozycja',
          ], `Gentile Assessore,

Le scrivo a nome di un gruppo di residenti, preoccupati per l’annunciata chiusura del mercato di via Garibaldi. Per molti anziani del quartiere, che non guidano, è l’unico luogo dove acquistare prodotti freschi a prezzi accessibili. È inoltre un punto d’incontro che nessun supermercato potrebbe sostituire.

Comprendiamo le difficoltà legate al traffico. Proponiamo pertanto di spostare le bancarelle in piazza Mazzini, chiusa alle auto il sabato, e di limitare l’orario alle ore 13.

Le saremmo grati se volesse riceverci prima che la decisione diventi definitiva.

In attesa di un Suo riscontro, porgiamo distinti saluti.

Maria Nowak`),
        ],
      },
      speaking: {
        minutes: 10,
        tasks: [
          interview(['Parliamo di tecnologia. Le ha semplificato o complicato la vita?', 'Mio nonno diceva che una volta la gente si parlava di più. Secondo lei aveva ragione?', 'Alcuni vorrebbero vietare il telefono ai bambini fino a quattordici anni. Lei che cosa ne pensa?', 'Se potesse eliminare un’invenzione, quale sceglierebbe?'], [
            'Zdanie jest jasne i uzasadnione',
            'Odpowiedzi nawiązują do słów egzaminatora',
            'Pojawia się congiuntivo po wyrażeniu opinii (credo che sia…)',
            'Ostatnia odpowiedź jest w trybie warunkowym',
          ], `Direi entrambe le cose. Da un lato posso vedere mia nipote che vive in Irlanda, e per me questo vale qualsiasi fatica. Dall’altro, per pagare una bolletta devo ricordarmi quattro password diverse!

Forse si parlava di più, ma non sono sicura che si ascoltasse di più. Nella mia famiglia, a tavola, i bambini dovevano stare zitti. Oggi i miei figli mi raccontano cose che io non avrei mai osato dire a mia madre.

Credo che un divieto totale sia difficile da rispettare. Penso piuttosto che i genitori debbano dare l’esempio: se a cena abbiamo tutti il telefono in mano, con che faccia lo proibiamo a un bambino?

Eliminerei la sveglia, senza alcun dubbio! Scherzi a parte, toglierei la possibilità di vedere se qualcuno ha letto il nostro messaggio. Ha rovinato più amicizie di quante ne abbia create.`),
          talk('Che cosa significa, per te, «sentirsi a casa»? Rifletti sul tema, porta degli esempi e arriva a una conclusione.', { seconds: 150 }, 'Co znaczy dla ciebie „czuć się jak w domu”? Mów około trzech minut: przemyślenia, przykłady, wniosek.', [
            'Wstęp, który stawia problem',
            'Co najmniej dwa różne przykłady',
            'Myśl się rozwija, a nie powtarza',
            'Wniosek',
          ], `Se avessi dovuto rispondere vent’anni fa, avrei detto semplicemente: la mia cucina. Oggi mi rendo conto che la domanda è più complicata.

Prima di tutto, credo che «casa» non coincida sempre con il luogo in cui si abita. Mio fratello vive in Canada da quindici anni, ha una bella villa, eppure, quando telefona, dice ancora «torno a casa a Natale». Al contrario, conosco persone che non si sentono a casa nemmeno nella propria famiglia.

Allora da che cosa dipende? Secondo me, soprattutto da due cose. La prima è poter fare silenzio senza che nessuno ti chieda che cos’hai. La seconda è l’abitudine: il rumore della porta, l’odore delle scale, il vicino che tossisce sempre alla stessa ora. Sono cose piccole, che notiamo solo quando ci mancano.

Vorrei fare un esempio. Due anni fa ho frequentato un corso a Firenze e i primi giorni mi sentivo persa. Una mattina il barista, vedendomi entrare, mi ha detto: «Il solito, signora?» Non avevo mai pensato che due parole potessero cambiare una città. Da quel momento Firenze, per me, è stata un po’ casa.

Forse, quindi, sentirsi a casa significa essere riconosciuti. Non occorre che ci amino tutti: basta che qualcuno sappia come prendiamo il caffè. E magari vale anche il contrario: possiamo far sentire a casa gli altri, semplicemente ricordandoci di loro.`),
        ],
      },
    },
  },
];
