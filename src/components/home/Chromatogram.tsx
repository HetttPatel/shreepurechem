import Link from "next/link";

import type { CatalogCategory } from "@/services/catalog";

// A chromatogram as navigation: one peak per category, peak height = number of products in the range.
const W = 1200;
const BASE = 262;
const XS = [80, 215, 335, 470, 595, 715, 815, 950, 1100];
const SHORT: Record<string, string> = {
  vials: "Vials",
  "caps-and-septa": "Caps & Septa",
  "ferrules-and-tubings": "Ferrules & Tubing",
  filters: "Filters",
  "suction-filters-and-unions": "Suction Filters",
  "hplc-safety-can": "Safety Can",
  "mobile-phase-safety-cap": "Safety Cap",
  "analytical-glassware": "Glassware",
  "columns-and-consumables": "Columns",
};

export function Chromatogram({ categories }: { categories: CatalogCategory[] }) {
  const peaks = categories.slice(0, XS.length).map((c, i) => ({ c, x: XS[i], h: 36 + c.productCount * 9.5, s: 15 + (i % 3) * 3 }));

  // Sum of gaussians plus a deterministic ripple, so the baseline looks like a real detector trace.
  const points: string[] = [];
  for (let x = 0; x <= W; x += 4) {
    const y = peaks.reduce((acc, p) => acc + p.h * Math.exp(-((x - p.x) ** 2) / (2 * p.s ** 2)), 0);
    const noise = Math.sin(x * 0.19) * 0.9 + Math.sin(x * 0.047) * 1.4;
    points.push(`${x === 0 ? "M" : "L"}${x} ${(BASE - y - noise).toFixed(1)}`);
  }
  const line = points.join(" ");

  return (
    <figure className="mt-6 sm:mt-8">
      <div className="relative">
        <div className="-mx-4 overflow-x-auto px-4 pb-2 sm:mx-0 sm:px-0" tabIndex={0} role="region" aria-label="Product categories chart, scroll sideways to see all">
        <div className="relative min-w-[880px]" style={{ aspectRatio: `${W} / 300` }}>
          <svg viewBox={`0 0 ${W} 300`} className="absolute inset-0 size-full" role="img" aria-label="A chromatogram: each peak is one of our product categories, and taller peaks have more products.">
            <defs>
              <linearGradient id="trace-fill" x1="0" y1="0" x2="0" y2="1">
                <stop offset="0" stopColor="#1e7fd8" stopOpacity="0.22" />
                <stop offset="1" stopColor="#1e7fd8" stopOpacity="0" />
              </linearGradient>
            </defs>
            <path d={`${line} L${W} ${BASE} L0 ${BASE} Z`} fill="url(#trace-fill)" className="trace-fill" />
            <line x1="0" x2={W} y1={BASE + 1} y2={BASE + 1} stroke="#3daa35" strokeWidth="2" />
            {Array.from({ length: 25 }, (_, i) => (
              <line key={i} x1={i * 50} x2={i * 50} y1={BASE + 1} y2={BASE + (i % 5 === 0 ? 12 : 6)} stroke="#94a3b8" strokeWidth="1" />
            ))}
            <path d={line} fill="none" stroke="#155da6" strokeWidth="2.5" strokeLinejoin="round" pathLength={1} className="trace-line" />
          </svg>
          {peaks.map(({ c, x, h }) => (
            <Link
              key={c.slug}
              href={`/products/${c.slug}`}
              className="peak-label group absolute whitespace-nowrap rounded-md px-2 py-1 text-center text-[13px] font-semibold leading-tight text-ink hover:bg-white hover:text-brand-700 hover:shadow-card"
              style={{ left: `${(x / W) * 100}%`, top: `${((BASE - h - 8) / 300) * 100}%`, transform: "translate(-50%, -100%)" }}
            >
              {SHORT[c.slug] ?? c.name}
              <span className="block text-xs font-normal text-slate-500 group-hover:text-brand-700">{c.productCount} {c.productCount === 1 ? "product" : "products"}</span>
            </Link>
          ))}
        </div>
        </div>
        <div aria-hidden className="pointer-events-none absolute inset-y-0 right-0 w-12 bg-gradient-to-l from-[#f4f7fa] to-transparent sm:hidden" />
      </div>
      <figcaption className="mt-1 text-sm text-slate-500">
        Each peak is a product range. Taller means more products. Select one to browse it.
        <span className="sm:hidden"> Swipe sideways to see them all.</span>
      </figcaption>
    </figure>
  );
}
