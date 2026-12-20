# 0001 Static site, no admin panel

**Status:** accepted 2026-12-19

The catalogue is fixed and the business is established, so the site is a static Next.js site. Products and categories live in `src/data/`. Enquiries are emailed to the business and not stored. There is no database and no CMS.

**Why:** it launches faster, hosts free on Vercel, and has nothing to back up.

**Trade-off:** product changes need a developer edit and a redeploy (about 5 minutes).

**Reopen if:** the client asks to edit products themselves, or enquiries need to be stored.
