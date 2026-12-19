# Bug and risk report

Reviewed 2026-12-19: production build (passes, all public pages static), typecheck and lint (clean), code reading, and visual checks in Edge at 1440 px and 390 px.

| # | Severity | Finding | Fix | Status |
|---|---|---|---|---|
| 1 | High | The enquiry endpoint needs Payload and PostgreSQL. With no database on the host it fails and the enquiry is lost | Replace with the Resend email service (ticket 05) | Open |
| 2 | High | `siteUrl` falls back to `http://localhost:3000` in production, so share images and canonical URLs would point at localhost | Use the host's production URL variable, then a site constant (ticket 09) | Open |
| 3 | High | The build still ships the Payload admin (`/admin`) and its public REST API (`/api/[...slug]`) | Remove Payload (cleanup.md) | Open |
| 4 | Medium | No `sitemap.xml` or `robots.txt`, which a business site that wants to be found needs | Add `app/sitemap.ts` and `app/robots.ts` (ticket 09) | Open |
| 5 | Medium | The catalogue photos are only about 165 px wide at source, so enlarged tiles look soft | Sharpened 54 images and show category photos at 230 px in a frame. The real fix is original photos from the client | Mitigated |
| 6 | Medium | 19 products have no photo and show an icon tile | Client supplies photos (see `src/data/image-credits.md`) | Open, needs client |
| 7 | Medium | End-to-end tests need a PostgreSQL test database and Payload, so they cannot run for the static site | Replace with static smoke tests (ticket 07) | Open |
| 8 | Low | No-photo category tiles are full-bleed grey while photo tiles are framed | Frame the icon tile too | Open |
| 9 | Low | Dead code: `EmptyCatalogue`, the always-empty `specs` in the product card, the `.hex-pattern` and `.hex-clip` CSS, and an `images` script in package.json that points at a missing file | Remove (cleanup.md) | Open |
| 10 | Low | On phones the chromatogram scrolls sideways with no hint | Add an edge fade or a short hint | Open |
| 11 | Low | `next.config` still allows `/api/media/**` images | Remove with Payload | Open |
| 12 | Risk | No git commits exist. All 147 files are untracked, so any delete is permanent | Make an initial commit before cleanup (needs your OK) | Open |
| 13 | Info | Pore size 0.45 / 0.22 µm is still "pending client confirmation" | Launch checklist item | Open |
| 14 | Info | The honeypot is the only spam control | Accept for launch. Add rate limiting or BotID if spam appears | Accepted |

Fixed during this review: the zero-height category-card image, the stretched "Who we are" collage, the mis-centred chromatogram labels, and the missing `/products` entry in the image allow-list.
