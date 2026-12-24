const { test, expect } = require('@playwright/test');

const ADMIN_PIN = process.env.ADMIN_PIN || '1111';
const BASE_URL = process.env.BASE_URL || 'http://localhost:8080';

const parseMoney = (text) => {
  const digits = text.replace(/[^\d-]/g, '');
  return digits ? parseInt(digits, 10) : 0;
};

test.describe('Flujo eliminar transacción', () => {
  test('crear venta y eliminarla dejando saldo en cero', async ({ page }) => {
    const customerName = `E2E Delete Tx ${Date.now()}`;
    const saleAmount = 1800;

    await page.goto(`${BASE_URL}/login`);
    await page.getByTestId('login-pin').fill(ADMIN_PIN);
    await page.waitForURL('**/customers');

    // Crear cliente base
    await page.getByTestId('nav-customers-new').click();
    await page.waitForURL('**/customers/new');
    await page.getByTestId('customer-name').fill(customerName);
    await page.getByTestId('customer-address').fill('Dirección delete E2E');
    await page.getByTestId('customer-sector').selectOption({ index: 0 });
    await page.getByTestId('customer-create-submit').click();

    await page.waitForURL('**/customers');
    await page.getByTestId('customer-search-input').fill(customerName);
    const createdCard = page.getByTestId('customer-card').filter({ hasText: customerName }).first();
    await createdCard.waitFor();
    await createdCard.click();
    await page.getByRole('link', { name: /ver transacciones/i }).click();
    await page.waitForURL(/\/customers\/\d+$/);

    // Registrar venta para generar saldo
    await page.getByTestId('customer-action-sale').click();
    await page.waitForURL(/\/actions\/sale$/);
    await page.getByTestId('sale-detail').fill('Venta a eliminar E2E');
    await page.getByTestId('sale-items').fill('1');
    await page.getByTestId('sale-amount').fill(String(saleAmount));
    await page.getByTestId('sale-submit').click();
    await page.waitForURL(/\/customers\/\d+$/);

    await page.getByTestId('transactions-list').waitFor({ state: 'visible' });
    const transactionsBefore = page.getByTestId('transaction-card');
    await expect(transactionsBefore).toHaveCount(1);

    const balanceBefore = parseMoney(await page.getByTestId('customer-balance').textContent());
    expect(balanceBefore).toBe(saleAmount);

    // Eliminar transacción (aceptar confirm)
    page.once('dialog', (dialog) => dialog.accept());
    await Promise.all([
      page.waitForURL(/\/customers\/\d+$/),
      page.getByTestId('transaction-delete').click()
    ]);

    // Validar que no queden transacciones y saldo en cero
    await expect(page.getByTestId('transactions-empty')).toHaveText(/sin transacciones/i);
    const transactionsAfter = page.getByTestId('transaction-card');
    await expect(transactionsAfter).toHaveCount(0);

    const balanceAfter = parseMoney(await page.getByTestId('customer-balance').textContent());
    expect(balanceAfter).toBe(0);
  });
});

test('eliminar un abono intermedio recalcula la última venta y la deuda del cliente', async ({ page }) => {
  const name = `E2E Saldo ${Date.now()}`;
  await page.goto(`${BASE_URL}/login`);
  await page.getByTestId('login-pin').fill(ADMIN_PIN);
  await page.waitForURL('**/customers');
  await page.getByTestId('nav-customers-new').click();
  await page.getByTestId('customer-name').fill(name);
  await page.getByTestId('customer-address').fill('Dirección E2E');
  await page.getByTestId('customer-sector').selectOption({ index: 0 });
  await page.getByTestId('customer-create-submit').click();
  await page.getByTestId('customer-search-input').fill(name);
  await page.getByTestId('customer-card').filter({ hasText: name }).click();
  await page.getByRole('link', { name: /ver transacciones/i }).click();

  async function sale(detail, amount) {
    await page.getByTestId('customer-action-sale').click();
    await page.getByTestId('sale-detail').fill(detail);
    await page.getByTestId('sale-items').fill('1');
    await page.getByTestId('sale-amount').fill(String(amount));
    await page.getByTestId('sale-submit').click();
    await expect(page.getByTestId('transaction-card').filter({ hasText: detail })).toBeVisible();
  }

  await sale('Primera venta', 10000);
  await page.getByTestId('customer-action-payment').click();
  await page.getByTestId('payment-amount').fill('3000');
  await page.getByTestId('payment-submit').click();
  await sale('Última venta', 5000);
  const debt = page.getByTestId('customer-balance');
  const cards = page.getByTestId('transaction-card');
  const lastBalance = cards.filter({ hasText: 'Última venta' }).locator('.transaction-card__balance');
  expect(parseMoney(await debt.innerText())).toBe(12000);
  expect(parseMoney(await lastBalance.innerText())).toBe(12000);

  page.once('dialog', dialog => dialog.accept());
  await cards.filter({ hasText: 'Abono' }).getByTestId('transaction-delete').click();
  await expect(cards).toHaveCount(2);
  await page.reload();
  await expect(cards).toHaveCount(2);
  expect.soft(parseMoney(await lastBalance.innerText())).toBe(15000);
  expect(parseMoney(await debt.innerText())).toBe(15000);
});

test('concurrent sales preserve both movements in the customer balance', async ({ page, request }) => {
  const name = `E2E Concurrent ${Date.now()}`;
  await page.goto(`${BASE_URL}/login`);
  await page.getByTestId('login-pin').fill(ADMIN_PIN);
  await page.waitForURL('**/customers');
  await page.goto(`${BASE_URL}/customers/new`);
  await page.getByTestId('customer-name').fill(name);
  await page.getByTestId('customer-address').fill('Dirección E2E');
  await page.getByTestId('customer-sector').selectOption({ index: 0 });
  await page.getByTestId('customer-create-submit').click();
  await page.getByTestId('customer-search-input').fill(name);
  await page.getByTestId('customer-card').filter({ hasText: name }).click();
  await page.getByRole('link', { name: /ver transacciones/i }).click();
  const customerId = Number(new URL(page.url()).pathname.match(/\/customers\/(\d+)$/)[1]);
  const cookies = await page.context().cookies();
  const cookieHeader = cookies.map(cookie => `${cookie.name}=${cookie.value}`).join('; ');
  const today = new Intl.DateTimeFormat('en-CA', { timeZone: 'America/Santiago' }).format(new Date());
  const sales = [10000, 5000].map(amount => request.post(`${BASE_URL}/customers/${customerId}/sales`, {
    headers: { Cookie: cookieHeader },
    form: { detail: `Concurrent sale ${amount}`, date: today, itemsCount: 1, amount },
    maxRedirects: 0,
  }));
  const responses = await Promise.all(sales);
  expect(responses.map(response => response.status())).toEqual([302, 302]);

  await page.reload();
  await expect(page.getByTestId('transaction-card')).toHaveCount(2);
  expect(parseMoney(await page.getByTestId('customer-balance').innerText())).toBe(15000);
});
