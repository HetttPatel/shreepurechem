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

## Setup record (2026-12-19)

**Vercel** (account `ddump6244-4375`, team `dump12`, Hobby plan)
- CLI 69.5.1 installed globally and signed in. Project `shreepurechem` created and linked (`.vercel/`, git-ignored).
- The first `vercel deploy` of a new project went out as a **production** deployment: https://shreepurechem.vercel.app (public). Later `vercel deploy` runs create previews. `vercel remove` takes it down.
- GitHub auto-deploy is **not** connected yet: Vercel needs a "Login Connection" to the GitHub account (Vercel account settings, in a browser). Until then, deploy from the CLI.
- Guidance: the Vercel plugin is active in this environment. The Vercel MCP server entry exists but needs OAuth approval from you (`/mcp`).

**Neon** (project `shreepurechem`, `aged-haze-60158420`, org `org-sweet-frog-87546513`, branch `production`)
- CLI 9.22.2 installed globally and signed in (OAuth).
- Project linked in `.neon` (git-ignored). Credentials pulled into `.env.local` (git-ignored). The existing `.env` was left unchanged.
- No `neon.ts` and no `@neon/*` packages added, because the site does not use a database. Add them only when it does.
- Neon MCP server installed globally for Claude Code. It uses an API key that reaches everything the account can. Revoke with `neon api-keys revoke 3660357`, or reinstall with `neon mcp --oauth --agent claude-code -y`.
- Neon skills `neon` and `neon-postgres` installed at user level.

**GitHub**: https://github.com/HetttPatel/shreepurechem (`main` pushed).
