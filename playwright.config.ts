import { defineConfig, devices } from '@playwright/test'

const PORT = 3100
export const BASE_URL = `http://localhost:${PORT}`

export default defineConfig({
  testDir: './tests/e2e',
  timeout: 60_000,
  expect: { timeout: 10_000 },
  reporter: [['list']],
  use: { baseURL: BASE_URL, trace: 'retain-on-failure' },
  // Uses the Microsoft Edge already installed on this machine (Chromium engine), so no browser download is needed.
  projects: [{ name: 'edge-desktop', use: { ...devices['Desktop Edge'], channel: 'msedge', viewport: { width: 1440, height: 900 } } }],
  webServer: {
    // The real production build. The console mailer keeps tests from sending email.
    command: `npm run build && npm run start -- -p ${PORT}`,
    url: BASE_URL,
    timeout: 600_000,
    reuseExistingServer: false,
    env: { ENQUIRY_MAILER: 'console', NEXT_PUBLIC_SITE_URL: BASE_URL },
  },
})
