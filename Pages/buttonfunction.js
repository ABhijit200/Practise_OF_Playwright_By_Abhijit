import {expect, test} from '@playwright/test';

export class buttonfunction {
    constructor(page) {
        this.page = page;
        this.dbclickbutton = page.locator("//button[@id='doubleClickBtn']");
        this.rightbutton   = page.locator("//button[@id='rightClickBtn']");
        this.clikmebutton  = page.locator("//button[text()='Click Me']");
    }

    async buttonactions() {
        await this.dbclickbutton.dblclick();
        await this.rightbutton.click({ button: 'right' });
        await this.clikmebutton.click();
    }
}