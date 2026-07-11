import { Practise } from "../Pages/Practiseform.js";
const {expect, test } =require('@playwright/test');

test('Fill DemoQA Practice Form',  async function({ page })  {

    await page.goto("https://demoqa.com/automation-practice-form");

    const practice = new Practise(page);

    await practice.alltheinput();
});