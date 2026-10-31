import { test, expect, Locator } from '@playwright/test';
import path from 'path';

const url = 'https://the-internet.herokuapp.com/upload';

test.describe('FileUpload Handling', () => {
    test.beforeEach(async ({page}) => {
        await page.goto(url, { waitUntil : 'domcontentloaded' });
    });

    test('Locate fileUpload and upload', async ({page}) => {
        // File upload
      // Path of the file. - You should.

      const filePath = path.join(__dirname, 'testdata.txt');
      console.log(filePath);
       // __dirname - Current working directory full path
       await page.locator('#file-upload').setInputFiles([filePath]);
       await page.getByRole('button', { name : 'Upload'}).click();
       await expect(page.locator('#uploaded-files')).toContainText('testdata.txt');


       await page.pause();
       


    })































})