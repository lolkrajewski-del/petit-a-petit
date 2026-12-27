// Italian grammar lessons that the exams of each level ask for and the first lists did not have
// (same format as grammar.js; their longer explanations are in explain-more.js).

export const LESSONS = [
  {
    id: 'g53',
    emoji: '👉',
    after: 'n08',
    title: { pl: 'Questo i quello: ten i tamten', en: 'This & that' },
    body: `
<div class="callout tip">📌 <b>Najkrócej:</b> <b class="say">questo</b> to „ten” tutaj, <b class="say">quello</b> to „tamten” dalej. <b class="say">Questo</b> zmienia końcówkę jak zwykły przymiotnik, a <b class="say">quello</b> przed rzeczownikiem zachowuje się jak rodzajnik: <b class="say">quel libro, quella casa, quegli amici</b>.</div>
<h3>Questo: cztery końcówki</h3>
<table>
<tr><th></th><th>jeden</th><th>kilka</th></tr>
<tr><td>męski</td><td><b class="say">questo libro</b></td><td><b class="say">questi libri</b></td></tr>
<tr><td>żeński</td><td><b class="say">questa casa</b></td><td><b class="say">queste case</b></td></tr>
</table>
<p>Przed samogłoską „o” i „a” wypadają: <b class="say">quest’anno</b> — <i>w tym roku</i>, <b class="say">quest’estate</b> — <i>tego lata</i>.</p>
<h3>Quello: patrz na rodzajnik</h3>
<table>
<tr><th>rodzajnik</th><th>tamten</th><th>po polsku</th></tr>
<tr><td>il libro</td><td><b class="say">quel libro</b></td><td>tamta książka</td></tr>
<tr><td>lo zaino</td><td><b class="say">quello zaino</b></td><td>tamten plecak</td></tr>
<tr><td>l’uomo</td><td><b class="say">quell’uomo</b></td><td>tamten mężczyzna</td></tr>
<tr><td>la casa</td><td><b class="say">quella casa</b></td><td>tamten dom</td></tr>
<tr><td>i ragazzi</td><td><b class="say">quei ragazzi</b></td><td>tamci chłopcy</td></tr>
<tr><td>gli amici</td><td><b class="say">quegli amici</b></td><td>tamci przyjaciele</td></tr>
<tr><td>le scarpe</td><td><b class="say">quelle scarpe</b></td><td>tamte buty</td></tr>
</table>
<p>Jeśli znasz rodzajnik, znasz i <b class="say">quello</b>: końcówki są te same. <b>il → quel, i → quei, gli → quegli</b>.</p>
<h3>Bez rzeczownika</h3>
<p>Gdy rzeczownika nie ma, są tylko cztery formy: <b class="say">quello, quella, quelli, quelle</b>. <b class="say">Quale borsa? Quella rossa.</b> — <i>Która torebka? Tamta czerwona.</i></p>
<div class="callout pl">🇵🇱 Po polsku „ten” i „tamten” też zgadzają się z rzeczownikiem: <i>ta książka, ten dom</i>. Pamiętaj tylko, że rodzaj bywa inny niż u nas: <b class="say">questo libro</b>, bo włoska książka jest męska.</div>
<div class="callout tip">💡 „To jest…” mówisz najprościej bez zaimka: <b class="say">È mia sorella.</b> — <i>To moja siostra.</i></div>`,
    exercises: [
      { type: 'cloze', it: '{Questa} casa è bella.', pl: 'Ten dom jest ładny.', hint: 'ten', options: ['Questa', 'Questo', 'Queste', 'Questi'] },
      { type: 'cloze', it: '{Questi} pantaloni sono stretti.', pl: 'Te spodnie są ciasne.', hint: 'te', options: ['Questi', 'Queste', 'Questo', 'Questa'] },
      { type: 'cloze', it: '{Quel} libro è mio.', pl: 'Tamta książka jest moja.', hint: 'tamten', options: ['Quel', 'Quello', 'Quella', 'Quei'] },
      { type: 'cloze', it: '{Quell’}albergo è caro.', pl: 'Tamten hotel jest drogi.', hint: 'tamten', options: ['Quell’', 'Quel', 'Quello', 'Quella'] },
      { type: 'cloze', it: '{Quegli} studenti sono polacchi.', pl: 'Tamci studenci są Polakami.', hint: 'tamci', options: ['Quegli', 'Quei', 'Quelli', 'Quelle'] },
      { type: 'mc', q: 'Quale borsa vuole? — ___ rossa.', options: ['Quella', 'Quel', 'Quell’'], answer: 'Quella' },
      { type: 'mc', q: 'w tym roku =', options: ['quest’anno', 'questo anno', 'quell’anno'], answer: 'quest’anno' },
      { type: 'type', pl: 'Te buty są drogie.', answer: 'Queste scarpe sono care / Queste scarpe sono costose' },
    ],
  },
  {
    id: 'g54',
    emoji: '🗺️',
    after: 'n01',
    title: { pl: 'A Roma, in Italia, dal medico: gdzie i dokąd', en: 'Where to: a, in, da' },
    body: `
<div class="callout tip">📌 <b>Najkrócej:</b> Miasto: <b class="say">a Roma</b>. Kraj i region: <b class="say">in Italia, in Toscana</b>. Osoba: <b class="say">dal medico, da Anna</b>. „Dokąd?” i „gdzie?” brzmią tak samo, a skąd pochodzisz, mówi <b class="say">di</b> albo <b class="say">da</b>.</div>
<table>
<tr><th>miejsce</th><th>przyimek</th><th>przykład</th></tr>
<tr><td>miasto</td><td>a</td><td><b class="say">Abito a Varsavia.</b> — <i>Mieszkam w Warszawie.</i></td></tr>
<tr><td>kraj, region, duża wyspa</td><td>in</td><td><b class="say">Andiamo in Sicilia.</b> — <i>Jedziemy na Sycylię.</i></td></tr>
<tr><td>osoba</td><td>da</td><td><b class="say">Vado da Marta.</b> — <i>Idę do Marty.</i></td></tr>
<tr><td>sklep, biuro na -ia, -teca</td><td>in</td><td><b class="say">Sono in farmacia.</b> — <i>Jestem w aptece.</i></td></tr>
</table>
<h3>Zwroty, których warto się nauczyć</h3>
<table>
<tr><th>a</th><th>in</th></tr>
<tr><td><b class="say">a casa</b> — <i>w domu, do domu</i></td><td><b class="say">in centro</b> — <i>w centrum</i></td></tr>
<tr><td><b class="say">a scuola</b> — <i>w szkole</i></td><td><b class="say">in ufficio</b> — <i>w biurze</i></td></tr>
<tr><td><b class="say">al mare</b> — <i>nad morzem</i></td><td><b class="say">in montagna</b> — <i>w górach</i></td></tr>
<tr><td><b class="say">al lavoro</b> — <i>w pracy</i></td><td><b class="say">in piscina</b> — <i>na basenie</i></td></tr>
<tr><td><b class="say">a letto</b> — <i>w łóżku</i></td><td><b class="say">in vacanza</b> — <i>na wakacjach</i></td></tr>
</table>
<h3>Wyjątek: Stany Zjednoczone</h3>
<p>Kraje w liczbie mnogiej potrzebują rodzajnika: <b class="say">negli Stati Uniti</b> — <i>w Stanach Zjednoczonych</i>.</p>
<h3>Skąd jesteś?</h3>
<ul>
<li><b class="say">Sono di Cracovia.</b> — <i>Jestem z Krakowa.</i> (essere + di + miasto)</li>
<li><b class="say">Vengo dalla Polonia.</b> — <i>Pochodzę z Polski.</i> (venire + da + rodzajnik + kraj)</li>
</ul>
<div class="callout pl">🇵🇱 Po polsku rozróżniasz <i>w Rzymie</i> i <i>do Rzymu</i>. Po włosku przyimek i nazwa zostają te same, a sens robi czasownik: <b class="say">sono a Roma</b>, <b class="say">vado a Roma</b>.</div>`,
    exercises: [
      { type: 'cloze', it: 'Abito {a} Firenze.', pl: 'Mieszkam we Florencji.', options: ['a', 'in', 'da', 'di'] },
      { type: 'cloze', it: 'Andiamo {in} Francia.', pl: 'Jedziemy do Francji.', options: ['in', 'a', 'da', 'di'] },
      { type: 'cloze', it: 'Stasera vado {da} Marta.', pl: 'Dziś wieczorem idę do Marty.', options: ['da', 'a', 'in', 'di'] },
      { type: 'cloze', it: 'Sono {di} Danzica.', pl: 'Jestem z Gdańska.', options: ['di', 'da', 'a', 'in'] },
      { type: 'cloze', it: 'I bambini sono {a} scuola.', pl: 'Dzieci są w szkole.', options: ['a', 'in', 'da', 'di'] },
      { type: 'mc', q: 'Vivono ___ Stati Uniti.', options: ['negli', 'in', 'agli'], answer: 'negli' },
      { type: 'mc', q: 'Vengo ___ Polonia.', options: ['dalla', 'di', 'da'], answer: 'dalla' },
      { type: 'type', pl: 'Jadę do Włoch.', answer: 'Vado in Italia' },
    ],
  },
  {
    id: 'g55',
    emoji: '🔗',
    after: 'n21',
    title: { pl: 'Comincio a, finisco di: czasownik + czasownik', en: 'Verb + a / di + verb' },
    body: `
<div class="callout tip">📌 <b>Najkrócej:</b> Gdy jeden czasownik prowadzi do drugiego, między nimi często stoi <b>a</b> (<b class="say">comincio a capire</b>) albo <b>di</b> (<b class="say">finisco di lavorare</b>). Po <b class="say">voglio, posso, devo, so, preferisco</b> nie ma nic.</div>
<table>
<tr><th>nic</th><th>a: ku czemuś</th><th>di: pozostałe</th></tr>
<tr><td><b class="say">volere, potere, dovere</b></td><td><b class="say">cominciare a</b></td><td><b class="say">finire di</b></td></tr>
<tr><td><b class="say">sapere</b></td><td><b class="say">continuare a</b></td><td><b class="say">smettere di</b></td></tr>
<tr><td><b class="say">preferire, desiderare</b></td><td><b class="say">imparare a</b></td><td><b class="say">cercare di</b></td></tr>
<tr><td><b class="say">piacere</b></td><td><b class="say">riuscire a</b></td><td><b class="say">decidere di</b></td></tr>
<tr><td></td><td><b class="say">andare a, venire a</b></td><td><b class="say">sperare di, pensare di</b></td></tr>
<tr><td></td><td><b class="say">aiutare a, insegnare a</b></td><td><b class="say">dimenticare di</b></td></tr>
</table>
<p>Podpowiedź, która zwykle działa: z <b>a</b> wchodzisz w coś (zaczynasz, uczysz się, idziesz), z <b>di</b> wycofujesz się albo dopiero planujesz (kończysz, przestajesz, próbujesz, masz nadzieję).</p>
<ul>
<li><b class="say">Vado a fare la spesa.</b> — <i>Idę zrobić zakupy.</i></li>
<li><b class="say">Ho smesso di fumare.</b> — <i>Przestałam palić.</i></li>
<li><b class="say">Non riesco a dormire.</b> — <i>Nie mogę zasnąć.</i></li>
</ul>
<div class="callout pl">🇵🇱 Po polsku nic tu nie stoi: <i>zaczynam rozumieć, idę zrobić, przestałam palić</i>. Dlatego tak łatwo o tym zapomnieć. Ucz się czasownika razem z jego słówkiem, jak rzeczownika z rodzajnikiem.</div>
<h3>Uwaga na sens</h3>
<p><b class="say">Penso di partire.</b> — <i>Zamierzam wyjechać.</i> Ale: <b class="say">Penso a te.</b> — <i>Myślę o tobie.</i> Ten sam czasownik, inne słówko, inny sens.</p>`,
    exercises: [
      { type: 'cloze', it: 'Comincio {a} capire.', pl: 'Zaczynam rozumieć.', options: ['a', 'di', 'per', 'da'] },
      { type: 'cloze', it: 'Ho smesso {di} fumare.', pl: 'Przestałam palić.', options: ['di', 'a', 'da', 'per'] },
      { type: 'cloze', it: 'Vado {a} dormire.', pl: 'Idę spać.', options: ['a', 'di', 'da', 'per'] },
      { type: 'cloze', it: 'Spero {di} vederti presto.', pl: 'Mam nadzieję, że wkrótce cię zobaczę.', options: ['di', 'a', 'che', 'per'] },
      { type: 'cloze', it: 'Non riesco {a} dormire.', pl: 'Nie mogę zasnąć.', options: ['a', 'di', 'per', 'da'] },
      { type: 'mc', q: 'Voglio ___ partire domani.', options: ['nic', 'di', 'a'], answer: 'nic' },
      { type: 'mc', q: 'Mi aiuti ___ cucinare?', options: ['a', 'di', 'nic'], answer: 'a' },
      { type: 'type', pl: 'Uczę się gotować.', answer: 'Imparo a cucinare / Sto imparando a cucinare' },
    ],
  },
  {
    id: 'g56',
    emoji: '👥',
    after: 'n22',
    title: { pl: 'Ogni, qualche, alcuni, nessuno: każdy, kilka, nikt', en: 'Every, some, nobody' },
    body: `
<div class="callout tip">📌 <b>Najkrócej:</b> <b class="say">ogni</b> i <b class="say">qualche</b> łączą się zawsze z liczbą pojedynczą: <b class="say">ogni giorno, qualche amico</b> (kilku przyjaciół!). <b class="say">Alcuni</b> i <b class="say">tutti</b> z liczbą mnogą: <b class="say">alcuni amici, tutti i giorni</b>.</div>
<table>
<tr><th>słowo</th><th>przykład</th><th>po polsku</th></tr>
<tr><td><b class="say quiet">ogni</b> + l. poj.</td><td><b class="say">ogni mattina</b></td><td>każdego ranka</td></tr>
<tr><td><b class="say quiet">tutti i</b> + l. mn.</td><td><b class="say">tutti i giorni</b></td><td>wszystkie dni, codziennie</td></tr>
<tr><td><b class="say quiet">qualche</b> + l. poj.</td><td><b class="say">qualche libro</b></td><td>kilka książek</td></tr>
<tr><td><b class="say quiet">alcuni</b> + l. mn.</td><td><b class="say">alcune parole</b></td><td>niektóre słowa</td></tr>
<tr><td><b class="say quiet">nessun</b> + l. poj.</td><td><b class="say">nessun problema</b></td><td>żaden problem</td></tr>
</table>
<h3>Bez rzeczownika</h3>
<ul>
<li><b class="say">Ognuno ha il suo carattere.</b> — <i>Każdy ma swój charakter.</i></li>
<li><b class="say">Qualcuno bussa.</b> — <i>Ktoś puka.</i></li>
<li><b class="say">Non c’è nessuno.</b> — <i>Nikogo nie ma.</i></li>
<li><b class="say">Vuoi qualcosa?</b> <b class="say">No, niente.</b> — <i>Chcesz coś? Nie, nic.</i></li>
</ul>
<h3>Z „non” czy bez?</h3>
<p>Jeśli <b class="say">nessuno</b> albo <b class="say">niente</b> stoi po czasowniku, przed nim musi być <b>non</b>: <b class="say">Non vedo nessuno.</b> Jeśli zaczyna zdanie, <b>non</b> znika: <b class="say">Nessuno mi capisce.</b></p>
<div class="callout pl">🇵🇱 Podwójne przeczenie znasz z polskiego: <i>nie widzę nikogo</i>. Różnica jest na początku zdania: po polsku mówisz <i>nikt mnie <b>nie</b> rozumie</i>, a po włosku bez „nie”.</div>
<div class="callout tip">💡 <b class="say">nessuno</b> skraca się jak rodzajnik „un”: <b class="say">nessun libro, nessuno studente, nessuna idea, nessun’altra</b>.</div>`,
    exercises: [
      { type: 'cloze', it: '{Ogni} giorno studio l’italiano.', pl: 'Każdego dnia uczę się włoskiego.', hint: 'każdy', options: ['Ogni', 'Tutti', 'Qualche', 'Alcuni'] },
      { type: 'cloze', it: 'Ho {qualche} amico a Roma.', pl: 'Mam kilku przyjaciół w Rzymie.', hint: 'kilku', options: ['qualche', 'alcuni', 'ogni', 'tutti'] },
      { type: 'cloze', it: '{Alcune} parole sono difficili.', pl: 'Niektóre słowa są trudne.', hint: 'niektóre', options: ['Alcune', 'Qualche', 'Ogni', 'Alcuni'] },
      { type: 'cloze', it: 'Non c’è {nessuno}.', pl: 'Nikogo nie ma.', hint: 'nikt', options: ['nessuno', 'niente', 'qualcuno', 'ognuno'] },
      { type: 'cloze', it: '{Nessuno} mi ha telefonato.', pl: 'Nikt do mnie nie dzwonił.', hint: 'nikt', options: ['Nessuno', 'Non nessuno', 'Qualcuno', 'Niente'] },
      { type: 'mc', q: 'Lavoro ___ i giorni.', options: ['tutti', 'ogni', 'alcuni'], answer: 'tutti' },
      { type: 'mc', q: '___ ha il suo carattere. (każdy)', options: ['Ognuno', 'Ogni', 'Tutti'], answer: 'Ognuno' },
      { type: 'type', pl: 'Nic nie widzę.', answer: 'Non vedo niente / Non vedo nulla' },
    ],
  },
  {
    id: 'g57',
    emoji: '↔️',
    after: 'n42',
    title: { pl: 'Prima di partire, dopo aver mangiato: zanim i po', en: 'Before & after doing' },
    body: `
<div class="callout tip">📌 <b>Najkrócej:</b> Ta sama osoba robi obie rzeczy? <b class="say">prima di</b> + bezokolicznik (<b class="say">prima di uscire</b>) i <b class="say">dopo</b> + <b>aver / esser</b> + imiesłów (<b class="say">dopo aver mangiato</b>). Dwie różne osoby? Potrzebujesz całego zdania.</div>
<table>
<tr><th></th><th>jedna osoba</th><th>dwie osoby</th></tr>
<tr><td>zanim</td><td><b class="say">prima di partire</b></td><td><b class="say">prima che tu parta</b> (congiuntivo)</td></tr>
<tr><td>po</td><td><b class="say">dopo aver mangiato</b></td><td><b class="say">dopo che hai mangiato</b></td></tr>
<tr><td>podczas</td><td><b class="say">mangiando</b></td><td><b class="say">mentre tu mangi</b></td></tr>
</table>
<h3>Dlaczego „aver” i „esser”</h3>
<p>Po <b class="say">dopo</b> pierwsza czynność jest już zakończona, więc bezokolicznik też musi być przeszły. Wybór jest ten sam co w passato prossimo: <b class="say">ho letto</b>, więc <b class="say">dopo aver letto</b>, ale <b class="say">sono tornata</b>, więc <b class="say">dopo essere tornata</b>. Przy <b>essere</b> imiesłów zgadza się z osobą.</p>
<ul>
<li><b class="say">Chiudi la finestra prima di uscire.</b> — <i>Zamknij okno, zanim wyjdziesz.</i></li>
<li><b class="say">Dopo essere arrivata, ho telefonato.</b> — <i>Po przyjeździe zadzwoniłam.</i></li>
</ul>
<h3>Mentre czy durante?</h3>
<p><b class="say">mentre</b> + zdanie: <b class="say">mentre dormivo</b> — <i>gdy spałam</i>. <b class="say">durante</b> + rzeczownik: <b class="say">durante la notte</b> — <i>w nocy, podczas nocy</i>.</p>
<div class="callout pl">🇵🇱 <b class="say">Dopo aver mangiato</b> to dosłownie „zjadłszy”. Po polsku brzmi książkowo, po włosku mówi tak każdy. A „zanim” kryje dwie włoskie formy: <i>zanim wyjdę, zamknę okno</i> (jedna osoba: <b class="say">prima di uscire</b>) i <i>zanim wyjdziesz, zadzwonię</i> (dwie: <b class="say">prima che tu esca</b>).</div>`,
    exercises: [
      { type: 'cloze', it: 'Chiudi la porta prima {di} uscire.', pl: 'Zamknij drzwi, zanim wyjdziesz.', options: ['di', 'che', 'a', 'da'] },
      { type: 'cloze', it: 'Dopo {aver} mangiato, dormo un po’.', pl: 'Po jedzeniu trochę śpię.', options: ['aver', 'esser', 'ho', 'di'] },
      { type: 'cloze', it: 'Dopo {essere} tornata, ho cucinato.', pl: 'Po powrocie ugotowałam obiad.', options: ['essere', 'avere', 'sono', 'di'] },
      { type: 'cloze', it: '{Mentre} dormivo, è arrivato un messaggio.', pl: 'Gdy spałam, przyszła wiadomość.', options: ['Mentre', 'Durante', 'Dopo', 'Prima'] },
      { type: 'cloze', it: '{Durante} il viaggio ho letto.', pl: 'W czasie podróży czytałam.', options: ['Durante', 'Mentre', 'Quando', 'Dopo che'] },
      { type: 'mc', q: 'Metto in ordine prima che tu ___.', options: ['arrivi', 'arrivare', 'sei arrivato'], answer: 'arrivi' },
      { type: 'mc', q: 'Dopo ___ il libro, l’ho regalato.', options: ['aver letto', 'leggere', 'essere letto'], answer: 'aver letto' },
      { type: 'type', pl: 'Dzwonię do mamy przed wyjściem.', answer: 'Telefono a mia madre prima di uscire / Chiamo mia madre prima di uscire / Telefono alla mamma prima di uscire' },
    ],
  },
  {
    id: 'g58',
    emoji: '🧩',
    after: 'n55',
    title: { pl: 'Jak się tworzy słowa: -zione, -mento, -ezza, in-', en: 'Building words' },
    body: `
<div class="callout tip">📌 <b>Najkrócej:</b> Z jednego słowa zrobisz całą rodzinę: czasownik + <b>-zione</b> lub <b>-mento</b> daje czynność (<b class="say">informare, informazione</b>), przymiotnik + <b>-ezza</b> lub <b>-ità</b> cechę (<b class="say">bello, bellezza</b>), a <b>in-</b> i <b>s-</b> odwracają sens (<b class="say">utile, inutile</b>). Egzamin B2 sprawdza to osobnym zadaniem.</div>
<h3>Od czasownika do rzeczownika</h3>
<table>
<tr><th>czasownik</th><th>rzeczownik</th><th>rodzaj</th></tr>
<tr><td><b class="say">prenotare</b></td><td><b class="say">la prenotazione</b></td><td>-zione: zawsze żeński</td></tr>
<tr><td><b class="say">decidere</b></td><td><b class="say">la decisione</b></td><td>-sione: zawsze żeński</td></tr>
<tr><td><b class="say">cambiare</b></td><td><b class="say">il cambiamento</b></td><td>-mento: zawsze męski</td></tr>
<tr><td><b class="say">leggere</b></td><td><b class="say">la lettura</b></td><td>-ura: żeński</td></tr>
</table>
<h3>Od przymiotnika do cechy</h3>
<table>
<tr><th>przymiotnik</th><th>cecha</th><th>po polsku</th></tr>
<tr><td><b class="say">triste</b></td><td><b class="say">la tristezza</b></td><td>smutek</td></tr>
<tr><td><b class="say">felice</b></td><td><b class="say">la felicità</b></td><td>szczęście</td></tr>
<tr><td><b class="say">paziente</b></td><td><b class="say">la pazienza</b></td><td>cierpliwość</td></tr>
<tr><td><b class="say">geloso</b></td><td><b class="say">la gelosia</b></td><td>zazdrość</td></tr>
</table>
<h3>Odwrócić sens</h3>
<ul>
<li><b>in-</b>: <b class="say">certo, incerto</b>. Przed p, b, m: <b class="say">possibile, impossibile</b>. Przed l, r podwaja je: <b class="say">legale, illegale</b>, <b class="say">regolare, irregolare</b>.</li>
<li><b>s-</b>: <b class="say">fortunato, sfortunato</b>, <b class="say">comodo, scomodo</b>, <b class="say">consigliare, sconsigliare</b></li>
<li><b>dis-</b>: <b class="say">ordine, disordine</b>, <b class="say">accordo, disaccordo</b></li>
</ul>
<h3>Zrobić przymiotnik</h3>
<p><b>-bile</b> znaczy „da się”: <b class="say">mangiare, mangiabile</b> — <i>jadalny</i>. <b>-oso</b> znaczy „pełen”: <b class="say">paura, pauroso</b>; <b class="say">rumore, rumoroso</b>.</p>
<div class="callout pl">🇵🇱 Znasz to z polskiego: <b>-zione</b> to nasze <i>-cja</i> (<i>informacja</i>), <b>-ità</b> i <b>-ezza</b> to <i>-ość</i> (<i>możliwość</i>), a <b>in-</b> to <i>nie-</i> (<i>niemożliwy</i>). Rodzaj też się powtarza: <i>-cja</i> i <b>-zione</b> są żeńskie.</div>`,
    exercises: [
      { type: 'cloze', it: 'La {prenotazione} è obbligatoria.', pl: 'Rezerwacja jest obowiązkowa.', hint: 'prenotare', options: ['prenotazione', 'prenotamento', 'prenotezza', 'prenotità'] },
      { type: 'cloze', it: 'Il {cambiamento} climatico ci riguarda.', pl: 'Zmiany klimatu nas dotyczą.', hint: 'cambiare', options: ['cambiamento', 'cambiazione', 'cambiezza', 'cambiura'] },
      { type: 'cloze', it: 'Che {bellezza}!', pl: 'Co za piękno!', hint: 'bello', options: ['bellezza', 'bellità', 'bellione', 'bellenza'] },
      { type: 'cloze', it: 'È {impossibile} dormire con questo rumore.', pl: 'Nie da się spać przy tym hałasie.', hint: 'przeciwieństwo: possibile', options: ['impossibile', 'inpossibile', 'spossibile', 'dispossibile'] },
      { type: 'mc', q: 'Przeciwieństwo słowa „fortunato”:', options: ['sfortunato', 'infortunato', 'disfortunato'], answer: 'sfortunato' },
      { type: 'mc', q: '„da się zjeść, jadalny” =', options: ['mangiabile', 'mangioso', 'mangiato'], answer: 'mangiabile' },
      { type: 'mc', q: 'Rodzaj rzeczowników na -mento:', options: ['męski', 'żeński', 'różnie'], answer: 'męski' },
      { type: 'type', pl: 'Potrzeba cierpliwości. (volerci)', answer: 'Ci vuole pazienza' },
    ],
  },
  {
    id: 'g59',
    emoji: '🏛️',
    after: 'n62',
    title: { pl: 'Styl urzędowy: si comunica, previa richiesta', en: 'Official style' },
    body: `
<div class="callout tip">📌 <b>Najkrócej:</b> Włoskie pisma urzędowe chowają osobę i zamieniają czasowniki na rzeczowniki: zamiast „jeśli poprosisz” jest <b class="say">previa richiesta</b>, zamiast „informujemy was” <b class="say">si comunica che</b>. Na C1 trzeba je rozumieć i umieć napisać.</div>
<h3>Trzy znaki rozpoznawcze</h3>
<table>
<tr><th>na co dzień</th><th>urzędowo</th></tr>
<tr><td><b class="say">Vi diciamo che…</b></td><td><b class="say">Si comunica che…</b></td></tr>
<tr><td><b class="say">La riunione si fa lunedì.</b></td><td><b class="say">La riunione avrà luogo lunedì.</b></td></tr>
<tr><td><b class="say">se non pagate</b></td><td><b class="say">in caso di mancato pagamento</b></td></tr>
<tr><td><b class="say">dopo che avete telefonato</b></td><td><b class="say">previa telefonata</b></td></tr>
<tr><td><b class="say">per evitare ritardi</b></td><td><b class="say">onde evitare ritardi</b></td></tr>
<tr><td><b class="say">quelli che non possono venire</b></td><td><b class="say">coloro che fossero impossibilitati a partecipare</b></td></tr>
</table>
<h3>Andare zamiast dovere</h3>
<p><b class="say">I moduli vanno compilati.</b> — <i>Formularze należy wypełnić.</i> <b>Andare</b> + imiesłów to „trzeba, należy”. Imiesłów zgadza się z podmiotem: <b class="say">la domanda va presentata, i documenti vanno allegati</b>.</p>
<h3>Imiesłów, który oszczędza zdanie</h3>
<p><b class="say">Constatata la presenza dei soci, si apre la seduta.</b> — <i>Po stwierdzeniu obecności członków otwiera się posiedzenie.</i> Imiesłów stoi pierwszy i zgadza się z rzeczownikiem, który jest za nim.</p>
<div class="callout pl">🇵🇱 To dobrze znany klimat: <i>uprasza się o…, w przypadku braku wpłaty…, po uprzednim zgłoszeniu…</i> <b class="say">Previa</b> to właśnie „po uprzednim”, i jak przymiotnik zgadza się z rzeczownikiem: <b class="say">previo accordo, previa autorizzazione</b>.</div>
<div class="callout warn">⚠️ W liście do koleżanki ten styl brzmi śmiesznie, a w podaniu do urzędu jego brak razi. Na egzaminie za styl są osobne punkty.</div>`,
    exercises: [
      { type: 'cloze', it: 'Si {comunica} che l’ufficio resterà chiuso.', pl: 'Informuje się, że biuro będzie nieczynne.', hint: 'comunicare', options: ['comunica', 'comunicano', 'comunichiamo', 'comunicare'] },
      { type: 'cloze', it: 'I moduli {vanno} compilati in stampatello.', pl: 'Formularze należy wypełnić drukowanymi literami.', hint: 'należy', options: ['vanno', 'va', 'devono', 'hanno'] },
      { type: 'cloze', it: 'L’assemblea avrà {luogo} il 12 marzo.', pl: 'Zebranie odbędzie się 12 marca.', options: ['luogo', 'posto', 'tempo', 'corso'] },
      { type: 'cloze', it: 'La visita è possibile {previa} prenotazione.', pl: 'Zwiedzanie jest możliwe po uprzedniej rezerwacji.', options: ['previa', 'previo', 'prima', 'dopo'] },
      { type: 'mc', q: '___ evitare malintesi, si allega il regolamento.', options: ['Onde', 'Affinché', 'Previa'], answer: 'Onde' },
      { type: 'mc', q: 'In caso di ___ pagamento, il servizio sarà sospeso.', options: ['mancato', 'non', 'senza'], answer: 'mancato' },
      { type: 'mc', q: 'Które zdanie pasuje do pisma urzędowego?', options: ['La domanda va presentata entro il 30 giugno.', 'Portateci la domanda prima di luglio!', 'La domanda la potete dare entro giugno.'], answer: 'La domanda va presentata entro il 30 giugno.' },
      { type: 'type', pl: 'Dokumenty należy załączyć. (andare)', answer: 'I documenti vanno allegati' },
    ],
  },
];
