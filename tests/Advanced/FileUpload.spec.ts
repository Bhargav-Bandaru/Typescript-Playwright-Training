import { test, expect } from '@playwright/test';

test('Single File Upload', async ({ page }) => {

    await page.goto('https://testautomationpractice.blogspot.com/');
    await page.locator('#singleFileForm button').click();
    await page.locator('#singleFileInput')
              .setInputFiles('tests/uploadFiles/testfile1.txt');

    await expect(page.locator('#singleFileStatus'))
          .toContainText('testfile1.txt');

          await page.waitForTimeout(3000);

});

test.skip('Multiple File Upload', async ({ page }) => {
await page.goto('https://testautomationpractice.blogspot.com/');
await page.locator('#multipleFilesInput')
          .setInputFiles([
              'tests/uploadFiles/testfile1.txt',
              'tests/uploadFiles/testfile2.txt'
          ]);

await page.locator('#multipleFilesForm button').click();

await expect(page.locator('#multipleFilesStatus'))
          .toContainText('testfile2.txt');

          await page.waitForTimeout(5000);
});


