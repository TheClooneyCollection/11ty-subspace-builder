import { defineConfig, devices } from '@playwright/test';

// Browser scenarios build their own sample-enabled fixture, independent of site settings.
export default defineConfig({
  testDir: 'test/e2e',
  fullyParallel: false,
  forbidOnly: !!process.env.CI,
  retries: 0,
  workers: 1,
  reporter: process.env.CI ? 'list' : 'list',
  use: {
    baseURL: 'http://localhost:5173',
    trace: 'retain-on-failure',
  },
  projects: [
    {
      name: 'chromium',
      use: { ...devices['Desktop Chrome'] },
    },
  ],
  webServer: {
    command: 'node test/helpers/e2e-setup.js && npx http-server .cache/test-fixture/_site -p 5173 -s -c-1',
    url: 'http://localhost:5173/',
    reuseExistingServer: false,
    stdout: 'ignore',
    stderr: 'pipe',
    timeout: 120_000,
  },
});
