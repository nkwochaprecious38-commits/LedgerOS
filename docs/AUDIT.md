# Reference audit and checklist

Reference: rillet.com (Webflow; ~290 URLs). Copy, branding and imagery are original; the reference's logo and assets were not used.

## Page inventory
| Reference area | LedgerOS | Status |
|---|---|---|
| Home (announcement bar, pill nav, hero, feature cards, Aura tabs, integrations orbit, stats, testimonial carousel, product carousel, giant footer word, CTA) | `/` | Built |
| 15 `/product/*` | `/product/[slug]` | Built (15) |
| 17 `/solutions/*` | roles + industries | Built (5 roles, 12 industries) |
| 6 `/compare/*` | `/compare/[slug]` | Built (6) |
| ~90 `/integrations/*` | `/integrations/[slug]` | ~43; Live vs Roadmap labelled |
| `/customers`, case studies | illustrative scenarios | 4, clearly labelled fictional |
| ~200 `/blog/*` | `/blog` | 12 original posts |
| about, careers, customer-success, contact-us, talk-to-sales, public-demo, community, partners, resources, webinars, news, help-center, CPA implementations | yes | Built |
| Legal (privacy, terms, cookies, MSA, DPA, sub-processors, security) | yes | Starter templates, not legal advice |
| Pricing | `/pricing` | Not in the reference; added for the Stripe plans |
| Auth + app | login, signup, forgot/reset, `/app/*` | Built |

## Verified vs. unverified
**Verified locally:** typecheck, production build, 13 unit tests (CSV, ledger maths, Aura validation, plan limits, Stripe HMAC), Postgres logic in PGlite (balanced/immutable entries, RPCs, RLS isolation), `/app` redirects to login, no horizontal overflow at 390 px.
**Unverified until the migration is applied and keys supplied:** live signup/login, data flows, uploads, Gemini calls, Stripe activation.

## Known differences
- Fonts: Archivo + Hanken Grotesk replace the proprietary reference faces.
- Painted textures recreated in CSS/SVG.
- No fabricated customers, testimonials, leadership or investors.
- Connectors beyond CSV import, Storage and Gemini are roadmap.
- No team invitations or FX revaluation yet.
