const { test, expect } = require('@playwright/test');

class HomePage
{


    constructor(page) {
        this.page = page;

        this.products = page.locator("//h4[@class='card-title']/a");
        this.addToCartButton = page.locator("//a[text()='Add to cart']");
        this.cartLink = page.locator("#cartur");
    }

    async addproductToCart(productName) {

        const count = await this.products.count();

        for (let i = 0; i < count; i++) {
            const text = await this.products.nth(i).textContent();

            if (text.includes(productName)) {
                await this.products.nth(i).click();
                break;
            }
        }

        // handle alert
        this.page.once('dialog', async dialog => {
            await dialog.accept();
        });

        await this.addToCartButton.click();

        await this.cartLink.click();
    }
}
module.exports={HomePage}