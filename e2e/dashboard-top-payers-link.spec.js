const { test, expect } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL || 'http://localhost:8080/casero';
const ADMIN_PIN = process.env.ADMIN_PIN || '1111';

test('el nombre de un mejor pagador abre sus transacciones', async ({ page }) => {
  const customerName = `Pagador E2E ${Date.now()}`;

  await page.goto(`${BASE_URL}/login`);
  await page.getByTestId('login-pin').fill(ADMIN_PIN);
  await page.waitForURL('**/customers');

  await page.goto(`${BASE_URL}/customers/new`);
  await page.getByTestId('customer-name').fill(customerName);
  await page.getByTestId('customer-address').fill('Dirección E2E');
  await page.getByTestId('customer-sector').selectOption({ index: 0 });
  await page.getByTestId('customer-create-submit').click();
  await page.waitForURL('**/customers');

  await page.getByTestId('customer-search-input').fill(customerName);
  await page.getByTestId('customer-card').filter({ hasText: customerName }).first().click();
  await page.getByRole('link', { name: /ver transacciones/i }).click();
  const customerUrl = page.url();
  expect(customerUrl).toMatch(/\/customers\/\d+$/);

  await page.getByTestId('customer-action-sale').click();
  await page.getByTestId('sale-detail').fill('Venta para ranking');
  await page.getByTestId('sale-items').fill('1');
  await page.getByTestId('sale-amount').fill('1000');
  await page.getByTestId('sale-submit').click();

  await page.getByTestId('customer-action-payment').click();
  await page.getByTestId('payment-amount').fill('1000');
  await page.getByTestId('payment-submit').click();

  await page.goto(`${BASE_URL}/dashboard`);
  const payerLink = page.getByRole('link', { name: customerName, exact: true });
  await expect(payerLink).toHaveAttribute('href', new URL(customerUrl).pathname);
  await payerLink.click();
  await expect(page).toHaveURL(customerUrl);
  await expect(page.getByTestId('transactions-list')).toContainText('Abono');
});
