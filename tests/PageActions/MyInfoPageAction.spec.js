import { MyInfoPage } from "../PageObject/MyInfoPageObject.spec.js"; 

 

export class MyInfoAction extends MyInfoPage { 

/** 

     * @param {import('@playwright/test').Page} page 

     * @param {import('@playwright/test').Expect} expect 

     */ 

 constructor(page, expect) { 

 super(page, expect); 

} 

 

 async clickmyinfo() { 

 await this.myinfo_menu.click(); 

 } 

 

 async enterfirstname(firstname) { 

 await this.firstname.fill(firstname); 

} 

 

async entermiddlename(middlename) { 

 await this.middlename.fill(middlename); 

} 

 

 async enterlastname(lastname) { 

 await this.lastname.fill(lastname); 

} 

 

 async enteremployeeid(employeeid) { 

 await this.employee_id.fill(employeeid); 

 } 

 

 async enterotherid(otherid) { 

 await this.other_id.fill(otherid); 

 } 

 

 async enterdriverslicense(licensenumber) { 

 await this.drivers_license.fill(licensenumber); 

 } 

 

 async enterlicenseexpiry(expirydate) { 

await this.license_expiry.fill(expirydate); 

 } 

 

 async selectnationality(nationality) { 

 await this.nationality_dropdown.click(); 

 } 

 

 async selectmaritalstatus(status) { 

 await this.marital_status_dropdown.click(); 

 } 

 

 async enterdateofbirth(dob) { 

 await this.date_of_birth.fill(dob); 

 } 

 

 async selectmale() { 

 await this.male_radio.click(); 
 } 

 

 async selectfemale() { 

 await this.female_radio.click(); 

 } 

 

 async clicksavebutton() { 

 await this.save_button.click(); 

 } 

} 

 