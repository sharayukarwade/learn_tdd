import { test, expect } from '../fixture/MyFixture';

//import * as td from '../data/testdata.json';
import { getTestData } from '../utils/CSVReader';
import { getExcelData } from '../utils/ExcelReader';

test('TC04_create_lead_with_mandatory_fields', async ({pom,page}) =>{

await pom.getLoginPage().navigateToLoginPage();
await pom.getLoginPage().login(getExcelData('Userid'),getExcelData('Password'));
await pom.getHomePage().navigateToNewLeadPage();
await pom.getLeadPage().createleadwithmandatoryfields(getExcelData('LastName'),getExcelData('Company'));
});