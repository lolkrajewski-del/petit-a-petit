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
  const tag = document.activeElement?.tagName;
  const typing = tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT';
  if (typing && e.key !== 'Enter') return;
  if (typing && !document.activeElement.disabled) return;
  keyHandler(e);
});
