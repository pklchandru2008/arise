# LifeLearn (arise) – Multi-page React app

Stack: React 18 + TypeScript + Vite + React Router. Deployed on Vercel from GitHub.

## Run locally

    npm ci               # installs exact versions from package-lock.json
    npm run dev          # http://localhost:5173
    npm run build        # type-check + production build into dist/

## Routes

| Path | Page | Access |
|---|---|---|
| `/` | Home (landing page, lead form) | Public |
| `/login`, `/signup` | Login and signup (mock) | Public |
| `/dashboard` | Dashboard (real progress) | Logged in |
| `/learn` | All 11 categories, search and difficulty filter | Logged in |
| `/learn/:categoryId` | Category: topics, subtopics, lesson list | Logged in |
| `/learn/:categoryId/:lessonId` | Lesson: content, knowledge check, quiz, practice, completion | Logged in |
| `/practice` | Practice tasks from every lesson | Logged in |
| `/quiz` | Quiz list with best scores | Logged in |
| `/daily-challenges` | Today's challenge and history | Logged in |
| `/progress` | Score breakdown, category progress, achievements | Logged in |
| `/profile`, `/settings` | Account details and preferences | Logged in |

Any other path shows the "Page not found" page.

## Folder structure

    src/
      App.tsx                      route table
      main.tsx                     entry point (BrowserRouter, AuthProvider, ProgressProvider)
      config.ts                    Apps Script URL and Cashfree audit link
      types.ts                     shared TypeScript types (Category, Lesson, QuizQuestion, Achievement...)
      auth/AuthContext.tsx         MOCK login/signup. Replace internals with Supabase later.
      progress/ProgressContext.tsx holds the signed-in user's progress and the actions that change it
      lib/
        leadForm.ts                sends name/email/phone to Google Sheets (Apps Script)
        progress.ts                saved progress shape, localStorage load/save, PASS_SCORE
        stats.ts                   calculates score, streak, achievements, category progress
      content/
        categories.ts              the 11 categories (topics, subtopics, difficulty, time)
        lessons/homeDailySkills.ts lesson content for Home & Daily Skills
        lessons/index.ts           combines all lesson files. Add new category files here.
        index.ts                   the only import point for pages (getCategory, getLesson...)
      components/                  Navbar, Footer, Layout, ProtectedRoute, PageHeader,
                                   StatCard, ProgressBar, SearchBar, Notice
      pages/                       one file per route
      styles/landing.css           original landing page design (unchanged)
      styles/app.css               app pages, navigation, cards, forms
    public/legacy-landing.html     copy of the original landing page, kept for reference

## Status

- Done: routing, navigation, route protection, mock login and signup, landing page, lead form.
- Done: progress tracking for completed lessons, quizzes, practice tasks, daily challenges, streak and achievements. Saved per user in localStorage.
- Done: the 11 categories are defined, with topics, subtopics, difficulty and estimated time.
- Done: 5 full lessons (Home & Daily Skills), each with quiz, knowledge check, practice task and Mark as Completed.
- Not done yet: lesson content for the other 10 categories. Those categories show "Lessons coming soon" until content is added.
- Not done yet: database and real authentication. Everything is stored in the browser for now.

## How completion and scoring work

- A quiz passes at 60%. "Mark as Completed" unlocks only after passing.
- Life Skills Score = average of three parts: lessons completed %, practice tasks done %, and the average best quiz score across all lessons (a lesson with no quiz attempt counts as 0).
- A new user starts at 0 in every statistic.
- Achievements unlock only when their requirement is met.
- The daily challenge is one lesson per day. Passing its quiz completes it.

## Adding lessons for a new category

1. Create `src/content/lessons/<categoryName>.ts` exporting an array of `Lesson` objects (see `homeDailySkills.ts` for the format).
2. Import it in `src/content/lessons/index.ts` and add it to `allLessons`.
3. Check that each lesson's `categoryId` and `topicId` match `src/content/categories.ts`.
4. Run `npm run build`. TypeScript will report any missing fields.

## Deploy

See `DEPLOY.md` in the project for the step-by-step GitHub and Vercel guide.
