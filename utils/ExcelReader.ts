
import * as XLSX from 'xlsx';
import path from 'path';
import { test } from '@playwright/test';

const filePath = path.join(
    process.cwd(),
    'data',
    'testdata.xlsx'
);

// Read Excel workbook
const workbook = XLSX.readFile(filePath);

// Read Sheet1
const worksheet = workbook.Sheets['Sheet1'];

if (!worksheet) {
    throw new Error("Sheet1 not found in Excel file");
}

// Convert Excel data into JSON objects
const records: Record<string, string>[] =
    XLSX.utils.sheet_to_json(worksheet, {
        defval: '',
        raw: false
    });

// Generic function to fetch test data
export function getExcelData(columnName: string): string {

    // Get current running test name
    const testName = test.info().title;

    // Find matching test case
    const record = records.find(
        row => row['TCName'] === testName
    );

    if (!record) {
        throw new Error(`Test case '${testName}' not found in Excel`);
    }

    if (!(columnName in record)) {
        throw new Error(`Column '${columnName}' not found in Excel`);
    }

    return String(record[columnName]);
}
