import { expect, test } from '@playwright/test';

test('dropdown Handling', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.locator("//select[@id='country']").selectOption({ label: 'India' });
  await page.locator("//select[@id='country']").selectOption('usa');
  await page.locator("//select[@id='country']").selectOption({ value: 'germany' });
  await page.locator("//select[@id='country']").selectOption({ index: 1 });

await page.waitForTimeout(5000);
});

test('find total options', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await expect(page.locator('#country option')).toHaveCount(10);
});

test('find  options by truthy', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
const options=await page.$$('#country option')
let status=false;
for(const option of options)
{
  //console.log(await option.textContent())
  let value=await option.textContent();
if(value?.includes('France'))
  {
    status=true;
    break;
  }
}
expect(status).toBeTruthy();
    await page.waitForTimeout(5000);
});

test('print all options', async ({ page }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

const values = await page.locator('#country option').evaluateAll((options) =>
  options.map((option) => ({
    text: option.textContent?.trim(),
    value: option.getAttribute('value')
  }))
);

console.log(values);

await page.waitForTimeout(5000);
});

