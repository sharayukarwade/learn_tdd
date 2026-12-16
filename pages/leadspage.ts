import { expect } from "@playwright/test";

export class LeadPage
{

    inputLastname = '//input[@name="lastname"]';
    inputCompany = '//input[@name="company"]';
    saveButton = '(//input[@name="button"])[1]';
    labelLastnameData = "//td[text()='Last Name:']/following::td[1]";
    labelCompanyData = "//td[text()='Company:']/following::td[1]";
    
    page: any;

    constructor(page: any) {
        this.page = page;
    }


  
    async createleadwithmandatoryfields(lastname: string, company: string) {        
        await this.page.locator(this.inputLastname).fill(lastname);
        await this.page.locator(this.inputCompany).fill(company);
        await this.page.locator(this.saveButton).click();
    }
}