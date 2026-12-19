# Cleanup (done 2026-12-19)

Safety commit first: `9512ea8`. Everything removed below can be restored from it (`git show 9512ea8:<path>`).

**Removed:** the Payload admin and REST API (`src/app/(payload)`), `src/collections`, `src/fields`, `src/access`, `src/migrations`, `src/payload.config.ts`, `src/payload-types.ts`, `src/components/admin`, `db/`, `docker-compose.yml`, the database-based end-to-end tests, the `EmptyCatalogue` component, unused CSS, and the packages `payload`, `@payloadcms/*`, `graphql` and `sharp`.

**Added:** `src/services/` (catalog, enquiry, mailer), `config/site.ts`, `ProductGrid`, `sitemap.ts`, `robots.ts`, security headers, 7 new end-to-end tests.

**Kept:** every visitor feature: landing page, 73 products and 9 category pages, enquiry form, WhatsApp button, Contact page with map.
