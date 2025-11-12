import { test, expect } from '@playwright/test';

test('Google search test', async ({ page }) => {
  await page.goto('https://www.google.com');
  await page.locator('textarea[name="q"]').fill('Playwright');
  await page.keyboard.press('Enter');
  await page.waitForTimeout(2000); // wait for results
  await expect(page).toHaveTitle(/Playwright/);
});
