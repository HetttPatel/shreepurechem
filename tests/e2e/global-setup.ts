import { execSync } from 'node:child_process'
import fs from 'node:fs'

/** Resets the throwaway test database (name must end with _test) before the tests run. */
export default async function globalSetup() {
  const url = process.env.TEST_DATABASE_URL
  if (!url || !new URL(url).pathname.endsWith('_test')) {
    throw new Error('TEST_DATABASE_URL must point to a database whose name ends with "_test".')
  }
  execSync('npx payload migrate:fresh --force-accept-warning', { env: { ...process.env, DATABASE_URL: url }, stdio: 'pipe' })
  fs.rmSync('media-test', { recursive: true, force: true })
}
