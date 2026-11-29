# Yard Work: Landscaping Business App

A simple phone-first web app for a small landscaping business. See [SPEC.md](SPEC.md) for the full plan.

**Stack:** Next.js 16 (App Router) · TypeScript · Tailwind CSS 4 · Supabase · Vercel

## Run it on your computer

1. Install packages: `npm install`
2. Copy `.env.example` to `.env.local` and fill in your Supabase URL and publishable key.
3. Start the dev server: `npm run dev`, then open http://localhost:3000

## Supabase setup (one time)

1. Create a project at https://supabase.com.
2. **Authentication → Sign In / Providers**: keep **Email** on, and turn **off** "Allow new users to sign up" (Leo creates the accounts).
3. **Authentication → Users → Add user → Create new user**: add accounts for Dad and Leo, with "Auto Confirm User" checked.
4. **Project Settings → API Keys**: copy the publishable key into `.env.local`.

## Where things live

| Path | What it is |
|---|---|
| `app/login/` | Login page and the login/logout server actions |
| `app/(tabs)/` | The 4 tab pages (Today, Clients, Money, Add) and their shared layout |
| `components/BottomNav.tsx` | The bottom navigation bar |
| `lib/text.ts` | **All UI words** (so the app can be translated later) |
| `lib/format.ts` | Money and date formatting |
| `lib/supabase/` | Supabase clients for the server and for `proxy.ts` |
| `proxy.ts` | Runs before every request: refreshes the session and redirects logged-out users |
