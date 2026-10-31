import { test, expect, Locator } from '@playwright/test';

test.describe('Shadow Handling', () => {
    const url = "https://app.thetestingacademy.com/playwright/widgets/shadow-dom"; // replace with target page

    test.beforeEach(async ({page}) => {
        await page.goto(url);
    });

    test('Locate shadow dom and aseert visible', async ({page}) => {

        const card = page.getByTestId('card-account-card');
        await card.locator('input[name="email"]').fill('student@thetestingacademy.com');
        await card.locator('input[name="password"]').fill('pw');
        await card.getByText('Submit').click();
        expect(card.getByTestId('card-account-status')).toContainText('student@thetestingacademy.com');

        const cart = page.getByTestId('counter-cart');
        await cart.getByRole('button', { name : 'Increment'}).click();
        await cart.getByRole('button', { name: 'Increment'}).click();
        expect(cart.getByTestId('counter-value')).toHaveText('5');

        await page.getByTestId('card-inside');
        await page.getByTestId('card-inside-email').fill('pramod@thetestingacdemy.com');
        await page.getByTestId('card-inside-password').fill('pramod@123');
        await page.getByTestId('card-inside-submit').click();

        await page.pause();









    });
























})
