# LifeLearn (arise) – Multi-page React app

Stack: React 18 + TypeScript + Vite + React Router. Deployed on Vercel from GitHub.

## Run locally

    npm install
    npm run dev          # http://localhost:5173
    npm run build        # type-check + production build into dist/

## Routes

| Path | Page | Access |
|---|---|---|
| `/` | Home (landing page, lead form) | Public |
| `/login`, `/signup` | Login and signup (mock) | Public |
| `/dashboard` | Dashboard | Logged in |
| `/learn`, `/learn/:categoryId` | Learn categories and lessons | Logged in |
| `/practice` | Practice activities | Logged in |
| `/quiz` | Quiz list | Logged in |
| `/daily-challenges` | Daily challenge | Logged in |
| `/progress` | Progress and achievements | Logged in |
| `/profile`, `/settings` | Account and preferences | Logged in |

## Folder structure

    src/
      App.tsx                 route table
      main.tsx                entry point (BrowserRouter + AuthProvider)
      config.ts               Apps Script URL and Cashfree audit link
      types.ts                shared TypeScript types
      auth/AuthContext.tsx    MOCK auth. Replace internals with Supabase later.
      data/mockData.ts        TEMPORARY mock data. Replace with database queries later.
      lib/leadForm.ts         sends name/email/phone to Google Sheets (Apps Script)
      components/             Navbar, Footer, Layout, ProtectedRoute, PageHeader, StatCard, ProgressBar, SearchBar, Notice
      pages/                  one file per page
      styles/landing.css      original landing page design (unchanged)
      styles/app.css          app pages, navigation, cards, forms
    public/legacy-landing.html   copy of your original landing page, kept for reference

## Status

- Done: routing, navigation, route protection, mock login, landing page, lead form.
- Done: real progress tracking (completion, quizzes, practice, challenges, streak, achievements). Stored in localStorage per user.
- Done: all 11 categories with topics, difficulty, time and progress.
- Done: 5 full lessons (Home & Daily Skills) with quizzes, knowledge checks, practice and Mark as Completed.
- Not done yet: lessons for the other 10 categories (50 more lessons are planned in the next batches).
- Not done yet: database and real authentication.

## How completion and scoring work

- A quiz passes at 60%. "Mark as Completed" unlocks only after passing.
- Life Skills Score = average of (lessons completed %, practice tasks done %, average best quiz score across all lessons).
- A new user starts at 0 in every statistic.
- Achievements unlock only when their requirement is met.

## Deploy

See the step-by-step guide in the message that came with this project, or `DEPLOY.md`.
