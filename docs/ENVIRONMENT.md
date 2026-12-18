# Environment variables

| Variable | Scope | Required | Purpose |
|---|---|---|---|
| `NEXT_PUBLIC_SUPABASE_URL` | public | yes | Supabase project URL |
| `NEXT_PUBLIC_SUPABASE_ANON_KEY` | public | yes | Supabase anon (public) key; protected by RLS |
| `SUPABASE_SERVICE_ROLE_KEY` | **server secret** | for payments/admin/leads | Used only by the Stripe webhook and admin routes. Never expose client-side |
| `GEMINI_API_KEY` | **server secret** | for Aura AI | Gemini REST calls, server-side only |
| `STRIPE_WEBHOOK_SECRET` | **server secret** | for activation | Verifies `checkout.session.completed` events |
| `ADMIN_EMAILS` | server | optional | Comma-separated emails allowed into `/app/admin` |

See `.env.example` for the exact names of the Stripe link variables and any others. `.env.local` is gitignored; never commit real values.
