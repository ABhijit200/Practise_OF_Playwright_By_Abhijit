import { expect, test } from "@playwright/test";

export class Practise{
    constructor(page){
        this.page = page;
        this.Name = page.locator("//input[@id='firstName']");
        this.LastName = page.locator("//input[@id='lastName']");
        this.Email = page.locator("//input[@id='userEmail']");
        this.Gender = page.locator("//input[@value='Male']");
        this.Mobile = page.locator("//input[@placeholder='Mobile Number']");
        this.Dateofbirth = page.locator("//input[@id='dateOfBirthInput']");
        this.Hobbies = page.locator("(//input[@class='form-check-input'])[5]");
        this.Pictures = page.locator("(//input[@id='uploadPicture'])");
        this.CurrentAddress = page.locator("//textarea[@placeholder='Current Address']");
        this.StateCity = page.locator("//div[@class='css-19bb58m']");
        this.button = page.locator("//button[text()='Submit']");


    }
    
    async alltheinput(){
        await this.Name.fill("Abhijit");
        await this.LastName.fill("Thakur");
        await this.Email.fill("abhijit@gmail.com");
        await this.Gender.check();
        await this.Mobile.fill("9876543210");

        await this.Dateofbirth.click();
        await this.Dateofbirth.fill("15 Aug 2000");
        await this.page.keyboard.press("Escape");

        await this.Hobbies.check();

        await this.Pictures.setInputFiles("D:\\Users\\V89062891\\Downloads\\Abhijit photo.jpg");

        await this.CurrentAddress.fill("Delhi");

        await this.button.click();
    }
}