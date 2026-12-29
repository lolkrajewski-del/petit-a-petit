// French practice exams, A1 and A2: two papers each.
import { q, hear, read, write, interview, roleplay, talk } from '../exam-kit.js';

const LISTEN = ['Listen, then choose the right answer.', 'Posłuchaj, a potem wybierz właściwą odpowiedź.'];
const READ = ['Read, then answer the questions.', 'Przeczytaj, a potem odpowiedz na pytania.'];

export const A1 = [
  {
    id: 'fr-a1-1',
    level: 'A1',
    parts: {
      listening: {
        minutes: 20,
        tasks: [
          hear(['An announcement at the station.', 'Komunikat na dworcu.'], `Mesdames et messieurs, votre attention, s’il vous plaît. Le train pour Bordeaux de dix heures quinze va partir de la voie quatre, et non de la voie deux. Le train a dix minutes de retard. Merci de votre attention.`, [
            q('Le train va à…', ['Bordeaux.', 'Paris.', 'Toulouse.'], 'Le train pour Bordeaux'),
            q('Le train part de la voie…', ['4.', '2.', '10.'], 'va partir de la voie quatre'),
            q('Le train a…', ['dix minutes de retard.', 'quinze minutes de retard.', 'une heure de retard.'], 'Le train a dix minutes de retard.'),
          ]),
          hear(['A message on the answering machine.', 'Wiadomość na poczcie głosowej.'], `Salut Karim, c’est Julie ! Samedi, c’est mon anniversaire. Je fais une petite fête chez moi, à dix-neuf heures. Est-ce que tu peux apporter des boissons ? Du jus d’orange, par exemple. Moi, je fais le gâteau. Mon adresse, c’est douze, rue Victor-Hugo. Appelle-moi au zéro six, vingt-deux, quarante, trente-cinq, dix-huit. Bisous !`, [
            q('Julie invite Karim pour…', ['son anniversaire.', 'son mariage.', 'un film.'], 'Samedi, c’est mon anniversaire.'),
            q('La fête est à…', ['19 h.', '9 h.', '20 h.'], 'Je fais une petite fête chez moi, à dix-neuf heures.'),
            q('Karim apporte…', ['des boissons.', 'un gâteau.', 'des fleurs.'], 'Est-ce que tu peux apporter des boissons ?'),
            q('Quel est le numéro de Julie ?', ['06 22 40 35 18', '06 22 14 35 18', '06 32 40 25 18'], 'zéro six, vingt-deux, quarante, trente-cinq, dix-huit'),
          ]),
          hear(['A conversation in a shop.', 'Rozmowa w sklepie.'], `A: Bonjour madame, je cherche un pull pour mon mari.
B: Oui, bien sûr. De quelle couleur ?
A: Il aime le bleu.
B: Nous avons ce pull bleu. Il coûte trente-neuf euros. Quelle est sa taille ?
A: Il fait du L.
B: Très bien. Vous payez comment ?
A: Par carte, s’il vous plaît.`, [
            q('La femme achète un pull pour…', ['son mari.', 'son fils.', 'son père.'], 'je cherche un pull pour mon mari'),
            q('De quelle couleur est le pull ?', ['Bleu.', 'Noir.', 'Rouge.'], 'Nous avons ce pull bleu.'),
            q('Le pull coûte…', ['39 €.', '29 €.', '49 €.'], 'Il coûte trente-neuf euros.'),
            q('Elle paie…', ['par carte.', 'en espèces.', 'par chèque.'], 'Par carte, s’il vous plaît.'),
          ]),
          hear(['The weather on the radio.', 'Pogoda w radiu.'], `Bonjour à tous ! Voici la météo de ce dimanche. Dans le nord, il pleut toute la journée et il fait onze degrés. À Paris, il y a des nuages le matin, mais du soleil l’après-midi. Dans le sud, il fait beau et chaud : vingt-six degrés à Nice. Bon dimanche !`, [
            q('C’est la météo de quel jour ?', ['Dimanche.', 'Samedi.', 'Lundi.'], 'Voici la météo de ce dimanche.'),
            q('Dans le nord…', ['il pleut.', 'il neige.', 'il fait beau.'], 'Dans le nord, il pleut toute la journée'),
            q('À Paris, l’après-midi, il y a…', ['du soleil.', 'de la pluie.', 'du vent.'], 'mais du soleil l’après-midi'),
            q('Quelle température fait-il à Nice ?', ['26 °C', '16 °C', '11 °C'], 'vingt-six degrés à Nice'),
          ]),
        ],
      },
      reading: {
        minutes: 30,
        tasks: [
          read(['An e-mail from a friend.', 'E-mail od przyjaciółki.'], 'De : Clara', `Salut Emma,

Je suis à Lyon pour une semaine, chez ma sœur. Elle habite dans un petit appartement au troisième étage, près de la gare. Le matin, elle travaille, et moi, je visite la ville. J’adore les musées ! L’après-midi, nous allons au marché ou au parc avec ses deux enfants.

Je rentre à Paris vendredi soir. On déjeune ensemble samedi ? Je connais un bon restaurant italien, place d’Italie. Il ouvre à midi.

Bisous,
Clara`, [
            q('Clara est à Lyon…', ['chez sa sœur.', 'à l’hôtel.', 'chez Emma.'], 'chez ma sœur'),
            q('L’appartement est…', ['près de la gare.', 'près du parc.', 'loin du centre.'], 'près de la gare'),
            q('Le matin, Clara…', ['visite la ville.', 'travaille.', 'va au marché.'], 'moi, je visite la ville'),
            q('Quand est-ce que Clara rentre à Paris ?', ['Vendredi.', 'Samedi.', 'Dimanche.'], 'Je rentre à Paris vendredi soir.'),
            q('Clara propose à Emma de…', ['déjeuner au restaurant.', 'venir à Lyon.', 'visiter un musée.'], 'On déjeune ensemble samedi ?'),
          ]),
          read(['A notice at the swimming pool.', 'Informacja na basenie.'], 'Piscine municipale des Lilas', `Horaires
Lundi, mardi, jeudi : 12 h – 20 h
Mercredi et samedi : 9 h – 19 h
Dimanche : 9 h – 13 h
Fermé le vendredi

Tarifs
Adultes : 4,50 €
Enfants (moins de 12 ans) : 2 €
Gratuit pour les enfants de moins de 3 ans

Le bonnet de bain est obligatoire. Il est interdit de manger au bord de la piscine.`, [
            q('Quel jour est-ce que la piscine est fermée ?', ['Le vendredi.', 'Le dimanche.', 'Le lundi.'], 'Fermé le vendredi'),
            q('Le dimanche, la piscine ferme à…', ['13 h.', '19 h.', '20 h.'], 'Dimanche : 9 h – 13 h'),
            q('Pour un enfant de dix ans, le prix est de…', ['2 €.', '4,50 €.', '0 €.'], 'Enfants (moins de 12 ans) : 2 €'),
            q('À la piscine, il faut…', ['porter un bonnet.', 'apporter à manger.', 'avoir douze ans.'], 'Le bonnet de bain est obligatoire.'),
          ]),
          read(['Small ads. Which one is for each person?', 'Ogłoszenia. Które jest dla kogo?'], 'Petites annonces', `A. Je donne des cours de piano à la maison, le mercredi et le samedi. 20 € l’heure.

B. À vendre : vélo pour femme, rouge, très bon état. 80 €. Tél. le soir.

C. Étudiante cherche une chambre près de l’université, 400 € maximum.

D. Famille cherche une personne pour garder deux enfants, le soir après l’école.

E. À louer : maison à la mer, trois chambres, jardin. Juillet et août.`, [
            q('Marie veut faire de la musique. Elle répond à l’annonce…', ['A', 'B', 'C', 'D', 'E'], 'Je donne des cours de piano à la maison'),
            q('Paul et sa famille cherchent une maison pour l’été. Ils répondent à l’annonce…', ['E', 'A', 'B', 'C', 'D'], 'À louer : maison à la mer'),
            q('Lucie aime les enfants et cherche du travail le soir. Elle répond à l’annonce…', ['D', 'A', 'B', 'C', 'E'], 'Famille cherche une personne pour garder deux enfants'),
            q('Monsieur Roux a une chambre libre pour une étudiante. Il répond à l’annonce…', ['C', 'A', 'B', 'D', 'E'], 'Étudiante cherche une chambre'),
            q('Anne veut aller au travail à vélo. Elle répond à l’annonce…', ['B', 'A', 'C', 'D', 'E'], 'À vendre : vélo pour femme'),
          ]),
        ],
      },
      writing: {
        minutes: 30,
        tasks: [
          write('Vous vous inscrivez à un club de sport. Écrivez vos informations : prénom, nom, date de naissance, nationalité, adresse, profession, langues parlées, sport préféré.', 12, ['Fill in a form: write each piece of information with its label, as on a form.', 'Wypełnij formularz: przy każdej rubryce podaj swoje dane, tak jak na druku.'], [
            ['Every line of the form has an answer', 'Każda rubryka ma odpowiedź'],
            ['The date is written the French way: day, month, year', 'Data jest zapisana po francusku: dzień, miesiąc, rok'],
            ['Nationality, profession and languages are in French, in the right form', 'Narodowość, zawód i języki są po francusku i we właściwej formie'],
          ], `Prénom : Anna
Nom : Nowak
Date de naissance : 14 mai 1996
Nationalité : polonaise
Adresse : 8, rue des Fleurs, 69003 Lyon
Profession : professeure de mathématiques
Langues parlées : polonais, anglais, un peu français
Sport préféré : la natation`),
          write('Vous êtes en vacances. Vous écrivez une carte postale à un ami français. Vous dites où vous êtes, avec qui, quel temps il fait et ce que vous faites. (40 mots minimum)', 40, ['Write a postcard to a French friend: where you are, with whom, the weather, what you do. At least 40 words.', 'Napisz pocztówkę do francuskiego kolegi: gdzie jesteś, z kim, jaka jest pogoda, co robisz. Co najmniej 40 słów.'], [
            ['A greeting at the start and a goodbye at the end', 'Powitanie na początku i pożegnanie na końcu'],
            ['Where you are, and with whom', 'Gdzie jesteś i z kim'],
            ['What the weather is like', 'Jaka jest pogoda'],
            ['At least two things you do there', 'Co najmniej dwie rzeczy, które tam robisz'],
          ], `Salut Thomas,

Comment ça va ? Je suis en vacances à Gdańsk avec ma sœur. La ville est très belle. Il fait beau, mais il y a du vent. Le matin, nous visitons les musées et l’après-midi, nous allons à la plage. Le soir, on mange du poisson au restaurant. C’est super !

À bientôt,
Anna`),
        ],
      },
      speaking: {
        minutes: 7,
        tasks: [
          interview(['Bonjour ! Comment vous appelez-vous ?', 'Quel âge avez-vous ?', 'Où est-ce que vous habitez ?', 'Parlez-moi de votre famille.', 'Qu’est-ce que vous faites dans la vie ?', 'Qu’est-ce que vous aimez faire le week-end ?'], [
            ['You answered all six questions', 'Jest odpowiedź na wszystkie sześć pytań'],
            ['Most answers are full sentences, not one word', 'Większość odpowiedzi to pełne zdania, a nie jedno słowo'],
            ['You said at least two things about your family', 'O rodzinie padły co najmniej dwie informacje'],
          ], `Bonjour ! Je m’appelle Anna.

J’ai vingt-neuf ans.

J’habite à Cracovie, en Pologne. C’est une grande ville.

J’ai un frère et une sœur. Mon frère s’appelle Piotr. Il est marié et il a deux enfants.

Je suis professeure. Je travaille dans une école.

Le week-end, j’aime lire, voir mes amis et faire du vélo.`),
          talk('Posez des questions à l’examinateur avec ces mots : profession – vacances – sport – enfants – restaurant.', { seconds: 60 }, ['Ask the examiner five questions, one with each word. Say each one aloud.', 'Zadaj egzaminatorowi pięć pytań, po jednym z każdym słowem. Każde powiedz na głos.'], [
            ['Five questions, one for each word', 'Pięć pytań, po jednym na każde słowo'],
            ['The questions are polite: vous, not tu', 'Pytania są grzeczne: vous, a nie tu'],
            ['At least two different ways to ask (est-ce que, quel, où, combien…)', 'Co najmniej dwa różne sposoby pytania (est-ce que, quel, où, combien…)'],
          ], `Quelle est votre profession ?

Où est-ce que vous allez en vacances ?

Est-ce que vous faites du sport ?

Est-ce que vous avez des enfants ?

Quel est votre restaurant préféré ?`),
          roleplay('Vous êtes à la boulangerie. Vous achetez du pain et un gâteau. Vous demandez les prix et vous payez.', ['You are at the baker’s. Buy bread and a cake, ask the prices and pay.', 'Jesteś w piekarni. Kup chleb i ciasto, zapytaj o ceny i zapłać.'], ['Bonjour ! Vous désirez ?', 'Oui, voilà une baguette. Et avec ça ?', 'Nous avons des tartes aux pommes et des gâteaux au chocolat.', 'Très bien. Alors, ça fait onze euros cinquante.', 'Merci. Bonne journée !'], [
            ['You greeted and said goodbye', 'Było powitanie i pożegnanie'],
            ['You asked for bread and a cake', 'Padła prośba o chleb i ciasto'],
            ['You asked for at least one price', 'Padło pytanie co najmniej o jedną cenę'],
            ['You said how you pay', 'Wiadomo, jak płacisz'],
          ], `Bonjour madame. Je voudrais une baguette, s’il vous plaît.

Je voudrais aussi un gâteau. Qu’est-ce que vous avez ?

Combien coûte la tarte aux pommes ? D’accord, je prends la tarte aux pommes.

Je peux payer par carte ? Voilà.

Merci, au revoir, bonne journée !`),
        ],
      },
    },
  },
  {
    id: 'fr-a1-2',
    level: 'A1',
    parts: {
      listening: {
        minutes: 20,
        tasks: [
          hear(['An announcement in a supermarket.', 'Ogłoszenie w supermarkecie.'], `Chers clients, bienvenue dans votre magasin. Aujourd’hui, les fruits sont à moitié prix : les pommes coûtent un euro vingt le kilo. Attention, le magasin ferme ce soir à dix-neuf heures trente. Merci et bonne journée !`, [
            q('Aujourd’hui, la promotion est sur…', ['les fruits.', 'le pain.', 'la viande.'], 'les fruits sont à moitié prix'),
            q('Un kilo de pommes coûte…', ['1,20 €.', '2,20 €.', '1,90 €.'], 'les pommes coûtent un euro vingt le kilo'),
            q('Ce soir, le magasin ferme à…', ['19 h 30.', '20 h 30.', '18 h 30.'], 'le magasin ferme ce soir à dix-neuf heures trente'),
          ]),
          hear(['A message from the doctor’s.', 'Wiadomość z gabinetu lekarskiego.'], `Bonjour madame Petit, ici le cabinet du docteur Martin. Vous avez rendez-vous mardi à neuf heures, mais le docteur est malade. Est-ce que vous pouvez venir jeudi à quatorze heures ? Rappelez-nous au zéro un, quarante-deux, seize, cinquante, onze. Merci, au revoir.`, [
            q('Qui téléphone ?', ['Le cabinet du médecin.', 'Une amie.', 'L’école.'], 'ici le cabinet du docteur Martin'),
            q('Pourquoi est-ce qu’on change le rendez-vous ?', ['Le docteur est malade.', 'Le docteur est en vacances.', 'Madame Petit travaille.'], 'le docteur est malade'),
            q('Le nouveau rendez-vous est…', ['jeudi à 14 h.', 'mardi à 9 h.', 'jeudi à 4 h.'], 'Est-ce que vous pouvez venir jeudi à quatorze heures ?'),
            q('Quel est le numéro du cabinet ?', ['01 42 16 50 11', '01 42 06 50 11', '01 52 16 40 11'], 'zéro un, quarante-deux, seize, cinquante, onze'),
          ]),
          hear(['Two people meet in a language class.', 'Dwie osoby poznają się na kursie językowym.'], `A: Salut ! Tu es nouveau ici ?
B: Oui, je m’appelle Diego. Je suis espagnol.
A: Moi, c’est Lena. Je suis allemande. Tu habites où ?
B: J’habite près de l’école, avec un ami. Et toi ?
A: Moi, j’habite dans une famille française. Ils sont très gentils.
B: Pourquoi est-ce que tu apprends le français ?
A: Pour mon travail. Je suis infirmière. Et toi ?
B: Moi, c’est parce que ma copine est française !`, [
            q('Diego est…', ['espagnol.', 'italien.', 'français.'], 'Je suis espagnol.'),
            q('Lena habite…', ['dans une famille.', 'avec un ami.', 'seule.'], 'j’habite dans une famille française'),
            q('Quelle est la profession de Lena ?', ['Infirmière.', 'Professeure.', 'Étudiante.'], 'Je suis infirmière.'),
            q('Diego apprend le français pour…', ['sa copine.', 'son travail.', 'ses études.'], 'c’est parce que ma copine est française'),
          ]),
          hear(['Someone asks the way.', 'Ktoś pyta o drogę.'], `A: Excusez-moi monsieur, je cherche la poste.
B: La poste ? C’est facile. Vous allez tout droit et vous prenez la deuxième rue à gauche.
A: La deuxième à gauche, d’accord.
B: La poste est à côté de la banque, en face du cinéma.
A: C’est loin ?
B: Non, c’est à cinq minutes à pied.
A: Merci beaucoup !`, [
            q('La femme cherche…', ['la poste.', 'la banque.', 'le cinéma.'], 'je cherche la poste'),
            q('Elle doit prendre…', ['la deuxième rue à gauche.', 'la première rue à gauche.', 'la deuxième rue à droite.'], 'vous prenez la deuxième rue à gauche'),
            q('La poste est à côté…', ['de la banque.', 'du cinéma.', 'de la gare.'], 'La poste est à côté de la banque'),
            q('C’est à cinq minutes…', ['à pied.', 'en bus.', 'en voiture.'], 'c’est à cinq minutes à pied'),
          ]),
        ],
      },
      reading: {
        minutes: 30,
        tasks: [
          read(['A message on the fridge.', 'Kartka na lodówce.'], 'Pour Léo', `Bonjour Léo !

Je suis au travail jusqu’à dix-huit heures. Ton déjeuner est dans le frigo : du poulet et du riz. Il y a aussi une glace pour le dessert.

Après le déjeuner, fais tes devoirs et range ta chambre, s’il te plaît. À seize heures, tu as ton cours de guitare. N’oublie pas ta clé !

Ce soir, papa prépare des crêpes.

Bisous,
Maman`, [
            q('La mère de Léo rentre après…', ['18 h.', '16 h.', '14 h.'], 'Je suis au travail jusqu’à dix-huit heures.'),
            q('Pour le déjeuner, Léo mange…', ['du poulet et du riz.', 'des crêpes.', 'une salade.'], 'du poulet et du riz'),
            q('À seize heures, Léo a un cours…', ['de guitare.', 'de sport.', 'de français.'], 'À seize heures, tu as ton cours de guitare.'),
            q('Léo doit…', ['ranger sa chambre.', 'faire les courses.', 'préparer le dîner.'], 'range ta chambre'),
            q('Qui prépare le dîner ?', ['Le père.', 'La mère.', 'Léo.'], 'Ce soir, papa prépare des crêpes.'),
          ]),
          read(['A programme for the weekend.', 'Program na weekend.'], 'Fête du quartier Saint-Michel', `Samedi 14 juin
10 h : marché aux fleurs, place de l’Église
14 h : jeux pour les enfants au parc (gratuit)
20 h 30 : concert de jazz, salle des fêtes (8 €)

Dimanche 15 juin
9 h : course à pied, départ devant la mairie
12 h 30 : grand repas dans la rue. Apportez un plat !
17 h : film pour toute la famille, bibliothèque (3 €)`, [
            q('Où est le marché aux fleurs ?', ['Place de l’Église.', 'Au parc.', 'Devant la mairie.'], 'marché aux fleurs, place de l’Église'),
            q('Les jeux pour les enfants coûtent…', ['0 €.', '3 €.', '8 €.'], 'jeux pour les enfants au parc (gratuit)'),
            q('Le concert est…', ['samedi soir.', 'samedi matin.', 'dimanche soir.'], '20 h 30 : concert de jazz'),
            q('Pour le repas de dimanche, il faut…', ['apporter un plat.', 'payer 8 €.', 'réserver.'], 'Apportez un plat !'),
          ]),
          read(['Notices. Where can you read them?', 'Napisy. Gdzie można je przeczytać?'], 'Panneaux', `A. Silence, s’il vous plaît. Les livres sont à rendre avant le 30.

B. Embarquement porte 12. Gardez votre passeport à la main.

C. Plat du jour : poisson, légumes, dessert. 14 €.

D. Prenez un comprimé matin et soir, avec un verre d’eau.

E. Descendez à l’avant. Ne parlez pas au conducteur.`, [
            q('Au restaurant, on lit le panneau…', ['C', 'A', 'B', 'D', 'E'], 'Plat du jour'),
            q('À l’aéroport, on lit le panneau…', ['B', 'A', 'C', 'D', 'E'], 'Embarquement porte 12'),
            q('À la bibliothèque, on lit le panneau…', ['A', 'B', 'C', 'D', 'E'], 'Les livres sont à rendre avant le 30.'),
            q('Dans le bus, on lit le panneau…', ['E', 'A', 'B', 'C', 'D'], 'Ne parlez pas au conducteur.'),
            q('Sur un médicament, on lit le texte…', ['D', 'A', 'B', 'C', 'E'], 'Prenez un comprimé matin et soir'),
          ]),
        ],
      },
      writing: {
        minutes: 30,
        tasks: [
          write('Vous arrivez à l’hôtel. Écrivez vos informations : nom, prénom, nationalité, adresse, numéro de téléphone, date d’arrivée, date de départ, nombre de personnes.', 12, ['Fill in the hotel form: write each piece of information with its label.', 'Wypełnij formularz hotelowy: przy każdej rubryce podaj swoje dane.'], [
            ['Every line of the form has an answer', 'Każda rubryka ma odpowiedź'],
            ['Both dates are written day first, with the month in French', 'Obie daty zaczynają się od dnia, a miesiąc jest po francusku'],
            ['Nationality agrees with you: polonais or polonaise', 'Narodowość jest we właściwym rodzaju: polonais albo polonaise'],
          ], `Nom : Nowak
Prénom : Anna
Nationalité : polonaise
Adresse : 12, rue Długa, Cracovie, Pologne
Téléphone : 0048 600 100 200
Date d’arrivée : 3 juillet
Date de départ : 10 juillet
Nombre de personnes : deux`),
          write('C’est votre anniversaire. Vous invitez un ami français par e-mail. Vous dites le jour, l’heure et le lieu, ce que vous allez faire, et ce qu’il peut apporter. (40 mots minimum)', 40, ['Invite a French friend to your birthday by e-mail: day, time and place, what you will do, what to bring. At least 40 words.', 'Zaproś e-mailem francuskiego kolegę na urodziny: dzień, godzina i miejsce, co będziecie robić, co może przynieść. Co najmniej 40 słów.'], [
            ['A greeting at the start and a goodbye at the end', 'Powitanie na początku i pożegnanie na końcu'],
            ['Day, time and place', 'Dzień, godzina i miejsce'],
            ['What you are going to do', 'Co będziecie robić'],
            ['What your friend can bring', 'Co kolega może przynieść'],
          ], `Bonjour Paul,

Samedi prochain, c’est mon anniversaire ! Je t’invite chez moi à dix-neuf heures. J’habite 8, rue des Fleurs, au deuxième étage. Nous allons manger une pizza, écouter de la musique et danser. Est-ce que tu peux apporter un dessert ? Réponds-moi vite !

Bisous,
Anna`),
        ],
      },
      speaking: {
        minutes: 7,
        tasks: [
          interview(['Bonjour ! Vous pouvez vous présenter ?', 'Vous habitez dans une maison ou dans un appartement ?', 'Comment est votre ville ?', 'Qu’est-ce que vous faites le matin ?', 'Qu’est-ce que vous aimez manger ?', 'Pourquoi est-ce que vous apprenez le français ?'], [
            ['You answered all six questions', 'Jest odpowiedź na wszystkie sześć pytań'],
            ['You gave your name, age or country, and what you do', 'Padło imię, wiek lub kraj i to, czym się zajmujesz'],
            ['The last answer has a reason with parce que or pour', 'W ostatniej odpowiedzi jest powód z parce que lub pour'],
          ], `Bonjour ! Je m’appelle Anna, j’ai vingt-neuf ans et je suis polonaise. Je suis professeure.

J’habite dans un appartement, au centre-ville. Il est petit, mais très joli.

Ma ville est grande et belle. Il y a beaucoup de cafés et un grand parc.

Le matin, je me lève à sept heures, je prends mon petit-déjeuner et je vais au travail en bus.

J’aime les légumes et le poisson, mais je n’aime pas la viande.

J’apprends le français parce que j’adore Paris et parce que j’ai des amis en France.`),
          talk('Posez des questions à l’examinateur avec ces mots : prénom – langue – animal – cinéma – dimanche.', { seconds: 60 }, ['Ask the examiner five questions, one with each word. Say each one aloud.', 'Zadaj egzaminatorowi pięć pytań, po jednym z każdym słowem. Każde powiedz na głos.'], [
            ['Five questions, one for each word', 'Pięć pytań, po jednym na każde słowo'],
            ['The questions are polite: vous, not tu', 'Pytania są grzeczne: vous, a nie tu'],
            ['At least two different ways to ask (est-ce que, quel, où, combien…)', 'Co najmniej dwa różne sposoby pytania (est-ce que, quel, où, combien…)'],
          ], `Quel est votre prénom ?

Quelles langues est-ce que vous parlez ?

Est-ce que vous avez un animal ?

Est-ce que vous allez souvent au cinéma ?

Qu’est-ce que vous faites le dimanche ?`),
          roleplay('Vous téléphonez à un restaurant pour réserver une table. Vous donnez le jour, l’heure, le nombre de personnes et votre nom.', ['You phone a restaurant to book a table: day, time, number of people and your name.', 'Dzwonisz do restauracji, żeby zarezerwować stolik: dzień, godzina, liczba osób i nazwisko.'], ['Restaurant Le Jardin, bonjour !', 'Oui, pour quel jour ?', 'À quelle heure ? Et pour combien de personnes ?', 'D’accord. C’est à quel nom ? Vous pouvez épeler ?', 'C’est noté. Merci et à samedi !'], [
            ['You said why you are calling', 'Wiadomo, po co dzwonisz'],
            ['Day, time and number of people', 'Dzień, godzina i liczba osób'],
            ['You spelled your name with French letters', 'Nazwisko jest przeliterowane po francusku'],
            ['You thanked and said goodbye', 'Było podziękowanie i pożegnanie'],
          ], `Bonjour, je voudrais réserver une table, s’il vous plaît.

Pour samedi soir.

À vingt heures, pour quatre personnes.

Au nom de Nowak. N, O, W, A, K.

Merci beaucoup, au revoir !`),
        ],
      },
    },
  },
];

