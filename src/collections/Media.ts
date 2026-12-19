import path from 'path'
import type { CollectionConfig } from 'payload'
import { fileURLToPath } from 'url'

import { anyone, isAdmin } from '../access'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export const MAX_UPLOAD_BYTES = 2 * 1024 * 1024 // 2 MB

export const Media: CollectionConfig = {
  slug: 'media',
  admin: { useAsTitle: 'alt', description: 'JPG, PNG or WebP images under 2 MB.' },
  access: { read: anyone, create: isAdmin, update: isAdmin, delete: isAdmin },
  upload: {
    staticDir: process.env.MEDIA_DIR || path.resolve(dirname, '../../media'),
    mimeTypes: ['image/jpeg', 'image/png', 'image/webp'],
    formatOptions: { format: 'webp', options: { quality: 82 } },
    imageSizes: [{ name: 'card', width: 800, height: 800, fit: 'inside', withoutEnlargement: true }],
    adminThumbnail: 'card',
  },
  fields: [{ name: 'alt', label: 'Alt text', type: 'text', required: true }],
}
