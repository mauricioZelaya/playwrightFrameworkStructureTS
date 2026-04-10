import {Page, Locator } from '@playwright/test'
import { BasePage } from './BasePage';
import { ILoginCredentials } from '../types';

export class LoginPage extends BasePage{
    private readonly emailInput: Locator;
    private readonly passwordInput: Locator;
    private readonly loginButton: Locator;

    constructor(page: Page) {
        super(page);
        this.emailInput = page.getByPlaceholder('email@example.com');
        this.passwordInput = page.getByPlaceholder('enter your passsword');
        this.loginButton = page.getByRole ('button', {name: 'login'})
    }

    async goto() {
    await super.goto('/client/#/auth/login');
  }

  async login(loginCredentials: ILoginCredentials) {
    await this.emailInput.fill(loginCredentials.email);
    await this.passwordInput.fill(loginCredentials.password);
    await this.loginButton.click();
  }

}