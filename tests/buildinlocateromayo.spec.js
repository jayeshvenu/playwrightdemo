import {test,expect} from '@playwright/test'

test('Verify build in locaters home page',async function ({page}) {

    await page.goto("https://omayo.blogspot.com/");
   // await page.getByRole('checkbox', { name: 'Subscribe' }).check();
 await page.getByRole('button', { name: 'Search' }).click();
 await page.getByLabel('Username:').isEnabled;

    await page.goto("https://demoqa.com/elements");
    await page.getByLabel('Stop seeing this ad').isVisible;


});