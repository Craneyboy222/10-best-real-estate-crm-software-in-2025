import { test, expect } from '@playwright/test';

test.describe('User Dashboard and Actions', () => {
  test.beforeEach(async ({ page }) => {
    await page.goto('/login');
    await page.fill('input[name="email"]', 'testuser@example.com');
    await page.fill('input[name="password"]', 'Password123!');
    await page.click('button[type="submit"]');
    await expect(page).toHaveURL('/dashboard');
  });

  test('should display user favorites', async ({ page }) => {
    await page.goto('/dashboard/favorites');
    await expect(page.locator('.favorite-crm')).toHaveCount(3);
  });

  test('should add a CRM to favorites', async ({ page }) => {
    await page.goto('/crms');
    await page.click('button.add-to-favorites');
    await page.goto('/dashboard/favorites');
    await expect(page.locator('.favorite-crm')).toHaveCount(4);
  });

  test('should remove a CRM from favorites', async ({ page }) => {
    await page.goto('/dashboard/favorites');
    await page.click('button.remove-from-favorites');
    await expect(page.locator('.favorite-crm')).toHaveCount(2);
  });
});