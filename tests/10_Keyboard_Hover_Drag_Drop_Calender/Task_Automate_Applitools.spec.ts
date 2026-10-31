import { test, expect } from '@playwright/test';

test("Automate Applitools", async ({page}) => {
    await page.goto("https://demo.applitools.com/");
    await page.getByPlaceholder("Enter your username").fill("Admin");
    await page.getByPlaceholder("Enter your password").fill("Password@123");
    await page.getByText("Sign in").click();

    await expect(page).toHaveURL("https://demo.applitools.com/app.html");

    const earnedTexts = await page.locator("span.text-success").allTextContents();
    let earnedTotal = 0;

    for (const text of earnedTexts) {
        const amount = Number(text.replace("+", "").replace(",", "").replace("USD", "").trim());
        earnedTotal += amount;
    }

    const spentTexts = await page.locator("span.text-danger").allTextContents();
    let spentTotal = 0;

    for (const text of spentTexts) {
        const amount = Number(text.replace("-", "").replace(",", "").replace("USD", "").trim());
        spentTotal += amount;
    }

    const netTotal = Number((earnedTotal - spentTotal).toFixed(2));

    expect(earnedTotal).toBe(2560.22);
    expect(spentTotal).toBe(564);
    expect(netTotal).toBe(1996.22);

    console.log(`Earned total: ${earnedTotal}`);
    console.log(`Spent total: ${spentTotal}`);
    console.log(`Net total: ${netTotal} (expected: 1996.22)`);
    

})