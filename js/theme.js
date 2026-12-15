// Light / dark theme from the user's setting (auto follows the device).
import { settings } from './store.js';

const media = typeof window !== 'undefined' ? window.matchMedia?.('(prefers-color-scheme: dark)') : null;

export function applyTheme() {
  const pref = settings().theme;
  const dark = pref === 'dark' || (pref === 'auto' && media?.matches);
  const root = document.documentElement;
  if (pref === 'auto') delete root.dataset.theme;
  else root.dataset.theme = pref;
  document.querySelector('meta[name="theme-color"]')?.setAttribute('content', dark ? '#14161c' : '#fbf8f3');
}

media?.addEventListener?.('change', applyTheme);
