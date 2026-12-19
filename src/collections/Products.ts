import type { CollectionConfig } from 'payload'

import { anyone, isAdmin } from '../access'

/** Display-only catalogue products (no prices, no online orders). */
export const Products: CollectionConfig = {
  slug: 'products',
  defaultSort: 'name',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'category', 'updatedAt'] },
  access: { read: anyone, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'category', type: 'relationship', relationTo: 'categories', required: true },
    { name: 'image', type: 'upload', relationTo: 'media' },
    {
      name: 'specs',
      label: 'Specifications',
      type: 'array',
      admin: { description: 'e.g. Volume — 1.5 ml / 2 ml' },
      fields: [
        {
          type: 'row',
          fields: [
            { name: 'label', type: 'text', required: true },
            { name: 'value', type: 'text', required: true },
          ],
        },
      ],
    },
  ],
}