export const A2 = [
  {
    id: 'fr-a2-1',
    level: 'A2',
    parts: {
      listening: {
        minutes: 25,
        tasks: [
          hear(['Announcements in public places.', 'Komunikaty w miejscach publicznych.'], `A: Votre attention, s’il vous plaît. En raison de travaux, la ligne huit du métro est fermée entre les stations Opéra et Bastille jusqu’à lundi matin. Des bus gratuits remplacent les métros. Ils partent toutes les dix minutes devant la station Opéra.
B: Mesdames et messieurs, notre musée ferme ses portes dans trente minutes. Nous vous demandons de vous diriger vers la sortie. La boutique, au rez-de-chaussée, reste ouverte jusqu’à dix-neuf heures. Nous vous rappelons que l’entrée est gratuite le premier dimanche du mois.
C: Chers voyageurs, nous arrivons dans quelques minutes à Marseille, terminus de ce train. Vérifiez que vous n’avez rien oublié à votre place. À Marseille, il fait vingt-huit degrés. Nous espérons que vous avez fait un bon voyage.`, [
            q('Pourquoi est-ce que la ligne 8 est fermée ?', ['Il y a des travaux.', 'Il y a une grève.', 'Il y a eu un accident.'], 'En raison de travaux'),
            q('Pour aller d’Opéra à Bastille, on peut prendre…', ['un bus gratuit.', 'un taxi.', 'une autre ligne de métro.'], 'Des bus gratuits remplacent les métros.'),
            q('Dans une demi-heure, le musée va…', ['fermer.', 'ouvrir une nouvelle salle.', 'commencer une visite.'], 'notre musée ferme ses portes dans trente minutes'),
            q('Le musée est gratuit…', ['le premier dimanche du mois.', 'tous les dimanches.', 'après 19 heures.'], 'l’entrée est gratuite le premier dimanche du mois'),
            q('On demande aux voyageurs de…', ['vérifier leurs affaires.', 'montrer leur billet.', 'changer de train.'], 'Vérifiez que vous n’avez rien oublié à votre place.'),
          ]),
          hear(['A message on your voicemail.', 'Wiadomość na poczcie głosowej.'], `Salut, c’est Sophie. Je t’appelle pour samedi. Tu sais, on devait aller à la montagne, mais la météo annonce de la neige et beaucoup de vent. Alors, j’ai une autre idée : on pourrait visiter la nouvelle exposition de photos au centre culturel. Mon frère y est allé hier et il a adoré. Après, je t’invite à manger une raclette à la maison. J’ai déjà acheté le fromage ! Il faut juste que tu apportes des pommes de terre. On se retrouve à quatorze heures devant le centre culturel ? Rappelle-moi avant ce soir parce que je dois réserver les billets sur Internet.`, [
            q('Pourquoi est-ce que Sophie change le programme ?', ['À cause du temps.', 'Elle est malade.', 'Elle doit travailler.'], 'la météo annonce de la neige et beaucoup de vent'),
            q('Sophie propose d’aller voir…', ['une exposition.', 'un film.', 'son frère.'], 'on pourrait visiter la nouvelle exposition de photos'),
            q('Qui a déjà vu l’exposition ?', ['Le frère de Sophie.', 'Sophie.', 'Une amie.'], 'Mon frère y est allé hier et il a adoré.'),
            q('Qu’est-ce que vous devez apporter ?', ['Des pommes de terre.', 'Du fromage.', 'Du vin.'], 'Il faut juste que tu apportes des pommes de terre.'),
            q('Vous devez rappeler Sophie avant ce soir parce qu’elle…', ['doit réserver les billets.', 'part à la montagne.', 'fait les courses.'], 'je dois réserver les billets sur Internet'),
          ]),
          hear(['A programme on the radio.', 'Audycja w radiu.'], `A: Aujourd’hui, nous recevons Marc Dubois. Marc, vous avez quarante-deux ans et vous êtes boulanger depuis trois ans. Qu’est-ce que vous faisiez avant ?
B: Avant, j’étais informaticien dans une grande banque. Je gagnais bien ma vie, mais je passais toute la journée devant un écran et je ne voyais jamais mes enfants.
A: Et pourquoi la boulangerie ?
B: Quand j’étais petit, mon grand-père faisait du pain tous les dimanches. J’adorais cette odeur. Un jour, je me suis dit : pourquoi pas ?
A: Est-ce que c’est difficile ?
B: Oui, je me lève à trois heures du matin, c’est le plus dur. Mais à treize heures, j’ai fini, et je peux aller chercher mes enfants à l’école.
A: Vous avez un conseil pour nos auditeurs ?
B: Prenez le temps de bien apprendre le métier. Moi, j’ai fait une formation d’un an avant d’ouvrir ma boutique.`, [
            q('Avant, Marc travaillait…', ['dans une banque.', 'dans une école.', 'dans une boulangerie.'], 'j’étais informaticien dans une grande banque'),
            q('Dans son ancien travail, Marc n’aimait pas…', ['être toujours devant un écran.', 'son salaire.', 'ses collègues.'], 'je passais toute la journée devant un écran'),
            q('L’idée de faire du pain vient de…', ['son grand-père.', 'ses enfants.', 'sa femme.'], 'mon grand-père faisait du pain tous les dimanches'),
            q('Pour Marc, le plus difficile, c’est de…', ['se lever très tôt.', 'travailler le dimanche.', 'parler aux clients.'], 'je me lève à trois heures du matin, c’est le plus dur'),
            q('Marc conseille de…', ['bien se former.', 'changer vite de métier.', 'travailler en famille.'], 'Prenez le temps de bien apprendre le métier.'),
          ]),
          hear(['Two friends make plans.', 'Dwoje przyjaciół się umawia.'], `A: Alors, on lui offre quoi, à Nadia, pour son départ ?
B: J’avais pensé à un livre de cuisine.
A: Elle en a déjà dix ! Et un sac de voyage ? Elle part au Canada pour un an.
B: C’est une bonne idée, mais c’est cher, non ?
A: Si on demande à tout le monde au bureau, ça fait cinq euros par personne.
B: D’accord pour le sac, alors. Tu peux l’acheter ? Moi, je travaille jusqu’à vingt heures cette semaine.
A: Oui, j’irai jeudi. Et toi, tu t’occupes de la carte ?
B: Pas de problème. Je la ferai signer par toute l’équipe.`, [
            q('Nadia va…', ['partir à l’étranger.', 'se marier.', 'fêter son anniversaire.'], 'Elle part au Canada pour un an.'),
            q('Les deux collègues choisissent d’offrir…', ['un sac.', 'un livre.', 'de l’argent.'], 'D’accord pour le sac, alors.'),
            q('Chaque personne va payer…', ['5 €.', '10 €.', '20 €.'], 'ça fait cinq euros par personne'),
            q('L’homme ne peut pas acheter le cadeau parce qu’il…', ['finit tard.', 'n’a pas d’argent.', 'n’aime pas les magasins.'], 'je travaille jusqu’à vingt heures cette semaine'),
            q('Il va s’occuper…', ['de la carte.', 'du repas.', 'des boissons.'], 'Je la ferai signer par toute l’équipe.'),
          ]),
        ],
      },
      reading: {
        minutes: 30,
        tasks: [
          read(['Holiday offers. Which one suits each person?', 'Oferty wakacyjne. Która pasuje do kogo?'], 'Séjours d’été', `A. Une semaine de randonnée dans les Pyrénées avec un guide. Vous dormez dans des refuges. Bonne condition physique nécessaire.

B. Hôtel trois étoiles au bord de la mer. Club pour les enfants de quatre à douze ans toute la journée, spectacles le soir.

C. Stage de cuisine en Provence : cinq matinées avec un chef, visites de marchés l’après-midi.

D. Croisière sur le Rhône, de Lyon à Avignon. Cabines confortables, repas compris, visites en petits groupes pour les seniors.

E. Séjour linguistique à Dublin. Vingt heures de cours par semaine et logement en famille.`, [
            q('Mathilde veut parler anglais avant la rentrée.', ['E', 'A', 'B', 'C', 'D'], 'Séjour linguistique à Dublin.'),
            q('M. et Mme Leroy ont soixante-quinze ans et n’aiment pas marcher longtemps.', ['D', 'A', 'B', 'C', 'E'], 'visites en petits groupes pour les seniors'),
            q('Hugo est sportif et adore la nature.', ['A', 'B', 'C', 'D', 'E'], 'Une semaine de randonnée dans les Pyrénées avec un guide.'),
            q('Les Garnier veulent se reposer, mais leurs deux fils s’ennuient vite.', ['B', 'A', 'C', 'D', 'E'], 'Club pour les enfants de quatre à douze ans toute la journée'),
            q('Ali aimerait apprendre à préparer des plats du Sud.', ['C', 'A', 'B', 'D', 'E'], 'Stage de cuisine en Provence'),
          ]),
          read(['A letter to residents.', 'List do mieszkańców.'], 'Information aux habitants de l’immeuble', `Madame, Monsieur,

Du 3 au 14 mars, une entreprise va changer l’ascenseur de l’immeuble. Pendant ces deux semaines, vous devrez utiliser l’escalier. Les travaux commenceront à 8 heures et finiront à 17 heures. Il n’y aura pas de travaux le week-end.

Si vous avez des difficultés pour monter ou pour porter vos courses, vous pouvez appeler le gardien, M. Fabre, qui vous aidera entre 9 heures et midi.

Le mercredi 5 mars, l’électricité sera coupée de 10 heures à 11 heures. Pensez à éteindre vos ordinateurs avant cette heure.

Nous vous remercions de votre patience.

La direction`, [
            q('Pendant deux semaines, les habitants ne pourront pas…', ['prendre l’ascenseur.', 'prendre l’escalier.', 'entrer par la porte principale.'], 'vous devrez utiliser l’escalier'),
            q('Le samedi, l’entreprise…', ['ne travaille pas.', 'travaille le matin.', 'travaille jusqu’à 17 h.'], 'Il n’y aura pas de travaux le week-end.'),
            q('On peut demander de l’aide au gardien…', ['le matin.', 'l’après-midi.', 'toute la journée.'], 'qui vous aidera entre 9 heures et midi'),
            q('Le 5 mars, il faut…', ['éteindre les ordinateurs.', 'rester à la maison.', 'téléphoner au gardien.'], 'Pensez à éteindre vos ordinateurs avant cette heure.'),
          ]),
          read(['Rules and advice.', 'Zasady i rady.'], 'Louer un vélo en ville', `1. Téléchargez l’application et créez un compte. Vous devez avoir au moins quatorze ans.

2. Choisissez un abonnement : à la journée (5 €), au mois (18 €) ou à l’année (90 €). Les trente premières minutes de chaque trajet sont gratuites. Ensuite, vous payez un euro par demi-heure.

3. Avant de partir, vérifiez les freins et les pneus. Si le vélo a un problème, signalez-le dans l’application et prenez-en un autre.

4. Rendez toujours le vélo dans une station. Si vous le laissez dans la rue, vous payez une amende de vingt euros.

5. Le casque est obligatoire pour les moins de douze ans et conseillé pour tous.`, [
            q('Pour louer un vélo, il faut…', ['avoir quatorze ans ou plus.', 'avoir un permis.', 'habiter en ville.'], 'Vous devez avoir au moins quatorze ans.'),
            q('Un trajet de vingt minutes avec un abonnement coûte…', ['0 € de plus.', '1 € de plus.', '5 € de plus.'], 'Les trente premières minutes de chaque trajet sont gratuites.'),
            q('Si le vélo ne marche pas bien, vous devez…', ['prendre un autre vélo.', 'le réparer.', 'payer vingt euros.'], 'signalez-le dans l’application et prenez-en un autre'),
            q('On paie une amende si on…', ['laisse le vélo dans la rue.', 'roule sans casque.', 'rend le vélo en retard.'], 'Si vous le laissez dans la rue, vous payez une amende de vingt euros.'),
          ]),
          read(['A short article.', 'Krótki artykuł.'], 'Un café pas comme les autres', `À Nantes, le café « Répare-tout » a ouvert ses portes l’année dernière. Ici, on ne vient pas seulement pour boire un thé : on apporte aussi sa vieille radio, son grille-pain cassé ou son pantalon troué. Des bénévoles aident les clients à réparer eux-mêmes leurs objets.

« Au début, nous étions trois amis », raconte Hélène, soixante-six ans, ancienne couturière. « Maintenant, il y a vingt bénévoles et nous ouvrons deux soirs par semaine. » La réparation est gratuite, mais chacun peut laisser un peu d’argent pour acheter des outils.

En un an, le café a sauvé plus de huit cents objets de la poubelle. Les clients sont contents, et pas seulement parce qu’ils économisent. « J’ai appris à me servir d’une machine à coudre et j’ai rencontré mes voisins », explique Yanis, vingt-trois ans. En septembre, un deuxième café va ouvrir à Rennes.`, [
            q('Dans ce café, les clients…', ['réparent leurs objets avec de l’aide.', 'achètent des objets réparés.', 'laissent leurs objets et reviennent.'], 'Des bénévoles aident les clients à réparer eux-mêmes leurs objets.'),
            q('Avant, Hélène était…', ['couturière.', 'serveuse.', 'professeure.'], 'ancienne couturière'),
            q('Le café est ouvert…', ['deux soirs par semaine.', 'tous les soirs.', 'le week-end.'], 'nous ouvrons deux soirs par semaine'),
            q('Pour une réparation, on paie…', ['ce qu’on veut.', 'huit euros.', 'le prix des outils.'], 'chacun peut laisser un peu d’argent'),
            q('Yanis est content parce qu’il a…', ['appris quelque chose et rencontré des gens.', 'trouvé un travail.', 'acheté une machine à coudre.'], 'J’ai appris à me servir d’une machine à coudre et j’ai rencontré mes voisins'),
          ]),
        ],
      },
      writing: {
        minutes: 45,
        tasks: [
          write('Vous avez passé un week-end dans une ville que vous ne connaissiez pas. Vous écrivez à un ami français pour raconter ce que vous avez fait et donner vos impressions. (60 mots minimum)', 60, ['Tell a French friend about a weekend in a city you did not know: what you did and what you thought of it. At least 60 words.', 'Opowiedz francuskiemu koledze o weekendzie w nieznanym mieście: co robiłaś i jak ci się podobało. Co najmniej 60 słów.'], [
            ['Where you went, when and with whom', 'Dokąd, kiedy i z kim'],
            ['At least three things you did, in the passé composé', 'Co najmniej trzy czynności w passé composé'],
            ['What the place or the weather was like, in the imparfait', 'Jakie było miejsce lub pogoda, w imparfait'],
            ['What you thought of it', 'Twoje wrażenia'],
          ], `Salut Paul,

Je t’écris pour te raconter mon week-end à Strasbourg. J’y suis allée avec ma sœur. Samedi, nous avons visité la cathédrale et nous avons fait une promenade en bateau. Il faisait froid, mais il y avait du soleil. Le soir, on a mangé une tarte flambée dans un petit restaurant : c’était délicieux ! Dimanche, on a acheté des cadeaux au marché. J’ai adoré cette ville parce que les vieilles maisons sont magnifiques et les gens étaient très gentils. Je voudrais y retourner en été.

À bientôt,
Anna`),
          write('Vous recevez ce message : « Salut ! Samedi prochain, je fais un pique-nique au bord du lac avec des amis. Tu viens ? Tu peux apporter quelque chose ? Marion ». Vous répondez : vous remerciez, vous refusez, vous expliquez pourquoi et vous proposez autre chose. (60 mots minimum)', 60, ['Answer Marion: thank her, say no, explain why and suggest something else. At least 60 words.', 'Odpowiedz Marion: podziękuj, odmów, wyjaśnij dlaczego i zaproponuj coś innego. Co najmniej 60 słów.'], [
            ['You thank her for the invitation', 'Podziękowanie za zaproszenie'],
            ['You say clearly, and nicely, that you can’t come', 'Jasna i grzeczna odmowa'],
            ['You explain why', 'Wyjaśnienie powodu'],
            ['You suggest something else, with a day', 'Inna propozycja, z podanym dniem'],
          ], `Salut Marion,

Merci beaucoup pour ton invitation ! C’est une très bonne idée, ce pique-nique au bord du lac. Malheureusement, je ne peux pas venir samedi parce que mes parents arrivent de Pologne et je dois aller les chercher à l’aéroport. Je suis vraiment désolée ! Est-ce que tu es libre le week-end d’après ? On pourrait déjeuner ensemble dimanche au nouveau restaurant près du parc. Dis-moi si ça te va.

Bon pique-nique et bonjour à tes amis !

Bises,
Anna`),
        ],
      },
      speaking: {
        minutes: 8,
        tasks: [
          interview(['Bonjour. Pouvez-vous vous présenter ?', 'Qu’est-ce que vous faites pendant votre temps libre ?', 'Qu’est-ce que vous avez fait le week-end dernier ?', 'Quels sont vos projets pour les prochaines vacances ?'], [
            ['Each answer is at least two sentences', 'Każda odpowiedź ma co najmniej dwa zdania'],
            ['The third answer is in the past', 'Trzecia odpowiedź jest w czasie przeszłym'],
            ['The fourth answer is in the future', 'Czwarta odpowiedź jest w czasie przyszłym'],
          ], `Bonjour. Je m’appelle Anna, j’ai vingt-neuf ans. Je suis polonaise et j’habite à Cracovie avec mon ami. Je suis professeure dans une école primaire.

J’aime beaucoup lire et cuisiner. Deux fois par semaine, je vais nager à la piscine avec une collègue.

Le week-end dernier, je suis allée chez mes parents à la campagne. Nous avons fait une longue promenade et nous avons préparé un gâteau. C’était très agréable.

Cet été, je vais aller en Bretagne. Nous allons louer une petite maison près de la mer et faire du vélo.`),
          talk('Parlez d’une personne que vous aimez beaucoup. Comment est-elle ? Qu’est-ce que vous faites ensemble ?', { prep: 3, seconds: 90 }, ['Talk for about two minutes about someone you like very much: what they are like, how you met, what you do together.', 'Opowiedz przez około dwie minuty o kimś, kogo bardzo lubisz: jaka to osoba, jak się poznałyście, co razem robicie.'], [
            ['Who the person is and how you know them', 'Kim jest ta osoba i skąd ją znasz'],
            ['What they look like and what they are like', 'Wygląd i charakter'],
            ['What you do together, or something you did', 'Co robicie razem lub co już robiłyście'],
            ['Why this person matters to you', 'Dlaczego ta osoba jest ważna'],
          ], `Je vais vous parler de ma grand-mère. Elle s’appelle Helena et elle a soixante-dix-huit ans. Elle est petite, elle a les cheveux blancs et les yeux bleus. Elle est très drôle et très curieuse : elle a appris à utiliser un ordinateur à soixante-dix ans !

Quand j’étais petite, je passais tous les étés chez elle, à la campagne. Le matin, on travaillait dans le jardin, et l’après-midi, elle me racontait des histoires. C’est elle qui m’a appris à cuisiner.

Aujourd’hui, on se téléphone tous les dimanches. Je l’aime beaucoup parce qu’elle est toujours de bonne humeur et qu’elle m’écoute.`),
          roleplay('Vous voulez organiser avec un ami une fête pour la fin du cours de français. Choisissez ensemble le jour, le lieu, le repas et la musique.', ['Plan an end-of-course party with a friend: agree on the day, the place, the food and the music.', 'Zaplanuj z kolegą imprezę na koniec kursu: ustalcie dzień, miejsce, jedzenie i muzykę.'], ['Alors, on fait cette fête quand ? Moi, je ne peux pas vendredi.', 'D’accord. Et où est-ce qu’on la fait ? Chez moi, c’est trop petit.', 'Bonne idée. Et pour le repas, qu’est-ce qu’on prépare ?', 'Il y a des végétariens dans le groupe. Qu’est-ce que tu proposes pour eux ?', 'Et la musique ? Qui s’en occupe ?'], [
            ['You suggested a day, a place, food and music', 'Padła propozycja dnia, miejsca, jedzenia i muzyki'],
            ['You took into account what the other person said', 'Odpowiedzi uwzględniają to, co mówi rozmówca'],
            ['You made suggestions politely: on pourrait, si tu veux, qu’est-ce que tu en penses ?', 'Propozycje są uprzejme: on pourrait, si tu veux, qu’est-ce que tu en penses ?'],
          ], `Si tu ne peux pas vendredi, on pourrait la faire samedi soir, vers dix-neuf heures. Ça te va ?

On peut la faire dans la salle de l’école. Je vais demander à la directrice, elle est très sympa.

Chacun peut apporter un plat de son pays. Comme ça, c’est moins cher et plus amusant. Qu’est-ce que tu en penses ?

Pour les végétariens, je peux faire une grande salade et une tarte aux légumes.

Karim joue de la guitare, on peut lui demander. Et moi, j’apporterai mon enceinte pour danser après.`),
        ],
      },
    },
  },
  {
    id: 'fr-a2-2',
    level: 'A2',
    parts: {
      listening: {
        minutes: 25,
        tasks: [
          hear(['Announcements in public places.', 'Komunikaty w miejscach publicznych.'], `A: Chers clients, notre magasin organise une journée spéciale ce samedi. Pour l’achat de deux paires de chaussures, la troisième est gratuite. Cette offre n’est pas valable sur Internet.
B: Bonjour et bienvenue au zoo. Le repas des singes commence dans un quart d’heure, près de l’entrée sud. Nous vous rappelons qu’il est interdit de donner à manger aux animaux. Les visiteurs qui ont une voiture sur le parking P trois doivent la déplacer avant midi.
C: Les passagers du vol pour Montréal sont priés de se présenter à la porte vingt-trois. L’embarquement est terminé dans dix minutes. Nous rappelons que les bouteilles d’eau sont interdites en cabine.`, [
            q('Pour profiter de l’offre, il faut…', ['acheter en magasin.', 'commander sur Internet.', 'venir avant midi.'], 'Cette offre n’est pas valable sur Internet.'),
            q('Au magasin, si on achète deux paires, on reçoit…', ['une paire gratuite.', 'une réduction de 20 %.', 'un sac.'], 'la troisième est gratuite'),
            q('Au zoo, dans quinze minutes, on pourra…', ['voir les singes manger.', 'donner à manger aux animaux.', 'faire une visite guidée.'], 'Le repas des singes commence dans un quart d’heure'),
            q('Certains visiteurs du zoo doivent…', ['déplacer leur voiture.', 'sortir par le sud.', 'acheter un billet.'], 'doivent la déplacer avant midi'),
            q('Les passagers pour Montréal doivent…', ['se dépêcher.', 'attendre une heure.', 'changer de porte.'], 'L’embarquement est terminé dans dix minutes.'),
          ]),
          hear(['A message on your voicemail.', 'Wiadomość na poczcie głosowej.'], `Bonjour, ici Madame Roche, de l’agence Bon Logement. Vous avez visité jeudi l’appartement de la rue Pasteur et vous m’avez dit qu’il vous plaisait. J’ai une bonne nouvelle : le propriétaire est d’accord pour vous le louer. Le loyer est de six cent cinquante euros, charges comprises. Vous pouvez y entrer le premier avril. Il me manque encore un document : une copie de votre contrat de travail. Pouvez-vous me l’envoyer par mail avant vendredi ? Ensuite, nous signerons les papiers à l’agence. Je suis en réunion tout l’après-midi, alors le mieux, c’est de m’écrire. Bonne journée.`, [
            q('Quelle est la bonne nouvelle ?', ['Vous pouvez louer l’appartement.', 'Le loyer a baissé.', 'Il y a un nouvel appartement à visiter.'], 'le propriétaire est d’accord pour vous le louer'),
            q('Le loyer est de…', ['650 €.', '615 €.', '750 €.'], 'Le loyer est de six cent cinquante euros, charges comprises.'),
            q('Vous pouvez habiter l’appartement à partir…', ['du 1er avril.', 'de vendredi.', 'du 1er mars.'], 'Vous pouvez y entrer le premier avril.'),
            q('Vous devez envoyer…', ['une copie de votre contrat de travail.', 'une photo.', 'de l’argent.'], 'une copie de votre contrat de travail'),
            q('Pour contacter Mme Roche cet après-midi, il vaut mieux…', ['lui écrire.', 'lui téléphoner.', 'aller à l’agence.'], 'le mieux, c’est de m’écrire'),
          ]),
          hear(['A programme on the radio.', 'Audycja w radiu.'], `A: Bonjour Inès. Vous avez dix-neuf ans et vous venez de traverser la France à pied, seule, avec votre chien. Combien de temps est-ce que ça a duré ?
B: Soixante-huit jours, de Dunkerque à Perpignan. Je marchais environ vingt kilomètres par jour.
A: Où est-ce que vous dormiez ?
B: J’avais une tente, mais je ne l’ai pas beaucoup utilisée. Les gens m’invitaient chez eux ! J’ai dormi dans des fermes, dans une école, et même dans un château.
A: Est-ce que vous avez eu des moments difficiles ?
B: Oui, la troisième semaine. Il a plu tous les jours et j’avais mal aux pieds. J’ai failli rentrer chez moi. C’est mon chien qui m’a donné du courage.
A: Et maintenant, quels sont vos projets ?
B: D’abord, je vais écrire un petit livre sur mon voyage. Et en septembre, je commence des études pour devenir vétérinaire.`, [
            q('Le voyage d’Inès a duré…', ['plus de deux mois.', 'trois semaines.', 'un mois.'], 'Soixante-huit jours, de Dunkerque à Perpignan.'),
            q('Le plus souvent, Inès dormait…', ['chez des gens.', 'sous sa tente.', 'à l’hôtel.'], 'Les gens m’invitaient chez eux !'),
            q('Pendant la troisième semaine…', ['il a plu.', 'il a fait très chaud.', 'son chien était malade.'], 'Il a plu tous les jours et j’avais mal aux pieds.'),
            q('Qui a aidé Inès à continuer ?', ['Son chien.', 'Ses parents.', 'Un ami.'], 'C’est mon chien qui m’a donné du courage.'),
            q('En septembre, Inès va…', ['faire des études.', 'repartir en voyage.', 'travailler dans une ferme.'], 'je commence des études pour devenir vétérinaire'),
          ]),
          hear(['A conversation between neighbours.', 'Rozmowa sąsiadów.'], `A: Bonjour monsieur Morel ! Je voulais vous demander un petit service.
B: Bonjour Léa. Oui, bien sûr, dites-moi.
A: Je pars une semaine en Italie, et je cherche quelqu’un pour s’occuper de mes plantes.
B: Pas de problème. Il faut les arroser tous les jours ?
A: Non, deux fois, ça suffit. Mais il y a aussi mon chat…
B: Ah, ça, c’est plus compliqué. Je suis allergique aux chats.
A: Oh, je ne savais pas ! Alors, je vais demander à ma cousine de le prendre chez elle.
B: D’accord. Et pour les plantes, laissez-moi la clé dans la boîte aux lettres.
A: Merci, c’est très gentil ! Je vous rapporterai du bon café.`, [
            q('Léa part…', ['en vacances.', 'chez sa cousine.', 'pour toujours.'], 'Je pars une semaine en Italie'),
            q('M. Morel accepte de s’occuper…', ['des plantes.', 'du chat.', 'des plantes et du chat.'], 'Il faut les arroser tous les jours ?'),
            q('Il faut arroser les plantes…', ['deux fois.', 'tous les jours.', 'une fois.'], 'Non, deux fois, ça suffit.'),
            q('M. Morel ne peut pas garder le chat parce qu’il…', ['est allergique.', 'a un chien.', 'part aussi.'], 'Je suis allergique aux chats.'),
            q('Léa va mettre la clé…', ['dans la boîte aux lettres.', 'sous la porte.', 'chez sa cousine.'], 'laissez-moi la clé dans la boîte aux lettres'),
          ]),
        ],
      },
      reading: {
        minutes: 30,
        tasks: [
          read(['Courses. Which one suits each person?', 'Kursy. Który pasuje do kogo?'], 'Activités du centre culturel', `A. Yoga doux, le mardi à midi. Une heure pour oublier le stress du bureau. Pas besoin d’expérience.

B. Théâtre pour adolescents, le mercredi de 14 h à 16 h. Spectacle en juin.

C. Informatique pour débutants, le jeudi matin. Envoyer des mails, ranger ses photos, appeler ses petits-enfants en vidéo.

D. Chorale, le lundi soir. Nous chantons des chansons du monde entier. Il n’est pas nécessaire de savoir lire la musique.

E. Atelier bricolage, un samedi par mois. Apprenez à peindre un mur ou à monter un meuble.`, [
            q('Simon vient d’acheter un appartement et veut faire les travaux lui-même.', ['E', 'A', 'B', 'C', 'D'], 'Apprenez à peindre un mur ou à monter un meuble.'),
            q('Zoé, quinze ans, rêve d’être actrice.', ['B', 'A', 'C', 'D', 'E'], 'Théâtre pour adolescents'),
            q('Gérard, soixante-douze ans, a reçu un ordinateur mais ne sait pas s’en servir.', ['C', 'A', 'B', 'D', 'E'], 'Informatique pour débutants'),
            q('Claire est fatiguée par son travail et veut se détendre pendant la pause.', ['A', 'B', 'C', 'D', 'E'], 'Une heure pour oublier le stress du bureau.'),
            q('Bruno aime la musique mais n’a jamais appris.', ['D', 'A', 'B', 'C', 'E'], 'Il n’est pas nécessaire de savoir lire la musique.'),
          ]),
          read(['An e-mail from a friend.', 'E-mail od koleżanki.'], 'Objet : Nouvelles de Bruxelles', `Coucou Anna,

Ça y est, je suis installée à Bruxelles depuis un mois ! Au début, c’était un peu difficile : je ne connaissais personne et je me perdais tout le temps. Maintenant, ça va beaucoup mieux.

J’ai trouvé une chambre dans une grande maison avec trois autres personnes. Chacun fait la cuisine une fois par semaine. Mardi, j’ai préparé des pierogi et tout le monde a adoré !

Mon travail me plaît beaucoup. Mes collègues sont sympas, mais ils parlent très vite. Le soir, je suis fatiguée, alors je ne sors pas beaucoup.

Tu viens me voir en mai ? Les billets de train sont moins chers si on les achète maintenant. Tu peux dormir dans ma chambre, j’ai un canapé.

Je t’embrasse,
Magda`, [
            q('Au début, Magda…', ['se sentait seule.', 'n’aimait pas son travail.', 'habitait chez une amie.'], 'je ne connaissais personne et je me perdais tout le temps'),
            q('Dans la maison, Magda fait la cuisine…', ['une fois par semaine.', 'tous les jours.', 'jamais.'], 'Chacun fait la cuisine une fois par semaine.'),
            q('Le soir, Magda reste souvent chez elle parce qu’elle…', ['est fatiguée.', 'n’a pas d’amis.', 'doit cuisiner.'], 'Le soir, je suis fatiguée'),
            q('Magda conseille à Anna…', ['d’acheter vite son billet.', 'de réserver un hôtel.', 'de venir en voiture.'], 'Les billets de train sont moins chers si on les achète maintenant.'),
          ]),
          read(['Instructions.', 'Instrukcja.'], 'Que faire de vos vieux médicaments ?', `Vous avez chez vous des médicaments que vous n’utilisez plus ? Ne les jetez pas à la poubelle et surtout pas dans l’évier : ils polluent l’eau.

Une fois par an, regardez la date sur chaque boîte. Mettez dans un sac ceux qui sont trop vieux. Gardez les boîtes en carton : elles vont avec les papiers à recycler. Rapportez le reste à la pharmacie, qui l’accepte gratuitement.

Attention : les pharmacies ne reprennent pas les lunettes, les thermomètres ni les crèmes de beauté.

Ne donnez jamais vos médicaments à un ami, même s’il a la même maladie que vous. Demandez conseil à votre médecin.`, [
            q('Il ne faut pas jeter les médicaments dans l’évier parce que…', ['c’est mauvais pour l’eau.', 'c’est cher.', 'ça sent mauvais.'], 'ils polluent l’eau'),
            q('Que faire des boîtes en carton ?', ['Les recycler.', 'Les rapporter à la pharmacie.', 'Les jeter à la poubelle.'], 'elles vont avec les papiers à recycler'),
            q('La pharmacie accepte…', ['les vieux médicaments.', 'les lunettes.', 'les crèmes de beauté.'], 'Rapportez le reste à la pharmacie, qui l’accepte gratuitement.'),
            q('Si un ami est malade comme vous, il doit…', ['voir un médecin.', 'prendre vos médicaments.', 'aller à la pharmacie avec vous.'], 'Demandez conseil à votre médecin.'),
          ]),
          read(['A short article.', 'Krótki artykuł.'], 'La cantine où l’on ne jette rien', `À l’école Jules-Ferry de Limoges, les enfants ne jettent presque plus rien à la cantine. Il y a deux ans, chaque élève laissait cent vingt grammes de nourriture par repas. Aujourd’hui, c’est trente grammes.

Comment ont-ils réussi ? D’abord, chacun choisit maintenant entre une petite et une grande assiette. Ensuite, le pain n’est plus au début, mais à la fin de la ligne : les enfants en prennent moins. Enfin, une fois par mois, une classe prépare le menu avec la cuisinière.

« Au début, certains parents avaient peur que les enfants aient faim », raconte la directrice, Mme Vidal. « Mais ils peuvent toujours reprendre d’un plat. » Avec l’argent économisé, l’école achète des fruits et des légumes à des agriculteurs de la région. Le plat préféré des enfants ? La purée de carottes, qu’ils ont inventée eux-mêmes.`, [
            q('Aujourd’hui, les élèves jettent…', ['quatre fois moins qu’avant.', 'autant qu’avant.', 'plus qu’avant.'], 'Aujourd’hui, c’est trente grammes.'),
            q('Les enfants prennent moins de pain parce qu’il…', ['est à la fin de la ligne.', 'est plus cher.', 'n’est pas bon.'], 'le pain n’est plus au début, mais à la fin de la ligne'),
            q('Au début, des parents pensaient que les enfants…', ['n’auraient pas assez à manger.', 'mangeraient trop.', 'n’aimeraient pas les légumes.'], 'certains parents avaient peur que les enfants aient faim'),
            q('Avec l’argent économisé, l’école achète…', ['des produits de la région.', 'de nouvelles assiettes.', 'des livres.'], 'l’école achète des fruits et des légumes à des agriculteurs de la région'),
            q('Une fois par mois, des élèves…', ['préparent le menu.', 'visitent une ferme.', 'mangent à la maison.'], 'une classe prépare le menu avec la cuisinière'),
          ]),
        ],
      },
      writing: {
        minutes: 45,
        tasks: [
          write('Vous avez assisté à une fête ou à un mariage. Vous racontez cette journée sur votre blog : ce qui s’est passé et ce que vous avez aimé ou pas. (60 mots minimum)', 60, ['Tell on your blog about a party or a wedding: what happened, and what you liked or not. At least 60 words.', 'Opowiedz na blogu o przyjęciu lub weselu: co się działo, co ci się podobało, a co nie. Co najmniej 60 słów.'], [
            ['Whose party it was, when and where', 'Czyje przyjęcie, kiedy i gdzie'],
            ['At least three things that happened, in the passé composé', 'Co najmniej trzy wydarzenia w passé composé'],
            ['What the atmosphere, the food or the people were like, in the imparfait', 'Jaka była atmosfera, jedzenie lub ludzie, w imparfait'],
            ['What you liked or didn’t like, and why', 'Co się podobało lub nie i dlaczego'],
          ], `Samedi dernier, je suis allée au mariage de ma cousine Marta. La fête était dans un vieux château, près de Varsovie. Il y avait cent vingt invités ! D’abord, nous sommes allés à l’église. Ensuite, on a mangé et on a dansé jusqu’à quatre heures du matin. La robe de Marta était magnifique et la musique était excellente. J’ai rencontré des cousins que je ne connaissais pas. Par contre, je n’ai pas aimé le dessert : il était trop sucré. J’étais très fatiguée le lendemain, mais quelle belle journée !`),
          write('Votre voisin français vous a gardé votre chat pendant les vacances. Vous lui écrivez pour le remercier, vous excuser d’un petit problème et l’inviter chez vous. (60 mots minimum)', 60, ['Your French neighbour looked after your cat. Write to thank him, apologise for a small problem and invite him over. At least 60 words.', 'Francuski sąsiad opiekował się twoim kotem. Napisz: podziękuj, przeproś za mały kłopot i zaproś go do siebie. Co najmniej 60 słów.'], [
            ['You thank him and say for what', 'Podziękowanie, z podaniem za co'],
            ['You apologise and say what the problem was', 'Przeprosiny i wyjaśnienie, na czym polegał kłopot'],
            ['You invite him: day, time, what you will eat or do', 'Zaproszenie: dzień, godzina, co będzie do jedzenia lub w planie'],
            ['Greeting and goodbye that suit a neighbour', 'Powitanie i pożegnanie odpowiednie do sąsiada'],
          ], `Cher Monsieur Morel,

Je vous remercie beaucoup d’avoir gardé mon chat pendant une semaine. Il est en pleine forme ! Je suis vraiment désolée pour votre plante : je sais qu’il a cassé le pot. Demain, je vais vous en acheter une autre. Pour vous remercier, je voudrais vous inviter à dîner samedi à dix-neuf heures. Je vais préparer des spécialités polonaises. Est-ce que vous mangez de la viande ? Vous pouvez venir avec votre femme, bien sûr.

À samedi, j’espère !

Votre voisine,
Anna`),
        ],
      },
      speaking: {
        minutes: 8,
        tasks: [
          interview(['Bonjour. Parlez-moi un peu de vous.', 'Comment est-ce que vous allez au travail ou à l’école ?', 'Qu’est-ce que vous avez mangé hier ?', 'Qu’est-ce que vous allez faire ce soir ?'], [
            ['Each answer is at least two sentences', 'Każda odpowiedź ma co najmniej dwa zdania'],
            ['The third answer is in the past', 'Trzecia odpowiedź jest w czasie przeszłym'],
            ['The fourth answer is in the future', 'Czwarta odpowiedź jest w czasie przyszłym'],
          ], `Bonjour. Je m’appelle Anna et je viens de Pologne. J’ai vingt-neuf ans et je suis professeure. J’adore les langues et les voyages.

Je vais au travail en tram parce que c’est rapide. Quand il fait beau, je prends mon vélo.

Hier midi, j’ai mangé une salade à la cantine. Le soir, mon ami a préparé des pâtes aux légumes. C’était très bon.

Ce soir, je vais voir un film avec une amie. Après, on va boire un verre au centre-ville.`),
          talk('Décrivez votre logement idéal. Où est-il ? Comment est-il ? Pourquoi ?', { prep: 3, seconds: 90 }, ['Describe your ideal home for about two minutes: where it is, what it is like, and why.', 'Opisz przez około dwie minuty wymarzone mieszkanie lub dom: gdzie jest, jakie jest i dlaczego.'], [
            ['Where it is: city, countryside, what is nearby', 'Gdzie jest: miasto, wieś, co jest w pobliżu'],
            ['The rooms and what is in them', 'Pokoje i ich wyposażenie'],
            ['A comparison with where you live now', 'Porównanie z tym, gdzie mieszkasz teraz'],
            ['Reasons for your choices', 'Uzasadnienie wyboru'],
          ], `Mon logement idéal, c’est une petite maison à la campagne, mais pas trop loin de la ville. Aujourd’hui, j’habite dans un appartement au quatrième étage, sans balcon, et il y a beaucoup de bruit.

Dans ma maison, il y a une grande cuisine avec une table en bois, parce que j’aime cuisiner et inviter mes amis. Il y a aussi un salon avec beaucoup de livres et deux chambres au premier étage. Le plus important, c’est le jardin : je voudrais avoir des tomates et un pommier.

La maison est plus calme que mon appartement, et le matin, on entend les oiseaux. Et bien sûr, il y a une gare à dix minutes, parce que je n’aime pas conduire.`),
          roleplay('Vous avez acheté un pull, mais il est trop petit. Vous retournez au magasin pour l’échanger. Le vendeur n’est pas très content.', ['You bought a sweater that is too small. Go back to the shop to exchange it. The shop assistant is not too pleased.', 'Kupiłaś za mały sweter. Wracasz do sklepu, żeby go wymienić. Sprzedawca nie jest zachwycony.'], ['Bonjour, je peux vous aider ?', 'Vous avez le ticket de caisse ?', 'Hum… Vous l’avez acheté il y a trois semaines. Normalement, c’est quinze jours.', 'Bon, d’accord, c’est la dernière fois. Mais je n’ai plus de bleu dans votre taille.', 'Celui-ci coûte dix euros de plus.'], [
            ['You explained the problem and what you want', 'Problem i prośba są jasno wyjaśnione'],
            ['You reacted to the objection about the date, politely', 'Uprzejma odpowiedź na zarzut dotyczący terminu'],
            ['You chose something else or asked for another solution', 'Wybór innego swetra lub prośba o inne rozwiązanie'],
            ['You settled the price', 'Kwestia ceny została załatwiona'],
          ], `Bonjour. J’ai acheté ce pull chez vous, mais il est trop petit. Je voudrais l’échanger, s’il vous plaît.

Oui, le voilà. Et l’étiquette est encore sur le pull : je ne l’ai pas porté.

Je comprends, mais j’étais malade et je ne pouvais pas venir avant. Est-ce que vous pouvez faire une exception ?

Merci, c’est gentil ! Qu’est-ce que vous avez dans les autres couleurs ? Le vert est joli. Je peux l’essayer ?

D’accord, il me va très bien. Je paie la différence par carte.`),
        ],
      },
    },
  },
];
