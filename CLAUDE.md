# CLAUDE.md

This file provides guidance to Claude Code (claude.ai/code) when working with code in this repository.

@AGENTS.md

## Project

A landscaping business app: clients, job schedule, invoices, expenses, and later an AI helper. **[SPEC.md](SPEC.md) is the source of truth.** Read it before any work. Build **one phase at a time** (see SPEC §8) and only the phase the user asks for. Phase 1 (setup + login) is done.

The user is a CS student who knows Java and is learning TypeScript and web development. After each step:
- briefly explain new concepts in simple terms
- say how to test it
- say what to commit
- after each prompt if anything change please commit, but only one change per commit.

Don't change unrelated files or rewrite working code without asking.

## Commands

- `npm run dev`: dev server at http://localhost:3000 (needs `.env.local`, copied from `.env.example`)
- `npm run build`: production build (also type-checks)
- `npm run lint`: ESLint
- `npx tsc --noEmit`: type-check only. Route types like `LayoutProps` are generated into `.next/` by `next dev`/`next build`, so run one of those first on a fresh clone.

There is no test framework yet. To build without real Supabase credentials, pass placeholder env vars: `NEXT_PUBLIC_SUPABASE_URL=https://example.supabase.co NEXT_PUBLIC_SUPABASE_PUBLISHABLE_KEY=dummy npm run build`

## Architecture

**Stack:**
- Next.js 16 App Router
- React 19
- Tailwind CSS 4: configured in CSS via `@theme` in `app/globals.css`; there is no `tailwind.config`
- Supabase: Postgres + auth via `@supabase/ssr` cookies
- Vercel hosting

**Next.js 16 differences that matter here:**
- Middleware is called **`proxy.ts`**, with an exported `proxy` function.
- `cacheComponents` is **deliberately disabled** in `next.config.ts`. Every screen is private and per-user, so pages use plain dynamic rendering (reading `cookies()` makes a route dynamic). Don't add `"use cache"` or Suspense-for-auth patterns unless asked.

**Auth runs in two layers:**
1. `proxy.ts` → `lib/supabase/proxy.ts` (`updateSession`) runs on every request:
   - calls `supabase.auth.getClaims()`, which refreshes the session cookie
   - redirects logged-out users to `/login`, and logged-in users away from `/login`
   - public paths are listed in `PUBLIC_PATHS`
2. `app/(tabs)/layout.tsx` re-checks `getClaims()` server-side. Server actions that touch data must also verify auth themselves.

**Supabase clients:**
- Server code (Server Components and actions) uses `createClient()` from `lib/supabase/server.ts`, marked `server-only`. Create it per request.
- There is no browser client yet.
- Session cookies last 400 days by default, which covers the spec's "stay logged in".
- There is no public sign-up: accounts are created in the Supabase dashboard.

**Routing:**
- `app/(tabs)/` is a route group holding the 4 bottom-nav tabs: `/` (Today), `/clients`, `/money`, `/add`.
- `(tabs)/layout.tsx` renders `components/BottomNav.tsx` and adds bottom padding so the nav never covers content.
- Leo's admin pages will go under `/admin` (SPEC §5).
- `app/(tabs)/error.tsx` is the friendly error screen for all tabs (uses `retry()`). Pages can `throw` unexpected Supabase errors instead of handling them one by one; use `notFound()` for missing rows (and Postgres code `22P02`, an invalid uuid in the URL).

**Forms** (see `app/(tabs)/clients/new/` as the reference):
- A Client Component form uses `useActionState` with a Server Action. Both share `FormState<Field>` from `types/form.ts`: `attempt`, `values`, `fieldErrors`, `formError`.
- Use `readValues`, `failedState`, `orNull` and the `check*` validators from `lib/forms.ts`, and `Field` / `MoreDetails` / `SaveButton` / `inputClass` from `components/Form.tsx`.
- Inputs use `defaultValue={values.x}` inside `<div key={state.attempt}>`. React 19 resets a form after its action runs, and the key remount refills it with what was typed.
- The form tag has `noValidate`, so our translated errors show instead of the browser's.
- Error keys are `FormErrorKey`, with words in `text.form`.
- Every action that writes must re-check input and call `isLoggedIn()` from `lib/supabase/auth.ts`.
- Pass ids to actions with `.bind(null, id)`.
- When updating a child row, also match its parent id (e.g. `.eq("client_id", clientId)`).
- After a save, `redirect` to the detail page with `?done=<key>`. The page shows `text.client.done[key]` as a green message.

**Conventions from the spec:**
- **The app is bilingual: English and Vietnamese.** All user-facing strings go in `lib/text.ts`, in both the `en` and `vi` objects. `vi` is typed as `Text` (the shape of `en`), so a key missing in either one is a type error. Never hardcode UI text in components.
  - Server Components and Server Actions: `const text = await getText()` (or `getLang()`) from `lib/i18n.ts`.
  - Client Components: `useText()` / `useLang()` from `components/LanguageProvider.tsx`. The root layout reads the language once and provides it.
  - The language comes from the `lang` cookie (set by the 🌐 `LanguageSwitch` button via `app/actions/language.ts`). Without the cookie, it falls back to the browser's `Accept-Language` (Vietnamese if it starts with `vi`), else English.
  - Server Actions should return error *keys*, not translated strings (see `LoginError` in `app/login/actions.ts`), so the client renders them in the current language.
  - Write Vietnamese in plain, everyday words, like the English.
- Money and dates are formatted with `lib/format.ts`. Money is always `$1,234.00` (USD) in both languages. `formatDate(date, lang)` gives `Tue, Mar 4` or `Thứ 3, 4 thg 3`. Dates use `BUSINESS_TIME_ZONE` because the server runs in UTC.
- Supabase SQL (tables, RLS policies) goes in `supabase/migrations/`, with RLS on every table so only logged-in users have access.
- Shared data types go in `types/` and are hand-written to match the migrations (e.g. `types/client.ts` has `Client`, `Property`, and `NewClient`/`NewProperty` insert shapes). When a migration changes a table, update its type too.
- UI rules (SPEC §3):
  - mobile first, light high-contrast theme
  - buttons ≥56px tall, text ≥18px (the base font is 18px via `html { font-size: 112.5% }`)
  - one main action per screen
  - Undo toasts instead of confirmation pop-ups
  - deleting only on admin pages
- Secrets live in `.env.local`, which is git-ignored via `.env*`; `.env.example` is excluded from that ignore so it gets committed. Claude/Resend API keys must stay server-side.
