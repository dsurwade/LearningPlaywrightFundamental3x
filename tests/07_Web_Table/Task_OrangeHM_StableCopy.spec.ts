import { test, expect } from '@playwright/test';

test('Verify OrangeHM - Stable Copy', async ({ page }) => {
  const employeeId = String(Date.now()).slice(-6);

  await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');

  await page.getByPlaceholder('Username').fill('Admin');
  await page.getByPlaceholder('Password').fill('admin123');
  await page.getByRole('button', { name: 'Login' }).click();

  await page.locator("a[href*='viewPimModule']").click();

  await page.getByRole('button', { name: 'Add' }).click();
  await page.getByPlaceholder('First Name').fill('Bittu');
  await page.getByPlaceholder('Middle Name').fill('Deshumukh');
  await page.getByPlaceholder('Last Name').fill('Ji');
  await page.locator('input.oxd-input.oxd-input--active').nth(1).fill(employeeId);
  await page.getByRole('button', { name: 'Save' }).click();

  await page.locator("a[href*='viewPimModule']").click();

  await page.locator('input.oxd-input.oxd-input--active').nth(1).fill(employeeId);
  await page.getByRole('button', { name: 'Search' }).click();

  const row = page.locator('.oxd-table-row').filter({ hasText: employeeId }).first();
  await row.locator('.bi-trash').click();
  await page.getByRole('button', { name: 'Yes, Delete' }).click();
  await expect(page.getByText('Successfully Deleted')).toBeVisible();
});
