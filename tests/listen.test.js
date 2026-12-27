// Speech recognition: it can be turned off at any moment, and only real faults count as errors.
import { test } from 'node:test';
import assert from 'node:assert/strict';
import './_env.js';

const running = [];
class FakeRecognition {
  start() {
    running.push(this);
  }
  stop() {
    this.onend?.();
  }
  abort() {
    this.aborted = true;
    this.onerror?.({ error: 'aborted' });
    this.onend?.();
  }
}
globalThis.window = { SpeechRecognition: FakeRecognition };
const { listen, stopListening } = await import('../js/speech.js');
const heard = (text) => ({ results: [[{ transcript: text }]] });

test('turning the microphone off ends the recognition without an error', async () => {
  const result = listen();
  stopListening();
  assert.deepEqual(await result, []);
  assert.ok(running.at(-1).aborted);
  stopListening(); // nothing is running: nothing happens
});

test('what was heard comes back, and a new start ends the one before', async () => {
  const first = listen();
  const second = listen();
  assert.deepEqual(await first, []);
  running.at(-1).onresult(heard('buongiorno'));
  running.at(-1).onend();
  assert.deepEqual(await second, ['buongiorno']);
});

test('silence is no result, a fault is an error', async () => {
  const silent = listen();
  running.at(-1).onerror({ error: 'no-speech' });
  assert.deepEqual(await silent, []);
  const broken = listen();
  running.at(-1).onerror({ error: 'network' });
  await assert.rejects(broken, /network/);
});
