import { readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';

test('writes test data to a TXT file', async () => {
	const filePath = join(
		__dirname,
		'..',
		'TestDataManagement',
		'data',
		'generated-data.txt'
	);
	const contents = 'Name: Alex Morgan\nRole: Tester';

	try {
		await writeFile(filePath, contents, 'utf8');
		expect(await readFile(filePath, 'utf8')).toBe(contents);
	} finally {
		await rm(filePath, { force: true });
	}
});
