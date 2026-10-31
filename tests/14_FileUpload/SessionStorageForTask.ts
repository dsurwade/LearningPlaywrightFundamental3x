import { chromium } from 'playwright';
import dotenv from "dotenv";

dotenv.config();

const USER = process.env.TestAcademyUser;
const PASS = process.env.TestAcademyPassword;

async function saveSession() {
    if (!USER || !PASS) {
        throw new Error('Set TestAcademyUser and TestAcademyPassword in .env before saving the session.');
    }

    const browser = await chromium.launch({ headless: false });

    try {
        const context = await browser.newContext();
        const page = await context.newPage();

        await page.goto('https://app.thetestingacademy.com/login');
        await page.fill('#identifier-field', USER);
        await page.fill('#password-field', PASS);
        await page.getByRole('button', { name: 'Continue', exact: true }).click();

        console.log('Complete the OTP in the open browser. The session will be saved after login.');
        await page.waitForURL((currentUrl: URL) => currentUrl.pathname !== '/login', { timeout: 120_000 });

        await context.storageState({ path: './user-session.json' });
        console.log('Session saved to user-session.json');
    } finally {
        await browser.close();
    }
}

saveSession().catch((error) => {
    console.error(error);
    process.exitCode = 1;
});