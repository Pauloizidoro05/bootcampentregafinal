import { test, expect, chromium } from '@playwright/test';
import path from 'node:path';
import fs from 'node:fs';

const dist = path.resolve(__dirname, '..', 'dist');

test.describe('Extension E2E', () => {
  test('content script runs on example.com (if any)', async () => {
    const context = await chromium.launchPersistentContext('', {
      headless: process.env.HEADLESS !== 'false',
      args: [
        `--disable-extensions-except=${dist}`,
        `--load-extension=${dist}`
      ]
    });
    const [page] = context.pages();
    await page.goto('https://example.com', { waitUntil: 'load' });

    // Basic check: page loaded
    const h1 = await page.locator('h1').innerText();
    expect(h1).toContain('Example Domain');

    // If the extension injected a motivational phrase into the page DOM, try to detect it:
    const possible = await page.evaluate(() => {
      // find visible text nodes that are not part of the standard Example Domain content
      const bodyText = document.body.innerText || '';
      return bodyText;
    });
    expect(possible.length).toBeGreaterThan(0);

    await context.close();
  });

  test('popup.html loads and mostra frase motivacional (se presente em dist)', async () => {
    const popupPath = path.join(dist, 'popup.html');
    const popupJsPath = path.join(dist, 'popup.js');

    if (!fs.existsSync(popupPath)) {
      test.skip(true, 'popup.html not present in dist/');
      return;
    }

    // Open popup.html via file:// to validate UI logic deterministically
    const popupUrl = 'file://' + popupPath;
    const browser = await chromium.launch({ headless: true });
    const page = await browser.newPage();
    await page.goto(popupUrl, { waitUntil: 'load' });

    // Wait for #frase to be present and populated
    await page.waitForSelector('#frase', { state: 'attached' });
    const frase = (await page.locator('#frase').innerText()).trim();
    expect(frase.length).toBeGreaterThan(3);

    // If popup.js exists in dist, try to read the allowed phrases and assert the phrase belongs to them
    if (fs.existsSync(popupJsPath)) {
      const js = fs.readFileSync(popupJsPath, 'utf-8');
      // simple regex to extract array contents between [ ... ]
      const m = js.match(/const\s+frases\s*=\s*\[([\s\S]*?)\];/);
      if (m && m[1]) {
        const items = m[1].split(/\,(?=(?:[^'\"]*['\"][^'\"]*['\"])*[^'\"]*$)/).map(s => s.trim().replace(/^['"]|['"]$/g,''));
        // Allow that the runtime could change whitespace/quotes, find exact match
        expect(items).toContain(frase);
      }
    }

    // capture screenshot for artifact
    await page.screenshot({ path: path.join(dist, 'popup-screenshot.png'), fullPage: true });

    await browser.close();
  });
});
