import { expect, test } from '@playwright/test';

test('Bootstrap dropdown handling', async ({ page }) => {
  await page.goto('https://getbootstrap.com/docs/5.3/components/dropdowns/');

  const dropdown = page.locator('.dropdown').filter({
    has: page.getByRole('button', { name: 'Dropdown button', exact: true }),
  }).first();
  const dropdownToggle = dropdown.getByRole('button', { name: 'Dropdown button', exact: true });
  const dropdownMenu = dropdown.locator('.dropdown-menu');

  await dropdownToggle.click();
  await expect(dropdownMenu).toBeVisible();

  await dropdownMenu.getByRole('link', { name: 'Action', exact: true }).click();
  await expect(dropdownMenu).toBeHidden();

  await page.waitForTimeout(5000);
});