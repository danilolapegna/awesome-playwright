import { expect, test } from '@playwright/test';

test('shows an order from the local endpoint', async ({ page }) => {
  await page.goto('/');
  await expect(page.getByRole('listitem')).toHaveText('Order 1042');
});

test('shows the empty message after an empty success', async ({ page }) => {
  await page.route('**/api/orders', route => route.fulfill({
    status: 200,
    json: { orders: [] },
  }));

  await page.goto('/');
  await expect(page.getByRole('status')).toHaveText('No orders yet.');
  await expect(page.getByRole('listitem')).toHaveCount(0);
  await expect(page.getByRole('button', { name: 'Retry' })).toBeHidden();
});

test('recovers after an unavailable response', async ({ page }) => {
  await page.route('**/api/orders', route => route.fulfill({
    status: 503,
    json: { message: 'Temporarily unavailable' },
  }), { times: 1 });

  const unavailable = page.waitForResponse('**/api/orders');
  await page.goto('/');
  expect((await unavailable).status()).toBe(503);
  await expect(page.getByRole('status')).toHaveText('Orders are unavailable.');

  const retry = page.getByRole('button', { name: 'Retry' });
  const recovered = page.waitForResponse('**/api/orders');
  await retry.click();
  expect((await recovered).status()).toBe(200);
  await expect(page.getByRole('listitem')).toHaveText('Order 1042');
  await expect(page.getByRole('status')).toBeEmpty();
  await expect(retry).toBeHidden();
});
