import { test, expect } from '@playwright/test';
test('Mouse hower', async ({ page }) => {
 await page.goto('https://testautomationpractice.blogspot.com/')
 const howerElement = await page.locator(".dropbtn");
 await howerElement.hover();
 await page.waitForTimeout(5000);



});

