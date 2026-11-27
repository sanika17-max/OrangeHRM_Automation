 import { test, expect } from '@playwright/test';
 import { LoginAction } from '../PageActions/LoginPageAction.spec.js';

// test('Valid login test', async ({ page }) => {

//     const loginActionRef = new LoginAction(page, expect);

//     await loginActionRef.launchbrowserandgotourl(
//         'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
//     );

//     await loginActionRef.enterusername('Admin');
//     await loginActionRef.enterpassword('admin123');

//     await loginActionRef.clickonloginbutton();

//     await page.waitForTimeout(3000);

//     console.log('Current URL:', page.url());

//     console.log(
//         'Page content:',
//         await page.locator('body').innerText()
//     );

//     await page.screenshot({
//         path: 'webkit-login-debug.png',
//         fullPage: true
//     });

//     await expect(page).toHaveURL(/dashboard/);
// });




test.describe('Login Tests', () => {
  test('Valid login test', async ({ page }) => {
    const loginActionRef = new LoginAction(page, expect);

    try {
      await loginActionRef.launchbrowserandgotourl('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
      await loginActionRef.enterusername('Admin');      
      await loginActionRef.enterpassword('admin123');      
      await loginActionRef.clickonloginbutton();
    } catch (error) {
      console.error('Test execution failed during login ', error);
      throw error; 
    } finally {
      await loginActionRef.closebrowser();
    }
  });
});