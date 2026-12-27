// Single entry point for learning content. Pages import from here, never from individual files.
import type { Category, Lesson } from '../types';
import { categories } from './categories';
import { allLessons } from './lessons';

export const allCategories: Category[] = categories;
export { allLessons };

export function getCategory(id: string | undefined): Category | undefined {
  return allCategories.find((c) => c.id === id);
}

export function getLessonsForCategory(categoryId: string): Lesson[] {
  return allLessons.filter((l) => l.categoryId === categoryId);
}

export function getLesson(id: string | undefined): Lesson | undefined {
  return allLessons.find((l) => l.id === id);
}
