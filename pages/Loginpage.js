// pages/Loginpage.js
const { expect } = require('@playwright/test');

class LoginPage {
    constructor(page) {
        this.page = page;
        this.usernameInput = page.locator('input[name="username"]');
        this.passwordInput = page.locator('#passwordInput');
        this.loginButton = page.locator('#kt_login_signin_submit');
    }

    async goto() {
        await this.page.goto('https://smtnetkampuss.netcampus.in/');
    }

    async login(username, password) {
        await this.usernameInput.fill(username);
        await this.passwordInput.fill(password);
        await this.loginButton.click();
    }

    async verifyLoginSuccess(expectedUrl) {
        await expect(this.page).toHaveURL(/netcampus\.in/);
    }
}

module.exports = { LoginPage }; // Must match the import name
