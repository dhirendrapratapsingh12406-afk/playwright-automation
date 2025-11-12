import { test, expect } from '@playwright/test';

test('Google Search Test', async ({ page }) => {
  await page.goto('https://www.google.com/');
  await page.fill('textarea[name="q"]', 'Playwright automation');
     await page.keyboard.press('Enter');
     await expect(page).toHaveTitle(/Playwright/);
page.locator('input[name="username"]')
page.getByRole('button', { name: 'Login' })
page.getByText('Submit')

});
