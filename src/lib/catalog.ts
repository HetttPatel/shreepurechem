import { cache } from 'react'

import { categories as categoryData } from '@/data/categories'
import { products as productData } from '@/data/products'

export type MediaVM = { url: string; alt: string }
export type CategoryVM = { id: string; slug: string; name: string; summary: string; image: MediaVM | null; productCount: number }
export type ProductVM = {
  id: string
  name: string
  categoryId: string
  categoryName: string
  specs: { label: string; value: string }[]
  image: MediaVM | null
}

/** All categories and products for the website, from the static data in `src/data`. */
export const getCatalog = cache(async () => {
  const nameOf = new Map(categoryData.map((c) => [c.slug, c.name]))

  const products: ProductVM[] = productData.map((p) => ({
    id: p.slug,
    name: p.name,
    categoryId: p.category,
    categoryName: nameOf.get(p.category) ?? '',
    specs: [],
    image: p.image ? { url: p.image, alt: p.name } : null,
  }))

  const categories: CategoryVM[] = categoryData.map((c) => {
    const inCategory = products.filter((p) => p.categoryId === c.slug)
    const cover = inCategory.find((p) => p.id === c.cover)?.image ?? inCategory.find((p) => p.image)?.image ?? null
    return { id: c.slug, slug: c.slug, name: c.name, summary: c.summary, image: cover, productCount: inCategory.length }
  })

  return { categories, products }
})
