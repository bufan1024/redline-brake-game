import test from 'node:test';
import assert from 'node:assert/strict';
import { challengeTarget, shareScore } from './challenge.mjs';

const run = { phase: 'success', elapsed: 4.1679, reaction: 0.0813 };
const url = 'https://bufan1024.github.io/redline-brake-game/#t=4168';

test('only an integer millisecond target within the time limit is accepted', () => {
  assert.equal(challengeTarget(new URL(url).hash), 4168);
  assert.equal(challengeTarget('#t=30000'), 30000);
  for (const hash of ['', '#t=0', '#t=-1', '#t=30001', '#t=4.168', '#t=1e3', '#t=100&x=1']) {
    assert.equal(challengeTarget(hash), null);
  }
});

test('share uses the current score, and cancellation never writes the clipboard', async () => {
  const calls = [];
  const api = {
    share(data) { calls.push(data); throw new DOMException('Cancelled', 'AbortError'); },
    clipboard: { writeText(text) { calls.push(text); } },
  };
  await shareScore({ ...run, phase: 'failed' }, api);
  await shareScore(run, api);
  assert.equal(calls.length, 1);
  assert.equal(calls[0].url, url);
  assert.match(calls[0].text, /4\.168.*0\.081/);
  assert.ok(!calls[0].text.includes(url));
});

test('fallbacks provide identical text with a single playable link', async () => {
  let copied;
  const api = {
    share() { throw new Error('Unavailable'); },
    clipboard: { writeText(text) { copied = text; } },
  };
  assert.deepEqual(await shareScore(run, api), { copied: true });
  assert.equal(copied.split(url).length, 2);
  assert.deepEqual(await shareScore(run, {}), { manual: copied });
});
