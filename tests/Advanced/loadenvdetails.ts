import dotenv from 'dotenv';
import { test } from '@playwright/test';

dotenv.config();

test('env example', async ({ page }) => {
  const loginUrl = process.env.QA_APP_URL || 'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login';
  await page.goto(loginUrl);
  console.log('Username:', process.env.Username ?? process.env.USERNAME);
});
