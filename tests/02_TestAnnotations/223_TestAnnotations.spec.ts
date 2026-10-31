import { test , expect } from '@playwright/test';

test.skip('checkout with PayPal', async ({page}) => {
    // never executes
});

test.only('Login as pramod', async ({page}) =>{
    // only this test runs, everything in the file is ignored
});

test.fail('cart total is wrong, bug', async ({page}) => {
    expect(90).toBe(100) // actually return 90
});

test.fixme('upload 2GB file', async ({ page }) => {
    // skipped, but flagged as "needs fixing",
});

test('Full regression report', async ({page}) => {
    test.slow();
    console.log(test.info().timeout) //90000 instead of 30000
});

test('Mobile layout', async ({page, browserName}) => {
    test.fixme(browserName === 'webkit', 'safari renders menu wrong')
    // webkit will not run else everything run
});








