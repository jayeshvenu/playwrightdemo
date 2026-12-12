import{test,expect} from '@playwright/test'

test('Validation of keyboard', async function ({page})
{

    await page.goto("https://www.google.com");
    await page.keyboard.press("Enter");
    await page.keyboard.press("Control+A");
    await page.keyboard.press("Control+C");
    await page.keyboard.press("Control+V");
    await page.keyboard.press("Enter");
    await page.keyboard.press("Control+X");
    await page.keyboard.press("ArrowDown");
    await page.keyboard.press("ArrowLeft");
       await page.keyboard.press("ArrowRight");
});