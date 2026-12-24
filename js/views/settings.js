// Settings, voice test and backup.
import { h, clear, pageHeader, toast, confirmDialog } from '../ui.js';
import { icon } from '../icons.js';
import { t } from '../i18n.js';
import { settings, updateSettings, exportData, importData, resetAll } from '../store.js';
import { speak, targetVoices, canListen, canSpeak, voicesReady } from '../speech.js';
import { segmented, LANG_NAMES, langName } from './home.js';
import { COURSE } from '../content.js';
import { COURSES, switchCourse } from '../course.js';
import { applyTheme } from '../theme.js';
import { navigate } from '../router.js';
import { assumedByUnit } from '../placement.js';

export function renderSettings(root) {
  clear(root);
  const st = settings();
  const rerender = () => renderSettings(root);
  const set = (patch, redraw = false) => {
    updateSettings(patch);
    if (redraw) rerender();
  };
  const field = (label, control, hint) => h('div', { class: 'field' }, h('div', { class: 'label' }, label), control, hint ? h('div', { class: 'muted small hint' }, hint) : null);
  const toggle = (label, key) =>
    h(
      'label',
      { class: 'toggle' },
      h('span', {}, label),
      h('input', { type: 'checkbox', role: 'switch', checked: st[key], onchange: (e) => set({ [key]: e.target.checked }) }),
    );

  const voices = targetVoices();
  // Chrome lists its voices a moment after loading: redraw once they arrive.
  if (!voices.length && canSpeak()) voicesReady().then(() => targetVoices().length && root.isConnected && location.hash.startsWith('#/settings') && rerender());
  const voiceSelect = h(
    'select',
    { onchange: (e) => set({ voice: e.target.value }) },
    h('option', { value: 'auto', selected: st.voice === 'auto' }, voices.length ? `${t('set.voiceAuto')} (${voices[0].name})` : t('set.voiceAuto')),
    voices.length > 1 ? h('option', { value: 'vary', selected: st.voice === 'vary' }, t('set.voiceVary')) : null,
    voices.map((v) => h('option', { value: v.name, selected: st.voice === v.name }, `${v.name} (${v.lang})`)),
  );
  const rateOut = h('output', {}, `${st.rate.toFixed(2)}×`);
  const retOut = h('output', {}, `${Math.round(st.retention * 100)}%`);

  const fileInput = h('input', {
    type: 'file',
    accept: 'application/json,.json',
    hidden: true,
    onchange: async (e) => {
      const file = e.target.files?.[0];
      if (!file) return;
      try {
        importData(await file.text());
        applyTheme();
        toast(t('set.imported'));
        rerender();
      } catch {
        toast(t('set.importFail'));
      }
    },
  });

  root.append(
    pageHeader(t('nav.settings')),
    h(
      'section',
      { class: 'card' },
      field(
        t('set.course'),
        h(
          'div',
          { class: 'course-list' },
          COURSES.map((c) =>
            h(
              'button',
              {
                class: `btn course-btn ${c.id === COURSE.id ? 'on' : ''}`,
                type: 'button',
                'aria-pressed': String(c.id === COURSE.id),
                onclick: () => c.id !== COURSE.id && switchCourse(c.id),
              },
              h('span', { class: 'emoji' }, c.flag),
              h('span', { class: 'grow' }, c.native),
              c.id === COURSE.id ? h('span', { 'aria-hidden': 'true' }, '✓') : '',
            ),
          ),
        ),
        t('set.courseHint'),
      ),
      field(t('set.level'), h('a', { class: 'btn block', href: '#/placement' }, '🎯 ', t('plc.title')), t('set.levelHint')),
      assumedByUnit().some((ids) => ids.length)
        ? field(t('plc.backCard'), h('a', { class: 'btn block', href: '#/placement/back' }, '↩️ ', t('plc.backTitle')), t('set.backHint'))
        : null,
    ),
    h(
      'section',
      { class: 'card' },
      COURSE.uiLangs.length < 2 ? null : field(
        t('set.uiLang'),
        segmented(
          COURSE.uiLangs.map((l) => [l, LANG_NAMES[l]]),
          st.uiLang,
          (v) => {
            set({ uiLang: v });
            document.documentElement.lang = v;
            window.dispatchEvent(new Event('app:relabel'));
            rerender();
          },
        ),
      ),
      COURSE.transLangs.length < 2 ? null : field(
        t('set.trans'),
        segmented(
          COURSE.transLangs.map((l) => [l, l === 'both' ? t('ob.both') : langName(l)]),
          st.transLang,
          (v) => set({ transLang: v }, true),
        ),
      ),
      toggle(t('set.quick'), 'quick'),
      h('p', { class: 'muted small toggle-hint' }, t('set.quickHint')),
      field(
        t('set.newPerDay'),
        segmented(
          [5, 10, 15, 20, 30].map((n) => [n, String(n)]),
          st.newPerDay,
          (v) => set({ newPerDay: Number(v) }, true),
        ),
        t('ob.goalHint'),
      ),
      field(
        t('set.retention'),
        h(
          'div',
          { class: 'row gap' },
          h('input', {
            type: 'range',
            min: '0.8',
            max: '0.95',
            step: '0.01',
            value: String(st.retention),
            class: 'grow',
            oninput: (e) => (retOut.textContent = `${Math.round(Number(e.target.value) * 100)}%`),
            onchange: (e) => set({ retention: Number(e.target.value) }),
          }),
          retOut,
        ),
        t('set.retentionHint'),
      ),
    ),
    h(
      'section',
      { class: 'card' },
      field(
        t('set.voice'),
        h('div', { class: 'row gap' }, voiceSelect, h('button', { class: 'btn', type: 'button', onclick: () => speak(COURSE.voiceTest) }, icon('sound'), t('set.test'))),
        voices.length ? h('details', {}, h('summary', {}, t('set.voices', { n: voices.length })), t('set.voiceTip')) : t('snd.noVoice'),
      ),
      field(
        t('set.rate'),
        h(
          'div',
          { class: 'row gap' },
          h('input', {
            type: 'range',
            min: '0.6',
            max: '1.2',
            step: '0.05',
            value: String(st.rate),
            class: 'grow',
            oninput: (e) => (rateOut.textContent = `${Number(e.target.value).toFixed(2)}×`),
            onchange: (e) => {
              set({ rate: Number(e.target.value) });
              speak(COURSE.rateTest);
            },
          }),
          rateOut,
        ),
      ),
      toggle(t('set.autoplay'), 'autoplay'),
      canListen() ? toggle(t('set.speaking'), 'speaking') : null,
      field(
        t('set.theme'),
        segmented(
          [
            ['auto', t('set.themeAuto')],
            ['light', t('set.themeLight')],
            ['dark', t('set.themeDark')],
          ],
          st.theme,
          (v) => {
            set({ theme: v }, true);
            applyTheme();
          },
        ),
      ),
    ),
    h(
      'section',
      { class: 'card' },
      h('h3', {}, t('set.data')),
      h('p', { class: 'muted small' }, t('set.dataHint')),
      h(
        'div',
        { class: 'row gap wrap' },
        h(
          'button',
          {
            class: 'btn',
            type: 'button',
            onclick: () => {
              const blob = new Blob([exportData()], { type: 'application/json' });
              const a = h('a', { href: URL.createObjectURL(blob), download: `petit-a-petit-${new Date().toISOString().slice(0, 10)}.json` });
              document.body.append(a);
              a.click();
              a.remove();
              setTimeout(() => URL.revokeObjectURL(a.href), 1000);
            },
          },
          '⬇️ ',
          t('set.export'),
        ),
        h('button', { class: 'btn', type: 'button', onclick: () => fileInput.click() }, '⬆️ ', t('set.import')),
        fileInput,
      ),
      h(
        'button',
        {
          class: 'btn danger ghost',
          type: 'button',
          onclick: async () => {
            if (!(await confirmDialog(t('set.resetConfirm'), { ok: t('set.reset'), danger: true }))) return;
            resetAll();
            applyTheme();
            navigate('#/');
          },
        },
        '🗑️ ',
        t('set.reset'),
      ),
    ),
    h('p', { class: 'center' }, h('a', { href: '#/science' }, '🔬 ', t('set.science'))),
    h('p', { class: 'center muted small' }, COURSE.app),
  );
}
