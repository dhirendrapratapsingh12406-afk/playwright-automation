import { test, expect } from '@playwright/test';
test('test', async ({ page }) => {

  await page.goto('https://www.google.com/sorry/index?continue=https://www.google.com/search%3Fq%3Dmakut%26oq%3Dmakut%26gs_lcrp%3DEgZjaHJvbWUyBggAEEUYOdIBCDYwNTRqMGoyqAIAsAIA%26sourceid%3Dchrome%26ie%3DUTF-8%26sei%3DLtQRadvrMJOJ4-EPh4ud4AY&q=EgRzoNHSGK-ox8gGIjAOQvN9kHksEPAjf61W3X04CuWgr7v8d7rtk2GbTy1VL5Ec64Q9j2DdoUk5KCgpkdcyAVJaAUM');

  await page.locator('iframe[name="a-qjvd9ti1gklh"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();

  await page.locator('iframe[name="c-qjvd9ti1gklh"]').contentFrame().locator('[id="5"]').click();

  await page.locator('iframe[name="c-qjvd9ti1gklh"]').contentFrame().locator('[id="9"]').click();

  await page.locator('iframe[name="c-qjvd9ti1gklh"]').contentFrame().locator('[id="10"]').click();

  await page.locator('iframe[name="c-qjvd9ti1gklh"]').contentFrame().locator('[id="6"]').click();

  await page.locator('iframe[name="c-qjvd9ti1gklh"]').contentFrame().getByRole('button', { name: 'Verify' }).click();

  await page.locator('iframe[name="c-qjvd9ti1gklh"]').contentFrame().locator('[id="1"]').click();

  await page.locator('iframe[name="c-qjvd9ti1gklh"]').contentFrame().locator('[id="2"]').click();

  await page.locator('iframe[name="c-qjvd9ti1gklh"]').contentFrame().locator('[id="4"]').click();

  await page.locator('iframe[name="c-qjvd9ti1gklh"]').contentFrame().getByRole('button', { name: 'Verify' }).click();

  await page.getByRole('link', { name: 'MAKAUT, W.B. Makaut https://' }).click();

  await page.getByRole('listitem').nth(1).click();

  const page1Promise = page.waitForEvent('popup');

  await page.getByRole('link', { name: 'Click to Visit' }).first().click();

  const page1 = await page1Promise;

  await page1.getByRole('link', { name: 'STUDENT Click here to Login' }).click();

  await page1.locator('#username').click();

  await page1.locator('#username').fill('12500321018');

  await page1.locator('#password').click();

  await page1.locator('#password').fill('3515266');

  await page1.getByText('Submit').click();
  await page1.getByRole('button', { name: 'OK' }).click();
});
