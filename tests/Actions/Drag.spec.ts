import { test, expect } from '@playwright/test';

test('Drag and Drop', async ({ page }) => {
 await page.goto('https://testautomationpractice.blogspot.com/')
 const source = await page.locator('#draggable')
 const target = await page.locator('#droppable')
 await source.dragTo(target)
 await page.screenshot({ path:'tests/screenshots/'+Date.now()+'dragAndDrop.png'})
 await page.waitForTimeout(5000);
});