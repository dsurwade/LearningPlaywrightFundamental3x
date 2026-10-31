import { test, expect, Locator } from '@playwright/test';

test('Verify how to handle multiple elements', async ({ page }) => {
    await page.goto("https://app.thetestingacademy.com/playwright/multiple_element_filter");

    // Start test code here

    await page.pause();
});