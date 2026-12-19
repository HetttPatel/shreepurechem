import type { CatalogProduct } from "@/services/catalog";
import { ProductImage, iconFor } from "./ProductImage";

/** Display-only product card (no prices, no cart). Horizontal on phones, stacked from 640px. */
export function ProductCard({ product }: { product: CatalogProduct }) {
  return (
    <article
      className="grid h-full grid-cols-[6.5rem_1fr] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card sm:flex sm:flex-col"
      data-testid="product-card"
    >
      <ProductImage src={product.image} alt={product.name} fallbackIcon={iconFor(product.name)} className="aspect-square sm:w-full" />
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <p className="text-sm font-semibold text-leaf-700">{product.categoryName}</p>
        <h3 className="mt-1 text-[15px] font-semibold leading-snug text-ink sm:mt-1.5 sm:text-base">{product.name}</h3>
      </div>
    </article>
  );
}
