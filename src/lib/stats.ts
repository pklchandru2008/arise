// All dashboard numbers are calculated here from real progress. Nothing is hardcoded.
import type { Achievement, Category, Lesson } from '../types';
import type { ProgressData } from './progress';

export interface CategoryProgress {
  total: number;
  completed: number;
  percent: number;
}

export interface Stats {
  totalLessons: number;
  completedLessons: number;
  lessonPercent: number;
  practicePercent: number;
  quizPercent: number;
  lifeSkillsScore: number;
  streak: number;
  challengeCompletedToday: boolean;
  challengesCompleted: number;
  achievements: Achievement[];
  earnedAchievements: number;
  categoryProgress: Record<string, CategoryProgress>;
  quizzesAttempted: number;
  kuralsRead: number;
  kuralDailyStreak: number;
  kuralReadToday: boolean;
}

/** Local date as "YYYY-MM-DD". */
export function dateKey(d: Date = new Date()): string {
  const y = d.getFullYear();
  const m = String(d.getMonth() + 1).padStart(2, '0');
  const day = String(d.getDate()).padStart(2, '0');
  return `${y}-${m}-${day}`;
}

function shiftDay(key: string, days: number): string {
  const [y, m, d] = key.split('-').map(Number);
  return dateKey(new Date(y, m - 1, d + days));
}

/** Consecutive days with activity, ending today (or yesterday if today has none yet). */
export function computeStreak(activityDates: string[], today: string = dateKey()): number {
  const days = new Set(activityDates);
  let cursor = days.has(today) ? today : shiftDay(today, -1);
  if (!days.has(cursor)) return 0;
  let count = 0;
  while (days.has(cursor)) {
    count += 1;
    cursor = shiftDay(cursor, -1);
  }
  return count;
}

/** One lesson per day, rotated through all available lessons. Null when there are no lessons. */
export function dailyChallengeLesson(lessons: Lesson[], today: string = dateKey()): Lesson | null {
  if (lessons.length === 0) return null;
  const [y, m, d] = today.split('-').map(Number);
  const dayNumber = Math.floor(Date.UTC(y, m - 1, d) / 86400000);
  return lessons[dayNumber % lessons.length];
}

function percent(part: number, whole: number): number {
  return whole > 0 ? Math.round((part / whole) * 100) : 0;
}

/**
 * Life Skills Score (0-100) = average of three parts:
 *   1. Lessons completed / total lessons
 *   2. Practice tasks done / total lessons
 *   3. Average of the best quiz score for every lesson (a lesson with no quiz attempt counts as 0)
 * A new user with no activity scores 0.
 */
export function computeStats(
  p: ProgressData,
  lessons: Lesson[],
  categories: Category[],
  today: string = dateKey(),
): Stats {
  const totalLessons = lessons.length;
  const completedIds = new Set(p.completedLessons);

  const completedLessons = lessons.filter((l) => completedIds.has(l.id)).length;
  const practiceCount = lessons.filter((l) => p.practiceDone.includes(l.id)).length;
  const quizSum = lessons.reduce((sum, l) => sum + (p.bestScores[l.id] ?? 0), 0);

  const lessonPercent = percent(completedLessons, totalLessons);
  const practicePercent = percent(practiceCount, totalLessons);
  const quizPercent = totalLessons > 0 ? Math.round(quizSum / totalLessons) : 0;
  const lifeSkillsScore = totalLessons > 0 ? Math.round((lessonPercent + practicePercent + quizPercent) / 3) : 0;

  const streak = computeStreak(p.activityDates, today);
  const challengeCompletedToday = p.challengeDates.includes(today);

  const categoryProgress: Record<string, CategoryProgress> = {};
  for (const cat of categories) {
    const catLessons = lessons.filter((l) => l.categoryId === cat.id);
    const done = catLessons.filter((l) => completedIds.has(l.id)).length;
    categoryProgress[cat.id] = { total: catLessons.length, completed: done, percent: percent(done, catLessons.length) };
  }

  const quizzesAttempted = Object.keys(p.bestScores).length;
  const anyPerfect = Object.values(p.bestScores).some((s) => s === 100);
  const anyCategoryFinished = Object.values(categoryProgress).some((c) => c.total > 0 && c.completed === c.total);

  const kuralsRead = p.kuralReadIds.length;
  const kuralDailyStreak = computeStreak(p.kuralDailyDates, today);
  const kuralReadToday = p.kuralDailyDates.includes(today);

  const achievements: Achievement[] = [
    { id: 'first-lesson', title: 'First Lesson', description: 'Complete your first lesson.', earned: completedLessons >= 1 },
    { id: 'first-quiz', title: 'Quiz Starter', description: 'Submit a quiz.', earned: quizzesAttempted >= 1 },
    { id: 'perfect-quiz', title: 'Perfect Score', description: 'Score 100% on any quiz.', earned: anyPerfect },
    { id: 'first-practice', title: 'Hands-On', description: 'Finish a practice task.', earned: practiceCount >= 1 },
    { id: 'first-challenge', title: 'Daily Challenger', description: 'Pass a daily challenge.', earned: p.challengeDates.length >= 1 },
    { id: 'streak-3', title: '3-Day Streak', description: 'Learn on three days in a row.', earned: streak >= 3 },
    { id: 'category-finisher', title: 'Category Finisher', description: 'Complete every lesson in a category.', earned: anyCategoryFinished },
    { id: 'score-50', title: 'Skill Builder', description: 'Reach a Life Skills Score of 50.', earned: lifeSkillsScore >= 50 },
    { id: 'first-kural', title: 'Thirukkural Reader', description: 'Read your first Kural.', earned: kuralsRead >= 1 },
    { id: 'kural-streak-7', title: '7-Day Kural Streak', description: 'Read the daily Kural 7 days in a row.', earned: kuralDailyStreak >= 7 },
  ];

  return {
    totalLessons,
    completedLessons,
    lessonPercent,
    practicePercent,
    quizPercent,
    lifeSkillsScore,
    streak,
    challengeCompletedToday,
    challengesCompleted: p.challengeDates.length,
    achievements,
    earnedAchievements: achievements.filter((a) => a.earned).length,
    categoryProgress,
    quizzesAttempted,
    kuralsRead,
    kuralDailyStreak,
    kuralReadToday,
  };
}
