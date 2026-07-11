import { expect, test } from "@playwright/test";
import { buttonfunction } from "../Pages/buttonfunction.js";

test("Button Function will be executed", async ({page}) =>{
    await page.goto("https://demoqa.com/buttons");
    
    const bf = new buttonfunction(page);
    await bf.buttonactions();

})