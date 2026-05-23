/**
 * Deterministic pseudo-random in [0, 1).
 * Same seed + index always yields the same value on server and client.
 */
export function seededRandom(seed: number, index: number): number {
  const x = Math.sin(seed * 12.9898 + index * 78.233) * 43758.5453;
  return x - Math.floor(x);
}

export function seededRange(
  seed: number,
  index: number,
  min: number,
  max: number
): number {
  return min + seededRandom(seed, index) * (max - min);
}

/** Fixed-precision percent string — avoids server/client float style mismatches */
export function seededPercent(
  seed: number,
  index: number,
  min: number,
  max: number,
  decimals = 4
): string {
  return `${seededRange(seed, index, min, max).toFixed(decimals)}%`;
}

export function roundDuration(value: number, decimals = 2): number {
  return Number(value.toFixed(decimals));
}
