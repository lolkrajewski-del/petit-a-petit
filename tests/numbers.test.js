import { test } from 'node:test';
import assert from 'node:assert/strict';
import { numberAnswerMatches, generateNumber, numberOptions } from '../js/numbers.js';
import { numberToFrench } from '../data/fr/numbers.js';
import { numberToItalian } from '../data/it/numbers.js';
import { numberToSpanish } from '../data/es/numbers.js';
import { numberToGreek } from '../data/el/numbers.js';
import { numberToPolish } from '../data/pl/numbers.js';
import { seeded, loadCourse, COURSE_IDS } from './_env.js';

test('French number words', () => {
  const cases = {
    0: 'zéro', 1: 'un', 17: 'dix-sept', 21: 'vingt et un', 70: 'soixante-dix', 71: 'soixante et onze', 80: 'quatre-vingts',
    81: 'quatre-vingt-un', 91: 'quatre-vingt-onze', 99: 'quatre-vingt-dix-neuf', 200: 'deux cents', 201: 'deux cent un',
    1000: 'mille', 2025: 'deux mille vingt-cinq',
  };
  for (const [n, w] of Object.entries(cases)) assert.equal(numberToFrench(Number(n)), w, `${n}`);
});

test('Italian number words', () => {
  const cases = {
    0: 'zero', 3: 'tre', 13: 'tredici', 17: 'diciassette', 21: 'ventuno', 23: 'ventitré', 28: 'ventotto', 33: 'trentatré',
    48: 'quarantotto', 80: 'ottanta', 99: 'novantanove', 100: 'cento', 103: 'centotré', 108: 'centotto', 180: 'centottanta',
    200: 'duecento', 999: 'novecentonovantanove', 1000: 'mille', 1001: 'milleuno', 1986: 'millenovecentottantasei',
    2003: 'duemilatré', 2025: 'duemilaventicinque', 21000: 'ventunomila', 1000000: 'un milione',
  };
  for (const [n, w] of Object.entries(cases)) assert.equal(numberToItalian(Number(n)), w, `${n}`);
  assert.throws(() => numberToItalian(-1));
});

test('Polish number words: thousands and money agree with the number', () => {
  const cases = {
    0: 'zero', 11: 'jedenaście', 21: 'dwadzieścia jeden', 45: 'czterdzieści pięć', 100: 'sto', 215: 'dwieście piętnaście',
    999: 'dziewięćset dziewięćdziesiąt dziewięć', 1000: 'tysiąc', 1001: 'tysiąc jeden', 2000: 'dwa tysiące', 2025: 'dwa tysiące dwadzieścia pięć',
    5000: 'pięć tysięcy', 12000: 'dwanaście tysięcy', 22000: 'dwadzieścia dwa tysiące', 21000: 'dwadzieścia jeden tysięcy',
    1000000: 'milion', 3000000: 'trzy miliony',
  };
  for (const [n, w] of Object.entries(cases)) assert.equal(numberToPolish(Number(n)), w, `${n}`);
});

test('Spanish number words', () => {
  const cases = {
    0: 'cero', 1: 'uno', 15: 'quince', 16: 'dieciséis', 21: 'veintiuno', 22: 'veintidós', 30: 'treinta', 31: 'treinta y uno',
    99: 'noventa y nueve', 100: 'cien', 101: 'ciento uno', 115: 'ciento quince', 200: 'doscientos', 500: 'quinientos',
    700: 'setecientos', 777: 'setecientos setenta y siete', 900: 'novecientos', 1000: 'mil', 1001: 'mil uno',
    1985: 'mil novecientos ochenta y cinco', 2025: 'dos mil veinticinco', 21000: 'veintiún mil', 31000: 'treinta y un mil',
    101000: 'ciento un mil', 1000000: 'un millón', 2500000: 'dos millones quinientos mil',
  };
  for (const [n, w] of Object.entries(cases)) assert.equal(numberToSpanish(Number(n)), w, `${n}`);
  // Before a noun, "uno" shortens: un euro, veintiún euros, treinta y un euros.
  assert.equal(numberToSpanish(1, { beforeNoun: true }), 'un');
  assert.equal(numberToSpanish(21, { beforeNoun: true }), 'veintiún');
  assert.equal(numberToSpanish(31, { beforeNoun: true }), 'treinta y un');
  assert.throws(() => numberToSpanish(-1));
});

test('Greek number words', () => {
  const cases = {
    0: 'μηδέν', 1: 'ένα', 3: 'τρία', 13: 'δεκατρία', 21: 'είκοσι ένα', 77: 'εβδομήντα επτά', 100: 'εκατό', 101: 'εκατόν ένα',
    200: 'διακόσια', 1000: 'χίλια', 1985: 'χίλια εννιακόσια ογδόντα πέντε', 2024: 'δύο χιλιάδες είκοσι τέσσερα',
    3000: 'τρεις χιλιάδες', 13000: 'δεκατρείς χιλιάδες', 21000: 'είκοσι μία χιλιάδες',
    234567: 'διακόσιες τριάντα τέσσερις χιλιάδες πεντακόσια εξήντα επτά', 1000000: 'ένα εκατομμύριο',
  };
  for (const [n, w] of Object.entries(cases)) assert.equal(numberToGreek(Number(n)), w, `${n}`);
});

test('typed numbers: spaces, thousands dots, euro signs and decimals', () => {
  assert.ok(numberAnswerMatches('1 500', '1500'));
  assert.ok(numberAnswerMatches('1.500', '1500'));
  assert.ok(numberAnswerMatches('12,5', '12,50'));
  assert.ok(numberAnswerMatches('12.50', '12,50'));
  assert.ok(numberAnswerMatches('12,50 €', '12,50'));
  assert.ok(numberAnswerMatches('7 euros', '7'));
  assert.ok(numberAnswerMatches('12,50 zł', '12,50'));
  assert.ok(numberAnswerMatches('5 złotych', '5'));
  assert.ok(numberAnswerMatches('7,00', '7'));
  assert.ok(numberAnswerMatches('349 935 8312', '3499358312'));
  assert.ok(!numberAnswerMatches('12,05', '12,50'));
  assert.ok(!numberAnswerMatches('15', '50'));
});

for (const id of COURSE_IDS) {
  test(`${id}: every drill level gives a question whose answer matches what is shown`, async () => {
    const { NUMBER_LEVELS } = await loadCourse(id);
    const random = seeded(7);
    for (const level of NUMBER_LEVELS) {
      for (let i = 0; i < 200; i++) {
        const q = generateNumber(NUMBER_LEVELS, level.id, random);
        assert.ok(q.say && typeof q.say === 'string', `${level.id} say`);
        assert.ok(numberAnswerMatches(q.show, q.answer), `${level.id}: ${q.show} vs ${q.answer}`);
        assert.ok(/^\d+(,\d\d)?$/.test(q.answer), `${level.id}: ${q.answer}`);
      }
    }
  });
}

test('number choices: four different ones, the right one included', async () => {
  const rand = seeded(21);
  for (const id of COURSE_IDS) {
    const { NUMBER_LEVELS } = await loadCourse(id);
    for (const l of NUMBER_LEVELS) {
      for (let i = 0; i < 100; i++) {
        const q = generateNumber(NUMBER_LEVELS, l.id, rand);
        const opts = numberOptions(q, 4, rand);
        assert.equal(new Set(opts).size, 4, `${id} ${l.id}: ${opts}`);
        assert.ok(opts.includes(q.show));
      }
    }
  }
});
