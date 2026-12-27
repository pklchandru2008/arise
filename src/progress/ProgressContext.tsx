// Holds the signed-in user's real progress and the actions that change it.
import { createContext, useContext, useEffect, useMemo, useState, type ReactNode } from 'react';
import { useAuth } from '../auth/AuthContext';
import { allCategories, allLessons } from '../content';
import { kurals } from '../content/thirukkural';
import type { Kural, Lesson } from '../types';
import { PASS_SCORE, addUnique, emptyProgress, loadProgress, saveProgress, type ProgressData } from '../lib/progress';
import { computeStats, dailyChallengeLesson, dateKey, type Stats } from '../lib/stats';
import { dailyKural } from '../lib/thirukkural';

export interface QuizResult {
  score: number;
  correct: number;
  total: number;
  passed: boolean;
}

export type KuralReadMode = 'daily' | 'extra';

interface ProgressContextValue {
  progress: ProgressData;
  stats: Stats;
  submitQuiz: (lesson: Lesson, answers: number[]) => QuizResult;
  completeLesson: (lessonId: string) => { ok: boolean; reason?: string };
  togglePractice: (lessonId: string) => void;
  todaysChallenge: Lesson | null;
  todaysKural: Kural | null;
  markKuralRead: (kural: Kural, mode: KuralReadMode) => { ok: boolean; reason?: string };
}

const ProgressContext = createContext<ProgressContextValue | null>(null);

export function ProgressProvider({ children }: { children: ReactNode }) {
  const { user } = useAuth();
  const userId = user?.id ?? null;

  // Reload stored progress whenever the signed-in user changes.
  const [ownerId, setOwnerId] = useState<string | null>(userId);
  const [data, setData] = useState<ProgressData>(() => (userId ? loadProgress(userId) : emptyProgress));
  if (ownerId !== userId) {
    setOwnerId(userId);
    setData(userId ? loadProgress(userId) : emptyProgress);
  }

  useEffect(() => {
    if (userId && ownerId === userId) saveProgress(userId, data);
  }, [userId, ownerId, data]);

  const todayKey = dateKey();
  const todaysChallenge = useMemo(() => dailyChallengeLesson(allLessons, todayKey), [todayKey]);
  const todaysKural = useMemo(() => dailyKural(kurals, todayKey), [todayKey]);

  const submitQuiz: ProgressContextValue['submitQuiz'] = (lesson, answers) => {
    const total = lesson.quiz.length;
    const correct = lesson.quiz.reduce((n, q, i) => n + (answers[i] === q.answerIndex ? 1 : 0), 0);
    const score = total > 0 ? Math.round((correct / total) * 100) : 0;
    const passed = score >= PASS_SCORE;
    const isTodaysChallenge = todaysChallenge?.id === lesson.id;

    setData((prev) => ({
      ...prev,
      bestScores: { ...prev.bestScores, [lesson.id]: Math.max(prev.bestScores[lesson.id] ?? 0, score) },
      activityDates: addUnique(prev.activityDates, todayKey),
      challengeDates: passed && isTodaysChallenge ? addUnique(prev.challengeDates, todayKey) : prev.challengeDates,
    }));

    return { score, correct, total, passed };
  };

  const completeLesson: ProgressContextValue['completeLesson'] = (lessonId) => {
    if (data.completedLessons.includes(lessonId)) return { ok: false, reason: 'This lesson is already completed.' };
    if ((data.bestScores[lessonId] ?? 0) < PASS_SCORE) {
      return { ok: false, reason: `Pass the quiz with at least ${PASS_SCORE}% to complete this lesson.` };
    }
    setData((prev) => ({
      ...prev,
      completedLessons: addUnique(prev.completedLessons, lessonId),
      activityDates: addUnique(prev.activityDates, todayKey),
    }));
    return { ok: true };
  };

  const togglePractice: ProgressContextValue['togglePractice'] = (lessonId) => {
    setData((prev) => {
      const done = prev.practiceDone.includes(lessonId);
      return {
        ...prev,
        practiceDone: done ? prev.practiceDone.filter((id) => id !== lessonId) : [...prev.practiceDone, lessonId],
        activityDates: done ? prev.activityDates : addUnique(prev.activityDates, todayKey),
      };
    });
  };

  // Daily mode: only the day's Kural, once per day, earns the reading streak.
  // Extra mode: any Kural, any number of times, counts toward achievements and activity but not the daily streak.
  const markKuralRead: ProgressContextValue['markKuralRead'] = (kural, mode) => {
    if (mode === 'daily') {
      if (todaysKural?.number !== kural.number) {
        return { ok: false, reason: "This is not today's Kural." };
      }
      if (data.kuralDailyDates.includes(todayKey)) {
        return { ok: false, reason: "You have already read today's Kural." };
      }
    }
    setData((prev) => ({
      ...prev,
      kuralReadIds: addUnique(prev.kuralReadIds, String(kural.number)),
      kuralDailyDates: mode === 'daily' ? addUnique(prev.kuralDailyDates, todayKey) : prev.kuralDailyDates,
      activityDates: addUnique(prev.activityDates, todayKey),
    }));
    return { ok: true };
  };

  const stats = useMemo(() => computeStats(data, allLessons, allCategories, todayKey), [data, todayKey]);

  return (
    <ProgressContext.Provider
      value={{ progress: data, stats, submitQuiz, completeLesson, togglePractice, todaysChallenge, todaysKural, markKuralRead }}
    >
      {children}
    </ProgressContext.Provider>
  );
}

export function useProgress(): ProgressContextValue {
  const ctx = useContext(ProgressContext);
  if (!ctx) throw new Error('useProgress must be used inside ProgressProvider');
  return ctx;
}
