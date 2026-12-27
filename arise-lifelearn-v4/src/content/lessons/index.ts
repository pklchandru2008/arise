// Combines every category's lessons. Add each new category file here.
import type { Lesson } from '../../types';
import { homeDailySkillsLessons } from './homeDailySkills';

export const allLessons: Lesson[] = [...homeDailySkillsLessons];
