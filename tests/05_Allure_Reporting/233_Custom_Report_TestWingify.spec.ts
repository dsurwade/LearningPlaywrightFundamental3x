import {test, expect} from '@playwright/test';

// Load the saved session

test.use(
    {
        storageState: './user-session.json'
    });


test('go directly to dashboard - no login-Test1', async ({ page }) => {
    await page.goto("https://app.wingify.com/#/dashboard?accountId=1283771");
    await expect(page).toHaveURL(/dashboard/);
    console.log("Dashboard loaded - no login required");
    await page.waitForTimeout(3000);
});   

test('go directly to dashboard - no login-Test2', async ({ page }) => {
    await page.goto("https://app.wingify.com/#/dashboard?accountId=1283771");
    await expect(page).toHaveURL(/dashboard/);
    console.log("Dashboard loaded - no login required");
    await page.waitForTimeout(3000);
});  

test('go directly to dashboard - no login-Test3', async ({ page }) => {
    await page.goto("https://app.wingify.com/#/dashboard?accountId=1283771");
    await expect(page).toHaveURL(/dashboard/);
    console.log("Dashboard loaded - no login required");
    await page.waitForTimeout(3000);
});  




