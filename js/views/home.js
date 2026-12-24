import { h, clear, card } from '../ui.js';
import { t, tr, lang, TIPS } from '../i18n.js';
import { settings, updateSettings, streak, getState, day, dayKey } from '../store.js';
import { DAY, dayStart } from '../fsrs.js';
import { counts, vocabStats, coverage, upcomingNew, forecast, suggestedLesson, suggestedStory } from '../srs.js';
import { COURSE } from '../content.js';
import { SOUNDS } from '../content.js';
import { suggestPlacement, suggestStepBack } from '../placement.js';
import { navigate } from '../router.js';
import { courseLevels, levelStatus, takeNewlyReached } from '../levels.js';
import { levelCard, levelUpCard } from './levels.js';

export function renderHome(root) {
  clear(root);
  if (!settings().onboarded) return renderOnboarding(root);

  const c = counts();
  const vs = vocabStats();
  const hour = new Date().getHours();
  // Spanish splits the day in three (buenos días / buenas tardes / buenas noches).
  const g = COURSE.greet;
  const hello = hour < 5 ? g.evening : hour < (g.afternoon ? 14 : 18) ? g.day : g.afternoon && hour < 21 ? g.afternoon : g.evening;
  const n = streak();

  const lv = courseLevels().length ? levelStatus() : null;
  root.append(
    h(
      'header',
      { class: 'home-header' },
      h('h1', {}, hello),
      n ? h('span', { class: 'chip streak' }, '🔥 ', t('home.streak', { n })) : null,
    ),
  );
  if (lv) {
    for (const l of takeNewlyReached(lv.levels)) root.append(levelUpCard(l, lv.levels[lv.levels.indexOf(l) + 1] ?? null));
  }

  // Today's session
  if (c.due + c.newLeft > 0) {
    const minutes = Math.max(1, Math.ceil((settings().quick ? c.due * 5 + c.newLeft * 30 : c.due * 8 + c.newLeft * 45) / 60));
    root.append(
      h(
        'section',
        { class: 'card hero' },
        h('div', { class: 'hero-head' }, h('h2', {}, t('home.session')), h('span', { class: 'hero-time' }, t('home.minutes', { n: minutes }))),
        h(
          'div',
          { class: 'hero-counts' },
          h('div', {}, h('b', {}, String(c.due)), h('span', {}, t('home.reviews'))),
          h('div', {}, h('b', {}, String(c.newLeft)), h('span', {}, t('home.newWords'))),
        ),
        h('a', { class: 'btn primary block big', href: '#/session' }, t('home.start')),
        day().rev ? h('p', { class: 'hero-done' }, '✓ ', t('home.today', { n: day().rev })) : null,
      ),
    );
  } else {
    const tomorrow = forecast(2)[1];
    root.append(
      h(
        'section',
        { class: 'card hero done' },
        h('h2', {}, t('home.allDone')),
        h('p', {}, t('home.allDoneSub')),
        h('p', { class: 'muted' }, t('home.tomorrow', { n: tomorrow })),
        upcomingNew(1).length ? h('a', { class: 'btn block', href: '#/session/5' }, '➕ ', t('home.more')) : null,
      ),
    );
  }

  if (lv) root.append(levelCard(lv));
  if (suggestPlacement()) root.append(link('#/placement', '🎯', t('plc.cardTitle'), t('plc.cardSub')));
  else if (suggestStepBack()) root.append(link('#/placement/back', '↩️', t('plc.backCard'), t('plc.backTitle')));

  // Progress snapshot
  const cov = coverage(vs.known);
  root.append(
    h(
      'a',
      { class: 'card snapshot', href: '#/progress' },
      weekStrip(),
      h(
        'div',
        { class: 'stats-row' },
        h('div', {}, h('b', {}, String(vs.known)), h('span', {}, t('home.known'))),
        h('div', {}, h('b', {}, `${Math.round(cov * 100)}%`), h('span', {}, t('home.coverage'))),
      ),
    ),
  );

  // Next up
  const nextItems = [];
  const lesson = suggestedLesson();
  if (lesson) nextItems.push(link(`#/grammar/${lesson.id}`, lesson.emoji, t('home.grammar'), tr(lesson.title)));
  const sound = SOUNDS.find((s) => !getState().sounds[s.id]?.n) ?? null;
  if (sound) nextItems.push(link(`#/sounds/${sound.id}`, sound.emoji, t('home.sounds'), tr(sound.title)));
  const story = suggestedStory();
  if (story) nextItems.push(link(`#/read/${story.id}`, story.emoji, t('home.read'), story.title));
  nextItems.push(link('#/numbers', '🔢', t('home.numbers'), COURSE.numbersTeaser));
  root.append(h('h3', { class: 'section-title' }, t('home.nextUp')), h('div', { class: 'link-list two' }, nextItems));

  // Tip of the day
  const dayIndex = Math.floor(Date.now() / 86_400_000);
  root.append(card(h('div', { class: 'label' }, '💡 ', t('home.tip')), h('p', {}, tr(TIPS[dayIndex % TIPS.length]))));

  const standalone = window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone;
  if (!standalone) root.append(h('p', { class: 'muted small center' }, t('home.install')));
  root.append(h('p', { class: 'center' }, h('a', { href: '#/science' }, t('home.why'))));
}

