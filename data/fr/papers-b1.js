// French practice exams, B1: two papers.
import { q, hear, read, write, interview, roleplay, talk } from '../exam-kit.js';

const LISTEN = ['Read the questions, then listen twice.', 'Przeczytaj pytania, a potem posłuchaj dwa razy.'];
const vf = (statement, isTrue, at) => q(statement, isTrue ? ['Vrai', 'Faux'] : ['Faux', 'Vrai'], at);

export const B1 = [
  {
    id: 'fr-b1-1',
    level: 'B1',
    parts: {
      listening: {
        minutes: 25,
        tasks: [
          hear(LISTEN, `A: Tiens, Romain ! Ça fait longtemps ! Tu n’es plus venu aux cours de danse depuis Noël.
B: Salut Chloé ! Oui, je sais… En fait, j’ai changé de travail en janvier. Je suis maintenant dans une petite entreprise qui fabrique des meubles en bois, à trente kilomètres d’ici.
A: Ah bon ? Mais tu adorais ton poste à l’agence de publicité !
B: J’adorais mes collègues, oui. Mais je travaillais tous les soirs jusqu’à vingt et une heures, et même le week-end. Ma fille me demandait pourquoi je n’étais jamais là pour le dîner. C’est ça qui m’a fait réfléchir.
A: Et tu gagnes autant qu’avant ?
B: Non, un peu moins, environ deux cents euros. Mais je finis à dix-sept heures. Et puis je dépense moins : je ne mange plus au restaurant tous les midis.
A: Et le trajet, ce n’est pas trop long ?
B: Au début, je prenais la voiture et c’était l’horreur, avec les embouteillages. Maintenant, je fais du covoiturage avec deux collègues. On discute, et ça passe vite.
A: C’est super. Alors, tu vas revenir à la danse ?
B: J’aimerais bien, mais le jeudi, j’ai commencé un cours de menuiserie. Je voudrais fabriquer moi-même le lit de ma fille.
A: Le groupe du mardi cherche justement des hommes !
B: Le mardi ? Ça, c’est possible. Il faut que j’en parle à ma femme, mais je crois qu’elle sera d’accord.
A: Parfait ! Viens mardi prochain pour essayer, c’est gratuit la première fois.`, [
            q('Romain a quitté son ancien travail parce qu’il…', ['n’avait plus de temps pour sa famille.', 'ne s’entendait pas avec ses collègues.', 'voulait gagner plus d’argent.'], 'Ma fille me demandait pourquoi je n’étais jamais là pour le dîner.'),
            q('Dans son nouveau travail, Romain…', ['gagne un peu moins.', 'gagne autant.', 'gagne un peu plus.'], 'Non, un peu moins, environ deux cents euros.'),
            q('Il dépense moins d’argent parce qu’il…', ['ne déjeune plus au restaurant.', 'n’a plus de voiture.', 'ne paie plus de cours.'], 'je ne mange plus au restaurant tous les midis'),
            q('Maintenant, Romain va au travail…', ['avec des collègues, en voiture.', 'seul, en voiture.', 'en train.'], 'je fais du covoiturage avec deux collègues'),
            q('Le jeudi, Romain…', ['apprend à travailler le bois.', 'garde sa fille.', 'danse.'], 'le jeudi, j’ai commencé un cours de menuiserie'),
            q('À la fin, Romain dit qu’il va…', ['en parler à sa femme.', 'refuser.', 'payer un cours d’essai.'], 'Il faut que j’en parle à ma femme'),
          ]),
          hear(LISTEN, `A: Il est huit heures quinze, et c’est l’heure de notre rubrique « Près de chez vous ». Aujourd’hui, nous sommes à Saint-Aubin, un village de neuf cents habitants où il n’y avait plus aucun commerce depuis 2016. L’année dernière, les habitants ont décidé d’ouvrir eux-mêmes une épicerie. Nadège Colin, vous êtes la présidente de l’association. Comment fonctionne ce magasin ?
B: C’est très simple. Pour faire ses courses chez nous, il faut être membre. Cela coûte dix euros par an. Et chaque membre donne deux heures de son temps par mois : on tient la caisse, on range les produits, on fait le ménage. Comme nous n’avons pas de salarié, nos prix sont de vingt pour cent moins chers qu’au supermarché.
A: Et d’où viennent les produits ?
B: Plus de la moitié viennent de fermes qui se trouvent à moins de quarante kilomètres. Pour le reste, le café ou le riz par exemple, nous travaillons avec un grossiste.
A: Qu’est-ce que cela a changé dans le village ?
B: On pensait surtout aux personnes âgées qui ne conduisent plus. Mais en réalité, tout le monde y a gagné : on se parle ! Des gens qui étaient voisins depuis dix ans ne se connaissaient pas. Maintenant, le samedi matin, on installe même des tables dehors et chacun apporte un gâteau.
A: Avez-vous des difficultés ?
B: En été, oui. Beaucoup de membres partent en vacances et nous manquons de bras. Cette année, nous avons demandé de l’aide aux lycéens, et ça a très bien marché.`, [
            q('Avant l’ouverture de l’épicerie, à Saint-Aubin…', ['il n’y avait pas de magasin.', 'il y avait un supermarché.', 'il y avait un marché le samedi.'], 'il n’y avait plus aucun commerce depuis 2016'),
            q('Pour acheter dans cette épicerie, il faut…', ['payer une cotisation et donner du temps.', 'habiter le village depuis dix ans.', 'dépenser dix euros par mois.'], 'chaque membre donne deux heures de son temps par mois'),
            q('Les prix sont bas parce que…', ['il n’y a pas d’employés.', 'les produits sont de mauvaise qualité.', 'la mairie aide le magasin.'], 'Comme nous n’avons pas de salarié'),
            q('La plupart des produits viennent…', ['de fermes de la région.', 'd’un grossiste.', 'des jardins des membres.'], 'Plus de la moitié viennent de fermes'),
            q('Pour Nadège, le résultat le plus surprenant, c’est que…', ['les habitants se connaissent mieux.', 'les personnes âgées conduisent moins.', 'le village a grandi.'], 'on se parle ! Des gens qui étaient voisins depuis dix ans ne se connaissaient pas.'),
            q('En été, qui a aidé l’association ?', ['Des lycéens.', 'Des touristes.', 'Des agriculteurs.'], 'nous avons demandé de l’aide aux lycéens'),
          ]),
          hear(LISTEN, `Vous dormez mal ? Vous n’êtes pas seul. Selon une enquête publiée cette semaine, un Français sur trois dit avoir des problèmes de sommeil. En moyenne, nous dormons six heures quarante-deux par nuit, c’est-à-dire une heure et demie de moins qu’il y a cinquante ans.
Les médecins montrent du doigt les écrans, bien sûr : quatre personnes sur dix regardent leur téléphone au lit. Mais ils insistent aussi sur le bruit et sur la température de la chambre, souvent trop élevée. L’idéal est de dormir dans une pièce à dix-huit degrés.
Que faire pour mieux dormir ? D’abord, il est conseillé de se lever à la même heure tous les jours, même le dimanche. C’est plus important que l’heure du coucher. Ensuite, il vaut mieux éviter le café après quatorze heures. Et la sieste ? Elle est bonne pour la santé, à condition de ne pas dépasser vingt minutes. Au-delà, on se réveille encore plus fatigué.
Enfin, si vous n’arrivez pas à dormir au bout d’une demi-heure, ne restez pas dans votre lit. Levez-vous, lisez quelques pages dans une autre pièce avec une lumière douce, et retournez vous coucher quand vous avez sommeil. Et si le problème dure plus de trois mois, parlez-en à votre médecin.`, [
            q('Par rapport à il y a cinquante ans, les Français dorment…', ['moins.', 'plus.', 'autant.'], 'une heure et demie de moins qu’il y a cinquante ans'),
            q('Selon les médecins, dans les chambres, il fait souvent…', ['trop chaud.', 'trop froid.', 'trop sombre.'], 'la température de la chambre, souvent trop élevée'),
            q('Le plus important, c’est de…', ['se lever à heure fixe.', 'se coucher à heure fixe.', 'dormir plus le dimanche.'], 'se lever à la même heure tous les jours'),
            q('Une sieste d’une heure est…', ['trop longue.', 'idéale.', 'recommandée le dimanche.'], 'à condition de ne pas dépasser vingt minutes'),
            q('Si on ne dort pas après trente minutes, il faut…', ['se lever et lire.', 'rester au lit.', 'boire quelque chose de chaud.'], 'Levez-vous, lisez quelques pages dans une autre pièce'),
            q('On doit voir un médecin si le problème dure plus de…', ['trois mois.', 'trois semaines.', 'trois jours.'], 'si le problème dure plus de trois mois'),
          ]),
        ],
      },
      reading: {
        minutes: 45,
        tasks: [
          read(['You and three friends are looking for a place for a weekend: under €90 per person, reachable without a car, dogs allowed, with an activity if it rains. Check each offer.', 'Szukasz z trójką przyjaciół miejsca na weekend: do 90 € od osoby, dojazd bez samochodu, można z psem, jest co robić w deszcz. Sprawdź każdą ofertę.'], 'Un week-end à quatre', `La Ferme des Tilleuls
Chambres dans une ancienne ferme. 75 € par personne pour deux nuits, petit-déjeuner compris. Piscine couverte et sauna ouverts toute l’année. La gare est à trente kilomètres : une voiture est indispensable. Vos animaux sont les bienvenus.

Le Chalet du Lac
Chalet pour quatre à six personnes, 320 € le week-end pour tout le groupe. À dix minutes à pied de la gare. Randonnées, canoë, vélo. En cas de pluie, vous pouvez utiliser la salle de jeux et le mur d’escalade. Chiens acceptés sans supplément.

L’Auberge du Port
Chambres avec vue sur la mer, 110 € par personne le week-end. Bus direct depuis la gare. Cours de cuisine tous les jours. Petits chiens acceptés.

Les Cabanes de la Forêt
Dormez dans les arbres pour 60 € par personne ! Navette gratuite depuis la gare. Promenades et observation des oiseaux. Pour protéger les animaux sauvages, les chiens sont interdits. Toutes nos activités sont en plein air.`, [
            vf('La Ferme des Tilleuls est dans votre budget.', true, '75 € par personne pour deux nuits'),
            vf('On peut aller facilement à la Ferme des Tilleuls sans voiture.', false, 'une voiture est indispensable'),
            vf('Le Chalet du Lac coûte 80 € par personne pour quatre.', true, '320 € le week-end pour tout le groupe'),
            vf('Au Chalet du Lac, il n’y a rien à faire quand il pleut.', false, 'vous pouvez utiliser la salle de jeux et le mur d’escalade'),
            vf('L’Auberge du Port est trop chère pour vous.', true, '110 € par personne le week-end'),
            vf('Vous pouvez venir avec votre chien aux Cabanes de la Forêt.', false, 'les chiens sont interdits'),
            q('Quelle offre correspond à tous vos critères ?', ['Le Chalet du Lac', 'La Ferme des Tilleuls', 'L’Auberge du Port', 'Les Cabanes de la Forêt'], 'Chiens acceptés sans supplément.'),
          ]),
          read(['Read the article, then answer.', 'Przeczytaj artykuł, a potem odpowiedz.'], 'Et si on travaillait quatre jours par semaine ?', `Chez Lunéo, une entreprise lyonnaise de quarante personnes qui fabrique des lampes, le bureau est vide le vendredi. Depuis deux ans, les salariés travaillent quatre jours par semaine, sans perdre un centime de leur salaire. « Au départ, je n’y croyais pas du tout, avoue la directrice, Sandrine Mercier. C’est ma fille qui m’en a parlé après un reportage à la télévision. J’ai proposé un essai de six mois, persuadée que nous reviendrions vite en arrière. »

Le résultat l’a surprise. L’entreprise produit autant qu’avant, et le nombre de jours d’arrêt maladie a baissé d’un tiers. Pour y arriver, il a fallu changer les habitudes. Les réunions ne durent plus jamais plus d’une demi-heure et, chaque matin, de neuf à onze heures, personne n’envoie de messages : chacun peut se concentrer sur son travail.

Tout n’est pas parfait, pourtant. Les journées sont plus intenses et certains salariés regrettent les longues pauses-café. « On discute moins entre nous, reconnaît Hamid, qui travaille au service des ventes. Mais le vendredi, j’ai le temps de m’occuper de mon père, qui est âgé. Je ne voudrais pour rien au monde revenir à cinq jours. » Il a aussi fallu trouver une solution pour les clients : le vendredi, deux personnes restent à tour de rôle pour répondre au téléphone.

Le modèle ne convient sans doute pas à tout le monde. Dans un hôpital ou un restaurant, par exemple, il faudrait embaucher, ce qui coûte cher. Mais les demandes d’information se multiplient : chaque semaine, Sandrine Mercier reçoit une dizaine d’appels d’autres chefs d’entreprise. Elle leur répond toujours la même chose : « Essayez, mais préparez-vous bien, et surtout, demandez leur avis à vos salariés. »`, [
            vf('Les salariés de Lunéo gagnent moins depuis qu’ils travaillent quatre jours.', false, 'sans perdre un centime de leur salaire'),
            q('Au début, la directrice pensait que cette idée…', ['ne marcherait pas.', 'plairait à tout le monde.', 'coûterait trop cher.'], 'persuadée que nous reviendrions vite en arrière'),
            vf('Les salariés sont moins souvent malades qu’avant.', true, 'le nombre de jours d’arrêt maladie a baissé d’un tiers'),
            q('De neuf à onze heures, les salariés…', ['ne s’envoient pas de messages.', 'font des réunions.', 'prennent leur pause.'], 'personne n’envoie de messages'),
            q('Qu’est-ce que certains salariés regrettent ?', ['Les moments passés à discuter.', 'Le travail du vendredi.', 'Leur ancien salaire.'], 'certains salariés regrettent les longues pauses-café'),
            q('Hamid apprécie le vendredi libre parce qu’il peut…', ['aider son père.', 'se reposer.', 'téléphoner à ses clients.'], 'j’ai le temps de m’occuper de mon père'),
            vf('Le vendredi, les clients ne peuvent joindre personne.', false, 'deux personnes restent à tour de rôle pour répondre au téléphone'),
            q('Selon l’article, dans un hôpital, ce modèle…', ['demanderait plus de personnel.', 'existe déjà.', 'est interdit.'], 'il faudrait embaucher, ce qui coûte cher'),
          ]),
          read(['Read the article, then answer.', 'Przeczytaj artykuł, a potem odpowiedz.'], 'Les bibliothèques prêtent bien plus que des livres', `Une perceuse, un appareil à raclette, une tente, une guitare… À la médiathèque de Villeneuve, on peut emprunter tout cela aussi simplement qu’un roman policier. L’idée est née il y a trois ans, quand une lectrice a demandé, un peu gênée, si quelqu’un pouvait lui prêter une échelle. « Nous nous sommes rendu compte que beaucoup de gens achètent des objets dont ils se servent une seule fois », explique Karim Belkacem, le bibliothécaire.

Aujourd’hui, la « bibliothèque d’objets » compte trois cent cinquante articles, presque tous donnés par les habitants. On peut les garder deux semaines. Le service est gratuit pour les abonnés, mais il faut laisser une caution, que l’on récupère au retour. En trois ans, seuls quatre objets n’ont pas été rendus.

Le succès a dépassé toutes les attentes, surtout auprès des jeunes et des familles. Il a même fallu créer une liste d’attente pour la machine à coudre. Quelques commerçants se sont d’abord inquiétés, craignant de perdre des clients. Mais le patron du magasin de bricolage a changé d’avis : « Les gens empruntent une perceuse ici, puis ils viennent chez moi acheter les vis et la peinture. Et ils me demandent des conseils. »

La médiathèque voudrait maintenant aller plus loin et organiser des ateliers, pour que ceux qui savent se servir d’un outil l’apprennent aux autres. Seul problème : la place. Les étagères sont pleines, et le garage que la mairie a promis ne sera prêt qu’au printemps.`, [
            q('L’idée est venue…', ['de la question d’une lectrice.', 'd’un voyage du bibliothécaire.', 'de la mairie.'], 'quand une lectrice a demandé, un peu gênée, si quelqu’un pouvait lui prêter une échelle'),
            q('La plupart des objets ont été…', ['offerts par les habitants.', 'achetés par la mairie.', 'prêtés par les commerçants.'], 'presque tous donnés par les habitants'),
            vf('Les emprunteurs doivent laisser de l’argent, qui leur est rendu ensuite.', true, 'il faut laisser une caution, que l’on récupère au retour'),
            vf('Beaucoup d’objets ont disparu.', false, 'seuls quatre objets n’ont pas été rendus'),
            q('Au début, certains commerçants…', ['avaient peur de vendre moins.', 'ont donné des objets.', 'voulaient participer.'], 'craignant de perdre des clients'),
            q('Le patron du magasin de bricolage pense maintenant que le service…', ['lui apporte des clients.', 'devrait être payant.', 'est mauvais pour lui.'], 'puis ils viennent chez moi acheter les vis et la peinture'),
            q('La médiathèque aimerait…', ['proposer des ateliers.', 'vendre des objets.', 'déménager.'], 'organiser des ateliers'),
            q('Pour l’instant, ce projet est difficile parce que la médiathèque manque…', ['de place.', 'd’argent.', 'de bénévoles.'], 'Seul problème : la place.'),
          ]),
        ],
      },
      writing: {
        minutes: 45,
        tasks: [
          write('Sur un forum, vous lisez cette question : « Faut-il interdire les téléphones portables à l’école ? » Vous participez à la discussion. Vous donnez votre opinion et vous la justifiez avec des exemples et votre expérience personnelle. (160 mots minimum)', 160, ['Post on a forum: should mobile phones be banned at school? Give your opinion with reasons, examples and your own experience. At least 160 words.', 'Wpis na forum: czy zakazać telefonów w szkole? Podaj swoje zdanie, uzasadnij je, daj przykłady i odwołaj się do własnych doświadczeń. Co najmniej 160 słów.'], [
            ['Your position is clear from the first paragraph', 'Twoje stanowisko jest jasne już w pierwszym akapicie'],
            ['At least two different reasons', 'Co najmniej dwa różne powody'],
            ['At least one concrete example or something from your own experience', 'Co najmniej jeden konkretny przykład lub własne doświadczenie'],
            ['You mention the other point of view and answer it', 'Jest wzmianka o przeciwnym zdaniu i odpowiedź na nie'],
            ['A conclusion', 'Zakończenie'],
          ], `Bonjour à tous,

Je suis professeure dans une école primaire et cette question m’intéresse beaucoup. Pour ma part, je pense qu’il faut interdire les téléphones pendant les cours et pendant la récréation.

Tout d’abord, les élèves ont du mal à se concentrer quand leur téléphone est sur la table. Même s’ils ne l’utilisent pas, ils pensent aux messages qu’ils vont recevoir. De plus, pendant la récréation, beaucoup d’enfants restent seuls devant leur écran au lieu de jouer ensemble. Dans mon école, nous avons interdit les portables il y a deux ans. Depuis, les élèves se parlent davantage et il y a moins de disputes.

Je comprends les parents qui s’inquiètent et qui voudraient pouvoir joindre leur enfant. Cependant, ils peuvent toujours téléphoner au secrétariat en cas d’urgence.

Bien sûr, il ne suffit pas d’interdire. Il faudrait aussi que l’école apprenne aux jeunes à se servir d’Internet intelligemment, par exemple à vérifier une information.

En conclusion, je suis pour cette interdiction, à condition que l’on explique aux enfants pourquoi elle est utile. Et vous, qu’en pensez-vous ?

Anna`),
        ],
      },
      speaking: {
        minutes: 15,
        tasks: [
          interview(['Bonjour. Pouvez-vous vous présenter ? Parlez-moi de vous, de votre famille, de vos études ou de votre travail.', 'Qu’est-ce qui vous plaît le plus dans votre travail ou dans vos études ?', 'Racontez-moi un voyage que vous n’avez pas oublié.', 'Où est-ce que vous aimeriez vivre dans dix ans ?'], [
            ['You talked for about two or three minutes in all', 'Całość trwała około dwóch–trzech minut'],
            ['You developed each answer without waiting for another question', 'Każda odpowiedź była rozwinięta bez dodatkowych pytań'],
            ['Past tenses in the third answer, conditional or future in the fourth', 'Czasy przeszłe w trzeciej odpowiedzi, tryb warunkowy lub przyszły w czwartej'],
          ], `Bonjour. Je m’appelle Anna Nowak, j’ai vingt-neuf ans et je vis à Cracovie. J’ai fait des études de pédagogie et je travaille depuis cinq ans dans une école primaire. J’ai un frère qui habite en Irlande.

Ce qui me plaît le plus, c’est le contact avec les enfants. Ils sont curieux et ils me font rire tous les jours. Par contre, je n’aime pas beaucoup les réunions.

Il y a trois ans, je suis allée en Corse avec deux amies. Le deuxième jour, notre voiture est tombée en panne dans la montagne. Il faisait nuit et nous n’avions pas de réseau. Heureusement, un vieux berger nous a aidées et nous a invitées à dormir chez lui. Je n’oublierai jamais cette soirée.

Dans dix ans, j’aimerais vivre dans une petite ville au bord de la mer, peut-être en France. Si je parlais bien français, je pourrais y enseigner.`),
          roleplay('Vous avez acheté sur Internet un billet pour un concert, mais vous ne pouvez plus y aller. Vous téléphonez au service client pour demander un remboursement. L’employé refuse d’abord.', ['You bought a concert ticket online but can no longer go. Call customer service to get your money back. At first the employee refuses.', 'Kupiłaś w internecie bilet na koncert, ale nie możesz iść. Zadzwoń do obsługi klienta, żeby odzyskać pieniądze. Pracownik najpierw odmawia.'], ['Service client, bonjour. Que puis-je faire pour vous ?', 'Je suis désolé, mais nos billets ne sont ni repris ni échangés. C’est écrit dans les conditions de vente.', 'Je comprends, mais si je le fais pour vous, je dois le faire pour tout le monde.', 'Avez-vous un document qui prouve ce que vous dites ?', 'Bon. Je peux vous proposer un avoir pour un autre concert, valable un an.'], [
            ['You explained the situation clearly', 'Sytuacja jest jasno wyjaśniona'],
            ['You did not give up after the first refusal: you gave arguments', 'Nie poddałaś się po pierwszej odmowie: padły argumenty'],
            ['You suggested or accepted a compromise', 'Padła propozycja kompromisu lub zgoda na niego'],
            ['You stayed polite: vous, conditional', 'Ton był uprzejmy: vous, tryb warunkowy'],
          ], `Bonjour. J’ai acheté sur votre site un billet pour le concert de samedi, mais malheureusement, je ne peux plus y aller parce que je dois me faire opérer. Je voudrais savoir si vous pourriez me rembourser.

Je l’ai lu, en effet, mais il s’agit d’un problème de santé. Ce n’est pas comme si j’avais simplement changé d’avis.

Je vous comprends, mais le concert est complet, n’est-ce pas ? Vous pourriez revendre mon billet facilement, et personne ne perdrait d’argent.

Oui, bien sûr, j’ai un certificat médical. Je peux vous l’envoyer par mail tout de suite.

C’est une bonne solution, je vous remercie. Est-ce que je pourrais aussi l’utiliser pour deux billets moins chers ? Parfait. Merci de votre aide et bonne journée !`),
          talk('Lisez ce texte. Dégagez le thème et présentez votre opinion dans un exposé de trois minutes environ.', { prep: 10, seconds: 170 }, ['Read the text, say what it is about, then give your own opinion for about three minutes.', 'Przeczytaj tekst, powiedz, o czym jest, a potem przez około trzy minuty przedstaw swoje zdanie.'], [
            ['You said in one or two sentences what the text is about', 'W jednym–dwóch zdaniach wiadomo, o czym jest tekst'],
            ['Your opinion is clear', 'Twoje zdanie jest jasne'],
            ['At least two arguments with examples', 'Co najmniej dwa argumenty z przykładami'],
            ['A beginning and an end that can be heard', 'Wyraźny początek i zakończenie'],
          ], `Ce texte parle des gens qui achètent des vêtements d’occasion. Selon l’article, quatre Français sur dix l’ont fait l’année dernière, surtout pour économiser. La question est donc : est-ce une bonne chose, ou est-ce qu’on achète finalement encore plus ?

Personnellement, je trouve que c’est une excellente idée. D’abord, c’est bien pour la planète. Il faut beaucoup d’eau pour fabriquer un jean, alors il vaut mieux porter plus longtemps ceux qui existent déjà. Ensuite, c’est moins cher. Par exemple, la semaine dernière, j’ai trouvé un manteau en laine pour vingt euros. Neuf, il aurait coûté cent cinquante euros.

Cependant, je suis d’accord avec l’article sur un point : comme les prix sont bas, on peut avoir envie d’acheter des choses dont on n’a pas besoin. Une de mes amies reçoit un paquet chaque semaine ! Dans ce cas, ce n’est plus écologique du tout.

Pour conclure, je suis pour les vêtements d’occasion, mais à condition de réfléchir avant d’acheter. Moi, j’ai une règle : quand un vêtement entre dans mon armoire, un autre doit en sortir.`, [
            { title: 'La mode d’occasion séduit les Français', text: `Quatre Français sur dix ont acheté au moins un vêtement d’occasion l’année dernière, en boutique ou sur une application. La première raison est le prix, avant l’écologie. Mais certains spécialistes sont prudents : parce que ces vêtements sont bon marché, beaucoup de clients en achètent davantage. « On ne sauve pas la planète en remplissant ses placards », prévient une chercheuse.` },
          ]),
        ],
      },
    },
  },
  {
    id: 'fr-b1-2',
    level: 'B1',
    parts: {
      listening: {
        minutes: 25,
        tasks: [
          hear(LISTEN, `A: Allô, Thomas ? C’est Émilie. Je te dérange ?
B: Non, pas du tout, je viens de finir de manger. Qu’est-ce qui se passe ?
A: J’ai besoin d’un conseil. Tu te souviens de l’appartement que nous avons visité avec Julien, près du canal ? L’agence nous a rappelés. On a jusqu’à demain soir pour décider.
B: Mais c’est génial ! Tu me disais que c’était l’appartement de tes rêves !
A: Oui, il est lumineux, il y a un grand balcon… Mais Julien n’est plus aussi sûr. Il a peur qu’on soit trop loin de son travail. Il mettrait une heure le matin.
B: Et toi, ça changerait quoi pour toi ?
A: Moi, je travaille à la maison trois jours par semaine, donc ça ne me gêne pas. En plus, il y a une pièce de plus, je pourrais enfin avoir un vrai bureau.
B: Est-ce que vous avez vérifié le bruit ? Avec les bars du canal, le soir…
A: Justement, on y est retournés samedi, à vingt-trois heures. C’était très calme, parce que les fenêtres donnent sur la cour.
B: Alors, si j’étais toi, je proposerais quelque chose à Julien. Pourquoi est-ce qu’il ne demanderait pas à son chef de travailler chez lui un ou deux jours, lui aussi ?
A: Tiens, on n’y avait pas pensé. Son entreprise a accepté pour un de ses collègues.
B: Tu vois ! Parlez-en ce soir. Et si vous le prenez, je vous aide à déménager. J’ai un ami qui peut nous prêter une camionnette.
A: Tu es un ange. Je te rappelle demain pour te dire ce qu’on a décidé.`, [
            q('Émilie téléphone à Thomas pour…', ['lui demander son avis.', 'l’inviter chez elle.', 'lui annoncer qu’elle déménage.'], 'J’ai besoin d’un conseil.'),
            q('Julien hésite à cause…', ['du trajet jusqu’à son travail.', 'du prix.', 'du bruit.'], 'Il a peur qu’on soit trop loin de son travail.'),
            q('Dans cet appartement, Émilie aurait…', ['un bureau pour elle.', 'un jardin.', 'moins de travail.'], 'je pourrais enfin avoir un vrai bureau'),
            q('Émilie et Julien sont retournés voir l’appartement la nuit pour…', ['savoir s’il était bruyant.', 'voir la vue.', 'rencontrer les voisins.'], 'C’était très calme, parce que les fenêtres donnent sur la cour.'),
            q('Que conseille Thomas ?', ['Que Julien travaille parfois à la maison.', 'Que Julien change de travail.', 'De chercher un autre appartement.'], 'Pourquoi est-ce qu’il ne demanderait pas à son chef de travailler chez lui un ou deux jours'),
            q('Thomas propose aussi…', ['son aide pour le déménagement.', 'de prêter de l’argent.', 'de visiter l’appartement.'], 'si vous le prenez, je vous aide à déménager'),
          ]),
          hear(LISTEN, `A: Bonjour à tous. Dans « Le monde des métiers », nous rencontrons aujourd’hui Lucie Faure, qui conduit un bus à Grenoble. Lucie, c’est un métier que vous avez choisi ?
B: Pas du tout ! J’ai fait des études d’histoire et je voulais travailler dans un musée. Mais après deux ans sans trouver de poste, j’ai vu une annonce : la ville formait des conducteurs, et la formation était payée. Je me suis dit que je ferais ça six mois. C’était il y a huit ans !
A: Qu’est-ce qui vous a fait rester ?
B: Les gens. Je vois les mêmes passagers tous les matins. Il y a une dame qui m’apporte des biscuits, un collégien qui me raconte ses notes. Quand je suis en vacances, ils demandent où je suis !
A: Les femmes sont encore rares dans ce métier ?
B: Nous sommes à peu près une sur sept. Au début, certains passagers étaient étonnés. Un monsieur est même descendu quand il m’a vue ! Aujourd’hui, plus personne ne fait attention.
A: Quel est le côté le plus difficile ?
B: Les horaires. Une semaine, je commence à cinq heures du matin, la semaine suivante, je finis à minuit. Avec un enfant, il faut une bonne organisation. Conduire dans la neige, à côté, ce n’est rien !
A: Et l’histoire, vous l’avez abandonnée ?
B: Non ! Depuis l’année dernière, un samedi par mois, je propose une visite de la ville… en bus. Je conduis, un collègue lit mes textes au micro, et on découvre l’histoire de Grenoble. C’est toujours complet.`, [
            q('Au départ, Lucie voulait travailler…', ['dans un musée.', 'à l’école.', 'à la mairie.'], 'je voulais travailler dans un musée'),
            q('Elle est devenue conductrice parce que…', ['la formation était payée.', 'son père faisait ce métier.', 'elle adorait conduire.'], 'la ville formait des conducteurs, et la formation était payée'),
            q('Elle est restée à cause…', ['des relations avec les passagers.', 'du salaire.', 'des horaires.'], 'Les gens. Je vois les mêmes passagers tous les matins.'),
            q('Au début, un passager…', ['n’a pas voulu voyager avec elle.', 'lui a offert des biscuits.', 'l’a félicitée.'], 'Un monsieur est même descendu quand il m’a vue !'),
            q('Le plus dur pour Lucie, ce sont…', ['les heures de travail.', 'la neige et le froid.', 'les passagers impolis.'], 'Les horaires. Une semaine, je commence à cinq heures du matin'),
            q('Un samedi par mois, Lucie…', ['fait découvrir l’histoire de la ville.', 'donne des cours à l’université.', 'travaille dans un musée.'], 'je propose une visite de la ville… en bus'),
          ]),
          hear(LISTEN, `Les Français et leurs animaux : une grande histoire d’amour ! Plus d’un foyer sur deux possède un animal, et pour la première fois, les chats sont deux fois plus nombreux que les chiens. Rien d’étonnant, selon les spécialistes : on vit de plus en plus souvent seul, en appartement, et un chat supporte mieux d’attendre son maître toute la journée.
Mais cet amour a un prix. Entre la nourriture et le vétérinaire, un chien coûte environ mille euros par an, un chat un peu moins. Avec l’augmentation des prix, certaines familles n’y arrivent plus. À Lille, une association a donc ouvert un « restaurant du cœur » pour les animaux : une fois par mois, les personnes qui ont de petits revenus peuvent y recevoir gratuitement des croquettes et des conseils.
Autre nouveauté : le chien au bureau. Une entreprise sur dix l’accepte désormais. Les salariés seraient moins stressés et parleraient davantage entre eux. Il faut toutefois respecter quelques règles : l’animal doit être propre, vacciné, et surtout, tous les collègues doivent être d’accord.
Enfin, n’oublions pas qu’un animal n’est pas un jouet. Chaque été, des milliers de chiens et de chats sont abandonnés. Depuis 2022, toute personne qui veut adopter doit signer un document, puis attendre sept jours avant de ramener l’animal chez elle. Une semaine pour réfléchir, cela évite bien des erreurs.`, [
            q('Aujourd’hui, en France, il y a plus…', ['de chats que de chiens.', 'de chiens que de chats.', 'd’oiseaux que de chats.'], 'les chats sont deux fois plus nombreux que les chiens'),
            q('Les spécialistes expliquent cela par…', ['notre façon de vivre.', 'le prix des chiens.', 'la mode.'], 'on vit de plus en plus souvent seul, en appartement'),
            q('À Lille, l’association aide…', ['les propriétaires qui ont peu d’argent.', 'les animaux abandonnés.', 'les vétérinaires.'], 'les personnes qui ont de petits revenus peuvent y recevoir gratuitement des croquettes'),
            q('Dans les entreprises qui acceptent les chiens, les salariés seraient…', ['plus détendus.', 'plus rapides.', 'plus souvent malades.'], 'Les salariés seraient moins stressés'),
            q('Pour amener son chien au bureau, il faut avant tout…', ['l’accord de tous.', 'un petit chien.', 'un bureau individuel.'], 'tous les collègues doivent être d’accord'),
            q('Avant d’adopter un animal, on doit maintenant…', ['attendre une semaine.', 'suivre une formation.', 'payer mille euros.'], 'puis attendre sept jours avant de ramener l’animal chez elle'),
          ]),
        ],
      },
      reading: {
        minutes: 45,
        tasks: [
          read(['Your cousin (17) is looking for a summer job: open to under-18s, no work on Sundays, no experience needed, meals or lodging provided. Check each offer.', 'Twoja kuzynka (17 lat) szuka pracy na lato: dla niepełnoletnich, bez niedziel, bez doświadczenia, z wyżywieniem lub noclegiem. Sprawdź każdą ofertę.'], 'Jobs d’été', `Glacier de la Plage
Nous cherchons des vendeurs à partir de seize ans, du 1er juillet au 31 août. Travail en équipe, bonne humeur indispensable. Aucune expérience exigée. Repas du midi offert. Un jour de repos par semaine, jamais le week-end.

Ferme Biolane
Récolte des fruits en juillet. Dès seize ans, du lundi au vendredi, de 7 h à 14 h. Vous n’avez jamais travaillé ? Nous vous apprendrons tout. Logement gratuit à la ferme et petit-déjeuner compris.

Colonie Les Marmottes
Vous aimez les enfants ? Devenez animateur ! Diplôme obligatoire et vingt ans minimum. Logé et nourri. Travail six jours sur sept.

Supermarché Prixbas
Employés de rayon, dix-sept ans minimum, repos le dimanche et le lundi. Une première expérience dans la vente est nécessaire. Pas de repas ni de logement, mais prime de fin de contrat.`, [
            vf('Au Glacier de la Plage, on peut travailler à dix-sept ans.', true, 'Nous cherchons des vendeurs à partir de seize ans'),
            vf('Au Glacier de la Plage, le dimanche est libre.', false, 'jamais le week-end'),
            vf('À la ferme, il faut connaître le travail.', false, 'Nous vous apprendrons tout.'),
            vf('La ferme propose un logement.', true, 'Logement gratuit à la ferme'),
            vf('Votre cousine est trop jeune pour la colonie.', true, 'vingt ans minimum'),
            vf('Le supermarché accepte les débutants.', false, 'Une première expérience dans la vente est nécessaire.'),
            q('Quelle offre correspond à tous les critères ?', ['Ferme Biolane', 'Glacier de la Plage', 'Colonie Les Marmottes', 'Supermarché Prixbas'], 'du lundi au vendredi'),
          ]),
          read(['Read the article, then answer.', 'Przeczytaj artykuł, a potem odpowiedz.'], 'Le train de nuit est de retour', `On le croyait condamné. Trop lent, trop vieux, trop cher : dans les années 2010, le train de nuit avait presque disparu en France. Il ne restait que deux lignes. Pourtant, depuis quelques années, il fait son grand retour, et les voyageurs sont au rendez-vous. Sur certaines lignes, il faut réserver plusieurs semaines à l’avance pour avoir une couchette en été.

Pourquoi un tel succès ? « Quand je prends l’avion pour aller à Nice, je perds une demi-journée, raconte Delphine, architecte à Paris. Avec le train de nuit, je pars après le dîner et j’arrive pour le petit-déjeuner, au bord de la mer. J’économise aussi une nuit d’hôtel. » D’autres pensent d’abord à la planète : pour un même trajet, le train pollue environ cinquante fois moins que l’avion.

Tout n’est pas rose pour autant. Les voitures datent souvent des années 1970, et les retards sont fréquents, car c’est la nuit que l’on répare les voies. « J’ai adoré l’ambiance, mais je n’ai pas fermé l’œil », sourit Marco, étudiant, qui a partagé un compartiment avec cinq inconnus. Des femmes disent aussi qu’elles ne se sentent pas toujours en sécurité ; la compagnie leur propose désormais des compartiments réservés.

L’État a promis d’acheter des voitures neuves et d’ouvrir de nouvelles lignes d’ici à 2030. Les associations de voyageurs s’en réjouissent, mais restent prudentes. « On nous promet des trains depuis dix ans, rappelle leur porte-parole. Nous y croirons quand nous les verrons sur les rails. »`, [
            vf('Dans les années 2010, il n’y avait plus aucun train de nuit en France.', false, 'Il ne restait que deux lignes.'),
            q('Aujourd’hui, en été, pour voyager en train de nuit, il faut…', ['réserver longtemps à l’avance.', 'payer plus cher qu’en avion.', 'voyager en groupe.'], 'il faut réserver plusieurs semaines à l’avance'),
            q('Delphine préfère le train de nuit parce qu’elle…', ['gagne du temps et de l’argent.', 'a peur de l’avion.', 'dort mieux dans le train.'], 'J’économise aussi une nuit d’hôtel.'),
            vf('Le train pollue beaucoup moins que l’avion.', true, 'le train pollue environ cinquante fois moins que l’avion'),
            q('Les retards sont dus…', ['aux travaux sur les voies.', 'aux voyageurs.', 'au mauvais temps.'], 'c’est la nuit que l’on répare les voies'),
            q('Marco a trouvé son voyage…', ['sympathique mais fatigant.', 'ennuyeux.', 'confortable.'], 'J’ai adoré l’ambiance, mais je n’ai pas fermé l’œil'),
            vf('La compagnie n’a rien fait pour les femmes qui voyagent seules.', false, 'la compagnie leur propose désormais des compartiments réservés'),
            q('Les associations de voyageurs…', ['attendent de voir des résultats.', 'sont contre les nouvelles lignes.', 'ont acheté des trains.'], 'Nous y croirons quand nous les verrons sur les rails.'),
          ]),
          read(['Read the article, then answer.', 'Przeczytaj artykuł, a potem odpowiedz.'], 'Apprendre à cuisiner à dix-huit ans', `« Avant, je mangeais des pâtes tous les soirs. Au beurre le lundi, au fromage le mardi… », plaisante Lilian, étudiant en droit à Rennes. Comme lui, près d’un étudiant sur deux dit ne pas savoir cuisiner quand il quitte ses parents. Résultat : beaucoup mangent mal, sautent des repas ou dépensent trop en livraisons.

C’est en discutant avec ses étudiants que Françoise Le Goff, professeure de biologie, a eu l’idée d’un cours un peu spécial. Chaque mercredi soir, dans la cuisine d’un lycée, des retraités du quartier apprennent à des jeunes à préparer trois plats simples, pour moins de deux euros par personne. À la fin, tout le monde mange ensemble et chacun repart avec une boîte pour le lendemain.

Le cours est gratuit, mais il faut s’engager à venir au moins cinq fois. « Sinon, on apprend une recette, pas à cuisiner », explique Françoise. Les jeunes découvrent ainsi comment choisir des légumes de saison, utiliser les restes ou lire une étiquette. Et ils ne sont pas les seuls à apprendre. « Une étudiante marocaine m’a montré sa façon de préparer les lentilles. Je ne les fais plus autrement ! », raconte Yvette, soixante-quatorze ans.

Lilian, lui, a pris confiance. Le mois dernier, il a invité ses parents et leur a servi un gratin de courgettes. « Ma mère a cru que je l’avais acheté », dit-il fièrement. Trois autres universités ont déjà contacté Françoise pour créer le même cours chez elles.`, [
            vf('Avant le cours, Lilian mangeait des repas variés.', false, 'je mangeais des pâtes tous les soirs'),
            q('Selon l’article, beaucoup d’étudiants…', ['mangent mal.', 'cuisinent avec leurs parents.', 'n’ont pas de cuisine.'], 'beaucoup mangent mal, sautent des repas ou dépensent trop en livraisons'),
            q('Qui donne les cours ?', ['Des personnes à la retraite.', 'Des cuisiniers professionnels.', 'Des étudiants plus âgés.'], 'des retraités du quartier apprennent à des jeunes'),
            vf('Les étudiants peuvent emporter de la nourriture chez eux.', true, 'chacun repart avec une boîte pour le lendemain'),
            q('Pour participer, il faut…', ['venir plusieurs fois.', 'payer deux euros.', 'apporter des légumes.'], 'il faut s’engager à venir au moins cinq fois'),
            vf('Yvette a changé sa manière de cuisiner les lentilles grâce à une étudiante.', true, 'Je ne les fais plus autrement !'),
            q('La mère de Lilian a pensé que le gratin…', ['venait d’un magasin.', 'n’était pas bon.', 'était fait par un ami.'], 'Ma mère a cru que je l’avais acheté'),
            q('Le projet va probablement…', ['se développer ailleurs.', 's’arrêter.', 'devenir payant.'], 'Trois autres universités ont déjà contacté Françoise'),
          ]),
        ],
      },
      writing: {
        minutes: 45,
        tasks: [
          write('Une revue pour les jeunes demande à ses lecteurs : « Vaut-il mieux vivre à la ville ou à la campagne ? » Vous écrivez un article pour donner votre avis. Vous présentez des arguments et des exemples tirés de votre expérience. (160 mots minimum)', 160, ['Article for a magazine: is it better to live in the city or in the country? Give your opinion with arguments and examples from your own life. At least 160 words.', 'Artykuł do czasopisma: lepiej mieszkać w mieście czy na wsi? Podaj swoje zdanie, argumenty i przykłady z własnego życia. Co najmniej 160 słów.'], [
            ['A title, and an opening that puts the question', 'Tytuł i wstęp, który stawia pytanie'],
            ['Advantages and drawbacks of both', 'Zalety i wady obu możliwości'],
            ['At least one example from your own experience', 'Co najmniej jeden przykład z własnego doświadczenia'],
            ['Your own choice, with a reason', 'Własny wybór z uzasadnieniem'],
            ['A conclusion', 'Zakończenie'],
          ], `Ville ou campagne : faut-il choisir ?

De plus en plus de gens quittent les grandes villes pour s’installer à la campagne. Ont-ils raison ? Ayant connu les deux, je voudrais vous donner mon avis.

J’ai grandi dans un village de trois cents habitants. Enfant, j’étais très heureuse : je jouais dehors toute la journée et tout le monde se connaissait. En revanche, à seize ans, je m’ennuyais. Il n’y avait qu’un bus par jour et le cinéma le plus proche était à quarante kilomètres.

Aujourd’hui, j’habite en ville. Ce que j’apprécie le plus, c’est la liberté : je peux aller au travail à vélo, voir une exposition ou apprendre le français le soir. Bien sûr, les loyers sont chers et il y a beaucoup de bruit. De plus, je ne connais presque pas mes voisins.

À mon avis, tout dépend de l’âge et du travail. Si je pouvais travailler à la maison, je retournerais peut-être vivre près de la nature. Pour l’instant, je préfère la ville, à condition de pouvoir m’échapper le week-end.

L’idéal serait donc une petite ville entourée de forêts. Et vous, l’avez-vous déjà trouvée ?

Anna Nowak`),
        ],
      },
      speaking: {
        minutes: 15,
        tasks: [
          interview(['Bonjour. Présentez-vous, s’il vous plaît : votre parcours, votre vie quotidienne, vos centres d’intérêt.', 'Depuis combien de temps apprenez-vous le français, et pourquoi ?', 'Parlez-moi d’un livre ou d’un film qui vous a plu.', 'Qu’est-ce que vous feriez si vous aviez six mois de vacances ?'], [
            ['You talked for about two or three minutes in all', 'Całość trwała około dwóch–trzech minut'],
            ['You developed each answer without waiting for another question', 'Każda odpowiedź była rozwinięta bez dodatkowych pytań'],
            ['The last answer uses the conditional', 'Ostatnia odpowiedź jest w trybie warunkowym'],
          ], `Bonjour. Je m’appelle Anna, j’ai vingt-neuf ans. Après des études de pédagogie à Varsovie, je me suis installée à Cracovie, où je travaille comme professeure. En semaine, je me lève tôt, mais le soir, j’ai du temps pour moi : je lis beaucoup et je fais de la natation.

J’apprends le français depuis un an et demi. J’ai commencé parce que j’étais tombée amoureuse de la Bretagne pendant des vacances. Maintenant, c’est devenu une passion.

Récemment, j’ai vu un film qui raconte l’histoire d’un facteur et d’une petite fille. C’est un film simple, mais très émouvant. J’ai aimé la façon dont l’amitié change ce vieil homme, qui ne parlait à personne au début.

Si j’avais six mois de vacances, je ferais d’abord le tour de la France à vélo. Ensuite, je m’installerais dans un petit village pour écrire un livre pour enfants.`),
          roleplay('Votre voisin fait de la musique tous les soirs jusqu’à minuit. Vous allez lui parler. Il n’est pas d’accord. Vous cherchez ensemble une solution.', ['Your neighbour plays music every evening until midnight. Go and talk to him. He does not agree. Find a solution together.', 'Sąsiad gra co wieczór do północy. Idziesz z nim porozmawiać. On się nie zgadza. Znajdźcie razem rozwiązanie.'], ['Bonsoir ! C’est rare de vous voir. Il y a un problème ?', 'Ah bon ? Pourtant, je ne joue pas fort. Personne d’autre ne s’est plaint.', 'Vous savez, je suis musicien, il faut que je répète. Et je travaille toute la journée.', 'Et comment je fais quand j’ai un concert à préparer ?', 'D’accord, on peut essayer. Et si jamais je dépasse l’heure ?'], [
            ['You explained the problem and what it does to you', 'Wyjaśniony problem i jego skutki'],
            ['You showed you understand his situation', 'Widać zrozumienie dla jego sytuacji'],
            ['You suggested at least one concrete solution', 'Co najmniej jedna konkretna propozycja'],
            ['You reached an agreement and stayed polite', 'Doszło do porozumienia w uprzejmym tonie'],
          ], `Bonsoir, excusez-moi de vous déranger. Oui, je voulais vous parler de la musique. Vous jouez très bien, mais ma chambre est juste à côté et je n’arrive pas à dormir.

Peut-être que les autres n’osent pas vous le dire. Moi, je me lève à six heures, et je suis épuisée depuis deux semaines.

Je comprends tout à fait que vous ayez besoin de répéter. Est-ce que vous pourriez jouer plus tôt, par exemple jusqu’à vingt-deux heures ? Ou bien utiliser un casque après cette heure-là ?

Dans ce cas, prévenez-moi quelques jours avant. Je peux dormir chez une amie ou mettre des bouchons d’oreilles, si ce n’est qu’une ou deux fois par mois.

Alors, vous m’inviterez à votre concert ! Merci de m’avoir écoutée. Bonne soirée !`),
          talk('Lisez ce texte. Dégagez le thème et présentez votre opinion dans un exposé de trois minutes environ.', { prep: 10, seconds: 170 }, ['Read the text, say what it is about, then give your own opinion for about three minutes.', 'Przeczytaj tekst, powiedz, o czym jest, a potem przez około trzy minuty przedstaw swoje zdanie.'], [
            ['You said in one or two sentences what the text is about', 'W jednym–dwóch zdaniach wiadomo, o czym jest tekst'],
            ['Your opinion is clear', 'Twoje zdanie jest jasne'],
            ['At least two arguments with examples', 'Co najmniej dwa argumenty z przykładami'],
            ['A beginning and an end that can be heard', 'Wyraźny początek i zakończenie'],
          ], `L’article parle des repas pris devant un écran. On y apprend que plus de la moitié des jeunes mangent en regardant une série ou leur téléphone. Le texte pose la question suivante : est-ce que le repas en famille est en train de disparaître ?

Je pense que c’est un vrai problème, pour deux raisons. Premièrement, quand on regarde un écran, on ne fait pas attention à ce qu’on mange. Ça m’arrive aussi : je finis un paquet de biscuits sans m’en rendre compte. Deuxièmement, le repas est souvent le seul moment où une famille peut discuter. Chez mes parents, la télévision était interdite à table. À l’époque, ça m’énervait, mais aujourd’hui, je les remercie, parce que nous nous parlions vraiment.

D’un autre côté, il ne faut pas exagérer. Quelqu’un qui vit seul a le droit de regarder un film en dînant. Et on peut aussi regarder un match tous ensemble, c’est une façon de partager quelque chose.

En conclusion, je dirais que l’écran n’est pas interdit, mais qu’il ne doit pas devenir une habitude. Pourquoi ne pas choisir un jour par semaine sans téléphone à table ?`, [
            { title: 'À table… et devant l’écran', text: `Plus d’un jeune de moins de trente ans sur deux mange régulièrement devant une série ou son téléphone. Le repas en famille, pris à heure fixe, recule. Les médecins s’inquiètent, car on mange plus vite et davantage quand on regarde un écran. Mais pour certains sociologues, il n’y a pas de drame : les jeunes partagent aussi leurs repas autrement, par exemple en vidéo avec des amis éloignés.` },
          ]),
        ],
      },
    },
  },
];
