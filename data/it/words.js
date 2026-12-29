// What was added to the Italian course so that whoever reaches a level can sit its exam: words and lessons.
import { A1, A2 } from './words-a.js';
import { B1 } from './words-b1.js';
import { B2, C1 } from './words-c.js';

export { LESSONS } from './grammar-more.js';
export const UNITS = [...A1, ...A2, ...B1, ...B2, ...C1];
