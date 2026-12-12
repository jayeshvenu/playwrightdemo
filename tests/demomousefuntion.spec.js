// This program is for drag and drop on mouse funtionality

import { test, expect } from '@playwright/test';

test('Verify mouse functions', async ({ page }) => {
    await page.goto("https://demoqa.com/buttons");
    console.log("Page load");
    await page.locator("#rightClickBtn").click({ button: 'right' });
    await page.locator("#doubleClickBtn").dblclick();

    await page.goto("https://demo.guru99.com/test/drag_drop.html");


    const source = page.locator('a:has-text("SALES")');

    const target = page.getByText('Amount', { exact: true }).first();

    await source.dragTo(target);

});

