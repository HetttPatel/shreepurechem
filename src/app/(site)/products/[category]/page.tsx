import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { ProductGrid } from "@/components/products/ProductGrid";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { catalog } from "@/services/catalog";

type Props = { params: Promise<{ category: string }> };

export const generateStaticParams = () => catalog.categories().map((c) => ({ category: c.slug }));

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const category = catalog.category((await params).category);
  if (!category) return { title: "Category not found" };
  return { title: category.name, description: category.summary };
}

export default async function CategoryPage({ params }: Props) {
  const category = catalog.category((await params).category);
  if (!category) notFound();
  const products = catalog.productsIn(category.slug);

  return (
    <>
      <PageHeader
        title={category.name}
        description={category.summary}
        crumbs={[{ name: "Home", href: "/" }, { name: "Products", href: "/products" }, { name: category.name }]}
      />
      <Container className="py-10 sm:py-14">
        <p className="text-sm text-slate-600">
          {products.length} {products.length === 1 ? "product" : "products"} — contact us for a quotation.
        </p>
        <ProductGrid products={products} className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4" />
      </Container>
    </>
  );
}
