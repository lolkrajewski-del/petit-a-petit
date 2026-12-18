// Minimal browser stand-ins so app modules can be imported in Node.
const data = new Map();
// Always the in-memory stand-in: Node 25's own localStorage does nothing without --localstorage-file
// (and warns when read), so it is replaced without being touched.
Object.defineProperty(globalThis, 'localStorage', {
  configurable: true,
  writable: true,
  value: {
    getItem: (k) => (data.has(k) ? data.get(k) : null),
    setItem: (k, v) => data.set(k, String(v)),
    removeItem: (k) => data.delete(k),
    clear: () => data.clear(),
  },
});

/** A small deterministic random generator (mulberry32), for repeatable tests. */
export function seeded(seed = 1) {
  let a = seed >>> 0;
  return () => {
    a = (a + 0x6d2b79f5) >>> 0;
    let t = a;
    t = Math.imul(t ^ (t >>> 15), t | 1);
    t ^= t + Math.imul(t ^ (t >>> 7), t | 61);
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

export const COURSE_IDS = ['fr', 'it', 'es', 'el', 'pl'];
export const loadCourse = async (id) => (await import(`../data/${id}/index.js`)).default;
