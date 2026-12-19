import type { TextField } from 'payload'

export const slugify = (input: string) =>
  input
    .toLowerCase()
    .replace(/[^a-z0-9]+/g, '-')
    .replace(/^-+|-+$/g, '')

/** URL slug, filled in automatically from the name. */
export const slugField: TextField = {
  name: 'slug',
  type: 'text',
  required: true,
  unique: true,
  admin: { position: 'sidebar', description: 'Used in the web address. Filled in automatically from the name.' },
  hooks: {
    beforeValidate: [({ value, data }) => slugify(String(value || data?.name || ''))],
  },
}
