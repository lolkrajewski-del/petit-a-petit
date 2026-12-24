// Light / dark theme from the user's setting (auto follows the device).
import { settings } from './store.js';

const media = typeof window !== 'undefined' ? window.matchMedia?.('(prefers-color-scheme: dark)') : null;

export function applyTheme() {
  const pref = settings().theme;
  document.documentElement.dataset.theme = pref === 'dark' || (pref === 'auto' && media?.matches) ? 'dark' : 'light';
  tintBrowser();
}

/** The browser's own bar takes the colour at the top of the screen. */
export function tintBrowser() {
  const top = document.querySelector('.flood-top, .page-header') ?? document.body;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', getComputedStyle(top).backgroundColor);
}

media?.addEventListener?.('change', applyTheme);
