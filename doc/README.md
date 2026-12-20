# Shree Pure Chem — project docs

A static business website for a Vadodara maker and supplier of chromatography and analytical lab consumables. It is **not an online shop**: no cart, prices, payments, accounts or admin panel (ADR-0001).

**Status (2026-12-20):** built, tested (7 end-to-end tests pass) and live on Vercel. Waiting for the enquiry email settings and client photos for 18 products.

| Section | Covers |
|---|---|
| [1. Plan](#1-plan) | What visitors can do, decisions, open items |
| [2. Architecture](#2-architecture) | Code layers, modules, environment variables, checks |
| [3. Hosting](#3-hosting) | Vercel, deploying, accepted risk, enquiry email |
| [4. Other docs](#4-other-docs) | Glossary, decisions, tickets, inventory, source files |

---

## 1. Plan

**Visitors can**
- Browse the landing page, Products (73 items in 9 categories), category pages and Contact (with map).
- Send the enquiry form (name, company, email, phone, city, message). It is emailed to the business and not stored.
- Tap the WhatsApp button (+91 98792 98727, `wa.me/919879298727`).

**Decisions**

| Decision | Why |
|---|---|
| Static site, no database, no admin | Fixed catalogue, established business. Free hosting, nothing to back up (ADR-0001) |
| Products and categories in `src/data/` | A developer edits them and redeploys (about 5 minutes) |
| Enquiries emailed with Resend, not stored | Owners are notified at once. No database needed |
| Honeypot is the only spam control | Simple. Add rate limiting or BotID if spam appears |
| One product image standard | Consistent look (ADR-0002) |

Facts come only from the client's catalogue PDF and logo in this folder. Nothing is invented. Company details are in `src/config/company.ts`.

**Open items**
- **Enquiry email settings:** [ticket 01](issues/landing-site/issues/01-enquiry-email-settings.md). Until set, production enquiries answer 503 with the phone number.
- **Photos for 18 products:** [ticket 02](issues/landing-site/issues/02-product-photos.md). They show an icon tile.
- **Pore size:** syringe filters print ".45MM" / ".22MM" and the site shows 0.45 / 0.22 µm. The client agreed to proceed; final confirmation is pending ([inventory](product-inventory.md)).

**Later (not planned):** client-editable admin, enquiry storage and dashboard, spam rate limiting, search and filters, other languages.

---

## 2. Architecture

Static Next.js 16 site (App Router) with Tailwind CSS v4 and TypeScript. One server endpoint: `/api/enquiry`.

| Layer | Folder | What lives there |
|---|---|---|
| Model | `src/data/` | Products, categories, image credits. Plain typed arrays, no React |
| Services (server only) | `src/services/` | `catalog.ts`, `enquiry.ts`, `mailer.ts`. Each starts with `import 'server-only'`, so a client component importing one fails the build |
| View | `src/components/` | `ui/`, `layout/`, `home/`, `products/`, `enquiry/`. Typed props, never fetch. Only `Header` and `EnquiryForm` are client components |
| Controller | `src/app/` | Pages, the one route handler, `sitemap.ts`, `robots.ts`. Thin: call a service, pass the result to views |
| Shared | `src/lib/` | Browser and server code: `cn`, `enquiry-validation` |
| Config | `src/config/` | `company` (catalogue facts), `home` (homepage copy), `site` (site URL, WhatsApp link) |

Dependency direction: `app -> components -> services -> data`. `lib` and `config` can be used anywhere.

**Key modules**
- `catalog`: `categories()`, `category(slug)`, `products()`, `productsIn(slug)`, `pick(slugs)`. Hides data files, names, counts and cover photos.
- `submitEnquiry(raw, mailer?)`: spam check, validation and email in one call. The route maps the result to HTTP.
- `Mailer`: `resendMailer` (HTTP, no SDK) or `consoleMailer`. `defaultMailer()` picks one from the environment.
- One `ProductGrid` serves `/products` and every category page. One `ProductImage` serves every tile, with `iconFor()` for products without a photo.

**Not used, on purpose:** React context, middleware, a database or ORM, and the Next image optimiser (`images.unoptimized`, since photos are already small WebP). Security headers are set in `next.config.ts`.

**Flows**
```
data -> catalog -> pages -> components
form (client) -> /api/enquiry -> submitEnquiry -> Mailer -> Resend -> business inbox
WhatsApp button -> wa.me/919879298727
```

**Environment variables** (copy `.env.example` to `.env` locally)

| Name | Used for |
|---|---|
| `RESEND_API_KEY`, `ENQUIRY_FROM`, `ENQUIRY_TO` | Enquiry email. All three required in production |
| `NEXT_PUBLIC_SITE_URL` | Optional. Overrides the detected site address (falls back to Vercel's production URL) |
| `ENQUIRY_MAILER=console` | Print enquiries instead of sending (tests, previews) |

**Checks:** `npm run typecheck`, `npm run lint`, `npm run test:e2e` (builds the site and runs 7 tests in Edge, including that `/admin`, `/api/users` and `/api/media` return 404).

---

## 3. Hosting

The site runs on **Vercel** (free Hobby plan, owner decision): static pages plus one small function for the enquiry email.

| Item | Value |
|---|---|
| Live site | https://shreepurechem.vercel.app (production, owner-approved) |
| Vercel | account `ddump6244-4375`, team `dump12`, project `shreepurechem`, linked locally in `.vercel/` (git-ignored) |
| Code | https://github.com/HetttPatel/shreepurechem (`main`) |
| Deploy | CLI only: `vercel deploy` (preview), `vercel deploy --prod` (production, needs owner approval). GitHub auto-deploy needs a Login Connection in Vercel account settings and is not connected |
| Take down | `vercel remove` |
| Tooling on this PC | Vercel CLI (global npm package), signed in |

**Risk accepted by the owner:** Vercel Hobby is for personal or non-commercial use (Terms of Service, Section 4), and a company site is commercial. The alternative is Vercel Pro (about $20 per month per seat). Other free static hosts (Cloudflare Pages, Netlify, GitHub Pages) were **not verified**; check their terms before moving. Hobby limits (100 GB transfer, 1M requests, 1M function calls per month, 100 deployments per day) are far above this site's needs.

**Enquiry email (Resend):** set `RESEND_API_KEY`, `ENQUIRY_FROM` and `ENQUIRY_TO` as Vercel environment variables (none are set yet) and never commit them. **Not verified:** Resend's free-tier limits, and whether sending works without a verified domain (typically mail can then go only to the account owner's address). If that blocks the client, use a form service instead.

---

## 4. Other docs

| Doc | What it holds |
|---|---|
| [GLOSSARY.md](GLOSSARY.md) | Vocabulary: Product, Category, Enquiry, Catalogue, Product image |
| [adr/](adr/) | ADR-0001 static site, no admin. ADR-0002 product image standard |
| [issues/landing-site/](issues/landing-site/spec.md) | Spec and open tickets (the local issue tracker) |
| [agents/](agents/) | Config the AI skills read: issue tracker, triage labels, domain docs |
| [product-inventory.md](product-inventory.md) | All 73 products traced to catalogue pages |
| `ANALYTICAL LAB CONSUMABLES CATALOGUE.pdf`, `logo.jpeg` | Client source material |
