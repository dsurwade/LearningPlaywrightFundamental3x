import { test, expect } from '@playwright/test';

test('tc#1 - verify that the vwo page is loaded', async ({page}) =>{
    await page.goto("https://app.vwo.com", {
        waitUntil: 'domcontentloaded',
        timeout: 3000,
        referer : 'https://sdet.live'
    });


// Default Locators
// Id, Name, Class-Name, Tag, Custom Loactor (via CSS selector)

// CSS Selector -> browser -css Engine, help you find the element
// by using the default locator
// id => #id
// className => .className
// name => [name="value"]
// tag => [tag]

let userNameField = page.locator('#login-username');  // If Id present use id in the locator method
let passwordField = page.locator('#login-password');
let loginButton = page.locator('#js-login-btn');

await userNameField.fill('abc@gmail.com');
await passwordField.fill('123');
await loginButton.click();

let error_message = page.locator('#js-notification-box-msg');
await expect(error_message).toContainText("Your email, password, IP address or location did not match")
//await page.pause();

});