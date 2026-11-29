# Landscaping Business App — Project Spec

> **For the AI coding assistant:** Read this whole file before writing any code.
> Build **one phase at a time**. Only work on the phase I ask for. After each step,
> explain what you did in simple terms (I'm a CS student learning as I go).

---

## 1. Overview

A simple web app to run a small landscaping business: clients, job schedule,
invoices, and expenses. It replaces a paper notebook.

There are two users:

| User | Device | Tech skill | What he does |
|---|---|---|---|
| **Dad** (owner) | Phone, outdoors, maybe with gloves on | **Low.** Must be extremely simple | Sees today's jobs, marks jobs done, calls or navigates to clients, marks invoices paid, talks to the AI helper |
| **Leo** (son, admin) | Laptop | Comfortable | Adds clients and recurring jobs, makes invoices, enters expenses, checks reports |

---

## 2. Tech Stack

- **Next.js** (App Router) + **TypeScript**
- **Supabase** for the Postgres database, login (email + password), and file storage for receipt photos
- **Tailwind CSS** for styling
- **Vercel** for hosting
- **Claude API** (Anthropic) with tool use for the AI helper (Phase 6)
- Installable on the phone home screen as a **PWA**

Keep dependencies minimal. Prefer simple, readable code over clever code.

---

## 3. Design Rules (VERY IMPORTANT)

Dad is not good with technology. Every screen must pass this test:
**"Could Dad use this outside, in the sun, on his phone, without help?"**

1. **Mobile first.** Design for phone screens; laptop is secondary.
2. **Big everything:** buttons at least 56px tall, text at least 18px, high contrast.
3. **Home screen = Today's Jobs.** No dashboard clutter.
4. **Bottom navigation with only 4 tabs** (icon + word):
   📅 Today · 👤 Clients · 💵 Money · ➕ Add
5. **One main action per screen.** Use a big, clear button for it.
6. **Plain words only.** "Money owed", not "Accounts receivable". "Paid ✓", not "Settled".
7. **Tap a phone number to call** (`tel:`). **Tap an address to open Google Maps.**
8. **Short forms.** Only the required fields show; extras go under "More details".
9. **No scary confirmation pop-ups.** After an action, show a big toast with an **Undo** button for about 10 seconds.
10. **Never delete by accident.** Deleting lives only on Leo's admin pages, behind a confirmation.
11. **Stay logged in** on Dad's phone (long session).
12. **Show money as $1,234.00** and dates as "Tue, Mar 4".
13. **Language:** all UI text lives in one file (`lib/text.ts`) so it can be translated later (for example to Vietnamese).

---

## 4. Data Model (Supabase / Postgres)

All tables have `id` (uuid, primary key) and `created_at` (timestamp).

### clients
| column | type | notes |
|---|---|---|
| name | text | required |
| phone | text | |
| email | text | optional |
| notes | text | optional |
| active | boolean | default true |

### properties
| column | type | notes |
|---|---|---|
| client_id | uuid → clients | required |
| address | text | required |
| notes | text | gate code, dog, "don't mow near the flower bed", etc. |

### recurring_jobs (repeating schedules)
| column | type | notes |
|---|---|---|
| property_id | uuid → properties | |
| service | text | e.g. "Mowing", "Hedge trimming" |
| price | numeric(10,2) | |
| frequency | text | `weekly` · `every_2_weeks` · `monthly` |
| day_of_week | int | 0 = Sunday … 6 = Saturday |
| start_date | date | |
| end_date | date | optional (season end) |
| active | boolean | default true |

### jobs (single visits)
| column | type | notes |
|---|---|---|
| property_id | uuid → properties | |
| recurring_job_id | uuid → recurring_jobs | null for one-time jobs |
| date | date | |
| service | text | |
| price | numeric(10,2) | |
| status | text | `scheduled` · `done` · `skipped` |
| completed_at | timestamp | set when marked done |
| invoice_id | uuid → invoices | null = not billed yet |
| notes | text | |

Jobs from `recurring_jobs` are generated automatically for the next 4 weeks.

### invoices
| column | type | notes |
|---|---|---|
| client_id | uuid → clients | |
| number | int | auto-increment, shown as INV-0001 |
| issue_date | date | |
| due_date | date | default issue_date + 15 days |
| total | numeric(10,2) | sum of its jobs |
| status | text | `unpaid` · `paid` |
| paid_date | date | |
| payment_method | text | `cash` · `check` · `card` · `other` |

### expenses
| column | type | notes |
|---|---|---|
| date | date | |
| category | text | `Fuel` · `Plants` · `Mulch/Soil` · `Equipment` · `Repairs` · `Other` |
| amount | numeric(10,2) | |
| note | text | optional |
| receipt_url | text | optional photo in Supabase Storage |

**Security:** Turn on **Row Level Security** on every table. Only logged-in
users may read or write. No public sign-up: Leo creates the accounts.

---

## 5. Screens

### Dad's screens (phone)
1. **Today** (home): list of today's jobs in order. Each card shows the client name,
   address (tap opens Maps), service, price, and a call button. Shows a big green
   **"Done ✓"** button (or **"Skip"** in small text). Includes arrows to see
   yesterday and tomorrow.
2. **Clients:** a search box and an A–Z list. Tapping a client shows phone, properties,
   notes, upcoming jobs, and money owed.
3. **Money:** "Money owed" at the top (total + list of unpaid invoices), with a big
   **"Mark Paid"** button on each, then "This month: earned / spent / profit".
4. **Add:** big buttons: **New Client**, **New Job**, **New Expense**.
   (From Phase 6, also a big 🎤 **Ask Helper** button.)

### Leo's admin screens (laptop, under `/admin`)
- Manage clients, properties, and recurring jobs (full edit and delete)
- **Create invoices:** pick a client and see their unbilled done jobs, then create the invoice
- Printable invoice page (browser print → PDF)
- Expenses list with filters
- Monthly report: income, expenses, profit, top clients

---

## 6. AI Helper (Phase 6)

A chat screen with a big 🎤 microphone button (browser speech-to-text) and a text box.
Dad talks naturally; the AI uses **tools** to read and change data.

### Tools (server-side functions the AI may call)
| tool | what it does | changes data? |
|---|---|---|
| `get_jobs(date)` | list jobs for a date (default today) | no |
| `find_client(query)` | search clients by name, phone, or address | no |
| `get_money_owed()` | list unpaid invoices and the total | no |
| `get_month_summary(month)` | earned, spent, profit | no |
| `add_client(name, phone, address, notes)` | create a client and property | **yes** |
| `add_job(client, date, service, price)` | create a one-time job | **yes** |
| `mark_job_done(job)` | mark a job done | **yes** |
| `move_jobs(from_date, to_date)` | reschedule jobs (rain day) | **yes** |
| `mark_invoice_paid(invoice, method)` | record a payment | **yes** |
| `add_expense(amount, category, note)` | log an expense | **yes** |

### Rules for the AI helper
1. **Always confirm before changing data.** Show a summary card with big
   **Yes ✓ / No ✗** buttons. Only run the tool after Dad taps Yes.
2. **Never delete anything.** There is no delete tool.
3. If unsure which client he means, ask with tap-able choices (for example "Mrs. Johnson on Oak St" or "Mr. Johnson on Pine Ave").
4. Short, friendly answers in plain words. Reply in the language Dad uses.
5. The API key stays **server-side only** (a Next.js API route). Never expose it to the browser.
6. Log every AI action (time, request, tool, result) in an `ai_log` table.

### Example conversations
- "What do I have today?" → lists today's jobs.
- "I finished the Garcia yard." → "Mark Garcia – Mowing ($60) as done?" [Yes ✓] [No ✗]
- "Who owes me money?" → "3 clients owe $420 total: …"
- "I spent 45 dollars on gas." → "Add expense: Fuel, $45.00, today?" [Yes ✓] [No ✗]
- "It's raining, move today to Friday." → "Move 5 jobs from Tue to Fri?" [Yes ✓] [No ✗]

---

## 7. Invoice Emails (Phase 8)

The app emails invoices and reminders automatically, and the AI reads client email replies.
**Email only. No text messages (SMS).**

### Services
- **Email:** Resend (sending + inbound email webhook)
- **Optional online payment:** Stripe Payment Links on each invoice
- **Scheduler:** Vercel Cron, running once a day

### Extra columns
- `clients.email` is needed to send invoices. If a client has no email, the invoice is printed or handed over instead.
- `clients.email_opted_out` (boolean, default false)
- `invoices.public_token`: a random, unguessable token for a view-only invoice link `/i/[token]`

### New table: messages
| column | type | notes |
|---|---|---|
| client_id | uuid → clients | null if the sender is unknown |
| invoice_id | uuid → invoices | optional |
| direction | text | `out` · `in` |
| subject | text | |
| body | text | |
| status | text | `draft` · `sent` · `failed` · `received` · `handled` |
| ai_category | text | for incoming: `says_paid` · `question` · `reschedule` · `complaint` · `unsubscribe` · `other` |
| ai_summary | text | one plain sentence for Dad |
| ai_draft_reply | text | suggested reply, waiting for approval |

### What is automatic (uses fixed email templates only)
1. **Send invoice** when it is created: the amount, due date, and invoice link.
2. **Reminders** for unpaid invoices: on the due date, 7 days late, and 14 days late. Then stop and flag the invoice for Dad.
3. **"Thank you, payment received"** when an invoice is marked paid.
4. **Unsubscribe:** if a client asks to stop emails, set `email_opted_out = true` and send nothing more.

### What needs approval (AI suggests, a human taps Send)
- The AI reads each incoming email, sets `ai_category`, writes `ai_summary`, and drafts a reply.
- Show a **Messages** list at the top of the Money tab, with a badge count on the tab.
  Each item shows the summary plus big **Send reply ✓**, **Edit**, and **Ignore** buttons.
- **The AI never sends a free-form reply on its own.**
- **The AI never marks an invoice paid** from an email. For `says_paid`, show
  "Garcia says they paid $60. Did you get it?" with a [Mark Paid] button.
- `reschedule` messages show a [Move job] button that opens the job.

### Safety and rules
- Every email includes the business name, contact info, and a simple way to opt out of reminders.
- Send at most 1 automatic email per client per day, and only between 9am and 7pm local time.
- A **master switch** in admin turns all automatic sending off.
- Log every sent and received email in `messages`.
- Verify webhook signatures from Resend. Keep all API keys server-side.
- Send from the business's own domain (e.g. invoices@yourbusiness.com) with SPF/DKIM set up, so emails don't land in spam.

---

## 8. Build Phases

Build in this order. **Finish, test, and commit each phase before starting the next.**

- [ ] **Phase 1: Setup and login.** Next.js + TypeScript + Tailwind project, Supabase connection, email/password login, protected pages, the bottom nav with 4 empty tabs, and deploy to Vercel.
- [ ] **Phase 2: Clients.** clients + properties tables, the Clients tab (list, search, detail), add and edit forms, tap-to-call and tap-to-map.
- [ ] **Phase 3: Jobs.** jobs + recurring_jobs tables, auto-generating jobs, the Today screen with Done/Skip + Undo, and the New Job form.
- [ ] **Phase 4: Money.** invoices table, admin invoice creation from unbilled jobs, a printable invoice, the Money tab with Mark Paid.
- [ ] **Phase 5: Expenses and reports.** expenses table + receipt photo, the New Expense form, monthly report.
- [ ] **Phase 6: AI helper.** chat + mic UI, the API route with the Claude API and the tools above, confirmations, ai_log.
- [ ] **Phase 7: Polish.** PWA (home screen icon, app name), translation file, test with Dad, fix what confuses him.
- [ ] **Phase 8: Invoice emails.** Resend sending, public invoice links, daily reminder cron, inbound email webhook, AI reading and drafting replies, Messages list with approval, opt-out handling, master switch.

---

## 9. Rules for the AI Coding Assistant

- Work on **one phase at a time**, in small steps.
- **Don't change unrelated files** or rewrite working code without asking.
- Keep secrets in `.env.local` and **never commit them** (check `.gitignore`).
- Use TypeScript types for all data (`types/` folder).
- Put Supabase SQL (tables, RLS policies) in `supabase/migrations/` so the database can be rebuilt.
- After each step, tell me **how to test it** and **what to commit**.
- Explain new concepts briefly. I know Java, and I'm learning TypeScript and web development.
