export class BaseClass {

    constructor(page, expect) {
        this.page = page;
        this.expect = expect;
    }

    async launchbrowserandgotourl(url) {
        await this.page.goto(url, {
            waitUntil: 'domcontentloaded'
        });
    }

    async closebrowser() {
        await this.page.close();
    }
}