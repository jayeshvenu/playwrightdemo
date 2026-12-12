import {test,expect} from '@playwright/test'

test('Verify text functions',async function ({page}) {

    await page.goto("https://www.google.com/");

    await page.locator('#ti6dpd').fill('Playwright Automation');

    await page.locator('#ti6dpd').clear();

});