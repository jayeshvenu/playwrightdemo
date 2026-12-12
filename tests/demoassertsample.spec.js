import { test, expect } from '@playwright/test';

test('assertation validation', async ({ page }) => {


    await page.goto('https://omayo.blogspot.com/');
    await page.getByRole('button', { name: 'Check this' }).click();
    await expect(page.getByRole('button', { name: 'Check this' })).toHaveText('Check this');
    await expect(page.getByRole('button', { name: 'Check this' })).toBeEnabled();
    await expect(page.getByRole('button', { name: 'Check this' })).toBeEmpty();
});