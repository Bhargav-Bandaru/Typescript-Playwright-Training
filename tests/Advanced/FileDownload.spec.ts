import { readFile } from 'node:fs/promises';
import { expect, test } from '@playwright/test';

test('downloads a file and verifies its contents', async ({ page }, testInfo) => {
	const fileContents = 'This file was downloaded with Playwright.';

	await page.route('https://example.test/download/sample.txt', async (route) => {
		await route.fulfill({
			status: 200,
			headers: {
				'content-type': 'text/plain',
				'content-disposition': 'attachment; filename="sample.txt"',
			},
			body: fileContents,
		});
	});

	await page.setContent(
		'<a href="https://example.test/download/sample.txt">Download file</a>'
	);

	const downloadPromise = page.waitForEvent('download');
	await page.getByRole('link', { name: 'Download file' }).click();
	const download = await downloadPromise;

	expect(download.suggestedFilename()).toBe('sample.txt');

	const downloadedFilePath = testInfo.outputPath(download.suggestedFilename());
	await download.saveAs(downloadedFilePath);

	const downloadedContents = await readFile(downloadedFilePath, 'utf8');
	expect(downloadedContents).toBe(fileContents);
     await page.waitForTimeout(3000);
});

/*page.route()
      │
      ▼
Mock Download URL
      │
      ▼
Create Download Link
      │
      ▼
page.waitForEvent('download')
      │
      ▼
Click Link
      │
      ▼
Download Triggered
      │
      ▼
Browser receives sample.txt
      │
      ▼
download object created
      │
      ▼
Verify filename
      │
      ▼
Save file
      │
      ▼
Read file
      │
      ▼
Verify content */