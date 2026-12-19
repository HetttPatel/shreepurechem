import type { Metadata } from "next";
import { notFound } from "next/navigation";

import { EmptyCatalogue } from "@/components/products/EmptyCatalogue";
import { ProductCard } from "@/components/products/ProductCard";
import { Container } from "@/components/ui/Container";
import { PageHeader } from "@/components/ui/PageHeader";
import { getCatalog } from "@/lib/catalog";


import { categories as categoryData } from "@/data/categories";

export const generateStaticParams = () => categoryData.map((c) => ({ category: c.slug }));

type Props = { params: Promise<{ category: string }> };

async function load(slug: string) {
  const { categories, products } = await getCatalog();
  const category = categories.find((c) => c.slug === slug);
  return category ? { category, products: products.filter((p) => p.categoryId === category.id) } : null;
}

export async function generateMetadata({ params }: Props): Promise<Metadata> {
  const data = await load((await params).category);
  if (!data) return { title: "Category not found" };
  return {
    title: data.category.name,
    description: data.category.summary || `${data.category.name} from Shree Pure Chem, Vadodara. Send us an enquiry for a quotation.`,
  };
}

export default async function CategoryPage({ params }: Props) {
  const data = await load((await params).category);
  if (!data) notFound();
  const { category, products } = data;


  return (
    <>
      <PageHeader
        title={category.name}
        description={category.summary || undefined}
        crumbs={[{ name: "Home", href: "/" }, { name: "Products", href: "/products" }, { name: category.name }]}
      />
      <Container className="py-10 sm:py-14">
        {products.length > 0 ? (
          <>
            <p className="text-sm text-slate-600">
              {products.length} {products.length === 1 ? "product" : "products"} — contact us for a quotation.
            </p>
            <ul className="mt-4 grid gap-4 sm:grid-cols-2 sm:gap-5 lg:grid-cols-3 xl:grid-cols-4">
              {products.map((p) => (
                <li key={p.id}>
                  <ProductCard product={p} />
                </li>
              ))}
            </ul>
          </>
        ) : (
          <EmptyCatalogue title="Products in this category are coming soon" />
        )}
      </Container>
    </>
  );
}
