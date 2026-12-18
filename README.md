# LedgerOS

AI-native accounting platform: public marketing site, authentication, and a multi-tenant finance app (general ledger, receivables, payables, bank reconciliation, close checklist, reports, documents, Aura AI assistant, billing).

**Stack:** Next.js 15 (App Router) · React 19 · TypeScript · Tailwind 3 · Supabase (Auth, Postgres, Storage, RLS) · Gemini (server-side only) · Stripe payment links + webhook.

## Quick start
```bash
npm install
cp .env.example .env.local   # fill in values, see docs/ENVIRONMENT.md
npm run dev                  # http://localhost:3000
npm test                     # unit tests (CSV, ledger maths, Aura validation, Stripe signature, plans)
npm run typecheck && npm run build
```

## Database
Run `supabase/migrations/0001_init.sql` once in the Supabase SQL editor. It creates a dedicated **`ledgeros`** schema (so it cannot clash with other apps in the same project), tables, RLS policies, RPCs, triggers and the private `ledgeros-documents` bucket. Then expose the schema: Settings → API → *Exposed schemas* → add `ledgeros` (the migration also attempts this). See `docs/DEPLOYMENT.md`.

## Docs
- `docs/ENVIRONMENT.md` – every environment variable
- `docs/DEPLOYMENT.md` – Supabase, Stripe webhook and Hostinger (Node.js) / Vercel deployment
- `docs/AUDIT.md` – reference audit, page inventory, checklist and known differences
