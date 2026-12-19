import type { CollectionConfig } from 'payload'

import { isAdmin } from '../access'

/** Website enquiries — created only by the enquiry form, read by the admin. */
export const Enquiries: CollectionConfig = {
  slug: 'enquiries',
  defaultSort: '-createdAt',
  admin: { useAsTitle: 'name', defaultColumns: ['name', 'company', 'phone', 'createdAt'] },
  access: { read: isAdmin, create: () => false, update: () => false, delete: isAdmin },
  fields: [
    { name: 'name', type: 'text', required: true },
    { name: 'company', type: 'text' },
    { name: 'email', type: 'email', required: true },
    { name: 'phone', type: 'text', required: true },
    { name: 'city', type: 'text' },
    { name: 'message', type: 'textarea', required: true },
  ],
}
