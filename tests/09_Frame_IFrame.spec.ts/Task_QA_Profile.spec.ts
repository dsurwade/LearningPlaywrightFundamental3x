import { test, expect } from '@playwright/test';

test("Verify the QA Profile page", async ({ page}) => {
    await page.goto("https://app.thetestingacademy.com/playwright/tables/practice#page");

    await page.getByTestId("first-name").fill("John");
    await page.getByTestId("last-name").fill("Frank");
    await page.getByTestId("gender-male").click();

    await page.locator('#years-experience').click();
    await page.selectOption('#years-experience', '2');

    await page.getByTestId('profile-date').fill("2026-09-16");
    await page.getByTestId('profession-automation').click();

    console.log("---------Automation Tools----------");
    const tools = await page.locator("input[name='tools']")
    for(let i=0; i< await tools.count(); i++)
    {
        await tools.nth(i).check();
        console.log(await tools.nth(i).getAttribute("value"));
    }

    console.log("---------Continents you worked----------");
    const continents = page.locator("input[name='continents']");
    for(let i=0; i<3; i++)
    {
        await continents.nth(i).check();
        console.log(await continents.nth(i).getAttribute("value"));
    }

    await page.getByTestId("tab-wait").click();

    await page.getByRole("button", { name : 'Save profile', exact : true }).click();

    // Comparing output with inputs
    let output = await page.locator("#submission-output").innerText();
    console.log(output);

    const result = JSON.parse(output);

    expect(result.firstName).toBe("John");
    expect(result.lastName).toBe("Frank");
    expect(result.gender).toBe("Male");
    expect(result.yearsExperience).toBe("2");
    expect(result.date).toBe("2026-09-16");
    expect(result.profession).toBe("Automation Tester");
    expect(result.tools).toEqual(["UFT", "Protractor", "Selenium Webdriver"]);




}
)