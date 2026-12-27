// Tiny DOM toolkit and shared UI pieces.
import { speak, stopSpeaking, canListen, listen } from './speech.js';
import { settings } from './store.js';
import { t } from './i18n.js';
import { genderOf, LANG, COURSE } from './content.js';
import { speechMatches } from './check.js';
import { icon } from './icons.js';

export function h(tag, props, ...children) {
  const el = document.createElement(tag);
  for (const [k, v] of Object.entries(props ?? {})) {
    if (v == null || v === false) continue;
    if (k === 'class') el.className = v;
    else if (k === 'html') el.innerHTML = v;
    else if (k === 'style' && typeof v === 'object') Object.assign(el.style, v);
    else if (k.startsWith('on') && typeof v === 'function') el.addEventListener(k.slice(2).toLowerCase(), v);
    else if (k === 'value' || k === 'checked' || k === 'disabled' || k === 'selected') el[k] = v;
    else el.setAttribute(k, v === true ? '' : v);
  }
  for (const c of children.flat(Infinity)) {
    if (c == null || c === false) continue;
    el.append(c instanceof Node ? c : document.createTextNode(String(c)));
  }
  return el;
}

export function clear(el) {
  while (el.firstChild) el.firstChild.remove();
  return el;
}

export function shuffle(arr) {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
}

export const sample = (arr) => arr[Math.floor(Math.random() * arr.length)];

let toastTimer;
export function toast(msg, ms = 2600) {
  let el = document.getElementById('toast');
  if (!el) {
    el = h('div', { id: 'toast', role: 'status' });
    document.body.append(el);
  }
  el.textContent = msg;
  el.classList.add('show');
  clearTimeout(toastTimer);
  toastTimer = setTimeout(() => el.classList.remove('show'), ms);
}

/** Smooth, unless the device asks for less motion. */
const scrollMode = () => (window.matchMedia?.('(prefers-reduced-motion: reduce)').matches ? 'auto' : 'smooth');

/**
 * Bring something that just appeared into view, moving the page as little as possible: enough to
 * read its first lines, not all of it. Its buttons stick to the bottom of the screen anyway.
 */
export function revealTop(el, lines = 250) {
  // Where it will be, not where it is: it may still be sliding in.
  const top = el.offsetTop + (el.offsetParent?.getBoundingClientRect().top ?? 0);
  const height = el.offsetHeight;
  const hidden = top + Math.min(height, lines) - window.innerHeight;
  if (hidden > 0) window.scrollBy({ top: hidden, behavior: scrollMode() });
}

/** A yes/no question in the app's own style. Resolves to true or false. */
export function confirmDialog(message, { ok, danger = false }) {
  if (typeof HTMLDialogElement === 'undefined') return Promise.resolve(window.confirm(message));
  return new Promise((resolve) => {
    const close = (value) => () => dialog.close(value);
    const dialog = h(
      'dialog',
      { class: 'dialog', 'aria-labelledby': 'dialog-text' },
      h('p', { id: 'dialog-text' }, message),
      h(
        'div',
        { class: 'dialog-actions' },
        h('button', { class: 'btn', type: 'button', onclick: close('') }, t('ui.cancel')),
        h('button', { class: `btn primary ${danger ? 'destructive' : ''}`, type: 'button', onclick: close('ok') }, ok),
      ),
    );
    dialog.addEventListener('click', (e) => e.target === dialog && dialog.close('')); // outside the box
    // Leaving the screen (the browser's Back) answers "no".
    const leave = () => dialog.close('');
    window.addEventListener('hashchange', leave);
    dialog.addEventListener('close', () => {
      window.removeEventListener('hashchange', leave);
      dialog.remove();
      resolve(dialog.returnValue === 'ok');
    });
    document.body.append(dialog);
    dialog.showModal();
  });
}

/** Something is open on top of the screen: what is underneath has to wait. */
export const isCovered = () => document.querySelector('dialog[open]') !== null;

/**
 * Something to read over an exercise. It covers the screen while the exercise waits underneath exactly as
 * it was left; the bar at the bottom, the phone's own Back and Escape all lead back to it.
 * next: () => … also offers to go straight on from here.
 */
export function readOver(content, { back = t('e.back'), next = null } = {}) {
  let open = true;
  const shut = () => {
    if (!open) return false;
    open = false;
    window.removeEventListener('popstate', shut);
    window.removeEventListener('hashchange', shut);
    stopSpeaking();
    dialog.close?.(); // also returns the focus to the button that opened it
    dialog.remove();
    return true;
  };
  // Closed here, not with Back: take the step added below out of the history again.
  const leave = () => shut() && history.state?.over && history.back();
  const body = h('div', { class: 'over-body', tabindex: '-1', autofocus: true }, content);
  const dialog = h(
    'dialog',
    { class: 'over', 'aria-label': t('e.more') },
    body,
    h(
      'div',
      { class: 'action-bar' },
      h('button', { class: `btn ${next ? '' : 'primary big'} over-back`, type: 'button', onclick: leave }, back),
      next
        ? h('button', {
            class: 'btn primary main',
            type: 'button',
            onclick: () => {
              leave();
              next();
            },
          }, t('s.continue'))
        : null,
    ),
  );
  dialog.addEventListener('cancel', (e) => {
    e.preventDefault();
    leave();
  });
  dialog.addEventListener('close', leave); // closed by the browser itself
  stopSpeaking();
  document.body.append(dialog);
  // A step of its own in the history, at the same address: Back closes this instead of ending the exercise.
  history.pushState({ over: true }, '');
  window.addEventListener('popstate', shut);
  window.addEventListener('hashchange', shut);
  if (dialog.showModal) dialog.showModal();
  else dialog.setAttribute('open', ''); // older browsers: the stylesheet covers the screen
  body.focus({ preventScroll: true });
}

