// Beyond the course: guides to the French that textbooks leave out, and original works.
//
// GUIDES  – { id, emoji, level, title, sub, body: { en, pl } (HTML), exercises }, exercises as in extra.js.
// WORKS   – read in the story reader. The texts are in the public domain and copied from printed
//           editions on French Wikisource; nothing is simplified (only the
//           fable's old « l'oût » is spelled « l'août », as in modern editions). […] marks a cut.
import { mc, gap, say, order, means } from '../kit.js';

const GUIDES = [
  {
    id: 'bg01',
    emoji: '🎙️',
    level: 'A2',
    title: { en: 'What people really say', pl: 'Co ludzie naprawdę mówią' },
    sub: { en: 'chais pas, t’as vu, y a', pl: 'chais pas, t’as vu, y a' },
    body: {
      en: `
<p>You learned <b class="say">Je ne sais pas</b>. Then you land in Paris and hear something like <i>chépa</i>. Nobody is being lazy: spoken French has its own regular rules.</p>
<table>
<tr><th>On paper</th><th>Out loud</th><th>Rule</th></tr>
<tr><td>Je ne sais pas.</td><td><b class="say">Je sais pas.</b> → <i>chais pas</i></td><td>ne disappears</td></tr>
<tr><td>Tu as vu ?</td><td><b class="say">T’as vu ?</b></td><td>tu → t’ before a vowel</td></tr>
<tr><td>Il y a un problème.</td><td><b class="say">Y a un problème.</b></td><td>il y a → y a</td></tr>
<tr><td>Nous allons manger.</td><td><b class="say">On va manger.</b></td><td>nous → on</td></tr>
<tr><td>Ils ne sont pas là.</td><td><b class="say">I’ sont pas là.</b></td><td>il(s) → i’</td></tr>
</table>
<div class="callout pl">🇵🇱 Polish does it too: nobody says every letter of <i>jabłko</i> or <i>wziąłem</i>. You write one thing and say another without thinking about it.</div>
<p>Understand all of this from day one. Say <b>on</b> and drop <b>ne</b> with friends as soon as you like. In writing, and in an exam, keep the full forms.</p>`,
      pl: `
<p>Uczyłaś się <b class="say">Je ne sais pas</b>. A potem lądujesz w Paryżu i słyszysz coś jak <i>szepa</i>. To nie niechlujstwo: francuski mówiony ma własne, regularne zasady.</p>
<table>
<tr><th>Na papierze</th><th>Na głos</th><th>Zasada</th></tr>
<tr><td>Je ne sais pas.</td><td><b class="say">Je sais pas.</b> → <i>chais pas</i></td><td>ne znika</td></tr>
<tr><td>Tu as vu ?</td><td><b class="say">T’as vu ?</b></td><td>tu → t’ przed samogłoską</td></tr>
<tr><td>Il y a un problème.</td><td><b class="say">Y a un problème.</b></td><td>il y a → y a</td></tr>
<tr><td>Nous allons manger.</td><td><b class="say">On va manger.</b></td><td>nous → on</td></tr>
<tr><td>Ils ne sont pas là.</td><td><b class="say">I’ sont pas là.</b></td><td>il(s) → i’</td></tr>
</table>
<div class="callout pl">🇵🇱 Po polsku robimy to samo: nikt nie wymawia każdej litery w <i>jabłko</i> czy <i>wziąłem</i>. Piszemy jedno, mówimy drugie i nawet o tym nie myślimy.</div>
<p>Rozumieć to wszystko warto od pierwszego dnia. Wśród znajomych możesz od razu mówić <b>on</b> i opuszczać <b>ne</b>. W piśmie i na egzaminie zostaw pełne formy.</p>`,
    },
    exercises: [
      mc(['Written in full: « T’as faim ? »', 'Pełny zapis: « T’as faim ? »'], ['Tu as faim ?', 'Tu es faim ?', 'Ta faim ?']),
      mc(['Written in full: « Y a pas de souci. »', 'Pełny zapis: « Y a pas de souci. »'], ['Il n’y a pas de souci.', 'Il y a un souci.', 'Il n’a pas de souci.'], ['Pas de souci = no problem, one of the most common phrases in France.', 'Pas de souci = nie ma sprawy, jeden z najczęstszych zwrotów we Francji.']),
      mc(['How would a friend say « Nous ne venons pas » ?', 'Jak powie to znajomy: « Nous ne venons pas »?'], ['On vient pas.', 'Nous venons pas pas.', 'On ne nous vient pas.']),
      means('J’en sais rien.', [['I have no idea.', 'Nie mam pojęcia.'], ['I know a little.', 'Wiem trochę.'], ['I know nothing about you.', 'Nic o tobie nie wiem.']]),
      means('T’inquiète !', [['Don’t worry!', 'Nie martw się!'], ['Are you worried?', 'Martwisz się?'], ['Hurry up!', 'Pospiesz się!']], ['Short for ne t’inquiète pas: even pas is gone.', 'Skrót od ne t’inquiète pas: zniknęło nawet pas.']),
      order('On va pas rester là', ['nous', 'ne'], ['We’re not going to stay here. (spoken)', 'Nie zostaniemy tutaj. (w mowie)']),
      say(['You’re right. (spoken, tu)', 'Masz rację. (w mowie)'], 'T’as raison / Tu as raison'),
      mc(['Which one belongs in an e-mail to an office?', 'Co pasuje do e-maila do urzędu?'], ['Je n’ai pas reçu le document.', 'J’ai pas reçu le truc.', 'Chuis pas au courant.']),
    ],
  },
  {
    id: 'bg02',
    emoji: '🤝',
    level: 'A2',
    title: { en: 'Bonjour first, and other codes', pl: 'Najpierw bonjour, czyli kody' },
    sub: { en: 'tu or vous, la bise, how to enter a shop', pl: 'tu czy vous, la bise, jak wejść do sklepu' },
    body: {
      en: `
<h3>The magic word is not merci</h3>
<p>Walk into a bakery and start with <i>Je voudrais…</i> and you will be served coldly. Start with <b class="say">Bonjour !</b> and wait for the answer. In a small shop, a lift, a waiting room or a bus, <b>bonjour</b> means “I have noticed that you are a human being”. After about 6 pm it turns into <b class="say">Bonsoir !</b></p>
<h3>Tu or vous?</h3>
<ul>
<li><b>vous</b>: strangers, shops, offices, anyone clearly older, your partner’s parents until they say otherwise</li>
<li><b>tu</b>: friends, family, children, colleagues in many workplaces, people your age at a party</li>
</ul>
<p>The switch is a small ceremony: <b class="say">On se tutoie ?</b> It is up to the older or more senior person to offer.</p>
<div class="callout pl">🇵🇱 It works like <i>pan / pani</i>, but <b>vous</b> is lighter: some couples and in-laws use it all their lives, and it is not cold.</div>
<h3>La bise</h3>
<p>Cheek against cheek, a kiss in the air, usually two. In some regions three or four, so follow the other person’s lead. A handshake or a simple <b class="say">Enchantée !</b> is always fine too.</p>`,
      pl: `
<h3>Magicznym słowem nie jest merci</h3>
<p>Wejdź do piekarni, zacznij od <i>Je voudrais…</i>, a zostaniesz obsłużona chłodno. Zacznij od <b class="say">Bonjour !</b> i poczekaj na odpowiedź. W sklepiku, windzie, poczekalni czy autobusie <b>bonjour</b> znaczy: „zauważyłam, że jesteś człowiekiem”. Mniej więcej po 18 zamienia się w <b class="say">Bonsoir !</b></p>
<h3>Tu czy vous?</h3>
<ul>
<li><b>vous</b>: nieznajomi, sklepy, urzędy, osoby wyraźnie starsze, rodzice partnera, dopóki sami nie zaproponują inaczej</li>
<li><b>tu</b>: przyjaciele, rodzina, dzieci, w wielu firmach koledzy z pracy, rówieśnicy na imprezie</li>
</ul>
<p>Przejście na ty to mała ceremonia: <b class="say">On se tutoie ?</b> Proponuje osoba starsza lub wyżej postawiona.</p>
<div class="callout pl">🇵🇱 Działa to jak <i>pan / pani</i>, ale <b>vous</b> jest lżejsze: niektóre pary i teściowie używają go całe życie i nie jest to oznaka chłodu.</div>
<h3>La bise</h3>
<p>Policzek przy policzku, całus w powietrze, zwykle dwa razy. W niektórych regionach trzy lub cztery, więc naśladuj drugą osobę. Uścisk dłoni albo zwykłe <b class="say">Enchantée !</b> też zawsze są w porządku.</p>`,
    },
    exercises: [
      mc(['You enter a bakery. What do you say first?', 'Wchodzisz do piekarni. Co mówisz najpierw?'], ['Bonjour !', 'Une baguette !', 'Excusez-moi.']),
      mc(['You talk to your friend’s grandmother.', 'Rozmawiasz z babcią koleżanki.'], ['Vous allez bien ?', 'Tu vas bien ?', 'T’es où ?']),
      mc(['A neighbour of your age says « On se tutoie ? ». You answer:', 'Sąsiad w twoim wieku mówi: « On se tutoie ? ». Odpowiadasz:'], ['Oui, avec plaisir !', 'Non, je ne fume pas.', 'Enchantée, madame.']),
      means('vouvoyer quelqu’un', [['to say vous to someone', 'mówić do kogoś vous'], ['to say goodbye to someone', 'żegnać się z kimś'], ['to follow someone', 'śledzić kogoś']]),
      means('Faites comme chez vous !', [['Make yourself at home!', 'Proszę się czuć jak u siebie!'], ['Go home!', 'Proszę iść do domu!'], ['Do it at your place!', 'Proszę to zrobić u siebie!']]),
      mc(['It is 8 pm. You enter a restaurant:', 'Jest 20:00. Wchodzisz do restauracji:'], ['Bonsoir !', 'Bonne nuit !', 'Bonne soirée !'], ['Bonsoir is a greeting; bonne soirée is a wish when you leave; bonne nuit is for bedtime.', 'Bonsoir wita; bonne soirée mówi się na odchodne; bonne nuit przed snem.']),
      say(['Shall we say tu to each other?', 'Przejdziemy na ty?'], 'On se tutoie / On peut se tutoyer'),
      order('Vous pouvez me tutoyer si vous voulez', ['tu', 'veux'], ['You can call me tu if you like.', 'Może mi pani mówić na ty, jeśli pani chce.'], { also: ['Si vous voulez vous pouvez me tutoyer'] }),
    ],
  },
  {
    id: 'bg03',
    emoji: '😮‍💨',
    level: 'B1',
    title: { en: 'Bah, bof, hein: the tiny words', pl: 'Bah, bof, hein: małe słówka' },
    sub: { en: 'du coup, quand même, enfin', pl: 'du coup, quand même, enfin' },
    body: {
      en: `
<p>Take the small words out of a French conversation and it stops sounding French. They carry the mood, not the facts.</p>
<table>
<tr><th>Word</th><th>What it does</th></tr>
<tr><td><b class="say">Bah oui !</b></td><td>obviously! (Polish: <i>no tak!</i>)</td></tr>
<tr><td><b class="say">Bof.</b></td><td>meh. Best with a shrug.</td></tr>
<tr><td><b class="say">C’est beau, hein ?</b></td><td>isn’t it? (Polish: <i>co? nie?</i>)</td></tr>
<tr><td><b class="say">Du coup, on fait quoi ?</b></td><td>so… the French “so” of the moment, in every second sentence</td></tr>
<tr><td><b class="say">C’est quand même cher.</b></td><td>still, all the same: gentle protest</td></tr>
<tr><td><b class="say">Enfin, je crois.</b></td><td>well, at least…: correcting yourself</td></tr>
<tr><td><b class="say">Tu vois ?</b></td><td>you know what I mean?</td></tr>
</table>
<div class="callout tip">👂 <b>Euh…</b> is how the French hesitate. Replace your Polish <i>yyy</i> with <b class="say">euh</b> and you will sound more fluent at the exact moment you are stuck.</div>`,
      pl: `
<p>Zabierz z francuskiej rozmowy małe słówka, a przestanie brzmieć po francusku. Niosą nastrój, nie fakty.</p>
<table>
<tr><th>Słowo</th><th>Co robi</th></tr>
<tr><td><b class="say">Bah oui !</b></td><td>no tak! no pewnie!</td></tr>
<tr><td><b class="say">Bof.</b></td><td>eee, takie sobie. Najlepiej ze wzruszeniem ramion.</td></tr>
<tr><td><b class="say">C’est beau, hein ?</b></td><td>co? nie?</td></tr>
<tr><td><b class="say">Du coup, on fait quoi ?</b></td><td>no więc…: dziś słychać to w co drugim zdaniu</td></tr>
<tr><td><b class="say">C’est quand même cher.</b></td><td>jednak, mimo wszystko: łagodny protest</td></tr>
<tr><td><b class="say">Enfin, je crois.</b></td><td>to znaczy…: poprawiasz samą siebie</td></tr>
<tr><td><b class="say">Tu vois ?</b></td><td>wiesz, o co chodzi?</td></tr>
</table>
<div class="callout tip">👂 <b>Euh…</b>: tak wahają się Francuzi. Zamień polskie <i>yyy</i> na <b class="say">euh</b>, a zabrzmisz płynniej dokładnie wtedy, kiedy się zacięłaś.</div>`,
    },
    exercises: [
      mc(['The film was so-so. You say:', 'Film był taki sobie. Mówisz:'], ['Bof.', 'Hein ?', 'Bah oui !']),
      mc('Il a plu toute la journée ; ___, on est restés à la maison.', ['du coup', 'hein', 'bof'], ['Du coup introduces a consequence.', 'Du coup wprowadza skutek.']),
      mc('Tu aimes le chocolat ? — ___ oui, évidemment !', ['Bah', 'Bof', 'Euh']),
      means('C’est quand même bizarre.', [['It is strange, all the same.', 'To jednak dziwne.'], ['It is always strange.', 'To zawsze jest dziwne.'], ['When is it strange?', 'Kiedy to jest dziwne?']]),
      means('Il est gentil. Enfin, ça dépend.', [['He’s nice. Well, it depends.', 'Jest miły. To znaczy, zależy.'], ['He’s finally nice.', 'Wreszcie jest miły.'], ['He’s nice in the end.', 'Na końcu jest miły.']]),
      mc(['You didn’t hear. With a friend you say:', 'Nie dosłyszałaś. Do znajomego mówisz:'], ['Hein ?', 'Bof ?', 'Enfin ?'], ['Friendly only. Politely: Pardon ? or Comment ?', 'Tylko wśród swoich. Grzecznie: Pardon ? albo Comment ?']),
      order('Du coup tu viens ou pas ?', ['quand', 'non'], ['So are you coming or not?', 'No to idziesz czy nie?']),
      say(['It’s still a bit expensive.', 'To jednak trochę drogie.'], 'C’est quand même un peu cher / C’est un peu cher quand même'),
    ],
  },
  {
    id: 'bg04',
    emoji: '💬',
    level: 'B1',
    title: { en: 'Texting: slt, tkt, mdr', pl: 'SMS-y: slt, tkt, mdr' },
    sub: { en: 'read a French group chat', pl: 'jak czytać francuski czat' },
    body: {
      en: `
<p>French texting is a game with sounds. Letters and numbers are read by their names: <b>c</b> sounds like <i>c’est</i>, <b>2</b> like <i>de</i>, <b>1</b> like <i>un / in</i>.</p>
<table>
<tr><th>You read</th><th>It means</th></tr>
<tr><td>slt / cc</td><td>salut / coucou</td></tr>
<tr><td>bjr, bsr</td><td>bonjour, bonsoir</td></tr>
<tr><td>stp, svp</td><td>s’il te plaît, s’il vous plaît</td></tr>
<tr><td>tkt</td><td>t’inquiète (don’t worry)</td></tr>
<tr><td>mdr</td><td>mort de rire (dying of laughter = lol)</td></tr>
<tr><td>dsl</td><td>désolé(e)</td></tr>
<tr><td>jsp</td><td>je sais pas</td></tr>
<tr><td>a2m1</td><td>à demain</td></tr>
<tr><td>rdv 20h</td><td>rendez-vous à vingt heures</td></tr>
</table>
<div class="callout tip">✍️ Many adults write full words and simply drop the <b>ne</b>. If you do the same, nobody will find it strange. A full stop at the end of a one-word reply (<i>« Ok. »</i>) can look angry, just as in Polish.</div>`,
      pl: `
<p>Francuskie SMS-y to zabawa dźwiękami. Litery i cyfry czyta się po nazwie: <b>c</b> brzmi jak <i>c’est</i>, <b>2</b> jak <i>de</i>, <b>1</b> jak <i>un / in</i>.</p>
<table>
<tr><th>Czytasz</th><th>To znaczy</th></tr>
<tr><td>slt / cc</td><td>salut / coucou</td></tr>
<tr><td>bjr, bsr</td><td>bonjour, bonsoir</td></tr>
<tr><td>stp, svp</td><td>s’il te plaît, s’il vous plaît</td></tr>
<tr><td>tkt</td><td>t’inquiète (nie martw się)</td></tr>
<tr><td>mdr</td><td>mort de rire (umieram ze śmiechu = lol)</td></tr>
<tr><td>dsl</td><td>désolé(e)</td></tr>
<tr><td>jsp</td><td>je sais pas</td></tr>
<tr><td>a2m1</td><td>à demain</td></tr>
<tr><td>rdv 20h</td><td>rendez-vous à vingt heures</td></tr>
</table>
<div class="callout tip">✍️ Wielu dorosłych pisze całe słowa i tylko opuszcza <b>ne</b>. Jeśli zrobisz tak samo, nikogo to nie zdziwi. Kropka po jednowyrazowej odpowiedzi (<i>« Ok. »</i>) może wyglądać na złość, tak jak po polsku.</div>`,
    },
    exercises: [
      mc('« dsl, jsp »', ['Désolé, je sais pas.', 'D’accord, j’espère.', 'De rien, j’suis prêt.']),
      mc('« slt, t ou ? »', ['Salut, tu es où ?', 'Salut, tu as tout ?', 'S’il te plaît, oui ou non ?']),
      mc('« c nul mdr »', ['C’est nul, je suis mort de rire.', 'Ce n’est rien, merci.', 'C’est une ruelle, mardi.'], ['Nul = rubbish, lame.', 'Nul = beznadziejny.']),
      mc(['You will be late. A friend answers « tkt ». Is the friend angry?', 'Spóźnisz się. Koleżanka odpisuje « tkt ». Jest zła?'], ['Non.', 'Oui.']),
      mc('« rdv dmn 18h stp »', ['Rendez-vous demain à dix-huit heures, s’il te plaît.', 'Rendez-moi mon argent, s’il te plaît.', 'Rendez-vous dimanche à dix-huit heures, s’il vous plaît.']),
      means('Bisous !', [['Kisses! (at the end of a message)', 'Buziaki! (na końcu wiadomości)'], ['See you Monday!', 'Do poniedziałku!'], ['Good luck!', 'Powodzenia!']]),
      say(['I’m dying of laughter. (feminine)', 'Umieram ze śmiechu. (kobieta)'], 'Je suis morte de rire'),
    ],
  },
  {
    id: 'bg05',
    emoji: '🕵️‍♀️',
    level: 'B1',
    title: { en: 'French words hiding in Polish', pl: 'Francuskie słowa ukryte w polszczyźnie' },
    sub: { en: 'friends, traitors and szezlongs', pl: 'przyjaciele, zdrajcy i szezlongi' },
    body: {
      en: `
<p>Polish borrowed hundreds of French words, mostly in the 18th and 19th centuries, and spelled them the way they sounded. Read them aloud and the French appears.</p>
<ul>
<li><i>szezlong</i> = <b class="say">chaise longue</b> (long chair)</li>
<li><i>bagaż</i> = <b class="say">bagage</b>, <i>garaż</i> = <b class="say">garage</b>, <i>makijaż</i> = <b class="say">maquillage</b></li>
<li><i>biżuteria</i> = <b class="say">bijouterie</b> (in French, the jeweller’s shop!)</li>
<li><i>abażur</i> = <b class="say">abat-jour</b> (it “beats down the daylight”)</li>
<li><i>fotel</i> = <b class="say">fauteuil</b>, <i>żaluzja</i> = <b class="say">jalousie</b> (also: jealousy, peeping without being seen)</li>
<li><i>ekler</i> = <b class="say">éclair</b> (lightning: eaten in a flash)</li>
</ul>
<h3>The traitors</h3>
<table>
<tr><th>French</th><th>It means</th><th>Not</th></tr>
<tr><td><b class="say">ordinaire</b></td><td>ordinary</td><td>ordynarny (vulgaire)</td></tr>
<tr><td><b class="say">le divan</b></td><td>couch</td><td>dywan (le tapis)</td></tr>
<tr><td><b class="say">la dentelle</b></td><td>lace</td><td>anything to do with teeth</td></tr>
<tr><td><b class="say">le magasin</b></td><td>shop</td><td>magazyn (l’entrepôt, le magazine)</td></tr>
<tr><td><b class="say">la baguette</b></td><td>also: a magic wand, a chopstick</td><td>only bread</td></tr>
</table>`,
      pl: `
<p>Polszczyzna pożyczyła z francuskiego setki słów, głównie w XVIII i XIX wieku, i zapisała je tak, jak brzmiały. Przeczytaj je na głos, a francuski sam się pojawi.</p>
<ul>
<li><i>szezlong</i> = <b class="say">chaise longue</b> (długie krzesło)</li>
<li><i>bagaż</i> = <b class="say">bagage</b>, <i>garaż</i> = <b class="say">garage</b>, <i>makijaż</i> = <b class="say">maquillage</b></li>
<li><i>biżuteria</i> = <b class="say">bijouterie</b> (po francusku to sklep jubilera!)</li>
<li><i>abażur</i> = <b class="say">abat-jour</b> (dosłownie „zbija światło dnia”)</li>
<li><i>fotel</i> = <b class="say">fauteuil</b>, <i>żaluzja</i> = <b class="say">jalousie</b> (także: zazdrość, czyli podglądanie z ukrycia)</li>
<li><i>ekler</i> = <b class="say">éclair</b> (błyskawica: znika w okamgnieniu)</li>
</ul>
<h3>Zdrajcy</h3>
<table>
<tr><th>Po francusku</th><th>Znaczy</th><th>Nie znaczy</th></tr>
<tr><td><b class="say">ordinaire</b></td><td>zwyczajny</td><td>ordynarny (vulgaire)</td></tr>
<tr><td><b class="say">le divan</b></td><td>kanapa</td><td>dywan (le tapis)</td></tr>
<tr><td><b class="say">la dentelle</b></td><td>koronka</td><td>nic związanego z zębami</td></tr>
<tr><td><b class="say">le magasin</b></td><td>sklep</td><td>magazyn (l’entrepôt, le magazine)</td></tr>
<tr><td><b class="say">la baguette</b></td><td>także: różdżka, pałeczka</td><td>tylko pieczywo</td></tr>
</table>`,
    },
    exercises: [
      means('un magasin', [['a shop', 'sklep'], ['a warehouse', 'magazyn'], ['a magazine', 'czasopismo']]),
      means('un vin ordinaire', [['an everyday wine', 'zwyczajne wino'], ['a vulgar wine', 'ordynarne wino'], ['an ordered wine', 'zamówione wino']]),
      means('un éclair', [['lightning, or a cream pastry', 'błyskawica albo ciastko z kremem'], ['a clear sky', 'czyste niebo'], ['an explanation', 'wyjaśnienie']]),
      mc(['Polish „dywan” in French:', 'Polski „dywan” po francusku:'], ['le tapis', 'le divan', 'le drap']),
      mc(['Polish „biżuteria” (what you wear) in French:', 'Polska „biżuteria” (ta, którą się nosi) po francusku:'], ['les bijoux', 'la bijouterie', 'le bijoutier']),
      mc('Pour décorer la fenêtre, elle a acheté un rideau en ___. (lace)', ['dentelle', 'dentiste', 'dentifrice']),
      means('la jalousie', [['jealousy, or a slatted blind', 'zazdrość albo żaluzja'], ['the wardrobe', 'szafa'], ['joy', 'radość']]),
      gap('Au Japon, on mange avec des {baguettes}.', ['bâtons', 'fourchettes', 'pains'], ['In Japan people eat with chopsticks.', 'W Japonii je się pałeczkami.'], null, ['chopsticks', 'pałeczki']),
    ],
  },
  {
    id: 'bg06',
    emoji: '🔁',
    level: 'B2',
    title: { en: 'Verlan: French backwards', pl: 'Verlan: francuski na wspak' },
    sub: { en: 'meuf, ouf, relou, chelou', pl: 'meuf, ouf, relou, chelou' },
    body: {
      en: `
<p><b>Verlan</b> is itself a piece of verlan: <i>l’envers</i> (the reverse) with its syllables swapped, <i>vers-l’en</i>. It grew up in the suburbs of Paris, went through rap and cinema, and today your dentist uses some of it.</p>
<table>
<tr><th>Verlan</th><th>From</th><th>Meaning</th></tr>
<tr><td><b class="say">une meuf</b></td><td>femme</td><td>a woman, a girlfriend</td></tr>
<tr><td><b class="say">un truc de ouf</b></td><td>fou</td><td>something crazy</td></tr>
<tr><td><b class="say">relou</b></td><td>lourd (heavy)</td><td>annoying</td></tr>
<tr><td><b class="say">chelou</b></td><td>louche (shady)</td><td>weird</td></tr>
<tr><td><b class="say">vénère</b></td><td>énervé</td><td>furious</td></tr>
<tr><td><b class="say">laisse béton</b></td><td>laisse tomber</td><td>forget it (old school, a Renaud song from 1977)</td></tr>
</table>
<h3>Other everyday slang</h3>
<p><b class="say">le boulot</b> (work), <b class="say">la bouffe</b> (food), <b class="say">le fric</b> (money), <b class="say">un mec</b> (a guy), <b class="say">kiffer</b> (to love, from Arabic), <b class="say">avoir la flemme</b> (can’t be bothered).</p>
<div class="callout warn">⚠️ Understand all of it, use a little. <b>Avoir la flemme</b> and <b>le boulot</b> are safe with any friend. <b>Meuf</b> can sound disrespectful.</div>`,
      pl: `
<p><b>Verlan</b> to słowo samo zrobione w verlanie: <i>l’envers</i> (odwrotność) z przestawionymi sylabami, <i>vers-l’en</i>. Wyrósł na przedmieściach Paryża, przeszedł przez rap i kino, a dziś trochę używa go nawet twój dentysta.</p>
<table>
<tr><th>Verlan</th><th>Od</th><th>Znaczenie</th></tr>
<tr><td><b class="say">une meuf</b></td><td>femme</td><td>laska, dziewczyna</td></tr>
<tr><td><b class="say">un truc de ouf</b></td><td>fou</td><td>coś szalonego</td></tr>
<tr><td><b class="say">relou</b></td><td>lourd (ciężki)</td><td>upierdliwy</td></tr>
<tr><td><b class="say">chelou</b></td><td>louche (podejrzany)</td><td>dziwny</td></tr>
<tr><td><b class="say">vénère</b></td><td>énervé</td><td>wkurzony</td></tr>
<tr><td><b class="say">laisse béton</b></td><td>laisse tomber</td><td>daj spokój (stara szkoła, piosenka Renauda z 1977 r.)</td></tr>
</table>
<h3>Inny codzienny slang</h3>
<p><b class="say">le boulot</b> (robota), <b class="say">la bouffe</b> (żarcie), <b class="say">le fric</b> (kasa), <b class="say">un mec</b> (facet), <b class="say">kiffer</b> (uwielbiać, z arabskiego), <b class="say">avoir la flemme</b> (nie chce mi się).</p>
<div class="callout warn">⚠️ Rozumiej wszystko, używaj z umiarem. <b>Avoir la flemme</b> i <b>le boulot</b> są bezpieczne przy każdym znajomym. <b>Meuf</b> może zabrzmieć lekceważąco.</div>`,
    },
    exercises: [
      mc(['„Relou” is the verlan of…', '„Relou” to verlan od…'], ['lourd', 'loueur', 'roulé']),
      means('J’ai la flemme.', [['I can’t be bothered.', 'Nie chce mi się.'], ['I have the flu.', 'Mam grypę.'], ['I’m on fire.', 'Płonę z zapału.']]),
      means('C’est un truc de ouf !', [['It’s crazy!', 'To szaleństwo!'], ['It’s a phew of relief.', 'To westchnienie ulgi.'], ['It’s an old trick.', 'To stara sztuczka.']]),
      means('Il est chelou, ce mec.', [['That guy is weird.', 'Dziwny jest ten facet.'], ['That guy is nice.', 'Miły jest ten facet.'], ['That guy is heavy.', 'Ciężki jest ten facet.']]),
      means('Je kiffe cette chanson.', [['I love this song.', 'Uwielbiam tę piosenkę.'], ['I’m writing this song.', 'Piszę tę piosenkę.'], ['I can’t stand this song.', 'Nie znoszę tej piosenki.']]),
      mc(['The standard word for « le boulot »:', 'Standardowe słowo na « le boulot »:'], ['le travail', 'le pain', 'le bouleau'], ['Le bouleau, with -eau, is a birch tree. They sound the same.', 'Le bouleau, z -eau, to brzoza. Brzmią tak samo.']),
      mc(['Which one can you say to your boss?', 'Co można powiedzieć szefowi?'], ['Je suis fatiguée aujourd’hui.', 'J’ai trop la flemme.', 'C’est relou, ce boulot.']),
    ],
  },
  {
    id: 'bg07',
    emoji: '🌍',
    level: 'B2',
    title: { en: 'French is bigger than France', pl: 'Francuski jest większy niż Francja' },
    sub: { en: 'Québec, Belgium, Switzerland, Senegal', pl: 'Quebec, Belgia, Szwajcaria, Senegal' },
    body: {
      en: `
<p>Most French speakers don’t live in France. Many live in Africa: Kinshasa is one of the largest French-speaking cities in the world.</p>
<h3>Counting like a sensible person</h3>
<p>In Belgium and Switzerland, 70 is <b class="say">septante</b> and 90 is <b class="say">nonante</b>. In parts of Switzerland, 80 is even <b class="say">huitante</b>. Say it in Paris and you will be understood, and smiled at.</p>
<h3>Québec</h3>
<table>
<tr><th>Québec</th><th>France</th><th></th></tr>
<tr><td><b class="say">un char</b></td><td>une voiture</td><td>a car (in France: a tank)</td></tr>
<tr><td><b class="say">magasiner</b></td><td>faire du shopping</td><td>to shop</td></tr>
<tr><td><b class="say">la fin de semaine</b></td><td>le week-end</td><td>the weekend</td></tr>
<tr><td><b class="say">un courriel</b></td><td>un mail</td><td>an e-mail</td></tr>
<tr><td><b class="say">Bienvenue !</b></td><td>De rien !</td><td>you’re welcome</td></tr>
</table>
<div class="callout warn">🍽️ The meals shift: in Québec, Belgium and Switzerland, <b>le déjeuner</b> is breakfast, <b>le dîner</b> is lunch and <b>le souper</b> is the evening meal. Check the time before you accept an invitation!</div>
<h3>West Africa</h3>
<p>In Senegal, an <b class="say">essencerie</b> is a petrol station, which is more logical than the French <i>station-service</i>. In Ivory Coast, <b class="say">On est ensemble</b> is a warm goodbye: we stick together.</p>`,
      pl: `
<p>Większość osób mówiących po francusku nie mieszka we Francji. Wiele żyje w Afryce: Kinszasa to jedno z największych francuskojęzycznych miast świata.</p>
<h3>Liczyć po ludzku</h3>
<p>W Belgii i Szwajcarii 70 to <b class="say">septante</b>, a 90 to <b class="say">nonante</b>. W części Szwajcarii 80 to nawet <b class="say">huitante</b>. Powiedz tak w Paryżu, a zrozumieją cię i się uśmiechną.</p>
<h3>Quebec</h3>
<table>
<tr><th>Quebec</th><th>Francja</th><th></th></tr>
<tr><td><b class="say">un char</b></td><td>une voiture</td><td>samochód (we Francji: czołg)</td></tr>
<tr><td><b class="say">magasiner</b></td><td>faire du shopping</td><td>robić zakupy</td></tr>
<tr><td><b class="say">la fin de semaine</b></td><td>le week-end</td><td>weekend</td></tr>
<tr><td><b class="say">un courriel</b></td><td>un mail</td><td>e-mail</td></tr>
<tr><td><b class="say">Bienvenue !</b></td><td>De rien !</td><td>nie ma za co</td></tr>
</table>
<div class="callout warn">🍽️ Posiłki się przesuwają: w Quebecu, Belgii i Szwajcarii <b>le déjeuner</b> to śniadanie, <b>le dîner</b> to obiad w południe, a <b>le souper</b> to kolacja. Zanim przyjmiesz zaproszenie, sprawdź godzinę!</div>
<h3>Afryka Zachodnia</h3>
<p>W Senegalu <b class="say">essencerie</b> to stacja benzynowa, i jest to logiczniejsze niż francuskie <i>station-service</i>. Na Wybrzeżu Kości Słoniowej <b class="say">On est ensemble</b> to ciepłe pożegnanie: trzymamy się razem.</p>`,
    },
    exercises: [
      mc(['A Belgian says « nonante-deux ». That is…', 'Belg mówi « nonante-deux ». To…'], ['92', '82', '72']),
      mc(['In Montréal: « On va dîner à midi ? » Which meal?', 'W Montrealu: « On va dîner à midi ? » Jaki to posiłek?'], ['le repas de midi', 'le petit-déjeuner', 'le repas du soir']),
      means('Je vais magasiner. (Québec)', [['I’m going shopping.', 'Idę na zakupy.'], ['I’m going to the warehouse.', 'Idę do magazynu.'], ['I’m going to read a magazine.', 'Poczytam czasopismo.']]),
      means('Mon char est en panne. (Québec)', [['My car has broken down.', 'Zepsuł mi się samochód.'], ['My tank is broken.', 'Zepsuł mi się czołg.'], ['My cat is ill.', 'Mój kot jest chory.']]),
      mc(['« Merci ! — Bienvenue ! » Where are you?', '« Merci ! — Bienvenue ! » Gdzie jesteś?'], ['au Québec', 'à Paris', 'à Nice'], ['A copy of the English “you’re welcome”.', 'Kalka angielskiego „you’re welcome”.']),
      mc(['An official word for « un mail »:', 'Oficjalne słowo na « un mail »:'], ['un courriel', 'un courrier', 'un coursier'], ['Courrier + électronique. Coined in Québec, recommended in France too.', 'Courrier + électronique. Wymyślone w Quebecu, zalecane też we Francji.']),
      gap('En Suisse, soixante-dix se dit {septante}.', ['septième', 'nonante', 'setante'], ['In Switzerland, seventy is septante.', 'W Szwajcarii siedemdziesiąt to septante.'], null, '70'),
    ],
  },
  {
    id: 'bg08',
    emoji: '🧠',
    level: 'C1',
    title: { en: 'What everyone is quoting', pl: 'Co wszyscy cytują' },
    sub: { en: 'madeleines, sheep and Sunday drivers', pl: 'magdalenki, owce i niedzielni kierowcy' },
    body: {
      en: `
<p>At C1, the words are no longer the problem. What slips past you is the reference that everyone else shares.</p>
<ul>
<li><b class="say">C’est ma madeleine de Proust.</b> A taste or smell that brings back childhood. In Proust, a cake dipped in tea starts a novel of seven volumes.</li>
<li><b class="say">Métro, boulot, dodo.</b> Commute, work, sleep: the daily grind, from a line of poetry by Pierre Béarn (1951) turned slogan in May 1968.</li>
<li><b class="say">Revenons à nos moutons.</b> Let’s get back to our sheep, i.e. to the point. From a farce of the 15th century in which a judge begs a confused witness to stick to the stolen sheep.</li>
<li><b class="say">l’esprit de l’escalier</b> The perfect reply that comes to you on the stairs, too late. The idea is Diderot’s.</li>
<li><b class="say">Il faut cultiver notre jardin.</b> The last words of Voltaire’s <i>Candide</i>: stop theorising, do your work.</li>
<li><b class="say">On ne voit bien qu’avec le cœur.</b> The fox in <i>Le Petit Prince</i>. Seen on mugs everywhere.</li>
<li><b class="say">Cocorico !</b> The rooster’s cry: said, half joking, whenever France wins something.</li>
</ul>
<div class="callout tip">💡 The game is the half-quotation. Someone sighs <i>« Bon, revenons à nos moutons »</i> and never mentions the sheep again.</div>`,
      pl: `
<p>Na poziomie C1 kłopotem nie są już słowa. Umyka ci aluzja, którą wszyscy inni znają.</p>
<ul>
<li><b class="say">C’est ma madeleine de Proust.</b> Smak lub zapach, który przywołuje dzieciństwo. U Prousta ciastko zamoczone w herbacie uruchamia powieść w siedmiu tomach.</li>
<li><b class="say">Métro, boulot, dodo.</b> Metro, robota, lulu: codzienny kierat. Z wiersza Pierre’a Béarna (1951), w maju 1968 stało się hasłem.</li>
<li><b class="say">Revenons à nos moutons.</b> Wróćmy do naszych baranów, czyli do rzeczy. Z XV-wiecznej farsy, w której sędzia błaga, by trzymać się sprawy skradzionych owiec.</li>
<li><b class="say">l’esprit de l’escalier</b> Doskonała riposta, która przychodzi do głowy na schodach, czyli za późno. Pomysł pochodzi od Diderota.</li>
<li><b class="say">Il faut cultiver notre jardin.</b> Ostatnie słowa <i>Kandyda</i> Woltera: dość teorii, rób swoje.</li>
<li><b class="say">On ne voit bien qu’avec le cœur.</b> Lis z <i>Małego Księcia</i>. Do znalezienia na każdym kubku.</li>
<li><b class="say">Cocorico !</b> Pianie koguta: mówi się je, pół żartem, ilekroć Francja coś wygra.</li>
</ul>
<div class="callout tip">💡 Cała zabawa w półcytacie. Ktoś wzdycha: <i>« Bon, revenons à nos moutons »</i> i ani słowem nie wspomina już o owcach.</div>`,
    },
    exercises: [
      means('Bon, revenons à nos moutons.', [['Right, back to the subject.', 'Dobrze, wróćmy do tematu.'], ['Let’s go back to the farm.', 'Wróćmy na farmę.'], ['Let’s follow the crowd.', 'Idźmy za tłumem.']]),
      means('L’odeur de la craie, c’est ma madeleine de Proust.', [['The smell of chalk takes me back to childhood.', 'Zapach kredy przenosi mnie w dzieciństwo.'], ['Chalk smells like cake to me.', 'Kreda pachnie mi ciastem.'], ['I read Proust at school.', 'Czytałam Prousta w szkole.']]),
      means('J’ai l’esprit de l’escalier.', [['I always think of the reply too late.', 'Riposta zawsze przychodzi mi do głowy za późno.'], ['I am ambitious.', 'Jestem ambitna.'], ['I think quickly.', 'Szybko myślę.']]),
      mc('Lever six heures, transports, bureau, coucher : ___.', ['métro, boulot, dodo', 'cocorico', 'liberté, égalité, fraternité']),
      mc(['France wins the final. Your neighbour shouts:', 'Francja wygrywa finał. Sąsiad krzyczy:'], ['Cocorico !', 'Cultivons notre jardin !', 'Revenons à nos moutons !']),
      mc(['« Il faut cultiver notre jardin » comes from…', '« Il faut cultiver notre jardin » pochodzi z…'], ['Candide', 'Le Petit Prince', 'Les Misérables']),
      order('On ne voit bien qu’avec le cœur', ['pas', 'les'], ['One sees clearly only with the heart.', 'Dobrze widzi się tylko sercem.'], { why: ['Ne… que = only, not a negation. The whole line depends on it.', 'Ne… que = tylko, a nie przeczenie. Na tym opiera się całe zdanie.'] }),
    ],
  },
];

