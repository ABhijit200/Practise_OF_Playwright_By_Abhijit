import { test, expect } from '@playwright/test';
import { testpage } from "../Pages/testpage.js";
import { Contact } from "../Pages/contactpage.js";
import { OnlineTraining } from "../Pages/OnlineTraining.js";
import { contactabout } from '../Pages/contactabout.js';
test('Try to click on all the link on the navigation bar', async ({ page }) => {

    await page.goto("https://www.eviltester.com/");

    // const tp = new testpage(page);
    // await tp.clickoneachmenu();

    // const cp = new Contact(page);
    // await cp.emailadressinput("srealme35979@gmail.com");
    // await page.waitForTimeout(3000);
    // await cp.subscribebuttonafteremail();

    // const OT = new OnlineTraining(page);
    // await OT.scrolldown();

    const CA = new contactabout(page);
    await CA.contactforthecodereview();


});