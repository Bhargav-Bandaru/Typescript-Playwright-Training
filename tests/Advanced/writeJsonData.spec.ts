import { readFile, rm, writeFile } from 'node:fs/promises';
import { join } from 'node:path';
import { expect, test } from '@playwright/test';

test('writes test data to a JSON file', async () => {
	const filePath = join(
		__dirname,
		'..',
		'TestDataManagement',
		'data',
		'generated-data.json'
	);
	const data = {
		Name: 'Alex Morgan',
		Role: 'Tester',
	};

	try {
		await writeFile(filePath, `${JSON.stringify(data, null, 2)}\n`, 'utf8');
		expect(JSON.parse(await readFile(filePath, 'utf8'))).toEqual(data);
	} finally {
		await rm(filePath, { force: true });
	}
});
