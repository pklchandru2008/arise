// Stored learning activity for one user. Only real actions are recorded here.
// Storage is localStorage for now. Later, the same shape can be saved to the database.

export const PASS_SCORE = 60;

export interface ProgressData {
  version: 1;
  completedLessons: string[];   // lesson ids the user marked complete (after passing the quiz)
  practiceDone: string[];       // lesson ids whose practice task was ticked off
  bestScores: Record<string, number>; // lesson id -> best quiz score (0-100)
  activityDates: string[];      // "YYYY-MM-DD" days with any real activity (used for streaks)
  challengeDates: string[];     // "YYYY-MM-DD" days the daily challenge was passed
  kuralReadIds: string[];       // Kural numbers the user has read (daily or extra)
  kuralDailyDates: string[];    // "YYYY-MM-DD" days the daily Kural was read (earns XP and the reading streak)
}

export const emptyProgress: ProgressData = {
  version: 1,
  completedLessons: [],
  practiceDone: [],
  bestScores: {},
  activityDates: [],
  challengeDates: [],
  kuralReadIds: [],
  kuralDailyDates: [],
};

const storageKey = (userId: string) => `lifelearn-progress:${userId}`;

export function loadProgress(userId: string): ProgressData {
  try {
    const raw = window.localStorage.getItem(storageKey(userId));
    if (!raw) return emptyProgress;
    const parsed = JSON.parse(raw) as Partial<ProgressData>;
    if (parsed.version !== 1) return emptyProgress;
    return { ...emptyProgress, ...parsed, version: 1 };
  } catch {
    return emptyProgress;
  }
}

export function saveProgress(userId: string, data: ProgressData): void {
  try {
    window.localStorage.setItem(storageKey(userId), JSON.stringify(data));
  } catch {
    // Storage blocked or full. The app keeps working in memory for this visit.
  }
}

export function addUnique(list: string[], value: string): string[] {
  return list.includes(value) ? list : [...list, value];
}
