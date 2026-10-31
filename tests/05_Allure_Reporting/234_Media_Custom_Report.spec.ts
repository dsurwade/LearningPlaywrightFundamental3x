import { test, expect } from '@playwright/test';

test.use({
    storageState: './user-session.json',
    screenshot: 'on',
    video: 'on',
    trace: 'on',
});

test('go directly to dashboard - no login-Test1', async ({ page }) => {
    await page.goto('https://app.wingify.com/#/dashboard?accountId=1283771');
    await expect(page).toHaveURL(/dashboard/);
    console.log('Dashboard loaded - no login required');
    await page.waitForTimeout(3000);
});

test('go directly to dashboard - no login-Test2', async ({ page }) => {
    await page.goto('https://app.wingify.com/#/dashboard?accountId=1283771');
    await expect(page).toHaveURL(/dashboard/);
    console.log('Dashboard loaded - no login required');
    await page.waitForTimeout(3000);
});

test('go directly to dashboard - no login-Test3', async ({ page }) => {
    await page.goto('https://app.wingify.com/#/dashboard?accountId=1283771');
    await expect(page).toHaveURL(/dashboard/);
    console.log('Dashboard loaded - no login required');
    await page.waitForTimeout(3000);
});