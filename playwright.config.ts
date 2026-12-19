import { defineConfig, devices } from '@playwright/test'
import nextEnv from '@next/env'

// Load .env so TEST_DATABASE_URL and PAYLOAD_SECRET are available to the test server.
nextEnv.loadEnvConfig(process.cwd())

const PORT = 3100
export const BASE_URL = `http://localhost:${PORT}`

const testDatabaseURL = process.env.TEST_DATABASE_URL ?? ''

export default defineConfig({
  testDir: './tests/e2e',
  // One worker: the suites share one throwaway database and run in file order (01-…, 02-…).
  fullyParallel: false,
  workers: 1,
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [['list'], ['html', { open: 'never' }]],
  globalSetup: './tests/e2e/global-setup.ts',
  use: {
    baseURL: BASE_URL,
    // Uses the Microsoft Edge already installed on this machine (Chromium engine), so no browser download is needed.
    channel: 'msedge',
    trace: 'retain-on-failure',
    screenshot: 'only-on-failure',
  },
  projects: [{ name: 'edge-desktop', use: { ...devices['Desktop Edge'], channel: 'msedge', viewport: { width: 1440, height: 900 } } }],
  webServer: {
    // Production build + start, against the throwaway test database only.
    command: `npm run build && npm run start -- -p ${PORT}`,
    url: BASE_URL,
    timeout: 600_000,
    reuseExistingServer: false,
    env: {
      DATABASE_URL: testDatabaseURL,
      SERVER_URL: BASE_URL,
      MEDIA_DIR: 'media-test',
    },
  },
})