/** The last seven days, today last: which ones had some study in them. */
function weekStrip() {
  const { days } = getState();
  const noon = dayStart(Date.now()) + DAY / 2; // the middle of the day, so a clock change can't skip one
  const name = (ts, weekday) => new Intl.DateTimeFormat(lang() === 'pl' ? 'pl-PL' : 'en-GB', { weekday }).format(ts);
  return h(
    'ol',
    { class: 'week', 'aria-label': t('home.week') },
    [6, 5, 4, 3, 2, 1, 0].map((ago) => {
      const ts = noon - ago * DAY;
      const n = days[dayKey(ts)]?.rev ?? 0;
      return h(
        'li',
        { class: `${n ? 'on' : ''} ${ago ? '' : 'today'}` },
        h('span', { class: 'sr-only' }, `${name(ts, 'long')}: ${n}`),
        h('small', { 'aria-hidden': 'true' }, name(ts, 'short')),
        h('span', { class: 'dot', 'aria-hidden': 'true' }, n ? '✓' : ''),
      );
    }),
  );
}

function link(href, emoji, label, title) {
  return h('a', { class: 'link-card', href }, h('span', { class: 'emoji' }, emoji), h('span', {}, h('small', {}, label), h('b', {}, title)), h('span', { class: 'chev' }, '›'));
}

// ---------- First-run onboarding ----------
function renderOnboarding(root) {
  let step = 0;
  const draw = () => {
    clear(root);
    const st = settings();
    const wrap = h('div', { class: 'onboarding' });
    if (step === 0) {
      wrap.append(
        h('div', { class: 'big-emoji' }, COURSE.mascot),
        h('h1', {}, COURSE.welcome),
        h('p', { class: 'lead' }, t('ob.intro')),
      );
      if (COURSE.uiLangs.length > 1) {
        wrap.append(
          h('div', { class: 'label' }, t('ob.lang')),
          segmented(
            COURSE.uiLangs.map((l) => [l, LANG_NAMES[l]]),
            st.uiLang,
            (v) => {
              updateSettings({ uiLang: v });
              document.documentElement.lang = v;
              draw();
            },
          ),
        );
      }
      if (COURSE.transLangs.length > 1) {
        wrap.append(
          h('div', { class: 'label' }, t('ob.trans')),
          segmented(
            COURSE.transLangs.map((l) => [l, l === 'both' ? t('ob.both') : langName(l)]),
            st.transLang,
            (v) => {
              updateSettings({ transLang: v });
              draw();
            },
          ),
        );
      }
    } else if (step === 1) {
      wrap.append(
        h('div', { class: 'big-emoji' }, '🎯'),
        h('h1', {}, t('ob.goal')),
        h('p', { class: 'lead' }, t('ob.goalHint')),
        segmented(
          [
            [5, `${t('ob.relaxed')} · 5`],
            [10, `${t('ob.regular')} · 10`],
            [20, `${t('ob.intense')} · 20`],
          ],
          st.newPerDay,
          (v) => {
            updateSettings({ newPerDay: Number(v) });
            draw();
          },
          'vertical',
        ),
      );
    } else {
      wrap.append(
        h('div', { class: 'big-emoji' }, '🧠'),
        h('h1', {}, t('ob.how')),
        h('ul', { class: 'how' }, ['ob.how1', 'ob.how2', 'ob.how3', 'ob.how4'].map((k) => h('li', {}, t(k)))),
        h('p', { class: 'muted' }, t('ob.known')),
        h('a', { class: 'btn block', href: '#/placement' }, '🎯 ', t('plc.title')),
      );
    }
    const last = step === 2;
    wrap.append(
      h(
        'button',
        {
          class: 'btn primary block big',
          type: 'button',
          onclick: () => {
            if (last) {
              updateSettings({ onboarded: true });
              navigate('#/');
            } else {
              step++;
              draw();
            }
          },
        },
        last ? t('ob.start') : t('ob.next'),
      ),
      h('div', { class: 'dots' }, [0, 1, 2].map((i) => h('span', { class: i === step ? 'on' : '' }))),
    );
    root.append(wrap);
  };
  draw();
}

export const LANG_NAMES = { en: 'English', pl: 'Polski' };

/** "pl" is the learner's own language: Polish, or what the course names (Ελληνικά). */
export const langName = (l) => (l === 'pl' ? COURSE.nativeName ?? LANG_NAMES.pl : LANG_NAMES[l]);

export function segmented(options, value, onChange, cls = '') {
  return h(
    'div',
    { class: `segmented ${cls}`, role: 'radiogroup' },
    options.map(([v, label]) =>
      h('button', { type: 'button', role: 'radio', 'aria-checked': String(String(v) === String(value)), class: String(v) === String(value) ? 'on' : '', onclick: () => onChange(v) }, label),
    ),
  );
}
