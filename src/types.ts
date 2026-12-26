export interface User {
  id: string;
  name: string;
  email: string;
}

export interface Category {
  id: string;
  title: string;
  description: string;
  icon: string;
  lessonCount: number;
  completed: number;
}

export interface Lesson {
  id: string;
  categoryId: string;
  title: string;
  minutes: number;
  completed: boolean;
}

export interface QuizSummary {
  id: string;
  title: string;
  questions: number;
  bestScore: number | null;
}

export interface Challenge {
  title: string;
  description: string;
  minutes: number;
  progress: number;
}

export interface Achievement {
  id: string;
  title: string;
  earned: boolean;
}
