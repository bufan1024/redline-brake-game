import test from 'node:test';
import assert from 'node:assert/strict';
import { challengeTarget, scoreCardData, recordCardData } from './challenge.mjs';

const run = { phase: 'success', elapsed: 4.1679, reaction: 0.0813, distance: 67.68, peakForce: 1354.3 };
const url = 'https://bufan1024.github.io/redline-brake-game/#t=4168';

test('only an integer millisecond target within the time limit is accepted', () => {
  assert.equal(challengeTarget(new URL(url).hash), 4168);
  assert.equal(challengeTarget('#t=30000'), 30000);
  for (const hash of ['', '#t=0', '#t=-1', '#t=30001', '#t=4.168', '#t=1e3', '#t=100&x=1']) {
    assert.equal(challengeTarget(hash), null);
  }
});

test('score card rounds the current result exactly like the dashboard and challenge link', () => {
  assert.deepEqual(scoreCardData(run), {
    time: '4.168', reaction: '0.081', distance: '67.7', force: 1354, url,
  });
  const slow = scoreCardData({ ...run, elapsed: 10.0016, reaction: 0 });
  assert.equal(slow.time, '10.002');
  assert.equal(slow.reaction, '0.000');
  assert.equal(challengeTarget(new URL(slow.url).hash), 10002);
});

test('failed or unfinished runs cannot create a card', () => {
  for (const phase of ['idle', 'braking', 'failed']) {
    assert.equal(scoreCardData({ ...run, phase }), null);
  }
});

test('each saved run shares its own metrics and target without sharing the record date', () => {
  const saved = Object.freeze({ time: 7.53, reaction: 0.458, distance: 142.7, peakForce: 1238, date: 1 });
  assert.deepEqual(recordCardData(saved), {
    time: '7.530', reaction: '0.458', distance: '142.7', force: 1238,
    url: 'https://bufan1024.github.io/redline-brake-game/#t=7530',
  });
  const next = recordCardData({ time: 9.802, reaction: 0.721, distance: 228, peakForce: 1138 });
  assert.equal(challengeTarget(new URL(next.url).hash), 9802);
  assert.equal(next.distance, '228.0');
});
