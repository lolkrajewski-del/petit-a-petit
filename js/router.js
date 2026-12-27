// Hash router helpers shared by views (kept separate from app.js to avoid import cycles).

let keyHandler = null;

export function setKeyHandler(fn) {
  keyHandler = fn;
}

export function navigate(hash) {
  if (location.hash === hash) window.dispatchEvent(new HashChangeEvent('hashchange'));
  else location.hash = hash;
}

document.addEventListener('keydown', (e) => {
  if (!keyHandler || e.metaKey || e.ctrlKey || e.altKey) return;
  if (document.querySelector('dialog[open]')) return; // the keys belong to what is on top
  const tag = document.activeElement?.tagName;
  const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
  if (typing && e.key !== 'Enter') return;
  if (typing && !document.activeElement.disabled) return;
  // Someone moving with the Tab key: Enter and Space press the button they are on, not the default one.
  if ((e.key === 'Enter' || e.key === ' ') && document.activeElement?.matches('button:focus-visible, a:focus-visible, summary:focus-visible, [role=button]:focus-visible')) return;
  keyHandler(e);
});
