// French practice exams, C1: two papers, in the format of the DALF.
import { q, hear, read, write, talk, roleplay } from '../exam-kit.js';

const TWICE = ['A long recording. Read the questions, take notes, and listen twice.', 'Długie nagranie. Przeczytaj pytania, notuj i posłuchaj dwa razy.'];
const ONCE = ['Two short radio pieces, played once.', 'Dwa krótkie fragmenty radiowe, tylko raz.'];
const READ = ['Read the text, then answer. Mind what is only implied.', 'Przeczytaj tekst, a potem odpowiedz. Uważaj na to, co tylko zasugerowane.'];

const SYNTHESIS = [
  ['Two or three ideas around which both documents are set against each other', 'Dwie–trzy myśli, wokół których zestawione są oba dokumenty'],
  ['Everything important is there, and nothing the documents don’t say', 'Jest wszystko, co ważne, i nic, czego nie ma w dokumentach'],
  ['No opinion of your own', 'Brak własnej opinii'],
  ['Your own words: no sentence copied', 'Własne słowa: żadnego przepisanego zdania'],
  ['Between 200 and 240 words, with a title and an introduction', 'Od 200 do 240 słów, z tytułem i wstępem'],
];
const ESSAY = [
  ['The form asked for (article, letter, contribution) and the right register', 'Właściwa forma (artykuł, list, głos w dyskusji) i styl'],
  ['A question of your own drawn from the subject, and a plan', 'Własne postawienie problemu i plan'],
  ['Arguments that go beyond the documents, with precise examples', 'Argumenty wykraczające poza dokumenty, z konkretnymi przykładami'],
  ['The other side is taken seriously, not only mentioned', 'Druga strona potraktowana poważnie, a nie tylko wspomniana'],
  ['A conclusion that says something new', 'Wniosek, który wnosi coś nowego'],
];
const TALK = [
  ['A question that brings the documents together, and a plan announced', 'Problem łączący dokumenty i zapowiedziany plan'],
  ['The documents are used as material, not retold', 'Dokumenty są materiałem, a nie treścią do streszczenia'],
  ['Arguments and examples of your own', 'Własne argumenty i przykłady'],
  ['Clear transitions between the parts', 'Wyraźne przejścia między częściami'],
  ['A conclusion that answers the question', 'Wniosek, który odpowiada na postawione pytanie'],
];
const DISCUSSION = [
  ['You took up the exact point each time', 'Odpowiedzi trafiają w sedno zarzutu'],
  ['You qualified or developed your thought instead of repeating it', 'Myśl jest niuansowana lub rozwijana, a nie powtarzana'],
  ['You reacted naturally, without searching for words', 'Reakcje są naturalne, bez szukania słów'],
];

