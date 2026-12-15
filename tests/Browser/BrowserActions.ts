import { expect, test } from '@playwright/test';

test('browserNavigations', async ({ page }) => {


  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.goto('https://www.google.com/');
  const context = page.context();
console.log("source is :",context); // Log the context ID for debugging

const pageTitle = await page.title();
console.log("Page title is:", pageTitle);
const pageURL = await page.url();
console.log("Page URL is:", pageURL);

  await page.goBack();
  await expect(page).toHaveURL('https://testautomationpractice.blogspot.com/');

  await page.goForward();
  await expect(page).toHaveURL('https://testautomationpractice.blogspot.com/');

  await page.reload();
  await expect(page).toHaveURL('https://www.google.com/');
  await expect(page).toHaveTitle(/Google/i);
});