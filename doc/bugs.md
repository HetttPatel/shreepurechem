# Bug and risk report

Reviewed 2026-12-19. Method: production build, typecheck, lint, code reading, visual checks in Edge at 1440 px and 390 px, and 7 end-to-end tests against the production build (all pass).

| # | Severity | Finding | Fix | Status |
|---|---|---|---|---|
| 1 | High | The enquiry endpoint needed Payload and PostgreSQL, so it would fail on the host and lose the enquiry | Rewritten: `services/enquiry.ts` sends email through a swappable mailer (Resend, or console in development) | **Fixed** |
| 2 | High | `siteUrl` fell back to localhost in production | `config/site.ts` now uses `NEXT_PUBLIC_SITE_URL`, then Vercel's production URL | **Fixed** |
| 3 | High | The build shipped the Payload admin and its public REST API | Payload removed. A test checks `/admin`, `/api/users` and `/api/media` return 404 | **Fixed** |
| 4 | Medium | No `sitemap.xml` or `robots.txt` | Added `app/sitemap.ts` and `app/robots.ts` (tested) | **Fixed** |
| 5 | Medium | Catalogue photos are only about 115 px wide at source, so they looked soft | Enlarged 4x with Real-ESRGAN, finished at 960 px (54 images, 960 KB total). Next resizes them per device. Printed micro-text is not reliable | **Fixed** |
| 6 | Medium | 18 products have no photo and show an icon tile. A search of 153 openly licensed web images found only one usable (micropipette) | Client supplies original photos. Drop a 960x960 WebP in `public/products/` and set `image` in `products.ts` | Open, needs client |
| 7 | Medium | End-to-end tests needed a database and Payload | Replaced with 7 static-site tests | **Fixed** |
| 8 | Low | No-photo category tiles were full-bleed while photo tiles were framed | Icon tile is framed too | **Fixed** |
| 9 | Low | Dead code: `EmptyCatalogue`, empty `specs`, unused CSS classes, a script pointing at a missing file | Removed | **Fixed** |
| 10 | Low | On phones the chromatogram scrolled sideways with no hint | Right-edge fade plus a "swipe sideways" caption | **Fixed** |
| 11 | Low | Config allowed `/api/media/**` images | Removed. Images are served as-is (`unoptimized`) | **Fixed** |
| 12 | Risk | No git history, so deletes were permanent | Initial commit 9512ea8 made before cleanup | **Fixed** |
| 13 | Risk | Production enquiries return a friendly 503 until `RESEND_API_KEY`, `ENQUIRY_FROM` and `ENQUIRY_TO` are set | Set the three variables on the host. Verified: unconfigured production answers 503 with the phone number | Open, needs your settings |
| 14 | Risk | Vercel Hobby (free) is for personal or non-commercial use (Terms, Section 4) | Your decision to use the free plan is recorded. See hosting.md | Accepted by owner |
| 15 | Info | The honeypot is the only spam control | Accept for launch. Add rate limiting or BotID if spam appears | Accepted |
| 16 | Info | Pore size 0.45 / 0.22 µm is flagged "pending client confirmation" in `product-inventory.md` | Owner chose to skip the launch-checklist note | Skipped by owner |

Fixed during review: zero-height category-card image, stretched "Who we are" collage, mis-centred chromatogram labels.
