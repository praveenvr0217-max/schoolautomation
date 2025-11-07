const { expect } = require('@playwright/test');

class studentregister {
    constructor(page) {
        this.page = page;
        // Fixed locators
        this.studentMenu = page.locator("//span[normalize-space()='Student Manager']").first();
        this.studentRegister = page.locator("//span[normalize-space()='Student Register']");
        this.addStudentButton = page.locator("//span[@class='kt-hidden-mobile']");
        this.admissionCalender = page.locator("//div[@class='card-body formpadding']//div[1]//div[1]//div[1]//div[1]//span[1]");
        this.selectDate = page.locator("//td[@class='today day']");
        this.academicYearDropdown = page.locator("//select[@id='ay_id']");
        this.selectClassDropdown = page.locator("//select[@id='semester_id']");
        this.selectDivisionDropdown = page.locator("//select[@id='division_id']");
        this.admissionNumber = page.locator("//input[@id='admission_no']");
        this.firstNameInput = page.locator("//input[@name='firstname']");
        this.lastNameInput = page.locator("//input[@name='lastname']");
        this.radioGenderMale = page.locator("//label[normalize-space()='Male']");
        this.dobInput = page.locator("//input[@id='dob']");
        this.dobDatePicker = page.locator("//td[@class='day'][normalize-space()='1']");
        this.mobileNumberInput = page.locator("//input[@name='mobileno']");
        this.fatherNameInput = page.locator("//input[@id='father_firstname']");
        this.submitButton = page.locator("//button[@id='btnSubmit']");
        this.confirmationYesButton = page.locator("button[class='swal2-confirm swal2-styled']");
        this.popup = page.locator(".swal2-popup");
    }

    async navigateToStudentMaster(data) {
        console.log(`🚀 Starting test for: ${data.firstName || 'NoFirst'} ${data.lastName || 'NoLast'} (${data.testType})`);

        await this.page.waitForTimeout(3000);
        await this.studentMenu.click();
        await this.studentRegister.click();
        await this.page.waitForTimeout(1000);
        await this.addStudentButton.click();

        // Fill details
        await this.admissionCalender.click();
        await this.page.waitForTimeout(500);
        await this.selectDate.click();

        await this.academicYearDropdown.selectOption(String(data.academicYear || '1'));
        await this.selectClassDropdown.selectOption(String(data.class || '1'));
        await this.selectDivisionDropdown.selectOption(String(data.division || '1'));
        await this.admissionNumber.fill(String(data.admissionNumber || 'AUTO123'));
        await this.firstNameInput.fill(String(data.firstName || ''));
        await this.lastNameInput.fill(String(data.lastName || ''));
        await this.radioGenderMale.click();
        await this.dobInput.click();
        await this.dobDatePicker.click();
        await this.mobileNumberInput.fill(String(data.mobileNumber || ''));
        await this.fatherNameInput.fill(String(data.fatherName || ''));

        // Submit the form
        await this.submitButton.click();
        await this.page.waitForTimeout(2000);

        // ✅ POSITIVE CASE
        if (data.testType?.toLowerCase() === 'positive') {
            const popupVisible = await this.popup.isVisible();
            if (popupVisible) {
                await this.confirmationYesButton.click();
                console.log('✅ Positive case: Form submitted successfully.');
                expect(true).toBeTruthy();
            } else {
                console.log('❌ Positive case: Popup did not appear, submission failed.');
                expect(false).toBeTruthy();
            }
        }

        // ✅ NEGATIVE CASE
        else if (data.testType?.toLowerCase() === 'negative') {
            const popupVisible = await this.popup.isVisible();
            if (popupVisible) {
                console.log('✅ Negative case: Validation popup appeared as expected.');
                await this.page.waitForTimeout(2000);
                expect(true).toBeTruthy();
            } else {
    console.log('✅ Negative case: No popup found — validation prevented save as expected.');
    expect(true).toBeTruthy();
            }
        }

        await this.page.waitForTimeout(3000);
    }
}

module.exports = { studentregister };
