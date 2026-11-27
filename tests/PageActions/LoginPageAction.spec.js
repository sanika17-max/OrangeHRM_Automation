import { LoginPage } from '../PageObject/LoginPageObject.spec.js';

export class LoginAction extends LoginPage {

    constructor(page, expect) {
        super(page, expect);
    }

    async enterusername(username) {
        await this.username.waitFor({ state: 'visible', timeout: 30000 });
        await this.username.fill(username);
    }

    async enterpassword(password) {
        await this.password.waitFor({ state: 'visible', timeout: 30000 });
        await this.password.fill(password);
    }

    async clickonloginbutton() {
        await this.loginbutton.click();
    }

    async waitforsometime(milliseconds) {
        await this.page.waitForTimeout(milliseconds);
    }
}