export const C1 = [
  {
    id: 'fr-c1-1',
    level: 'C1',
    parts: {
      listening: {
        minutes: 40,
        tasks: [
          hear(TWICE, `A: Bonsoir et bienvenue dans « Questions de mémoire ». Je reçois ce soir Irène Castaing, historienne, qui a consacré dix ans de recherches à un sujet à première vue bien modeste : les listes de courses. Irène Castaing, avouez que l’on a dû vous regarder avec un certain étonnement.
B: C’est peu dire ! Lorsque j’ai déposé mon projet, un membre du jury m’a demandé, très aimablement, si je comptais ensuite m’attaquer aux tickets de métro. J’ai répondu que oui, et je le pensais. Voyez-vous, l’histoire a longtemps été écrite à partir de documents que leurs auteurs destinaient à la postérité : des lois, des lettres, des mémoires. Autrement dit, des textes où l’on pose. Une liste de courses, personne ne l’écrit pour être lu. C’est ce qui en fait, à mes yeux, un témoin irremplaçable.
A: Encore faut-il en trouver…
B: C’est toute la difficulté. Ces papiers sont faits pour être jetés. Ceux qui nous sont parvenus ont survécu par accident : ils servaient de marque-page, ils calaient une fenêtre, ils étaient restés au fond d’une poche de manteau vendu aux enchères. J’en ai réuni un peu plus de quatre mille, de 1880 à nos jours. Il va de soi que cet échantillon n’a rien de représentatif, et je m’en explique longuement dans mon premier chapitre. Une liste conservée dans un roman nous renseigne d’abord sur les gens qui lisaient des romans.
A: Qu’est-ce qu’on y découvre, alors, que l’on ne savait pas ?
B: Beaucoup de petites choses, et deux ou trois grandes. Prenez la guerre. On sait, grâce aux archives officielles, quelles étaient les rations. Mais dans les listes de 1942, je lis « du beurre, si possible », « du savon, demander à Lucienne ». Ce « si possible », ce « demander à », c’est tout un monde d’arrangements, de dépendances, de services rendus, dont les textes administratifs ne soufflent mot. À l’inverse, dans les années soixante, les listes s’allongent, les marques apparaissent, et un mot se répand que je n’avais presque jamais rencontré auparavant : « essayer ». Essayer le nouveau dessert, essayer telle lessive. On n’achète plus seulement ce dont on a besoin ; on achète pour voir.
A: Vous consacrez aussi un chapitre, très commenté, à la question de savoir qui écrit ces listes.
B: Oui, et c’est celui qui m’a valu le plus de courrier. Jusqu’en 1970, neuf listes sur dix sont de la main d’une femme. Jusque-là, rien de surprenant. Ce qui m’a frappée, c’est ce qui se passe ensuite. À partir des années quatre-vingt, on voit de plus en plus d’hommes faire les courses, mais la liste, elle, reste écrite par leur épouse, avec des précisions parfois savoureuses : « des tomates, mûres mais pas trop, tu les touches ». Autrement dit, la tâche se partage ; le souci, beaucoup moins. On a donné un nom à ce phénomène, la charge mentale, bien après que ces petits papiers l’avaient consigné.
A: Certains de vos collègues vous reprochent d’avoir la nostalgie de l’objet, du papier…
B: Je l’ai lu, en effet, et cela m’a un peu agacée. Je ne regrette rien. Je constate simplement que nous sommes en train de perdre une source. Nos listes sont désormais dans nos téléphones, et elles s’effacent à mesure que nous cochons. Ou plutôt, elles ne s’effacent pas pour tout le monde : les entreprises qui gèrent ces applications, elles, conservent tout. Jamais nos achats n’ont été aussi bien documentés, et jamais les historiens n’y ont eu aussi peu accès. Il y a là une situation inédite, sur laquelle, me semble-t-il, le législateur devrait se pencher.
A: Vous proposez d’ailleurs une solution, qui a fait sourire.
B: J’ai proposé que chaque bibliothèque municipale installe à son entrée une boîte où l’on puisse déposer sa liste, anonymement, en sortant du marché. On a parlé de poubelle culturelle, l’expression n’est pas de moi. Eh bien, trente-sept villes l’ont fait. À Roubaix, on recueille près de cinquante listes par semaine. Il m’arrive d’y aller, d’en prendre une poignée et de m’asseoir. La semaine dernière, j’en ai lu une qui disait seulement : « Pain. Lait. Rappeler Papa. » Je défie n’importe quel ministre d’écrire quelque chose d’aussi juste sur notre époque.
A: Une dernière question, Irène Castaing. Et la vôtre, de liste, qu’en faites-vous ?
B: Je n’en écris pas. J’oublie tout, et je reviens trois fois. Les historiens sont les pires témoins d’eux-mêmes.`, [
            q('La question du jury sur les tickets de métro était…', ['ironique.', 'admirative.', 'purement technique.'], 'si je comptais ensuite m’attaquer aux tickets de métro'),
            q('Pour l’historienne, l’intérêt des listes de courses vient de ce qu’elles…', ['n’ont pas été écrites pour être lues par d’autres.', 'sont faciles à trouver.', 'contiennent des chiffres précis.'], 'personne ne l’écrit pour être lu'),
            q('À propos de son échantillon, elle reconnaît qu’il…', ['ne reflète pas l’ensemble de la population.', 'est trop petit pour être publié.', 'est entièrement représentatif.'], 'cet échantillon n’a rien de représentatif'),
            q('Les expressions « si possible » et « demander à Lucienne » révèlent…', ['des échanges de services que l’administration ignorait.', 'le manque d’organisation des familles.', 'le montant exact des rations.'], 'dont les textes administratifs ne soufflent mot'),
            q('L’apparition du mot « essayer » dans les années soixante montre…', ['le passage de la nécessité au désir.', 'la baisse de la qualité des produits.', 'une plus grande pauvreté.'], 'On n’achète plus seulement ce dont on a besoin ; on achète pour voir.'),
            q('Depuis les années quatre-vingt, selon ses recherches…', ['les hommes achètent, mais les femmes continuent de prévoir.', 'les hommes écrivent la plupart des listes.', 'les couples n’écrivent plus de listes.'], 'la tâche se partage ; le souci, beaucoup moins'),
            q('Que répond-elle à ceux qui la disent nostalgique ?', ['Elle ne regrette pas le papier, elle signale la perte d’une source.', 'Elle admet qu’ils ont raison.', 'Elle leur reproche de ne pas l’avoir lue.'], 'Je constate simplement que nous sommes en train de perdre une source.'),
            q('Le paradoxe qu’elle relève à propos du numérique est que nos achats sont…', ['très bien enregistrés, mais inaccessibles aux chercheurs.', 'effacés pour toujours.', 'trop nombreux pour être étudiés.'], 'Jamais nos achats n’ont été aussi bien documentés, et jamais les historiens n’y ont eu aussi peu accès.'),
            q('Les boîtes installées dans les bibliothèques…', ['ont été moquées, mais ont trouvé leur public.', 'n’ont eu aucun succès.', 'ont été imposées par la loi.'], 'On a parlé de poubelle culturelle'),
            q('La liste « Pain. Lait. Rappeler Papa. » la touche parce qu’elle…', ['dit beaucoup en très peu de mots.', 'est très ancienne.', 'a été écrite par un ministre.'], 'Je défie n’importe quel ministre d’écrire quelque chose d’aussi juste sur notre époque.'),
          ]),
          hear(ONCE, `A: La Cour des comptes s’inquiète, dans un rapport rendu public ce matin, de l’état des ponts français. Près d’un sur dix présenterait des défauts sérieux, et les petites communes, propriétaires de la moitié d’entre eux, n’auraient bien souvent ni les moyens de les réparer, ni même la liste de ceux dont elles ont la charge. Le ministère annonce une enveloppe de quarante millions d’euros, que les maires jugent, au mieux, symbolique.
B: Et puis, cette curiosité pour finir. Des chercheurs de Toulouse ont mis en évidence que les bourdons joueraient. Placés dans un espace où se trouvaient de petites billes de bois, les insectes les ont fait rouler à de nombreuses reprises, sans récompense aucune, les plus jeunes se montrant les plus assidus. De là à parler de plaisir, il y a un pas que les auteurs se gardent de franchir ; ils invitent en revanche à reconsidérer sérieusement la façon dont nous traitons les insectes.`, [
            q('D’après le rapport, beaucoup de petites communes…', ['ne savent pas exactement quels ponts leur appartiennent.', 'ont déjà réparé leurs ponts.', 'refusent l’aide de l’État.'], 'ni même la liste de ceux dont elles ont la charge'),
            q('Les maires considèrent la somme annoncée comme…', ['très insuffisante.', 'généreuse.', 'inutile, car il n’y a pas de danger.'], 'que les maires jugent, au mieux, symbolique'),
            q('L’emploi du conditionnel « présenterait » indique que l’information…', ['est rapportée, sans être garantie.', 'est fausse.', 'concerne l’avenir.'], 'Près d’un sur dix présenterait des défauts sérieux'),
            q('Dans l’expérience, les bourdons faisaient rouler les billes…', ['sans rien recevoir en échange.', 'pour obtenir du sucre.', 'pour se défendre.'], 'sans récompense aucune'),
            q('Sur la question du plaisir, les chercheurs…', ['restent prudents.', 'sont catégoriques.', 'se contredisent.'], 'il y a un pas que les auteurs se gardent de franchir'),
          ], { plays: 1 }),
        ],
      },
      reading: {
        minutes: 36,
        tasks: [
          read(READ, 'Le musée des choses ordinaires', `On entre par la cuisine. C’est la première surprise, et elle est voulue : Paul Berthelot, qui a ouvert ce musée il y a six ans dans la maison de sa grand-mère, à la sortie d’un bourg de la Creuse, n’a pas jugé utile d’aménager un accueil. Il vous fait asseoir devant une toile cirée, vous sert un café dans un verre et vous demande d’où vous venez. Ce n’est qu’au bout d’un quart d’heure que l’on comprend que la visite a commencé.

Ici, ni chef-d’œuvre, ni vitrine, ni gardien. Onze pièces, quatre mille objets, et pas une étiquette. Un moulin à café, une paire de sabots d’enfant, un calendrier des Postes de 1974 ouvert au mois de juin, et, accroché derrière une porte, un tablier dont la poche est usée à droite. « Elle était gauchère », dit simplement Paul Berthelot, et il attend. On regarde de nouveau. On imagine la main. L’objet le plus banal du monde vient de se mettre à parler.

La méthode déconcerte les professionnels. Une conservatrice venue de Paris lui a gentiment expliqué, l’an dernier, qu’un objet sans date, sans provenance et sans numéro d’inventaire n’avait, scientifiquement, aucune valeur. Il en a convenu. Il lui a ensuite tendu une boîte à boutons et l’a laissée seule. Quand il est revenu, une demi-heure plus tard, elle avait trié les boutons par couleur, comme elle le faisait, enfant, chez une tante dont elle n’avait pas prononcé le nom depuis trente ans. Elle est repartie sans rédiger de rapport. L’anecdote est peut-être un peu trop belle ; elle a du moins le mérite de résumer le projet.

Car ce qui se joue dans cette maison n’est pas l’amour du passé, que Paul Berthelot, ancien chauffeur routier, tient en piètre estime. « Les gens qui me disent que c’était mieux avant, je leur montre le lavoir et je leur propose d’y passer l’hiver. » Il refuse d’ailleurs la plupart des dons. Les belles armoires, les cuivres astiqués, tout ce que les familles croient digne d’un musée, il le renvoie avec courtoisie. Il demande plutôt ce que l’on s’apprêtait à jeter. Une dame, vexée, lui a envoyé par défi le contenu d’un tiroir : ficelles, bougies entamées, clés dont nul ne savait plus ce qu’elles ouvraient. Le tiroir occupe à présent le centre du salon. C’est devant lui que les visiteurs s’attardent le plus.

Il y aurait beaucoup à dire sur cet engouement. Douze mille entrées l’été dernier, dans un canton qui compte à peine quatre mille âmes : le succès a fini par alerter les autorités, d’abord indifférentes, puis soudain fort affectueuses. Le département propose de financer une extension, un parking, une boutique, un parcours sonore. On parle d’un label. Le maire, qui avait qualifié l’entreprise de « débarras » dans le bulletin municipal, coupe désormais des rubans et pose sur les photos.

Paul Berthelot écoute, remercie, et ne signe pas. Ses amis s’impatientent : le toit fuit, il a soixante-sept ans, et l’on ne vit pas de cafés offerts. Il n’est pas insensible à l’argument. Mais il a remarqué une chose, dit-il, en observant ses visiteurs. Dans les grands musées, ils lisent d’abord l’étiquette, ils jettent ensuite un coup d’œil à l’objet, comme pour vérifier que l’étiquette n’a pas menti. Chez lui, privés de tout renseignement, ils commencent par être perdus. Puis ils se mettent à raconter. « Le jour où j’expliquerai tout, ils se tairont. »

On peut trouver la formule commode, et soupçonner chez cet homme, sous la modestie, un sens assez aigu de la mise en scène. Rien n’est moins naturel, au fond, que ce naturel-là : la toile cirée a été choisie, et le café n’arrive jamais par hasard. Il ne s’en cache guère quand on le lui fait observer. « Bien sûr que je triche. Ma grand-mère aussi, quand elle disait qu’elle avait fait un gâteau comme ça, en passant. »

Au moment de partir, il vous tend un cahier d’écolier. Ce n’est pas un livre d’or : il ne veut pas savoir si vous avez aimé. Sur la première page, une seule consigne, tracée au feutre : « Écrivez ce que vous avez chez vous et que vous n’oseriez montrer à personne. » Il en est au trente-deuxième cahier. Il les range dans l’armoire de la chambre du fond, la seule pièce fermée à clé. C’est là, assure-t-il, que se trouve la véritable collection.`, [
            q('Dans ce musée, la visite commence…', ['sans que le visiteur s’en rende compte.', 'par une explication détaillée.', 'par l’achat d’un billet.'], 'l’on comprend que la visite a commencé'),
            q('Le détail de la poche usée montre que…', ['un objet ordinaire peut révéler une vie.', 'les objets sont en mauvais état.', 'le propriétaire manque de moyens.'], 'L’objet le plus banal du monde vient de se mettre à parler.'),
            q('La conservatrice « est repartie sans rédiger de rapport » : on peut en déduire qu’elle…', ['a été touchée au point de renoncer à son jugement.', 'a trouvé la visite sans intérêt.', 'a été mal accueillie.'], 'Elle est repartie sans rédiger de rapport.'),
            q('Que pense le journaliste de cette anecdote ?', ['Il doute un peu de son exactitude, mais la trouve éclairante.', 'Il l’a vérifiée.', 'Il la juge mensongère et inutile.'], 'L’anecdote est peut-être un peu trop belle'),
            q('Envers le passé, Paul Berthelot se montre…', ['sans illusion.', 'nostalgique.', 'indifférent.'], 'je leur montre le lavoir et je leur propose d’y passer l’hiver'),
            q('Il refuse les beaux meubles parce qu’il s’intéresse…', ['à ce que les gens jugent sans valeur.', 'aux objets plus anciens.', 'aux objets qu’il peut revendre.'], 'Il demande plutôt ce que l’on s’apprêtait à jeter.'),
            q('L’expression « soudain fort affectueuses », à propos des autorités, est…', ['ironique.', 'élogieuse.', 'neutre.'], 'd’abord indifférentes, puis soudain fort affectueuses'),
            q('Paul Berthelot hésite à accepter l’aide proposée parce qu’il craint…', ['que les explications fassent taire les visiteurs.', 'de devoir payer des impôts.', 'que le maire prenne sa place.'], 'Le jour où j’expliquerai tout, ils se tairont.'),
            q('Selon lui, dans les grands musées, les visiteurs…', ['regardent l’étiquette plus que l’objet.', 'parlent trop fort.', 'sont mieux informés, donc plus heureux.'], 'ils lisent d’abord l’étiquette'),
            q('Le journaliste laisse entendre que la simplicité du lieu est…', ['soigneusement calculée.', 'le fruit du hasard.', 'une marque de négligence.'], 'Rien n’est moins naturel, au fond, que ce naturel-là'),
            q('Que répond Paul Berthelot à cette remarque ?', ['Il la reconnaît avec humour.', 'Il se met en colère.', 'Il change de sujet.'], 'Bien sûr que je triche.'),
            q('La « véritable collection », ce sont…', ['les confidences écrites par les visiteurs.', 'les armoires refusées.', 'les objets du tiroir.'], 'C’est là, assure-t-il, que se trouve la véritable collection.'),
          ]),
        ],
      },
      writing: {
        minutes: 150,
        tasks: [
          write('Vous ferez une synthèse des documents proposés, en 220 mots environ (de 200 à 240 mots). Vous dégagerez les idées et les informations essentielles, vous les regrouperez et les classerez en fonction du thème commun, et vous les présenterez avec vos propres mots, sous forme d’un nouveau texte suivi et cohérent.', 200, ['Synthesis of the two documents in about 220 words: regroup their ideas around the common theme, in your own words, without giving your opinion.', 'Synteza dwóch dokumentów na około 220 słów: uporządkuj ich myśli wokół wspólnego tematu, własnymi słowami, bez własnej opinii.'], SYNTHESIS, `Réparer plutôt que jeter : une évidence ?

Alors que les pouvoirs publics encouragent les consommateurs à faire réparer leurs appareils, deux textes s’interrogent sur l’avenir de cette pratique. Tous deux constatent un net regain d’intérêt, mais ils n’en tirent pas les mêmes conclusions.

Le premier document insiste sur les bienfaits de la réparation. Au-delà de l’économie réalisée et des déchets évités, elle créerait des emplois impossibles à délocaliser et redonnerait aux usagers la maîtrise des objets qui les entourent. Les ateliers associatifs, dont le nombre a triplé en cinq ans, seraient en outre des lieux de rencontre entre générations.

Le second auteur, sans contester ces vertus, en souligne les limites. Dans les faits, moins d’une panne sur cinq donne lieu à une réparation : les pièces manquent, les délais découragent, et le prix d’un appareil neuf rend souvent l’opération absurde. Il voit surtout un danger dans la tendance à faire reposer l’effort sur le seul consommateur, alors que la durée de vie d’un produit se décide dès sa conception.

Les deux textes se rejoignent néanmoins sur un point : la bonne volonté individuelle ne suffira pas. L’un réclame une formation plus large aux métiers de la réparation, l’autre des obligations strictes pour les fabricants, notamment l’accès garanti aux pièces détachées. Réparer apparaît ainsi moins comme un geste privé que comme un choix de société.`, [
            { title: 'Document 1 : Le retour des mains habiles', text: `On les croyait disparus avec les cordonniers et les rémouleurs. Les réparateurs reviennent, et avec eux une foule de curieux. En cinq ans, le nombre d’ateliers associatifs où l’on apprend à remettre en état une lampe ou un aspirateur a été multiplié par trois. On y vient d’abord pour économiser, on y reste pour autre chose. « Quand j’ai ouvert ma machine à laver pour la première fois, j’ai eu l’impression de rentrer enfin chez moi », raconte une habituée de Tours.

Car réparer, c’est cesser d’être locataire de ses propres objets. C’est aussi un gisement d’emplois : contrairement à la fabrication, l’intervention sur une chaudière ne s’exporte pas à l’autre bout du monde. Les professionnels du secteur estiment qu’ils pourraient embaucher vingt mille personnes demain, si elles étaient formées. Or les lycées qui enseignent ces métiers se comptent sur les doigts d’une main.

Reste le plus difficile à chiffrer. Dans ces ateliers, un retraité montre à un étudiant comment tenir un fer à souder, et l’étudiant lui explique son téléphone. Personne n’a encore trouvé de pièce de rechange pour cela.` },
            { title: 'Document 2 : La réparation, ce beau mensonge', text: `Tout le monde aime la réparation, et presque personne ne répare. Les enquêtes sont cruelles : neuf Français sur dix s’y disent favorables, mais moins d’une panne sur cinq est effectivement réparée. Hypocrisie ? Pas vraiment. Essayez donc. La pièce n’est plus fabriquée, le réparateur vous donne rendez-vous dans trois semaines, et le devis s’élève à cent dix euros pour un four qui en vaut cent quarante neuf. À ce prix-là, la vertu est un luxe.

Je ne nie pas les mérites des ateliers de quartier, où j’ai moi-même sauvé un grille-pain. Mais je m’agace de l’usage que l’on en fait. En célébrant le consommateur qui bricole le samedi, on oublie commodément l’ingénieur qui, le lundi, a collé la batterie au lieu de la visser. La durée de vie d’un objet ne se joue pas dans nos cuisines ; elle se décide dans un bureau d’études.

Qu’on oblige les fabricants à fournir des pièces pendant quinze ans, à publier leurs plans, à afficher une durée de vie minimale, et l’on verra les réparateurs revenir tout seuls. En attendant, demander aux particuliers de réparer ce qui a été conçu pour ne pas l’être, c’est leur confier une cuillère pour vider la mer.` },
          ]),
          write('À la suite de votre lecture, vous écrivez un article pour une revue destinée au grand public : dans quelle mesure nos gestes individuels peuvent-ils changer la société ? Vous présenterez un point de vue argumenté, en vous appuyant sur des exemples précis. (250 mots minimum)', 250, ['Article for a general magazine: how far can what each of us does change society? An argued point of view with precise examples. At least 250 words.', 'Artykuł do popularnego czasopisma: na ile gesty jednostek mogą zmienić społeczeństwo? Uzasadnione stanowisko z konkretnymi przykładami. Co najmniej 250 słów.'], ESSAY, `La goutte d’eau et le robinet

Je trie mes déchets, je répare mes chaussures et je me déplace à vélo. À en croire un calcul qui circule, si chacun faisait de même, nous n’aurions accompli qu’un quart du chemin. Faut-il en conclure que mes efforts sont vains ? Je voudrais plaider ici pour une réponse moins confortable que le oui et que le non.

Reconnaissons d’abord ce que l’appel aux « petits gestes » a de suspect. Il est frappant que la notion d’empreinte carbone individuelle ait été popularisée par une compagnie pétrolière. Tant que nous comptons nos sacs en plastique, nous ne regardons pas les usines qui les fabriquent. Culpabiliser les individus est une excellente manière de dispenser les institutions d’agir.

Il serait pourtant absurde d’en déduire que nos choix ne pèsent rien. L’histoire récente montre plutôt qu’ils agissent là où on ne les attend pas. Quand quelques parents ont commencé, dans mon quartier, à accompagner les enfants à l’école à pied, leur effet sur la pollution était négligeable. Mais ils sont devenus visibles, puis nombreux, puis gênants. Deux ans plus tard, la mairie fermait la rue aux voitures. Le geste n’avait pas changé l’air ; il avait changé le rapport de force.

C’est là, me semble-t-il, le véritable critère. Un acte privé qui reste privé soulage notre conscience, et guère davantage. Le même acte, partagé, discuté, revendiqué, devient une question posée à tous, à laquelle un élu finira par devoir répondre.

Ne demandons donc pas aux gestes individuels de remplacer les lois : ils n’y parviendront jamais. Demandons-leur de les rendre inévitables. La goutte d’eau ne remplit pas la mer, c’est entendu ; mais il arrive qu’elle fasse regarder du côté du robinet.

Anna Nowak`),
        ],
      },
      speaking: {
        minutes: 30,
        tasks: [
          talk('À partir des documents proposés, vous préparerez un exposé sur le thème indiqué, et vous le présenterez au jury. Thème : faut-il protéger les langues régionales ?', { prep: 60, seconds: 480 }, ['From the two documents, prepare a talk of eight to ten minutes: should regional languages be protected? Don’t summarise the documents.', 'Na podstawie dwóch dokumentów przygotuj wystąpienie na osiem–dziesięć minut: czy chronić języki regionalne? Nie streszczaj dokumentów.'], TALK, `Mesdames, messieurs, une langue disparaît, dit-on, toutes les deux semaines. En France même, le breton a perdu en un siècle les neuf dixièmes de ses locuteurs. Faut-il se battre contre ce mouvement, ou l’accepter comme on accepte que les métiers changent ? Je me demanderai d’abord ce que l’on perd quand une langue s’éteint ; j’examinerai ensuite les objections, qui sont sérieuses ; je chercherai enfin à quelles conditions une protection peut être autre chose qu’un embaumement.

Ce que l’on perd, à mon avis, ce n’est pas un simple code. Le premier document rappelle que certains mots bretons désignent des états de la mer que le français doit décrire par une phrase entière. Je suis polonaise, et j’ai fait la même expérience avec le cachoube, que parlait mon arrière-grand-mère : ma mère le comprenait, moi, je n’en connais que trois chansons. Avec chaque génération, c’est une manière de plaisanter, de consoler, de se situer dans un paysage qui s’efface.

Cela étant, on ne peut balayer d’un revers de main les réserves exprimées dans le second document. L’argent public est limité, et l’on peut comprendre qu’un maire préfère ouvrir une classe de soutien plutôt qu’une classe bilingue de six élèves. Surtout, l’histoire nous a appris que la défense d’une langue peut servir de prétexte à l’exclusion de ceux qui ne la parlent pas.

Comment sortir de cette opposition ? En distinguant, me semble-t-il, le droit et le devoir. Imposer une langue régionale serait refaire, en sens inverse, l’erreur de l’école d’autrefois, qui punissait les enfants surpris à parler patois. Offrir la possibilité de l’apprendre est tout autre chose. Une langue ne vit pas dans les panneaux de signalisation bilingues ; elle vit dans les cours de récréation, dans les séries, dans les disputes. Ce sont donc des usages qu’il faut soutenir, et non des symboles.

Je conclurai ainsi. Protéger une langue comme on protège une ruine, en l’entourant de barrières, ne sert à rien. Mais donner à ceux qui le souhaitent les moyens de la transmettre, cela me paraît être une exigence démocratique, et non un luxe. On ne demande pas à une langue d’être utile ; on lui demande d’être parlée.`, [
            { title: 'Document 1', text: `Le breton comptait plus d’un million de locuteurs en 1950. Ils ne sont plus qu’une centaine de milliers, dont l’âge moyen dépasse soixante ans. Pour la linguiste Nolwenn Guern, il ne s’agit pas de folklore : « Ma grand-mère avait sept mots pour dire l’état de la mer. En français, il me faut une phrase, et j’en oublie la moitié. Une langue, c’est une façon de regarder que l’on ne retrouvera pas. » Les écoles bilingues, qui accueillent aujourd’hui vingt mille élèves, ralentissent le déclin sans parvenir à l’inverser.` },
            { title: 'Document 2', text: `Faut-il vraiment dépenser des millions pour enseigner à des enfants une langue que leurs parents ne parlent plus ? La question fâche, elle mérite pourtant d’être posée. Les langues ont toujours évolué, fusionné, disparu, et le français lui-même est né de la mort du latin. À l’heure où un élève sur cinq entre au collège sans maîtriser la lecture, les priorités devraient être claires. Quant à l’argument de l’identité, il n’est pas sans danger : à force de définir une région par sa langue, on finit par trier ses habitants.` },
          ]),
          roleplay('Entretien avec le jury à partir de votre exposé.', ['Discussion with the examiners about your talk.', 'Dyskusja z komisją na temat twojego wystąpienia.'], ['Vous dites qu’on ne demande pas à une langue d’être utile. N’est-ce pas un point de vue de privilégiée, qui parle déjà trois langues ?', 'Une langue enseignée à l’école mais que personne ne parle à la maison est-elle encore vivante ?', 'Vous avez évoqué le risque d’exclusion. Où placez-vous la limite ?', 'Les outils de traduction automatique ne vont-ils pas rendre ce débat inutile ?'], DISCUSSION, `L’objection est juste, et elle me gêne un peu, je dois dire. Il est plus facile de défendre la diversité quand on n’a pas à se soucier du lendemain. J’ajouterais simplement que ceux à qui l’on a retiré leur langue étaient rarement des privilégiés : c’étaient des paysans, des ouvriers, à qui l’on a fait comprendre que leur parole ne valait rien.

Je serais tentée de dire qu’elle est en convalescence. L’hébreu, qui n’était plus la langue maternelle de personne, est redevenu une langue de tous les jours. C’est un cas exceptionnel, j’en conviens, mais il montre que l’école peut rallumer quelque chose, pourvu que la société prenne le relais.

Là où la langue devient une condition. Que l’on propose des cours, des spectacles, des journaux, fort bien. Que l’on exige de la parler pour obtenir un emploi où elle ne sert à rien, non.

Au contraire, je crois qu’ils le rendent plus urgent. Ces outils fonctionnent d’autant mieux qu’ils disposent de textes ; les petites langues en ont peu, et risquent donc d’être effacées une deuxième fois. Et puis, une machine traduit ce que l’on dit. Elle ne remplace pas ce que l’on partage en le disant.`),
        ],
      },
    },
  },
  {
    id: 'fr-c1-2',
    level: 'C1',
    parts: {
      listening: {
        minutes: 40,
        tasks: [
          hear(TWICE, `A: Mesdames et messieurs, nous poursuivons notre cycle de conférences avec le docteur Samuel Aubry, neurologue, auteur d’un essai remarqué sur l’art de se perdre. Docteur Aubry, je vous laisse la parole.
B: Merci. Je commencerai par un aveu : ce soir, pour venir jusqu’à vous, j’ai suivi la flèche bleue de mon téléphone pendant vingt-cinq minutes, et si vous me demandiez de rentrer à pied sans lui, j’en serais bien incapable. Je connais pourtant cette ville depuis mon enfance. C’est de cette étrange amnésie que je voudrais vous parler.
Nous avons dans le cerveau une petite région en forme d’hippocampe, qui lui a d’ailleurs donné son nom. C’est elle qui dresse nos cartes intérieures. Au début des années deux mille, une équipe londonienne a eu l’idée d’étudier les chauffeurs de taxi, lesquels devaient alors mémoriser vingt-cinq mille rues pour obtenir leur licence. Leur hippocampe était plus développé que la moyenne et, détail capital, il l’était d’autant plus que leur carrière était longue. On a beaucoup cité cette étude, souvent de travers. Elle ne dit pas que les chauffeurs de taxi sont plus intelligents ; d’autres tests montraient même qu’ils retenaient moins bien certaines figures. Le cerveau ne fait pas de cadeaux : il déplace ses moyens.
Qu’en est-il alors de nous, qui avons confié nos trajets à un satellite ? Des collègues canadiens ont suivi une cinquantaine de conducteurs pendant trois ans. Plus ils s’en remettaient au guidage, plus leur mémoire de l’espace déclinait. Je vous vois inquiets ; permettez-moi de tempérer. L’échantillon est réduit, et l’on pourrait tout aussi bien soutenir que les gens qui s’orientent mal sont ceux qui utilisent le plus ces outils. Je ne crois pas que le téléphone nous rende stupides. Socrate prétendait déjà que l’écriture allait ruiner la mémoire. Il avait raison, du reste, et personne ne songe à s’en plaindre.
La question intéressante n’est donc pas : que perdons-nous ? Nous perdons toujours quelque chose. Elle est plutôt : que perdons-nous sans l’avoir choisi ? Et là, j’avoue que mon expérience de médecin m’a rendu plus sensible que je ne l’étais. Je reçois des patients qui se perdent pour de bon, dans leur propre rue, parfois dans leur couloir. La désorientation est souvent le premier signe de la maladie d’Alzheimer, bien avant les trous de mémoire. J’ai demandé un jour à l’un d’eux, un ancien facteur, ce qui lui manquait le plus. Il m’a répondu : « Avant, quand je me perdais, je savais que j’allais me retrouver. »
Cette phrase a changé ma façon de voir. Se perdre, quand on est en bonne santé, c’est un luxe. C’est l’expérience d’une inquiétude dont on connaît l’issue. Or nous sommes en train d’y renoncer. Une enquête menée auprès de familles de Sheffield a comparé, sur quatre générations, la distance à laquelle un enfant de huit ans avait le droit de s’éloigner seul de la maison. L’arrière-grand-père allait pêcher à dix kilomètres. Le grand-père pouvait marcher un kilomètre et demi. La mère, huit cents mètres. Le fils, trois cents : jusqu’au bout de la rue. On ne peut pas dresser la carte d’un monde où l’on n’est jamais allé seul.
On m’accuse parfois de prêcher pour l’imprudence. Il n’en est rien. J’ai deux filles, et je sais fort bien ce qu’est l’angoisse d’un téléphone qui ne répond pas. Je propose à mes patients, et à mes proches, un exercice qui ne présente guère de danger. Une fois par semaine, consultez l’itinéraire avant de partir, puis rangez l’appareil. Regardez les façades, comptez les carrefours, trompez-vous. Au retour, dessinez le chemin sur une feuille. Votre dessin sera laid et faux ; cela n’a aucune importance. Ce qui compte n’est pas la carte, c’est de l’avoir tracée.
Je terminerai par une remarque de vocabulaire. En français, on dit d’une personne troublée qu’elle est « déboussolée », qu’elle a « perdu le nord », qu’elle ne sait plus « où elle en est ». Notre langue avait compris, bien avant les neurologues, que s’orienter dans l’espace et s’orienter dans sa vie sont une seule et même faculté. Alors, tout à l’heure, en sortant, accordez-vous une rue de trop. Je serai probablement derrière vous. Je vous remercie.`, [
            q('Le conférencier commence par un aveu afin de…', ['montrer qu’il est concerné comme tout le monde.', 's’excuser d’être en retard.', 'faire l’éloge de la technologie.'], 'si vous me demandiez de rentrer à pied sans lui, j’en serais bien incapable'),
            q('L’étude sur les chauffeurs de taxi montrait que leur hippocampe…', ['se développait avec les années de métier.', 'était plus développé dès la naissance.', 'diminuait avec l’âge.'], 'il l’était d’autant plus que leur carrière était longue'),
            q('« Le cerveau ne fait pas de cadeaux » signifie que…', ['ce qu’on gagne d’un côté se paie de l’autre.', 'on ne peut pas améliorer sa mémoire.', 'l’intelligence est injustement répartie.'], 'il déplace ses moyens'),
            q('À propos de l’étude canadienne, il se montre…', ['prudent sur le sens de la cause et de l’effet.', 'entièrement convaincu.', 'méprisant.'], 'l’on pourrait tout aussi bien soutenir que les gens qui s’orientent mal sont ceux qui utilisent le plus ces outils'),
            q('L’exemple de Socrate sert à dire que…', ['toute invention fait perdre une capacité, sans que ce soit forcément grave.', 'l’écriture était une erreur.', 'les philosophes se trompent souvent.'], 'Il avait raison, du reste, et personne ne songe à s’en plaindre.'),
            q('Pour lui, la vraie question porte sur…', ['les pertes que nous n’avons pas décidées.', 'le prix des appareils.', 'la fiabilité des satellites.'], 'que perdons-nous sans l’avoir choisi ?'),
            q('La phrase de l’ancien facteur lui a fait comprendre que se perdre…', ['est un privilège des gens en bonne santé.', 'est toujours dangereux.', 'est un signe de maladie.'], 'C’est l’expérience d’une inquiétude dont on connaît l’issue.'),
            q('L’enquête de Sheffield montre que les enfants…', ['ont de moins en moins de liberté pour explorer.', 'marchent plus qu’autrefois.', 'pêchent moins par manque de temps.'], 'Le fils, trois cents : jusqu’au bout de la rue.'),
            q('Dans l’exercice proposé, l’essentiel est…', ['de faire l’effort de se représenter le chemin.', 'de dessiner une carte exacte.', 'd’aller le plus vite possible.'], 'Ce qui compte n’est pas la carte, c’est de l’avoir tracée.'),
            q('Les expressions « déboussolée » et « perdu le nord » illustrent…', ['le lien entre l’espace et l’équilibre intérieur.', 'la richesse du vocabulaire de la marine.', 'les erreurs des neurologues.'], 's’orienter dans l’espace et s’orienter dans sa vie sont une seule et même faculté'),
          ]),
          hear(ONCE, `A: Le Conseil d’État a suspendu hier l’arrêté qui interdisait aux habitants de Vaubrun de nourrir les chats errants, au motif que la mesure était, je cite, disproportionnée et dépourvue de fondement scientifique. Le maire a pris acte de la décision, non sans amertume : il rappelle que la commune consacre chaque année plus d’argent à la stérilisation des chats qu’à la fête de la musique. L’affaire sera jugée au fond d’ici à l’été.
B: Changement de décor avec cette découverte, dans les réserves du musée de Dijon, d’un dessin attribué à une élève de Rubens. Longtemps rangée parmi les copies sans valeur, l’œuvre doit sa réhabilitation à la curiosité d’une stagiaire, intriguée par une signature à demi effacée. Les spécialistes se veulent mesurés : des analyses sont en cours, et nul ne se risque pour l’heure à avancer un prix. Le musée, lui, a déjà refait l’éclairage de la salle.`, [
            q('Le Conseil d’État a suspendu l’arrêté parce qu’il était…', ['excessif et sans base scientifique.', 'trop coûteux.', 'mal rédigé.'], 'disproportionnée et dépourvue de fondement scientifique'),
            q('La décision est…', ['provisoire.', 'définitive.', 'contestée par le maire devant un autre tribunal.'], 'L’affaire sera jugée au fond d’ici à l’été.'),
            q('Le maire a réagi avec…', ['ressentiment.', 'soulagement.', 'indifférence.'], 'non sans amertume'),
            q('Le dessin avait longtemps été considéré comme…', ['une copie sans intérêt.', 'un faux récent.', 'l’œuvre de Rubens lui-même.'], 'Longtemps rangée parmi les copies sans valeur'),
            q('La dernière phrase suggère que le musée…', ['croit déjà à l’authenticité de l’œuvre.', 'manque d’argent.', 'va fermer la salle.'], 'a déjà refait l’éclairage de la salle'),
          ], { plays: 1 }),
        ],
      },
      reading: {
        minutes: 36,
        tasks: [
          read(READ, 'L’héritage', `Quand le notaire eut fini de lire, personne ne bougea. Il y avait la maison, naturellement, et les deux prés que louait le voisin ; il y avait aussi, à la grande surprise de mes cousins, un compte d’épargne dont nul ne soupçonnait l’existence. Tout cela se divisait en quatre parts d’une exactitude irréprochable, car mon grand-père avait été géomètre, et il avait horreur des restes. Puis venait une dernière ligne, que maître Vidal lut plus bas, comme on s’excuse : « À ma petite-fille Jeanne, je laisse le pommier. »

Pas le terrain, avait précisé le notaire. Le pommier. Juridiquement, la chose ne voulait à peu près rien dire. Mes cousins me regardèrent avec cette compassion un peu gaie que l’on réserve à ceux qui ont tiré le mauvais numéro. Édouard, qui avait déjà fait venir un agent immobilier, me demanda si je comptais l’emporter sur le toit de ma voiture.

Je dois dire que j’étais vexée. J’avais été, je le croyais du moins, la préférée. C’est moi qui, étudiante, avais passé auprès de lui tous les mois de septembre, à écosser des haricots en l’écoutant se taire. J’avais appris à distinguer ses silences comme d’autres reconnaissent les vins : celui du matin, plein de projets ; celui d’après le journal, qui était une opinion ; celui, enfin, qui tombait vers cinq heures, quand la lumière touchait le mur de la grange, et qu’il ne fallait interrompre sous aucun prétexte. Et voilà qu’il me léguait un arbre dont je n’avais, de ma vie, jamais mangé une pomme mangeable.

Car elles étaient affreuses, ces pommes. Petites, grises, dures comme des reproches. Ma grand-mère en avait fait, une année, une compote que le chien avait refusée. Grand-père les ramassait pourtant une à une, les essuyait et les alignait sur des claies, dans le grenier, sans qu’on sût très bien pourquoi. Nous mettions cela sur le compte de son âge, qui avait bon dos depuis une vingtaine d’années.

La maison se vendit vite, à un couple de Lyonnais charmants qui trouvaient tout authentique. Je leur expliquai l’affaire du pommier avec l’embarras que l’on devine. La femme joignit les mains : elle trouvait l’histoire ravissante. Le mari, plus pratique, voulut savoir si j’aurais besoin d’un droit de passage. Nous convînmes que je viendrais une fois l’an, à l’automne.

La première année, je n’y allai pas. J’avais du travail, il pleuvait, les prétextes abondaient ; la vérité est que je boudais un mort. La deuxième année, les Lyonnais m’écrivirent que l’arbre avait beaucoup donné et qu’ils n’osaient toucher à rien. J’y fus donc, en novembre, avec deux cageots et une mauvaise humeur intacte. Je ramassai les pommes, je les essuyai, puisque je ne savais pas quoi en faire d’autre, et je les étalai dans ma cave, sur de vieux journaux. Puis je les oubliai.

Ce fut en mars, un soir de coupure de courant. Je descendis chercher des bougies. L’odeur m’arrêta au milieu de l’escalier. Je ne saurais la décrire sans tomber dans le ridicule ; disons qu’il y avait de la rose, du miel et quelque chose de plus ancien, qui ressemblait à la fin d’un après-midi. Je pris une pomme. Elle s’était ridée comme une main. Je mordis dedans, debout, dans le noir, et je dus m’asseoir sur une marche.

Il existe, je l’ai lu depuis, des pommes de garde qu’il faut savoir attendre : immangeables à la cueillette, elles ne se font qu’au bout de quatre ou cinq mois, quand on a cessé d’y penser. Mon grand-père le savait. Il aurait pu me le dire cent fois. Je passai en revue nos mois de septembre, et je me souvins qu’en effet, un jour, comme je recrachais l’une de ses pommes en jurant, il m’avait regardée longuement. J’avais pris cela pour le silence de cinq heures. J’avais dix-neuf ans, j’étais pressée, et je partais le lendemain.

J’ai apporté le reste du cageot à la réunion de famille, à Pâques. Édouard, qui a fait refaire sa cuisine avec sa part, en a goûté une, poliment. Il a dit qu’elle était bonne, qu’on en trouvait d’aussi bonnes au marché. Je n’ai rien répondu. Je commence, je crois, à avoir moi aussi plusieurs façons de me taire.`, [
            q('« Il avait horreur des restes » : la narratrice joue sur le mot pour évoquer…', ['le goût de son grand-père pour les partages exacts.', 'son dégoût de la nourriture réchauffée.', 'son avarice.'], 'car mon grand-père avait été géomètre, et il avait horreur des restes'),
            q('Le notaire lit la dernière ligne « plus bas, comme on s’excuse » parce qu’elle lui paraît…', ['dérisoire et gênante.', 'illégale.', 'émouvante.'], 'que maître Vidal lut plus bas, comme on s’excuse'),
            q('L’attitude des cousins envers Jeanne est…', ['moqueuse sous un air de pitié.', 'franchement hostile.', 'sincèrement attristée.'], 'cette compassion un peu gaie que l’on réserve à ceux qui ont tiré le mauvais numéro'),
            q('Pourquoi Jeanne est-elle vexée ?', ['Elle se croyait la plus proche de son grand-père.', 'Elle espérait la maison.', 'Elle n’aimait pas ses cousins.'], 'J’avais été, je le croyais du moins, la préférée.'),
            q('La comparaison des silences avec les vins souligne…', ['l’attention qu’elle portait à son grand-père.', 'le penchant de celui-ci pour la boisson.', 'l’ennui de ces séjours.'], 'J’avais appris à distinguer ses silences comme d’autres reconnaissent les vins'),
            q('La famille expliquait l’habitude de conserver les pommes par…', ['la vieillesse du grand-père.', 'la pauvreté.', 'une tradition régionale.'], 'Nous mettions cela sur le compte de son âge'),
            q('« Je boudais un mort » révèle que Jeanne…', ['en voulait encore à son grand-père.', 'avait peur de la maison.', 'avait oublié le pommier.'], 'la vérité est que je boudais un mort'),
            q('Dans la cave, l’odeur…', ['la bouleverse et ramène le passé.', 'lui fait craindre un incendie.', 'la dégoûte.'], 'qui ressemblait à la fin d’un après-midi'),
            q('Les pommes représentent ce qui…', ['ne révèle sa valeur qu’avec le temps.', 'se perd si l’on attend trop.', 'n’a de prix que pour les connaisseurs.'], 'des pommes de garde qu’il faut savoir attendre'),
            q('Le regard du grand-père, quand elle avait dix-neuf ans, était en réalité…', ['une occasion de lui expliquer, qu’elle n’a pas saisie.', 'un signe de colère.', 'le silence habituel de cinq heures.'], 'J’avais pris cela pour le silence de cinq heures.'),
            q('La réaction d’Édouard montre qu’il…', ['ne comprend pas ce que ces pommes signifient.', 'regrette d’avoir vendu.', 'est jaloux.'], 'qu’on en trouvait d’aussi bonnes au marché'),
            q('La dernière phrase suggère que Jeanne…', ['a hérité de bien plus qu’un arbre.', 'ne parlera plus à sa famille.', 'devient vieille et triste.'], 'Je commence, je crois, à avoir moi aussi plusieurs façons de me taire.'),
          ]),
        ],
      },
      writing: {
        minutes: 150,
        tasks: [
          write('Vous ferez une synthèse des documents proposés, en 220 mots environ (de 200 à 240 mots). Vous dégagerez les idées et les informations essentielles, vous les regrouperez et les classerez en fonction du thème commun, et vous les présenterez avec vos propres mots, sous forme d’un nouveau texte suivi et cohérent.', 200, ['Synthesis of the two documents in about 220 words: regroup their ideas around the common theme, in your own words, without giving your opinion.', 'Synteza dwóch dokumentów na około 220 słów: uporządkuj ich myśli wokół wspólnego tematu, własnymi słowami, bez własnej opinii.'], SYNTHESIS, `Travailler chez soi : entre conquête et repli

Depuis que le travail à distance s’est installé dans les habitudes, son bilan divise. Les deux textes proposés, l’un fondé sur une enquête, l’autre plus personnel, permettent de mesurer ce que cette organisation apporte aux salariés et ce qu’elle leur retire.

Ses avantages ne sont guère contestés. L’enquête fait état d’une productivité stable, voire supérieure, et surtout d’un temps précieux regagné sur les transports, que les employés consacrent à leur famille ou à leur sommeil. L’auteure du second texte ne dit pas autre chose lorsqu’elle évoque le soulagement des premiers mois.

Les deux documents s’accordent cependant à souligner un appauvrissement des relations. Le premier relève que les échanges se concentrent sur les collègues proches et que les nouveaux venus peinent à s’intégrer. Le second insiste sur la disparition des conversations imprévues, sans utilité apparente, qui donnaient au travail sa saveur, et sur l’effacement progressif de la limite entre bureau et foyer.

Ils mettent enfin en lumière une inégalité. Tous les métiers ne s’y prêtent pas, et tous les logements non plus : entre un cadre disposant d’un bureau et une employée installée sur un coin de table, l’expérience n’a rien de commun.

Aucun des deux auteurs ne plaide pour un retour en arrière. Tous deux semblent plutôt appeler à un équilibre, deux ou trois jours de présence, à condition que ceux-ci servent réellement à se retrouver.`, [
            { title: 'Document 1 : Ce que disent les chiffres', text: `Trois ans d’enquête, douze mille salariés, quarante entreprises : l’étude publiée ce mois-ci par l’Institut du travail est la plus complète jamais menée en France sur le télétravail. Premier enseignement : la catastrophe annoncée n’a pas eu lieu. La productivité est restée stable et a même progressé de trois pour cent là où l’on travaille à distance deux jours par semaine. Les salariés gagnent en moyenne une heure dix par jour, dont ils consacrent l’essentiel à leurs enfants et à leur sommeil.

Le tableau s’assombrit lorsqu’on observe les relations. Les messages échangés avec l’équipe proche ont augmenté, mais ceux adressés aux autres services ont chuté d’un quart. Les personnes embauchées à distance démissionnent deux fois plus que les autres au cours de la première année. Au-delà de trois jours par semaine, tous les indicateurs se dégradent.

Enfin, l’étude rappelle une évidence trop souvent oubliée : six emplois sur dix ne peuvent pas être exercés à distance. Entre ceux qui le peuvent, l’écart est grand aussi : quatre télétravailleurs sur dix n’ont pas de pièce où s’isoler.` },
            { title: 'Document 2 : Ma collègue la bouilloire', text: `Les premiers mois, j’ai cru avoir gagné au loto. Plus de réveil à six heures, plus de métro, du linge qui sèche pendant les réunions. J’étais libre. Et puis un jour, à seize heures, je me suis surprise à commenter la météo avec ma bouilloire.

Ce qui m’a manqué, ce n’est pas le travail en équipe : nos écrans s’en chargent fort bien. C’est tout le reste. Le collègue de la comptabilité que l’on croise à la photocopieuse et qui vous apprend, entre deux feuilles, que son fils a enfin parlé. La remarque idiote qui, trois semaines plus tard, devient une idée. À distance, on ne se parle que lorsqu’on a quelque chose à se dire, et c’est terriblement triste.

J’ai fini par comprendre aussi que je n’avais pas ramené le travail à la maison : j’avais installé la maison au bureau. Je répondais à des messages en remuant la soupe. Ma voisine, qui partage un deux-pièces avec ses jumeaux, travaille, elle, assise sur le bord de sa baignoire.

Je suis donc retournée au bureau, trois jours par semaine. Le premier matin, il n’y avait personne : chacun avait choisi un jour différent. Nous avons, depuis, trouvé un remède d’une grande modernité. Cela s’appelle déjeuner ensemble le jeudi.` },
          ]),
          write('Vous écrivez une lettre ouverte à la direction d’une grande entreprise qui veut supprimer tous ses bureaux et passer au télétravail complet. Vous défendez votre point de vue de manière argumentée. (250 mots minimum)', 250, ['Open letter to the management of a large company that wants to close all its offices and go fully remote. Argue your point of view. At least 250 words.', 'List otwarty do dyrekcji dużej firmy, która chce zlikwidować biura i przejść wyłącznie na pracę zdalną. Uzasadnij swoje stanowisko. Co najmniej 250 słów.'], ESSAY, `Lettre ouverte à la direction du groupe Altéa

Madame la Directrice générale,

Vous avez annoncé la fermeture de vos onze sites et le passage de vos trois mille salariés au « tout à distance ». Vous présentez cette décision comme un cadeau. Permettez à une ancienne salariée du groupe de vous dire pourquoi elle y voit plutôt une facture.

Une facture, d’abord, au sens propre. En renonçant à vos immeubles, vous économiserez, selon vos propres termes, quarante millions d’euros par an. Mais ces mètres carrés ne disparaissent pas : ils changent de main. Ce sont désormais vos employés qui fourniront la table, la chaise, le chauffage et la connexion. L’ingénieur qui possède une maison ne s’en apercevra guère ; la standardiste qui vit à quatre dans trois pièces, si.

Une facture sociale, ensuite. Je ne suis pas de ceux qui regrettent la pointeuse, et je sais ce que deux jours passés chez soi peuvent apporter de calme et de concentration. Mais une entreprise n’est pas une somme de tâches exécutées correctement. J’ai appris mon métier en écoutant, par-dessus une cloison, une collègue plus âgée calmer un client furieux. Aucune visioconférence ne transmet ce qui n’est pas prévu à l’ordre du jour.

Vous me répondrez que les salariés, consultés, ont approuvé le projet à soixante-deux pour cent. Je n’en doute pas. Mais leur a-t-on posé la bonne question ? On leur a demandé s’ils souhaitaient plus de liberté ; on ne leur a pas dit qu’elle serait obligatoire.

Une autre voie existe : moins de bureaux, mais de vrais lieux, où l’on vienne parce que l’on a quelque chose à y faire ensemble. Elle vous coûtera un peu plus cher. C’est, je crois, le prix d’une équipe.

Je vous prie de croire, Madame la Directrice générale, à l’assurance de ma considération distinguée.

Anna Nowak`),
        ],
      },
      speaking: {
        minutes: 30,
        tasks: [
          talk('À partir des documents proposés, vous préparerez un exposé sur le thème indiqué, et vous le présenterez au jury. Thème : avons-nous encore besoin d’experts ?', { prep: 60, seconds: 480 }, ['From the two documents, prepare a talk of eight to ten minutes: do we still need experts? Don’t summarise the documents.', 'Na podstawie dwóch dokumentów przygotuj wystąpienie na osiem–dziesięć minut: czy wciąż potrzebujemy ekspertów? Nie streszczaj dokumentów.'], TALK, `Mesdames, messieurs, il m’est arrivé récemment d’expliquer à mon médecin ce que j’avais. J’avais lu trois articles ; il avait fait dix ans d’études. Il a souri, il a posé deux questions, et mon diagnostic s’est effondré. Cette petite scène, que beaucoup d’entre nous ont vécue, illustre le problème que je voudrais aborder : dans une société où le savoir est accessible à tous, l’expert a-t-il encore une raison d’être ? Je montrerai d’abord que la méfiance à son égard n’est pas sans fondement ; je soutiendrai ensuite qu’elle repose sur une confusion ; je me demanderai enfin ce que nous sommes en droit d’exiger de lui.

La méfiance, donc. Le second document rappelle des scandales sanitaires dans lesquels des spécialistes, payés par ceux qu’ils devaient contrôler, se sont tus. Il serait malhonnête de faire comme si ces affaires n’avaient pas existé. J’ajouterai que certains experts parlent de tout : on voit le même économiste commenter la guerre, la pluie et le football. Cette inflation de la parole a dévalué la monnaie.

Mais de ce que des experts se sont trompés, il ne s’ensuit pas que tout le monde ait également raison. Nous confondons l’information et le savoir. La première se trouve en trois secondes ; le second consiste à savoir laquelle écarter. Le chercheur cité dans le premier document le dit fort bien : la compétence, c’est de connaître les erreurs possibles. Personne ne monterait dans un avion piloté par un passager élu à main levée.

Que devons-nous alors exiger ? Trois choses, à mon sens. Qu’il dise qui le paie. Qu’il dise ce qu’il ignore : un expert qui n’hésite jamais devrait nous inquiéter. Et, surtout, qu’il reste à sa place, qui est d’éclairer et non de décider. Il revient au médecin de me dire quels sont les risques ; il me revient de savoir lesquels je suis prête à courir.

En somme, nous n’avons pas besoin de moins d’experts, mais d’une autre relation avec eux, faite de confiance et de questions. La démocratie ne consiste pas à prétendre que chacun sait tout. Elle consiste à pouvoir demander des comptes à ceux qui savent.`, [
            { title: 'Document 1', text: `« Je reçois chaque semaine des messages d’inconnus qui m’expliquent mon métier », soupire le climatologue Yann Ferrec. Il ne s’en plaint pas toujours : certains posent d’excellentes questions. « Mais ils croient que la science est une bibliothèque de réponses. C’est l’inverse. Ce que j’ai appris en vingt-cinq ans, c’est la liste de toutes les façons de se tromper. » Selon un sondage récent, un Français sur deux estime pouvoir se faire une opinion sur un sujet scientifique aussi bien qu’un spécialiste « après quelques recherches ».` },
            { title: 'Document 2', text: `Pourquoi leur ferait-on encore confiance ? Ils avaient juré que tel médicament était sans danger, que tel nuage s’arrêterait à la frontière, que telle crise n’arriverait pas. On a découvert ensuite que certains étaient rémunérés par les laboratoires qu’ils jugeaient. À l’inverse, ce sont des malades, des riverains, des mères de famille qui, à force d’obstination, ont fait éclater la vérité. Le savoir ne tombe plus d’en haut. Il se construit désormais à plusieurs, et c’est tant mieux.` },
          ]),
          roleplay('Entretien avec le jury à partir de votre exposé.', ['Discussion with the examiners about your talk.', 'Dyskusja z komisją na temat twojego wystąpienia.'], ['Vous dites que l’expert doit éclairer et non décider. Mais en situation d’urgence, qui décide ?', 'Un expert qui avoue ses doutes ne risque-t-il pas d’être moins écouté que celui qui affirme n’importe quoi avec assurance ?', 'Que faites-vous du savoir des malades eux-mêmes, dont parle le second document ?', 'L’intelligence artificielle sera-t-elle l’expert de demain ?'], DISCUSSION, `Dans l’urgence, on suit celui qui sait, bien entendu : on n’ouvre pas un débat dans une ambulance. Mais l’urgence a une fin, et c’est là que les choses se gâtent. Il est tentant de la prolonger. Je dirais donc que l’expert peut décider vite, pourvu qu’il rende compte ensuite.

C’est malheureusement vrai à court terme. Le doute passe mal à la télévision. Seulement, l’assurance se paie : le jour où celui qui affirmait tout se trompe, il emporte avec lui la crédibilité des autres. Je crois que l’on sous-estime le public. On peut lui dire « voici ce que nous savons, voici ce que nous cherchons encore ».

Je le prends très au sérieux. Un malade sait des choses que son médecin ignore : ce que l’on ressent, ce que l’on supporte. Ce n’est pas un savoir au rabais, c’est un savoir différent, et les meilleurs services hospitaliers font travailler les deux ensemble.

Elle sera un outil formidable, elle l’est déjà pour lire des radiographies. Mais un expert, c’est aussi quelqu’un à qui l’on peut demander : « Et vous, à ma place, que feriez-vous ? » Je ne suis pas certaine d’avoir envie de poser cette question à une machine, ni surtout de croire sa réponse.`),
        ],
      },
    },
  },
];
