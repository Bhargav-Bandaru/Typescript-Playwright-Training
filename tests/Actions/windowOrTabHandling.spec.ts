import { test } from '@playwright/test';

test('getting CONTEXT WITH PAGES', async ({ page, context }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');
  await page.locator("//button[contains(text(),'New Tab')]").click();

  await context.waitForEvent('page');
  const pages = context.pages();
  console.log(`Total tabs: ${pages.length}`);
  for (const tab of pages) {
    console.log(await tab.title());
  }
});


test('getting WITH PAGES AND Navigate to TABS', async ({ page, context }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const [newPage] = await Promise.all([
    context.waitForEvent('page'),
    page.locator("//button[contains(text(),'New Tab')]").click(),
  ]);

  await newPage.waitForLoadState();
  await newPage.bringToFront();

  console.log(`Total tabs: ${context.pages().length}`);
  console.log(`Active page title: ${await newPage.title()}`);
});

test('handles multiple tabs', async ({ page, context }) => {
  await page.goto('https://testautomationpractice.blogspot.com/');

  const tabs = [page]; // Include the original tab

  // Click "New Tab" twice and capture each tab as it opens
  for (let i = 0; i < 1; i++) {
    const [newTab] = await Promise.all([
      context.waitForEvent('page'),
      page.locator("//button[contains(text(),'New Tab')]").click(),
    ]);

    await newTab.waitForLoadState();
    tabs.push(newTab);
  }

  console.log(`Total tabs: ${context.pages().length}`);

  // Switch to each tab and read its title
  for (const [index, tab] of tabs.entries()) {
    await tab.bringToFront();
    console.log(`Tab ${index + 1} title: ${await tab.title()}`);
  }
});
  