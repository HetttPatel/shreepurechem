# 0001 Static site, no admin panel

**Status:** accepted 2026-12-19

The catalogue is fixed and the business is established, so the site launches as a static Next.js site.
Products and categories live in `src/data/`. Enquiries are emailed to the business and not stored.
The Payload CMS and PostgreSQL code is moved to `archive/payload-admin/` and is not built.

**Why:** it launches faster, hosts free on Vercel, and has no database to back up.

**Trade-off:** product changes need a developer edit and a redeploy (about 5 minutes).

**Reopen if:** the client asks to edit products themselves.
