class ProductPage {
    constructor(page) {
        this.page = page;
        this.productCardSelector = '.card';
        this.addToCartButtonSelector = 'button.btn-dark:has-text("Add to Cart")';
        this.cartSelector = 'a[href="/cart"]';
        this.outOfStockMessageSelector = '.out-of-stock-message'; // Placeholder for out-of-stock message
    }

    async addProductToCart(productIndex) {
        const productCard = await this.page.locator(this.productCardSelector).nth(productIndex);
        await productCard.locator(this.addToCartButtonSelector).click();
    }

    async validateOutOfStockMessage() {
        await this.page.waitForSelector(this.outOfStockMessageSelector);
        const message = await this.page.locator(this.outOfStockMessageSelector).innerText();
        return message.includes("Out of Stock");
    }

    async getCartCount() {
        return await this.page.locator(this.cartSelector).innerText();
    }
}

module.exports = ProductPage;