// "Why this works": the research behind each design decision.
import { h, clear, pageHeader } from '../ui.js';
import { t, tr } from '../i18n.js';
import { SCIENCE } from '../../data/science.js';
import { COURSE } from '../content.js';

export function renderScience(root) {
  clear(root);
  root.append(
    pageHeader(`🔬 ${t('set.science')}`, { back: '#/' }),
    ...(COURSE.science?.(SCIENCE) ?? SCIENCE).map((s) =>
      h(
        'section',
        { class: 'card science' },
        h('h3', {}, s.icon, ' ', tr(s.title)),
        h('p', {}, tr(s.body)),
        h('details', {}, h('summary', {}, `📚 ${s.refs.length}`), h('ul', { class: 'refs' }, s.refs.map((r) => h('li', {}, r)))),
      ),
    ),
  );
}
