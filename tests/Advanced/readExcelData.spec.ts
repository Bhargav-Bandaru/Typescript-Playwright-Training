import { join } from 'node:path';
import ExcelJS from 'exceljs';
import { expect, test } from '@playwright/test';

test('reads credentials from an Excel file', async () => {
	const filePath = join(__dirname, '..', 'TestDataManagement', 'data', 'credentials.xlsx');

	const workbook = new ExcelJS.Workbook();
	await workbook.xlsx.readFile(filePath);

	const worksheet = workbook.getWorksheet('Credentials');
	if (!worksheet) {
		throw new Error('The Credentials worksheet is missing from credentials.xlsx.');
	}

	expect(worksheet.getCell('A1').text).toBe('Username');
	expect(worksheet.getCell('B1').text).toBe('Password');
	expect(worksheet.getCell('A2').text).toBe('Admin');
	expect(worksheet.getCell('B2').text).toBe('admin123');
});
