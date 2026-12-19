import type { CollectionConfig } from 'payload'

import { isAdmin } from '../access'

/** Admin login accounts. Website visitors never log in. */
export const Users: CollectionConfig = {
  slug: 'users',
  auth: true,
  admin: { useAsTitle: 'email' },
  access: { read: isAdmin, create: isAdmin, update: isAdmin, delete: isAdmin },
  fields: [],
}
