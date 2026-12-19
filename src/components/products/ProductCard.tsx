import type { ProductVM } from "@/lib/catalog";
import { ProductImage, iconFor } from "./ProductImage";

/** Display-only product card (no prices, no cart). Horizontal on phones, stacked from 640px. */
export function ProductCard({ product }: { product: ProductVM }) {
  return (
    <article
      className="grid h-full grid-cols-[6.5rem_1fr] overflow-hidden rounded-2xl border border-slate-200/80 bg-white shadow-card sm:flex sm:flex-col"
      data-testid="product-card"
    >
      <ProductImage image={product.image} fallbackIcon={iconFor(product.name)} className="aspect-square sm:w-full" />
      <div className="flex min-w-0 flex-1 flex-col p-4 sm:p-5">
        <p className="text-[11px] font-semibold uppercase tracking-wider text-leaf-700 sm:text-xs">{product.categoryName}</p>
        <h3 className="mt-1 text-[15px] font-semibold leading-snug text-ink sm:mt-1.5 sm:text-base">{product.name}</h3>
        {product.specs.length > 0 && (
          <dl className="mt-2.5 flex flex-wrap gap-1.5 sm:mt-3">
            {product.specs.map((spec, i) => (
              <div key={`${spec.label}-${i}`} className="inline-flex items-center gap-1 rounded-md bg-slate-50 px-2 py-1 text-xs ring-1 ring-inset ring-slate-200">
                <dt className="text-slate-500">{spec.label}:</dt>
                <dd className="font-medium text-slate-800">{spec.value}</dd>
              </div>
            ))}
          </dl>
        )}
      </div>
    </article>
  );
}
