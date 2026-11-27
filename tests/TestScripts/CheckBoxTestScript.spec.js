import { test, expect } from '@playwright/test';

import { LoginAction } from '../PageActions/LoginPageAction.spec.js';
import { CheckBoxAdminAction } from '../PageActions/CheckBoxAdminAction.spec.js';


test.describe('Delete First ESS User Using Checkbox', () => {

    test('Delete First ESS User Using Checkbox', async ({ page }) => {

        const loginActionRef = new LoginAction(page, expect);
        const adminActionRef = new CheckBoxAdminAction(page, expect);

        try {

            // Launch browser and navigate to OrangeHRM
            await loginActionRef.launchbrowserandgotourl(
                'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
            );

            // Login
            await loginActionRef.enterusername('Admin');
            await loginActionRef.enterpassword('admin123');
            await loginActionRef.clickonloginbutton();

            // Navigate to Admin page
            await adminActionRef.navigateToAdmin();

            // Select ESS role
            await adminActionRef.selectUserRole('ESS');

            // Click Search
            await adminActionRef.clickSearch();

            // Verify user records are visible
            await expect(
                adminActionRef.userRows.first()
            ).toBeVisible();

            // Select first user checkbox
            await adminActionRef.selectFirstCheckbox();

            // Click Delete Selected
            await adminActionRef.clickDelete();

            // Confirm deletion
            await adminActionRef.confirmDelete();

            // Verify successful deletion
           await adminActionRef.verifyDeleteSuccessmsg();
            console.log("First ESS User Deleted Successfully");

        }
        catch (error) {

            console.error('Test execution failed:', error);

            throw error;
        }

        await adminActionRef.verifyDeleteSuccessmsg();

    });

});