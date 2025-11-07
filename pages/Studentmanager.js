const { expect } = require('@playwright/test')

class StudentManager {
    constructor(page) {
        this.page = page;
        this.studentMenu = page.locator("//a[@class='menu-link menu-toggle']//span[@class='menu-text'][normalize-space()='Student Manager']");
        this.studentRegister = page.locator("body > div:nth-child(3) > div:nth-child(1) > div:nth-child(1) > div:nth-child(2) > div:nth-child(1) > ul:nth-child(2) > li:nth-child(5) > div:nth-child(2) > ul:nth-child(2) > li:nth-child(3) > a:nth-child(1) > span:nth-child(2)")
        this.addStudentButton = page.locator("//span[@class='kt-hidden-mobile']");
        this.admissionCalender = page.locator("//div[@class='card-body formpadding']//div[1]//div[1]//div[1]//div[1]//span[1]") 
        this.selectDate = page.locator("//td[@class='today day']");   
        this.academicYearDropdown = page.locator("//select[@id='ay_id']");  
        this.selectClassDropdown = page.locator("//select[@id='semester_id']");  
        this.selectDivisionDropdown = page.locator("//select[@id='division_id']");
        this.admissionNumber = page.locator("//input[@id='admission_no']");
        this.firstNameInput = page.locator("//input[@name='firstname']");
        this.lastNameInput = page.locator("//input[@name='lastname']");
        this.radioGenderMale = page.locator("//label[normalize-space()='Male']")
        this.dobInput = page.locator("//input[@id='dob']");
        this.dobDatePicker = page.locator("//td[@class='day'][normalize-space()='1']");
        this.mobileNumberInput = page.locator("//input[@name='mobileno']")
        this.fatherNameInput = page.locator("//input[@id='father_firstname']");
        this.submitButton = page.locator("//button[@id='btnSubmit']");
        this.confirmationYesButton = page.locator("button[class='swal2-confirm swal2-styled']");

        
    
    }

      async navigateToStudentMaster() {
         await this.page.waitForTimeout(3000);
        await this.studentMenu.click();
        await this.studentRegister.click();
        await this.page.waitForTimeout(2000);
        await this.addStudentButton.click();
        await this.admissionCalender.click();
        await this.page.waitForTimeout(2000);
        await this.selectDate.click();
        await this.academicYearDropdown.selectOption('JUNE 2025 - MAY 2026');
        await this.selectClassDropdown.selectOption('LKG');
        await this.selectDivisionDropdown.selectOption('A');
        await this.admissionNumber.fill('124325');
        await this.firstNameInput.fill('Glenn');
        await this.lastNameInput.fill('D');
        await this.radioGenderMale.click();
        

        await this.dobInput.click();
        await this.page.waitForTimeout(5000);
        await this.dobDatePicker.click();
        await this.page.waitForTimeout(3000);
        await this.mobileNumberInput.fill('9534126324');        
        await this.fatherNameInput.fill('Dennis');
        await this.submitButton.click();

        await this.page.waitForTimeout(3000);
        await this.confirmationYesButton.click();   
        await this.page.waitForTimeout(5000);

        


    }
}

module.exports = { StudentManager };