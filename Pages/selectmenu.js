import { expect, test } from "@playwright/test";

export class selectmenu{
    constructor (page){
        this.page = page;
        this.SelectValue = page.locator("//input[@id='react-select-2-input']");
        this.SelectOne = page.locator("//input[@id='react-select-3-input']");
        this.OldStyleSelectMenu = page.locator("//select[@id='oldSelectMenu']");
        this.MultipleSelectDropDown = page.locator("//input[@id='react-select-4-input']");
        this.StandardMuttipleSelect = page.locator("//select[@id='cars']");
    }

    async selectReactOption(inputlocator, optionlabel){
        await page.locator("//input[@id='react-select-2-input']").fill("Group 2, option 1");
        await page.waitForSelector('.dropdown-option'); // wait for options to appear
        await page.getByText('Group 2, option 1', { exact: true }).click();

    }

    async seletMEnu(){
        await this.selectReactOption(this.SelectValue, 'Group 2, option 1');
        await this.selectReactOption(this.SelectOne, 'Mr.');
        await this.OldStyleSelectMenu.selectOption({ label: 'Purple' });
        await this.selectReactOption(this.MultipleSelectDropDown, 'Voilet');
        await this.selectReactOption(this.MultipleSelectDropDown, 'Black');
    }
}