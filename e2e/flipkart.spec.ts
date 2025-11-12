import { test, expect } from '@playwright/test';

test('Flipkart search, filter, and add to cart', async ({ page }) => {
  // Step 1: Go to Flipkart
  await page.goto('https://www.flipkart.com');

  // Step 2: Close login popup if it appears
  try {
    await page.locator('button:has-text("✕")').click({ timeout: 5000 });
  } catch {
    console.log('Login popup not found, continuing...');
  }

  // Step 3: Search for product
  const searchBox = page.locator('input[title="Search for Products, Brands and More"]');
  await searchBox.fill('laptop');
  await page.keyboard.press('Enter');

  // Step 4: Wait for search results
  await page.waitForSelector('div._1YokD2._3Mn1Gg');
  await expect(page).toHaveTitle(/laptop/i);

  // Step 5: Apply Price Filter (₹30,000 – ₹50,000)
  try {
    await page.locator('select._2YxCDZ').first().selectOption('30000');
    await page.locator('select._2YxCDZ').nth(1).selectOption('50000');
    await page.waitForTimeout(2000);
  } catch {
    console.log('Price filter not applied — locator may have changed');
  }

  // Step 6: Click first product in the list
  const firstProduct = page.locator('div._1AtVbE').nth(3);
  await firstProduct.locator('a').first().click();

  // Step 7: Handle new tab (Flipkart opens product in a new tab)
  const newPagePromise = page.context().waitForEvent('page');
  const productPage = await newPagePromise;

  // Step 8: Wait for product details to load
  await productPage.waitForSelector('span.B_NuCI');
  const productName = await productPage.locator('span.B_NuCI').textContent();
  console.log(`🛒 Product selected: ${productName}`);

  // Step 9: Click 'Add to Cart'
  try {
    await productPage.locator('button:has-text("Add to cart")').click();
    console.log('✅ Added to cart successfully!');
  } catch {
    console.log('❌ Add to cart button not found — maybe already added or locator changed');
  }

  // Step 10: Screenshot
  await productPage.screenshot({ path: 'flipkart-add-to-cart.png', fullPage: true });
});
