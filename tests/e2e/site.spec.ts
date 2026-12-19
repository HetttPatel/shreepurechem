import { expect, test } from '@playwright/test'

const CATEGORY_SLUGS = [
  'vials', 'caps-and-septa', 'ferrules-and-tubings', 'filters', 'suction-filters-and-unions',
  'hplc-safety-can', 'mobile-phase-safety-cap', 'analytical-glassware', 'columns-and-consumables',
]
const valid = { name: 'Rahul Patel', company: 'Acme Labs', email: 'rahul@example.com', phone: '+91 98765 43210', city: 'Vadodara', message: 'Please quote 500 HPLC vials.' }

test('every page loads and unknown pages show the 404', async ({ page }) => {
  for (const path of ['/', '/products', '/enquiry', '/contact', ...CATEGORY_SLUGS.map((s) => `/products/${s}`)]) {
    expect((await page.goto(path))?.status(), path).toBe(200)
  }
  expect((await page.goto('/no-such-page'))?.status()).toBe(404)
})

test('catalogue: 73 products, 9 categories, each peak opens its category', async ({ page }) => {
  await page.goto('/products')
  await expect(page.getByTestId('product-card')).toHaveCount(73)
  await page.goto('/')
  await expect(page.getByTestId('category-card')).toHaveCount(9)
  await page.getByRole('link', { name: /^Vials/ }).first().click()
  await expect(page).toHaveURL(/\/products\/vials$/)
  await expect(page.getByTestId('product-card')).toHaveCount(16)
})

test('WhatsApp button points at the business number', async ({ page }) => {
  await page.goto('/')
  await expect(page.getByTestId('whatsapp-fab')).toHaveAttribute('href', /^https:\/\/wa\.me\/919879298727/)
})

test('admin and CMS routes no longer exist', async ({ request }) => {
  for (const path of ['/admin', '/api/users', '/api/media']) expect((await request.get(path)).status(), path).toBe(404)
})

test('sitemap, robots and security headers', async ({ request }) => {
  const sitemap = await (await request.get('/sitemap.xml')).text()
  expect(sitemap).toContain('/products/vials')
  expect(await (await request.get('/robots.txt')).text()).toContain('Sitemap:')
  const headers = (await request.get('/')).headers()
  expect(headers['x-content-type-options']).toBe('nosniff')
  expect(headers['x-frame-options']).toBe('DENY')
})

test('enquiry API: validation, spam trap and success', async ({ request }) => {
  const invalid = await request.post('/api/enquiry', { data: { name: '', email: 'nope', phone: '1', message: '' } })
  expect(invalid.status()).toBe(400)
  expect(Object.keys((await invalid.json()).errors)).toEqual(expect.arrayContaining(['name', 'email', 'phone', 'message']))

  expect((await request.post('/api/enquiry', { data: { ...valid, website: 'http://spam.example' } })).status()).toBe(400)
  expect((await request.post('/api/enquiry', { data: valid })).status()).toBe(201)
  expect((await request.post('/api/enquiry', { data: 'not json', headers: { 'Content-Type': 'text/plain' } })).status()).toBe(400)
})

test('enquiry form: shows errors, then confirms', async ({ page }) => {
  await page.goto('/enquiry')
  await page.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(page.locator('#enquiry-name')).toHaveAttribute('aria-invalid', 'true')

  await page.locator('#enquiry-name').fill(valid.name)
  await page.locator('#enquiry-email').fill(valid.email)
  await page.locator('#enquiry-phone').fill(valid.phone)
  await page.locator('#enquiry-message').fill(valid.message)
  await page.getByRole('button', { name: 'Send enquiry' }).click()
  await expect(page.getByTestId('enquiry-success')).toBeVisible()
})
