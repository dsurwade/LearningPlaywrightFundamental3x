import {chromium} from "playwright";

async function multiUserTest(){
    let browser = await chromium.launch({headless:false});
    // admin
    let admincontext = await browser.newContext();
    let adminpage = await admincontext.newPage();
    await adminpage.goto("https://example.com");
    console.log("Admin: on login page");

    // Viewer
    let Viewercontext = await browser.newContext();
    let viewerpage = await Viewercontext.newPage();
    await viewerpage.goto("https://example.com");
    console.log("Viewer: on login page");

    admincontext.close();
    Viewercontext.close();
}