import { test, expect } from '@playwright/test';

export class Contact {
    constructor(page) {
        this.page = page;

        // Store as Locator objects, not strings
        this.contactPageLink   = page.locator("//a[text()='Contact']");
        this.emailListPageLink = page.locator("//a[text()='Email List']");
        this.emailInput        = page.locator("(//input[@type='email'])[1]");
        this.subscribeButton   = page.locator("(//input[@type='submit'])[1]");
    }

    async emailadressinput(email) {
        await this.contactPageLink.click();
        await this.emailListPageLink.waitFor({ state: 'visible' });
        await this.emailListPageLink.click();
        await this.emailInput.fill(email);
    }

    async subscribebuttonafteremail() {
        await this.subscribeButton.click();
    }
}