import { Locator, Page } from '@playwright/test'
export { Locator, Page } from '@playwright/test'


export class loginPage {
    readonly page
    readonly userName: Locator
    readonly passWord: Locator
    readonly loginBtn: Locator
    readonly loginSuccessMessage: Locator

    constructor(page:Page) {
        this.page = page
        this.userName = this.page.locator('input#userEmail')
        this.passWord = this.page.locator('input#userPassword')
        this.loginBtn = this.page.locator('input#login')
        this.loginSuccessMessage = this.page.locator('div.toast-title')
    }

    async launchURl(url: string) {
        await this.page.goto(url)
    }
    async applicationLogin(username: string, password: string) {
        await this.userName.pressSequentially(username)
        await this.passWord.pressSequentially(password)
        await this.loginBtn.click()
        const successmessage=await this.loginSuccessMessage.textContent()
        console.log(successmessage)
    }
}