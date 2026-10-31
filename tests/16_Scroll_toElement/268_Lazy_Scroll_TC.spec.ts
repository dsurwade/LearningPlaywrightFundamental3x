import { test, expect } from '@playwright/test';

test.describe('Scroll to element - TestingAcademy', () => {
    test.beforeEach(async ({page}) => {
        await page.goto('https://app.thetestingacademy.com/playwright/widgets/scroll');
    });

    test('Scroll to view', async ({ page }) => {

        // 5) lazy list grows past 10 once visible
        await page.getByTestId('section-lazy').scrollIntoViewIfNeeded();
        await page.getByTestId('lazy-list').scrollIntoViewIfNeeded();

        const list = page.getByTestId('lazy-list').locator('li');

        // wait for the first load to land (two batches of 5) before reading the count:
        // read too early, initialCount is 0 and the poll below passes without any scroll.
 
        await expect(list).toHaveCount(10);
        const initialCount = await list.count();

        //await list.last().scrollIntoViewIfNeeded();

        // the next batch loads when the loader comes back into view. At 1920x1080 the
        // whole list already fits, so scrolling to the last item alone loads nothing.

        const loader = page.getByTestId('lazy-loader');
        await loader.scrollIntoViewIfNeeded();
        await page.evaluate(() => window.scrollBy(0, window.innerHeight));
        await page.evaluate(() => window.scrollBy(0, -window.innerHeight));
        await loader.scrollIntoViewIfNeeded();

        await expect.poll(async () => list.count(), {
        message: "expected_itmes > 10",
        timeout: 10_000
        }).toBeGreaterThan(initialCount);

        const finalCount = await list.count();
        console.log(finalCount);

        await page.waitForTimeout(5000);

          

    })
















})