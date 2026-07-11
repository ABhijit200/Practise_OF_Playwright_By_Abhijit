import { expect,test } from "@playwright/test";

export class contactabout{
    constructor  (page){
        this.page = page;
        this.ContactPage = page.locator("//a[text()='Contact']");
        this.contactabout = page.locator("//a[text()='About']");
        this.textviewcode = page.locator("//a[text()='Test Automation Code Reviews']");
        this.contactmebutton = page.locator("//a[@class='btn btn-lg btn-primary']");
        this.lindeklnlink = page.locator("(//a[text()='via linkedin'])[1]");


    }

    async contactforthecodereview(){
        await this.ContactPage.hover();
        await this.contactabout.click();
        await this.textviewcode.click();
        await this.contactmebutton.click();
        await this.lindeklnlink.click();
    }

}