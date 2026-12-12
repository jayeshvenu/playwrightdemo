import {test,expect} from '@playwright/test'

test('Verify checkbox page',async function ({page}) {

   await page.goto('https://omayo.blogspot.com/');

    await page.locator('#radio1').check();
    await expect(page.locator('#radio1')).toBeChecked();

      const orangeCheckbox = page.locator('#checkbox1');

    await expect(orangeCheckbox).toBeChecked();
       await orangeCheckbox.uncheck();
    await expect(orangeCheckbox).not.toBeChecked();


});