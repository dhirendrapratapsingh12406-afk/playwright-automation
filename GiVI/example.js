import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.google.com/?zx=1762755586442&no_sw_cr=1');
  await page.getByRole('link', { name: 'Store' }).click();
  await page.getByRole('link', { name: 'Browse Pixel phones' }).click();
  await page.getByRole('region', { name: 'Products' }).getByLabel('Learn more about Pixel 10', { exact: true }).click();
});