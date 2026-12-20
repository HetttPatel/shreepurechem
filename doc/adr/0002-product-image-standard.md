# 0002 Product image standard

**Status:** accepted 2026-12-19

Every Product image is a 960x960 px WebP on the catalogue's light-grey gradient background, with the product centred. The catalogue photos are only about 115 px wide at source, so they were enlarged 4x with AI upscaling and finished at 960 px. Tiny printed text in them is not reliable.

**Source order:**
1. A crop from the client's catalogue (the client's own photos of the real products).
2. If the catalogue has no photo, or shows another company's brand marks, a clean CC0 or public-domain photo, credited in `src/data/image-credits.md`.
3. If neither exists, a matching icon tile drawn by the site. Never an unverified or mismatched web image.

**Why:** most web photos of lab consumables are copyrighted or carry other brands' marks. A client-owned catalogue crop is accurate and safe to use.
