// tests/SchoolERP/loginPage.spec.js
const { test, expect } = require('@playwright/test');
const { LoginPage } = require('../../pages/Loginpage'); // Path must match file name exactly

test('Login using Page Object Model', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('admin', 'netkampus@2025');
    await loginPage.verifyLoginSuccess('https://smtnetkampuss.netcampus.in/');
});
