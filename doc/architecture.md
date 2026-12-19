# Architecture

Static Next.js 16 site (App Router). No database, no admin (ADR-0001). One server endpoint: the enquiry email.

## MVC mapping (adapted to Next.js)

| Layer | Folder | Rule |
|---|---|---|
| **Model**: data and types | `src/data/` | Products, categories, company facts, homepage copy. Plain typed arrays. No React. |
| **Service**: logic over the model | `src/services/` | `catalog.ts` (queries), `enquiry.ts` (validate and send), `email.ts` (Resend adapter). No JSX. |
| **View**: presentation | `src/components/` | `ui/` primitives, `layout/`, `home/`, `products/`, `enquiry/`. They take typed props and never fetch. |
| **Controller**: routing | `src/app/` | Pages and route handlers stay thin: call a service, pass the result to views. |
| Config | `src/config/` | `site.ts` (URLs, WhatsApp link), `company.ts` |

Dependency direction: `app -> components -> services -> data`. Never the reverse.

## Target folder tree

```
src/
  app/(site)/        pages: /, /products, /products/[category], /contact, /enquiry
  app/(site)/api/enquiry/route.ts
  app/sitemap.ts, robots.ts
  components/{ui,layout,home,products,enquiry}/
  services/{catalog,enquiry,email}.ts
  data/{products,categories,company,home}.ts, image-credits.md
  config/site.ts
public/{images,products}/
tests/e2e/           Playwright smoke tests against the built site
doc/                 all documentation
```

## Reuse rules

1. One `ProductGrid` renders products on `/products` and on every category page. Today that markup is duplicated.
2. Components take `Product` and `Category` from `src/data` directly. Remove the view-model copies (`ProductVM`, `CategoryVM`, `MediaVM`) and the always-empty `specs` field.
3. One `ProductImage` for every tile. Fallback icons come from `iconFor()` only.
4. Enquiry validation lives in `services/enquiry.ts` and is imported by both the form and the route. (It is already shared today as `lib/enquiry-validation.ts`; it just moves.)
5. Page chrome (page header, CTA band) comes from `ui/` components, not copied JSX.

## Data flow

```
data/*.ts -> services/catalog.ts -> pages -> components
form -> /api/enquiry -> services/enquiry.ts -> services/email.ts -> Resend -> business inbox
WhatsApp button -> wa.me/919879298727 (built in config/site.ts)
```

## Hosting

See [hosting.md](hosting.md).
