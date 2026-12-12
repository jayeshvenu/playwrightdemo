import { test, expect } from '@playwright/test'

test("Funtion for scroll", async function ({ page }) {
    await page.goto("https://github.com/PramodDutta/LearningPlaywrightFundamentals?utm_source=chatgpt.com");
    await page.mouse.wheel(0, 500);

    await page.mouse.wheel(0, -500);
    await page.mouse.wheel(200, 0);
    await page.mouse.wheel(-200,0);

    

});