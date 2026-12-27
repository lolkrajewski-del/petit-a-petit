// Verb tables for the most useful verbs, with tense practice that feeds spaced repetition.
import { h, clear, shuffle, speakBtn, meaningEl, pageHeader } from '../ui.js';
import { t, tr } from '../i18n.js';
import { VERBS, LANG } from '../content.js';
import { PERSONS, COURSE, tensesOf } from '../content.js';
import { getState } from '../store.js';
import { courseTabs } from './course.js';
import { renderSession } from './session.js';
import { segmented } from './home.js';
import { explanation } from './explain.js';

const formIds = (verbId, tense) => PERSONS.map((_, p) => `c:${verbId}:${tense}:${p}`);
const inReviews = (verbId) => Object.keys(getState().cards).filter((k) => k.startsWith(`c:${verbId}:`)).length;

export function renderVerbs(root) {
  clear(root);
  root.append(
    pageHeader(t('c.title')),
    courseTabs('verbs'),
    h('p', { class: 'muted' }, t('v.intro', { n: VERBS.length })),
    h(
      'div',
      { class: 'verb-grid' },
      VERBS.map((v) => {
        const n = inReviews(v.id);
        return h(
          'a',
          { class: 'verb-card', href: `#/verbs/${v.id}` },
          h('b', { lang: LANG }, v.inf),
          meaningEl(v, 'small'),
          n ? h('span', { class: 'chip status-known' }, `${n} ${t('v.inReviews')}`) : null,
        );
      }),
    ),
  );
}

let lastTense = null;

export function renderVerb(root, { id }) {
  const verb = VERBS.find((v) => v.id === id);
  clear(root);
  if (!verb) return root.append(pageHeader('?', { back: '#/verbs' }));
  const tenses = tensesOf(verb);
  if (!tenses.some((x) => x.id === lastTense)) lastTense = tenses[0].id;
  const table = h('div', { class: 'conj-table' });
  const how = h('div'); // how the tense is formed and when it is used
  const action = h('div', { class: 'stack sticky-actions' });

  const draw = () => {
    clear(table);
    PERSONS.forEach((person, p) => {
      const { form, say, cue } = COURSE.conj(verb, lastTense, p);
      table.append(
        h(
          'div',
          { class: 'conj-row' },
          h('span', { class: 'person' }, cue ?? person),
          h('span', { class: 'form', lang: LANG }, form),
          speakBtn(say),
        ),
      );
    });
    const blocks = COURSE.explainTense?.(verb, lastTense) ?? [];
    clear(how).append(blocks.length ? explanation(blocks) : '');
    clear(action);
    const practised = formIds(id, lastTense).some((k) => getState().cards[k]);
    action.append(h('a', { class: 'btn primary block', href: `#/verb-practice/${id}/${lastTense}` }, practised ? t('v.practiseAgain') : t('v.practise')));
  };

  const tabs = h('div');
  const drawTabs = () => {
    clear(tabs);
    tabs.append(
      segmented(
        tenses.map((te) => [te.id, te.level ? `${tr(te)} · ${te.level}` : tr(te)]),
        lastTense,
        (v) => {
          lastTense = v;
          drawTabs();
          draw();
        },
        'tenses',
      ),
    );
  };
  drawTabs();
  draw();

  root.append(
    pageHeader(verb.inf, { back: '#/verbs' }),
    h(
      'div',
      { class: 'row gap verb-head' },
      speakBtn(verb.inf),
      meaningEl(verb),
      verb.aux ? h('span', { class: 'tag' }, `${t('v.aux')}: ${verb.aux}`) : null,
      // Polish aspect pairs: robić → zrobić.
      verb.pfInf ? h('span', { class: 'tag', lang: LANG }, `${t('v.pf')}: ${verb.pfInf}`) : null,
    ),
    tabs,
    table,
    how,
    action,
  );
}

export function renderVerbPractice(root, { id, tense }) {
  const verb = VERBS.find((v) => v.id === id);
  if (!verb || !tensesOf(verb).some((te) => te.id === tense)) return renderVerbs(root);
  renderSession(root, { ids: shuffle(formIds(id, tense)), backHref: `#/verbs/${id}` });
}
