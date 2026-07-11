import { contactlistapp } from "../Pages/contactlistapp.js";
import { test, expect } from "@playwright/test";

test("This is the normal Signup Page", async ({ page }) => {
    await page.goto("https://thinking-tester-contact-list.herokuapp.com/");

    const testpage = new contactlistapp(page);
    await testpage.inputfields();
});