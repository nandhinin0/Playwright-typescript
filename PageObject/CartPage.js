const{expect}=require('@playwright/test')
class CartPage {
    constructor(page) {
        this.page = page;
        this.cartitem = page.locator("div li")
        this.checkout = page.locator("text=Checkout")

    }
    async visiblecartitem(productName) {
        await this.cartitem.first().waitFor();
        const text=await this.getProductLocator(productName)
        console.log(text)
        const bool = await text.isVisible()
        console.log(bool)
        await expect(bool).toBeTruthy();

    }
    async Checkout() {
        //checkout
        await this.checkout.click();
    }
    getProductLocator(productName)
    {
        return this.page.locator("h3:has-text('"+productName+"')");
    }

}
module.exports = { CartPage }