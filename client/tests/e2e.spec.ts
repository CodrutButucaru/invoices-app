import { test, expect } from '@playwright/test';

test('login and invoices list loads', async ({ page }) => {
  await page.goto('/');

  await page.getByPlaceholder('Email').fill('test@example.com');
  await page.getByPlaceholder('Password').fill('password123');

  const loginRespPromise = page.waitForResponse((r) =>
    r.url().includes('/auth/login') && r.ok()
  );

  await page.getByRole('button', { name: /sign in/i }).click();
  await loginRespPromise;
  await expect(page).toHaveURL(/\/invoices/); 
  await expect(page.getByText(/Invoices/i).first()).toBeVisible();
  await expect(page.getByRole('table')).toBeVisible();
});
