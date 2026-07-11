import { expect, test } from "@playwright/test";

export class contactlistapp{
    constructor (page){
        this.page = page;
        this.signuppage = page.locator("//button[@id='signup']");
        this.Firstname = page.locator("//input[@id='firstName']");
        this.lastname = page.locator("//input[@id='lastName']");
        this.email = page.locator("//input[@id='email']");
        this.password = page.locator("//input[@id='password']");
        this.submitbutton = page.locator("//button[@id='submit']");
        this.logoutbtn = page.locator("//button[@id='logout']");
        this.submitlogin = page.locator("//button[text()='Submit']");
        this.Emailalready = page.locator("//span[text()='Email address is already in use']");
    }

    async inputfields(){
        //Registration of the new user
        await this.signuppage.click();
        await this.Firstname.fill("Abhijit");
        await this.lastname.fill("thakur");
        await this.email.fill("realme@gmail.com");
        await this.password.fill("Realme@18");
        await this.submitbutton.click();
        await this.logoutbtn.click();

        // Login to the User

        await this.email.type("typealme35979@gmail.com");
        await this.password.type("Realme@12");
        await this.submitlogin.click();

        

        
    }
}