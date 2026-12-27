// Grammar lessons. Each one contrasts Spanish with Polish and English
// (where Polish intuition helps, it says so), and ends with practice items. After the
// lesson, the practice items join the spaced-repetition reviews, so the rules are
// retrieved again and again instead of read once and forgotten.
//
// The course teaches the Spanish of Spain (with vosotros); notes point out where Latin
// America differs.
//
// Each one opens with its rule in a sentence or two ("In short"), so that it can be read in ten
// seconds. Then it says why it works like that, gives the forms in full tables and puts the
// things that get mixed up side by side. (B2 and C1: b2.js, c1.js.) A test checks this structure
// and compares the verb tables with the conjugation data.
//
// In the HTML, <b class="say">…</b> marks Spanish that can be tapped to hear it; "say quiet" does
// the same without the icon, for single words in tables, where it would drop to a line of its own.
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
<div class="callout tip">📌 <b>In short:</b> Every Spanish noun is masculine or feminine, and a small word in front, the <b>article</b>, shows which: <b class="say">el</b> / <b class="say">un</b> or <b class="say">la</b> / <b class="say">una</b>. Learn them as one piece: <b class="say">la leche</b>, <b class="say">el viaje</b>.</div>
<table>
<tr><th></th><th>masculine</th><th>feminine</th></tr>
<tr><td>the</td><td><b class="say quiet">el libro</b></td><td><b class="say quiet">la casa</b></td></tr>
<tr><td>the, several</td><td><b class="say quiet">los libros</b></td><td><b class="say quiet">las casas</b></td></tr>
<tr><td>a</td><td><b class="say quiet">un libro</b></td><td><b class="say quiet">una casa</b></td></tr>
<tr><td>some</td><td><b class="say quiet">unos libros</b></td><td><b class="say quiet">unas casas</b></td></tr>
</table>
<h3>The ending usually tells you</h3>
<table>
<tr><th>masculine</th><th>feminine</th></tr>
<tr><td>-o: <b class="say">el libro, el perro</b></td><td>-a: <b class="say">la casa, la mesa</b></td></tr>
<tr><td></td><td>-ción, -sión: <b class="say">la estación</b></td></tr>
<tr><td></td><td>-dad, -tad: <b class="say">la ciudad, la libertad</b></td></tr>
</table>
<p>Spanish keeps to this better than most languages. The exceptions are few and very common, so they stick quickly:</p>
<ul>
<li>masculine in -a: <b class="say">el día</b>, <b class="say">el mapa</b>, and Greek words in -ma: <b class="say">el problema, el tema, el idioma</b></li>
<li>feminine in -o: <b class="say">la mano</b>, and shortened words: <b class="say">la foto, la moto, la radio</b></li>
</ul>
<h3>El or un? "The" or "a"</h3>
<table>
<tr><th>new or "one of many": un, una</th><th>known, or in general: el, la</th></tr>
<tr><td><b class="say">Tengo un perro.</b><br>I have a dog.</td><td><b class="say">El perro duerme.</b><br>The dog is asleep.</td></tr>
<tr><td><b class="say">Es una idea buena.</b><br>It's a good idea.</td><td><b class="say">Me gusta el café.</b><br>I like coffee. (in general)</td></tr>
</table>
<div class="callout pl">🇵🇱 Polish says just <i>kawa</i>, <i>pies</i>. In Spanish the noun almost always has company, even when you talk about things in general: <i>lubię kawę</i> = <b class="say">me gusta el café</b>. You already think in genders, but check them one by one: <i>mleko</i> is neuter and <b class="say">la leche</b> feminine, <i>podróż</i> is feminine and <b class="say">el viaje</b> masculine.</div>
<div class="callout tip">💡 <b class="say">El agua</b> is feminine, although it says <b class="say">el</b>. Before a stressed a-, "la a…" is hard to say, so the article changes, and nothing else does: <b class="say">el agua fría</b>, <b class="say">las aguas</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Spanish has <b>two</b> verbs for "to be", <b class="say">ser</b> and <b class="say">estar</b>, and <b class="say">tener</b> is "to have". Learn the forms now. When to use which one comes in a later lesson.</div>
<table>
<tr><th></th><th>ser, być</th><th>estar, być</th><th>tener, mieć</th></tr>
<tr><td>yo</td><td><b class="say quiet">soy</b></td><td><b class="say quiet">estoy</b></td><td><b class="say quiet">tengo</b></td></tr>
<tr><td>tú</td><td><b class="say quiet">eres</b></td><td><b class="say quiet">estás</b></td><td><b class="say quiet">tienes</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say quiet">es</b></td><td><b class="say quiet">está</b></td><td><b class="say quiet">tiene</b></td></tr>
<tr><td>nosotros</td><td><b class="say quiet">somos</b></td><td><b class="say quiet">estamos</b></td><td><b class="say quiet">tenemos</b></td></tr>
<tr><td>vosotros</td><td><b class="say quiet">sois</b></td><td><b class="say quiet">estáis</b></td><td><b class="say quiet">tenéis</b></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say quiet">son</b></td><td><b class="say quiet">están</b></td><td><b class="say quiet">tienen</b></td></tr>
</table>
<p>For a first idea: <b class="say">ser</b> says <b>who or what</b> you are, <b class="say">estar</b> says <b>how or where</b> you are right now.</p>
<ul>
<li><b class="say">Soy Ana. Soy de Polonia.</b> — <i>I'm Ana. I'm from Poland.</i></li>
<li><b class="say">Estoy cansada. Estoy en casa.</b> — <i>I'm tired. I'm at home.</i></li>
</ul>
<div class="callout pl">🇵🇱 As in Polish, the ending says who it is, so the pronoun usually stays out: <b class="say">Soy Ana.</b> — <i>Jestem Ana.</i> Say <b class="say">yo</b> or <b class="say">tú</b> only for contrast: <b class="say">Yo soy polaca y él es español.</b></div>
<h3>When Spanish "has" and English "is"</h3>
<table>
<tr><td><b class="say">Tengo veinticinco años.</b></td><td>Mam 25 lat.</td><td>I'm 25.</td></tr>
<tr><td><b class="say">Tengo razón.</b></td><td>Mam rację.</td><td>I'm right.</td></tr>
<tr><td><b class="say">Tengo hambre.</b></td><td>Jestem głodna.</td><td>I'm hungry.</td></tr>
<tr><td><b class="say">Tengo sed.</b></td><td>Chce mi się pić.</td><td>I'm thirsty.</td></tr>
<tr><td><b class="say">Tengo frío.</b></td><td>Zimno mi.</td><td>I'm cold.</td></tr>
<tr><td><b class="say">Tengo miedo.</b></td><td>Boję się.</td><td>I'm afraid.</td></tr>
</table>
<p>What your body feels is something you <b>have</b>: hunger, thirst, cold, fear. "Soy hambre" doesn't exist.</p>
<h3>Usted: polite "you"</h3>
<p><b class="say">Usted</b> is <i>pan, pani</i>, and it takes the same form as "he" and "she", as in Polish: <b class="say">¿Usted es española?</b> — <i>Czy pani jest Hiszpanką?</i></p>
<div class="callout tip">💡 In Latin America nobody says <b class="say">vosotros</b>. <b class="say">Ustedes</b> is "you all" for everybody, friends included.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Take off <b>-ar, -er</b> or <b>-ir</b> and add an ending that says who does it: <b class="say">hablar</b> → <b class="say">hablo</b>. The ending is enough, so "I, you, he" can stay out.</div>
<table>
<tr><th></th><th>hablar, speak</th><th>comer, eat</th><th>vivir, live</th></tr>
<tr><td>yo</td><td><b class="say quiet">hablo</b></td><td><b class="say quiet">como</b></td><td><b class="say quiet">vivo</b></td></tr>
<tr><td>tú</td><td><b class="say quiet">hablas</b></td><td><b class="say quiet">comes</b></td><td><b class="say quiet">vives</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say quiet">habla</b></td><td><b class="say quiet">come</b></td><td><b class="say quiet">vive</b></td></tr>
<tr><td>nosotros</td><td><b class="say quiet">hablamos</b></td><td><b class="say quiet">comemos</b></td><td><b class="say quiet">vivimos</b></td></tr>
<tr><td>vosotros</td><td><b class="say quiet">habláis</b></td><td><b class="say quiet">coméis</b></td><td><b class="say quiet">vivís</b></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say quiet">hablan</b></td><td><b class="say quiet">comen</b></td><td><b class="say quiet">viven</b></td></tr>
</table>
<h3>What to notice</h3>
<ul>
<li>"I" is always <b>-o</b>, in all three groups.</li>
<li>After that, -ar verbs keep an <b>a</b> (<b class="say">hablas, habla, hablan</b>) and the other two have an <b>e</b> (<b class="say">comes, vive, viven</b>).</li>
<li>-er and -ir differ only in "we" and "you all": <b class="say">comemos, coméis</b> but <b class="say">vivimos, vivís</b>.</li>
</ul>
<div class="callout pl">🇵🇱 This is <i>mówię, mówisz, mówi</i>. The person sits in the ending, and <b class="say">Hablo polaco</b> needs no <b class="say">yo</b>, just as <i>mówię po polsku</i> needs no <i>ja</i>.</div>
<h3>One present for two English ones</h3>
<p><b class="say">Trabajo en Madrid.</b> is both "I work in Madrid" and "I'm working in Madrid", like <i>pracuję</i>.</p>
<ul>
<li><b class="say">¿Dónde vives?</b> — <i>Where do you live?</i></li>
<li><b class="say">Comemos a las dos.</b> — <i>We eat at two.</i></li>
<li><b class="say">Mis padres viven en Polonia.</b> — <i>My parents live in Poland.</i></li>
</ul>
<div class="callout tip">⚠️ The endings must be heard. <b class="say">Hablo</b> is "I speak", <b class="say">habla</b> is "he speaks", and there is no pronoun to save you.</div>
<div class="callout tip">👂 The stress stays on the first part, <i>HA-blo, HA-blas, HA-blan</i>. Only "we" and "you all" move it: <i>ha-BLA-mos, ha-BLÁIS</i>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">No</b> in front of the verb makes it negative: <b class="say">No entiendo.</b> "Nothing, never, nobody" come after the verb, and <b class="say">no</b> stays: two negatives in one sentence are correct.</div>
<ul>
<li><b class="say">No hablo francés.</b> — <i>I don't speak French.</i></li>
<li><b class="say">No tengo hambre.</b> — <i>I'm not hungry.</i></li>
</ul>
<table>
<tr><td><b class="say quiet">nada</b></td><td>nothing, nic</td><td><b class="say">No quiero nada.</b> — <i>I don't want anything.</i></td></tr>
<tr><td><b class="say quiet">nunca</b></td><td>never, nigdy</td><td><b class="say">No bebo nunca.</b> — <i>I never drink.</i></td></tr>
<tr><td><b class="say quiet">nadie</b></td><td>nobody, nikt</td><td><b class="say">No hay nadie.</b> — <i>There's nobody.</i></td></tr>
<tr><td><b class="say quiet">tampoco</b></td><td>not either, też nie</td><td><b class="say">No fumo tampoco.</b> — <i>I don't smoke either.</i></td></tr>
</table>
<div class="callout pl">🇵🇱 Word for word your own logic: <b>nic nie</b> chcę, <b>nigdy nie</b> piję. English forbids it ("I don't want nothing"), so for once ignore your English.</div>
<h3>Negative word first? Then no "no"</h3>
<table>
<tr><th>after the verb: with no</th><th>before the verb: without no</th></tr>
<tr><td><b class="say">No bebo nunca.</b></td><td><b class="say">Nunca bebo.</b><br>I never drink.</td></tr>
<tr><td><b class="say">No lo sabe nadie.</b></td><td><b class="say">Nadie lo sabe.</b><br>Nobody knows it.</td></tr>
</table>
<p>Both columns mean the same. The rule: something negative must stand <b>before</b> the verb. If <b class="say">nunca</b> or <b class="say">nadie</b> is already there, <b class="say">no</b> isn't needed.</p>
<h3>Me too, me neither</h3>
<p><b class="say">Yo también.</b> — <i>Ja też.</i> <b class="say">Yo tampoco.</b> — <i>Ja też nie.</i> After a negative sentence, "me too" has to be <b class="say">tampoco</b>: <b class="say">No fumo. — Yo tampoco.</b></p>
<div class="callout tip">⚠️ <s>Bebo nunca</s> is not Spanish. Either <b class="say">no bebo nunca</b> or <b class="say">nunca bebo</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> "My, your, his" copy the <b>thing</b>, not the owner. One thing: <b class="say">mi hermano</b>. Several: <b class="say">mis hermanos</b>. Only <b class="say">nuestro</b> and <b class="say">vuestro</b> also change for gender.</div>
<table>
<tr><th></th><th>one thing</th><th>several things</th></tr>
<tr><td>my</td><td><b class="say quiet">mi</b></td><td><b class="say quiet">mis</b></td></tr>
<tr><td>your (tú)</td><td><b class="say quiet">tu</b></td><td><b class="say quiet">tus</b></td></tr>
<tr><td>his, her, their, your (usted)</td><td><b class="say quiet">su</b></td><td><b class="say quiet">sus</b></td></tr>
<tr><td>our</td><td><b class="say quiet">nuestro, nuestra</b></td><td><b class="say">nuestros, nuestras</b></td></tr>
<tr><td>your (vosotros)</td><td><b class="say quiet">vuestro, vuestra</b></td><td><b class="say">vuestros, vuestras</b></td></tr>
</table>
<ul>
<li><b class="say">mis padres</b> — <i>my parents</i> (several, so -s)</li>
<li><b class="say">nuestra casa</b> — <i>our house</i> (<b class="say">casa</b> is feminine)</li>
<li><b class="say">nuestros amigos</b> — <i>our friends</i></li>
</ul>
<div class="callout pl">🇵🇱 Agreeing with the thing is normal for you: <i>moja mama, moi rodzice</i>. It's even easier here, because <b class="say">mi, tu, su</b> have no gender: <i>mój brat</i> and <i>moja siostra</i> are both <b class="say">mi</b>.</div>
<h3>Su has many owners</h3>
<table>
<tr><th>Ana y su novio</th><th>Pablo y su novia</th><th>mis padres y su casa</th></tr>
<tr><td>Ana and <b>her</b> boyfriend</td><td>Pablo and <b>his</b> girlfriend</td><td>my parents and <b>their</b> house</td></tr>
</table>
<p>Usually the situation makes it clear. If it doesn't, say whose: <b class="say">el coche de ella</b> — <i>her car</i>.</p>
<div class="callout tip">⚠️ Several owners don't make it plural. "Their house" is one house, so <b class="say">su casa</b>. <b class="say">Sus casas</b> means several houses.</div>
<h3>Ana's brother</h3>
<p>There is no 's in Spanish. You say it the Polish way round: <b class="say">el hermano de Ana</b> — <i>brat Ani</i>, <b class="say">la madre de mi amigo</b> — <i>mama mojego przyjaciela</i>. Where Polish has a genitive, Spanish has <b class="say">de</b>.</p>`,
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
<div class="callout tip">📌 <b>In short:</b> Plural: <b>-s</b> after a vowel, <b>-es</b> after a consonant. An adjective copies the gender and number of its noun and usually stands <b>after</b> it: <b class="say">un coche rojo</b>.</div>
<h3>Several things</h3>
<table>
<tr><td>vowel: <b>-s</b></td><td><b class="say">la casa</b> → <b class="say">las casas</b></td><td>houses</td></tr>
<tr><td>consonant: <b>-es</b></td><td><b class="say">el hotel</b> → <b class="say">los hoteles</b></td><td>hotels</td></tr>
<tr><td><b>-z</b> → <b>-ces</b></td><td><b class="say">la vez</b> → <b class="say">las veces</b></td><td>times</td></tr>
</table>
<p>The z changes only in writing, the sound stays the same.</p>
<h3>Adjectives: two types</h3>
<table>
<tr><th></th><th>type in -o</th><th>type in -e or a consonant</th></tr>
<tr><td>masculine</td><td><b class="say quiet">alto</b></td><td><b class="say quiet">grande, azul</b></td></tr>
<tr><td>feminine</td><td><b class="say quiet">alta</b></td><td><b class="say quiet">grande, azul</b></td></tr>
<tr><td>masculine, several</td><td><b class="say quiet">altos</b></td><td><b class="say quiet">grandes, azules</b></td></tr>
<tr><td>feminine, several</td><td><b class="say quiet">altas</b></td><td><b class="say quiet">grandes, azules</b></td></tr>
</table>
<ul>
<li><b class="say">una casa grande</b> — <i>a big house</i></li>
<li><b class="say">dos hermanas simpáticas</b> — <i>two nice sisters</i></li>
<li><b class="say">Los zapatos son caros.</b> — <i>The shoes are expensive.</i></li>
</ul>
<div class="callout pl">🇵🇱 Agreement is second nature to you: <i>wysoki, wysoka</i>. The <b>order</b> is what's new: <i>czerwone wino</i> becomes "wine red", <b class="say">vino tinto</b>. In a mixed group the masculine wins, as in <i>oni</i>: <b class="say">Ana y Marco son altos.</b></div>
<h3>A few go first, and get shorter</h3>
<table>
<tr><th>after the noun</th><th>before a masculine noun</th></tr>
<tr><td><b class="say">un amigo bueno</b></td><td><b class="say">un buen amigo</b><br>a good friend</td></tr>
<tr><td><b class="say">un día malo</b></td><td><b class="say">un mal día</b><br>a bad day</td></tr>
<tr><td><b class="say">una ciudad grande</b><br>a big city</td><td><b class="say">una gran ciudad</b><br>a <b>great</b> city</td></tr>
</table>
<p><b class="say">Grande</b> even changes its meaning: after the noun it is size, in front (as <b class="say">gran</b>) it is praise.</p>
<div class="callout tip">⚠️ The adjective can't be left in its dictionary form: <s>las casas blanco</s> → <b class="say">las casas blancas</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> For a yes / no question change nothing, just raise your voice: <b class="say">Tienes hermanos.</b> → <b class="say">¿Tienes hermanos?</b> In writing the question mark stands at <b>both</b> ends.</div>
<div class="callout pl">🇵🇱 As in Polish, where <i>Masz rodzeństwo?</i> needs no extra word. There is no "do" as in English, and nothing like <i>czy</i> either.</div>
<h3>Question words</h3>
<table>
<tr><td><b class="say quiet">¿qué?</b></td><td>what, co</td><td><b class="say">¿Qué haces?</b> — <i>What are you doing?</i></td></tr>
<tr><td><b class="say quiet">¿quién?</b></td><td>who, kto</td><td><b class="say">¿Quién es?</b> — <i>Who is it?</i></td></tr>
<tr><td><b class="say quiet">¿dónde?</b></td><td>where, gdzie</td><td><b class="say">¿Dónde vives?</b> — <i>Where do you live?</i></td></tr>
<tr><td><b class="say quiet">¿adónde?</b></td><td>where to, dokąd</td><td><b class="say">¿Adónde vas?</b> — <i>Where are you going?</i></td></tr>
<tr><td><b class="say quiet">¿cuándo?</b></td><td>when, kiedy</td><td><b class="say">¿Cuándo es la fiesta?</b> — <i>When is the party?</i></td></tr>
<tr><td><b class="say quiet">¿cómo?</b></td><td>how, jak</td><td><b class="say">¿Cómo te llamas?</b> — <i>What's your name?</i></td></tr>
<tr><td><b class="say quiet">¿cuánto?</b></td><td>how much, ile</td><td><b class="say">¿Cuánto cuesta?</b> — <i>How much is it?</i></td></tr>
<tr><td><b class="say quiet">¿por qué?</b></td><td>why, dlaczego</td><td><b class="say">¿Por qué te ríes?</b> — <i>Why are you laughing?</i></td></tr>
<tr><td><b class="say quiet">¿cuál?</b></td><td>which, który</td><td><b class="say">¿Cuál prefieres?</b> — <i>Which do you prefer?</i></td></tr>
</table>
<p>The verb follows right after the question word, and the person comes last: <b class="say">¿Dónde vive Ana?</b></p>
<h3>Little words come along</h3>
<p>"Where from" is <b class="say">¿de dónde?</b>, "with whom" is <b class="say">¿con quién?</b>. The preposition goes first, never at the end as in English: <b class="say">¿De dónde eres?</b> — <i>Skąd jesteś?</i></p>
<p><b class="say">Cuánto</b> agrees with what you count: <b class="say">¿Cuántas hermanas tienes?</b> — <i>How many sisters do you have?</i></p>
<h3>The accent makes the question</h3>
<table>
<tr><th>with accent: question</th><th>without: ordinary word</th></tr>
<tr><td><b class="say">¿Qué quieres?</b><br>What do you want?</td><td><b class="say">Quiero que vengas.</b><br>I want you <b>to</b> come.</td></tr>
<tr><td><b class="say">¿Cómo estás?</b><br>How are you?</td><td><b class="say">blanco como la nieve</b><br>white <b>as</b> snow</td></tr>
<tr><td><b class="say">¿Por qué?</b><br>Why?</td><td><b class="say">Porque sí.</b><br><b>Because.</b></td></tr>
</table>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Ser</b> = <b>what</b> something is. <b class="say">Estar</b> = <b>how</b> or <b>where</b> it is. <b class="say">Soy Ana</b> (who I am), but <b class="say">estoy cansada</b> and <b class="say">estoy en casa</b>.</div>
<table>
<tr><th>ser: what it is</th><th>estar: how it is, where it is</th></tr>
<tr><td>who: <b class="say">Soy Ana.</b></td><td>where: <b class="say">Madrid está en España.</b></td></tr>
<tr><td>from where: <b class="say">Es de Cracovia.</b></td><td>mood: <b class="say">Estoy contenta.</b></td></tr>
<tr><td>job: <b class="say">Es médica.</b></td><td>health: <b class="say">Está enferma.</b></td></tr>
<tr><td>character, looks: <b class="say">Es simpática.</b></td><td>result: <b class="say">La tienda está cerrada.</b></td></tr>
<tr><td>time: <b class="say">Son las tres.</b></td><td>"how are you": <b class="say">Estoy bien.</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Polish has one <i>być</i>, so here is a test. Could you say <i>czuje się</i> or <i>znajduje się</i> instead? Then it's <b class="say">estar</b>. Does it say who or what someone is? Then it's <b class="say">ser</b>.</div>
<div class="callout tip">⚠️ "Temporary or permanent" is a popular rule, but it fails. <b class="say">Madrid está en España</b> will never change, and it's <b class="say">estar</b>, because it says <b>where</b>.</div>
<h3>One adjective, two meanings</h3>
<table>
<tr><th>with ser</th><th>with estar</th></tr>
<tr><td><b class="say">Es aburrido.</b><br>He's boring.</td><td><b class="say">Está aburrido.</b><br>He's bored.</td></tr>
<tr><td><b class="say">Es listo.</b><br>He's clever.</td><td><b class="say">Está listo.</b><br>He's ready.</td></tr>
<tr><td><b class="say">Es rico.</b><br>He's rich.</td><td><b class="say">Está rico.</b><br>It's delicious.</td></tr>
</table>
<p>With <b class="say">ser</b> the adjective is part of the person, with <b class="say">estar</b> it's the state they are in now.</p>
<h3>Where: people and things, but not parties</h3>
<ul>
<li><b class="say">Mi casa está en el centro.</b> — <i>My house is in the centre.</i></li>
<li><b class="say">La fiesta es en mi casa.</b> — <i>The party is (takes place) at my house.</i></li>
</ul>
<p>An event doesn't stand anywhere, it <b>takes place</b>, and for that Spanish uses <b class="say">ser</b>.</p>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Hay</b> = "there is, there are", something exists. <b class="say">Está, están</b> = a particular thing is somewhere. Look at the article: <b class="say">un</b> → <b class="say">hay</b>, <b class="say">el</b> → <b class="say">está</b>.</div>
<table>
<tr><th>hay: is there one?</th><th>está: where is it?</th></tr>
<tr><td><b class="say">Hay un banco en la plaza.</b><br>There's a bank in the square.</td><td><b class="say">El banco está en la plaza.</b><br>The bank is in the square.</td></tr>
<tr><td><b class="say">Hay muchos turistas.</b><br>There are lots of tourists.</td><td><b class="say">Los turistas están en la playa.</b><br>The tourists are on the beach.</td></tr>
<tr><td><b class="say">¿Hay agua?</b><br>Is there any water?</td><td><b class="say">¿Dónde está mi agua?</b><br>Where is my water?</td></tr>
</table>
<p><b class="say">Hay</b> has one form for one thing and for a hundred: <b class="say">hay una cama</b>, <b class="say">hay dos camas</b>. <b class="say">Está</b> changes: <b class="say">está</b>, <b class="say">están</b>.</p>
<h3>Which words go with which</h3>
<table>
<tr><th>hay</th><th>está, están</th></tr>
<tr><td><b class="say">un, una, unos</b></td><td><b class="say">el, la, los, las</b></td></tr>
<tr><td>numbers: <b class="say">dos, tres</b></td><td><b class="say">mi, tu, su</b></td></tr>
<tr><td><b class="say">mucho, poco, algún</b></td><td>names: <b class="say">Ana, Madrid</b></td></tr>
<tr><td>nothing at all: <b class="say">hay leche</b></td><td><b class="say">este, ese</b></td></tr>
</table>
<div class="callout pl">🇵🇱 The same difference as between <i><b>jest</b> tu jakiś bank?</i> and <i>gdzie <b>jest</b> ten bank?</i> Polish uses <i>jest</i> for both, so think of the word before the noun: <i>jakiś</i> → <b class="say">hay</b>, <i>ten</i> → <b class="say">está</b>. In the negative Polish has <i>nie ma</i> for both: <b class="say">no hay leche</b> (<i>nie ma mleka</i>), <b class="say">Ana no está</b> (<i>nie ma Any</i>).</div>
<div class="callout tip">⚠️ <s>Hay el banco</s> never works. After <b class="say">hay</b> there is no <b class="say">el, la, mi</b>.</div>
<div class="callout tip">💡 <b class="say">Hay que</b> + infinitive is <i>trzeba</i>: <b class="say">Hay que pagar aquí.</b> — <i>Trzeba tu zapłacić.</i></div>`,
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
<div class="callout tip">📌 <b>In short:</b> One o'clock is <b class="say">es la una</b>, all the others are <b class="say">son las…</b>: <b class="say">son las dos</b>. Up to half past you add with <b class="say">y</b>, after it you subtract with <b class="say">menos</b>.</div>
<table>
<tr><td>1:00</td><td><b class="say">Es la una.</b></td><td>only "one" is singular</td></tr>
<tr><td>3:00</td><td><b class="say">Son las tres.</b></td><td></td></tr>
<tr><td>3:10</td><td><b class="say">Son las tres y diez.</b></td><td>three + ten</td></tr>
<tr><td>3:15</td><td><b class="say">Son las tres y cuarto.</b></td><td>+ a quarter</td></tr>
<tr><td>3:30</td><td><b class="say">Son las tres y media.</b></td><td>+ a half</td></tr>
<tr><td>3:45</td><td><b class="say">Son las cuatro menos cuarto.</b></td><td>four − a quarter</td></tr>
<tr><td>4:50</td><td><b class="say">Son las cinco menos diez.</b></td><td>five − ten</td></tr>
</table>
<p>The question is <b class="say">¿Qué hora es?</b> The article is feminine because the word <b class="say">horas</b> is hidden in it: <b class="say">las (horas) tres</b>.</p>
<div class="callout pl">🇵🇱 <i>Za kwadrans czwarta</i> counts back from four, and so does <b class="say">las cuatro menos cuarto</b>. But the half is different: <i>wpół do czwartej</i> looks ahead, <b class="say">las tres <u>y media</u></b> looks back.</div>
<h3>It's at… or at…?</h3>
<table>
<tr><th>what time is it?</th><th>at what time?</th></tr>
<tr><td><b class="say">Son las ocho.</b><br>It's eight.</td><td><b class="say">A las ocho.</b><br>At eight.</td></tr>
</table>
<p>Part of the day comes with <b class="say">de</b>: <b class="say">las ocho de la mañana, de la tarde, de la noche</b>.</p>
<h3>Days and dates</h3>
<ul>
<li>"on Monday" is just <b class="say">el lunes</b>, "on Mondays" is <b class="say">los lunes</b>: <b class="say">El lunes trabajo.</b> — <i>On Monday I work.</i> No word for "on".</li>
<li>the date takes ordinary numbers and <b class="say">de</b> twice: <b class="say">el cinco de mayo de 2026</b></li>
<li>days and months are written with a small letter, as in Polish</li>
</ul>
<div class="callout tip">⚠️ <s>En lunes</s>, <s>son la una</s>. It's <b class="say">el lunes</b> and <b class="say">es la una</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Ir a</b> + infinitive is "going to": <b class="say">voy a comer</b> — I'm going to eat. <b class="say">Acabar de</b> + infinitive is "have just": <b class="say">acabo de comer</b> — I've just eaten.</div>
<table>
<tr><th></th><th>soon: ir a</th><th>a moment ago: acabar de</th></tr>
<tr><td>yo</td><td><b class="say quiet">voy a comer</b></td><td><b class="say quiet">acabo de comer</b></td></tr>
<tr><td>tú</td><td><b class="say quiet">vas a comer</b></td><td><b class="say quiet">acabas de comer</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say quiet">va a comer</b></td><td><b class="say quiet">acaba de comer</b></td></tr>
<tr><td>nosotros</td><td><b class="say quiet">vamos a comer</b></td><td><b class="say quiet">acabamos de comer</b></td></tr>
<tr><td>vosotros</td><td><b class="say quiet">vais a comer</b></td><td><b class="say quiet">acabáis de comer</b></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say quiet">van a comer</b></td><td><b class="say quiet">acaban de comer</b></td></tr>
</table>
<p>Only the first verb changes. The second one stays in the <b>infinitive</b>, the dictionary form.</p>
<h3>In a sentence</h3>
<ul>
<li><b class="say">Mañana voy a visitar a mi abuela.</b> — <i>Tomorrow I'm going to visit my grandmother.</i></li>
<li><b class="say">Va a llover.</b> — <i>It's going to rain.</i></li>
<li><b class="say">Acabamos de llegar.</b> — <i>We've just arrived.</i></li>
</ul>
<div class="callout pl">🇵🇱 In Polish the future is often one word, <i>zjem</i>, or <i>będę jeść</i>. Spanish has <b class="say">voy a comer</b> for both. And <i>właśnie przyjechałam</i> is a <b>past</b> form in Polish, while <b class="say">acabo de llegar</b> is in the present.</div>
<div class="callout tip">⚠️ Don't lose the small words. <s>Voy comer</s> → <b class="say">voy a comer</b>. <s>Acabo comer</s> → <b class="say">acabo de comer</b>.</div>
<div class="callout tip">💡 <b class="say">Vamos a</b> + infinitive is also "let's": <b class="say">¡Vamos a bailar!</b> — <i>Let's dance!</i> And <b class="say">¡Vamos!</b> alone is "Let's go!".</div>`,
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
<div class="callout tip">📌 <b>In short:</b> You don't say "I like coffee", you say "coffee is pleasing to me": <b class="say">Me gusta el café.</b> One thing → <b class="say">gusta</b>, several → <b class="say">gustan</b>. You are only the <i>komu?</i></div>
<table>
<tr><th>Polish</th><th>Spanish thinks</th><th>and says</th></tr>
<tr><td>Lubię kawę.</td><td>coffee pleases me</td><td><b class="say">Me gusta el café.</b></td></tr>
<tr><td>Lubię koty.</td><td>cats please me</td><td><b class="say">Me gustan los gatos.</b></td></tr>
<tr><td>Lubię tańczyć.</td><td>dancing pleases me</td><td><b class="say">Me gusta bailar.</b></td></tr>
</table>
<div class="callout pl">🇵🇱 You know this sentence already: <i><b>podoba mi się</b> ten film, <b>podobają mi się</b> te buty</i>. Spanish simply uses it for everything, also where Polish prefers <i>lubię</i>.</div>
<h3>To whom?</h3>
<table>
<tr><th></th><th>one thing or an activity</th><th>several things</th></tr>
<tr><td>mnie</td><td><b class="say quiet">me gusta</b></td><td><b class="say quiet">me gustan</b></td></tr>
<tr><td>tobie</td><td><b class="say quiet">te gusta</b></td><td><b class="say quiet">te gustan</b></td></tr>
<tr><td>jemu, jej, panu, pani</td><td><b class="say quiet">le gusta</b></td><td><b class="say quiet">le gustan</b></td></tr>
<tr><td>nam</td><td><b class="say quiet">nos gusta</b></td><td><b class="say quiet">nos gustan</b></td></tr>
<tr><td>wam</td><td><b class="say quiet">os gusta</b></td><td><b class="say quiet">os gustan</b></td></tr>
<tr><td>im, państwu</td><td><b class="say quiet">les gusta</b></td><td><b class="say quiet">les gustan</b></td></tr>
</table>
<h3>Saying who it is</h3>
<p>With a name or a noun, put <b class="say">a</b> in front, <b>and keep</b> <b class="say">le</b> or <b class="say">les</b>: <b class="say">A Ana le gusta el té.</b> — <i>Ana likes tea.</i> <b class="say">A mis padres les gusta el campo.</b> — <i>My parents like the countryside.</i></p>
<p>For contrast there are <b class="say">a mí, a ti, a él</b>: <b class="say">A mí me gusta, ¿y a ti?</b> — <i>I like it, and you?</i> <b class="say">A mí también.</b> — <i>Me too.</i> <b class="say">A mí no.</b> — <i>I don't.</i></p>
<h3>Others that work the same way</h3>
<ul>
<li><b class="say">Me encanta viajar.</b> — <i>I love travelling.</i></li>
<li><b class="say">Me duele la cabeza.</b> — <i>My head hurts. (boli mnie głowa)</i> · <b class="say">Me duelen los pies.</b> — <i>My feet hurt.</i></li>
<li><b class="say">Me interesa la historia.</b> — <i>I'm interested in history.</i></li>
</ul>
<div class="callout tip">⚠️ <s>Yo gusto el café</s> and <s>me gusto</s> are wrong. The ending looks at the coffee, not at you. And the coffee needs its article: <b class="say">me gusta <u>el</u> café</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Going <b>to</b> a place: <b class="say">a</b>. Being <b>in</b> a place: <b class="say">en</b>. <b class="say">Voy a Madrid</b>, <b class="say">vivo en Madrid</b>.</div>
<table>
<tr><th>dokąd? where to? → a</th><th>gdzie? where? → en</th></tr>
<tr><td><b class="say">Voy a la playa.</b><br>I'm going to the beach.</td><td><b class="say">Estoy en la playa.</b><br>I'm at the beach.</td></tr>
<tr><td><b class="say">Vamos a España.</b><br>We're going to Spain.</td><td><b class="say">Vivimos en España.</b><br>We live in Spain.</td></tr>
</table>
<div class="callout pl">🇵🇱 It's exactly <i>dokąd?</i> and <i>gdzie?</i>. Where Polish changes <i>do</i> and <i>w</i>, Spanish changes <b class="say">a</b> and <b class="say">en</b>. "From" is <b class="say">de</b>: <b class="say">Vengo de Polonia.</b> — <i>Przyjeżdżam z Polski.</i></div>
<h3>Two contractions you must make</h3>
<table>
<tr><td>a + el = <b>al</b></td><td><b class="say">Voy al cine.</b></td><td>but <b class="say">Voy a la playa.</b></td></tr>
<tr><td>de + el = <b>del</b></td><td><b class="say">Vengo del trabajo.</b></td><td>but <b class="say">Vengo de la playa.</b></td></tr>
</table>
<p>Only with <b class="say">el</b>. With <b class="say">la, los, las</b> the words stay apart.</p>
<h3>Where exactly?</h3>
<table>
<tr><td><b class="say quiet">cerca de</b></td><td>near</td><td><b class="say quiet">cerca del parque</b></td></tr>
<tr><td><b class="say quiet">lejos de</b></td><td>far from</td><td><b class="say quiet">lejos de aquí</b></td></tr>
<tr><td><b class="say quiet">al lado de</b></td><td>next to</td><td><b class="say quiet">al lado del banco</b></td></tr>
<tr><td><b class="say quiet">delante de</b></td><td>in front of</td><td><b class="say">delante de la casa</b></td></tr>
<tr><td><b class="say quiet">detrás de</b></td><td>behind</td><td><b class="say quiet">detrás del hotel</b></td></tr>
<tr><td><b class="say quiet">encima de</b></td><td>on top of</td><td><b class="say quiet">encima de la mesa</b></td></tr>
<tr><td><b class="say quiet">debajo de</b></td><td>under</td><td><b class="say quiet">debajo de la cama</b></td></tr>
<tr><td><b class="say quiet">enfrente de</b></td><td>opposite</td><td><b class="say quiet">enfrente del cine</b></td></tr>
<tr><td><b class="say quiet">entre</b></td><td>between</td><td><b class="say">entre el banco y el bar</b></td></tr>
</table>
<p>All of them end in <b class="say">de</b> except <b class="say">entre</b>, so watch for <b class="say">del</b>. The noun itself never changes, because there are no cases.</p>
<div class="callout tip">💡 Transport takes <b class="say">en</b>: <b class="say">en tren, en coche, en autobús</b>. On foot is <b class="say">a pie</b>.</div>
<div class="callout tip">⚠️ After verbs of movement English "in" misleads: "I arrive in Madrid" is <b class="say">llego <u>a</u> Madrid</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Spanish counts three distances: <b class="say">este</b> (here, by me), <b class="say">ese</b> (there, by you), <b class="say">aquel</b> (over there, far from both). They agree with the noun.</div>
<table>
<tr><th></th><th>masculine</th><th>feminine</th><th>several</th></tr>
<tr><td>here: this</td><td><b class="say quiet">este</b></td><td><b class="say quiet">esta</b></td><td><b class="say quiet">estos, estas</b></td></tr>
<tr><td>there: that</td><td><b class="say quiet">ese</b></td><td><b class="say quiet">esa</b></td><td><b class="say quiet">esos, esas</b></td></tr>
<tr><td>far away: that</td><td><b class="say quiet">aquel</b></td><td><b class="say quiet">aquella</b></td><td><b class="say">aquellos, aquellas</b></td></tr>
</table>
<ul>
<li><b class="say">Este libro es mío.</b> — <i>This book is mine.</i> (I'm holding it)</li>
<li><b class="say">¿Me das esa taza?</b> — <i>Can you give me that cup?</i> (it's near you)</li>
<li><b class="say">Aquella casa es de mis abuelos.</b> — <i>That house is my grandparents'.</i> (over there)</li>
</ul>
<div class="callout pl">🇵🇱 <b class="say">Este</b> is <i>ten</i>, <b class="say">aquel</b> is <i>tamten</i>, and <b class="say">ese</b> is in between. Polish <i>ten, tamten</i> depend on the noun's gender in the same way, only remember that the Spanish gender counts: <i>ta książka</i> is <b class="say">este libro</b>.</div>
<h3>Of time too</h3>
<p>What is now is <b class="say">este</b>, what is past moves away: <b class="say">esta semana</b> — <i>this week</i>, <b class="say">ese día</b> — <i>that day</i>, <b class="say">aquellos años</b> — <i>those (distant) years</i>.</p>
<h3>When there is no noun: esto, eso</h3>
<p>For something you can't name, or for a whole idea, use the forms in <b>-o</b>. They never change:</p>
<ul>
<li><b class="say">¿Qué es esto?</b> — <i>What's this?</i></li>
<li><b class="say">Eso no es verdad.</b> — <i>That isn't true.</i></li>
</ul>
<div class="callout tip">⚠️ The masculine is <b>este</b>, not "esto". <s>Esto libro</s> → <b class="say">este libro</b>. <b class="say">Esto</b> never stands before a noun.</div>
<div class="callout tip">👂 <b class="say">Esta</b> (this, ES-ta) and <b class="say">está</b> (is, es-TÁ) differ only in the stress. In writing the accent shows it.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> In many common verbs the vowel changes <b>when the stress falls on it</b>: <b class="say">poder</b> → <b class="say">puedo</b>, but <b class="say">podemos</b>. "We" and "you all" keep the old vowel.</div>
<table>
<tr><th></th><th>e → ie: querer</th><th>o → ue: poder</th><th>e → i: pedir</th></tr>
<tr><td>yo</td><td><b class="say quiet">quiero</b></td><td><b class="say quiet">puedo</b></td><td><b class="say quiet">pido</b></td></tr>
<tr><td>tú</td><td><b class="say quiet">quieres</b></td><td><b class="say quiet">puedes</b></td><td><b class="say quiet">pides</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say quiet">quiere</b></td><td><b class="say quiet">puede</b></td><td><b class="say quiet">pide</b></td></tr>
<tr><td>nosotros</td><td><b class="say quiet">queremos</b></td><td><b class="say quiet">podemos</b></td><td><b class="say quiet">pedimos</b></td></tr>
<tr><td>vosotros</td><td><b class="say quiet">queréis</b></td><td><b class="say quiet">podéis</b></td><td><b class="say quiet">pedís</b></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say quiet">quieren</b></td><td><b class="say quiet">pueden</b></td><td><b class="say quiet">piden</b></td></tr>
</table>
<p>Draw a line round the changed forms and you get a boot 🥾, with <b class="say">nosotros</b> and <b class="say">vosotros</b> outside it. The endings are the ordinary ones.</p>
<h3>Who belongs where</h3>
<ul>
<li><b>e → ie</b>: <b class="say">pensar</b> (think), <b class="say">empezar</b> (begin), <b class="say">cerrar</b> (close), <b class="say">entender</b> (understand), <b class="say">preferir</b> (prefer), <b class="say">sentir</b> (feel)</li>
<li><b>o → ue</b>: <b class="say">dormir</b> (sleep), <b class="say">volver</b> (come back), <b class="say">costar</b> (cost), <b class="say">encontrar</b> (find), <b class="say">recordar</b> (remember), and <b class="say">jugar</b> (play): <b class="say">juego</b></li>
<li><b>e → i</b>: <b class="say">repetir</b> (repeat), <b class="say">seguir</b> (continue), <b class="say">servir</b> (serve), <b class="say">vestirse</b> (get dressed)</li>
</ul>
<div class="callout pl">🇵🇱 Polish does this too: <i>mogę, możesz</i>, <i>niosę, niesiesz</i>. Spanish is kinder, because once you know a verb wears the boot, every form can be predicted.</div>
<h3>Strange only in "I"</h3>
<table>
<tr><td><b class="say">hago</b> (hacer, do)</td><td><b class="say">pongo</b> (poner, put)</td></tr>
<tr><td><b class="say">salgo</b> (salir, go out)</td><td><b class="say">traigo</b> (traer, bring)</td></tr>
<tr><td><b class="say">conozco</b> (conocer, know)</td><td><b class="say">sé</b> (saber, know)</td></tr>
<tr><td><b class="say">veo</b> (ver, see)</td><td><b class="say">doy</b> (dar, give)</td></tr>
</table>
<p>The rest is regular: <b class="say">hago, haces, hace</b>. Three verbs do both, a strange "I" <b>and</b> the boot: <b class="say">tengo, tienes</b> · <b class="say">vengo, vienes</b> · <b class="say">digo, dices</b>.</p>
<div class="callout tip">⚠️ <s>Puedemos</s>, <s>quieremos</s>: with "we" the stress moves to the ending, so the vowel goes back to <b class="say">podemos, queremos</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> These are your <i>się</i> verbs, but the little word changes with the person: <b class="say">me, te, se, nos, os, se</b>. It stands before the verb: <b class="say">me levanto</b> — I get up.</div>
<table>
<tr><td>yo</td><td><b class="say quiet">me levanto</b></td><td>wstaję</td></tr>
<tr><td>tú</td><td><b class="say quiet">te levantas</b></td><td>wstajesz</td></tr>
<tr><td>él / ella / usted</td><td><b class="say quiet">se levanta</b></td><td>wstaje</td></tr>
<tr><td>nosotros</td><td><b class="say quiet">nos levantamos</b></td><td>wstajemy</td></tr>
<tr><td>vosotros</td><td><b class="say quiet">os levantáis</b></td><td>wstajecie</td></tr>
<tr><td>ellos / ustedes</td><td><b class="say quiet">se levantan</b></td><td>wstają</td></tr>
</table>
<p>In the dictionary you'll find them with <b>-se</b> at the end: <b class="say">levantarse, ducharse, llamarse</b>.</p>
<div class="callout pl">🇵🇱 <i>Myję się, myjesz się, myje się</i>: Polish has one <i>się</i> for everybody. In Spanish, <b class="say">me lavo, te lavas, se lava</b>. Many verbs match: <b class="say">llamarse</b> (<i>nazywać się</i>), <b class="say">sentirse</b> (<i>czuć się</i>), <b class="say">reírse</b> (<i>śmiać się</i>). Some don't: <b class="say">levantarse</b> is <i>wstawać</i>, and <i>uczyć się</i> is <b class="say">aprender</b>, without <b class="say">se</b>.</div>
<h3>What it adds</h3>
<table>
<tr><th>to someone or something</th><th>to yourself</th></tr>
<tr><td><b class="say">Lavo el coche.</b><br>I wash the car.</td><td><b class="say">Me lavo.</b><br>I wash (myself).</td></tr>
<tr><td><b class="say">Despierto a los niños.</b><br>I wake the children.</td><td><b class="say">Me despierto a las siete.</b><br>I wake up at seven.</td></tr>
</table>
<h3>Where it stands</h3>
<ul>
<li>before a verb that has an ending: <b class="say">Me ducho por la mañana.</b> — <i>I shower in the morning.</i></li>
<li>glued to an infinitive: <b class="say">Voy a ducharme.</b> Or in front of everything: <b class="say">Me voy a duchar.</b> Both are correct.</li>
<li><b class="say">no</b> comes first of all: <b class="say">No me siento bien.</b> — <i>I don't feel well.</i></li>
</ul>
<div class="callout tip">⚠️ Even in the infinitive it follows the person: <s>quiero ducharse</s> → <b class="say">quiero ducharme</b>.</div>
<div class="callout tip">💡 With the body and clothes Spanish says "the", not "my": <b class="say">Me lavo las manos.</b> — <i>Myję ręce.</i> Polish does the same.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Haber</b> + participle: <b class="say">he comido</b> — I have eaten. In Spain you use it for the past <b>inside a time that isn't over</b>: today, this week, this year, ever, yet.</div>
<table>
<tr><th></th><th>haber</th><th>+ participle</th></tr>
<tr><td>yo</td><td><b class="say quiet">he</b></td><td><b class="say quiet">he hablado</b></td></tr>
<tr><td>tú</td><td><b class="say quiet">has</b></td><td><b class="say quiet">has comido</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say quiet">ha</b></td><td><b class="say quiet">ha salido</b></td></tr>
<tr><td>nosotros</td><td><b class="say quiet">hemos</b></td><td><b class="say quiet">hemos llegado</b></td></tr>
<tr><td>vosotros</td><td><b class="say quiet">habéis</b></td><td><b class="say quiet">habéis bebido</b></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say quiet">han</b></td><td><b class="say quiet">han vivido</b></td></tr>
</table>
<p><b class="say">Haber</b> is only a helper here. "Have" as in "own" is <b class="say">tener</b>. The two parts never separate: <b class="say">No he comido.</b> <b class="say">¿Has comido ya?</b></p>
<h3>The participle</h3>
<p><b>-ar → -ado</b> (<b class="say">hablado</b>), <b>-er, -ir → -ido</b> (<b class="say">comido, vivido</b>). It is the same for everyone, man or woman, one or many: <b class="say">Ana ha llegado.</b></p>
<p>Nine useful irregular ones: <b class="say">hecho</b> (hacer, do), <b class="say">dicho</b> (decir, say), <b class="say">visto</b> (ver, see), <b class="say">escrito</b> (escribir, write), <b class="say">puesto</b> (poner, put), <b class="say">vuelto</b> (volver, return), <b class="say">abierto</b> (abrir, open), <b class="say">roto</b> (romper, break), <b class="say">muerto</b> (morir, die).</p>
<h3>When</h3>
<table>
<tr><td>today, this week, this year</td><td><b class="say">Hoy he trabajado mucho.</b> — <i>I've worked a lot today.</i></td></tr>
<tr><td>ever, never</td><td><b class="say">¿Has estado en México?</b> — <i>Have you ever been to Mexico?</i></td></tr>
<tr><td>already, not yet</td><td><b class="say">Todavía no he comido.</b> — <i>I haven't eaten yet.</i></td></tr>
</table>
<div class="callout pl">🇵🇱 Polish has one past tense for all of this, so watch the time word: <i>dziś, w tym tygodniu, już, jeszcze nie, nigdy</i> → <b class="say">he hecho</b>. And notice the difference from Polish and French: the participle has <b>no gender</b>. A woman and a man both say <b class="say">he llegado</b>.</div>
<div class="callout tip">💡 In most of Latin America people use the simple past here: <b class="say">Hoy trabajé mucho.</b></div>
<div class="callout tip">⚠️ <s>Tengo comido</s>, <s>he yo comido</s>. Always <b class="say">he comido</b>, side by side.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> The tense of <b>finished</b> events: <b class="say">ayer comí paella</b> — yesterday I ate paella. It goes with a time that is over: yesterday, last week, in 2019.</div>
<table>
<tr><th></th><th>hablar</th><th>comer</th><th>vivir</th></tr>
<tr><td>yo</td><td><b class="say quiet">hablé</b></td><td><b class="say quiet">comí</b></td><td><b class="say quiet">viví</b></td></tr>
<tr><td>tú</td><td><b class="say quiet">hablaste</b></td><td><b class="say quiet">comiste</b></td><td><b class="say quiet">viviste</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say quiet">habló</b></td><td><b class="say quiet">comió</b></td><td><b class="say quiet">vivió</b></td></tr>
<tr><td>nosotros</td><td><b class="say quiet">hablamos</b></td><td><b class="say quiet">comimos</b></td><td><b class="say quiet">vivimos</b></td></tr>
<tr><td>vosotros</td><td><b class="say quiet">hablasteis</b></td><td><b class="say quiet">comisteis</b></td><td><b class="say quiet">vivisteis</b></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say quiet">hablaron</b></td><td><b class="say quiet">comieron</b></td><td><b class="say quiet">vivieron</b></td></tr>
</table>
<p>The groups -er and -ir are identical here, so there are only two sets to learn.</p>
<div class="callout tip">👂 The accent changes the meaning. <b class="say">Hablo</b> (HA-blo) is "I speak", <b class="say">habló</b> (ha-BLÓ) is "he spoke". Say the last syllable loudly.</div>
<h3>He comido or comí?</h3>
<table>
<tr><th>time not over: perfecto</th><th>time over: indefinido</th></tr>
<tr><td><b class="say">Hoy he comido paella.</b><br>I've had paella today.</td><td><b class="say">Ayer comí paella.</b><br>I had paella yesterday.</td></tr>
<tr><td><b class="say">Este año he viajado mucho.</b><br>I've travelled a lot this year.</td><td><b class="say">En 2019 viajé mucho.</b><br>I travelled a lot in 2019.</td></tr>
<tr><td><b class="say">esta semana, ya, nunca</b></td><td><b class="say">anoche, el lunes pasado, hace un mes</b></td></tr>
</table>
<div class="callout pl">🇵🇱 Both are simply <i>jadłam, zjadłam</i> in Polish. The verb won't help you, so look at the calendar: <i>dziś, w tym roku</i> → <b class="say">he comido</b>, <i>wczoraj, w zeszłym roku</i> → <b class="say">comí</b>.</div>
<h3>Spelling that protects the sound</h3>
<p>In "I", before the -é: <b class="say">busqué</b> (buscar), <b class="say">llegué</b> (llegar), <b class="say">empecé</b> (empezar). All the other forms are regular: <b class="say">buscaste, buscó</b>.</p>
<div class="callout tip">💡 <b class="say">Hablamos</b> and <b class="say">vivimos</b> look the same in the present and in this tense. <b class="say">Ayer</b> or <b class="say">hoy</b> tells you which one it is.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> A dozen everyday verbs get a <b>new stem</b> here: <b class="say">tener</b> → <b class="say">tuve</b>. They share one set of endings, and none of them has an accent.</div>
<table>
<tr><th></th><th>tener: tuv-</th><th>hacer: hic-</th><th>decir: dij-</th></tr>
<tr><td>yo</td><td><b class="say quiet">tuve</b></td><td><b class="say quiet">hice</b></td><td><b class="say quiet">dije</b></td></tr>
<tr><td>tú</td><td><b class="say quiet">tuviste</b></td><td><b class="say quiet">hiciste</b></td><td><b class="say quiet">dijiste</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say quiet">tuvo</b></td><td><b class="say quiet">hizo</b></td><td><b class="say quiet">dijo</b></td></tr>
<tr><td>nosotros</td><td><b class="say quiet">tuvimos</b></td><td><b class="say quiet">hicimos</b></td><td><b class="say quiet">dijimos</b></td></tr>
<tr><td>vosotros</td><td><b class="say quiet">tuvisteis</b></td><td><b class="say quiet">hicisteis</b></td><td><b class="say quiet">dijisteis</b></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say quiet">tuvieron</b></td><td><b class="say quiet">hicieron</b></td><td><b class="say quiet">dijeron</b></td></tr>
</table>
<p>Endings: <b>-e, -iste, -o, -imos, -isteis, -ieron</b>. Two small surprises: <b class="say">hizo</b> is written with z (for the sound), and <b class="say">dijeron</b> loses its i.</p>
<h3>The others, by family</h3>
<ul>
<li>with <b>u</b>: <b class="say">estuve</b> (estar), <b class="say">pude</b> (poder), <b class="say">puse</b> (poner), <b class="say">supe</b> (saber)</li>
<li>with <b>i</b>: <b class="say">quise</b> (querer), <b class="say">vine</b> (venir)</li>
</ul>
<p>Learn "I", and all the rest follows: <b class="say">estuve, estuviste, estuvo</b>…</p>
<h3>Ser and ir are the same!</h3>
<p><b class="say">fui, fuiste, fue, fuimos, fuisteis, fueron</b> belong to both. The next word decides:</p>
<table>
<tr><th>ir: with a</th><th>ser: what it was</th></tr>
<tr><td><b class="say">Fui a Madrid.</b><br>I went to Madrid.</td><td><b class="say">Fue un día perfecto.</b><br>It was a perfect day.</td></tr>
</table>
<h3>Two more details</h3>
<ul>
<li><b class="say">dar</b> → <b class="say">di, diste, dio</b> and <b class="say">ver</b> → <b class="say">vi, viste, vio</b>, with no accents</li>
<li>Boot verbs in -ir change only in "he" and "they": <b class="say">pidió, pidieron</b> (pedir), <b class="say">durmió, durmieron</b> (dormir)</li>
</ul>
<div class="callout pl">🇵🇱 The most used verbs are the irregular ones in every language: <i>iść, szłam, poszłam</i>. The good side is that you'll hear <b class="say">fui, tuve, hice</b> every day, and they stick by themselves.</div>
<div class="callout tip">⚠️ No accents on this list: <s>hizó</s>, <s>tuvé</s>. The stress is on the stem: TU-ve, HI-zo.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Don't repeat the thing. Put <b class="say">lo, la, los</b> or <b class="say">las</b> <b>before</b> the verb: <b class="say">¿El vestido? Lo compro.</b> — The dress? I'll buy it.</div>
<table>
<tr><th>the thing</th><th>pronoun</th><th>example</th></tr>
<tr><td><b class="say quiet">el libro</b></td><td><b class="say quiet">lo</b></td><td><b class="say">Lo leo.</b> — <i>I'm reading it.</i></td></tr>
<tr><td><b class="say quiet">la chaqueta</b></td><td><b class="say quiet">la</b></td><td><b class="say">La compro.</b> — <i>I'm buying it.</i></td></tr>
<tr><td><b class="say quiet">los zapatos</b></td><td><b class="say quiet">los</b></td><td><b class="say">Los llevo.</b> — <i>I'm wearing them.</i></td></tr>
<tr><td><b class="say quiet">las llaves</b></td><td><b class="say quiet">las</b></td><td><b class="say">No las encuentro.</b> — <i>I can't find them.</i></td></tr>
</table>
<p>They look like the articles, so the article tells you the pronoun. Only <b class="say">el</b> gives <b class="say">lo</b>. For people there are also <b class="say">me</b> (mnie), <b class="say">te</b> (cię), <b class="say">nos</b> (nas), <b class="say">os</b> (was): <b class="say">Te quiero.</b> — <i>Kocham cię.</i></p>
<div class="callout pl">🇵🇱 This is the <i>kogo? co?</i> form: <i>go, ją, je, ich</i>. The gender comes from the Spanish noun: <i>książka</i> is <i>ją</i>, but <b class="say">el libro</b> is <b class="say">lo</b>. And Polish can put <i>go</i> almost anywhere (<i>nie znam go</i>), while Spanish has one place, before the verb.</div>
<h3>Where it stands</h3>
<ul>
<li>before a verb with an ending: <b class="say">Lo conozco.</b> — <i>I know him.</i></li>
<li>after <b class="say">no</b>: <b class="say">No lo conozco.</b> — <i>I don't know him.</i></li>
<li>with an infinitive or <b>-ndo</b>, on the end or in front of everything: <b class="say">Voy a comprarlo.</b> = <b class="say">Lo voy a comprar.</b></li>
</ul>
<div class="callout tip">⚠️ <s>Compro lo</s>, <s>conozco la</s>. The pronoun can't stand after the verb as in English "I buy it".</div>
<div class="callout tip">💡 In Spain you'll often hear <b class="say">le</b> for a man: <b class="say">Le vi ayer.</b> — <i>I saw him yesterday.</i> It's accepted, but <b class="say">lo</b> is right everywhere.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> "I'm eating right now" is <b class="say">estoy comiendo</b>: <b class="say">estar</b> tells you who, and the second verb in <b>-ando</b> or <b>-iendo</b> never changes.</div>
<table>
<tr><th></th><th>estar</th><th>example</th></tr>
<tr><td>yo</td><td><b class="say quiet">estoy</b></td><td><b class="say">Estoy trabajando.</b> — <i>I'm working.</i></td></tr>
<tr><td>tú</td><td><b class="say quiet">estás</b></td><td><b class="say">¿Qué estás haciendo?</b> — <i>What are you doing?</i></td></tr>
<tr><td>él / ella / usted</td><td><b class="say quiet">está</b></td><td><b class="say">Está comiendo.</b> — <i>She's eating.</i></td></tr>
<tr><td>nosotros</td><td><b class="say quiet">estamos</b></td><td><b class="say">Estamos viendo una película.</b> — <i>We're watching a film.</i></td></tr>
<tr><td>vosotros</td><td><b class="say quiet">estáis</b></td><td><b class="say">¿Estáis escuchando?</b> — <i>Are you listening?</i></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say quiet">están</b></td><td><b class="say">Están durmiendo.</b> — <i>They're sleeping.</i></td></tr>
</table>
<h3>The -ndo form</h3>
<table>
<tr><td><b>-ar → -ando</b></td><td><b class="say">hablar</b> → <b class="say">hablando</b></td></tr>
<tr><td><b>-er, -ir → -iendo</b></td><td><b class="say">comer</b> → <b class="say">comiendo</b></td></tr>
</table>
<p>Between two vowels the i becomes y: <b class="say">leyendo</b> (leer), <b class="say">oyendo</b> (oír), and also <b class="say">yendo</b> (ir). A few change their vowel: <b class="say">durmiendo</b> (dormir), <b class="say">diciendo</b> (decir), <b class="say">pidiendo</b> (pedir).</p>
<h3>Right now, or in general?</h3>
<table>
<tr><th>at this moment</th><th>habit, plan</th></tr>
<tr><td><b class="say">Estoy leyendo.</b><br>I'm reading.</td><td><b class="say">Leo mucho.</b><br>I read a lot.</td></tr>
<tr><td><b class="say">Está lloviendo.</b><br>It's raining.</td><td><b class="say">Mañana voy al cine.</b><br>Tomorrow I'm going to the cinema.</td></tr>
</table>
<div class="callout pl">🇵🇱 Polish <i>czytam</i> covers both columns. The <b class="say">estoy</b> form is <i>właśnie czytam</i>, only for what is happening at this moment.</div>
<div class="callout tip">⚠️ English uses "I'm going" for tomorrow. Spanish doesn't: <s>mañana estoy yendo</s> → <b class="say">mañana voy</b>.</div>
<h3>The same -ndo with other verbs</h3>
<ul>
<li><b class="say">seguir</b> = still: <b class="say">Sigue lloviendo.</b> — <i>It's still raining.</i></li>
<li><b class="say">llevar</b> + time = for (so far): <b class="say">Llevo dos años estudiando español.</b> — <i>I've been learning Spanish for two years.</i></li>
</ul>
<div class="callout tip">💡 Pronouns go in front or on the end, and then an accent is needed: <b class="say">Me estoy duchando.</b> = <b class="say">Estoy duchándome.</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Para</b> looks <b>forward</b> to a goal: for whom, what for, where to, by when. <b class="say">Por</b> looks <b>back</b> to a cause, or describes the way and the exchange.</div>
<table>
<tr><th>para → goal</th><th>por ← cause, way, exchange</th></tr>
<tr><td>for whom: <b class="say">Es para ti.</b><br>It's for you.</td><td>thanks for: <b class="say">Gracias por todo.</b><br>Thanks for everything.</td></tr>
<tr><td>in order to: <b class="say">Estudio para aprender.</b><br>I study to learn.</td><td>because of: <b class="say">Lo hago por ti.</b><br>I'm doing it because of you.</td></tr>
<tr><td>towards: <b class="say">el tren para Madrid</b><br>the train to Madrid</td><td>through, along: <b class="say">Paseo por el parque.</b><br>I walk through the park.</td></tr>
<tr><td>by when: <b class="say">para el lunes</b><br>by Monday</td><td>in the…: <b class="say">por la mañana</b><br>in the morning</td></tr>
<tr><td>in my view: <b class="say">Para mí, es fácil.</b><br>For me, it's easy.</td><td>in exchange: <b class="say">por diez euros</b><br>for ten euros</td></tr>
<tr><td></td><td>by means of: <b class="say">por teléfono</b><br>by phone</td></tr>
<tr><td></td><td>per: <b class="say">dos veces por semana</b><br>twice a week</td></tr>
</table>
<div class="callout pl">🇵🇱 Forget English "for", which covers both. Polish keeps them apart: <b class="say">para</b> is <i>dla, żeby, na (kiedy)</i>, and <b class="say">por</b> is <i>za, przez, po, z powodu</i>. <i>Prezent <b>dla</b> ciebie</i> = <b class="say">para ti</b>. <i>Dziękuję <b>za</b> wszystko</i> = <b class="say">gracias por todo</b>. <i>Spacer <b>po</b> parku</i> = <b class="say">por el parque</b>.</div>
<h3>Two questions</h3>
<table>
<tr><th>looking back</th><th>looking forward</th></tr>
<tr><td><b class="say">¿Por qué lo haces?</b><br>Why are you doing it? (what's the reason)</td><td><b class="say">¿Para qué lo haces?</b><br>What are you doing it for? (what's the goal)</td></tr>
<tr><td><b class="say">Porque me gusta.</b><br>Because I like it.</td><td><b class="say">Para aprender.</b><br>To learn.</td></tr>
</table>
<div class="callout tip">⚠️ The three most frequent slips: <b class="say">gracias <u>por</u></b> (never "para"), <b class="say">estudio <u>para</u> ser médica</b> (a goal), <b class="say">trabajo <u>por</u> la mañana</b> (part of the day).</div>`,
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
<div class="callout tip">📌 <b>In short:</b> The past as a <b>background</b>: what used to be, what was going on, what things were like. <b class="say">Vivía en Gdańsk</b> — mieszkałam. Only three verbs are irregular.</div>
<table>
<tr><th></th><th>hablar</th><th>comer</th><th>vivir</th></tr>
<tr><td>yo</td><td><b class="say quiet">hablaba</b></td><td><b class="say quiet">comía</b></td><td><b class="say quiet">vivía</b></td></tr>
<tr><td>tú</td><td><b class="say quiet">hablabas</b></td><td><b class="say quiet">comías</b></td><td><b class="say quiet">vivías</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say quiet">hablaba</b></td><td><b class="say quiet">comía</b></td><td><b class="say quiet">vivía</b></td></tr>
<tr><td>nosotros</td><td><b class="say quiet">hablábamos</b></td><td><b class="say quiet">comíamos</b></td><td><b class="say quiet">vivíamos</b></td></tr>
<tr><td>vosotros</td><td><b class="say quiet">hablabais</b></td><td><b class="say quiet">comíais</b></td><td><b class="say quiet">vivíais</b></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say quiet">hablaban</b></td><td><b class="say quiet">comían</b></td><td><b class="say quiet">vivían</b></td></tr>
</table>
<p>-ar has <b>-aba</b>, the other two share <b>-ía</b>. "I" and "he" are the same, so add <b class="say">yo</b> or a name when it could be unclear.</p>
<p>The three irregular ones: <b class="say">era</b> (ser), <b class="say">iba</b> (ir), <b class="say">veía</b> (ver). Their forms: <b class="say">era, eras, era, éramos, erais, eran</b> · <b class="say">iba, ibas, iba, íbamos, ibais, iban</b>.</p>
<h3>When you need it</h3>
<table>
<tr><td>habits</td><td><b class="say">De niña, iba a la playa todos los veranos.</b> — <i>As a child I went to the beach every summer.</i></td></tr>
<tr><td>what it was like</td><td><b class="say">La casa era grande y tenía un jardín.</b> — <i>The house was big and had a garden.</i></td></tr>
<tr><td>age, time</td><td><b class="say">Tenía diez años.</b> — <i>I was ten.</i> · <b class="say">Eran las ocho.</b> — <i>It was eight o'clock.</i></td></tr>
<tr><td>what was going on</td><td><b class="say">Llovía y hacía frío.</b> — <i>It was raining and it was cold.</i></td></tr>
</table>
<div class="callout pl">🇵🇱 It's the Polish <b>imperfective</b>: <i>chodziłam, jeździłam, mieszkałam, padało</i>. If your Polish verb has no visible end, you're in the right tense.</div>
<div class="callout en">🇬🇧 English often hides it behind a plain past: "I went every summer". Ask yourself whether you could say "used to go" or "was going".</div>
<div class="callout tip">💡 Words that call for it: <b class="say">antes</b> (before, in the old days), <b class="say">siempre, todos los días, de pequeña, mientras</b> (while).</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Think of a film. <b>Imperfecto</b> is the scenery (<i>robiłam</i>), <b>indefinido</b> is what happens in it (<i>zrobiłam</i>). <b class="say">Leía cuando sonó el teléfono.</b></div>
<table>
<tr><th>what was it like? → imperfecto</th><th>what happened? → indefinido</th></tr>
<tr><td><b class="say">Llovía.</b><br>It was raining.</td><td><b class="say">Empezó a llover.</b><br>It started raining.</td></tr>
<tr><td><b class="say">Antes trabajaba mucho.</b><br>I used to work a lot.</td><td><b class="say">Ayer trabajé diez horas.</b><br>Yesterday I worked ten hours.</td></tr>
<tr><td><b class="say">Escribía una carta.</b><br>I was writing a letter.</td><td><b class="say">Escribí una carta.</b><br>I wrote a letter.</td></tr>
<tr><td><b class="say">Tenía miedo.</b><br>I was afraid.</td><td><b class="say">Tuve una idea.</b><br>I had an idea.</td></tr>
</table>
<h3>Both in one sentence</h3>
<p>One thing is going on, another one cuts in: <b class="say">Leía un libro cuando sonó el teléfono.</b> — <i>Czytałam książkę, kiedy zadzwonił telefon.</i> Several events in a row are all indefinido: <b class="say">Llegué, me duché y cené.</b> — <i>I got home, had a shower and had dinner.</i></p>
<div class="callout pl">🇵🇱 You have a secret weapon: <b>aspect</b>. <i>Czytałam</i> (niedokonany) → <b class="say">leía</b>. <i>Przeczytałam, zadzwonił</i> (dokonany) → <b class="say">leí, sonó</b>. English speakers have to learn this as a rule. You only have to listen to your own sentence.</div>
<div class="callout tip">⚠️ One trap: when you say <b>how long</b> something lasted and it's over, Spanish wants the indefinido, although Polish stays imperfective: <b class="say">Viví en Madrid dos años.</b> — <i>Mieszkałam w Madrycie dwa lata.</i> The same with a counted number of times: <b class="say">Fui tres veces.</b> — <i>Byłam trzy razy.</i></div>
<h3>Words that help</h3>
<table>
<tr><th>imperfecto</th><th>indefinido</th></tr>
<tr><td><b class="say">siempre, antes, todos los días</b></td><td><b class="say">ayer, una vez, el lunes</b></td></tr>
<tr><td><b class="say">mientras</b> (while)</td><td><b class="say">de repente</b> (suddenly)</td></tr>
<tr><td><b class="say">de pequeña</b> (as a little girl)</td><td><b class="say">durante dos años</b> (for two years)</td></tr>
</table>`,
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
<div class="callout tip">📌 <b>In short:</b> Put <b class="say">más</b> (more) or <b class="say">menos</b> (less) before the adjective and <b class="say">que</b> after it: <b class="say">más grande que</b>. "As… as" is <b class="say">tan… como</b>.</div>
<table>
<tr><td><b class="say">más… que</b></td><td>more</td><td><b class="say">Madrid es más grande que Toledo.</b> — <i>Madrid is bigger than Toledo.</i></td></tr>
<tr><td><b class="say">menos… que</b></td><td>less</td><td><b class="say">El tren es menos caro que el avión.</b> — <i>The train is less expensive than the plane.</i></td></tr>
<tr><td><b class="say">tan… como</b></td><td>as… as</td><td><b class="say">Soy tan alta como mi madre.</b> — <i>I'm as tall as my mother.</i></td></tr>
<tr><td><b class="say">tanto… como</b></td><td>as much, as many as</td><td><b class="say">No tengo tanto dinero como tú.</b> — <i>I don't have as much money as you.</i></td></tr>
</table>
<p><b class="say">Tan</b> goes with an adjective. <b class="say">Tanto</b> goes with a noun and agrees with it: <b class="say">tanta gente, tantos libros</b>.</p>
<div class="callout pl">🇵🇱 There is no ending like <i>-szy</i>, always a separate word: <i>ładniejszy</i> is "more pretty", <b class="say">más bonito</b>. "Niż" is <b class="say">que</b>, "jak" is <b class="say">como</b>: <i>wyższy <b>niż</b></i> → <b class="say">más alto <u>que</u></b>, <i>tak wysoki <b>jak</b></i> → <b class="say">tan alto <u>como</u></b>.</div>
<h3>Four that have their own word</h3>
<table>
<tr><th></th><th>instead of más…</th></tr>
<tr><td>good → better</td><td><b class="say">bueno</b> → <b class="say">mejor</b></td></tr>
<tr><td>bad → worse</td><td><b class="say">malo</b> → <b class="say">peor</b></td></tr>
<tr><td>old → older (people)</td><td><b class="say">mayor</b>: <b class="say">Mi hermana es mayor que yo.</b></td></tr>
<tr><td>young → younger</td><td><b class="say">menor</b></td></tr>
</table>
<p><b class="say">Mejor</b> and <b class="say">peor</b> are also "lepiej, gorzej": <b class="say">Hoy estoy mejor.</b> — <i>Today I'm better.</i></p>
<div class="callout tip">⚠️ <s>Más bueno</s>, <s>más mejor</s> → just <b class="say">mejor</b>.</div>
<h3>The most</h3>
<p>Add the article: <b class="say">el más caro, la más bonita</b>. "In" the country, the town, the class is <b class="say">de</b>: <b class="say">Es la ciudad más bonita de España.</b> — <i>It's the most beautiful city in Spain.</i> Notice that the noun stands in the middle: "the city more beautiful".</p>
<div class="callout tip">💡 For "really, extremely" add <b>-ísimo</b>: <b class="say">buenísimo</b> (delicious), <b class="say">carísimo</b> (terribly expensive). Spaniards love it.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> A short verb in front, then the infinitive: <b class="say">tengo que trabajar</b> — muszę pracować. <b class="say">Tener que</b> is for a person, <b class="say">hay que</b> is <i>trzeba</i>, for nobody in particular.</div>
<table>
<tr><td><b class="say quiet">tener que</b></td><td>must, have to</td><td><b class="say">Tengo que trabajar.</b> — <i>Muszę pracować.</i></td></tr>
<tr><td><b class="say quiet">hay que</b></td><td>one must</td><td><b class="say">Hay que reciclar.</b> — <i>Trzeba segregować śmieci.</i></td></tr>
<tr><td><b class="say quiet">deber</b></td><td>should, must</td><td><b class="say">Debes descansar.</b> — <i>Powinnaś odpocząć.</i></td></tr>
<tr><td><b class="say quiet">necesitar</b></td><td>need to</td><td><b class="say">Necesito dormir.</b> — <i>Potrzebuję snu.</i></td></tr>
<tr><td><b class="say quiet">poder</b></td><td>can, may</td><td><b class="say">¿Puedo pasar?</b> — <i>Mogę wejść?</i></td></tr>
<tr><td><b class="say quiet">soler</b></td><td>usually do</td><td><b class="say">Suelo cenar a las nueve.</b> — <i>Zwykle jem kolację o dziewiątej.</i></td></tr>
</table>
<p>Only the first verb changes. The second one stays in the infinitive, whoever it is about.</p>
<h3>How strong is it?</h3>
<table>
<tr><th>strong</th><th>softer</th><th>softest</th></tr>
<tr><td><b class="say">Tienes que ir al médico.</b><br>You have to see a doctor.</td><td><b class="say">Debes ir al médico.</b><br>You must, you ought to.</td><td><b class="say">Deberías ir al médico.</b><br>You should see a doctor.</td></tr>
</table>
<div class="callout pl">🇵🇱 <b class="say">Hay que</b> is exactly <i>trzeba</i>: one form, no person. And in the negative be careful: <b class="say">no tienes que venir</b> is <i>nie musisz</i>, while <b class="say">no debes venir</b> is <i>nie powinnaś, nie wolno</i>.</div>
<div class="callout tip">⚠️ Don't forget the <b class="say">que</b>: <s>tengo trabajar</s> → <b class="say">tengo que trabajar</b>. And <b class="say">deber, poder</b> have nothing in between: <s>debo de ir</s> → <b class="say">debo ir</b>.</div>
<div class="callout tip">💡 <b class="say">Soler</b> has no twin in English or Polish. It's a verb that means "usually": <b class="say">suelo, sueles, suele, solemos, soléis, suelen</b>. Once you know it, you'll hear it everywhere.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> To a friend, use the "he" form of the present: <b class="say">habla, come</b>. To <b class="say">usted</b>, swap the vowel: <b class="say">hable, coma</b>. Pronouns are glued to the end: <b class="say">dime</b>.</div>
<table>
<tr><th></th><th>tú</th><th>usted</th><th>ustedes</th></tr>
<tr><td>hablar, speak</td><td><b class="say quiet">¡habla!</b></td><td><b class="say quiet">¡hable!</b></td><td><b class="say quiet">¡hablen!</b></td></tr>
<tr><td>comer, eat</td><td><b class="say quiet">¡come!</b></td><td><b class="say quiet">¡coma!</b></td><td><b class="say quiet">¡coman!</b></td></tr>
<tr><td>escribir, write</td><td><b class="say quiet">¡escribe!</b></td><td><b class="say quiet">¡escriba!</b></td><td><b class="say quiet">¡escriban!</b></td></tr>
<tr><td>cerrar, close</td><td><b class="say quiet">¡cierra!</b></td><td><b class="say quiet">¡cierre!</b></td><td><b class="say quiet">¡cierren!</b></td></tr>
</table>
<p>The polite form starts from "I": <b class="say">tengo</b> → <b class="say">tenga</b>, <b class="say">vengo</b> → <b class="say">venga</b>, <b class="say">hago</b> → <b class="say">haga</b>. For <b class="say">vosotros</b>, change the final -r to <b>-d</b>: <b class="say">hablad, comed, venid</b>.</p>
<div class="callout pl">🇵🇱 <b class="say">Habla</b> is <i>mów</i>, <b class="say">hable</b> is <i>niech pani mówi, proszę mówić</i>. The politeness is already inside the form.</div>
<h3>Eight short ones for tú</h3>
<table>
<tr><td><b class="say">ven</b> (venir) come</td><td><b class="say">ten</b> (tener) have, here you are</td></tr>
<tr><td><b class="say">pon</b> (poner) put</td><td><b class="say">sal</b> (salir) go out</td></tr>
<tr><td><b class="say">haz</b> (hacer) do</td><td><b class="say">di</b> (decir) say</td></tr>
<tr><td><b class="say">ve</b> (ir) go</td><td><b class="say">sé</b> (ser) be</td></tr>
</table>
<p>For <b class="say">usted</b> learn five: <b class="say">vaya</b> (ir), <b class="say">sea</b> (ser), <b class="say">dé</b> (dar), <b class="say">esté</b> (estar), <b class="say">sepa</b> (saber).</p>
<h3>Pronouns on the end</h3>
<ul>
<li><b class="say">Dime la verdad.</b> — <i>Tell me the truth.</i></li>
<li><b class="say">Ayúdame.</b> — <i>Help me.</i> · <b class="say">Siéntate.</b> — <i>Sit down.</i></li>
<li><b class="say">Siéntese, por favor.</b> — <i>Please sit down.</i> (usted)</li>
</ul>
<p>The accent appears because the word got longer and the stress must stay where it was: <i>a-YU-da</i> → <i>a-YÚ-da-me</i>.</p>
<div class="callout tip">⚠️ In front is wrong here: <s>me ayuda</s> means "he helps me". And all this is only for "do it!". "Don't!" has its own forms and its own lesson.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> "To whom?" is <b class="say">me, te, le, nos, os, les</b>. Only the third person is new: <b class="say">le</b> is <i>mu, jej, panu, pani</i>. And before a <b>person</b> as object Spanish puts an extra <b class="say">a</b>.</div>
<table>
<tr><th></th><th>whom? what?</th><th>to whom?</th></tr>
<tr><td>me</td><td><b class="say quiet">me</b></td><td><b class="say quiet">me</b></td></tr>
<tr><td>you</td><td><b class="say quiet">te</b></td><td><b class="say quiet">te</b></td></tr>
<tr><td>him, her, usted</td><td><b class="say quiet">lo, la</b></td><td><b class="say quiet">le</b></td></tr>
<tr><td>us</td><td><b class="say quiet">nos</b></td><td><b class="say quiet">nos</b></td></tr>
<tr><td>you all</td><td><b class="say quiet">os</b></td><td><b class="say quiet">os</b></td></tr>
<tr><td>them, ustedes</td><td><b class="say quiet">los, las</b></td><td><b class="say quiet">les</b></td></tr>
</table>
<ul>
<li><b class="say">Le doy un regalo.</b> — <i>Daję mu (jej) prezent.</i></li>
<li><b class="say">¿Me pasas el pan?</b> — <i>Podasz mi chleb?</i></li>
</ul>
<div class="callout pl">🇵🇱 It's the celownik, <i>komu?</i>. <i>Widzę <b>ją</b></i> is <b class="say">la veo</b>, <i>mówię <b>jej</b></i> is <b class="say">le digo</b>. Your question <i>kogo?</i> or <i>komu?</i> nearly always gives the right one.</div>
<h3>Said twice, and that's correct</h3>
<p>When you name the person, Spanish still keeps <b class="say">le</b> or <b class="say">les</b>: <b class="say">Le doy el libro a Ana.</b> — <i>Daję Anie książkę.</i> <b class="say">Les escribo a mis padres.</b> — <i>Piszę do rodziców.</i> It sounds doubled, but leaving <b class="say">le</b> out sounds foreign.</p>
<h3>The personal a</h3>
<table>
<tr><th>a person: with a</th><th>a thing: without</th></tr>
<tr><td><b class="say">Veo a Marta.</b><br>I see Marta.</td><td><b class="say">Veo la casa.</b><br>I see the house.</td></tr>
<tr><td><b class="say">Busco a mi hermano.</b><br>I'm looking for my brother.</td><td><b class="say">Busco un piso.</b><br>I'm looking for a flat.</td></tr>
<tr><td><b class="say">Quiero a mi familia.</b><br>I love my family.</td><td><b class="say">Quiero un café.</b><br>I want a coffee.</td></tr>
</table>
<p>This <b class="say">a</b> has no translation. Because there are no cases, it shows who is the object: <b class="say">Ana ve <u>a</u> Pablo</b> — <i>Ana widzi Pabl<b>a</b></i>.</p>
<div class="callout tip">⚠️ With <b class="say">tener</b> it isn't used: <b class="say">Tengo dos hermanos.</b> And <b>a + el</b> melts as always: <b class="say">Veo <u>al</u> profesor.</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b class="say">Que</b> is "who, which, that" for people and things alike, and it never changes: <b class="say">el chico que vive aquí</b>, <b class="say">el libro que leo</b>.</div>
<h3>One sentence out of two</h3>
<p><i>I have a friend. The friend lives in Lima.</i> → <b class="say">Tengo un amigo que vive en Lima.</b> — <i>I have a friend who lives in Lima.</i></p>
<div class="callout pl">🇵🇱 <i>Który, która, którego, którą…</i> are all <b class="say">que</b>. There are no cases to worry about: <i>książka, <b>którą</b> czytam</i> is <b class="say">el libro <u>que</u> leo</b>.</div>
<h3>Three relatives of que</h3>
<table>
<tr><td><b class="say quiet">donde</b></td><td>where, w którym</td><td><b class="say">La ciudad donde nací.</b> — <i>the town where I was born</i></td></tr>
<tr><td><b class="say quiet">quien</b></td><td>who, after a preposition</td><td><b class="say">La chica con quien hablé.</b> — <i>the girl I talked to</i></td></tr>
<tr><td><b class="say quiet">lo que</b></td><td>what, to, co</td><td><b class="say">No entiendo lo que dices.</b> — <i>I don't understand what you're saying.</i></td></tr>
</table>
<h3>Que or lo que?</h3>
<table>
<tr><th>there is a noun in front: que</th><th>no noun: lo que</th></tr>
<tr><td><b class="say">el libro que quiero</b><br>the book I want</td><td><b class="say">lo que quiero</b><br>what I want</td></tr>
<tr><td><b class="say">Es la película que me gusta.</b><br>It's the film I like.</td><td><b class="say">Eso es lo que me gusta.</b><br>That's what I like.</td></tr>
</table>
<div class="callout pl">🇵🇱 <b class="say">Lo que</b> is <i>to, co</i>. Polish can drop <i>to</i> (<i>nie wiem, co mówisz</i>), Spanish can't drop <b class="say">lo</b>.</div>
<div class="callout en">🇬🇧 English likes to leave the word out, "the book I read". Spanish never does: <s>el libro leo</s> → <b class="say">el libro <u>que</u> leo</b>.</div>
<div class="callout tip">💡 <b class="say">Lo que</b> is a good way to stress something: <b class="say">Lo que necesito es dormir.</b> — <i>What I need is sleep.</i></div>`,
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
<div class="callout tip">📌 <b>In short:</b> Take the <b>whole</b> infinitive and add <b>-é, -ás, -á, -emos, -éis, -án</b>. The endings are the same for all verbs: <b class="say">hablaré</b> — I'll speak.</div>
<table>
<tr><th></th><th>hablar</th><th>comer</th><th>vivir</th></tr>
<tr><td>yo</td><td><b class="say quiet">hablaré</b></td><td><b class="say quiet">comeré</b></td><td><b class="say quiet">viviré</b></td></tr>
<tr><td>tú</td><td><b class="say quiet">hablarás</b></td><td><b class="say quiet">comerás</b></td><td><b class="say quiet">vivirás</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say quiet">hablará</b></td><td><b class="say quiet">comerá</b></td><td><b class="say quiet">vivirá</b></td></tr>
<tr><td>nosotros</td><td><b class="say quiet">hablaremos</b></td><td><b class="say quiet">comeremos</b></td><td><b class="say quiet">viviremos</b></td></tr>
<tr><td>vosotros</td><td><b class="say quiet">hablaréis</b></td><td><b class="say quiet">comeréis</b></td><td><b class="say quiet">viviréis</b></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say quiet">hablarán</b></td><td><b class="say quiet">comerán</b></td><td><b class="say quiet">vivirán</b></td></tr>
</table>
<h3>Ten with a shorter beginning</h3>
<table>
<tr><td><b class="say">tendré</b> (tener)</td><td><b class="say">vendré</b> (venir)</td></tr>
<tr><td><b class="say">pondré</b> (poner)</td><td><b class="say">saldré</b> (salir)</td></tr>
<tr><td><b class="say">podré</b> (poder)</td><td><b class="say">sabré</b> (saber)</td></tr>
<tr><td><b class="say">querré</b> (querer)</td><td><b class="say">haré</b> (hacer)</td></tr>
<tr><td><b class="say">diré</b> (decir)</td><td><b class="say">habrá</b> (hay)</td></tr>
</table>
<p>The endings stay regular: <b class="say">tendré, tendrás, tendrá</b>.</p>
<h3>Voy a llamar or llamaré?</h3>
<table>
<tr><th>plan, already decided</th><th>promise, forecast, guess</th></tr>
<tr><td><b class="say">Voy a llamar a Ana.</b><br>I'm going to call Ana.</td><td><b class="say">Te llamaré.</b><br>I'll call you, I promise.</td></tr>
<tr><td><b class="say">Vamos a cenar fuera.</b><br>We're going to eat out.</td><td><b class="say">Mañana lloverá.</b><br>It will rain tomorrow.</td></tr>
</table>
<p>In conversation <b class="say">ir a</b> is more common, and it's rarely wrong.</p>
<div class="callout pl">🇵🇱 Polish has <i>będę dzwonić</i> and <i>zadzwonię</i>. The Spanish future covers both, <b class="say">llamaré</b>.</div>
<h3>Guessing about now</h3>
<p>The same form can mean <i>pewnie</i>: <b class="say">¿Dónde está Ana? — Estará en casa.</b> — <i>Gdzie jest Ana? — Pewnie jest w domu.</i> Polish knows it too: <i>będzie już z ósma</i>.</p>
<div class="callout tip">⚠️ After <b class="say">si</b> (if) and <b class="say">cuando</b> (when) there is no future: <b class="say">si vienes, cuando vengas</b>. Those have their own lessons.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Still going on? <b>Present</b> + <b class="say">desde hace</b>: <b class="say">Vivo aquí desde hace dos años.</b> Over? <b>Past</b> + <b class="say">durante</b>. "Ago" is <b class="say">hace</b>.</div>
<table>
<tr><td><b class="say quiet">hace</b></td><td>temu</td><td><b class="say">Llegué hace tres días.</b> — <i>I arrived three days ago.</i></td></tr>
<tr><td><b class="say quiet">desde hace</b></td><td>od (how long)</td><td><b class="say">Vivo aquí desde hace dos años.</b> — <i>I've lived here for two years.</i></td></tr>
<tr><td><b class="say quiet">desde</b></td><td>od (since when)</td><td><b class="say">Trabajo aquí desde enero.</b> — <i>I've worked here since January.</i></td></tr>
<tr><td><b class="say quiet">durante</b></td><td>przez</td><td><b class="say">Viví en Londres durante dos años.</b> — <i>I lived in London for two years.</i></td></tr>
</table>
<h3>Does it still go on?</h3>
<table>
<tr><th>yes: present</th><th>no: past</th></tr>
<tr><td><b class="say">Estudio español desde hace un año.</b><br>I've been learning Spanish for a year.</td><td><b class="say">Estudié español durante un año.</b><br>I learnt Spanish for a year.</td></tr>
</table>
<div class="callout pl">🇵🇱 Follow your Polish: <i>mieszk<b>am</b> tu <b>od</b> dwóch lat</i>, present tense in both languages. English has "I have lived", and that leads to a mistake: <s>he vivido aquí desde hace dos años</s>.</div>
<h3>Desde or desde hace?</h3>
<p><b class="say">Desde</b> + a point on the calendar: <b class="say">desde enero, desde 2020, desde ayer</b>. <b class="say">Desde hace</b> + a length of time: <b class="say">desde hace dos años</b>. Polish uses <i>od</i> for both, so look at what follows: a date or an amount?</p>
<h3>The Spanish favourite: llevar</h3>
<p><b class="say">Llevar</b> + time + <b>-ndo</b> says the same as <b class="say">desde hace</b>, and people prefer it:</p>
<ul>
<li><b class="say">Llevo un año estudiando español.</b> — <i>I've been learning Spanish for a year.</i></li>
<li><b class="say">¿Cuánto tiempo llevas en España?</b> — <i>How long have you been in Spain?</i></li>
</ul>
<p>Literally "I carry a year studying". Conjugate <b class="say">llevar</b>, keep the -ndo form.</p>
<div class="callout tip">💡 <b class="say">Hace</b> stands <b>before</b> the time, unlike English "ago" and Polish <i>temu</i>: <b class="say">hace tres días</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> It is your <i>-bym, -byś, -by</i>: <b class="say">hablaría</b> — mówiłabym. Whole infinitive + <b>-ía</b>, the same endings for every verb.</div>
<table>
<tr><th></th><th>hablar</th><th>tener</th><th>hacer</th></tr>
<tr><td>yo</td><td><b class="say quiet">hablaría</b></td><td><b class="say quiet">tendría</b></td><td><b class="say quiet">haría</b></td></tr>
<tr><td>tú</td><td><b class="say quiet">hablarías</b></td><td><b class="say quiet">tendrías</b></td><td><b class="say quiet">harías</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say quiet">hablaría</b></td><td><b class="say quiet">tendría</b></td><td><b class="say quiet">haría</b></td></tr>
<tr><td>nosotros</td><td><b class="say quiet">hablaríamos</b></td><td><b class="say quiet">tendríamos</b></td><td><b class="say quiet">haríamos</b></td></tr>
<tr><td>vosotros</td><td><b class="say quiet">hablaríais</b></td><td><b class="say quiet">tendríais</b></td><td><b class="say quiet">haríais</b></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say quiet">hablarían</b></td><td><b class="say quiet">tendrían</b></td><td><b class="say quiet">harían</b></td></tr>
</table>
<p>If you know the future, you know the irregular beginnings: <b class="say">podré</b> → <b class="say">podría</b>, <b class="say">diré</b> → <b class="say">diría</b>, <b class="say">saldré</b> → <b class="say">saldría</b>, <b class="say">vendré</b> → <b class="say">vendría</b>, <b class="say">habrá</b> → <b class="say">habría</b>.</p>
<h3>How much softer it sounds</h3>
<table>
<tr><th>direct</th><th>polite</th></tr>
<tr><td><b class="say">Quiero un café.</b><br>I want a coffee.</td><td><b class="say">Me gustaría un café.</b><br>I'd like a coffee.</td></tr>
<tr><td><b class="say">¿Puedes ayudarme?</b><br>Can you help me?</td><td><b class="say">¿Podrías ayudarme?</b><br>Could you help me?</td></tr>
<tr><td><b class="say">Debes descansar.</b><br>You must rest.</td><td><b class="say">Deberías descansar.</b><br>You should rest.</td></tr>
</table>
<h3>Imagining</h3>
<ul>
<li><b class="say">Con más dinero, viviría en la playa.</b> — <i>With more money I'd live by the beach.</i></li>
<li><b class="say">Yo que tú, iría.</b> — <i>If I were you, I'd go.</i> (<i>na twoim miejscu</i>)</li>
</ul>
<div class="callout pl">🇵🇱 Look for <i>by</i> in your Polish sentence: <i>chciała<b>by</b>m, mogła<b>by</b>ś, zrobili<b>by</b>śmy</i>. If it's there, you need this form. One exception comes after <i>gdy<b>by</b></i>: there Spanish uses another form, which has its own lesson.</div>
<div class="callout tip">⚠️ Don't mix up <b class="say">comía</b> (I was eating) and <b class="say">comería</b> (I would eat). The conditional keeps the whole infinitive, so listen for the <b>r</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> The <b>subjunctive</b> is a separate set of forms for wishes, doubts and things that aren't facts (yet). To build it, swap the vowels: <b>-ar gets e</b>, <b>-er / -ir get a</b>.</div>
<table>
<tr><th>fact</th><th>not a fact</th></tr>
<tr><td><b class="say">Vienes mañana.</b><br>You're coming tomorrow.</td><td><b class="say">Quiero que vengas mañana.</b><br>I want you to come tomorrow.</td></tr>
</table>
<p>You'll learn when to use it in the next lessons. Here are the forms.</p>
<table>
<tr><th></th><th>hablar (hablo)</th><th>comer (como)</th><th>tener (tengo)</th></tr>
<tr><td>yo</td><td><b class="say quiet">hable</b></td><td><b class="say quiet">coma</b></td><td><b class="say quiet">tenga</b></td></tr>
<tr><td>tú</td><td><b class="say quiet">hables</b></td><td><b class="say quiet">comas</b></td><td><b class="say quiet">tengas</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say quiet">hable</b></td><td><b class="say quiet">coma</b></td><td><b class="say quiet">tenga</b></td></tr>
<tr><td>nosotros</td><td><b class="say quiet">hablemos</b></td><td><b class="say quiet">comamos</b></td><td><b class="say quiet">tengamos</b></td></tr>
<tr><td>vosotros</td><td><b class="say quiet">habléis</b></td><td><b class="say quiet">comáis</b></td><td><b class="say quiet">tengáis</b></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say quiet">hablen</b></td><td><b class="say quiet">coman</b></td><td><b class="say quiet">tengan</b></td></tr>
</table>
<h3>The recipe</h3>
<p>Always start from "I" in the present, drop <b>-o</b> and add the swapped vowel. That way the irregular verbs take care of themselves:</p>
<table>
<tr><td><b class="say">hago</b> → <b class="say">haga</b></td><td><b class="say">digo</b> → <b class="say">diga</b></td></tr>
<tr><td><b class="say">vengo</b> → <b class="say">venga</b></td><td><b class="say">salgo</b> → <b class="say">salga</b></td></tr>
<tr><td><b class="say">conozco</b> → <b class="say">conozca</b></td><td><b class="say">pido</b> → <b class="say">pida</b></td></tr>
</table>
<p>Boot verbs keep their boot: <b class="say">quiera, quieras, quiera, queramos, queráis, quieran</b>.</p>
<h3>Six to learn by heart</h3>
<p><b class="say">sea</b> (ser) · <b class="say">vaya</b> (ir) · <b class="say">esté</b> (estar) · <b class="say">dé</b> (dar) · <b class="say">sepa</b> (saber) · <b class="say">haya</b> (haber)</p>
<p>The endings are the usual ones: <b class="say">vaya, vayas, vaya, vayamos, vayáis, vayan</b> · <b class="say">sea, seas, sea, seamos, seáis, sean</b>.</p>
<div class="callout tip">💡 You know many of these already. They are the polite commands: <b class="say">hable, venga, tenga, siéntese</b>.</div>
<div class="callout pl">🇵🇱 Polish has no such form, but it has the idea: after <i>żeby</i> the verb changes its shape too, <i>chcę, żebyś <b>przyszła</b></i>. The next lesson starts right there.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> I want, and <b>someone else</b> does it: <b class="say">que</b> + subjunctive. I want and <b>I</b> do it: infinitive. <b class="say">Quiero que vengas</b>, but <b class="say">quiero ir</b>.</div>
<table>
<tr><th>one person: infinitive</th><th>two people: que + subjunctive</th></tr>
<tr><td><b class="say">Quiero ir al cine.</b><br>I want to go to the cinema.</td><td><b class="say">Quiero que vayas al cine.</b><br>I want you to go to the cinema.</td></tr>
<tr><td><b class="say">Espero llegar pronto.</b><br>I hope to arrive soon.</td><td><b class="say">Espero que llegues pronto.</b><br>I hope you'll arrive soon.</td></tr>
<tr><td><b class="say">Me alegra estar aquí.</b><br>I'm glad to be here.</td><td><b class="say">Me alegra que estés aquí.</b><br>I'm glad you're here.</td></tr>
</table>
<h3>Which words set it off</h3>
<ul>
<li><b>wanting, asking</b>: <b class="say">quiero que, prefiero que, te pido que</b>: <b class="say">Te pido que me ayudes.</b> — <i>I'm asking you to help me.</i></li>
<li><b>hoping</b>: <b class="say">espero que, ojalá</b>: <b class="say">¡Ojalá haga buen tiempo!</b> — <i>I hope the weather will be nice!</i></li>
<li><b>feeling</b>: <b class="say">me alegra que, siento que, me gusta que</b>: <b class="say">Siento que estés enferma.</b> — <i>I'm sorry you're ill.</i></li>
<li><b>judging</b>: <b class="say">es importante que, es mejor que</b>: <b class="say">Es importante que descanses.</b> — <i>It's important that you rest.</i></li>
</ul>
<div class="callout pl">🇵🇱 The best signal is <i>żeby</i>: <i>chcę, <b>żebyś</b> przyszła</i> → <b class="say">quiero que vengas</b>. One group hides it: after feelings and hopes Polish says <i>że</i> (<i>cieszę się, <b>że</b> jesteś</i>), and Spanish still wants the subjunctive.</div>
<div class="callout en">🇬🇧 English builds it differently, "I want <b>you to come</b>". Don't copy that: <s>quiero te venir</s> → <b class="say">quiero que vengas</b>.</div>
<h3>Good wishes</h3>
<p>A wish can start straight with <b class="say">que</b>:</p>
<table>
<tr><td><b class="say">¡Que te mejores!</b></td><td>Get well soon!</td></tr>
<tr><td><b class="say">¡Que lo pases bien!</b></td><td>Have fun!</td></tr>
<tr><td><b class="say">¡Que aproveche!</b></td><td>Enjoy your meal!</td></tr>
<tr><td><b class="say">¡Que descanses!</b></td><td>Sleep well!</td></tr>
</table>`,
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
<div class="callout tip">📌 <b>In short:</b> You say it's <b>true</b> → normal form. You doubt it or deny it → subjunctive. <b class="say">Creo que <u>tiene</u> razón</b>, but <b class="say">no creo que <u>tenga</u> razón</b>.</div>
<table>
<tr><th>I say it's so: indicative</th><th>I doubt it: subjunctive</th></tr>
<tr><td><b class="say">Creo que es verdad.</b><br>I think it's true.</td><td><b class="say">No creo que sea verdad.</b><br>I don't think it's true.</td></tr>
<tr><td><b class="say">Estoy segura de que viene.</b><br>I'm sure he's coming.</td><td><b class="say">Dudo que venga.</b><br>I doubt he's coming.</td></tr>
<tr><td><b class="say">Es verdad que llueve.</b><br>It's true that it's raining.</td><td><b class="say">Es posible que llueva.</b><br>It may rain.</td></tr>
</table>
<p>Notice that <b class="say">creo que</b> counts as "I say it's so", even though it is only an opinion. The word that turns it round is <b class="say">no</b>.</p>
<div class="callout pl">🇵🇱 Polish does the same thing in the same place: <i>myślę, <b>że</b> ma rację</i>, but <i>nie sądzę, <b>żeby</b> miał rację</i>. Where <i>że</i> becomes <i>żeby</i>, the indicative becomes the subjunctive.</div>
<h3>Maybe</h3>
<table>
<tr><td><b class="say">es posible que, es probable que</b></td><td>subjunctive</td><td><b class="say">Es probable que venga.</b> — <i>He'll probably come.</i></td></tr>
<tr><td><b class="say quiet">puede que</b></td><td>subjunctive</td><td><b class="say">Puede que haya un problema.</b> — <i>There may be a problem.</i></td></tr>
<tr><td><b class="say quiet">quizás, tal vez</b></td><td>usually subjunctive</td><td><b class="say">Quizás venga mañana.</b> — <i>Maybe he'll come tomorrow.</i></td></tr>
<tr><td><b class="say quiet">a lo mejor</b></td><td>always indicative</td><td><b class="say">A lo mejor viene mañana.</b> — <i>Maybe he'll come tomorrow.</i></td></tr>
</table>
<div class="callout tip">💡 <b class="say">A lo mejor</b> is the easy way to say "maybe". It never needs the subjunctive.</div>
<div class="callout tip">⚠️ Knowing and seeing are facts: <b class="say">sé que, veo que, está claro que</b> always take the normal form.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> "Don't!" always uses the <b>subjunctive</b>, and the pronoun moves back in front: <b class="say">Habla</b> → <b class="say">No hables</b>. <b class="say">Dímelo</b> → <b class="say">No me lo digas</b>.</div>
<table>
<tr><th></th><th>do it!</th><th>don't!</th></tr>
<tr><td>tú</td><td><b class="say quiet">¡Habla!</b></td><td><b class="say quiet">¡No hables!</b></td></tr>
<tr><td>tú</td><td><b class="say quiet">¡Come!</b></td><td><b class="say quiet">¡No comas!</b></td></tr>
<tr><td>tú</td><td><b class="say quiet">¡Ven!</b></td><td><b class="say quiet">¡No vengas!</b></td></tr>
<tr><td>tú</td><td><b class="say quiet">¡Ve!</b></td><td><b class="say quiet">¡No vayas!</b></td></tr>
<tr><td>usted</td><td><b class="say quiet">¡Coma!</b></td><td><b class="say quiet">¡No coma!</b></td></tr>
<tr><td>vosotros</td><td><b class="say quiet">¡Hablad!</b></td><td><b class="say quiet">¡No habléis!</b></td></tr>
<tr><td>vosotros</td><td><b class="say quiet">¡Comed!</b></td><td><b class="say quiet">¡No comáis!</b></td></tr>
</table>
<p>With <b class="say">usted</b> nothing changes, you only add <b class="say">no</b>. The work is in <b class="say">tú</b> and <b class="say">vosotros</b>. The eight short commands (<b class="say">ven, haz, di…</b>) disappear completely.</p>
<div class="callout pl">🇵🇱 Polish changes the verb too, only in another way. It switches <b>aspect</b>: <i>zamknij</i>, but <i>nie <b>zamykaj</b></i>. Spanish switches to the subjunctive: <b class="say">cierra</b>, <b class="say">no cierres</b>.</div>
<h3>Where the pronoun goes</h3>
<table>
<tr><th>do it: on the end</th><th>don't: in front</th></tr>
<tr><td><b class="say">Siéntate.</b><br>Sit down.</td><td><b class="say">No te sientes.</b><br>Don't sit down.</td></tr>
<tr><td><b class="say">Dímelo.</b><br>Tell me.</td><td><b class="say">No me lo digas.</b><br>Don't tell me.</td></tr>
<tr><td><b class="say">Ayúdalo.</b><br>Help him.</td><td><b class="say">No lo ayudes.</b><br>Don't help him.</td></tr>
</table>
<h3>You'll hear these every day</h3>
<ul>
<li><b class="say">No te preocupes.</b> — <i>Nie martw się.</i></li>
<li><b class="say">No te vayas.</b> — <i>Nie odchodź.</i></li>
<li><b class="say">No me digas.</b> — <i>Co ty powiesz!</i> (really?)</li>
<li><b class="say">No pasa nada.</b> — <i>Nic się nie stało.</i> (not a command, but it belongs here)</li>
</ul>
<div class="callout tip">⚠️ <s>No habla</s> is "he doesn't speak", not "don't speak". One letter: <b class="say">no hables</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> <b>Jeśli</b> (real): <b class="say">si</b> + present. <b>Gdyby</b> (imagined): <b class="say">si</b> + <b class="say">tuviera</b>, then the conditional. After <b class="say">si</b> there is never a future or a conditional.</div>
<table>
<tr><th>real: jeśli</th><th>imagined: gdyby</th></tr>
<tr><td><b class="say">Si tengo tiempo, voy.</b><br>If I have time, I'll go.</td><td><b class="say">Si tuviera tiempo, iría.</b><br>If I had time, I'd go. (but I don't)</td></tr>
<tr><td><b class="say">Si hace sol, iremos a la playa.</b><br>If it's sunny, we'll go to the beach.</td><td><b class="say">Si hiciera sol, iríamos a la playa.</b><br>If it were sunny, we'd go to the beach.</td></tr>
</table>
<p>In the real type, the second half can be anything: <b class="say">me quedo, me quedaré, ¡llámame!</b></p>
<h3>The form after "gdyby"</h3>
<p>It's called the <b>imperfect subjunctive</b>. Take "they" from the indefinido, drop <b>-ron</b>, add <b>-ra</b>:</p>
<table>
<tr><th></th><th>tener (tuvieron)</th><th>ser, ir (fueron)</th><th>hablar (hablaron)</th></tr>
<tr><td>yo</td><td><b class="say quiet">tuviera</b></td><td><b class="say quiet">fuera</b></td><td><b class="say quiet">hablara</b></td></tr>
<tr><td>tú</td><td><b class="say quiet">tuvieras</b></td><td><b class="say quiet">fueras</b></td><td><b class="say quiet">hablaras</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say quiet">tuviera</b></td><td><b class="say quiet">fuera</b></td><td><b class="say quiet">hablara</b></td></tr>
<tr><td>nosotros</td><td><b class="say quiet">tuviéramos</b></td><td><b class="say quiet">fuéramos</b></td><td><b class="say quiet">habláramos</b></td></tr>
<tr><td>vosotros</td><td><b class="say quiet">tuvierais</b></td><td><b class="say quiet">fuerais</b></td><td><b class="say quiet">hablarais</b></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say quiet">tuvieran</b></td><td><b class="say quiet">fueran</b></td><td><b class="say quiet">hablaran</b></td></tr>
</table>
<div class="callout pl">🇵🇱 <i>Gdy<b>bym</b> miała pieniądze, podróżowała<b>bym</b></i>: Polish has <i>by</i> twice. In Spanish the halves have two <b>different</b> forms. <i>Gdybym miała</i> → <b class="say">si tuviera</b>. <i>Podróżowałabym</i> → <b class="say">viajaría</b>.</div>
<div class="callout tip">⚠️ The most common mistake: <s>si tendría tiempo</s>, because Polish puts <i>by</i> there. After <b class="say">si</b> it's always <b class="say">tuviera</b>.</div>
<div class="callout tip">💡 Ready to use: <b class="say">Si yo fuera tú…</b> or <b class="say">Yo que tú…</b> — <i>na twoim miejscu…</i> <b class="say">Si pudiera…</b> — <i>gdybym mogła…</i></div>`,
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
<div class="callout tip">📌 <b>In short:</b> The "past before the past": <b class="say">había</b> + participle. One thing had happened <b>before</b> another: <b class="say">Cuando llegué, el tren ya había salido.</b></div>
<table>
<tr><th>first</th><th>then</th></tr>
<tr><td>the film started</td><td>I got to the cinema</td></tr>
</table>
<p><b class="say">Cuando llegué al cine, la película ya había empezado.</b> — <i>When I got to the cinema, the film had already started.</i> With <b class="say">empezó</b>, it would start just as you came in.</p>
<h3>How to build it</h3>
<table>
<tr><th></th><th>haber</th><th>+ participle</th></tr>
<tr><td>yo</td><td><b class="say quiet">había</b></td><td><b class="say quiet">había comido</b></td></tr>
<tr><td>tú</td><td><b class="say quiet">habías</b></td><td><b class="say quiet">habías salido</b></td></tr>
<tr><td>él / ella / usted</td><td><b class="say quiet">había</b></td><td><b class="say quiet">había llegado</b></td></tr>
<tr><td>nosotros</td><td><b class="say quiet">habíamos</b></td><td><b class="say quiet">habíamos cenado</b></td></tr>
<tr><td>vosotros</td><td><b class="say quiet">habíais</b></td><td><b class="say quiet">habíais visto</b></td></tr>
<tr><td>ellos / ustedes</td><td><b class="say quiet">habían</b></td><td><b class="say quiet">habían vuelto</b></td></tr>
</table>
<p>It is <b class="say">he comido</b> with the first word moved back in time: <b class="say">he</b> → <b class="say">había</b>. The participles are the same, irregular ones included: <b class="say">hecho, visto, dicho, vuelto</b>.</p>
<ul>
<li><b class="say">Nunca había visto el mar.</b> — <i>I had never seen the sea (until then).</i></li>
<li><b class="say">No sabía que te habías casado.</b> — <i>I didn't know you had got married.</i></li>
<li><b class="say">Ana no vino porque había perdido el tren.</b> — <i>Ana didn't come because she had missed the train.</i></li>
</ul>
<div class="callout pl">🇵🇱 Polish lost this tense long ago (<i>był zrobił</i> sounds like an old book) and uses <i>już</i> or <i>wcześniej</i> instead: <i>film <b>już się</b> zaczął</i>. In Spanish <b class="say">ya</b> is not enough, the verb has to show it too.</div>
<div class="callout tip">💡 <b class="say">Ya</b> (already), <b class="say">todavía no</b> (not yet) and <b class="say">nunca</b> (never) stand before <b class="say">había</b>, not between the two words: <b class="say">ya había salido</b>.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> Two pronouns: first <b>to whom</b>, then <b>what</b>, both before the verb: <b class="say">me lo das</b> — you give it to me. And <b class="say">le</b> before <b class="say">lo</b> turns into <b class="say">se</b>: <b class="say">se lo doy</b>.</div>
<table>
<tr><td><b class="say">¿Me das el libro?</b><br>Will you give me the book?</td><td><b class="say">Me lo das.</b><br>You give it to me.</td></tr>
<tr><td><b class="say">Te envío la carta.</b><br>I'm sending you the letter.</td><td><b class="say">Te la envío.</b><br>I'm sending it to you.</td></tr>
<tr><td><b class="say">Le doy el libro a Ana.</b><br>I'm giving Ana the book.</td><td><b class="say">Se lo doy.</b><br>I'm giving it to her.</td></tr>
</table>
<table>
<tr><th>to whom?</th><th>+ el libro</th><th>+ la carta</th><th>+ los libros</th><th>+ las cartas</th></tr>
<tr><td>me</td><td><b class="say quiet">me lo</b></td><td><b class="say quiet">me la</b></td><td><b class="say quiet">me los</b></td><td><b class="say quiet">me las</b></td></tr>
<tr><td>you</td><td><b class="say quiet">te lo</b></td><td><b class="say quiet">te la</b></td><td><b class="say quiet">te los</b></td><td><b class="say quiet">te las</b></td></tr>
<tr><td>him, her, them, usted</td><td><b class="say quiet">se lo</b></td><td><b class="say quiet">se la</b></td><td><b class="say quiet">se los</b></td><td><b class="say quiet">se las</b></td></tr>
<tr><td>us</td><td><b class="say quiet">nos lo</b></td><td><b class="say quiet">nos la</b></td><td><b class="say quiet">nos los</b></td><td><b class="say quiet">nos las</b></td></tr>
<tr><td>you all</td><td><b class="say quiet">os lo</b></td><td><b class="say quiet">os la</b></td><td><b class="say quiet">os los</b></td><td><b class="say quiet">os las</b></td></tr>
</table>
<h3>Why se?</h3>
<p>"Le lo" is hard to say, so Spanish replaced <b class="say">le</b> and <b class="say">les</b> with <b class="say">se</b>. It isn't the <b class="say">se</b> of <b class="say">se levanta</b>, it only looks like it. If it isn't clear who is meant, add it at the end: <b class="say">Se lo doy a ella.</b> — <i>I'm giving it to <b>her</b>.</i></p>
<div class="callout pl">🇵🇱 The order is the one you use anyway: <i>daj <b>mi to</b></i>, <i>powiem <b>ci to</b></i> → <b class="say">me lo, te lo</b>. Only you may turn it round in Polish, and Spanish never does.</div>
<h3>On the end</h3>
<p>With an infinitive, <b>-ndo</b> or a positive command both go on the end, in one word: <b class="say">Dámelo.</b> — <i>Give it to me.</i> <b class="say">Voy a decírtelo.</b> — <i>I'm going to tell you.</i> The accent marks where the stress was before.</p>
<div class="callout tip">⚠️ <s>Le lo doy</s> doesn't exist. And don't split the pair: <b class="say">Quiero decírtelo</b> or <b class="say">Te lo quiero decir</b>, never one on each side.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> When it doesn't matter <b>who</b> does it, use <b class="say">se</b> + verb: <b class="say">Aquí se habla español.</b> It is Polish <i>się</i>: <i>tu mówi się po hiszpańsku</i>.</div>
<ul>
<li><b class="say">¿Cómo se dice «kot» en español?</b> — <i>How do you say "kot" in Spanish?</i></li>
<li><b class="say">En España se cena tarde.</b> — <i>In Spain people have dinner late.</i></li>
<li><b class="say">Aquí no se puede fumar.</b> — <i>You can't smoke here.</i></li>
</ul>
<div class="callout pl">🇵🇱 You can translate word for word: <i>jak <b>się mówi</b>, tu <b>się</b> dobrze <b>je</b>, sprzedaje <b>się</b> mieszkanie</i>. English needs "you, people, one" or "is spoken". You don't.</div>
<h3>One thing or several?</h3>
<p>The verb agrees with the thing that is sold, spoken, eaten:</p>
<table>
<tr><td><b class="say">Se vende casa.</b><br>House for sale.</td><td><b class="say">Se venden casas.</b><br>Houses for sale.</td></tr>
<tr><td><b class="say">Se habla inglés.</b><br>English is spoken.</td><td><b class="say">Se hablan tres idiomas.</b><br>Three languages are spoken.</td></tr>
</table>
<p>Where there's no thing at all, it stays singular: <b class="say">Aquí se vive bien.</b> — <i>Life is good here.</i></p>
<h3>It has other jobs too</h3>
<table>
<tr><th>people in general</th><th>himself, herself</th></tr>
<tr><td><b class="say">Se come bien aquí.</b><br>You eat well here.</td><td><b class="say">Se levanta a las ocho.</b><br>He gets up at eight.</td></tr>
</table>
<p>Ask whether you could put a name in front. <b class="say">Ana se levanta</b> works. "Ana se come bien aquí" doesn't, so there it means people in general.</p>
<div class="callout en">🇬🇧 Where English says "is spoken, is sold, are rented", Spanish says <b class="say">se</b>. The passive with <b class="say">ser</b> (<b class="say">es hablado</b>) sounds like a newspaper.</div>
<div class="callout tip">⚠️ <s>Se alquila habitaciones</s> → <b class="say">se alquilan habitaciones</b>. Several rooms, so the plural.</div>`,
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
<div class="callout tip">📌 <b>In short:</b> After <b class="say">cuando</b>, something still <b>ahead</b> takes the subjunctive: <b class="say">Cuando llegues, llámame.</b> A habit or something past takes the normal form. Never the future.</div>
<table>
<tr><th>still ahead: subjunctive</th><th>habit, or past: indicative</th></tr>
<tr><td><b class="say">Cuando llegue a casa, me ducharé.</b><br>When I get home, I'll have a shower.</td><td><b class="say">Cuando llego a casa, me ducho.</b><br>When I get home, I have a shower. (every day)</td></tr>
<tr><td><b class="say">Cuando sea mayor, seré médica.</b><br>When I grow up, I'll be a doctor.</td><td><b class="say">Cuando llegué a casa, me duché.</b><br>When I got home, I had a shower.</td></tr>
</table>
<p>Why? What hasn't happened yet isn't a fact, and the subjunctive is the form for things that aren't facts.</p>
<div class="callout pl">🇵🇱 Polish has the future here: <i>kiedy <b>przyjedziesz</b>, zadzwoń</i>. So your Polish helps you see it: if <i>kiedy</i> is followed by the future, Spanish wants the subjunctive.</div>
<h3>The same with other time words</h3>
<table>
<tr><td><b class="say quiet">en cuanto</b></td><td>as soon as</td><td><b class="say">En cuanto sepa algo, te aviso.</b> — <i>As soon as I know anything, I'll tell you.</i></td></tr>
<tr><td><b class="say quiet">hasta que</b></td><td>until</td><td><b class="say">Te espero hasta que termines.</b> — <i>I'll wait until you finish.</i></td></tr>
<tr><td><b class="say quiet">después de que</b></td><td>after</td><td><b class="say">Saldremos después de que comas.</b> — <i>We'll go out after you've eaten.</i></td></tr>
</table>
<h3>Two that always take it</h3>
<ul>
<li><b class="say">antes de que</b> (before): <b class="say">Vete antes de que llueva.</b> — <i>Go before it rains.</i></li>
<li><b class="say">para que</b> (so that): <b class="say">Hablo despacio para que me entiendas.</b> — <i>I speak slowly so that you understand me.</i></li>
</ul>
<p>One and the same person? Then the infinitive, without <b class="say">que</b>: <b class="say">antes de salir, para aprender</b>.</p>
<div class="callout tip">⚠️ <s>Cuando llegarás, llámame</s> → <b class="say">cuando llegues</b>. In a question <b class="say">¿cuándo?</b> (with an accent) the future is fine: <b class="say">¿Cuándo llegarás?</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> Reporting <b>now</b> (<b class="say">dice que</b>): the tense stays. Reporting <b>later</b> (<b class="say">dijo que</b>): it moves one step back, "I am" becomes "I was".</div>
<table>
<tr><th>her words</th><th>dijo que…</th></tr>
<tr><td><b class="say">«Estoy cansada.»</b></td><td><b class="say">Dijo que estaba cansada.</b><br>She said she was tired.</td></tr>
<tr><td><b class="say">«Voy a llamar.»</b></td><td><b class="say">Dijo que iba a llamar.</b><br>She said she was going to call.</td></tr>
<tr><td><b class="say">«He perdido las llaves.»</b></td><td><b class="say">Dijo que había perdido las llaves.</b><br>She said she had lost her keys.</td></tr>
<tr><td><b class="say">«Vendré.»</b></td><td><b class="say">Dijo que vendría.</b><br>She said she would come.</td></tr>
</table>
<p>Three steps to remember: present → imperfecto, past → <b class="say">había</b> + participle, future → conditional.</p>
<div class="callout pl">🇵🇱 Polish keeps the original tense, <i>powiedziała, że <b>jest</b> zmęczona</i>. So here follow English: "she said she <b>was</b> tired". After <b class="say">dice que</b> nothing moves: <b class="say">Dice que está cansada.</b></div>
<h3>Questions</h3>
<ul>
<li>yes / no: <b class="say">si</b>, Polish <i>czy</i>: <b class="say">Me preguntó si tenía hambre.</b> — <i>She asked me whether I was hungry.</i></li>
<li>with a question word: the word stays, accent included: <b class="say">Me preguntó dónde vivía.</b> — <i>She asked me where I lived.</i></li>
</ul>
<h3>Requests</h3>
<p>"She asks me <b>to</b>…" needs <b class="say">que</b> + subjunctive: <b class="say">Me pide que la llame.</b> — <i>Prosi, żebym do niej zadzwoniła.</i> You can hear the Polish <i>żeby</i> in it.</p>
<div class="callout tip">💡 Change the people and the time words too: <b class="say">yo</b> → <b class="say">ella</b>, <b class="say">mi</b> → <b class="say">su</b>, <b class="say">mañana</b> → <b class="say">al día siguiente</b>, <b class="say">aquí</b> → <b class="say">allí</b>.</div>
<div class="callout tip">⚠️ <b class="say">Decir</b> is telling, <b class="say">preguntar</b> is asking a question, <b class="say">pedir</b> is asking for something: <b class="say">preguntó si…</b>, <b class="say">pidió que…</b></div>`,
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
<div class="callout tip">📌 <b>In short:</b> "Mine" agrees with the thing: <b class="say">el mío, la mía, los míos, las mías</b>. And <b class="say">lo</b> + adjective means "the … thing": <b class="say">lo bueno</b> — the good thing.</div>
<table>
<tr><th></th><th>masculine</th><th>feminine</th><th>several</th></tr>
<tr><td>mine</td><td><b class="say quiet">el mío</b></td><td><b class="say quiet">la mía</b></td><td><b class="say">los míos, las mías</b></td></tr>
<tr><td>yours (tú)</td><td><b class="say quiet">el tuyo</b></td><td><b class="say quiet">la tuya</b></td><td><b class="say">los tuyos, las tuyas</b></td></tr>
<tr><td>his, hers, theirs, usted</td><td><b class="say quiet">el suyo</b></td><td><b class="say quiet">la suya</b></td><td><b class="say">los suyos, las suyas</b></td></tr>
<tr><td>ours</td><td><b class="say quiet">el nuestro</b></td><td><b class="say quiet">la nuestra</b></td><td><b class="say">los nuestros, las nuestras</b></td></tr>
<tr><td>yours (vosotros)</td><td><b class="say quiet">el vuestro</b></td><td><b class="say quiet">la vuestra</b></td><td><b class="say">los vuestros, las vuestras</b></td></tr>
</table>
<h3>Mi, mío or el mío?</h3>
<table>
<tr><td>before a noun</td><td><b class="say">mi coche</b><br>my car</td></tr>
<tr><td>after <b class="say">ser</b></td><td><b class="say">Este coche es mío.</b><br>This car is mine.</td></tr>
<tr><td>instead of a noun</td><td><b class="say">Tu coche es azul; el mío es rojo.</b><br>Your car is blue, mine is red.</td></tr>
<tr><td>after a noun: one of several</td><td><b class="say">un amigo mío</b><br>a friend of mine</td></tr>
</table>
<div class="callout pl">🇵🇱 Polish has one <i>mój</i> for all four. Before the noun it's the short <b class="say">mi</b>, everywhere else the long <b class="say">mío</b>. The gender comes from the Spanish thing: <i>ta książka jest moj<b>a</b></i>, but <b class="say">este libro es mí<u>o</u></b>.</div>
<h3>Lo + adjective</h3>
<p><b class="say">Lo</b> isn't <b class="say">el</b>. It stands for an idea, not for a noun, so it has no gender and no plural:</p>
<ul>
<li><b class="say">Lo bueno es que no llueve.</b> — <i>The good thing is that it isn't raining.</i></li>
<li><b class="say">Lo malo es el precio.</b> — <i>The bad thing is the price.</i></li>
<li><b class="say">Lo mejor del viaje fue la comida.</b> — <i>The best part of the trip was the food.</i></li>
<li><b class="say">Lo importante es participar.</b> — <i>What matters is taking part.</i></li>
</ul>
<table>
<tr><th>lo: an idea</th><th>el: a thing</th></tr>
<tr><td><b class="say">lo bueno</b><br>what is good, the good part</td><td><b class="say">el bueno</b><br>the good one (e.g. the good wine)</td></tr>
</table>
<div class="callout pl">🇵🇱 <b class="say">Lo bueno es que…</b> is <i><b>dobre jest to</b>, że…</i>, <b class="say">lo mejor</b> is <i><b>najlepsze</b></i>.</div>`,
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
