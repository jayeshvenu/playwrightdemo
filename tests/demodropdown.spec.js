import {test,expect} from '@playwright/test'

test('Verify checkbox page',async function ({page}) {

   await page.goto('https://omayo.blogspot.com/');

await page.locator('#myDropdown').selectOption('facebook');

});