// Grammar micro-lessons. Each one is short, contrasts Spanish with Polish and English
// (where Polish intuition helps, it says so), and ends with practice items. After the
// lesson, the practice items join the spaced-repetition reviews, so the rules are
// retrieved again and again instead of read once and forgotten.
//
// The course teaches the Spanish of Spain (with vosotros); notes point out where Latin
// America differs.
//
// In the HTML, <b class="say">…</b> marks Spanish that can be tapped to hear it.
// Exercise types:
//   mc    – { q, options, answer }               (answer = the correct option text)
//   cloze – { es: 'Yo {soy} de Polonia.', en, pl, hint }
//   type  – { en, pl, answer: 'alt1 / alt2' }    (translate into Spanish; (…) = optional)

export const LESSONS = [
  {
    id: 'g01',
    emoji: '⚧️',
    after: 'u02',
    title: { en: 'Gender & articles: el, la, un, una', pl: 'Rodzaj i rodzajniki: el, la, un, una' },
    body: `
<p>Every Spanish noun is <b>masculine</b> or <b>feminine</b>. There is no neuter.</p>
<table>
<tr><th></th><th>masculine</th><th>feminine</th></tr>
<tr><td>the</td><td><b class="say">el</b> libro · <b class="say">los</b> libros</td><td><b class="say">la</b> casa · <b class="say">las</b> casas</td></tr>
<tr><td>a / some</td><td><b class="say">un</b> libro · <b class="say">unos</b> libros</td><td><b class="say">una</b> casa · <b class="say">unas</b> casas</td></tr>
</table>
<p>Good news: the ending usually tells you. <b>-o</b> is almost always masculine, <b>-a</b> almost always feminine. Also feminine: <b>-ción, -sión, -dad, -tad</b> → <b class="say">la estación</b>, <b class="say">la ciudad</b>, <b class="say">la libertad</b>.</p>
<h3>Famous exceptions</h3>
<ul>
<li><b class="say">el día</b>, <b class="say">el mapa</b>, <b class="say">el problema</b>, <b class="say">el tema</b>, <b class="say">el idioma</b> (Greek words in -ma are masculine)</li>
<li><b class="say">la mano</b>, <b class="say">la foto</b>, <b class="say">la moto</b>, <b class="say">la radio</b></li>
<li>Feminine nouns starting with a stressed <b>a-</b> take <b>el</b> in the singular, to avoid "la a…": <b class="say">el agua fría</b> — still feminine (<i>fría</i>), and <b class="say">las aguas</b> in the plural.</li>
</ul>
<div class="callout pl">🇵🇱 You already think in genders, which helps a lot. But Spanish genders often differ from Polish: <b class="say">el coche</b> (m) vs <i>samochód</i> (m) matches, but <b class="say">la leche</b> (f) vs <i>mleko</i> (n), <b class="say">el viaje</b> (m) vs <i>podróż</i> (f). Learn every noun <b>with its article</b>.</div>
<div class="callout pl">🇵🇱 Polish has no articles. Spanish uses <b>el / la</b> for things in general, where Polish and English use nothing: <b class="say">Me gusta el café.</b> — <i>Lubię kawę.</i></div>`,
    exercises: [
      { type: 'mc', q: '___ casa (house)', options: ['el', 'la'], answer: 'la' },
      { type: 'mc', q: '___ problema', options: ['el', 'la'], answer: 'el' },
      { type: 'mc', q: '___ mano (hand)', options: ['el', 'la'], answer: 'la' },
      { type: 'mc', q: '___ estación (station, -ción)', options: ['el', 'la'], answer: 'la' },
      { type: 'mc', q: '___ agua (water)', options: ['el', 'la', 'los'], answer: 'el' },
      { type: 'mc', q: '___ día (day)', options: ['el', 'la'], answer: 'el' },
      { type: 'cloze', es: 'Tengo {un} perro.', en: 'I have a dog.', pl: 'Mam psa.', hint: 'a (m)' },
      { type: 'cloze', es: 'Me gusta {el} chocolate.', en: 'I like chocolate.', pl: 'Lubię czekoladę.', hint: 'chocolate in general' },
      { type: 'cloze', es: '{Las} chicas están aquí.', en: 'The girls are here.', pl: 'Dziewczyny są tutaj.', hint: 'the (f plural)' },
      { type: 'cloze', es: 'Es {una} idea muy buena.', en: "It's a very good idea.", pl: 'To bardzo dobry pomysł.', hint: 'a (f)' },
    ],
  },
  {
    id: 'g02',
    emoji: '🧍',
    after: 'u02',
    title: { en: 'Ser, estar & tener: to be and to have', pl: 'Ser, estar i tener: być i mieć' },
    body: `
<p>Spanish has <b>two verbs for "to be"</b>: <b>ser</b> and <b>estar</b>. Learn the forms now; the next lessons explain which one to use.</p>
<table>
<tr><th></th><th>ser</th><th>estar</th><th>tener (to have)</th></tr>
<tr><td>yo</td><td><b class="say">soy</b></td><td><b class="say">estoy</b></td><td><b class="say">tengo</b></td></tr>
<tr><td>tú</td><td><b class="say">eres</b></td><td><b class="say">estás</b></td><td><b class="say">tienes</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say">es</b></td><td><b class="say">está</b></td><td><b class="say">tiene</b></td></tr>
<tr><td>nosotros / nosotras</td><td><b class="say">somos</b></td><td><b class="say">estamos</b></td><td><b class="say">tenemos</b></td></tr>
<tr><td>vosotros / vosotras</td><td><b class="say">sois</b></td><td><b class="say">estáis</b></td><td><b class="say">tenéis</b></td></tr>
<tr><td>ellos / ellas / ustedes</td><td><b class="say">son</b></td><td><b class="say">están</b></td><td><b class="say">tienen</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Just like Polish, Spanish usually <b>drops the pronoun</b>: <b class="say">Soy Ana.</b> = <i>Jestem Ana.</i> The ending already says who. Add <b>yo, tú…</b> only for emphasis or contrast.</div>
<h3>Where Spanish says "have" and English says "be"</h3>
<ul>
<li>Age: <b class="say">Tengo veinticinco años.</b> — <i>Mam 25 lat.</i> Polish works the same way!</li>
<li><b class="say">Tengo hambre.</b> (I'm hungry) · <b class="say">Tengo sed.</b> (thirsty) · <b class="say">Tengo frío.</b> (cold) · <b class="say">Tengo miedo.</b> (scared) · <b class="say">Tengo razón.</b> — <i>Mam rację.</i></li>
</ul>
<div class="callout tip">💡 <b>usted</b> (formal "you", like <i>pan / pani</i>) uses the <b>él / ella</b> form: <b class="say">¿Usted es española?</b> — <i>Czy pani jest Hiszpanką?</i> The same logic as Polish!</div>
<div class="callout en">🌎 In Latin America, <b>vosotros</b> isn't used: <b>ustedes</b> is "you all" for everyone, friends included.</div>`,
    exercises: [
      { type: 'cloze', es: 'Yo {soy} de Polonia.', en: "I'm from Poland.", pl: 'Jestem z Polski.', hint: 'ser' },
      { type: 'cloze', es: 'Hoy {estoy} muy cansada.', en: "I'm very tired today.", pl: 'Dziś jestem bardzo zmęczona.', hint: 'estar' },
      { type: 'cloze', es: 'Nosotros {somos} amigos.', en: "We're friends.", pl: 'Jesteśmy przyjaciółmi.', hint: 'ser' },
      { type: 'cloze', es: '¿Cuántos años {tienes}?', en: 'How old are you?', pl: 'Ile masz lat?', hint: 'tener, tú' },
      { type: 'cloze', es: 'Ellos {tienen} un perro.', en: 'They have a dog.', pl: 'Oni mają psa.', hint: 'tener' },
      { type: 'cloze', es: '¿Dónde {estáis}?', en: 'Where are you (all)?', pl: 'Gdzie jesteście?', hint: 'estar, vosotros' },
      { type: 'mc', q: '___ hambre. (I am hungry)', options: ['Soy', 'Estoy', 'Tengo'], answer: 'Tengo' },
      { type: 'mc', q: '¿Usted ___ española? (formal)', options: ['eres', 'es', 'sois'], answer: 'es' },
      { type: 'type', en: "I'm twenty years old.", pl: 'Mam dwadzieścia lat.', answer: '(yo) tengo veinte años' },
    ],
  },
  {
    id: 'g03',
    emoji: '🔤',
    after: 'u03',
    title: { en: 'Present tense: -ar, -er, -ir verbs', pl: 'Czas teraźniejszy: czasowniki na -ar, -er, -ir' },
    body: `
<p>Spanish verbs come in three groups. Drop the ending and add these:</p>
<table>
<tr><th></th><th>hablar (speak)</th><th>comer (eat)</th><th>vivir (live)</th></tr>
<tr><td>yo</td><td><b class="say">hablo</b></td><td><b class="say">como</b></td><td><b class="say">vivo</b></td></tr>
<tr><td>tú</td><td><b class="say">hablas</b></td><td><b class="say">comes</b></td><td><b class="say">vives</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say">habla</b></td><td><b class="say">come</b></td><td><b class="say">vive</b></td></tr>
<tr><td>nosotros</td><td><b class="say">hablamos</b></td><td><b class="say">comemos</b></td><td><b class="say">vivimos</b></td></tr>
<tr><td>vosotros</td><td><b class="say">habláis</b></td><td><b class="say">coméis</b></td><td><b class="say">vivís</b></td></tr>
<tr><td>ellos / ellas / ustedes</td><td><b class="say">hablan</b></td><td><b class="say">comen</b></td><td><b class="say">viven</b></td></tr>
</table>
<div class="callout pl">🇵🇱 This should feel familiar: the ending carries the person, as in <i>mówię, mówisz, mówi</i>. So Spanish, like Polish, says <b class="say">Hablo polaco.</b> — <i>Mówię po polsku</i> — without "yo".</div>
<p>One present tense covers both English presents: <b class="say">Trabajo en Madrid.</b> = I work / I'm working in Madrid.</p>
<div class="callout tip">👂 The stress falls on the stem everywhere except nosotros and vosotros: <b class="say">HAblo</b> but <b class="say">hablAmos</b>.</div>`,
    exercises: [
      { type: 'cloze', es: 'Yo {hablo} un poco de español.', en: 'I speak a little Spanish.', pl: 'Mówię trochę po hiszpańsku.', hint: 'hablar' },
      { type: 'cloze', es: '¿Dónde {vives}?', en: 'Where do you live?', pl: 'Gdzie mieszkasz?', hint: 'vivir' },
      { type: 'cloze', es: 'Mi madre {trabaja} en un hospital.', en: 'My mother works in a hospital.', pl: 'Moja mama pracuje w szpitalu.', hint: 'trabajar' },
      { type: 'cloze', es: 'Nosotros {comemos} a las dos.', en: 'We eat at two.', pl: 'Jemy o drugiej.', hint: 'comer' },
      { type: 'cloze', es: '¿Vosotros {bebéis} vino?', en: 'Do you (all) drink wine?', pl: 'Pijecie wino?', hint: 'beber' },
      { type: 'cloze', es: 'Ellos {escriben} muchos mensajes.', en: 'They write lots of messages.', pl: 'Oni piszą dużo wiadomości.', hint: 'escribir' },
      { type: 'mc', q: 'Ana ___ en Valencia.', options: ['vivo', 'vive', 'viven'], answer: 'vive' },
      { type: 'type', en: 'I speak Polish and English.', pl: 'Mówię po polsku i po angielsku.', answer: '(yo) hablo polaco e inglés / (yo) hablo polaco y inglés' },
    ],
  },
  {
    id: 'g04',
    emoji: '🚫',
    after: 'u03',
    title: { en: 'Saying no: no, nada, nunca, nadie', pl: 'Przeczenie: no, nada, nunca, nadie' },
    body: `
<p>To make a verb negative, put <b>no</b> in front of it: <b class="say">No hablo francés.</b></p>
<div class="callout pl">🇵🇱 Exactly like Polish <i>nie</i>: <b class="say">No entiendo.</b> — <i>Nie rozumiem.</i></div>
<h3>Double negatives are correct!</h3>
<table>
<tr><td><b>no… nada</b></td><td>nothing</td><td><b class="say">No quiero nada.</b></td></tr>
<tr><td><b>no… nunca</b></td><td>never</td><td><b class="say">No bebo nunca.</b></td></tr>
<tr><td><b>no… nadie</b></td><td>nobody</td><td><b class="say">No conozco a nadie.</b></td></tr>
<tr><td><b>no… tampoco</b></td><td>not… either</td><td><b class="say">Yo no fumo tampoco.</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Polish does the same: <i>Nic nie chcę. Nigdy nie piję.</i> English forbids it ("I don't want nothing"), so trust your Polish instinct here.</div>
<p>If the negative word comes <b>first</b>, drop <b>no</b>: <b class="say">Nunca bebo.</b> · <b class="say">Nadie sabe.</b> · <b class="say">Yo tampoco.</b> (Me neither.)</p>`,
    exercises: [
      { type: 'mc', q: '___ entiendo. (I don\'t understand)', options: ['No', 'Nada', 'Nunca'], answer: 'No' },
      { type: 'mc', q: 'No quiero ___. (nothing)', options: ['algo', 'nada', 'nadie'], answer: 'nada' },
      { type: 'mc', q: 'No hay ___ en casa. (nobody)', options: ['nadie', 'nada', 'alguien'], answer: 'nadie' },
      { type: 'mc', q: '___ como carne. (I never eat meat)', options: ['Nunca', 'No nunca', 'Nada'], answer: 'Nunca' },
      { type: 'cloze', es: 'No tengo {nada} que hacer.', en: 'I have nothing to do.', pl: 'Nie mam nic do roboty.', hint: 'nothing' },
      { type: 'cloze', es: 'Yo no fumo. — Yo {tampoco}.', en: "I don't smoke. — Me neither.", pl: 'Nie palę. — Ja też nie.', hint: 'neither' },
      { type: 'cloze', es: '{Nadie} sabe la respuesta.', en: 'Nobody knows the answer.', pl: 'Nikt nie zna odpowiedzi.', hint: 'nobody' },
      { type: 'type', en: "I don't understand anything.", pl: 'Nic nie rozumiem.', answer: '(yo) no entiendo nada' },
    ],
  },
  {
    id: 'g05',
    emoji: '👪',
    after: 'u04',
    title: { en: 'My, your, his: possessives', pl: 'Mój, twój, jego: zaimki dzierżawcze' },
    body: `
<table>
<tr><th></th><th>one thing</th><th>several things</th></tr>
<tr><td>my</td><td><b class="say">mi</b> hermano</td><td><b class="say">mis</b> hermanos</td></tr>
<tr><td>your (tú)</td><td><b class="say">tu</b> casa</td><td><b class="say">tus</b> casas</td></tr>
<tr><td>his / her / its / your (usted) / their</td><td><b class="say">su</b> coche</td><td><b class="say">sus</b> coches</td></tr>
<tr><td>our</td><td><b class="say">nuestro</b> piso / <b class="say">nuestra</b> casa</td><td><b class="say">nuestros</b> / <b class="say">nuestras</b></td></tr>
<tr><td>your (vosotros)</td><td><b class="say">vuestro</b> / <b class="say">vuestra</b></td><td><b class="say">vuestros</b> / <b class="say">vuestras</b></td></tr>
</table>
<p>The possessive agrees with the <b>thing owned</b>, not the owner: <b class="say">mis padres</b> (my parents) — plural because "parents" is plural.</p>
<div class="callout pl">🇵🇱 Polish does this too: <i>moja</i> mama, <i>moi</i> rodzice. But only <b>nuestro</b> and <b>vuestro</b> change for gender; <b>mi, tu, su</b> just add -s.</div>
<div class="callout tip">💡 <b>su</b> can mean his, her, their or your (formal). Context usually decides; if not, say <b class="say">el coche de ella</b> (her car).</div>
<div class="callout en">🇬🇧 No apostrophe-s in Spanish: Ana's brother = <b class="say">el hermano de Ana</b> — like Polish <i>brat Ani</i>.</div>`,
    exercises: [
      { type: 'mc', q: '___ padres viven en Polonia. (my)', options: ['Mi', 'Mis', 'Mío'], answer: 'Mis' },
      { type: 'mc', q: '___ casa es muy bonita. (our)', options: ['Nuestro', 'Nuestra', 'Nuestros'], answer: 'Nuestra' },
      { type: 'mc', q: 'Ana y ___ novio. (her)', options: ['su', 'sus', 'tu'], answer: 'su' },
      { type: 'cloze', es: '¿Cómo se llama {tu} hermana?', en: "What's your sister's name?", pl: 'Jak ma na imię twoja siostra?', hint: 'your (tú)' },
      { type: 'cloze', es: '{Mis} amigos son de Madrid.', en: 'My friends are from Madrid.', pl: 'Moi przyjaciele są z Madrytu.', hint: 'my (plural)' },
      { type: 'cloze', es: '¿Es {vuestro} coche?', en: 'Is it your car? (you all)', pl: 'Czy to wasz samochód?', hint: 'your (vosotros)' },
      { type: 'type', en: "Ana's mother", pl: 'mama Ani', answer: 'la madre de Ana / la mamá de Ana' },
      { type: 'type', en: 'my brothers', pl: 'moi bracia', answer: 'mis hermanos' },
    ],
  },
  {
    id: 'g06',
    emoji: '🎨',
    after: 'u05',
    title: { en: 'Plurals & adjectives', pl: 'Liczba mnoga i przymiotniki' },
    body: `
<h3>Plurals</h3>
<ul>
<li>After a vowel, add <b>-s</b>: <b class="say">la casa → las casas</b></li>
<li>After a consonant, add <b>-es</b>: <b class="say">el hotel → los hoteles</b>, <b class="say">la ciudad → las ciudades</b></li>
<li><b>-z</b> becomes <b>-ces</b>: <b class="say">el lápiz → los lápices</b>, <b class="say">la vez → las veces</b></li>
</ul>
<h3>Adjectives agree and usually come after the noun</h3>
<table>
<tr><th></th><th>singular</th><th>plural</th></tr>
<tr><td>m</td><td>un chico <b class="say">alto</b></td><td>unos chicos <b class="say">altos</b></td></tr>
<tr><td>f</td><td>una chica <b class="say">alta</b></td><td>unas chicas <b class="say">altas</b></td></tr>
</table>
<p>Adjectives ending in <b>-e</b> or a consonant have one form for both genders: <b class="say">un libro interesante</b>, <b class="say">una casa grande</b>, <b class="say">un coche azul</b>.</p>
<div class="callout pl">🇵🇱 Agreement is second nature to you (<i>wysoki / wysoka</i>). The new part is the <b>order</b>: Spanish says <b class="say">un vino tinto</b> — "a wine red". A mixed group is masculine: <b class="say">Ana y Marco son altos.</b></div>
<div class="callout tip">💡 A few adjectives go first and shorten before a masculine noun: <b class="say">un buen amigo</b>, <b class="say">un mal día</b>, <b class="say">el primer día</b>. <b>grande</b> becomes <b class="say">gran</b> and means "great": <b class="say">una gran ciudad</b>.</div>`,
    exercises: [
      { type: 'mc', q: 'el hotel → los ___', options: ['hotels', 'hoteles', 'hotelos'], answer: 'hoteles' },
      { type: 'mc', q: 'la vez → las ___', options: ['vezes', 'veces', 'vez'], answer: 'veces' },
      { type: 'mc', q: 'una casa ___ (big)', options: ['grande', 'granda', 'grandes'], answer: 'grande' },
      { type: 'mc', q: 'unas chicas ___ (tall)', options: ['alto', 'altas', 'altos'], answer: 'altas' },
      { type: 'cloze', es: 'Tengo dos hermanas {simpáticas}.', en: 'I have two nice sisters.', pl: 'Mam dwie sympatyczne siostry.', hint: 'simpático' },
      { type: 'cloze', es: 'Es un {buen} amigo.', en: "He's a good friend.", pl: 'To dobry przyjaciel.', hint: 'bueno, before the noun' },
      { type: 'cloze', es: 'Los zapatos son muy {caros}.', en: 'The shoes are very expensive.', pl: 'Te buty są bardzo drogie.', hint: 'caro' },
      { type: 'type', en: 'a red car', pl: 'czerwony samochód', answer: 'un coche rojo' },
    ],
  },
  {
    id: 'g07',
    emoji: '❓',
    after: 'u06',
    title: { en: 'Asking questions: ¿qué?, ¿dónde?, ¿cuándo?', pl: 'Pytania: ¿qué?, ¿dónde?, ¿cuándo?' },
    body: `
<p>Spanish marks questions and exclamations at <b>both ends</b>: <b class="say">¿Hablas inglés?</b> <b class="say">¡Qué bien!</b></p>
<p>For a yes/no question, just raise your voice at the end — no "do" needed: <b class="say">¿Tienes hermanos?</b></p>
<div class="callout pl">🇵🇱 Like Polish, where you can ask <i>Masz rodzeństwo?</i> with intonation alone.</div>
<table>
<tr><td><b class="say">¿qué?</b></td><td>what?</td><td><i>co?</i></td></tr>
<tr><td><b class="say">¿quién?</b></td><td>who?</td><td><i>kto?</i></td></tr>
<tr><td><b class="say">¿dónde?</b></td><td>where?</td><td><i>gdzie?</i></td></tr>
<tr><td><b class="say">¿adónde?</b></td><td>where to?</td><td><i>dokąd?</i></td></tr>
<tr><td><b class="say">¿cuándo?</b></td><td>when?</td><td><i>kiedy?</i></td></tr>
<tr><td><b class="say">¿cómo?</b></td><td>how?</td><td><i>jak?</i></td></tr>
<tr><td><b class="say">¿cuánto?</b></td><td>how much / many?</td><td><i>ile?</i></td></tr>
<tr><td><b class="say">¿por qué?</b></td><td>why?</td><td><i>dlaczego?</i></td></tr>
<tr><td><b class="say">¿cuál?</b></td><td>which?</td><td><i>który?</i></td></tr>
</table>
<p>Question words always carry an <b>accent</b>. Without it, they're ordinary words: <b>que</b> (that), <b>como</b> (like), <b>porque</b> (because).</p>
<div class="callout tip">💡 <b class="say">¿Por qué?</b> — <b class="say">Porque…</b> Why? — Because… <b>cuánto</b> agrees: <b class="say">¿Cuántas hermanas tienes?</b></div>`,
    exercises: [
      { type: 'mc', q: '¿___ vives? — En Madrid.', options: ['Dónde', 'Cuándo', 'Qué'], answer: 'Dónde' },
      { type: 'mc', q: '¿___ te llamas? — Ana.', options: ['Qué', 'Cómo', 'Quién'], answer: 'Cómo' },
      { type: 'mc', q: '¿___ es? — Es mi hermano.', options: ['Quién', 'Qué', 'Cuál'], answer: 'Quién' },
      { type: 'mc', q: '¿___ hermanas tienes?', options: ['Cuánto', 'Cuántas', 'Cuántos'], answer: 'Cuántas' },
      { type: 'cloze', es: '¿{Por qué} estudias español? — Porque me gusta.', en: 'Why do you study Spanish? — Because I like it.', pl: 'Dlaczego uczysz się hiszpańskiego? — Bo mi się podoba.', hint: 'why' },
      { type: 'cloze', es: '¿{Cuándo} es tu cumpleaños?', en: 'When is your birthday?', pl: 'Kiedy są twoje urodziny?', hint: 'when' },
      { type: 'cloze', es: '¿{Qué} quieres beber?', en: 'What do you want to drink?', pl: 'Co chcesz do picia?', hint: 'what' },
      { type: 'type', en: 'Where are you from?', pl: 'Skąd jesteś?', answer: '¿de dónde eres?' },
    ],
  },
  {
    id: 'g08',
    emoji: '⚖️',
    after: 'u07',
    title: { en: 'Ser or estar?', pl: 'Ser czy estar?' },
    body: `
<p>Polish has one <i>być</i>; Spanish splits it in two. The basic idea:</p>
<table>
<tr><th>ser — what something IS</th><th>estar — how or where it IS</th></tr>
<tr><td>identity, name: <b class="say">Soy Ana.</b></td><td>location: <b class="say">Estoy en casa.</b></td></tr>
<tr><td>origin: <b class="say">Es de Cracovia.</b></td><td>mood, feelings: <b class="say">Estoy contenta.</b></td></tr>
<tr><td>job: <b class="say">Es médica.</b></td><td>temporary state: <b class="say">Está enferma.</b></td></tr>
<tr><td>character, looks: <b class="say">Es simpática.</b></td><td>result of a change: <b class="say">La tienda está cerrada.</b></td></tr>
<tr><td>time, dates, events: <b class="say">Son las tres.</b></td><td><b class="say">¿Cómo estás?</b> — <b class="say">Estoy bien.</b></td></tr>
</table>
<div class="callout pl">🇵🇱 A handy test: if Polish could use <i>czuje się</i> or <i>znajduje się</i>, it's <b>estar</b>. If it describes who or what someone is, it's <b>ser</b>.</div>
<h3>Same adjective, different meaning</h3>
<ul>
<li><b class="say">Es aburrido.</b> (he's boring) · <b class="say">Está aburrido.</b> (he's bored)</li>
<li><b class="say">Es listo.</b> (he's clever) · <b class="say">Está listo.</b> (he's ready)</li>
<li><b class="say">La sopa está rica.</b> (tastes good) · <b class="say">Es rico.</b> (he's rich)</li>
</ul>
<div class="callout tip">💡 Events "take place" with <b>ser</b>: <b class="say">La fiesta es en mi casa.</b> But people and things are located with <b>estar</b>: <b class="say">Mi casa está en el centro.</b></div>`,
    exercises: [
      { type: 'mc', q: 'Mi hermana ___ profesora.', options: ['es', 'está'], answer: 'es' },
      { type: 'mc', q: 'Madrid ___ en España.', options: ['es', 'está'], answer: 'está' },
      { type: 'mc', q: 'Hoy ___ muy cansada.', options: ['soy', 'estoy'], answer: 'estoy' },
      { type: 'mc', q: 'Mi novio ___ muy simpático.', options: ['es', 'está'], answer: 'es' },
      { type: 'mc', q: 'La fiesta ___ en mi casa.', options: ['es', 'está'], answer: 'es' },
      { type: 'mc', q: 'La película ___ aburrida. (it is a boring film)', options: ['es', 'está'], answer: 'es' },
      { type: 'cloze', es: 'Nosotros {somos} de Polonia.', en: "We're from Poland.", pl: 'Jesteśmy z Polski.', hint: 'origin' },
      { type: 'cloze', es: '¿Dónde {están} las llaves?', en: 'Where are the keys?', pl: 'Gdzie są klucze?', hint: 'location' },
      { type: 'cloze', es: 'La tienda {está} cerrada.', en: 'The shop is closed.', pl: 'Sklep jest zamknięty.', hint: 'state' },
      { type: 'type', en: "I'm happy today.", pl: 'Dziś jestem zadowolona.', answer: 'hoy (yo) estoy contenta / (yo) estoy contenta hoy' },
    ],
  },
  {
    id: 'g09',
    emoji: '📍',
    after: 'u08',
    title: { en: 'Hay or está? There is vs it is (somewhere)', pl: 'Hay czy está? Jest (jakiś) czy jest (ten)' },
    body: `
<p><b class="say">hay</b> = there is / there are. One form for everything, singular and plural.</p>
<ul>
<li><b class="say">Hay un banco en la plaza.</b> — There's a bank in the square.</li>
<li><b class="say">Hay muchos turistas.</b> — There are lots of tourists.</li>
<li><b class="say">¿Hay agua?</b> — Is there any water?</li>
</ul>
<p>Use <b>hay</b> to say that something <b>exists</b> somewhere — with <b>un, una, unos</b>, numbers, <b>mucho</b>, or nothing. Use <b>estar</b> for the location of something <b>specific</b> — with <b>el, la, mi, tu</b> or a name.</p>
<table>
<tr><td><b class="say">Hay un supermercado cerca.</b></td><td><b class="say">El supermercado está cerca.</b></td></tr>
<tr><td>There's a supermarket nearby.</td><td>The supermarket is nearby.</td></tr>
</table>
<div class="callout pl">🇵🇱 It's the difference between <i>Jest tu jakiś bank?</i> (<b>hay</b>) and <i>Gdzie jest ten bank?</i> (<b>está</b>). Polish has no articles, so watch the article in Spanish: <b>un</b> → hay, <b>el</b> → está.</div>
<div class="callout tip">💡 <b class="say">hay que</b> + infinitive = one must: <b class="say">Hay que pagar aquí.</b> — <i>Trzeba tu zapłacić.</i></div>`,
    exercises: [
      { type: 'mc', q: '___ un restaurante muy bueno aquí.', options: ['Hay', 'Está', 'Es'], answer: 'Hay' },
      { type: 'mc', q: 'El restaurante ___ en la plaza.', options: ['hay', 'está', 'es'], answer: 'está' },
      { type: 'mc', q: '¿Dónde ___ mis gafas?', options: ['hay', 'están', 'son'], answer: 'están' },
      { type: 'mc', q: '___ muchos turistas en verano.', options: ['Hay', 'Están', 'Son'], answer: 'Hay' },
      { type: 'cloze', es: '¿{Hay} una farmacia por aquí?', en: 'Is there a pharmacy around here?', pl: 'Czy jest tu gdzieś apteka?', hint: 'there is' },
      { type: 'cloze', es: 'Tu móvil {está} en la mesa.', en: 'Your phone is on the table.', pl: 'Twój telefon jest na stole.', hint: 'location' },
      { type: 'cloze', es: 'En mi calle no {hay} tiendas.', en: 'There are no shops in my street.', pl: 'Na mojej ulicy nie ma sklepów.', hint: 'there are' },
      { type: 'type', en: 'There are two beds in the room.', pl: 'W pokoju są dwa łóżka.', answer: 'hay dos camas en la habitación / en la habitación hay dos camas' },
    ],
  },
  {
    id: 'g10',
    emoji: '🕐',
    after: 'u09',
    title: { en: 'Telling the time & dates', pl: 'Godziny i daty' },
    body: `
<p><b class="say">¿Qué hora es?</b> Use <b>es la</b> for one o'clock, <b>son las</b> for the rest (the hours are feminine — <i>las horas</i>):</p>
<ul>
<li><b class="say">Es la una.</b> (1:00) · <b class="say">Son las dos.</b> (2:00) · <b class="say">Son las diez.</b></li>
<li><b class="say">Son las tres y cuarto.</b> (3:15) · <b class="say">Son las tres y media.</b> (3:30)</li>
<li><b class="say">Son las cuatro menos cuarto.</b> (3:45) · <b class="say">Son las cinco menos diez.</b> (4:50)</li>
</ul>
<p>At what time? <b class="say">¿A qué hora?</b> — <b class="say">A las ocho.</b> Part of the day: <b class="say">de la mañana</b>, <b class="say">de la tarde</b>, <b class="say">de la noche</b>.</p>
<div class="callout pl">🇵🇱 Like Polish <i>za kwadrans czwarta</i>, Spanish counts back from the next hour: <b>las cuatro menos cuarto</b> = "four minus a quarter".</div>
<h3>Days and dates</h3>
<ul>
<li>On Monday = <b class="say">el lunes</b> (no preposition!). Every Monday = <b class="say">los lunes</b>.</li>
<li>Dates use ordinary numbers: <b class="say">el cinco de mayo</b>, <b class="say">el veinte de julio</b>. The first: <b class="say">el uno de enero</b> (or <i>el primero</i>).</li>
<li>Days and months are lowercase: <b>lunes</b>, <b>mayo</b>.</li>
</ul>`,
    exercises: [
      { type: 'mc', q: '1:00 → ___ la una.', options: ['Es', 'Son', 'Está'], answer: 'Es' },
      { type: 'mc', q: '3:30 → Son las tres y ___.', options: ['media', 'medio', 'cuarto'], answer: 'media' },
      { type: 'mc', q: '4:45 → Son las cinco ___ cuarto.', options: ['menos', 'y', 'más'], answer: 'menos' },
      { type: 'mc', q: 'On Monday I work. → ___ trabajo.', options: ['El lunes', 'En lunes', 'A lunes'], answer: 'El lunes' },
      { type: 'cloze', es: 'La clase empieza {a} las nueve.', en: 'The class starts at nine.', pl: 'Lekcja zaczyna się o dziewiątej.', hint: 'at' },
      { type: 'cloze', es: 'Mi cumpleaños es el cinco {de} mayo.', en: 'My birthday is on the fifth of May.', pl: 'Moje urodziny są piątego maja.', hint: 'of' },
      { type: 'cloze', es: '{Son} las once y cuarto.', en: "It's quarter past eleven.", pl: 'Jest kwadrans po jedenastej.', hint: 'it is (plural)' },
      { type: 'type', en: "It's two o'clock.", pl: 'Jest druga.', answer: 'son las dos' },
    ],
  },
  {
    id: 'g11',
    emoji: '🔜',
    after: 'u09',
    title: { en: 'Going to & have just: ir a, acabar de', pl: 'Zamierzam i właśnie: ir a, acabar de' },
    body: `
<p>The easiest way to talk about the future: <b>ir a</b> + infinitive.</p>
<table>
<tr><td>yo</td><td><b class="say">voy a</b> comer</td></tr>
<tr><td>tú</td><td><b class="say">vas a</b> comer</td></tr>
<tr><td>él / ella / usted</td><td><b class="say">va a</b> comer</td></tr>
<tr><td>nosotros</td><td><b class="say">vamos a</b> comer</td></tr>
<tr><td>vosotros</td><td><b class="say">vais a</b> comer</td></tr>
<tr><td>ellos / ustedes</td><td><b class="say">van a</b> comer</td></tr>
</table>
<p><b class="say">Mañana voy a visitar a mi abuela.</b> — Tomorrow I'm going to visit my grandmother.</p>
<p><b class="say">¡Vamos a bailar!</b> also means "Let's dance!"</p>
<h3>The recent past: acabar de</h3>
<p><b>acabar de</b> + infinitive = to have just done: <b class="say">Acabo de llegar.</b> — I've just arrived.</p>
<div class="callout pl">🇵🇱 Like <i>właśnie przyjechałam</i>, but with a present-tense verb: <b class="say">acabo de</b>. And <b>ir a</b> works like <i>zamierzam</i> or a simple Polish future: <i>zjem, będę jeść</i>.</div>`,
    exercises: [
      { type: 'cloze', es: 'Mañana {voy} a estudiar.', en: "Tomorrow I'm going to study.", pl: 'Jutro będę się uczyć.', hint: 'ir, yo' },
      { type: 'cloze', es: '¿Qué {vas} a hacer el sábado?', en: 'What are you going to do on Saturday?', pl: 'Co będziesz robić w sobotę?', hint: 'ir, tú' },
      { type: 'cloze', es: 'Mis padres {van} a venir en julio.', en: 'My parents are going to come in July.', pl: 'Moi rodzice przyjadą w lipcu.', hint: 'ir, ellos' },
      { type: 'cloze', es: 'Va {a} llover.', en: "It's going to rain.", pl: 'Będzie padać.', hint: 'the little word' },
      { type: 'cloze', es: '{Acabo} de comer.', en: "I've just eaten.", pl: 'Właśnie zjadłam.', hint: 'have just' },
      { type: 'mc', q: '___ a la playa! (Let\'s go)', options: ['¡Vamos', '¡Vais', '¡Van'], answer: '¡Vamos' },
      { type: 'type', en: "I'm going to sleep.", pl: 'Idę spać.', answer: '(yo) voy a dormir' },
      { type: 'type', en: "We've just arrived.", pl: 'Właśnie przyjechaliśmy.', answer: '(nosotros) acabamos de llegar' },
    ],
  },
  {
    id: 'g12',
    emoji: '❤️',
    after: 'u10',
    title: { en: 'Gustar: "I like" works like "podobać się"', pl: 'Gustar: działa jak "podobać się"' },
    body: `
<p>Spanish doesn't say "I like coffee". It says "coffee pleases me": <b class="say">Me gusta el café.</b> The thing you like is the subject.</p>
<div class="callout pl">🇵🇱 You know this structure already: <i>Podoba mi się ten film</i> → <b class="say">Me gusta esta película.</b> <i>Podobają mi się te buty</i> → <b class="say">Me gustan estos zapatos.</b> One thing → <b>gusta</b>; several → <b>gustan</b>.</div>
<table>
<tr><td>(a mí)</td><td><b class="say">me gusta</b></td><td><i>mi się podoba</i></td></tr>
<tr><td>(a ti)</td><td><b class="say">te gusta</b></td><td><i>ci się podoba</i></td></tr>
<tr><td>(a él / ella / usted)</td><td><b class="say">le gusta</b></td><td><i>jemu / jej się podoba</i></td></tr>
<tr><td>(a nosotros)</td><td><b class="say">nos gusta</b></td><td><i>nam się podoba</i></td></tr>
<tr><td>(a vosotros)</td><td><b class="say">os gusta</b></td><td><i>wam się podoba</i></td></tr>
<tr><td>(a ellos / ustedes)</td><td><b class="say">les gusta</b></td><td><i>im się podoba</i></td></tr>
</table>
<p>With a verb, always <b>gusta</b>: <b class="say">Me gusta bailar.</b></p>
<p>Add <b>a mí, a ti, a Ana…</b> for emphasis or clarity: <b class="say">A Ana le gusta el té.</b> <b class="say">¿A ti te gusta?</b> — <b class="say">A mí sí.</b> / <b class="say">A mí no.</b></p>
<div class="callout tip">💡 Same pattern: <b class="say">me encanta</b> (I love it), <b class="say">me duele</b> (it hurts — <i>boli mnie</i>), <b class="say">me interesa</b>, <b class="say">me parece</b>.</div>`,
    exercises: [
      { type: 'mc', q: 'Me ___ el chocolate.', options: ['gusta', 'gustan', 'gusto'], answer: 'gusta' },
      { type: 'mc', q: 'Me ___ los perros.', options: ['gusta', 'gustan', 'gusto'], answer: 'gustan' },
      { type: 'mc', q: 'A mi madre ___ gusta cocinar.', options: ['me', 'le', 'la'], answer: 'le' },
      { type: 'mc', q: '¿A ti ___ gusta el fútbol?', options: ['te', 'tú', 'ti'], answer: 'te' },
      { type: 'cloze', es: 'Nos {encanta} viajar.', en: 'We love travelling.', pl: 'Uwielbiamy podróżować.', hint: 'encantar' },
      { type: 'cloze', es: 'Me {duelen} los pies.', en: 'My feet hurt.', pl: 'Bolą mnie stopy.', hint: 'doler, plural' },
      { type: 'cloze', es: 'A mis padres {les} gusta el campo.', en: 'My parents like the countryside.', pl: 'Moi rodzice lubią wieś.', hint: 'to them' },
      { type: 'type', en: 'I like Spanish music.', pl: 'Lubię hiszpańską muzykę.', answer: '(a mí) me gusta la música española' },
      { type: 'type', en: "I don't like cats.", pl: 'Nie lubię kotów.', answer: '(a mí) no me gustan los gatos' },
    ],
  },
  {
    id: 'g13',
    emoji: '🗺️',
    after: 'u11',
    title: { en: 'Where to and where: a, en, al, del', pl: 'Dokąd i gdzie: a, en, al, del' },
    body: `
<p>Movement <b>towards</b> a place: <b>a</b>. Being <b>in</b> a place: <b>en</b>.</p>
<ul>
<li><b class="say">Voy a Madrid.</b> — <i>Jadę do Madrytu.</i></li>
<li><b class="say">Vivo en Madrid.</b> — <i>Mieszkam w Madrycie.</i></li>
</ul>
<div class="callout pl">🇵🇱 It's the Polish <i>dokąd?</i> vs <i>gdzie?</i> distinction: <b class="say">¿Adónde vas?</b> (dokąd?) — <b>a</b>; <b class="say">¿Dónde estás?</b> (gdzie?) — <b>en</b>.</div>
<h3>Two compulsory contractions</h3>
<ul>
<li><b>a + el = al</b>: <b class="say">Voy al cine.</b> (but <b class="say">Voy a la playa.</b>)</li>
<li><b>de + el = del</b>: <b class="say">Vengo del trabajo.</b> · <b class="say">cerca del parque</b></li>
</ul>
<h3>Where exactly?</h3>
<table>
<tr><td><b class="say">cerca de</b> / <b class="say">lejos de</b></td><td>near / far from</td></tr>
<tr><td><b class="say">al lado de</b></td><td>next to</td></tr>
<tr><td><b class="say">delante de</b> / <b class="say">detrás de</b></td><td>in front of / behind</td></tr>
<tr><td><b class="say">encima de</b> / <b class="say">debajo de</b></td><td>on top of / under</td></tr>
<tr><td><b class="say">enfrente de</b></td><td>opposite</td></tr>
<tr><td><b class="say">entre</b></td><td>between</td></tr>
</table>
<div class="callout tip">💡 Transport uses <b>en</b>: <b class="say">en tren</b>, <b class="say">en coche</b> — but on foot is <b class="say">a pie</b>.</div>`,
    exercises: [
      { type: 'mc', q: 'Vamos ___ cine. (to the)', options: ['al', 'a el', 'en el'], answer: 'al' },
      { type: 'mc', q: 'Mi hermano vive ___ Barcelona.', options: ['a', 'en', 'de'], answer: 'en' },
      { type: 'mc', q: 'El banco está cerca ___ hotel.', options: ['de el', 'del', 'al'], answer: 'del' },
      { type: 'mc', q: 'Voy al trabajo ___ autobús.', options: ['en', 'a', 'de'], answer: 'en' },
      { type: 'cloze', es: 'Mañana voy {a} la playa.', en: "Tomorrow I'm going to the beach.", pl: 'Jutro idę na plażę.', hint: 'to' },
      { type: 'cloze', es: 'El gato está {debajo} de la mesa.', en: 'The cat is under the table.', pl: 'Kot jest pod stołem.', hint: 'under' },
      { type: 'cloze', es: 'La farmacia está {al} lado del banco.', en: "The pharmacy is next to the bank.", pl: 'Apteka jest obok banku.', hint: 'next to' },
      { type: 'type', en: "I'm going to the supermarket.", pl: 'Idę do supermarketu.', answer: '(yo) voy al supermercado' },
    ],
  },
  {
    id: 'g14',
    emoji: '👉',
    after: 'u12',
    title: { en: 'This, that, that over there: este, ese, aquel', pl: 'Ten, tamten: este, ese, aquel' },
    body: `
<p>Spanish has <b>three</b> distances:</p>
<table>
<tr><th></th><th>m</th><th>f</th><th>m pl</th><th>f pl</th></tr>
<tr><td>this (here)</td><td><b class="say">este</b></td><td><b class="say">esta</b></td><td><b class="say">estos</b></td><td><b class="say">estas</b></td></tr>
<tr><td>that (near you)</td><td><b class="say">ese</b></td><td><b class="say">esa</b></td><td><b class="say">esos</b></td><td><b class="say">esas</b></td></tr>
<tr><td>that (over there)</td><td><b class="say">aquel</b></td><td><b class="say">aquella</b></td><td><b class="say">aquellos</b></td><td><b class="say">aquellas</b></td></tr>
</table>
<ul>
<li><b class="say">Este libro es mío.</b> — This book (here, with me) is mine.</li>
<li><b class="say">¿Me das esa taza?</b> — Can you give me that cup (by you)?</li>
<li><b class="say">Aquella casa es de mis abuelos.</b> — That house (over there) is my grandparents'.</li>
</ul>
<div class="callout pl">🇵🇱 Polish mostly says <i>ten / tamten</i>. Think: <b>este</b> = <i>ten</i>, <b>aquel</b> = <i>tamten</i>, and <b>ese</b> in between — the everyday "that".</div>
<p>For an idea or unknown thing, use the neuter forms: <b class="say">esto</b>, <b class="say">eso</b>, <b class="say">aquello</b> — <b class="say">¿Qué es esto?</b> <b class="say">Eso es verdad.</b></p>
<div class="callout tip">💡 Watch the spelling: <b>este</b> (this) vs <b>esta</b> (this, f) vs <b>está</b> (is — with an accent).</div>`,
    exercises: [
      { type: 'mc', q: '___ camisa es muy bonita. (this)', options: ['Este', 'Esta', 'Esto'], answer: 'Esta' },
      { type: 'mc', q: '___ zapatos son caros. (these)', options: ['Estos', 'Estas', 'Este'], answer: 'Estos' },
      { type: 'mc', q: '¿Qué es ___? (this thing)', options: ['esto', 'este', 'esta'], answer: 'esto' },
      { type: 'mc', q: '___ montañas de allí. (those, far)', options: ['Aquellas', 'Esas', 'Estas'], answer: 'Aquellas' },
      { type: 'cloze', es: '{Este} año voy a viajar mucho.', en: "This year I'm going to travel a lot.", pl: 'W tym roku będę dużo podróżować.', hint: 'this (m)' },
      { type: 'cloze', es: '{Eso} no es verdad.', en: "That isn't true.", pl: 'To nieprawda.', hint: 'that (idea)' },
      { type: 'cloze', es: '¿Cuánto cuesta {esa} chaqueta?', en: 'How much is that jacket?', pl: 'Ile kosztuje ta kurtka?', hint: 'that (f, near you)' },
      { type: 'type', en: 'this week', pl: 'w tym tygodniu', answer: 'esta semana' },
    ],
  },
  {
    id: 'g15',
    emoji: '🥾',
    after: 'u13',
    title: { en: 'Irregular present: stem changes & yo forms', pl: 'Nieregularny czas teraźniejszy: zmiany w temacie i forma yo' },
    body: `
<p>Many common verbs change their stem vowel when it's <b>stressed</b> — in every form except nosotros and vosotros (draw a line round them and you get a boot shape 🥾).</p>
<table>
<tr><th>e → ie</th><th>o → ue</th><th>e → i</th></tr>
<tr><td>querer: <b class="say">quiero</b>, quieres, quiere, queremos, queréis, quieren</td><td>poder: <b class="say">puedo</b>, puedes, puede, podemos, podéis, pueden</td><td>pedir: <b class="say">pido</b>, pides, pide, pedimos, pedís, piden</td></tr>
<tr><td>pensar, empezar, cerrar, entender, preferir, sentir</td><td>dormir, volver, contar, costar, encontrar, recordar</td><td>repetir, seguir, servir, vestirse</td></tr>
</table>
<p>And <b>jugar</b>: u → ue: <b class="say">juego, juegas, jugamos</b>.</p>
<h3>Irregular only in the yo form</h3>
<p><b class="say">hago</b> (hacer) · <b class="say">pongo</b> (poner) · <b class="say">salgo</b> (salir) · <b class="say">traigo</b> (traer) · <b class="say">conozco</b> (conocer) · <b class="say">sé</b> (saber) · <b class="say">veo</b> (ver) · <b class="say">doy</b> (dar)</p>
<p>And with a stem change too: <b class="say">tengo, tienes</b> (tener) · <b class="say">vengo, vienes</b> (venir) · <b class="say">digo, dices</b> (decir).</p>
<div class="callout pl">🇵🇱 Polish has stem changes too: <i>mogę → możesz</i>, <i>niosę → niesiesz</i>. Spanish ones are more regular — once you know the verb is "boot-shaped", the pattern never changes.</div>`,
    exercises: [
      { type: 'cloze', es: '{Quiero} un café, por favor.', en: "I'd like a coffee, please.", pl: 'Poproszę kawę.', hint: 'querer, yo' },
      { type: 'cloze', es: '¿{Puedes} ayudarme?', en: 'Can you help me?', pl: 'Możesz mi pomóc?', hint: 'poder, tú' },
      { type: 'cloze', es: 'Nosotros {podemos} ir mañana.', en: 'We can go tomorrow.', pl: 'Możemy iść jutro.', hint: 'poder, nosotros' },
      { type: 'cloze', es: 'Mi hijo {duerme} mucho.', en: 'My son sleeps a lot.', pl: 'Mój syn dużo śpi.', hint: 'dormir' },
      { type: 'cloze', es: 'Siempre {pido} lo mismo.', en: 'I always order the same thing.', pl: 'Zawsze zamawiam to samo.', hint: 'pedir, yo' },
      { type: 'cloze', es: 'No {sé} dónde está.', en: "I don't know where it is.", pl: 'Nie wiem, gdzie to jest.', hint: 'saber, yo' },
      { type: 'cloze', es: '{Salgo} de casa a las ocho.', en: 'I leave home at eight.', pl: 'Wychodzę z domu o ósmej.', hint: 'salir, yo' },
      { type: 'mc', q: '¿A qué hora ___ la película? (empezar)', options: ['empeza', 'empieza', 'empiezan'], answer: 'empieza' },
      { type: 'type', en: "I'm doing my homework.", pl: 'Odrabiam lekcje.', answer: '(yo) hago los deberes' },
    ],
  },
  {
    id: 'g16',
    emoji: '🪥',
    after: 'u14',
    title: { en: 'Reflexive verbs: me, te, se = "się"', pl: 'Czasowniki zwrotne: me, te, se = "się"' },
    body: `
<p>Many daily-routine verbs are reflexive: the action falls back on the person doing it.</p>
<table>
<tr><td>yo</td><td><b class="say">me levanto</b></td></tr>
<tr><td>tú</td><td><b class="say">te levantas</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say">se levanta</b></td></tr>
<tr><td>nosotros</td><td><b class="say">nos levantamos</b></td></tr>
<tr><td>vosotros</td><td><b class="say">os levantáis</b></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say">se levantan</b></td></tr>
</table>
<div class="callout pl">🇵🇱 This is your <i>się</i> — but it changes with the person: <i>myję się</i> = <b class="say">me lavo</b>, <i>myjesz się</i> = <b class="say">te lavas</b>. And many match Polish: <b class="say">llamarse</b> (<i>nazywać się</i>), <b class="say">sentirse</b> (<i>czuć się</i>), <b class="say">quedarse</b> (<i>zostać</i>), <b class="say">reírse</b> (<i>śmiać się</i>).</div>
<p>The pronoun goes <b>before</b> a conjugated verb, or <b>attached</b> to an infinitive:</p>
<ul>
<li><b class="say">Me ducho por la mañana.</b></li>
<li><b class="say">Voy a ducharme.</b> = <b class="say">Me voy a duchar.</b> (both correct)</li>
</ul>
<div class="callout tip">💡 With body parts and clothes Spanish uses <b>el / la</b>, not "my": <b class="say">Me lavo las manos.</b> — <i>Myję ręce.</i> Polish does the same!</div>`,
    exercises: [
      { type: 'cloze', es: '{Me} levanto a las siete.', en: 'I get up at seven.', pl: 'Wstaję o siódmej.', hint: 'myself' },
      { type: 'cloze', es: '¿Cómo {te} llamas?', en: "What's your name?", pl: 'Jak się nazywasz?', hint: 'yourself' },
      { type: 'cloze', es: 'Mi hermana {se} ducha por la noche.', en: 'My sister showers in the evening.', pl: 'Moja siostra bierze prysznic wieczorem.', hint: 'herself' },
      { type: 'cloze', es: 'Nosotros {nos} acostamos tarde.', en: 'We go to bed late.', pl: 'Kładziemy się późno.', hint: 'ourselves' },
      { type: 'cloze', es: 'Voy a {vestirme}.', en: "I'm going to get dressed.", pl: 'Idę się ubrać.', hint: 'vestirse, yo, attached' },
      { type: 'mc', q: 'Me lavo ___ dientes.', options: ['mis', 'los', 'me'], answer: 'los' },
      { type: 'mc', q: '¿A qué hora ___ despertáis?', options: ['os', 'se', 'nos'], answer: 'os' },
      { type: 'type', en: 'I feel good.', pl: 'Czuję się dobrze.', answer: 'me siento bien' },
    ],
  },
  {
    id: 'g17',
    emoji: '✅',
    after: 'u15',
    title: { en: 'Pretérito perfecto: I have done', pl: 'Pretérito perfecto: zrobiłam (dziś, w tym tygodniu)' },
    body: `
<p><b>haber</b> + past participle — like English "have done".</p>
<table>
<tr><td><b class="say">he</b></td><td rowspan="6">hablado · comido · vivido</td></tr>
<tr><td><b class="say">has</b></td></tr>
<tr><td><b class="say">ha</b></td></tr>
<tr><td><b class="say">hemos</b></td></tr>
<tr><td><b class="say">habéis</b></td></tr>
<tr><td><b class="say">han</b></td></tr>
</table>
<p>Participles: <b>-ar → -ado</b>, <b>-er / -ir → -ido</b>. They never change: <b class="say">Ana ha llegado.</b></p>
<p>Irregular: <b class="say">hecho</b> (hacer) · <b class="say">dicho</b> (decir) · <b class="say">visto</b> (ver) · <b class="say">escrito</b> (escribir) · <b class="say">puesto</b> (poner) · <b class="say">vuelto</b> (volver) · <b class="say">abierto</b> (abrir) · <b class="say">roto</b> (romper) · <b class="say">muerto</b> (morir)</p>
<h3>When?</h3>
<p>In Spain, use it for the past <b>within a time that isn't over yet</b>: <b>hoy, esta mañana, esta semana, este año</b> — and for experiences: <b>ya, todavía no, nunca, alguna vez</b>.</p>
<ul>
<li><b class="say">Hoy he trabajado mucho.</b> — Today I've worked a lot.</li>
<li><b class="say">¿Has estado en México?</b> — Have you ever been to Mexico?</li>
<li><b class="say">Todavía no he comido.</b> — I haven't eaten yet.</li>
</ul>
<div class="callout pl">🇵🇱 Polish has one past tense where Spanish has several. For now: if the period isn't over (<i>dziś, w tym tygodniu</i>) or it's about experience (<i>już, jeszcze nie, nigdy</i>), use <b>he hecho</b>.</div>
<div class="callout en">🌎 Most of Latin America prefers the simple past here: <b>Hoy trabajé mucho.</b></div>`,
    exercises: [
      { type: 'cloze', es: 'Hoy {he} trabajado mucho.', en: "Today I've worked a lot.", pl: 'Dziś dużo pracowałam.', hint: 'haber, yo' },
      { type: 'cloze', es: '¿{Has} estado en Sevilla?', en: 'Have you been to Seville?', pl: 'Byłaś w Sewilli?', hint: 'haber, tú' },
      { type: 'cloze', es: 'Esta semana hemos {comido} en casa.', en: "This week we've eaten at home.", pl: 'W tym tygodniu jedliśmy w domu.', hint: 'comer' },
      { type: 'cloze', es: '¿Qué has {hecho} hoy?', en: 'What have you done today?', pl: 'Co dziś robiłaś?', hint: 'hacer' },
      { type: 'cloze', es: 'Todavía no he {visto} la película.', en: "I haven't seen the film yet.", pl: 'Jeszcze nie widziałam tego filmu.', hint: 'ver' },
      { type: 'cloze', es: 'Mis padres {han} vuelto de Polonia.', en: 'My parents have come back from Poland.', pl: 'Moi rodzice wrócili z Polski.', hint: 'haber, ellos' },
      { type: 'mc', q: 'Me has ___ la verdad. (decir)', options: ['decido', 'dicho', 'dido'], answer: 'dicho' },
      { type: 'type', en: "I've never been to Spain.", pl: 'Nigdy nie byłam w Hiszpanii.', answer: 'nunca he estado en españa / no he estado nunca en españa' },
    ],
  },
  {
    id: 'g18',
    emoji: '⏮️',
    after: 'u16',
    title: { en: 'Indefinido: the simple past (regular)', pl: 'Indefinido: czas przeszły prosty (regularny)' },
    body: `
<p>The <b>pretérito indefinido</b> tells what happened at a finished time: <b>ayer, anoche, el lunes pasado, en 2019, hace un mes</b>.</p>
<table>
<tr><th></th><th>hablar</th><th>comer</th><th>vivir</th></tr>
<tr><td>yo</td><td><b class="say">hablé</b></td><td><b class="say">comí</b></td><td><b class="say">viví</b></td></tr>
<tr><td>tú</td><td><b class="say">hablaste</b></td><td><b class="say">comiste</b></td><td><b class="say">viviste</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say">habló</b></td><td><b class="say">comió</b></td><td><b class="say">vivió</b></td></tr>
<tr><td>nosotros</td><td><b class="say">hablamos</b></td><td><b class="say">comimos</b></td><td><b class="say">vivimos</b></td></tr>
<tr><td>vosotros</td><td><b class="say">hablasteis</b></td><td><b class="say">comisteis</b></td><td><b class="say">vivisteis</b></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say">hablaron</b></td><td><b class="say">comieron</b></td><td><b class="say">vivieron</b></td></tr>
</table>
<div class="callout tip">👂 The accent matters: <b class="say">hablo</b> (I speak) vs <b class="say">habló</b> (he spoke). Stress the last syllable!</div>
<p>Spelling changes in the yo form keep the sound: <b class="say">busqué</b> (buscar), <b class="say">llegué</b> (llegar), <b class="say">empecé</b> (empezar).</p>
<h3>He hablado or hablé?</h3>
<ul>
<li><b class="say">Hoy he comido paella.</b> — today (not over yet) → perfecto</li>
<li><b class="say">Ayer comí paella.</b> — yesterday (finished) → indefinido</li>
</ul>
<div class="callout pl">🇵🇱 Both are just <i>jadłam</i> in Polish. Look at the time word: <i>dziś, w tym tygodniu</i> → <b>he comido</b>; <i>wczoraj, w zeszłym roku</i> → <b>comí</b>.</div>`,
    exercises: [
      { type: 'cloze', es: 'Ayer {hablé} con mi madre.', en: 'Yesterday I spoke to my mother.', pl: 'Wczoraj rozmawiałam z mamą.', hint: 'hablar, yo' },
      { type: 'cloze', es: 'El año pasado {viví} en Valencia.', en: 'Last year I lived in Valencia.', pl: 'W zeszłym roku mieszkałam w Walencji.', hint: 'vivir, yo' },
      { type: 'cloze', es: '¿A qué hora {llegaste} anoche?', en: 'What time did you arrive last night?', pl: 'O której wróciłaś wczoraj w nocy?', hint: 'llegar, tú' },
      { type: 'cloze', es: 'Mi hermano {compró} un coche.', en: 'My brother bought a car.', pl: 'Mój brat kupił samochód.', hint: 'comprar, él' },
      { type: 'cloze', es: 'Mis padres se {conocieron} en 1990.', en: 'My parents met in 1990.', pl: 'Moi rodzice poznali się w 1990 roku.', hint: 'conocer, ellos' },
      { type: 'cloze', es: 'Ayer {llegué} tarde al trabajo.', en: 'Yesterday I got to work late.', pl: 'Wczoraj spóźniłam się do pracy.', hint: 'llegar, yo — spelling!' },
      { type: 'mc', q: 'Hoy ___ mucho. (trabajar)', options: ['he trabajado', 'trabajé'], answer: 'he trabajado' },
      { type: 'mc', q: 'El lunes pasado ___ mucho. (trabajar)', options: ['he trabajado', 'trabajé'], answer: 'trabajé' },
      { type: 'type', en: 'Yesterday we ate at a restaurant.', pl: 'Wczoraj jedliśmy w restauracji.', answer: 'ayer (nosotros) comimos en un restaurante' },
    ],
  },
  {
    id: 'g19',
    emoji: '🌀',
    after: 'u17',
    title: { en: 'Indefinido: irregular verbs', pl: 'Indefinido: czasowniki nieregularne' },
    body: `
<p><b>ser</b> and <b>ir</b> share the same forms — context tells them apart:</p>
<p><b class="say">fui, fuiste, fue, fuimos, fuisteis, fueron</b></p>
<ul>
<li><b class="say">Fui a Madrid.</b> — I went to Madrid. · <b class="say">Fue un día perfecto.</b> — It was a perfect day.</li>
</ul>
<h3>Verbs with a new stem</h3>
<p>These take the endings <b>-e, -iste, -o, -imos, -isteis, -ieron</b> — with <b>no accents</b>:</p>
<table>
<tr><td>tener → <b class="say">tuve</b></td><td>estar → <b class="say">estuve</b></td><td>poder → <b class="say">pude</b></td></tr>
<tr><td>poner → <b class="say">puse</b></td><td>saber → <b class="say">supe</b></td><td>querer → <b class="say">quise</b></td></tr>
<tr><td>venir → <b class="say">vine</b></td><td>hacer → <b class="say">hice</b> (él <b class="say">hizo</b>)</td><td>decir → <b class="say">dije</b> (ellos <b class="say">dijeron</b>)</td></tr>
</table>
<p><b class="say">Estuve en casa todo el día.</b> · <b class="say">¿Qué hiciste ayer?</b> · <b class="say">No pude venir.</b></p>
<p>Also: <b>dar</b> → <b class="say">di, dio</b> · <b>ver</b> → <b class="say">vi, vio</b> · <b>leer</b> → <b class="say">leyó, leyeron</b></p>
<p>Stem-changing <b>-ir</b> verbs change only in él and ellos: <b class="say">pidió, pidieron</b> (pedir) · <b class="say">durmió, durmieron</b> (dormir).</p>
<div class="callout pl">🇵🇱 Don't be scared of the list: it's the same dozen verbs you use every day — just as Polish <i>byłam, miałam, poszłam</i> come up constantly.</div>`,
    exercises: [
      { type: 'cloze', es: 'El verano pasado {fui} a Italia.', en: 'Last summer I went to Italy.', pl: 'Zeszłego lata pojechałam do Włoch.', hint: 'ir, yo' },
      { type: 'cloze', es: 'La fiesta {fue} increíble.', en: 'The party was incredible.', pl: 'Impreza była niesamowita.', hint: 'ser' },
      { type: 'cloze', es: 'Ayer {estuve} en casa de mi abuela.', en: 'Yesterday I was at my grandmother\'s.', pl: 'Wczoraj byłam u babci.', hint: 'estar, yo' },
      { type: 'cloze', es: '¿Qué {hiciste} el fin de semana?', en: 'What did you do at the weekend?', pl: 'Co robiłaś w weekend?', hint: 'hacer, tú' },
      { type: 'cloze', es: 'No {pude} dormir anoche.', en: "I couldn't sleep last night.", pl: 'Nie mogłam spać zeszłej nocy.', hint: 'poder, yo' },
      { type: 'cloze', es: 'Mi madre me {dijo} la verdad.', en: 'My mother told me the truth.', pl: 'Mama powiedziała mi prawdę.', hint: 'decir, ella' },
      { type: 'cloze', es: '{Tuvimos} un problema con el coche.', en: 'We had a problem with the car.', pl: 'Mieliśmy problem z samochodem.', hint: 'tener, nosotros' },
      { type: 'mc', q: 'Mis amigos ___ a la fiesta. (venir)', options: ['vinieron', 'venieron', 'vinaron'], answer: 'vinieron' },
      { type: 'mc', q: '¿Quién ___ la cena? (hacer)', options: ['hició', 'hizo', 'hace'], answer: 'hizo' },
    ],
  },
  {
    id: 'g20',
    emoji: '🎯',
    after: 'u18',
    title: { en: 'It, him, her: lo, la, los, las', pl: 'Go, ją, je: lo, la, los, las' },
    body: `
<p>Direct object pronouns replace the thing or person the action is done <b>to</b>:</p>
<table>
<tr><td><b class="say">me</b></td><td>me</td><td><i>mnie</i></td></tr>
<tr><td><b class="say">te</b></td><td>you</td><td><i>cię</i></td></tr>
<tr><td><b class="say">lo</b> / <b class="say">la</b></td><td>him, it (m) / her, it (f)</td><td><i>go / ją</i></td></tr>
<tr><td><b class="say">nos</b></td><td>us</td><td><i>nas</i></td></tr>
<tr><td><b class="say">os</b></td><td>you (all)</td><td><i>was</i></td></tr>
<tr><td><b class="say">los</b> / <b class="say">las</b></td><td>them (m / f)</td><td><i>ich / je</i></td></tr>
</table>
<ul>
<li><b class="say">¿El vestido? Lo compro.</b> — The dress? I'll buy it.</li>
<li><b class="say">¿La conoces?</b> — Do you know her?</li>
</ul>
<div class="callout pl">🇵🇱 As in Polish, the pronoun comes <b>before the verb</b>: <i>Kocham cię</i> → <b class="say">Te quiero.</b> <i>Nie znam go</i> → <b class="say">No lo conozco.</b> And it follows the noun's gender, not "it": <b>la mesa</b> → <b class="say">la</b>, like <i>stół → go</i>.</div>
<p>With an infinitive or <b>-ndo</b> form, it can also be attached: <b class="say">Voy a comprarlo.</b> = <b class="say">Lo voy a comprar.</b></p>
<div class="callout en">🇪🇸 In Spain you'll often hear <b>le</b> instead of <b>lo</b> for a man: <b class="say">Le vi ayer.</b> Both are accepted; <b>lo</b> works everywhere.</div>`,
    exercises: [
      { type: 'mc', q: '¿Tienes el libro? — Sí, ___ tengo.', options: ['lo', 'la', 'le'], answer: 'lo' },
      { type: 'mc', q: '¿Conoces a Marta? — Sí, ___ conozco.', options: ['lo', 'la', 'las'], answer: 'la' },
      { type: 'mc', q: '¿Dónde están las llaves? — No ___ encuentro.', options: ['los', 'las', 'la'], answer: 'las' },
      { type: 'cloze', es: 'Te {quiero}.', en: 'I love you.', pl: 'Kocham cię.', hint: 'querer, yo' },
      { type: 'cloze', es: '¿Los zapatos? {Los} compré ayer.', en: 'The shoes? I bought them yesterday.', pl: 'Buty? Kupiłam je wczoraj.', hint: 'them (m)' },
      { type: 'cloze', es: 'Voy a {llamarte} mañana.', en: "I'm going to call you tomorrow.", pl: 'Zadzwonię do ciebie jutro.', hint: 'llamar + you, attached' },
      { type: 'cloze', es: '¿Nos {ves}? Estamos aquí.', en: "Can you see us? We're here.", pl: 'Widzisz nas? Jesteśmy tutaj.', hint: 'ver, tú' },
      { type: 'type', en: "I don't know him.", pl: 'Nie znam go.', answer: 'no lo conozco / no le conozco' },
    ],
  },
  {
    id: 'g21',
    emoji: '🔄',
    after: 'u19',
    title: { en: 'Estar + -ando / -iendo: happening right now', pl: 'Estar + -ando / -iendo: dzieje się teraz' },
    body: `
<p><b>estar</b> + gerund = an action in progress right now:</p>
<ul>
<li><b>-ar → -ando</b>: <b class="say">Estoy hablando.</b></li>
<li><b>-er / -ir → -iendo</b>: <b class="say">Está comiendo.</b> · <b class="say">Estamos escribiendo.</b></li>
</ul>
<p>Irregular: <b class="say">leyendo</b> (leer) · <b class="say">oyendo</b> (oír) · <b class="say">yendo</b> (ir) · <b class="say">durmiendo</b> (dormir) · <b class="say">diciendo</b> (decir) · <b class="say">pidiendo</b> (pedir)</p>
<div class="callout pl">🇵🇱 Polish has no continuous form — <i>czytam</i> means both "I read" and "I'm reading". Spanish can also use the plain present (<b class="say">Leo un libro</b>), but <b class="say">Estoy leyendo</b> stresses <i>właśnie teraz</i>.</div>
<p>Other verbs + gerund:</p>
<ul>
<li><b>seguir</b> = still: <b class="say">Sigue lloviendo.</b> — It's still raining.</li>
<li><b>llevar</b> + time = have been doing: <b class="say">Llevo dos años estudiando español.</b></li>
</ul>
<div class="callout tip">💡 Pronouns attach to the gerund with an accent: <b class="say">Estoy duchándome.</b> = <b class="say">Me estoy duchando.</b></div>`,
    exercises: [
      { type: 'cloze', es: 'Ahora estoy {trabajando}.', en: "I'm working now.", pl: 'Teraz pracuję.', hint: 'trabajar' },
      { type: 'cloze', es: '¿Qué estás {haciendo}?', en: 'What are you doing?', pl: 'Co robisz?', hint: 'hacer' },
      { type: 'cloze', es: 'Los niños están {durmiendo}.', en: 'The children are sleeping.', pl: 'Dzieci śpią.', hint: 'dormir' },
      { type: 'cloze', es: 'Mi padre está {leyendo} el periódico.', en: 'My father is reading the newspaper.', pl: 'Tata czyta gazetę.', hint: 'leer' },
      { type: 'cloze', es: '{Estamos} viendo una película.', en: "We're watching a film.", pl: 'Oglądamy film.', hint: 'estar, nosotros' },
      { type: 'cloze', es: 'Sigue {lloviendo}.', en: "It's still raining.", pl: 'Wciąż pada.', hint: 'llover' },
      { type: 'mc', q: 'Ana está ___ por teléfono.', options: ['hablando', 'hablado', 'habla'], answer: 'hablando' },
      { type: 'type', en: "I'm learning Spanish.", pl: 'Uczę się hiszpańskiego.', answer: '(yo) estoy aprendiendo español / (yo) aprendo español' },
    ],
  },
  {
    id: 'g22',
    emoji: '🔀',
    after: 'u20',
    title: { en: 'Por or para?', pl: 'Por czy para?' },
    body: `
<p>Both often translate as "for", but they look in different directions.</p>
<table>
<tr><th>para → goal, destination</th><th>por ← cause, route, exchange</th></tr>
<tr><td>purpose: <b class="say">Estudio para aprender.</b></td><td>cause: <b class="say">Gracias por todo.</b></td></tr>
<tr><td>recipient: <b class="say">Es para ti.</b></td><td>through, around: <b class="say">Paseo por el parque.</b></td></tr>
<tr><td>destination: <b class="say">el tren para Madrid</b></td><td>means: <b class="say">por teléfono</b></td></tr>
<tr><td>deadline: <b class="say">para el lunes</b></td><td>price, exchange: <b class="say">por diez euros</b></td></tr>
<tr><td>opinion: <b class="say">Para mí, es fácil.</b></td><td>per: <b class="say">dos veces por semana</b></td></tr>
<tr><td></td><td>part of the day: <b class="say">por la mañana</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Polish helps: <b>para</b> ≈ <i>dla, żeby, do (celu)</i>; <b>por</b> ≈ <i>przez, za, z powodu, po</i>. <i>Dziękuję za</i> → <b class="say">gracias por</b>. <i>Spacer po parku</i> → <b class="say">por el parque</b>. <i>Prezent dla ciebie</i> → <b class="say">para ti</b>.</div>
<div class="callout tip">💡 <b class="say">¿Por qué?</b> = why (what's the cause?) · <b class="say">¿Para qué?</b> = what for (what's the goal?)</div>`,
    exercises: [
      { type: 'mc', q: 'Este regalo es ___ ti.', options: ['por', 'para'], answer: 'para' },
      { type: 'mc', q: 'Gracias ___ la invitación.', options: ['por', 'para'], answer: 'por' },
      { type: 'mc', q: 'Estudio español ___ vivir en España.', options: ['por', 'para'], answer: 'para' },
      { type: 'mc', q: 'Me gusta pasear ___ la playa.', options: ['por', 'para'], answer: 'por' },
      { type: 'mc', q: 'Voy al gimnasio tres veces ___ semana.', options: ['por', 'para'], answer: 'por' },
      { type: 'mc', q: 'Necesito el informe ___ el viernes.', options: ['por', 'para'], answer: 'para' },
      { type: 'cloze', es: 'Hablamos {por} teléfono cada día.', en: 'We talk on the phone every day.', pl: 'Codziennie rozmawiamy przez telefon.', hint: 'means' },
      { type: 'cloze', es: '{Para} mí, el español es fácil.', en: 'For me, Spanish is easy.', pl: 'Dla mnie hiszpański jest łatwy.', hint: 'opinion' },
      { type: 'cloze', es: 'Compré la bici {por} cien euros.', en: 'I bought the bike for a hundred euros.', pl: 'Kupiłam rower za sto euro.', hint: 'price' },
    ],
  },
  {
    id: 'g23',
    emoji: '🎞️',
    after: 'u21',
    title: { en: 'Imperfecto: used to, was doing', pl: 'Imperfecto: kiedyś robiłam, robiłam (w tle)' },
    body: `
<p>The imperfect describes the past as a <b>background</b>: habits, descriptions, ongoing situations.</p>
<table>
<tr><th></th><th>hablar</th><th>comer / vivir</th></tr>
<tr><td>yo</td><td><b class="say">hablaba</b></td><td><b class="say">comía</b></td></tr>
<tr><td>tú</td><td><b class="say">hablabas</b></td><td><b class="say">comías</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say">hablaba</b></td><td><b class="say">comía</b></td></tr>
<tr><td>nosotros</td><td><b class="say">hablábamos</b></td><td><b class="say">comíamos</b></td></tr>
<tr><td>vosotros</td><td><b class="say">hablabais</b></td><td><b class="say">comíais</b></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say">hablaban</b></td><td><b class="say">comían</b></td></tr>
</table>
<p>Only three irregular verbs: <b class="say">era</b> (ser) · <b class="say">iba</b> (ir) · <b class="say">veía</b> (ver).</p>
<h3>When?</h3>
<ul>
<li>Habits — "used to": <b class="say">De niña, iba a la playa todos los veranos.</b></li>
<li>Descriptions: <b class="say">La casa era grande y tenía un jardín.</b></li>
<li>Age and time in the past: <b class="say">Tenía diez años.</b> · <b class="say">Eran las ocho.</b></li>
<li>What was going on: <b class="say">Llovía y hacía frío.</b></li>
</ul>
<div class="callout pl">🇵🇱 Think of the Polish <b>imperfective</b> aspect: <i>chodziłam, jeździłam, mieszkałam</i> — repeated or ongoing, with no focus on the end. That's the imperfecto.</div>`,
    exercises: [
      { type: 'cloze', es: 'De niña {vivía} en Gdańsk.', en: 'As a child I lived in Gdańsk.', pl: 'Jako dziecko mieszkałam w Gdańsku.', hint: 'vivir, yo' },
      { type: 'cloze', es: 'Mi abuelo {era} muy alto.', en: 'My grandfather was very tall.', pl: 'Mój dziadek był bardzo wysoki.', hint: 'ser' },
      { type: 'cloze', es: 'Antes {íbamos} al cine cada semana.', en: 'We used to go to the cinema every week.', pl: 'Kiedyś chodziliśmy do kina co tydzień.', hint: 'ir, nosotros' },
      { type: 'cloze', es: 'Cuando {tenía} quince años, jugaba al tenis.', en: 'When I was fifteen, I played tennis.', pl: 'Kiedy miałam piętnaście lat, grałam w tenisa.', hint: 'tener, yo' },
      { type: 'cloze', es: 'Hacía sol y los niños {jugaban} en el parque.', en: 'It was sunny and the children were playing in the park.', pl: 'Świeciło słońce, a dzieci bawiły się w parku.', hint: 'jugar, ellos' },
      { type: 'cloze', es: 'Antes no {veía} la tele.', en: "I didn't use to watch TV.", pl: 'Kiedyś nie oglądałam telewizji.', hint: 'ver, yo' },
      { type: 'mc', q: 'Mis padres ___ en un banco. (used to work)', options: ['trabajaban', 'trabajaron', 'trabajan'], answer: 'trabajaban' },
      { type: 'type', en: 'The house was very big.', pl: 'Dom był bardzo duży.', answer: 'la casa era muy grande' },
    ],
  },
  {
    id: 'g24',
    emoji: '🎬',
    after: 'u22',
    title: { en: 'Indefinido or imperfecto?', pl: 'Indefinido czy imperfecto?' },
    body: `
<p>Think of a film: the <b>imperfecto</b> is the scenery, the <b>indefinido</b> is the action.</p>
<p><b class="say">Leía un libro cuando sonó el teléfono.</b> — I was reading a book when the phone rang.</p>
<table>
<tr><th>imperfecto — background</th><th>indefinido — event</th></tr>
<tr><td>what was going on</td><td>what happened (and finished)</td></tr>
<tr><td>habits, "used to"</td><td>one time, or a counted number of times</td></tr>
<tr><td>descriptions, feelings, age, time</td><td>a sequence: first this, then that</td></tr>
<tr><td><b class="say">Antes trabajaba mucho.</b></td><td><b class="say">Ayer trabajé diez horas.</b></td></tr>
</table>
<div class="callout pl">🇵🇱 You have a secret weapon: <b>aspect</b>. <i>Czytałam książkę, kiedy zadzwonił telefon</i> — <i>czytałam</i> (niedokonany) = <b>leía</b>, <i>zadzwonił</i> (dokonany) = <b>sonó</b>. That instinct works most of the time.</div>
<div class="callout tip">⚠️ One trap: a <b>bounded</b> stretch of time is indefinido even when Polish uses the imperfective. <i>Mieszkałam w Madrycie dwa lata</i> → <b class="say">Viví en Madrid dos años.</b> (It's over, and you say how long.)</div>`,
    exercises: [
      { type: 'mc', q: '___ la tele cuando llegó mi hermano.', options: ['Veía', 'Vi'], answer: 'Veía' },
      { type: 'mc', q: 'Ayer ___ a mi abuela.', options: ['visitaba', 'visité'], answer: 'visité' },
      { type: 'mc', q: 'De pequeña ___ mucho miedo a los perros.', options: ['tenía', 'tuve'], answer: 'tenía' },
      { type: 'mc', q: 'Mi hermano ___ en Londres tres años.', options: ['vivía', 'vivió'], answer: 'vivió' },
      { type: 'mc', q: '___ las once cuando llegamos.', options: ['Eran', 'Fueron'], answer: 'Eran' },
      { type: 'mc', q: 'Todos los veranos ___ a la playa.', options: ['íbamos', 'fuimos'], answer: 'íbamos' },
      { type: 'cloze', es: 'Hacía frío, así que me {puse} el abrigo.', en: 'It was cold, so I put on my coat.', pl: 'Było zimno, więc założyłam płaszcz.', hint: 'poner, yo — an event' },
      { type: 'cloze', es: 'Cuando era niña, {leía} mucho.', en: 'When I was a child, I read a lot.', pl: 'Kiedy byłam dzieckiem, dużo czytałam.', hint: 'leer, yo — a habit' },
    ],
  },
  {
    id: 'g25',
    emoji: '📏',
    after: 'u23',
    title: { en: 'Comparing: más, menos, tan, el más', pl: 'Porównania: más, menos, tan, el más' },
    body: `
<table>
<tr><td><b>más</b> … <b>que</b></td><td>more … than</td><td><b class="say">Madrid es más grande que Sevilla.</b></td></tr>
<tr><td><b>menos</b> … <b>que</b></td><td>less … than</td><td><b class="say">El tren es menos caro que el avión.</b></td></tr>
<tr><td><b>tan</b> … <b>como</b></td><td>as … as</td><td><b class="say">Soy tan alta como mi madre.</b></td></tr>
<tr><td><b>tanto</b> … <b>como</b></td><td>as much / many … as</td><td><b class="say">No tengo tanto dinero como tú.</b></td></tr>
</table>
<h3>Irregular</h3>
<p><b class="say">mejor</b> (better) · <b class="say">peor</b> (worse) · <b class="say">mayor</b> (older) · <b class="say">menor</b> (younger)</p>
<p><b class="say">Mi hermana es mayor que yo.</b> · <b class="say">Este vino es mejor.</b></p>
<h3>The most</h3>
<p><b>el / la / los / las + más</b> + adjective (+ <b>de</b>): <b class="say">Es la ciudad más bonita de España.</b></p>
<div class="callout pl">🇵🇱 No endings like <i>-szy</i> — always a separate word: <i>ładniejszy</i> = <b>más bonito</b>, <i>najładniejszy</i> = <b>el más bonito</b>. And "of / in" after a superlative is <b>de</b>: <i>w Hiszpanii</i> → <b>de España</b>.</div>
<div class="callout tip">💡 For "really, extremely", add <b>-ísimo</b>: <b class="say">buenísimo</b>, <b class="say">carísimo</b>, <b class="say">guapísima</b>.</div>`,
    exercises: [
      { type: 'mc', q: 'Madrid es ___ grande que Toledo.', options: ['más', 'tan', 'muy'], answer: 'más' },
      { type: 'mc', q: 'Soy tan alta ___ mi hermana.', options: ['que', 'como', 'de'], answer: 'como' },
      { type: 'mc', q: 'Este restaurante es ___ que el otro. (better)', options: ['más bueno', 'mejor', 'bonísimo'], answer: 'mejor' },
      { type: 'mc', q: 'Es el hotel más caro ___ la ciudad.', options: ['en', 'de', 'que'], answer: 'de' },
      { type: 'cloze', es: 'Mi hermano es {mayor} que yo.', en: 'My brother is older than me.', pl: 'Mój brat jest starszy ode mnie.', hint: 'older' },
      { type: 'cloze', es: 'El tren es más rápido {que} el autobús.', en: 'The train is faster than the bus.', pl: 'Pociąg jest szybszy niż autobus.', hint: 'than' },
      { type: 'cloze', es: 'La paella está {buenísima}.', en: 'The paella is really good.', pl: 'Paella jest przepyszna.', hint: 'bueno, very very' },
      { type: 'type', en: 'Spanish is easier than Polish.', pl: 'Hiszpański jest łatwiejszy niż polski.', answer: 'el español es más fácil que el polaco' },
    ],
  },
  {
    id: 'g26',
    emoji: '📋',
    after: 'u24',
    title: { en: 'Must, should, usually: tener que, deber, soler', pl: 'Muszę, powinnam, zwykle: tener que, deber, soler' },
    body: `
<table>
<tr><td><b>tener que</b> + inf.</td><td>have to (personal)</td><td><b class="say">Tengo que trabajar.</b> — <i>Muszę pracować.</i></td></tr>
<tr><td><b>hay que</b> + inf.</td><td>one must (general)</td><td><b class="say">Hay que reciclar.</b> — <i>Trzeba segregować śmieci.</i></td></tr>
<tr><td><b>deber</b> + inf.</td><td>must, should</td><td><b class="say">Debes descansar.</b> — <i>Powinnaś odpocząć.</i></td></tr>
<tr><td><b>necesitar</b> + inf.</td><td>need to</td><td><b class="say">Necesito dormir.</b> — <i>Muszę się wyspać.</i></td></tr>
<tr><td><b>poder</b> + inf.</td><td>can, may</td><td><b class="say">¿Puedo pasar?</b> — <i>Mogę wejść?</i></td></tr>
<tr><td><b>soler</b> + inf.</td><td>usually do</td><td><b class="say">Suelo cenar a las nueve.</b> — <i>Zwykle jem kolację o dziewiątej.</i></td></tr>
</table>
<div class="callout pl">🇵🇱 <b>hay que</b> is exactly <i>trzeba</i> — no person, one form. <b>tener que</b> is <i>muszę, musisz</i>. Don't forget the <b>que</b>!</div>
<div class="callout tip">💡 <b>soler</b> has no Polish or English twin — it's a verb meaning "to usually do". o → ue: <b class="say">suelo, sueles, suele</b>. Spaniards use it all the time.</div>
<p>For polite advice, the conditional is softer: <b class="say">Deberías ir al médico.</b> — You should go to the doctor.</p>`,
    exercises: [
      { type: 'cloze', es: 'Mañana {tengo} que levantarme temprano.', en: 'Tomorrow I have to get up early.', pl: 'Jutro muszę wcześnie wstać.', hint: 'have to, yo' },
      { type: 'cloze', es: 'Tienes {que} estudiar más.', en: 'You have to study more.', pl: 'Musisz się więcej uczyć.', hint: 'the little word' },
      { type: 'cloze', es: '{Hay} que pagar en efectivo.', en: 'You have to pay in cash.', pl: 'Trzeba płacić gotówką.', hint: 'one must' },
      { type: 'cloze', es: 'Los domingos {suelo} comer con mis padres.', en: 'On Sundays I usually eat with my parents.', pl: 'W niedziele zwykle jem obiad z rodzicami.', hint: 'soler, yo' },
      { type: 'cloze', es: 'No {debes} fumar aquí.', en: "You mustn't smoke here.", pl: 'Nie wolno ci tu palić.', hint: 'deber, tú' },
      { type: 'mc', q: '___ que tener paciencia. (One must)', options: ['Hay', 'Tiene', 'Es'], answer: 'Hay' },
      { type: 'mc', q: '¿___ abrir la ventana? (May I)', options: ['Puedo', 'Sé', 'Debo'], answer: 'Puedo' },
      { type: 'type', en: 'I have to go.', pl: 'Muszę iść.', answer: '(yo) tengo que irme / (yo) me tengo que ir / (yo) tengo que ir' },
    ],
  },
  {
    id: 'g27',
    emoji: '📢',
    after: 'u25',
    title: { en: 'Giving instructions: the imperative', pl: 'Polecenia: tryb rozkazujący' },
    body: `
<h3>tú — take the él form of the present</h3>
<p><b class="say">habla</b> · <b class="say">come</b> · <b class="say">escribe</b> · <b class="say">cierra</b> · <b class="say">vuelve</b></p>
<p>Eight short irregulars: <b class="say">ven</b> (venir) · <b class="say">ten</b> (tener) · <b class="say">pon</b> (poner) · <b class="say">sal</b> (salir) · <b class="say">haz</b> (hacer) · <b class="say">di</b> (decir) · <b class="say">ve</b> (ir) · <b class="say">sé</b> (ser)</p>
<h3>usted — swap the vowel</h3>
<p>-ar → <b>-e</b>, -er/-ir → <b>-a</b>, built on the yo form: <b class="say">hable</b> · <b class="say">coma</b> · <b class="say">escriba</b> · <b class="say">tenga</b> (tengo) · <b class="say">venga</b> (vengo). Plural (ustedes): <b class="say">hablen</b>, <b class="say">coman</b>.</p>
<p>Irregular: <b class="say">vaya</b> (ir) · <b class="say">sea</b> (ser) · <b class="say">dé</b> (dar) · <b class="say">esté</b> (estar) · <b class="say">sepa</b> (saber)</p>
<h3>vosotros — swap the -r for -d</h3>
<p><b class="say">hablad</b> · <b class="say">comed</b> · <b class="say">venid</b></p>
<h3>Pronouns stick to the end</h3>
<p><b class="say">Dime.</b> (Tell me.) · <b class="say">Siéntate.</b> (Sit down.) · <b class="say">Ayúdame.</b> · <b class="say">Pásame la sal.</b> — the accent keeps the stress in place.</p>
<div class="callout pl">🇵🇱 Like Polish <i>powiedz mi, usiądź, pomóż mi</i>. And <b>usted</b> works like <i>niech pani usiądzie</i>: <b class="say">Siéntese, por favor.</b></div>`,
    exercises: [
      { type: 'cloze', es: '{Habla} más despacio, por favor.', en: 'Speak more slowly, please.', pl: 'Mów wolniej, proszę.', hint: 'hablar, tú' },
      { type: 'cloze', es: '{Ven} aquí.', en: 'Come here.', pl: 'Chodź tutaj.', hint: 'venir, tú' },
      { type: 'cloze', es: '{Haz} los deberes.', en: 'Do your homework.', pl: 'Odrób lekcje.', hint: 'hacer, tú' },
      { type: 'cloze', es: '{Dime} la verdad.', en: 'Tell me the truth.', pl: 'Powiedz mi prawdę.', hint: 'decir + me' },
      { type: 'cloze', es: 'Pase y {siéntese}, por favor.', en: 'Come in and sit down, please.', pl: 'Proszę wejść i usiąść.', hint: 'sentarse, usted' },
      { type: 'cloze', es: '{Tome} esta pastilla.', en: 'Take this pill.', pl: 'Proszę wziąć tę tabletkę.', hint: 'tomar, usted' },
      { type: 'mc', q: '___ la ventana, por favor. (tú, cerrar)', options: ['Cierra', 'Cerra', 'Cierre'], answer: 'Cierra' },
      { type: 'mc', q: '___ a la derecha. (usted, girar)', options: ['Gira', 'Gire', 'Giras'], answer: 'Gire' },
      { type: 'type', en: 'Help me!', pl: 'Pomóż mi!', answer: '¡ayúdame!' },
    ],
  },
  {
    id: 'g28',
    emoji: '🎁',
    after: 'u26',
    title: { en: 'To me, to her: le, les & the personal "a"', pl: 'Mi, jej: le, les i osobowe "a"' },
    body: `
<p>Indirect object pronouns say <b>to whom</b> or <b>for whom</b>:</p>
<table>
<tr><td><b class="say">me</b></td><td>to me</td><td><i>mi</i></td></tr>
<tr><td><b class="say">te</b></td><td>to you</td><td><i>ci</i></td></tr>
<tr><td><b class="say">le</b></td><td>to him / her / you (usted)</td><td><i>mu / jej / panu / pani</i></td></tr>
<tr><td><b class="say">nos</b></td><td>to us</td><td><i>nam</i></td></tr>
<tr><td><b class="say">os</b></td><td>to you (all)</td><td><i>wam</i></td></tr>
<tr><td><b class="say">les</b></td><td>to them / you (ustedes)</td><td><i>im / państwu</i></td></tr>
</table>
<div class="callout pl">🇵🇱 It's the Polish <b>dative</b> (<i>komu?</i>): <i>Daję mu prezent</i> → <b class="say">Le doy un regalo.</b> <i>Powiedz mi</i> → <b class="say">Dime.</b></div>
<p>Spanish often <b>doubles</b> it — pronoun and the person both: <b class="say">Le doy el libro a Ana.</b> · <b class="say">Les escribo a mis padres.</b> It sounds repetitive, but it's normal.</p>
<h3>The personal "a"</h3>
<p>When the direct object is a <b>person</b> (or a beloved pet), put <b>a</b> before it:</p>
<ul>
<li><b class="say">Veo a Marta.</b> but <b class="say">Veo la casa.</b></li>
<li><b class="say">Busco a mi hermano.</b> but <b class="say">Busco un piso.</b></li>
<li><b class="say">Quiero a mi familia.</b> (I love) vs <b class="say">Quiero un café.</b> (I want)</li>
</ul>`,
    exercises: [
      { type: 'mc', q: '___ doy un regalo a mi madre.', options: ['Le', 'La', 'Les'], answer: 'Le' },
      { type: 'mc', q: '¿___ escribes a tus abuelos?', options: ['Le', 'Les', 'Los'], answer: 'Les' },
      { type: 'mc', q: 'Visito ___ mi abuela los domingos.', options: ['a', 'en', '—'], answer: 'a' },
      { type: 'mc', q: 'Busco ___ piso en el centro.', options: ['a un', 'un', 'al'], answer: 'un' },
      { type: 'cloze', es: '¿{Me} pasas el pan?', en: 'Can you pass me the bread?', pl: 'Podasz mi chleb?', hint: 'to me' },
      { type: 'cloze', es: 'Mi novio {nos} invitó a cenar.', en: 'My boyfriend invited us to dinner.', pl: 'Mój chłopak zaprosił nas na kolację.', hint: 'us' },
      { type: 'cloze', es: 'Conozco {a} tu hermana.', en: 'I know your sister.', pl: 'Znam twoją siostrę.', hint: 'personal a' },
      { type: 'type', en: 'I give him the keys.', pl: 'Daję mu klucze.', answer: '(yo) le doy las llaves' },
    ],
  },
  {
    id: 'g29',
    emoji: '🔗',
    after: 'u27',
    title: { en: 'Who, which, where: que, donde, lo que', pl: 'Który, gdzie, co: que, donde, lo que' },
    body: `
<p><b class="say">que</b> is the all-purpose relative — who, which, that — for people and things:</p>
<ul>
<li><b class="say">El chico que vive aquí es italiano.</b> — <i>Chłopak, który tu mieszka…</i></li>
<li><b class="say">El libro que leo es muy bueno.</b> — <i>Książka, którą czytam…</i></li>
</ul>
<div class="callout pl">🇵🇱 Great news: no cases! Polish needs <i>który, którego, którym, którą…</i>; Spanish just says <b>que</b>.</div>
<table>
<tr><td><b class="say">donde</b></td><td>where</td><td><b class="say">La ciudad donde nací.</b> — <i>miasto, w którym się urodziłam</i></td></tr>
<tr><td><b class="say">lo que</b></td><td>what (the thing that)</td><td><b class="say">No entiendo lo que dices.</b> — <i>Nie rozumiem, co mówisz.</i></td></tr>
<tr><td><b class="say">quien</b></td><td>who (after a preposition)</td><td><b class="say">La chica con quien hablé.</b> — <i>dziewczyna, z którą rozmawiałam</i></td></tr>
</table>
<div class="callout en">🇬🇧 English can drop "that" (the book I read). Spanish never drops <b>que</b>: <b class="say">el libro que leo</b>.</div>
<div class="callout tip">💡 <b>lo que</b> is great for emphasis: <b class="say">Lo que necesito es dormir.</b> — What I need is sleep.</div>`,
    exercises: [
      { type: 'mc', q: 'La mujer ___ trabaja conmigo es de Chile.', options: ['que', 'quien', 'lo que'], answer: 'que' },
      { type: 'mc', q: 'No sé ___ quieres.', options: ['que', 'lo que', 'quien'], answer: 'lo que' },
      { type: 'mc', q: 'Es el restaurante ___ nos conocimos.', options: ['donde', 'que', 'quien'], answer: 'donde' },
      { type: 'mc', q: 'El amigo con ___ viajo se llama Pablo.', options: ['quien', 'que', 'lo que'], answer: 'quien' },
      { type: 'cloze', es: 'La película {que} vimos ayer fue muy buena.', en: 'The film we saw yesterday was very good.', pl: 'Film, który wczoraj oglądaliśmy, był bardzo dobry.', hint: 'that' },
      { type: 'cloze', es: 'Haz {lo} que quieras.', en: 'Do whatever you want.', pl: 'Rób, co chcesz.', hint: 'what = ___ que' },
      { type: 'cloze', es: 'Este es el barrio {donde} vivo.', en: 'This is the neighbourhood where I live.', pl: 'To dzielnica, w której mieszkam.', hint: 'where' },
      { type: 'type', en: "I don't understand what you're saying.", pl: 'Nie rozumiem, co mówisz.', answer: 'no entiendo lo que dices / no entiendo lo que estás diciendo' },
    ],
  },
  {
    id: 'g30',
    emoji: '🔮',
    after: 'u28',
    title: { en: 'The future: hablaré, tendré', pl: 'Czas przyszły: hablaré, tendré' },
    body: `
<p>Take the <b>whole infinitive</b> and add the endings — the same for all three groups:</p>
<table>
<tr><td>yo</td><td>hablar<b>é</b></td><td><b class="say">hablaré</b></td></tr>
<tr><td>tú</td><td>hablar<b>ás</b></td><td><b class="say">hablarás</b></td></tr>
<tr><td>él / ella / usted</td><td>hablar<b>á</b></td><td><b class="say">hablará</b></td></tr>
<tr><td>nosotros</td><td>hablar<b>emos</b></td><td><b class="say">hablaremos</b></td></tr>
<tr><td>vosotros</td><td>hablar<b>éis</b></td><td><b class="say">hablaréis</b></td></tr>
<tr><td>ellos / ustedes</td><td>hablar<b>án</b></td><td><b class="say">hablarán</b></td></tr>
</table>
<p>Irregular stems (same endings): <b class="say">tendré</b> (tener) · <b class="say">vendré</b> (venir) · <b class="say">pondré</b> (poner) · <b class="say">saldré</b> (salir) · <b class="say">podré</b> (poder) · <b class="say">sabré</b> (saber) · <b class="say">querré</b> (querer) · <b class="say">haré</b> (hacer) · <b class="say">diré</b> (decir) · <b class="say">habrá</b> (hay)</p>
<div class="callout pl">🇵🇱 In speech, Spaniards often prefer <b>ir a</b> for plans (<b class="say">Voy a llamar</b>). The future tense sounds more like a promise or prediction: <b class="say">Te llamaré.</b> — <i>Zadzwonię do ciebie.</i></div>
<div class="callout tip">💡 It also expresses a guess about now: <b class="say">¿Dónde está Ana? — Estará en casa.</b> — <i>Pewnie jest w domu.</i></div>`,
    exercises: [
      { type: 'cloze', es: 'Mañana {lloverá} en el norte.', en: 'Tomorrow it will rain in the north.', pl: 'Jutro będzie padać na północy.', hint: 'llover' },
      { type: 'cloze', es: 'Te {llamaré} esta noche.', en: "I'll call you tonight.", pl: 'Zadzwonię do ciebie wieczorem.', hint: 'llamar, yo' },
      { type: 'cloze', es: 'El año que viene {viviremos} en Málaga.', en: "Next year we'll live in Málaga.", pl: 'W przyszłym roku będziemy mieszkać w Maladze.', hint: 'vivir, nosotros' },
      { type: 'cloze', es: 'No {tendré} tiempo mañana.', en: "I won't have time tomorrow.", pl: 'Jutro nie będę mieć czasu.', hint: 'tener, yo' },
      { type: 'cloze', es: '¿Qué {harás} en verano?', en: 'What will you do in summer?', pl: 'Co będziesz robić latem?', hint: 'hacer, tú' },
      { type: 'cloze', es: 'Creo que {habrá} mucha gente.', en: "I think there'll be lots of people.", pl: 'Myślę, że będzie dużo ludzi.', hint: 'hay' },
      { type: 'mc', q: 'Mis padres ___ en agosto. (venir)', options: ['venirán', 'vendrán', 'vendran'], answer: 'vendrán' },
      { type: 'type', en: "I'll tell you tomorrow.", pl: 'Powiem ci jutro.', answer: 'te lo diré mañana / mañana te lo diré / te diré mañana' },
    ],
  },
  {
    id: 'g31',
    emoji: '⏳',
    after: 'u32',
    title: { en: 'How long? hace, desde hace, llevar', pl: 'Jak długo? hace, desde hace, llevar' },
    body: `
<table>
<tr><td><b>hace</b> + time</td><td>ago</td><td><b class="say">Llegué hace tres días.</b> — <i>Przyjechałam trzy dni temu.</i></td></tr>
<tr><td>present + <b>desde hace</b></td><td>for (still going on)</td><td><b class="say">Vivo aquí desde hace dos años.</b> — <i>Mieszkam tu od dwóch lat.</i></td></tr>
<tr><td>present + <b>desde</b></td><td>since</td><td><b class="say">Trabajo aquí desde enero.</b> — <i>Pracuję tu od stycznia.</i></td></tr>
<tr><td><b>llevar</b> + time + -ndo</td><td>have been doing</td><td><b class="say">Llevo un año estudiando español.</b></td></tr>
<tr><td>past + <b>durante</b></td><td>for (finished)</td><td><b class="say">Viví en Londres durante dos años.</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Spanish works like Polish, not English: <i>Mieszkam tu od dwóch lat</i> — present tense! — <b class="say">Vivo aquí desde hace dos años.</b> Never "he vivido" here as English would.</div>
<p>To ask: <b class="say">¿Cuánto tiempo llevas en España?</b> — How long have you been in Spain? · <b class="say">¿Desde cuándo?</b> — Since when?</p>`,
    exercises: [
      { type: 'mc', q: 'Llegué a Madrid ___ un mes. (a month ago)', options: ['hace', 'desde', 'durante'], answer: 'hace' },
      { type: 'mc', q: 'Estudio español ___ hace un año.', options: ['desde', 'durante', 'por'], answer: 'desde' },
      { type: 'mc', q: 'Trabajo aquí ___ marzo.', options: ['desde', 'hace', 'desde hace'], answer: 'desde' },
      { type: 'mc', q: 'Vivo aquí desde hace dos años. =', options: ['Llevo dos años viviendo aquí.', 'Viví aquí dos años.', 'Vivía aquí hace dos años.'], answer: 'Llevo dos años viviendo aquí.' },
      { type: 'cloze', es: '{Llevo} tres horas esperando.', en: "I've been waiting for three hours.", pl: 'Czekam od trzech godzin.', hint: 'llevar, yo' },
      { type: 'cloze', es: 'Nos conocimos {hace} diez años.', en: 'We met ten years ago.', pl: 'Poznaliśmy się dziesięć lat temu.', hint: 'ago' },
      { type: 'cloze', es: 'Estuve en Polonia {durante} el verano.', en: 'I was in Poland during the summer.', pl: 'Byłam w Polsce przez lato.', hint: 'during' },
      { type: 'type', en: "I've lived in Spain for a year.", pl: 'Mieszkam w Hiszpanii od roku.', answer: 'vivo en españa desde hace un año / llevo un año viviendo en españa / llevo un año en españa' },
    ],
  },
  {
    id: 'g32',
    emoji: '💭',
    after: 'u34',
    title: { en: 'The conditional: would', pl: 'Tryb warunkowy: -łabym' },
    body: `
<p>Whole infinitive + <b>-ía</b> endings (the imperfect endings of -er verbs):</p>
<table>
<tr><td>yo</td><td><b class="say">hablaría</b></td><td><i>mówiłabym</i></td></tr>
<tr><td>tú</td><td><b class="say">hablarías</b></td><td><i>mówiłabyś</i></td></tr>
<tr><td>él / ella / usted</td><td><b class="say">hablaría</b></td><td><i>mówiłby / mówiłaby</i></td></tr>
<tr><td>nosotros</td><td><b class="say">hablaríamos</b></td><td><i>mówilibyśmy</i></td></tr>
<tr><td>vosotros</td><td><b class="say">hablaríais</b></td><td><i>mówilibyście</i></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say">hablarían</b></td><td><i>mówiliby</i></td></tr>
</table>
<p>Same irregular stems as the future: <b class="say">tendría</b> · <b class="say">haría</b> · <b class="say">podría</b> · <b class="say">diría</b> · <b class="say">querría</b> · <b class="say">saldría</b> · <b class="say">vendría</b> · <b class="say">habría</b></p>
<h3>Three everyday uses</h3>
<ul>
<li>Being polite: <b class="say">Me gustaría un café.</b> · <b class="say">¿Podrías ayudarme?</b></li>
<li>Advice: <b class="say">Deberías descansar.</b> · <b class="say">Yo que tú, iría.</b> (If I were you, I'd go.)</li>
<li>Imagining: <b class="say">Con más dinero, viviría en la playa.</b></li>
</ul>
<div class="callout pl">🇵🇱 It's your <i>-bym, -byś</i> form: <i>chciałabym</i> = <b class="say">me gustaría</b> / <b class="say">querría</b>; <i>mogłabyś?</i> = <b class="say">¿podrías?</b></div>`,
    exercises: [
      { type: 'cloze', es: 'Me {gustaría} viajar a Chile.', en: "I'd like to travel to Chile.", pl: 'Chciałabym pojechać do Chile.', hint: 'gustar' },
      { type: 'cloze', es: '¿{Podrías} cerrar la puerta?', en: 'Could you close the door?', pl: 'Mogłabyś zamknąć drzwi?', hint: 'poder, tú' },
      { type: 'cloze', es: '{Deberías} ir al médico.', en: 'You should go to the doctor.', pl: 'Powinnaś iść do lekarza.', hint: 'deber, tú' },
      { type: 'cloze', es: 'Yo que tú, no {diría} nada.', en: "If I were you, I wouldn't say anything.", pl: 'Na twoim miejscu nic bym nie mówiła.', hint: 'decir, yo' },
      { type: 'cloze', es: 'Con más tiempo, {haríamos} más deporte.', en: "With more time, we'd do more sport.", pl: 'Mając więcej czasu, uprawialibyśmy więcej sportu.', hint: 'hacer, nosotros' },
      { type: 'mc', q: '¿Qué ___ tú en mi lugar? (hacer)', options: ['harías', 'hacerías', 'hacías'], answer: 'harías' },
      { type: 'mc', q: 'Sin coche, ___ en autobús. (ir, yo)', options: ['iría', 'iba', 'iré'], answer: 'iría' },
      { type: 'type', en: "I'd like a glass of water.", pl: 'Poproszę szklankę wody.', answer: 'me gustaría un vaso de agua / querría un vaso de agua' },
    ],
  },
  {
    id: 'g33',
    emoji: '🌫️',
    after: 'u35',
    title: { en: 'The present subjunctive: forms', pl: 'Tryb łączący (subjuntivo): formy' },
    body: `
<p>The <b>subjunctive</b> is the mood of wishes, doubts and things not (yet) real. It's very common in Spanish — you'll meet it in the next lessons. First, the forms.</p>
<p>Take the <b>yo</b> form of the present, drop the <b>-o</b>, and swap the vowel: <b>-ar → -e</b>, <b>-er / -ir → -a</b>.</p>
<table>
<tr><th></th><th>hablar (hablo)</th><th>comer (como)</th><th>tener (tengo)</th></tr>
<tr><td>yo</td><td><b class="say">hable</b></td><td><b class="say">coma</b></td><td><b class="say">tenga</b></td></tr>
<tr><td>tú</td><td><b class="say">hables</b></td><td><b class="say">comas</b></td><td><b class="say">tengas</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say">hable</b></td><td><b class="say">coma</b></td><td><b class="say">tenga</b></td></tr>
<tr><td>nosotros</td><td><b class="say">hablemos</b></td><td><b class="say">comamos</b></td><td><b class="say">tengamos</b></td></tr>
<tr><td>vosotros</td><td><b class="say">habléis</b></td><td><b class="say">comáis</b></td><td><b class="say">tengáis</b></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say">hablen</b></td><td><b class="say">coman</b></td><td><b class="say">tengan</b></td></tr>
</table>
<p>So: <b class="say">haga</b> (hago) · <b class="say">diga</b> (digo) · <b class="say">venga</b> (vengo) · <b class="say">salga</b> (salgo) · <b class="say">conozca</b> (conozco). Stem changes stay: <b class="say">quiera</b>, <b class="say">pueda</b>, <b class="say">pida</b>.</p>
<p>Six irregulars: <b class="say">sea</b> (ser) · <b class="say">vaya</b> (ir) · <b class="say">esté</b> (estar) · <b class="say">dé</b> (dar) · <b class="say">sepa</b> (saber) · <b class="say">haya</b> (haber)</p>
<div class="callout tip">💡 You already know these forms: they're the <b>usted</b> commands — <b class="say">hable</b>, <b class="say">venga</b>, <b class="say">tenga</b>.</div>`,
    exercises: [
      { type: 'mc', q: 'hablar → que yo ___', options: ['hable', 'habla', 'hablo'], answer: 'hable' },
      { type: 'mc', q: 'vivir → que tú ___', options: ['vives', 'vivas', 'vivis'], answer: 'vivas' },
      { type: 'mc', q: 'hacer → que él ___', options: ['hace', 'haga', 'hiciera'], answer: 'haga' },
      { type: 'mc', q: 'ir → que nosotros ___', options: ['vamos', 'vayamos', 'iremos'], answer: 'vayamos' },
      { type: 'mc', q: 'ser → que ellos ___', options: ['sean', 'son', 'sen'], answer: 'sean' },
      { type: 'cloze', es: 'Espero que {tengas} un buen día.', en: 'I hope you have a good day.', pl: 'Mam nadzieję, że będziesz mieć dobry dzień.', hint: 'tener, tú' },
      { type: 'cloze', es: 'Quiero que me {digas} la verdad.', en: 'I want you to tell me the truth.', pl: 'Chcę, żebyś powiedziała mi prawdę.', hint: 'decir, tú' },
      { type: 'cloze', es: 'Ojalá {esté} en casa.', en: "I hope she's at home.", pl: 'Oby była w domu.', hint: 'estar, ella' },
    ],
  },
  {
    id: 'g34',
    emoji: '🤞',
    after: 'u36',
    title: { en: 'Subjunctive: wishes, requests & feelings', pl: 'Subjuntivo: życzenia, prośby i uczucia' },
    body: `
<p>When one person <b>wants, asks, hopes or feels something about another person's action</b>, the second verb goes into the subjunctive:</p>
<ul>
<li><b class="say">Quiero que vengas.</b> — I want you to come.</li>
<li><b class="say">Espero que te guste.</b> — I hope you like it.</li>
<li><b class="say">Te pido que me ayudes.</b> — I'm asking you to help me.</li>
<li><b class="say">Me alegra que estés aquí.</b> — I'm glad you're here.</li>
<li><b class="say">Es importante que descanses.</b> — It's important that you rest.</li>
</ul>
<div class="callout pl">🇵🇱 Polish marks this with <i>żeby</i>: <i>Chcę, <b>żebyś</b> przyszła</i> → <b class="say">Quiero que vengas.</b> If Polish says <i>żeby</i> after a wish or request, Spanish uses the subjunctive.</div>
<p>Same person? Use the infinitive, as in Polish: <b class="say">Quiero ir.</b> — <i>Chcę iść.</i> (not "quiero que vaya")</p>
<p><b class="say">¡Ojalá!</b> (if only, I hope) always takes it: <b class="say">¡Ojalá haga buen tiempo!</b></p>
<p>Good wishes use <b>que</b> + subjunctive: <b class="say">¡Que te mejores!</b> (Get well!) · <b class="say">¡Que lo pases bien!</b> (Have fun!) · <b class="say">¡Que aproveche!</b></p>`,
    exercises: [
      { type: 'mc', q: 'Quiero que tú ___ conmigo. (venir)', options: ['vienes', 'vengas', 'venir'], answer: 'vengas' },
      { type: 'mc', q: 'Quiero ___ al cine. (I want to go)', options: ['ir', 'que vaya', 'voy'], answer: 'ir' },
      { type: 'mc', q: 'Espero que ___ bien. (estar, tú)', options: ['estás', 'estés', 'estar'], answer: 'estés' },
      { type: 'cloze', es: 'Mi madre quiere que {estudie} medicina.', en: 'My mother wants me to study medicine.', pl: 'Mama chce, żebym studiowała medycynę.', hint: 'estudiar, yo' },
      { type: 'cloze', es: 'Ojalá {haga} sol mañana.', en: "I hope it's sunny tomorrow.", pl: 'Oby jutro było słońce.', hint: 'hacer' },
      { type: 'cloze', es: 'Me alegra que {estés} aquí.', en: "I'm glad you're here.", pl: 'Cieszę się, że tu jesteś.', hint: 'estar, tú' },
      { type: 'cloze', es: '¡Que te {mejores}!', en: 'Get well soon!', pl: 'Wracaj do zdrowia!', hint: 'mejorarse, tú' },
      { type: 'cloze', es: 'Te pido que no {llegues} tarde.', en: "I'm asking you not to be late.", pl: 'Proszę cię, żebyś się nie spóźniła.', hint: 'llegar, tú — spelling!' },
      { type: 'type', en: 'Have fun!', pl: 'Baw się dobrze!', answer: '¡que lo pases bien! / ¡que te diviertas!' },
    ],
  },
  {
    id: 'g35',
    emoji: '🤔',
    after: 'u37',
    title: { en: 'Subjunctive: doubt & "I don\'t think"', pl: 'Subjuntivo: wątpliwość i "nie sądzę"' },
    body: `
<p>Saying something <b>is</b> true → indicative. Doubting or denying it → subjunctive.</p>
<table>
<tr><th>certain → indicative</th><th>doubtful → subjunctive</th></tr>
<tr><td><b class="say">Creo que tiene razón.</b></td><td><b class="say">No creo que tenga razón.</b></td></tr>
<tr><td><b class="say">Pienso que es verdad.</b></td><td><b class="say">No pienso que sea verdad.</b></td></tr>
<tr><td><b class="say">Es verdad que llueve.</b></td><td><b class="say">Es posible que llueva.</b></td></tr>
<tr><td><b class="say">Estoy segura de que viene.</b></td><td><b class="say">Dudo que venga.</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Again, listen for <i>żeby</i>: <i>Nie sądzę, <b>żeby</b> miał rację</i> → <b class="say">No creo que tenga razón.</b> <i>Wątpię, żeby przyszedł</i> → <b class="say">Dudo que venga.</b></div>
<p>Also with: <b class="say">es posible que</b>, <b class="say">es probable que</b>, <b class="say">puede que</b>, <b class="say">no es verdad que</b>. After <b class="say">quizás</b> and <b class="say">tal vez</b> (maybe), the subjunctive is common too: <b class="say">Quizás venga mañana.</b></p>
<div class="callout tip">💡 <b>a lo mejor</b> (maybe) is the exception — always indicative: <b class="say">A lo mejor viene mañana.</b></div>`,
    exercises: [
      { type: 'mc', q: 'Creo que ___ razón.', options: ['tienes', 'tengas'], answer: 'tienes' },
      { type: 'mc', q: 'No creo que ___ razón.', options: ['tienes', 'tengas'], answer: 'tengas' },
      { type: 'mc', q: 'Es posible que ___ mañana. (llover)', options: ['llueve', 'llueva'], answer: 'llueva' },
      { type: 'mc', q: 'Estoy segura de que ___ la respuesta. (saber, él)', options: ['sabe', 'sepa'], answer: 'sabe' },
      { type: 'mc', q: 'A lo mejor ___ tarde. (llegar, ella)', options: ['llega', 'llegue'], answer: 'llega' },
      { type: 'cloze', es: 'Dudo que {sea} verdad.', en: 'I doubt it is true.', pl: 'Wątpię, żeby to była prawda.', hint: 'ser' },
      { type: 'cloze', es: 'No pienso que {vayan} a venir.', en: "I don't think they're going to come.", pl: 'Nie sądzę, żeby przyszli.', hint: 'ir, ellos' },
      { type: 'cloze', es: 'Puede que {haya} un problema.', en: 'There may be a problem.', pl: 'Możliwe, że jest jakiś problem.', hint: 'hay' },
      { type: 'type', en: "I don't think it's expensive.", pl: 'Nie sądzę, żeby to było drogie.', answer: 'no creo que sea caro / no pienso que sea caro' },
    ],
  },
  {
    id: 'g36',
    emoji: '✋',
    after: 'u38',
    title: { en: "Don't!: negative commands", pl: 'Nie rób!: przeczący tryb rozkazujący' },
    body: `
<p>Every negative command uses the <b>subjunctive</b>:</p>
<table>
<tr><th></th><th>do!</th><th>don't!</th></tr>
<tr><td>tú</td><td><b class="say">habla</b></td><td><b class="say">no hables</b></td></tr>
<tr><td>tú</td><td><b class="say">ven</b></td><td><b class="say">no vengas</b></td></tr>
<tr><td>tú</td><td><b class="say">ve</b></td><td><b class="say">no vayas</b></td></tr>
<tr><td>usted</td><td><b class="say">coma</b></td><td><b class="say">no coma</b></td></tr>
<tr><td>vosotros</td><td><b class="say">hablad</b></td><td><b class="say">no habléis</b></td></tr>
</table>
<p>Pronouns move <b>in front</b> again: <b class="say">Dímelo.</b> → <b class="say">No me lo digas.</b> · <b class="say">Siéntate.</b> → <b class="say">No te sientes.</b></p>
<div class="callout pl">🇵🇱 Polish switches aspect for "don't" (<i>zamknij</i> → <i>nie zamykaj</i>); Spanish switches mood. Very common ones: <b class="say">No te preocupes.</b> (<i>Nie martw się</i>) · <b class="say">No me digas.</b> (<i>Nie mów!</i> — "really?") · <b class="say">No cuelgues.</b></div>`,
    exercises: [
      { type: 'cloze', es: 'No {hables} tan alto.', en: "Don't talk so loudly.", pl: 'Nie mów tak głośno.', hint: 'hablar, tú' },
      { type: 'cloze', es: 'No te {preocupes}.', en: "Don't worry.", pl: 'Nie martw się.', hint: 'preocuparse, tú' },
      { type: 'cloze', es: 'No {vayas} sola por la noche.', en: "Don't go alone at night.", pl: 'Nie chodź sama w nocy.', hint: 'ir, tú' },
      { type: 'cloze', es: 'No {toque} nada, por favor.', en: "Don't touch anything, please.", pl: 'Proszę niczego nie dotykać.', hint: 'tocar, usted — spelling!' },
      { type: 'cloze', es: 'Niños, no {comáis} tan rápido.', en: "Children, don't eat so fast.", pl: 'Dzieci, nie jedzcie tak szybko.', hint: 'comer, vosotros' },
      { type: 'mc', q: 'No ___ lo digas a nadie.', options: ['me', 'se', 'le'], answer: 'se' },
      { type: 'mc', q: 'No ___ la puerta. (cerrar, tú)', options: ['cierras', 'cierres', 'cierra'], answer: 'cierres' },
      { type: 'type', en: "Don't tell me!", pl: 'Nie mów!', answer: '¡no me digas!' },
    ],
  },
  {
    id: 'g37',
    emoji: '🔀',
    after: 'u39',
    title: { en: 'If: real and imagined', pl: 'Jeśli i gdyby' },
    body: `
<h3>Real: si + present</h3>
<p><b class="say">Si llueve, me quedo en casa.</b> · <b class="say">Si tienes tiempo, llámame.</b> · <b class="say">Si puedo, iré.</b></p>
<div class="callout tip">⚠️ Never the future after <b>si</b> (if): <b class="say">Si vienes mañana…</b> — not "si vendrás".</div>
<h3>Imagined: si + imperfect subjunctive, then conditional</h3>
<p><b class="say">Si tuviera dinero, viajaría por el mundo.</b> — If I had money, I'd travel the world.</p>
<p>The imperfect subjunctive comes from the <b>ellos</b> form of the indefinido: tuvie<s>ron</s> → <b class="say">tuviera</b>; fue<s>ron</s> → <b class="say">fuera</b>; pudie<s>ron</s> → <b class="say">pudiera</b>; habla<s>ron</s> → <b class="say">hablara</b>; vivie<s>ron</s> → <b class="say">viviera</b>.</p>
<p>Endings: <b>-ra, -ras, -ra, -ramos, -rais, -ran</b> (with an accent in nosotros: <b class="say">tuviéramos</b>).</p>
<div class="callout pl">🇵🇱 It's your <i>gdyby</i> sentence: <i>Gdybym miała pieniądze, podróżowałabym</i>. <i>Gdybym</i> → <b>si tuviera</b>, <i>-łabym</i> → <b>viajaría</b>. And <i>na twoim miejscu</i> → <b class="say">si yo fuera tú</b> or <b class="say">yo que tú</b>.</div>`,
    exercises: [
      { type: 'mc', q: 'Si ___ mañana, iremos a la playa. (hacer sol)', options: ['hace', 'hará', 'haría'], answer: 'hace' },
      { type: 'mc', q: 'Si tuviera tiempo, ___ más. (leer)', options: ['leo', 'leería', 'leyera'], answer: 'leería' },
      { type: 'mc', q: 'Si ___ rica, compraría una casa en Ibiza.', options: ['soy', 'fuera', 'sería'], answer: 'fuera' },
      { type: 'cloze', es: 'Si {tienes} hambre, hay comida en la nevera.', en: "If you're hungry, there's food in the fridge.", pl: 'Jeśli jesteś głodna, w lodówce jest jedzenie.', hint: 'tener, tú — real' },
      { type: 'cloze', es: 'Si {tuviera} un coche, iría al campo.', en: "If I had a car, I'd go to the countryside.", pl: 'Gdybym miała samochód, jeździłabym na wieś.', hint: 'tener, yo — imagined' },
      { type: 'cloze', es: 'Si pudiera, {viviría} en España.', en: "If I could, I'd live in Spain.", pl: 'Gdybym mogła, mieszkałabym w Hiszpanii.', hint: 'vivir, yo' },
      { type: 'cloze', es: 'Si yo {fuera} tú, aceptaría el trabajo.', en: "If I were you, I'd accept the job.", pl: 'Na twoim miejscu przyjęłabym tę pracę.', hint: 'ser, yo' },
      { type: 'type', en: 'If I had time, I would learn to dance.', pl: 'Gdybym miała czas, nauczyłabym się tańczyć.', answer: 'si tuviera tiempo, aprendería a bailar' },
    ],
  },
  {
    id: 'g38',
    emoji: '⏪',
    after: 'u40',
    title: { en: 'Pluscuamperfecto: I had done', pl: 'Pluscuamperfecto: zrobiłam już wcześniej' },
    body: `
<p><b>había</b> + past participle = the past before the past.</p>
<table>
<tr><td>yo</td><td><b class="say">había</b> comido</td></tr>
<tr><td>tú</td><td><b class="say">habías</b> comido</td></tr>
<tr><td>él / ella / usted</td><td><b class="say">había</b> comido</td></tr>
<tr><td>nosotros</td><td><b class="say">habíamos</b> comido</td></tr>
<tr><td>vosotros</td><td><b class="say">habíais</b> comido</td></tr>
<tr><td>ellos / ustedes</td><td><b class="say">habían</b> comido</td></tr>
</table>
<p><b class="say">Cuando llegué al cine, la película ya había empezado.</b> — When I got to the cinema, the film had already started.</p>
<p><b class="say">Nunca había visto el mar.</b> — I had never seen the sea (until then).</p>
<div class="callout pl">🇵🇱 Modern Polish has no pluperfect (except old <i>był zrobił</i>) and uses <i>już</i> instead: <i>Film już się zaczął</i>. In Spanish, when one past event happened <b>before</b> another, use <b>había</b>.</div>`,
    exercises: [
      { type: 'cloze', es: 'Cuando llegué, el tren ya {había} salido.', en: 'When I arrived, the train had already left.', pl: 'Kiedy przyjechałam, pociąg już odjechał.', hint: 'haber, it' },
      { type: 'cloze', es: 'Nunca {había} comido paella antes.', en: "I'd never eaten paella before.", pl: 'Nigdy wcześniej nie jadłam paelli.', hint: 'haber, yo' },
      { type: 'cloze', es: 'Me dijo que {habían} vuelto a Polonia.', en: 'He told me they had gone back to Poland.', pl: 'Powiedział mi, że wrócili do Polski.', hint: 'haber, ellos' },
      { type: 'cloze', es: 'No sabía que te {habías} casado.', en: "I didn't know you'd got married.", pl: 'Nie wiedziałam, że wyszłaś za mąż.', hint: 'haber, tú' },
      { type: 'cloze', es: 'Ya habíamos {cenado} cuando nos llamaste.', en: 'We had already had dinner when you called us.', pl: 'Już zjedliśmy kolację, kiedy zadzwoniłaś.', hint: 'cenar' },
      { type: 'mc', q: 'Cuando llegó la policía, el ladrón ya ___.', options: ['había escapado', 'ha escapado', 'escapaba'], answer: 'había escapado' },
      { type: 'mc', q: 'Era la primera vez que ___ en avión. (I had flown)', options: ['había volado', 'he volado', 'volé'], answer: 'había volado' },
      { type: 'type', en: 'I had already eaten.', pl: 'Już zjadłam.', answer: 'ya había comido / (yo) ya había comido' },
    ],
  },
  {
    id: 'g39',
    emoji: '🧩',
    after: 'u41',
    title: { en: 'Two pronouns: me lo, se lo', pl: 'Dwa zaimki: me lo, se lo' },
    body: `
<p>When you have both "to whom" and "what", the order is: <b>to whom</b> + <b>what</b> + verb.</p>
<ul>
<li><b class="say">Me lo das.</b> — You give it to me.</li>
<li><b class="say">Te la envío.</b> — I'm sending it (the letter) to you.</li>
<li><b class="say">Nos los compró.</b> — He bought them for us.</li>
</ul>
<h3>le / les + lo / la → se</h3>
<p>Spanish avoids "le lo": <b>le</b> and <b>les</b> become <b>se</b> before <b>lo, la, los, las</b>.</p>
<p><b class="say">Le doy el libro.</b> → <b class="say">Se lo doy.</b> (I give it to him / her / you)</p>
<p>With infinitives, gerunds and positive commands, both pronouns stick to the end: <b class="say">Dámelo.</b> · <b class="say">Voy a decírtelo.</b> · <b class="say">Estoy explicándoselo.</b></p>
<div class="callout pl">🇵🇱 Polish puts them in the same order: <i>Daj <b>mi to</b></i> → <b class="say">Dámelo.</b> <i>Powiem <b>ci to</b></i> → <b class="say">Te lo diré.</b></div>`,
    exercises: [
      { type: 'mc', q: '¿Me das el móvil? — Sí, ___ doy.', options: ['te lo', 'lo te', 'te le'], answer: 'te lo' },
      { type: 'mc', q: '¿Le das las llaves a Pedro? — Sí, ___ doy.', options: ['le las', 'se las', 'las le'], answer: 'se las' },
      { type: 'mc', q: '___ (Give it to me — el libro)', options: ['Dámelo', 'Dalome', 'Me lo da'], answer: 'Dámelo' },
      { type: 'cloze', es: 'Mi madre me compró un vestido. Me {lo} compró en Madrid.', en: 'My mother bought me a dress. She bought it for me in Madrid.', pl: 'Mama kupiła mi sukienkę. Kupiła mi ją w Madrycie.', hint: 'it (el vestido)' },
      { type: 'cloze', es: '¿La carta? Ya {se} la envié a mis padres.', en: 'The letter? I already sent it to my parents.', pl: 'List? Już wysłałam go rodzicom.', hint: 'to them, before la' },
      { type: 'cloze', es: 'Te {lo} explico otra vez.', en: "I'll explain it to you again.", pl: 'Wyjaśnię ci to jeszcze raz.', hint: 'it' },
      { type: 'cloze', es: 'No puedo {decírtelo}.', en: "I can't tell you (it).", pl: 'Nie mogę ci tego powiedzieć.', hint: 'decir + to you + it' },
      { type: 'type', en: "I'll tell you tomorrow. (it)", pl: 'Powiem ci to jutro.', answer: 'te lo diré mañana / mañana te lo diré / te lo digo mañana' },
    ],
  },
  {
    id: 'g40',
    emoji: '🏷️',
    after: 'u42',
    title: { en: 'Se habla español: impersonal "se"', pl: 'Se habla español: bezosobowe "się"' },
    body: `
<p><b>se</b> + verb (él / ellos form) = people in general do it, or it is done.</p>
<ul>
<li><b class="say">Aquí se habla español.</b> — Spanish is spoken here.</li>
<li><b class="say">¿Cómo se dice "thank you"?</b> — How do you say…?</li>
<li><b class="say">En España se cena tarde.</b> — In Spain people have dinner late.</li>
<li><b class="say">Se vende piso.</b> · <b class="say">Se venden pisos.</b> — Flat / flats for sale.</li>
</ul>
<div class="callout pl">🇵🇱 This is exactly Polish <i>się</i>: <i>Tu mówi się po hiszpańsku. Jak się mówi…? Sprzedaje się mieszkanie.</i> Translate word for word and you'll be right!</div>
<p>The verb agrees with the thing: one thing → <b>se vende</b>; several → <b>se venden</b>. With a verb alone or a person, it stays singular: <b class="say">Se vive bien aquí.</b></p>
<div class="callout en">🇬🇧 English uses "you", "people" or the passive ("is spoken"). Spanish prefers <b>se</b> — the passive with <i>ser</i> is mostly for news and formal writing.</div>`,
    exercises: [
      { type: 'cloze', es: '¿Cómo {se} dice "kot" en español?', en: 'How do you say "kot" in Spanish?', pl: 'Jak się mówi "kot" po hiszpańsku?', hint: 'impersonal' },
      { type: 'cloze', es: 'Aquí se {habla} inglés.', en: 'English is spoken here.', pl: 'Tu mówi się po angielsku.', hint: 'hablar' },
      { type: 'cloze', es: 'Se {venden} bicicletas.', en: 'Bicycles for sale.', pl: 'Sprzedaje się rowery.', hint: 'vender, plural' },
      { type: 'cloze', es: 'En este restaurante se {come} muy bien.', en: 'You eat very well in this restaurant.', pl: 'W tej restauracji je się bardzo dobrze.', hint: 'comer' },
      { type: 'mc', q: 'Se ___ habitaciones. (rent)', options: ['alquila', 'alquilan'], answer: 'alquilan' },
      { type: 'mc', q: 'Se ___ casa con jardín. (sell)', options: ['vende', 'venden'], answer: 'vende' },
      { type: 'mc', q: '¿Se ___ fumar aquí? (Can one…)', options: ['puede', 'pueden', 'podemos'], answer: 'puede' },
      { type: 'type', en: 'How do you write it?', pl: 'Jak się to pisze?', answer: '¿cómo se escribe?' },
    ],
  },
  {
    id: 'g41',
    emoji: '⏲️',
    after: 'u43',
    title: { en: 'When you arrive…: cuando + subjunctive', pl: 'Kiedy przyjedziesz…: cuando + subjuntivo' },
    body: `
<p>After <b>cuando</b> (and other time words), a <b>future</b> event goes into the <b>subjunctive</b>:</p>
<ul>
<li><b class="say">Cuando llegues, llámame.</b> — When you arrive, call me.</li>
<li><b class="say">Cuando sea mayor, seré médica.</b> — When I grow up, I'll be a doctor.</li>
</ul>
<p>But a habit or a past event uses the indicative:</p>
<ul>
<li><b class="say">Cuando llego a casa, me ducho.</b> — Whenever I get home… (habit)</li>
<li><b class="say">Cuando llegué, me duché.</b> — When I got home… (past)</li>
</ul>
<div class="callout pl">🇵🇱 Polish uses the future here: <i>Kiedy <b>przyjedziesz</b>, zadzwoń</i>. Spanish never uses the future after <b>cuando</b> — it's <b class="say">cuando llegues</b>.</div>
<p>The same with <b class="say">en cuanto</b> (as soon as), <b class="say">hasta que</b> (until), <b class="say">después de que</b> (after).</p>
<h3>Always subjunctive</h3>
<p><b class="say">para que</b> (so that) and <b class="say">antes de que</b> (before): <b class="say">Te lo explico para que lo entiendas.</b> · <b class="say">Vete antes de que llueva.</b></p>`,
    exercises: [
      { type: 'mc', q: 'Cuando ___ a Madrid, te llamaré. (llegar, yo)', options: ['llego', 'llegue', 'llegaré'], answer: 'llegue' },
      { type: 'mc', q: 'Cuando ___ a casa, siempre me ducho. (llegar, yo)', options: ['llego', 'llegue', 'llegaré'], answer: 'llego' },
      { type: 'mc', q: 'Te espero hasta que ___. (terminar, tú)', options: ['terminas', 'termines', 'terminarás'], answer: 'termines' },
      { type: 'cloze', es: 'Cuando {tengas} tiempo, escríbeme.', en: 'When you have time, write to me.', pl: 'Kiedy będziesz mieć czas, napisz do mnie.', hint: 'tener, tú' },
      { type: 'cloze', es: 'En cuanto {sepa} algo, te aviso.', en: "As soon as I know something, I'll let you know.", pl: 'Jak tylko się czegoś dowiem, dam ci znać.', hint: 'saber, yo' },
      { type: 'cloze', es: 'Hablo despacio para que me {entiendas}.', en: "I'm speaking slowly so that you understand me.", pl: 'Mówię powoli, żebyś mnie zrozumiała.', hint: 'entender, tú' },
      { type: 'cloze', es: 'Vamos antes de que {empiece} a llover.', en: "Let's go before it starts to rain.", pl: 'Chodźmy, zanim zacznie padać.', hint: 'empezar' },
      { type: 'type', en: 'When I am older, I will live in Spain.', pl: 'Kiedy będę starsza, zamieszkam w Hiszpanii.', answer: 'cuando sea mayor, viviré en españa / cuando sea mayor, voy a vivir en españa' },
    ],
  },
  {
    id: 'g42',
    emoji: '🗨️',
    after: 'u44',
    title: { en: 'She said that…: reported speech', pl: 'Powiedziała, że…: mowa zależna' },
    body: `
<p>Reporting <b>now</b> (<i>dice que</i>) — keep the tense: "<b class="say">Estoy cansada.</b>" → <b class="say">Dice que está cansada.</b></p>
<p>Reporting <b>later</b> (<i>dijo que</i>) — the tenses shift back:</p>
<table>
<tr><th>she said</th><th>she said that…</th></tr>
<tr><td>"<b class="say">Estoy cansada.</b>"</td><td><b class="say">Dijo que estaba cansada.</b></td></tr>
<tr><td>"<b class="say">He comido.</b>" / "<b class="say">Comí.</b>"</td><td><b class="say">Dijo que había comido.</b></td></tr>
<tr><td>"<b class="say">Iré mañana.</b>"</td><td><b class="say">Dijo que iría al día siguiente.</b></td></tr>
<tr><td>"<b class="say">Voy a llamar.</b>"</td><td><b class="say">Dijo que iba a llamar.</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Polish keeps the original tense: <i>Powiedziała, że <b>jest</b> zmęczona</i>. Spanish shifts it, like English: <b class="say">dijo que estaba</b>.</div>
<h3>Questions</h3>
<p>Yes/no questions use <b>si</b> (<i>czy</i>): <b class="say">Me preguntó si tenía hambre.</b> Other questions keep the question word: <b class="say">Me preguntó dónde vivía.</b></p>
<p>Requests take the subjunctive: <b class="say">Me pide que la llame.</b> — She asks me to call her.</p>`,
    exercises: [
      { type: 'mc', q: '"Tengo frío." → Dijo que ___ frío.', options: ['tenía', 'tiene', 'tuvo'], answer: 'tenía' },
      { type: 'mc', q: '"Vendré." → Dijo que ___.', options: ['vendría', 'vendrá', 'venía'], answer: 'vendría' },
      { type: 'mc', q: '"¿Estás bien?" → Me preguntó ___ estaba bien.', options: ['si', 'que', 'qué'], answer: 'si' },
      { type: 'cloze', es: 'Ana dice que {está} enferma.', en: "Ana says she's ill.", pl: 'Ana mówi, że jest chora.', hint: 'reporting now' },
      { type: 'cloze', es: 'Me dijo que {había} perdido las llaves.', en: "She told me she'd lost her keys.", pl: 'Powiedziała mi, że zgubiła klucze.', hint: 'past before past' },
      { type: 'cloze', es: 'Me preguntó dónde {vivía}.', en: 'He asked me where I lived.', pl: 'Zapytał mnie, gdzie mieszkam.', hint: 'vivir, yo' },
      { type: 'cloze', es: 'Mi jefe me pide que {llegue} antes.', en: 'My boss asks me to arrive earlier.', pl: 'Szef prosi mnie, żebym przychodziła wcześniej.', hint: 'llegar, yo' },
      { type: 'type', en: 'She said she was tired.', pl: 'Powiedziała, że jest zmęczona.', answer: 'dijo que estaba cansada / ella dijo que estaba cansada' },
    ],
  },
  {
    id: 'g43',
    emoji: '🫴',
    after: 'u45',
    title: { en: 'Mine, yours & lo bueno', pl: 'Mój, twój i lo bueno' },
    body: `
<h3>Mine, yours…</h3>
<table>
<tr><td>mine</td><td><b class="say">el mío</b>, <b class="say">la mía</b>, <b class="say">los míos</b>, <b class="say">las mías</b></td></tr>
<tr><td>yours (tú)</td><td><b class="say">el tuyo</b>, <b class="say">la tuya</b>…</td></tr>
<tr><td>his, hers, yours (usted), theirs</td><td><b class="say">el suyo</b>, <b class="say">la suya</b>…</td></tr>
<tr><td>ours</td><td><b class="say">el nuestro</b>, <b class="say">la nuestra</b>…</td></tr>
<tr><td>yours (vosotros)</td><td><b class="say">el vuestro</b>, <b class="say">la vuestra</b>…</td></tr>
</table>
<p><b class="say">Mi coche es rojo; el tuyo es azul.</b> After <b>ser</b>, the article usually drops: <b class="say">Este libro es mío.</b></p>
<p>Also after a noun: <b class="say">un amigo mío</b> (a friend of mine) · <b class="say">¡Dios mío!</b></p>
<div class="callout pl">🇵🇱 Close to Polish: <i>Ta książka jest moja</i> → <b class="say">Este libro es mío.</b> Agreement with the thing, just like <i>mój / moja</i>.</div>
<h3>lo + adjective = "the … thing"</h3>
<p><b class="say">Lo bueno es que…</b> — The good thing is that… · <b class="say">Lo mejor</b> (the best part) · <b class="say">Lo importante es participar.</b> · <b class="say">Lo malo es el precio.</b></p>
<div class="callout tip">💡 <b>lo</b> here is neuter — it refers to an idea, not a noun. Polish says <i>To, co dobre…</i> or <i>Najlepsze jest to, że…</i></div>`,
    exercises: [
      { type: 'mc', q: 'Mi casa es grande, ¿y ___? (yours)', options: ['la tuya', 'el tuyo', 'tu'], answer: 'la tuya' },
      { type: 'mc', q: 'Estas llaves son ___. (mine)', options: ['mías', 'mis', 'míos'], answer: 'mías' },
      { type: 'mc', q: '___ bueno es que no llueve.', options: ['Lo', 'El', 'La'], answer: 'Lo' },
      { type: 'cloze', es: 'Tu móvil es nuevo; el {mío} es muy viejo.', en: 'Your phone is new; mine is very old.', pl: 'Twój telefon jest nowy, a mój bardzo stary.', hint: 'mine (m)' },
      { type: 'cloze', es: 'Es un amigo {mío}.', en: "He's a friend of mine.", pl: 'To mój przyjaciel.', hint: 'of mine' },
      { type: 'cloze', es: '¿Estas maletas son {vuestras}?', en: 'Are these suitcases yours? (you all)', pl: 'Czy te walizki są wasze?', hint: 'yours (vosotros, f pl)' },
      { type: 'cloze', es: 'Lo {mejor} del viaje fue la comida.', en: 'The best part of the trip was the food.', pl: 'Najlepsze w podróży było jedzenie.', hint: 'the best' },
      { type: 'type', en: 'The important thing is to be happy.', pl: 'Najważniejsze to być szczęśliwym.', answer: 'lo importante es ser feliz' },
    ],
  },
];
