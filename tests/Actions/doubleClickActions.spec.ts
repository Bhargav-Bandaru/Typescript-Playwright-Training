import {test,expect} from '@playwright/test';
test('double click', async ({ page }) => {
 await page.goto('https://testautomationpractice.blogspot.com/')
 const source = await page.locator("//button[contains(text(),'Copy Text')]");
 await source.dblclick();
 await page.waitForTimeout(5000);

});


