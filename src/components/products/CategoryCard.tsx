import Link from "next/link";
import { ArrowRight } from "lucide-react";
import type { CatalogCategory } from "@/services/catalog";
import { ProductImage, iconFor } from "./ProductImage";

/** Compact horizontal card on phones; image-on-top card from 768px (3×3 grid, approved design). */
export function CategoryCard({ category }: { category: CatalogCategory }) {
  const count = category.productCount;
  return (
    <Link
      href={`/products/${category.slug}`}
      className="group flex h-full overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card transition-all duration-300 hover:-translate-y-0.5 hover:border-brand-200 hover:shadow-card-hover md:flex-col"
      data-testid="category-card"
    >
      <ProductImage src={category.image} alt={category.name} fallbackIcon={iconFor(category.name)} contain className="w-28 shrink-0 self-stretch md:aspect-[3/2] md:w-auto" sizes="(min-width: 768px) 33vw, 112px" />
      <div className="flex min-w-0 flex-1 flex-col p-4 md:p-5">
        <h3 className="font-semibold text-ink group-hover:text-brand-700 md:text-lg">{category.name}</h3>
        {category.summary && (
          <p className="mt-1 line-clamp-2 text-sm leading-relaxed text-slate-600 md:mt-2 md:line-clamp-none">{category.summary}</p>
        )}
        <div className="mt-auto flex items-center justify-between pt-3 text-sm md:pt-5">
          <span className="text-slate-500">
            {count} {count === 1 ? "product" : "products"}
          </span>
          <span className="inline-flex items-center gap-1 font-semibold text-brand-700">
            View <span className="hidden md:inline">range</span>
            <ArrowRight aria-hidden className="size-4 transition-transform group-hover:translate-x-1" />
          </span>
        </div>
      </div>
    </Link>
  );
}
