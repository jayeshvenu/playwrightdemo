import {test,expect} from '@playwright/test'

test('File upload value',async({page})=>{
   
    await page.goto("http://demoqa.com/upload-download");
    await page.locator('#uploadFile').setInputFiles('C:/Users/Jayesh/Desktop/testfile/fixture/images.png');
});