import { test } from "@playwright/test";
import { Multiplewindow } from "../Pages/handlemultiplewindow.js";

test("Handle Multiple windows", async ({ page, context }) => {

    await page.goto("https://webdriveruniversity.com/index.html");

    const mw = new Multiplewindow(page, context);

    const newPage1 = await mw.handleNewPage(mw.page1);

    await newPage1.waitForLoadState();

    console.log(await newPage1.title());

    const newPage2 = await mw.handleNewPage(mw.page2);

    await newPage2.waitForLoadState();

    console.log(await newPage2.title()); 

    const newPage3 = await mw.handleNewPage(mw.page3);

    await newPage3.waitForLoadState();

    console.log(await newPage3.title());
});