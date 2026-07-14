import { test, expect } from '@playwright/test';
import { LoginPage } from '../src/pages/LoginPage';
import { InventoryPage } from '../src/pages/InventoryPage';
import { getStandardUser } from '../src/fixtures/testData';

test.describe('SauceDemo inventory smoke - QSwarm validation', () => {
  test('inventory items and header visible after login', async ({ page }) => {
    const login = new LoginPage(page);
    const inventory = new InventoryPage(page);

    await login.goto();
    await login.isLoaded();

    const { username, password } = getStandardUser();
    await login.login(username, password);

    await inventory.isLoaded();
    await inventory.isHeaderVisible();

    // QSwarm diff proof
    const count = await inventory.getItemCount();
    expect(count).toBeGreaterThan(0);

    const title = await inventory.getPageTitle();
    expect(title?.trim()).toBe('Products');
  });
});
