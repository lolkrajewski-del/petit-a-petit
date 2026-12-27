// Italian practice exams, A1 and A2: two papers each.
import { q, hear, read, gaps, write, interview, talk } from '../exam-kit.js';

const LISTEN = 'Posłuchaj, a potem dokończ zdania.';
const READ = 'Przeczytaj, a potem odpowiedz na pytania.';
const NEXT = 'Który tekst jest dalszym ciągiem? Wybierz literę.';
const FILL = 'Uzupełnij tekst: wybierz właściwe słowo.';

export const A1 = [
  {
    id: 'it-a1-1',
    level: 'A1',
    parts: {
      listening: {
        minutes: 25,
        tasks: [
          hear('Trzy krótkie rozmowy i ogłoszenie. ' + LISTEN, `A: Buongiorno, un biglietto per Firenze, per favore.
B: Andata e ritorno?
A: No, solo andata. A che ora parte il treno?
B: Alle nove e venti, dal binario sei. Sono dodici euro.
C: Attenzione, prego. Il supermercato chiude tra quindici minuti. Oggi le mele costano solo un euro al chilo. Vi ricordiamo che domani, domenica, siamo aperti dalle nove alle tredici.
D: Scusi, c’è una farmacia qui vicino?
E: Sì, vada dritto e poi giri a sinistra. È accanto alla banca.
D: Grazie! È lontano?
E: No, cinque minuti a piedi.
F: Ciao Anna, andiamo al cinema stasera?
G: Stasera no, sono stanca. Domani sera?
F: Va bene, domani alle otto. Ti aspetto davanti al cinema.`, [
            q('Il signore compra un biglietto…', ['di sola andata.', 'di andata e ritorno.', 'per due persone.'], 'No, solo andata.'),
            q('Il treno per Firenze parte alle…', ['9:20.', '9:12.', '6:20.'], 'Alle nove e venti, dal binario sei.'),
            q('Domenica il supermercato è…', ['aperto la mattina.', 'chiuso.', 'aperto tutto il giorno.'], 'siamo aperti dalle nove alle tredici'),
            q('La signora cerca…', ['una farmacia.', 'una banca.', 'un cinema.'], 'c’è una farmacia qui vicino?'),
            q('La farmacia è…', ['vicino alla banca.', 'davanti al cinema.', 'a destra.'], 'È accanto alla banca.'),
            q('Anna va al cinema…', ['domani sera.', 'stasera.', 'domenica.'], 'Va bene, domani alle otto.'),
          ]),
          hear('Rozmowa w szkole językowej. ' + LISTEN, `A: Ciao! Sei nuovo qui?
B: Sì, è il mio primo giorno. Mi chiamo Pedro, sono spagnolo.
A: Piacere, io sono Ewa. Sono polacca, di Danzica.
B: Da quanto tempo sei in Italia?
A: Da tre mesi. Abito con una famiglia italiana, vicino al parco. E tu?
B: Io sono in albergo, ma cerco una camera.
A: Nella mia casa c’è una camera libera! Costa trecento euro al mese.
B: Perfetto! E perché studi l’italiano?
A: Per il mio lavoro. Sono cuoca e voglio lavorare in un ristorante a Roma. E tu, che lavoro fai?
B: Sono infermiere. Studio l’italiano perché mia moglie è italiana.
A: Che bello! Senti, dopo la lezione prendiamo un caffè?
B: Volentieri!`, [
            q('Pedro è…', ['spagnolo.', 'italiano.', 'polacco.'], 'Mi chiamo Pedro, sono spagnolo.'),
            q('Ewa è in Italia da…', ['tre mesi.', 'tre settimane.', 'tre anni.'], 'Da tre mesi.'),
            q('Adesso Pedro abita…', ['in albergo.', 'con una famiglia.', 'con la moglie.'], 'Io sono in albergo'),
            q('La camera costa…', ['300 euro al mese.', '200 euro al mese.', '300 euro alla settimana.'], 'Costa trecento euro al mese.'),
            q('Ewa lavora come…', ['cuoca.', 'infermiera.', 'insegnante.'], 'Sono cuoca'),
            q('Dopo la lezione Ewa e Pedro…', ['bevono un caffè.', 'vanno al parco.', 'visitano Roma.'], 'dopo la lezione prendiamo un caffè?'),
          ]),
        ],
      },
      reading: {
        minutes: 30,
        tasks: [
          read(READ, 'Vivere a Torino', `Ciao Giulia,

come stai? Io sto bene. Da settembre abito a Torino e studio all’università. Il mio appartamento è piccolo, ma è vicino al centro: ha una camera, una cucina e un bagno. Non c’è l’ascensore e io abito al quarto piano!

La mattina vado a lezione in autobus. Il pomeriggio studio in biblioteca o lavoro in un bar. Il sabato vado sempre al mercato con la mia amica Sara.

Vieni a trovarmi a dicembre? A Torino ci sono tante luci e fa freddo, ma la cioccolata calda è buonissima.

Un abbraccio,
Marta`, [
            q('Marta è a Torino per…', ['studiare.', 'fare una vacanza.', 'trovare un’amica.'], 'studio all’università'),
            q('L’appartamento di Marta…', ['è vicino al centro.', 'è grande.', 'ha l’ascensore.'], 'è vicino al centro'),
            q('Marta va all’università…', ['in autobus.', 'a piedi.', 'in bicicletta.'], 'La mattina vado a lezione in autobus.'),
            q('Il sabato Marta va…', ['al mercato.', 'in biblioteca.', 'al bar.'], 'Il sabato vado sempre al mercato'),
            q('Marta invita Giulia a…', ['dicembre.', 'settembre.', 'Natale dell’anno prossimo.'], 'Vieni a trovarmi a dicembre?'),
          ]),
          read(READ, 'Annunci', `Piscina «Blu»
Aperta dal lunedì al sabato dalle 8 alle 21, la domenica dalle 9 alle 13. Biglietto: 6 euro. I bambini fino a 6 anni non pagano. È obbligatoria la cuffia.

Affittasi camera
In via Garibaldi, camera singola per studentessa, vicino alla stazione. 280 euro al mese, luce e acqua comprese. Telefonare dopo le 18.

Corso di cucina
Imparate a fare la pasta fresca! Quattro lezioni, il giovedì sera dalle 19 alle 21. Il corso comincia il 5 marzo e costa 90 euro.`, [
            q('La domenica la piscina è aperta…', ['solo la mattina.', 'tutto il giorno.', 'solo la sera.'], 'la domenica dalle 9 alle 13'),
            q('Per un bambino di 5 anni la piscina costa…', ['niente.', '6 euro.', '3 euro.'], 'I bambini fino a 6 anni non pagano.'),
            q('La camera è per…', ['una studentessa.', 'uno studente.', 'una famiglia.'], 'camera singola per studentessa'),
            q('Per la camera, l’acqua…', ['è già nel prezzo.', 'si paga a parte.', 'non c’è.'], 'luce e acqua comprese'),
            q('Il corso di cucina è…', ['la sera.', 'la mattina.', 'il fine settimana.'], 'il giovedì sera dalle 19 alle 21'),
          ]),
          read(NEXT, 'Quattro testi da completare', `1. Visita Verona in bicicletta con una guida.
2. Ciao Luca, domani è il compleanno di Paola.
3. Il ristorante «Da Gino» cerca un cameriere.
4. Gentili viaggiatori, il volo per Varsavia è in ritardo.

A. Compriamo un regalo insieme?
B. Il nuovo orario di partenza è alle 16:45.
C. L’appuntamento è alle 10 davanti all’Arena.
D. Lavoro dal martedì alla domenica, solo la sera.
E. Il gatto si chiama Micio e ha due anni.
F. La medicina si prende dopo i pasti.`, [
            q('Testo 1: visita di Verona', ['C', 'A', 'B', 'D', 'E', 'F'], 'L’appuntamento è alle 10 davanti all’Arena.'),
            q('Testo 2: messaggio a Luca', ['A', 'B', 'C', 'D', 'E', 'F'], 'Compriamo un regalo insieme?'),
            q('Testo 3: annuncio del ristorante', ['D', 'A', 'B', 'C', 'E', 'F'], 'Lavoro dal martedì alla domenica, solo la sera.'),
            q('Testo 4: all’aeroporto', ['B', 'A', 'C', 'D', 'E', 'F'], 'Il nuovo orario di partenza è alle 16:45.'),
          ]),
        ],
      },
      language: {
        minutes: 25,
        tasks: [
          gaps('Wybierz właściwy rodzajnik.', 'La mia casa', `Abito in una casa piccola ma carina. {La|Il|Lo#porta: rodzaj żeński} porta è verde. Quando entri, a destra c’è {la|il|le#cucina: rodzaj żeński, l. poj.} cucina e a sinistra c’è {il|lo|la#soggiorno: s + samogłoska, więc il} soggiorno. In fondo c’è {lo|il|la#studio: s + spółgłoska, więc lo} studio, dove tengo {i|gli|le#libri: l. mnoga od „il libro”} libri. {Gli|I|Le#ospiti: przed samogłoską w l. mnogiej gli} ospiti dormono in una stanza al primo piano. {Le|I|Gli#finestre: rodzaj żeński, l. mnoga} finestre sono grandi e si vede {l’|il|la#albero: przed samogłoską l’} albero del giardino.`),
          gaps('Passato prossimo: wybierz właściwe słowo posiłkowe.', 'La festa di Silvia', `Sabato Silvia {ha|è|sono#invitare: z avere} invitato gli amici a casa sua. La mattina {è|ha|sono#andare: z essere} andata al mercato e {ha|è|hanno#comprare: z avere} comprato la frutta. Suo marito {ha|è|hanno#preparare: z avere} preparato la pizza. Gli amici {sono|hanno|è#arrivare: z essere, l. mnoga} arrivati alle otto. Noi {abbiamo|siamo|avete#mangiare: z avere, noi} mangiato molto bene e poi {abbiamo|siamo|hanno#ballare: z avere, noi} ballato. Io {sono|ho|è#tornare: z essere, io} tornata a casa a mezzanotte.`),
          gaps(FILL, 'Un nuovo amico', `Mi {chiamo|sono|dico#„nazywam się” to mi chiamo} Tomek e sono di Cracovia. {Ho|Sono|Faccio#wiek z avere, jak po polsku „mam”} trent’anni e lavoro in un ufficio. {Abito|Parlo|Vado} a Bologna da un anno. Bologna mi {piace|piacciono|amo#jedna rzecz: mi piace} molto perché la gente è {gentile|gentili|gentilmente#la gente jest w l. poj.} e si mangia bene. {La sera|Ieri|Stamattina#„wieczorami, zwykle”: la sera} vado spesso in palestra. Il fine settimana incontro i miei {amici|amico|amiche#i miei: l. mnoga, rodzaj męski} e mangiamo {insieme|sopra|vicino} una pizza.`),
        ],
      },
      writing: {
        minutes: 25,
        tasks: [
          write('Descrivi una persona della tua famiglia. Scrivi come si chiama, quanti anni ha, com’è e che cosa le piace fare. Devi scrivere da 20 a 40 parole.', 20, 'Opisz kogoś z rodziny: imię, wiek, jaki jest i co lubi robić. Od 20 do 40 słów.', [
            'Kto to jest i jak ma na imię',
            'Wiek (z avere: ha … anni)',
            'Wygląd lub charakter',
            'Co ta osoba lubi',
          ], `Mia sorella si chiama Ania e ha cinquantadue anni. È alta e ha i capelli corti. È molto simpatica e parla sempre. Le piace cucinare e fare lunghe passeggiate con il suo cane.`),
          write('Scrivi un messaggio a un’amica italiana e la inviti a cena a casa tua. Scrivi il giorno, l’ora e il tuo indirizzo. Devi scrivere da 15 a 30 parole.', 15, 'Zaproś włoską koleżankę na kolację: dzień, godzina i adres. Od 15 do 30 słów.', [
            'Powitanie i pożegnanie',
            'Zaproszenie na kolację',
            'Dzień, godzina i adres',
          ], `Ciao Laura! Sabato sera vieni a cena a casa mia? Ti aspetto alle otto, in via Dante 15. Preparo i pierogi! A presto, Maria`),
        ],
      },
      speaking: {
        minutes: 10,
        tasks: [
          interview(['Buongiorno! Come si chiama?', 'Di dove è?', 'Con chi abita?', 'Che cosa fa la mattina?', 'Che cosa le piace mangiare?', 'Che cosa ha fatto ieri?'], [
            'Jest odpowiedź na wszystkie sześć pytań',
            'Większość odpowiedzi to pełne zdania, a nie jedno słowo',
            'Ostatnia odpowiedź jest w passato prossimo',
          ], `Buongiorno! Mi chiamo Maria.

Sono polacca, di Poznań.

Abito con mio marito e con un gatto. I miei figli sono grandi e abitano in un’altra città.

La mattina mi alzo alle sette, faccio colazione e vado al lavoro in tram.

Mi piacciono la pasta e il pesce. Non mi piace la carne.

Ieri ho lavorato e poi sono andata al supermercato. La sera ho guardato un film.`),
          talk('Parla della tua città: dov’è, com’è, che cosa c’è da vedere, che cosa ti piace.', { seconds: 50 }, 'Opowiedz przez około minutę o swoim mieście: gdzie leży, jakie jest, co można zobaczyć, co ci się podoba.', [
            'Gdzie leży i czy jest duże',
            'Co najmniej trzy miejsca (c’è, ci sono)',
            'Co ci się podoba lub nie',
          ], `Abito a Poznań, una città grande nell’ovest della Polonia. È una città antica e molto bella. In centro c’è una piazza grande con case colorate. Ci sono molti ristoranti, un teatro e un lago dove la gente va in bicicletta. Mi piace la piazza perché la sera c’è sempre musica. Non mi piace il traffico. In estate fa caldo e mangio il gelato con le mie amiche.`),
        ],
      },
    },
  },
  {
    id: 'it-a1-2',
    level: 'A1',
    parts: {
      listening: {
        minutes: 25,
        tasks: [
          hear('Krótkie rozmowy i ogłoszenia. ' + LISTEN, `A: Buonasera, avete un tavolo per quattro persone?
B: Avete prenotato?
A: No, mi dispiace.
B: C’è un tavolo libero alle nove. Va bene?
A: Sì, grazie. Aspettiamo.
C: Pronto? Buongiorno, sono la signora Bianchi. Ho un appuntamento con il dottore mercoledì, ma non posso venire. È possibile venerdì?
D: Venerdì alle undici e mezza va bene?
C: Perfetto, grazie.
E: Gentili passeggeri, l’autobus per l’aeroporto parte dalla fermata numero tre. Il biglietto si compra al bar o in edicola, non sull’autobus.
F: Quanto costa questa borsa?
G: Quella nera? Quarantacinque euro.
F: È un po’ cara. E quella rossa?
G: Quella rossa costa trenta euro.
F: Allora prendo quella rossa.`, [
            q('Le persone al ristorante…', ['aspettano fino alle nove.', 'hanno prenotato.', 'vanno via.'], 'Sì, grazie. Aspettiamo.'),
            q('La signora Bianchi va dal dottore…', ['venerdì.', 'mercoledì.', 'giovedì.'], 'Venerdì alle undici e mezza va bene?'),
            q('L’appuntamento è alle…', ['11:30.', '11:00.', '12:30.'], 'Venerdì alle undici e mezza va bene?'),
            q('Il biglietto dell’autobus si compra…', ['al bar.', 'sull’autobus.', 'all’aeroporto.'], 'Il biglietto si compra al bar o in edicola'),
            q('La borsa nera costa…', ['45 euro.', '30 euro.', '54 euro.'], 'Quarantacinque euro.'),
            q('La signora compra la borsa…', ['rossa.', 'nera.', 'marrone.'], 'Allora prendo quella rossa.'),
          ]),
          hear('Dwoje sąsiadów rozmawia na schodach. ' + LISTEN, `A: Buongiorno! Lei è la nuova vicina?
B: Sì, buongiorno. Mi chiamo Carla. Abito al secondo piano da una settimana.
A: Piacere, Franco. Io abito qui da vent’anni! È sola?
B: No, con mio marito e due figli. Mia figlia ha otto anni e mio figlio ne ha cinque.
A: Che bella famiglia! E che lavoro fa?
B: Sono insegnante, lavoro nella scuola in piazza Mazzini. E lei?
A: Io sono in pensione. Prima facevo il medico. Adesso ho tempo per il giardino.
B: Il giardino è bellissimo! I bambini possono giocare lì?
A: Certo! Ma non dalle due alle quattro, perché la signora Rosa dorme.
B: Va bene. Scusi, dov’è il supermercato?
A: È in fondo alla strada, vicino alla chiesa. Ma il pane è più buono da Mario, all’angolo.
B: Grazie mille del consiglio!`, [
            q('Carla abita nel palazzo da…', ['una settimana.', 'un mese.', 'vent’anni.'], 'Abito al secondo piano da una settimana.'),
            q('Il figlio di Carla ha…', ['cinque anni.', 'otto anni.', 'due anni.'], 'mio figlio ne ha cinque'),
            q('Carla lavora…', ['in una scuola.', 'in un ospedale.', 'in un supermercato.'], 'Sono insegnante, lavoro nella scuola in piazza Mazzini.'),
            q('Franco adesso…', ['non lavora più.', 'è medico.', 'cerca lavoro.'], 'Io sono in pensione.'),
            q('I bambini non possono giocare in giardino…', ['dalle due alle quattro.', 'la mattina.', 'la sera.'], 'Ma non dalle due alle quattro'),
            q('Secondo Franco, il pane è buono…', ['da Mario.', 'al supermercato.', 'vicino alla chiesa.'], 'il pane è più buono da Mario'),
          ]),
        ],
      },
      reading: {
        minutes: 30,
        tasks: [
          read(READ, 'Una cartolina dalla Sicilia', `Cara nonna,

siamo in Sicilia da cinque giorni. L’albergo è bello e ha una piccola piscina, ma noi preferiamo il mare. Ogni mattina papà va a correre sulla spiaggia, la mamma legge e io nuoto con Matteo.

Ieri abbiamo visitato Palermo. Abbiamo mangiato le arancine e Matteo ha comprato un regalo per te. Oggi piove, così scriviamo le cartoline e giochiamo a carte.

Torniamo domenica con l’aereo delle sei. Vieni a prenderci all’aeroporto?

Un bacio grande,
Chiara`, [
            q('Chiara scrive…', ['alla nonna.', 'alla mamma.', 'a un’amica.'], 'Cara nonna,'),
            q('La mattina il padre di Chiara…', ['corre.', 'nuota.', 'legge.'], 'papà va a correre sulla spiaggia'),
            q('Ieri la famiglia…', ['ha visitato una città.', 'è restata in albergo.', 'ha giocato a carte.'], 'Ieri abbiamo visitato Palermo.'),
            q('Oggi il tempo è…', ['brutto.', 'bello.', 'molto caldo.'], 'Oggi piove'),
            q('Chiara chiede alla nonna di…', ['venire all’aeroporto.', 'venire in Sicilia.', 'comprare un regalo.'], 'Vieni a prenderci all’aeroporto?'),
          ]),
          read(READ, 'In città', `Museo della Musica
Orario: 10–18, chiuso il lunedì. Biglietto 8 euro, ridotto 4 euro per studenti e per chi ha più di 65 anni. La prima domenica del mese l’ingresso è gratuito. Vietato fare fotografie.

Bar Centrale
Colazione dalle 6:30: cappuccino e cornetto 2,80 euro. A pranzo panini e insalate. Il mercoledì sera musica dal vivo.

Biblioteca comunale
Puoi prendere tre libri per un mese. Per avere la tessera serve un documento. La sala computer è aperta solo il pomeriggio.`, [
            q('Il lunedì il museo è…', ['chiuso.', 'gratuito.', 'aperto fino alle 18.'], 'chiuso il lunedì'),
            q('Uno studente per il museo paga…', ['4 euro.', '8 euro.', '2,80 euro.'], 'ridotto 4 euro per studenti'),
            q('Al Bar Centrale c’è la musica…', ['il mercoledì sera.', 'ogni sera.', 'la mattina.'], 'Il mercoledì sera musica dal vivo.'),
            q('In biblioteca si possono prendere…', ['tre libri.', 'un libro.', 'trenta libri.'], 'Puoi prendere tre libri per un mese.'),
            q('Per la tessera della biblioteca ci vuole…', ['un documento.', 'una fotografia.', 'un computer.'], 'Per avere la tessera serve un documento.'),
          ]),
          read(NEXT, 'Quattro testi da completare', `1. Cara Sofia, grazie per il tuo invito.
2. Attenzione: oggi l’ascensore non funziona.
3. Vendo bicicletta da donna, usata poco.
4. Il corso di yoga comincia lunedì.

A. È blu e costa 70 euro. Telefonare la sera.
B. La pasta cuoce in dieci minuti.
C. Portate un tappetino e vestiti comodi.
D. Usate le scale, per favore.
E. Vengo volentieri alla tua festa!
F. Il treno arriva al binario due.`, [
            q('Testo 1: risposta a Sofia', ['E', 'A', 'B', 'C', 'D', 'F'], 'Vengo volentieri alla tua festa!'),
            q('Testo 2: l’ascensore', ['D', 'A', 'B', 'C', 'E', 'F'], 'Usate le scale, per favore.'),
            q('Testo 3: la bicicletta', ['A', 'B', 'C', 'D', 'E', 'F'], 'È blu e costa 70 euro.'),
            q('Testo 4: lo yoga', ['C', 'A', 'B', 'D', 'E', 'F'], 'Portate un tappetino e vestiti comodi.'),
          ]),
        ],
      },
      language: {
        minutes: 25,
        tasks: [
          gaps('Wybierz właściwy rodzajnik lub przyimek z rodzajnikiem.', 'La mia giornata', `Mi alzo {alle|al|la#godzina: alle sette} sette e faccio colazione in cucina. Bevo {il|la|lo#caffè: rodzaj męski} caffè e leggo {le|i|gli#notizie: rodzaj żeński, l. mnoga} notizie. Poi vado {al|alla|allo#a + il lavoro} lavoro in autobus. {L’|La|Il#ufficio: przed samogłoską l’} ufficio è vicino {alla|al|allo#a + la stazione} stazione. A pranzo mangio con {i|gli|le#colleghi: rodzaj męski, przed spółgłoską i} colleghi. La sera guardo un film o telefono {agli|ai|alle#a + gli amici} amici.`),
          gaps('Passato prossimo: wybierz właściwą formę.', 'Una gita a Siena', `Domenica Marco e Lucia {sono andati|hanno andato|è andati#andare z essere, l. mnoga: andati} a Siena. {Hanno preso|Sono presi|Ha preso#prendere z avere, oni} il treno delle otto e {sono arrivati|hanno arrivato|sono arrivate#on i ona razem: rodzaj męski l. mnoga} alle dieci. Prima {hanno visitato|sono visitati|hanno visitati#visitare z avere} la cattedrale, poi {hanno mangiato|sono mangiati|hanno mangiati#mangiare z avere: imiesłów na -o} in una trattoria. Lucia {ha comprato|è comprata|ha comprata#comprare z avere: imiesłów na -o} una borsa. Marco {ha fatto|è fatto|ha facuto#fare → fatto} molte fotografie. La sera {sono tornati|hanno tornato|è tornato#tornare z essere, l. mnoga} a casa stanchi ma felici.`),
          gaps(FILL, 'Al mercato', `Ogni sabato vado al mercato con mia {sorella|fratello|sorelle#mia: rodzaj żeński, l. poj.}. {Compriamo|Beviamo|Mangiano} la frutta e la verdura perché sono {fresche|freschi|fresco#frutta e verdura: rodzaj żeński, l. mnoga}. Un {chilo|litro|minuto} di arance costa due euro. {Mi piacciono|Mi piace|Mi piaci#le fragole: l. mnoga} molto le fragole. Il signor Antonio è {simpatico|simpatica|simpatici} e ci dà sempre {qualcosa|qualcuno|nessuno} in regalo. Dopo {prendiamo|mangiamo|diamo#„wypić kawę” to prendere un caffè} un caffè al bar.`),
        ],
      },
      writing: {
        minutes: 25,
        tasks: [
          write('Descrivi la tua casa. Scrivi dov’è, quante stanze ci sono e quale stanza ti piace di più. Devi scrivere da 20 a 40 parole.', 20, 'Opisz swój dom lub mieszkanie: gdzie jest, ile ma pokoi i który najbardziej lubisz. Od 20 do 40 słów.', [
            'Gdzie jest i czy duże',
            'Pokoje (c’è, ci sono)',
            'Ulubiony pokój, z powodem',
          ], `Abito in un appartamento al terzo piano, vicino al parco. Ci sono due camere, una cucina, un bagno e un soggiorno. Mi piace molto la cucina perché è grande e c’è sempre il sole.`),
          write('Non puoi andare alla lezione di italiano. Scrivi un messaggio alla tua insegnante: spiega perché e chiedi i compiti. Devi scrivere da 15 a 30 parole.', 15, 'Nie możesz przyjść na lekcję. Napisz do nauczycielki: dlaczego, i poproś o zadanie. Od 15 do 30 słów.', [
            'Powitanie i pożegnanie pasujące do nauczycielki',
            'Powód nieobecności',
            'Prośba o zadanie domowe',
          ], `Buongiorno signora Rossi, oggi non posso venire a lezione perché sono malata e ho la febbre. Quali sono i compiti per lunedì? Grazie mille! Maria`),
        ],
      },
      speaking: {
        minutes: 10,
        tasks: [
          interview(['Buongiorno! Come sta?', 'Mi parli della sua famiglia.', 'Che lavoro fa o ha fatto?', 'Che cosa le piace fare nel tempo libero?', 'Che tempo fa oggi?', 'Dove è andata in vacanza l’anno scorso?'], [
            'Jest odpowiedź na wszystkie sześć pytań',
            'O rodzinie padły co najmniej dwie informacje',
            'Ostatnia odpowiedź jest w passato prossimo',
          ], `Buongiorno! Sto bene, grazie. E lei?

Sono sposata e ho due figli. Mio figlio ha trent’anni e mia figlia ne ha ventisei. Mio marito si chiama Jan.

Lavoro in un ufficio, in una banca.

Mi piace leggere, lavorare in giardino e ascoltare la musica italiana.

Oggi fa freddo, ma c’è il sole.

L’anno scorso sono andata al mare con mio marito. Siamo stati in Croazia per una settimana.`),
          talk('Racconta la tua giornata: che cosa fai la mattina, il pomeriggio e la sera.', { seconds: 50 }, 'Opowiedz przez około minutę o swoim dniu: rano, po południu, wieczorem.', [
            'Rano, po południu i wieczorem',
            'Co najmniej dwie godziny (alle sette…)',
            'Co najmniej jeden czasownik zwrotny (mi alzo, mi lavo…)',
          ], `La mattina mi alzo alle sei e mezza. Mi lavo, mi vesto e bevo un caffè. Alle otto comincio a lavorare. A mezzogiorno mangio un panino con una collega. Finisco alle quattro e poi faccio la spesa. Il pomeriggio cucino e parlo con mio marito. La sera guardiamo la televisione o studio l’italiano. Vado a letto alle undici.`),
        ],
      },
    },
  },
];

