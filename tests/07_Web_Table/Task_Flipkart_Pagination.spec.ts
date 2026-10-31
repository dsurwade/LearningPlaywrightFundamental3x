import { test } from '@playwright/test';

test('Verify Flipkart DSLR Camera', async ({ page }) => {
    await page.goto('https://www.flipkart.com/');

    const searchBar = page.getByRole('textbox', {name: 'Search for Products, Brands and More'});
    await searchBar.fill('DSLR Camera');
    await searchBar.press('Enter');

    const nextBtn = page.getByText('Next', { exact : true})

    while(true){

        const products = page.locator('div.RG5Slk');
        const prices = page.locator('div.hZ3P6w.DeU9vF');

        console.log("Number of Products: ", await products.count());

        for(let i=0; i< await products.count(); i++){

            const name = await products.nth(i).innerText();
            const price = await products.nth(i).innerText();

            console.log(name, price);
        }

        if(await nextBtn.count()=== 0){
            await nextBtn.click();
        }
        else break;   
    }

    await page.waitForTimeout(2000);
    await page.close();

    


})