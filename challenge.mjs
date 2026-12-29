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

export async function shareScore({ phase, elapsed, reaction }, api = navigator) {
  if (phase !== 'success') return;
  const text = `我在「刹车大师」从 100 km/h 刹停用时 ${elapsed.toFixed(3)} 秒，反应时间 ${reaction.toFixed(3)} 秒。你能更快吗？`;
  const url = `${GAME_URL}#t=${scoreMs(elapsed)}`;
  const data = { title: 'REDLINE · 刹车大师', text, url };
  try {
    if (api.share && api.canShare?.(data) !== false) {
      await api.share(data);
      return;
    }
  } catch (error) {
    if (error.name === 'AbortError') return;
  }
  const message = `${text}\n${url}`;
  try {
    await api.clipboard.writeText(message);
    return { copied: true };
  } catch {
    return { manual: message };
  }
}
