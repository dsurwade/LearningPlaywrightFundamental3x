import { test, expect, Page , Locator} from '@playwright/test';

async function findRowByName(page: Page, name: string):Promise<Locator> {
    while (true) {
        const row = page.locator('#employees-tbody tr').filter({ hasText: name });

        if (await row.count()) {
            return row;
        }

        const next = page.getByTestId('next-page');
        if (await next.isDisabled()) {
            throw new Error(`Row not found: ${name}`);
        }

        await next.click();
    }
}

test('Verify the TestCase - Copy', async ({ page }) => {
    await page.goto('https://app.thetestingacademy.com/playwright/tables/webtable');

    const name = 'Luca Greco';
    const row = await findRowByName(page, name);

    const email = await row.locator('td[data-col="email"]').innerText();
    const country = await row.locator('td[data-col="country"]').innerText();

    await expect(row).toBeVisible();
    await expect(row.locator('td[data-col="email"]')).toHaveText('luca@tta.dev');
    await expect(row.locator('td[data-col="country"]')).toHaveText('Italy');
    expect(email).toBe('luca@tta.dev');
    expect(country).toBe('Italy');
});
