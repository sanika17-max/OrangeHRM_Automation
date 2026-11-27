import { BaseClass } from "../BaseLibrary/BaseClass.spec.js";

export class AdminPage extends BaseClass {
    /**
     * 
     * @param {import('@playwright/test').Page} page 
     * @param {import('@playwright/test').Expect} expect 
     */

    constructor(page, expect) {
        super(page, expect);


        this.adminMenu = this.page.locator("//span[text()='Admin']");

        this.username = this.page.locator(
            "//label[text()='Username']//parent::div//following-sibling::div//input"
        );

        this.userRole = this.page.locator(
            "//label[text()='User Role']//parent::div//following-sibling::div//i"
        );

        this.employeeName = this.page.locator(
            "//label[text()='Employee Name']//parent::div//following-sibling::div//input"
        );

        this.status = this.page.locator(
            "//label[text()='Status']//parent::div//following-sibling::div//i"
        );

       
        this.searchButton = this.page.getByRole('button', {
            name: 'Search'

            

        

        });

        
    }
}

this.statusDropdown = this.page.locator("//label[text()='Status']//parent::div//following-sibling::div//i[contains(@class,'arrow')]");