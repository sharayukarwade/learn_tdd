import {expect, test} from '@playwright/test';
import { LoginPage } from '../pages/loginpage';
import testData from '../data/testdata.json';

test('TC_01_Login', async ({ page }) => 
{
    let lp = new LoginPage(page);
    await lp.navigateToLoginPage();
    await lp.login(testData.TC_01_Login.username, testData.TC_01_Login.password);
});

test('TC_02_VerifyLogoandTitle', async ({ page }) =>
{
    let lp = new LoginPage(page);
    await lp.navigateToLoginPage();
    await lp.verifyLogo();
    await lp.verifyTitle();
});

test('TC_03_VerifyErrorMessage', async ({ page }) =>
{
    let lp = new LoginPage(page);
    await lp.navigateToLoginPage();
    await lp.verifyErrorMessage();
});
