import { BaseClass } from "../BaseLibrary/BaseClass.spec.js"; 

 

export class MyInfoPage extends BaseClass { 

/** 

     * @param {import('@playwright/test').Page} page 

     * @param {import('@playwright/test').Expect} expect 

     */ 

constructor(page, expect) { 

super(page, expect); 

 
 this.myinfo_menu = page.locator("//span[normalize-space()='My Info']/parent::a"); 

 this.firstname = page.locator("//input[@name='firstName']"); 

 this.middlename = page.locator("//input[@name='middleName']"); 

 this.lastname = page.locator("//input[@name='lastName']"); 

 this.employee_id = page.locator("//label[normalize-space()='Employee Id']/parent::div/following-sibling::div//input"); 

 this.other_id = page.locator("//label[normalize-space()='Other Id']/parent::div/following-sibling::div//input"); 

 this.drivers_license = page.locator("//label[normalize-space()=\"Driver's License Number\"]/parent::div/following-sibling::div//input"); 

 this.license_expiry = page.locator("//label[normalize-space()='License Expiry Date']/parent::div/following-sibling::div//input"); 

 this.nationality_dropdown = page.locator("//label[normalize-space()='Nationality']/parent::div/following-sibling::div//i"); 

 this.marital_status_dropdown = page.locator("//label[normalize-space()='Marital Status']/parent::div/following-sibling::div//i"); 

 this.date_of_birth = page.locator("//label[normalize-space()='Date of Birth']/parent::div/following-sibling::div//input"); 

 this.male_radio = page.locator("//label[normalize-space()='Male']"); 
 this.female_radio = page.locator("//label[normalize-space()='Female']"); 

 this.save_button = page.locator("//h6[normalize-space()='Personal Details']/following-sibling::form//button[normalize-space()='Save']"); 

 } 

}