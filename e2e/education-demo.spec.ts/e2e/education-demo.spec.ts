import { test,expect } from '@playwright/test';
test ('EducationDemo-Login Test',async ({page}) => {
    await page.goto ('https://practicetestautomation.com/practice-test-login/');
    await page.fill ('#username','student');
     await page.fill ('#password','password123');
     await page.click('#submit');
       await expect(page.locator('h1')).toHaveText('Logged In Successfully');
  await expect(page).toHaveURL(/.*logged-in-successfully/);

  // Step 5: Logout
  await page.click('text=Log out');
});
