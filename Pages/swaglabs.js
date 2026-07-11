import { expect, test } from "@playwright/test";

export class swaglabs {
    constructor(page) {
        this.page = page;
        this.Username = page.locator("//input[@id='user-name']");
        this.password = page.locator("//input[@id='password']");
        this.Loginbutton = page.locator("//input[@type='submit']");
        this.FilterElement = page.locator("//select[@class='product_sort_container']");
        this.shirt = page.locator("//div[text()='Test.allTheThings() T-Shirt (Red)']");
        this.gettext = page.locator("//div[@class='inventory_details_desc large_size']");
        this.buttoncart = page.locator("//button[@name='add-to-cart']");
        this.cart = page.locator("//a[@class='shopping_cart_link']");
        this.hamburger = page.locator("(//button[@type='button'])[1]")
        this.logoutbutton = page.locator("//a[text()='Logout']");
    }

    async alltheinputmethods() {
    await this.Username.fill("standard_user");
    await this.password.fill("secret_sauce");
    await this.Loginbutton.click();

    await this.FilterElement.selectOption("Price (high to low)");

    await this.shirt.click();
    const description = await this.gettext.textContent();
    console.log(description);

    await this.buttoncart.click();
    await this.cart.click();

    await this.hamburger.click();
    await this.logoutbutton.click();
}

    
}