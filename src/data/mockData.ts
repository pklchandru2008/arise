// TEMPORARY MOCK DATA. Replace with database queries when Supabase (or another backend) is connected.
import type { Achievement, Category, Challenge, Lesson, QuizSummary, User } from '../types';

export const mockUser: User = {
  id: 'mock-user-1',
  name: 'Student',
  email: 'student@example.com',
};

export const categories: Category[] = [
  { id: 'education', title: 'Education', description: 'Study methods, note-taking and exam prep.', icon: '🎓', lessonCount: 6, completed: 2 },
  { id: 'health', title: 'Health and Wellness', description: 'Sleep, nutrition and daily routines.', icon: '🌿', lessonCount: 5, completed: 1 },
  { id: 'financial', title: 'Financial Literacy', description: 'Budgeting, saving and banking basics.', icon: '💰', lessonCount: 7, completed: 3 },
  { id: 'cyber', title: 'Cyber Safety', description: 'Passwords, phishing and safe browsing.', icon: '🔐', lessonCount: 5, completed: 2 },
  { id: 'communication', title: 'Communication Skills', description: 'Speaking clearly and writing messages.', icon: '💬', lessonCount: 4, completed: 0 },
  { id: 'general', title: 'General Knowledge', description: 'Everyday facts and civic basics.', icon: '🧠', lessonCount: 6, completed: 1 },
  { id: 'everyday', title: 'Everyday Practical Skills', description: 'Cooking, repairs and travel.', icon: '🛠️', lessonCount: 6, completed: 0 },
  { id: 'language', title: 'Language Learning', description: 'Useful phrases and reading practice.', icon: '🗣️', lessonCount: 5, completed: 0 },
  { id: 'personal', title: 'Personal Development', description: 'Goals, habits and time management.', icon: '🌱', lessonCount: 4, completed: 0 },
];

export const lessons: Lesson[] = [
  { id: 'l1', categoryId: 'financial', title: 'Create Your First Monthly Budget', minutes: 10, completed: false },
  { id: 'l2', categoryId: 'financial', title: 'Set Up an Emergency Fund', minutes: 8, completed: false },
  { id: 'l3', categoryId: 'cyber', title: 'Identify Phishing Messages', minutes: 5, completed: false },
  { id: 'l4', categoryId: 'cyber', title: 'Build a Strong Password', minutes: 6, completed: true },
  { id: 'l5', categoryId: 'health', title: 'Plan a Balanced Meal', minutes: 7, completed: true },
  { id: 'l6', categoryId: 'education', title: 'Take Effective Notes', minutes: 9, completed: false },
];

export const quizzes: QuizSummary[] = [
  { id: 'q1', title: 'Budgeting Basics', questions: 10, bestScore: 80 },
  { id: 'q2', title: 'Online Safety', questions: 8, bestScore: 62 },
  { id: 'q3', title: 'Healthy Routines', questions: 8, bestScore: null },
];

export const dailyChallenge: Challenge = {
  title: 'Create Your First Monthly Budget',
  description: 'Sort fixed and flexible costs in under 10 minutes.',
  minutes: 10,
  progress: 65,
};

export const achievements: Achievement[] = [
  { id: 'a1', title: 'First Lesson Complete', earned: true },
  { id: 'a2', title: '7-Day Streak', earned: true },
  { id: 'a3', title: 'Quiz Master (90%+)', earned: false },
  { id: 'a4', title: 'Cyber Guardian', earned: false },
];

export const stats = {
  lessonsCompleted: 9,
  streakDays: 7,
  skillScore: 78,
};
