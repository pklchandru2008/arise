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

export interface KuralWordMeaning {
  word: string;
  meaning: string;
}

export interface Kural {
  number: number;          // 1 to 1330
  chapterNumber: number;   // 1 to 133
  chapterName: string;     // Tamil chapter name
  section: string;         // அறத்துப்பால், பொருட்பால் or காமத்துப்பால்
  tamil: string;           // the two lines of the Kural, separated by a newline
  english: string;
  wordMeanings?: KuralWordMeaning[];
  simpleTamil?: string;
  usage?: string;
  example?: string;
  verified?: boolean;      // false until the Tamil text is checked against a verified source
}
