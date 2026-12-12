import{test,expect} from '@playwright/test';

test('validate of screenshot', async ({page})=> {
   
    await page.goto("http://www.google.com");

    await page.screenshot({
        path: 'C:/Users/Jayesh/Desktop/testfile/fixture/fullpage.png',
        fullPage:true
    });
    console.log("screenshot taken");
    
});