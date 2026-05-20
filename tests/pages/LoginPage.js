const { test, expect } = require('@playwright/test');

class LoginPage 
{

    constructor(page)
    {
        this.page=page
        this.loginLink = page.locator("#login2");
        this.username=page.locator("#loginusername");
        this.password=page.locator("#loginpassword");
        this.loginButton=page.locator("//button[text()='Log in']");
        this.loggedUser = page.locator('#nameofuser');
    }
    async lurl()
    {
        await this.page.goto("https://www.demoblaze.com/index.html")
        await this. page.waitForTimeout(5000);
    } 

    async login(user,pass)
    {
        await this.loginLink.click();
        await this.username.waitFor({ state: 'visible' });
        await this.username.fill(user)
        await this.password.fill(pass)
        await this.loginButton.click();
    }






}
module.exports={ LoginPage };