import {test,expect} from '@playwright/test'

test('demo test one',async ({page})=> {
    await page.goto('https://www.demoblaze.com/index.html');
    const pagetitle=await page.title();

    console.log(" Page title showing is : "+pagetitle);

    await expect(page).toHaveTitle('STORE');
    const pageURL=page.url;

    console.log('Page URL is :',pageURL);
    await expect(page).toHaveURL("https://www.demoblaze.com/index.html");
    page.close();

});