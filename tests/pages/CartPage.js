class CartPage {

    constructor(page) {
        this.page = page;

        this.placeOrderBtn = page.locator("//button[normalize-space()='Place Order']");

        this.name = page.locator('#name');
        this.country = page.locator('#country');
        this.city = page.locator('#city');
        this.card = page.locator('#card');
        this.month = page.locator('#month');
        this.year = page.locator('#year');

        this.purchaseBtn = page.locator("//button[text()='Purchase']");
        this.successMsg = page.locator('.sweet-alert h2');
    }

    async placeOrder(data) {

        await this.placeOrderBtn.click(); // ✅ fixed

        await this.name.fill(data.name);
        await this.country.fill(data.country);
        await this.city.fill(data.city);
        await this.card.fill(data.card);
        await this.month.fill(data.month);
        await this.year.fill(data.year);

        await this.purchaseBtn.click();
    }
}

module.exports = { CartPage };