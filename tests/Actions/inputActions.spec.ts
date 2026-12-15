import { expect, test } from '@playwright/test';

test('textBoxPractic', async ({ page }) => {
  // launching the url
  await page.goto('https://testautomationpractice.blogspot.com/');

  // verifying the title of the page is visible
  await expect(page.getByRole('heading', { name: 'Automation Testing Practice' })).toBeVisible();

  // filling the text box with the name, email and phone number
  await page.getByRole('textbox', { name: 'name' }).fill('Automation Testing');
  await page.getByPlaceholder('Enter EMail').fill('npx');
  await page.fill('//input[@id="phone"]', '+91 5845848');
 // await page.locator('//input[@id="name"]').fill('Automation Testing');

 await page.waitForTimeout(5000);
});