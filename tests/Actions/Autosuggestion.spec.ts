import { expect, test } from '@playwright/test';

test('Select a city from the From suggestions', async ({ page }) => {
  
 
  await page.goto('https://www.redbus.in/');

  const fromInput = page.getByRole('combobox', { name: 'From' });
  await expect(fromInput).toBeVisible();
  await fromInput.fill('Hyderabad');

  const suggestion = page
    .getByRole('dialog', { name: 'Search suggestions' })
    .getByRole('button', { name: /^Hyderabad/ })
    .first();
  await expect(suggestion).toBeVisible();
  await suggestion.click();

  
await page.waitForTimeout(5000);
});

test('Select a city from the From suggestions using filter', async ({ page }) => {
  await page.goto('https://www.redbus.in/');

  const fromInput = page.getByRole('combobox', { name: 'From' });
  await expect(fromInput).toBeVisible();
  await fromInput.fill('Hyderabad');
const suggestion = page
  .getByRole('dialog', { name: 'Search suggestions' })
  .getByRole('button')
  .filter({ hasText: 'Kukatpally' });

await suggestion.click();

  
await page.waitForTimeout(5000);
});


test('Select a city from the From suggestions using loop filter', async ({ page }) => {
  await page.goto('https://www.redbus.in/');

  const fromInput = page.getByRole('combobox', { name: 'From' });
  await expect(fromInput).toBeVisible();
  await fromInput.fill('Hyderabad');
const suggestions = page
  .getByRole('dialog', { name: 'Search suggestions' })
  .getByRole('button');

const count = await suggestions.count();

for (let i = 0; i < count; i++) {
  const text = await suggestions.nth(i).textContent();

  if (text?.includes('Kukatpally')) {
    await suggestions.nth(i).click();
    break;
  }
}

  
await page.waitForTimeout(5000);
});