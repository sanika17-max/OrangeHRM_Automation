
import { test, expect } from "@playwright/test";

import { LoginAction } from "../PageActions/LoginPageAction.spec.js";
import { MyInfoAction } from "../PageActions/MyInfoPageAction.spec.js";

test("Update My Info Personal Details", async ({ page }) => {

    const loginActionRef = new LoginAction(page, expect);
    const myinfo = new MyInfoAction(page, expect);

    // Login
    await loginActionRef.launchbrowserandgotourl(
        'https://opensource-demo.orangehrmlive.com/web/index.php/auth/login'
    );

    await loginActionRef.enterusername('Admin');
    await loginActionRef.enterpassword('admin123');
    await loginActionRef.clickonloginbutton();

    // Navigate to My Info
    await myinfo.clickmyinfo();

    // Personal Details
    await myinfo.enterfirstname("Sanika");
    await myinfo.entermiddlename("Krishnat");
    await myinfo.enterlastname("Kadam");

    await myinfo.enteremployeeid("1712");
    await myinfo.enterotherid("SANKRISH");
    await myinfo.enterdriverslicense("B7346735");
    await myinfo.enterlicenseexpiry("2025-04-02");

    // Dropdowns and personal information
    await myinfo.selectnationality("India");
    await myinfo.selectmaritalstatus("Unmarried");
    await myinfo.enterdateofbirth("2003-04-17");
    await myinfo.selectfemale();

    // Save
    await myinfo.clicksavebutton();

});
