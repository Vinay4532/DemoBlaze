const { test, expect } = require('@playwright/test');
const { LoginPage } = require('./pages/LoginPage');
const { HomePage } = require('./pages/HomePage');
const { CartPage } = require('./pages/CartPage');

const testData = require('./fixtures/testData.json');

test.only('E2E Clean Structured Flow @smoke', async ({ page }) => {


const login = new LoginPage(page);
    const home = new HomePage(page);
     const cart = new CartPage(page);

     await login.lurl();
     await login.login(
         testData.username,
        testData.password
     )

    
      await page.waitForTimeout(5000)
      await home.addproductToCart("Samsung galaxy s6")
        await page.waitForTimeout(5000)
        await cart.placeOrder(testData.order)
      
      

})