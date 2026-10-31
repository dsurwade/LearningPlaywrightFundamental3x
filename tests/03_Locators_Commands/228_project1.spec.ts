import { test, expect } from '@playwright/test';

test('Verify error message on wingfy trial page', async ({page}) =>{
    await page.goto("https://wingify.com/free-trial/");

    let inputField=  page.locator("//input[@id='free-trial-step1-email']");
    await inputField.fill("adbsfhg");

    await page.locator("#free-trial-step1-gdpr-consent-checkboxcu-marketing-consent-checkbox").click();
    await page.locator("#free-trial-step1-gdpr-consent-checkboxcu-gdpr-consent-checkbox").click();
    await page.locator("//button[@data-qa='page-su-submit']").first().click();

    let error_msg = page.locator("//div[contains(@class,'invalid-reason')]").first();
    let error_msg_text = await error_msg.textContent();

    expect(error_msg_text).toContain("The email address you entered is incorrect.");


})