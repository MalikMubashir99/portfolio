# Mubashir Idrees – Portfolio

Next.js 15 + Three.js + GSAP + Lenis + Prisma + PostgreSQL.

## Setup
1. `npm install`
2. `cp .env.example .env` and set `DATABASE_URL`
3. `npm run db:push` (creates tables)
4. `npm run db:seed` (loads content from `lib/data.ts`)
5. `npm run dev` → http://localhost:3000

Without a database the site still renders from `lib/data.ts`; only the contact form needs Postgres.
Edit `lib/data.ts` (name, contact, jobs, projects, skills) and re-run `npm run db:seed`.

## Deploy
Push to GitHub, import into Vercel, add `DATABASE_URL` (Neon/Supabase/Railway Postgres), then run `npx prisma db push` once.
