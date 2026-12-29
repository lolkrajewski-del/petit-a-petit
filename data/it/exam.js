// What the real Italian exam asks for (CILS, Università per Stranieri di Siena), and how to prepare.
// Papers and times: the CILS guidelines and exam centres' information for 2026.
const RULE = (max, pass) => ({
  pl: `Pięć części, każda oceniana osobno na ${max} punktów. Trzeba zaliczyć wszystkie: próg to ${pass} punktów w każdej. Niezaliczoną część można powtórzyć w ciągu 18 miesięcy, bez zdawania reszty. Certyfikat jest ważny bezterminowo.`,
});
const parts = (listening, reading, language, writing, speaking) => [
  { skill: 'listening', minutes: listening },
  { skill: 'reading', minutes: reading },
  { skill: 'language', minutes: language },
  { skill: 'writing', minutes: writing },
  { skill: 'speaking', minutes: speaking },
];
const samples = 'https://cils.unistrasi.it/1/89/188/Esempi_prove_di_esami.htm';

export const EXAM = {
  A1: {
    name: 'CILS A1',
    parts: parts(30, 30, 30, 30, 10),
    real: RULE(12, 7),
    samples,
    guide: {
      pl: `<ul>
<li><b>Słuchanie:</b> krótkie rozmowy i ogłoszenia, a potem jedna dłuższa rozmowa, każde dwa razy. Pytania dotyczą godzin, miejsc, cen i tego, czego ktoś chce.</li>
<li><b>Czytanie:</b> e-mail, ogłoszenia, dopasowanie dalszego ciągu do tekstu.</li>
<li><b>Struktury:</b> trzy teksty z lukami: rodzajniki, czas passato prossimo (<b class="say">ho</b> czy <b class="say">sono</b>?) i słowa do wyboru.</li>
<li><b>Pisanie:</b> dwa bardzo krótkie teksty: opis osoby lub miejsca i wiadomość do kogoś.</li>
<li><b>Mówienie:</b> kilka pytań o tobie i minuta samodzielnej wypowiedzi. Bez czasu na przygotowanie, więc przećwicz w domu opowieść o sobie.</li>
</ul>
<h3>Na co uważać</h3>
<p>Z <b class="say">sono</b> łączą się czasowniki ruchu i zmiany: <b class="say">sono andata</b>, <b class="say">sono arrivata</b>, <b class="say">la festa è cominciata</b>. Prawie wszystkie inne z <b class="say">ho</b>: <b class="say">ho mangiato</b>, <b class="say">ho comprato</b>.</p>
<h3>Gdy się zgubisz</h3>
<p><b class="say">Può ripetere, per favore?</b> <b class="say">Più piano, per favore.</b> Wolno prosić i nic to nie kosztuje.</p>`,
    },
  },
  A2: {
    name: 'CILS A2',
    parts: parts(30, 40, 40, 40, 10),
    real: RULE(12, 7),
    samples,
    guide: {
      pl: `<ul>
<li><b>Słuchanie:</b> ogłoszenia, wiadomości i rozmowy z życia codziennego, dwa razy. Rozmówcy często zmieniają plan: liczy się to, na czym stanęło.</li>
<li><b>Czytanie:</b> ogłoszenia, instrukcje, listy i krótki artykuł.</li>
<li><b>Struktury:</b> luki z rodzajnikami i przyimkami, z czasownikami i ze słowami do wyboru.</li>
<li><b>Pisanie:</b> opowiadanie o czymś, co się wydarzyło, i wiadomość: zaproszenie, prośba, podziękowanie, przeprosiny.</li>
<li><b>Mówienie:</b> rozmowa z egzaminatorem i około dwóch minut na zadany temat.</li>
</ul>
<h3>Na co patrzy egzaminator</h3>
<p>Na czasy przeszłe. Co się stało: passato prossimo. Jak było: imperfetto. <b class="say">Siamo andati al mare. Faceva caldo e c’era tanta gente.</b></p>
<h3>Jak zbudować opowieść</h3>
<p><b class="say">Prima</b> … <b class="say">poi</b> … <b class="say">dopo</b> … <b class="say">alla fine</b> … Grzeczna odmowa: <b class="say">Grazie dell’invito, ma purtroppo non posso venire perché lavoro.</b></p>`,
    },
  },
  B1: {
    name: 'CILS UNO-B1',
    parts: parts(30, 50, 60, 70, 10),
    real: RULE(20, 11),
    samples,
    guide: {
      pl: `<p>To poziom wymagany między innymi do obywatelstwa włoskiego (jest do tego osobna, krótsza wersja: B1 Cittadinanza).</p>
<ul>
<li><b>Słuchanie:</b> krótkie dialogi, wywiad i teksty, w których trzeba rozpoznać, jakie informacje naprawdę padły. Dwa razy.</li>
<li><b>Czytanie:</b> artykuł z pytaniami, regulamin lub ogłoszenie z listą informacji i tekst do ułożenia w kolejności.</li>
<li><b>Struktury:</b> rodzajniki i przyimki, czasowniki w odpowiednim czasie, zaimki, słowa do wyboru.</li>
<li><b>Pisanie:</b> opowiadanie lub opis na 100–120 słów i wiadomość na 50–80 słów.</li>
<li><b>Mówienie:</b> dwie–trzy minuty rozmowy i dwie minuty samodzielnie.</li>
</ul>
<h3>Plan wypowiedzi pisemnej</h3>
<p>Kiedy, gdzie i kto. Co się stało, w kolejności. Jak się czułaś i dlaczego to pamiętasz. Rada w wiadomości: <b class="say">Al tuo posto, io sceglierei…</b> <b class="say">Secondo me, dovresti…</b></p>
<h3>Pokaż, co umiesz</h3>
<p>Jeden tryb warunkowy (<b class="say">vorrei</b>, <b class="say">sarebbe</b>), jedno <b class="say">che</b> lub <b class="say">cui</b> i czasy przeszłe bez pomyłek znaczą więcej niż dziesięć prostych zdań.</p>`,
    },
  },
  B2: {
    name: 'CILS DUE-B2',
    parts: parts(30, 50, 60, 70, 10),
    real: RULE(20, 11),
    samples,
    guide: {
      pl: `<p>Ten poziom otwiera drogę na włoskie uczelnie: z nim nie zdaje się osobnego egzaminu z języka.</p>
<ul>
<li><b>Słuchanie:</b> rozmowy, wywiady i audycje w naturalnym tempie, dwa razy.</li>
<li><b>Czytanie:</b> dłuższe artykuły i teksty literackie, także tekst do ułożenia w kolejności.</li>
<li><b>Struktury:</b> cztery zadania: czasy i tryby (także congiuntivo), zaimki, spójniki, tworzenie słów i zmiana stylu.</li>
<li><b>Pisanie:</b> tekst z opinią lub opowiadanie oraz list, zwykle oficjalny.</li>
<li><b>Mówienie:</b> rozmowa, w której trzeba bronić swojego zdania, i samodzielna wypowiedź.</li>
</ul>
<h3>Argument, który przekonuje</h3>
<p>Teza, wyjaśnienie, przykład i odpowiedź na zarzut, zanim padnie: <b class="say">È vero che</b> … <b class="say">tuttavia</b> … <b class="say">Qualcuno potrebbe obiettare che</b> …</p>
<h3>List oficjalny</h3>
<p><b class="say">Gentile Direttore,</b> powód pisania (<b class="say">Le scrivo per</b> …), sprawa, prośba (<b class="say">Le sarei grata se potesse</b> …) i zakończenie: <b class="say">In attesa di una Sua risposta, porgo distinti saluti.</b></p>`,
    },
  },
  C1: {
    name: 'CILS TRE-C1',
    parts: parts(40, 70, 75, 90, 15),
    real: RULE(20, 11),
    samples,
    guide: {
      pl: `<ul>
<li><b>Słuchanie:</b> długie wypowiedzi, wywiady i wykłady. Notuj w kolejności; pytania często dotyczą tego, co tylko zasugerowane.</li>
<li><b>Czytanie:</b> teksty literackie, naukowe i prasowe. Ważny jest ton i postawa autora.</li>
<li><b>Struktury:</b> pełny wybór czasów i trybów, spójniki, zaimki, słownictwo i przekształcanie zdań.</li>
<li><b>Pisanie:</b> tekst argumentacyjny i tekst oficjalny lub zawodowy.</li>
<li><b>Mówienie:</b> rozmowa na złożony temat i kilkuminutowa wypowiedź, zbudowana jak krótki wykład.</li>
</ul>
<h3>Co odróżnia C1 od B2</h3>
<p>Nie trudniejsze słowa, lecz precyzja. Zamiast <b class="say">è importante</b>: <b class="say">è determinante</b>, <b class="say">è imprescindibile</b>, <b class="say">riveste un ruolo centrale</b>. Zamiast <b class="say">ma</b>: <b class="say">ciononostante</b>, <b class="say">per quanto</b> z congiuntivo.</p>
<h3>Styl</h3>
<p>Przeczytaj polecenie i zapytaj: kto pisze, do kogo, po co? Tekst poprawny, lecz w złym stylu, traci punkty.</p>`,
    },
  },
};
