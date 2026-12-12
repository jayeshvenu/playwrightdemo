import { test, expect } from '@playwright/test';

test('Verify multiselect dropdown', async ({ page }) => {

    await page.goto('https://omayo.blogspot.com/');
      await expect(page.locator('#multiselect1')).toBeVisible();

   await page.locator('#multiselect1').selectOption('volvox');
     await page.locator('#multiselect1').selectOption('swiftx');
       await page.locator('#multiselect1').selectOption('Hyundaix');

});