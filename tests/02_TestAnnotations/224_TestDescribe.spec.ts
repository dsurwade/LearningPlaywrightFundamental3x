import { test, expect } from '@playwright/test';

test.describe('Login Page', () => {
    test('valid credentials', async ({page}) =>{
        await page.goto("https://app.thetestingacademy.com/playwright/");
    });

    test('Invalid password', async ({page}) =>{
       await page.goto("https://app.thetestingacademy.com/playwright/"); 
    });

    test.skip('checkout with Paypal', async ({page}) =>  {
        //never execute
    })
});

// npx playwright test -g "Login Page"