/** 🔊 button that speaks French text. */
export function speakBtn(text, { slow = false, label, cls = '' } = {}) {
  return h(
    'button',
    {
      class: `icon-btn speak ${cls}`,
      type: 'button',
      'aria-label': label ?? t(slow ? 'ui.playSlow' : 'ui.play', { text }),
      onclick: (e) => {
        e.stopPropagation();
        speak(text, { slow });
      },
    },
    slow ? '🐢' : icon('sound'),
  );
}

/**
 * How many letters the longest line of a text has when it is set as large as it fits (long texts
 * go over two or three lines). The stylesheet turns it into a font size.
 */
export function fit(text) {
  const s = String(text);
  const width = (x) => x.length + (x.match(/[mwωμ]/gi)?.length ?? 0) * 0.5; // these are half as wide again
  const longest = Math.max(...s.split(/\s+/).map(width));
  const lines = s.length <= 13 ? 1 : s.length <= 28 ? 2 : 3;
  return `--n:${Math.max(3, longest, lines === 1 ? width(s) : Math.ceil(width(s) / lines) + lines)}`;
}

/** Word styled by gender (blue = masculine, red = feminine, purple = neuter). */
export function frWord(item, cls = '') {
  const g = genderOf(item);
  return h('span', { class: `fr ${g ? `g-${g}` : ''} ${cls}`, lang: LANG, style: fit(item.fr) }, item.fr);
}

export function genderTag(item) {
  const g = genderOf(item);
  if (!g) return null;
  const plural = item.type.endsWith('pl');
  // Polish plurals don't follow the singular genders: just "pl." there.
  if (plural && COURSE.pluralTag) return h('span', { class: 'tag' }, COURSE.pluralTag);
  return h('span', { class: `tag g-${g}` }, ({ m: 'masc.', f: 'fem.', n: 'neut.' })[g], plural ? ' pl.' : '');
}

/** Translation mode, falling back to Polish when there is no English (or vice versa). */
function transMode(obj) {
  const mode = settings().transLang;
  if (!obj.en) return 'pl';
  if (!obj.pl) return 'en';
  return mode;
}

/** Translation of an item according to the user's preference. */
export function meaning(item) {
  const mode = transMode(item);
  if (mode === 'en') return item.en;
  if (mode === 'pl') return item.pl;
  return `${item.pl} · ${item.en}`;
}

/** Meaning rendered as main + secondary line. */
export function meaningEl(item, cls = '') {
  const mode = transMode(item);
  const main = mode === 'en' ? item.en : item.pl;
  return h('span', { class: `meaning ${cls}`, style: fit(main) }, h('span', {}, main), mode === 'both' ? h('small', {}, item.en) : null);
}

/** { en, pl } split into a main line and an optional secondary line. */
export function meaningParts(item) {
  const mode = transMode(item);
  if (mode === 'both') return { main: item.pl, sub: item.en };
  return { main: mode === 'en' ? item.en : item.pl };
}

export const exampleTranslation = (ex) => meaning(ex);

/** The sentence to put into the other language, set large: the learner's first language, then the second. */
export const bigSentence = (ex) => meaningEl(ex, 'sentence big');

/** A row of buttons that insert accented letters into an input (mobile keyboards hide them). */
export function accentBar(input) {
  return h(
    'div',
    { class: 'accents', role: 'group', 'aria-label': t('ui.accents') },
    COURSE.accents.map((ch) =>
      h(
        'button',
        {
          type: 'button',
          tabindex: '-1',
          onmousedown: (e) => e.preventDefault(),
          onclick: () => {
            const c = ch === '’' ? "'" : ch;
            const start = input.selectionStart ?? input.value.length;
            const end = input.selectionEnd ?? input.value.length;
            input.value = input.value.slice(0, start) + c + input.value.slice(end);
            input.setSelectionRange(start + 1, start + 1);
            input.focus();
            input.dispatchEvent(new Event('input'));
          },
        },
        ch,
      ),
    ),
  );
}

/**
 * Multiple choice. options: [{ main, sub?, fr? }]; calls onAnswer(correct, index) once.
 * Returns { el, choose(index) } so keyboard shortcuts can pick options.
 */
