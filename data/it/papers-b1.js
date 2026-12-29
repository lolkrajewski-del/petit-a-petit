// Italian practice exams, B1: two papers.
import { q, hear, read, gaps, write, interview, talk } from '../exam-kit.js';

const LISTEN = 'Najpierw przeczytaj pytania, potem posłuchaj dwa razy.';
const READ = 'Przeczytaj, a potem odpowiedz na pytania.';
const FILL = 'Uzupełnij tekst: wybierz właściwe słowo.';
const PRESENT = 'Czy ta informacja jest w tekście? Wybierz „Sì” lub „No”.';
const yes = (statement, at) => q(statement, ['Sì', 'No'], at);
const no = (statement, at) => q(statement, ['No', 'Sì'], at);

export const B1 = [
  {
    id: 'it-b1-1',
    level: 'B1',
    parts: {
      listening: {
        minutes: 30,
        tasks: [
          hear('Krótkie dialogi. ' + LISTEN, `A: Signora, il suo abbonamento è scaduto ieri. Devo farle la multa.
B: Ma come, ieri? Io ero convinta che valesse fino alla fine del mese! L’ho rinnovato on line, guardi, ho la ricevuta sul telefono.
A: Vediamo… Ah, sì, ha ragione, è valido. Mi scusi tanto.
C: Allora, Marta, l’hai preso quel posto a Verona?
D: No, alla fine ho detto di no. Lo stipendio era buono, ma avrei dovuto lavorare anche il sabato, e il sabato alleno la squadra delle bambine.
C: Capisco. E adesso?
D: Resto dove sono, però ho chiesto di lavorare due giorni da casa, e me li hanno dati.
E: Buonasera, chiamo per la lavastoviglie che ho comprato da voi la settimana scorsa. Fa un rumore terribile.
F: Mi dispiace. Le mando un tecnico giovedì mattina.
E: Giovedì lavoro. Non potrebbe venire dopo le cinque?
F: Dopo le cinque solo venerdì.
E: E va bene, facciamo venerdì.`, [
            q('Alla fine la signora sull’autobus…', ['non paga la multa.', 'paga la multa.', 'compra un nuovo abbonamento.'], 'ha ragione, è valido'),
            q('La signora aveva rinnovato l’abbonamento…', ['su Internet.', 'in edicola.', 'dal controllore.'], 'L’ho rinnovato on line'),
            q('Marta ha rifiutato il lavoro a Verona per…', ['un suo impegno del sabato.', 'lo stipendio troppo basso.', 'la distanza da casa.'], 'il sabato alleno la squadra delle bambine'),
            q('Nel suo lavoro attuale Marta…', ['ha ottenuto quello che ha chiesto.', 'guadagna di più.', 'lavora anche il sabato.'], 'ho chiesto di lavorare due giorni da casa, e me li hanno dati'),
            q('Il cliente telefona perché la lavastoviglie…', ['è rumorosa.', 'non è arrivata.', 'perde acqua.'], 'Fa un rumore terribile.'),
            q('Il tecnico verrà…', ['venerdì dopo le cinque.', 'giovedì mattina.', 'venerdì mattina.'], 'E va bene, facciamo venerdì.'),
          ]),
          hear('Wywiad w radiu. ' + LISTEN, `A: Bentornati a «Mestieri e passioni». Con noi c’è Silvano Greco, pescatore di Camogli, che da qualche anno porta i turisti in barca. Silvano, com’è nata questa idea?
B: Per necessità, a dire la verità. Il pesce diminuisce ogni anno. Mio padre in una notte prendeva cento chili di acciughe, io, se va bene, ne prendo venti. Con quello che guadagnavo non riuscivo più a mantenere la famiglia.
A: E allora?
B: Un’estate una coppia di tedeschi mi ha chiesto se poteva venire con me. Li ho avvertiti: si parte alle quattro del mattino, c’è odore di pesce e non c’è il bagno. Sono tornati a riva felicissimi, e mi hanno detto che dovevo farlo di mestiere.
A: Che cosa fanno i turisti a bordo?
B: Lavorano! Tirano le reti, puliscono il pesce, imparano a riconoscere le specie. Quello che è troppo piccolo si ributta in mare. Alla fine cuciniamo insieme sulla barca.
A: I suoi colleghi che cosa ne pensano?
B: All’inizio mi prendevano in giro: dicevano che ero diventato un cameriere. Oggi siamo in sei a fare questo lavoro, e due di loro ridevano più degli altri!
A: Qual è la cosa che la gente non si aspetta?
B: Il silenzio. Quando spengo il motore, all’alba, nessuno parla più. Una signora si è messa a piangere. Mi ha detto che non ricordava l’ultima volta che non aveva sentito nessun rumore.
A: Suo figlio continuerà il mestiere?
B: Studia biologia marina a Genova. Vorrebbe tornare, ma non per pescare: vuole contare i pesci, non prenderli. Forse ha ragione lui.`, [
            q('Silvano ha cominciato a portare i turisti perché…', ['la pesca non bastava più per vivere.', 'amava le lingue straniere.', 'suo padre glielo aveva consigliato.'], 'non riuscivo più a mantenere la famiglia'),
            q('Rispetto a suo padre, Silvano pesca…', ['molto meno.', 'un po’ di più.', 'la stessa quantità.'], 'io, se va bene, ne prendo venti'),
            q('La coppia di tedeschi…', ['è stata molto contenta.', 'si è lamentata dell’odore.', 'ha avuto paura del mare.'], 'Sono tornati a riva felicissimi'),
            q('Sulla barca i turisti…', ['partecipano al lavoro.', 'dormono fino a tardi.', 'guardano senza toccare niente.'], 'Tirano le reti, puliscono il pesce'),
            q('All’inizio gli altri pescatori…', ['ridevano di lui.', 'volevano lavorare con lui.', 'erano preoccupati per lui.'], 'All’inizio mi prendevano in giro'),
            q('La signora ha pianto perché…', ['era commossa dal silenzio.', 'stava male.', 'aveva freddo.'], 'non ricordava l’ultima volta che non aveva sentito nessun rumore'),
            q('Il figlio di Silvano vuole…', ['studiare i pesci.', 'pescare come il padre.', 'restare a Genova.'], 'vuole contare i pesci, non prenderli'),
          ]),
          hear(PRESENT, `Buongiorno, siete su Radio Città, ed ecco gli appuntamenti del fine settimana. Sabato mattina torna il mercatino dell’usato in piazza Cavour: più di cento bancarelle di libri, mobili e vestiti. Chi vuole vendere i propri oggetti può ancora prenotare un posto, al prezzo di quindici euro, chiamando il Comune entro venerdì a mezzogiorno. In caso di pioggia il mercatino si sposterà sotto i portici.
Domenica, invece, tutti in bicicletta! Dalle nove alle diciotto il centro sarà chiuso alle auto. I musei comunali saranno gratuiti per chi arriva su due ruote. Se non avete una bicicletta, potete prenderne una in prestito davanti alla stazione: basta lasciare un documento. I medici dell’ospedale offriranno controlli gratuiti della pressione in piazza Dante.
E per finire, una notizia per gli amanti della musica: il concerto di domenica sera al Teatro Verdi è stato rimandato, perché la cantante ha perso la voce. Chi ha già il biglietto può usarlo per la nuova data, il ventidue, oppure chiedere il rimborso alla biglietteria.`, [
            yes('Al mercatino si possono comprare mobili.', 'più di cento bancarelle di libri, mobili e vestiti'),
            no('Per vendere al mercatino non si paga niente.', 'al prezzo di quindici euro'),
            yes('Se piove, il mercatino si fa lo stesso.', 'In caso di pioggia il mercatino si sposterà sotto i portici.'),
            no('Domenica le auto possono entrare in centro nel pomeriggio.', 'Dalle nove alle diciotto il centro sarà chiuso alle auto.'),
            yes('Chi va al museo in bicicletta non paga.', 'I musei comunali saranno gratuiti per chi arriva su due ruote.'),
            no('Per prendere in prestito una bicicletta bisogna pagare quindici euro.', 'basta lasciare un documento'),
            yes('Il concerto si farà un altro giorno.', 'Chi ha già il biglietto può usarlo per la nuova data'),
            no('La cantante ha avuto un incidente.', 'la cantante ha perso la voce'),
          ]),
        ],
      },
      reading: {
        minutes: 45,
        tasks: [
          read(READ, 'La nonna su Internet', `Ines Morelli ha ottantatré anni, vive a Ferrara e fino a tre anni fa non aveva mai toccato un computer. Oggi quasi duecentomila persone guardano i suoi video, in cui insegna a rammendare un calzino, a togliere una macchia di vino o a fare i cappelletti.

Tutto è cominciato durante l’inverno in cui si è rotta una gamba. Non poteva uscire e si annoiava. Sua nipote Bianca, che studiava lontano da casa, la chiamava spesso per chiederle consigli: «Nonna, come si lava un maglione di lana?» Per non ripetere sempre le stesse cose, Bianca ha cominciato a filmarla con il telefono. Ha messo un video in rete senza dirle niente. Il giorno dopo l’avevano visto in dodicimila.

«Quando me l’ha detto, mi sono arrabbiata», racconta Ines. «Avevo il grembiule sporco!» Poi ha letto i commenti. Le scrivevano studenti, vedovi, giovani mamme. Un ragazzo di Torino le ha detto che, guardandola, gli sembrava di riavere la sua nonna. Da allora Ines risponde a tutti, ogni mattina, dalle sette alle nove, con due dita e molta pazienza.

Alcune aziende le hanno offerto dei soldi per fare pubblicità ai loro detersivi. Lei ha sempre rifiutato: «Io lavo con il sapone e l’aceto. Se dicessi il contrario, sarei una bugiarda.» Ha accettato soltanto l’invito di una scuola media, dove una volta al mese insegna ai ragazzi ad attaccare i bottoni.

Quando le chiedono se si sente sola, sorride. «Prima sì, moltissimo. Dopo la morte di mio marito parlavo con la radio. Adesso la radio non la accendo più: non ho tempo.»`, [
            q('Prima dei video, Ines…', ['non sapeva usare il computer.', 'lavorava in una scuola.', 'era già famosa.'], 'non aveva mai toccato un computer'),
            q('Bianca ha cominciato a filmare la nonna…', ['per non fare sempre le stesse domande.', 'per guadagnare soldi.', 'perché la nonna glielo aveva chiesto.'], 'Per non ripetere sempre le stesse cose'),
            q('Quando ha saputo del video, Ines all’inizio era…', ['arrabbiata.', 'felice.', 'indifferente.'], 'Quando me l’ha detto, mi sono arrabbiata'),
            q('Il ragazzo di Torino guarda i video perché Ines…', ['gli ricorda sua nonna.', 'cucina molto bene.', 'gli risponde sempre.'], 'gli sembrava di riavere la sua nonna'),
            q('Ines non fa pubblicità ai detersivi perché…', ['non vuole dire bugie.', 'la pagano poco.', 'non ha tempo.'], 'Se dicessi il contrario, sarei una bugiarda.'),
            q('Una volta al mese Ines…', ['insegna in una scuola.', 'va a trovare Bianca.', 'incontra i suoi ammiratori.'], 'una volta al mese insegna ai ragazzi ad attaccare i bottoni'),
            q('Alla fine Ines dice che la radio è spenta perché adesso…', ['è molto occupata.', 'la radio è rotta.', 'preferisce il silenzio.'], 'non ho tempo'),
          ]),
          read(PRESENT, 'Concorso «Un racconto in cucina»', `La casa editrice Pentole & Parole organizza la terza edizione del concorso «Un racconto in cucina». Possono partecipare tutti i maggiorenni, di qualsiasi nazionalità, purché scrivano in italiano. Chi ha vinto una delle edizioni precedenti non può partecipare di nuovo.

Ogni partecipante può inviare un solo racconto, mai pubblicato prima, di massimo cinque pagine. La storia deve svolgersi, almeno in parte, in una cucina. Sono graditi il ricordo personale e la fantasia; non si accettano ricette senza racconto.

I testi vanno spediti per e-mail entro il 31 marzo, insieme a una copia del documento d’identità. La partecipazione è gratuita. Una giuria di cinque lettori, scelti tra gli abbonati della nostra rivista, sceglierà venti racconti; tra questi, lo scrittore Aldo Ferri indicherà i tre vincitori.

Il primo premio è un fine settimana per due persone in un agriturismo umbro; il secondo e il terzo, un corso di cucina. I venti racconti finalisti saranno pubblicati in un libro, in vendita da ottobre. I vincitori riceveranno una telefonata entro il 15 giugno e dovranno essere presenti alla premiazione, a Perugia, il 5 luglio. Le spese di viaggio sono a carico dei partecipanti.`, [
            yes('Possono partecipare anche gli stranieri.', 'di qualsiasi nazionalità'),
            no('Chi ha già vinto può partecipare un’altra volta.', 'Chi ha vinto una delle edizioni precedenti non può partecipare di nuovo.'),
            no('Si possono mandare due racconti.', 'Ogni partecipante può inviare un solo racconto'),
            yes('La storia deve parlare, in qualche momento, di una cucina.', 'La storia deve svolgersi, almeno in parte, in una cucina.'),
            no('Per partecipare si paga una piccola somma.', 'La partecipazione è gratuita.'),
            yes('Lo scrittore Aldo Ferri sceglie i vincitori.', 'lo scrittore Aldo Ferri indicherà i tre vincitori'),
            yes('Venti racconti usciranno in un libro.', 'I venti racconti finalisti saranno pubblicati in un libro'),
            no('La casa editrice paga il viaggio a Perugia.', 'Le spese di viaggio sono a carico dei partecipanti.'),
          ]),
          read('To opowiadanie jest pomieszane: pierwszy fragment to A. Ustal kolejność pozostałych.', 'La chiave', `A. Ieri sera, tornando dal lavoro, la signora Pini si è accorta di non avere più le chiavi di casa.

B. Lui le ha dato una sedia e un bicchiere d’acqua, e insieme hanno telefonato a un fabbro, che però non poteva arrivare prima delle undici.

C. Ha cercato nella borsa e nelle tasche del cappotto, ma non c’erano. Allora ha suonato al vicino, il signor Orsi.

D. Quando finalmente il fabbro ha aperto la porta, le chiavi erano lì, sul tavolo dell’ingresso: la signora Pini, quella mattina, le aveva semplicemente dimenticate.

E. Nell’attesa hanno cucinato gli spaghetti e hanno scoperto che, dopo dodici anni nello stesso palazzo, avevano la stessa passione: il tango.`, [
            q('Il secondo testo è…', ['C', 'B', 'D', 'E'], 'Allora ha suonato al vicino, il signor Orsi.'),
            q('Il terzo testo è…', ['B', 'C', 'D', 'E'], 'Lui le ha dato una sedia e un bicchiere d’acqua'),
            q('Il quarto testo è…', ['E', 'B', 'C', 'D'], 'Nell’attesa hanno cucinato gli spaghetti'),
            q('L’ultimo testo è…', ['D', 'B', 'C', 'E'], 'Quando finalmente il fabbro ha aperto la porta'),
          ]),
        ],
      },
      language: {
        minutes: 45,
        tasks: [
          gaps('Wybierz właściwy rodzajnik lub przyimek.', 'Un luogo speciale', `Quando ho bisogno {di|a|da#avere bisogno di} pace, vado {in|a|nella#andare in un bosco} un piccolo bosco vicino {a|di|da#vicino a} casa mia. Ci arrivo {in|con|su#in dieci minuti: w dziesięć minut} dieci minuti. {All’|Nell’|Dall’#a + l’inizio} inizio del sentiero c’è una vecchia fontana, costruita {dai|dei|con#strona bierna: da + i monaci} monaci tre secoli fa. {Tra|Da|Per#między: tra} gli alberi si sentono gli uccelli. Resto lì {per|da|in#jak długo: per} un’ora, seduta {su|a|da#su una pietra} una pietra, e penso {ai|sui|dei#pensare a + i} miei figli lontani. Poi torno {a|in|da#a casa} casa più leggera.`),
          gaps('Wybierz właściwy czas i formę czasownika.', 'Da Napoli a New York', `Antonio {è nato|ha nato|nasceva#nascere z essere} a Napoli nel 1950. Suo padre {faceva|ha fatto|farebbe#stałe zajęcie: imperfetto} il sarto e la famiglia {viveva|ha vissuto|vivrà#opis: imperfetto} in due stanze. A diciotto anni Antonio {ha deciso|decideva|ha deciduto#decidere → deciso} di partire. Quando {è arrivato|arrivava|ha arrivato#arrivare z essere} a New York, non {conosceva|conosca|conoscerà#stan: imperfetto} nessuno. Per anni {ha lavato|laverà|è lavato#zamknięty okres: passato prossimo} i piatti in un ristorante. La sera studiava, perché {voleva|vorrebbe|vuole#w przeszłości: imperfetto} aprire un negozio. Oggi ha tre sartorie. «Se potessi, {tornerei|tornerò|tornavo#se potessi → condizionale} a Napoli domani», dice sempre, «ma i miei nipoti {vivono|vivevano|vivessero#dziś: presente} qui.»`),
          gaps('Wybierz właściwy zaimek.', 'Una sorpresa', `Domani è l’anniversario dei miei genitori. {Gli|Lo|Le#im: gli (mówione) = a loro} vogliamo fare una sorpresa. Mia sorella ha prenotato un ristorante: {l’|gli|ne#ristorante: lo → l’} ha trovato su Internet. Mio padre non sa niente, ma mia madre è curiosa e {ci|li|la#nam: ci} fa mille domande. «Dove andiamo? Chi {ci|si|ne#tam: ci} sarà?» Io {le|la|gli#jej: le} ho detto di mettersi un vestito elegante. Il regalo? {Glielo|Gliela|Ce lo#regalo + im: glielo} daremo alla fine della cena. È una fotografia {in cui|che|di cui#na której: in cui} siamo tutti insieme, al mare, trent’anni fa. {Ne|La|Ci#kopie: ne} abbiamo fatte due copie, così anche noi {ne|la|lo#una (di esse): ne} avremo una.`),
          gaps(FILL, 'Il parco della Gola Rossa', `L’associazione «Passi lenti» {organizza|inventa|costruisce} per sabato una passeggiata nel parco della Gola Rossa. L’{appuntamento|orologio|argomento} è alle nove davanti al bar. Il percorso è facile e {adatto|capace|bravo#adatto a: odpowiedni dla} anche ai bambini, {purché|perché|benché#pod warunkiem, że: purché + congiuntivo} siano abituati a camminare. {Si consiglia|Si consigliano|È consiglia#si + l. poj.} di portare acqua e scarpe pesanti. {Durante|Mentre|Intanto#durante + rzeczownik} la pausa pranzo una guida parlerà degli animali {che|cui|chi} vivono nel parco. La quota di {iscrizione|scrittura|descrizione} è di cinque euro. In {caso|modo|momento} di pioggia la gita sarà {rimandata|rimasta|ritornata} alla settimana dopo.`),
        ],
      },
      writing: {
        minutes: 60,
        tasks: [
          write('Descrivi un avvenimento importante della tua vita: quando e dove è successo, chi c’era, come ti sei sentita e perché lo ricordi ancora. Devi scrivere da 100 a 120 parole.', 100, 'Opisz ważne wydarzenie z życia: kiedy, gdzie, kto był, jak się czułaś i dlaczego to pamiętasz. Od 100 do 120 słów.', [
            'Kiedy i gdzie',
            'Kto był i co się wydarzyło, po kolei',
            'Opis miejsca lub atmosfery w imperfetto',
            'Uczucia',
            'Dlaczego to ważne do dziś',
          ], `Un giorno che non dimenticherò mai è quello in cui è nata mia figlia, il 3 febbraio di ventisei anni fa. Nevicava da due giorni e le strade erano bloccate. Alle quattro del mattino ho svegliato mio marito, ma la macchina non partiva. Allora è andato a chiamare il nostro vicino, un contadino che aveva un trattore. Siamo arrivati all’ospedale così, sotto la neve, coperti con tre cappotti! Avevo paura, ma ridevo anche. Mia figlia è nata due ore dopo. Quando l’ho presa in braccio, mi sono sentita la persona più ricca del mondo. Ogni anno, a febbraio, telefoniamo a quel vicino per ringraziarlo. Quel giorno ho capito che, anche nei momenti difficili, c’è sempre qualcuno che può aiutarti.`),
          write('«Cara Maria, vorrei imparare a suonare uno strumento, ma ho paura di essere troppo vecchia. Tu che cosa faresti? Un saluto, Valeria» Rispondi a Valeria: dalle un consiglio, spiega perché e invitala a raccontarti che cosa decide. Devi scrivere da 50 a 80 parole.', 50, 'Odpowiedz Valerii, która boi się, że jest za stara na naukę gry na instrumencie: doradź, uzasadnij i poproś, by dała znać, co postanowiła. Od 50 do 80 słów.', [
            'Rada (al tuo posto, secondo me, dovresti…)',
            'Uzasadnienie lub przykład',
            'Prośba, by dała znać, co postanowiła',
            'Powitanie i pożegnanie',
          ], `Cara Valeria,

che bella idea! Secondo me non sei affatto troppo vecchia. Al tuo posto, io comincerei subito. Mia zia ha preso la prima lezione di pianoforte a sessantacinque anni e adesso suona ogni giorno. Dovresti scegliere uno strumento che ti piace davvero e trovare un insegnante paziente. All’inizio sarà difficile, ma ti divertirai molto. Fammi sapere che cosa decidi!

Un abbraccio,
Maria`),
        ],
      },
      speaking: {
        minutes: 10,
        tasks: [
          interview(['Buongiorno. Parliamo di come passa il tempo libero. Che cosa le piace fare?', 'Ha sempre avuto questi interessi, o da giovane faceva altre cose?', 'Secondo lei, oggi la gente ha più o meno tempo libero di una volta? Perché?', 'Se avesse una settimana tutta per sé, che cosa farebbe?'], [
            'Rozmowa trwała co najmniej dwie–trzy minuty',
            'Druga odpowiedź jest w imperfetto',
            'W trzeciej jest opinia z uzasadnieniem',
            'Ostatnia jest w trybie warunkowym',
          ], `Mi piace molto lavorare in giardino. Ho dei pomodori, delle rose e un piccolo albero di mele. Inoltre studio l’italiano due volte alla settimana, e questo mi diverte tantissimo.

Da giovane avevo altri interessi. Giocavo a pallavolo e andavo spesso a ballare. Quando sono nati i miei figli, non avevo più un minuto libero.

Secondo me abbiamo più tempo di una volta, perché abbiamo la lavatrice, la macchina e i negozi sempre aperti. Però lo usiamo male: passiamo ore davanti al telefono e poi diciamo che non abbiamo tempo.

Se avessi una settimana tutta per me, andrei in Liguria, da sola. Camminerei ogni mattina vicino al mare e la sera leggerei un libro senza guardare l’orologio.`),
          talk('Parla di una persona che ha avuto un ruolo importante nella tua vita. Descrivila e spiega che cosa ti ha insegnato.', { seconds: 110 }, 'Mów przez około dwie minuty o kimś, kto odegrał ważną rolę w twoim życiu: opisz tę osobę i powiedz, czego cię nauczyła.', [
            'Kim jest i skąd ją znasz',
            'Wygląd i charakter',
            'Konkretne zdarzenie',
            'Czego cię nauczyła',
          ], `Vorrei parlare della mia prima direttrice, la signora Halina. L’ho conosciuta quando avevo ventitré anni e cominciavo a lavorare in banca. Era una donna alta, sempre elegante, con una voce molto bassa. Tutti avevano un po’ paura di lei.

Il secondo mese ho fatto un errore grave: ho mandato dei soldi sul conto sbagliato. Ero disperata e pensavo di perdere il posto. Sono andata nel suo ufficio a dirglielo. Lei mi ha guardata e mi ha chiesto: «Perché me lo dice?» Ho risposto che non volevo che lo scoprisse un altro. Allora ha sorriso e mi ha detto: «Gli errori li fanno tutti. A dirli sono in pochi.» Poi abbiamo risolto il problema insieme.

Da lei ho imparato che è meglio ammettere uno sbaglio subito. È una cosa che ho cercato di insegnare anche ai miei figli. La signora Halina oggi ha ottantasei anni e ci sentiamo ancora a Natale.`),
        ],
      },
    },
  },
  {
    id: 'it-b1-2',
    level: 'B1',
    parts: {
      listening: {
        minutes: 30,
        tasks: [
          hear('Krótkie dialogi. ' + LISTEN, `A: Pronto, vorrei disdire la prenotazione per sabato, a nome Galli.
B: Mi dispiace, signore, ma mancano meno di due giorni: perde la metà del prezzo.
A: Ma mio figlio ha la varicella!
B: Capisco. Guardi, posso fare un’eccezione: spostiamo il soggiorno a un’altra data, senza costi.
A: Davvero? Grazie, allora facciamo a maggio.
C: Hai visto il nuovo direttore? Mi sembra simpatico.
D: Mah, a me non convince. Ha detto che ci ascolterà, ma alla riunione ha parlato solo lui.
C: Dagli tempo, è arrivato lunedì!
E: Scusi, questa giacca è in saldo?
F: Sì, il prezzo sull’etichetta è quello vecchio. Deve togliere il trenta per cento.
E: Ah, bene. Però manca un bottone.
F: Gliene attacco uno io in cinque minuti. Oppure le faccio un altro cinque per cento di sconto.
E: Preferisco il bottone, io non so cucire!`, [
            q('Il signor Galli non può partire perché…', ['suo figlio è malato.', 'deve lavorare.', 'l’albergo è pieno.'], 'mio figlio ha la varicella'),
            q('Alla fine il signor Galli…', ['cambia la data.', 'perde metà dei soldi.', 'riceve un rimborso.'], 'spostiamo il soggiorno a un’altra data, senza costi'),
            q('Secondo la seconda persona, il nuovo direttore…', ['non ha ascoltato i colleghi.', 'è molto simpatico.', 'è arrivato in ritardo.'], 'alla riunione ha parlato solo lui'),
            q('Il direttore lavora lì da…', ['pochi giorni.', 'qualche mese.', 'un anno.'], 'è arrivato lunedì'),
            q('La giacca costa…', ['meno del prezzo sull’etichetta.', 'il prezzo sull’etichetta.', 'più del prezzo sull’etichetta.'], 'Deve togliere il trenta per cento.'),
            q('La cliente sceglie…', ['di far attaccare il bottone.', 'un altro sconto.', 'un’altra giacca.'], 'Preferisco il bottone'),
          ]),
          hear('Wywiad w radiu. ' + LISTEN, `A: Oggi parliamo di treni. O meglio, di chi sui treni ci vive. Michela Donati, capotreno da quindici anni sulla linea Milano-Lecce. Michela, quanti chilometri ha fatto?
B: Ho provato a calcolarlo: circa due milioni. È come andare sulla luna e tornare, più di due volte. Però senza mai uscire dall’Italia!
A: Com’è una sua giornata tipo?
B: Non esiste. Posso cominciare alle cinque del mattino o alle sette di sera. Dormo fuori casa due o tre notti alla settimana. Quando mio figlio era piccolo è stata dura: gli lasciavo dei biglietti nascosti in casa, uno per ogni giorno.
A: La gente si comporta bene?
B: In generale sì. Chi non ha il biglietto trova scuse meravigliose. Un signore mi ha detto che il cane gliel’aveva mangiato. Il cane era lì, sotto il sedile, e sembrava offeso!
A: E lei gli ha fatto la multa?
B: Certo. Però ho dato un biscotto al cane.
A: C’è un episodio che non dimentica?
B: Una notte di neve siamo rimasti fermi in campagna per sei ore. Niente riscaldamento, i telefoni scarichi. Dopo un po’ una signora ha tirato fuori un panettone, un altro del vino, un ragazzo la chitarra. Alle quattro del mattino cantavamo tutti. Quando siamo arrivati, nessuno si è lamentato. Tre di loro, l’anno dopo, mi hanno invitata al loro matrimonio… cioè, due si sposavano e uno faceva il testimone!
A: Che cosa direbbe a chi vuole fare questo lavoro?
B: Che deve amare le persone più dei treni. I treni, alla fine, sono tutti uguali.`, [
            q('In quindici anni Michela ha viaggiato…', ['circa due milioni di chilometri.', 'in molti Paesi stranieri.', 'meno di quanto pensava.'], 'circa due milioni'),
            q('Il lavoro di Michela ha orari…', ['irregolari.', 'sempre uguali.', 'solo notturni.'], 'Posso cominciare alle cinque del mattino o alle sette di sera.'),
            q('Quando il figlio era piccolo, Michela…', ['gli lasciava dei messaggi.', 'lo portava sul treno.', 'non lavorava.'], 'gli lasciavo dei biglietti nascosti in casa'),
            q('Il signore con il cane…', ['ha pagato la multa.', 'aveva il biglietto.', 'è sceso dal treno.'], 'Certo. Però ho dato un biscotto al cane.'),
            q('La notte della neve i passeggeri…', ['hanno fatto festa insieme.', 'hanno protestato.', 'hanno camminato fino alla stazione.'], 'Alle quattro del mattino cantavamo tutti.'),
            q('Dopo quella notte, due passeggeri…', ['si sono sposati.', 'hanno scritto una canzone.', 'hanno chiesto un rimborso.'], 'due si sposavano e uno faceva il testimone'),
            q('Per fare questo lavoro, secondo Michela, bisogna…', ['amare la gente.', 'conoscere bene i treni.', 'non avere figli.'], 'deve amare le persone più dei treni'),
          ]),
          hear(PRESENT, `Benvenuti all’audioguida di Palazzo Orsini. Premete il numero due quando entrate nella sala successiva. Il palazzo fu costruito nel 1580 per una famiglia di commercianti di seta. Nel Settecento diventò una scuola, e durante la guerra un ospedale. Dal 1975 è un museo.
Vi trovate ora nella sala della musica. Guardate il soffitto: gli angeli suonano strumenti che oggi non esistono più. L’angelo a destra della finestra, invece, non suona niente: il pittore morì prima di finire il lavoro, e nessuno ha mai voluto completarlo.
Il pianoforte al centro della sala non è originale. È stato regalato al museo da una signora inglese che, da bambina, aveva vissuto qui con il padre medico. Ogni primo giovedì del mese, alle diciotto, un allievo del conservatorio lo suona per i visitatori. Il concerto è compreso nel biglietto.
Prima di lasciare la sala, avvicinatevi alla porta di legno a sinistra. Se guardate bene, vedrete dei piccoli segni. Li facevano gli studenti, per contare i giorni che mancavano alle vacanze. Per favore, non aggiungete i vostri! La visita continua al secondo piano. Chi non può fare le scale può chiedere al personale di usare l’ascensore.`, [
            no('Il palazzo fu costruito come scuola.', 'fu costruito nel 1580 per una famiglia di commercianti di seta'),
            yes('Durante la guerra nel palazzo c’erano dei malati.', 'durante la guerra un ospedale'),
            yes('Il soffitto della sala della musica non è stato finito.', 'il pittore morì prima di finire il lavoro'),
            no('Il pianoforte è del 1580.', 'Il pianoforte al centro della sala non è originale.'),
            yes('Una volta al mese si può ascoltare un concerto.', 'Ogni primo giovedì del mese'),
            no('Per il concerto si paga un altro biglietto.', 'Il concerto è compreso nel biglietto.'),
            yes('I segni sulla porta sono stati fatti da studenti.', 'Li facevano gli studenti, per contare i giorni che mancavano alle vacanze.'),
            no('Nel palazzo non c’è l’ascensore.', 'può chiedere al personale di usare l’ascensore'),
          ]),
        ],
      },
      reading: {
        minutes: 45,
        tasks: [
          read(READ, 'Il paese che ha spento i telefoni', `Dalle sette alle nove di sera, a Castelvento, i telefoni non squillano. Non perché manchi il segnale: gli abitanti li mettono, uno sopra l’altro, in una cesta all’ingresso di casa. L’iniziativa si chiama «Due ore vere» ed è nata un anno fa nella scuola elementare del paese.

La maestra, Lucia Bruni, aveva chiesto ai suoi alunni di disegnare la famiglia a cena. «Su ventidue disegni, in diciassette c’era almeno un telefono in mano a un adulto», racconta. «Un bambino aveva disegnato la madre senza faccia, solo con i capelli e lo schermo.» La maestra ha appeso i disegni in municipio, senza commenti. I genitori sono rimasti in silenzio per un bel po’.

Dopo qualche settimana il sindaco ha proposto a tutti di provare: due ore senza telefono, ogni sera, per un mese. Nessun obbligo e nessun controllo. Hanno aderito sessanta famiglie su novanta. I primi giorni non sono stati facili. «Non sapevamo che cosa dirci», ammette Stefano, padre di due adolescenti. «Mia figlia mi ha chiesto se doveva andare in un’altra stanza.» Poi hanno ricominciato a giocare a carte e a litigare, «ma guardandoci in faccia».

Passato il mese, quasi tutti hanno continuato. Il bar della piazza ha comprato dei giochi da tavolo; la biblioteca ha dovuto prolungare l’orario. Certo, c’è chi non è d’accordo: alcuni negozianti temono di perdere clienti che ordinano la sera, e un gruppo di ragazzi ha scritto al sindaco che le regole dovrebbero valere anche per gli adulti in ufficio.

L’idea sta facendo il giro d’Italia, e un’azienda ha perfino creato un’applicazione che aiuta a spegnere il telefono. La maestra Lucia ride: «Una cesta costa tre euro e non ha bisogno di aggiornamenti.»`, [
            q('A Castelvento, dalle sette alle nove di sera, gli abitanti…', ['mettono via i telefoni.', 'non hanno il segnale.', 'non possono uscire.'], 'gli abitanti li mettono, uno sopra l’altro, in una cesta'),
            q('L’idea è nata da…', ['i disegni dei bambini.', 'una legge del Comune.', 'un’applicazione.'], 'aveva chiesto ai suoi alunni di disegnare la famiglia a cena'),
            q('Vedendo i disegni, i genitori…', ['hanno riflettuto.', 'si sono arrabbiati con la maestra.', 'hanno riso.'], 'I genitori sono rimasti in silenzio per un bel po’.'),
            q('Partecipare all’iniziativa era…', ['una scelta libera.', 'obbligatorio.', 'possibile solo per chi aveva figli.'], 'Nessun obbligo e nessun controllo.'),
            q('I primi giorni, in casa di Stefano,…', ['c’era imbarazzo.', 'tutti si divertivano.', 'nessuno litigava.'], 'Non sapevamo che cosa dirci'),
            q('Alcuni ragazzi pensano che…', ['anche gli adulti dovrebbero rispettare regole simili.', 'due ore siano poche.', 'il bar debba chiudere prima.'], 'le regole dovrebbero valere anche per gli adulti in ufficio'),
            q('La maestra trova l’applicazione…', ['inutile.', 'molto utile.', 'troppo cara.'], 'Una cesta costa tre euro e non ha bisogno di aggiornamenti.'),
          ]),
          read(PRESENT, 'Regolamento dell’orto comune', `Il Comune mette a disposizione dei cittadini quaranta piccoli orti di trenta metri quadrati ciascuno. Possono fare domanda i residenti che hanno più di diciotto anni e non possiedono già un terreno. Hanno la precedenza i pensionati e le famiglie con figli piccoli.

L’orto viene assegnato per tre anni. Il contributo è di 40 euro all’anno e comprende l’acqua; gli attrezzi, invece, sono a carico degli ortisti. È possibile coltivare verdura, fiori ed erbe aromatiche, ma non alberi. È vietato usare prodotti chimici e vendere ciò che si raccoglie: si può regalare o scambiare.

L’orto è aperto dall’alba al tramonto. I cani possono entrare solo al guinzaglio. Chi va in vacanza deve trovare qualcuno che si occupi delle piante: un orto abbandonato per più di due mesi viene dato a un’altra persona.

Ogni primo sabato del mese gli ortisti puliscono insieme gli spazi comuni. Chi non può partecipare è pregato di avvertire. A settembre si organizza una cena con i prodotti dell’orto, aperta a tutto il quartiere.`, [
            no('Chi ha già un terreno può chiedere un orto.', 'non possiedono già un terreno'),
            yes('I pensionati sono favoriti.', 'Hanno la precedenza i pensionati'),
            yes('L’acqua è compresa nel prezzo.', 'Il contributo è di 40 euro all’anno e comprende l’acqua'),
            no('Il Comune fornisce gli attrezzi.', 'gli attrezzi, invece, sono a carico degli ortisti'),
            no('Si possono piantare alberi da frutto.', 'ma non alberi'),
            yes('È permesso regalare la verdura.', 'si può regalare o scambiare'),
            yes('Dopo due mesi di abbandono si perde l’orto.', 'un orto abbandonato per più di due mesi viene dato a un’altra persona'),
            no('Alla cena di settembre partecipano solo gli ortisti.', 'aperta a tutto il quartiere'),
          ]),
          read('To opowiadanie jest pomieszane: pierwszy fragment to A. Ustal kolejność pozostałych.', 'Il cappotto', `A. L’inverno scorso ho comprato un cappotto usato al mercato. Era verde, di lana, e costava solo venti euro.

B. Ho fatto il numero, e mi ha risposto una voce giovane. Il nonno che l’aveva scritto era morto da due anni, ma sua nipote non sapeva niente di quel biglietto.

C. Arrivata a casa, ho messo una mano in tasca e ho trovato un foglietto piegato in quattro.

D. Da allora ci scriviamo spesso, e a dicembre le ho portato il cappotto: le stava meglio che a me.

E. C’erano scritte solo tre parole, «Chiamala, ti prego», e un numero di telefono.`, [
            q('Il secondo testo è…', ['C', 'B', 'D', 'E'], 'ho trovato un foglietto piegato in quattro'),
            q('Il terzo testo è…', ['E', 'B', 'C', 'D'], 'e un numero di telefono'),
            q('Il quarto testo è…', ['B', 'C', 'D', 'E'], 'Ho fatto il numero, e mi ha risposto una voce giovane.'),
            q('L’ultimo testo è…', ['D', 'B', 'C', 'E'], 'Da allora ci scriviamo spesso'),
          ]),
        ],
      },
      language: {
        minutes: 45,
        tasks: [
          gaps('Wybierz właściwy rodzajnik lub przyimek.', 'Una libreria sull’acqua', `{A|In|Da#miasto: a Venezia} Venezia, {nel|al|sul#in + il quartiere} quartiere Castello, c’è una libreria molto particolare. {I|Gli|Le#libri: i} libri sono dentro vecchie barche e vasche {da|di|per#vasca da bagno: przeznaczenie} bagno, per proteggerli {dall’|all’|dell’#proteggere da} acqua alta. Il proprietario ha avuto l’idea {dopo|fa|prima} una grande inondazione, in cui aveva perso metà {dei|dai|i#metà di + i} suoi volumi. {Sul|Nel|Al#su + il retro} retro c’è una scala fatta {di|a|per#materiał: fatto di} libri rovinati: si può salire {per|di|da#cel: per vedere} vedere il canale. {Tra|Su|Verso#wśród: tra} i clienti ci sono anche quattro gatti.`),
          gaps('Wybierz właściwy czas i formę czasownika.', 'La scelta di Rita', `Rita {lavorava|ha lavorato|lavorerà#wtedy, w tle: imperfetto} in un grande ufficio quando un giorno il suo capo le {ha detto|diceva|dirà#jednorazowo: passato prossimo}: «Lei è troppo gentile per questo lavoro.» {Si è offesa|Si offendeva|Ha offeso#offendersi z essere} molto. Quella notte non {ha dormito|dormirebbe|è dormita#dormire z avere}. La mattina dopo, mentre {beveva|ha bevuto|beva#mentre + czynność w toku: imperfetto} il caffè, {ha capito|capiva|è capita#nagle: passato prossimo} che il capo aveva ragione. Oggi Rita {è|era|sia#dziś: presente} infermiera. «{Avrei dovuto|Dovrò|Devo#żal, że nie wcześniej: condizionale passato} farlo prima», dice. «Spero che anche mia figlia {trovi|trova|trovare#sperare che + congiuntivo} la sua strada. L’anno prossimo {finirà|finiva|ha finito#przyszłość} la scuola.»`),
          gaps('Wybierz właściwy zaimek.', 'Il vecchio motorino', `Mio nonno aveva un motorino a {cui|che|chi#a cui teneva: do którego był przywiązany} teneva moltissimo. Quando ho compiuto sedici anni, {me l’|mi|glielo#mi + lo → me l’} ha regalato. «{Te lo|Ti|Te la#ti + lo → te lo} do, ma devi {trattarlo|trattarla|trattargli#motorino: lo} bene», mi ha detto. Io {gli|lo|le#nonno: gli} ho promesso di stare attento. Dopo una settimana sono caduto e {mi|ci|lo#farsi male: io mi sono fatto male} sono fatto male. Il nonno non {si è|ha|se#arrabbiarsi: si è arrabbiato} arrabbiato: {mi|me|ci#mnie: mi} ha insegnato a riparare le cose. Da allora lo ripariamo insieme. {Ne|Ci|Lo#di riparare: ne parliamo} parliamo ancora oggi, e lui dice che è stata la caduta {più|tanto|meglio} utile della mia vita.`),
          gaps(FILL, 'Cercasi volontari', `La nostra associazione {cerca|aspetta di|domanda} volontari che abbiano voglia di {fare|dare|prendere#fare compagnia a} compagnia agli anziani del quartiere. Non è {necessario|bisogno|obbligo#non è necessario + bezokolicznik} avere esperienza: bastano due ore {alla|dalla|sulla#razy w tygodniu: alla settimana} settimana e un po’ di pazienza. {Prima|Avanti|Davanti#prima di + bezokolicznik} di cominciare, i volontari {seguono|camminano|vanno#seguire un corso} un breve corso. Molti di loro raccontano di aver {ricevuto|chiesto|perso} più di quanto hanno dato. {Se|Che|Quanto} siete interessati, {scriveteci|scrivetegli|scriverci#tryb rozkazujący, voi + ci} oppure venite a trovarci. L’ufficio è aperto tutti i giorni {tranne|senza|fuori#oprócz: tranne} il mercoledì.`),
        ],
      },
      writing: {
        minutes: 60,
        tasks: [
          write('Racconta un viaggio in cui qualcosa è andato storto: dove andavi, che cosa è successo, come hai risolto il problema e che cosa hai imparato. Devi scrivere da 100 a 120 parole.', 100, 'Opowiedz o podróży, w której coś poszło nie tak: dokąd jechałaś, co się stało, jak sobie poradziłaś i czego cię to nauczyło. Od 100 do 120 słów.', [
            'Dokąd, kiedy i z kim',
            'Co poszło nie tak',
            'Jak rozwiązałaś problem',
            'Uczucia lub opis sytuacji w imperfetto',
            'Czego się nauczyłaś',
          ], `Tre anni fa sono partita per la Sardegna con la mia amica Ewa. Avevamo prenotato tutto con molta cura. All’aeroporto di Cagliari, però, la mia valigia non è arrivata. Dentro c’erano i vestiti, le medicine e persino le chiavi di casa! All’inizio ero disperata e volevo tornare indietro. Ewa, invece, rideva: «Finalmente viaggi leggera!» Siamo andate al mercato e con cinquanta euro ho comprato due vestiti, un costume e un cappello di paglia. Una farmacista gentilissima ha telefonato al mio medico in Polonia. La valigia è arrivata il giorno prima della partenza, e non l’ho nemmeno aperta. Da quella vacanza ho imparato che si può vivere benissimo con poche cose. Adesso viaggio sempre con uno zaino piccolo.`),
          write('«Cara Maria, mio figlio di vent’anni vuole lasciare l’università per aprire un bar con un amico. Sono preoccupata. Tu che cosa ne pensi? Paola» Rispondi a Paola: di’ che cosa ne pensi, dalle un consiglio e proponile di parlarne insieme. Devi scrivere da 50 a 80 parole.', 50, 'Odpowiedz Paoli, której syn chce rzucić studia i otworzyć bar: powiedz, co o tym myślisz, doradź i zaproponuj rozmowę. Od 50 do 80 słów.', [
            'Twoje zdanie z uzasadnieniem',
            'Rada',
            'Propozycja spotkania lub telefonu',
            'Powitanie i pożegnanie',
          ], `Cara Paola,

capisco che tu sia preoccupata, ma non credo che sia una tragedia. Al tuo posto, prima di tutto lo ascolterei senza arrabbiarmi. Poi gli proporrei di lavorare in un bar per sei mesi, senza lasciare subito l’università: così capirebbe se gli piace davvero. Ti va di parlarne davanti a un caffè? Sono libera giovedì pomeriggio.

Ti abbraccio forte,
Maria`),
        ],
      },
      speaking: {
        minutes: 10,
        tasks: [
          interview(['Buongiorno. Parliamo di cucina. Chi cucina a casa sua?', 'Mi racconti un piatto tipico della sua regione: come si prepara?', 'Le abitudini a tavola sono cambiate rispetto a quando era bambina?', 'Che cosa direbbe a un italiano per convincerlo a visitare il suo Paese?'], [
            'Rozmowa trwała co najmniej dwie–trzy minuty',
            'W drugiej odpowiedzi kroki są po kolei (prima, poi, alla fine)',
            'W trzeciej jest porównanie przeszłości z teraźniejszością',
            'W ostatniej są co najmniej dwa argumenty',
          ], `A casa mia cucino soprattutto io, ma mio marito prepara la colazione la domenica. Mia figlia, invece, sa fare solo la pasta!

Il piatto più famoso sono i pierogi. Prima si prepara la pasta con farina, acqua e un uovo. Poi si fa il ripieno con patate, formaggio e cipolla. Si tagliano dei cerchi, si mette il ripieno al centro e si chiudono bene. Alla fine si fanno bollire per cinque minuti e si servono con il burro.

Sì, sono cambiate molto. Quando ero bambina mangiavamo sempre insieme, alle due. Adesso ognuno ha i suoi orari e ci sediamo a tavola tutti insieme soltanto la domenica.

Gli direi che la Polonia è più verde e più varia di quanto pensi: abbiamo il mare, le montagne e città bellissime. E poi si mangia bene e si spende poco!`),
          talk('Secondo te, è meglio viaggiare da soli o in compagnia? Spiega il tuo punto di vista e racconta un’esperienza.', { seconds: 110 }, 'Mów przez około dwie minuty: lepiej podróżować samemu czy w towarzystwie? Uzasadnij i opowiedz o własnym doświadczeniu.', [
            'Jasno wyrażone zdanie',
            'Zalety i wady obu możliwości',
            'Własne doświadczenie',
            'Zakończenie',
          ], `È una domanda difficile, perché mi piacciono tutti e due i modi di viaggiare. Però, se devo scegliere, preferisco viaggiare in compagnia.

Viaggiare da soli ha dei vantaggi: si è liberi, non si deve discutere su dove mangiare e si conoscono più persone. L’ho fatto una volta, due anni fa. Sono andata a Firenze da sola per una settimana, per frequentare un corso di italiano. È stato bello, ho parlato molto e ho visitato i musei con calma.

La sera, però, mi mancava qualcuno. Ricordo che un giorno ho visto un tramonto meraviglioso da Piazzale Michelangelo. Mi sono girata per dire «che bello!», ma accanto a me non c’era nessuno. In quel momento ho capito che per me la bellezza va divisa con gli altri.

Naturalmente la compagnia deve essere quella giusta. Con una persona che si lamenta sempre, è meglio restare a casa!`),
        ],
      },
    },
  },
];
