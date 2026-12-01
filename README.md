# Probstat Mudah

A web platform for high school and university students learning probability and statistics.

**Live demo:** https://probstat-mudah.vercel.app

Everything works without an account. Signing in only saves your progress. The interface is in Indonesian.

## Features

- Lessons with formulas (KaTeX), grouped by topic and level (high school / university)
- Video lessons, with a button to mark a lesson as done
- Calculators that show each solution step: basics, probability, statistics, binomial, Poisson, normal, t-test, correlation, and ANOVA
- Question bank and quizzes, with answers saved per question and a "frequently missed questions" list on the dashboard
- Dashboard with progress badges per chapter and personal notes per lesson
- Simulations: coins, cards, and dice
- Glossary and a cheat sheet for each lesson
- Authentication: sign up, email confirmation (with resend), forgot password, and password reset

## Tech stack

Next.js, React, Tailwind CSS, Supabase (auth and database), Chart.js, KaTeX, and math.js.

## Getting started

```bash
npm install
npm run dev
```

Open http://localhost:3000.

Create a `.env.local` file in the project root with your own Supabase project values:

```
NEXT_PUBLIC_SUPABASE_URL=
NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=
```

The database schema is in `supabase/skema.sql`.

## Team

A team project of 5 people. I handled all of the code, both backend and frontend. The other 4 members created the video lessons.

## Status

In active development.