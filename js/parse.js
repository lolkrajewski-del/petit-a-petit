// Turns the compact one-line-per-word vocabulary format into study items.
// Each course lists its column order (FIELDS) next to its UNITS.

export const TYPES = new Set(['m', 'f', 'n', 'mpl', 'fpl', 'npl', 'v', 'adj', 'adv', 'prep', 'conj', 'pron', 'det', 'num', 'int', 'phr']);

/** Stable id from the word itself (first alternative, no accents or punctuation; Greek letters kept). */
export function slugify(word) {
  return word
    .split(/\s+\/\s+/)[0]
    .toLowerCase()
    .normalize('NFD')
    .replace(/[̀-ͯ]/g, '')
    .replace(/œ/g, 'oe')
    .replace(/ł/g, 'l')
    .replace(/[…?!.]/g, '')
    .replace(/ς/g, 'σ')
    .replace(/[^a-z0-9α-ω]+/g, '-')
    .replace(/^-|-$/g, '');
}

/**
 * Parse all units into a flat, ordered list of vocabulary items.
 * fields: column names, among word, en, pl, type, emoji, ex, exEn, exPl, note.
 * Items always have the same shape; `fr` holds the word in the language being learned
 * (the name comes from the first course) and `en` is null when a course has no English.
 */
export function parseVocab(units, fields) {
  const items = [];
  const ids = new Set();
  let order = 0;
  for (const unit of units) {
    for (const raw of unit.items.split('\n')) {
      const line = raw.trim();
      if (!line) continue;
      const parts = line.split(' | ').map((s) => s.trim());
      if (parts.length !== fields.length) throw new Error(`Bad vocab line (${parts.length} of ${fields.length} fields) in ${unit.id}: ${line}`);
      const f = Object.fromEntries(fields.map((name, i) => [name, parts[i]]));
      if (!TYPES.has(f.type)) throw new Error(`Unknown type "${f.type}" in: ${line}`);
      // Words that differ only by accents (ou / où) get a numbered id.
      let id = `v:${slugify(f.word)}`;
      for (let n = 2; ids.has(id); n++) id = `v:${slugify(f.word)}-${n}`;
      ids.add(id);
      const m = f.ex.match(/\{([^}]+)\}/);
      items.push({
        id,
        kind: 'vocab',
        unit: unit.id,
        order: order++,
        fr: f.word,
        en: f.en ?? null,
        // pl = the learner's own language: Polish, or Greek in the course for Greek speakers.
        pl: f.pl ?? f.el,
        type: f.type,
        emoji: f.emoji,
        ex: { fr: f.ex, en: f.exEn ?? null, pl: f.exPl ?? f.exEl, target: m ? m[1] : null, plain: f.ex.replace(/[{}]/g, '') },
        note: f.note === '-' ? '' : f.note,
      });
    }
  }
  return items;
}
