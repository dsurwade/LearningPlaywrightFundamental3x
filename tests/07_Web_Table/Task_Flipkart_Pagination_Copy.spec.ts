import { test } from '@playwright/test';

test('Flipkart DSLR Camera Pagination', async ({ page }) => {
  await page.goto('https://www.flipkart.com/');

  const searchBox = page.getByRole('textbox', { name: /Search for Products, Brands and More/i });
  await searchBox.fill('DSLR Camera');
  await searchBox.press('Enter');

  console.log('URL after search:', page.url());
  await page.waitForSelector('a[href*="/p/"]', { timeout: 20000 });

  while (true) {
    const cards = page.locator('a[href*="/p/"]');
    const totalCards = await cards.count();

    console.log('Products found on this page:', totalCards);

    for (let i = 0; i < totalCards; i++) {
      const card = cards.nth(i);
      const text = (await card.textContent())?.replace(/\s+/g, ' ').trim() ?? '';

      if (!text) continue;

      const prices = [...text.matchAll(/₹[\d,]+/g)].map((match) => match[0]);
      const price = prices[0] ?? 'N/A';
      const name = text.split(/₹/)[0].trim() || text.trim();

      console.log(`${name} | ${price}`);
    }

    const nextBtn = page.locator('a[aria-label="Next"]');

    if ((await nextBtn.count()) === 0) {
      console.log('No Next button found. Stopping.');
      break;
    }

    const isVisible = await nextBtn.first().isVisible().catch(() => false);

    if (!isVisible) {
      console.log('Next button not visible. Stopping.');
      break;
    }

    await nextBtn.first().click();
    await page.waitForSelector('a[href*="/p/"]', { timeout: 20000 });
    await page.waitForTimeout(1500);
  }
});