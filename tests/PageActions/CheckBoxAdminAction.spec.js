import { CheckBoxAdminObject } from '../PageObject/CheckBoxAdminObject.spec.js';

export class CheckBoxAdminAction extends CheckBoxAdminObject {

    constructor(page, expect) {
        super(page, expect);
    }

    async navigateToAdmin() {
        await this.adminMenuLink.click();

        await this.expect(this.page).toHaveURL(/viewSystemUsers/);

        console.log("Navigated to Admin Page");
    }

    async selectUserRole(role) {
        await this.userRoleDropdown.click();

        await this.dropdownOption(role).click();
    }

    async clickSearch() {
        await this.searchButton.click();

        console.log("Search Button Clicked");
    }

    async selectFirstCheckbox() {
        await this.firstCheckbox.click();

        console.log("First Record Selected");
    }

    async clickDelete() {
        await this.deleteSelectedButton.click();
        console.log("Delete Selected Clicked");
    }

    async confirmDelete() {
       // await this.yesDeleteButton.waitFor(   state: 'visible'});

        await this.yesDeleteButton.click();

        console.log("User Deleted Successfully");
    }

   async verifyDeleteSuccessmsg() {
         await this.expect(this.VerifyDeletedMessage).toBeVisible()
         await this.expect(this.VerifyDeletedMessage).toHaveText("Successfully Deleted");
         console.info("Successfully Deleted message displayed");
    }
}