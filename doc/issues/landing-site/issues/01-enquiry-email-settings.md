Status: ready-for-human

Set `RESEND_API_KEY`, `ENQUIRY_FROM` and `ENQUIRY_TO` as Vercel environment variables, then redeploy. Until then production enquiries answer 503 with the phone number.

Check first: Resend free-tier limits, and whether sending works without a verified domain (see `doc/README.md`, section 3). Verify with one real enquiry after the deploy.