export function multipleChoice({ options, correct, onAnswer }) {
  let answered = false;
  const buttons = options.map((opt, i) =>
    h(
      'button',
      { class: 'option', type: 'button', onclick: () => choose(i) },
      h('span', { class: 'key' }, String(i + 1)),
      h('span', { class: 'opt-text', lang: opt.fr ? LANG : null }, opt.main, opt.sub ? h('small', {}, opt.sub) : null),
    ),
  );
  function choose(i) {
    if (answered || i < 0 || i >= buttons.length) return;
    answered = true;
    buttons.forEach((b, j) => {
      b.disabled = true;
      if (j === correct) b.classList.add('correct');
      else if (j === i) b.classList.add('wrong');
    });
    onAnswer(i === correct, i);
  }
  return { el: h('div', { class: 'options' }, buttons), choose };
}

/** Text answer with accent bar. onSubmit(value) is called on Enter / Check. */
export function typedAnswer({ onSubmit, placeholder = '', hint = null, onHint }) {
  const input = h('input', {
    class: 'answer-input',
    type: 'text',
    lang: LANG,
    autocomplete: 'off',
    autocapitalize: 'off',
    autocorrect: 'off',
    spellcheck: 'false',
    placeholder,
    enterkeyhint: 'done',
  });
  const hintLine = h('div', { class: 'hint-line' });
  let submitted = false;
  const submit = () => {
    if (submitted) return;
    submitted = true;
    input.disabled = true;
    onSubmit(input.value);
  };
  input.addEventListener('keydown', (e) => {
    if (e.key === 'Enter') {
      e.preventDefault();
      e.stopPropagation();
      submit();
    }
  });
  const actions = h(
    'div',
    { class: 'row gap answer-row' },
    hint
      ? h(
          'button',
          {
            class: 'btn ghost small',
            type: 'button',
            onclick: (e) => {
              hintLine.textContent = hint;
              e.currentTarget.remove();
              onHint?.();
              input.focus();
            },
          },
          t('s.hint'),
        )
      : null,
    h('button', { class: 'btn primary', type: 'button', onclick: submit }, t('s.check')),
  );
  const el = h('div', { class: 'typed' }, input, accentBar(input), hintLine, actions);
  setTimeout(() => input.focus({ preventScroll: true }), 60);
  return { el, input, submit };
}

/** 🎤 "Say it" control for the production effect. */
export function sayIt(expected) {
  if (!settings().speaking || !canListen()) return null;
  const out = h('span', { class: 'say-result' });
  const btn = h(
    'button',
    {
      class: 'btn ghost small',
      type: 'button',
      onclick: async () => {
        btn.disabled = true;
        out.textContent = t('fb.listening');
        out.className = 'say-result';
        try {
          const heard = await listen();
          if (speechMatches(heard, expected)) {
            out.textContent = `✓ ${t('fb.sayGood')}`;
            out.classList.add('ok');
          } else {
            out.textContent = heard.length ? `${t('fb.heard')}: “${heard[0]}” — ${t('fb.sayAgain')}` : t('fb.sayAgain');
            out.classList.add('meh');
          }
        } catch {
          out.textContent = t('fb.micError');
        }
        btn.disabled = false;
      },
    },
    t('fb.sayIt'),
  );
  return h('div', { class: 'say-it', role: 'status' }, btn, out);
}

/** Text from the lessons: every <b class="say"> can be tapped to hear it, and a wide table scrolls by itself, not with the page. */
export function wireSayables(root) {
  root.querySelectorAll('table').forEach((table) => {
    const box = h('div', { class: 'table-scroll' });
    table.replaceWith(box);
    box.append(table);
  });
  root.querySelectorAll('.say').forEach((el) => {
    el.setAttribute('role', 'button');
    el.setAttribute('tabindex', '0');
    el.setAttribute('lang', LANG);
    const text = el.dataset.say ?? el.textContent;
    el.addEventListener('click', () => speak(text));
    el.addEventListener('keydown', (e) => {
      if (e.key !== 'Enter' && e.key !== ' ') return;
      e.preventDefault();
      speak(text);
    });
  });
}

export function progressBar(fraction, cls = '') {
  return h('div', { class: `progress ${cls}` }, h('div', { class: 'bar', style: { width: `${Math.round(Math.min(1, Math.max(0, fraction)) * 100)}%` } }));
}

export function card(...children) {
  return h('section', { class: 'card' }, ...children);
}

/** The top of a screen: its title on the course's colour. An emoji in front of the title becomes the picture. */
export function pageHeader(title, { back } = {}) {
  const [, picture, text] = title.match(/^(\p{Extended_Pictographic}\S*)\s+(.+)$/u) ?? [null, null, title];
  return h(
    'header',
    { class: 'page-header flood' },
    back ? h('a', { class: 'back', href: back }, t('c.back')) : null,
    picture ? h('span', { class: 'picture', 'aria-hidden': 'true' }, picture) : null,
    h('h1', { style: fit(text) }, text),
  );
}
