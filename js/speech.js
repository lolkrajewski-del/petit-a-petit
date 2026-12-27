// Text-to-speech (listening) and speech recognition (speaking), using the browser's
// built-in Web Speech API. Voices come from the device: iPhone/Mac and Chrome have
// good French and Italian voices. Using several voices ("vary") gives the listening variety that
// High Variability Phonetic Training relies on.
import { settings } from './store.js';

const synth = typeof window !== 'undefined' ? window.speechSynthesis : undefined;
let voices = [];
let voiceRe = /^fr([-_]|$)/i;
let bcp47 = 'fr-FR';

// Apple's Eloquence voices (Eddy, Flo, Grandma… and Jacques, its French "Reed") are 1990s formant synthesisers: robotic, and some
// browsers quietly play them with the system's English voice. The others are joke voices. They are
// kept for anyone who picks one by hand, but never chosen automatically.
const POOR_VOICE =
  /^(eddy|flo|grandma|grandpa|jacques|reed|rocko|sandy|shelley|albert|bad news|bahh|bells|boing|bubbles|cellos|good news|jester|organ|superstar|trinoids|whisper|wobble|zarvox)\b|eloquence/i;

const sameLocale = (v, tag) => v.lang.replace('_', '-').toLowerCase() === tag.toLowerCase();

/** How suitable a voice is for the course: below 0 means robotic or a novelty. */
export function scoreVoice(v, tag) {
  if (POOR_VOICE.test(v.name) || /eloquence/i.test(v.voiceURI ?? '')) return -10;
  let s = 0;
  if (sameLocale(v, tag)) s += 4; // fr-FR before fr-CA, it-IT before it-CH
  if (/premium|enhanced|natural|neural/i.test(`${v.name} ${v.voiceURI ?? ''}`)) s += 3;
  if (/google/i.test(v.name)) s += 2;
  if (v.localService) s += 1;
  return s;
}

/** The device's voices for a language, best first (the sort is stable, so ties keep the device's order). */
export function rankVoices(list, re, tag) {
  return list
    .filter((v) => re.test(v.lang))
    .map((v) => [v, scoreVoice(v, tag)])
    .sort((a, b) => b[1] - a[1])
    .map(([v]) => v);
}

/** Voices for "Vary voices": the natural ones, in the main accent when there are at least two. */
export function varyPool(ranked, tag) {
  const good = ranked.filter((v) => scoreVoice(v, tag) >= 0);
  const main = good.filter((v) => sameLocale(v, tag));
  return main.length >= 2 ? main : good.length ? good : ranked;
}

/** Switch to the course language, e.g. (/^it([-_]|$)/i, 'it-IT'). */
export function setVoiceLanguage(re, tag) {
  voiceRe = re;
  bcp47 = tag;
  loadVoices();
}

function loadVoices() {
  if (!synth) return;
  voices = rankVoices(synth.getVoices(), voiceRe, bcp47);
}

if (synth) {
  loadVoices();
  synth.addEventListener?.('voiceschanged', loadVoices);
}

export const canSpeak = () => !!synth;
/** Voices for the course language, best first. */
export const targetVoices = () => voices;

/** Chrome lists its voices a moment after the page loads. Resolves once they are there (or after `ms`). */
export function voicesReady(ms = 1500) {
  if (!synth || synth.getVoices().length) return Promise.resolve();
  return new Promise((resolve) => {
    const t0 = Date.now();
    const tick = () => {
      if (synth.getVoices().length || Date.now() - t0 > ms) {
        loadVoices();
        resolve();
      } else setTimeout(tick, 100);
    };
    tick();
  });
}

function pickVoice(mode) {
  if (!voices.length) loadVoices();
  if (!voices.length) return null;
  if (mode === 'vary') {
    const pool = varyPool(voices, bcp47);
    return pool[Math.floor(Math.random() * pool.length)];
  }
  if (mode && mode !== 'auto') return voices.find((v) => v.name === mode) ?? voices[0];
  return voices[0];
}

/** Text as it should be read aloud: "grand / grande" → "grand, grande", no brackets. */
export function speakable(text) {
  return String(text)
    .replace(/\s*\/\s*/g, ', ')
    .replace(/[{}()[\]…]/g, ' ')
    .replace(/\s+/g, ' ')
    .trim();
}

/** `n` people talking: a voice of their own for each as far as the device has them, else another pitch. */
export function cast(n) {
  if (!voices.length) loadVoices();
  const pool = varyPool(voices, bcp47);
  return Array.from({ length: n }, (_, i) => ({ voice: pool[i % pool.length]?.name, pitch: [1, 0.8, 1.25, 0.9][Math.floor(i / Math.max(1, pool.length)) % 4] }));
}

let warnedNoVoice = false;

/** Speak text in the course language. Resolves when finished (or immediately if speech is unavailable). */
export function speak(text, opts = {}) {
  if (!synth || !text) return Promise.resolve();
  const st = settings();
  synth.cancel();
  const voice = pickVoice(opts.voice ?? st.voice);
  if (!voice && synth.getVoices().length) {
    // The device has voices, but none for this language: the browser would read the text with an
    // English (or Polish) voice and teach the wrong sounds. Stay silent and say why, once.
    if (!warnedNoVoice) window.dispatchEvent(new CustomEvent('app:novoice'));
    warnedNoVoice = true;
    return Promise.resolve();
  }
  const u = new SpeechSynthesisUtterance(speakable(text));
  u.lang = bcp47;
  if (voice) {
    u.voice = voice;
    u.lang = voice.lang;
  }
  u.rate = opts.rate ?? (opts.slow ? Math.min(0.65, st.rate) : st.rate);
  if (opts.pitch) u.pitch = opts.pitch;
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

let stopCurrent = null; // ends the recognition that is running

/** Turn the microphone off. Whoever was listening gets no transcripts, not an error. */
export function stopListening() {
  stopCurrent?.();
}

/** Listen once in the course language. Resolves with an array of possible transcripts. */
export function listen({ timeout = 8000 } = {}) {
  if (!Recognition) return Promise.reject(new Error('Speech recognition is not supported in this browser'));
  stopSpeaking();
  stopListening();
  return new Promise((resolve, reject) => {
    const rec = new Recognition();
    rec.lang = bcp47;
    rec.interimResults = false;
    rec.maxAlternatives = 5;
    let results = [];
    const timer = setTimeout(() => rec.stop(), timeout);
    const stop = () => {
      ended();
      resolve([]);
      rec.abort();
    };
    const ended = () => {
      clearTimeout(timer);
      if (stopCurrent === stop) stopCurrent = null;
    };
    stopCurrent = stop;
    rec.onresult = (e) => {
      for (const res of e.results) for (const alt of res) results.push(alt.transcript);
    };
    rec.onerror = (e) => {
      ended();
      if (e.error === 'no-speech') resolve([]);
      else reject(new Error(e.error));
    };
    rec.onend = () => {
      ended();
      resolve(results);
    };
    try {
      rec.start();
    } catch (e) {
      ended();
      reject(e);
    }
  });
}
