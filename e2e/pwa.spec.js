// @ts-check
const { test, expect } = require('@playwright/test');
const BASE = process.env.E2E_BASE_URL || 'http://localhost:8080';

test('PWA carrega e consome API', async ({ page }) => {
  await page.goto(BASE);
  await expect(page).toHaveTitle(/Bootcamp/);
  await page.waitForSelector('[data-testid="api-result"]');
  const txt = await page.locator('[data-testid="api-result"]').innerText();
  expect(txt.length).toBeGreaterThan(0);
});
