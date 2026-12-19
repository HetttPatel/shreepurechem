// The 9 catalogue categories, in catalogue order. `cover` is the product whose photo represents the category.
export type Category = { slug: string; name: string; summary: string; cover?: string };

export const categories: Category[] = [
  { slug: "vials", name: "Vials", summary: "HPLC and GC glass vials (Type 1), PP vials, shell vials and storage vials.", cover: "hplc-clear-glass-screw-type-vials-with-patch" },
  { slug: "caps-and-septa", name: "Caps & Septa", summary: "Screw caps, crimp caps and magnetic caps with PTFE / silicone septa, bonded and non-bonded.", cover: "blue-screw-cap-red-ptfe-red-silicone-septa-bonded-pre-slit" },
  { slug: "ferrules-and-tubings", name: "Ferrules & Tubings", summary: "PEEK ferrules, PEEK tubing in several internal diameters, and end plug fittings.", cover: "peek-tubing-i-d-0-5-mm-o-d-1-16" },
  { slug: "filters", name: "Syringe & Membrane Filters", summary: "Disposable nylon, PTFE and PVDF syringe filters in 13 mm and 25 mm, and membrane filters.", cover: "nylon-syringe-filter-25-mm-0-45-um" },
  { slug: "suction-filters-and-unions", name: "Suction Filters & Unions", summary: "Stainless steel and titanium suction filters, and SS and PEEK HPLC unions.", cover: "agilent-type-suction-filters" },
  { slug: "hplc-safety-can", name: "HPLC Solvent Waste Safety Can & Cap", summary: "Safe collection of HPLC solvent waste, with exhaust filters that trap volatile vapours." },
  { slug: "mobile-phase-safety-cap", name: "Mobile Phase Safety Cap", summary: "A safety cap for mobile phase bottles that limits solvent vapour in the lab." },
  { slug: "analytical-glassware", name: "Analytical Glassware", summary: "Flasks, pipettes, burettes, beakers, funnels and more for everyday lab work.", cover: "conical-flasks" },
  { slug: "columns-and-consumables", name: "HPLC / GC Columns & Consumables", summary: "HPLC and GC columns and consumables of leading brands under one roof." },
];
