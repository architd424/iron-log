# Iron Log — Workout Tracker

A mobile-first workout tracker: log exercises with weight/reps/sets, check in
at the gym to build a streak, and attach a "how to" link to any exercise.
Built with Next.js + Tailwind. Works as an installable web app on your phone
(Add to Home Screen) and deploys straight to Vercel from GitHub.

Data is stored locally in your browser (`localStorage`) — no backend or
database required to get started.

## Features

- **Log workouts** — pick an exercise, add sets with weight, reps, and unit (lb/kg)
- **Exercise library** — organize by category, attach a tutorial link (YouTube, etc.) to any exercise
- **Gym check-ins** — one-tap check-in with a streak counter and a 10-week activity grid
- **History** — browse and delete past sessions

## Run it locally

```bash
npm install
npm run dev
```

Open http://localhost:3000 — resize your browser or open on your phone to see
the mobile layout.

## Push to GitHub

```bash
git init
git add .
git commit -m "Initial commit: Iron Log workout tracker"
git branch -M main
git remote add origin https://github.com/<your-username>/<your-repo>.git
git push -u origin main
```

## Deploy to Vercel

1. Go to https://vercel.com/new
2. Import the GitHub repo you just pushed
3. Framework preset: Vercel auto-detects **Next.js** — no config needed
4. Click **Deploy**

Every push to `main` will auto-redeploy.

### Install it on your phone

Once deployed, open the Vercel URL on your phone in Chrome or Safari, then use
"Add to Home Screen" — it'll behave like a standalone app.

## Project structure

```
app/
  page.tsx            Home — streak, check-in, recent workouts
  log/page.tsx         Log a workout (exercises + sets)
  exercises/page.tsx   Exercise library (add/delete, tutorial links)
  history/page.tsx     Past workout sessions
components/            BottomNav, StreakHeader, Heatmap
lib/                    types, localStorage helpers, streak math, date helpers
```

## Notes on data

Everything lives in `localStorage` in the browser you use it in — it won't
sync across devices. If you want that later, the natural next step is to swap
`lib/storage.ts` for calls to a small database (e.g. Vercel Postgres or
Supabase) behind a couple of API routes; the rest of the app doesn't need to
change since all reads/writes already go through that one file.
