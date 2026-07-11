import { swaglabs } from "../Pages/swaglabs.js";
const {expect, test } =require('@playwright/test');

test('Test the demo webpage',  async function({ page })  {

    await page.goto("https://www.saucedemo.com/");

    const practice = new swaglabs(page);

    await practice.alltheinputmethods();

  
    
});
