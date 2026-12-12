import { test, expect } from '@playwright/test';

test('Verify multiselect dropdown', async ({ page }) => {

    await page.goto('https://omayo.blogspot.com/');
    
    await page.getByRole('button',{name:'Check this'}).click();
        await expect(page.locator('#link1')).toBeVisible();


   // await page.locator('#link1').click({ modifiers: ['Meta'] });
      await page.getByRole('button',{name:'Check this'}).click({button:'right'});
       await page.getByRole('button',{name:'Check this'}).dblclick();

});