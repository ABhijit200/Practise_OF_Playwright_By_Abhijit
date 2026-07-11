import { expect, test } from "@playwright/test";

export class Multiplewindow{
    constructor (page, context){
        this.page = page;
        this.context = context;
        this.page1 = page.locator("(//a[@class='course-btn'])[1]");
        this.page2 = page.locator("(//a[@class='course-btn'])[2]");
        this.page3 = page.locator("(//a[@class='course-btn'])[3]");
        this.page4 = page.locator("(//a[@class='course-btn'])[4]");
        this.page5 = page.locator("(//a[@class='course-btn'])[5]");
        this.page6 = page.locator("(//a[@class='course-btn'])[6]");
        this.page7 = page.locator("(//a[@class='course-btn'])[7]");
        this.page8 = page.locator("(//a[@class='course-btn'])[8]");
        this.page9 = page.locator("(//a[@class='course-btn'])[9]");
        this.page10 = page.locator("(//a[@class='course-btn'])[10]");
    }

    async handleNewPage(locator) {

        const [newPage] = await Promise.all([
            this.context.waitForEvent("page"),
            locator.click()
        ]);

        await newPage.waitForLoadState();

        return newPage;
    }

    async handlePage1() {
        return await this.handleNewPage(this.page1);
    }

    async handlePage2() {
        return await this.handleNewPage(this.page2);
    }
    async handlePage3(){
        return await this.handleNewPage(this.page3);
    }
}