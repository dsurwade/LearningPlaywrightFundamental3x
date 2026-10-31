import {test, expect} from '@playwright/test';
import path from 'path';


// Load the saved session

test.use(
    {
        storageState: './user-session.json',
        screenshot: 'only-on-failure',
    });


test('Verify Profile Picture updated', async ({ page }) => {
    await page.goto("https://app.thetestingacademy.com/student/my-process");
    await expect(page).toHaveURL(/my-process/);
    console.log("Dashboard loaded - no login required");
   
    const closeButton = page.getByRole('button', { name : 'Close'});
    await closeButton.click();

    await page.locator("//span[text()='Settings']").click();

    //const filePath = '/Users/shubhamprabhe_1/Downloads/IMG_0159.PNG';
    const filePath = path.join('/Users/shubhamprabhe_1/Downloads', 'IMG_0159.PNG');
    console.log(filePath);

    await page.locator('#avatar-upload').setInputFiles([filePath]);
    await page.pause();
}); 