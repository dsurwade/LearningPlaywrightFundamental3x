import { test, expect, Locator} from '@playwright/test';

const url ='https://www.patternfly.org/components/file-upload/multiple-file-upload/';

test.describe('File Upload Handling', () => {
    test.beforeEach(async ({page}) => {
        await page.goto(url);
    });

    test('Upload Multiple Files', async ({page}) => {

        await page.locator('div.pf-v6-c-multiple-file-upload input').setInputFiles(
            [{
                name: 'file1.jpg',
                mimeType: 'image/jpeg',
                buffer: Buffer.from('image from thetestingacademy code')
            },
            {
                name: 'file2.jpg',
                mimeType: 'image/jpeg',
                buffer: Buffer.from('this is test')
            }]
        );

        //   await page.locator(".pf-v6-c-button.pf-m-secondary").click();
     await page.pause();

    })





















})