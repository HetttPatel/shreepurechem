import 'server-only'

import { categories as categoryData, type Category } from '@/data/categories'
import { products as productData, type Product } from '@/data/products'

export type CatalogCategory = Category & { productCount: number; image: string | null }
export type CatalogProduct = Product & { categoryName: string }

const categoryName = new Map(categoryData.map((c) => [c.slug, c.name]))

const products: CatalogProduct[] = productData.map((p) => ({ ...p, categoryName: categoryName.get(p.category) ?? '' }))

const categories: CatalogCategory[] = categoryData.map((c) => {
  const inCategory = products.filter((p) => p.category === c.slug)
  const image = inCategory.find((p) => p.slug === c.cover)?.image ?? inCategory.find((p) => p.image)?.image ?? null
  return { ...c, productCount: inCategory.length, image }
})

/** The catalogue seen by the website: every category and product, with names and counts resolved. */
export const catalog = {
  categories: (): CatalogCategory[] => categories,
  category: (slug: string): CatalogCategory | undefined => categories.find((c) => c.slug === slug),
  products: (): CatalogProduct[] => products,
  productsIn: (categorySlug: string): CatalogProduct[] => products.filter((p) => p.category === categorySlug),
  /** Products by slug, in the order given; unknown slugs are skipped. */
  pick: (slugs: string[]): CatalogProduct[] => slugs.flatMap((s) => products.find((p) => p.slug === s) ?? []),
}
