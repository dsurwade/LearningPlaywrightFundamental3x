import { test, expect } from '@playwright/test';

test('Verify Cura HealthCare Page is loaded', async ({page}) =>{
    await page.goto("https://katalon-demo-cura.herokuapp.com/", {
        waitUntil : 'domcontentloaded',
        timeout : 3000,
    });

    let appointmentField = page.locator('#btn-make-appointment');
    await appointmentField.click();

    let userNameField = page.locator('#txt-username');
    let passwordFiels = page.locator('#txt-password');
    let loginButton = page.locator('#btn-login');

    await userNameField.fill('John Doe');
    await passwordFiels.fill('ThisIsNotAPassword');
    await loginButton.click();

    let heading = page.locator('h2');
    await expect(heading).toHaveText('Make Appointment');
    await expect(page).toHaveURL('https://katalon-demo-cura.herokuapp.com/#appointment');
    //await page.pause();


})
