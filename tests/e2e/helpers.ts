import { request, expect, type APIRequestContext } from '@playwright/test'
import sharp from 'sharp'

export const BASE_URL = 'http://localhost:3100'
export const ADMIN = { email: 'admin@test.local', password: 'TestAdminPass123' }

export const newApi = () => request.newContext({ baseURL: BASE_URL })

/** API context logged in as the test admin (created through Payload's first-user route on a fresh test DB). */
export async function adminApi(): Promise<APIRequestContext> {
  const api = await newApi()
  let res = await api.post('/api/users/login', { data: ADMIN })
  if (res.status() !== 200) {
    await api.post('/api/users/first-register', { data: { ...ADMIN, 'confirm-password': ADMIN.password } })
    res = await api.post('/api/users/login', { data: ADMIN })
  }
  expect(res.status(), await res.text()).toBe(200)
  return api
}

let counter = 0
export const unique = (prefix: string) => `${prefix} ${Date.now().toString(36)}${counter++}`

export async function createCategory(api: APIRequestContext) {
  const res = await api.post('/api/categories', { data: { name: unique('Category'), summary: 'Test category' } })
  expect(res.status(), await res.text()).toBe(201)
  return (await res.json()).doc as { id: number; slug: string; name: string }
}

export async function createProduct(api: APIRequestContext, categoryId: number, extra: Record<string, unknown> = {}) {
  const res = await api.post('/api/products', {
    data: { name: unique('Product'), category: categoryId, specs: [{ label: 'Volume', value: '2 ml' }], ...extra },
  })
  expect(res.status(), await res.text()).toBe(201)
  return (await res.json()).doc as { id: number; name: string }
}

export const uploadMedia = (api: APIRequestContext, file: { name: string; mimeType: string; buffer: Buffer }) =>
  api.post('/api/media', { multipart: { file, _payload: JSON.stringify({ alt: 'Test photo' }) } })

export const pngImage = () =>
  sharp({ create: { width: 300, height: 300, channels: 3, background: { r: 46, g: 158, b: 62 } } }).png().toBuffer()

/** A valid PNG larger than 2 MB (random noise does not compress). */
export async function largePng(): Promise<Buffer> {
  const raw = Buffer.alloc(1100 * 1100 * 3)
  for (let i = 0; i < raw.length; i++) raw[i] = Math.floor(Math.random() * 256)
  return sharp(raw, { raw: { width: 1100, height: 1100, channels: 3 } }).png({ compressionLevel: 0 }).toBuffer()
}

export const svgImage = () => Buffer.from('<svg xmlns="http://www.w3.org/2000/svg"><script>alert(1)</script></svg>')
