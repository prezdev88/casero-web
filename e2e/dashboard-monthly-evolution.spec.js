const { test, expect } = require('@playwright/test');

const ADMIN_PIN = process.env.ADMIN_PIN || '1111';
const BASE_URL = process.env.BASE_URL || 'http://localhost:8080';

test('muestra la evolución mensual al final de Datos importantes y la quita de Transacciones', async ({ page }) => {
  await page.goto(`${BASE_URL}/login`);
  await page.getByTestId('login-pin').fill(ADMIN_PIN);
  await page.waitForURL('**/customers');

  await page.goto(`${BASE_URL}/dashboard`);
  const monthly = page.locator('section.transaction-chart');
  await expect(monthly.getByRole('heading', { name: 'Evolución mensual' })).toBeVisible();
  await expect(monthly.locator('#chart-start')).toBeVisible();
  await expect(monthly.locator('#chart-end')).toBeVisible();
  await expect(monthly.getByRole('button', { name: 'Actualizar' })).toBeVisible();
  await expect(monthly.locator('#transactions-chart-sales')).toBeVisible();
  await expect(monthly.locator('#transactions-chart-amounts')).toBeVisible();

  const previousChart = await page.locator('#salesChart').boundingBox();
  const monthlySection = await monthly.boundingBox();
  expect(monthlySection.y).toBeGreaterThan(previousChart.y);

  await monthly.locator('#chart-start').fill('2024-01-01');
  await monthly.locator('#chart-end').fill('2024-12-31');
  const responsePromise = page.waitForResponse((response) =>
    response.url().includes('/transactions/monthly-stats?') && response.url().includes('startDate=2024-01-01'));
  await monthly.getByRole('button', { name: 'Actualizar' }).click();
  expect((await responsePromise).ok()).toBe(true);

  await page.goto(`${BASE_URL}/transactions`);
  await expect(page.locator('section.transaction-chart')).toHaveCount(0);
});
