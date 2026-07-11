const {expect, test} = require('@playwright/test')

export class ButtonHomePage{
    constructor (page){
        this.page = page;
        this.HomePage = page.locator("");
    }
}