import { test, expect } from '@playwright/test';

test.describe('Checkout', () => {
    test('should complete checkout as a returning user', async ({ page }) => {
        await page.goto('/');

        const availableProduct = page
            .locator('[data-test^="product-"]')
            .filter({ hasNot: page.locator('[data-test="out-of-stock"]') })
            .first();

        await availableProduct.click();
        await page.locator('[data-test="add-to-cart"]').click();

        await page.locator('[data-test="nav-cart"]').click();
        await page.locator('[data-test="proceed-1"]').click();

        await page.locator('[data-test="email"]').fill('customer2@practicesoftwaretesting.com');
        await page.locator('[data-test="password"]').fill('welcome01');
        await page.locator('[data-test="login-submit"]').click();
        await page.locator('[data-test="proceed-2"]').click();

        await page.waitForLoadState('networkidle');
        await page.locator('[data-test="country"]').selectOption('RS');
        await page.locator('[data-test="postal_code"]').fill('21000');
        await page.locator('[data-test="house_number"]').fill('11');

        await page.pause();
        await expect(page.locator('[data-test="proceed-3"]')).toBeEnabled({ timeout: 10000 });
        await page.locator('[data-test="proceed-3"]').click();

        await page.locator('[data-test="payment-method"]').selectOption('cash-on-delivery');
        await page.locator('[data-test="finish"]').click();

        await expect(page.locator('[data-test="payment-success-message"]')).toBeVisible();
        await page.locator('[data-test="finish"]').click();

        await expect(page.locator('#order-confirmation')).toBeVisible();
    });
});