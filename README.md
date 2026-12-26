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

## Status of each module

- Done: project structure, routing, navigation, route protection, mock login/signup, landing page, lead form, all page shells with working navigation.
- Partly done: Learn (categories, search, lesson completion toggle in memory), Dashboard, Progress, Profile, Settings (saved in memory only), Daily Challenges (toggle in memory).
- Not built yet: quiz questions and scoring, practice activities, saved progress, real authentication, database.

## Deploy

See the step-by-step guide in the message that came with this project, or `DEPLOY.md`.
