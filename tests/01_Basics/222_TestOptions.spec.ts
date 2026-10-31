import { test, expect } from "@playwright/test";

test("Context with option", async ({ browser}) => {
    const context = await browser.newContext({
    viewport : { width:1920, height:1840 },
    locale : 'fr-Fr',
    //timezoneId : 'Europe/paris',
    geolocation : { latitude:48.98768, longitude:2.54},
    permissions : ['geolocation'],
    });

    const page = await context.newPage();
    await page.goto("https://app.vwo.com/#login");
    await context.close();
})


test('mobile context', async ({browser}) => {
    const iphone = {
     viewport : { width:375, height:667 },
     userAgent :'Mozilla/5.0',
     deviceScaleFactor :2,
     isMobile :true,
     hasTouch : true,   
    }

    const context = await browser.newContext(iphone);
    const page = await context.newPage();
    await page.goto("https://app.vwo.com/#login");
    await context.close();
})