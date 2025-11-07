const {test, expect} = require('@playwright/test')

test('Locator', async ({page})=>{

    await page.goto("https://www.demoblaze.com/")
    
    // click on login button
    // using property

    //await page.locator('id=login2').click()
      await page.click('id=login2')

      // provide username using css

      //await page.locator('#loginusername').fill("pavanol")
      await page.fill('#loginusername','pavanol')

      // enter password using css

      await page.fill("input[id='loginpassword']", 'test@123')

      //click on login button using xpath

      await page.click("//button[text()='Log in']")

      // vwerify logout link presence

      const logoutlink= await page.locator("//a[@id='logout2']")

      await expect(logoutlink).toBeVisible();

      await page.close()

      




})
