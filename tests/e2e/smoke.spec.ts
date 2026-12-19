import { expect, test } from '@playwright/test'

import { adminApi, createCategory, createProduct, largePng, newApi, pngImage, svgImage, uploadMedia } from './helpers'

test.describe.configure({ mode: 'serial' })

test('website pages load, empty catalogue shows a friendly message', async ({ page }) => {
  for (const path of ['/', '/products', '/enquiry', '/contact']) {
    expect((await page.goto(path))?.status(), path).toBe(200)
  }
  await page.goto('/')
  await expect(page.getByTestId('empty-catalogue')).toBeVisible()
  expect((await page.goto('/no-such-page'))?.status()).toBe(404)
})

test('admin adds a category and product with a photo, and visitors see them', async ({ page }) => {
  const admin = await adminApi()
  const photo = await uploadMedia(admin, { name: 'vial.png', mimeType: 'image/png', buffer: await pngImage() })
  expect(photo.status(), await photo.text()).toBe(201)

  const category = await createCategory(admin)
  const product = await createProduct(admin, category.id, { image: (await photo.json()).doc.id })

  await page.goto(`/products/${category.slug}`)
  await expect(page.getByTestId('product-card').filter({ hasText: product.name })).toBeVisible()
  await page.goto('/')
  await expect(page.getByTestId('category-card').filter({ hasText: category.name })).toBeVisible()
})

test('photos must be JPG/PNG/WebP under 2 MB, and only the admin can upload', async () => {
  const admin = await adminApi()
  expect((await uploadMedia(admin, { name: 'big.png', mimeType: 'image/png', buffer: await largePng() })).status()).toBe(413)
  expect((await uploadMedia(admin, { name: 'logo.svg', mimeType: 'image/svg+xml', buffer: svgImage() })).status()).toBe(400)
  const visitor = await uploadMedia(await newApi(), { name: 'a.png', mimeType: 'image/png', buffer: await pngImage() })
  expect([401, 403]).toContain(visitor.status())
})

test('visitors cannot change the catalogue', async () => {
  const visitor = await newApi()
  expect((await visitor.post('/api/categories', { data: { name: 'Hacked' } })).status()).toBe(403)
})

test('enquiry form: validation, then saved and visible to the admin only', async ({ page }) => {
  await page.goto('/enquiry')
  await page.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(page.locator('#enquiry-name')).toHaveAttribute('aria-invalid', 'true')

  const email = `buyer-${Date.now()}@example.com`
  await page.locator('#enquiry-name').fill('Rahul Patel')
  await page.locator('#enquiry-email').fill(email)
  await page.locator('#enquiry-phone').fill('+91 99999 88888')
  await page.locator('#enquiry-message').fill('Need 10 packs of 2 ml amber vials.')
  await page.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(page.getByTestId('enquiry-success')).toBeVisible()

  expect((await (await newApi()).get('/api/enquiries')).status()).toBe(403)
  const admin = await adminApi()
  const found = await admin.get(`/api/enquiries?where[email][equals]=${encodeURIComponent(email)}`)
  expect((await found.json()).docs).toHaveLength(1)
})

test('no horizontal scrolling on a phone', async ({ page }) => {
  await page.setViewportSize({ width: 375, height: 800 })
  for (const path of ['/', '/products', '/enquiry', '/contact']) {
    await page.goto(path)
    const fits = await page.evaluate(() => document.documentElement.scrollWidth <= document.documentElement.clientWidth)
    expect(fits, path).toBe(true)
  }
})
