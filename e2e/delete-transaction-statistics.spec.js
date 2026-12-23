const { test, expect } = require('@playwright/test');

const BASE_URL = process.env.BASE_URL || 'http://localhost:8080/casero';
const ADMIN_PIN = process.env.ADMIN_PIN || '1111';
const SALE = 10000;
const PAYMENT = 5000;

async function createCustomerWithSale(page, items) {
  const name = `E2E Statistics ${Date.now()} ${items}`;
  await page.goto(`${BASE_URL}/customers/new`);
  await page.getByTestId('customer-name').fill(name);
  await page.getByTestId('customer-address').fill('Dirección E2E');
  await page.getByTestId('customer-sector').selectOption({ index: 0 });
  await page.getByTestId('customer-create-submit').click();
  await page.getByTestId('customer-search-input').fill(name);
  await page.getByTestId('customer-card').filter({ hasText: name }).click();
  await page.getByRole('link', { name: /ver transacciones/i }).click();
  await page.getByTestId('customer-action-sale').click();
  await page.getByTestId('sale-detail').fill(name);
  await page.getByTestId('sale-items').fill(String(items));
  await page.getByTestId('sale-amount').fill(String(SALE));
  await page.getByTestId('sale-submit').click();
  await expect(page.getByTestId('transaction-card')).toHaveCount(1);
  return page.url();
}

async function addPayment(page) {
  await page.getByTestId('customer-action-payment').click();
  await page.getByTestId('payment-amount').fill(String(PAYMENT));
  await page.getByTestId('payment-submit').click();
  await expect(page.getByTestId('transaction-card')).toHaveCount(2);
}

async function readDashboard(page) {
  await page.goto(`${BASE_URL}/dashboard`);
  async function value(title) {
    const text = await page.locator(`h3:has-text("${title}") + p`).innerText();
    return Number.parseInt(text.replace(/[^0-9-]/g, ''), 10);
  }
  return {
    sales: await value('Vendido este mes'),
    items: await value('Prendas Vendidas'),
    payments: await value('Cobrado este mes'),
  };
}

async function deleteMovement(page, customerUrl, label) {
  await page.goto(customerUrl);
  const card = page.getByTestId('transaction-card').filter({ hasText: label });
  page.once('dialog', dialog => dialog.accept());
  await card.getByTestId('transaction-delete').click();
  await expect(card).toHaveCount(0);
}

test.beforeEach(async ({ page }) => {
  await page.goto(`${BASE_URL}/login`);
  await page.getByTestId('login-pin').fill(ADMIN_PIN);
  await page.waitForURL('**/customers');
});

test('deleting one sale preserves the other same-day sale and its item count', async ({ page }) => {
  const before = await readDashboard(page);
  const first = await createCustomerWithSale(page, 1);
  const second = await createCustomerWithSale(page, 2);
  expect(await readDashboard(page)).toEqual({
    ...before, sales: before.sales + 2 * SALE, items: before.items + 3,
  });

  await deleteMovement(page, second, 'Venta');
  await expect(page.getByTestId('transactions-empty')).toHaveText(/sin transacciones/i);
  await page.goto(first);
  await expect(page.getByTestId('transaction-card')).toHaveCount(1);
  expect(await readDashboard(page)).toEqual({
    ...before, sales: before.sales + SALE, items: before.items + 1,
  });
});

test('deleting one payment preserves an identical payment by another customer', async ({ page }) => {
  const before = await readDashboard(page);
  const first = await createCustomerWithSale(page, 1);
  await addPayment(page);
  const second = await createCustomerWithSale(page, 1);
  await addPayment(page);
  const both = await readDashboard(page);
  expect(both.payments).toBe(before.payments + 2 * PAYMENT);

  await deleteMovement(page, second, 'Abono');
  await expect(page.getByTestId('transaction-card')).toHaveCount(1);
  await page.goto(first);
  await expect(page.getByTestId('transaction-card')).toHaveCount(2);
  expect(await readDashboard(page)).toEqual({ ...both, payments: before.payments + PAYMENT });
});
