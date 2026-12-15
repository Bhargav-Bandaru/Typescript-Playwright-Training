import { chromium } from '@playwright/test';

async function runBrowserCore() {
  const browser = await chromium.launch({ headless: false });

  // All three tabs share this context's cookies, storage, and geolocation.
  const context = await browser.newContext({
    viewport: { width: 1920, height: 1080 },
    geolocation: { latitude: 18.52, longitude: 73.85 },
    permissions: ['geolocation'],
  });

  // Open three tabs in the same context.
  const [page, adminPage, userPage] = await Promise.all([
    context.newPage(),
    context.newPage(),
    context.newPage(),
  ]);

  await Promise.all([
    page.goto('https://www.google.com'),
    adminPage.goto('https://www.amazon.com'),
    userPage.goto('https://www.selenium.dev'),
  ]);
}

runBrowserCore().catch((error: unknown) => {
  console.error('Browser setup failed:', error);
  process.exitCode = 1;
});