// French practice exams, B2: two papers.
import { q, hear, read, write, talk, roleplay } from '../exam-kit.js';

const TWICE = ['Read the questions, then listen twice.', 'Przeczytaj pytania, a potem posłuchaj dwa razy.'];
const ONCE = ['Three short recordings, played once. Read the questions first.', 'Trzy krótkie nagrania, tylko raz. Najpierw przeczytaj pytania.'];
const READ = ['Read the article, then answer.', 'Przeczytaj artykuł, a potem odpowiedz.'];
const FORUM = ['Four people answer the same question. Who thinks what?', 'Cztery osoby odpowiadają na to samo pytanie. Kto co uważa?'];

const PRESENT = [
  ['You brought out the question the text raises, without retelling it', 'Z tekstu wydobyty jest problem, bez streszczania'],
  ['You announced a plan and kept to it', 'Plan jest zapowiedziany i zrealizowany'],
  ['At least three arguments with precise examples', 'Co najmniej trzy argumenty z konkretnymi przykładami'],
  ['You dealt with an objection', 'Podjęty i odparty jest zarzut'],
  ['A conclusion that takes a position', 'Wniosek, który zajmuje stanowisko'],
];
const DEBATE = [
  ['You answered each objection instead of repeating yourself', 'Każdy zarzut dostaje odpowiedź, a nie powtórkę'],
  ['You conceded a point and came back to your position', 'W jednym punkcie przyznajesz rację i wracasz do swojego stanowiska'],
  ['You kept a tone fit for a discussion with someone you don’t know', 'Ton pasuje do rozmowy z kimś nieznajomym'],
];

