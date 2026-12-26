export interface User {
  id: string;
  name: string;
  email: string;
}

export type Difficulty = 'Beginner' | 'Intermediate' | 'Advanced';

export interface Topic {
  id: string;
  title: string;
  subtopics: string[];
}

export interface Category {
  id: string;
  title: string;
  icon: string;
  description: string;
  difficulty: Difficulty;
  estimatedMinutes: number;
  topics: Topic[];
}

export interface KnowledgeCheck {
  question: string;
  answer: string;
}

export interface QuizQuestion {
  id: string;
  question: string;
  options: string[];
  answerIndex: number;
  explanation: string;
}

export interface Lesson {
  id: string;
  categoryId: string;
  topicId: string;
  title: string;
  minutes: number;
  introduction: string;
  objectives: string[];
  steps: string[];
  examples: string[];
  tips: string[];
  mistakes: string[];
  knowledgeCheck: KnowledgeCheck[];
  quiz: QuizQuestion[];
  practice: string;
}

export interface Achievement {
  id: string;
  title: string;
  description: string;
  earned: boolean;
}
