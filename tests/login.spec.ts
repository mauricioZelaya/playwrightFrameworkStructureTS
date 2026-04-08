import { test, expect } from '@playwright/test';
import { LoginPage } from '../pages/LoginPage';

test.describe('Login', () => {

  test('usuario válido puede iniciar sesión', async ({ page }) => {
    const loginPage = new LoginPage(page);

    await loginPage.goto();
    await loginPage.login('framazemur@gmail.com', 'Control123');

    // verificar que llegó al dashboard
    await expect(page).toHaveURL('/client/#/dashboard/dash');
    await expect(page.getByText('Automation Practice')).toBeVisible();
  });
});