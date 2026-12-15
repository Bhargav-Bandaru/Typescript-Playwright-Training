//provide me script to perform scroll to view action in playwright using typescript
import { test, expect } from '@playwright/test';

test('Scroll to View', async ({ page }) => {
    await page.goto('https://testautomationpractice.blogspot.com/');
    const element = await page.locator('//button[@id=\'btn3\']');
    await element.scrollIntoViewIfNeeded();
    await page.waitForTimeout(5000);
});