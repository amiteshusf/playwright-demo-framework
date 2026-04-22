import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { InventoryPage } from '../src/pages/InventoryPage';
import { getInvalidPassword, getLockedOutUser, getStandardUser } from '../src/fixtures/testData';

test.describe('SauceDemo login', () => {
  test('successful login lands on inventory', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);

    await login.goto();
    await login.isLoaded();

    const { username, password } = getStandardUser();
    await login.login(username, password);

    await inventory.isLoaded();
    await expect(page).toHaveURL(/inventory\.html/);
  });

  test('standard user can log in and the inventory page title is Products', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);

    await login.goto();
    await login.isLoaded();

    const { username, password } = getStandardUser();
    await login.login(username, password);

    await expect(page).toHaveURL(/inventory\.html/);
    const title = await inventory.getPageTitle();
    expect(title?.trim()).toBe('Products');
  });

  test('invalid password shows error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.isLoaded();

    const { username } = getStandardUser();
    await login.login(username, getInvalidPassword());

    const text = await login.getErrorText();
    expect(text).toContain('Username and password do not match');
  });

  test('locked out user shows locked out error', async ({ page }) => {
    const login = new LoginPage(page);
    await login.goto();
    await login.isLoaded();

    const { username, password } = getLockedOutUser();
    await login.login(username, password);

    const text = await login.getErrorText();
    expect(text).toMatch(/locked out/i);
  });
});
