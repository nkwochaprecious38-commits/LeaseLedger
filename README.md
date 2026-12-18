# LeaseLedger

Lease accounting SaaS (ASC 842 / IFRS 16): Next.js 15, React 19, TypeScript, Tailwind, Supabase, Gemini, Stripe Payment Links.

## Setup
1. `cp .env.example .env.local` and fill values (see below).
2. In Supabase **SQL Editor**, run `supabase/migrations/0001_init.sql` (idempotent; all objects prefixed `ll_`). Without it the app shows a "Database not set up" banner.
3. `npm install && npm run dev` · `npm test` runs the calculation-engine tests · `npm run build` for production.

## Environment variables
| Var | Scope | Purpose |
|---|---|---|
| NEXT_PUBLIC_SITE_URL | public | canonical URL |
| NEXT_PUBLIC_SUPABASE_URL / _ANON_KEY | public | Supabase client |
| NEXT_PUBLIC_STRIPE_LINK_STARTER/PROFESSIONAL/BUSINESS | public | Payment Links (defaults to the test links supplied) |
| SUPABASE_SERVICE_ROLE_KEY | **server** | Stripe webhook + admin page only |
| GEMINI_API_KEY, GEMINI_MODEL | **server** | extraction + Ledgi assistant |
| STRIPE_WEBHOOK_SECRET | **server** | verifies webhook signatures |
| ADMIN_EMAILS | server | who sees /app/admin |

## Payments
Buy buttons append `client_reference_id=<user id>`. Plans activate **only** via `POST /api/stripe/webhook` (signature-verified, `payment_status=paid`, amount 4700/5700/9700 cents maps to plan). In Stripe, add that endpoint for `checkout.session.completed`. Fallback: admins can set a plan at `/app/admin`.

## Deploy on Hostinger (Node.js Web App / Cloud / VPS)
1. hPanel → Websites → Add website → **Node.js Apps** → import this GitHub repo.
2. Build command `npm run build`, start command `npm start`, Node 20+/22.
3. Add the environment variables above. Set Supabase Auth → URL Configuration → Site URL and redirect `https://<domain>/auth/callback`.
4. Point the domain, then add the Stripe webhook `https://<domain>/api/stripe/webhook`.
(Vercel also works unchanged.)

## Known limitations
- Single-user workspaces: no organizations/seat invites; no ERP connectors; CSV export only.
- AI features need `GEMINI_API_KEY`; not exercised against the live API (no key supplied).
- "Preview" product pages describe modules not yet built in the app.
- Stripe links are test-mode; webhook untested against live Stripe.
