const {test, expect} = require('@playwright/test');
const { LoginPage } = require('../../pages/Loginpage');
const { StudentManager } = require('../../pages/Studentmanager');

test('Navigate to Student Community Master', async ({ page }) => {
    const loginPage = new LoginPage(page);
    const studentManager = new StudentManager(page);

    await loginPage.goto();
    await loginPage.login('admin', 'netkampus@2025');
    await loginPage.verifyLoginSuccess('https://smtnetkampuss.netcampus.in/');

    await studentManager.navigateToStudentMaster();
    
     
});
