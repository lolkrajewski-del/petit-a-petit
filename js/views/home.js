import { h, clear, fit } from '../ui.js';
import { icon } from '../icons.js';
import { t, tr, lang, TIPS } from '../i18n.js';
import { settings, updateSettings, streak, getState, day, dayKey, save } from '../store.js';
import { DAY, dayStart } from '../fsrs.js';
import { counts, vocabStats, coverage, upcomingNew, forecast, suggestedLesson, suggestedStory, suggestedSet } from '../srs.js';
import { COURSE } from '../content.js';
import { SOUNDS } from '../content.js';
import { suggestPlacement, suggestStepBack } from '../placement.js';
import { navigate } from '../router.js';
import { courseLevels, levelStatus, takeNewlyReached } from '../levels.js';
import { levelSummary, levelUpCard } from './levels.js';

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
  const up = lv ? takeNewlyReached(lv.levels).at(-1) : null; // one exam can bring several levels: the highest is announced
  const ups = up ? [levelUpCard(up, lv.levels[lv.levels.indexOf(up) + 1] ?? null)] : [];

  // Today's session: the week is a staircase that grows out of the Start button
  const minutes = Math.max(1, Math.ceil((settings().quick ? c.due * 5 + c.newLeft * 30 : c.due * 8 + c.newLeft * 45) / 60));
  const open = c.due + c.newLeft > 0;
  const fact = (n, label) => (n ? h('div', {}, h('b', {}, String(n)), ' ', h('span', {}, label)) : null);
  const start = (href, label) => h('a', { class: 'start', href }, h('span', { style: fit(label) }, label), icon('arrow'));
  const more = !open && upcomingNew(1).length > 0;
  const title = open ? hello : t('home.allDone').replace(/\s*\p{Extended_Pictographic}+$/u, '');
  const hero = h(
    'section',
    { class: 'hero flood flood-top' },
    h('p', { class: 'streak' }, open ? '' : `${hello} `, n ? h('span', {}, t('home.streak', { n })) : null),
    h('h1', { style: fit(title) }, title),
    open
      ? h('div', { class: 'facts' }, fact(c.due, t('home.reviews')), fact(c.newLeft, t('home.newWords')), h('p', {}, t('home.minutes', { n: minutes }), day().rev ? ` · ${t('home.today', { n: day().rev })}` : ''))
      : h('div', { class: 'facts' }, h('p', {}, t('home.allDoneSub')), h('p', {}, h('strong', {}, t('home.tomorrow', { n: forecast(2)[1] })))),
    h('div', { class: 'climb' }, weekStrip(), open ? start('#/session', t('home.start')) : more ? start('#/session/5', t('home.more')) : null),
  );

  // Next up
  const nextItems = [];
  const lesson = suggestedLesson();
  if (lesson) nextItems.push(link(`#/grammar/${lesson.id}`, lesson.emoji, t('home.grammar'), tr(lesson.title)));
  const sound = SOUNDS.find((s) => !getState().sounds[s.id]?.n) ?? null;
  if (sound) nextItems.push(link(`#/sounds/${sound.id}`, sound.emoji, t('home.sounds'), tr(sound.title)));
  const story = suggestedStory();
  // Courses with a daily reading put it first.
  if (story) nextItems[COURSE.dailyReading ? 'unshift' : 'push'](link(`#/read/${story.id}`, story.emoji, t('home.read'), story.title));
  const set = suggestedSet();
  if (set) nextItems.push(link(`#/extra/${set.id}`, set.emoji, t('p.extra'), tr(set.title)));
  nextItems.push(link('#/numbers', '🔢', t('home.numbers'), COURSE.numbersTeaser));
  const due = lv?.examDue;
  if (due) nextItems.unshift(link(`#/exam/${due.id}`, '🎓', due.exam.name, t('exam.next', { lvl: due.id })));
  if (suggestPlacement()) nextItems.unshift(link('#/placement', '🎯', t('plc.cardTitle'), t('plc.cardSub')));
  else if (suggestStepBack()) nextItems.unshift(link('#/placement/back', '↩️', t('plc.backCard'), t('plc.backTitle')));

  // Progress: the level letters fill up
  const progress = h(
    'a',
    { class: 'snapshot', href: '#/progress' },
    lv ? levelSummary(lv) : null,
    h('p', { class: 'figures' }, h('span', {}, h('b', {}, String(vs.known)), ' ', t('home.known')), h('span', {}, h('b', {}, `${Math.round(coverage(vs.known) * 100)}%`), ' ', t('home.coverage'))),
  );

  // Tip of the day
  const dayIndex = Math.floor(Date.now() / 86_400_000);
  const tip = h('section', { class: 'tip' }, h('h2', { class: 'label' }, t('home.tip')), h('p', {}, tr(TIPS[dayIndex % TIPS.length])), h('a', { href: '#/science' }, t('home.why')));

  const standalone = window.matchMedia?.('(display-mode: standalone)').matches || navigator.standalone;
  root.classList.add('home');
  root.append(
    hero,
    h(
      'div',
      { class: 'home-rest' },
      ups,
      lv && getState().stricter === 'new' ? stricterCard() : null,
      h('h2', { class: 'section-title' }, t('home.nextUp')),
      h('div', { class: 'link-list' }, nextItems),
      h('h2', { class: 'section-title' }, t('nav.progress')),
      progress,
      tip,
      standalone ? null : h('p', { class: 'muted small' }, t('home.install')),
    ),
  );
}

/** Once, to those who had started before levels asked for an exam: why a level may have gone back. */
function stricterCard() {
  const el = h(
    'section',
    { class: 'level-up', role: 'status' },
    h('h2', {}, t('lvl.stricter')),
    h('p', {}, t('lvl.stricterSub')),
    h('button', {
      class: 'btn small',
      type: 'button',
      onclick: () => {
        getState().stricter = 'seen';
        save(true);
        el.remove();
      },
    }, 'OK'),
  );
  return el;
}

/** The last seven days as seven steps, today last and highest: filled when there was some study. */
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
        { class: `${n ? 'on' : ''} ${ago ? '' : 'today'}`, style: `--step:${6 - ago}` },
        h('span', { class: 'sr-only' }, `${name(ts, 'long')}: ${n}`),
        h('span', { 'aria-hidden': 'true' }, name(ts, 'short')),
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
        h('h1', { style: fit(COURSE.welcome) }, COURSE.welcome),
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
        h('h1', { style: fit(t('ob.goal')) }, t('ob.goal')),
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
        h('h1', { style: fit(t('ob.how')) }, t('ob.how')),
        h('ul', { class: 'how' }, ['ob.how1', 'ob.how2', 'ob.how3', 'ob.how4'].map((k) => h('li', {}, t(k)))),
        h('p', { class: 'muted' }, t('ob.known')),
        h('a', { class: 'btn block', href: '#/placement' }, t('plc.title')),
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
