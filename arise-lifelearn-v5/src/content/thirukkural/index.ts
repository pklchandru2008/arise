import type { Kural } from '../../types';
import { kurals } from './kurals';

export const KURAL_COUNT = 1330;
export { kurals };

export function getKural(number: number): Kural | undefined {
  return kurals.find((k) => k.number === number);
}

export function kuralsInChapter(chapterNumber: number): Kural[] {
  return kurals.filter((k) => k.chapterNumber === chapterNumber);
}
