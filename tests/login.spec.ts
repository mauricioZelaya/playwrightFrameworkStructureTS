import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';
import { ILoginCredentials } from '../types/ILoginCredentials';

test.describe('Login', () => {

  test('usuario válido puede iniciar sesión', async ({ page }) => {
    
    const loginPage = new LoginPage(page);
    const loginCredentials: ILoginCredentials = {
      email: process.env.LOGIN_EMAIL ??'',
      password: process.env.LOGIN_PASSWORD ??''
    };


    await loginPage.goto();
    await loginPage.login(loginCredentials);

    // verificar que llegó al dashboard
    await expect(page).toHaveURL('/client/#/dashboard/dash');
    await expect(page.getByText('Automation Practice')).toBeVisible();
  });
});