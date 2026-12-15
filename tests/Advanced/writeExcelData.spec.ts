import { rm } from 'node:fs/promises';
import { join } from 'node:path';
import ExcelJS from 'exceljs';
import { expect, test } from '@playwright/test';

test('writes test data to an Excel file', async () => {
	const filePath = join(
		__dirname,
		'..',
		'TestDataManagement',
		'data',
		'generated-data.xlsx'
	);
	const headers = ['Name', 'Role'];
	const values = ['Alex Morgan', 'Tester'];

	try {
		const workbook = new ExcelJS.Workbook();
		const worksheet = workbook.addWorksheet('TestData');
		worksheet.addRow(headers);
		worksheet.addRow(values);
		await workbook.xlsx.writeFile(filePath);

		const savedWorkbook = new ExcelJS.Workbook();
		await savedWorkbook.xlsx.readFile(filePath);
		const savedWorksheet = savedWorkbook.getWorksheet('TestData');
		if (!savedWorksheet) {
			throw new Error('The TestData worksheet is missing from generated-data.xlsx.');
		}

		expect([1, 2].map((column) => savedWorksheet.getRow(1).getCell(column).text))
			.toEqual(headers);
		expect([1, 2].map((column) => savedWorksheet.getRow(2).getCell(column).text))
			.toEqual(values);
	} finally {
		await rm(filePath, { force: true });
	}
});
