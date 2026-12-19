import type { CatalogProduct } from "@/services/catalog";
import { ProductCard } from "./ProductCard";

/** The product grid shared by /products and every category page. */
export function ProductGrid({ products, className }: { products: CatalogProduct[]; className?: string }) {
  return (
    <ul className={className ?? "grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4"}>
      {products.map((p) => (
        <li key={p.slug}>
          <ProductCard product={p} />
        </li>
      ))}
    </ul>
  );
}
