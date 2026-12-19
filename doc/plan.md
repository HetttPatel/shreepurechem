# Shree Pure Chem — Website Plan (v5, static)

## Scope
A business website. It is **not an online shop**: no cart, prices, payments or accounts. There is **no admin panel** (ADR-0001).

**Visitors**
- Browse the landing page, Products (73 items in 9 categories), category pages and Contact.
- Send the enquiry form (name, company, email, phone, city, message). It is emailed to the business.
- Tap the WhatsApp button (+91 98792 98727).

## Tech
Next.js 16 + TypeScript + Tailwind CSS v4, deployed on Vercel (free account, owner decision). Enquiry email through Resend, configured by environment variables. No database.

## Design
Variant A: brand colours from the logo, honeycomb hero, category grid, Who-we-are, featured safety can, how-to-order steps, CTA band, footer. Made more engaging in the visual gate. Responsive on mobile, tablet and desktop.

## Content
- Company details: `src/config/company.ts`. Products: `src/data/` (from `product-inventory.md`).
- Product images follow ADR-0002 (960x960 WebP, grey gradient, catalogue crops first).
- **Launch checklist:** enquiry email settings (`RESEND_API_KEY`, `ENQUIRY_FROM`, `ENQUIRY_TO`). The pore-size note was skipped by the owner.

## Order of work
Tickets are in `doc/issues/landing-site/issues/`: data → images → visual preview (user approves) → pages → enquiry email → WhatsApp/contact → verify → preview deploy (user approves) → production.

## Later
Client-editable admin, enquiry storage and dashboard, spam rate limiting, search and filters, other languages.
