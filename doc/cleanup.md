# Cleanup plan: the 147 untracked files

Nothing is committed yet. **Make an initial commit before deleting anything.**

| Area | Files | Action |
|---|---|---|
| `public/products/` | 54 | Keep (new product images) |
| `src/components/` (ui, layout, home, products, enquiry) | 16 | Keep. Reuse changes per architecture.md |
| `src/components/admin/` | 2 | Remove (Payload admin logo and icon) |
| `src/app/(site)/` | 14 | Keep. Thin out per architecture.md |
| `src/app/(payload)/` | about 4 | Remove (admin and its REST API) |
| `src/collections/`, `src/fields/`, `src/access/`, `src/migrations/`, `src/payload.config.ts`, `src/payload-types.ts` | 8 | Remove (Payload) |
| `src/data/`, `src/config/`, `src/lib/` | 9 | Keep. `lib/` moves into `services/` and `config/` |
| `db/`, `docker-compose.yml` | 2 | Remove |
| `.env.example` | 1 | Rewrite for Resend (the database settings go) |
| `tests/e2e/` | 3 | Rewrite as static smoke tests |
| `next.config.ts`, `package.json`, `package-lock.json` | 3 | Remove the Payload plugin and the `payload`, `@payloadcms/*` and `graphql` packages |
| `README.md` | 1 | Rewrite (it still describes the admin and Docker) |
| `doc/` (including issues, adr, agents) | about 25 | Keep. This is the single docs folder |
| `.claude/` | 1 | Your choice: ignore it in git or commit it |
| Config files (eslint, postcss, tsconfig, playwright, .gitignore, AGENTS.md) | 7 | Keep. The Playwright config loses the database setup |

Safe order: initial commit, remove Payload, restructure to services, add the enquiry email, add sitemap and robots, rewrite tests and README, then verify with build, lint and e2e.
