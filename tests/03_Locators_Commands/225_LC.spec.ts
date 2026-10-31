import {test, expect} from '@playwright/test';

test('Verify x', async ({page}) =>{
    await page.goto("https://app.thetestingacademy.com/playwright/"
    ,{ waitUntil : 'commit' 
});


const response = await page.goto("https://app.thetestingacademy.com/login", {
                 waitUntil : 'domcontentloaded',
                 timeout : 4500,
                 referer : "https://app.thetestingacademy.com"
});
            

});