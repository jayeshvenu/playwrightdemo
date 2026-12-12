const { chromium } = require('playwright');

(async () => {
  const browser = await chromium.launch({
    headless: false
  });
  const context = await browser.newContext();
  const page = await context.newPage();
  await page.goto('https://www.google.com/?gws_rd=ssl');
  await page.goto('https://www.google.com/?gws_rd=ssl&zx=1796359584590');
  await page.getByRole('combobox', { name: 'Search' }).click();
  await page.getByRole('combobox', { name: 'Search' }).fill('playwright');
  await page.locator('div').filter({ hasText: 'Add imagesAdd filesCreate' }).nth(2).click();
  await page.getByRole('button', { name: 'Google Search' }).click();
  await page.locator('iframe[name="a-9kud04tnbnbl"]').contentFrame().getByRole('checkbox', { name: 'I\'m not a robot' }).click();
  await page.getByRole('link', { name: 'Playwright: Fast and reliable' }).click();

  // ---------------------
  await context.close();
  await browser.close();
})();