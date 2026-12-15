import { expect, test } from '@playwright/test';

test('handles a Playwright timeout and continues with a fallback', async ({ page }) => {
	await page.setContent('<button>Continue</button>');
	try {
		// This element is intentionally absent to demonstrate handling a timeout.
		await page.getByRole('button', { name: 'Not available' }).click({ timeout: 1_000 });
	} catch (error) {
		if (!(error instanceof Error) || !error.message.includes('Timeout')) {
			throw error; // Do not swallow unexpected errors.
		}

		// Recover by using the available button.
		await page.getByRole('button', { name: 'Continue' }).click();
	}
	await expect(page.getByRole('button', { name: 'Continue' })).toBeVisible();
});

test('fails on a Playwright timeout without catching it', async ({ page }) => {
	test.fail(true, 'The absent button should cause an uncaught Playwright timeout.');
    await page.setContent('<button>Continue</button>');
	await page.getByRole('button', { name: 'Not available' }).click({ timeout: 1_000 });
});
