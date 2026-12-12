
import { test, expect } from '@playwright/test';
import loginData from './test-data/loginData.json';

for (const data of loginData) {

  test(`Login - ${data.username}`, async ({ page }) => {

    await page.goto('https://www.saucedemo.com/');

    await page.getByPlaceholder('Username').fill(data.username);

    await page.getByPlaceholder('Password').fill(data.password);

    await page.getByRole('button', { name: 'Login' }).click();

    if (data.expected === 'success') {
      await expect(page).toHaveURL(/inventory.html/);
    } else {
      await expect(page.locator('[data-test="error"]')).toBeVisible();
    }

  });

}
