import { chromium, Browser, BrowserContext, Page } from "playwright";

async function run(){

    // Level 1 : Launch Browser - heaviest Operation do it once
    let browser:Browser = await chromium.launch({headless:false});
    console.log("BrowserLunched", browser);


    // Level 2 : Create Context - Fresh session, Isolated cookies
    let context:BrowserContext = await browser.newContext();
    console.log("Context Lunched", context);


    // Level 3 - Open Page - a Tab inside a context
    let page = await context.newPage();
    console.log("Page opened");

    // Cleanup reverse Order
    await page.close();
    await context.close();
    await browser.close();
}