import type { Metadata } from "next";
import Link from "next/link";

import { ProductGrid } from "@/components/products/ProductGrid";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { catalog } from "@/services/catalog";

export const metadata: Metadata = {
  title: "Products",
  description: "Analytical lab and chromatography consumables from Shree Pure Chem, Vadodara.",
};

export default function ProductsPage() {
  return (
    <>
      <PageHeader title="Our products" crumbs={[{ name: "Home", href: "/" }, { name: "Products" }]} />
      <Container className="py-10 sm:py-14">
        <nav aria-label="Categories" className="flex flex-wrap gap-2">
          {catalog.categories().map((c) => (
            <Link
              key={c.slug}
              href={`/products/${c.slug}`}
              className="rounded-full bg-white px-4 py-2 text-sm font-medium text-slate-700 ring-1 ring-slate-200 hover:bg-brand-50 hover:text-brand-800"
            >
              {c.name}
            </Link>
          ))}
        </nav>
        <ProductGrid products={catalog.products()} className="mt-6 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4" />
      </Container>
    </>
  );
}
