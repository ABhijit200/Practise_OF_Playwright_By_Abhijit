import { expect } from '@playwright/test';

export class OnlineTraining {
    constructor(page) {
        this.page = page;
        this.pageHeading = page.getByRole('heading', { name: 'Software Testing Online Courses By Alan Richardson' })
        this.onlineTrainingLink = page.locator("//a[text()='Online Training']");
    }

    async scrolldown() {
        await this.onlineTrainingLink.click();  
        await expect(this.pageHeading).toBeVisible(); 
        await this.page.keyboard.press('End'); 
                 
    }
}