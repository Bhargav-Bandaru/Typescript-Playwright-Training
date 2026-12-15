import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';

test('reads credentials from a TXT file', async () => {
	const filePath = join(__dirname, '..', 'TestDataManagement', 'data', 'credentials.txt');

const lines = (await readFile(filePath, 'utf8')).trim().split(/\r?\n/);
	const credentials = Object.fromEntries(
		lines.map((line) => {
			const separatorIndex = line.indexOf(':');
			return [
				line.slice(0, separatorIndex).trim(),
				line.slice(separatorIndex + 1).trim(),
			];
		})
	);

	expect(credentials).toEqual({
		Username: 'Admin',
		Password: 'admin123',
	});
});
