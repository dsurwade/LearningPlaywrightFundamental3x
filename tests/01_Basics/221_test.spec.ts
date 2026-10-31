import { test, expect} from "@playwright/test";

// When you have one role then use this Page fixture
test("Navigating to the tta website", async ({ page }) => {
    await page.goto("https://app.thetestingacademy.com/playwright/");
})

// When you have multiple role then use Browser fixture
test("BCP- with multiple roles", async ({browser}) => {

    let adminContext = await browser.newContext();
    let userContext = await browser.newContext();
    let guestContext = await browser.newContext();

    let adminPage = await adminContext.newPage();
    await adminPage.goto("https://app.thetestingacademy.com/playwright/");

    let userPage = await userContext.newPage();
    await userPage.goto("https://sdet.live");

    let guestPage = await guestContext.newPage();
    await guestPage.goto("https://scrolltest.com");

    adminPage.close();
    userPage.close();
    guestPage.close();

    adminContext.close();
    userContext.close();
    guestContext.close();

    
})