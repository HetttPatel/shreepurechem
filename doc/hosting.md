# Hosting: Vercel and Neon

Checked 2026-12-19 against Vercel's and Neon's own pages.

## Verdict

- **Neon is not needed.** The site has no database since ADR-0001. Add Neon (free, via the Vercel Marketplace) only if enquiry storage or an admin returns later.
- **Owner decision (2026-12-19): use the free Vercel account.** The commercial-use wording below is recorded as an accepted risk.
- **Vercel runs this site well.** All public pages are static, plus one small function for the enquiry email. The production build passes locally.
- **The catch: Vercel Hobby (free) is for personal or non-commercial use only.** Vercel Terms of Service, Section 4: "You shall only use the Services under a Hobby plan for your personal or non-commercial use." A company website is commercial.

## Options

| Option | Cost | Note |
|---|---|---|
| Vercel Pro | about $20 per month per seat | Allowed for business use. The simplest path. |
| Vercel Hobby | free | Fine for private review previews. Not for the live business site under the terms above. |
| Another free static host (Cloudflare Pages, Netlify, GitHub Pages) | free | **Not verified in this session.** Check each host's terms. The site is static, so it moves easily. The enquiry endpoint would need that host's function support or a form service. |

## Limits that matter (Hobby, from Vercel docs)

100 GB data transfer, 1M requests, 1M function calls per month, 100 deployments per day. A small business site stays far below these.

## Neon Free (from Neon pricing)

1 GB storage per project, 100 compute-hours per month, scales to zero after 5 minutes idle. Neon's pricing page does not say whether commercial use is allowed on Free, so check its terms before relying on it for business data.

## Enquiry email

Planned: Resend. **Not verified:** the free-tier limits, and whether sending works without a verified domain. Typically, without a domain, mail can only go to the account owner's own address. Confirm before launch. With no domain yet, the fallback is a form service.

## Before deploying

- Install the Vercel CLI (`npm i -g vercel`) and log in. It is not installed now, and the Vercel connector in this session needs authorising.
- Set `RESEND_API_KEY` and the recipient address as environment variables. Never commit them.
- Decide the plan question above. Production deploys happen only after your approval.
