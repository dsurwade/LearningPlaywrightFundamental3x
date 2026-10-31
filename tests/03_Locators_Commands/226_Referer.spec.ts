import { test, expect} from '@playwright/test';

test('set referer for entire context', async ({browser}) =>{
    let context = await browser.newContext({
        extraHTTPHeaders:{
            "Referer": "https://thetestingacademy.com"
        }
    });

    let page = await context.newPage();
    await page.goto("https://app.vwo.com/login");
    console.log("Page1 - partner referer included");
    await page.goto("https://sdet.live");
    console.log("Page2 - partner referer included");

})