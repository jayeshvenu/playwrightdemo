import{test,expect} from '@playwright/test'

test('validation scenario for screenshot', async function ({page})
{
      await page.goto("https://mail.rediff.com/cgi-bin/login.cgi");

      await page.locator('#login1').screenshot({
         path: 'C:/Users/Jayesh/Desktop/testfile/fixture/rediffLogin.png',
      });

      await page.getByRole('button', { name: 'Log In' }).isEnabled();
    
      await page.getByRole('button', { name: 'Log In' }).click();

      await page.screenshot({
         path: 'C:/Users/Jayesh/Desktop/testfile/fixture/submitButton.png',
      });

      const timestamp=Date.now();
      await page.screenshot({
        path:'C:/Users/Jayesh/Desktop/testfile/fixture/home-$(timestamp).png',
      });
});