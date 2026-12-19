# Java + DSA 54-Day Command Centre

Personal interview preparation command centre covering **4 Core Java Foundation days (19–22 December 2026)** and **50 DSA Challenge days (23 December 2026 – 10 February 2027)** with **650 independently trackable assignments** sourced from `src/data/Walmart_SDE1_650_DSA_Assignments.csv`.

## Schedule & Structure
- **Total Calendar Days:** 54 (`19 Dec 2026 – 10 Feb 2027`)
- **Core Java Foundation (Prep Days 1–4):** `19–22 Dec 2026`
- **DSA Challenge (Prep Days 5–54 / DSA Days 1–50):** `23 Dec 2026 – 10 Feb 2027`
- **Assignments:** 650 total (50 days × 13 slots/day)
  - **400 Active solve** (slots 1–8: 1–3 Must solve, 4–6 Need to solve, 7–8 Should solve)
  - **250 Approach-based** (slots 9–13: 9–10 Must see approach, 11–12 Should see approach, 13 Stretch)
  - **Difficulty:** 150 Easy, 420 Medium, 80 Hard

## Local Setup

```powershell
npm install
npm run dev
```

To regenerate `src/data/roadmapData.ts` from the CSV source of truth:
```powershell
node scripts/generate-roadmap.mjs
```

## Persistence & Cloud Sync (Supabase + IndexedDB)

Progress is always saved locally in **IndexedDB** (`java_dsa_command_centre_db`) with a `localStorage` mirror and offline sync queue. To enable cloud persistence across browsers and devices:

1. Create a Supabase project.
2. Open the **SQL Editor** in Supabase and run `supabase/migrations/001_initial_schema.sql`.
   - Creates `roadmap_metadata`, `user_preferences`, `day_progress`, `assignment_progress`, and `notes`.
   - Enables Row Level Security (RLS) with user-scoped CRUD policies (`auth.uid() = user_id`).
3. Copy `.env.example` to `.env` and fill in your project credentials:
   ```env
   VITE_SUPABASE_URL=https://your-project-id.supabase.co
   VITE_SUPABASE_ANON_KEY=your-supabase-anon-or-publishable-key
   ```
4. Never commit `.env` or expose a `service_role` key in frontend code.

## Deployment

### Vercel
1. Push this repository to GitHub.
2. Import the repository in Vercel.
3. Add `VITE_SUPABASE_URL` and `VITE_SUPABASE_ANON_KEY` in Vercel Project Settings → Environment Variables.
4. `vercel.json` provides SPA route rewrites for nested routes.

### GitHub Pages
1. Push to `main`.
2. In GitHub repo **Settings → Pages → Source**, select **GitHub Actions**.
3. `.github/workflows/deploy.yml` builds and publishes `./dist` (with `HashRouter` + `base: './'`).