const WORKS = [
  {
    id: 'bw01',
    kind: 'fable',
    emoji: '🐜',
    level: 'B1',
    by: 'Jean de La Fontaine',
    year: 1668,
    verse: true,
    title: 'La Cigale et la Fourmi',
    opening: 'La cigale, ayant chanté tout l’été…',
    about: {
      en: 'The first poem most French children learn by heart. Ask any adult for the opening lines and they will go on by themselves. Is the ant wise, or just mean? La Fontaine does not say.',
      pl: 'Pierwszy wiersz, jakiego uczy się na pamięć większość francuskich dzieci. Poproś dowolnego dorosłego o początek, a dalej poleci sam. Czy mrówka jest mądra, czy po prostu skąpa? La Fontaine nie mówi.',
    },
    stanzas: [10, 14, 16],
    sentences: [
      ['La cigale, ayant chanté', 'The cicada, having sung', 'Cykada, która śpiewała'],
      ['Tout l’été,', 'All summer long,', 'przez całe lato,'],
      ['Se trouva fort dépourvue', 'Found herself quite destitute', 'znalazła się w wielkiej biedzie,'],
      ['Quand la bise fut venue :', 'When the north wind had come:', 'gdy nadszedł zimny wiatr:'],
      ['Pas un seul petit morceau', 'Not one single little scrap', 'ani jednego kawałeczka'],
      ['De mouche ou de vermisseau.', 'Of fly or little worm.', 'muchy czy robaczka.'],
      ['Elle alla crier famine', 'She went to cry hunger', 'Poszła wołać z głodu'],
      ['Chez la fourmi, sa voisine,', 'At the house of the ant, her neighbour,', 'do mrówki, swojej sąsiadki,'],
      ['La priant de lui prêter', 'Begging her to lend her', 'prosząc, by jej pożyczyła'],
      ['Quelque grain pour subsister jusqu’à la saison nouvelle.', 'Some grain to live on until the new season.', 'trochę ziarna, by przeżyć do nowej wiosny.'],
      ['« Je vous paierai, lui dit-elle,', '“I will pay you,” she told her,', '„Zapłacę pani — powiedziała —'],
      ['Avant l’août, foi d’animal,', '“Before August, on my word as an animal,', 'przed sierpniem, słowo zwierzęcia,'],
      ['Intérêt et principal. »', 'Interest and principal.”', 'odsetki i kapitał”.'],
      ['La fourmi n’est pas prêteuse : c’est là son moindre défaut.', 'The ant is no lender: that is the least of her faults.', 'Mrówka nie lubi pożyczać: to jej najmniejsza wada.'],
      ['« Que faisiez-vous au temps chaud ? » dit-elle à cette emprunteuse.', '“What were you doing in the warm weather?” she said to this borrower.', '„Co pani robiła, gdy było ciepło?” — spytała pożyczającą.'],
      ['— Nuit et jour à tout venant je chantais, ne vous déplaise.', '— Night and day, to all comers, I sang, if it please you.', '— Dzień i noc śpiewałam każdemu, za przeproszeniem.'],
      ['— Vous chantiez ? j’en suis fort aise :', '— You sang? I am delighted to hear it:', '— Śpiewała pani? Bardzo się cieszę:'],
      ['Eh bien ! dansez maintenant. »', 'Well then! Now dance.”', 'to niech pani teraz zatańczy”.'],
    ],
    glossary: { cigale: 'cicada / cykada', 'ayant chanté': 'having sung / prześpiewawszy', ayant: 'having / mając', 'se trouva': 'found herself / znalazła się', fort: 'very (old); strong / bardzo (dawne); silny', dépourvue: 'without anything / pozbawiona wszystkiego', bise: 'cold north wind (today also: a kiss) / zimny północny wiatr (dziś też: buziak)', morceau: 'piece / kawałek', mouche: 'fly / mucha', vermisseau: 'little worm / robaczek', alla: 'went (aller, passé simple) / poszła (aller)', 'crier famine': 'to complain of hunger / skarżyć się na głód', crier: 'to shout / krzyczeć', famine: 'famine / głód', fourmi: 'ant / mrówka', priant: 'begging (prier) / prosząc (prier)', prêter: 'to lend / pożyczyć (komuś)', grain: 'grain / ziarno', subsister: 'to survive / przeżyć', saison: 'season / pora roku', paierai: 'will pay (payer) / zapłacę (payer)', août: 'August (harvest time) / sierpień (czas żniw)', foi: 'faith (foi de = on my word as) / wiara (foi de = słowo)', animal: 'animal / zwierzę', intérêt: 'interest / odsetki', principal: 'the sum lent / kapitał', prêteuse: 'keen to lend / skora do pożyczania', moindre: 'least / najmniejszy', défaut: 'fault / wada', emprunteuse: 'borrower / pożyczająca', 'à tout venant': 'to all comers / każdemu, kto się nawinął', venant: 'comer / przychodzący', 'ne vous déplaise': 'if you don’t mind / za przeproszeniem', déplaise: 'displease (subjunctive) / nie podoba się', 'fort aise': 'delighted / bardzo rad', aise: 'glad / rad', 'eh bien': 'well then / no to', eh: 'well / no', 'dit-elle': 'she said / powiedziała', 'faisiez-vous': 'were you doing / robiła pani', quelque: 'some / trochę', nuit: 'night / noc' },
    questions: [
      { q: 'Pourquoi la cigale n’a-t-elle rien à manger ?', options: ['On lui a tout volé.', 'Elle a chanté tout l’été.', 'La fourmi a tout mangé.'], answer: 1, at: [0, 1] },
      { q: 'Que propose la cigale ?', options: ['de rembourser avec des intérêts', 'de chanter pour la fourmi', 'de travailler'], answer: 0, at: [10, 11, 12] },
      { q: 'Que veut dire « dansez maintenant » ?', options: ['La fourmi l’invite à une fête.', 'La fourmi refuse de l’aider.', 'La fourmi va jouer de la musique.'], answer: 1, at: [16, 17] },
    ],
  },
  {
    id: 'bw02',
    kind: 'fable',
    emoji: '🐺',
    level: 'B1',
    by: 'Charles Perrault',
    year: 1697,
    title: 'Le Petit Chaperon rouge',
    opening: '« Que vous avez de grands yeux ! »',
    about: {
      en: 'Little Red Riding Hood, a century before the Brothers Grimm. In Perrault there is no hunter and no rescue. The line about the chevillette and the bobinette is known to everyone in France, though few could tell you what those two objects were (a wooden pin and latch).',
      pl: 'Czerwony Kapturek na sto lat przed braćmi Grimm. U Perraulta nie ma ani leśniczego, ani ratunku. Zdanie o chevillette i bobinette zna we Francji każdy, choć mało kto umie powiedzieć, co to było (drewniany kołek i zasuwka).',
    },
    sentences: [
      ['¶ Le Loup ne fut pas longtemps à arriver à la maison de la mère-grand ; il heurte : toc, toc.', 'The Wolf was not long in reaching the grandmother’s house; he knocks: knock, knock.', 'Wilk wkrótce dotarł do domu babci; puka: stuk, stuk.'],
      ['¶ — Qui est là ?', '— Who is there?', '— Kto tam?'],
      ['¶ — C’est votre fille, le petit Chaperon rouge, dit le Loup en contrefaisant sa voix, qui vous apporte une galette et un petit pot de beurre, que ma mère vous envoie.', '— It is your granddaughter, Little Red Riding Hood, said the Wolf, disguising his voice, bringing you a cake and a little pot of butter that my mother sends you.', '— To twoja wnuczka, Czerwony Kapturek — powiedział Wilk, zmieniając głos — niosę ci placek i garnuszek masła, które przysyła mama.'],
      ['¶ La bonne mère-grand, qui était dans son lit, à cause qu’elle se trouvait un peu mal, lui cria : Tire la chevillette, la bobinette cherra.', 'The good grandmother, who was in bed because she was a little unwell, called out: Pull the peg, and the latch will fall.', 'Poczciwa babcia, która leżała w łóżku, bo była trochę niezdrowa, zawołała: Pociągnij za kołeczek, zasuwka opadnie.'],
      ['¶ Le Loup tira la chevillette, et la porte s’ouvrit.', 'The Wolf pulled the peg, and the door opened.', 'Wilk pociągnął za kołeczek i drzwi się otworzyły.'],
      ['Il se jeta sur la bonne femme, et la dévora en moins de rien, car il y avait plus de trois jours qu’il n’avait mangé.', 'He threw himself on the good woman and devoured her in no time, for he had not eaten for more than three days.', 'Rzucił się na staruszkę i pożarł ją w okamgnieniu, bo nie jadł od przeszło trzech dni.'],
      ['¶ […]', '[…]', '[…]'],
      ['¶ — Ma mère-grand, que vous avez de grands bras !', '— Grandmother, what big arms you have!', '— Babciu, jakie masz wielkie ręce!'],
      ['¶ — C’est pour mieux t’embrasser, ma fille !', '— All the better to hug you with, my girl!', '— Żeby cię lepiej uściskać, moje dziecko!'],
      ['¶ — Ma mère-grand, que vous avez de grandes jambes !', '— Grandmother, what big legs you have!', '— Babciu, jakie masz wielkie nogi!'],
      ['¶ — C’est pour mieux courir, mon enfant !', '— All the better to run with, my child!', '— Żeby lepiej biegać, moje dziecko!'],
      ['¶ — Ma mère-grand, que vous avez de grandes oreilles !', '— Grandmother, what big ears you have!', '— Babciu, jakie masz wielkie uszy!'],
      ['¶ — C’est pour mieux écouter, mon enfant !', '— All the better to hear with, my child!', '— Żeby lepiej słyszeć, moje dziecko!'],
      ['¶ — Ma mère-grand, que vous avez de grands yeux !', '— Grandmother, what big eyes you have!', '— Babciu, jakie masz wielkie oczy!'],
      ['¶ — C’est pour mieux te voir, mon enfant !', '— All the better to see you with, my child!', '— Żeby cię lepiej widzieć, moje dziecko!'],
      ['¶ — Ma mère-grand, que vous avez de grandes dents !', '— Grandmother, what big teeth you have!', '— Babciu, jakie masz wielkie zęby!'],
      ['¶ — C’est pour te manger !', '— All the better to eat you with!', '— Żeby cię zjeść!'],
      ['¶ Et, en disant ces mots, ce méchant Loup se jeta sur le petit Chaperon rouge, et la mangea.', 'And, saying these words, this wicked Wolf threw himself on Little Red Riding Hood and ate her.', 'I mówiąc te słowa, zły Wilk rzucił się na Czerwonego Kapturka i ją zjadł.'],
    ],
    glossary: { loup: 'wolf / wilk', 'mère-grand': 'grandmother (old) / babcia (dawne)', heurte: 'knocks / puka', toc: 'knock / stuk', fut: 'was (être, passé simple) / był (être)', chaperon: 'hood / kapturek', contrefaisant: 'disguising / zmieniając, udając', voix: 'voice / głos', apporte: 'brings / niesie', galette: 'flat cake / placek', pot: 'pot / garnuszek', cause: 'cause / przyczyna', cria: 'shouted (crier) / zawołała (crier)', tire: 'pull / pociągnij', tira: 'pulled (tirer) / pociągnął (tirer)', chevillette: 'little peg / kołeczek', bobinette: 'wooden latch / drewniana zasuwka', cherra: 'will fall (choir, an old verb) / opadnie (choir, dawny czasownik)', ouvrit: 'opened (ouvrir) / otworzyły się (ouvrir)', jeta: 'threw (jeter) / rzucił (jeter)', dévora: 'devoured (dévorer) / pożarł (dévorer)', 'en moins de rien': 'in no time / w mig', oreilles: 'ears / uszy', embrasser: 'to hug, to kiss / uściskać, pocałować', mieux: 'better / lepiej', disant: 'saying (dire) / mówiąc (dire)', mangea: 'ate (manger) / zjadł (manger)', longtemps: 'long / długo', méchant: 'wicked / zły' },
    questions: [
      { q: 'Comment le Loup entre-t-il chez la grand-mère ?', options: ['par la fenêtre', 'en imitant la petite fille', 'en cassant la porte'], answer: 1, at: [2] },
      { q: 'Dans « que vous avez de grands yeux », « que » exprime…', options: ['une question', 'la surprise', 'une négation'], answer: 1, at: [13] },
      { q: 'En quoi cette fin est-elle différente de la version connue en Pologne ?', options: ['Personne ne sauve la petite fille.', 'Le loup devient gentil.', 'La grand-mère gagne.'], answer: 0, at: [17] },
    ],
  },
  {
    id: 'bw03',
    kind: 'poem',
    emoji: '🌧️',
    level: 'B1',
    by: 'Paul Verlaine',
    year: 1874,
    verse: true,
    title: 'Il pleure dans mon cœur',
    opening: 'Il pleure dans mon cœur',
    about: {
      en: 'Il pleut is “it is raining”; il pleure, “it is crying”, does not exist in ordinary French. Verlaine invented it, one letter away from the rain. Read it aloud: the poem is mostly sound.',
      pl: 'Il pleut to „pada”; il pleure, „płacze się”, w zwykłej francuszczyźnie nie istnieje. Verlaine wymyślił je o włos od deszczu. Przeczytaj na głos: ten wiersz to przede wszystkim dźwięk.',
    },
    stanzas: [4, 8, 12],
    sentences: [
      ['Il pleure dans mon cœur', 'It weeps in my heart', 'Płacze w moim sercu,'],
      ['Comme il pleut sur la ville ;', 'As it rains on the town;', 'jak pada nad miastem;'],
      ['Quelle est cette langueur', 'What is this languor', 'cóż to za tęsknota'],
      ['Qui pénètre mon cœur ?', 'That pierces my heart?', 'przenika me serce?'],
      ['Ô bruit doux de la pluie', 'O gentle sound of the rain', 'O, cichy szmerze deszczu'],
      ['Par terre et sur les toits !', 'On the ground and on the roofs!', 'na ziemi i na dachach!'],
      ['Pour un cœur qui s’ennuie', 'For a heart that aches with boredom,', 'Dla serca, co się nudzi,'],
      ['Ô le chant de la pluie !', 'O the song of the rain!', 'o, deszczowa pieśni!'],
      ['Il pleure sans raison', 'It weeps without reason', 'Płacze bez powodu'],
      ['Dans ce cœur qui s’écœure.', 'In this heart sick of itself.', 'w tym sercu, co ma siebie dość.'],
      ['Quoi ! nulle trahison ?', 'What! no betrayal?', 'Jak to! żadnej zdrady?'],
      ['Ce deuil est sans raison.', 'This mourning has no reason.', 'Ta żałoba nie ma powodu.'],
      ['C’est bien la pire peine', 'It is the worst pain of all', 'To najgorszy ból:'],
      ['De ne savoir pourquoi,', 'Not to know why,', 'nie wiedzieć, dlaczego'],
      ['Sans amour et sans haine,', 'Without love and without hate,', 'bez miłości i nienawiści'],
      ['Mon cœur a tant de peine !', 'My heart has so much pain!', 'tyle bólu w mym sercu!'],
    ],
    glossary: { pleure: 'cries, weeps / płacze', pleut: 'it is raining / pada', langueur: 'languor / omdlewająca tęsknota', pénètre: 'pierces / przenika', ô: 'O / o', bruit: 'sound, noise / szmer, hałas', doux: 'gentle / łagodny', terre: 'ground / ziemia', toits: 'roofs / dachy', chant: 'song / śpiew', raison: 'reason / powód', écœure: 'is sick at heart / ma siebie dość (dosł. mdli je)', 's’ennuie': 'is bored (s’ennuyer) / nudzi się (s’ennuyer)', nulle: 'no, not one / żadna', trahison: 'betrayal / zdrada', deuil: 'mourning / żałoba', pire: 'worst / najgorszy', peine: 'sorrow / ból, smutek', haine: 'hatred / nienawiść', tant: 'so much / tyle' },
    questions: [
      { q: 'Quel mot ordinaire se cache derrière « il pleure » ?', options: ['il peut', 'il pleut', 'il plaît'], answer: 1, at: [0, 1] },
      { q: 'Pourquoi le poète est-il triste ?', options: ['à cause d’une trahison', 'à cause d’un deuil', 'il ne le sait pas'], answer: 2, at: [8] },
      { q: 'Quelle est « la pire peine » ?', options: ['la pluie', 'souffrir sans savoir pourquoi', 'la haine'], answer: 1, at: [12, 13] },
    ],
  },
  {
    id: 'bw04',
    kind: 'poem',
    emoji: '🌄',
    level: 'B1',
    by: 'Victor Hugo',
    year: 1856,
    verse: true,
    title: 'Demain, dès l’aube…',
    opening: 'Demain, dès l’aube…',
    about: {
      en: 'It begins like a lovers’ meeting. Read to the last two lines before you decide who “tu” is. Hugo’s daughter Léopoldine drowned in the Seine at nineteen, a few months after her wedding.',
      pl: 'Zaczyna się jak spotkanie zakochanych. Zanim zdecydujesz, kim jest „tu”, doczytaj do dwóch ostatnich wersów. Córka Hugo, Léopoldine, utonęła w Sekwanie w wieku dziewiętnastu lat, kilka miesięcy po ślubie.',
    },
    stanzas: [4, 8],
    sentences: [
      ['Demain, dès l’aube, à l’heure où blanchit la campagne,', 'Tomorrow, at dawn, at the hour when the countryside whitens,', 'Jutro o świcie, w godzinie, gdy bieleją pola,'],
      ['Je partirai. Vois-tu, je sais que tu m’attends.', 'I will leave. You see, I know you are waiting for me.', 'wyruszę. Widzisz, wiem, że na mnie czekasz.'],
      ['J’irai par la forêt, j’irai par la montagne.', 'I will go through the forest, I will go over the mountain.', 'Pójdę przez las, pójdę przez góry.'],
      ['Je ne puis demeurer loin de toi plus longtemps.', 'I cannot stay far from you any longer.', 'Nie mogę dłużej być z dala od ciebie.'],
      ['Je marcherai les yeux fixés sur mes pensées,', 'I will walk with my eyes fixed on my thoughts,', 'Pójdę ze wzrokiem utkwionym w swoje myśli,'],
      ['Sans rien voir au dehors, sans entendre aucun bruit,', 'Seeing nothing around me, hearing no sound,', 'nic wokół nie widząc, nie słysząc żadnego dźwięku,'],
      ['Seul, inconnu, le dos courbé, les mains croisées,', 'Alone, unknown, back bent, hands crossed,', 'sam, nieznany, zgarbiony, ze splecionymi dłońmi,'],
      ['Triste, et le jour pour moi sera comme la nuit.', 'Sad, and the day for me will be like the night.', 'smutny, a dzień będzie mi jak noc.'],
      ['Je ne regarderai ni l’or du soir qui tombe,', 'I will not look at the gold of the falling evening,', 'Nie spojrzę ani na złoto zapadającego wieczoru,'],
      ['Ni les voiles au loin descendant vers Harfleur,', 'Nor at the distant sails going down towards Harfleur,', 'ani na dalekie żagle płynące ku Harfleur,'],
      ['Et quand j’arriverai, je mettrai sur ta tombe', 'And when I arrive, I will place on your grave', 'a gdy dotrę, położę na twoim grobie'],
      ['Un bouquet de houx vert et de bruyère en fleur.', 'A bouquet of green holly and heather in bloom.', 'bukiet zielonego ostrokrzewu i kwitnącego wrzosu.'],
    ],
    glossary: { 'dès l’aube': 'at dawn / o świcie', aube: 'dawn / świt', blanchit: 'turns white (blanchir) / bieleje (blanchir)', 'vois-tu': 'you see / widzisz', attends: 'are waiting for / czekasz na', irai: 'will go (aller) / pójdę (aller)', puis: 'can (literary for peux) / mogę (literackie peux)', demeurer: 'to stay / pozostawać', longtemps: 'long / długo', fixés: 'fixed / utkwione', pensées: 'thoughts / myśli', 'au dehors': 'outside / na zewnątrz', dehors: 'outside / na zewnątrz', bruit: 'sound / dźwięk', inconnu: 'unknown / nieznany', courbé: 'bent / zgarbiony', croisées: 'crossed / skrzyżowane', or: 'gold / złoto', voiles: 'sails / żagle', descendant: 'going down / płynące w dół', Harfleur: 'a port near Le Havre / port koło Hawru', arriverai: 'will arrive / dotrę', tombe: 'falls; grave / zapada; grób', bouquet: 'bouquet / bukiet', houx: 'holly / ostrokrzew', bruyère: 'heather / wrzos', partirai: 'will leave / wyruszę', regarderai: 'will look at / spojrzę', mettrai: 'will put / położę', marcherai: 'will walk / pójdę', dos: 'back / plecy' },
    questions: [
      { q: 'À qui le poète parle-t-il ?', options: ['à sa femme', 'à sa fille morte', 'à un ami en voyage'], answer: 1, at: [10] },
      { q: 'Quel mot révèle la vérité ?', options: ['forêt', 'tombe', 'voiles'], answer: 1, at: [10] },
      { q: 'Pourquoi ne regarde-t-il pas le paysage ?', options: ['Il fait nuit.', 'Il est tout à sa douleur.', 'Il connaît déjà le chemin.'], answer: 1, at: [4, 5] },
    ],
  },
  {
    id: 'bw05',
    kind: 'poem',
    emoji: '⛵',
    level: 'B2',
    by: 'Charles Baudelaire',
    year: 1857,
    verse: true,
    title: 'L’Invitation au voyage',
    opening: 'Là, tout n’est qu’ordre et beauté',
    about: {
      en: 'A journey nobody actually takes. The country is probably a dreamed-up Holland, with its canals and ships from the East. The refrain, luxe, calme et volupté, became the title of a painting by Matisse.',
      pl: 'Podróż, w którą nikt nie wyrusza. Kraj to zapewne wymarzona Holandia, z kanałami i statkami ze Wschodu. Refren „luxe, calme et volupté” stał się tytułem obrazu Matisse’a.',
    },
    stanzas: [12, 14, 26, 28, 40],
    sentences: [
      ['Mon enfant, ma sœur,', 'My child, my sister,', 'Dziecko moje, siostro,'],
      ['Songe à la douceur', 'Dream of the sweetness', 'pomyśl, jaka słodycz'],
      ['D’aller là-bas vivre ensemble !', 'Of going there to live together!', 'pojechać tam i żyć razem!'],
      ['Aimer à loisir,', 'To love at leisure,', 'Kochać do woli,'],
      ['Aimer et mourir', 'To love and to die', 'kochać i umrzeć'],
      ['Au pays qui te ressemble !', 'In the land that is like you!', 'w kraju, co podobny do ciebie!'],
      ['Les soleils mouillés', 'The watery suns', 'Wilgotne słońca'],
      ['De ces ciels brouillés', 'Of those hazy skies', 'tych mglistych niebios'],
      ['Pour mon esprit ont les charmes', 'Have for my spirit the charms,', 'mają dla mej duszy czar'],
      ['Si mystérieux', 'So mysterious,', 'tak tajemniczy'],
      ['De tes traîtres yeux,', 'Of your treacherous eyes,', 'twoich zdradliwych oczu,'],
      ['Brillant à travers leurs larmes.', 'Shining through their tears.', 'błyszczących przez łzy.'],
      ['Là, tout n’est qu’ordre et beauté,', 'There, all is but order and beauty,', 'Tam wszystko jest tylko ładem i pięknem,'],
      ['Luxe, calme et volupté.', 'Luxury, calm and delight.', 'przepychem, spokojem, rozkoszą.'],
      ['Des meubles luisants,', 'Gleaming furniture,', 'Lśniące meble,'],
      ['Polis par les ans,', 'Polished by the years,', 'wygładzone przez lata,'],
      ['Décoreraient notre chambre ;', 'Would adorn our room;', 'zdobiłyby nasz pokój;'],
      ['Les plus rares fleurs', 'The rarest flowers', 'najrzadsze kwiaty,'],
      ['Mêlant leurs odeurs', 'Mingling their scents', 'mieszające swe wonie'],
      ['Aux vagues senteurs de l’ambre,', 'With the faint fragrance of amber,', 'z niejasnym zapachem ambry,'],
      ['Les riches plafonds,', 'The rich ceilings,', 'bogate sufity,'],
      ['Les miroirs profonds,', 'The deep mirrors,', 'głębokie lustra,'],
      ['La splendeur orientale,', 'The splendour of the East,', 'wschodni przepych:'],
      ['Tout y parlerait', 'Everything there would speak', 'wszystko mówiłoby tam'],
      ['À l’âme en secret', 'In secret to the soul', 'duszy w tajemnicy'],
      ['Sa douce langue natale.', 'Its sweet native tongue.', 'jej słodką mową ojczystą.'],
      ['Là, tout n’est qu’ordre et beauté,', 'There, all is but order and beauty,', 'Tam wszystko jest tylko ładem i pięknem,'],
      ['Luxe, calme et volupté.', 'Luxury, calm and delight.', 'przepychem, spokojem, rozkoszą.'],
      ['Vois sur ces canaux', 'See on those canals', 'Spójrz: na tych kanałach'],
      ['Dormir ces vaisseaux', 'Those ships asleep', 'śpią te okręty'],
      ['Dont l’humeur est vagabonde ;', 'Whose mood is to wander;', 'o włóczęgowskiej duszy;'],
      ['C’est pour assouvir', 'It is to satisfy', 'to żeby zaspokoić'],
      ['Ton moindre désir', 'Your slightest desire', 'twoje najmniejsze pragnienie,'],
      ['Qu’ils viennent du bout du monde.', 'That they come from the ends of the earth.', 'przypływają z końca świata.'],
      ['— Les soleils couchants', '— The setting suns', '— Zachodzące słońca'],
      ['Revêtent les champs,', 'Clothe the fields,', 'odziewają pola,'],
      ['Les canaux, la ville entière,', 'The canals, the whole town,', 'kanały, całe miasto'],
      ['D’hyacinthe et d’or ;', 'In hyacinth and gold;', 'w hiacynt i złoto;'],
      ['Le monde s’endort', 'The world falls asleep', 'świat zasypia'],
      ['Dans une chaude lumière.', 'In a warm light.', 'w ciepłym świetle.'],
      ['Là, tout n’est qu’ordre et beauté,', 'There, all is but order and beauty,', 'Tam wszystko jest tylko ładem i pięknem,'],
      ['Luxe, calme et volupté.', 'Luxury, calm and delight.', 'przepychem, spokojem, rozkoszą.'],
    ],
    glossary: { meubles: 'furniture / meble', luisants: 'gleaming / lśniące', polis: 'polished / wypolerowane', décoreraient: 'would adorn / zdobiłyby', rares: 'rare / rzadkie', mêlant: 'mingling (mêler) / mieszając (mêler)', odeurs: 'scents / zapachy', vagues: 'faint, vague / niejasne', senteurs: 'fragrances / wonie', ambre: 'amber(gris) / ambra', riches: 'rich / bogate', plafonds: 'ceilings / sufity', miroirs: 'mirrors / lustra', profonds: 'deep / głębokie', splendeur: 'splendour / przepych', orientale: 'of the East / wschodnia', âme: 'soul / dusza', secret: 'secret / tajemnica', douce: 'sweet / słodka', natale: 'native / ojczysta', songe: 'dream, think (songer) / pomyśl (songer)', douceur: 'sweetness / słodycz', 'là-bas': 'over there / tam', 'à loisir': 'at leisure / do woli', loisir: 'leisure / wolny czas', mourir: 'to die / umrzeć', ressemble: 'resembles / jest podobny', soleils: 'suns / słońca', mouillés: 'wet / wilgotne', ciels: 'skies (in painting) / nieba (w malarstwie)', brouillés: 'hazy / zamglone', esprit: 'spirit, mind / duch, umysł', charmes: 'charms / uroki', mystérieux: 'mysterious / tajemnicze', traîtres: 'treacherous / zdradzieckie', brillant: 'shining / błyszczące', travers: 'through (à travers) / przez (à travers)', larmes: 'tears / łzy', ordre: 'order / ład', beauté: 'beauty / piękno', luxe: 'luxury / przepych', calme: 'calm / spokój', volupté: 'delight, sensual pleasure / rozkosz', canaux: 'canals / kanały', vaisseaux: 'ships / okręty', humeur: 'mood / nastrój', vagabonde: 'wandering / włóczęgowska', assouvir: 'to satisfy / zaspokoić', moindre: 'slightest / najmniejszy', désir: 'desire / pragnienie', bout: 'end / koniec', couchants: 'setting / zachodzące', revêtent: 'clothe (revêtir) / odziewają (revêtir)', hyacinthe: 'hyacinth (a purple-blue) / hiacynt (fioletowy błękit)', or: 'gold / złoto', 's’endort': 'falls asleep (s’endormir) / zasypia (s’endormir)', endort: 'falls asleep / zasypia', lumière: 'light / światło', si: 'so / tak' },
    questions: [
      { q: 'Que signifie « tout n’est qu’ordre et beauté » ?', options: ['Il n’y a ni ordre ni beauté.', 'Il n’y a rien d’autre que l’ordre et la beauté.', 'L’ordre détruit la beauté.'], answer: 1, at: [12] },
      { q: 'À quoi le poète compare-t-il le paysage ?', options: ['à la femme aimée', 'à un tableau', 'à la mort'], answer: 0, at: [5] },
      { q: 'Pourquoi les vaisseaux sont-ils venus ?', options: ['pour repartir en guerre', 'pour satisfaire les désirs de la femme', 'à cause de la tempête'], answer: 1, at: [31, 32, 33] },
    ],
  },
  {
    id: 'bw06',
    kind: 'novel',
    emoji: '💎',
    level: 'B2',
    by: 'Guy de Maupassant',
    year: 1884,
    title: 'La Parure',
    opening: '« Que veux-tu que je fasse de cela ? »',
    about: {
      en: 'The start of the most famous French short story. Mathilde, a clerk’s wife who dreams of riches, will borrow a necklace for one evening and pay for it for ten years. The whole story takes half an hour to read and has a last line you will not forget.',
      pl: 'Początek najsłynniejszego francuskiego opowiadania. Matylda, żona urzędnika, marząca o bogactwie, pożyczy na jeden wieczór naszyjnik i będzie za niego płacić dziesięć lat. Całość czyta się pół godziny, a ostatniego zdania się nie zapomina.',
    },
    sentences: [
      ['¶ C’était une de ces jolies et charmantes filles, nées, comme par une erreur du destin, dans une famille d’employés.', 'She was one of those pretty and charming girls born, as if by an error of fate, into a family of clerks.', 'Była to jedna z tych ładnych, uroczych dziewcząt, zrodzonych, jakby przez pomyłkę losu, w rodzinie urzędniczej.'],
      ['Elle n’avait pas de dot, pas d’espérances, aucun moyen d’être connue, comprise, aimée, épousée par un homme riche et distingué ; et elle se laissa marier avec un petit commis du ministère de l’instruction publique.', 'She had no dowry, no expectations, no means of being known, understood, loved, married by a rich and distinguished man; and she let herself be married to a minor clerk at the Ministry of Public Instruction.', 'Nie miała posagu, nie miała widoków, żadnego sposobu, by poznał ją, zrozumiał, pokochał i poślubił człowiek bogaty i dystyngowany; dała się więc wydać za drobnego urzędnika ministerstwa oświaty.'],
      ['¶ […] Elle n’avait pas de toilettes, pas de bijoux, rien.', '[…] She had no fine dresses, no jewels, nothing.', '[…] Nie miała strojów, nie miała klejnotów, niczego.'],
      ['Et elle n’aimait que cela ; elle se sentait faite pour cela.', 'And she loved nothing else; she felt made for that.', 'A tylko to kochała; czuła, że do tego została stworzona.'],
      ['¶ […] Or, un soir, son mari rentra, l’air glorieux, et tenant à la main une large enveloppe.', '[…] Now, one evening, her husband came home looking triumphant and holding a large envelope in his hand.', '[…] Otóż pewnego wieczoru mąż wrócił do domu z miną triumfatora, trzymając w ręku dużą kopertę.'],
      ['¶ — Tiens, dit-il, voici quelque chose pour toi.', '— There, he said, here is something for you.', '— Masz — powiedział — to coś dla ciebie.'],
      ['¶ Elle déchira vivement le papier et en tira une carte […].', 'She quickly tore the paper open and drew out a card […].', 'Żywo rozdarła papier i wyjęła z niego kartę […].'],
      ['¶ Au lieu d’être ravie, comme l’espérait son mari, elle jeta avec dépit l’invitation sur la table, murmurant :', 'Instead of being delighted, as her husband had hoped, she threw the invitation on the table in vexation, murmuring:', 'Zamiast się ucieszyć, jak miał nadzieję mąż, z rozdrażnieniem rzuciła zaproszenie na stół, szepcząc:'],
      ['¶ — Que veux-tu que je fasse de cela ?', '— What do you want me to do with that?', '— I co ja mam z tym zrobić?'],
      ['¶ — Mais, ma chérie, je pensais que tu serais contente.', '— But, my dear, I thought you would be pleased.', '— Ależ kochanie, myślałem, że się ucieszysz.'],
      ['Tu ne sors jamais, et c’est une occasion, cela, une belle !', 'You never go out, and this is an opportunity, a fine one!', 'Nigdy nigdzie nie wychodzisz, a to jest okazja, i to jaka!'],
      ['¶ […] Elle le regardait d’un œil irrité, et elle déclara avec impatience :', '[…] She was looking at him with an irritated eye, and she declared impatiently:', '[…] Patrzyła na niego z irytacją i oświadczyła zniecierpliwiona:'],
      ['¶ — Que veux-tu que je me mette sur le dos pour aller là ?', '— And what do you expect me to put on my back to go there?', '— A co ja mam na siebie włożyć, żeby tam pójść?'],
      ['¶ Il n’y avait pas songé ; il balbutia :', 'He had not thought of that; he stammered:', 'O tym nie pomyślał; wyjąkał:'],
      ['¶ — Mais la robe avec laquelle tu vas au théâtre. Elle me semble très bien, à moi…', '— Why, the dress you go to the theatre in. It seems very nice to me…', '— No, ta suknia, w której chodzisz do teatru. Mnie się wydaje bardzo ładna…'],
      ['¶ Il se tut, stupéfait, éperdu, en voyant que sa femme pleurait.', 'He fell silent, dumbfounded, distraught, on seeing that his wife was crying.', 'Zamilkł, osłupiały, zrozpaczony, widząc, że żona płacze.'],
    ],
    glossary: { charmantes: 'charming / urocze', nées: 'born / urodzone', erreur: 'mistake / pomyłka', destin: 'fate / los', employés: 'clerks / urzędnicy', dot: 'dowry / posag', espérances: 'expectations (of money) / widoki (na spadek)', moyen: 'means / sposób', connue: 'known / znana', comprise: 'understood / zrozumiana', épousée: 'married / poślubiona', riche: 'rich / bogaty', distingué: 'distinguished / dystyngowany', laissa: 'let (laisser) / pozwoliła (laisser)', commis: 'clerk / urzędnik', ministère: 'ministry / ministerstwo', instruction: 'education / oświata', publique: 'public / publiczna', toilettes: 'fine clothes (old) / stroje (dawne)', bijoux: 'jewels / klejnoty', sentait: 'felt (sentir) / czuła (sentir)', faite: 'made / stworzona', or: 'now (connector) / otóż', rentra: 'came home (rentrer) / wrócił (rentrer)', 'l’air': 'looking / z miną', air: 'look / mina', glorieux: 'triumphant / triumfujący', tenant: 'holding / trzymając', large: 'wide, big / duża', enveloppe: 'envelope / koperta', tiens: 'here, take it / masz', 'dit-il': 'he said / powiedział', voici: 'here is / oto', déchira: 'tore (déchirer) / rozdarła (déchirer)', vivement: 'quickly / żywo', papier: 'paper / papier', tira: 'drew out (tirer) / wyjęła (tirer)', lieu: 'place (au lieu de = instead of) / miejsce (au lieu de = zamiast)', ravie: 'delighted / zachwycona', espérait: 'hoped / miał nadzieję', jeta: 'threw (jeter) / rzuciła (jeter)', dépit: 'vexation / rozdrażnienie', invitation: 'invitation / zaproszenie', murmurant: 'murmuring / szepcząc', 'veux-tu': 'do you want / chcesz', fasse: 'do (faire, subjonctif) / robiła (faire)', chérie: 'darling / kochanie', sors: 'go out / wychodzisz', occasion: 'opportunity / okazja', irrité: 'irritated / zirytowany', déclara: 'declared / oświadczyła', impatience: 'impatience / zniecierpliwienie', mette: 'put (mettre, subjonctif) / włożyła (mettre)', dos: 'back / plecy', songé: 'thought / pomyślał', balbutia: 'stammered / wyjąkał', laquelle: 'which / której', semble: 'seems / wydaje się', tut: 'fell silent (se taire) / zamilkł (se taire)', stupéfait: 'dumbfounded / osłupiały', éperdu: 'distraught / zrozpaczony', voyant: 'seeing / widząc', par: 'by / przez' },
    questions: [
      { q: 'Pourquoi Mathilde est-elle malheureuse ?', options: ['Son mari est méchant.', 'Elle rêve d’une vie de luxe.', 'Elle est malade.'], answer: 1, at: [2, 3] },
      { q: 'Quelle réaction le mari attendait-il ?', options: ['la joie', 'la colère', 'l’indifférence'], answer: 0, at: [7] },
      { q: 'Quel est le vrai problème de Mathilde ce soir-là ?', options: ['Elle n’aime pas le ministre.', 'Elle n’a rien d’élégant à porter.', 'Elle est fatiguée.'], answer: 1, at: [12] },
    ],
  },
  {
    id: 'bw07',
    kind: 'novel',
    emoji: '🛍️',
    level: 'C1',
    by: 'Émile Zola',
    year: 1883,
    title: 'Au Bonheur des Dames',
    opening: 'Denise était venue à pied',
    about: {
      en: 'A girl from the provinces, twenty years old, sees her first department store. Zola took hundreds of pages of notes at Le Bon Marché, which is still open today. Watch how the sentence walks into Paris with her.',
      pl: 'Dwudziestoletnia dziewczyna z prowincji pierwszy raz widzi dom towarowy. Zola zrobił setki stron notatek w Le Bon Marché, który działa do dziś. Zwróć uwagę, jak zdanie wchodzi do Paryża razem z nią.',
    },
    sentences: [
      ['¶ Denise était venue à pied de la gare Saint-Lazare, où un train de Cherbourg l’avait débarquée avec ses deux frères, après une nuit passée sur la dure banquette d’un wagon de troisième classe.', 'Denise had come on foot from Saint-Lazare station, where a train from Cherbourg had set her down with her two brothers, after a night spent on the hard bench of a third-class carriage.', 'Denise przyszła pieszo z dworca Saint-Lazare, gdzie wysadził ją wraz z dwoma braćmi pociąg z Cherbourga, po nocy spędzonej na twardej ławce wagonu trzeciej klasy.'],
      ['Elle tenait par la main Pépé, et Jean la suivait, tous les trois brisés du voyage, effarés et perdus au milieu du vaste Paris, le nez levé sur les maisons, demandant à chaque carrefour la rue de la Michodière, dans laquelle leur oncle Baudu demeurait.', 'She was holding Pépé by the hand, and Jean was following her, all three worn out by the journey, bewildered and lost in the middle of vast Paris, noses raised towards the houses, asking at every crossroads for the rue de la Michodière, where their uncle Baudu lived.', 'Trzymała za rękę Pépé, a Jean szedł za nią; wszyscy troje połamani podróżą, oszołomieni i zagubieni pośród ogromnego Paryża, z nosami zadartymi ku domom, na każdym skrzyżowaniu pytali o ulicę de la Michodière, przy której mieszkał ich wuj Baudu.'],
      ['Mais, comme elle débouchait enfin sur la place Gaillon, la jeune fille s’arrêta net de surprise.', 'But, as she came out at last onto the place Gaillon, the girl stopped dead in surprise.', 'Lecz gdy wyszła wreszcie na plac Gaillon, dziewczyna stanęła jak wryta ze zdumienia.'],
      ['¶ — Oh ! dit-elle, regarde un peu, Jean !', '— Oh! she said, just look at that, Jean!', '— Och! — powiedziała — popatrz tylko, Jean!'],
      ['¶ Et ils restèrent plantés, serrés les uns contre les autres, tout en noir, achevant les vieux vêtements du deuil de leur père.', 'And they stood there rooted to the spot, huddled together, all in black, wearing out the old clothes from their mourning for their father.', 'I stali jak wrośnięci w ziemię, przytuleni do siebie, cali na czarno, donaszając stare ubrania z żałoby po ojcu.'],
      ['¶ […] — Ah bien ! reprit-elle après un silence, en voilà un magasin !', '[…] — Well! she went on after a silence, now that’s what I call a shop!', '[…] — No! — podjęła po chwili milczenia — to dopiero sklep!'],
      ['¶ C’était, à l’encoignure de la rue de la Michodière et de la rue Neuve-Saint-Augustin, un magasin de nouveautés dont les étalages éclataient en notes vives, dans la douce et pâle journée d’octobre.', 'It was, at the corner of the rue de la Michodière and the rue Neuve-Saint-Augustin, a drapery store whose displays burst out in bright notes in the mild, pale October day.', 'Był to, na rogu ulic de la Michodière i Neuve-Saint-Augustin, sklep z nowościami, którego wystawy wybuchały żywymi barwami w łagodny, blady październikowy dzień.'],
      ['Huit heures sonnaient à Saint-Roch, il n’y avait sur les trottoirs que le Paris matinal, les employés filant à leurs bureaux et les ménagères courant les boutiques.', 'Eight o’clock was striking at Saint-Roch; on the pavements there was only the Paris of early morning, clerks hurrying to their offices and housewives doing the rounds of the shops.', 'U Świętego Rocha biła ósma; na chodnikach był tylko Paryż poranny: urzędnicy pędzący do biur i gospodynie biegające po sklepach.'],
    ],
    glossary: { 'dit-elle': 'she said / powiedziała', restèrent: 'stayed (rester) / zostali (rester)', plantés: 'rooted to the spot / jak wrośnięci', serrés: 'huddled / przytuleni', contre: 'against / przy', achevant: 'finishing off / kończąc, donaszając', deuil: 'mourning / żałoba', 'reprit-elle': 'she went on / podjęła', silence: 'silence / milczenie', 'en voilà un': 'now that’s a… / to dopiero…', encoignure: 'corner (old) / róg (dawne)', nouveautés: 'new fashions / nowości', étalages: 'displays / wystawy', éclataient: 'burst out / wybuchały', notes: 'notes / nuty', vives: 'bright / żywe', douce: 'mild / łagodny', pâle: 'pale / blady', octobre: 'October / październik', sonnaient: 'were striking / biły', trottoirs: 'pavements / chodniki', matinal: 'of the early morning / poranny', employés: 'clerks / urzędnicy', filant: 'hurrying / pędzący', ménagères: 'housewives / gospodynie domowe', courant: 'running (round) / biegając po', boutiques: 'shops / sklepy', 'Saint-Roch': 'a Paris church / kościół w Paryżu', 'Neuve-Saint-Augustin': 'a Paris street / ulica w Paryżu', débarquée: 'set down / wysadził', dure: 'hard / twarda', banquette: 'bench seat / ławka', wagon: 'carriage / wagon', classe: 'class / klasa', tenait: 'was holding / trzymała', suivait: 'was following (suivre) / szedł za (suivre)', brisés: 'broken, worn out / połamani', effarés: 'bewildered / oszołomieni', milieu: 'middle / środek', vaste: 'vast / ogromny', levé: 'raised / zadarty', demandant: 'asking / pytając', carrefour: 'crossroads / skrzyżowanie', laquelle: 'which / której', oncle: 'uncle / wuj', demeurait: 'lived / mieszkał', débouchait: 'came out / wychodziła', enfin: 'at last / wreszcie', arrêta: 'stopped (s’arrêter) / zatrzymała się (s’arrêter)', net: 'dead, abruptly / nagle', surprise: 'surprise / zdumienie', 'Saint-Lazare': 'a station in Paris / dworzec w Paryżu', Cherbourg: 'a port in Normandy / port w Normandii', Denise: 'a woman’s name / imię żeńskie', Pépé: 'the little brother’s nickname / przydomek młodszego brata', Jean: 'a man’s name / imię męskie', Michodière: 'a Paris street / ulica w Paryżu', Baudu: 'a surname / nazwisko', Gaillon: 'a Paris square / plac w Paryżu', passée: 'spent / spędzona', perdus: 'lost / zagubieni' },
    questions: [
      { q: 'Comment les trois jeunes gens ont-ils voyagé ?', options: ['confortablement', 'de façon pauvre et fatigante', 'en voiture'], answer: 1, at: [0] },
      { q: 'Que cherchent-ils dans Paris ?', options: ['la gare', 'un magasin', 'la maison de leur oncle'], answer: 2, at: [1] },
      { q: 'Pourquoi sont-ils habillés en noir ?', options: ['C’est la mode.', 'Leur père est mort.', 'Ils travaillent dans un magasin.'], answer: 1, at: [4] },
      { q: 'Que signifie « s’arrêta net » ?', options: ['s’arrêta brusquement', 's’arrêta proprement', 'ralentit'], answer: 0, at: [2] },
    ],
  },
  {
    id: 'bw08',
    kind: 'novel',
    emoji: '🕯️',
    level: 'C1',
    by: 'Marcel Proust',
    year: 1913,
    title: 'Du côté de chez Swann',
    opening: 'Longtemps, je me suis couché de bonne heure.',
    about: {
      en: 'Eight plain words open one of the longest novels ever written; then the sentences begin to grow. Don’t hunt for every noun. Let the sentence carry you to its full stop, then read it again.',
      pl: 'Osiem prostych słów otwiera jedną z najdłuższych powieści świata, a potem zdania zaczynają rosnąć. Nie poluj na każdy rzeczownik. Pozwól zdaniu donieść cię do kropki, a potem przeczytaj je jeszcze raz.',
    },
    sentences: [
      ['¶ Longtemps, je me suis couché de bonne heure.', 'For a long time, I went to bed early.', 'Przez długi czas kładłem się spać wcześnie.'],
      ['Parfois, à peine ma bougie éteinte, mes yeux se fermaient si vite que je n’avais pas le temps de me dire : « Je m’endors. »', 'Sometimes, my candle barely out, my eyes would close so quickly that I had no time to tell myself: “I’m falling asleep.”', 'Czasem, ledwie zgasła świeca, oczy zamykały mi się tak szybko, że nie miałem czasu powiedzieć sobie: „Zasypiam”.'],
      ['Et, une demi-heure après, la pensée qu’il était temps de chercher le sommeil m’éveillait ; je voulais poser le volume que je croyais avoir encore dans les mains et souffler ma lumière ;', 'And, half an hour later, the thought that it was time to look for sleep would wake me; I wanted to put down the volume I thought I still had in my hands and blow out my light;', 'A pół godziny później budziła mnie myśl, że czas już poszukać snu; chciałem odłożyć tom, który, jak sądziłem, wciąż trzymałem w rękach, i zdmuchnąć światło;'],
      ['je n’avais pas cessé en dormant de faire des réflexions sur ce que je venais de lire, mais ces réflexions avaient pris un tour un peu particulier ;', 'I had not ceased, while sleeping, to reflect on what I had just been reading, but these reflections had taken a rather peculiar turn;', 'śpiąc, nie przestawałem rozmyślać o tym, co właśnie przeczytałem, ale myśli te przybrały nieco osobliwy obrót;'],
      ['il me semblait que j’étais moi-même ce dont parlait l’ouvrage : une église, un quatuor, la rivalité de François Ier et de Charles-Quint.', 'it seemed to me that I myself was what the book was about: a church, a quartet, the rivalry of Francis I and Charles V.', 'zdawało mi się, że to ja sam jestem tym, o czym mówiło dzieło: kościołem, kwartetem, rywalizacją Franciszka I z Karolem V.'],
    ],
    glossary: { longtemps: 'for a long time / przez długi czas', 'de bonne heure': 'early / wcześnie', parfois: 'sometimes / czasem', 'à peine': 'hardly / ledwie', peine: 'pain (à peine = hardly) / ból (à peine = ledwie)', bougie: 'candle / świeca', éteinte: 'put out / zgaszona', vite: 'quickly / szybko', endors: 'am falling asleep / zasypiam', demi: 'half / pół', 'demi-heure': 'half an hour / pół godziny', pensée: 'thought / myśl', sommeil: 'sleep / sen', éveillait: 'woke / budziła', poser: 'to put down / odłożyć', volume: 'volume, book / tom', croyais: 'believed / sądziłem', souffler: 'to blow out / zdmuchnąć', lumière: 'light / światło', cessé: 'stopped / przestałem', dormant: 'sleeping / śpiąc', réflexions: 'reflections / rozmyślania', tour: 'turn / obrót', particulier: 'peculiar / osobliwy', semblait: 'seemed / zdawało się', 'moi-même': 'myself / ja sam', ouvrage: 'work, book / dzieło', quatuor: 'quartet / kwartet', rivalité: 'rivalry / rywalizacja', François: 'Francis / Franciszek', Ier: 'the First / Pierwszy', 'Charles-Quint': 'Emperor Charles V / cesarz Karol V', pris: 'taken / przybrały', église: 'church / kościół' },
    questions: [
      { q: 'Pourquoi le narrateur se réveille-t-il ?', options: ['Il entend un bruit.', 'Il pense qu’il est temps de s’endormir.', 'La lumière le dérange.'], answer: 1, at: [2] },
      { q: 'À quoi s’identifie-t-il dans son demi-sommeil ?', options: ['au sujet de son livre', 'à un musicien', 'à un roi de France'], answer: 0, at: [4] },
      { q: '« De bonne heure » signifie…', options: ['heureux', 'tôt', 'à l’heure'], answer: 1, at: [0] },
    ],
  },
];

export const BEYOND = { guides: GUIDES, works: WORKS };