export const A2 = [
  {
    id: 'it-a2-1',
    level: 'A2',
    parts: {
      listening: {
        minutes: 30,
        tasks: [
          hear('Krótkie rozmowy i ogłoszenia. ' + LISTEN, `A: Buongiorno, ieri ho comprato questo maglione, ma è troppo stretto. Posso cambiarlo?
B: Certo, signora. Ha lo scontrino?
A: Sì, eccolo. Vorrei la taglia più grande.
B: Mi dispiace, in blu non c’è più. Ce l’ho in verde.
A: Il verde non mi sta bene… Preferisco avere i soldi indietro.
C: Attenzione. A causa di uno sciopero, oggi pomeriggio i treni regionali non sono garantiti dalle quindici alle diciannove. I treni ad alta velocità viaggiano regolarmente. Per informazioni potete chiamare il numero verde gratuito.
D: Pronto, Luca? Senti, stasera non riesco a venire in palestra: mia madre è caduta e la sto portando al pronto soccorso.
E: Oddio, è grave?
D: No, credo di no, ma le fa male un braccio. Ti chiamo domani.
F: Il fine settimana sarà bello su tutta l’Italia. Sabato ci sarà ancora qualche nuvola al Nord, mentre domenica il sole splenderà ovunque, con temperature fino a ventotto gradi. Da lunedì, però, arriveranno i temporali.`, [
            q('Il maglione della signora è…', ['troppo piccolo.', 'troppo grande.', 'rotto.'], 'è troppo stretto'),
            q('Alla fine la signora vuole…', ['i soldi.', 'un maglione verde.', 'un’altra taglia.'], 'Preferisco avere i soldi indietro.'),
            q('Oggi pomeriggio, forse, non ci sono…', ['i treni regionali.', 'i treni veloci.', 'gli autobus.'], 'i treni regionali non sono garantiti'),
            q('L’uomo non va in palestra perché…', ['accompagna sua madre all’ospedale.', 'si è fatto male a un braccio.', 'deve lavorare.'], 'la sto portando al pronto soccorso'),
            q('Domenica il tempo sarà…', ['bello in tutta Italia.', 'brutto al Nord.', 'nuvoloso.'], 'domenica il sole splenderà ovunque'),
            q('I temporali arriveranno…', ['lunedì.', 'sabato.', 'domenica.'], 'Da lunedì, però, arriveranno i temporali.'),
          ]),
          hear('Wywiad w radiu. ' + LISTEN, `A: Oggi è con noi Teresa, che ha sessantotto anni e ha appena preso il diploma di scuola superiore. Teresa, complimenti! Perché proprio adesso?
B: Grazie! Quando ero giovane, i miei genitori avevano un negozio e avevano bisogno di me. Ho smesso di studiare a quattordici anni. Mi è sempre dispiaciuto.
A: E come è cominciato tutto?
B: Mio nipote mi ha chiesto di aiutarlo con i compiti di storia e io non sapevo rispondere. Quella sera ho cercato su Internet «scuola serale» e il giorno dopo mi sono iscritta.
A: Quanto tempo è durata la scuola?
B: Tre anni, quattro sere alla settimana. D’inverno era faticoso uscire con il freddo, ma i miei compagni erano fantastici. C’erano ragazzi di vent’anni che mi chiamavano «la nonna della classe»!
A: Qual era la materia più difficile?
B: L’inglese, senza dubbio! Invece la matematica mi piaceva: in negozio ho fatto i conti per tutta la vita.
A: E la sua famiglia che cosa diceva?
B: Mio marito all’inizio rideva, poi ha imparato a cucinare. Adesso prepara un risotto buonissimo.
A: E adesso, Teresa, quali sono i suoi progetti?
B: A ottobre comincio l’università. Voglio studiare storia, così la prossima volta saprò rispondere a mio nipote.`, [
            q('Da giovane Teresa ha lasciato la scuola per…', ['lavorare nel negozio dei genitori.', 'sposarsi.', 'viaggiare.'], 'i miei genitori avevano un negozio e avevano bisogno di me'),
            q('Teresa ha deciso di tornare a scuola dopo una domanda…', ['di suo nipote.', 'di suo marito.', 'di un’amica.'], 'Mio nipote mi ha chiesto di aiutarlo con i compiti di storia'),
            q('Teresa andava a scuola…', ['la sera.', 'la mattina.', 'il fine settimana.'], 'Tre anni, quattro sere alla settimana.'),
            q('Per Teresa la materia più difficile era…', ['l’inglese.', 'la matematica.', 'la storia.'], 'L’inglese, senza dubbio!'),
            q('Il marito di Teresa…', ['ha imparato a cucinare.', 'ha studiato con lei.', 'non era d’accordo.'], 'poi ha imparato a cucinare'),
            q('A ottobre Teresa…', ['comincerà l’università.', 'aprirà un negozio.', 'finirà la scuola.'], 'A ottobre comincio l’università.'),
          ]),
        ],
      },
      reading: {
        minutes: 40,
        tasks: [
          read('Która oferta pasuje do kogo? Wybierz literę.', 'Vacanze per tutti', `A. Una settimana a cavallo in Toscana. Si dorme in tenda o in fattoria. Per chi ama la natura e non ha paura della fatica.

B. Albergo sul lago con terme e massaggi. Silenzio e relax. Non sono ammessi bambini sotto i 12 anni.

C. Villaggio al mare in Calabria. Giochi e sport per bambini dalla mattina alla sera, piscina, spettacoli.

D. Tre giorni a Napoli con una guida esperta di storia dell’arte: chiese, musei e mostre.

E. Corso di italiano a Perugia, due settimane. Lezioni la mattina, gite il pomeriggio, alloggio in famiglia.`, [
            q('I signori Conti hanno due figli piccoli pieni di energia.', ['C', 'A', 'B', 'D', 'E'], 'Giochi e sport per bambini dalla mattina alla sera'),
            q('Hans vuole imparare la lingua e conoscere gli italiani.', ['E', 'A', 'B', 'C', 'D'], 'Corso di italiano a Perugia'),
            q('Elena è stressata e vuole solo riposarsi.', ['B', 'A', 'C', 'D', 'E'], 'Silenzio e relax.'),
            q('Dario adora i quadri antichi.', ['D', 'A', 'B', 'C', 'E'], 'una guida esperta di storia dell’arte'),
            q('Sara è sportiva e ama gli animali.', ['A', 'B', 'C', 'D', 'E'], 'Una settimana a cavallo in Toscana.'),
          ]),
          read(READ, 'Avviso ai condomini', `Gentili signori,

da lunedì 6 a venerdì 17 maggio nel nostro palazzo ci saranno dei lavori: gli operai devono riparare il tetto. Lavoreranno dalle 8 alle 12 e dalle 14 alle 17, esclusi il sabato e la domenica.

In quei giorni non sarà possibile parcheggiare nel cortile. Potete lasciare la macchina gratuitamente nel parcheggio di via Verdi: basta mostrare questa lettera.

Mercoledì 8 maggio mancherà l’acqua dalle 9 alle 11. Vi consigliamo di riempire qualche bottiglia la sera prima.

Se avete domande, il signor Neri è in portineria tutte le mattine.

Ci scusiamo per il disturbo.
L’amministratore`, [
            q('Gli operai devono lavorare…', ['al tetto.', 'nel cortile.', 'all’ascensore.'], 'gli operai devono riparare il tetto'),
            q('A mezzogiorno e mezza gli operai…', ['fanno una pausa.', 'lavorano.', 'finiscono la giornata.'], 'Lavoreranno dalle 8 alle 12 e dalle 14 alle 17'),
            q('Per parcheggiare in via Verdi bisogna…', ['mostrare la lettera.', 'pagare.', 'telefonare all’amministratore.'], 'basta mostrare questa lettera'),
            q('L’8 maggio, per due ore, non ci sarà…', ['l’acqua.', 'la luce.', 'il portiere.'], 'mancherà l’acqua dalle 9 alle 11'),
            q('Si può parlare con il signor Neri…', ['la mattina.', 'il pomeriggio.', 'solo il lunedì.'], 'il signor Neri è in portineria tutte le mattine'),
          ]),
          read(READ, 'Come usare la lavatrice della casa vacanze', `1. Separate i vestiti bianchi da quelli colorati e controllate le tasche: l’ultimo ospite ha lavato anche il suo passaporto!

2. Non riempite troppo la macchina. I vestiti devono muoversi.

3. Mettete un solo cucchiaio di detersivo. Il detersivo è sotto il lavandino, è compreso nel prezzo.

4. Scegliete 30 gradi per i colori e 60 per gli asciugamani. Premete il tasto verde.

5. Quando la macchina ha finito, aspettate due minuti prima di aprire. Se la porta non si apre, non tirate: chiamate la signora Pina, che abita al piano di sotto.

6. Non usate la lavatrice dopo le 22. I vicini vi ringraziano.`, [
            q('Un ospite ha lavato…', ['il suo documento.', 'il suo telefono.', 'i suoi soldi.'], 'l’ultimo ospite ha lavato anche il suo passaporto'),
            q('Il detersivo…', ['non si paga a parte.', 'si compra dalla signora Pina.', 'va portato da casa.'], 'è compreso nel prezzo'),
            q('Gli asciugamani si lavano a…', ['60 gradi.', '30 gradi.', '90 gradi.'], '60 per gli asciugamani'),
            q('Se la porta non si apre, bisogna…', ['chiedere aiuto.', 'tirare forte.', 'premere il tasto verde.'], 'chiamate la signora Pina'),
            q('Dopo le dieci di sera la lavatrice…', ['non si può usare.', 'costa meno.', 'si ferma da sola.'], 'Non usate la lavatrice dopo le 22.'),
          ]),
          read(READ, 'La panchina delle chiacchiere', `In un piccolo parco di Trento c’è una panchina gialla con un cartello: «Se sei seduto qui, hai voglia di parlare». L’idea è di Giorgio Weber, 74 anni, ex autista di autobus. «Dopo la morte di mia moglie passavo giorni interi senza dire una parola», racconta. «Al parco c’era tanta gente, ma nessuno si parlava. Così ho dipinto una panchina.»

All’inizio la gente guardava e passava. Poi un giorno si è seduta una studentessa, che era appena arrivata dalla Sicilia e non conosceva nessuno. Hanno parlato per due ore. Adesso la panchina è sempre occupata: ci vengono pensionati, mamme con i bambini, stranieri che vogliono praticare l’italiano.

Il Comune ha visto il successo e ha deciso di mettere altre dieci panchine gialle in città. Giorgio è contento, ma ha un nuovo problema: «Quando arrivo, spesso non c’è più posto per me!»`, [
            q('Giorgio ha avuto l’idea perché…', ['si sentiva solo.', 'amava dipingere.', 'voleva aiutare il Comune.'], 'passavo giorni interi senza dire una parola'),
            q('La prima persona che si è seduta era…', ['una studentessa.', 'una mamma.', 'un pensionato.'], 'un giorno si è seduta una studentessa'),
            q('La studentessa…', ['era nuova in città.', 'studiava italiano.', 'era un’amica di Giorgio.'], 'era appena arrivata dalla Sicilia e non conosceva nessuno'),
            q('Il Comune ha deciso di…', ['mettere altre panchine.', 'spostare la panchina.', 'pagare Giorgio.'], 'ha deciso di mettere altre dieci panchine gialle in città'),
            q('Oggi Giorgio, qualche volta,…', ['non trova posto.', 'non va al parco.', 'non ha voglia di parlare.'], 'spesso non c’è più posto per me'),
          ]),
        ],
      },
      language: {
        minutes: 35,
        tasks: [
          gaps('Wybierz właściwy rodzajnik lub przyimek.', 'Un fine settimana in montagna', `Venerdì sera siamo partiti {per|a|in#partire per} le Dolomiti. Abbiamo viaggiato {in|di|su#środek transportu bez rodzajnika: in macchina} macchina e siamo arrivati {all’|al|alla#a + l’albergo} albergo verso mezzanotte. {Dalla|Della|Sulla#da + la finestra: przez okno, z okna} finestra {della|dalla|alla#di + la camera} camera si vedevano le stelle. Sabato abbiamo camminato {per|da|in#jak długo: per sei ore} sei ore. {Nello|Nel|Nella#in + lo zaino} zaino avevamo i panini e una bottiglia {d’|da|in#una bottiglia di + acqua} acqua. Siamo tornati {a|in|da#a casa bez rodzajnika} casa domenica, stanchi ma contenti.`),
          gaps('Wybierz właściwy czas i formę czasownika.', 'Il primo giorno di lavoro', `Mi ricordo bene il mio primo giorno di lavoro. {Avevo|Ho avuto|Abbia#opis: imperfetto} vent’anni ed {ero|sarò|fossi#jaka byłam: imperfetto} molto nervosa. Quella mattina {mi sono svegliata|mi svegliavo|mi ho svegliata#jednorazowe zdarzenie, czasownik zwrotny z essere} alle cinque. {Pioveva|Ha piovuto|Piove#tło: imperfetto} e l’autobus non {arrivava|arriverebbe|arriverà#trwało: imperfetto}. Allora {ho preso|prendevo|ho prenduto#prendere → preso} un taxi. Quando {sono entrata|entravo|ho entrato#entrare z essere} in ufficio, tutti {bevevano|hanno bevuto|berranno#czynność w toku: imperfetto} il caffè. Il direttore mi {ha detto|diceva|ha dicuto#dire → detto}: «Signorina, il lavoro {comincia|cominciava|ha cominciato} domani!»`),
          gaps(FILL, 'La mia vicina', `La signora Ada è la mia vicina. {La|Lo|Le#la signora: zaimek la} conosco da molti anni. Quando è malata, {le|la|gli#kupuję jej: le} compro la frutta. Lei {mi|me|io#daje mi} regala spesso i biscotti che prepara. Ieri {ne|li|ci#zjadłam ich pięć: ne} ho mangiati cinque! È una persona {che|cui|chi} ama la compagnia. È {più|tanto|così#più … di} allegra di me, anche se ha ottant’anni. {Non|Niente|Né#non … mai} si lamenta mai. Domenica {verrà|venirà|è venuto#venire: verrà} a pranzo da noi.`),
        ],
      },
      writing: {
        minutes: 40,
        tasks: [
          write('Racconta una gita che hai fatto: dove sei andata, con chi, che cosa hai visto e che cosa è successo. Devi scrivere almeno 50 parole.', 50, 'Opowiedz o wycieczce: dokąd, z kim, co widziałaś i co się wydarzyło. Co najmniej 50 słów.', [
            'Dokąd, kiedy i z kim',
            'Co najmniej trzy wydarzenia w passato prossimo',
            'Jaka była pogoda lub miejsce, w imperfetto',
            'Twoje wrażenia',
          ], `L’estate scorsa sono andata a Venezia con mia sorella. Siamo partite la mattina presto in treno. Faceva molto caldo e c’era tanta gente. Abbiamo visitato Piazza San Marco e abbiamo mangiato un gelato vicino al canale. Il pomeriggio ci siamo perse nelle piccole strade, ma abbiamo trovato un ristorante buonissimo. È stata una giornata bellissima e voglio tornarci.`),
          write('Hai ricevuto un invito a un matrimonio, ma non puoi andare. Scrivi agli sposi: ringrazia, spiega perché non puoi andare e proponi un altro incontro. Devi scrivere almeno 35 parole.', 35, 'Nie możesz przyjść na ślub. Napisz do młodej pary: podziękuj, wyjaśnij i zaproponuj inne spotkanie. Co najmniej 35 słów.', [
            'Podziękowanie za zaproszenie',
            'Powód, dla którego nie możesz przyjść',
            'Propozycja innego spotkania',
            'Życzenia i pożegnanie',
          ], `Cari Giulia e Paolo,

grazie mille per l’invito al vostro matrimonio! Purtroppo non posso venire perché quel giorno mia figlia si laurea. Mi dispiace tanto. Volete venire a cena da noi a luglio? Così ci raccontate tutto e vediamo le foto. Tanti auguri!

Un abbraccio,
Maria`),
        ],
      },
      speaking: {
        minutes: 10,
        tasks: [
          interview(['Buongiorno. Si presenti, per favore.', 'Come passa di solito il fine settimana?', 'Che cosa ha fatto domenica scorsa?', 'Che cosa farà la prossima estate?', 'Perché studia l’italiano?'], [
            'Każda odpowiedź ma co najmniej dwa zdania',
            'Trzecia odpowiedź jest w czasie przeszłym',
            'Czwarta odpowiedź jest w czasie przyszłym',
            'W ostatniej jest powód (perché, per)',
          ], `Buongiorno. Mi chiamo Maria, ho cinquantotto anni e vivo a Poznań. Lavoro in una banca, ma tra due anni andrò in pensione.

Di solito il sabato faccio la spesa e pulisco la casa. La domenica vengono i miei figli e pranziamo insieme.

Domenica scorsa siamo andati al lago. Faceva bel tempo, così abbiamo fatto una lunga passeggiata e poi abbiamo mangiato il pesce.

La prossima estate andrò in Italia con mio marito. Visiteremo la Puglia e staremo una settimana al mare.

Studio l’italiano perché mi piace il suono di questa lingua e perché voglio parlare con la gente quando viaggio.`),
          talk('Parla di una festa importante nel tuo Paese: quando è, che cosa si fa e che cosa si mangia.', { seconds: 90 }, 'Opowiedz przez około dwie minuty o ważnym święcie w Polsce: kiedy jest, co się robi i co się je.', [
            'Kiedy jest i co się świętuje',
            'Co robi rodzina, po kolei',
            'Co się je',
            'Wspomnienie z dzieciństwa lub to, co lubisz najbardziej',
          ], `Vorrei parlare del Natale in Polonia. Per noi il giorno più importante è il 24 dicembre, la Vigilia. La mattina tutti lavorano: chi cucina, chi pulisce, chi fa l’albero. Non si mangia niente fino alla sera.

Quando si vede la prima stella, ci sediamo a tavola. Prima dividiamo l’opłatek, un pane molto sottile, e ci facciamo gli auguri. Poi mangiamo dodici piatti senza carne: la zuppa di barbabietole, i pierogi, la carpa. A tavola c’è sempre un posto libero per un ospite inatteso.

Quando ero piccola, aspettavo i regali vicino alla finestra. Mio nonno diceva che quella notte gli animali parlavano, e io andavo ad ascoltare il gatto! Ancora oggi è la festa che mi piace di più, perché siamo tutti insieme.`),
        ],
      },
    },
  },
  {
    id: 'it-a2-2',
    level: 'A2',
    parts: {
      listening: {
        minutes: 30,
        tasks: [
          hear('Krótkie rozmowy i ogłoszenia. ' + LISTEN, `A: Agenzia Sole, buongiorno.
B: Buongiorno, chiamo per l’appartamento in via Roma. È ancora libero?
A: Sì, è libero dal primo giugno. Sono settanta metri quadrati, cinquecentocinquanta euro al mese.
B: Posso vederlo giovedì?
A: Giovedì siamo chiusi. Facciamo venerdì alle diciassette?
C: Gentili clienti, il nostro ristorante resterà chiuso per ferie dal dieci al venticinque agosto. Chi ha già comprato un buono regalo potrà usarlo fino a dicembre. Buone vacanze a tutti!
D: Scusi, è suo questo ombrello?
E: No, il mio è nero. Forse è della signora che era seduta qui.
D: È scesa alla fermata prima! Lo lascio all’autista.
F: Marta, hai già spedito il pacco per Londra?
G: No, all’ufficio postale c’era una fila lunghissima. Ci vado domani mattina presto.
F: Però domani è festa, è tutto chiuso!
G: Oh no! Allora lo spedisco dopodomani.`, [
            q('L’appartamento costa…', ['550 euro al mese.', '570 euro al mese.', '450 euro al mese.'], 'cinquecentocinquanta euro al mese'),
            q('Il signore vedrà l’appartamento…', ['venerdì.', 'giovedì.', 'il primo giugno.'], 'Facciamo venerdì alle diciassette?'),
            q('I buoni regalo del ristorante…', ['valgono fino a dicembre.', 'non valgono più.', 'si possono usare solo in agosto.'], 'potrà usarlo fino a dicembre'),
            q('Le persone con l’ombrello sono…', ['su un autobus.', 'in un ristorante.', 'in un negozio.'], 'È scesa alla fermata prima! Lo lascio all’autista.'),
            q('Marta non ha spedito il pacco perché…', ['c’era troppa gente.', 'era festa.', 'non aveva soldi.'], 'all’ufficio postale c’era una fila lunghissima'),
            q('Marta spedirà il pacco…', ['dopodomani.', 'domani.', 'oggi.'], 'Allora lo spedisco dopodomani.'),
          ]),
          hear('Wywiad w radiu. ' + LISTEN, `A: Buongiorno a tutti. Oggi parliamo con Davide Serra, che tre anni fa ha lasciato Milano per vivere in un paese di duecento abitanti, in Molise. Davide, com’è andata?
B: All’inizio malissimo! Era novembre, pioveva sempre e il riscaldamento non funzionava. La prima settimana volevo tornare a casa.
A: E che cosa ti ha fatto restare?
B: La signora Concetta, la mia vicina. Una sera ha bussato alla porta con una pentola di minestra e mi ha detto: «Mangia, poi domani chiamiamo mio cugino per il riscaldamento.» Da quel giorno non mi sono più sentito solo.
A: Che lavoro fai?
B: Lo stesso di prima: disegno siti Internet. A Milano lavoravo in un ufficio, adesso lavoro in cucina, con il gatto sulla tastiera.
A: Ti manca qualcosa della città?
B: Il cinema, molto. Il più vicino è a cinquanta chilometri. Così ho comprato uno schermo e il venerdì proiettiamo un film in piazza, d’estate, o nella vecchia scuola, d’inverno. Vengono tutti, anche il parroco.
A: Quanto spendi per la casa?
B: Duecento euro al mese. A Milano ne pagavo novecento per una stanza.
A: Consiglieresti questa scelta ai nostri ascoltatori?
B: Sì, ma prima provate a vivere lì d’inverno, non solo ad agosto. E imparate a salutare tutti: qui, se non saluti, la gente si offende.`, [
            q('Davide vive nel paese da…', ['tre anni.', 'tre mesi.', 'due anni.'], 'tre anni fa ha lasciato Milano'),
            q('La prima settimana Davide…', ['voleva andare via.', 'era molto felice.', 'cercava lavoro.'], 'La prima settimana volevo tornare a casa.'),
            q('La signora Concetta gli ha portato…', ['da mangiare.', 'un gatto.', 'una stufa.'], 'con una pentola di minestra'),
            q('Oggi Davide lavora…', ['a casa.', 'a scuola.', 'in un cinema.'], 'adesso lavoro in cucina'),
            q('Il venerdì Davide…', ['fa vedere un film al paese.', 'va al cinema in città.', 'torna a Milano.'], 'il venerdì proiettiamo un film in piazza'),
            q('Davide consiglia di…', ['provare a vivere lì anche d’inverno.', 'andare solo in estate.', 'comprare subito una casa.'], 'prima provate a vivere lì d’inverno'),
          ]),
        ],
      },
      reading: {
        minutes: 40,
        tasks: [
          read('Który kurs pasuje do kogo? Wybierz literę.', 'Corsi del centro civico', `A. Computer facile: mandare e-mail, prenotare visite mediche, parlare con i nipoti in video. Mercoledì mattina.

B. Ballo latino-americano. Si impara in gruppo, non serve un compagno. Venerdì sera, ambiente allegro.

C. Riparare la bicicletta: porta la tua e impara a cambiare una ruota. Un sabato al mese.

D. Italiano per stranieri, livello base. Lunedì e giovedì, gratuito. C’è uno spazio giochi per i bambini.

E. Orto in balcone: pomodori, basilico e insalata anche senza giardino.`, [
            q('Irina è in Italia da poco e ha una figlia di tre anni.', ['D', 'A', 'B', 'C', 'E'], 'C’è uno spazio giochi per i bambini.'),
            q('Nicola va al lavoro in bici e non vuole più spendere soldi dal meccanico.', ['C', 'A', 'B', 'D', 'E'], 'impara a cambiare una ruota'),
            q('Il signor Aldo, 78 anni, vuole vedere i nipoti che vivono in Canada.', ['A', 'B', 'C', 'D', 'E'], 'parlare con i nipoti in video'),
            q('Silvia abita al quinto piano e sogna di coltivare qualcosa.', ['E', 'A', 'B', 'C', 'D'], 'anche senza giardino'),
            q('Barbara è single e vuole conoscere gente nuova divertendosi.', ['B', 'A', 'C', 'D', 'E'], 'Si impara in gruppo, non serve un compagno.'),
          ]),
          read(READ, 'Notizie da Lisbona', `Cara Maria,

finalmente trovo il tempo di scriverti! Da due mesi vivo a Lisbona e lavoro in un albergo. Il primo mese è stato difficile: non capivo niente quando la gente parlava e la sera tornavo a casa con il mal di testa. Adesso va molto meglio, anche perché una collega mi aiuta con il portoghese e io le insegno a cucinare.

Abito in un appartamento con altre due ragazze. La mia stanza è piccola, ma dalla finestra si vede il fiume. L’unico problema sono le salite: qui le strade vanno sempre in su! Però ho perso tre chili.

A Pasqua non posso tornare, perché in albergo c’è troppo lavoro. Perché non vieni tu? I voli costano poco se prenoti entro questa settimana. Puoi dormire da me.

Ti abbraccio,
Simona`, [
            q('Il primo mese Simona aveva problemi con…', ['la lingua.', 'il lavoro.', 'la casa.'], 'non capivo niente quando la gente parlava'),
            q('Simona e la sua collega…', ['si aiutano a vicenda.', 'vivono insieme.', 'studiano cucina.'], 'una collega mi aiuta con il portoghese e io le insegno a cucinare'),
            q('A Simona non piace che le strade siano…', ['in salita.', 'sporche.', 'rumorose.'], 'qui le strade vanno sempre in su'),
            q('A Pasqua Simona…', ['deve lavorare.', 'torna a casa.', 'fa un viaggio.'], 'in albergo c’è troppo lavoro'),
            q('Simona consiglia a Maria di…', ['prenotare subito il volo.', 'cercare un albergo.', 'aspettare l’estate.'], 'I voli costano poco se prenoti entro questa settimana.'),
          ]),
          read(READ, 'Regole della biblioteca', `Benvenuti in biblioteca! Per favore, leggete queste regole.

La tessera è gratuita per chi abita in città; per gli altri costa 10 euro all’anno. I bambini hanno bisogno della firma di un genitore.

Potete prendere cinque libri per trenta giorni e due film per una settimana. Se avete bisogno di più tempo, potete telefonare o scrivere un’e-mail prima della scadenza. Per ogni giorno di ritardo si pagano 20 centesimi.

In sala lettura si può bere acqua, ma non si può mangiare. I telefoni devono essere silenziosi: per parlare, uscite nel cortile.

Avete perso un libro? Dovete ricomprarlo o pagare il suo prezzo. Avete libri vecchi che non volete più? Portateli: li vendiamo a un euro e con i soldi compriamo libri nuovi.`, [
            q('Chi non abita in città…', ['paga la tessera.', 'non può avere la tessera.', 'ha la tessera gratis.'], 'per gli altri costa 10 euro all’anno'),
            q('I film si possono tenere…', ['sette giorni.', 'trenta giorni.', 'due giorni.'], 'due film per una settimana'),
            q('Per avere più tempo bisogna avvisare…', ['prima della fine del prestito.', 'dopo la scadenza.', 'il primo giorno.'], 'prima della scadenza'),
            q('In sala lettura è vietato…', ['mangiare.', 'bere acqua.', 'portare il telefono.'], 'non si può mangiare'),
            q('Con i libri vecchi la biblioteca…', ['guadagna soldi per comprarne altri.', 'fa carta da riciclare.', 'aiuta le scuole.'], 'li vendiamo a un euro e con i soldi compriamo libri nuovi'),
          ]),
          read(READ, 'Il barbiere che regala libri', `Nel suo negozio di Bari, Vito Losacco taglia i capelli da quarant’anni. Da qualche tempo, però, i bambini che vanno da lui possono scegliere: pagare otto euro oppure leggere una storia ad alta voce mentre lui lavora. Chi legge non paga e porta a casa il libro.

«Molti bambini vengono con la testa bassa sul telefono», spiega Vito. «Una volta ho dato un libro a un ragazzino di nove anni. Leggeva male e si vergognava. Gli ho detto che anch’io, a scuola, leggevo malissimo. È tornato ogni mese, anche quando i capelli erano corti!»

I libri arrivano dai clienti, dalle scuole e, da quest’anno, anche da una casa editrice che ha letto la notizia su Internet. Le maestre del quartiere dicono che i bambini di Vito sono diventati più sicuri. E gli adulti? «Anche loro possono leggere», ride Vito, «ma loro pagano!»`, [
            q('Un bambino non paga se…', ['legge una storia.', 'porta un libro.', 'è bravo a scuola.'], 'Chi legge non paga e porta a casa il libro.'),
            q('Il ragazzino di nove anni si vergognava perché…', ['non leggeva bene.', 'aveva i capelli lunghi.', 'non aveva soldi.'], 'Leggeva male e si vergognava.'),
            q('Da bambino Vito…', ['aveva difficoltà a leggere.', 'amava i libri.', 'non andava a scuola.'], 'anch’io, a scuola, leggevo malissimo'),
            q('Da quest’anno riceve libri anche da…', ['una casa editrice.', 'una biblioteca.', 'un giornale.'], 'anche da una casa editrice'),
            q('Secondo le maestre, i bambini…', ['hanno più fiducia in sé.', 'leggono solo dal barbiere.', 'usano di più il telefono.'], 'sono diventati più sicuri'),
          ]),
        ],
      },
      language: {
        minutes: 35,
        tasks: [
          gaps('Wybierz właściwy rodzajnik lub przyimek.', 'La nuova casa', `Mia figlia vive {a|in|da#miasto: a Bologna} Bologna {da|fa|di#od miesiąca, trwa nadal: da} un mese. Abita {in|a|nel#in un appartamento} un appartamento {al|nel|sul#piętro: al terzo piano} terzo piano. Lavora {in|da|alla#in una libreria} una libreria {del|dal|di#di + il centro} centro. Ogni mattina va {al|nel|in#andare al lavoro} lavoro {a|in|con#a piedi} piedi. La domenica pranza {dai|ai|dei#u kogoś: da + i} suoi amici. Mi telefona {ogni|tutti|tutta#ogni + l. poj.} sera prima {di|che|a#prima di + bezokolicznik} dormire.`),
          gaps('Wybierz właściwy czas i formę czasownika.', 'Il gatto della nonna', `Quando ero piccola, mia nonna {aveva|ha avuto|abbia#opis: imperfetto} un gatto che {si chiamava|si è chiamato|chiamava#opis: imperfetto} Leone. {Dormiva|Ha dormito|Dormirà#zwyczaj: imperfetto} sempre sulla sua poltrona. Un giorno Leone {è scomparso|scompariva|ha scomparso#nagłe zdarzenie, z essere}. Lo {abbiamo cercato|cercheremo|siamo cercati#cercare z avere} dappertutto. La nonna {era|sarà|sia#stan: imperfetto} molto triste. Dopo due settimane il telefono {ha suonato|suonava|è suonata}: {era|è stato|sia#kto to był: imperfetto} il pescivendolo. «Signora, il suo gatto {vive|vivere|vivi#mowa wprost, teraz} qui da me. Se vuole, glielo {riporto|riportavo|ho riportato#zaraz to zrobię: presente}!»`),
          gaps(FILL, 'Un regalo per Paolo', `Domani è il compleanno di Paolo e non so che cosa {regalargli|regalarlo|regalarle#jemu: gli}. {Gli|Lo|Le#gli piace} piace la musica, ma i dischi {li|gli|le#dischi: li} ha già tutti. Mia sorella dice che la cosa {migliore|più bene|meglio#najlepszy, przymiotnik: migliore} è un libro. Paolo però legge {poco|poca|pochi#przysłówek: poco}. Alla fine {gli|ne|lo#jemu: gli} compro un biglietto per il concerto {che|chi|cui} c’è a giugno. Così {possiamo|potiamo|potere#noi: possiamo} andarci insieme!`),
        ],
      },
      writing: {
        minutes: 40,
        tasks: [
          write('Racconta come hai conosciuto un amico o un’amica importante. Scrivi quando e dove, com’era e che cosa avete fatto insieme. Devi scrivere almeno 50 parole.', 50, 'Opowiedz, jak poznałaś ważnego przyjaciela lub przyjaciółkę: kiedy, gdzie, jaka to osoba, co razem robiłyście. Co najmniej 50 słów.', [
            'Kiedy i gdzie się poznałyście',
            'Jaka ta osoba była, w imperfetto',
            'Co się wydarzyło, w passato prossimo',
            'Jak jest teraz',
          ], `Ho conosciuto Ewa trentacinque anni fa, il primo giorno di università. Io ero timida e non parlavo con nessuno. Lei aveva una borsa rossa ed era molto allegra. Mi ha chiesto una penna e abbiamo cominciato a parlare. Quel giorno siamo andate a mangiare insieme e poi abbiamo studiato insieme per cinque anni. Adesso vive in Germania, ma ci telefoniamo ogni domenica.`),
          write('Il tuo vicino mette la musica molto alta la sera. Scrivigli un biglietto gentile: spiega il problema e chiedi una soluzione. Devi scrivere almeno 35 parole.', 35, 'Sąsiad wieczorami głośno puszcza muzykę. Napisz do niego uprzejmie: wyjaśnij problem i poproś o rozwiązanie. Co najmniej 35 słów.', [
            'Uprzejme powitanie i pożegnanie',
            'Na czym polega problem',
            'Dlaczego ci to przeszkadza',
            'Prośba lub propozycja',
          ], `Gentile signor Ferri,

sono la vicina del piano di sopra. Mi piace la sua musica, ma la sera è un po’ alta e io mi alzo alle cinque per andare al lavoro. Può abbassarla dopo le dieci, per favore? Grazie mille e buona giornata!

Maria Nowak`),
        ],
      },
      speaking: {
        minutes: 10,
        tasks: [
          interview(['Buongiorno. Mi parli un po’ di lei.', 'Com’è la zona dove abita?', 'Com’era la sua scuola quando era bambina?', 'Preferisce il mare o la montagna? Perché?', 'Che cosa farà stasera?'], [
            'Każda odpowiedź ma co najmniej dwa zdania',
            'Trzecia odpowiedź jest w imperfetto',
            'W czwartej jest porównanie i powód',
            'Ostatnia odpowiedź mówi o przyszłości',
          ], `Buongiorno. Mi chiamo Maria e sono polacca. Sono sposata, ho due figli e lavoro in una banca. Mi piacciono i fiori e la cucina italiana.

Abito in una zona tranquilla, lontano dal centro. Ci sono un parco, una scuola e un piccolo mercato. L’autobus passa ogni dieci minuti.

La mia scuola era piccola e d’inverno faceva freddo. Eravamo trenta in classe. La maestra era severa, ma ci leggeva delle storie bellissime.

Preferisco la montagna, perché è più tranquilla del mare e l’aria è più fresca. In spiaggia mi annoio.

Stasera cucinerò qualcosa di veloce e poi guarderò un film italiano con i sottotitoli.`),
          talk('Parla di un viaggio che ti è piaciuto molto oppure di un viaggio che vorresti fare.', { seconds: 90 }, 'Opowiedz przez około dwie minuty o udanej podróży albo o takiej, którą chciałabyś odbyć.', [
            'Dokąd, kiedy, z kim i czym',
            'Co widziałaś lub co chcesz zobaczyć',
            'Coś, co się wydarzyło, albo dokładny plan',
            'Dlaczego właśnie to miejsce',
          ], `Vorrei parlare di un viaggio a Roma che ho fatto cinque anni fa con mia figlia. Siamo andate in aereo, in aprile. Il tempo era perfetto: c’era il sole, ma non faceva troppo caldo.

Il primo giorno abbiamo visto il Colosseo e il Foro Romano. Abbiamo camminato per dodici chilometri! La sera eravamo stanchissime e siamo entrate in una trattoria piccola, dove non c’erano turisti. Il proprietario non parlava inglese, così ho provato a parlare italiano per la prima volta. Ha capito quasi tutto e ci ha offerto il dolce.

Quel giorno ho deciso di studiare l’italiano. L’anno prossimo vorrei tornare in quella trattoria e raccontare tutto al proprietario, in italiano naturalmente.`),
        ],
      },
    },
  },
];
