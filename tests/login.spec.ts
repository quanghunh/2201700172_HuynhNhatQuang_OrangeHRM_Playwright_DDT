import { test, expect } from '@playwright/test';
import users from '../test-data/users.json';

for (const user of users.validUsers) {
  test(`Login thành công - ${user.description}`, async ({ page }) => {
    await page.goto('https://opensource-demo.orangehrmlive.com/web/index.php/auth/login');
    await page.getByPlaceholder('Username').fill(user.username);
    await page.getByPlaceholder('Password').fill(user.password);
    await page.getByRole('button', { name: 'Login' }).click();
    await expect(page).toHaveURL(/dashboard/);
  });
}