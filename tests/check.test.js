import { test } from 'node:test';
import assert from 'node:assert/strict';
import { checkAnswer, expandAnswers, normalize, verdictRating, speechMatches, setArticleRules, levenshtein } from '../js/check.js';
import { loadCourse } from './_env.js';

const fr = await loadCourse('fr');
const it = await loadCourse('it');
const verdict = (...a) => checkAnswer(...a).verdict;

test('expandAnswers handles alternatives and optional parts', () => {
  assert.deepEqual(expandAnswers('petit / petite'), ['petit', 'petite']);
  assert.deepEqual(expandAnswers('fatigué(e)'), ['fatigué', 'fatiguée']);
  assert.deepEqual(expandAnswers('près (de)'), ['près', 'près de']);
  assert.deepEqual(expandAnswers('bello / bella'), ['bello', 'bella']);
});

test('normalize unifies apostrophes, case and spacing', () => {
  assert.equal(normalize('  L’Ami  '), "l'ami");
  assert.equal(normalize('Dov’È?'), normalize("dov'è?"));
});

test('levenshtein distance', () => {
  assert.equal(levenshtein('casa', 'cassa'), 1);
  assert.equal(levenshtein('', 'abc'), 3);
});

test('French: accents, typos, articles and gender', () => {
  setArticleRules(fr.articles);
  assert.equal(verdict('la maison', 'la maison'), 'correct');
  assert.equal(verdict('La  Maison ', 'la maison'), 'correct');
  assert.equal(verdict('cafe', 'le café'), 'article');
  assert.equal(verdict('le cafe', 'le café'), 'accent');
  assert.equal(verdict('le maison', 'la maison'), 'gender');
  assert.equal(verdict('la maizon', 'la maison'), 'typo');
  assert.equal(verdict('maison', 'la maison'), 'article');
  assert.equal(verdict('le chien', 'la maison'), 'wrong');
  assert.equal(verdict('', 'la maison'), 'wrong');
});

test('Italian: il/la is a gender mistake, il/lo and l’ slips are typos', () => {
  setArticleRules(it.articles);
  assert.equal(verdict('la casa', 'la casa'), 'correct');
  assert.equal(verdict('il casa', 'la casa'), 'gender');
  assert.equal(verdict('un casa', 'una casa'), 'gender');
  assert.equal(verdict('il studente', 'lo studente'), 'typo');
  assert.equal(verdict('lo amico', "l'amico / l'amica"), 'typo');
  assert.equal(verdict("l’amica", "l'amico / l'amica"), 'correct');
  assert.equal(verdict('casa', 'la casa'), 'article');
  assert.equal(verdict('citta', 'la città'), 'article');
  assert.equal(verdict('la citta', 'la città'), 'accent');
  assert.equal(verdict('le scarpe', 'le scarpe'), 'correct');
  assert.equal(verdict('la scarpe', 'le scarpe'), 'typo');
  assert.equal(verdict('perche', 'perché'), 'accent');
});

test('verdicts map to FSRS ratings', () => {
  assert.equal(verdictRating('correct'), 3);
  for (const v of ['accent', 'typo', 'article']) assert.equal(verdictRating(v), 2);
  for (const v of ['gender', 'wrong']) assert.equal(verdictRating(v), 1);
});

test('speech matching is forgiving about articles and accents', () => {
  setArticleRules(it.articles);
  assert.ok(speechMatches(['La città'], 'la città'));
  assert.ok(speechMatches(['citta'], 'la città'));
  assert.ok(!speechMatches(['il gatto'], 'la città'));
  assert.ok(speechMatches(['vado in città'], 'la città'));
  assert.ok(speechMatches(["bevo l'acqua"], "l'acqua"));
  assert.ok(!speechMatches(['la musica'], 'sì')); // only whole words count
});

test('Greek: articles, gender, final sigma and answers typed in Latin letters', async () => {
  const el = await loadCourse('el');
  setArticleRules(el.articles);
  assert.equal(verdict('το σπίτι', 'το σπίτι'), 'correct');
  assert.equal(verdict('το σπιτι', 'το σπίτι'), 'accent');
  assert.equal(verdict('σπίτι', 'το σπίτι'), 'article');
  assert.equal(verdict('η σπίτι', 'το σπίτι'), 'gender');
  assert.equal(verdict('ο καφέσ', 'ο καφές'), 'correct');
  assert.equal(verdict('Τι κάνεις;', 'τι κάνεις'), 'correct');
  // Greeklish is accepted as "almost": kalimera, efharisto, 8alassa…
  for (const [typed, answer] of [['kalimera', 'καλημέρα'], ['efharisto', 'ευχαριστώ'], ['eyxaristw', 'ευχαριστώ'], ['geia sou', 'γεια σου'],
    ['8alassa', 'η θάλασσα'], ['thalassa', 'η θάλασσα'], ['bira', 'η μπίρα'], ['to spiti', 'το σπίτι']]) {
    assert.equal(verdict(typed, answer), 'latin', typed);
  }
  assert.equal(verdict('kafes', 'το νερό'), 'wrong');
  assert.equal(verdictRating('latin'), 2);
  setArticleRules(fr.articles);
});

test('Polish: no articles, and missing Polish letters (ł, ś, ż…) count as accent slips', async () => {
  const pl = await loadCourse('pl');
  setArticleRules(pl.articles);
  assert.equal(verdict('dziękuję', 'dziękuję'), 'correct');
  assert.equal(verdict('dziekuje', 'dziękuję'), 'accent');
  assert.equal(verdict('lozko', 'łóżko'), 'accent');
  assert.equal(verdict('zolw', 'żółw'), 'accent');
  assert.equal(verdict('Dzień dobry!', 'dzień dobry'), 'correct');
  assert.equal(verdict('kot', 'pies'), 'wrong');
  setArticleRules(fr.articles);
});
