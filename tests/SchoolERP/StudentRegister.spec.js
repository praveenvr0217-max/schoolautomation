const {test, expect} = require('@playwright/test');
const { LoginPage } = require('../../pages/Loginpage');
const{ studentregister } = require('../../pages/Ddstudentreg');
const{ getTestData} = require('../../utils/read');


const testData = getTestData("C:\\Users\\DELL\\Desktop\\Praveen Automation\\excel\\Data.xls","Sheet1");
test.setTimeout(60000);
test.describe('Data-Driven Student Registration Tests', () => {
    for (const data of testData) {
        test(`Register Student: ${data.firstName} ${data.lastName}`, async ({ page }) => {
            const loginPage = new LoginPage(page);
            const studentReg = new studentregister(page);
            await loginPage.goto();
            await loginPage.login('admin', 'netkampus@2025');
            await loginPage.verifyLoginSuccess('https://smtnetkampuss.netcampus.in/');
            await studentReg.navigateToStudentMaster(data);
        });
    }
    
});