# Architecture

Static Next.js 16 site (App Router). No database, no admin (ADR-0001). One server endpoint: the enquiry email.

## Layers (MVC, adapted to Next.js)

| Layer | Folder | What lives there |
|---|---|---|
| **Model** | `src/data/` | Products, categories. Plain typed arrays, no React. |
| **Services** (server only) | `src/services/` | `catalog.ts`, `enquiry.ts`, `mailer.ts`. Each starts with `import 'server-only'`, so a client component importing one fails the build. |
| **View** | `src/components/` | `ui/` primitives, `layout/`, `home/`, `products/`, `enquiry/`. Take typed props, never fetch. Only `Header` and `EnquiryForm` are client components. |
| **Controller** | `src/app/` | Pages and the one route handler. Thin: call a service, pass the result to views. |
| **Shared utilities** | `src/lib/` | Code that runs in both browser and server: `cn`, `enquiry-validation`. |
| **Config** | `src/config/` | `company` (facts from the catalogue), `home` (homepage copy), `site` (site URL, WhatsApp link). |

Dependency direction: `app -> components -> services -> data`. `lib` and `config` can be used by any layer.

## Deep modules (small interface, much behind it)

- **`catalog`**: `categories()`, `category(slug)`, `products()`, `productsIn(slug)`, `pick(slugs)`. Hides the data files, category names, product counts and cover photos.
- **`submitEnquiry(raw, mailer?)`**: one call does the spam check, validation and email, and returns a result the route maps to HTTP. Tested through the real endpoint.
- **`Mailer`**: the only seam with two real adapters: `resendMailer` (HTTP, no SDK) and `consoleMailer`. `defaultMailer()` picks one from the environment.

## Deliberately not added

- **React context**: nothing is shared across pages (no login, cart or filters).
- **Middleware / proxy**: nothing to intercept. Security headers are set in `next.config.ts` instead.
- **Database / ORM**: the catalogue is fixed data. Neon returns only if enquiry storage is wanted (see hosting.md).
- **Image optimiser**: photos are already small WebP files, so `images.unoptimized` saves the host quota.

## Reuse
- One `ProductGrid` for `/products` and every category page.
- One `ProductImage` for every tile, with `iconFor()` for products without a photo.
- Components use the service's types (`CatalogProduct`, `CatalogCategory`) directly. There are no copied view-model types.

## Flows
```
data -> catalog -> pages -> components
form (client) -> /api/enquiry -> submitEnquiry -> Mailer -> Resend -> business inbox
WhatsApp button -> wa.me/919879298727 (config/site.ts)
```

## Environment variables
| Name | Used for |
|---|---|
| `NEXT_PUBLIC_SITE_URL` | Optional. Overrides the detected site address |
| `RESEND_API_KEY`, `ENQUIRY_FROM`, `ENQUIRY_TO` | Enquiry email. All three are required in production |
| `ENQUIRY_MAILER=console` | Print enquiries instead of sending (tests, review previews) |

## Checks
`npm run typecheck`, `npm run lint`, `npm run test:e2e` (builds the site and runs 7 tests in Edge).
