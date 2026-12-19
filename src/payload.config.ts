import { postgresAdapter } from '@payloadcms/db-postgres'
import path from 'path'
import { APIError, buildConfig } from 'payload'
import sharp from 'sharp'
import { fileURLToPath } from 'url'

import { Categories } from './collections/Categories'
import { Enquiries } from './collections/Enquiries'
import { MAX_UPLOAD_BYTES, Media } from './collections/Media'
import { Products } from './collections/Products'
import { Users } from './collections/Users'

const dirname = path.dirname(fileURLToPath(import.meta.url))

export default buildConfig({
  serverURL: process.env.SERVER_URL || 'http://localhost:3000',
  secret: process.env.PAYLOAD_SECRET || '',
  admin: {
    user: Users.slug,
    importMap: { baseDir: path.resolve(dirname) },
    meta: { titleSuffix: ' — Shree Pure Chem Admin' },
    components: {
      graphics: {
        Logo: '/components/admin/AdminLogo#AdminLogo',
        Icon: '/components/admin/AdminIcon#AdminIcon',
      },
    },
  },
  collections: [Categories, Products, Media, Enquiries, Users],
  db: postgresAdapter({
    pool: { connectionString: process.env.DATABASE_URL },
    push: false, // tables are created by `npm run db:migrate`
    migrationDir: path.resolve(dirname, 'migrations'),
  }),
  sharp,
  typescript: { outputFile: path.resolve(dirname, 'payload-types.ts') },
  graphQL: { disable: true },
  upload: {
    limits: { fileSize: MAX_UPLOAD_BYTES },
    // Shows the admin a clear message when an image is over 2 MB.
    limitHandler: () => {
      throw new APIError('Image must be under 2 MB (JPG, PNG or WebP).', 413, undefined, true)
    },
  },
  telemetry: false,
})
