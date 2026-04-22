import { expect, type Locator, type Page } from '@playwright/test';

/**
 * SauceDemo inventory (post-login). URL ends with /inventory.html.
 */
export class InventoryPage {
  readonly page: Page;
  readonly title: Locator;
  readonly inventoryItems: Locator;
  readonly headerLogo: Locator;

  constructor(page: Page) {
    this.page = page;
    this.title = page.locator('.title');
    this.inventoryItems = page.locator('.inventory_item');
    this.headerLogo = page.locator('.app_logo');
  }

  async isLoaded(): Promise<void> {
    await expect(this.page).toHaveURL(/inventory\.html/);
    await expect(this.title).toHaveText('Products');
  }

  async getItemCount(): Promise<number> {
    return this.inventoryItems.count();
  }

  async getPageTitle(): Promise<string | null> {
    return this.title.textContent();
  }

  async isHeaderVisible(): Promise<void> {
    await expect(this.headerLogo).toBeVisible();
  }
}
