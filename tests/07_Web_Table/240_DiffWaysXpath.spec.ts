import {test, expect, Locator} from '@playwright/test';

test("Verify Test case", async ({page}) =>{
    await page.goto("https://app.thetestingacademy.com/playwright/webtable");

    // Normal way of clicking acheckbox
    //await page.locator("//td[text()='Rohan.Mehta']/preceding-sibling::td/input")


    // Pseudo Selecor
    await page.locator("tr:has(td:text('Rohan.Mehta'))")
    .locator('input')
    .first()
    .click();

    await page.waitForTimeout(5000);



})