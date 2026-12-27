import type { Kural } from '../types';

/**
 * The same Kural for every user on a given day.
 * Rotates through all loaded Kurals by day number. Returns null when no Kurals are loaded.
 */
export function dailyKural(kurals: Kural[], today: string): Kural | null {
  if (kurals.length === 0) return null;
  const [y, m, d] = today.split('-').map(Number);
  const dayNumber = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  return kurals[dayNumber % kurals.length];
}
