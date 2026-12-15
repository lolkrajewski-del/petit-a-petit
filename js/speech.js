// Text-to-speech (listening) and speech recognition (speaking), using the browser's
// built-in Web Speech API. Voices come from the device: iPhone/Mac and Chrome have
// good French and Italian voices. Using several voices ("vary") gives the listening variety that
// High Variability Phonetic Training relies on.
import { settings } from './store.js';

const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined;
let voices = [];
let voiceRe = /^fr([-_]|$)/i;
let bcp47 = 'fr-FR';

/** Switch to the course language, e.g. (/^it([-_]|$)/i, 'it-IT'). */
export function setVoiceLanguage(re, tag) {
  voiceRe = re;
  bcp47 = tag;
  loadVoices();
}

function loadVoices() {
  if (!synth) return;
  voices = synth
    .getVoices()
    .filter((v) => voiceRe.test(v.lang))
    .sort((a, b) => score(b) - score(a));
}

function score(v) {
  let s = 0;
  if (v.lang.replace('_', '-').toLowerCase() === bcp47.toLowerCase()) s += 4;
  if (/premium|enhanced|natural|neural/i.test(v.name)) s += 3;
  if (/google/i.test(v.name)) s += 2;
  if (v.localService) s += 1;
  if (/eloquence|grandma|grandpa|rocko|shelley|sandy|flo|reed/i.test(v.name)) s -= 5; // novelty voices
  return s;
}

if (synth) {
  loadVoices();
  synth.addEventListener?.('voiceschanged', loadVoices);
}

export const canSpeak = () => !!synth;
/** Voices for the course language, best first. */
export const targetVoices = () => voices;

function pickVoice(mode) {
  if (!voices.length) loadVoices();
  if (!voices.length) return null;
  if (mode === 'vary') {
    const good = voices.filter((v) => score(v) >= 0);
    const pool = good.length ? good : voices;
    return pool[Math.floor(Math.random() * pool.length)];
  }
  if (mode && mode !== 'auto') return voices.find((v) => v.name === mode) ?? voices[0];
  return voices[0];
}

/** Text as it should be read aloud: "grand / grande" → "grand, grande", no brackets. */
export function speakable(text) {
  return String(text)
    .replace(/\s*\/\s*/g, ', ')
    .replace(/[{}()…]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** Speak text in the course language. Resolves when finished (or immediately if speech is unavailable). */
export function speak(text, opts = {}) {
  if (!synth || !text) return Promise.resolve();
  const st = settings();
  synth.cancel();
  const u = new SpeechSynthesisUtterance(speakable(text));
  u.lang = bcp47;
  const voice = pickVoice(opts.voice ?? st.voice);
  if (voice) {
    u.voice = voice;
    u.lang = voice.lang;
  }
  u.rate = opts.rate ?? (opts.slow ? Math.min(0.65, st.rate) : st.rate);
  return new Promise((resolve) => {
    let done = false;
    const finish = () => {
      if (!done) {
        done = true;
        resolve();
      }
    };
    u.onend = finish;
    u.onerror = finish;
    setTimeout(finish, 2500 + text.length * 180); // safety net for browsers that never fire onend
    synth.speak(u);
  });
}

export function stopSpeaking() {
  synth?.cancel();
}

// ---- Speech recognition ----
const Recognition = typeof window !== 'undefined' ? window.SpeechRecognition || window.webkitSpeechRecognition : undefined;

export const canListen = () => !!Recognition;

/** Listen once in the course language. Resolves with an array of possible transcripts. */
export function listen({ timeout = 8000 } = {}) {
  if (!Recognition) return Promise.reject(new Error('Speech recognition is not supported in this browser'));
  stopSpeaking();
  return new Promise((resolve, reject) => {
    const rec = new Recognition();
    rec.lang = bcp47;
    rec.interimResults = false;
    rec.maxAlternatives = 5;
    let results = [];
    const timer = setTimeout(() => rec.stop(), timeout);
    rec.onresult = (e) => {
      for (const res of e.results) for (const alt of res) results.push(alt.transcript);
    };
    rec.onerror = (e) => {
      clearTimeout(timer);
      if (e.error === 'no-speech') resolve([]);
      else reject(new Error(e.error));
    };
    rec.onend = () => {
      clearTimeout(timer);
      resolve(results);
    };
    try {
      rec.start();
    } catch (e) {
      clearTimeout(timer);
      reject(e);
    }
  });
}
