import { APIError, type CollectionConfig } from 'payload'

import { anyone, isAdmin } from '../access'
import { slugField } from '../fields/slug'

export const Categories: CollectionConfig = {
  slug: 'categories',
  defaultSort: 'name',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'updatedAt'] },
  access: { read: anyone, create: isAdmin, update: isAdmin, delete: isAdmin },
  hooks: {
    // Products must always belong to a category.
    beforeDelete: [
      async ({ req, id }) => {
        const { totalDocs } = await req.payload.count({ collection: 'products', where: { category: { equals: id } }, req })
        if (totalDocs > 0) throw new APIError('This category still has products. Move or delete them first.', 400, undefined, true)
      },
    ],
  },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'summary', type: 'textarea' },
    { name: 'image', type: 'upload', relationTo: 'media' },
    slugField,
  ],
}
