import { test, expect } from '@playwright/test';

test.describe('Product Sorting', () => {
  test('should sort hand tools by price ascending', async ({ page }) => {
    await page.goto('/');

    await page.getByLabel('Hand Tools').check();
    await page.locator('[data-test="sort"]').selectOption('price,asc');

    const getPrices = async () => {
      const priceTexts = await page.locator('[data-test="product-price"]').allTextContents();
      return priceTexts.map(text => parseFloat(text.replace('$', '')));
    };

    // Wait until the list is actually sorted (retries automatically)
    await expect.poll(async () => {
      const prices = await getPrices();
      const sorted = [...prices].sort((a, b) => a - b);
      return JSON.stringify(prices) === JSON.stringify(sorted);
    }, { timeout: 10000 }).toBe(true);

    // Final assertion for clarity/reporting
    const prices = await getPrices();
    const sortedPrices = [...prices].sort((a, b) => a - b);
    expect(prices).toEqual(sortedPrices);
  });
});