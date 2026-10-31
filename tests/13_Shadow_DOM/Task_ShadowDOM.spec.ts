import { test, expect, Locator } from '@playwright/test';

const url = 'https://selectorshub.com/xpath-practice-page/';

test.describe('Shadow Dom Handling', () => {
    test.beforeEach(async ({page}) => {
        await page.goto(url);
    });

    test("Handle element in Shadow Dom", async ({page}) => {

        const shadowRoot : Locator = await page.locator('.jackPart');

        await shadowRoot.getByRole('textbox', { name: 'user name field'}).fill('testuser001');
        await shadowRoot.getByPlaceholder('Enter pizza name').fill('paneerCheese');
       // await shadowRoot.locator('#training').fill('strong');
       // await page.getByPlaceholder('enter password').fill('bdcnjbd'); // shadow dom closed so locator wont work

        await page.pause();

    })































})