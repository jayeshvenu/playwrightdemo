import {test,expect} from '@playwright/test'

test('Verify google home page',async function ({page}) {
    
    await page.goto("https://www.google.com");
  // await page.locator('id=ti6dpd').fill("Anthropic AI");
  //await page.locator('[class="gLFyf"]').fill("abc");
   await page.locator('[name="q"]').fill("abc");
   await page.locator('[name="q"]').clear;
   //https://omayo.blogspot.com/

 const pagetitle=page.title();
  console.log("Page title name is "+ pagetitle);
 
  //await expect(page).toHaveTitle("");
  const url=await page.url();

  console.log("Title is "+ url);
   
  const title=await page.title;
  console.log("Title is " +  title);

  await expect(page).toHaveTitle("Google");
  page.close();


});