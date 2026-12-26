// Short ways to write exercises for the additional sets and the Beyond pages. Each returns one
// exercise in the same shape as those of the grammar lessons, plus an optional `why`.
//
// Texts for the learner: ['English', 'Polski'], or 'Polski' alone in a course without English.
const both = (x) => (x == null ? undefined : Array.isArray(x) ? { en: x[0], pl: x[1] } : { pl: x });

/** Choose: the right answer comes first here, and is shuffled on screen. */
export const mc = (q, options, why) => ({ type: 'mc', q: Array.isArray(q) ? both(q) : q, options, answer: options[0], why: both(why) });

/** Fill the {gap}. `wrong`: the other options when nothing is typed (quick mode). `hint`: shown in brackets. */
export const gap = (text, wrong, meaning, why, hint) => {
  const target = text.match(/\{([^{}]+)\}/)[1];
  return { type: 'cloze', text, options: [target, ...wrong], ...both(meaning), why: both(why), hint: Array.isArray(hint) ? both(hint) : hint };
};

/** Translate (typed, or said aloud in quick mode). Several right answers: 'one / another'. */
export const say = (meaning, answer, why) => ({ type: 'type', ...both(meaning), answer, why: both(why) });

/** Put the words in order. `spare`: words that don't belong. `also`: other right orders. */
export const order = (text, spare, meaning, { why, also = [] } = {}) => ({ type: 'order', text, spare, also, ...both(meaning), why: both(why) });

/** Find the {mistake}, one word; `fix` is what it should be. */
export const spot = (text, fix, meaning, why) => ({ type: 'spot', text, fix, ...both(meaning), why: both(why) });

/** Hear the first sentence, find it among the others that sound like it. */
export const hear = (options, meaning) => ({ type: 'listen', options, answer: options[0], ...both(meaning) });

/** What does it mean? The first meaning is the right one. */
export const means = (text, meanings, why) => ({ type: 'means', text, meanings: meanings.map(both), why: both(why) });
