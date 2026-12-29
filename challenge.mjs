const GAME_URL = 'https://bufan1024.github.io/redline-brake-game/';

export function challengeTarget(hash) {
  const match = /^#t=([1-9]\d{0,4})$/.exec(hash);
  const ms = match && Number(match[1]);
  return ms && ms <= 30000 ? ms : null;
}

export function scoreMs(seconds) {
  // Match the displayed three decimals, including rounding at half a millisecond.
  return Number(seconds.toFixed(3).replace('.', ''));
}

export function scoreCardData({ phase, elapsed, reaction, distance, peakForce }) {
  if (phase !== 'success') return null;
  return recordCardData({ time: elapsed, reaction, distance, peakForce });
}

export function recordCardData({ time, reaction, distance, peakForce }) {
  return {
    time: time.toFixed(3),
    reaction: reaction.toFixed(3),
    distance: distance.toFixed(1),
    force: Math.round(peakForce),
    url: `${GAME_URL}#t=${scoreMs(time)}`,
  };
}