export const B2 = [
  {
    id: 'fr-b2-1',
    level: 'B2',
    parts: {
      listening: {
        minutes: 30,
        tasks: [
          hear(TWICE, `A: Nous recevons ce matin Hélène Vasseur, sociologue, qui publie une enquête sur le silence. Hélène Vasseur, pourquoi s’intéresser au silence ?
B: Parce qu’il est devenu un luxe. Il y a un siècle, le bruit était un signe de richesse : l’usine, l’automobile, le téléphone. Aujourd’hui, c’est l’inverse. Regardez les annonces immobilières : un appartement calme se vend jusqu’à quinze pour cent plus cher qu’un logement identique sur une avenue bruyante. Ceux qui en ont les moyens achètent du silence ; les autres subissent le bruit.
A: Vous dites pourtant dans votre livre que le silence met beaucoup de gens mal à l’aise.
B: C’est tout le paradoxe. J’ai demandé à une centaine de volontaires de passer une heure dans une pièce sans téléphone, sans musique, sans livre. Plus d’un tiers a demandé à sortir avant la fin. Une participante m’a confié qu’elle avait eu l’impression de se retrouver face à quelqu’un qu’elle évitait depuis des années : elle-même.
A: Les entreprises commencent à s’y intéresser…
B: Oui, et je suis assez partagée. D’un côté, je me réjouis que certaines créent des salles de repos sans écran. De l’autre, je constate qu’on s’en sert surtout pour rendre les salariés plus productifs. On installe une bulle de silence au milieu d’un bureau ouvert où soixante personnes parlent en même temps ! Il aurait été plus simple de ne pas supprimer les murs.
A: Et à l’école ?
B: Là, les résultats sont encourageants. Dans une école de Nantes, chaque journée commence par trois minutes de silence. Les enseignants y étaient plutôt opposés : ils craignaient de perdre du temps sur le programme. Au bout de deux mois, ce sont eux qui ont demandé à continuer. Attention, il ne s’agit pas de faire taire les enfants. Un silence imposé, c’est une punition. Un silence partagé, c’est tout autre chose.
A: Un conseil pour nos auditeurs ?
B: Ne cherchez pas le silence parfait, il n’existe pas. Commencez par éteindre ce qui fait du bruit pour rien : la télévision que personne ne regarde, par exemple.`, [
            q('Selon Hélène Vasseur, il y a cent ans, le bruit était associé…', ['à la prospérité.', 'à la pauvreté.', 'à la guerre.'], 'le bruit était un signe de richesse'),
            q('L’exemple des annonces immobilières montre que le silence…', ['est réservé aux plus aisés.', 'n’intéresse pas les acheteurs.', 'fait baisser les prix.'], 'Ceux qui en ont les moyens achètent du silence ; les autres subissent le bruit.'),
            q('Lors de l’expérience, plus d’un tiers des volontaires…', ['n’a pas supporté de rester une heure.', 'a demandé à recommencer.', 's’est endormi.'], 'Plus d’un tiers a demandé à sortir avant la fin.'),
            q('Devant les initiatives des entreprises, la sociologue est…', ['réservée.', 'enthousiaste.', 'indifférente.'], 'Oui, et je suis assez partagée.'),
            q('Que reproche-t-elle aux bureaux ouverts ?', ['On cherche à corriger un problème qu’on a soi-même créé.', 'Ils coûtent trop cher.', 'Ils isolent les salariés.'], 'Il aurait été plus simple de ne pas supprimer les murs.'),
            q('À Nantes, au départ, les enseignants…', ['avaient peur de prendre du retard.', 'étaient enchantés.', 'n’avaient pas été consultés.'], 'ils craignaient de perdre du temps sur le programme'),
            q('Pour elle, à l’école, le silence doit être…', ['vécu ensemble.', 'imposé par le maître.', 'réservé aux élèves agités.'], 'Un silence partagé, c’est tout autre chose.'),
          ]),
          hear(TWICE, `Mesdames et messieurs, bonsoir, et merci d’être venus si nombreux malgré la pluie. On m’a demandé de vous parler des plantes sauvages en ville, de celles qu’on appelle, à tort, les mauvaises herbes.
Commençons par un chiffre : dans une ville comme Lyon, on compte plus de mille espèces de plantes, c’est-à-dire davantage que dans les champs de blé qui l’entourent. Cela surprend toujours. Mais réfléchissez : la ville offre des milieux très variés, des murs secs, des toits, des bords de rivière, et surtout, depuis 2017, les communes n’ont plus le droit d’utiliser de pesticides dans leurs parcs et leurs rues. Les plantes sont donc revenues.
Tout le monde ne s’en félicite pas. Les services municipaux reçoivent des lettres indignées : le trottoir n’est plus entretenu, la ville est sale ! C’est une question de regard. Pendant des décennies, on nous a appris qu’une rue propre était une rue sans herbe. Il faut du temps pour désapprendre.
Or ces plantes nous rendent service. Leurs racines laissent passer l’eau de pluie, qui, sinon, coulerait directement dans les égouts. Elles rafraîchissent l’air : entre un trottoir nu et un trottoir planté, on a mesuré jusqu’à quatre degrés d’écart en été. Et elles nourrissent les abeilles, qui, contrairement à ce que l’on croit, se portent souvent mieux en ville qu’à la campagne.
Faut-il pour autant tout laisser pousser ? Non. Certaines espèces venues d’ailleurs étouffent les autres, et l’ambroisie, par exemple, provoque des allergies sévères : celle-là, il faut l’arracher avant qu’elle fleurisse. Je plaide simplement pour que l’on apprenne à les reconnaître avant de les condamner. C’est d’ailleurs le but de l’opération que nous lançons ce printemps : munis d’une craie, des volontaires écriront le nom des plantes à côté d’elles, sur le trottoir. On ne piétine pas volontiers quelqu’un dont on connaît le nom.`, [
            q('Par rapport aux champs voisins, la ville de Lyon possède…', ['plus d’espèces de plantes.', 'moins d’espèces de plantes.', 'autant d’espèces de plantes.'], 'davantage que dans les champs de blé qui l’entourent'),
            q('Les plantes sont revenues en ville notamment grâce…', ['à l’interdiction des pesticides.', 'au réchauffement du climat.', 'aux jardiniers amateurs.'], 'les communes n’ont plus le droit d’utiliser de pesticides'),
            q('Certains habitants se plaignent parce qu’ils…', ['trouvent que la ville est mal entretenue.', 'sont allergiques.', 'ont peur des abeilles.'], 'le trottoir n’est plus entretenu, la ville est sale'),
            q('En été, les trottoirs plantés sont…', ['plus frais.', 'plus dangereux.', 'plus humides.'], 'Elles rafraîchissent l’air'),
            q('Quelle idée reçue le conférencier corrige-t-il ?', ['Les abeilles vivraient mieux à la campagne.', 'Les plantes auraient besoin d’eau.', 'Les égouts seraient trop petits.'], 'contrairement à ce que l’on croit, se portent souvent mieux en ville qu’à la campagne'),
            q('Quelle est sa position ?', ['Il faut distinguer les plantes utiles des plantes nuisibles.', 'Il faut laisser pousser toutes les plantes.', 'Il faut nettoyer davantage les rues.'], 'Je plaide simplement pour que l’on apprenne à les reconnaître avant de les condamner.'),
            q('Les volontaires écriront le nom des plantes pour que les passants…', ['les respectent.', 'les cueillent.', 'les arrachent.'], 'On ne piétine pas volontiers quelqu’un dont on connaît le nom.'),
          ]),
          hear(ONCE, `A: Premier document. Le tribunal de Bordeaux a donné raison hier à une salariée licenciée pour avoir refusé de répondre à des messages pendant ses congés. Son employeur devra lui verser l’équivalent de huit mois de salaire. Pour l’avocat de l’entreprise, qui va faire appel, cette décision ne tient pas compte des responsabilités qu’elle exerçait.
B: Deuxième document. Vous envisagez de faire isoler votre maison ? Méfiez-vous des offres trop belles pour être vraies. Les escroqueries ont doublé en un an. Un réflexe : ne signez jamais rien le jour même, et vérifiez que l’entreprise figure bien sur la liste officielle, disponible en ligne. Et si l’on vous appelle pour vous proposer des travaux, raccrochez : ce démarchage par téléphone est interdit.
C: Troisième document. Le festival de Saint-Clair fête ses trente ans, et sa directrice, Agathe Royer, a choisi la simplicité. Moins de têtes d’affiche, davantage de jeunes compagnies, et des places à dix euros pour tous. Un pari risqué ? Elle l’assume : « Un festival qui ne prend plus de risques, dit-elle, c’est un musée. » Les réservations ouvrent lundi.`, [
            q('La salariée de Bordeaux avait été licenciée parce qu’elle…', ['n’avait pas répondu pendant ses vacances.', 'avait pris trop de congés.', 'avait envoyé des messages privés.'], 'pour avoir refusé de répondre à des messages pendant ses congés'),
            q('Son ancienne entreprise…', ['conteste la décision.', 'accepte la décision.', 'va la reprendre.'], 'qui va faire appel'),
            q('Le deuxième document est…', ['une mise en garde.', 'une publicité.', 'un témoignage.'], 'Méfiez-vous des offres trop belles pour être vraies.'),
            q('Si une entreprise vous téléphone pour des travaux, il faut…', ['mettre fin à l’appel.', 'demander un devis.', 'signer rapidement.'], 'raccrochez : ce démarchage par téléphone est interdit'),
            q('Cette année, le festival de Saint-Clair mise sur…', ['de jeunes artistes.', 'des vedettes.', 'des prix élevés.'], 'Moins de têtes d’affiche, davantage de jeunes compagnies'),
            q('La directrice du festival est…', ['sûre de son choix.', 'inquiète.', 'déçue.'], 'Elle l’assume'),
          ], { plays: 1 }),
        ],
      },
      reading: {
        minutes: 60,
        tasks: [
          read(READ, 'Les villages qui paient pour qu’on vienne', `Un terrain à un euro, un médecin installé aux frais de la commune, une prime de cinq mille euros pour les jeunes parents : depuis quelques années, les petites communes rivalisent d’imagination pour attirer de nouveaux habitants. Il y a urgence. Dans un tiers des départements français, on enregistre désormais plus de décès que de naissances, et lorsque l’école ferme, le dernier commerce suit rarement de loin.

À Berlou-le-Haut, trois cent dix habitants, le maire a vendu en 2019 huit terrains à un euro. La condition : y construire dans les deux ans une résidence principale. Près de cinq cents dossiers sont arrivés, dont certains de Belgique et du Canada. « Nous avons reçu tout le monde au téléphone, se souvient-il. Beaucoup rêvaient d’une carte postale. Quand je leur expliquais que le premier supermarché est à vingt-cinq minutes et que la connexion coupe les jours d’orage, la moitié raccrochait. » Huit familles se sont finalement installées. Cinq ans plus tard, six sont toujours là et l’école, qui devait fermer, compte même une classe de plus.

Tous les villages n’ont pas eu cette chance. À une cinquantaine de kilomètres, une commune voisine a imité l’opération sans fixer de conditions. Quatre terrains sur dix ont été revendus au prix fort, et plusieurs maisons ne sont occupées qu’au mois d’août. « L’argent attire des acheteurs, pas des habitants », résume la géographe Claire Lemoine, qui a étudié une trentaine de cas. D’après ses travaux, ce qui retient les nouveaux venus n’est pas le prix du terrain, mais la qualité de l’accueil : une place en crèche, un travail pour le conjoint, des voisins qui passent dire bonjour.

Car l’intégration ne va pas de soi. Les anciens se plaignent parfois de ces citadins qui portent plainte contre le chant du coq ; les nouveaux regrettent de rester « ceux de la ville » après dix ans. À Berlou-le-Haut, on a donc instauré un parrainage : chaque famille arrivante est accompagnée pendant un an par une famille du village. L’idée, modeste et gratuite, est sans doute la plus efficace de toutes.

Reste une question que les élus préfèrent éviter. Quand un village gagne vingt habitants, c’est souvent qu’un autre les a perdus. « À l’échelle du pays, on déplace le problème plus qu’on ne le résout », observe Claire Lemoine. Selon elle, tant que les services publics continueront de se concentrer dans les grandes villes, les terrains à un euro resteront un pansement sur une jambe de bois.`, [
            q('Si les communes cherchent de nouveaux habitants, c’est surtout parce que…', ['leur population diminue.', 'elles ont trop de logements.', 'l’État les y oblige.'], 'on enregistre désormais plus de décès que de naissances'),
            q('À Berlou-le-Haut, pour acheter un terrain, il fallait…', ['s’engager à y vivre toute l’année.', 'avoir des enfants.', 'venir de l’étranger.'], 'y construire dans les deux ans une résidence principale'),
            q('Beaucoup de candidats ont renoncé parce qu’ils…', ['avaient une image trop idéale de la campagne.', 'trouvaient le terrain trop cher.', 'n’ont pas reçu de réponse.'], 'Beaucoup rêvaient d’une carte postale.'),
            q('L’opération de Berlou-le-Haut est présentée comme…', ['une réussite.', 'un échec.', 'une expérience trop récente pour être jugée.'], 'l’école, qui devait fermer, compte même une classe de plus'),
            q('La commune voisine a échoué parce qu’elle…', ['n’avait posé aucune condition.', 'avait vendu trop cher.', 'manquait de terrains.'], 'une commune voisine a imité l’opération sans fixer de conditions'),
            q('D’après Claire Lemoine, ce qui fait rester les gens, c’est avant tout…', ['la façon dont ils sont reçus.', 'le prix du terrain.', 'le paysage.'], 'la qualité de l’accueil'),
            q('« L’intégration ne va pas de soi » signifie qu’elle…', ['demande des efforts.', 'est impossible.', 'se fait naturellement.'], 'Car l’intégration ne va pas de soi.'),
            q('Le parrainage consiste à…', ['confier chaque nouvelle famille à une famille du village.', 'donner une prime aux jeunes parents.', 'trouver un travail aux nouveaux habitants.'], 'chaque famille arrivante est accompagnée pendant un an par une famille du village'),
            q('En conclusion, la géographe estime que ces opérations…', ['ne s’attaquent pas à la cause du problème.', 'devraient être généralisées.', 'coûtent trop cher à l’État.'], 'on déplace le problème plus qu’on ne le résout'),
          ]),
          read(READ, 'Laissez-nous nous ennuyer', `Il y a quelques semaines, dans une salle d’attente, j’ai compté : sur onze personnes, dix regardaient leur téléphone. La onzième, un vieux monsieur, regardait par la fenêtre. Au bout d’un moment, sa voisine s’est penchée vers lui et lui a demandé, avec une sollicitude sincère, s’il allait bien.

Nous en sommes là. Ne rien faire est devenu un symptôme. Le moindre temps mort, trois minutes à l’arrêt de bus, vingt secondes dans un ascenseur, doit être rempli, et une industrie entière travaille à le remplir pour nous. On me dira que nos grands-parents lisaient le journal dans le métro et qu’on leur reprochait déjà de ne plus se parler. Certes. Mais le journal avait une dernière page.

Je ne suis pas nostalgique, et je n’ignore pas ce que l’ennui peut avoir de cruel. Celui du chômeur, du prisonnier, du vieillard que personne ne visite n’a rien d’un art de vivre, et il serait indécent d’en faire l’éloge. Je parle d’un autre ennui, bref et bénin, celui des dimanches pluvieux de l’enfance, quand on avait épuisé tous les jeux et qu’il fallait bien en inventer un.

Des psychologues britanniques ont demandé à des volontaires de recopier des numéros dans un annuaire pendant un quart d’heure, avant de leur soumettre un exercice d’imagination. Ces derniers ont trouvé plus d’idées, et des idées plus originales, que ceux à qui l’on avait épargné la corvée. L’esprit laissé en friche ne s’arrête pas : il vagabonde, il relie ce qui ne l’était pas. À force de le nourrir sans interruption, nous lui avons coupé l’appétit.

Ce qui m’inquiète le plus, ce sont les enfants, dont nous avons fait de petits ministres à l’agenda surchargé : judo le lundi, solfège le mardi, anglais le mercredi. Nous croyons leur donner toutes leurs chances. Nous leur retirons peut-être la plus précieuse : celle de découvrir, un après-midi où il ne se passe rien, ce qui les intéresse vraiment.

Je ne propose ni loi ni application, il en existe déjà une, paraît-il, pour apprendre à ne rien faire. Je suggère seulement que, la prochaine fois que vous attendrez le bus, vous laissiez votre téléphone au fond de votre poche. Et si quelqu’un s’inquiète pour votre santé, rassurez-le : vous travaillez.`, [
            q('La question de la voisine montre que…', ['ne rien faire paraît anormal.', 'les gens sont devenus indifférents.', 'le vieux monsieur était malade.'], 'Ne rien faire est devenu un symptôme.'),
            q('Avec la phrase « Mais le journal avait une dernière page », l’auteure veut dire que…', ['le téléphone, lui, n’a pas de fin.', 'les journaux étaient meilleurs.', 'plus personne ne lit.'], 'Mais le journal avait une dernière page.'),
            q('À propos de l’ennui des personnes isolées, l’auteure pense qu’il…', ['ne faut pas le présenter comme une chance.', 'rend plus créatif.', 'n’existe plus.'], 'il serait indécent d’en faire l’éloge'),
            q('L’expérience britannique montre que l’ennui…', ['stimule l’imagination.', 'fatigue le cerveau.', 'fait perdre la mémoire.'], 'Ces derniers ont trouvé plus d’idées, et des idées plus originales'),
            q('« L’esprit laissé en friche » est un esprit…', ['que l’on n’occupe pas.', 'que l’on fait travailler.', 'qui manque d’éducation.'], 'L’esprit laissé en friche ne s’arrête pas'),
            q('Que reproche l’auteure aux parents ?', ['De remplir tout le temps libre de leurs enfants.', 'De laisser leurs enfants devant les écrans.', 'De ne pas les inscrire à des activités.'], 'dont nous avons fait de petits ministres à l’agenda surchargé'),
            q('Le ton de l’article est plutôt…', ['ironique et personnel.', 'neutre et scientifique.', 'agressif et désespéré.'], 'il en existe déjà une, paraît-il, pour apprendre à ne rien faire'),
            q('À la fin, « vous travaillez » signifie que…', ['laisser son esprit libre est utile.', 'il faut répondre à ses messages.', 'on doit cacher qu’on s’ennuie.'], 'rassurez-le : vous travaillez'),
          ]),
          read(FORUM, 'Forum : faut-il rendre les transports en commun gratuits ?', `Antoine. Dans ma ville, c’est fait depuis trois ans, et je peux vous dire que les bus sont pleins. Seulement, les nouveaux passagers sont surtout d’anciens piétons et d’anciens cyclistes. Les automobilistes, eux, n’ont pas lâché leur volant. Si le but était de réduire la pollution, c’est raté.

Bérénice. On oublie toujours l’essentiel : pour une famille modeste, trois abonnements, c’est un budget. Grâce à la gratuité, mes voisins sortent, vont voir un médecin, cherchent du travail plus loin. Qu’on arrête de tout mesurer en tonnes de carbone !

Cyril. Rien n’est gratuit, quelqu’un paie toujours. L’argent que les billets ne rapportent plus, il faudra le prendre ailleurs, ou renoncer à de nouvelles lignes. Moi, je préfère payer un prix raisonnable et avoir un tram toutes les cinq minutes.

Dounia. Je n’ai pas d’avis tranché. Dans une petite ville où les bus roulent à moitié vides, cela ne coûte presque rien et cela peut marcher. À Paris ou à Marseille, où le métro est déjà saturé, ce serait une folie. Tout dépend de l’endroit.`, [
            q('Qui estime que la qualité du service compte plus que le prix ?', ['Cyril', 'Antoine', 'Bérénice', 'Dounia'], 'je préfère payer un prix raisonnable et avoir un tram toutes les cinq minutes'),
            q('Qui défend la gratuité pour des raisons sociales ?', ['Bérénice', 'Antoine', 'Cyril', 'Dounia'], 'pour une famille modeste, trois abonnements, c’est un budget'),
            q('Qui constate que la mesure n’a pas eu l’effet attendu sur les voitures ?', ['Antoine', 'Bérénice', 'Cyril', 'Dounia'], 'Les automobilistes, eux, n’ont pas lâché leur volant.'),
            q('Qui pense qu’il n’y a pas de réponse valable partout ?', ['Dounia', 'Antoine', 'Bérénice', 'Cyril'], 'Tout dépend de l’endroit.'),
          ]),
        ],
      },
      writing: {
        minutes: 60,
        tasks: [
          write('La mairie de votre ville veut supprimer la bibliothèque de votre quartier pour construire un parking. Vous écrivez au maire, au nom des habitants, pour contester ce projet. Vous présentez des arguments et vous proposez une autre solution. (250 mots minimum)', 250, ['A formal letter to the mayor on behalf of the residents: oppose the plan to replace the local library with a car park, argue, and propose something else. At least 250 words.', 'List oficjalny do burmistrza w imieniu mieszkańców: sprzeciw wobec zastąpienia biblioteki parkingiem, argumenty i inna propozycja. Co najmniej 250 słów.'], [
            ['The form of a formal letter: subject, opening, closing formula', 'Forma listu oficjalnego: temat, zwrot do adresata, formuła końcowa'],
            ['Why you are writing, and for whom, is clear at once', 'Od razu wiadomo, po co i w czyim imieniu piszesz'],
            ['At least three arguments, each with an explanation or an example', 'Co najmniej trzy argumenty, każdy z wyjaśnieniem lub przykładem'],
            ['You take the need for parking seriously and propose another solution', 'Potrzeba parkingu potraktowana poważnie, z inną propozycją'],
            ['A polite but firm request at the end', 'Uprzejma, lecz stanowcza prośba na końcu'],
          ], `Objet : projet de parking rue des Tilleuls

Monsieur le Maire,

C’est au nom de l’association des habitants du quartier Saint-Roch que je me permets de vous écrire. Nous avons appris avec stupeur, par la presse, que la municipalité envisageait de démolir la bibliothèque de la rue des Tilleuls afin d’y aménager un parking de quatre-vingts places. Nous souhaitons vous faire part de notre opposition à ce projet.

Tout d’abord, cette bibliothèque est bien plus qu’un dépôt de livres. Elle accueille chaque semaine près de six cents personnes : des élèves qui n’ont pas de place chez eux pour faire leurs devoirs, des retraités qui y suivent des cours d’informatique, des parents venus écouter des contes. Dans un quartier qui a déjà perdu son bureau de poste, elle est le dernier service public ouvert à tous.

De plus, l’argument économique ne nous paraît pas convaincant. Certes, le bâtiment doit être rénové. Mais, d’après vos propres services, les travaux coûteraient deux fois moins cher que la construction du parking.

Enfin, créer des places de stationnement au centre reviendrait à encourager l’usage de la voiture, alors même que la ville s’est engagée à le réduire.

Nous n’ignorons pas pour autant les difficultés des commerçants, dont les clients peinent à se garer. C’est pourquoi nous vous proposons d’ouvrir au public, le soir et le week-end, le parking de l’ancienne usine, situé à trois cents mètres et presque toujours vide.

Nous vous serions reconnaissants de bien vouloir nous recevoir avant que le conseil municipal ne se prononce.

Dans l’attente de votre réponse, nous vous prions d’agréer, Monsieur le Maire, l’expression de nos salutations distinguées.

Anna Nowak, présidente`),
        ],
      },
      speaking: {
        minutes: 20,
        tasks: [
          talk('Vous dégagerez le problème soulevé par le document. Vous présenterez votre opinion sur le sujet de manière claire et argumentée.', { prep: 30, seconds: 480 }, ['Bring out the question the text raises and defend your own opinion for eight to ten minutes.', 'Wydobądź problem z tekstu i przez osiem–dziesięć minut broń swojego zdania.'], PRESENT, `Le document évoque une nouvelle pratique : certaines entreprises permettent à leurs salariés de fixer eux-mêmes la durée de leurs vacances. La question qu’il soulève est la suivante : la liberté totale est-elle vraiment un avantage pour le salarié ? Je montrerai d’abord pourquoi cette idée est séduisante, puis quels risques elle comporte, avant d’indiquer à quelles conditions elle me paraît acceptable.

À première vue, l’idée est excellente. Elle repose sur la confiance : on juge le travail et non les heures de présence. Un père dont l’enfant est malade n’a plus besoin de se justifier. De plus, c’est un moyen d’attirer de jeunes diplômés, pour qui l’équilibre entre vie privée et vie professionnelle compte souvent plus que le salaire.

Cependant, cette liberté peut être un piège. Le document le montre : dans plusieurs entreprises, les salariés prennent moins de congés qu’avant. Pourquoi ? Parce que, sans règle, chacun regarde ce que font les autres et personne n’ose partir le premier. J’ai vécu quelque chose de semblable à l’école où je travaille : quand la directrice nous a dit « faites comme vous voulez », tout le monde est resté plus tard. La règle, qu’on croit contraignante, protège en réalité les plus faibles.

On pourrait m’objecter que des adultes sont capables de fixer eux-mêmes leurs limites. C’est vrai en théorie. Mais un jeune embauché n’a pas le même pouvoir que son chef, et il n’osera pas demander six semaines.

Je ne suis donc pas opposée à cette idée, à condition que l’on garde un minimum obligatoire, par exemple cinq semaines, et que les responsables donnent l’exemple en partant eux-mêmes. La vraie liberté, à mes yeux, ce n’est pas l’absence de règles, c’est de pouvoir en profiter sans crainte.`, [
            { title: 'Des vacances illimitées, vraiment ?', text: `Partir quand on veut, aussi longtemps qu’on veut, sans perdre un euro : quelques entreprises françaises proposent désormais des congés illimités, à condition que le travail soit fait. L’idée, venue des États-Unis, séduit les candidats. Mais les premiers bilans surprennent. Dans plusieurs sociétés, les salariés prennent moins de jours qu’avant : faute de repères, ils craignent de passer pour les moins motivés de l’équipe. Une entreprise a même fait marche arrière et rétabli un minimum obligatoire.` },
          ]),
          roleplay('Débat : l’examinateur réagit à votre exposé. Vous défendez votre point de vue.', ['Debate: the examiner challenges what you said. Defend your view.', 'Dyskusja: egzaminator podważa twoje tezy. Broń swojego stanowiska.'], ['Vous parlez d’un minimum obligatoire. Mais alors, ce ne sont plus des congés illimités, c’est de la publicité mensongère !', 'Ne pensez-vous pas que les salariés d’aujourd’hui veulent surtout travailler moins ?', 'Et ceux qui ne peuvent pas partir, comme les caissiers ou les infirmières ? N’est-ce pas une mesure pour privilégiés ?', 'Si vous dirigiez une entreprise, que feriez-vous concrètement ?'], DEBATE, `Le terme est peut-être mal choisi, je vous l’accorde. Mais entre un minimum garanti et un maximum imposé, la différence est énorme : personne n’est obligé de s’arrêter à cinq semaines.

Je ne le crois pas. Il me semble qu’ils veulent surtout travailler autrement. Mes amis acceptent volontiers de longues journées quand leur travail a du sens ; ce qu’ils refusent, c’est de rester au bureau pour être vus.

Vous touchez là un point important. Cette mesure ne convient pas à tous les métiers, c’est évident. Pour une infirmière, la vraie question est celle du nombre de postes. Ce n’est toutefois pas une raison pour l’interdire là où elle est possible.

Je commencerais par demander aux salariés ce dont ils ont besoin. Ensuite, je fixerais un minimum, je publierais chaque année le nombre moyen de jours pris, et je partirais moi-même trois semaines en août, téléphone éteint !`),
        ],
      },
    },
  },
  {
    id: 'fr-b2-2',
    level: 'B2',
    parts: {
      listening: {
        minutes: 30,
        tasks: [
          hear(TWICE, `A: Notre invité est Mathieu Delorme. Vous avez été professeur de mathématiques pendant douze ans, et vous voilà fromager dans le Jura. Alors, une question toute simple : pourquoi ?
B: On me la pose dix fois par semaine, et je déçois toujours les gens. Ils attendent un drame, une dépression, un licenciement. Or j’aimais mon métier. Simplement, à trente-huit ans, je me suis aperçu que je pouvais réciter par cœur les vingt-cinq années qui me restaient à faire.
A: Vous n’avez pas eu peur ?
B: J’étais terrifié ! J’ai d’ailleurs triché un peu : je n’ai pas démissionné, j’ai pris une année de congé sans salaire. Si tout s’était mal passé, j’aurais retrouvé ma classe en septembre. On nous vend beaucoup d’histoires de gens qui sautent dans le vide. Moi, j’avais un parachute, et je tiens à le dire, parce que tout le monde n’en a pas.
A: Et les débuts ?
B: Catastrophiques. J’avais lu tous les livres sur le sujet. Le premier mois, j’ai jeté la moitié de ma production. Le fromager qui me formait, un homme de soixante-dix ans, ne parlait presque pas. Un matin, il m’a pris la main, il l’a plongée dans le lait et il m’a dit : « Arrête de calculer. Tu sens ? » C’est la leçon la plus difficile de ma vie.
A: Votre ancien métier vous sert-il encore ?
B: Plus que je ne l’imaginais. Pas les équations, mais l’art d’expliquer. Je reçois des groupes scolaires, et j’ai proposé à la chambre d’agriculture une formation pour ceux qui veulent se lancer. Je leur montre mes comptes, y compris les pires mois. En général, un tiers renonce, et je considère que c’est une réussite.
A: Vous gagnez votre vie ?
B: Correctement, depuis la troisième année. Un quart de moins qu’avant, avec des journées plus longues. Je ne prétends pas que je sois plus heureux qu’un autre. Mais le soir, quand je ferme la cave, je vois ce que j’ai fait de ma journée. Cela, en salle des professeurs, c’était plus rare.`, [
            q('Mathieu Delorme a quitté l’enseignement parce qu’il…', ['trouvait son avenir trop prévisible.', 'avait été licencié.', 'ne supportait plus ses élèves.'], 'je pouvais réciter par cœur les vingt-cinq années qui me restaient à faire'),
            q('Que veut-il dire par « j’avais un parachute » ?', ['Il pouvait revenir à son ancien poste.', 'Il avait beaucoup d’économies.', 'Sa famille l’aidait.'], 'j’aurais retrouvé ma classe en septembre'),
            q('Il insiste sur ce point parce qu’il trouve que ces récits…', ['cachent souvent les conditions de départ.', 'sont trop pessimistes.', 'manquent d’humour.'], 'On nous vend beaucoup d’histoires de gens qui sautent dans le vide.'),
            q('Le vieux fromager lui a appris à…', ['se fier à ses sens.', 'mieux calculer.', 'lire les bons livres.'], 'Arrête de calculer. Tu sens ?'),
            q('Son expérience de professeur lui est utile pour…', ['transmettre son savoir.', 'tenir ses comptes.', 'inventer des recettes.'], 'Pas les équations, mais l’art d’expliquer.'),
            q('Quand des candidats renoncent après sa formation, il est…', ['satisfait.', 'vexé.', 'inquiet.'], 'un tiers renonce, et je considère que c’est une réussite'),
            q('Ce qu’il apprécie surtout aujourd’hui, c’est de…', ['voir le résultat concret de son travail.', 'gagner davantage.', 'travailler moins longtemps.'], 'je vois ce que j’ai fait de ma journée'),
          ]),
          hear(TWICE, `Chers collègues, chers étudiants, je voudrais commencer par une expérience que vous avez tous faite. Vous êtes dans un groupe, quelqu’un a besoin d’aide, et personne ne bouge. Pas par méchanceté : chacun attend que quelqu’un d’autre s’en charge. Les psychologues appellent cela l’effet du témoin, et ils l’étudient depuis les années soixante.
Pendant longtemps, la conclusion a semblé désespérante : plus il y a de témoins, moins on a de chances d’être secouru. Mais des travaux récents obligent à nuancer ce tableau. Une équipe internationale a analysé plus de deux cents scènes de rue filmées par des caméras de surveillance, dans trois pays. Résultat : dans neuf cas sur dix, au moins une personne intervient. Et contrairement à ce qu’on enseignait, plus il y a de monde, plus il est probable que quelqu’un fasse le premier geste.
Alors, qui se trompait ? Personne, à vrai dire. Les premières expériences étaient menées en laboratoire, avec des gens qui ne se connaissaient pas et qui se demandaient ce qu’on attendait d’eux. Dans la rue, les choses sont plus nettes : quand le danger est évident, on hésite beaucoup moins.
Que peut-on en tirer pour la vie de tous les jours ? D’abord, si vous avez besoin d’aide, ne criez pas « à l’aide » à la foule. Désignez une personne : vous, monsieur, avec le manteau vert, appelez les secours. La responsabilité, partagée entre trente personnes, ne pèse plus rien ; confiée à une seule, elle devient impossible à refuser.
Ensuite, sachez que le courage est contagieux. Dans la plupart des vidéos, dès qu’un premier passant s’avance, deux ou trois autres le suivent. Il ne s’agit donc pas d’être un héros, seulement d’être le premier. C’est la raison pour laquelle je plaide pour que ces gestes soient enseignés dès le collège, au même titre que les gestes de premiers secours. Je vous remercie, et je répondrai volontiers à vos questions.`, [
            q('« L’effet du témoin » désigne le fait que…', ['chacun compte sur les autres pour agir.', 'les témoins mentent souvent.', 'les gens sont méchants en groupe.'], 'chacun attend que quelqu’un d’autre s’en charge'),
            q('Les études récentes portent sur…', ['des vidéos de situations réelles.', 'des expériences en laboratoire.', 'des questionnaires.'], 'plus de deux cents scènes de rue filmées par des caméras de surveillance'),
            q('Elles montrent que, dans la rue, quand il y a beaucoup de monde…', ['on a plus de chances d’être aidé.', 'personne n’intervient.', 'les secours arrivent plus tard.'], 'plus il y a de monde, plus il est probable que quelqu’un fasse le premier geste'),
            q('Comment la conférencière explique-t-elle cette contradiction ?', ['Les conditions n’étaient pas les mêmes.', 'Les premiers chercheurs avaient triché.', 'Les gens sont devenus plus solidaires.'], 'Les premières expériences étaient menées en laboratoire'),
            q('Si on a besoin d’aide, il vaut mieux…', ['s’adresser à une personne précise.', 'crier très fort.', 'attendre qu’on vienne.'], 'Désignez une personne'),
            q('« Le courage est contagieux » veut dire que…', ['le premier geste en entraîne d’autres.', 'les héros sont nombreux.', 'il faut éviter la foule.'], 'dès qu’un premier passant s’avance, deux ou trois autres le suivent'),
            q('Elle souhaite que ces gestes soient…', ['appris à l’école.', 'récompensés.', 'réservés aux professionnels.'], 'je plaide pour que ces gestes soient enseignés dès le collège'),
          ]),
          hear(ONCE, `A: Premier document. À partir de janvier, les fabricants de téléphones et d’ordinateurs devront afficher une note de réparabilité plus détaillée, qui prendra en compte la durée des mises à jour. Les associations de consommateurs saluent un progrès, tout en regrettant que les vêtements ne soient pas concernés.
B: Deuxième document. Une étudiante de vingt-deux ans a retrouvé cette semaine le propriétaire d’une lettre d’amour datée de 1957, qu’elle avait découverte dans un livre acheté deux euros au marché. L’auteur, âgé de quatre-vingt-neuf ans, vit dans un village des Vosges. Il a tenu à préciser qu’il avait épousé la destinataire et que la lettre, jamais envoyée, était devenue inutile.
C: Troisième document. Vous écoutez Radio Littoral, il est midi. Les pêcheurs de Lorient ont levé ce matin le blocage du port, après une nuit de négociations. Ils ont obtenu une aide sur le prix du carburant pour six mois. Leur porte-parole parle d’une trêve, non d’une victoire, et prévient que le mouvement pourrait reprendre à l’automne.`, [
            q('La nouvelle note tiendra compte aussi…', ['de la durée des mises à jour.', 'du pays de fabrication.', 'du prix.'], 'qui prendra en compte la durée des mises à jour'),
            q('Les associations de consommateurs auraient voulu que la mesure…', ['s’applique aussi aux vêtements.', 'commence plus tard.', 'soit supprimée.'], 'tout en regrettant que les vêtements ne soient pas concernés'),
            q('L’étudiante a trouvé la lettre…', ['dans un livre d’occasion.', 'chez son grand-père.', 'dans la rue.'], 'découverte dans un livre acheté deux euros au marché'),
            q('La lettre était devenue inutile parce que l’auteur…', ['s’était marié avec la femme aimée.', 'avait changé d’avis.', 'avait perdu l’adresse.'], 'il avait épousé la destinataire'),
            q('À Lorient, les pêcheurs…', ['ont arrêté leur mouvement pour le moment.', 'ont commencé une grève.', 'refusent de négocier.'], 'ont levé ce matin le blocage du port'),
            q('Leur porte-parole se montre…', ['prudent.', 'triomphant.', 'résigné.'], 'parle d’une trêve, non d’une victoire'),
          ], { plays: 1 }),
        ],
      },
      reading: {
        minutes: 60,
        tasks: [
          read(READ, 'La sieste entre à l’usine', `Quinze heures, zone industrielle de Quimper. Dans une petite pièce aux murs bleu nuit, six fauteuils inclinés, une lumière douce, aucun bruit. Deux ouvriers y dorment ; un troisième, les yeux ouverts, écoute la mer dans un casque. Depuis dix-huit mois, les cent vingt salariés de cette conserverie ont droit à vingt minutes de sieste, payées, en plus de leur pause habituelle.

L’initiative ne vient pas d’un consultant à la mode, mais d’une infirmière. En étudiant les accidents du travail des cinq dernières années, Maëlle Kervella a remarqué que près de la moitié d’entre eux se produisaient entre quatorze et seize heures. « La direction voulait acheter des gants plus résistants. Je leur ai dit que ce n’étaient pas les mains qui étaient fatiguées. » Il lui a fallu un an et trois présentations chiffrées pour obtenir un essai dans un seul atelier.

Les résultats ont mis fin au débat. Dans l’atelier concerné, les accidents ont diminué de quarante pour cent en un semestre, et les erreurs d’étiquetage de moitié. La production, elle, n’a pas bougé, ce que le directeur financier considère comme un succès : on travaille vingt minutes de moins pour un résultat identique. Le dispositif a été étendu à toute l’usine.

Les principales résistances sont venues d’où on ne les attendait pas. Les syndicats, d’abord méfiants, craignaient qu’on n’en profite pour supprimer les vraies pauses. Surtout, beaucoup d’ouvriers refusaient tout simplement d’y aller. « J’ai commencé à travailler à seize ans, raconte Yvon, trente-neuf ans de maison. Dormir à l’usine, pour moi, c’était la honte. » Il y va désormais deux fois par semaine, mais n’en a parlé ni à sa femme ni à ses copains. Les cadres, en revanche, ne fréquentent guère la salle : la sieste reste, à leurs yeux, un aveu de faiblesse.

Ce contraste n’étonne pas Bruno Castel, historien du travail. Il rappelle que la sieste était courante dans les campagnes et sur les chantiers jusqu’à la fin du dix-neuvième siècle, avant que l’horloge de l’usine n’impose son rythme. « On ne découvre rien, on redécouvre. Mais ne soyons pas naïfs : autrefois, le paysan dormait parce qu’il en avait envie. Aujourd’hui, on dort parce que c’est rentable. »

La remarque fait sourire Maëlle Kervella, qui reçoit chaque mois des délégations d’autres entreprises. À toutes, elle pose la même question avant de commencer la visite : « À quelle heure vos salariés se blessent-ils ? » Rares sont celles qui connaissent la réponse.`, [
            q('Dans cette usine, la sieste…', ['s’ajoute à la pause normale.', 'remplace la pause normale.', 'n’est pas payée.'], 'en plus de leur pause habituelle'),
            q('Maëlle Kervella a eu cette idée après avoir…', ['analysé les horaires des accidents.', 'visité une autre entreprise.', 'reçu des plaintes d’ouvriers.'], 'près de la moitié d’entre eux se produisaient entre quatorze et seize heures'),
            q('« Ce n’étaient pas les mains qui étaient fatiguées » signifie que…', ['le problème venait du manque d’attention.', 'les gants étaient de bonne qualité.', 'les ouvriers se plaignaient trop.'], 'Je leur ai dit que ce n’étaient pas les mains qui étaient fatiguées.'),
            q('Pour convaincre la direction, il a fallu…', ['du temps et des chiffres.', 'une grève.', 'l’aide d’un consultant.'], 'Il lui a fallu un an et trois présentations chiffrées'),
            q('Depuis la mise en place de la sieste, la production…', ['est restée la même.', 'a augmenté.', 'a diminué.'], 'La production, elle, n’a pas bougé'),
            q('Au début, Yvon n’allait pas dans la salle parce qu’il…', ['trouvait cela honteux.', 'n’était pas fatigué.', 'craignait pour son salaire.'], 'Dormir à l’usine, pour moi, c’était la honte.'),
            q('Les cadres…', ['utilisent peu la salle de sieste.', 'ont été les premiers à dormir.', 'sont opposés à la sieste des ouvriers.'], 'ne fréquentent guère la salle'),
            q('L’historien fait remarquer que la sieste d’aujourd’hui…', ['sert d’abord les intérêts de l’entreprise.', 'est une invention récente.', 'est meilleure que celle d’autrefois.'], 'Aujourd’hui, on dort parce que c’est rentable.'),
            q('La question finale de l’infirmière souligne que les entreprises…', ['connaissent mal leurs propres problèmes.', 'cachent leurs accidents.', 'n’ont pas d’accidents.'], 'Rares sont celles qui connaissent la réponse.'),
          ]),
          read(READ, 'Pour en finir avec « sauver la langue »', `Chaque automne, avec la régularité des feuilles mortes, tombe une tribune sur la mort du français. Les coupables changent peu : les jeunes, l’anglais, les écrans. L’auteur, lui, s’exprime dans une langue parfaite, ce qui prouve au moins qu’il en reste un.

J’enseigne la linguistique depuis vingt ans, et je dois avouer que ces enterrements annuels m’amusent plus qu’ils ne m’inquiètent. En 1730, on se plaignait déjà que la jeunesse ne sache plus écrire. Au dix-neuvième siècle, on dénonçait le mot « wagon ». Une langue qui n’emprunte rien et ne change plus existe bel et bien : c’est le latin, et l’on sait comment il se porte.

Entendons-nous bien. Je ne prétends pas que tout se vaut, ni qu’il faille cesser d’enseigner l’orthographe. Un adolescent qui ne maîtrise que la langue de ses copains est enfermé, et c’est à l’école de lui ouvrir la porte. Mais on ne l’aidera pas en lui répétant que ce qu’il parle n’est pas du français. On l’aidera en lui montrant qu’il existe plusieurs français, et qu’il a droit à chacun d’eux.

D’ailleurs, les chiffres contredisent les prophètes. Jamais on n’a autant écrit. Mon grand-père, ouvrier, rédigeait peut-être trois lettres par an ; mes étudiants tapent des milliers de mots par semaine, qu’ils adaptent avec une finesse surprenante selon qu’ils s’adressent à leur mère, à leur professeur ou à un inconnu. Il y a des fautes, bien sûr. Il y en avait aussi dans les lettres des soldats de 1914, que nous lisons pourtant avec émotion.

Au fond, ceux qui veulent « sauver » la langue la traitent comme un monument : on en fait le tour, on photographie la façade, et l’on gronde les enfants qui jouent au ballon contre le mur. Je préfère y voir une maison habitée. On y déplace les meubles, on casse parfois un vase, on ouvre une fenêtre là où il n’y en avait pas. C’est ainsi qu’une maison reste debout. Les autres, on les visite le dimanche, de quatorze à dix-sept heures.`, [
            q('L’auteur parle des tribunes sur la mort du français avec…', ['ironie.', 'inquiétude.', 'admiration.'], 'ces enterrements annuels m’amusent plus qu’ils ne m’inquiètent'),
            q('Il cite l’année 1730 pour montrer que…', ['ces plaintes ne sont pas nouvelles.', 'le français était meilleur autrefois.', 'l’école n’existait pas encore.'], 'on se plaignait déjà que la jeunesse ne sache plus écrire'),
            q('L’exemple du latin sert à dire qu’une langue qui ne change pas…', ['est une langue morte.', 'est plus belle.', 'est plus facile à apprendre.'], 'c’est le latin, et l’on sait comment il se porte'),
            q('Selon lui, l’école doit…', ['apprendre aux élèves à passer d’un registre à l’autre.', 'renoncer à l’orthographe.', 'interdire le langage des jeunes.'], 'il existe plusieurs français, et qu’il a droit à chacun d’eux'),
            q('À propos de ses étudiants, il souligne qu’ils…', ['savent s’adapter à leur interlocuteur.', 'n’écrivent plus.', 'ne font pas de fautes.'], 'qu’ils adaptent avec une finesse surprenante'),
            q('Les lettres des soldats de 1914 montrent que…', ['des fautes n’empêchent pas un texte de toucher.', 'on écrivait mieux avant.', 'les soldats écrivaient peu.'], 'que nous lisons pourtant avec émotion'),
            q('Dans la dernière image, le « monument » représente une langue…', ['figée, qu’on n’a pas le droit de toucher.', 'vivante.', 'étrangère.'], 'l’on gronde les enfants qui jouent au ballon contre le mur'),
            q('La thèse de l’auteur est que…', ['une langue vit parce que ses locuteurs la transforment.', 'il faut protéger le français de l’anglais.', 'l’orthographe est inutile.'], 'C’est ainsi qu’une maison reste debout.'),
          ]),
          read(FORUM, 'Forum : faut-il noter les élèves ?', `Éric. Je suis père de trois enfants, et une note, au moins, je la comprends. « Compétence en cours d’acquisition », franchement, cela ne me dit rien. Si mon fils a sept sur vingt, je sais qu’il faut réagir.

Farida. Dans ma classe, j’ai supprimé les notes il y a quatre ans. Les bons élèves n’ont pas baissé, et les plus fragiles ont cessé d’avoir mal au ventre les jours de contrôle. Je ne reviendrais en arrière pour rien au monde.

Gaspard. Au collège, je travaillais uniquement pour la moyenne. Dès que le contrôle était passé, j’oubliais tout. La note ne mesure pas ce qu’on sait, elle mesure ce qu’on savait le mardi à dix heures.

Hortense. Le problème n’est pas la note, c’est ce qu’on en fait. Un huit accompagné de conseils précis fait progresser ; un quatorze sans un mot n’apprend rien à personne. Gardons-la, mais obligeons les professeurs à l’expliquer.`, [
            q('Qui veut conserver les notes à condition qu’elles soient commentées ?', ['Hortense', 'Éric', 'Farida', 'Gaspard'], 'Gardons-la, mais obligeons les professeurs à l’expliquer.'),
            q('Qui apprécie les notes parce qu’elles sont claires ?', ['Éric', 'Farida', 'Gaspard', 'Hortense'], 'une note, au moins, je la comprends'),
            q('Qui insiste sur l’effet des notes sur le stress ?', ['Farida', 'Éric', 'Gaspard', 'Hortense'], 'ont cessé d’avoir mal au ventre les jours de contrôle'),
            q('Qui pense que les notes ne reflètent pas des connaissances durables ?', ['Gaspard', 'Éric', 'Farida', 'Hortense'], 'La note ne mesure pas ce qu’on sait'),
          ]),
        ],
      },
      writing: {
        minutes: 60,
        tasks: [
          write('Un journal en ligne organise un débat : « Les réseaux sociaux devraient être interdits aux moins de seize ans. » Vous envoyez votre contribution. Vous prenez clairement position, vous argumentez et vous répondez à une objection. (250 mots minimum)', 250, ['Contribution to a debate in an online newspaper: should social media be banned for under-16s? Take a clear position, argue, and answer an objection. At least 250 words.', 'Głos w debacie internetowej gazety: czy zakazać mediów społecznościowych przed szesnastym rokiem życia? Zajmij jasne stanowisko, uzasadnij je i odpowiedz na zarzut. Co najmniej 250 słów.'], [
            ['A title and an opening that leads into the debate', 'Tytuł i wstęp wprowadzający w debatę'],
            ['A position that is clear and does not change on the way', 'Jasne stanowisko, które nie zmienia się po drodze'],
            ['At least three arguments with examples', 'Co najmniej trzy argumenty z przykładami'],
            ['You put an objection fairly and answer it', 'Uczciwie przedstawiony zarzut i odpowiedź na niego'],
            ['A conclusion that opens onto a proposal', 'Wniosek zawierający propozycję'],
          ], `Interdire n’est pas éduquer

Faut-il fermer les réseaux sociaux aux moins de seize ans ? L’idée séduit de nombreux parents, épuisés par des disputes quotidiennes. Enseignante, je partage leur inquiétude, mais je ne crois pas à la solution qu’on nous propose.

Commençons par une évidence : une telle interdiction serait impossible à faire respecter. Les adolescents contournent en quelques secondes les contrôles d’âge qui existent déjà. Pire, ceux qui passeraient outre n’oseraient plus demander de l’aide en cas de problème, puisqu’ils devraient d’abord avouer qu’ils ont désobéi.

Ensuite, on confond l’outil et l’usage. Certes, ces plateformes peuvent abriter le harcèlement et abîmer le sommeil. Mais elles permettent aussi à une jeune fille isolée à la campagne de trouver d’autres passionnés d’astronomie, ou à un garçon timide de publier ses premiers dessins.

Enfin, une interdiction donnerait bonne conscience aux véritables responsables. Tant que les entreprises gagneront de l’argent en retenant notre attention, le problème restera entier, à quinze ans comme à quarante.

On m’objectera que l’on interdit bien l’alcool aux mineurs. La comparaison est trompeuse : personne n’a besoin de boire pour devenir adulte, alors que chacun devra apprendre à vivre avec le numérique. Un permis de conduire me paraît être une meilleure image : on n’interdit pas la route, on apprend à s’y tenir.

Plutôt qu’un mur, construisons donc un chemin : des cours obligatoires dès le collège, des comptes limités qui s’ouvrent progressivement avec l’âge et, surtout, des amendes dissuasives pour les plateformes qui ne protègent pas leurs plus jeunes utilisateurs. Et si nous, les adultes, commencions par poser notre téléphone à table ?

Anna Nowak`),
        ],
      },
      speaking: {
        minutes: 20,
        tasks: [
          talk('Vous dégagerez le problème soulevé par le document. Vous présenterez votre opinion sur le sujet de manière claire et argumentée.', { prep: 30, seconds: 480 }, ['Bring out the question the text raises and defend your own opinion for eight to ten minutes.', 'Wydobądź problem z tekstu i przez osiem–dziesięć minut broń swojego zdania.'], PRESENT, `Cet article nous apprend que Venise fait désormais payer cinq euros aux touristes qui viennent pour la journée. Derrière cette mesure, il y a une question plus générale : peut-on limiter le tourisme sans le réserver aux riches ? Dans un premier temps, je rappellerai pourquoi il est nécessaire d’agir ; ensuite, j’expliquerai pourquoi une taxe me semble une fausse bonne idée ; enfin, je proposerai d’autres pistes.

Il est indéniable que certaines villes souffrent. Je viens de Cracovie, et je l’ai vu de mes propres yeux : dans la vieille ville, les boulangeries ont été remplacées par des boutiques de souvenirs, et mes amis ont dû déménager parce que leur immeuble était loué à la semaine. Une ville sans habitants n’est plus une ville, c’est un décor.

Pour autant, faire payer l’entrée me gêne. D’une part, cinq euros n’arrêtent personne : l’article dit d’ailleurs que le nombre de visiteurs n’a presque pas baissé. D’autre part, si l’on augmentait le prix pour que la mesure soit efficace, on dirait en substance aux familles modestes que la beauté n’est pas pour elles. Or une ville appartient à tout le monde.

Certains répondront qu’on paie bien pour entrer dans un musée. C’est juste, mais dans un musée, l’argent sert à entretenir les tableaux. À Venise, personne ne sait très bien à quoi il est destiné.

Que faire, alors ? À mon sens, il faudrait agir à la source : limiter les locations de courte durée, interdire les grands bateaux de croisière et inciter les gens à venir hors saison, par exemple avec des billets de train moins chers en novembre.

En conclusion, je suis favorable à une limite, mais pas à un péage. On ne protège pas une ville en vendant des tickets ; on la protège en permettant aux gens d’y vivre.`, [
            { title: 'Venise fait payer ses visiteurs d’un jour', text: `Cinq euros pour se promener à Venise : depuis 2024, les touristes qui ne dorment pas sur place doivent acheter un billet certains jours de l’année. La ville, qui compte moins de cinquante mille habitants dans son centre, reçoit jusqu’à cent mille visiteurs par jour. L’objectif était de décourager les visites éclair. Le bilan est mitigé : la taxe a rapporté plus de deux millions d’euros, mais le nombre de visiteurs n’a presque pas baissé. D’autres villes européennes songent pourtant à l’imiter.` },
          ]),
          roleplay('Débat : l’examinateur réagit à votre exposé. Vous défendez votre point de vue.', ['Debate: the examiner challenges what you said. Defend your view.', 'Dyskusja: egzaminator podważa twoje tezy. Broń swojego stanowiska.'], ['Vous refusez le péage, mais vous voulez interdire les locations. N’est-ce pas une autre façon de limiter la liberté ?', 'Beaucoup d’habitants vivent du tourisme. Que leur dites-vous ?', 'Vous-même, vous voyagez sans doute. N’êtes-vous pas un peu hypocrite ?', 'Finalement, ne faudrait-il pas tout simplement voyager moins ?'], DEBATE, `C’est une limite, je le reconnais, mais elle ne frappe pas les mêmes personnes. Elle concerne ceux qui possèdent plusieurs appartements, pas la famille qui veut voir la mer une fois dans sa vie.

Je leur dirais que je ne souhaite pas supprimer le tourisme, mais l’étaler. Un restaurateur préfère sans doute des clients toute l’année à une foule en août et des tables vides en février.

Vous n’avez pas tout à fait tort ! J’ai moi-même loué un appartement de ce genre à Lisbonne. C’est justement en discutant avec la voisine que j’ai compris ce que cela changeait pour elle. Depuis, je choisis de petits hôtels.

Moins souvent et plus longtemps, oui, je le crois. Trois semaines quelque part valent mieux que six week-ends en avion. Mais je me méfierais d’un discours qui culpabilise les gens : c’est en voyageant qu’on apprend à respecter les autres.`),
        ],
      },
    },
  },
];
