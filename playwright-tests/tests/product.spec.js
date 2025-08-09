const { test, expect } = require('@playwright/test');
const ProductPage = require('../pages/productPage');

test.describe('Product Tests', () => {
    let productPage;

    test.beforeEach(async ({ page }) => {
        productPage = new ProductPage(page);
        await page.goto('http://localhost:3000/product');
    });

    test('Add product which is in stock', async () => {
        await productPage.addProductToCart(0); // Add first product
        const cartCount = await productPage.getCartCount();
        // expect(cartCount).toBe('1'); // Assuming cart count shows number of items
        expect(cartCount).toContain('1')
    });

    test('Add product which is not in stock and validate', async () => {
        await productPage.addProductToCart(19); // Assuming product at index 19 is out of stock
        const isOutOfStock = await productPage.validateOutOfStockMessage();
        expect(isOutOfStock).toBe(true);
    });

    test('Add multiple variants of a product (e.g., T-Shirt A in sizes S and M)', async () => {
        await productPage.addProductToCart(1); // Add first variant (e.g., size S)
        await productPage.addProductToCart(2); // Add second variant (e.g., size M)
        const cartCount = await productPage.getCartCount();
        expect(cartCount).toBe('2'); // Check if both variants are added
    });
});