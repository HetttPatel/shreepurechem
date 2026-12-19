import type { Metadata } from "next";
import Link from "next/link";

import { EmptyCatalogue } from "@/components/products/EmptyCatalogue";
import { ProductCard } from "@/components/products/ProductCard";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { getCatalog } from "@/lib/catalog";


export const metadata: Metadata = {
  title: "Products",
  description: "Analytical lab and chromatography consumables from Shree Pure Chem, Vadodara.",
};

export default async function ProductsPage() {
  const { categories, products } = await getCatalog();

  return (
    <>
      <PageHeader title="Our products" crumbs={[{ name: "Home", href: "/" }, { name: "Products" }]} />
      <Container className="py-10 sm:py-14">
        {products.length === 0 ? (
          <EmptyCatalogue />
        ) : (
          <>
            {categories.length > 0 && (
              <nav aria-label="Categories" className="flex flex-wrap gap-2">
                {categories.map((c) => (
                  <Link
                    key={c.id}
                    href={`/products/${c.slug}`}
                    className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200 hover:bg-brand-50 hover:text-brand-800"
                  >
                    {c.name}
                  </Link>
                ))}
              </nav>
            )}
            <ul className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </>
        )}
      </Container>
    </>
  );
}
