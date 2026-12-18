# Deployment

## 1. Supabase
1. SQL editor → run `supabase/migrations/0001_init.sql`.
2. Settings → API → Exposed schemas: add `ledgeros`.
3. Auth → URL configuration: set Site URL and add `<site>/auth/callback` to redirect URLs.
4. Auth → Email provider: decide whether to require email confirmation (currently auto-confirm on the supplied project).

## 2. Stripe
Payment links are used for checkout. Plans are activated **only** by the webhook, never from the redirect.
1. Developers → Webhooks → endpoint `<site>/api/stripe/webhook`, event `checkout.session.completed`.
2. Put the signing secret in `STRIPE_WEBHOOK_SECRET`.
3. Plans are matched by `amount_total` ($47 / $57 / $97); the org is identified by `client_reference_id`, which the app appends to each link.

## 3. Hostinger (Node.js hosting)
1. Create a Node.js web app (Node 20+), connect the GitHub repo.
2. Build `npm ci && npm run build`; start `npm start`.
3. Set variables from `docs/ENVIRONMENT.md` in the hosting panel.
4. Point the domain, enable SSL, update Supabase redirect URLs.

## 4. Vercel (alternative)
Import the repo, set the same env vars, framework preset Next.js.
