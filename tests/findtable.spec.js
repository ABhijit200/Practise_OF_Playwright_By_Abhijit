import { findtablename } from "../Pages/Find_name_table.js";
import { test, expect } from "@playwright/test";

test("Test the table row and column", async ({ page }) => {
    await page.goto("https://demo.applitools.com/app.html");

    const tr = new findtablename(page);
    tr.FindtheTotalColumn();
    tr.FindtheTotalRow();
})