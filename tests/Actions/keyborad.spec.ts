import { test, expect, Locator, Page } from '@playwright/test';



test('Keyboard actions', async ({ page }) => {
    
    await page.goto("https://gotranscript.com/text-compare")


     await page.type('[name="text1"]','welcome to automation')

    //Ctrl + A   - Select the text
    await page.keyboard.press('Meta+A')

    //Ctrl + C  - copy the text
    await page.keyboard.press('Meta+C')

    //Tab
    await page.keyboard.down('Tab')
    await page.keyboard.up('Tab')
       
     
    //Ctrl + V  - paste the text
    await page.keyboard.press('Meta+V')

    await page.waitForTimeout(5000);

});

test('Keyboard actions other Approach', async ({ page }) => {
    
await page.goto("https://gotranscript.com/text-compare")
const source = page.locator('[name="text1"]');
const target = page.locator('[name="text2"]');
await source.fill('welcome to automation');
await source.press('Control+A');
await source.press('Control+C');
await target.click();
await target.press('Control+V');
await expect(target).toHaveValue('welcome to automation');

   });

