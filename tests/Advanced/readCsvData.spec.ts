import { readFile } from 'node:fs/promises';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';

test('reads credentials from a CSV file', async () => {
	const filePath = join(__dirname, '..', 'TestDataManagement', 'data', 'credentials.csv');
	const [headerLine, valuesLine] = (await readFile(filePath, 'utf8'))
		.trim()
		.split(/\r?\n/);

	const headers = headerLine.split(',').map((header) => header.trim());
	const values = valuesLine.split(',').map((value) => value.trim());
	const credentials = Object.fromEntries(
		headers.map((header, index) => [header, values[index]])
	);
     
	expect(credentials).toEqual({
		Username: 'Admin',
		Password: 'admin123',
	});
});
