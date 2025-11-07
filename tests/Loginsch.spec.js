const { test, expect } = require('@playwright/test');

test('verify user can login sucessfully', async ({page}) => {

//Navigate to the website

await page.goto('https://smtnetkampuss.netcampus.in/')

//Locate username field and fill the text

await page.fill('//input[@name="username"]', 'admin');

//Locate password field and fill the password

await page.fill('#passwordInput', 'netkampus@2025');

// click on submit button

await page.click('#kt_login_signin_submit');

//Verify login sucess

await expect(page).toHaveURL('https://smtnetkampuss.netcampus.in/')

await page.close()



})