import { defineConfig, devices } from '@playwright/test';
import path from 'node:path';

const distPath = path.join(__dirname, '..', 'dist');

const HEADLESS = process.env.HEADLESS !== 'false';

export default defineConfig({
  testDir: __dirname,
  retries: process.env.CI ? 2 : 0,
  timeout: 60_000,
  reporter: [['list'], ['html', { outputFolder: 'playwright-report' }]],
  use: {
    headless: HEADLESS,
    ignoreHTTPSErrors: true,
    trace: 'on-first-retry',
  },
  projects: [
    {
      name: 'chromium-with-extension',
      use: {
        ...devices['Desktop Chrome'],
        launchOptions: {
          args: [
            `--disable-extensions-except=${distPath}`,
            `--load-extension=${distPath}`,
            '--no-sandbox',
            '--disable-gpu',
          ]
        }
      }
    }
  ]
});
