import { test, expect } from '@playwright/test';

test("Verify OrangeHM", async ({page}) => {
    await page.goto("https://opensource-demo.orangehrmlive.com/web/index.php/auth/login");

    // Login
    await page.getByPlaceholder('Username').fill("Admin");
    await page.getByPlaceholder('Password').fill("admin123");
    await page.getByRole('button', { name:'Login'}).click();

    // Navigating to PIM
    await page.locator("//a[contains(@href,'viewPimModule')]").click();

    // Add the details
    await page.getByRole('button', { name:'Add'}).click();
    await page.getByPlaceholder('First Name').fill("Bittu");
    await page.getByPlaceholder('Middle Name').fill("Deshumukh");
    await page.getByPlaceholder('Last Name').fill("Ji");
    await page.locator("//input[@class='oxd-input oxd-input--active']").nth(1).fill("3459");
    await page.getByRole("button", {name :"Save"}).click();

    // Navigating again to PIM
    await page.locator("//a[contains(@href,'viewPimModule')]").click();

    // Search employee details
    await page.locator("//input[@class='oxd-input oxd-input--active']").nth(1).fill("3459");
    await page.getByRole("button", { name: 'Search'}).click();

    // Delete the data
    const row = page.locator('[role=row]').filter({ hasText: '3459' });
    await row.locator('.bi-trash').click();
    await page.getByRole('button', { name: 'Yes, Delete' }).click();
    await expect(page.getByText('No Records Found').first()).toBeVisible();
});