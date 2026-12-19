# Approach — Shree Pure Chem Website (v5, static)

Scope is in [plan.md](plan.md). Decisions: `doc/adr/`.

| Decision | Why |
|---|---|
| **Static site, no admin** | Fixed catalogue, established business. Faster launch, free hosting, nothing to back up (ADR-0001) |
| **Products in `src/data/`** | Edited by a developer and redeployed |
| **Enquiries emailed via Resend, not stored** | Owners get notified at once. No database needed |
| **Honeypot spam check only** | Simple. Revisit if spam appears |
| **One image standard** | Consistent look (ADR-0002) |
| **Previous Payload + PostgreSQL build** | Archived in `archive/payload-admin/` in case an admin is wanted later |

```
Visitor → static pages (data in src/data) 
Visitor → enquiry form → /api/enquiry → Resend → business email
Visitor → WhatsApp button → wa.me/919879298727
```

Source material: `doc/logo.jpeg` and the catalogue PDF. Nothing is invented.
