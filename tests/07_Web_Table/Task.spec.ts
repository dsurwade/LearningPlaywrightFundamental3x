import { test, expect, Locator } from '@playwright/test';

test("Verify the test case", async ({page}) =>{
    await page.goto("https://app.thetestingacademy.com/playwright/webtable");

    // //tbody[@id="employee-body"]/tr[3]/td[2]

    const firstPart = "//tbody[@id='employee-body']/tr[";
    const secondPart = "]/td[";
    const thirdPart = "]";

    const rows = await page.locator("//tbody[@id='employee-body']/tr").count();
    const cols = await page.locator("//tbody[@id='employee-body']/tr[1]/td").count();

    for( let i=1; i<=rows; i++){

        for(let j=1; j<=cols; j++){

            const dynamicPath = `${firstPart}${i}${secondPart}${j}${thirdPart}`;
            const data = await page.locator(dynamicPath).innerText();

            if(data.includes('Rohan.Mehta')){
                const checkbox = `${dynamicPath}/preceding-sibling::td`;
                await page.locator(checkbox).click();
                console.log("Rohan Mehat chekbox clicked....");

            }
        }
    }

    await page.pause();



})