import { test, expect } from '@playwright/test';

test('test', async ({ page }) => {
  await page.goto('https://www.makemytrip.com/',{
    waitUntil:'domcontentloaded',
    timeout:60000
  });
  await page.getByText('Flights Flights').click();
  await page.locator('.commonModal__close').click();
  await page.getByRole('button', { name: 'Search' }).click();
});