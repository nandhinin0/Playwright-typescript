import { Locator, Page } from '@playwright/test';
export class LoginPage {
    page:Page
    username:Locator
    password:Locator
    signinbtn:Locator


    
    constructor(page:Page) { // class local variable
        this.page = page
        this.username = page.locator("#userEmail");
        this.password = page.locator('#userPassword')
        this.signinbtn = page.locator('#login');

    }
    async goto() {
        await this.page.goto("https://rahulshettyacademy.com/client/#/auth/login")
    }
    async validation_login(username:any, password:any) {
        console.log(username, password)
        await this.username.type(username)
        await this.password.type(password)
        await this.signinbtn.click()
        //await this.page.waitForLoadState('networkidle')
    }
}
module.exports = { LoginPage }