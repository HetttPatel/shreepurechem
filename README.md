# Shree Pure Chem website

A static business website for Shree Pure Chem, a manufacturer and supplier of chromatography and analytical lab consumables in Vadodara, Gujarat. It is not an online shop: no cart, prices or accounts.

**Visitors can:** browse the landing page, 73 products in 9 categories, and Contact; send an enquiry (emailed to the business); and message the business on WhatsApp.

Built with Next.js 16, TypeScript and Tailwind CSS v4. No database and no admin. Products live in `src/data/`.

## Run it

```bash
npm install
npm run dev          # http://localhost:3000 (enquiries print to the terminal)
```

| Command | Does |
|---|---|
| `npm run build` / `npm start` | Production build and server |
| `npm run typecheck`, `npm run lint` | Static checks |
| `npm run test:e2e` | Builds the site and runs the end-to-end tests in Edge |

## Settings

Copy `.env.example` to `.env`. Only the enquiry email needs settings in production (`RESEND_API_KEY`, `ENQUIRY_FROM`, `ENQUIRY_TO`). Until they are set, the enquiry form tells visitors to call or use WhatsApp.

## Change the products

Edit `src/data/products.ts` and `src/data/categories.ts`, put the photo in `public/products/` (960x960 WebP), and redeploy.

## Documentation

Everything is in [`doc/`](doc/README.md): plan, approach, architecture, hosting, bug report, decisions and tickets.
