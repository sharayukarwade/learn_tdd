
import fs from 'fs';
import path from 'path';
import { parse } from 'csv-parse/sync';
import { test } from '@playwright/test';

const filePath = path.join(
    process.cwd(),
    'data',
    'testdata.csv'
);

const fileContent = fs.readFileSync(filePath, 'utf-8');

const records: Record<string, string>[] = parse(fileContent, {
    columns: true,
    skip_empty_lines: true,
    trim: true,
    bom: true
});

export function getTestData(columnName: string): string {

    // Get current running test name
    const testName = test.info().title;
    console.log(`Current test name: ${testName}`);

    // Find matching CSV row
    const record = records.find(
        row => row['TCName'] === testName
    );

    if (!record) {
        throw new Error(`Test case '${testName}' not found`);
    }

    if (!(columnName in record)) {
        throw new Error(`Column '${columnName}' not found`);
    }

    return record[columnName];
}
