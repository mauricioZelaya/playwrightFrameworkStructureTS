import {Page, Locator } from '@playwright/test'

export class LoginPage {
    readonly page: Page;
    readonly emailImput: Locator;
    readonly passwordInput: Locator;
    readonly loginButton: Locator;

    constructor(page: Page) {
        this.page = page;
        this.emailImput = page.getByPlaceholder('email@example.com');
        this.passwordInput = page.getByPlaceholder('enter your passsword');
        this.loginButton = page.getByRole ('button', {name: 'login'})
    }

    async goto() {
    await this.page.goto('/client/#/auth/login');
  }

  async login(email: string, password: string) {
    await this.emailImput.fill(email);
    await this.passwordInput.fill(password);
    await this.loginButton.click();
  }

}