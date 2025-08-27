import { test, expect } from '@playwright/test';

test.describe('End-to-End Tests', () => {
  test('User can register and login', async ({ page }) => {
    await page.goto('/register');
    await page.fill('input[name="username"]', 'e2euser');
    await page.fill('input[name="email"]', 'e2e@example.com');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');

    await page.goto('/login');
    await page.fill('input[name="username"]', 'e2euser');
    await page.fill('input[name="password"]', 'password');
    await page.click('button[type="submit"]');
    expect(await page.textContent('.welcome-message')).toContain('Welcome');
  });

  test('User can add a CRM to favorites', async ({ page }) => {
    await page.goto('/crms');
    await page.click('.crm-item:first-child .favorite-btn');
    await page.goto('/favorites');
    expect(await page.textContent('.favorites-list')).toContain('CRM Name');
  });

  test('Admin can manage CRM listings', async ({ page }) => {
    await page.goto('/admin');
    await page.fill('input[name="username"]', 'admin');
    await page.fill('input[name="password"]', 'adminpass');
    await page.click('button[type="submit"]');
    await page.goto('/admin/crms');
    expect(await page.textContent('.crm-list')).toContain('Test CRM');
  });
});