
import { Page } from '@playwright/test';

import { LoginPage } from '../pages/loginpage';
import { HomePage } from '../pages/homepage';
import { LeadPage } from '../pages/leadspage';

export class POMManager {

    private page: Page;

    private loginPage: LoginPage | null = null;
    private homePage: HomePage | null = null;
    private leadPage: LeadPage | null = null;

    constructor(page: Page) {
        this.page = page;
    }

    getLoginPage(): LoginPage {

        if (this.loginPage === null) {
            this.loginPage = new LoginPage(this.page);
        }

        return this.loginPage;
    }

    getHomePage(): HomePage {

        if (this.homePage === null) {
            this.homePage = new HomePage(this.page);
        }

        return this.homePage;
    }

    getLeadPage(): LeadPage {

        if (this.leadPage === null) {
            this.leadPage = new LeadPage(this.page);
        }

        return this.leadPage;
    }

}
