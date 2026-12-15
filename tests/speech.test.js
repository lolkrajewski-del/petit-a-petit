import { test } from 'node:test';
import assert from 'node:assert/strict';
import './_env.js';
import { rankVoices, varyPool, scoreVoice } from '../js/speech.js';

const FR = /^fr([-_]|$)/i;
const IT = /^it([-_]|$)/i;
const v = (name, lang, extra = {}) => ({ name, lang, voiceURI: name, localService: true, ...extra });

// The French and Italian voices a Mac lists, in the order Chrome gives them.
const MAC = [
  v('Samantha', 'en-US'),
  v('Alice', 'it-IT'),
  v('Amélie', 'fr-CA'),
  v('Eddy (French (Canada))', 'fr-CA'),
  v('Eddy (French (France))', 'fr-FR'),
  v('Eddy (Italian (Italy))', 'it-IT'),
  v('Flo (French (France))', 'fr-FR'),
  v('Grandma (French (France))', 'fr-FR'),
  v('Grandpa (French (France))', 'fr-FR'),
  v('Jacques', 'fr-FR'),
  v('Reed (French (Canada))', 'fr-CA'),
  v('Rocko (French (France))', 'fr-FR'),
  v('Sandy (French (France))', 'fr-FR'),
  v('Shelley (French (France))', 'fr-FR'),
  v('Thomas', 'fr-FR'),
];
const names = (list) => list.map((x) => x.name);

test('robotic Eloquence voices are never the automatic choice', () => {
  const fr = rankVoices(MAC, FR, 'fr-FR');
  assert.deepEqual(names(fr).slice(0, 2), ['Thomas', 'Amélie']);
  for (const x of fr.slice(2)) assert.ok(scoreVoice(x, 'fr-FR') < 0, x.name); // Jacques is Eloquence too
  const it = rankVoices(MAC, IT, 'it-IT');
  assert.equal(it[0].name, 'Alice');
  assert.equal(it.at(-1).name, 'Eddy (Italian (Italy))');
});

test('only voices for the course language are offered', () => {
  assert.ok(!names(rankVoices(MAC, FR, 'fr-FR')).includes('Samantha'));
  assert.ok(!names(rankVoices(MAC, FR, 'fr-FR')).includes('Alice'));
  assert.deepEqual(rankVoices([v('Samantha', 'en-US'), v('Zosia', 'pl-PL')], FR, 'fr-FR'), []);
});

test('better-quality voices win', () => {
  const list = [
    v('Thomas', 'fr-FR'),
    v('Google français', 'fr-FR', { localService: false }),
    v('Audrey', 'fr-FR', { voiceURI: 'com.apple.voice.enhanced.fr-FR.Audrey' }),
    v('Microsoft Denise Online (Natural) - French (France)', 'fr-FR', { localService: false }),
    v('Amélie', 'fr-CA'),
  ];
  const ranked = names(rankVoices(list, FR, 'fr-FR'));
  assert.equal(ranked.at(-1), 'Amélie'); // Canadian accent last
  assert.ok(ranked.indexOf('Audrey') < ranked.indexOf('Thomas'));
  assert.ok(ranked.indexOf('Google français') < ranked.indexOf('Thomas'));
  assert.ok(ranked.indexOf('Microsoft Denise Online (Natural) - French (France)') < ranked.indexOf('Thomas'));
});

test('"Vary voices" mixes natural voices in the main accent', () => {
  const two = rankVoices([...MAC, v('Audrey', 'fr-FR')], FR, 'fr-FR');
  assert.deepEqual(names(varyPool(two, 'fr-FR')), ['Thomas', 'Audrey']);
  // With one natural voice in the main accent, other accents are allowed in.
  assert.deepEqual(names(varyPool(rankVoices(MAC, FR, 'fr-FR'), 'fr-FR')), ['Thomas', 'Amélie']);
  // Robotic voices only if there is nothing else.
  const robots = rankVoices([v('Eddy (Italian (Italy))', 'it-IT')], IT, 'it-IT');
  assert.deepEqual(names(varyPool(robots, 'it-IT')), ['Eddy (Italian (Italy))']);
});
