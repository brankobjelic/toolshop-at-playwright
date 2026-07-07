import { test, expect } from '@playwright/test';

test.beforeEach(async ({ page }) => {
  await page.goto('/');
});

test.describe('Shopping Cart', () => {
    test('should add multiple quantities of a tool to the cart', async ({ page }) => {
        //await page.goto('/');
        await page.locator('[data-test^="product-"]').first().waitFor({ state: 'visible' });

        const availableProduct = page
            .locator('[data-test^="product-"]')
            .filter({ hasNot: page.locator('[data-test="out-of-stock"]') })
            .first();

        await availableProduct.click();

        await page.locator('[data-test="quantity"]').fill('3');
        await page.locator('[data-test="add-to-cart"]').click();

        await expect(page.locator('[data-test="nav-cart"]')).toHaveText('3');
    });

    test('should enforce maximum item quantity restriction in the cart', async ({ page }) => {
        //await page.goto('/');
        await page.locator('[data-test^="product-"]').first().waitFor({ state: 'visible' });

        // Add any available product to the cart
        const availableProduct = page
            .locator('[data-test^="product-"]')
            .filter({ hasNot: page.locator('[data-test="out-of-stock"]') })
            .first();

        await availableProduct.click();
        await page.locator('[data-test="add-to-cart"]').click();

        // Go to cart
        await page.locator('[data-test="nav-cart"]').click();

        // Change quantity to 100 and press Enter
        const quantityInput = page.locator('[data-test="product-quantity"]');
        await quantityInput.fill('100');
        await quantityInput.press('Enter');

        // Assert it auto-adjusts to 99
        await expect(quantityInput).toHaveValue('99');
    });
});